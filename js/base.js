/* Base della scena: renderer, luce radente con ombre, cielo, terreno con i colli, Tevere, strade.
   Unità: 1 = 10 metri. Origine = Foro Romano (41.8925 N, 12.4853 E). x cresce verso est, z verso sud.
   Tevere, mura e quote del terreno sono dati reali (js/roma-topo.js, generato da src/roma/genera.mjs);
   le strade seguono le vie moderne eredi di quelle antiche, con tratti a mano dove non ce n'è una. */
(function(){
'use strict';
var RM = window.RM = { moduli:[], zone:[], frame:[] };
var D0=window.RM_DATI||{};
RM.ll=function(lat,lon){ return [(lon-12.4853)*8287, -(lat-41.8925)*11113.2]; };       // da coordinate geografiche a coordinate della scena

/* ---- geografia ---- */
var TOPO=window.RM_TOPO;
RM.FIUME = TOPO.fiume;
RM.MURA = TOPO.mura;
/* vie principali: tengono liberi gli isolati e disegnano la città. Dove esiste, è il tracciato della via moderna che ricalca l'antica
   (via del Corso per la via Lata, via dei Coronari per la via Recta, l'Appia Antica…); dove manca, un tratto a mano fra punti noti.
   L'elenco, con le vie moderne usate, è in src/roma/genera.mjs: prima le vie consolari, poi quelle strette del centro antico (via Sacra, Argileto, vici e clivi). */
RM.STRADE = TOPO.strade;
/* giardini dei colli: verdi dal principio alla fine */
RM.HORTI = [[80,-167,20],[-36,-194,19],[138,-22,12],[171,-28,11],[221,-11,12],[20,-170,13],[236,48,9],[-150,120,12]];   // Sallustiani, Pincio, Mecenate, Lamiani, Liciniani, Luculliani, Spes Vetus, Cesare
RM.PRATI = [[249.5,31,10.5],[256,41.5,5.5],[247.5,46.5,3.2],[-139,-121,8.5],[-13.9,-19.8,1.5]];   // 6 dicembre 2026 (giro B bis, riserve 666 e 670): il prato del parco del palazzo Sessoriano e quello degli horti di Domizia, solo nel suolo (niente case né alberi da qui: le zone libere stanno nelle voci)
var NPRATI = RM.HORTI.length+RM.PRATI.length;
/* dove la città resiste fino alla fine: ansa del Tevere, Trastevere, poli cristiani */
RM.NUCLEI = [[-102,-56,1,30],[-77,-22,1,26],[-115,40,.97,26],[-35,35,.97,20],[169,73,.97,13],[-240,-108,.5,30]]      // [x, z, tenuta, raggio]: Campo Marzio, Circo Flaminio, Trastevere, Ripa e Velabro, Laterano, Vaticano
  .concat((D0.CHIESE||[]).map(function(c){ var p=RM.ll(c[1],c[2]); return [p[0],p[1],.97,11]; }));               // e un piccolo nucleo attorno a ogni chiesa: l'abitato «a isole» dell'alto medioevo
function distSeg(px,pz,a,b){
  var dx=b[0]-a[0], dz=b[1]-a[1], t=((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz);
  t=Math.max(0,Math.min(1,t));
  var x=a[0]+t*dx-px, z=a[1]+t*dz-pz;
  return Math.sqrt(x*x+z*z);
}
/* Distanza da una spezzata. Dal 26 novembre 2026 i tratti stanno in pacchi di otto con il loro rettangolo: un pacco il cui rettangolo è più lontano della distanza già
   trovata non può darne una minore e si salta (con un margine, perché l'arrotondamento non decida al posto della geometria). Si comincia dal pacco che ha vinto la volta
   prima: il suolo, le case e i passanti chiedono punti vicini uno dopo l'altro. Il risultato è lo stesso numero di prima, bit per bit (il minimo non dipende dall'ordine);
   all'apertura della pagina le chiamate (Tevere, mura, strade) costavano circa un quarto di secondo. */
var PACCHI_LINEA=new WeakMap();
function pacchiLinea(linea,chiusa){
  var c=PACCHI_LINEA.get(linea), n=linea.length, fine=chiusa?n:n-1, i, k, a, b, p;
  if(c && c.n===n && c.chiusa===chiusa) return c;
  c={n:n, chiusa:chiusa, p:[], ultimo:0};
  for(i=0;i<fine;i+=8){ p={da:i, a:Math.min(fine,i+8), x0:1e9, x1:-1e9, z0:1e9, z1:-1e9};
    for(k=p.da;k<p.a;k++){ a=linea[k]; b=linea[(k+1)%n]; p.x0=Math.min(p.x0,a[0],b[0]); p.x1=Math.max(p.x1,a[0],b[0]); p.z0=Math.min(p.z0,a[1],b[1]); p.z1=Math.max(p.z1,a[1],b[1]); if(a[0]===b[0]&&a[1]===b[1]) c.nulla=true; }
    c.p.push(p); }      // un tratto lungo zero dà NaN in distSeg, e il NaN di prima deve restare: quella spezzata si misura come prima (c.nulla)
  PACCHI_LINEA.set(linea,c); return c;
}
RM.distLinea = function(px,pz,linea,chiusa){
  var n=linea.length, fine=chiusa?n:n-1;
  if(fine<24){ var d0=1e9; for(var i0=0;i0<fine;i0++) d0=Math.min(d0,distSeg(px,pz,linea[i0],linea[(i0+1)%n])); return d0; }      // spezzate corte: come prima
  var c=pacchiLinea(linea,!!chiusa), P=c.p, np=P.length, d=1e9, j, i, p, ex, ez, lb, vinto=c.ultimo, prima;
  if(c.nulla){ for(i=0;i<fine;i++) d=Math.min(d,distSeg(px,pz,linea[i],linea[(i+1)%n])); return d; }
  for(j=-1;j<np;j++){
    p=j<0?P[c.ultimo]:P[j]; if(j===c.ultimo) continue;
    if(d<1e9){ ex=Math.max(p.x0-px,0,px-p.x1); ez=Math.max(p.z0-pz,0,pz-p.z1); lb=d*(1+2e-9)+2e-9; if(ex*ex+ez*ez>=lb*lb) continue; }
    prima=d; for(i=p.da;i<p.a;i++) d=Math.min(d,distSeg(px,pz,linea[i],linea[(i+1)%n]));
    if(d<prima) vinto=j<0?c.ultimo:j;
  }
  c.ultimo=vinto;
  return d;
};
RM.distFiume = function(x,z){ return RM.distLinea(x,z,RM.FIUME,false); };
RM.distStrade = function(x,z){ var d=1e9; for(var i=0;i<RM.STRADE.length;i++) d=Math.min(d,RM.distLinea(x,z,RM.STRADE[i],false)); return d; };
/* Il raggio orizzontale può incontrare solo i lati della sua fascia. Stesso test sui vertici, compresa la chiusura. */
var fasceMura=new Map(), cintaIndicizzata, latiCinta;
RM.dentroMura = function(x,z){
  var p=RM.MURA, dentro=false, i,j,k,L;
  if(p!==cintaIndicizzata || p.length!==latiCinta){
    fasceMura.clear(); cintaIndicizzata=p; latiCinta=p.length;
    for(i=0,j=p.length-1;i<p.length;j=i++){
      for(k=Math.floor(Math.min(p[i][1],p[j][1])/10);k<=Math.floor(Math.max(p[i][1],p[j][1])/10);k++){
        L=fasceMura.get(k); if(!L) fasceMura.set(k,L=[]); L.push(i);
      }
    }
  }
  L=fasceMura.get(Math.floor(z/10)); if(!L) return false;
  for(k=0;k<L.length;k++){ i=L[k]; j=i?i-1:p.length-1;
    if((p[i][1]>z)!==(p[j][1]>z) && x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0]) dentro=!dentro;
  }
  return dentro;
};
/* quota del terreno: griglia reale (metri sopra la riva del Tevere), interpolata; il letto del fiume è scavato */
var Q=TOPO.quote;
function quotaGriglia(x,z){
  var c=(x-Q.x0)/Q.dx, r=(Q.z0-z)/Q.dz;
  c=Math.max(0,Math.min(Q.colonne-1.001,c)); r=Math.max(0,Math.min(Q.righe-1.001,r));
  var c0=Math.floor(c), r0=Math.floor(r), fc=c-c0, fr=r-r0, i=r0*Q.colonne+c0;
  return ((Q.q[i]*(1-fc)+Q.q[i+1]*fc)*(1-fr)+(Q.q[i+Q.colonne]*(1-fc)+Q.q[i+Q.colonne+1]*fc)*fr)/10;
}
/* I colli. La griglia misurata è troppo liscia (e risente degli edifici moderni e dei riempimenti di duemila anni) per rendere
   le alture della città antica: qui sono ridisegnate come pianori dai fianchi ripidi, al loro posto e alle quote antiche note
   (unità = 10 m sopra la riva del Tevere). [x, z, raggio lungo, raggio corto, rotazione, quota] */
var COLLI=[
  [15,42,22,17,-.6,4.0],                                         // Palatino (il Campidoglio, dal 17 dicembre 2026, non è più qui: CAMPID, più sotto)
  [36,12,12,9,0,2.3],                                            // Velia
  [-42,96,31,22,.6,3.6],[26,128,22,16,0,3.2],                    // Aventino e Piccolo Aventino
  [115,78,62,18,.15,3.8],[62,60,22,14,0,3.3],                    // Celio
  [100,-6,30,17,.2,4.0],[108,-55,26,14,.3,4.2],[176,-28,72,56,0,4.4],   // Esquilino: Oppio, Cispio, pianoro orientale
  [95,-95,46,13,-.75,4.3],                                       // Viminale
  [20,-70,24,10,-.75,4.4],[66,-121,42,13,-.75,4.6],[122,-152,62,42,0,4.6],   // Quirinale e pianoro del Castro Pretorio
  [-30,-192,33,18,.3,4.8]                                        // Pincio
];
var ESAGERA=1.8;                                                 // il rilievo è accentuato di quasi due volte, per leggerlo dall'alto
/* Il Campidoglio dalle curve di livello antiche (17 dicembre 2026, giro «Campidoglio 2»; fascicolo src/testi/dossier/campidoglio-forma.md, §2 e §7). Prima era fatto di due
   ellissi di COLLI (Capitolium a (-29; 1) e Arx a (-19; -11)) e dalla zona tonda del tempio di Giove: un cono, 50-80 m troppo in fuori a ovest, l'Arx 55 m troppo a sud,
   la sella troppo alta. Ora le curve dei 20, 30 e 40 m della Map 5 di Häuber e Schütz 2014 (rilievo naturale ricostruito da Ammerman e Terrenato 1996: la carta l'abbiamo
   vista e riportata sulla scena, l'articolo no), sfoltite, in coordinate di scena. Fra due curve la quota va per la distanza dall'una e dall'altra; dentro le curve dei 40 m sale
   alla cima in 12 m (Capitolium) e 10 m (Arx); fuori dalla curva dei 20 m scende del 25% e sotto la griglia misurata comanda la griglia. Cime: il Capitolium al piano
   dell'area Capitolina (5,89 unità, come prima: tempio e recinto ci poggiano), l'Arx a 43 m sul mare (scelta nostra). L'area Capitolina (CAMPID.area, il recinto AC_POL di
   js/monumenti.js nel mondo) è in piano fino alla faccia esterna del muro; fuori, dove il pianoro naturale finisce, il muro ne regge al più 12 m di scena e il resto lo fa
   un terrapieno di terra fuori dal muro (17 dicembre 2026, 2 ter: piano per 7 m, poi un pendio fino alla quota naturale; schema nostro). Le quote si calcolano una volta su una griglia di 2 m dentro il riquadro CAMPID.box e poi si interpolano (campi); dentro la curva dei 30 m le
   spianate dei monumenti del Foro non tirano giù il colle (campiMaschera, in RM.h). Fuori dal riquadro nulla cambia (gli altri colli identici, provato su una griglia di
   punti in tutta la città). Quota in unità prima dell'esagerazione: (metri sul mare - 14) / 10. Maglia fine del colle: RIP_COLLE, più sotto. */
var CAMPID={box:[-48,4,-40,24], passo:.2, g:null,
  c20:[[-16.9,-31.7],[-9.7,-23.3],[-6.7,-17.6],[-5.8,-8.5],[-9.3,-5.0],[-10.7,-5.4],[-12.7,-2.7],[-10.8,-.6],[-10.8,2.1],[-13.8,6.7],[-23.7,13.5],[-27.8,14.5],[-30.9,13.8],[-35.8,8.8],[-35.4,-.9],[-30.8,-7.7],[-27.1,-10.2],[-20.6,-9.2],[-25.5,-16.4],[-21.4,-27.5]],
  c30:[[-19.2,-26.7],[-15.0,-25.4],[-11.9,-20.9],[-9.2,-13.8],[-9.5,-9.7],[-11.9,-5.9],[-13.4,-5.6],[-12.9,-2.4],[-13.6,.2],[-14.9,.3],[-16.0,7.0],[-25.1,12.7],[-28.3,12.9],[-30.9,11.2],[-34.2,6.7],[-33.6,-2.2],[-34.5,-3.1],[-28.4,-7.2],[-27.6,-9.5],[-26.0,-8.1],[-17.9,-7.3],[-17.9,-10.0],[-24.7,-16.2]],
  c40c:[[-25.3,-4.0],[-23.4,-3.8],[-22.0,-3.0],[-19.8,-.8],[-19.2,1.1],[-19.7,3.2],[-21.0,5.4],[-22.2,6.2],[-23.1,6.4],[-24.0,6.3],[-24.6,6.7],[-24.6,7.6],[-23.9,8.8],[-23.9,9.9],[-24.3,10.6],[-25.3,11.0],[-26.4,10.9],[-28.7,9.1],[-30.5,5.7],[-31.3,2.2],[-31.1,.2],[-29.4,-1.6],[-28.7,-1.4],[-26.7,-3.6]],
  c40a:[[-17.1,-23.0],[-15.3,-22.8],[-14.1,-21.9],[-13.0,-20.1],[-12.7,-19.0],[-12.7,-17.8],[-13.3,-16.4],[-14.7,-14.8],[-17.1,-14.1],[-18.8,-13.9],[-20.2,-13.9],[-21.0,-13.7],[-21.9,-14.4],[-23.1,-14.7],[-22.1,-15.7],[-22.2,-16.8],[-22.4,-17.1],[-22.2,-18.9],[-21.3,-20.8],[-20.6,-21.6],[-19.5,-22.3]],
  cimaC:5.89/1.8, cimaA:2.9, rC:1.2, rA:1, area:null, vie:[17,18,23,47]};      // vie: le vie al piede che il colle non scavalca (campiW)      // cimaC: 46,7 m (il piano dell'area come prima); cimaA: 43 m (scelta: la carta non dà la cima sopra i 40 m)
RM.AC_POL=[[7,-2.5],[7,4.3],[5,7],[3.1,8],[1,9.2],[-2.6,9.2],[-4.8,7],[-5.5,6.2],[-5.5,-1],[-3.6,-4],[-1,-4.9]];      // il recinto dell'area Capitolina nel riferimento del tempio di Giove ((-29; 0), giro 0,5): lo legge anche js/monumenti.js (AC_POL); il muro è spesso 2 m attorno a questa linea
CAMPID.area=RM.AC_POL.map(function(p){ var c=Math.cos(.5), s=Math.sin(.5); return [-29+p[0]*c+p[1]*s, -p[0]*s+p[1]*c]; });
function dPoli(P,x,z){      // distanza col segno da un poligono chiuso: positiva dentro
  var m=1e9, m2=1e18*(1+1e-9), dentro=false, i, j;
  for(i=0,j=P.length-1;i<P.length;j=i++){ var ax=P[j][0], az=P[j][1], bx=P[i][0], bz=P[i][1], dx=bx-ax, dz=bz-az, t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz))), X=ax+dx*t-x, Y=az+dz*t-z;
    if(!(X*X+Y*Y>=m2)){ m=Math.min(m,Math.hypot(X,Y)); m2=m*m*(1+1e-9); }      // un lato di sicuro più lontano del minimo trovato non lo cambia (il NaN passa come prima)
    if((az>z)!==(bz>z) && x<dx*(z-az)/dz+ax) dentro=!dentro; }
  return dentro?m:-m; }
function campiNaturale(x,z){      // il colle naturale, in metri sul mare
  var d20=dPoli(CAMPID.c20,x,z); if(d20<0) return 20+2.5*d20;
  var d30=dPoli(CAMPID.c30,x,z); if(d30<0) return 20+10*d20/(d20-d30);
  var dC=dPoli(CAMPID.c40c,x,z), dA=dPoli(CAMPID.c40a,x,z), d40=Math.max(dC,dA);
  if(d40<0) return 30+10*d30/(d30-d40);
  if(dC>=0) return 40+(CAMPID.cimaC*10+14-40)*RM.sfuma(0,CAMPID.rC,dC);
  return 40+(CAMPID.cimaA*10+14-40)*RM.sfuma(0,CAMPID.rA,dA); }
function campiGriglia(){
  var B=CAMPID.box, p=CAMPID.passo, nx=Math.round((B[1]-B[0])/p)+1, nz=Math.round((B[3]-B[2])/p)+1, H=new Float64Array(nx*nz), i, j, k;
  for(j=0;j<nz;j++) for(i=0;i<nx;i++) H[j*nx+i]=campiNaturale(B[0]+i*p,B[2]+j*p);
  for(k=0;k<2;k++){ var H2=H.slice(); for(j=1;j<nz-1;j++) for(i=1;i<nx-1;i++){ var s=0; for(var b=-1;b<=1;b++) for(var a=-1;a<=1;a++) s+=H[(j+b)*nx+i+a]; H2[j*nx+i]=s/9; } H=H2; }      // due passate di media su 3 x 3 nodi (un nodo ogni 2 m: 4 m per parte): niente spigoli sulle curve
  var cima=CAMPID.cimaC*10+14;
  var M=new Float32Array(nx*nz);
  for(j=0;j<nz;j++) for(i=0;i<nx;i++){ var x=B[0]+i*p, z=B[2]+j*p, s=dPoli(CAMPID.area,x,z), w=RM.sfuma(.45,.6,s), lxg=(x+29)*.8776-z*.4794, lzg=(x+29)*.4794+z*.8776; k=j*nx+i;
    w=Math.max(w,1-RM.sfuma(.1,.35,Math.hypot(Math.max(0,Math.abs(lxg)-2.7),Math.max(0,-3.14-lzg,lzg-3.65))));      // sotto il tempio di Giove (e 1 m attorno) sempre il piano: il retro del podio sta a 6,5 m dal muro nord      // 2 bis: il naturale fino a 4,5 m dentro la linea del muro, il piano da 6 m: il salto sta DENTRO il muro, sotto il pavimento della fascia lungo il muro (areaCapitolina, js/monumenti.js), largo quanto basta a coprire un passo della maglia fine; fuori dal muro nessuna punta di terra
    var eT=Math.max(0,-.8-s), hT=cima-10.7/ESAGERA-6*(eT<.5?eT*eT:eT-.25); if(hT>H[k]) H[k]=hT;      // 2 ter: il terrapieno fuori dal muro (schema nostro): il suolo a non più di 10,7 m di scena sotto il piano (il muro, che sale 1 m sopra il piano, ne mostra al più 12; fuori dal recinto il salto vero è di 5-15 m dalle curve, fascicolo §3.4) fino a 7 m dalla faccia esterna, poi scende alla quota naturale con un pendio (6 m sul mare per unità, raccordato in 5 m) in 2-3 unità; più largo o più dolce toglieva due case al piede ovest (-37,4; 9,4 e -39,3; -3,0); i muri non si accentuano: il resto del salto, che l'esagerazione del rilievo porta a 20-22 m, lo fa il pendio; dove il colle naturale sta più in alto nulla cambia
    H[k]=(Math.max(H[k],H[k]+w*(cima-H[k]))-14)/10; M[k]=RM.sfuma(0,.5,dPoli(CAMPID.c30,x,z))*RM.sfuma(-1.25,-1.85,.939*(x+14.5)+.343*(z+5.2)); }      // M: dentro la curva dei 30 m le spianate dei monumenti al piede (il Foro) non tirano giù il colle (RM.h); ma solo dietro la faccia di monte del Tabularium (centro (-14,5; -5,2), girato di -0,35, 24 m di fondo): il Tabularium, Vespasiano, la Concordia e Saturno restano sul piano del Foro
  var Wg=new Float32Array(nx*nz), LV=CAMPID.vie.map(function(v){ return {l:RM.STRADE[v], w:TOPO.stradeLarghe[v]}; });
  for(j=0;j<nz;j++) for(i=0;i<nx;i++){ var x2=B[0]+i*p, z2=B[2]+j*p, lt=.939*(x2+14.5)+.343*(z2+5.2), e=RM.sfuma(-2.45,-1.85,lt)*Math.max(RM.sfuma(-10.6,-9.8,z2),RM.sfuma(-9.6,-8.8,x2)), w2=(1-e)*RM.sfuma(-43,-41,x2);      // il Foro a est del Tabularium (a nord fino a lz -10, poi solo a est di x -9) e il piede ovest (Foro Olitorio, Apollo, Bellona): il terreno di prima
    LV.forEach(function(V){ if(!V.l) return; var dm=1e9; for(var q=0;q<V.l.length-1;q++){ var a=V.l[q], b=V.l[q+1], dx=b[0]-a[0], dz=b[1]-a[1], t=Math.max(0,Math.min(1,((x2-a[0])*dx+(z2-a[1])*dz)/(dx*dx+dz*dz))); dm=Math.min(dm,Math.hypot(a[0]+dx*t-x2,a[1]+dz*t-z2)); }
      w2*=RM.sfuma(V.w+.6,V.w+.9,dm); });      // le vie al piede: il terreno di prima fino a 6 m oltre la mezza larghezza, poi il fianco sale in 3 m (la maglia fine del colle ha un nodo ogni 5-7 m: con 2,5 m il nodo alzato tirava su l'orlo della via); scelta nostra: le vie tagliano il piede del colle
    Wg[j*nx+i]=w2; }
  CAMPID.g=H; CAMPID.m=M; CAMPID.w=Wg; CAMPID.nx=nx; CAMPID.nz=nz; }
function campiW(x,z){      // il peso del colle nuovo: 0 fuori dal riquadro (il terreno di prima, bit per bit), 1 sul colle
  var B=CAMPID.box; if(x<=B[0]||x>=B[1]||z<=B[2]||z>=B[3]) return 0;
  if(!CAMPID.g) campiGriglia();
  var p=CAMPID.passo, c=(x-B[0])/p, r=(z-B[2])/p, c0=Math.min(CAMPID.nx-2,c|0), r0=Math.min(CAMPID.nz-2,r|0), fc=c-c0, fr=r-r0, n=CAMPID.nx, G=CAMPID.w, i=r0*n+c0;
  return (G[i]*(1-fc)+G[i+1]*fc)*(1-fr)+(G[i+n]*(1-fc)+G[i+n+1]*fc)*fr; }
RM.campiW=campiW;
function campiMaschera(x,z){      // 0 fuori dalla curva dei 30 m (e fuori dal riquadro), 1 da 5 m dentro
  var B=CAMPID.box; if(x<=B[0]||x>=B[1]||z<=B[2]||z>=B[3]) return 0;
  if(!CAMPID.g) campiGriglia();
  var p=CAMPID.passo, c=(x-B[0])/p, r=(z-B[2])/p, c0=Math.min(CAMPID.nx-2,c|0), r0=Math.min(CAMPID.nz-2,r|0), fc=c-c0, fr=r-r0, n=CAMPID.nx, G=CAMPID.m, i=r0*n+c0;
  return (G[i]*(1-fc)+G[i+1]*fc)*(1-fr)+(G[i+n]*(1-fc)+G[i+n+1]*fc)*fr; }
function campi(x,z){
  var B=CAMPID.box; if(x<=B[0]||x>=B[1]||z<=B[2]||z>=B[3]) return -1;
  if(!CAMPID.g) campiGriglia();
  var p=CAMPID.passo, c=(x-B[0])/p, r=(z-B[2])/p, c0=Math.min(CAMPID.nx-2,c|0), r0=Math.min(CAMPID.nz-2,r|0), fc=c-c0, fr=r-r0, n=CAMPID.nx, G=CAMPID.g, i=r0*n+c0;
  return (G[i]*(1-fc)+G[i+1]*fc)*(1-fr)+(G[i+n]*(1-fc)+G[i+n+1]*fc)*fr; }
RM.campi=campi; RM.CAMPID=CAMPID;
var COLLI_VECCHI=[[-29,1,10,8.5,0,3.3],[-19,-11,8.5,7.5,0,3.6]];      // il Campidoglio di prima (Capitolium e Arx, fino al 17 dicembre 2026): serve solo al terreno di prima (vecchio, più sotto)
function colli(x,z,vecchio){      // vecchio: il terreno di prima del 17 dicembre 2026 (le due ellissi del Campidoglio al posto delle curve)
  var y=0, i, c, dx, dz, ca, sa, u, v, d, f, L=COLLI, giro;
  for(giro=0;giro<(vecchio?2:1);giro++){ if(giro) L=COLLI_VECCHI;
  for(i=0;i<L.length;i++){
    c=L[i]; dx=x-c[0]; dz=z-c[1]; if(Math.abs(dx)>c[2]||Math.abs(dz)>c[2]) continue;
    ca=Math.cos(c[4]); sa=Math.sin(c[4]); u=(dx*ca+dz*sa)/c[2]; v=(-dx*sa+dz*ca)/c[3]; d=Math.sqrt(u*u+v*v); if(d>=1) continue;
    f=1-RM.sfuma(.6,1,d); if(c[5]*f>y) y=c[5]*f;
  } }
  if(vecchio) return y;
  var B=CAMPID.box; if(x>B[0]&&x<B[1]&&z>B[2]&&z<B[3]){ c=campi(x,z); if(c>y) y=c; }      // il Campidoglio (CAMPID): solo dentro il suo riquadro
  return y;
}
/* terreno naturale: griglia misurata fuori città e per le alture maggiori (Gianicolo, Vaticano, Monte Mario), colli antichi dentro; letto del fiume scavato */
function grezza(x,z,vecchio){
  var y=Math.max(Math.max(-.2,quotaGriglia(x,z)),colli(x,z,vecchio))*ESAGERA, df=RM.distFiume(x,z), w=Math.exp(-(df*df)/55);
  return y*(1-w)-1.2*w;
}
/* 17 dicembre 2026 (Campidoglio 2 bis): dove il peso del colle nuovo (campiW) è 0 il terreno è quello di prima, bit per bit: fuori dal riquadro del Campidoglio, sul lato del
   Foro a est della faccia di monte del Tabularium, e lungo le vie al piede (vico Iugario, clivo Argentario, vie 23 e 47): lì il colle non sale sulla carreggiata, il fianco
   comincia 6 m oltre l'orlo e sale in 3 m; il Foro arriva fino al dorso del Tabularium (vie tagliate al piede del colle: scelta nostra). Fra 0 e 1 le due quote si mescolano. */
RM.hGrezza = function(x,z){
  var W=campiW(x,z); if(W<=0) return grezza(x,z,true);
  var n=grezza(x,z,false); if(W>=1) return n;
  var o=grezza(x,z,true); return o+W*(n-o);
};
/* terreno con le terrazze: sotto ogni grande monumento il suolo è spianato alla quota del suo centro (zone con h) */
/* Dove due terrazze si sfiorano le loro quote si fondono, pesate con l'ottava potenza della vicinanza: prima vinceva la più vicina e fra la terrazza di Venere e Roma e quella
   della basilica di Massenzio il suolo saltava di 20 m di colpo, e la via Sacra restava sospesa (23 novembre 2026). Nel nucleo di una terrazza l'altra pesa meno dell'1%. */
/* Dal 25 novembre 2026 una zona può avere t, la larghezza della sfumatura (senza: 7, cioè 70 m come prima), e può essere un rettangolo: a e b le mezze misure, c e s coseno e seno
   della rotazione del monumento, r zero (RM.dZona dà la distanza dal bordo). Serve alle piattaforme con muri di sostegno (tempio di Claudio, Venere e Roma, terme di Traiano):
   il pendio di terra di 70 m le faceva sembrare posate su un cumulo. */
RM.dZona = function(q,x,z){ var dx=x-q.x, dz=z-q.z; if(!q.a) return Math.hypot(dx,dz);
  return Math.hypot(Math.max(Math.abs(dx*q.c-dz*q.s)-q.a,0),Math.max(Math.abs(dx*q.s+dz*q.c)-q.b,0)); };
/* Indice delle zone (26 novembre 2026): RM.h si chiama centinaia di migliaia di volte all'apertura e ogni volta scorreva tutte le zone. Ora una griglia di quadrati di 20 unità
   dice quali zone possono toccare un punto (quelle il cui quadrato di prova, lo stesso di prima allargato di un quadrato per parte, lo copre); le altre il controllo di prima
   le avrebbe scartate comunque. Stesse zone, nello stesso ordine: stessa quota, bit per bit. Le zone si aggiungono solo all'avvio (js/monumenti.js, js/nuclei.js) e non
   cambiano dopo: l'indice si rifà quando ne cambia il numero. Fuori dalla griglia si scorrono tutte, come prima. */
var IZ={n:-1, S:20, X0:-1200, Z0:-1200, NX:120, NZ:120, celle:null};
function indiceZone(){
  var Z=RM.zone, c=new Array(IZ.NX*IZ.NZ), i, q, L, cx0, cx1, cz0, cz1, a, b;
  for(i=0;i<Z.length;i++){ q=Z[i]; if(q.h==null) continue; L=(q.r+(q.R||0)+(q.t||7))*1.5;
    cx0=Math.max(0,Math.floor((q.x-L-IZ.X0)/IZ.S)-1); cx1=Math.min(IZ.NX-1,Math.floor((q.x+L-IZ.X0)/IZ.S)+1);
    cz0=Math.max(0,Math.floor((q.z-L-IZ.Z0)/IZ.S)-1); cz1=Math.min(IZ.NZ-1,Math.floor((q.z+L-IZ.Z0)/IZ.S)+1);
    for(b=cz0;b<=cz1;b++) for(a=cx0;a<=cx1;a++){ var k=b*IZ.NX+a; (c[k]||(c[k]=[])).push(i); } }
  IZ.celle=c; IZ.n=Z.length;
}
var NESSUNA=[];
RM.h = function(x,z){      // 17 dicembre 2026: il terreno di prima dove campiW è 0, quello nuovo dove è 1 (vedi RM.hGrezza)
  var W=campiW(x,z); if(W<=0) return hZone(x,z,true);
  var n=hZone(x,z,false); if(W>=1) return n;
  var o=hZone(x,z,true); return o+W*(n-o);
};
RM.hNuova=function(x,z){ return hZone(x,z,false); };      // il colle nuovo senza mescola (la maglia fine del Campidoglio, RIP_COLLE)
function hZone(x,z,vecchio){
  var y=grezza(x,z,vecchio), i, q, d, w, p, t, meglio=0, sp=0, sh=0, Z=RM.zone, lista=null, j, nl;
  if(IZ.n!==Z.length) indiceZone();
  var cx=Math.floor((x-IZ.X0)/IZ.S), cz=Math.floor((z-IZ.Z0)/IZ.S);
  if(cx>=0 && cz>=0 && cx<IZ.NX && cz<IZ.NZ) lista=IZ.celle[cz*IZ.NX+cx]||NESSUNA;
  nl=lista?lista.length:Z.length;
  for(j=0;j<nl;j++){ i=lista?lista[j]:j; q=Z[i]; if(q.h==null || (q.soloVecchio && !vecchio)) continue; t=q.t||7; d=Math.abs(x-q.x)+Math.abs(z-q.z); if(d>(q.r+(q.R||0)+t)*1.5) continue;      // soloVecchio: la zona del tempio di Giove spiana solo il terreno di prima
    var R=q.r+t, X=x-q.x, Y=z-q.z, s2; if(q.a){ var X0=Math.max(Math.abs(X*q.c-Y*q.s)-q.a,0); Y=Math.max(Math.abs(X*q.s+Y*q.c)-q.b,0); X=X0; }      // gli stessi scarti di RM.dZona (26 dicembre 2026: la radice solo nella fascia di sfumatura)
    s2=X*X+Y*Y; if(s2>=R*R*(1+1e-9)) continue;      // di sicuro oltre R: d<R era falso
    if(q.r>0 && s2<q.r*q.r*(1-1e-9)) w=1;      // di sicuro dentro q.r: il peso era 1
    else { d=Math.hypot(X,Y); if(!(d<R)) continue; w=1-RM.sfuma(q.r,R,d); if(w<=0) continue; }
    if(w>meglio) meglio=w; p=w*w; p*=p; p*=p; sp+=p; sh+=p*q.h; }
  if(!meglio) return y;
  if(vecchio) return y*(1-meglio)+sh/sp*meglio;
  var v=y*(1-meglio)+sh/sp*meglio, mk;
  if(v<y && (mk=campiMaschera(x,z))>0) v+=mk*(y-v);      // 17 dicembre 2026 (Campidoglio 2): dentro la curva dei 30 m vince il colle
  return v;
}
/* quota letta da una griglia riempita al bisogno: per ciò che si muove a ogni fotogramma (passanti, fumo), dove RM.h costerebbe troppo */
var GR=2, GX0=-360, GZ0=-430, GNX=361, GNZ=446, griglia=null;
function nodo(c,r){ var i=r*GNX+c, v=griglia[i]; if(v!==v){ v=griglia[i]=RM.h(GX0+c*GR,GZ0+r*GR); } return v; }
RM.hRapida = function(x,z){
  var c=(x-GX0)/GR, r=(z-GZ0)/GR; if(c<0||r<0||c>=GNX-1||r>=GNZ-1) return RM.h(x,z);
  if(!griglia){ griglia=new Float32Array(GNX*GNZ); for(var k=0;k<griglia.length;k++) griglia[k]=NaN; }
  var c0=c|0, r0=r|0, fc=c-c0, fr=r-r0;
  return (nodo(c0,r0)*(1-fc)+nodo(c0+1,r0)*fc)*(1-fr)+(nodo(c0,r0+1)*(1-fc)+nodo(c0+1,r0+1)*fc)*fr;
};
RM.casuale = function(seme){            // generatore ripetibile
  var s=seme>>>0;
  return function(){ s=(s+0x6D2B79F5)>>>0; var t=Math.imul(s^(s>>>15),1|s); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; };
};
RM.sfuma = function(a,b,t){ t=Math.max(0,Math.min(1,(t-a)/(b-a))); return t*t*(3-2*t); };
/* Il viaggio fra due tappe (27 novembre 2026, sera; l'utente: «La parte dell'alto medioevo è più difficile da caricare»). Nel viaggio (meno di due secondi) js/pagina.js
   chiama i moduli a ogni fotogramma con un anno nuovo, e le case si riscrivevano 40-50 volte, da 6 a 50 millesimi l'una. RM.inViaggio è vero solo dentro quella chiamata,
   quando l'anno non è ancora quello della tappa; RM.saltaPasso(o,ms) dice a un modulo pesante di saltare il passo se si è già scritto meno di ms millesimi fa.
   L'ultimo passo, all'arrivo, non si salta mai: lì l'anno è quello della tappa e RM.inViaggio è falso. Chi chiama i moduli da fuori (confronto, infografiche) non salta nulla. */
RM.inViaggio=false;
RM.saltaPasso=function(o,ms){ var t=performance.now(); if(RM.inViaggio && t-(o.t||-1e9)<ms) return true; o.t=t; return false; };
function grana(ix,iz){ var n=Math.sin(ix*127.1+iz*311.7)*43758.5453; return n-Math.floor(n); }
RM.rumore = function(x,z){               // rumore morbido 0…1
  var ix=Math.floor(x), iz=Math.floor(z), fx=x-ix, fz=z-iz; fx=fx*fx*(3-2*fx); fz=fz*fz*(3-2*fz);
  return (grana(ix,iz)*(1-fx)+grana(ix+1,iz)*fx)*(1-fz)+(grana(ix,iz+1)*(1-fx)+grana(ix+1,iz+1)*fx)*fz;
};
RM.grana = grana;

/* ---- renderer ---- */
var contenitore=document.getElementById('scena'), renderer;
/* Con WebGL2 la scena è disegnata su una tela intermedia e i bordi li liscia la passata finale (FXAA): l'antialias della tela vera non toccherebbe la scena
   e costerebbe solo memoria e tempo (quattro campioni per pixel). Resta acceso dove la passata finale non c'è (WebGL1). 23 novembre 2026 */
var GL2=!!window.WebGL2RenderingContext;
try{ renderer=new THREE.WebGLRenderer({antialias:!GL2, powerPreference:'high-performance'}); }      // 28 novembre 2026, quinto giro: la scheda grafica più veloce dove ce ne sono due (portatili); preserveDrawingBuffer resta spento (la norma di three)
catch(e){ document.getElementById('errore').hidden=false; RM.guasto=true; if(window.RM_carica) RM_carica.cittaPronta(); return; }
/* Il tocco (22 dicembre 2026). Fino ad allora bastava uno schermo sensibile (maxTouchPoints) per essere trattati da telefono: un portatile col vetro sensibile partiva da «telefono», senza l'erba, con la gente e
   le geometrie leggere. Conta invece il puntatore principale: col mouse o col tappetino (preciso, e che passa sopra le cose) è un computer, anche se il vetro risponde al dito. Telefoni e tavolette
   restano al tocco anche con mouse o penna: si riconoscono dal nome del sistema, e un «Mac» che risponde al dito è un iPad. ?tocco=si rimette la regola di prima. */
var TOCCO_Q=(function(){ var m=function(q){ return !!(window.matchMedia && window.matchMedia(q).matches); }, dito=navigator.maxTouchPoints>0, ua=navigator.userAgent||'';
  if(m('(pointer:coarse)')) return true; if(!dito) return false; if(/[?&]tocco=si/.test(location.search)) return true;
  return !(m('(pointer:fine)') && m('(hover:hover)') && !/Android|iPhone|iPad|iPod|Mobile|Macintosh/i.test(ua)); })(); RM.tocco=TOCCO_Q;
/* Il computer (26 dicembre 2026, sera): nessun tocco e uno schermo di almeno 560 punti sul lato corto. Prima ne servivano 700, e un portatile con lo schermo ingrandito da Windows (al 175% restano circa 615 punti)
   prendeva la regola dei telefoni (60 al secondo o si scende). E `piccolo`, che sceglie le geometrie, le trame e la gente leggere fatte per i telefoni, guardava solo la finestra: un computer con la
   finestra alta meno di 700 punti (1280 x 599, quella dell'utente) costruiva la Roma dei telefoni. Ora conta solo dove non c'è un computer. ?finestra=prima rimette la regola di prima. */
var FIN_PRIMA=/[?&]finestra=prima/.test(location.search), LATO_SCH=0; try{ LATO_SCH=Math.min(screen.width,screen.height)||0; }catch(e){}
var PC_Q=!TOCCO_Q && LATO_SCH>=(FIN_PRIMA?700:560);
var piccolo=Math.min(window.innerWidth,window.innerHeight)<700 && (FIN_PRIMA || !PC_Q); RM.piccolo=piccolo;
RM.largW=window.innerWidth; window.addEventListener('resize',function(){ RM.largW=window.innerWidth; },{passive:true});      // la larghezza della finestra per chi la guarda a ogni fotogramma (28 novembre 2026): leggere window.innerWidth dopo che i nomi dei monumenti hanno scritto i loro stili obbliga il browser a rifare l'impaginazione in mezzo al fotogramma
/* La «veste» (24 novembre 2026, fase 2; l'utente: «dobbiamo fare in modo davvero che migliori l'aspetto di Roma almeno da pc»): suolo, erba, luce, occlusione, acqua, tetti e muri.
   Dal 24 novembre 2026, sera, anche sui telefoni (l'utente: «Secondo te non si può migliorare la qualità della città anche su telefonino?»): il codice nuovo degli shader si compila
   dovunque ci sia WebGL2 (RM.VESTE; ?veste=0 lo toglie, per le prove) e si accende e si spegne col gradino della qualità (RM.vesteU: 0 in «bassa», che resta l'aspetto di prima,
   1 dal gradino «telefono» in su). In «bassa» i rami nuovi sono saltati da un'uniforme: aspetto e lavoro per pixel restano quelli di prima. */
RM.VESTE=!!(renderer.capabilities && renderer.capabilities.isWebGL2) && !/[?&]veste=0/.test(location.search); RM.vesteU={value:RM.VESTE?1:0};
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,piccolo?1.5:2));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.07;
/* Le ombre che non diventano nere (6 dicembre 2026, giro 4a; la rassegna coi voti: «facce in ombra quasi nere», circa 69 righe, soprattutto nell'800).
   La curva dei toni ACES ha un piede ripido: sotto un decimo della luce di una faccia al sole tutto finisce quasi nero. Nel 300 le facce in ombra stavano al 30-50% della stessa
   faccia al sole, come nelle fotografie di Roma in pieno sole (misure in src/testi/topografia-fonti.md, «Giro 4a»); nell'800, con la pietra più scura e sporca, cadevano nel piede
   della curva e scendevano al 10-25%, con fino al 100% dei pixel quasi neri: Palatino, fori, porte, la fronte del tempio di Adriano. Qui il piede della curva si alza un poco
   (rmPiede): solo la parte più scura (sotto circa un ottavo del bianco), il nero vero resta nero, il resto della curva non cambia. Il colore resta il suo (si alza per sei decimi
   in proporzione, per quattro in grigio). Di notte e nella penombra dell'interno dell'800 no: quanto vale lo dice un numero nascosto dentro l'esposizione (rmT, sopra 8: si veda
   tonoOmbre più sotto), perché three la passa da sé a tutti i programmi; con rmT a zero la curva è identica a quella di prima. ?tono=prima la spegne, per le prove. */
RM.luce2=!/[?&]luce2=no/.test(location.search); var RM_GINOCCHIO=RM.luce2;      // giro della luce (22 dicembre 2026), si veda più sotto
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment
  .replace('color *= toneMappingExposure / 0.6;','float rmT = floor( toneMappingExposure / 8.0 ); color *= ( toneMappingExposure - 8.0 * rmT ) / 0.6;')
  .replace(/color = ACESOutputMat \* color;\s*return saturate\( color \);/,'color = ACESOutputMat * color; if( rmT > 0.5 ){ float rmY = max( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.0 ); float rmPiede = 0.03 * ( rmT / 64.0 ) * smoothstep( 0.0, 0.004, rmY ) * ( 1.0 - smoothstep( 0.012, 0.1, rmY ) ); color += rmPiede * mix( vec3( 1.0 ), clamp( max( color, 0.0 ) / max( rmY, 0.0001 ), 0.0, 3.0 ), 0.6 );'+(RM_GINOCCHIO?' float rmY2 = max( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.0001 ); float rmX = ( rmY2 - 0.40 ) / 0.27; float rmS = rmY2 < 0.40 ? rmY2 : 0.40 + 0.27 * ( 1.0 - 2.0 / ( exp( 2.0 * rmX ) + 1.0 ) ); color *= mix( 1.0, rmS / rmY2, rmT / 64.0 ); float rmY3 = max( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.0001 ); float rmW = smoothstep( 0.5, 0.6, rmY3 ); color *= 1.0 + 1.5 * ( rmY3 - 0.63 ) * rmW * ( rmT / 64.0 ) / rmY3;':'')+' } return saturate( color );');
RM.tonoPrima=/[?&]tono=prima/.test(location.search);
RM.stradePrima=/[?&]strade=prima/.test(location.search);      // 22 dicembre 2026 (notte, strade): ?strade=prima rimette il basolato di prima (trama, rilievo, solchi, tono a chiazze)
RM.pietraPrima=/[?&]pietra=prima/.test(location.search);      // 21 dicembre 2026 (giro della pietra): ?pietra=prima rimette i colori di pietra, mattone e sole di prima, per i confronti
/* Lo scostamento dell'ombra sulle facce viste da dietro (20 dicembre 2026, riserva 1506; l'utente: «il flash dell'ombra sul teatro di Pompeo», «stesso problema» sulla caserma dei vigili).
   three sposta il punto in cui legge la mappa delle ombre lungo la normale della faccia (normalBias, 1,4 m col riquadro stretto). Una faccia a due lati vista da dietro riceve la luce dal
   lato giusto, ma quel punto andava dalla parte opposta, sotto la faccia stessa: la faccia si faceva ombra da sola. Dove il fondo di un pezzo sta alla quota della cima del pezzo di sotto
   (la lastra sopra la scena di Pompeo, scoperta quando lo shader toglie la cima), le due facce si contendono i pixel e col giro lento la superficie passava da luce a ombra a ogni
   fotogramma; lo stesso sulle testate dei muri (caserme, magazzini). Qui, per i soli pixel di una faccia vista da dietro con la normale che guarda altrove, il punto si riporta dal lato di chi
   guarda (due volte lo scostamento, con la stessa matrice delle ombre che usano i vertici). Le due condizioni insieme lasciano stare i fusti delle colonne, che hanno normali lisce, e le
   foglie con la normale data a mano. Nessun programma, trama, triangolo o dato in più. ?ombra=prima torna a com'era, per le prove. */
if(!/[?&]ombra=prima/.test(location.search)){
  THREE.ShaderChunk.shadowmap_pars_fragment=THREE.ShaderChunk.shadowmap_pars_fragment.replace('uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];',
    ['uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];','#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )','uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];','#endif'].join(String.fromCharCode(10)));
  THREE.ShaderChunk.lights_fragment_begin=THREE.ShaderChunk.lights_fragment_begin
    .replace('directionalLightShadow = directionalLightShadows[ i ];',['directionalLightShadow = directionalLightShadows[ i ];','vec4 rmOmbra = vDirectionalShadowCoord[ i ];','#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )',
      'if( ! gl_FrontFacing && dot( vNormal, vViewPosition ) < 0.0 ) rmOmbra -= directionalShadowMatrix[ i ] * vec4( inverseTransformDirection( normalize( vNormal ), viewMatrix ) * ( 2.0 * directionalLightShadow.shadowNormalBias ), 0.0 );','#endif'].join(String.fromCharCode(10)))
    .replace('directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )','directionalLightShadow.shadowRadius, rmOmbra )'); }
/* La luce di Roma (22 dicembre 2026, notte; giro della luce; ?luce2=no torna a prima, per i confronti). Tre cose nello stesso programma, solo conti nel pezzo delle luci:
   1. niente ombra calcolata dove la faccia guarda altrove dal sole (dot(N,L) <= 0): la luce diretta lì è già zero, il risultato è lo stesso e si risparmia la lettura della mappa;
   2. il rimbalzo caldo: una faccia che guarda lontano dal sole riceve la luce del suolo e delle facciate al sole che ha davanti, del colore del riflesso del suolo (groundColor
      dell'emisfero, quindi già legato a giorno, notte e interno dell'800); non tocca le facce al sole né i piani rivolti in su;
   3. il ginocchio dei bianchi, nella curva dei toni (rmT sopra 0): sopra circa 0,42 la luminanza si piega piano verso 0,76, così il marmo al sole non finisce in un bianco piatto e
      i conci, le cornici e le sfumature restano leggibili; notte e penombra dell'800 non cambiano (rmT scende a zero con la luce del giorno). Il colore resta quello: si scala
      solo la luminanza. */
if(RM.luce2){
  THREE.ShaderChunk.lights_fragment_begin=THREE.ShaderChunk.lights_fragment_begin
    .replace(/\? getShadow\( directionalShadowMap\[ i \]([^;]*?)\) : 1\.0;/,/[?&]luce2=noskip/.test(location.search)?'$&':'? ( dot( geometry.normal, directLight.direction ) > 0.0 ? getShadow( directionalShadowMap[ i ]$1) : 0.0 ) : 1.0;')
    .replace('irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );',['irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );',
      '#if ( NUM_DIR_LIGHTS > 0 )',
      '{ vec3 rmU = hemisphereLights[ i ].direction; vec3 rmL = directionalLights[ 0 ].direction; vec3 rmH = rmL - rmU * dot( rmL, rmU ); float rmLh = length( rmH );',
      '  if( rmLh > 0.05 ){ rmH /= rmLh; float rmF = max( dot( geometry.normal, - rmH ), 0.0 ); rmF *= 1.0 - abs( dot( geometry.normal, rmU ) ); irradiance += hemisphereLights[ i ].groundColor * ( RM_RIMBALZO * rmF ); } }',
      '#endif'].join(String.fromCharCode(10)));
  THREE.ShaderChunk.lights_fragment_begin='#define RM_RIMBALZO 1.15'+String.fromCharCode(10)+THREE.ShaderChunk.lights_fragment_begin;
}
/* Ombra morbida con metà delle letture (22 dicembre 2026, notte). three legge 16 punti della mappa delle ombre per ogni pixel, anche in pieno sole o in piena ombra. Qui se ne leggono prima otto,
   i quattro attorno al punto e i quattro angoli del riquadro: se sono tutti d'accordo la risposta è quella; se no si leggono gli altri otto e il conto è quello di three. Cambia solo un'ombra più
   sottile di un punto della mappa che cada giusto fra gli otto. ?ombra16=1 torna a com'era. */
if(!/[?&]ombra16=1/.test(location.search)) (function(){ var K='shadowmap_pars_fragment', t=THREE.ShaderChunk[K], q='uv -= f * texelSize;', i=t.indexOf(q), e='* ( 1.0 / 9.0 );', j=t.indexOf(e,i); if(i<0||j<0) return;
  function L(x,y){ return 'texture2DCompare( shadowMap, uv + vec2( '+x+' * dx, '+y+' * dy ), shadowCoord.z )'; }
  var n=[q,'float oA='+L('0.0','0.0')+'; float oB='+L('1.0','0.0')+'; float oC='+L('0.0','1.0')+'; float oD='+L('1.0','1.0')+';',
    'float oE='+L('-1.0','-1.0')+'; float oF='+L('2.0','-1.0')+'; float oG='+L('-1.0','2.0')+'; float oH='+L('2.0','2.0')+'; float oS=oA+oB+oC+oD+oE+oF+oG+oH;',
    'if(oS<0.5) shadow=0.0; else if(oS>7.5) shadow=1.0; else shadow=( oA+oB+oC+oD+mix('+L('-1.0','0.0')+','+L('2.0','0.0')+',f.x)+mix('+L('-1.0','1.0')+','+L('2.0','1.0')+',f.x)',
    '+mix('+L('0.0','-1.0')+','+L('0.0','2.0')+',f.y)+mix('+L('1.0','-1.0')+','+L('1.0','2.0')+',f.y)+mix(mix(oE,oF,f.x),mix(oG,oH,f.x),f.y) ) * ( 1.0 / 9.0 );'].join(String.fromCharCode(10));
  THREE.ShaderChunk[K]=t.slice(0,i)+n+t.slice(j+e.length); })();
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate=false;
contenitore.appendChild(renderer.domElement);
/* Contesto grafico perso (14 dicembre 2026; l'utente, al PC, a tutto schermo e a qualità «massima», andando avanti e indietro con gli anni: «la scena diventa nera»).
   Se il browser o il driver tolgono il contesto la scena resta nera per sempre e three r128 non la sa rifare: qui lo si dice sopra la scena e si offre di ricaricare
   la pagina, che riapre alla stessa tappa (l'ancora dell'indirizzo); se la qualità scelta a mano era «massima» si ricarica ad «alta». Per le prove: RM.renderer.forceContextLoss(). */
renderer.domElement.addEventListener('webglcontextlost',function(ev){ ev.preventDefault(); if(RM.contestoPerso) return; RM.contestoPerso=true;
  var q=null; try{ q=localStorage.getItem('rm-qualita'); }catch(e){}
  var d=document.createElement('div'), p=document.createElement('p'), b=document.createElement('button'); d.id='contestoPerso'; d.setAttribute('role','alert');
  d.style.cssText='position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;background:rgba(24,19,14,.94);color:#f3e9d2;font:16px/1.45 Georgia,serif';
  p.style.cssText='max-width:34em;margin:0'; p.textContent='La scheda grafica ha interrotto la scena di Roma. Il resto della pagina funziona.';
  b.type='button'; b.textContent=q==='massima'?'Ricarica a qualità alta':'Ricarica la scena'; b.style.cssText='font:inherit;padding:8px 16px;border-radius:20px;border:1px solid #d9b45a;background:#d9b45a;color:#1c160f;cursor:pointer';
  b.addEventListener('click',function(){ try{ if(q==='massima') localStorage.setItem('rm-qualita','alta'); }catch(e){} location.reload(); });
  d.appendChild(p); d.appendChild(b); contenitore.appendChild(d); },false);
RM.col=function(hex){ return new THREE.Color(hex).convertSRGBToLinear(); };
/* trama disegnata su tela */
RM.tela=function(w,h,disegna,ripeti){
  var c=document.createElement('canvas'); c.width=w; c.height=h; disegna(c.getContext('2d'),w,h);
  var t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  if(ripeti!==false){ t.wrapS=t.wrapT=THREE.RepeatWrapping; }
  return t;
};

var scene=new THREE.Scene();
var camera=new THREE.PerspectiveCamera(36,1,2,9000);
camera.position.set(-200,255,470);
var controlli=new THREE.OrbitControls(camera,renderer.domElement);
controlli.target.set(0,0,5);
controlli.enableDamping=true; controlli.dampingFactor=.08;
controlli.minDistance=16; controlli.maxDistance=900;
controlli.maxPolarAngle=Math.PI*.475;
/* Sulla città ci si muove come su una carta: trascinare sposta (un dito sul telefono), la rotella o due dita avvicinano e ruotano, il tasto destro (o Ctrl e trascina) ruota.
   Lo spostamento resta sul piano del terreno e il punto guardato non esce dalla città. */
controlli.screenSpacePanning=false; controlli.panSpeed=1.1;
controlli.mouseButtons={LEFT:THREE.MOUSE.PAN, MIDDLE:THREE.MOUSE.DOLLY, RIGHT:THREE.MOUSE.ROTATE};
controlli.touches={ONE:THREE.TOUCH.PAN, TWO:THREE.TOUCH.DOLLY_ROTATE};
controlli.addEventListener('change',function(){ var t=controlli.target, x=Math.max(-330,Math.min(330,t.x)), z=Math.max(-520,Math.min(420,t.z)); if(x!==t.x||z!==t.z){ camera.position.x+=x-t.x; camera.position.z+=z-t.z; t.x=x; t.z=z; } });
var MENO_MOTO=window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches && !/[?&]moto=1/.test(location.search);      // ?moto=1 come nella carta, per le prove
controlli.autoRotate=!MENO_MOTO; controlli.autoRotateSpeed=.22;
/* La rotazione lenta è un dondolio di pochi gradi attorno a un angolo di riferimento, non un giro: lasciata girare per qualche minuto portava la città di traverso.
   Quando l'angolo si allontana di più di nove gradi dal riferimento, il verso si inverte. All'avvio il riferimento è la vista d'insieme.
   Si ferma al primo tocco, a ogni volo (un monumento, la regia di una tappa) e a ogni zoom; dal 23 novembre 2026 riparte da sola dopo cinque secondi di quiete
   (nessun dito o tasto premuto, nessun volo in corso), attorno alla vista in cui ci si è fermati. L'utente: «Perché la città smette di muoversi circolarmente dopo che faccio zoom su un monumento?».
   Non per chi ha chiesto meno animazioni, né durante il confronto «Prima e dopo» (RM.senzaGiro), dove l'inquadratura deve restare la stessa da un anno all'altro. */
var azRif=Math.atan2(-200,465), azPrima=0, quiete=0, premuto=0;
function fermaGiro(){ controlli.autoRotate=false; quiete=0; }
renderer.domElement.addEventListener('pointerdown',function(){ fermaGiro(); premuto++; });
window.addEventListener('pointerup',function(){ premuto=0; quiete=0; }); window.addEventListener('pointercancel',function(){ premuto=0; quiete=0; });
renderer.domElement.addEventListener('wheel',function(){ fermaGiro(); },{passive:true});
function dondola(dt){
  if(!controlli.autoRotate){
    if(MENO_MOTO || premuto || volo || RM.senzaGiro){ quiete=0; return; }
    quiete+=dt; if(quiete<5) return;
    azRif=controlli.getAzimuthalAngle(); azPrima=0; controlli.autoRotateSpeed=Math.abs(controlli.autoRotateSpeed); controlli.autoRotate=true; return;
  }
  var d=controlli.getAzimuthalAngle()-azRif; d=Math.atan2(Math.sin(d),Math.cos(d));
  if(Math.abs(d)>.16 && Math.abs(d)>Math.abs(azPrima)) controlli.autoRotateSpeed*=-1;
  azPrima=d;
}
RM.frame.push(dondola);
RM.scene=scene; RM.camera=camera; RM.renderer=renderer; RM.controlli=controlli;
/* apertura: la camera parte alta e lontana e scende sulla vista d'insieme in cinque secondi; un tocco o la rotella la fermano (si veda più sotto, dove «volo» si azzera) */
RM.apertura=function(){ if(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return; camera.position.set(-330,640,1010); volo={t:0,dur:5,t0:controlli.target.clone(),p0:camera.position.clone(),t1:controlli.target.clone(),p1:new THREE.Vector3(-200,255,470)}; };
/* volo di camera verso un punto: tiene la direzione da cui si sta guardando */
var volo=null;
RM.vola=function(x,z,dist,quota){
  fermaGiro();
  var t1=new THREE.Vector3(x,(quota==null?RM.h(x,z):quota)+1,z), dir=camera.position.clone().sub(controlli.target); dir.y=0;
  if(dir.lengthSq()<1) dir.set(-.4,0,1); dir.normalize();
  var p1=t1.clone().add(dir.multiplyScalar(dist*.82)); p1.y=t1.y+dist*.56;
  volo={t:0,t0:controlli.target.clone(),p0:camera.position.clone(),t1:t1,p1:p1};
};
/* verso un'inquadratura fissa; dur in secondi (senza: 1,5) */
RM.volaA=function(t,c,dur){ fermaGiro(); volo={t:0,dur:dur,t0:controlli.target.clone(),p0:camera.position.clone(),t1:new THREE.Vector3(t[0],RM.h(t[0],t[1])+1,t[1]),p1:new THREE.Vector3(c[0],c[1],c[2])}; };
/* Volo che segue qualcosa che si muove (24 novembre 2026: il corteo dell'800): f(k), con k da 0 a 1 in dur secondi, dà {t:[x,y,z], c:[x,y,z]}, punto guardato e camera.
   Come gli altri voli si ferma al primo tocco o alla rotella, e finché dura la rotazione lenta non riparte. */
RM.segui=function(f,dur){ fermaGiro(); volo={t:0,dur:dur,f:f}; };
/* Sul telefono in piedi il riquadro è più alto che largo e un'inquadratura pensata per il PC taglia i lati: la camera si allontana lungo la stessa direzione
   (1,5 volte con il rapporto 0,5). Restituisce il fattore; RM.adatta(v) lo applica a un'inquadratura {t:[x,z], c:[x,y,z]}. */
RM.fattoreVista=function(){ var a=camera.aspect||1; return a>=1?1:Math.min(1.9,Math.pow(1/a,.6)); };
RM.adatta=function(v){ var k=RM.fattoreVista(); if(k===1||!v||!v.t) return v; var y0=RM.h(v.t[0],v.t[1])+1;
  return {t:v.t, c:[v.t[0]+(v.c[0]-v.t[0])*k, y0+(v.c[1]-y0)*k, v.t[1]+(v.c[2]-v.t[1])*k]}; };
/* La scena può scorrere dentro il suo riquadro, in pixel: quando una scheda o la linea del tempo ne coprono una parte, ciò che si guarda
   deve restare al centro di quel che si vede, non al centro del riquadro. x positivo sposta la scena a destra, y positivo in alto. */
var spost={x:0,y:0,mx:0,my:0}, misW=0, misH=0;
RM.sposta=function(x,y){ spost.mx=Math.round(x); spost.my=Math.round(y); };
RM.frame.push(function(dt){
  if(!spost.x && !spost.y && !spost.mx && !spost.my) return;
  var k=Math.min(1,dt*6); spost.x+=(spost.mx-spost.x)*k; spost.y+=(spost.my-spost.y)*k;
  if(Math.abs(spost.mx-spost.x)<.5) spost.x=spost.mx; if(Math.abs(spost.my-spost.y)<.5) spost.y=spost.my;
  var w=misW||contenitore.clientWidth||1, h=misH||contenitore.clientHeight||1;      // la misura dell'ultima misura() (28 novembre 2026: leggerla qui a ogni fotogramma, a tutto schermo, faceva ricalcolare stili e impaginazione mentre il dito muoveva la città)
  if(!spost.x && !spost.y) camera.clearViewOffset(); else camera.setViewOffset(w,h,-spost.x,spost.y,w,h);
});
/* zoom a passi: ci si avvicina o ci si allontana dal punto che si sta guardando */
RM.zoom=function(f){
  fermaGiro();
  var d=camera.position.clone().sub(controlli.target), L=Math.max(controlli.minDistance*1.3,Math.min(controlli.maxDistance,d.length()*f));
  volo={t:0,dur:.45,t0:controlli.target.clone(),p0:camera.position.clone(),t1:controlli.target.clone(),p1:controlli.target.clone().add(d.setLength(L)),utente:true};      // utente: il bottone l'ha premuto il visitatore (js/camera.js lo tiene fuori da muri e terreno)
  if(RM.vincoloCamera) RM.vincoloCamera.mano(true);
};
RM.voloAttivo=function(){ return volo; };      // per js/camera.js
RM.inVistaInsieme=function(){ return Math.abs(camera.position.distanceTo(controlli.target)-567)<50 && Math.abs(camera.position.y-255)<60 && controlli.target.length()<25; };      // la rotazione lenta dell'avvio non conta: conta distanza, quota e punto guardato
var INSIEME=new THREE.Vector3(-200,255,470);
RM.apertura();
RM.vistaInsieme=function(){ fermaGiro(); volo={t:0,t0:controlli.target.clone(),p0:camera.position.clone(),t1:new THREE.Vector3(0,0,5),p1:new THREE.Vector3(-200,255,470)}; };
renderer.domElement.addEventListener('pointerdown',function(){ volo=null; });
RM.fermaVolo=function(){ fermaGiro(); volo=null; };      // per il pizzico nel riquadro (js/pagina.js)
renderer.domElement.addEventListener('wheel',function(){ volo=null; },{passive:true});
RM.frame.push(function(dt){
  if(!volo) return;
  if(volo.f){ volo.t=Math.min(1,volo.t+dt/(volo.dur||1.5)); var r=volo.f(volo.t); controlli.target.set(r.t[0],r.t[1],r.t[2]); camera.position.set(r.c[0],r.c[1],r.c[2]); if(volo.t>=1) volo=null; return; }
  volo.t=Math.min(1,volo.t+dt/(volo.dur||1.5)); var k=volo.t*volo.t*(3-2*volo.t);
  controlli.target.lerpVectors(volo.t0,volo.t1,k); camera.position.lerpVectors(volo.p0,volo.p1,k);
  if(volo.t>=1) volo=null;
});

/* ---- cielo, sole, luna ---- */
var G={ alto:RM.col(0x9fb9cc), basso:RM.col(0xefe3c8), emiSu:RM.col(0xcfe0ff), emiGiu:RM.col(0x6c6a84), sole:RM.col(0xffe4bb), iSole:2.9, iEmi:.66 };      // sole caldo, ombre fredde, orizzonte color carta
var N={ alto:RM.col(0x05070f), basso:RM.col(0x1a2238), emiSu:RM.col(0x2a3a66), emiGiu:RM.col(0x05060a), sole:RM.col(0x8fa6e8), iSole:.85, iEmi:.36 };
var cielo=new THREE.Mesh(new THREE.SphereGeometry(3600,32,16), new THREE.ShaderMaterial({
  side:THREE.BackSide, depthWrite:false, fog:false,
  uniforms:{ alto:{value:G.alto.clone()}, basso:{value:G.basso.clone()} },
  vertexShader:'varying float q; void main(){ q=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:'uniform vec3 alto; uniform vec3 basso; varying float q; void main(){ gl_FragColor=vec4(mix(basso,alto,pow(clamp(q*1.6,0.0,1.0),0.55)),1.0);\n#include <encodings_fragment>\n}'
}));
scene.add(cielo);
scene.fog=new THREE.Fog(G.basso.getHex(),700,2300);
(function(){                              // stelle
  var r=RM.casuale(7), p=[], i, a, b;
  for(i=0;i<700;i++){ a=r()*Math.PI*2; b=Math.acos(r()*.96); p.push(3300*Math.sin(b)*Math.cos(a),3300*Math.cos(b),3300*Math.sin(b)*Math.sin(a)); }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  RM.stelle=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));
  scene.add(RM.stelle);
})();
var emi=new THREE.HemisphereLight(0xffffff,0xffffff,G.iEmi); scene.add(emi);
var sole=new THREE.DirectionalLight(0xffffff,G.iSole);
/* sole basso da ovest-nord-ovest: le ombre cadono verso chi guarda */
sole.position.set(-600,330,-170); sole.target.position.set(10,0,0); scene.add(sole); scene.add(sole.target);
sole.castShadow=true;
var lato=piccolo?1536:4096; sole.shadow.mapSize.set(lato,lato);
var oc=sole.shadow.camera; oc.left=-420; oc.right=420; oc.top=420; oc.bottom=-420; oc.near=150; oc.far=1500; oc.updateProjectionMatrix();
sole.shadow.bias=-.0007; sole.shadow.normalBias=.5;
/* Ombre da vicino. La mappa delle ombre copre tutta la città, e da vicino è sgranata: quando ci si avvicina il riquadro si stringe attorno a ciò che si guarda
   e si ridisegna solo quando lo sguardo si è spostato abbastanza; da lontano torna a coprire tutto. */
var ombra={x:10,z:0,s:420}, ombraFissa=null;
/* Un riquadro fermo per le scene animate (25 novembre 2026; l'utente, sull'iPhone, nella scena dell'800: «evitando che l'ombra faccia effetto flash»). Mentre la camera
   seguiva il corteo il riquadro si rispostava a ogni quinto del suo lato: la mappa si rifaceva (tutta la città, a 4096 pixel in «massima»: un fotogramma lungo) e le ombre
   saltavano di colpo. RM.ombraFissa({x, z, s}) tiene il riquadro dove dice la scena e rifà la mappa una volta sola; RM.ombraFissa(null) torna a seguire la camera.
   s: metà del lato, in unità; se manca, quello che dà circa dieci centimetri per pixel della mappa (bordi morbidi, non a scalini), mai sotto t (il minimo che serve). */
/* Il riquadro agganciato ai pixel della mappa (26 novembre 2026, sera; l'utente: «togli l'ombra che traballa»). Prima il centro del riquadro era il punto guardato,
   dovunque cadesse: a ogni volta che la mappa si rifaceva la griglia dei suoi pixel si spostava di una frazione di pixel, e tutti gli orli delle ombre (portici, muri, alberi)
   tremavano di colpo. Ora il centro si sposta solo di pixel interi, misurati sugli assi della luce: rifatta, la mappa dà le stesse ombre di prima dove le cose non si sono mosse.
   Anche il lato va a gradini fissi (un quarto in più o in meno), così la grandezza dei pixel cambia di rado. */
var SOLE_D=new THREE.Vector3(610,-330,170).normalize(), SOLE_X=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),SOLE_D.clone().negate()).normalize(), SOLE_Y=new THREE.Vector3().crossVectors(SOLE_D.clone().negate(),SOLE_X).normalize(), AGG=new THREE.Vector3();
function aggancia(x,z,L){      // il centro più vicino a (x, 0, z) che cade su un pixel intero della mappa con lato 2L
  var ts=2*L/sole.shadow.mapSize.x; AGG.set(x,0,z);
  var a=AGG.dot(SOLE_X), b=AGG.dot(SOLE_Y), da=Math.round(a/ts)*ts-a, db=Math.round(b/ts)*ts-b;
  return AGG.addScaledVector(SOLE_X,da).addScaledVector(SOLE_Y,db); }
var SOLE_OFF=[-610,330,-170];      // dove sta il sole rispetto al punto che illumina; negli anni tardi più basso (si veda RM.tardo, più sotto)
function ombraIn(x,z,L){ var c=aggancia(x,z,L); sole.target.position.copy(c); sole.position.set(c.x+SOLE_OFF[0],c.y+SOLE_OFF[1],c.z+SOLE_OFF[2]); sole.target.updateMatrixWorld(); }
/* La luce degli anni tardi (27 novembre 2026; l'utente: «La Roma dell'800 deve sembrare al visitatore una città magnifica in rovine»). Dalla veduta larga le grandi moli
   si confondevano col tappeto basso dei ruderi. Dal 560 al 760 il sole scende da 27,5 a 24 gradi sull'orizzonte e si fa un poco più caldo (applicaLuce), e più forte, perché il suolo, colpito più di sbieco,
   non si spenga: le ombre delle moli si allungano di un quarto e ne disegnano l'altezza, i muri rivolti a ovest prendono più luce del suolo.
   L'erba della città lasciata (VESTE_SUOLO_A, uTardo) si fa un poco meno paglia, perché il mattone delle moli, caldo, se ne stacchi.
   È una scelta di resa, non una notizia (l'ora del giorno della scena non è un fatto); fino al 550 la luce è identica a prima. */
RM.tardo=0; RM.tardoU={value:0};      // lo stesso numero per gli shader (il suolo: erba della città lasciata più verde e più scura negli anni tardi)
RM.moduli.push(function(anno){ var t=RM.sfuma(560,760,anno); if(t===RM.tardo || (RM.inViaggio && Math.abs(t-RM.tardo)<.002)) return; RM.tardo=t;      // all'arrivo il valore esatto (28 novembre 2026: prima restava quello di un passo del viaggio entro due millesimi)
  RM.tardoU.value=t; SOLE_OFF[1]=330-60*t; SOLE_D.set(-SOLE_OFF[0],-SOLE_OFF[1],-SOLE_OFF[2]).normalize();
  SOLE_X.crossVectors(new THREE.Vector3(0,1,0),SOLE_D.clone().negate()).normalize(); SOLE_Y.crossVectors(SOLE_D.clone().negate(),SOLE_X).normalize();
  if(ombraFissa) RM.ombraFissa(ombraFissa); else { ombra.s=-1; ombraIn(ombra.x,ombra.z,Math.max(70,oc.right)); }
  renderer.shadowMap.needsUpdate=true; if(RM.applicaLuce) RM.applicaLuce(RM.notte); });
/* VEDUTA (27 novembre 2026; l'utente: «La Roma dell'800 deve sembrare al visitatore una città magnifica in rovine», «Le casette nuove son troppo piccole quasi invisibili a volte»).
   Dalla vista d'insieme dei secoli tardi (la camera sta a 5,7 km dal Foro) i nuclei di case abitate, le chiese e il fumo si perdevano nel bruno dei ruderi. Come MOLE
   (js/costruttore.js) è una resa da veduta, non un dato, ed è detta nel piede: solo da lontano (da 1,2 km dall'occhio, piena da 4) e solo dal 520 (piena dal 700), le cose vive
   prendono un poco più di luce e la loro tinta (paglia chiara, orti verdi, tetti interi più caldi). Da vicino, a mezza distanza e fino al 520 nulla cambia: con RM.vedutaU a zero
   lo shader salta tutto il ramo. RM.veduta(mat,{luce,muro,quanta,tetto,quantaT,vivo}): muro e tetto sono le tinte (tetto per le facce rivolte in su), quanta e quantaT quanto
   tingono, luce quanto schiariscono, vivo un'espressione GLSL che vale 1 dove la cosa è viva (le case abitate) e 0 altrove. */
RM.vedutaU={value:0};
RM.moduli.push(function(anno){ RM.vedutaU.value=RM.sfuma(520,700,anno); });
RM.veduta=function(mat,o){ var A=String.fromCharCode(10), prima=mat.onBeforeCompile, sua=mat.hasOwnProperty('onBeforeCompile'), kP=mat.customProgramCacheKey, suaK=mat.hasOwnProperty('customProgramCacheKey');
  var vivo=o.vivo||'1.0', uM={value:RM.col(o.muro||0xffffff)}, uR={value:RM.col(o.tetto||o.muro||0xffffff)}, uK={value:new THREE.Vector3(o.luce||0,o.quanta||0,o.quantaT==null?(o.quanta||0):o.quantaT)};
  mat.onBeforeCompile=function(sh,r){ if(sua) prima.call(mat,sh,r);
    sh.uniforms.uVedT=RM.vedutaU; sh.uniforms.uVedM=uM; sh.uniforms.uVedR=uR; sh.uniforms.uVedK=uK;
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+'uniform float uVedT; uniform vec3 uVedM; uniform vec3 uVedR; uniform vec3 uVedK;')
      .replace('#include <roughnessmap_fragment>',['if(uVedT>0.0){ float vedD=uVedT*smoothstep(120.0,400.0,length(vViewPosition))*('+vivo+');',
        '  if(vedD>0.0){ vec3 vC=diffuseColor.rgb*(1.0+uVedK.x*vedD); float vS=smoothstep(0.35,0.65,(normalize(vNormal)*mat3(viewMatrix)).y);',      // le facce rivolte in su (tetti, orti) prendono la tinta del tetto
        '    vec3 vT=mix(uVedM,uVedR,vS); float vL=dot(vC,vec3(0.3,0.59,0.11)); vT*=clamp(0.55+0.45*vL/max(dot(vT,vec3(0.3,0.59,0.11)),0.05),0.55,1.3);',      // la tinta tiene un poco della luce della trama
        '    diffuseColor.rgb=mix(vC,vT,mix(uVedK.y,uVedK.z,vS)*vedD); } }','#include <roughnessmap_fragment>'].join(A)); };
  mat.customProgramCacheKey=function(){ return 'veduta|'+vivo+'|'+(suaK?kP.call(mat):(sua?prima.toString():'')); };      // three riconosce i programmi dal testo: si distingue da ciò che avvolge
  return mat; };
RM.ombraFissa=function(o){
  ombraFissa=o||null; if(!o){ ombra.s=-1; return; }
  var L=o.s||o.L||(o.L=Math.max(o.t||7,sole.shadow.mapSize.x*.005));      // o.L: il lato scelto alla prima chiamata resta quello anche se il gradino della qualità cambia la grandezza della mappa a metà scena (27 novembre 2026)
  ombra.x=o.x; ombra.z=o.z; ombra.s=L;
  ombraIn(o.x,o.z,L);
  oc.left=-L; oc.right=L; oc.top=L; oc.bottom=-L; oc.updateProjectionMatrix(); sole.shadow.normalBias=o.s?Math.max(.14,.5*L/420):Math.max(.012,5*L/sole.shadow.mapSize.x); sole.shadow.bias=-.0007*Math.min(1,L/420);      // un riquadro grande come quello che segue la camera; uno stretto: due pixel e mezzo della mappa
  renderer.shadowMap.needsUpdate=true; };
/* La camera che si muove (28 novembre 2026, quarto giro della fluidità sul telefono; l'utente: «Va troppo a scatti»). Trascinando, pizzicando o nei voli il riquadro si rifaceva
   a ogni quinto del suo lato: ogni volta la città intera disegnata una seconda volta nello stesso fotogramma (sul banco da telefono 13-18 millesimi di processore a 4x, più la scheda
   grafica: i fotogrammi da 50-67 millesimi dei gesti). Ora, finché il punto guardato o la distanza cambiano, il riquadro di prima resta se copre ancora ciò che
   serve (avvicinandosi copre sempre: è più largo); quando non copre più se ne fa uno due gradini più largo del necessario, che basta per un tratto lungo; a camera ferma da 180 millesimi
   si rifà quello giusto, una volta. Le ombre restano tutte nell'inquadratura durante il gesto; più morbide finché il riquadro è più largo. Il giro lento (solo rotazione) non muove nulla.
   Solo sui dispositivi al tocco (TOCCO_Q). RM.ombreSempre=true rimette la regola di prima (per le prove nella stessa pagina). */
var ombraMoto=-1e9, ombraVista={x:1e9,z:1e9,d:0};
RM.frame.push(function(){
  if(!sole.castShadow || ombraFissa) return;
  var dist=camera.position.distanceTo(controlli.target), lato=Math.max(70,Math.min(420,dist*1.25)), x=lato>=420?10:controlli.target.x, z=lato>=420?0:controlli.target.z, ora=performance.now();
  if(Math.abs(x-ombraVista.x)+Math.abs(z-ombraVista.z)>dist*4e-4 || Math.abs(dist-ombraVista.d)>dist*4e-4) ombraMoto=ora;      // si muove ciò da cui dipende il riquadro: il punto guardato e la distanza (non la sola rotazione; non il dito giù e fermo: «premuto» può restare acceso, per esempio dopo il pointerdown finto di ?guarda)
  ombraVista.x=x; ombraVista.z=z; ombraVista.d=dist;
  if(Math.abs(lato-ombra.s)<ombra.s*.2 && Math.hypot(x-ombra.x,z-ombra.z)<ombra.s*.22) return;
  var passo=lato>=420?99:Math.round(Math.log(lato/70)/Math.log(1.25));      // a gradini fissi: 70, 87,5, 109… fino a 420
  if(TOCCO_Q && ora-ombraMoto<180 && !RM.ombreSempre){      // in movimento, sui dispositivi al tocco (sul PC il riquadro segue la camera come prima: lì le ombre restano nitide anche durante il gesto)
    if(ombra.s>=lato && Math.max(Math.abs(x-ombra.x),Math.abs(z-ombra.z))+lato<=ombra.s) return;      // il riquadro di prima copre ancora: si aspetta la camera ferma
    passo+=2; if(70*Math.pow(1.25,passo)>=420){ passo=99; x=10; z=0; } }      // due gradini più largo, perché basti per un tratto
  lato=passo>=99?420:Math.min(420,70*Math.pow(1.25,passo));
  ombra.x=x; ombra.z=z; ombra.s=lato;
  ombraIn(x,z,lato);
  oc.left=-lato; oc.right=lato; oc.top=lato; oc.bottom=-lato; oc.updateProjectionMatrix(); sole.shadow.normalBias=Math.max(.14,.5*lato/420); sole.shadow.bias=-.0007*lato/420;      // 11 dicembre 2026 (sessione principale, col portico di Caracalla): il margine di profondità delle ombre segue il lato del riquadro, come normalBias. Prima restava -0,0007 su 1.350 unità di profondità, cioè 9,45 m lungo il raggio anche col riquadro stretto: sotto un tetto sottile tutto ciò che stava entro 4,4 m dalla cima prendeva il sole (lame di luce sui pilastri del portico, riserva 996). A riquadro largo (420) è identico a prima
  renderer.shadowMap.needsUpdate=true;
});
/* Mentre il tempo scorre fra due tappe l'anno cambia a ogni fotogramma: rifare ogni volta la mappa delle ombre (tutta la città, una seconda volta) era la voce più cara
   del viaggio. Ora si rifà al massimo quindici volte al secondo, e sempre una volta dopo l'ultimo cambio (23 novembre 2026). */
var ombraChiesta=false, ombraFatta=0, ultimoAnno=0;
var annoScala=0; RM.moduli.push(function(a){ ombraChiesta=true; ultimoAnno=performance.now(); annoScala=Math.round(a); });
RM.chiediOmbra=function(){ ombraChiesta=true; ultimoAnno=performance.now(); };      // chi finisce un lavoro a pezzi dopo l'arrivo (le case di js/citta.js) chiede la mappa delle ombre nuova

/* ---- terreno: maglia fitta sulla città, larga in campagna. Si posa dopo che i monumenti hanno dichiarato le loro terrazze (RM.posa) ---- */
/* campagna: grano e stoppie, maggese, pascolo, vigna, oliveto; meno verde brillante di prima (23 novembre 2026: sembrava un prato all'inglese) */
var CAMPI=[0x93a062,0x7f9457,0xbcae6e,0xa6a468,0x738c52,0xc7b57a,0xa8996a,0x8b9a60,0xb5a56c].map(RM.col), URBE=RM.col(0xb8a684), RIVA=RM.col(0x6a8650), PRATO=RM.col(0x899a5e);
/* I campi della campagna (16 dicembre 2026, giro della campagna; fascicolo src/testi/dossier/campagna-fuori-le-mura.md). Calcani: attorno a Roma «terreni di diversa estensione e
   orientamento», niente centuriazione. Prima: una scacchiera dritta di celle di 260 x 190 m, tutte con lo stesso verso. Ora le coordinate si piegano con poche onde larghe (wC: il verso
   cambia con dolcezza da zona a zona, fino a 30 gradi, senza cuciture) e quattro celle su dieci si dividono in due o tre strisce, per lungo o per largo. ATTENZIONE: la STESSA formula sta
   qui (colore dei vertici) e nel frammento del suolo (CAMPO_GLSL qui sotto): costanti, onde, numero a caso e cambio delle tinte vanno cambiati nei due posti insieme, se no il numero
   del campo non coincide (RM.campoSuolo e src/prove/gcampagna/indice.js lo provano). Il numero a caso è fatto di prodotti e resti di numeri interi piccoli (hashC), esatti anche in
   float32: il seno di prima (grana) dava sulla scheda grafica un numero diverso da quello di JavaScript già a pochi chilometri dal Foro. Forme e misure sono scelta nostra. */
function modC(x){ return x-211*Math.floor((x+.5)/211); }
function hashC(cx,cz,s){ var a=modC(cx); a=modC((a*34+1)*a+modC(cz)); a=modC((a*34+1)*a+s); a=modC((a*34+1)*a); return a/211; }
function fractC(x){ return x-Math.floor(x); }
function campoSuolo(x,z){
  var wx=x+30*Math.sin(z*.0061+1.3)+12*Math.sin((x+z)*.0167+.4)+4*Math.sin(z*.043+2.6), wz=z+30*Math.sin(x*.0057+2.1)+12*Math.sin((x-z)*.0149+5.2)+4*Math.sin(x*.039+.9);
  var fx=(wx*.82+wz*.57)/26, fz=(-wx*.57+wz*.82)/19, cx=Math.floor(fx), cz=Math.floor(fz), hq=hashC(cx,cz,0);
  var nS=1+(hq>=.45?1:0)+(hq>=.8?1:0), sX=(fractC(hq*3.7)>=.5&&nS>1.5)?1:0, sub=Math.floor((sX?fx-cx:fz-cz)*nS), hc=hashC(cx,cz,1+sub+3*nS);
  var ic=Math.floor(hc*9);
  if(Math.hypot(x,z)<1200 && fractC(hc*53)<.55) ic=ic===2?4:ic===5?1:ic===8?7:ic;      // entro 12 km meno stoppie e grano, più vigne, oliveti e orti (Calcani: non monocolture di grano)
  return ic;
}
RM.campoSuolo=campoSuolo;
var CAMPO_GLSL=['float modC(float x){ return x-211.0*floor((x+0.5)/211.0); }',
  'float hashC(vec2 c,float s){ float a=modC(c.x); a=modC((a*34.0+1.0)*a+modC(c.y)); a=modC((a*34.0+1.0)*a+s); a=modC((a*34.0+1.0)*a); return a/211.0; }'].join(String.fromCharCode(10));
var CAMPO_GLSL_Q=['vec2 wC=vXZ+vec2(30.0*sin(vXZ.y*0.0061+1.3)+12.0*sin((vXZ.x+vXZ.y)*0.0167+0.4)+4.0*sin(vXZ.y*0.043+2.6),30.0*sin(vXZ.x*0.0057+2.1)+12.0*sin((vXZ.x-vXZ.y)*0.0149+5.2)+4.0*sin(vXZ.x*0.039+0.9));',
  'vec2 fq=vec2(dot(wC,vec2(0.82,0.57))/26.0,dot(wC,vec2(-0.57,0.82))/19.0); vec2 cC=floor(fq); float hq=hashC(cC,0.0);',
  'float nS=1.0+step(0.45,hq)+step(0.8,hq); float sX=step(0.5,fract(hq*3.7))*step(1.5,nS); vec2 lq=fq-cC;',
  'float sub=floor(mix(lq.y,lq.x,sX)*nS); float hc=hashC(cC,1.0+sub+3.0*nS);',
  'float icF=floor(hc*9.0); if(length(vXZ)<1200.0 && fract(hc*53.0)<0.55){ if(icF==2.0) icF=4.0; else if(icF==5.0) icF=1.0; else if(icF==8.0) icF=7.0; }'].join(String.fromCharCode(10));
RM.CAMPO_GLSL=CAMPO_GLSL; RM.CAMPO_GLSL_Q=CAMPO_GLSL_Q;      // per la prova dell'indice (src/prove/gcampagna/indice.js)
RM.suoloUrbe=function(x,z){ var b=RM.distLinea(x,z,RM.MURA,true), u=RM.dentroMura(x,z)?Math.min(1,.5+b/40):Math.max(0,1-b/40)*.5; return [u,u>0?nucleo(x,z):0]; };      // quanto è città e quanto è nucleo ancora abitato, come lo legge lo shader del suolo (attributo urb); per l'erba vera di js/vita.js
function coloreSuolo(x,z,c){
  var df=RM.distFiume(x,z), bordo=RM.distLinea(x,z,RM.MURA,true), dentro=RM.dentroMura(x,z);
  c.copy(CAMPI[campoSuolo(x,z)]);                  // campi: vedi campoSuolo
  c.lerp(PRATO,.2+.3*RM.rumore(x/60,z/60));
  var vat=1-Math.min(1,Math.max(0,(Math.hypot(x+225,z+130)-42)/22)); vat=vat*vat*(3-2*vat);      // Vaticano e Prati: niente campi a riquadri (necropoli nel 235, piana aperta nel 537); posto e misura sono schema, come nel frammento
  c.lerp(PRATO,vat*.85);
  var urbano=dentro?Math.min(1,.5+bordo/40):Math.max(0,1-bordo/40)*.5;          // terra battuta in città. 22 dicembre 2026 (l'utente: «negli anni precedenti la costruzione delle Mura Aureliane c'è una striscia verde»): dentro partiva da zero proprio sulla linea delle mura, e la fascia era campagna in tutti gli anni; ora è continua coi 0,5 di fuori (la stessa formula in RM.suoloUrbe)
  c.lerp(URBE,urbano*(.75+.25*RM.rumore(x/14,z/14)));
  c.lerp(RIVA,Math.max(0,1-df/20)*.8);
  c.multiplyScalar(.88+.24*RM.rumore(x/7,z/7));
  return urbano;
}
/* Il suolo con la veste del PC (24 novembre 2026). A: la terra battuta della città più bruna e meno sabbia, a chiazze di polvere; prato negli horti dei colli;
   l'erba che invade la città abbandonata a chiazze verdi e secche. C (dentro il blocco dei campi): campi più distinti fra loro, siepi più verdi.
   B: dove il suolo è verde, cespi scuri e macchie di paglia a più scale; da vicino le trame d'erba e di terra (filtrate dai mipmap: nessun brulichio). */
var LUCE2=RM.luce2;      // giro della luce (22 dicembre 2026)
var VESTE_SUOLO_A=['vec4 mcA=vec4(0.5); vec4 mcB=vec4(0.5); float hoV=0.0;',
  'if(uVeste>0.5){ mcA=texture2D(tMacchie,vXZ/80.0); mcB=texture2D(tMacchie,mat2(0.8,-0.6,0.6,0.8)*vXZ/13.0+0.41);',
  '  diffuseColor.rgb*=mix(vec3(1.0),'+(LUCE2?'vec3(0.8,0.76,0.7)':'vec3(0.76,0.76,0.8)')+'*(0.84+0.3*mcA.g)*(0.9+0.2*mcB.b),vUrb.x);',
  '  hoV=vHo;',
  '  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.15,0.22,0.07)*(0.8+0.4*mcB.r)*(0.9+0.2*mcA.b),hoV*0.8);',
  '  verdeV=mix(vec3(0.19,0.25,0.075),vec3(0.34,0.31,0.12),smoothstep(0.3,0.75,mcB.g*0.6+mcA.r*0.4)*(1.0-0.3*uTardo));',
  LUCE2?'  { float sec=smoothstep(0.42,0.78,mcA.b*0.6+mcB.r*0.4); float oliva=smoothstep(0.45,0.8,mcA.g*0.65+mcB.b*0.35); verdeV=mix(verdeV,vec3(0.33,0.30,0.16),sec*(0.32+0.16*uTardo)); verdeV=mix(verdeV,vec3(0.13,0.16,0.07),oliva*0.5); verdeV*=0.78+0.44*mcA.r; verdeV=mix(verdeV,vec3(dot(verdeV,vec3(0.3,0.59,0.11))),0.22*uTardo); }':'',
  '}'].join(String.fromCharCode(10));
/* Il suolo fra le case (3 dicembre 2026; l'utente: «C'è troppo "terreno" visibile»; fonti in src/testi/vita-roma-fonti.md, «I vicoli fra le case»). Dove attorno ci sono case
   abitate (la trama di RM.statoVie, riempita da js/citta.js: A quante case, R quante sono lasciate) la terra chiara della città diventa un battuto scuro e calpestato, grigio-bruno,
   a chiazze: il tono dei cortili e dei passaggi fra i caseggiati, non della campagna. Si spegne con le case: dove sono lasciate torna la terra e poi l'erba; negli anni tardi
   (uTardo, dal 560 al 760) resta un quinto, perché le case nuove stanno fra orti e campi. Il colore è schema
   (nessuna fonte letta descrive il suolo fra le case). Una lettura di trama in più per pixel; vale anche a «bassa», che non ha i vicoli. */
/* 3 dicembre 2026, sera (l'utente: «il colore del terreno in città è realistico?»): il battuto copriva solo dove le case attorno erano molte, e fra i lotti vuoti, vicino alle mura
   e ai margini dei quartieri tornava la terra gialla di sabbia. Ora fino al 560 vale su tutto l'abitato: la quantità di case si legge anche a 65 m nei quattro versi (aL), la soglia è
   più bassa, e vicino alle mura non sfuma più per 260 m ma per 65; fuori porta solo dove ci sono case. Restano chiari solo gli spazi aperti veri (horti, campi, aree dei monumenti),
   lontani dalle case. Dal 560 al 760 (uTardo) si torna alla regola di prima, e dal 760 il suolo è identico a prima. Schema: nessuna fonte letta descrive il suolo fra le case. */
var VESTE_SUOLO_V=['{ vec2 pS=(vXZ-uBoxV.xy)*uBoxV.zw; vec2 dS=vec2(1.3/136.0,1.3/164.0); vec4 svS=texture2D(tStatoV,pS);',
  '  float jS=(mcB.r-0.5)*0.22*(1.0-uTardo);',      // 3 dicembre 2026, notte: la grana che lo shader ha già sposta la soglia di qualche metro, così l'orlo del battuto non segue le celle da 50 m della trama (linee diritte); dal 760 zero
  '  float citN=0.0; if(uTardo<0.999){',      // dal 760 il ramo si salta: le quattro letture in più non costano nulla negli anni tardi
  '    float aL=0.4*svS.a+0.15*(texture2D(tStatoV,pS+vec2(dS.x,0.0)).a+texture2D(tStatoV,pS-vec2(dS.x,0.0)).a+texture2D(tStatoV,pS+vec2(0.0,dS.y)).a+texture2D(tStatoV,pS-vec2(0.0,dS.y)).a);',
  '    citN=smoothstep(0.2,0.5,aL+jS)*smoothstep(0.12,0.35,svS.a+jS)*(1.0-smoothstep(0.3,0.8,svS.r))*smoothstep(0.0,0.25,vUrb.x)*(1.0-hoV)*(1.0-uTardo); }',      // 3 dicembre 2026, notte (giro delle periferie, src/design/audit-periferie.md): il battuto solo dove c'è costruito, cioè entro circa 50-70 m da una casa; prima arrivava a 150 m e copriva i vuoti delle periferie
  '  citV=max(smoothstep(mix(0.32,0.18,uTardo),mix(0.85,0.7,uTardo),svS.a+jS)*(1.0-smoothstep(0.3,0.8,svS.r))*vUrb.x,citN)*(1.0-0.8*uTardo);',      // stessa sera: anche attorno alle case sparse fuori porta l'alone si stringe; a uTardo 1 (dal 760) la soglia è quella di prima, e l'800 non cambia
  '  vec3 btS=mix(vec3(0.172,0.154,0.128),vec3(0.186,0.170,0.146),1.0-uTardo)*(0.75+0.45*mcA.g)*(0.85+0.3*mcB.r);',      // fino al 560 un poco più scuro e meno giallo (polvere e battuto calpestato); dal 760 il colore di prima
  '  diffuseColor.rgb=mix(diffuseColor.rgb,btS,citV*0.88);',
  /* I FONDI FRA LE CASE (26 dicembre 2026): nel giro delle vedute del 300 il terreno fra i caseggiati e attorno ai monumenti era un piano bruno senza niente. Fino a circa il 650 si divide in aree di 15-40 m, ognuna
     col suo fondo (battuto, cocciopesto, ghiaia, selce), con l'orlo mosso. SCHEMA: Tacito, Ann. XV 38 e 43, parla di vicoli storti e di cortili aperti (areae), nessuna fonte letta ne dà il disegno. Provati e tolti i
     muretti fra un'area e l'altra: dall'alto facevano un tappeto a riquadri. */
  '  if(uVeste>0.5 && uTardo<0.5){ float lk=smoothstep(0.55,0.95,vUrb.x)*(1.0-hoV)*(1.0-smoothstep(0.0,0.5,uTardo))*0.72; float pxL=length(vec2(length(dFdx(vXZ)),length(dFdy(vXZ))));',
  '    if(lk>0.01){ vec2 wL=vXZ+vec2(7.0*sin(vXZ.y*0.033+1.3),7.0*sin(vXZ.x*0.029+2.1))+3.4*(mcA.rg-0.5)+1.1*(mcB.gb-0.5);',
  '    vec2 fL=vec2(dot(wL,vec2(0.91,0.41))/4.1,dot(wL,vec2(-0.41,0.91))/3.0); fL.x+=0.37*floor(fL.y); vec2 iL=floor(fL); vec2 qL=fL-iL; float tL=hashC(iL,5.0);',
  '    vec3 cL=vec3(1.0); if(tL<0.28) cL=vec3(0.84,0.83,0.84); else if(tL<0.46) cL=vec3(1.24,1.06,0.95); else if(tL<0.68) cL=vec3(1.3,1.26,1.18); else if(tL<0.84) cL=vec3(0.74,0.755,0.78);',
  '    float bL=min(min(qL.x,1.0-qL.x)*4.1,min(qL.y,1.0-qL.y)*3.0); diffuseColor.rgb*=mix(vec3(1.0),cL*(0.9+0.2*mcB.g),lk*smoothstep(0.0,0.42+pxL,bL)); } }',
  '  }'].join(String.fromCharCode(10));
var VESTE_SUOLO_C=['  if(uVeste>0.5){ int ic=int(icF+0.5); vec3 rc=vec3(1.0); for(int k=0;k<9;k++){ if(k==ic) rc=uCampi[k]; }',      // 16 dicembre 2026: icF è il numero del campo con le tinte cambiate entro 12 km, lo stesso di campoSuolo
  '    diffuseColor.rgb*=mix(vec3(1.0),mix(vec3(1.0),rc,0.75)*(0.92+0.16*mcB.g),camp*(1.0-vat)*(1.0-fadeC)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(0.3,0.59,0.11))),0.18*camp);',      // un poco meno saturi: con la curva della passata finale la scacchiera dei campi da lontano gridava. Al Vaticano nessuna tinta per campo; da lontano la media
  '    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.12,0.15,0.065),camp*siepe*0.4); }'].join(String.fromCharCode(10));      // siepi più chiare e più deboli (16 dicembre 2026)
var VESTE_SUOLO_B=['if(uVeste>0.5){',
  /* 27 dicembre 2026: il Foro e la valle negli anni tardi erano una distesa di sabbia. L'erba cresce nei recinti abbandonati fino a farci pascolare il bestiame (vita di Adriano I, c. XLVII; Procopio VI 3, 10-11: src/testi/vita-roma-fonti.md):
     dal 560 al 760 il suolo di città lontano dalle case prende erba bassa, a chiazze verdi e secche, e fra l'una e l'altra resta la terra. Quanta e dove è schema */
  '  vec3 mcC=vec3(0.5); if(uTardo>0.01) mcC=texture2D(tMacchie,vXZ/3.3+0.23).rgb;',      // zolle e ciuffi da due a otto metri: da mezza altezza il suolo era sfumato come sabbia
  '  float erT=uTardo*vUrb.x*(1.0-0.75*citV)*smoothstep(0.26,0.52,0.45*mcA.r+0.35*mcB.g+0.2*mcB.b+0.3*(mcC.g-0.5))*0.86; diffuseColor.rgb*=1.0+uTardo*vUrb.x*(0.5*(mcC.r-0.5)+0.55*(mcC.g-0.5)+0.5*(mcC.b-0.5)); diffuseColor.rgb*=1.0-0.16*uTardo*vUrb.x; if(erT>0.0) diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.108,0.120,0.062),vec3(0.182,0.165,0.108),smoothstep(0.38,0.68,0.6*mcB.r+0.4*mcA.b))*(0.78+0.44*mcA.g),erT);',
  '  float ve=max(erT,clamp((diffuseColor.g-diffuseColor.r*0.9)*10.0+0.6*hoV,0.0,1.0));',
  '  float sc=smoothstep(0.55,0.8,mcB.r); float se=smoothstep(0.6,0.85,mcB.g*0.7+mcA.b*0.3);',
  '  vec3 cv=diffuseColor.rgb*(0.9+0.2*mcA.r)*(1.0-0.2*sc)*mix(vec3(1.0),vec3(1.2,1.07,0.7),0.55*se*(1.0-sc));',
  '  diffuseColor.rgb=mix(diffuseColor.rgb,cv,ve);',
  LUCE2?['  { float chi=smoothstep(0.52,0.78,mcA.b*0.55+mcA.r*0.45); float scu=smoothstep(0.5,0.78,mcA.g*0.6+mcB.r*0.4); float rg=smoothstep(0.55,0.8,mcB.g*0.5+mcA.g*0.5);',      // giro della luce (22 dicembre 2026): macchie larghe (20-100 m) di polvere chiara, terra scura e terra rossiccia, dove il suolo non è verde; sostituiscono i puntini uguali da lontano
  '    vec3 tv=mix(vec3(1.0),vec3(1.3,1.22,1.05),chi*(0.95-0.6*uTardo)); tv=mix(tv,vec3(0.66,0.62,0.56),scu*0.8*(1.0-chi)); tv*=mix(1.0,1.3,smoothstep(0.08,0.3,citV)*(1.0-smoothstep(0.45,0.8,citV))*(1.0-uTardo)); tv=mix(tv,tv*vec3(1.08,0.98,0.88),rg*0.5*(1.0-chi)); tv*=0.9+0.2*mcA.g; tv=mix(tv,vec3(dot(tv,vec3(0.3,0.59,0.11))),0.3*uTardo);',
  '    diffuseColor.rgb*=mix(vec3(1.0),tv,(1.0-ve)*(1.0-0.55*citV)); }'].join(String.fromCharCode(10)):'',
  '  vec2 dxV=dFdx(vXZ); vec2 dyV=dFdy(vXZ); float fwV=sqrt(abs(dxV.x*dyV.y-dxV.y*dyV.x))*1.4;',
  '  if(fwV<0.9){ float kE=1.0-smoothstep('+(LUCE2?'0.007,0.035':'0.35,0.9')+',fwV);',      // la camera non scende sotto i 160 m dal punto guardato: un pixel copre 10-30 cm, e dell'erba si leggono i cespi (da mezzo metro a tre), non i fili
  '    vec3 de=vec3(1.0); vec3 dt=vec3(1.0);',
  '    if(ve>0.02){ de=pow(texture2D(tErba,mat2(0.8,-0.6,0.6,0.8)*vXZ/7.5+0.37).rgb,vec3(2.2))/uMediaE; de=mix(de,vec3(1.0),0.85*(1.0-smoothstep(0.008,0.03,fwV))); float wP=1.0-smoothstep(0.22,0.4,fwV); if(wP>0.0) de*=mix(vec3(1.0),pow(texture2D(tErba,vXZ/2.4).rgb,vec3(2.2))/uMediaE,wP); }',      // il prodotto delle due scale (non la media, che spegneva il contrasto): cespi piccoli dentro chiazze più grandi; la piccola solo dove si legge
  '    if(ve<0.98) dt=pow(texture2D(tTerra,vXZ/2.1+0.11).rgb,vec3(2.2))/uMediaT;',
  '    diffuseColor.rgb*=mix(vec3(1.0),clamp(mix(dt,de,ve),0.35,1.8),kE*0.85); }',
  /* 27 dicembre 2026: terra ed erba secca degli anni tardi erano troppo gialle: misurate croma 38 (Lab) accanto alla basilica Giulia; nelle fotografie dal drone della valle del Colosseo (settembre 2021, Wikimedia Commons)
     terra ed erba secca stanno fra 8 e 25. Dal 560 al 760 la croma scende di quasi metà in città e di un quarto in campagna; dove il suolo è verde meno */
  '  float luT=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(diffuseColor.rgb,luT*vec3(1.05,1.0,0.86),uTardo*mix(0.3,0.56,vUrb.x)*(1.0-0.3*ve)); }'].join(String.fromCharCode(10));
/* Trame della veste del PC (solo con RM.VESTE), disegnate una volta su tela e ripetute senza giunte:
   - erba: vista dall'alto, cespi più scuri, fili chiari e secchi, terra fra i cespi (piastrelle di 24 e 75 m: si leggono i cespi da mezzo metro a tre, da lontano la media);
   - terra: terra battuta con sassi, ghiaia e qualche solco (piastrella di 21 m);
   - macchie: tre rumori morbidi indipendenti nei tre canali (4, 8 e 16 macchie per lato), per variare erba e terra su scale da pochi metri a qualche centinaio.
   Le prime due si usano divise per la loro media: da lontano i mipmap le riducono a 1 e non cambiano il colore, né sfarfallano. */
function trameVeste(){
  function onda(W,H,disegna){ var c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d'); disegna(g,W,H);
    var d=g.getImageData(0,0,W,H).data, m=[0,0,0], k, TL=new Float64Array(256), lin=function(v){ return TL[v]; }; for(k=0;k<256;k++) TL[k]=Math.pow(k/255,2.2);      // 26 dicembre 2026 (costruzione svelta): 256 valori possibili, calcolati una volta      // three r128 non decodifica le trame passate come uniformi: lo shader le porta in lineare con la potenza 2,2, e la media si fa allo stesso modo
    for(k=0;k<W*H;k++){ m[0]+=lin(d[k*4]); m[1]+=lin(d[k*4+1]); m[2]+=lin(d[k*4+2]); }
    var t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    return {t:t, media:new THREE.Vector3(m[0]/(W*H),m[1]/(W*H),m[2]/(W*H))}; }
  function giro(g,W,H,x,y,r,f){ for(var ox=-1;ox<=1;ox++) for(var oy=-1;oy<=1;oy++){ var X=x+ox*W, Y=y+oy*H; if(X>-r&&X<W+r&&Y>-r&&Y<H+r) f(X,Y); } }      // disegna anche le copie oltre i bordi: la piastrella si ripete senza giunte
  var r=RM.casuale(1717);
  /* L'erba vista dall'alto (rifatta il 22 dicembre 2026). Prima 256 punti per 24 m, nove centimetri a punto: da terra era una nebbia verde. Ora 2,3 cm (4,7 sui telefoni): cespi da 20 cm a un metro fatti
     di fili veri, piegati da una parte, terra bruna e steli secchi fra un cespo e l'altro. Il tono medio lo pareggia uMediaE. Schema. */
  var LE=(RM.piccolo||(window.matchMedia&&matchMedia("(pointer:coarse)").matches))?512:1024, E=onda(LE,LE,function(g,W,H){ var k, j, x, y, a, l, c, rr, f=W/1024, t;
    g.fillStyle='#6b6a42'; g.fillRect(0,0,W,H);
    for(k=0;k<90;k++){ x=r()*W; y=r()*H; rr=(26+r()*60)*f; c=r()<.55?'104,88,58':'138,130,82'; var ro=r()*3; giro(g,W,H,x,y,rr*1.2,function(X,Y){ g.save(); g.translate(X,Y); g.rotate(ro); g.scale(1,.65); var d=g.createRadialGradient(0,0,0,0,0,rr); d.addColorStop(0,'rgba('+c+',.55)'); d.addColorStop(.6,'rgba('+c+',.3)'); d.addColorStop(1,'rgba('+c+',0)'); g.fillStyle=d; g.fillRect(-rr,-rr,2*rr,2*rr); g.restore(); }); }      // terra e paglia, con l'orlo morbido
    for(k=0;k<9000*f*f;k++){ x=r()*W; y=r()*H; g.fillStyle=r()<.5?'rgba(64,54,36,.5)':'rgba(160,146,104,.4)'; g.fillRect(x,y,1+r()*1.6,1+r()*1.6); }
    function filo(X,Y,a,l,c,lw){ g.strokeStyle=c; g.lineWidth=lw; g.beginPath(); g.moveTo(X,Y); g.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l); g.stroke(); }
    for(k=0;k<1500;k++){ x=r()*W; y=r()*H; t=r(); rr=(5+r()*r()*22)*f; var nf=Math.round(9+rr/f*1.3), sc=t<.3?1:0;      // i cespi: scuri al centro, fili piegati quasi tutti da una parte
      giro(g,W,H,x,y,rr*1.8,function(X,Y){ var d=g.createRadialGradient(X,Y,0,X,Y,rr); d.addColorStop(0,sc?'rgba(74,64,36,.6)':'rgba(38,50,22,.68)'); d.addColorStop(1,'rgba(44,52,26,0)'); g.fillStyle=d; g.fillRect(X-rr,Y-rr,2*rr,2*rr);
        for(j=0;j<nf;j++){ var u=(j*.7548+k*.569)%1, w1=(j*.618+k*.37)%1; a=k*2.1+(w1-.5)*2.2+(j%3===0?3.14:0); l=(4+9*u)*f+rr*.25; var px=(((j*.4142+k*.713)%1)-.5)*1.5*rr, py=(((j*.8147+k*.297)%1)-.5)*1.2*rr;
          c=sc?[118+u*36,110+u*32,64+u*20]:[70+u*62,92+u*50,40+u*28]; filo(X+px,Y+py,a,l,'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+',.8)',Math.max(.7,(1+u*.9)*f)); } }); }
    for(k=0;k<5200*f;k++){ x=r()*W; y=r()*H; a=r()*6.283; l=(5+r()*13)*f; t=r(); c=t<.4?[84,102,48]:t<.7?[122,130,68]:[176,162,108]; filo(x,y,a,l,'rgba('+c.join(',')+',.6)',Math.max(.6,1.1*f)); }      // fili sparsi
  });
  /* La terra battuta (rifatta il 22 dicembre 2026, notte). Prima 256 punti per 21 m, cioè otto centimetri a punto: da terra i sassi erano macchie sfocate larghe trenta centimetri. Ora 2 cm a punto
     (4 sui telefoni): ghiaia fine di 2-6 cm, pochi sassi più grossi col loro lato in ombra, terra a grana e solchi morbidi. Il tono medio lo pareggia uMediaT, quindi da lontano non cambia. Schema. */
  var LT=(RM.piccolo||(window.matchMedia&&matchMedia("(pointer:coarse)").matches))?512:1024, T=onda(LT,LT,function(g,W,H){ var k, x, y, rr, c, q=W/256, f=W/1024;
    g.fillStyle='#8f7d62'; g.fillRect(0,0,W,H);
    for(k=0;k<60;k++){ x=r()*W; y=r()*H; rr=(8+r()*22)*q; c=r()<.5?'120,104,80':'96,82,62'; var ro=r()*3; giro(g,W,H,x,y,rr*1.2,function(X,Y){ g.save(); g.translate(X,Y); g.rotate(ro); g.scale(1,.6); var d=g.createRadialGradient(0,0,0,0,0,rr); d.addColorStop(0,'rgba('+c+',.15)'); d.addColorStop(.5,'rgba('+c+',.09)'); d.addColorStop(1,'rgba('+c+',0)'); g.fillStyle=d; g.fillRect(-rr,-rr,2*rr,2*rr); g.restore(); }); }      // chiazze di polvere e di terra più scura, con l'orlo morbido
    for(k=0;k<14000*f;k++){ x=r()*W; y=r()*H; rr=(.5+r()*1.1)*Math.max(.75,f); c=r(); g.fillStyle=c<.5?'rgba(170,158,138,'+(.3+.5*r()).toFixed(2)+')':c<.9?'rgba(74,63,50,'+(.3+.4*r()).toFixed(2)+')':'rgba(150,92,64,.55)'; g.fillRect(x,y,rr,rr); }      // ghiaia e granelli, qualche scheggia di laterizio
    for(k=0;k<900;k++){ x=r()*W; y=r()*H; rr=(1.1+1.9*r()*r())*Math.max(.7,f); c=r()<.6?'#a89c88':'#6f6353'; var a1=r()*3, sch=.6+.35*r(); giro(g,W,H,x,y,rr+2,function(X,Y){ g.fillStyle='rgba(48,40,31,.55)'; g.beginPath(); g.ellipse(X+rr*.35,Y+rr*.35,rr,rr*sch,a1,0,6.3); g.fill(); g.fillStyle=c; g.beginPath(); g.ellipse(X,Y,rr,rr*sch,a1,0,6.3); g.fill(); }); }      // i sassi più grossi, radi
    var rz=RM.casuale(2212), u=W/1024, j, a2, d2, tz;      // zolle, mucchietti di ghiaia e sterpi secchi di 10-40 cm (22 dicembre 2026, mattina): la grana che si vede da 50-200 m, dove la ghiaia fine si fonde e la terra restava una nebbia; gruppi di pezzetti, mai ovali; un seme a sé
    for(k=0;k<1900;k++){ x=rz()*W; y=rz()*H; rr=(7+24*rz()*rz())*u; tz=rz(); c=tz<.5?'88,75,57':tz<.94?'160,146,120':tz<.98?'116,107,76':'128,94,74';
      for(j=0;j<15;j++){ a2=rz()*6.283; d2=rr*Math.sqrt(rz()); var sx=(1+2.2*rz())*u, sy=(1+2*rz())*u; g.fillStyle='rgba('+c+','+(0.36*(.4+.6*rz())).toFixed(2)+')'; g.fillRect((x+Math.cos(a2)*d2+W)%W,(y+Math.sin(a2)*d2*.8+H)%H,sx,sy); } }
    /* fine zolle */
    for(k=0;k<6;k++){ y=r()*H; if(k<3) for(x=0;x<W;x+=2){ var yy=y+Math.sin(x/W*12.566+k)*3*q; g.fillStyle='rgba(70,58,44,.045)'; g.fillRect(x,(yy+H)%H,2,1.6*q); g.fillRect(x,(yy+.4*q+H)%H,2,.8*q); } }      // solchi di ruote
  });
  /* macchie: rumore a valori su una griglia periodica, interpolato in modo morbido; due ottave per canale */
  var M=256, cv=document.createElement('canvas'); cv.width=cv.height=M; var gm=cv.getContext('2d'), im=gm.createImageData(M,M);
  function rumoreP(n,seme){ var v=[], i, rr=RM.casuale(seme); for(i=0;i<n*n;i++) v.push(rr()); return function(x,y){ var X=x*n, Y=y*n, ix=Math.floor(X), iy=Math.floor(Y), fx=X-ix, fy=Y-iy; fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy);
    var a=v[(iy%n)*n+ix%n], b=v[(iy%n)*n+(ix+1)%n], c=v[((iy+1)%n)*n+ix%n], d=v[((iy+1)%n)*n+(ix+1)%n]; return (a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy; }; }
  var CH=[[rumoreP(4,11),rumoreP(8,12)],[rumoreP(8,13),rumoreP(16,14)],[rumoreP(16,15),rumoreP(32,16)]], i, j, k2;
  for(j=0;j<M;j++) for(i=0;i<M;i++) for(k2=0;k2<3;k2++){ var vv=CH[k2][0](i/M,j/M)*.68+CH[k2][1](i/M,j/M)*.32; im.data[(j*M+i)*4+k2]=Math.max(0,Math.min(255,Math.round((vv-.5)*1.7*255+127.5))); im.data[(j*M+i)*4+3]=255; }
  gm.putImageData(im,0,0);
  var tM=new THREE.CanvasTexture(cv); tM.wrapS=tM.wrapT=THREE.RepeatWrapping;
  return {erba:E.t, mediaE:E.media, terra:T.t, mediaT:T.media, macchie:tM};
}
var TVc=null; RM.trameVeste=function(){ return TVc||(TVc=trameVeste()); };      // una volta sola: le usano suolo, strade, fiume, case
function nucleo(x,z){ var t=0; RM.NUCLEI.forEach(function(n){ var d=Math.hypot(x-n[0],z-n[1]); t=Math.max(t,n[2]*Math.exp(-(d*d)/(n[3]*n[3]))); }); return Math.min(1,t+.25*Math.exp(-RM.distFiume(x,z)/45)); }
function posaSuolo(){
  var S=piccolo?220:300, geo=new THREE.PlaneGeometry(2,2,S,S); geo.rotateX(-Math.PI/2);
  var pos=geo.attributes.position, uv=geo.attributes.uv, col=new Float32Array(pos.count*3), urb=new Float32Array(pos.count*2), c=new THREE.Color(), i, x, z;
  var curva=function(t){ var a=Math.abs(t), a3=a*a*a; return (t<0?-1:1)*(.2*a+.05*a3+.75*a3*a3*a)*3400; };      // fitta in tutta la città: un vertice ogni 45 m sul Foro (prima 68), ogni 100 a ponte Milvio (prima 130, più della larghezza del Tevere, e la maglia gli passava sopra); rada solo nella campagna lontana (23 novembre 2026)
  /* Piani fermi (27 novembre 2026, notte; l'utente, con una cattura del Circo Massimo: una chiazza di prato a spigoli sopra la sabbia dell'arena e le gradinate). La maglia ha un vertice
     ogni 45 m: un vertice alto appena fuori da un monumento (qui il fianco del Palatino, la cui terrazza si fonde con quella del circo) tira su tutto il triangolo che entra nella pianta.
     RM.pianiFermi (da js/monumenti.js, campo fermo dei monumenti): rettangoli [x, z, coseno, seno, mezza lunghezza, mezza larghezza, quota]; ogni vertice che sta a meno di una
     diagonale di cella dal rettangolo non sale sopra la quota del piano, così nessun triangolo che tocca la pianta esce sopra il pavimento. RM.h non cambia: case e alberi restano dove erano */
  var FERMI=RM.pianiFermi||[], passoC=2/S, VECCHIO=RM.suoloVecchio=new Float32Array(pos.count);
  /* Le rive del Tevere (28 novembre 2026; l'utente, sull'iPhone, lontano dal centro: «Le rive a spine del Tevere»). L'acqua è una maglia sua, piatta a -0,5 e larga 5,6 unità per
     lato; la riva che si vede è dove il suolo esce dall'acqua. RM.h scende verso il letto con una pendenza lievissima (da -0,1 a -0,6 in sessanta metri), quindi un triangolo del
     suolo largo 70-140 m, interpolato fra un vertice in acqua appena sotto il pelo e uno sulla riva appena sopra, usciva dall'acqua a decine di metri dall'orlo, a denti di sega
     sui suoi spigoli. Ora i soli vertici IN ACQUA (sotto la maglia dell'acqua, che è opaca: non si vedono) scendono quanto serve perché ogni spigolo che li unisce a un vertice
     della riva esca dall'acqua all'orlo o appena fuori: per un vicino a riva A (distanza dall'orlo eA, quota yA) e il vertice in acqua B (eB < 0) basta yB <= -0,53 - (yA+0,53)·|eB|/eA.
     I vertici della riva non si toccano: la riva resta com'era e l'orlo che si vede è quello liscio della maglia dell'acqua. RM.h non cambia (case e alberi fermi). */
  /* La distanza si misura dalla curva che disegna l'acqua (la stessa di magliaFiume, con i prolungamenti), non dalla spezzata di RM.FIUME: nelle anse le due si scostano
     di qualche unità e un vertice «a riva» per la spezzata stava in acqua per la curva (un dente rimasto alla prima prova). Punti ogni unità, in secchi di 10 per 10. */
  var RIVA_W=5.6, fiumeOk=!!(RM.FIUME&&RM.FIUME.length>1), eRiva=new Float32Array(pos.count), yRiva=new Float32Array(pos.count), SECCHI={};
  if(fiumeOk){ var Lf=RM.FIUME, fa=Lf[0], fa1=Lf[1], fz=Lf[Lf.length-1], fz1=Lf[Lf.length-2], la=Math.hypot(fa[0]-fa1[0],fa[1]-fa1[1]), lz=Math.hypot(fz[0]-fz1[0],fz[1]-fz1[1]), pre=[], post=[], kk;
    for(kk=10;kk>=1;kk--) pre.push([fa[0]+(fa[0]-fa1[0])/la*250*kk,fa[1]+(fa[1]-fa1[1])/la*250*kk]);
    for(kk=1;kk<=10;kk++) post.push([fz[0]+(fz[0]-fz1[0])/lz*250*kk,fz[1]+(fz[1]-fz1[1])/lz*250*kk]);
    var cvF=new THREE.CatmullRomCurve3(pre.concat(Lf,post).map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }),false,'catmullrom',.35), nF=Math.round(cvF.getLength());
    cvF.arcLengthDivisions=nF*2; cvF.updateArcLengths();
    for(kk=0;kk<=nF;kk++){ var pF=cvF.getPointAt(kk/nF), chF=Math.floor(pF.x/10)*4096+Math.floor(pF.z/10); (SECCHI[chF]||(SECCHI[chF]=[])).push(pF.x,pF.z); } }
  var VICINI=[0,0]; (function(){ for(var a=-2;a<=2;a++) for(var b=-2;b<=2;b++) if(a||b) VICINI.push(a,b); })();      // il secchio di mezzo per primo (il minimo non dipende dall'ordine)
  function distAcqua(x,z){ var cx=Math.floor(x/10), cz=Math.floor(z/10), m=1e18, k, a, b, s, q, lx, lz;
    for(k=0;k<VICINI.length;k+=2){ a=VICINI[k]; b=VICINI[k+1]; s=SECCHI[(cx+a)*4096+cz+b]; if(!s) continue;
      lx=a>0?10*(cx+a)-x:a<0?x-10*(cx+a+1):0; lz=b>0?10*(cz+b)-z:b<0?z-10*(cz+b+1):0; if(lx*lx+lz*lz>m*(1+1e-9)+1e-9) continue;      // il secchio intero è più lontano del punto già trovato
      for(q=0;q<s.length;q+=2) m=Math.min(m,(s[q]-x)*(s[q]-x)+(s[q+1]-z)*(s[q+1]-z)); }
    return m>400?1e9:Math.sqrt(m); }
  for(i=0;i<pos.count;i++){
    x=curva(pos.getX(i)); z=curva(pos.getZ(i));
    var yV=RM.h(x,z), diagC=Math.hypot(curva(Math.min(1,Math.abs(pos.getX(i))+passoC))-curva(Math.abs(pos.getX(i))),curva(Math.min(1,Math.abs(pos.getZ(i))+passoC))-curva(Math.abs(pos.getZ(i))));
    for(var kf=0;kf<FERMI.length;kf++){ var pf=FERMI[kf], dxf=x-pf[0], dzf=z-pf[1];
      var df=Math.hypot(Math.max(Math.abs(dxf*pf[2]-dzf*pf[3])-pf[4],0),Math.max(Math.abs(dxf*pf[3]+dzf*pf[2])-pf[5],0));
      if(df<diagC+.2 && yV>pf[6]) yV=pf[6]; }
    VECCHIO[i]=yV; if(campiW(x,z)>0 || (x>CAMPID.box[0]&&x<CAMPID.box[1]&&z>CAMPID.box[2]&&z<CAMPID.box[3])){ var yO=hZone(x,z,true); for(var kg=0;kg<FERMI.length;kg++){ var pg=FERMI[kg], dxg=x-pg[0], dzg=z-pg[1]; if(Math.hypot(Math.max(Math.abs(dxg*pg[2]-dzg*pg[3])-pg[4],0),Math.max(Math.abs(dxg*pg[3]+dzg*pg[2])-pg[5],0))<diagC+.2 && yO>pg[6]) yO=pg[6]; } VECCHIO[i]=yO; }      // 17 dicembre 2026 (Campidoglio 2 bis): la quota di prima del vertice (RM.suoloVecchio), per rifare il suolo di prima dove il colle nuovo non arriva (RIP_COLLE)
    eRiva[i]=fiumeOk?distAcqua(x,z)-RIVA_W:1e9; yRiva[i]=yV;
    pos.setXYZ(i,x,yV,z); uv.setXY(i,x/42,z/42);
    urb[i*2]=coloreSuolo(x,z,c); urb[i*2+1]=urb[i*2]>0?nucleo(x,z):0; col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b;
  }
  /* Un triangolo coi tre vertici a riva può avere un lato che taglia l'acqua (all'apice di un'ansa, o dove la cella è larga quanto il fiume): lì il suolo passava sopra l'acqua.
     I due capi di quel lato scendono appena sotto il pelo; è il solo caso in cui un vertice di riva si abbassa (RM.riveAbbassate li conta). */
  var abbassati=[];
  if(fiumeOk) for(i=0;i<pos.count;i++){ if(eRiva[i]<0 || eRiva[i]>25 || yRiva[i]<=-.56 || yRiva[i]>3 || Math.abs(pos.getX(i))>700 || Math.abs(pos.getZ(i))>700) continue;      // non oltre 35 m e non oltre 7 km dal Foro: più in là, nei prolungamenti del fiume, la riva è un colle e un vertice abbassato farebbe un canyon; lì resta com'era
    var ixA=i%(S+1), izA=(i/(S+1))|0, xa=pos.getX(i), za=pos.getZ(i), taglia=false;
    for(var dzA=-1;dzA<=1&&!taglia;dzA++) for(var dxA=-1;dxA<=1&&!taglia;dxA++){ var ja=ixA+dxA, jb=izA+dzA; if((!dxA&&!dzA)||ja<0||jb<0||ja>S||jb>S) continue; var jj=jb*(S+1)+ja; if(eRiva[jj]<0) continue;
      for(var tq=.25;tq<.8;tq+=.25) if(distAcqua(xa+(pos.getX(jj)-xa)*tq,za+(pos.getZ(jj)-za)*tq)<RIVA_W){ taglia=true; break; } }
    if(taglia) abbassati.push(i); }
  abbassati.forEach(function(k){ yRiva[k]=Math.min(yRiva[k],-.56); pos.setY(k,yRiva[k]); });
  RM.riveAbbassate=abbassati.length;
  if(fiumeOk) for(i=0;i<pos.count;i++){ if(eRiva[i]>=0) continue;
    var ixR=i%(S+1), izR=(i/(S+1))|0, yB=Math.min(yRiva[i],-.53+.6*eRiva[i]);
    for(var dzR=-1;dzR<=1;dzR++) for(var dxR=-1;dxR<=1;dxR++){ var jx=ixR+dxR, jz=izR+dzR; if(jx<0||jz<0||jx>S||jz>S) continue; var j=jz*(S+1)+jx;
      if(eRiva[j]>0 && yRiva[j]>-.53) yB=Math.min(yB,-.53-(yRiva[j]+.53)*(-eRiva[i])/Math.max(eRiva[j],.05)); }
    pos.setY(i,Math.max(yB,-8)); }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.setAttribute('urb',new THREE.BufferAttribute(urb,2)); geo.computeVertexNormals();
  var granaTerra=RM.tela(256,256,function(g,W,H){
    var r=RM.casuale(3), d=g.createImageData(W,H), k, v;
    for(k=0;k<W*H;k++){ v=205+Math.floor(r()*50); d.data[k*4]=v; d.data[k*4+1]=v; d.data[k*4+2]=v-6; d.data[k*4+3]=255; }
    g.putImageData(d,0,0);
  });
  var matSuolo=new THREE.MeshStandardMaterial({vertexColors:true,map:granaTerra,roughness:1,metalness:0}), A=String.fromCharCode(10);
  RM.erba={value:0}; RM.pratoU=RM.pratoU||{value:1};                       // 0…1: quanta parte della città è lasciata da abbastanza tempo perché ci cresca l'erba
  var TV=RM.VESTE?RM.trameVeste():null;
  /* la veste ricolora i campi (stesso indice della scacchiera di coloreSuolo): pascoli più verdi, stoppie dorate, un campo arato color terra; rapporti fra il colore nuovo e quello di prima */
  if(TV) TV.campi=[0x86a05a,0x6f8c4c,0xc4ad68,0x9c9a5c,0x6a8a4e,0xc9b06f,0x9a8060,0x82955a,0xa89a62].map(function(h,i){ var n=RM.col(h), c=CAMPI[i]; return new THREE.Vector3(n.r/c.r,n.g/c.g,n.b/c.b); });
  matSuolo.onBeforeCompile=function(sh){
    sh.uniforms.uErba=RM.erba; sh.uniforms.uVerde={value:RM.col(0x8e9163)}; sh.uniforms.uPrato=RM.pratoU; sh.uniforms.uTardo=RM.tardoU;
    if(TV){ sh.uniforms.tErba={value:TV.erba}; sh.uniforms.tTerra={value:TV.terra}; sh.uniforms.tMacchie={value:TV.macchie}; sh.uniforms.uMediaE={value:TV.mediaE}; sh.uniforms.uMediaT={value:TV.mediaT}; sh.uniforms.uVeste=RM.vesteU;
      sh.uniforms.uCampi={value:TV.campi}; sh.uniforms.uHorti={value:RM.HORTI.concat(RM.PRATI).map(function(h){ return new THREE.Vector3(h[0],h[1],h[2]); })};      // 6 dicembre 2026 (giro B bis): ai cerchi degli horti si aggiungono i prati di RM.PRATI (un elenco a parte: RM.HORTI lo leggono anche case e alberi, per indice)
      sh.uniforms.tStatoV=RM.statoVie.tex; sh.uniforms.uBoxV=RM.statoVie.box; }      // il suolo fra le case (VESTE_SUOLO_V) legge lo stato delle case attorno, come le strade
    sh.vertexShader=sh.vertexShader.replace('#include <common>',['#include <common>','attribute vec2 urb;','varying vec2 vUrb;','varying vec2 vXZ;','varying float vPend;',TV?'uniform vec3 uHorti['+NPRATI+']; varying float vHo;':''].join(A))
      .replace('#include <begin_vertex>',['#include <begin_vertex>','vUrb=urb; vXZ=position.xz; vPend=1.0-normal.y;',
        TV?'vHo=0.0; for(int k=0;k<'+NPRATI+';k++){ vec3 hq=uHorti[k]; vHo=max(vHo,1.0-smoothstep(hq.z*0.7,hq.z*1.1,length(position.xz-hq.xy))); }':''].join(A));      // gli horti nel vertice: nel frammento il giro costava a ogni pixel
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',['#include <common>','uniform float uErba; uniform vec3 uVerde; uniform float uPrato; uniform float uTardo;','varying vec2 vUrb;','varying vec2 vXZ;','varying float vPend;',CAMPO_GLSL,
        TV?'uniform sampler2D tErba; uniform sampler2D tTerra; uniform sampler2D tMacchie; uniform vec3 uMediaE; uniform vec3 uMediaT; uniform float uVeste; uniform vec3 uCampi[9]; varying float vHo; uniform sampler2D tStatoV; uniform vec4 uBoxV;':''].join(A))
      .replace('#include <color_fragment>',['#include <color_fragment>',
        'float pe=sin(vXZ.x*0.21+sin(vXZ.y*0.13)*2.0)*sin(vXZ.y*0.19+sin(vXZ.x*0.11)*2.0)*0.5+0.5;',
        'float gr=dot(diffuseColor.rgb,vec3(0.34))/0.42;',
        'vec3 verdeV=uVerde;',
        TV?VESTE_SUOLO_A:'',
        'float citV=0.0;',
        TV?VESTE_SUOLO_V:'',
        'diffuseColor.rgb=mix(diffuseColor.rgb,verdeV*(0.72+0.4*pe)*clamp(gr,0.7,1.25),vUrb.x*smoothstep(0.1,0.5,uErba-vUrb.y*0.95)*(0.6+0.4*pe)*(1.0-citV));',      // dove le case attorno sono abitate (citV) l'erba della città lasciata non arriva
        /* campagna: i confini fra i campi (siepi, fossi) e i solchi, ogni campo col suo verso e il suo passo; solo fuori città. La scacchiera è la stessa di coloreSuolo */
        'float camp=1.0-smoothstep(0.0,0.25,vUrb.x);',
        'if(camp>0.0){',
        CAMPO_GLSL_Q,      // il campo: stessa formula di campoSuolo (verso, strisce, numero a caso, tinta)
        '  vec2 kS=mix(vec2(1.0,nS),vec2(nS,1.0),sX); vec2 dimC=vec2(26.0,19.0)/kS; vec2 lc=fract(fq*kS);',
        '  float fwU=max(fwidth(vXZ.x),fwidth(vXZ.y)); float fadeC=smoothstep(0.25,0.7,fwU/12.0); float peC=mix(pe,0.5,fadeC);',      // le derivate dalle coordinate continue; fadeC: dove un campo copre pochi pixel il disegno per campo sfuma nella media (niente sfarfallio)
        '  float lungo=hc>0.5?fq.x*26.0:fq.y*19.0; float passoC=0.7+1.1*fract(hc*7.3); float fwC=fwidth(lungo)/passoC;',
        '  float solco=sin(lungo/passoC*6.2832)*(1.0-smoothstep(0.12,0.4,fwC))*step(0.25,hc);',
        '  vec2 bc=(0.5-abs(lc-0.5))*dimC; float dC=min(bc.x,bc.y); float hwC=0.1+0.12*fract(hc*5.3);',      // distanza dal confine in unità; siepe larga da 2 a 4,4 m
        '  float siepe=smoothstep(0.05,0.5,fract(hc*3.1))*clamp((hwC+0.5*fwU-dC)/fwU,0.0,1.0)*min(1.0,2.0*hwC/fwU)*(1.0-smoothstep(1.2,4.0,fwU));',      // più sottile della metà di un pixel si schiarisce invece di allargarsi; alcuni confini quasi invisibili
        '  float vat=1.0-smoothstep(42.0,64.0,length(vXZ-vec2(-225.0,-130.0)));',      // Vaticano e Prati: niente campi a riquadri in nessun anno (schema: posto e misura)
        '  float qT=fract(hc*13.7); float dCm=length((cC+0.5)*vec2(26.0,19.0)); float dPx=length(vXZ);',      // dCm: distanza dal Foro del centro della cella (la stessa per tutto il campo; la rotazione delle celle tiene le lunghezze, l'onda la sposta al più di 46 unità); dPx: quella del pixel, per la media da lontano
        '  float qF=mix(0.25*smoothstep(450.0,650.0,dCm)+0.25*smoothstep(1000.0,1200.0,dCm),0.5,vat); float qP=mix(0.25*smoothstep(450.0,650.0,dPx)+0.25*smoothstep(1000.0,1200.0,dPx),0.5,vat);',      // 16 dicembre 2026 (cintura, Wickham 2009 p. 186): quota a pascolo e incolto nessuna fino a 4,5 km dal Foro, un quarto da 6,5 a 10 km, metà da 12; al Vaticano come prima
        '  float kC=mix(smoothstep(0.0,0.1,uTardo-qT/max(qF,0.001)),0.94*qP*uTardo,fadeC);',      // anni tardi: i campi con la soglia qT sotto la quota passano a pascolo e incolto, ciascuno col suo anno fra il 560 e il 760 e per campo intero (la quota si legge al centro della cella); a quota 0,5 è la regola di prima (un campo su due); da lontano la media
        '  siepe*=(1.0-0.33*uTardo)*(1.0-kC)*(1.0-vat); solco*=(1.0-kC)*(1.0-vat);',
        '  diffuseColor.rgb*=1.0+camp*(0.07*solco-0.16*siepe);',
        '  diffuseColor.rgb*=1.0+vec3(0.12,0.1,0.05)*(fract(hc*7.9)-0.5)*camp*(1.0-vat)*(1.0-fadeC);',      // ogni campo un poco più chiaro o più scuro, a filo del suo confine: il colore dei vertici è sfumato e da solo non disegna le strisce
        TV?VESTE_SUOLO_C:'',
        '  vec3 incC=mix(vec3(dot(diffuseColor.rgb,vec3(0.3,0.59,0.11))),diffuseColor.rgb,0.6); incC=mix(incC,verdeV*(0.72+0.4*peC)*clamp(gr,0.7,1.25),0.45);',      // pascolo e incolto: il colore del campo spento e portato verso il verde dell'erba della città lasciata
        '  diffuseColor.rgb=mix(diffuseColor.rgb,incC,max(kC*0.85,vat*0.8)*camp);',
        '  float mqC=sin(vXZ.x*0.013+sin(vXZ.y*0.009)*2.0)*sin(vXZ.y*0.011+sin(vXZ.x*0.007)*2.0)*0.5+0.5; float m2C=sin(vXZ.x*0.05+sin(vXZ.y*0.037)*2.3)*sin(vXZ.y*0.047+sin(vXZ.x*0.031)*2.1)*0.5+0.5;',
        '  float kb=uTardo*smoothstep(600.0,1500.0,length(vXZ))*smoothstep(0.5,0.75,0.55*mqC+0.3*m2C+0.15*peC)*(0.25+0.75*kC);',      // macchia e querce a chiazze, solo anni tardi, da 6 km dal Foro (piena a 15), più nei campi lasciati: il colore del campo scurito
        '  diffuseColor.rgb*=mix(vec3(1.0),vec3(0.55,0.66,0.48),kb*camp);',
        '}',
        /* Prati (24 novembre 2026; l'utente: «l'erba inesistente»). Dove il suolo è verde (campagna, prati, città abbandonata all'erba) il colore varia su tre scale, leggendo
           la stessa trama di rumore molto ingrandita (filtrata dai mipmap, quindi ferma quando la camera si muove): chiazze larghe più verdi e più spente (una trentina di metri),
           macchie che seccano verso il color paglia (una decina), cespi più scuri (due o tre metri). Peso: RM.QUALITA.prato (0 sui telefoni e in «bassa») */
        'float verde=clamp((diffuseColor.g-diffuseColor.r*0.92)*9.0+0.25*vUrb.x*uErba,0.0,1.0)*uPrato;',
        TV?'verde*=1.0-uVeste;':'',      // con la veste le chiazze dei prati le fa il blocco B, con le trame morbide: tre letture in meno per pixel
        'if(verde>0.0){ float n1=(texture2D(map,vXZ/900.0).r-0.8)*5.0; float n2=(texture2D(map,vXZ/260.0+0.31).r-0.8)*5.0; float n3=(texture2D(map,vXZ/61.0+0.67).r-0.8)*5.0;',
        '  vec3 c0=diffuseColor.rgb*(0.84+0.3*n1)*mix(vec3(1.0),vec3(1.14,1.02,0.66),smoothstep(0.5,0.85,n2)*0.55)*(1.0-0.3*smoothstep(0.55,0.95,n3));',
        '  diffuseColor.rgb=mix(diffuseColor.rgb,c0,verde); }',
        TV?VESTE_SUOLO_B:'',
        'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.27,0.25,0.15)*(0.8+0.4*pe),smoothstep(0.025,0.2,vPend)*0.8);',
        /* le scarpate ripide (4 dicembre 2026, giro dei difetti; riserve 493, 516, 517): oltre i 35-40 gradi il pendio non è più il color paglia chiaro del colle ma terra scura
           e ciuffi d'erba a chiazze, più scuri dove è più ripido; nessun muro di sostegno (nessuna fonte letta lo dà). Vale per ogni pendio così ripido, ripiani e colli */
        TV?['float ripS=smoothstep(0.10,0.36,vPend); if(ripS>0.0){ mat3 vmR=mat3(viewMatrix); vec3 nW=abs(normalize(vNormal)*vmR); vec3 pW=cameraPosition-vViewPosition*vmR; float wR=smoothstep(0.35,0.65,nW.x/(nW.x+nW.z+0.0001)); vec2 aR=vec2(pW.x,pW.y); vec2 bR=vec2(pW.z,pW.y);',      // 26 dicembre 2026: la trama si legge sulla parete (due proiezioni di fianco mescolate): letta dall'alto si stirava in strisce verdi e gialle lungo tutta la rupe
          '  vec3 gR=mix(texture2D(tMacchie,aR/3.1).rgb,texture2D(tMacchie,bR/3.1).rgb,wR); vec3 dR=mix(texture2D(tMacchie,aR/0.74+0.4).rgb,texture2D(tMacchie,bR/0.74+0.4).rgb,wR); vec3 sR=mix(texture2D(tMacchie,vec2(aR.x/6.3,aR.y/1.2)).rgb,texture2D(tMacchie,vec2(bR.x/6.3,bR.y/1.2)).rgb,wR);',
          '  vec3 scS=mix(vec3(0.074,0.058,0.040),vec3(0.125,0.102,0.074),smoothstep(0.45,0.66,sR.b*0.6+dR.g*0.25+gR.g*0.15)*smoothstep(0.2,0.5,vPend)); float erS=smoothstep(0.44,0.6,gR.b*0.45+dR.g*0.35+dR.b*0.2+0.35*(0.42-vPend)); scS=mix(scS,vec3(0.040,0.052,0.021)*(0.6+0.9*dR.b),erS*0.9);',      // terra, banchi di tufo a strati e cespi dove è meno ripido: colori e disegno sono schema
          '  diffuseColor.rgb=mix(diffuseColor.rgb,scS*(0.62+0.76*dR.r),ripS*0.92); }'].join(A)
          :'float ripS=smoothstep(0.10,0.36,vPend); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.105,0.083,0.058),vec3(0.078,0.096,0.042),smoothstep(0.35,0.65,pe))*(0.8+0.4*pe),ripS*0.85);',
        /* da vicino il terreno prende una grana più fine (ciuffi, sassi), che sfuma quando ci si allontana e non sfarfalla */
        /* 24 novembre 2026: la grana più fine (g2, passo di 5 cm) si spegne prima dell'altra e il contrasto è più basso: da vicino era una puntinatura dura */
        'float fwS=max(fwidth(vXZ.x),fwidth(vXZ.y)); float vic=1.0-smoothstep(0.03,0.14,fwS); float vic2=1.0-smoothstep(0.015,0.06,fwS);',
        TV?'vic*=1.0-uVeste; vic2*=1.0-uVeste;':'',      // con la veste la grana da vicino la danno le trame d'erba e di terra: due letture in meno
        'if(vic>0.0){ float g1=texture2D(map,vUv*9.0).r; float g2=texture2D(map,vUv*31.0+0.37).r; float ch=sin(vXZ.x*3.1+sin(vXZ.y*2.3)*1.9)*sin(vXZ.y*2.7+sin(vXZ.x*1.9)*2.1);',
        '  diffuseColor.rgb*=1.0+vic*((g1-0.9)*1.35+0.06*ch)+vic2*(g2-0.9)*0.8; }',
        /* lontano dalla città il terreno diventa una carta antica: fondo color pergamena, tratteggio a inchiostro */
        'float lont=smoothstep(480.0,820.0,length(vXZ));',
        'vec3 carta=vec3(0.83,0.74,0.56)*(0.95+0.05*sin(vXZ.x*0.09)*sin(vXZ.y*0.09));',
        'float tratto=1.0-0.3*smoothstep(0.9,1.0,sin((vXZ.x+vXZ.y)*0.4))*smoothstep(0.25,0.8,lont);',
        'diffuseColor.rgb=mix(diffuseColor.rgb,carta*tratto,lont);'].join(A))
      .replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+A+'reflectedLight.directSpecular*=1.0-0.9*uTardo;');      // 27 dicembre 2026: terra ed erba non riflettono il sole radente
  };
  var suolo=new THREE.Mesh(geo,matSuolo);
  suolo.receiveShadow=true; suolo.userData.gruppo='suolo'; scene.add(suolo); RM.suolo=suolo;
  suolo.renderOrder=.5; cielo.renderOrder=.6;      // il suolo, poi il cielo, dopo tutto il resto dell'opaco (26 novembre 2026): la profondità già scritta da case e monumenti scarta i loro pixel coperti prima di colorarli (lo shader del suolo è il più caro: 0,3-0,7 millesimi in meno a fotogramma sulla Radeon di prova). Prima e dopo i valori interi (le macchie d'appoggio a 1, l'acqua a 2-3) l'ordine resta quello di prima; l'immagine è la stessa
  /* la quota del terreno come è disegnato (triangolo per triangolo): fra un vertice e l'altro della maglia RM.h, più fine, può uscirne di qualche metro sui bordi delle terrazze.
     Le strade la seguono, così non galleggiano e non affondano (23 novembre 2026) */
  var N=S+1, inv=function(v){ var s=v<0?-1:1, a=Math.min(1,Math.abs(v)/3400), t=a; for(var k=0;k<12;k++){ var t2=t*t, t6=t2*t2*t2; t-=(.2*t+.05*t2*t+.75*t6*t-a)/(.2+.15*t2+5.25*t6); if(t>1) t=1; } return s*t; };      // (25 novembre 2026) il ciclo non aveva le graffe e faceva un passo solo: oltre 1,5 km dal Foro la cella cercata era sbagliata (fino a 130 celle) e strade, rampe dei ponti e figure prendevano la quota di un altro punto (Flaminia a ponte Milvio 105 m sotto terra); col tetto a 1 dodici passi bastano ovunque (scarto sotto un milionesimo di cella)
  /* L'inversa serve solo a scegliere la cella. In una unità cade al massimo un bordo (passo minimo 1360/S).
     Vicino al bordo manteniamo i dodici passi storici, anche per gli arrotondamenti esattamente sul vertice. */
  var bordi=new Float64Array(N), celleSuolo=new Uint16Array(6800);
  for(i=0;i<N;i++) bordi[i]=curva(i*2/S-1);
  for(var u=0,ic=0;u<celleSuolo.length;u++){
    while(ic<S-1 && bordi[ic+1]<=u-3400) ic++;
    celleSuolo[u]=ic;
  }
  function cellaSuolo(v){
    if(v<=-3400) return 0;
    if(v>=3400) return S-1;
    var j=celleSuolo[Math.floor(v)+3400];
    if(v>bordi[j+1]) j++;
    if(v-bordi[j]>1e-4 && bordi[j+1]-v>1e-4) return j;
    return Math.max(0,Math.min(S-1,Math.floor((inv(v)+1)*S/2)));
  }
  RM.hSuolo=function(x,z){
    var ix=cellaSuolo(x), iz=cellaSuolo(z);
    var x0=bordi[ix], x1=bordi[ix+1], z0=bordi[iz], z1=bordi[iz+1], fx=(x-x0)/(x1-x0), fz=(z-z0)/(z1-z0);
    var a=pos.getY(iz*N+ix), b=pos.getY((iz+1)*N+ix), c=pos.getY((iz+1)*N+ix+1), d=pos.getY(iz*N+ix+1);      // i due triangoli della cella: (a,b,d) e (b,c,d), come in PlaneGeometry
    return fx+fz<=1 ? a+(d-a)*fx+(b-a)*fz : c+(b-c)*(1-fx)+(d-c)*(1-fz);
  };
  RM.suoloTri=function(x,z){      // il triangolo della maglia del suolo (posizione nell'indice) sotto un punto: lo usa ripianiVie (4 dicembre 2026)
    var ix=cellaSuolo(x), iz=cellaSuolo(z);
    var x0=bordi[ix], x1=bordi[ix+1], z0=bordi[iz], z1=bordi[iz+1];
    return 2*(iz*S+ix)+((x-x0)/(x1-x0)+(z-z0)/(z1-z0)<=1?0:1);
  };
}

/* nastro steso sul terreno lungo una linea */
RM.nastro=function(linea,larga,materiale,alza,quotaFissa,attrib){      // attrib(x,z): un numero per punto del nastro (aTenuta, per le strade)
  var punti=linea.map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }), piena=larga, STR=quotaFissa==null?(RM.strozzature||[]):[];
  var curva=new THREE.CatmullRomCurve3(punti,false,'catmullrom',.35), n=Math.max(20,Math.round(curva.getLength()/(larga<.5?1:3))), v=[], uv=[], idx=[], at=[], k, p, t, nx, nz, y1, y2;
  for(k=0;k<=n;k++){
    p=curva.getPointAt(k/n); t=curva.getTangentAt(k/n); nx=-t.z; nz=t.x;
    larga=piena; for(var q=0;q<STR.length;q++){ var dq=Math.hypot(p.x-STR[q][0],p.z-STR[q][1]); if(dq<STR[q][2]) larga=Math.min(larga,STR[q][3]+(piena-STR[q][3])*RM.sfuma(STR[q][2]*.35,STR[q][2],dq)); }      // sotto un arco la strada si stringe alla luce del fornice      // a passo costante lungo la via: con getPoint i tratti lunghi restavano radi e il terreno copriva la strada
    var hq=RM.hSuolo||RM.h; y1=quotaFissa!=null?quotaFissa:hq(p.x+nx*larga,p.z+nz*larga)+alza; y2=quotaFissa!=null?quotaFissa:hq(p.x-nx*larga,p.z-nz*larga)+alza;
    v.push(p.x+nx*larga,y1,p.z+nz*larga, p.x-nx*larga,y2,p.z-nz*larga); uv.push(0,k/2,1,k/2);
    if(attrib){ var va=attrib(p.x,p.z); at.push(va,va); }
    if(k<n){ var a=k*2; idx.push(a,a+2,a+1, a+1,a+2,a+3); }
  }
  var g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
  if(attrib) g.setAttribute('aTenuta',new THREE.Float32BufferAttribute(at,1));
  var m=new THREE.Mesh(g,materiale); m.receiveShadow=true; m.userData.gruppo='strade'; m.renderOrder=.4; scene.add(m); m.userData.curva=curva; return m;
};
/* strade (le vie strette del centro prendono la quota ogni 10 m, le altre ogni 30: con 30 m sulla Velia il nastro affondava nel terreno e la via Sacra sembrava a pezzi; 23 novembre 2026) */
var matStrada=new THREE.MeshStandardMaterial({color:RM.col(0xcdbfa3),roughness:1,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
/* Veste del PC: le strade non sono più nastri color crema ma lastricate di basalto («silex»), grigie e scurite dove passano le ruote, con i margini di terra e polvere più chiari;
   da vicino i poligoni del basolato, ognuno col suo tono; nella città che si svuota l'erba le invade a chiazze (dove la gente resta, nei nuclei, la scena non lo sa: è una media).
   I marciapiedi rialzati e le crepidini lungo le vie consolari sono resi solo col colore: uno schema. */
/* Strade lastricate e strade in rovina (27 novembre 2026; l'utente: «le strade devono essere lastricate appunto. Almeno all'epoca romana»; «Tra le rovine segna anche le strade
   che vanno in rovina»; fonti in src/testi/vita-roma-fonti.md, «Strade e rovine»). In città le vie si lastricano di selce (Livio XLI 27, 5: «uias sternendas silice in urbe»):
   poligoni di lava basaltica «fitted and jointed with the greatest nicety», con ai lati marciapiedi rialzati «strewed with gravel» (Smith, voce Viae). Il basolato è una trama
   disegnata una volta (trameBasoli: poligoni con le fughe) e ripetuta nel mondo: i mipmap la filtrano, così da mezza distanza si leggono ancora le pietre e da
   lontano resta il loro tono medio, senza moiré. Ai lati la fascia chiara del marciapiede col suo cordolo. Larghezza dei marciapiedi schema; i basoli dal 3 dicembre 2026
   sono di circa 60 cm (prima un metro), misurati a occhio su tre fotografie di Pompei contro le pietre di passaggio e i cordoli (src/testi/vita-roma-fonti.md, «Strade e incroci»).
   Il degrado viene dalla città: tStatoV (riempita da js/citta.js, RM.statoVie) dice per ogni punto quanto sono lasciate le case attorno e da quanto (G), quanto erano fitte
   e alte (B: più macerie nei vicoli) e se attorno ci sono case (A; dove non ce ne sono, fuori, vale uEsternoV); uAnnoV è la manutenzione che cala per tutti dopo il V secolo.
   Coi decenni: erba nelle fughe, basoli sconnessi e mancanti (i primi a sparire sono sempre gli stessi: la scelta sta nella trama), terra e calcinacci a chiazze, poi la via si
   stringe a un sentiero di terra battuta in mezzo all'erba. Le vie ancora battute (aTenuta: i percorsi dell'Itinerario di Einsiedeln e del pellegrino, RM.posa) tengono pulita
   la striscia di mezzo: lastricata fino al 700; fra il 700 e l'800 (anni nostri) il selciato lascia il posto a un battuto chiaro di terra con schegge di marmo e laterizio
   (15 dicembre 2026, riserva 1363: Meneghini, «Le strade di Roma nel Medioevo», p. 287 e pp. 303-304, letto in src/testi/dossier/vie-medioevo.md: le vie ancora in uso
   avevano «perlopiù» perduto i selciati; la regola è sua su quattro scavi, estesa da noi alle altre vie). Restano lastricati la piazza del Foro Romano e la via Sacra fino
   all'arco di Tito (p. 296); il clivus ad Carinas, l'altra eccezione della fonte (pp. 294-295), non ha una via nel modello. Il modo e il ritmo del degrado sono schema:
   nessuna fonte letta descrive il lastricato rotto. */
RM.statoVie={tex:{value:new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat)}, box:{value:new THREE.Vector4(-340,-390,1/680,1/820)}, anno:{value:0}, esterno:{value:0}, annoC:{value:0}};      // annoC: l'anno, per i vicoli che un monumento copre (js/citta.js)
function trameBasoliVecchiaT(){ var W=512, N=12, r=RM.casuale(4242), C=[], i, j, k, x, y;      // N x N basoli per piastrella, centri a caso in una griglia (poligoni di Voronoi, che si ripetono senza giunte)
  for(j=0;j<N;j++) for(i=0;i<N;i++) C.push([(i+.5+(r()-.5)*.8)/N,(j+.5+(r()-.5)*.8)/N,.45+.55*r(),r()]);
  var cv=document.createElement('canvas'); cv.width=cv.height=W; var g=cv.getContext('2d'), im=g.createImageData(W,W), D=im.data, G=.0055;      // G: la fuga, circa 6 cm
  for(y=0;y<W;y++) for(x=0;x<W;x++){ var u=(x+.5)/W, v=(y+.5)/W, ci=Math.floor(u*N), cj=Math.floor(v*N), d1=9, d2=9, s=0;
    for(j=-1;j<=1;j++) for(i=-1;i<=1;i++){ var ii=(ci+i+N)%N, jj=(cj+j+N)%N, c=C[jj*N+ii], cx=c[0]+Math.floor((ci+i)/N)-u, cy=c[1]+Math.floor((cj+j)/N)-v, dd=cx*cx+cy*cy;
      if(dd<d1){ d2=d1; d1=dd; s=jj*N+ii; } else if(dd<d2) d2=dd; }
    d1=Math.sqrt(d1); d2=Math.sqrt(d2); var e=(d2-d1)/2, fu=1-Math.min(1,Math.max(0,(e-G*.5)/G)), bo=Math.min(1,e/(G*3.2)), o=(y*W+x)*4;
    D[o]=Math.round(255*(1-fu)*C[s][2]*(.72+.28*bo)); D[o+1]=Math.round(255*fu); D[o+2]=Math.round(255*C[s][3]); D[o+3]=255; }      // R tono della pietra (spigoli consumati più scuri), G la fuga, B un numero per pietra
  g.putImageData(im,0,0);
  var t=new THREE.CanvasTexture(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); return t; }
/* Il basolato di Roma, rifatto il 22 dicembre 2026 (notte; l'utente: «Rifai marmi, travertino, strade»): pietre di taglie diverse (un reticolo di 1,8 m diviso in 3x3, 3x4, 4x4 o 4x5 pietre di 36-60 cm, ognuna col suo centro spostato e un peso: diagramma di potenza,
   spigoli diritti e 4-6 lati, non esagoni), giunti di 1,4-2,6 cm (le fotografie di via Sacra, Appia e via Biberatica: 1-3 cm), ogni pietra col suo tono (un terzo scure), bombata al centro e consumata ai bordi, un poco inclinata.
   Canali: R tono della pietra (senza il giunto), G giunto, B numero per pietra, A distanza dal giunto compressa, 255*(1-exp(-e/9 cm)): fitta vicino al giunto, e da sola fa il dorso bombato della pietra: da vicino lo shader ne ricava giunto, bordo smussato e altezza, e piega la normale (matStrada); da lontano resta la sola G filtrata. Le misure sono schema nostro dalle fotografie guardate (src/prove/notte/strade.md), non rilievi. Disegnata una volta all'apertura. */
function trameBasoliDati(W,r){ var L=7.2, NG=4, CL=L/NG, MG=.5, i, j, k, x, y, n=0, px=[], py=[], pw=[], pt=[], pb=[], ph=[], pa=[], pr=[], pz=[];
  for(j=0;j<NG;j++) for(i=0;i<NG;i++){ var q=r(), nx=q<.35?3:q<.5?3:q<.65?4:q<.9?4:q<.95?4:5, ny=q<.35?3:q<.5?4:q<.65?3:q<.9?4:q<.95?5:4, sx=CL/nx, sy=CL/ny, a, b;
    for(b=0;b<ny;b++) for(a=0;a<nx;a++){ var cx=i*CL+(a+.5+(r()-.5)*.4)*sx, cy=j*CL+(b+.5+(r()-.5)*.4)*sy, s=Math.sqrt(sx*sy), qq=r();
      px.push(cx); py.push(cy); pw.push(Math.pow(.28*s,2)*(.6+.8*r())); pt.push(qq<.33?.06+.34*r():.42+.46*r()); pb.push(r()); ph.push(r()); pr.push(.5*s); n++; } }
  var cell=W/NG, lst=[], ox, oy, ci, cj;
  for(cj=0;cj<NG;cj++) for(ci=0;ci<NG;ci++){ var x0=ci*CL-MG, x1=(ci+1)*CL+MG, y0=cj*CL-MG, y1=(cj+1)*CL+MG, v=[];
    for(k=0;k<n;k++) for(oy=-1;oy<=1;oy++) for(ox=-1;ox<=1;ox++){ var ex=px[k]+ox*L, ey=py[k]+oy*L; if(ex>=x0&&ex<=x1&&ey>=y0&&ey<=y1) v.push(ex,ey,pw[k],k); }
    lst.push(new Float32Array(v)); }
  var D=new Uint8Array(W*W*4), K=L/W, sm=function(a,b,t){ t=Math.min(1,Math.max(0,(t-a)/(b-a))); return t*t*(3-2*t); };
  for(cj=0;cj<NG;cj++) for(ci=0;ci<NG;ci++){ var V=lst[cj*NG+ci], m=V.length;
    for(y=cj*cell;y<(cj+1)*cell;y++) for(x=ci*cell;x<(ci+1)*cell;x++){ var X=(x+.5)*K, Y=(y+.5)*K, d1=1e9, d2=1e9, i1=0, i2=0;
      for(k=0;k<m;k+=4){ var dx=X-V[k], dy=Y-V[k+1], dd=dx*dx+dy*dy-V[k+2]; if(dd<d1){ d2=d1; i2=i1; d1=dd; i1=k; } else if(dd<d2){ d2=dd; i2=k; } }
      var ex=V[i2]-V[i1], ey=V[i2+1]-V[i1+1], e=(d2-d1)/(2*Math.sqrt(ex*ex+ey*ey)), s1=V[i1+3], s2=V[i2+3], hj=(ph[s1]+ph[s2])*.5, jw=.009+.008*hj,
          fu=1-sm(jw-.002,jw+.004,e), ed=sm(jw,jw+.035,e), rs=pr[s1], dm=1-Math.pow(1-Math.min(1,e/(.6*rs)),2), hh=Math.imul(x,374761393)+Math.imul(y,668265263)|0;
      hh=Math.imul(hh^(hh>>>13),1274126177); hh^=hh>>>16; var gr=1+((hh>>>0)/4294967296-.5)*.12, tv=Math.min(1,pt[s1]*(.9+.18*dm)*(.88+.12*ed)*gr), o=(y*W+x)*4;
      D[o]=Math.round(255*(.29+.71*tv)); D[o+1]=Math.round(255*fu); D[o+2]=Math.round(255*pb[s1]); D[o+3]=Math.round(255*(1-Math.exp(-e/.09))); } }
  return D; }
function trameBasoli(){ var W=512, t0=performance.now(), t=new THREE.DataTexture(trameBasoliDati(W,RM.casuale(4242)),W,W,THREE.RGBAFormat);
  t.wrapS=t.wrapT=THREE.RepeatWrapping; t.minFilter=THREE.LinearMipmapLinearFilter; t.magFilter=THREE.LinearFilter; t.generateMipmaps=true; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); t.needsUpdate=true;
  RM.trameBasoliMs=performance.now()-t0; return t; }
/* Il travertino delle piazze, lastra per lastra (20 dicembre 2026, giro fra Marcello e Balbo; l'utente: «Fai il disegno in alta definizione, come quello della curia di prima?»).
   Fino a oggi il travertino era la trama dei basoli (poligoni) tinta di chiaro: dall'alto una distesa uniforme. Ora le lastre sono rettangolari, come nelle fotografie GUARDATE: Vitti 2010,
   pp. 562-563, figg. 10-12 (lo scavo del 2007 ai piedi del teatro di Marcello: corsi sfalsati, giunti larghi e scuri, spigoli consumati, rappezzi; lastre di 1,20-1,40 x 0,60-0,70 m, quelle
   accanto al teatro seguono la curva della cavea, quelle fra i templi sono quasi a squadra coi podi); il lastricato del Lacus Curtius nel Foro (Wikimedia Commons, RomaForoRomanoLacusCurtius.jpg:
   grigio, lastre in file lunghe, spigoli tondi, pori, erba nei giunti). Nella piazza del circo Flaminio lastre di 1,30-2,10 x 1,33 m (Notizie degli Scavi, fascicolo
   src/testi/dossier/fori-e-riva-tevere.md, 14.1) parallele ai portici, con la cunetta a 11 m dalle colonne. Tinte, vene, macchie e rotture sono disegno nostro.
   Tre scale, ognuna spenta prima di scendere sotto il pixel (dx e dy: quanto si sposta il punto da un pixel all'altro): da vicino vene, pori allungati, crepe e spigoli; a mezza
   distanza i corsi e il tono di ogni lastra; dall'alto i gruppi di lastre, le macchie larghe e la cunetta. Esce il colore; tb prende tono, giunto e numero della lastra, così erba,
   lastre mancanti e terra degli anni tardi (codice delle strade, sotto) agiscono sulle lastre; lu dice quanto si è lontani. Niente seno (sui telefoni). Solo geometria del piano: nessuna
   trama, nessun programma in più. */
var TRAV_GLSL=['float hT(vec2 i){ vec2 q=fract(i*vec2(0.1031,0.103)); q+=dot(q,q.yx+33.33); return fract((q.x+q.y)*q.x); }',
  'float nT(vec2 p){ vec2 i=floor(p); vec2 f=p-i; f=f*f*(3.0-2.0*f); return mix(mix(hT(i),hT(i+vec2(1.0,0.0)),f.x),mix(hT(i+vec2(0.0,1.0)),hT(i+vec2(1.0,1.0)),f.x),f.y); }',
  'float giT(float d,float jw,float w,float passo){ float c=(1.0-smoothstep(jw-w,jw+w,d))*min(1.0,jw/w); return mix(c,2.0*jw/passo,smoothstep(0.22,0.55,w/passo)); }',      // un giunto largo 2 jw visto con un pixel largo 2 w; quando il pixel si avvicina al passo dei giunti resta la media
  'vec3 travT(vec2 p,vec2 dx,vec2 dy,vec4 mS,vec4 mM,vec4 mL,out vec4 tb,out float lu){',
  '  vec2 c=p-vec2(-50.455,9.595); float r=length(c); vec2 a=vec2(0.883,0.469); vec2 q; float L=0.17; float H=0.133; float sem=0.0; float giro=0.0;',
  '  if(r<7.475 && c.x*0.3258-c.y*0.9454>-0.2){ H=0.065; float rr=(floor(r/H)+0.5)*H; giro=floor(6.28318*rr/0.13+0.5); L=6.28318*rr/giro; a=vec2(-c.y,c.x)/r; q=vec2((atan(c.y,c.x)/6.28318+0.5)*giro*L,r); sem=311.0; }',      // attorno alla cavea: i corsi sono cerchi
  '  else { if(p.x>-50.2 && p.y<3.055){ a=vec2(1.0,0.0); L=0.13; H=0.065; sem=127.0; } else if(p.x>-46.5){ a=vec2(-0.3262,-0.9453); L=0.14; H=0.07; sem=509.0; } q=vec2(dot(p,a),dot(p,vec2(-a.y,a.x))); }',      // davanti ad Apollo e Bellona; Foro Olitorio (parallele alle fronti dei templi); se no la piazza del circo
  '  vec2 b=vec2(-a.y,a.x); float px=0.6*(abs(dot(dx,a))+abs(dot(dy,a)))+0.0002; float py=0.6*(abs(dot(dx,b))+abs(dot(dy,b)))+0.0002;',      // mezzo pixel lungo il corso e di traverso
  '  float v=q.y/H; float m=floor(v+0.5); float ey=v-m-0.07*(hT(vec2(m,sem+3.0))-0.5)*step(giro,0.5); float j=ey<0.0?m-1.0:m; ey=abs(ey)*H;',
  '  float Lj=giro>0.5?L:L*(0.92+0.17*hT(vec2(j,sem+17.0))); float u=q.x/Lj+hT(vec2(j,sem+29.0)); float k=floor(u+0.5); float kk=giro>0.5?mod(k,giro):k; float ex=u-k-0.26*(hT(vec2(kk,j+sem))-0.5);',
  '  float i=ex<0.0?k-1.0:k; float sx0=(u-i-0.5)*Lj; if(giro>0.5) i=mod(i,giro); ex=abs(ex)*Lj; vec2 id=vec2(i,j+sem); float h1=hT(id); float h2=hT(id+vec2(57.0,11.0)); float h3=hT(id+vec2(13.0,83.0));',
  '  lu=smoothstep(0.3,0.9,max(px/L,py/H)*2.0); float vi=1.0-smoothstep(0.0016,0.0045,max(px,py));',      // lu: le lastre si fondono nella media; vi: il disegno fine, spento quando un pixel copre 4-5 cm
  '  float jw=0.0007+0.0011*h3; float irr=vi>0.0?(nT(q*47.0)+nT(q*131.0+3.0)-1.0)*0.0016*vi:0.0; float gx=giT(ex+irr,jw,px,Lj); float gy=giT(ey+irr,jw*1.15,py,H); float gi=max(gx,gy);',
  '  float gr=nT(q/vec2(1.15,0.75)+sem); float gr2=nT(p/3.1+7.0); float to=mix(0.5,h1,1.0-lu);',      // gruppi di lastre di circa 10 m, e di 30
  '  vec3 col=vec3(0.384,0.381,0.366)*(0.74+0.36*to)*(0.76+0.48*gr)*(0.72+0.56*gr2);',
  '  float sc=step(0.9,h2); float ch=step(h2,0.07); col=mix(col,vec3(0.25,0.25,0.242),sc*0.55*(1.0-lu)); col=mix(col,vec3(0.55,0.53,0.48),ch*0.45*(1.0-lu));',      // una lastra su dieci grigio scura, poche chiare: rappezzi
  '  col=mix(col,col*vec3(0.9,0.97,1.03),h3*0.5*(1.0-lu)); col=mix(col,vec3(0.25,0.238,0.215),0.62*smoothstep(0.46,0.72,mS.r*0.5+mL.g*0.5)+0.3*smoothstep(0.5,0.75,mL.r)); col*=0.93+0.14*mM.r;',      // macchie larghe: polvere, acqua, passi
  '  if(vi>0.0){ vec2 s=vec2(sx0,q.y-(j+0.5)*H); float an=(h3-0.5)*0.7+step(0.85,h1)*1.5; vec2 ca=vec2(1.0-an*an*0.5+an*an*an*an/24.0,an-an*an*an/6.0+an*an*an*an*an/120.0); vec2 z=vec2(s.x*ca.x+s.y*ca.y,s.y*ca.x-s.x*ca.y)+vec2(h1,h2)*9.0;',      // z: il verso dei letti della pietra, lastra per lastra
  '    float ond=nT(z*vec2(22.0,30.0)); float ve=nT(vec2(z.x*16.0,z.y*210.0+ond*2.2))*0.6+nT(vec2(z.x*34.0+5.0,z.y*520.0+ond*3.0))*0.4; col*=1.0+vi*(0.34*(ve-0.5)); col=mix(col,col*vec3(1.05,0.96,0.83),vi*smoothstep(0.55,0.8,ve)*0.7);',      // vene: fasce di 1-5 cm, ondulate
  '#ifndef TRAV_LIEVE',      // sui telefoni (TEL_DEF) niente pori: con la camera a terra in mezzo alla piazza il travertino costava 0,8 ms in più (20 dicembre 2026)
  '    float fin=1.0-smoothstep(0.0005,0.0014,max(px,py)); if(fin>0.0){ float let=nT(vec2(z.x*7.0,z.y*95.0+ond*1.4)+40.0); for(int n=0;n<2;n++){ float fn=float(n); vec2 sca=mix(vec2(118.0,460.0),vec2(44.0,190.0),fn); vec2 po=vec2(z.x*sca.x,z.y*sca.y+ond*2.4)+fn*17.0; po.x+=hT(vec2(floor(po.y),5.0)); vec2 ip=floor(po); float hp=hT(ip+fn*31.0); float hq=fract(hp*37.7); vec2 fp=po-ip-vec2(0.4+0.2*hq,0.4+0.2*fract(hp*91.3));',
  '      float gra=0.35+0.65*hq; fp.y+=(nT(po*vec2(3.0,1.0)+9.0)-0.5)*0.5; float bu=(1.0-smoothstep(0.45,1.0,length(fp*vec2(2.1,2.7)/gra)))*step(mix(0.97,mix(0.6,0.86,fn),smoothstep(0.45,0.75,let)),hp); col*=1.0-(0.34+0.2*fn)*bu*fin; } }',      // pori allungati lungo i letti della pietra, fitti solo in certe fasce: piccoli di 2-6 cm, e rari di 8-15 (misure a occhio)
  '#endif',
  '    float or=min(ex,ey); col*=1.0-vi*0.14*(1.0-smoothstep(0.0,0.006,or-jw+irr)); col*=1.0+vi*0.07*smoothstep(0.004,0.009,or)*(1.0-smoothstep(0.009,0.02,or));',      // spigoli consumati
  '    if(h3>0.86){ float ct0=s.x-0.05*(h1-0.5)-(h2-0.5)*1.2*s.y-(nT(vec2(q.y*75.0,j))-0.5)*0.012; float cr=abs(ct0); float cw=0.0004+0.0006*h1; float cg=(1.0-smoothstep(cw-px,cw+px,cr))*min(1.0,cw/px); gi=max(gi,cg*0.8); col*=1.0+vi*0.1*(step(0.0,ct0)-0.5); }',      // una lastra su sette è rotta
  '    float sch=smoothstep(0.62,0.74,mM.g)*(1.0-smoothstep(0.0,0.012,or)); gi=max(gi,sch*0.6*vi); }',      // sbreccature lungo i bordi
  '  col=mix(col,vec3(0.066,0.062,0.055)*(0.8+0.5*mM.r),gi*0.9);',
  '  vec2 pz=p-vec2(-55.71,-0.26); float lz=dot(pz,vec2(0.883,0.469)); float tz=dot(pz,vec2(-0.469,0.883))-1.1; float cun=smoothstep(-17.2,-17.1,lz)*(1.0-smoothstep(-1.75,-1.6,lz)); if(lz<-25.0){ cun=smoothstep(2.3,2.5,tz)*(1.0-smoothstep(8.1,8.3,tz)); tz=lz+25.95; }',      // la cunetta: lungo i portici, dall'edificio dei Calderari al propileo, e al piede del ciglio di nord-ovest (20 dicembre 2026, terzo giro)
  '  if(cun>0.0 && abs(tz)<0.6){ float wc=py; float ct=abs(tz); float so=(1.0-smoothstep(0.0175-wc,0.0175+wc,ct))*min(1.0,0.0175/wc); float ci=(1.0-smoothstep(0.03-wc,0.03+wc,ct))*min(1.0,0.03/wc); col*=1.0-cun*0.42*(1.0-smoothstep(0.03,0.16+0.36*mS.g,ct)); col=mix(col,vec3(0.38,0.372,0.35),cun*ci*0.5*(1.0-so)); col=mix(col,vec3(0.135,0.125,0.105)*(0.75+0.5*mM.r),cun*so*0.92); gi=max(gi,cun*so); }',      // 35 cm di canale scuro, il bordo chiaro, l'acqua che macchia le lastre vicine
  '  tb=vec4(mix(0.6,0.35+0.55*h1,1.0-lu)*(1.0-gi),gi,mix(0.5,h2,1.0-lu),min(ex,ey)); return col; }'].join(String.fromCharCode(10));      // tb.a: quanto il punto dista dal giunto più vicino (la terra che entra dalle fughe, nel codice delle strade)
RM.annoStrade={value:0}; RM.moduli.push(function(anno){ RM.annoStrade.value=anno; });      // l'anno per le strettoie delle strade (4 dicembre 2026)
if(RM.VESTE) matStrada.onBeforeCompile=function(sh){ var A=String.fromCharCode(10), TVs=RM.trameVeste(), SV=RM.statoVie, SP=RM.stradePrima, SL=TEL_DEF;
  sh.uniforms.uVeste=RM.vesteU; sh.uniforms.tMacchie={value:TVs.macchie}; sh.uniforms.tBasoli={value:RM.trameBasoli||(RM.trameBasoli=RM.stradePrima?trameBasoliVecchiaT():trameBasoli())};
  sh.uniforms.uTardoS=RM.tardoU; sh.uniforms.tStatoV=SV.tex; sh.uniforms.uBoxV=SV.box; sh.uniforms.uAnnoV=SV.anno; sh.uniforms.uEsternoV=SV.esterno; sh.uniforms.uAnnoC=SV.annoC;
  sh.uniforms.uAnnoS=RM.annoStrade;      // 4 dicembre 2026: fuori dagli anni della porta o dell'arco il vertice va nella posizione larga (aAlt, aTempo: stradeIncroci)
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+A+'attribute float aTenuta; attribute vec2 aIncr; attribute vec3 aAlt; attribute vec2 aTempo; uniform float uAnnoS; varying vec2 vXZs; varying vec2 vUvS; varying float vTen; varying vec2 vInc;').replace('#include <begin_vertex>','#include <begin_vertex>'+A+'if(uAnnoS<aTempo.x || uAnnoS>=aTempo.y) transformed=aAlt;'+A+'vXZs=transformed.xz; vUvS=uv; vTen=aTenuta; vInc=aIncr;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+'varying vec2 vXZs; varying vec2 vUvS; varying float vTen; varying vec2 vInc; uniform float uTardoS; uniform float uVeste; uniform sampler2D tMacchie; uniform sampler2D tBasoli; uniform sampler2D tStatoV; uniform vec4 uBoxV; uniform float uAnnoV; uniform float uEsternoV; uniform float uAnnoC;'+A+'float strP=0.0; vec2 strG=vec2(0.0); vec3 strSx=vec3(0.0); vec3 strSy=vec3(0.0); float strK=0.0; float strR=1.0; vec2 strT=vec2(0.0);'+A+'float dSegV(vec2 p,vec2 a,vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }'+A+(TEL_DEF?'#define TRAV_LIEVE'+A+'#define STR_LIEVE'+A:'')+(RM.stradePrima?'#define STR_PRIMA'+A:'')+TRAV_GLSL)      // dSegV: distanza da un segmento (le eccezioni del battuto, sotto)
    .replace('#include <color_fragment>',['#include <color_fragment>',
      'if(vTen<-0.5 && uVeste<0.5) discard;',      // a «bassa» niente vicoli: resta solo la tinta del suolo
      'if(vTen<-0.61 && vTen>-0.65) discard;',      // 20 dicembre 2026: il nastro della via 23 sotto le lastre della piazza (aTenuta -0,62, stradeIncroci) non si vede mai: non si calcola
      'if(uVeste>0.5){ float sx=(vUvS.x-0.5)*2.0; float bx=abs(sx); vec2 p=vXZs; float fwB=fwidth(vUvS.x)*2.0+0.002;',
      '  vec4 mS=texture2D(tMacchie,p/9.0); vec4 mL=texture2D(tMacchie,p/70.0+0.3); vec4 mM=texture2D(tMacchie,p/2.7+0.61);',
      '  vec4 tb=texture2D(tBasoli,p*1.39);',      // una piastrella ogni 7,2 m, dodici pietre per lato: basoli di circa 60 cm (prima p*0.83, un metro)
      '  vec4 stv=texture2D(tStatoV,(p-uBoxV.xy)*uBoxV.zw);',
      '  float dLoc=mix(uEsternoV,stv.g,smoothstep(0.05,0.35,stv.a)); float dg=1.0-(1.0-dLoc)*(1.0-uAnnoV);',
      '  float vic=step(vTen,-0.5);',      // i vicoli fra le case (js/citta.js, aTenuta negativa): ci sono solo dove attorno ci sono case, e, dove un monumento li copre, fino all'anno del cantiere
      '  float trt=vic*step(-0.9,vTen)*step(vTen,-0.7); float trv=vic*step(-0.65,vTen);',      // 5 dicembre 2026 (archi da vicino, parte 0): aTenuta -0,8 i tratti d'accesso ai monumenti, -0,6 il Foro Olitorio a lastre di travertino, -0,92 il Foro Boario battuto (js/citta.js); tratti e piazze stanno dove la tabella li mette, anche senza case attorno (prima il Foro Boario spariva lontano dalle case)
      '  vec2 dXt=dFdx(vXZs); vec2 dYt=dFdy(vXZs); float lunT=0.0; vec3 tra=vec3(0.0); float cam=0.0; if(trv>0.5){ tra=travT(p,dXt,dYt,mS,mM,mL,tb,lunT); sx=0.0; bx=0.0;',      // 20 dicembre 2026: le lastre di travertino (TRAV_GLSL, sopra); sx a zero: la via 23 sopra la piazza non si stringe a sentiero
      '    if(uAnnoC>560.0 && p.x<-57.0){ float dP=min(min(dSegV(p,vec2(-79.6,-12.5),vec2(-70.9,-7.9)),dSegV(p,vec2(-70.9,-7.9),vec2(-59.6,-1.0))),min(dSegV(p,vec2(-59.6,-1.0),vec2(-58.4,0.9)),min(dSegV(p,vec2(-58.4,0.9),vec2(-58.6,5.0)),dSegV(p,vec2(-58.6,5.0),vec2(-59.3,9.5))))); cam=smoothstep(560.0,700.0,uAnnoC)*(1.0-smoothstep(0.2,0.3,dP+0.16*(mM.r-0.5)+0.1*(mS.b-0.5))); } }',      // cam: negli anni tardi la via 23 attraversa la piazza come pista battuta (i punti sono quelli della voce 23 in src/roma/genera.mjs), se no finirebbe nel nulla al suo orlo
      '  float lontS=uTardoS*smoothstep(90.0,260.0,length(vViewPosition)); float fwS=(fwidth(vXZs.x)+fwidth(vXZs.y))*40.0;',      // negli anni tardi, da lontano (27 novembre 2026): la via lasciata resta una traccia d'erba più scura (come i segni dei tracciati nei campi), la via battuta si schiarisce di polvere; da vicino e fino al 550 nulla cambia. Dal 15 dicembre 2026 qui si calcola anche quante celle di 25 cm (i ciottoli del battuto, sotto) cadono in un pixel, fuori dai rami che dipendono dal punto, perché lì la derivata non è garantita
      '  float hwS=max(vUvS.y,0.05); float latS=bx*hwS; float dOw=latS-(hwS-0.12); float hK=max(0.3-abs(dOw-vInc.x),0.0)/0.3; float fC=min(dOw,vInc.x)-hK*hK*0.075; float fwC=fwidth(fC)+0.002;',      // 3 dicembre 2026: il marciapiede (1,2 m) e il cordolo (30 cm) seguono l'orlo dell'unione delle carreggiate: la propria (dOw) e quelle delle altre vie (vInc, js/base.js, stradeIncroci), con un minimo smussato di 3 m: agli incroci il lastricato è continuo e il marciapiede gira nell'altra via
      '  if(vic>0.5){ if((stv.a<0.1+0.08*mS.r && vTen<-0.95) || (vTen<-1.5 && uAnnoC>=-vTen) || (trv<0.5 && cam<0.5 && mS.g<0.55*uTardoS)) discard; dg=max(dg,max(0.72*uTardoS,0.76*smoothstep(0.2,0.75,stv.r))); if(trv<0.5 && cam<0.5 && dg>0.86+0.08*(mL.r-0.5)) discard; }',
      /* 20 dicembre 2026, terzo giro (l'utente: «Nell'800, da vicino, le chiazze di lastre hanno bordi troppo netti»): prima una lastra o c'era o non c'era, e la chiazza finiva a gradini
         contro il terreno. Ora orT dice quanto la lastra è lontana dall'orlo della chiazza (0 sull'orlo, negativo fuori): avvicinandosi la terra e l'erba entrano dalle fughe e la seppelliscono
         dal bordo verso il mezzo (tb.a, la distanza dal giunto); oltre l'orlo resta un velo di terra che si sfrangia a zolle nel suolo. Lo stesso lungo l'orlo della piazza del circo
         (dO: distanza dal lato di nord-ovest e da quello verso il fiume). Disegno nostro. */
      '  float sepT=0.0; float nO=0.5; if(trv>0.5 && uTardoS>0.0 && cam<0.999){ float pxO=length(dXt)+length(dYt); float fO=1.0-smoothstep(0.01,0.03,pxO); nO=0.25+nT(p*3.3)*0.5+(nT(p*13.0+5.0)-0.5)*0.36; if(fO>0.0) nO+=(nT(p*41.0+9.0)-0.5)*0.3*fO;',
      '    vec2 pO=p-vec2(-55.71,-0.26); float lO=dot(pO,vec2(0.883,0.469)); float tO=dot(pO,vec2(-0.469,0.883)); float dO=lO>-27.0&&lO<3.0&&tO<9.8?min(lO+26.2,9.46-0.0152*(lO+26.0)-tO):9.0;',
      '    float orT=min(mS.g+(0.26*(tb.b-0.5)+0.06)*smoothstep(0.0,0.5,uTardoS)-0.55*uTardoS,0.86+0.18*(tb.b-0.3)+0.08*(mL.r-0.5)-dg)-0.34*uTardoS*(1.0-smoothstep(0.0,0.95,dO+0.6*(nO-0.5)));',
      '    if(cam<0.5 && orT+0.22*(nO-0.5)<-0.075) discard; float afT=clamp(1.0-orT/0.2,0.0,1.4); sepT=max(smoothstep(-0.004,0.012,afT*afT*0.085*(0.1+1.8*nO)-tb.a),1.0-smoothstep(-0.02,0.015,orT+0.1*(nO-0.5)))*(1.0-cam); }',      // fra case lasciate (stv.r) il vicolo diventa subito una traccia di terra: nessuno lo tiene e le macerie lo chiudono (schema); negli anni tardi accanto alle case abitate resta, a chiazze, circa metà dei vicoli come sentieri di terra battuta (schema); lasciati del tutto da tempo (stv.g), spariscono
      '  float ten=max(vTen,cam); float dd=clamp(dg*(1.0-ten*0.75*(1.0-smoothstep(0.2,0.65,bx)))+(mS.r-0.5)*0.3*dg,0.0,1.0); float rub=stv.b;',      // dd: il degrado in questo punto; sulle vie battute la striscia di mezzo resta tenuta
      (SP?'':['  float pxM=min(length(dXt),length(dYt)); float bK=1.0-smoothstep('+(SL?'6e-4,1.8e-3':'9e-4,3e-3')+',pxM); float bas=(1.0-vic)*(1.0-trv); float eM=-0.09*log(max(0.02,1.0-tb.a)); float aaJ=max(0.0025,pxM*7.0); float gJ=1.0-smoothstep(0.013-aaJ,0.013+aaJ,eM); if(trv<0.5){ tb.g=mix(tb.g,gJ,bK); tb.r*=1.0-tb.g; }',      // il giunto da vicino si calcola dalla distanza (A, in metri): niente scalini dove un pixel è più piccolo di un texel; da lontano resta G, filtrata; // 22 dicembre 2026 (strade): bK, quanto il pixel è piccolo sull'asse corto (1 = pieno sotto circa 15 m, 0 = spento oltre 50 m): il rilievo, il lucido e i solchi valgono solo per lui
        '  float lcS=hwS>0.30?0.5*(hwS-0.12):0.0; float drS=abs(abs(latS-lcS)-0.065); float fwL=fwidth(latS)+0.0012;',
        '  float rut='+(SL?'0.0':'(1.0-smoothstep(0.003,0.0115+fwL,drS))*(1.0-smoothstep(0.1,0.3,dd))*bas*(1.0-step(0.0,fC))*(0.5+0.5*smoothstep(0.3,0.7,mS.g*0.6+mL.r*0.4))')+';',      // solchi delle ruote: due per corsia, a 1,3 m di interasse (Pompei; schema nostro), larghi 17 cm e profondi 4; spenti dove la via è lasciata
        '  float hS=0.0009*smoothstep(0.006,0.05,eM)+0.012*smoothstep(-fwC,fwC,fC)+0.003*(smoothstep(-0.03-fwC,-0.03+fwC,fC)-smoothstep(-fwC,fwC,fC))-0.0011*rut; strG=vec2(dFdx(hS),dFdy(hS))*bK*bas; strSx=dFdx(-vViewPosition); strSy=dFdy(-vViewPosition); strK=bK*bas; strT=(vec2(fract(tb.b*7.31),fract(tb.b*13.7))-0.5)*0.11*(1.0-tb.g)*strK;',
        (renderer.capabilities.isWebGL2&&!SL?'  if(bK>0.0 && bas>0.5){ vec4 grS=textureGrad(tMacchie,p*2.9+tb.b*3.0,dXt*2.9,dYt*2.9); vec4 grF=textureGrad(tMacchie,p*11.0,dXt*11.0,dYt*11.0); tb.r*=1.0+bK*(0.75*(grS.g-0.5)+0.7*(grF.b-0.5)); }':'  '),      // la grana della lava da vicino: chiazze di usura e pori
        // altezza in unità di scena: circa 9 mm dal giunto alla cima, piana, con l'orlo smussato in 5 cm (il dorso bombato dalla distanza dal giunto faceva piramidi con gli spigoli a gradini, e contro sole la via era bianca); ogni pietra appena inclinata per conto suo (strT), così il sole ne accende una sì e una no, gradino ottico di 12 cm alla crepidine, cordolo 3 cm; le derivate si prendono qui, fuori da ogni ramo
        '  strP=smoothstep(0.02,0.06,eM)*(0.3+0.4*smoothstep(0.2,0.8,tb.r)+0.3*rut)*(1.0-smoothstep(0.1,0.4,dd))*bas*bK;'].join(A)+A),
      '  if(trv>0.5 && uTardoS<=0.0 && dd<0.06 && uAnnoC<700.0) diffuseColor.rgb=tra; else {',      // 20 dicembre 2026, terzo giro (riserva 1537): una lastra intera nell'età imperiale è già finita qui; sotto 0,06 di degrado tutto ciò che segue dava lo stesso colore (ogni soglia parte da 0,08 in su) e costava quanto le lastre stesse
      '  float crep=smoothstep(-fwC,fwC,fC)*(1.0-vic); float cordo=smoothstep(-0.03-fwC,-0.03+fwC,fC)*(1.0-crep)*(1.0-vic); float solco=1.0-smoothstep(0.0,0.07+fwB,abs(bx-0.36));',      // marciapiede, cordolo, solchi delle ruote
      (SP?'  vec3 sel=vec3(0.075,0.078,0.085)*(0.55+0.7*tb.r)*(1.0+0.14*(mS.b-0.5))*(1.0-0.14*solco);':'  vec3 sel=vec3(0.068,0.0707,0.0771)*(0.55+0.7*tb.r)*(1.0+0.14*(mS.b-0.5))*(1.0-0.12*strP);'),      // selce: lava basaltica grigio scura, ogni pietra col suo tono (con la trama nuova i giunti sono più sottili e la media sale del 9%: la base scende di altrettanto, così da lontano il tono non cambia)
      '  sel=mix(sel,vec3(0.26,0.24,0.21)*(0.7+0.6*tb.r)*(1.0-0.4*tb.g),0.8*vic*(1.0-trt)*(1.0-trv));',      // nei vicoli, senza solchi di ruote, la selce è coperta di polvere e fango (resa: se no, fra le case all'ombra, restava una riga nera)
      '  vec3 col=mix(mix(sel,vec3(0.4,0.39,0.37)*(0.85+0.25*tb.r),cordo),vec3(0.47,0.43,0.36)*(0.88+0.24*mM.r),crep);',
      '  col=mix(col,vec3(0.32,0.28,0.21)*(0.9+0.2*mS.g),smoothstep(hwS-0.035,hwS,latS)*crep);',
      '  col=mix(col,vec3(0.47,0.43,0.37)*(0.85+0.25*tb.r),trt*smoothstep(0.58-fwB,0.6+fwB,bx));',      // i tratti d'accesso: selce scura in mezzo e un orlo di pietra chiara di circa 35 cm (schema)
      '  if(trv>0.5) col=tra*mix(1.0,0.56+0.3*tb.b+0.22*mM.g,uTardoS);',      // il travertino delle piazze; negli anni tardi licheni e terra lo ingrigiscono, lastra per lastra      // l'orlo verso il terreno (solo dove c'è marciapiede: non attraverso la bocca di un'altra via)
      (SP?'':['  { float lq=1.0-smoothstep(0.1,0.5,dd); float cwS=max(0.5*(hwS-0.12),0.05); float cen=(1.0-smoothstep(0.02,cwS+0.01,latS))*step(fC,0.0); float bor=(1.0-smoothstep(0.0,0.05,-fC))*step(fC,0.0);',
        '    float nA=0.5*(mS.r+mM.b); float nB=mM.g; float chz=1.0+(0.32*(nA-0.5)+0.16*(nB-0.5))*bas;',      // da 160 m: chiazze larghe di qualche metro, mezzeria battuta e più chiara, bordi sporchi (le medie restano quelle di prima)
        '    col*=chz*(1.0+0.24*cen*lq*bas); col=mix(col,vec3(0.13,0.108,0.082)*(0.8+0.5*nB),0.5*bor*bas*(0.55+0.9*nA)*(0.4+0.6*lq)); col*=mix(vec3(1.0),vec3(1.04,1.0,0.95),(nA-0.5)*bas);',
        '    col*=1.0-0.2*(1.0-smoothstep(0.0,0.012,-fC))*step(fC,0.0)*bas*bK; col=mix(col,col*1.2,cordo*bK*0.5*bas); }'].join(A)),
      '  float pav=1.0-crep; vec3 terra=vec3(0.235,0.195,0.135)*(0.8+0.4*mM.r); vec3 erbaV=mix(vec3(0.14,0.17,0.06),vec3(0.235,0.235,0.115),mS.g)*(0.85+0.3*mM.g);',
      (SP?'':['  col=mix(col,vec3(0.012,0.011,0.01)+0.035*terra,min(1.0,tb.g*1.5)*0.85*(1.0-smoothstep(0.04,0.08,dd))*pav*bas);'].join(A)),      // nei giunti terra e aghi (l'Appia fotografata)
      '  if(trv>0.5 && uTardoS>0.0){ float pxT=length(dXt)+length(dYt); float gT=(nT(p*21.0)-0.5)*0.5; if(pxT<0.014) gT+=(nT(p*67.0+3.0)-0.5)*0.5*(1.0-smoothstep(0.006,0.014,pxT)); if(pxT<0.0045) gT+=(nT(p*210.0+9.0)-0.5)*0.45*(1.0-smoothstep(0.002,0.0045,pxT)); terra*=1.0+gT; erbaV*=1.0+1.3*gT; float sasT=step(0.9,hT(floor(p*95.0)))*(1.0-smoothstep(0.0035,0.007,pxT)); terra=mix(terra,vec3(0.4,0.385,0.35),sasT*0.5); }',      // 20 dicembre 2026: la terra e l'erba fra le lastre delle piazze hanno una grana (zolle, schegge di travertino), se no da vicino erano una tinta piatta
      '  col=mix(col,vec3(0.105,0.13,0.045)*(0.75+0.5*mM.b),smoothstep(0.08,0.4,dd)*'+(SP?'tb.g':'min(1.0,tb.g*2.2)')+'*(0.55+0.45*mM.g)*pav);',      // erba nelle fughe
      '  col=mix(col,col*(0.75+0.5*tb.b),smoothstep(0.15,0.5,dd)*pav);',      // pietre sconnesse: i toni si separano
      '  float manca=smoothstep(-0.05,0.05,dd*0.78-0.14-tb.b*0.68)*pav; manca=mix(manca,clamp((dd*0.78-0.14)/0.68,0.0,1.0),lunT);',      // pietre mancanti: sempre le stesse per prime
      '  col=mix(col,mix(terra,erbaV,smoothstep(0.45,0.8,mM.g)*smoothstep(0.3,0.7,dd)),manca);',
      '  col=mix(col,erbaV,crep*smoothstep(0.12,0.5,dd+0.25*(mM.b-0.5)));',      // il marciapiede di ghiaia si copre d'erba per primo
      '  float cop=smoothstep(0.5,0.64,mL.r*0.45+mS.g*0.35+mM.b*0.2+(dd-0.55)*0.95+0.4*rub*dd);',      // terra e calcinacci a chiazze, di più dove le case erano fitte e alte
      '  vec3 cov=mix(terra,mix(vec3(0.5,0.46,0.39),vec3(0.37,0.32,0.25),mM.r)*(0.8+0.4*tb.r),smoothstep(0.3,0.7,rub*(1.0-trv)+0.3*(mM.g-0.5)));',
      '  cov=mix(cov,erbaV,smoothstep(0.5,0.95,dd)*smoothstep(0.35,0.65,mL.g+0.25*(mM.b-0.5)));',
      '  if(sepT>0.0) col=mix(col,mix(terra,erbaV,smoothstep(0.38,0.62,mM.g*0.5+nO*0.5)),sepT);',      // 20 dicembre 2026, terzo giro: le lastre sepolte verso l'orlo delle chiazze (sepT, sopra)
      '  col=mix(col,cov,cop*(1.0-0.72*trv*(1.0-cam)));',      // sul travertino la terra copre meno: il guasto si legge lastra per lastra (mancanti, erba nei giunti), non come un velo
      '  float off=(mL.b-0.5)*0.8*smoothstep(0.5,0.9,dd); float wp=mix(1.25,(0.17+0.13*ten)*(0.7+0.6*mL.r),smoothstep(0.55,0.95,dg));',      // la via si stringe a un sentiero, che serpeggia
      '  float orlo=smoothstep(0.35,0.8,dg); float ciu=0.0; float gra=0.5; if(orlo>0.0){ vec4 g1=textureGrad(tMacchie,p*3.1,dXt*3.1,dYt*3.1); vec4 g2=textureGrad(tMacchie,p*11.0+0.4,dXt*11.0,dYt*11.0); ciu=(g1.b-0.5)*0.4+(g2.b-0.5)*0.8; gra=g2.g*0.6+g1.r*0.4; } float fuori=smoothstep(wp-0.07-0.2*orlo-fwB,wp+0.07+0.2*orlo+fwB,abs(sx-off)+0.12*(mM.r-0.5)); fuori=min(fuori,smoothstep(0.15,0.21,abs(vInc.y)+0.04*(mM.r-0.5)))*(1.0-cam);',      // 3 dicembre 2026: il nastro di una via che entra si ferma all'orlo dell'altra; dove la via è un sentiero, il sentiero dell'una prosegue fino a quello dell'altra (vInc.y: distanza dalla mezzeria delle altre vie)
      '  float mrgV=0.5+0.4*(mM.g-0.5)+1.1*orlo*ciu-fuori; if(mrgV<0.0){ if(lontS<0.3||vic>0.5) discard; diffuseColor.rgb=erbaV*0.62; } else {',      // ai lati la via non c'è più: si vede il terreno, con la sua erba, sotto il nastro
      '  vec3 batt=mix(vec3(0.27,0.22,0.16),vec3(0.36,0.3,0.22),mM.r)*(0.85+0.3*mS.b); batt=mix(batt,mix(sel,tra,trv),smoothstep(0.66,0.74,tb.b)*(1.0-tb.g)*(1.0-smoothstep(0.8,1.0,dd))*0.85);',      // terra battuta, con qua e là un basolo rimasto
      '  vec3 calp=vec3(0.235,0.196,0.142)*(0.62+0.76*gra)*(0.88+0.24*mL.g); calp=mix(calp,vec3(0.33,0.3,0.25),step(0.8,gra)*0.5); col=mix(col,calp,orlo*(1.0-lontS)*(1.0-vic)*smoothstep(0.35,0.7,dd)*0.85); col*=1.0-0.28*crep*smoothstep(0.3,0.8,dd); col=mix(col,mix(calp,erbaV,clamp(0.45+1.6*ciu,0.0,1.0)),fuori*(1.0-0.3*orlo*(1.0-lontS))); col=mix(col,batt,(1.0-fuori)*smoothstep(0.62,0.9,dd)*0.85*(1.0-0.8*trv*(1.0-cam)));',      // erba ai lati, terra battuta nel mezzo
      '  float batA=smoothstep(700.0,800.0,uAnnoC)*smoothstep(0.05,0.4,ten);',      // 15 dicembre 2026 (riserva 1363): le vie ancora battute perdono il selciato fra il 700 e l'800 (anni nostri; Meneghini, «Le strade di Roma nel Medioevo», pp. 287 e 303-304); prima del 700 batA è zero e nulla cambia; dove la via è tenuta solo in parte (a 30-60 m dal percorso del pellegrino) il battuto è pieno già da ten 0,4, se no restava mezzo basolato
      '  if(batA>0.0){ vec2 qB=vXZs; vec2 rB=vec2(qB.x*0.9394+qB.y*0.3429,qB.y*0.9394-qB.x*0.3429);',      // rB: coordinate girate sull'asse del Foro (0,35 radianti, come i Fori)
      '    float foB=smoothstep(-16.6,-16.1,rB.x)*(1.0-smoothstep(5.9,6.5,rB.x))*smoothstep(-2.1,-1.7,rB.y)*(1.0-smoothstep(11.8,12.3,rB.y));',      // eccezione: la piazza del Foro Romano col clivo Capitolino e i capi del vico Tusco e del vico Iugario (Meneghini p. 296: lastricato antico fino almeno al X secolo); fuori resta il clivo Argentario
      '    foB=max(foB,smoothstep(-1.9,-1.5,rB.x)*(1.0-smoothstep(2.0,2.4,rB.x))*smoothstep(-3.79,-3.39,rB.y)*(1.0-smoothstep(-1.5,-1.1,rB.y)));',      // 19 dicembre 2026 (giro della Curia): la fronte nuova è 1,2 m più avanti e il riquadro finisce 1,1 m prima lungo la via (era -3.9,-3.5), così copre lo stesso tratto oltre la fronte di prima; la via spostata sta a rB.x fra -0,3 e 0,3, dentro; e l'Argileto fino alla fronte della Curia; oltre, verso il foro di Nerva, diventa battuto (Meneghini pp. 289-291: acciottolato dall'VIII secolo)
      '    float dSB=9.0; if(abs(qB.x-16.15)<12.0 && abs(qB.y-11.25)<10.0) dSB=min(min(min(dSegV(qB,vec2(5.4,2.5),vec2(12.6,7.5)),dSegV(qB,vec2(12.6,7.5),vec2(19.0,10.6))),min(dSegV(qB,vec2(19.0,10.6),vec2(22.0,12.4)),dSegV(qB,vec2(22.0,12.4),vec2(24.1,14.6)))),min(min(dSegV(qB,vec2(24.1,14.6),vec2(24.6,17.2)),dSegV(qB,vec2(24.6,17.2),vec2(26.1,19.7))),dSegV(qB,vec2(26.1,19.7),vec2(26.9,20.0))));',      // e la via Sacra dal Foro all'arco di Tito (la consegna: fino all'arco; la via dopo l'arco, verso il Colosseo, diventa battuto)
      '    batA*=(1.0-max(foB,1.0-smoothstep(0.75,1.1,dSB)))*(1.0-fuori);',      // il clivus ad Carinas (pp. 294-295) non ha una via nel modello: nessuna eccezione da scrivere
      '    vec3 bt=mix(vec3(0.142,0.117,0.079),vec3(0.215,0.18,0.125),smoothstep(0.25,0.75,mM.r*0.6+mS.b*0.4))*(0.86+0.2*mL.g)*(0.92+0.16*mM.g);',      // il battuto chiaro di terra, a chiazze (tono fra la terra dei sentieri e la ghiaia dei marciapiedi; scelta nostra)
      '    if(fwS<0.8){ vec2 cB=qB*95.0; float fwG=fwS*2.4; vec2 iB=floor(cB); vec2 hq=fract(iB*vec2(0.1031,0.103)); hq+=dot(hq,hq.yx+33.33); float hB=fract((hq.x+hq.y)*hq.x); float h2B=fract(hB*17.31+0.13); float h3B=fract(hB*41.7+0.71);',      // una cella ogni 25 cm, col suo numero (senza seno: sui telefoni il seno di numeri grandi non è affidabile); da lontano non si calcola
      '    float raB=0.1+0.1*h2B; float sas=(1.0-smoothstep(raB-0.6*fwG,raB+0.6*fwG,mix(length(cB-iB-vec2(0.25+0.5*h2B,0.25+0.5*h3B)),dot(abs(cB-iB-vec2(0.25+0.5*h2B,0.25+0.5*h3B)),vec2(0.55+0.5*h3B,1.05-0.5*h3B)),0.7)))*step(0.6+0.3*(mM.b-0.5),hB)*(1.0-smoothstep(0.3,0.9,fwG));',      // in circa quattro celle su dieci (più o meno fitte a chiazze) un ciottolo o una scheggia tonda di 5-10 cm, che sparisce da lontano invece di sfarfallare
      '    vec3 chB=mix(mix(vec3(0.36,0.2,0.13),vec3(0.11,0.11,0.115),step(0.72,hB)),vec3(0.42,0.41,0.385),step(0.82,hB)); bt=mix(bt,chB,sas*0.45); }',      // schegge di laterizio, selci, schegge di marmo (Meneghini p. 304: «battuti di terra con schegge di marmo e laterizio»; le selci sono nostre: i basoli rimasti); quante, quali e quanto grandi è scelta nostra
      '    bt=mix(bt,batt,smoothstep(0.62,0.9,dd)*0.5); col=mix(col,bt,batA); }'+(SP?'':' strR=(1.0-batA)*(1.0-cop)*(1.0-manca)*(1.0-0.85*smoothstep(0.62,0.9,dd))*(1.0-crep); strG*=mix(strR,1.0,crep*(1.0-batA)); strP*=strR;'),      // il rilievo solo dove la pietra si vede: non sul battuto, sulla terra e nei buchi      // dove la via è più consumata il battuto si scurisce verso la terra dei sentieri
      '  col=mix(col,vec3(0.172,0.146,0.076)*(0.85+0.3*gra),orlo*(1.0-lontS)*(1.0-vic)*(1.0-smoothstep(0.03,0.42,mrgV)));',      // il sentiero prende il tono dell'erba prima di finire: niente orlo netto (22 dicembre 2026)
      '  col=mix(col,vec3(0.52,0.46,0.37)*(0.9+0.2*mM.r),lontS*0.6*(1.0-fuori)*(1.0-vic)*max(ten,1.0-smoothstep(0.3,0.7,dd)));',      // la polvere chiara delle vie ancora battute, vista da lontano (non sui vicoli: dall'alto dell'800 disegnavano una griglia chiara)
      '  col=mix(col,dot(col,vec3(0.3,0.59,0.11))*vec3(0.95,0.90,0.77),0.5*uTardoS); col*=1.0-0.3*uTardoS*smoothstep(0.1,0.3,dot(col,vec3(0.3,0.59,0.11)));',      // 27 dicembre 2026: come il suolo attorno, meno gialla e un poco più scura negli anni tardi
      '  diffuseColor.rgb=col; } } }'].join(A));
  sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+A+'reflectedLight.directSpecular*=1.0-0.85*uTardoS;');      // 27 dicembre 2026: polvere e terra sulla via lasciata, niente riflesso radente
  if(!SP) sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+A+'if(strK>0.0){ vec3 sR1=cross(strSy,normal); vec3 sR2=cross(normal,strSx); float sDt=dot(strSx,sR1)*faceDirection; vec3 sG=sign(sDt)*(strG.x*sR1+strG.y*sR2); sG*=min(1.0,0.32*abs(sDt)/max(length(sG),1e-12)); normal=normalize(normalize(abs(sDt)*normal-sG)+(viewMatrix*vec4(strT.x,0.0,strT.y,0.0)).xyz*strR); }')
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>'+A+'roughnessFactor=mix(roughnessFactor,0.82,strP*uVeste);'); };      // la normale piegata dall'altezza (come FOGLIE_N) e il lucido sui piani e nei solchi

/* Tevere */
/* Il Tevere è torbido: «flavus», biondo, per i poeti latini. Fino al 23 novembre 2026 era turchese, più bello che vero; ora è un verde-grigio scuro: il giallo fango, provato, dall'alto non si leggeva più come un fiume. L'acqua limpida resta quella degli acquedotti (fontane, vasche). */
RM.matFiume=new THREE.MeshStandardMaterial({color:RM.col(0x5a6c53),roughness:.25,metalness:.1,side:THREE.DoubleSide});
RM.tempoAcqua={value:0};
RM.matFiume.onBeforeCompile=function(sh){                       // corrente che scorre e schiuma lungo le rive
  var A=String.fromCharCode(10); sh.uniforms.uTempo=RM.tempoAcqua;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+A+'varying vec2 vRiva;').replace('#include <begin_vertex>','#include <begin_vertex>'+A+'vRiva=uv;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+'varying vec2 vRiva; uniform float uTempo;').replace('#include <color_fragment>',['#include <color_fragment>',
    'float bordo=abs(vRiva.x-0.5)*2.0;',
    'float onda=sin(vRiva.y*5.0-uTempo*1.2+sin(vRiva.x*7.0+uTempo*0.5)*1.3)*0.5+0.5;',
    'diffuseColor.rgb*=0.88+0.26*onda*(1.0-bordo);',
    'float fwA=fwidth(vRiva.y); float vicA=1.0-smoothstep(0.02,0.12,fwA);',
    'diffuseColor.rgb*=1.0+vicA*0.07*sin(vRiva.y*37.0-uTempo*2.1+sin(vRiva.x*23.0+uTempo*0.9)*2.0)*sin(vRiva.x*19.0+vRiva.y*11.0+uTempo*0.6);',
    'diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*2.2+0.08,smoothstep(0.8,0.97,bordo)*(0.35+0.4*onda));'].join(A));
  if(RM.VESTE) fiumeVeste(sh);
};
/* Il Tevere con la veste del PC (24 novembre 2026): acqua torbida di fiume di pianura, più bruna e opaca al centro, più chiara e gialla sulle secche lungo le rive (senza la schiuma
   bianca di prima); la superficie ha increspature lente che scendono con la corrente (si spengono quando diventano più piccole di un pixel: niente sfarfallio) e strisce di
   torbida più chiara; riflette il cielo secondo l'angolo di vista (Fresnel): quasi nulla guardando dall'alto, di più radente, come un fiume vero. Niente specchio. */
function fiumeVeste(sh){ var A=String.fromCharCode(10), TVf=RM.trameVeste();
  sh.uniforms.uVeste=RM.vesteU; sh.uniforms.tMacchie={value:TVf.macchie}; sh.uniforms.uCieloA=cielo.material.uniforms.alto; sh.uniforms.uCieloB=cielo.material.uniforms.basso;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+A+'varying vec3 vWf;').replace('#include <begin_vertex>','#include <begin_vertex>'+A+'vWf=(modelMatrix*vec4(transformed,1.0)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+'varying vec3 vWf; uniform float uVeste; uniform sampler2D tMacchie; uniform vec3 uCieloA; uniform vec3 uCieloB; vec3 nFiume=vec3(0.0,1.0,0.0);')
    .replace('float bordo=abs(vRiva.x-0.5)*2.0;','float bordo=abs(vRiva.x-0.5)*2.0; vec3 base0=diffuseColor.rgb;')
    .replace('#include <normal_fragment_maps>',['#include <normal_fragment_maps>',
      'if(uVeste>0.5){',
      '  float bw=abs(vRiva.x-0.5)*2.0; vec4 mf=texture2D(tMacchie,vec2(vRiva.x*0.35,vRiva.y*0.045-uTempo*0.006));',
      '  diffuseColor.rgb=base0*vec3(1.08,0.9,0.78)*(0.94+0.12*mf.g)*(1.0-0.12*(1.0-bw));',      // torbida: bruna, un poco più scura al centro, a strisce
      '  diffuseColor.rgb=mix(diffuseColor.rgb,base0*vec3(1.75,1.55,1.05),smoothstep(0.78,0.98,bw)*0.7);',      // secche e fango lungo le rive
      '  float filo=smoothstep(0.62,0.8,texture2D(tMacchie,vec2(vRiva.x*1.3+0.2,vRiva.y*0.012-uTempo*0.004)).b);',      // filoni di torbida più chiara, lunghi, che scendono con la corrente
      '  diffuseColor.rgb*=1.0+0.16*filo*(1.0-bw);',
      '  vec2 p=vWf.xz; float fw=max(fwidth(p.x),fwidth(p.y)); vec2 g=vec2(0.0);',
      '  vec2 d1=vec2(0.6,0.8); vec2 d2=vec2(-0.83,0.55); vec2 d3=vec2(0.2,-0.98);',
      '  float am=0.4+1.2*mf.b;',      // le increspature vanno e vengono a chiazze: onde regolari dappertutto facevano righe
      '  g+=d1*cos(dot(p,d1)*9.0-uTempo*1.1+mf.r*4.0)*0.045*am*(1.0-smoothstep(0.6,1.6,fw*9.0));',      // ogni onda si spegne prima di stare in meno di quattro pixel
      '  g+=d2*cos(dot(p,d2)*15.0+uTempo*1.5)*0.03*am*(1.0-smoothstep(0.6,1.6,fw*15.0));',
      '  g+=d3*cos(dot(p,d3)*27.0-uTempo*2.0+sin(p.x*3.0))*0.022*am*(1.0-smoothstep(0.6,1.6,fw*27.0));',
      '  g+=(mf.rb-0.5)*0.1;',
      '  nFiume=normalize(vec3(-g.x,1.0,-g.y)); normal=normalize((viewMatrix*vec4(nFiume,0.0)).xyz);',
      '}'].join(A))
    .replace('#include <emissivemap_fragment>',['#include <emissivemap_fragment>',
      'if(uVeste>0.5){ vec3 Vf=normalize(cameraPosition-vWf); vec3 Rf=reflect(-Vf,nFiume); vec3 cie=mix(uCieloB,uCieloA,pow(clamp(Rf.y*1.6,0.0,1.0),0.55));',
      '  float Ff=0.02+0.98*pow(1.0-max(dot(nFiume,Vf),0.0),5.0); totalEmissiveRadiance+=cie*Ff*0.85*(1.0-0.6*smoothstep(0.8,1.0,abs(vRiva.x-0.5)*2.0)); }'].join(A));
}
RM.frame.push(function(dt){ RM.tempoAcqua.value+=dt; });
/* Il Tevere (26 novembre 2026; l'utente: «Il Tevere secondo me va rivisto dappertutto»: da vicino a ponte Milvio sembrava un prato). Fra tre varianti provate l'utente ha scelto
   la b, grigio-verde freddo e scuro; ?fiume=vecchio rimette il fiume di prima, per il confronto. Il colore è una scelta del modello, dichiarata nel piede della pagina: le fonti lette
   (Orazio, Odi I 2, 13: «flavom Tiberim»; Virgilio, Eneide VII 31: «multa flavus harena»; src/testi/topografia-fonti.md, «Il colore del Tevere») lo dicono biondo di sabbia.
   Resa: più scuro al centro, più chiaro e torbido verso le rive; sull'orlo una riva di fango e sabbia bagnati di larghezza irregolare (da quasi nulla a una decina di metri), frastagliata
   verso l'erba e sfumata verso l'acqua; il cielo riflesso cresce guardando radente (Fresnel, dalla direzione di vista, senza mappe d'ambiente); increspature basse, allungate nel
   verso della corrente, che scendono con lei e accendono il sole a piccoli punti. Le increspature sono tre ottave dello stesso rumore scelte dalla grandezza del pixel e sfumate
   l'una nell'altra (come i livelli di una trama): la stessa acqua a ogni distanza, senza salti di grana fra un tratto vicino e uno lontano (prima ogni scala si spegneva per conto
   suo e a monte e a valle di un ponte l'acqua sembrava diversa). Le ombre si leggono un metro e mezzo più in alto, con la normale verso l'alto: il nastro del fiume è quasi alla
   quota del terreno e l'ombra del terreno stesso lo quadrettava. Al gradino «bassa» (niente veste) restano colore, rive e riflesso del cielo, senza increspature. Con meno animazioni
   la corrente sta ferma. RM.acquaFiume: la tinta e il cielo, per la piena di js/eventi.js, che è la stessa acqua.
   La corrente che si vede (26 novembre 2026; l'utente dal telefono: «Ma il fiume non si muove su telefonino?»): le increspature vanno alla velocità vera, circa 1 m/s, e si spengono
   sotto i dieci pixel, quindi da lontano e su uno schermo piccolo il fiume sembrava fermo. Sopra il colore scendono a valle strisce di torbida (qualche decina di metri di
   larghezza, un centinaio di lunghezza) e filamenti di schiuma sporca, poco contrastati. FORZATURA VOLUTA: da vicino vanno alla velocità vera (0,09 unità al secondo), da lontano
   più in fretta, quanto serve perché sullo schermo si spostino di circa due pixel e mezzo al secondo (velocità = 2,5 volte la grandezza del pixel, fwF); per non deformare il
   disegno dove la velocità cambia, due strati sfasati che si danno il cambio ogni dieci secondi. Dal gradino «telefono» e da «media» in su (a «bassa» niente veste: fermo); fermo
   con meno animazioni (RM.tempoFiume non avanza). */
var FIUME_VAR=/[?&]fiume=vecchio/.test(location.search)?null:'nuovo'; RM.fiumeVar=FIUME_VAR;
RM.tempoFiume={value:0}; RM.notteFiume={value:0}; RM.riflU={value:0}; var RIFL_NO=/[?&]riflesso=no/.test(location.search);      // riflU: 1 quando il riflesso vero di ponti e rive è acceso (passata matC)
RM.acquaFiume={ centro:RM.col(0x1c2624), riva:RM.col(0x37423d), cieloA:cielo.material.uniforms.alto, cieloB:cielo.material.uniforms.basso };      // l'acqua torbida rimanda poca luce: tinte scure, il chiaro lo dà il cielo riflesso
/* L'acqua del Tevere rifatta (21 dicembre 2026; l'utente: «Migliora anche l'acqua del Tevere in movimento. Sia graficamente sia a livello di pesantezza»). Resta tutto ciò che aveva scelto:
   la tinta, le rive di fango e sabbia, la bocca e il liquame della Cloaca, il tratto d'inchiostro lontano, la corrente da vicino a 1 m/s. Cambia come si calcola.
   PESO: prima fino a 18 letture di trama per pixel (le tre ottave di increspature ne facevano nove, tre per ottava, una per derivata). Ora le pendenze sono già nella trama
   (tFiume, 256 x 256, fatta una volta sola all'apertura con la veste, circa 260 KB con le mipmap): una lettura per ottava, tre in tutto; la torbida e la schiuma stanno nello stesso
   campione (due letture invece di quattro, più una di «filoni» che era la stessa scala); il ciclo delle 48 pile gira solo nei pixel dentro il cerchio di un ponte (dieci cerchi al
   più) e la trama del rumore della schiuma si legge solo dove c'è schiuma.
   IMMAGINE: (1) il riflesso VERO di ponti, case, alberi e rive (22 dicembre 2026): non è nel materiale del fiume ma nella passata a tutto schermo (matC, più sotto): il fiume scrive nell'alfa
   della tela quanto riflette (1-k, Fresnel con la normale increspata, zero sulla riva, lontano, nel liquame e nel canale della Cloaca) e matC segue il raggio riflesso nella profondità già
   disegnata. Nessun disegno, programma o trama in più. Prima di questo giro una trama di rive (riflessiRive) dava un riflesso medio per tipo di edificio: tolta, si vedeva poco e costava a ogni
   cambio d'anno; tolta anche la banda scura sotto l'impalcato dei ponti (sembrava un nastro: sotto le arcate la volta e le pile si riflettono da sole). (2) Corrente: più svelta al centro e lenta presso le rive (i filoni di torbida seguono quel profilo, a due fasi
   sfasate come prima, quindi senza deformarsi senza fine); le tre ottave di increspature vanno ciascuna con la sua velocità e il suo verso, così fra loro si muovono e il disegno
   cambia invece di scorrere rigido; presso le rive l'acqua è più quieta, nei filoni più mossa; le pendenze si girano nel verso vero del fiume (prima si leggevano negli assi del
   mondo). (3) Bordo: un velo basso di fango torbido dove l'acqua tocca la riva, senza linea netta. Il resto (sole, Fresnel, tetto al riflesso) com'era. */
var TFc=null; RM.trameFiume=function(){ return TFc||(TFc=trameFiumeCostruisci()); };
function trameFiumeCostruisci(){
  var N=256, d=new Uint8Array(N*N*4), i, j, e=1/N;
  function rum(n,seme){ var v=[], k, rr=RM.casuale(seme); for(k=0;k<n*n;k++) v.push(rr()); return function(x,y){ x=x-Math.floor(x); y=y-Math.floor(y); var X=x*n, Y=y*n, ix=Math.floor(X), iy=Math.floor(Y), fx=X-ix, fy=Y-iy; fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy);
    var a=v[(iy%n)*n+ix%n], b=v[(iy%n)*n+(ix+1)%n], c=v[((iy+1)%n)*n+ix%n], dd=v[((iy+1)%n)*n+(ix+1)%n]; return (a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+dd*fx)*fy; }; }
  var h1=rum(8,21), h2=rum(16,22), h3=rum(32,23), t1=rum(4,31), t2=rum(8,32), t3=rum(16,33), f1=rum(16,41), f2=rum(32,42), f3=rum(64,43);
  function H(x,y){ return h1(x,y)*.5+h2(x,y)*.3+h3(x,y)*.2; }
  var gx=new Float32Array(N*N), gy=new Float32Array(N*N), sd=0;
  for(j=0;j<N;j++) for(i=0;i<N;i++){ var x=i/N, y=j/N; gx[j*N+i]=(H(x+e,y)-H(x-e,y))/(2*e); gy[j*N+i]=(H(x,y+e)-H(x,y-e))/(2*e); sd+=gx[j*N+i]*gx[j*N+i]+gy[j*N+i]*gy[j*N+i]; }
  sd=Math.sqrt(sd/(2*N*N));      /* deviazione delle pendenze: tre sigma stanno a fondo scala */
  function B(v){ return Math.max(0,Math.min(255,Math.round(v*255))); }
  for(j=0;j<N;j++) for(i=0;i<N;i++){ var o=(j*N+i)*4, x2=i/N, y2=j/N, k=j*N+i;
    d[o]=B(.5+.5*Math.max(-1,Math.min(1,gx[k]/(3*sd)))); d[o+1]=B(.5+.5*Math.max(-1,Math.min(1,gy[k]/(3*sd))));
    d[o+2]=B((t1(x2,y2)*.5+t2(x2,y2)*.3+t3(x2,y2)*.2-.5)*1.7+.5); d[o+3]=B((f1(x2,y2)*.4+f2(x2,y2)*.35+f3(x2,y2)*.25-.5)*1.7+.5); }
  var t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.anisotropy=1; t.needsUpdate=true;      // niente anisotropia: costava più delle letture risparmiate (telefono)
  return {t:t};
}
function fiumeNuovo(sh){ var A=String.fromCharCode(10), VE=RM.VESTE, tx=VE?RM.trameVeste().macchie:new THREE.DataTexture(new Uint8Array([128,128,128,255]),1,1);
  sh.uniforms.uTempo=RM.tempoFiume; sh.uniforms.uNotte=RM.notteFiume; sh.uniforms.uVesteF=RM.vesteU; sh.uniforms.tMacchie={value:tx}; sh.uniforms.tFiume={value:VE?RM.trameFiume().t:tx};
  sh.uniforms.uAcquaC={value:RM.acquaFiume.centro}; sh.uniforms.uAcquaR={value:RM.acquaFiume.riva}; sh.uniforms.uFango={value:RM.col(0x4a4334)}; sh.uniforms.uSabbia={value:RM.col(0x6e6450)}; sh.uniforms.uCieK={value:1}; sh.uniforms.uCieF={value:.03};
  sh.uniforms.uCieloA=cielo.material.uniforms.alto; sh.uniforms.uCieloB=cielo.material.uniforms.basso; sh.uniforms.uPile=RM.pileU; sh.uniforms.uPonte=RM.pontiU; sh.uniforms.uNPonte=RM.nPontiU; sh.uniforms.uScia=RM.sciaU;
  sh.uniforms.uCloaca=RM.cloacaU; sh.uniforms.uCloacaN=RM.cloacaN; sh.uniforms.uRifl=RM.riflU;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+A+'varying vec2 vRiva; varying vec3 vWf; attribute vec2 aTan; varying vec2 vTan;')
    .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.0,1.0,0.0);')      // il nastro è a due facce: la normale sempre in su, anche per lo scostamento dell'ombra
    .replace('#include <begin_vertex>','#include <begin_vertex>'+A+'vRiva=uv; vTan=aTan; vWf=(modelMatrix*vec4(transformed,1.0)).xyz;')
    .replace('#include <shadowmap_vertex>','#ifdef USE_SHADOWMAP'+A+'worldPosition.y+=0.15;'+A+'#endif'+A+'#include <shadowmap_vertex>'+A+'#ifdef USE_SHADOWMAP'+A+'worldPosition.y-=0.15;'+A+'#endif');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+'varying vec2 vRiva; varying vec3 vWf; varying vec2 vTan; uniform float uTempo; uniform float uNotte; uniform float uVesteF; uniform sampler2D tMacchie; uniform sampler2D tFiume;'+
      ' uniform vec3 uAcquaC; uniform vec3 uAcquaR; uniform vec3 uFango; uniform vec3 uSabbia; uniform float uCieK; uniform float uCieF; uniform vec3 uCieloA; uniform vec3 uCieloB; uniform vec4 uPile[48]; uniform vec4 uPonte[10]; uniform float uNPonte; uniform float uScia; uniform vec4 uCloaca; uniform vec2 uCloacaN; vec3 nFiume=vec3(0.0,1.0,0.0); float kCl=0.0; float kRef=0.0; uniform float uRifl;')
    .replace('#include <color_fragment>',['#include <color_fragment>',
      'float bw=abs(vRiva.x-0.5)*2.0; float sF=vRiva.y*6.0; float fwF=max(fwidth(vWf.x),fwidth(vWf.z));',      // bw: 0 al centro, 1 sulla riva; sF: lungo il fiume, in unità (i punti del nastro sono a circa 1 unità)
      'float lato=step(0.5,vRiva.x);',      // le due rive hanno rive diverse
      'vec4 rL=uVesteF>0.5?texture2D(tMacchie,vec2(sF/260.0+lato*0.43,0.17+lato*0.29)):vec4(0.5);',      // larghezza della riva lungo il fiume: chiazze di qualche centinaio di metri e di qualche decina
      'vec4 rF=uVesteF>0.5?texture2D(tMacchie,vec2(sF/23.0+lato*0.61,bw*0.9+lato*0.5)):vec4(0.5);',      // frastagliatura e chiazze della sabbia
      'if(uVesteF>0.5 && bw>0.993-0.055*texture2D(tMacchie,vec2(sF/7.0+lato*0.2,0.71)).b) discard;',      // l'orlo verso l'erba è frastagliato: dove il nastro si ritira si vede la scarpata del terreno, che lì sta più in basso dell'acqua (misurato: da 0,5 a 3 m)
      'float wR=clamp((rL.r-0.42)*0.32+(rL.g-0.5)*0.1,0.008,0.15);',      // da quasi nulla a circa 8 m (la mezza larghezza del fiume è 56 m)
      'if(uCloaca.x!=0.0) wR*=smoothstep(1.5,4.0,length(vWf.xz-uCloaca.xy));',      // davanti alla bocca della Cloaca niente spiaggia di sabbia (3 dicembre 2026; l'acqua comincia comunque circa 10 m davanti al muro, dove il suolo della riva scende sotto il fiume)
      'float filo=1.0-wR+(rF.b-0.5)*0.035;',      // il filo dell'acqua, frastagliato
      'float acqua=1.0-smoothstep(filo-0.012-0.5*fwF/5.6,filo+0.006+0.5*fwF/5.6,bw);',
      'float bn=min(bw/filo,1.0); float turb=0.5;',      // bn: 0 al centro, 1 al filo dell'acqua; turb: la torbida del punto (anche per le increspature)
      'vec3 cA=mix(uAcquaC,uAcquaR,smoothstep(0.3,0.95,bn));',
      'if(uVesteF>0.5 && acqua>0.0){ float vC=max(0.09,2.5*fwF)*(1.0-0.5*bn*bn); float fT=fract(uTempo*0.1); float w1=1.0-abs(2.0*fT-1.0); float fT2=fract(uTempo*0.1+0.5);',      // la corrente che si vede da lontano (26 novembre 2026), ora più svelta al centro e lenta presso le rive (vC: il profilo): due strati sfasati che si danno il cambio ogni dieci secondi, quindi lo scarto fra centro e rive non cresce senza fine
      '  vec2 c1=vec2(vRiva.x*1.6+0.13+0.05*sin(sF*0.045),(sF-vC*fT*10.0)/90.0); vec2 c2=vec2(vRiva.x*1.6+0.57+0.05*sin(sF*0.045+2.0),(sF-vC*fT2*10.0)/90.0+0.31);',      // una piastrella ogni 7 unità di traverso e ogni 90 lungo il fiume; il leggero serpeggiare fa filoni che non sono righe
      '  vec4 q1=texture2D(tFiume,c1*vec2(0.38,0.6)), q2=texture2D(tFiume,c2*vec2(0.38,0.6)); float tb=q1.b*w1+q2.b*(1.0-w1); float fs=q1.a*w1+q2.a*(1.0-w1); turb=tb;',      // torbida (canale b) e schiuma sporca (canale a) nello stesso campione
      '  float kV=smoothstep(0.01,0.06,fwF), kL=smoothstep(0.08,0.5,fwF);',      // kV: da vicino si spengono (il fiume da vicino resta com\'era); kL: da lontano la torbida un poco più marcata, se no il filtro della trama la cancella
      '  cA*=1.0+kV*(0.14+0.2*kL)*(tb-0.5)+(0.92+0.16*tb-1.0)*(1.0-kV);',
      '  cA=mix(cA,vec3(0.27,0.29,0.28),smoothstep(0.66,0.86,fs)*0.07*kV*(1.0-smoothstep(480.0,820.0,length(vWf.xz)))); }',      // strisce di torbida larghe qualche decina di metri e filamenti di schiuma sporca, poco contrastati
      'if(uVesteF>0.5 && uCloaca.w>0.0){ vec2 dC=vWf.xz-uCloaca.xy; if(dot(dC,dC)<400.0){ vec2 fC=vec2(cos(uCloaca.z),sin(uCloaca.z)); float al=dot(dC,fC), ac=dot(dC,uCloacaN);',      // il liquame della Cloaca Massima (3 dicembre 2026): vedi cloacaFiume, più sotto
      '  float cc=0.8+0.5*smoothstep(0.0,4.0,al), wC=0.35+0.08*max(al,0.0);',      // esce dalla bocca, la corrente lo piega a valle e lo tiene lungo la riva sinistra allargandolo (l'acqua comincia circa 10 m davanti al muro: il suolo della riva sta più in alto)
      '  float pl=exp(-pow((ac-cc)/wC,2.0))*smoothstep(-0.7,0.1,al)*(1.0-smoothstep(4.0,17.0,al));',
      '  float jet=exp(-pow(al/0.3,2.0))*(1.0-smoothstep(1.0,1.8,ac))*step(-0.3,ac);',
      '  float tC=texture2D(tMacchie,vec2(al*0.11-uTempo*0.011*(1.0-jet),(ac-uTempo*0.05*jet)*0.37+0.2)).g;',      // a chiazze, che scendono con la corrente a circa un metro al secondo; nel getto e nel canale escono dalla bocca verso il fiume
      '  float kC=clamp(max(pl*(0.8+1.0*(tC-0.5)),jet),0.0,1.0)*uCloaca.w*(1.0-0.5*smoothstep(4.0,17.0,al));',      // verso valle sbiadisce
      '  kCl=kC; cA=mix(cA,vec3(0.068,0.063,0.036)*(0.8+0.4*tC),kC*0.93); }}',      // 3 dicembre 2026, notte: bruno-oliva scuro, più scuro dell'acqua attorno (prima era più chiaro e sembrava schiuma)
      'float velo=(1.0-smoothstep(0.0,0.1,1.0-bn))*acqua*(1.0-0.9*kCl);',      // il bordo: un velo basso di fango torbido dove l'acqua tocca la riva, che va e viene con la torbida; nessuna linea
      'cA=mix(cA,mix(uFango,uSabbia,0.3)*0.7,velo*(0.3+0.35*turb));',
      'float secco=smoothstep(filo,1.0,bw)*(0.6+0.8*rF.g);',      // bagnata vicino all'acqua, più asciutta verso l'erba
      'vec3 cR=mix(uFango,uSabbia,clamp(secco,0.0,1.0))*(0.9+0.2*rF.r);',
      'cR=mix(cR,cA*1.25,(1.0-smoothstep(filo,filo+0.05,bw))*0.6);',      // sabbia appena coperta: sfuma nell'acqua
      'float schiuma=0.0;',      // attorno alle pile dei ponti e nella loro scia a V, a valle
      'if(uScia>0.5 && acqua>0.0 && fwF<0.2){ for(int b=0;b<10;b++){ if(float(b)>=uNPonte) break; vec4 Bp=uPonte[b]; vec2 dB=vWf.xz-Bp.xy; if(dot(dB,dB)>Bp.z) continue;',      // un cerchio per ponte: i pixel lontani non girano sulle pile, prima il ciclo di 48 era per tutti
      '  float st=floor(Bp.w/100.0); float cn=Bp.w-st*100.0;',
      '  { for(int i=0;i<48;i++){ float fi=float(i); if(fi<st) continue; if(fi>=st+cn) break; vec4 Pp=uPile[i]; vec2 dP=vWf.xz-Pp.xy; if(dot(dP,dP)>64.0) continue;',
      '    vec2 fl=vec2(cos(Pp.z),sin(Pp.z)); float al=dot(dP,fl); float ac=dot(dP,vec2(-fl.y,fl.x)); float r=Pp.w;',
      '    float anello=1.0-smoothstep(r*1.0,r*1.9,length(vec2(al*0.7,ac)));',
      '    float coda=step(0.0,al)*pow(1.0-smoothstep(r*1.5,r*8.0+0.6,al),2.0);',
      '    float braccio=coda*(1.0-smoothstep(0.0,0.08+al*0.05,abs(abs(ac)-(r*0.9+al*0.2))));',
      '    float scia=step(0.0,al)*(1.0-smoothstep(0.0,r*1.2,abs(ac)))*(1.0-smoothstep(0.0,r*6.0+0.4,al));',
      '    schiuma=max(schiuma,max(anello*0.8,max(braccio*0.28,scia*0.3))); } } }',
      '  if(schiuma>0.002){ float nS=texture2D(tMacchie,vWf.xz*0.37+vec2(0.0,-uTempo*0.05)).b; schiuma*=smoothstep(0.3,0.75,nS*0.7+rF.g*0.5); } }',      // spezzata a chiazze dal rumore, che scende con la corrente; la trama si legge solo dove c\'è schiuma
      'float lontF=smoothstep(480.0,820.0,length(vWf.xz));',      // dove il terreno diventa la carta antica (shader del suolo) il fiume diventa il suo tratto d'inchiostro
      'diffuseColor.rgb=mix(cR,cA,acqua);',
      'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.24,0.25,0.23),clamp(schiuma*acqua,0.0,1.0)*0.7);',      // schiuma sporca, grigia: un fiume torbido non fa schiuma bianca
      'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.13,0.16,0.17),lontF*0.75)*mix(1.0,0.45,uNotte);'].join(A))
    .replace('#include <roughnessmap_fragment>',['#include <roughnessmap_fragment>',
      'roughnessFactor=mix(mix(0.5,0.9,smoothstep(filo,1.0,bw)),mix(0.1,0.35,smoothstep(0.02,0.25,fwF)),acqua);'].join(A))      // da vicino liscia (il sole a piccoli punti), da lontano un riflesso largo e morbido; la sabbia bagnata luccica un poco
    .replace('#include <normal_fragment_maps>',['#include <normal_fragment_maps>',
      'vec2 gF=vec2(0.0);',
      'if(uVesteF>0.5 && acqua>0.0){ vec2 q=vec2(vRiva.x*11.2,sF);',
      '  float lod=clamp(log2(max(fwF,1e-4)*150.0),-1.5,9.0); float o0=floor(lod); float fo=lod-o0;',      // l'ottava giusta per la grandezza del pixel: le increspature stanno sempre sopra i dieci pixel circa
      '  for(int i=0;i<3;i++){ float fi=float(i); float n=o0+fi; float la=exp2(n); float wv=i==0?1.0-fo:(i==2?fo:1.0); float ph=fract(n*0.618); float vn=0.09*(0.75+0.5*ph); float an=(ph-0.5)*0.9;',      // tre ottave, ognuna con la sua velocità e il suo verso (legati all\'ottava, non alla distanza: nessun salto quando l\'ottava cambia posto): fra loro si muovono e il disegno si deforma
      '    vec2 u=vec2((q.x-vn*uTempo*sin(an))/la,(q.y-vn*uTempo*cos(an))/(la*2.6))+vec2(fract(n*0.37),fract(n*0.61));',      // allungate di due volte e mezza nel verso della corrente
      '    vec2 sl=texture2D(tFiume,u).rg-0.5; gF+=vec2(sl.x,sl.y*0.4)*wv; }',      // la pendenza è già nella trama: una lettura per ottava
      '  vec2 tn=normalize(vTan+vec2(0.00001)); gF*=0.52*(1.0-0.45*bn*bn)*(0.75+0.5*turb)*acqua; gF=vec2(tn.y,-tn.x)*gF.x+tn*gF.y; }',      // più quiete presso le rive, più mosse nei filoni; la pendenza girata nel verso vero del fiume
      'nFiume=normalize(vec3(-gF.x,1.0,-gF.y)); normal=normalize((viewMatrix*vec4(nFiume,0.0)).xyz);'].join(A))
    .replace('#include <lights_fragment_end>',['#include <lights_fragment_end>',
      'reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(mix(1.2,0.16,smoothstep(0.015,0.15,fwF))))*mix(vec3(1.0),vec3(0.8,0.88,0.92),smoothstep(0.015,0.15,fwF))*(1.0-0.7*kCl);'].join(A))      // il sole riflesso: da vicino punti chiari sulle increspature, da lontano un tetto basso e grigio-azzurro (radente, controsole, il riflesso largo del sole faceva il fiume bianco come ghiaccio)
    .replace('#include <emissivemap_fragment>',['#include <emissivemap_fragment>',
      '{ vec3 Vf=normalize(cameraPosition-vWf); vec3 Rf=reflect(-Vf,nFiume); vec3 cie=mix(uCieloB,uCieloA,pow(clamp(Rf.y*1.5,0.0,1.0),0.6));',
      '  cie=mix(vec3(dot(cie,vec3(0.3,0.4,0.3))),cie,0.6)*vec3(0.72,0.8,0.86);',      // il cielo riflesso più grigio-azzurro e più scuro: l'orizzonte della scena è quasi bianco, e radente il fiume sembrava latte o ghiaccio (26 novembre 2026)
      '  float Ff=0.02+0.98*pow(1.0-max(dot(nFiume,Vf),0.0),5.0); float kR=min(0.3,uCieF+Ff*uCieK)*acqua*(1.0-0.7*lontF)*(1.0-0.75*kCl); vec3 rif=cie;',      // tetto al riflesso: anche radente resta acqua grigio-verde scura; le increspature lasciano strisce chiare sottili
      '  totalEmissiveRadiance+=rif*kR;',
      '  if(uRifl>0.5 && uVesteF>0.5 && dot(vTan,vTan)>0.25) kRef=clamp(0.07+0.8*pow(1.0-max(dot(nFiume,Vf),0.0),2.2),0.0,0.85)*acqua*(1.0-lontF)*(1.0-kCl)*(1.0-0.7*smoothstep(0.8,1.0,bn)); }'].join(A))      // quanto l'acqua rimanda di ciò che sta sulle rive e sui ponti (Fresnel con la normale increspata): quasi zero guardando dall'alto, fino a 0,8 radente; il riflesso vero lo calcola la passata a tutto schermo (matC) e legge questa quantità nell'alfa; zero sulla riva, lontano, nel liquame, nel canale della Cloaca (senza aTan)
    .replace('#include <dithering_fragment>','#include <dithering_fragment>'+A+'gl_FragColor.a=1.0-kRef;');      // la maschera nell'alfa: 1 dappertutto tranne dove l'acqua riflette (tutti gli altri materiali opachi scrivono 1)
}
/* Le pile dei ponti nel fiume (26 novembre 2026): da RM.ponti di js/mura.js, per la schiuma attorno a ciascuna e la scia a V a valle. Le pile dei ponti di pietra comuni sono quelle
   disegnate da ponte() in js/mura.js (quattro, a ±1,5 e ±4,4 unità dal centro); per il Sublicio le stilate di legname() (una ogni 1,1 unità). Fabricio e Cestio, con le arcate
   misurate, hanno le pile vere (p.pile, da js/mura.js); il Sublicio ha le stilate fino al 500, il Probo le pile dal 280. Forma e lunghezza della scia sono uno schema. Schiuma e scia solo dal gradino «media» in su;
   i cerchi dei ponti (RM.pontiU) servono anche alla volta sotto l'impalcato, a tutti i gradini con la veste. */
RM.pileU={value:[]}; RM.nPileU={value:0}; RM.sciaU={value:0}; for(var kP=0;kP<48;kP++) RM.pileU.value.push(new THREE.Vector4(0,0,0,0));
RM.pontiU={value:[]}; RM.pontiDU={value:[]}; RM.nPontiU={value:0}; for(var kB=0;kB<10;kB++){ RM.pontiU.value.push(new THREE.Vector4(0,0,0,0)); RM.pontiDU.value.push(new THREE.Vector4(1,0,1,1)); }      /* un cerchio e un impalcato per ponte (dieci al più): lo shader del fiume gira sulle pile solo dentro il cerchio */
var PILE=null, PONTI_F=null;
function pileFiume(anno){
  if(!RM.ponti || !RM.curvaFiume) return;
  if(!PILE){ PILE=[]; PONTI_F=[]; var c=RM.curvaFiume;
    RM.ponti.forEach(function(p){
      var xs=null, r=.42, dal=-1e9, fino=1e9;
      if(p.id==='pontesublicio' && !p.pile){ xs=[]; for(var x=-p.mezzo+.5;x<p.mezzo;x+=1.1) if(Math.abs(x)<5.2) xs.push(x); r=.16; fino=500; }
      else if(p.pile){ xs=p.pile.map(function(q){ return q[0]; }); r=Math.max(.12,p.pile[0][1]*1.2); if(p.dal!=null) dal=p.dal; if(p.fino!=null) fino=p.fino; }      // Fabricio e Cestio (27 novembre 2026): le pile vere dei due ponti dell'isola, da js/mura.js (il Cestio ha sempre la forma di Graziano, come il ponte disegnato)
      else if(p.id!=='pontefabricio' && p.id!=='pontecestio'){ xs=[-4.4,-1.5,1.5,4.4]; if(p.id==='ponteprobo') dal=280; }
      if(!xs) return;
      var m=1e9, tm=0, i, q; for(i=0;i<=1200;i++){ q=c.getPoint(i/1200); var dd=(q.x-p.x)*(q.x-p.x)+(q.z-p.z)*(q.z-p.z); if(dd<m){ m=dd; tm=i/1200; } }
      var g=c.getTangent(tm), ang=Math.atan2(g.z,g.x), ax=Math.cos(p.rot), az=-Math.sin(p.rot);      // la corrente scende lungo la curva; ax, az: l'asse del ponte (x locale)
      var pid=PONTI_F.length; PONTI_F.push({x:p.x, z:p.z, ax:ax, az:az, mezzo:p.mezzo, larga:p.larga});
      xs.forEach(function(x){ PILE.push({x:p.x+ax*x, z:p.z+az*x, a:ang, r:r, dal:dal, fino:fino, pid:pid}); });
    }); }
  var n=0, nb=0; PONTI_F.forEach(function(B,bi){ var st=n, R=0;
    PILE.forEach(function(P){ if(P.pid===bi && n<48 && anno>=P.dal && anno<P.fino){ RM.pileU.value[n].set(P.x,P.z,P.a,P.r); R=Math.max(R,Math.hypot(P.x-B.x,P.z-B.z)); n++; } });
    if(n>st && nb<10){ var Rt=R+8.5; RM.pontiU.value[nb].set(B.x,B.z,Rt*Rt,st*100+(n-st)); RM.pontiDU.value[nb].set(B.ax,B.az,B.mezzo,Math.max(.5,(B.larga||.5)*.5+.35)); nb++; } });
  RM.nPileU.value=n; RM.nPontiU.value=nb;
}
RM.moduli.push(pileFiume);
/* Il liquame della Cloaca Massima (3 dicembre 2026; l'utente: «Fai in modo che dalla Cloaca Maxima quando funzionava uscisse del liquame»). Platner e Ashby: la Cloaca
   prosciugava il Foro e le valli fra i colli; le case private si affidavano per lo più a pozzi neri; ancora sotto Teodorico le cloache di Roma erano
   una meraviglia e lui le fa restaurare (Cassiodoro, Varie III 30). Nel modello dalla bocca esce una lingua d'acqua scura che la corrente piega a valle lungo la riva
   sinistra. Forma, colore e lunghezza (circa 160 m) sono schema. Piena fino al 536; dal 538 resta un filo, perché senza acquedotti le fontane e le terme non lavano più
   i condotti: è una nostra scelta, detta nella scheda. Nelle piene la bocca è sott'acqua e non si vede nulla. Non a «bassa» (uVesteF), ferma con meno animazioni. */
RM.cloacaU={value:new THREE.Vector4(0,0,0,0)}; RM.cloacaN={value:new THREE.Vector2(0,1)};
var CLOACA=null;
function cloacaFiume(anno){
  if(!RM.curvaFiume) return;
  if(!CLOACA){ var mo=(RM.MONUMENTI||[]).filter(function(o){ return o.id==='cloaca'; })[0]; if(!mo) return;
    var c=RM.curvaFiume, m=1e9, tm=0, i, q; for(i=0;i<=2400;i++){ q=c.getPoint(i/2400); var dd=(q.x-mo.x)*(q.x-mo.x)+(q.z-mo.z)*(q.z-mo.z); if(dd<m){ m=dd; tm=i/2400; } }
    var a=c.getPoint(tm), g=c.getTangent(tm), nx=a.x-mo.x, nz=a.z-mo.z, L=Math.hypot(nx,nz)||1;
    CLOACA={x:mo.x+nx/L*.15, z:mo.z+nz/L*.15, ang:Math.atan2(g.z,g.x), nx:nx/L, nz:nz/L}; }
  var D=window.RM_DATI, k=anno<536?1:(anno<538?1-.55*(anno-536)/2:.45);
  if(D && D.EVENTI && D.EVENTI.some(function(ev){ return ev.piena && anno>=ev.da-.01 && anno<=ev.a+.01; })) k=0;
  RM.cloacaU.value.set(CLOACA.x,CLOACA.z,CLOACA.ang,k); RM.cloacaN.value.set(CLOACA.nx,CLOACA.nz);
  if(!CLOACA.canali && RM.hSuolo && FIUME_VAR){ CLOACA.canali=[canaleCloaca(.16,.25),canaleCloaca(.06,.1)]; }
  if(CLOACA.canali){ CLOACA.k=k; vediCanali(); }
}
/* Il canale del liquame (3 dicembre 2026, notte; la sessione principale, guardando il foglio: «Serve che il liquame si veda USCIRE»). Fra la bocca e l'acqua il modello ha circa
   10 m di riva: qui una striscia bagnata, larga come la luce del canale (3,20 m) e un poco di più verso il fiume, dalla soglia fino a 3 m dentro l'acqua. È disegnata col
   materiale del fiume (nessun programma nuovo): lo shader la tinge col getto del liquame (jet) e la fa scorrere verso il fiume con lo stesso orologio. Sta 12 cm sopra il
   suolo disegnato (RM.hSuolo) e, sopra l'acqua, 12 cm sopra il pelo (-0,5). Dal 538 un canale stretto (il filo); nelle piene e a «bassa» nessuno. Forma e larghezza sono schema. */
function canaleCloaca(w0,w1){
  var C=CLOACA, ux=C.nx, uz=C.nz, px=-uz, pz=ux, mo=(RM.MONUMENTI||[]).filter(function(o){ return o.id==='cloaca'; })[0], s, fine=3, v=[], uv=[], idx=[], n, k, t;
  for(s=0;s<3;s+=.05) if(RM.hSuolo(mo.x+ux*s,mo.z+uz*s)<-.5){ fine=s+.3; break; }
  n=Math.max(4,Math.ceil(fine/.08));
  for(k=0;k<=n;k++){ s=fine*k/n; t=s/fine; var w=w0+(w1-w0)*t, cx=mo.x+ux*s, cz=mo.z+uz*s;
    [-1,1].forEach(function(lt){ var x=cx+px*w*lt, z=cz+pz*w*lt; v.push(x,Math.max(RM.hSuolo(x,z),-.5)+.012,z); uv.push(.5+.24*lt,s/6); });
    if(k<n){ var b=k*2; idx.push(b,b+2,b+1, b+1,b+2,b+3); } }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(v,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setAttribute('aTan',new THREE.Float32BufferAttribute(new Float32Array(v.length/3*2),2)); g.setIndex(idx); g.computeVertexNormals();
  var m=new THREE.Mesh(g,RM.matFiume); m.receiveShadow=true; m.userData.gruppo='strade'; m.renderOrder=.4; m.visible=false; scene.add(m); return m;
}
function vediCanali(){ if(!CLOACA || !CLOACA.canali) return; var on=CLOACA.k>0 && RM.vesteU.value>.5;
  CLOACA.canali[0].visible=on && CLOACA.k>.5; CLOACA.canali[1].visible=on && CLOACA.k<=.5; }
RM.moduli.push(cloacaFiume);
if(FIUME_VAR){ RM.matFiume.onBeforeCompile=fiumeNuovo; RM.matFiume.color.setRGB(1,1,1); RM.matFiume.metalness=0; RM.matFiume.roughness=.3;
  RM.frame.push(function(dt){ if(!MENO_MOTO) RM.tempoFiume.value+=dt; RM.sciaU.value=(RM.vesteU.value>.5 && RM.q>=1 && RM.q<=3)?1:0; RM.riflU.value=(RM.vesteU.value>.5 && RM.q>=1 && RM.q<=3 && !RIFL_NO)?1:0; vediCanali(); }); }      // la scia delle pile: «media», «alta», «massima» (RM.q 1-3; 0 è «bassa», 4 «telefono»)
/* La maglia del fiume (26 novembre 2026). L'asse resta quello di sempre: RM.curvaFiume è la stessa curva di prima (barche, ponti, isola, mura di riva e piena ci stanno sopra).
   Cambia solo il disegno: un punto ogni 10 m invece che ogni 30 (nelle anse strette l'orlo esterno girava a gomito, a facce di 30 m) e la linea prolungata di 25 km diritta oltre
   i due capi, dove la foschia e la carta antica la nascondono (prima il fiume finiva con un taglio diritto contro l'erba). Le coordinate lungo il fiume sono in unità vere. */
function magliaFiume(){
  var L=RM.FIUME, a=L[0], a1=L[1], z=L[L.length-1], z1=L[L.length-2], i, pre=[], post=[], la=Math.hypot(a[0]-a1[0],a[1]-a1[1]), lz=Math.hypot(z[0]-z1[0],z[1]-z1[1]);
  for(i=10;i>=1;i--) pre.push([a[0]+(a[0]-a1[0])/la*250*i,a[1]+(a[1]-a1[1])/la*250*i]);
  for(i=1;i<=10;i++) post.push([z[0]+(z[0]-z1[0])/lz*250*i,z[1]+(z[1]-z1[1])/lz*250*i]);
  var curva=new THREE.CatmullRomCurve3(pre.concat(L,post).map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }),false,'catmullrom',.35), lung=curva.getLength(), n=Math.round(lung), v=[], uv=[], idx=[], k, p, t, nx, nz, W=5.6;
  curva.arcLengthDivisions=Math.round(lung*2); curva.updateArcLengths();
  /* 28 novembre 2026: nelle anse strette (raggio sotto le 5,6 unità della mezza larghezza) l'orlo interno tornava indietro e il nastro si ripiegava; i triangoli rovesciati non si
     disegnano (faccia di dietro) e lì si vedeva il suolo, a denti, dentro l'acqua. Ora un punto d'orlo che andrebbe indietro rispetto al precedente resta fermo sul precedente
     (triangoli degeneri): l'orlo interno segue l'inviluppo e non si ripiega. */
  /* 22 dicembre 2026: dove l'orlo sta fermo la distanza lungo il fiume continuava ad avanzare: ogni spicchio dell'ansa partiva da un valore diverso e onde e torbida si spezzavano a gradini (l'ansa della
     Cloaca). Ora i punti fermi hanno una distanza e un verso soli, e attorno la distanza di quell'orlo si spalma sulla sua lunghezza vera (pari). Nel tratto vero del fiume il nastro ha quattro strisce di
     traverso (COL): con una sola l'onda si piegava sulla diagonale dei riquadri a ventaglio. */
  var A=[], B=[], sA=[], sB=[], tA=[], tB=[], tan=[], COL=4;
  for(k=0;k<=n;k++){ p=curva.getPointAt(k/n); t=curva.getTangentAt(k/n); nx=-t.z; nz=t.x;
    var qa=[p.x+nx*W,p.z+nz*W], qb=[p.x-nx*W,p.z-nz*W], prA=A[k-1], prB=B[k-1];
    if(prA && (qa[0]-prA[0])*t.x+(qa[1]-prA[1])*t.z<0) qa=prA; if(prB && (qb[0]-prB[0])*t.x+(qb[1]-prB[1])*t.z<0) qb=prB;
    A.push(qa); B.push(qb); sA.push(k*lung/n); sB.push(k*lung/n); tA.push([t.x,t.z]); tB.push([t.x,t.z]); }
  function pari(Q,S,T){ var f=[], a, b, m, h, c=0, o=S.slice();
    for(a=1;a<=n;a++) if(Q[a]===Q[a-1]){ b=a; while(b<n && Q[b+1]===Q[b]) b++; m=(b-a+2)+6; h=[Math.max(0,a-1-m),Math.min(n,b+m)]; if(f.length && h[0]<=f[f.length-1][1]) f[f.length-1][1]=h[1]; else f.push(h);
      var tx=0, tz=0; for(m=a-1;m<=b;m++){ tx+=T[m][0]; tz+=T[m][1]; } h=Math.hypot(tx,tz)||1; for(m=a-1;m<=b;m++) T[m]=[tx/h,tz/h]; a=b; }
    f.forEach(function(w){ var L=[0], q; for(q=w[0]+1;q<=w[1];q++) L.push(L[L.length-1]+Math.hypot(Q[q][0]-Q[q-1][0],Q[q][1]-Q[q-1][1])); c=L[L.length-1]||1; for(q=w[0];q<=w[1];q++) S[q]=o[w[0]]+(o[w[1]]-o[w[0]])*L[q-w[0]]/c; }); return f; }
  RM.anseFiume=[pari(A,sA,tA),pari(B,sB,tB)];
  var kv0=2500-20, kv1=n-2500+20, base=[], u, c, nc;      // le due prolunghe dritte (250 unità per dieci punti) restano a una striscia
  for(k=0;k<=n;k++){ nc=(k>kv0 && k<kv1)?COL:1; base.push([v.length/3,nc]);
    for(c=0;c<=nc;c++){ u=c/nc; v.push(A[k][0]+(B[k][0]-A[k][0])*u,-.5,A[k][1]+(B[k][1]-A[k][1])*u); uv.push(u,(sA[k]+(sB[k]-sA[k])*u)/6); tan.push(tA[k][0]+(tB[k][0]-tA[k][0])*u,tA[k][1]+(tB[k][1]-tA[k][1])*u); } }
  for(k=0;k<n;k++){ var b0=base[k], b1=base[k+1], g0, g1; if(b0[1]===b1[1]) for(c=0;c<b0[1];c++){ g0=b0[0]+c; g1=b1[0]+c; idx.push(g0,g1,g0+1, g0+1,g1,g1+1); }
    else if(b0[1]<b1[1]){ for(c=0;c<b1[1];c++) idx.push(b0[0]+(c<COL/2?0:1),b1[0]+c,b1[0]+c+1); idx.push(b0[0],b1[0]+COL/2,b0[0]+1); }
    else { for(c=0;c<b0[1];c++) idx.push(b0[0]+c,b1[0]+(c<COL/2?0:1),b0[0]+c+1); idx.push(b0[0]+COL/2,b1[0],b1[0]+1); } }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(v,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setAttribute('aTan',new THREE.Float32BufferAttribute(tan,2)); g.setIndex(idx); g.computeVertexNormals();
  var Mn=pre.length+L.length+post.length, dv=curva.arcLengthDivisions, LG=curva.getLengths(dv); function sAt(ix){ var tt=ix/(Mn-1)*dv, i0=Math.floor(tt), f=tt-i0; return LG[i0]+(LG[Math.min(dv,i0+1)]-LG[i0])*f; }
  RM.fiumeCurva=curva; RM.fiumeLung=lung; RM.fiumeS0=sAt(pre.length); RM.fiumeS1=sAt(pre.length+L.length-1);      /* il tratto vero del fiume dentro la curva prolungata: serve al riflesso delle rive */
  var m=new THREE.Mesh(g,RM.matFiume); m.receiveShadow=true; m.userData.gruppo='strade'; m.renderOrder=.4; m.frustumCulled=false; scene.add(m); return m;
}
/* Le strade in un disegno solo (28 novembre 2026, notte; l'utente: «rendere più fluido tutto dal cell»). Erano un nastro per strada, ventisette disegni nella vista d'insieme,
   tutti con lo stesso materiale, fermi all'origine: three li disegnava uno dopo l'altro nell'ordine in cui erano nati (stesso materiale, stessa distanza). Qui i nastri si
   cuciono in una geometria sola nello stesso ordine: i triangoli arrivano alla scheda grafica nella stessa sequenza, quindi dove due strade si sovrappongono (gli incroci)
   vince la stessa. Da vicino si disegnano anche i tratti fuori dall'inquadratura (pochi triangoli, che la scheda scarta). */
function unisciStrade(pezzi){
  var nV=0, nI=0, chiavi=null, ok=pezzi.length>1;
  pezzi.forEach(function(m){ var g=m.geometry, k=Object.keys(g.attributes).sort().join(','); if(chiavi===null) chiavi=k; if(k!==chiavi || !g.index || m.material!==pezzi[0].material || m.parent!==scene || m.position.lengthSq()!==0 || m.quaternion.w!==1 || m.scale.x!==1 || m.scale.y!==1 || m.scale.z!==1) ok=false; nV+=g.attributes.position.count; nI+=g.index?g.index.count:0; });
  if(!ok) return;
  var nomi=chiavi.split(','), dati={}, idx=nV>65535?new Uint32Array(nI):new Uint16Array(nI), oV=0, oI=0;
  nomi.forEach(function(n){ dati[n]=new Float32Array(nV*pezzi[0].geometry.attributes[n].itemSize); });
  pezzi.forEach(function(m){ var g=m.geometry, a=g.index.array, i;
    nomi.forEach(function(n){ var at=g.attributes[n]; dati[n].set(at.array,oV*at.itemSize); });
    for(i=0;i<a.length;i++) idx[oI+i]=a[i]+oV; oI+=a.length; oV+=g.attributes.position.count;
    scene.remove(m); g.dispose(); });
  var G=new THREE.BufferGeometry(); nomi.forEach(function(n){ G.setAttribute(n,new THREE.BufferAttribute(dati[n],pezzi[0].geometry.attributes[n].itemSize)); }); G.setIndex(new THREE.BufferAttribute(idx,1));
  var M=new THREE.Mesh(G,pezzi[0].material); M.receiveShadow=true; M.userData.gruppo='strade'; M.renderOrder=.4; scene.add(M); RM.magliaStrade=M; }      // 22 dicembre 2026: strade e fiume dopo case e monumenti (e prima del suolo, .5): la profondità già scritta scarta i pixel coperti prima dello shader; l'immagine è la stessa
/* La riva a ponte Milvio (24 novembre 2026 in js/scene-tappe.js, «riva312»; spostata qui il 29 novembre 2026). Lì la pianura è bassa e il letto scavato da RM.hGrezza faceva
   scendere il terreno sotto il pelo dell'acqua per circa 45 m lungo le due rive: il fiume pareva una lastra dentro un fosso. Per 800 m attorno al ponte una sponda copre il fosso:
   all'orlo sta 60 cm sopra l'acqua e sale piano fino al terreno; ai due capi sfuma nel terreno. È una correzione del disegno, non un dato: quanto fossero alte le rive non è noto.
   29 novembre 2026 (l'utente, dall'iPhone nel 312: la Flaminia finiva sull'erba prima del ponte, riquadri e triangoli color sabbia sul prato, verdi di toni diversi): la sponda di
   prima era una maglia a sé di un solo verde, stesa SOPRA il terreno e sopra le strade, che il terreno attraversava qua e là (le chiazze color sabbia erano il suolo vero che
   sbucava). Ora la sponda è un pezzo del suolo: stesso materiale, stessi colori per vertice (coloreSuolo), e la sua quota entra in RM.hSuolo, così le strade, le rampe dei
   ponti e le figure le stanno sopra. Stessa forma di prima; il terzo di metro in più (0,02) sfuma a zero fra 12 e 14 unità dal fiume e la sponda si raccorda al terreno fino a 18,
   invece di finire con un gradino. Nessun materiale né programma nuovo: un disegno in più col programma del suolo. */
function rivaMilvio(){
  if(!RM.FIUME||RM.FIUME.length<2||!RM.suolo) return;
  var curva=new THREE.CatmullRomCurve3(RM.FIUME.map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }),false,'catmullrom',.35), L=curva.getLength(), i, j, q, m=1e9, tm=0, dd;      // la stessa curva di RM.curvaFiume
  for(i=0;i<=2400;i++){ q=curva.getPoint(i/2400); dd=Math.hypot(q.x+152,q.z+479); if(dd<m){ m=dd; tm=i/2400; } }      // lo stesso centro di M312 in js/scene-tappe.js
  var MEZZO=40, NS=90, NF=320, hS=RM.hSuolo, rivaY=function(d){ return -.44+(d-5.45)*.012; }, C=[], c0=curva.getPoint(tm);
  for(i=0;i<=NF;i++){ var sl=-MEZZO+2*MEZZO*i/NF, p=curva.getPoint(tm+sl/L), g=curva.getTangent(tm+sl/L); C.push([p.x,p.z,g.x,g.z,sl]); }
  function alza(o,h){ if(o<5.45||o>18) return 0; var r=rivaY(o); if(o>14) return Math.max(0,r-h)*(1-RM.sfuma(14,18,o)); return Math.max(0,r-h)+.02*(1-RM.sfuma(12,14,o)); }
  function quota(x,z){ var h=hS(x,z); if(Math.abs(x-c0.x)>62||Math.abs(z-c0.z)>62) return h;
    var k, b=0, mb=1e9; for(k=0;k<=NF;k+=8){ dd=(x-C[k][0])*(x-C[k][0])+(z-C[k][1])*(z-C[k][1]); if(dd<mb){ mb=dd; b=k; } }      // prima a passi larghi, poi attorno
    for(k=Math.max(0,b-8);k<=Math.min(NF,b+8);k++){ dd=(x-C[k][0])*(x-C[k][0])+(z-C[k][1])*(z-C[k][1]); if(dd<mb){ mb=dd; b=k; } }
    var P=C[b], dx=x-P[0], dz=z-P[1], o=Math.abs(-dx*P[3]+dz*P[2]), sl=P[4]+dx*P[2]+dz*P[3];
    return h+alza(o,h)*(1-RM.sfuma(MEZZO-12,MEZZO,Math.abs(sl))); }
  RM.hSuolo=quota; RM.rivaMilvio={quota:quota, centro:[c0.x,c0.z], rivaY:rivaY};
  /* la maglia: per ogni sezione, da 5,45 a 18 unità dal fiume sulle due rive, più l'orlo che scende sotto l'acqua */
  var OFF=[5.45,6.2,7,8,9,10.5,12,13,14,15,16.5,18], pos=[], col=[], urb=[], uv=[], idx=[], cc=new THREE.Color(), nO=OFF.length+1;
  function vert(x,y,z){ var u=coloreSuolo(x,z,cc); pos.push(x,y,z); col.push(cc.r,cc.g,cc.b); urb.push(u,u>0?nucleo(x,z):0); uv.push(x/42,z/42); return pos.length/3-1; }
  for(i=0;i<=NS;i++){ var s2=-MEZZO+2*MEZZO*i/NS, t=tm+s2/L, pc=curva.getPoint(t), gc=curva.getTangent(t), nx=-gc.z, nz=gc.x;
    [-1,1].forEach(function(sg){ var x0=pc.x+nx*sg*OFF[0], z0=pc.z+nz*sg*OFF[0]; vert(x0,-.9,z0); OFF.forEach(function(o){ var x=pc.x+nx*sg*o, z=pc.z+nz*sg*o; vert(x,quota(x,z),z); }); }); }
  function tri(a,b,c,wx,wy,wz){      // il verso dei triangoli: la faccia guarda in su, l'orlo guarda verso l'acqua (il materiale del suolo ha una faccia sola)
    var ux=pos[b*3]-pos[a*3], uy=pos[b*3+1]-pos[a*3+1], uz=pos[b*3+2]-pos[a*3+2], vx=pos[c*3]-pos[a*3], vy=pos[c*3+1]-pos[a*3+1], vz=pos[c*3+2]-pos[a*3+2];
    var fx=uy*vz-uz*vy, fy=uz*vx-ux*vz, fz=ux*vy-uy*vx; if(fx*wx+fy*wy+fz*wz<0) idx.push(a,c,b); else idx.push(a,b,c); }
  for(i=0;i<NS;i++) for(var s=0;s<2;s++){ var a=(i*2+s)*nO, b2=((i+1)*2+s)*nO, ti=curva.getTangent(tm+(-MEZZO+2*MEZZO*(i+.5)/NS)/L), sg2=s?1:-1, ax=ti.z*sg2, az=-ti.x*sg2;      // (ax,az): verso l'acqua
    for(j=0;j<nO-1;j++){ var wx=j?0:ax, wy=j?1:0, wz=j?0:az; tri(a+j,b2+j,b2+j+1,wx,wy,wz); tri(a+j,b2+j+1,a+j+1,wx,wy,wz); } }
  var G=new THREE.BufferGeometry(); G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); G.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  G.setAttribute('urb',new THREE.Float32BufferAttribute(urb,2)); G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); G.setIndex(idx); G.computeVertexNormals();
  var M=new THREE.Mesh(G,RM.suolo.material); M.receiveShadow=true; M.renderOrder=.5; M.userData.gruppo='suolo'; scene.add(M); RM.rivaMilvio.maglia=M;
}
/* Il ripiano della via sotto l'Aventino (4 dicembre 2026; l'utente: «una strada che costeggia l'acqua, la stessa che poco dopo risulta interrata», «una strada che viene interrata ogni
   tanto»; fonti in src/testi/topografia-fonti.md, «La via sotto l'Aventino e il terreno delle vie»). La via Ostiense «kept under the north-west and south-west sides of the Aventine»
   (Platner e Ashby, Via Ostiensis), fra il colle e il Tevere, dove stavano porta Trigemina, le saline e le banchine dell'Emporio. Nel modello il terreno disegnato (una cella ogni
   45 m, rilievo accentuato 1,8 volte) sale dal letto del fiume al colle senza un ripiano: 80 m in 50, e la via restava inclinata di traverso fino al 250%, con gradini e orli sospesi.
   Qui i triangoli del suolo attorno alla via si tolgono dalla maglia grande e al loro posto c'è una maglia fine (stesso materiale, stessi colori, normali e trama della maglia grande,
   ripresi triangolo per triangolo): largo quanto la via più un metro per lato il terreno è un ripiano piano di traverso, alla quota dell'orlo verso il fiume più un quarto del dislivello
   (un taglio nel colle e un poco di riporto verso il fiume), lisciata lungo la via e con la pendenza tenuta sotto il 10%; verso il colle il fianco risale al pendio entro 30 m
   dall'asse della via, verso il fiume scende alla riva prima dell'acqua. Il ripiano c'è solo dove il terreno pende di traverso (oltre il 6%) e sfuma lungo la via in circa 60 m.
   Sul bordo dei triangoli tolti la quota è quella della maglia grande: nessuna fessura né seconda superficie. RM.hSuolo dà la quota della maglia fine (triangolo per triangolo);
   RM.h non cambia (case, alberi, monumenti fermi). Larghezza, quota e fianchi del ripiano sono schema: le fonti dicono solo che la via passava sotto il colle. */
/* Gli altri ripiani (4 dicembre 2026, sera): dove il collaudo trovava le vie sollevate sopra un dosso del terreno, con un gradino accanto (strade.gradini, strade.sospese),
   il terreno sotto la via si fa piano di traverso alla quota media dei due orli (taglia il dosso e riempie la conca); più vie insieme hanno una quota sola dove si toccano;
   il clivo Capitolino (vie 14 e 41 una dopo l'altra) è una rampa continua lisciata, non un ripiano: lo strappo fra i due nastri stava in una salita di oltre il 100% in 11 m. */
var RIPIANI=[{via:2, x0:-80, x1:-28, z0:40, z1:118, D:4.5, fiume:true, passi:7, tieni:[[-54.674,89.870,4.023,4.553,.3038]]},      // la via Ostiense fra porta Trigemina e la Marmorata
  {via:11, x0:-184, x1:-168, z0:-64, z1:-40, D:2},      // lungo la riva sotto il Vaticano
  {via:7, x0:-162, x1:-156.8, z0:-114.5, z1:-109.3, D:2.5, quota:-.42},      // 5 dicembre 2026 (giro A): dove la via scende dalla testata nord di ponte Elio e gira a ovest pendeva di traverso fino al 23% (collaudo, strade.inclinate); alla quota del piede della rampa (-0,41): senza quota il ripiano prendeva anche i campioni sul ponte, sopra il letto del fiume, e scendeva di 9 m
  {via:20, x0:42, x1:56, z0:62, z1:71, D:2}, {via:20, x0:69, x1:76, z0:69, z1:76, D:2}, {via:20, x0:84, x1:104, z0:72, z1:84, D:2},      // sotto il tempio di Claudio e verso il Laterano
  /* il clivo Palatino (4 dicembre 2026, secondo giro): una rampa dall'arco di Tito alla cima, a pendenza costante (circa 25%: il colle del modello sale 39 m in 160 m, rilievo
     accentuato 1,8 volte); prima la via seguiva il pendio fino al 68% e il cammino [19,38] univa le due vie da capi lontani (un tratto finto attraverso il colle) */
  {via:38, anche:[19,14], cammino:true, x0:13, x1:32, z0:12, z1:32.5, D:2, Dmax:3, scarpa:1.5, pend:.3, passi:8, rampa:[[25.25,21.7,2.65],[14.35,31.25,null]], colmo:[27.2,20.15,2.92,7]},      // con le vie fra Venere e Roma, l'arco di Tito e il Colosseo
  {via:5, x0:78, x1:86, z0:19, z1:26, D:2},  /* il clivo Capitolino (4 dicembre 2026, secondo giro): una rampa sola dal piede, fra Saturno e Vespasiano, all'ingresso dell'area Capitolina, a pendenza costante (rampa: due punti
     del cammino e le loro quote; null = il terreno). La fonte dà in media 1:8 (12,5%): col rilievo accentuato 1,8 volte la rampa sale del 23%. Dove il terreno del modello è più
     basso della rampa (il piede della rupe) il ripiano è un terrapieno, dove è più alto un taglio nella spalla del colle; i fianchi si allargano col dislivello (scarpa), fino a Dmax */
  {via:[14,41], anche:17, x0:-28.5, x1:-9.5, z0:-2.5, z1:11.5, D:1.5, Dmax:3.4, scarpa:1.5, pend:.27, cammino:true, passi:12, cede:true, rampa:[[-10.6,-.6,null],[-24.62,8.09,5.89]]},      // 2 ter: provata la rampa che comincia dopo l'incrocio col vico Iugario (-17,66; 5,51), alla quota del vico: dall'incrocio alla porta sale di 2,9 unità in 7,4 (39%) e il collaudo la conta come gradino (strade.gradini, oltre il 30%); tolta      // 17 dicembre 2026 (Campidoglio 2): cede i triangoli al colle (RIP_COLLE), che ci mette sopra la rampa; la rampa arriva al piano dell'area alla porta del recinto (lx -0,04, lz 9,2 nel riferimento di Giove), non più 4 m dentro (26,45; 4,6)
  /* 20 dicembre 2026, terzo giro fra Marcello e Balbo (fascicolo src/testi/dossier/fori-e-riva-tevere.md, 15.2 e 15.3). La via di Bellona (48): una rampa sola, 8% al più, al posto di un
     gomito al 14% (Vitti 2010: il basolato scavato sale del 6%); riporta al più 1,8 m e taglia al più 1,9 m, e cede i triangoli al colle. Le vie attorno alla Crypta di Balbo (50):
     dalla via sotto Botteghe Oscure scendono al piano fra la Crypta e il portico d'Ottavia e risalgono verso ovest dell'8% (senza il ripiano 17-18%) */
  {via:48, x0:-43.2, x1:-36.2, z0:-14.7, z1:-1.5, D:1, Dmax:2, scarpa:1.5, pend:.12, cammino:true, passi:12, cede:true, rampa:[[-42.55,-1.6,.2],[-38.173,-14.556,1.38]]},
  {via:50, x0:-68, x1:-46, z0:-23.5, z1:-13.5, D:.8, Dmax:1.3, scarpa:1.5, pend:.1, cammino:true, passi:12, rampa:[[-47.07,-23.1,1.26],[-51.5,-14.62,.48],[-56.6,-14.6,.48],[-65.8,-15.0,1.21]]},
  /* 4 dicembre 2026: davanti alla fronte ovest del tempio di Claudio (le due file di archi, js/monumenti.js) il pendio del Celio del modello saliva fino a 29 m sopra il piede degli archi.
     Una striscia lungo la fronte, larga 6 m, alla quota del piede (2,12: il fondovalle verso il Palatino sta a 2,2-2,4), poi una scarpata che torna al pendio entro 20 m. Schema. */
  /* salva (4 dicembre 2026, secondo giro): il lotto dell'insula a nord-ovest del tempio (centro 55,55; 58,63; misure e giro della casa) resta al suo terreno: la striscia gli gira
     attorno. La casa sta a cavallo della fronte (fino a 4 m oltre la linea degli archi): lì gli archi li copre la casa stessa, non il terreno. Se le case cambiano posto va rifatto */
  /* 4 dicembre 2026, verifica dei templi: l'insula non c'è più (zona senza case del tempio, campo libere in js/monumenti.js): la striscia corre davanti a tutta la fronte */
  {linea:[[51.69,43.13],[55.74,53.93],[59.79,64.73]], quota:2.08, w:.6, D:2, x0:51, x1:61, z0:42, z1:66, passi:10}];      // quota 4 cm sotto il piede (2,12): senza la casa, a quella quota la striscia toccava un piano degli archi (facce alla stessa quota nel collaudo). Provata una striscia di 25 m (w 2,5): il colle del modello (RM.hGrezza 5,94, alla quota del piano del tempio, fino a 90 m dalla fronte) diventava una scarpata nuda alta 38 m, una fossa davanti agli archi; il colle va rifatto (riserva 497)
/* La maglia fine del Campidoglio (17 dicembre 2026, Campidoglio 2). Il colle rifatto sulle curve antiche (CAMPID, in testa al file) cambia quota in poche decine di metri, e la
   maglia del suolo lì ha un vertice ogni 45 m: i fianchi restavano a facce larghe e il piano dell'area pendeva fra un vertice e l'altro. Qui un ripiano che segue RM.h punto per
   punto, nei soli triangoli grandi del riquadro dove la maglia grande scarta da RM.h più di R.soglia (o dove passa il clivo, che gli cede i suoi), con R.passi passi per lato.
   Va dopo tutti gli altri ripiani (RM.posa): i triangoli già presi (il Foro Olitorio) restano loro. */
var RIP_COLLE={colle:true, x0:-40, x1:2, z0:-33, z1:17, passi:9, soglia:.12, sopra:RIPIANI.filter(function(R){ return R.cede; }),
  scegli:function(xs,zs,t,ys,yv){ var R=this, a, b;      // yv: le quote di prima dei tre vertici (RM.suoloVecchio)
    if(R.sopra.some(function(S){ return S._scelti&&S._scelti[t]; })) return true;
    for(a=0;a<=6;a++) for(b=0;b<=6-a;b++){ var u=a/6, v=b/6, r=1-u-v, x=r*xs[0]+u*xs[1]+v*xs[2], z=r*zs[0]+u*zs[1]+v*zs[2], yi=r*ys[0]+u*ys[1]+v*ys[2], yo=r*yv[0]+u*yv[1]+v*yv[2], W=campiW(x,z);
      var tg=W<=0?yo:W>=1?hZone(x,z,false):yo+W*(hZone(x,z,false)-yo);      // dove deve stare il suolo: quello di prima (W 0), il colle nuovo (W 1)
      if(Math.abs(tg-yi)>(W<=0?.005:R.soglia)) return true; }      // dove torna il suolo di prima basta mezzo centimetro di scarto (un vertice del triangolo è cambiato)
    return false; }};
var PASSI_RIPIANO=6;      // passi per lato di un triangolo della maglia grande (45-64 m): 6, cioè 36 triangoli fini al posto di uno (il peso: tutti i ripiani entro l'1% dei triangoli della scena)
/* 4 dicembre 2026, secondo giro: lo stato dei ripiani resta fra una chiamata e l'altra. La prima (RM.posa) fa i ripiani delle vie; la seconda (RM.ripianiCase, da js/citta.js,
   quando le case hanno il loro posto) aggiunge i pezzi fini attorno alle case con lo zoccolo alto. Gli stessi triangoli grandi non si prendono due volte, la maglia fine è una
   sola (nessun disegno in più) e RM.hSuolo resta una funzione sola. */
var RIP=null;
function ripianiVie(LISTA){
  if(!RM.suolo||!RM.suoloTri||!RM.STRADE) return;
  var t0r=performance.now();
  var geo=RM.suolo.geometry, P=geo.attributes.position, Co=geo.attributes.color, Ur=geo.attributes.urb, No=geo.attributes.normal, W=TOPO.stradeLarghe, quanti=0;
  if(!RIP) RIP={IX:geo.index.array.slice(), hPrima:RM.hSuolo, PATCH:{}, pos:[], col:[], urb:[], uv:[], nor:[], idx:[], quanti:0, ms:0};      // l'indice della maglia intera (l'ordine di PlaneGeometry) e la quota senza ripiani
  if(!RIP.VT){ var nVt=geo.attributes.position.count, V0=new Int32Array(nVt+1), Vt=new Int32Array(RIP.IX.length), kv;      // per ogni vertice della maglia grande, i triangoli che lo toccano (una volta)
    for(kv=0;kv<RIP.IX.length;kv++) V0[RIP.IX[kv]+1]++; for(kv=0;kv<nVt;kv++) V0[kv+1]+=V0[kv]; var Vp=V0.slice(0,nVt); for(kv=0;kv<RIP.IX.length;kv++) Vt[Vp[RIP.IX[kv]]++]=(kv/3)|0; RIP.VT0=V0; RIP.VT=Vt; }
  var VT0=RIP.VT0, VT=RIP.VT;
  var IX=RIP.IX, hPrima=RIP.hPrima, PATCH=RIP.PATCH, pos=RIP.pos, col=RIP.col, urb=RIP.urb, uv=RIP.uv, nor=RIP.nor, idx=RIP.idx;
  var FERMI=RM.pianiFermi||[];
  function tettoFermi(x,z){ var m=1e9, k, pf, dx, dz; for(k=0;k<FERMI.length;k++){ pf=FERMI[k]; dx=x-pf[0]; dz=z-pf[1];      // vicino alla pianta di un piano fermo il terreno non sale sopra il piano (come in posaSuolo)
      if(Math.hypot(Math.max(Math.abs(dx*pf[2]-dz*pf[3])-pf[4],0),Math.max(Math.abs(dx*pf[3]+dz*pf[2])-pf[5],0))<1.2) m=Math.min(m,pf[6]); } return m; }
  var SG=Math.round(Math.sqrt(P.count))-1;      // celle per lato della maglia grande
  var NT=IX.length/3, BB, tb;      // l'ingombro in pianta di ogni triangolo (min x, max x, min z, max z), una volta per tutti i ripiani
  if(!RIP.BB){ BB=new Float32Array(NT*4);
    for(tb=0;tb<NT;tb++){ var xa=P.getX(IX[tb*3]), xb=P.getX(IX[tb*3+1]), xc=P.getX(IX[tb*3+2]), za=P.getZ(IX[tb*3]), zb=P.getZ(IX[tb*3+1]), zc=P.getZ(IX[tb*3+2]);
      BB[tb*4]=Math.min(xa,xb,xc); BB[tb*4+1]=Math.max(xa,xb,xc); BB[tb*4+2]=Math.min(za,zb,zc); BB[tb*4+3]=Math.max(za,zb,zc); }
    /* le colonne e le file della maglia (4 dicembre 2026: con un pezzo per ogni casa sullo zoccolo i ripiani sono una sessantina, e scorrere per ognuno tutti i triangoli
       costava 150 ms all'apertura). La maglia è una PlaneGeometry con la x che dipende solo dalla colonna e la z solo dalla fila (curva in posaSuolo), crescenti */
    var SGb=Math.round(Math.sqrt(P.count))-1, XS=new Float64Array(SGb+1), ZS=new Float64Array(SGb+1);
    for(tb=0;tb<=SGb;tb++){ XS[tb]=P.getX(tb); ZS[tb]=P.getZ(tb*(SGb+1)); }
    RIP.BB=BB; RIP.XS=XS; RIP.ZS=ZS; RIP.SGb=SGb; }
  BB=RIP.BB;
  function cerca(A,v){ var lo=0, hi=A.length-1; while(lo<hi){ var m=(lo+hi+1)>>1; if(A[m]<=v) lo=m; else hi=m-1; } return lo; }      // l'ultima linea della maglia non oltre v
  function triIn(x0,x1,z0,z1){ var n=RIP.SGb, out=[], ii, jj;      // i triangoli delle celle che toccano il riquadro, in ordine crescente (come l'indice: due per cella, fila per fila)
    var i0=Math.max(0,cerca(RIP.XS,x0)), i1=Math.min(n-1,cerca(RIP.XS,x1)), j0=Math.max(0,cerca(RIP.ZS,z0)), j1=Math.min(n-1,cerca(RIP.ZS,z1));
    for(jj=j0;jj<=j1;jj++) for(ii=i0;ii<=i1;ii++){ out.push(2*(jj*n+ii),2*(jj*n+ii)+1); }
    return out; }
  var LIS=[], v0=pos.length/3, idxPrima=idx.length;      // i punti fini di questa chiamata (per la lisciatura delle scarpate)
  (LISTA||RIPIANI).forEach(function(R){ var i, C=[], SCELTI={}, D, G, peso, pressoFiume=false;      // un ripiano non tocca i triangoli di un altro (i triangoli già presi restano dell'altro)
    if(R.casa){ (function(){ var b=R.casa, ca=Math.cos(b.ry||0), sa=Math.sin(b.ry||0), hw=b.w/2+R.m, hd=b.d/2+R.m, u, v;      // il pezzo attorno a una casa: i campioni sono il rettangolo del lotto
        D=R.D; G=[]; for(u=-2;u<=2;u++) for(v=-2;v<=2;v++){ var lx=u/2*hw, lz=v/2*hd; G.push({x:b.x+lx*ca+lz*sa, z:b.z-lx*sa+lz*ca, g:1}); }
        peso=function(x,z){ var dx=x-b.x, dz=z-b.z, lx=dx*ca-dz*sa, lz=dx*sa+dz*ca, dd=Math.hypot(Math.max(0,Math.abs(lx)-hw),Math.max(0,Math.abs(lz)-hd));
          var w=1-RM.sfuma(0,D,dd); if(w<=0) return [0,0,dd]; w*=R.maschera(x,z); return [w,RM.h(x,z),dd]; }; })(); }
    else if(R.ellisse){ (function(){ var E=R.ellisse, ce=Math.cos(E.ry||0), se=Math.sin(E.ry||0), mg=R.m||0, Dr=R.D, i3, j3;      // 9 dicembre 2026 (riserva 863): un piano sotto l'ingombro ellittico di un monumento (l'anfiteatro Castrense, da js/monumenti.js, RM.ripianiMon): quota fissa R.quota fino a R.m oltre l'orlo, poi in R.D torna al terreno; RM.h non cambia
        G=[]; for(i3=0;i3<48;i3++){ var th=i3/48*2*Math.PI, la=E.a*Math.cos(th), lb=E.b*Math.sin(th); G.push({x:E.x+la*ce+lb*se, z:E.z-la*se+lb*ce, g:1}); }
        for(i3=-4;i3<=4;i3++) for(j3=-4;j3<=4;j3++){ var la2=i3/4*E.a, lb2=j3/4*E.b; if((i3*i3+j3*j3)<=16) G.push({x:E.x+la2*ce+lb2*se, z:E.z-la2*se+lb2*ce, g:1}); }      // anche punti dentro: un triangolo grande tutto dentro l'ingombro va preso
        peso=function(x,z){ var dx=x-E.x, dz=z-E.z, lx=dx*ce-dz*se, lz=dx*se+dz*ce, rho=Math.hypot(lx/E.a,lz/E.b), dd=rho>1?Math.hypot(dx,dz)*(1-1/rho):0;      // dd: quanto il punto sta fuori dall'orlo, lungo il raggio
          var sr=dd-mg, f=sr/Dr; if(sr>0 && R.fuori){ var ef=R.fuori(x,z)-(R.cella||.55), fm=sr/(R.Dmin||Dr); f=Math.max(f,ef<=0?fm:Math.min(fm,sr/(sr+ef))); }      // 10 dicembre 2026 (riserva 864): R.fuori, la distanza da ciò che non si deve muovere (l'aula, gli horti, le mura): il raccordo, largo fino a R.D, si chiude una cella fine prima, ma non è mai più corto di R.Dmin
          var w=sr<=0?1:1-RM.sfuma(0,1,f); return w>0?[w,R.quota,dd]:[0,0,dd]; };
        D=mg+Dr; })(); }
    else if(R.rett){ (function(){ var E=R.rett, ce=Math.cos(E.ry||0), se=Math.sin(E.ry||0), mg=R.m||0, Dr=R.D, i3, j3, n3=Math.max(2,Math.ceil(E.a/.25)), m3=Math.max(2,Math.ceil(E.b/.25));      // 17 dicembre 2026 (Foro Olitorio, js/monumenti.js): come l'ellisse qui sopra, ma sotto un rettangolo girato (mezze misure E.a, E.b), con lo stesso raccordo e lo stesso R.fuori
        G=[]; for(i3=-n3;i3<=n3;i3++) for(j3=-m3;j3<=m3;j3++){ var la3=i3/n3*E.a, lb3=j3/m3*E.b; G.push({x:E.x+la3*ce+lb3*se, z:E.z-la3*se+lb3*ce, g:1}); }      // i campioni ogni 2,5 m, dentro e sull'orlo
        peso=function(x,z){ var dx=x-E.x, dz=z-E.z, lx=dx*ce-dz*se, lz=dx*se+dz*ce, dd=Math.hypot(Math.max(0,Math.abs(lx)-E.a),Math.max(0,Math.abs(lz)-E.b));      // dd: quanto il punto sta fuori dal rettangolo
          var sr=dd-mg, f=sr/Dr; if(sr>0 && R.fuori){ var ef=R.fuori(x,z)-(R.cella||.55), fm=sr/(R.Dmin||Dr); f=Math.max(f,ef<=0?fm:Math.min(fm,sr/(sr+ef))); }
          var w=sr<=0?1:1-RM.sfuma(0,1,f); return w>0?[w,R.quota,dd]:[0,0,dd]; };
        D=mg+Dr; })(); }
    else if(R.colle){ D=0; G=[];      // 17 dicembre 2026 (Campidoglio 2, RIP_COLLE più sotto): la maglia fine sul colle segue RM.h punto per punto, e sopra le vie dei ripiani che le cedono i triangoli (R.sopra: il clivo Capitolino)
      peso=function(x,z,yo){ var W=campiW(x,z), y=W>0?hZone(x,z,false):yo; if(W>0 && W<1) y=yo+W*(y-yo); R.sopra.forEach(function(S){ var q=S._peso(x,z); if(q[0]>0) y+=q[0]*(q[1]-y); }); return [1,y,0]; }; }      // yo: il suolo disegnato di prima in quel punto (la maglia grande coi vertici di prima, RM.suoloVecchio): dove il colle nuovo non arriva (campiW 0) torna quello
    else {
    /* i campioni di ogni via del ripiano, ogni 50 cm: posizione, verso, mezza larghezza, quota del ripiano e quanto conta; lisciati via per via */
    var PERC=R.linea?[{l:R.linea, w:R.linea.map(function(){ return R.w; })}]:[].concat(R.via).filter(function(iv){ return RM.STRADE[iv]; }).map(function(iv){ return {l:RM.STRADE[iv].slice(), w:RM.STRADE[iv].map(function(){ return W[iv]+.1; })}; });      // R.linea: un ripiano su una linea sua (non una via), a quota fissa R.quota
    if(R.cammino) PERC=[PERC.reduce(function(A2,B2){ var a0=A2.l[A2.l.length-1], b0=B2.l[0], b1=B2.l[B2.l.length-1];      // le vie di un cammino una dopo l'altra (una salita in più vie: il clivo)
      if(Math.hypot(a0[0]-b1[0],a0[1]-b1[1])<Math.hypot(a0[0]-b0[0],a0[1]-b0[1])){ B2={l:B2.l.slice().reverse(), w:B2.w.slice().reverse()}; }
      return {l:A2.l.concat(B2.l.slice(1)), w:A2.w.concat(B2.w.slice(1)), cam:true}; })];
    if(R.cammino) PERC[0].cam=true;      // anche un cammino di una via sola (la rampa del clivo Palatino)
    [].concat(R.anche||[]).forEach(function(iv){ if(RM.STRADE[iv]) PERC.push({l:RM.STRADE[iv].slice(), w:RM.STRADE[iv].map(function(){ return W[iv]+.1; })}); });      // altre vie nello stesso ripiano, ognuna per sé
    PERC.forEach(function(pc,ip){ var l=pc.l, k, Cv=[], sA=0;
      for(k=0;k<l.length-1;sA+=Math.hypot(l[k+1][0]-l[k][0],l[k+1][1]-l[k][1]),k++){ var a=l[k], b=l[k+1], w=Math.max(pc.w[k],pc.w[k+1]), L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/.5)), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L; if(L<1e-6) continue;
        for(i=0;i<n;i++){ var x=a[0]+ux*L*i/n, z=a[1]+uz*L*i/n; if(x<R.x0-6||x>R.x1+6||z<R.z0-6||z>R.z1+6) continue;
          var nx=-uz, nz=ux, hA=hPrima(x+nx*w,z+nz*w), hB=hPrima(x-nx*w,z-nz*w), fA=R.fiume&&RM.distFiume(x+nx*w,z+nz*w)<RM.distFiume(x-nx*w,z-nz*w);
          var hF=fA?hA:hB, hC=fA?hB:hA, cs=Math.abs(hA-hB)/(2*w), gb=0, k5;
          for(k5=1;k5<4;k5++) gb=Math.max(gb,hPrima(x+nx*w*(1-k5/2),z+nz*w*(1-k5/2))-(hA+(hB-hA)*k5/4));      // il dosso fra i due orli (la via sopra un crinale)
          var tq=R.quota!=null?R.quota:R.fiume?hF+.25*Math.max(0,hC-hF):(hA+hB)/2, gq=R.quota!=null?1:Math.max(RM.sfuma(.06,.15,cs),R.fiume?0:RM.sfuma(.02,.08,gb));
          Cv.push({x:x,z:z,ux:ux,uz:uz,w:w,t:tq,s:sA+L*i/n,g:(x<R.x0||x>R.x1||z<R.z0||z>R.z1)?0:R.cammino?1:gq}); } }      // sul cammino di una salita la rampa c'è per tutto il tratto
      var nv2=Cv.length; if(nv2<3) return;
      function liscia(chi,r,modo){ var o=Cv.map(function(c,j){ var s=0, m=-1e9, q=0, h; for(h=Math.max(0,j-r);h<=Math.min(nv2-1,j+r);h++){ s+=Cv[h][chi]; m=Math.max(m,Cv[h][chi]); q++; } return modo?m:s/q; }); o.forEach(function(v,j){ Cv[j][chi]=v; }); }
      liscia('g',6,true); liscia('g',6); liscia('g',6);      // il ripiano comincia e finisce in circa 60 m
      liscia('t',8); liscia('t',8);
      if(pc.cam && R.rampa){ var J=R.rampa.map(function(an){ var jb=0, db=1e9; Cv.forEach(function(c,j){ var d=Math.hypot(c.x-an[0],c.z-an[1]); if(d<db){ db=d; jb=j; } }); return [jb,an[2]==null?Cv[jb].t:an[2]]; });      // la rampa: fra due punti del cammino la quota sale con la strada fatta
        for(var ja=0;ja<J.length-1;ja++){ var A3=J[ja], B3=J[ja+1], sa3=Cv[A3[0]].s, sb3=Cv[B3[0]].s; for(var j3=A3[0];j3<=B3[0];j3++) Cv[j3].t=A3[1]+(B3[1]-A3[1])*(Cv[j3].s-sa3)/Math.max(1e-6,sb3-sa3); }
        for(j3=J[J.length-1][0]+1;j3<nv2;j3++) Cv[j3].t=Math.max(Cv[j3].t,J[J.length-1][1]); }      // la rampa dopo la lisciatura (che ne abbassava la cima di 60 cm); oltre la cima il piano
      if(R.colmo) Cv.forEach(function(c){ var wc=1-RM.sfuma(0,R.colmo[3],Math.hypot(c.x-R.colmo[0],c.z-R.colmo[1])); if(wc>0){ c.t+=wc*(R.colmo[2]-c.t); c.g=Math.max(c.g,wc); } });      // 17 dicembre 2026 (Campidoglio 4, riserva 1426): R.colmo [x, z, quota, raggio], un punto alto delle vie del ripiano (l'arco di Tito sulla via Sacra) che non segue la maglia grande: la quota sfuma da lì a zero in raggio
      var PE=R.pend||.1;      // pendenza lungo la via al più del 10% (o quanto dice il ripiano), nei due versi
      for(i=1;i<nv2;i++) Cv[i].t=Math.min(Cv[i].t,Cv[i-1].t+PE*Math.hypot(Cv[i].x-Cv[i-1].x,Cv[i].z-Cv[i-1].z));
      for(i=nv2-2;i>=0;i--) Cv[i].t=Math.min(Cv[i].t,Cv[i+1].t+PE*Math.hypot(Cv[i].x-Cv[i+1].x,Cv[i].z-Cv[i+1].z));
      Cv.forEach(function(c){ c.p=ip; }); C=C.concat(Cv); });
    var nC=C.length; if(nC<3) return;
    if(PERC.length>1) for(var giro=0;giro<3;giro++){ var T2=C.map(function(c){ var s=0, q=0; C.forEach(function(e){ var d=Math.hypot(e.x-c.x,e.z-c.z); if(R.rampa && e.p===c.p && e!==c) return;      // sulla rampa la quota si accomuna solo con le altre vie (lungo la stessa via la media abbassava la cima e alzava il piede)
        if(d<c.w+e.w+.4){ var p=1-d/(c.w+e.w+.4); s+=e.t*p; q+=p; } }); return s/q; });      // dove due vie del ripiano si toccano la quota è una sola (niente scalino nel terreno fra l'una e l'altra)
      T2.forEach(function(v,j){ C[j].t=v; }); }
    /* i fianchi (4 dicembre 2026, secondo giro): dove il ripiano sta molto sopra o sotto il terreno (la rampa del clivo) la scarpata si allarga col dislivello, scarpa volte
       l'altezza, fino a Dmax: un terrapieno o un taglio con la pendenza di una scarpata, non una parete */
    if(R.Dmax){ C.forEach(function(c){ c.D=Math.max(R.D,Math.min(R.Dmax,c.w+(R.scarpa||1)*Math.abs(c.t-hPrima(c.x,c.z)))); });
      for(var gD=0;gD<2;gD++){ var DD=C.map(function(c,j){ var m=0, h; for(h=Math.max(0,j-20);h<=Math.min(nC-1,j+20);h++) m=Math.max(m,C[h].D); return m; }); C.forEach(function(c,j){ c.D=DD[j]; }); } }
    C.forEach(function(c,j){ var a=C[j-1], b=C[j+1]; a=(a&&a.p===c.p)?a:c; b=(b&&b.p===c.p)?b:c; var ds=(b.s-a.s)||1; c.dts=(a===b)?0:(b.t-a.t)/ds; });      // quanto sale la quota per unità di strada: fra un campione e l'altro la quota si interpola (la quota del più vicino faceva gradini di 11 cm ogni 5 m sulle rampe)
    D=R.Dmax||R.D; G=C.filter(function(c){ return c.g>.001; });
    pressoFiume=R.fiume||RM.distFiume((R.x0+R.x1)/2,(R.z0+R.z1)/2)<Math.hypot(R.x1-R.x0,R.z1-R.z0)/2+D+14;      // il ripiano non scende nell'acqua: la distanza dal fiume si chiede solo se il fiume è vicino
    var CS=D+.5, GR={}; C.forEach(function(c){ var k=(Math.floor(c.x/CS)+1000)*4096+Math.floor(c.z/CS)+1000; (GR[k]||(GR[k]=[])).push(c); });      // i campioni in celle larghe D+5 m: il più vicino entro D sta nelle nove celle attorno (oltre D il ripiano non conta)
    var vicino=function(x,z){ var m=1e9, b=null, cx=Math.floor(x/CS), cz=Math.floor(z/CS), i2, j2, j;
      for(i2=-1;i2<=1;i2++) for(j2=-1;j2<=1;j2++){ var L2=GR[(cx+i2+1000)*4096+cz+j2+1000]; if(!L2) continue; for(j=0;j<L2.length;j++){ var d=(x-L2[j].x)*(x-L2[j].x)+(z-L2[j].z)*(z-L2[j].z); if(d<m){ m=d; b=L2[j]; } } }
      return b; };
    peso=function(x,z){ var c=vicino(x,z); if(!c||c.g<=0) return [0,0]; var o=Math.abs(-(x-c.x)*c.uz+(z-c.z)*c.ux), sl=(x-c.x)*c.ux+(z-c.z)*c.uz;
      var dd=Math.hypot(o,Math.max(0,Math.abs(sl)-.26)), wg=c.g*(1-RM.sfuma(c.w+.02,c.D||D,dd)); if(wg>0 && pressoFiume) wg*=RM.sfuma(5.6,6.05,RM.distFiume(x,z)); return [wg,c.t+Math.max(-.3,Math.min(.3,sl))*(c.dts||0),dd-c.w]; };
    }
    /* i triangoli della maglia grande con un punto a meno di D dalla via dove il ripiano conta */
    function vicinoA(xs,zs,soglia){ for(var q=0;q<G.length;q++){ var g0=G[q], px=g0.x, pz=g0.z;      // un campione a meno di soglia dal triangolo (dentro, o dai tre lati)
        var d0=(xs[1]-xs[0])*(pz-zs[0])-(zs[1]-zs[0])*(px-xs[0]), d1=(xs[2]-xs[1])*(pz-zs[1])-(zs[2]-zs[1])*(px-xs[1]), d2=(xs[0]-xs[2])*(pz-zs[2])-(zs[0]-zs[2])*(px-xs[2]);
        if((d0>=0&&d1>=0&&d2>=0)||(d0<=0&&d1<=0&&d2<=0)) return true;
        for(var e=0;e<3;e++){ var ax=xs[e], az=zs[e], bx=xs[(e+1)%3], bz=zs[(e+1)%3], dx=bx-ax, dz=bz-az, l2=dx*dx+dz*dz||1e-12, tt=Math.max(0,Math.min(1,((px-ax)*dx+(pz-az)*dz)/l2)); if(Math.hypot(ax+dx*tt-px,az+dz*tt-pz)<soglia) return true; } }
      return false; }
    function utile(xs,zs){ for(var a1=0;a1<=8;a1++) for(var b1=0;b1<=8-a1;b1++){ var u1=a1/8, v1=b1/8, r1=1-u1-v1; if(peso(r1*xs[0]+u1*xs[1]+v1*xs[2],r1*zs[0]+u1*zs[1]+v1*zs[2])[0]>0) return true; } return false; }      // il raccordo tocca il triangolo (45 punti)
    var TR=triIn(R.x0-D-6,R.x1+D+6,R.z0-D-6,R.z1+D+6);
    for(var it=0;it<TR.length;it++){ var t=TR[it]; if(BB[t*4+1]<R.x0-D-6||BB[t*4]>R.x1+D+6||BB[t*4+3]<R.z0-D-6||BB[t*4+2]>R.z1+D+6) continue;
      var A=IX[t*3], B=IX[t*3+1], Cc=IX[t*3+2], xs=[P.getX(A),P.getX(B),P.getX(Cc)], zs=[P.getZ(A),P.getZ(B),P.getZ(Cc)];
      if(R.colle ? R.scegli(xs,zs,t,[P.getY(A),P.getY(B),P.getY(Cc)],[RM.suoloVecchio[A],RM.suoloVecchio[B],RM.suoloVecchio[Cc]]) : vicinoA(xs,zs,D+.05) && !(R.soloUtili && !utile(xs,zs))) SCELTI[t]=1; }
    if(R.cede){ R._peso=peso; R._scelti=SCELTI; return; }      // 17 dicembre 2026 (Campidoglio 2): un ripiano che cede i suoi triangoli a un altro (il clivo Capitolino al colle, RIP_COLLE): tiene solo il suo peso      // R.soloUtili (11 dicembre 2026, terme di Costantino): un triangolo dove il raccordo non arriva resta libero per il terrazzo delle case
    /* lo stesso numero di passi per tutti i triangoli (due triangoli vicini campionano il lato comune negli stessi punti: nessuna fessura), un passo ogni 50 cm
       o meno fitto, al più PASSI_RIPIANO per lato (il peso: triangoli entro l'1% della scena) */
    var latoMax=0, nS=0; for(t in SCELTI){ nS++; var t3=+t*3; for(var e2=0;e2<3;e2++){ var pa=IX[t3+e2], pb=IX[t3+(e2+1)%3]; latoMax=Math.max(latoMax,Math.hypot(P.getX(pa)-P.getX(pb),P.getZ(pa)-P.getZ(pb))); } }
    var N2=Math.max(2,Math.min(Math.ceil(latoMax/.4),R.passi||PASSI_RIPIANO));
    for(t in SCELTI){ t=+t; if(PATCH[t]) continue; var A=IX[t*3], B=IX[t*3+1], Cc=IX[t*3+2], xs=[P.getX(A),P.getX(B),P.getX(Cc)], zs=[P.getZ(A),P.getZ(B),P.getZ(Cc)];
      /* i tre lati: sul bordo dell'insieme dei triangoli sostituiti la quota resta quella della maglia grande (i vicini: PlaneGeometry, celle (a,b,d) e (b,c,d)) */
      var vicini=(t&1)?[t-1,t+2*SG-1,t+1]:[t-2*SG+1,t-1,t+1], fermo=vicini.map(function(q3){ return !SCELTI[q3] || (PATCH[q3] && PATCH[q3].R!==R); });
      var angoli=[A,B,Cc].map(function(vv){ for(var k6=VT0[vv];k6<VT0[vv+1];k6++){ var q6=VT[k6]; if(!SCELTI[q6] || (PATCH[q6] && PATCH[q6].R!==R)) return true; } return false; });      // i tre vertici: fermi anche se li tocca (solo per il vertice) un triangolo di fuori o di un altro ripiano (4 dicembre 2026: fra due pezzi di case vicine restava una fessura a ventaglio, si vedeva il cielo)      // lati u=0, v=0, u+v=1; anche verso un triangolo già preso da un altro ripiano (4 dicembre 2026: se no fra i due restava una fessura)
      /* la maglia fine del triangolo: griglia baricentrica */
      var n2=N2, H=new Float32Array((n2+1)*(n2+2)/2), base=pos.length/3, id=function(a2,b2){ return a2*(n2+1)-a2*(a2-1)/2+b2; };
      var yA=P.getY(A), yB=P.getY(B), yC=P.getY(Cc);
      for(var a2=0;a2<=n2;a2++) for(var b2=0;b2<=n2-a2;b2++){ var u=a2/n2, v=b2/n2, r0=1-u-v, x=r0*xs[0]+u*xs[1]+v*xs[2], z=r0*zs[0]+u*zs[1]+v*zs[2], yc=r0*yA+u*yB+v*yC;
        var bordo=(a2===0&&fermo[0])||(b2===0&&fermo[1])||(a2+b2===n2&&fermo[2])||(a2===0&&b2===0&&angoli[0])||(a2===n2&&angoli[1])||(b2===n2&&angoli[2]), pw=bordo?[0,0]:R.colle?peso(x,z,r0*RM.suoloVecchio[A]+u*RM.suoloVecchio[B]+v*RM.suoloVecchio[Cc]):peso(x,z), y, hb=yc, hr;
        /* 4 dicembre 2026, secondo giro (le righe scure a celle sulle scarpate): fra il ripiano e il terreno di fuori la quota non sfuma più verso il piano del triangolo grande, che
           fa uno spigolo su ogni lato (il contorno lo disegna come una riga), ma verso RM.h, liscia; a peso zero (il bordo del pezzo) resta il piano: nessuna fessura. Solo verso il
           basso: dove RM.h sale sopra il piano del triangolo il terreno resta il piano (salendo seppelliva le case accanto alle vie, fino a 4 m in più: collaudo appoggio.sepolte) */
        if(pw[0]>0){ hr=Math.min(yc,RM.h(x,z)); hb=yc+Math.min(1,pw[0]*3)*(hr-yc); }
        if(R.casa){ var cY=R.cima!=null?R.cima:R.casa.y, yb=Math.min(yc,cY); y=Math.max(yc,hb,yb+pw[0]*(Math.min(cY,R.tetto?R.tetto(x,z):1e9,Math.max(yc,tettoFermi(x,z)))-yb)); }      // R.tetto: le soglie delle case vicine (4 dicembre 2026, sera); cY: fin dove sale il terreno (4 dicembre 2026: il terrazzo sotto le case sui pendii, R.cima)      // attorno a una casa il terreno sale soltanto, e mai sopra il piede della casa (a valle un terrapieno con la scarpata attorno; a monte resta il terreno di prima)
        else y=hb+pw[0]*(pw[1]-hb);
        if(R.salva && !bordo) R.salva.forEach(function(sv){ var cs=Math.cos(sv[4]), sn=Math.sin(sv[4]), dx=x-sv[0], dz=z-sv[1], lx=dx*cs-dz*sn, lz=dx*sn+dz*cs;      // un lotto risparmiato dal ripiano: il terreno torna a RM.h (non più basso del piano)
          var ws=1-RM.sfuma(0,.6,Math.hypot(Math.max(0,Math.abs(lx)-sv[2]/2-.3),Math.max(0,Math.abs(lz)-sv[3]/2-.3))); if(ws>0){ var tg=Math.max(yc,Math.min(RM.h(x,z),Math.max(yc,tettoFermi(x,z)))); y+=ws*(tg-y); } });
        /* 4 dicembre 2026, giro dei difetti: tolto il limite che, sotto l'Aventino, oltre 5 m dall'orlo non lasciava scendere il taglio sotto RM.h (era per le case posate su RM.h;
           dal lavoro «case sui pendii» la soglia delle case viene dal terreno disegnato, RM.hSuolo). Faceva una parete quasi verticale alta fino a 26 m, con le pieghe dei triangoli
           fini che la passata dei contorni disegnava come righe scure: ora fra 3 e 30 m dall'orlo il fianco sale a RM.h con una curva morbida, come una scarpata (oltre 30 m il
           terreno resta quello di prima); il lotto della casa sopra la via presso Santa Sabina (R.tieni: centro, misure e giro della casa) resta al terreno di prima, se no la casa
           restava con 22 m di muro sotto la soglia. Se le case cambiano posto va rifatto */
        if(R.fiume && pw[0]>0 && y<yc){ var yT=Math.min(yc,RM.h(x,z)-.04); if(yT>y){ var wT=RM.sfuma(.3,3,pw[2]);
          (R.tieni||[]).forEach(function(sv){ var cs=Math.cos(sv[4]), sn=Math.sin(sv[4]), dx=x-sv[0], dz=z-sv[1], lx=dx*cs-dz*sn, lz=dx*sn+dz*cs; if(pw[2]>.5) wT=Math.max(wT,1-RM.sfuma(0,.6,Math.hypot(Math.max(0,Math.abs(lx)-sv[2]/2-1),Math.max(0,Math.abs(lz)-sv[3]/2-1)))); });      // R.tieni: i lotti delle case accanto al taglio tengono il terreno di prima
          y+=(yT-y)*wT; } }
        H[id(a2,b2)]=y;
        LIS.push({H:H, k:id(a2,b2), fisso:bordo||pw[0]>.97||!R.casa, casa:!!R.casa, lo:(R.casa?yc:-1e9), hi:(R.casa?y:1e9), acqua:pressoFiume&&RM.distFiume(x,z)<7});      // per la lisciatura delle scarpate (g1, 4 dicembre 2026, qui sotto)
        pos.push(x,y,z); uv.push(x/42,z/42);
        col.push(r0*Co.getX(A)+u*Co.getX(B)+v*Co.getX(Cc), r0*Co.getY(A)+u*Co.getY(B)+v*Co.getY(Cc), r0*Co.getZ(A)+u*Co.getZ(B)+v*Co.getZ(Cc));
        urb.push(r0*Ur.getX(A)+u*Ur.getX(B)+v*Ur.getX(Cc), r0*Ur.getY(A)+u*Ur.getY(B)+v*Ur.getY(Cc));
        nor.push(r0*No.getX(A)+u*No.getX(B)+v*No.getX(Cc), r0*No.getY(A)+u*No.getY(B)+v*No.getY(Cc), r0*No.getZ(A)+u*No.getZ(B)+v*No.getZ(Cc), pw[0]); }
      var su=((xs[1]-xs[0])*(zs[2]-zs[0])-(zs[1]-zs[0])*(xs[2]-xs[0]))<0;      // il verso della faccia: in su, come la maglia grande
      for(a2=0;a2<n2;a2++) for(b2=0;b2<n2-a2;b2++){ var p00=base+id(a2,b2), p10=base+id(a2+1,b2), p01=base+id(a2,b2+1);
        if(su) idx.push(p00,p10,p01); else idx.push(p00,p01,p10);
        if(a2+b2<n2-1){ var p11=base+id(a2+1,b2+1); if(su) idx.push(p10,p11,p01); else idx.push(p10,p01,p11); } }
      PATCH[t]={xs:xs, zs:zs, n:n2, H:H, id:id, R:R}; quanti++; } });
  if(!quanti) return;
  /* Le scarpate lisciate (4 dicembre 2026, giro dei difetti; riserve 493, 516, 517). Fra il ripiano e il terreno di fuori la quota seguiva ancora i piani dei triangoli grandi:
     dove due piani si piegano la scarpata faceva una piega concava, e la passata dei contorni la disegnava come una riga scura. Qui, nei soli pezzi attorno alle case (i terrazzi),
     i punti della maglia fine fuori dal terrazzo e dal bordo si lisciano sui vicini (otto giri, metà per giro): restano fermi il bordo (nessuna fessura con la maglia grande), il
     piano del terrazzo, i punti presso l'acqua, e il terreno può solo scendere verso il piano di prima (mai sotto, mai sopra la quota di prima). Nei ripiani delle vie no: lisciare
     lì spostava il terreno sotto gli orli delle vie (più vie inclinate e gradini nel collaudo). RM.h non cambia. */
  (function(){ var n=LIS.length; if(!n) return; var KEY={}, gr=new Int32Array(n), ng=0, q, i0=idxPrima;
    for(q=0;q<n;q++){ var pp=(v0+q)*3, kk=Math.round(pos[pp]*500)*4e6+Math.round(pos[pp+2]*500); if(KEY[kk]==null) KEY[kk]=ng++; gr[q]=KEY[kk]; }      // i punti doppi sui lati fra due triangoli fini sono un punto solo
    var Y=new Float64Array(ng), FIS=new Uint8Array(ng), LO=new Float64Array(ng).fill(-1e9), HI=new Float64Array(ng).fill(1e9), VIC=[];
    for(q=0;q<ng;q++) VIC.push([]);
    for(q=0;q<n;q++){ var g=gr[q], L=LIS[q]; Y[g]=pos[(v0+q)*3+1]; if(L.fisso||L.acqua) FIS[g]=1; LO[g]=Math.max(LO[g],L.lo); HI[g]=Math.min(HI[g],L.hi); }
    for(q=i0;q<idx.length;q+=3){ var a=gr[idx[q]-v0], b=gr[idx[q+1]-v0], c=gr[idx[q+2]-v0]; VIC[a].push(b,c); VIC[b].push(a,c); VIC[c].push(a,b); }
    for(var giro=0;giro<8;giro++){ var Y2=Y.slice(); for(q=0;q<ng;q++){ if(FIS[q]) continue; var V=VIC[q]; if(!V.length) continue; var s=0; for(var j=0;j<V.length;j++) s+=Y[V[j]]; Y2[q]=Math.min(HI[q],Math.max(LO[q],Y[q]+.5*(s/V.length-Y[q]))); } Y=Y2; }
    for(q=0;q<n;q++){ var y2=Y[gr[q]]; pos[(v0+q)*3+1]=y2; LIS[q].H[LIS[q].k]=y2; } })();
  /* 17 dicembre 2026 (Campidoglio 2 ter): la fascia lungo il muro dell'area Capitolina. Il colle (CAMPID) resta sotto il piano dell'area fino a 4,5 m dentro la linea del muro e
     ci arriva a 6 m; la maglia fine ha un nodo ogni 5-7 m: il salto sta tutto dentro una fascia larga 13,5 m dalla linea del muro, che qui si copre con un pezzo di suolo piano
     4 mm di unità (4 cm) sopra il piano, aperto dove entra il clivo (lx -1,04…0,96 sul lato della fronte). Fino al 2 bis era un pavimento di travertino del monumento, bianco
     dall'alto; ora è suolo come il resto del piano: stessa materia, stessi colori della maglia grande nello stesso punto, stessa erba negli anni tardi. RM.hSuolo non lo vede. */
  if(LISTA.indexOf(RIP_COLLE)>=0) (function(){ var AP=RM.AC_POL, N=AP.length, c=Math.cos(.5), s=Math.sin(.5), d0=.1, FL=1.35, yP=5.894, j, k;
    function lato(q){ var a=AP[q], b=AP[(q+1)%N], L=Math.hypot(b[0]-a[0],b[1]-a[1]); return {a:a, b:b, n:[-(b[1]-a[1])/L,(b[0]-a[0])/L]}; }
    var LT=[]; for(j=0;j<N;j++) LT.push(lato(j));
    function mitra(q,d){ var p=LT[(q+N-1)%N].n, r=LT[q].n, m=[p[0]+r[0],p[1]+r[1]], l=Math.hypot(m[0],m[1]); m=[m[0]/l,m[1]/l]; var k2=d/(m[0]*r[0]+m[1]*r[1]); return [AP[q][0]+m[0]*k2, AP[q][1]+m[1]*k2]; }      // come in areaCapitolina (js/monumenti.js)
    function vert(lx,lz){ var x=-29+lx*c+lz*s, z=-lx*s+lz*c, t=RM.suoloTri(x,z), A=IX[t*3], B=IX[t*3+1], Cc=IX[t*3+2], xs=[P.getX(A),P.getX(B),P.getX(Cc)], zs=[P.getZ(A),P.getZ(B),P.getZ(Cc)];
      var de=(xs[1]-xs[0])*(zs[2]-zs[0])-(xs[2]-xs[0])*(zs[1]-zs[0]), u=((x-xs[0])*(zs[2]-zs[0])-(xs[2]-xs[0])*(z-zs[0]))/de, v=((xs[1]-xs[0])*(z-zs[0])-(x-xs[0])*(zs[1]-zs[0]))/de, r0=1-u-v;
      pos.push(x,yP,z); uv.push(x/42,z/42); col.push(r0*Co.getX(A)+u*Co.getX(B)+v*Co.getX(Cc), r0*Co.getY(A)+u*Co.getY(B)+v*Co.getY(Cc), r0*Co.getZ(A)+u*Co.getZ(B)+v*Co.getZ(Cc));
      urb.push(r0*Ur.getX(A)+u*Ur.getX(B)+v*Ur.getX(Cc), r0*Ur.getY(A)+u*Ur.getY(B)+v*Ur.getY(Cc)); nor.push(0,1,0,1); return pos.length/3-1; }
    function tri(a,b,d){ var ya=(pos[b*3+2]-pos[a*3+2])*(pos[d*3]-pos[a*3])-(pos[b*3]-pos[a*3])*(pos[d*3+2]-pos[a*3+2]); if(ya>0) idx.push(a,b,d); else idx.push(a,d,b); }      // la faccia in su
    function fascia(p0,p1,q0,q1){ var L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]), n=Math.max(1,Math.ceil(L/.5)), prima=null;      // da p0-p1 (sul muro) a q0-q1 (13,5 m dentro), a pezzi di 5 m e in due nel largo
      for(k=0;k<=n;k++){ var t=k/n, a=[p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t], b=[q0[0]+(q1[0]-q0[0])*t,q0[1]+(q1[1]-q0[1])*t], fila=[vert(a[0],a[1]),vert((a[0]+b[0])/2,(a[1]+b[1])/2),vert(b[0],b[1])];
        if(prima) for(var e=0;e<2;e++){ tri(prima[e],fila[e],fila[e+1]); tri(prima[e],fila[e+1],prima[e+1]); } prima=fila; } }
    function pt(q,lx,d){ var l=LT[q], t=(lx-l.a[0])/(l.b[0]-l.a[0]); return [l.a[0]+(l.b[0]-l.a[0])*t+l.n[0]*d, l.a[1]+(l.b[1]-l.a[1])*t+l.n[1]*d]; }
    for(j=0;j<N;j++){ var j1=(j+1)%N;
      if(j===4){ fascia(mitra(4,d0),pt(4,.96,d0),mitra(4,FL),pt(4,.96,FL)); fascia(pt(4,-1.04,d0),mitra(5,d0),pt(4,-1.04,FL),mitra(5,FL)); continue; }      // la fronte: la porta resta libera (il clivo; AC_VIA ± 1 in js/monumenti.js)
      fascia(mitra(j,d0),mitra(j1,d0),mitra(j,FL),mitra(j1,FL)); } })();      // l'ordine conta: i due punti interni nello stesso verso dei due sul muro (scambiati, ogni pezzo si attorcigliava e lasciava buche a triangolo)
  /* le normali: dove il ripiano conta, dalla quota della maglia fine (differenze sui vicini); altrove quelle della maglia grande, interpolate (nessuno scalino di luce sul bordo) */
  var NP=pos.length/3, NN=new Float32Array(NP*3), Fa=new Float32Array(NP*3), j3;
  for(j3=0;j3<idx.length;j3+=3){ var i0=idx[j3], i1=idx[j3+1], i2=idx[j3+2], ux2=pos[i1*3]-pos[i0*3], uy2=pos[i1*3+1]-pos[i0*3+1], uz2=pos[i1*3+2]-pos[i0*3+2], vx2=pos[i2*3]-pos[i0*3], vy2=pos[i2*3+1]-pos[i0*3+1], vz2=pos[i2*3+2]-pos[i0*3+2];
    var fx=uy2*vz2-uz2*vy2, fy=uz2*vx2-ux2*vz2, fz=ux2*vy2-uy2*vx2; [i0,i1,i2].forEach(function(q2){ Fa[q2*3]+=fx; Fa[q2*3+1]+=fy; Fa[q2*3+2]+=fz; }); }
  (function(){ var S2={}, k2, q4;      // i punti sul lato fra due triangoli sostituiti sono doppi (uno per triangolo): la normale è la somma di tutte e due, se no il lato si vede come una riga
    for(q4=0;q4<NP;q4++){ k2=Math.round(pos[q4*3]*500)*4e6+Math.round(pos[q4*3+2]*500); var s2=S2[k2]||(S2[k2]=[0,0,0]); s2[0]+=Fa[q4*3]; s2[1]+=Fa[q4*3+1]; s2[2]+=Fa[q4*3+2]; }
    for(q4=0;q4<NP;q4++){ k2=Math.round(pos[q4*3]*500)*4e6+Math.round(pos[q4*3+2]*500); Fa[q4*3]=S2[k2][0]; Fa[q4*3+1]=S2[k2][1]; Fa[q4*3+2]=S2[k2][2]; } })();
  for(j3=0;j3<NP;j3++){ var wq=Math.min(1,nor[j3*4+3]*4), fl=Math.hypot(Fa[j3*3],Fa[j3*3+1],Fa[j3*3+2])||1, nl=Math.hypot(nor[j3*4],nor[j3*4+1],nor[j3*4+2])||1;
    var mx=nor[j3*4]/nl*(1-wq)+Fa[j3*3]/fl*wq, my=nor[j3*4+1]/nl*(1-wq)+Fa[j3*3+1]/fl*wq, mz=nor[j3*4+2]/nl*(1-wq)+Fa[j3*3+2]/fl*wq, ml=Math.hypot(mx,my,mz)||1; NN[j3*3]=mx/ml; NN[j3*3+1]=my/ml; NN[j3*3+2]=mz/ml; }
  /* la maglia grande senza i triangoli sostituiti */
  var nuovo=[]; for(var t2=0;t2<IX.length/3;t2++) if(!PATCH[t2]) nuovo.push(IX[t2*3],IX[t2*3+1],IX[t2*3+2]); geo.setIndex(nuovo);
  var G2=new THREE.BufferGeometry(); G2.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); G2.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); G2.setAttribute('urb',new THREE.Float32BufferAttribute(urb,2));
  G2.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); G2.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3)); G2.setIndex(idx);
  var M=RIP.M; if(M){ M.geometry.dispose(); M.geometry=G2; } else { M=RIP.M=new THREE.Mesh(G2,RM.suolo.material); M.receiveShadow=true; M.renderOrder=.5; M.userData.gruppo='suolo'; scene.add(M); }      // la seconda chiamata rifà la stessa maglia
  RIP.quanti+=quanti; RIP.ms+=performance.now()-t0r;
  RM.ripiani={maglia:M, triangoli:RIP.quanti, fini:idx.length/3, sostituiti:PATCH, ms:Math.round(RIP.ms)};
  /* la quota del terreno disegnato: nei triangoli sostituiti, quella della maglia fine (lo stesso spigolo della griglia baricentrica) */
  RM.hSuolo=function(x,z){ var T=PATCH[RM.suoloTri(x,z)]; if(!T) return hPrima(x,z);
    var xs=T.xs, zs=T.zs, de=(xs[1]-xs[0])*(zs[2]-zs[0])-(xs[2]-xs[0])*(zs[1]-zs[0]); if(Math.abs(de)<1e-12) return hPrima(x,z);
    var u=((x-xs[0])*(zs[2]-zs[0])-(xs[2]-xs[0])*(z-zs[0]))/de, v=((xs[1]-xs[0])*(z-zs[0])-(x-xs[0])*(zs[1]-zs[0]))/de, n=T.n, H=T.H, id=T.id;
    u=Math.max(0,Math.min(1,u)); v=Math.max(0,Math.min(1-u,v)); var a=Math.min(n-1,Math.floor(u*n)), b=Math.min(n-1-a,Math.floor(v*n)), fu=u*n-a, fv=v*n-b;
    if(a+b>=n-1 || fu+fv<=1) return H[id(a,b)]+fu*(H[id(a+1,b)]-H[id(a,b)])+fv*(H[id(a,b+1)]-H[id(a,b)]);
    return H[id(a+1,b+1)]+(1-fu)*(H[id(a,b+1)]-H[id(a+1,b+1)])+(1-fv)*(H[id(a+1,b)]-H[id(a+1,b+1)]); };
}
/* Zoccoli alti (4 dicembre 2026, secondo giro; dal collaudo, appoggio.zoccoli: 32 case con lo zoccolo oltre 5 m). La casa sta sulla quota fine del terreno (RM.h), ma il terreno
   disegnato (una cella ogni 45 m) sul pendio passa più in basso e sotto la casa restava un muro di 5-16 m. Per ogni casa con lo zoccolo oltre 3 m un pezzo fine del terreno porta
   il suolo disegnato alla quota RM.h sotto la casa e 3 m attorno e sfuma in 15-30 m (più largo dove lo zoccolo era più alto); il terreno sale soltanto, e non sale vicino alle vie
   (che sono già posate), al fiume, alle mura e alle porte, alle piante dei monumenti e ai piani fermi. Nessuna casa si sposta. Si chiama da js/citta.js quando le case hanno il
   loro posto e prima che lo usi qualcos'altro (portici, vicoli, alberi, zoccoli). Restituisce quante case hanno il pezzo. */
/* le case sepolte (4 dicembre 2026; l'utente: «le case che per metà finiscono sotto il terreno»): NON corrette qui. La casa sta su RM.h al centro del lotto e sul pendio il
   suolo a monte sale sopra la soglia; in oltre 2.000 case su 2.400 di più di 1 m, e per il 95% la causa è RM.h stesso (il pendio, rilievo accentuato 1,8 volte), non la maglia larga.
   Provato a scavare il lotto a monte con lo stesso pezzo fine (oltre 8 m, 200 lotti): con 4 passi la maglia fine (11-16 m) è troppo larga per un taglio dietro la casa (la casa
   della cattura da 20 a 17,5 m) e gli zoccoli oltre 5 m salivano da 10 a 47; con passi utili i triangoli fini sarebbero centinaia di migliaia. Tolto: riserva */
RM.ripianiCase=function(isolati){
  if(!RIP || !isolati) return 0;
  var L=[], BOX=[], hq=RM.hSuolo, P=RM.porte||[], cand=[];
  isolati.forEach(function(b){ var c=Math.cos(b.ry||0), s=Math.sin(b.ry||0), w=b.w/2, d=b.d/2, mn=1e9, mx=-1e9, u, v, h0;
    for(u=0;u<7;u++) for(v=0;v<7;v++){ var lx=(u/3-1)*w, lz=(v/3-1)*d; h0=hq(b.x+lx*c+lz*s,b.z-lx*s+lz*c); mn=Math.min(mn,h0); mx=Math.max(mx,h0); }
    if(b.y-.15-mn>.9) cand.push([b,b.y-.15-.9-mn]); });      // 4 dicembre 2026, le case sui pendii: dalla base della casa (b.y-.15, sul lato a monte) al suolo più basso oltre 9 m. Fino a 9 m sotto la base a valle ci sono piani abitati (CASA_SOTTO in js/citta.js): il pezzo fine alza il suolo solo fino a 8,8 m sotto la base (R.cima), un terrazzo; prima alzava fino alla casa ogni zoccolo oltre 3 m
  if(!cand.length) return 0;
  var LOTTI=isolati.map(function(b){ return {b:b, c:Math.cos(b.ry||0), s:Math.sin(b.ry||0), r:Math.hypot(b.w,b.d)/2}; });
  function fuoriLotti(x,z,b0,VL,cel){ var f=1; for(var k=0;k<VL.length&&f>0;k++){ var q=VL[k], b=q.b; if(b===b0) continue; var dx=x-b.x, dz=z-b.z; if(Math.abs(dx)>q.r+cel*2||Math.abs(dz)>q.r+cel*2) continue;      // le altre case: il loro lotto e 5-7 m attorno non si alzano (con un margine di una cella intera, 16 m, gli zoccoli oltre 5 m restavano 22: dentro un lotto vicino il terreno sale al più fino al piede di questa casa, e il collaudo delle case sepolte non peggiora)
      var lx=dx*q.c-dz*q.s, lz=dx*q.s+dz*q.c; f*=RM.sfuma(0,cel*1.45,Math.hypot(Math.max(0,Math.abs(lx)-b.w/2),Math.max(0,Math.abs(lz)-b.d/2))); } return f; }
  (RM.MONUMENTI||[]).forEach(function(o){ if(!o.g || o.x==null || o.lasciaTerrazzi || !cand.some(function(q){ return Math.hypot(q[0].x-o.x,q[0].z-o.z)<(o.raggio||3)+12; })) return;      // o.lasciaTerrazzi (11 dicembre 2026, terme di Costantino): il riquadro sugli assi del mondo di una voce girata, col semicerchio, arriva sui lotti vicini; il suo suolo lo tiene già il ripiano
    var bb=new THREE.Box3().setFromObject(o.g); if(!bb.isEmpty()) BOX.push(bb); });
  function maschera(x,z,salta){ var f=1, k, e, bb;
    if(RM.campoStrade){ e=RM.campoStrade(x,z).e; f*=RM.sfuma(.2,1.2,e); }      // le vie (il nastro, marciapiede compreso)
    f*=RM.sfuma(6.5,8,RM.distFiume(x,z));
    if(RM.MURA) f*=RM.sfuma(1,2,RM.distLinea(x,z,RM.MURA,true));
    for(k=0;k<P.length&&f>0;k++) if(P[k].x!=null) f*=RM.sfuma(3,4,Math.hypot(x-P[k].x,z-P[k].z));
    for(k=0;k<BOX.length&&f>0;k++){ bb=BOX[k]; if(salta&&salta.indexOf(bb)>=0) continue; e=Math.hypot(Math.max(bb.min.x-x,0,x-bb.max.x),Math.max(bb.min.z-z,0,z-bb.max.z)); f*=RM.sfuma(.4,1.2,e); }
    return f; }
  cand.forEach(function(q){ var b=q[0], D=Math.min(3,1.5+.25*q[1]), r=Math.hypot(b.w,b.d)/2+.3+D;
    var salta=BOX.filter(function(bb){ return b.x>bb.min.x&&b.x<bb.max.x&&b.z>bb.min.z&&b.z<bb.max.z; });      // l'ingombro di un monumento che contiene la casa è solo il suo riquadro (il tempio di Claudio, girato): lì contano i piani fermi
    var cel=1, VL=LOTTI.filter(function(q2){ return q2.b!==b && Math.abs(q2.b.x-b.x)<r+q2.r+cel*2 && Math.abs(q2.b.z-b.z)<r+q2.r+cel*2; });
    var cb=Math.cos(b.ry||0), sb=Math.sin(b.ry||0);
    /* 4 dicembre 2026, le case sui pendii: le case vicine non fermano più il terrazzo (fuoriLotti lo spegneva a 14 m da ogni lotto, cioè quasi ovunque nei quartieri fitti);
       il terreno sale al più fino alla soglia della casa vicina (b.y - 1 m: le case hanno già la loro quota sul lato a monte, e nessuna resta sepolta), e da lì in su di un
       mezzo metro per metro di distanza dal suo lotto, oltre i primi 4 m: un terrazzo a gradoni fra una casa e l'altra (la maglia fine ha un punto ogni 5-6 m, e fra due punti
       la quota si interpola: con una salita più ripida il terreno entrava nel lotto vicino fino a 4 m sopra la soglia) */
    var tetto=function(x,z){ var cap=1e9; for(var k=0;k<VL.length;k++){ var q2=VL[k], o=q2.b, dx=x-o.x, dz=z-o.z, lx=dx*q2.c-dz*q2.s, lz=dx*q2.s+dz*q2.c;
        cap=Math.min(cap,o.y-.15+.5*Math.max(0,Math.hypot(Math.max(0,Math.abs(lx)-o.w/2),Math.max(0,Math.abs(lz)-o.d/2))-.4)); } return cap; };
    L.push({casa:b, cima:b.y-.15-.88, tetto:tetto, dentro:function(x,z){ var dx=x-b.x, dz=z-b.z; return Math.abs(dx*cb-dz*sb)<b.w/2+.5 && Math.abs(dx*sb+dz*cb)<b.d/2+.5; }, m:.3, D:D, passi:4, x0:b.x-r, x1:b.x+r, z0:b.z-r, z1:b.z+r, maschera:function(x,z){ return maschera(x,z,salta); }}); });
  ripianiVie(L); return L.length; };
/* Strade e incroci (3 dicembre 2026; l'utente, con le catture:«Queste cose che senso hanno?», «Qui addirittura lampeggiano», le strade che a porta Settimiana «si espandono e
   chiudono»; controllo a tappeto in src/design/audit-citta-3dic.md, classi 2 e 5). Prima ogni via era un nastro intero col suo marciapiede: agli incroci due nastri stavano alla
   stessa quota (stesso materiale: lampeggiavano) e il marciapiede dell'una attraversava la carreggiata dell'altra.
   (1) Un lastricato solo. Le vie hanno una precedenza (la più larga; a pari larghezza la prima dell'elenco). Dove il nastro di una via entra in quello di una via che la precede,
   si taglia sull'orlo dell'altra: le sezioni che cadono dentro spariscono, quelle a cavallo si accorciano fino all'orlo, e due sezioni nuove stanno dove i due lati del nastro
   incontrano l'orlo. Nessuna faccia sopra un'altra, nessuna quota da spartire. Il pezzo che resta oltre l'altra via, se è più corto di 10 m, si toglie (era una punta tronca).
   (2) Cordoli raccordati. Il marciapiede è largo 1,2 m su tutte le vie (prima un quinto della mezza larghezza, da 0,9 a 1,6 m; misura schema: le fonti lette non la danno). Il
   cordolo segue l'orlo dell'unione delle carreggiate: ogni vertice porta in aIncr la distanza dalla carreggiata delle altre vie (di una via che entra, solo la parte fuori dalla
   carreggiata di questa), e lo shader la unisce alla propria con un minimo smussato (circa 3 m): dentro l'incrocio il lastricato è continuo e il marciapiede gira nell'altra via
   con un angolo tondo. Vicino agli incroci, ai fornici e agli angoli il nastro ha una sezione ogni 3 m (ogni 6 nell'anello attorno). Triangoli della maglia delle
   strade, vicoli compresi: da 20.144 a 22.822 (+13%; +15% al più, regola del lavoro); facce strada su strada sotto i 3 cm da 813 punti a 5 (src/prove/tappeto-3dic/, classe 2). (3) Sotto archi e porte (RM.strozzature) la via resta larga fino a
   pochi metri dal fornice e si stringe in 3,5 m (prima in 13); dentro il fornice niente marciapiede. Il raccordo di 30 m della via Lata resta com'era.
   (4) Gli angoli sotto i 120 gradi si smussano nel nastro (non nel tracciato) con una curva di 5-10 m, salvo le teste di ponte Elio e di ponte Milvio (lavoro a parte). */
var MARG_V=.12, K_INC=.3, PASSO_F=.3;
/* 18 dicembre 2026, sera (riserva 1478; l'utente, con una cattura del clivo Capitolino: «Perché arriva al terzo gradino?»). Ogni via è un nastro 10 cm di scena (1 m) sopra il suolo (il .1 qui
   sotto): senza fianchi e senza ombra sotto, altrove non si vede; davanti alla scala di Giove, che parte dal suolo, sì: la via arrivava come un ripiano all'altezza del quinto gradino. Dentro
   l'area Capitolina il clivo (via 41) scende allora fino al suolo: dalla porta (lz 9,2 nel riferimento di giove) per 9 m, poi corre 5 mm di scena (5 cm) sopra il suolo fino alla scala.
   RM.viaBassa(x,z) dice di quanto si abbassa il nastro in un punto (0 fuori dall'area); la usano le figure delle scene (suStrada in js/scene-tappe.js). Il resto delle vie non cambia */
RM.viaBassa=(function(){ var c=Math.cos(.5), s=Math.sin(.5); return function(x,z){ var dx=x+29, lx=dx*c-z*s, lz=dx*s+z*c; if(Math.abs(lx)>1.3 || lz<3 || lz>9.2) return 0; return (1-RM.sfuma(8.3,9.2,lz))*.095; }; })();
/* 20 dicembre 2026 (giro fra Marcello e Balbo; fascicolo src/testi/dossier/fori-e-riva-tevere.md, 14.5): la via 23 passa sulla piazza del circo Flaminio. Dentro il contorno qui sotto
   (il lastricato di PIAZZE in js/citta.js, che lo legge da qui; a est arriva sotto i monumenti) il suo nastro scende alla quota del lastricato (5 cm di scena sul suolo) e prende
   aTenuta -0,6: lastre di travertino come attorno, senza marciapiedi né selce. Chi cammina sulla via trova la quota giusta da RM.quotaStrada, che legge la maglia. */
RM.PIAZZA_FLAMINIO=[[-81.151,-9.61],[-79.426,-12.861],[-62.42,-3.82],[-60.5,-3.9],[-55.6,.3],[-55.55,1.5],[-56.2,8],[-57.9,8.8],[-83.13,-4.06]];
var SOPRA_PIAZZA={23:[[-79.2,-12.74],[-62.42,-3.82],[-60.5,-3.9],[-52,0],[-52,11.4],[-83.13,-4.06]],
  42:[[-38.75,-87.2],[-57.6,-88],[-57.6,-74.8],[-38.75,-74.4]]};      // 26 dicembre 2026: il tratto dalla via Lata al tempio di Adriano finisce all'orlo della piazza
function sopraPiazza(x,z,iv){ return SOPRA_PIAZZA[iv]?dPoli(SOPRA_PIAZZA[iv],x,z):-1; }      // quanto si è dentro la piazza (negativo fuori, o per una via che non vi passa)
function stradeIncroci(fitta,tenuta,materiale){
  var S=RM.STRADE, W=TOPO.stradeLarghe, NS=S.length, hq=RM.hSuolo||RM.h, i, j, k, t0=performance.now();
  /* 4 dicembre 2026 (l'utente: la via si stringe alle porte anche negli anni in cui non ci sono): una voce di RM.strozzature può avere gli anni in cui c'è ciò che stringe la via
     (quinto e sesto valore: dal, al). Il nastro si fa stretto come prima; ogni vertice che fuori da quegli anni starebbe altrove porta in aAlt la sua posizione larga e in aTempo
     gli anni, e lo shader delle strade sceglie con l'anno (RM.annoStrade). Negli anni della porta o dell'arco l'immagine resta quella di prima; nessun programma nuovo. */
  var FOR=(RM.strozzature||[]).map(function(q){ return {x:q[0],z:q[1],R:q[2],w:q[3],forn:q[2]<2.5,r0:q[2]*.35,dal:q[4]==null?-1e5:q[4],al:q[5]==null?1e5:q[5],tmp:q[4]!=null||q[5]!=null,p:q[7],q:q[8],faccia:q[8]!=null}; });
  /* 5 dicembre 2026 (giro 3 ter; l'utente, con la cattura dell'Arcus Novus: «Perché questo effetto delle strade sotto gli archi?»): la via larga si chiudeva a imbuto in 3,5 m e accanto
     ai piloni restava terra. Ora una voce con l'ottavo e il nono valore (p: mezza profondità dell'arco o della porta lungo la via; q: mezza larghezza di ciò che sta sopra la via,
     cioè fin dove il nastro può arrivare sotto i piloni senza vedersi) tiene la via piena fino alla faccia (p dal centro) e lì, in mezzo metro, la porta a q. Se q è almeno la
     mezza larghezza della via (archi larghi quanto la via, porte con le torri e le mura) la via non si stringe affatto: passa sotto i piloni, che la coprono, e nel fornice si vede
     la carreggiata. La direzione della via (dir) serve al riquadro della carreggiata nel fornice (campoFor). */
  FOR.forEach(function(f){ if(!f.faccia) return; var best=1e9, d=[1,0]; RM.STRADE.forEach(function(l){ for(var k=0;k<l.length-1;k++){ var a=l[k], b=l[k+1], dx=b[0]-a[0], dz=b[1]-a[1], l2=dx*dx+dz*dz||1e-12, t=Math.max(0,Math.min(1,((f.x-a[0])*dx+(f.z-a[1])*dz)/l2)), e=Math.hypot(a[0]+dx*t-f.x,a[1]+dz*t-f.z); if(e<best){ best=e; var ll=Math.sqrt(l2); d=[dx/ll,dz/ll]; } } }); f.dir=d; });
  function tempoIn(x,z){ var t=[-1e5,1e5], q, f; for(q=0;q<FOR.length;q++){ f=FOR[q]; if(!f.tmp || Math.hypot(x-f.x,z-f.z)>=f.R) continue; if(f.faccia && f.q>=.8) continue; t[0]=Math.max(t[0],f.dal); t[1]=Math.min(t[1],f.al); } return t; }      // una voce che non stringe la via non porta anni al nastro
  function largaIn(piena,x,z,senzaTmp){ var l=piena, q, f, d; for(q=0;q<FOR.length;q++){ f=FOR[q]; if(senzaTmp&&f.tmp) continue; d=Math.hypot(x-f.x,z-f.z); if(d>=f.R) continue;
      if(f.faccia){ if(f.q<piena) l=Math.min(l,f.q+(piena-f.q)*RM.sfuma(f.p-.02,f.p+.02,d)); continue; }
      l=Math.min(l,f.forn?f.w+(piena-f.w)*RM.sfuma(f.r0,f.r0+.35,d):f.w+(piena-f.w)*RM.sfuma(f.R*.35,f.R,d)); } return l; }
  function campoFor(x,z){ var m=1, q, f; for(q=0;q<FOR.length;q++){ f=FOR[q]; if(!f.forn) continue;
      if(f.faccia){ if(f.q>=.8) continue; var dx=x-f.x, dz=z-f.z, a=Math.abs(dx*f.dir[0]+dz*f.dir[1]), b=Math.abs(-dx*f.dir[1]+dz*f.dir[0]); m=Math.min(m,Math.max(a-f.p,b-f.q)); continue; }      // il riquadro del fornice fra le due facce
      m=Math.min(m,Math.hypot(x-f.x,z-f.z)-(f.r0+.15)); } return m; }      // dentro il fornice tutto è carreggiata
  var NO_SMUSSO=[[-157,-113.3],[-152,-479]], ANGOLI=[];      // le teste di ponte Elio e di ponte Milvio non si toccano qui
  function smussa(l,w,iv){ var o=[l[0]], k2, s2;
    for(k2=1;k2<l.length-1;k2++){ var a=l[k2-1], b=l[k2], c=l[k2+1], ux=b[0]-a[0], uz=b[1]-a[1], vx=c[0]-b[0], vz=c[1]-b[1], lu=Math.hypot(ux,uz), lv=Math.hypot(vx,vz);
      var ang=lu<1e-6||lv<1e-6?180:180-Math.acos(Math.max(-1,Math.min(1,(ux*vx+uz*vz)/(lu*lv))))*180/Math.PI;
      if(ang>=120 || NO_SMUSSO.some(function(p){ return Math.hypot(b[0]-p[0],b[1]-p[1])<3; })){ o.push(b); continue; }
      var r=Math.min(w*1.3,lu*.45,lv*.45), p0=[b[0]-ux/lu*r,b[1]-uz/lu*r], p2=[b[0]+vx/lv*r,b[1]+vz/lv*r]; ANGOLI.push([iv,b[0],b[1],r]);
      for(s2=0;s2<=6;s2++){ var tt=s2/6, mm=1-tt; o.push([mm*mm*p0[0]+2*mm*tt*b[0]+tt*tt*p2[0], mm*mm*p0[1]+2*mm*tt*b[1]+tt*tt*p2[1]]); } }
    o.push(l[l.length-1]); return o; }
  function sopra(a,b){ return W[a]>W[b] || (W[a]===W[b] && a<b); }      // a precede b
  /* un capo che tocca un'altra via si allunga di 2,5 m nel nastro (non nel tracciato): due vie che si continuano con un gomito non lasciano più uno spicchio vuoto fra i due capi diritti */
  function allunga(l,iv){ var o=l.slice(), e, a, b, d, ok, q, k3, s3;
    for(e=0;e<2;e++){ a=e?l[l.length-1]:l[0]; b=e?l[l.length-2]:l[1]; ok=false;
      for(q=0;q<NS&&!ok;q++){ if(q===iv) continue; s3=S[q]; for(k3=0;k3<s3.length-1&&!ok;k3++){ var p=s3[k3], r=s3[k3+1], dx=r[0]-p[0], dz=r[1]-p[1], l2=dx*dx+dz*dz||1e-12, t=Math.max(0,Math.min(1,((a[0]-p[0])*dx+(a[1]-p[1])*dz)/l2)); if(Math.hypot(p[0]+dx*t-a[0],p[1]+dz*t-a[1])<.6) ok=true; } }
      if(!ok || NO_SMUSSO.some(function(p){ return Math.hypot(a[0]-p[0],a[1]-p[1])<3; })) continue;
      d=Math.hypot(a[0]-b[0],a[1]-b[1])||1; var c=[a[0]+(a[0]-b[0])/d*.25,a[1]+(a[1]-b[1])/d*.25]; if(e) o.push(c); else o.unshift(c); }
    return o; }
  /* il tracciato disegnato di ogni via, campionato ogni 2,5 m con la sua mezza larghezza */
  var V=S.map(function(s,iv){ var lin=fitta(allunga(smussa(s,W[iv],iv),iv)), cu=new THREE.CatmullRomCurve3(lin.map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }),false,'catmullrom',.35), L=cu.getLength(), m=Math.max(2,Math.ceil(L/PASSO_F)), P=[], p, kk;
    for(kk=0;kk<=m;kk++){ p=cu.getPointAt(kk/m); P.push({x:p.x, z:p.z, w:largaIn(W[iv],p.x,p.z)}); }
    var t0x=P[1].x-P[0].x, t0z=P[1].z-P[0].z, l0=Math.hypot(t0x,t0z)||1, t1x=P[m].x-P[m-1].x, t1z=P[m].z-P[m-1].z, l1=Math.hypot(t1x,t1z)||1;      // i due capi col loro verso (segCapi, più sotto)
    return {cu:cu, L:L, m:m, P:P, stub:new Uint8Array(m+1), sup:[], c0:[P[0].x,P[0].z,t0x/l0,t0z/l0], c1:[P[m].x,P[m].z,t1x/l1,t1z/l1]}; });
  /* griglia dei tratti di mezzeria */
  var CEL=2, G={}, RAG=.8+K_INC+.9;
  function cella(x,z){ return (Math.floor(x/CEL)+2000)*4096+Math.floor(z/CEL)+2000; }
  V.forEach(function(v,iv){ for(var kk=0;kk<v.m;kk++){ var a=v.P[kk], b=v.P[kk+1], x0=Math.floor((Math.min(a.x,b.x)-RAG)/CEL), x1=Math.floor((Math.max(a.x,b.x)+RAG)/CEL), z0=Math.floor((Math.min(a.z,b.z)-RAG)/CEL), z1=Math.floor((Math.max(a.z,b.z)+RAG)/CEL), cx, cz;
      for(cx=x0;cx<=x1;cx++) for(cz=z0;cz<=z1;cz++){ var h=(cx+2000)*4096+cz+2000; (G[h]||(G[h]=[])).push(iv,kk); } } });
  var VUOTO=[];
  function seg(x,z,iv,kk){ var a=V[iv].P[kk], b=V[iv].P[kk+1], dx=b.x-a.x, dz=b.z-a.z, l2=dx*dx+dz*dz||1e-12, t0=((x-a.x)*dx+(z-a.z)*dz)/l2, t=Math.max(0,Math.min(1,t0));
    if((kk===0&&t0<-1e-3)||(kk===V[iv].m-1&&t0>1+1e-3)) return [1e9,a.w];      // oltre il capo di una via non c'è via: il nastro finisce diritto, e chi la continua non si taglia su un mezzo cerchio che non c'è
    return [Math.hypot(a.x+dx*t-x,a.z+dz*t-z), a.w+(b.w-a.w)*t]; }
  /* 18 dicembre 2026 (prova del clivo Capitolino): per il taglio, oltre il capo non c'è via neanche per i campioni vicini al capo (kk 1, 2…): seg() lo dice solo per il primo tratto, e i suoi mezzi cerchi sporgevano oltre il capo fino a mezza larghezza */
  function segCapi(x,z,jv,kk){ var c0=V[jv].c0, c1=V[jv].c1, w=V[jv].P[kk].w;
    if((x-c0[0])*c0[2]+(z-c0[1])*c0[3]<-1e-4 && Math.hypot(x-c0[0],z-c0[1])<2.5*w) return [1e9,w];
    if((x-c1[0])*c1[2]+(z-c1[1])*c1[3]>1e-4 && Math.hypot(x-c1[0],z-c1[1])<2.5*w) return [1e9,w];
    return seg(x,z,jv,kk); }
  /* dentro il nastro di una via che precede iv: negativo dentro (l'orlo è a zero) */
  function dentroSup(x,z,iv){ var L=G[cella(x,z)]||VUOTO, m=1e9, q, r; for(q=0;q<L.length;q+=2){ if(!sopra(L[q],iv) || V[L[q]].stub[L[q+1]]) continue; r=iv===14&&L[q]===41?segCapi(x,z,L[q],L[q+1]):seg(x,z,L[q],L[q+1]); m=Math.min(m,r[0]-r[1]); } return m; }      // segCapi per ora solo dove la 14 entra nella 41: negli altri dodici incroci chiudeva il cuneo ma nel collaudo e negli anni tardi nascevano difetti nuovi (riserva 1475)
  /* vicino all'orlo di una via che la precede la via scende di 6 cm per ognuna (sfumando in 6 m): dove il taglio, fatto a sezioni, lascia un'unghia sopra l'altra via, le due facce
     non stanno alla stessa quota e si vede sempre quella che precede */
  function cala(x,z,iv){ var L=G[cella(x,z)]||VUOTO, D={}, q, r, s=0, jv; for(q=0;q<L.length;q+=2){ jv=L[q]; if(!sopra(jv,iv) || V[jv].stub[L[q+1]]) continue; r=seg(x,z,jv,L[q+1]); D[jv]=Math.min(D[jv]===undefined?1e9:D[jv],r[0]-r[1]); }
    for(jv in D) s+=((iv===14&&+jv===41)||(iv===41&&+jv===14)?.012:.006)*(1-RM.sfuma(.3,.9,D[jv])); return s; }      // il doppio fra i due tratti del clivo Capitolino (17 dicembre 2026): sulla rampa nuova, più ripida, l'unghia dell'uno stava 1,4 cm dall'altro.      // 6 cm dal 4 dicembre 2026, sera (prima 4: sui ripiani due vie che si toccano stanno sullo stesso piano e 4 cm non bastavano: facce a 2 mm all'arco di Tito)
  /* la quota dei due orli di una sezione (4 dicembre 2026): di norma il terreno sotto ciascuno; dove il terreno fra i due orli sta sopra la retta che li unisce (un dosso, una terrazza,
     la riva che scende nel letto) la sezione sta sulla retta più bassa che resta sopra il terreno in cinque punti di traverso (la tangente al dosso che passa sopra il mezzo della via) */
  function alzaSez(A,B){ var H=[], k, a, b, s0, s1, m, best=null;
    for(k=0;k<=4;k++) H.push(hq(A[0]+(B[0]-A[0])*k/4,A[1]+(B[1]-A[1])*k/4));
    for(k=1;k<4;k++) if(H[k]>H[0]+(H[4]-H[0])*k/4+.002) break;
    if(k===4) return [H[0],H[4]];
    for(a=0;a<5;a++) for(b=a+1;b<5;b++){ s0=a/4; s1=b/4; m=(H[b]-H[a])/(s1-s0);
      var ok=true; for(k=0;k<5&&ok;k++) if(H[k]>H[a]+m*(k/4-s0)+1e-5) ok=false;
      if(ok){ var c=H[a]+m*(.5-s0); if(best===null||c<best[2]) best=[H[a]-m*s0,H[a]+m*(1-s0),c]; } }
    return best?[best[0],best[1]]:[H[0],H[4]]; }
  /* la quota continua lungo la via (4 dicembre 2026, sera; l'utente: «una strada che viene interrata ogni tanto», e dopo il primo lancio la sessione principale ha trovato gradini
     fino a 6,5 m fra due sezioni vicine): una sezione sollevata da alzaSez sopra un dosso e la sezione accanto posata sul terreno facevano un gradino. Ora, orlo per orlo, il
     sollevamento sopra il terreno (mai negativo) passa alle sezioni vicine calando del 20% della distanza (2 m ogni 10 m), avanti e indietro: la via sale e scende in rampa
     e resta sopra il terreno dove stava già sopra (si alza soltanto). Restituisce le quote dei due orli e le quote di alzaSez di prima, sezione per sezione del pezzo. */
  var CALO_ALZA=.2;
  function alzaPezzo(Z,a,b,iv){ var n=b-a+1, yl=[], yr=[], y0l=[], y0r=[], tl=[], tr=[], d=[0], q, j;
    for(q=a;q<=b;q++){ var yy=alzaSez(Z[q].L,Z[q].R); if(iv===48||(iv===18&&Z[q].z<-33&&Z[q].z>-35)){ var mx=.135*Math.hypot(Z[q].L[0]-Z[q].R[0],Z[q].L[1]-Z[q].R[1]); if(iv===18) mx=Math.max(mx,Math.abs(yy[0]-yy[1])-.035); yy=[Math.max(yy[0],yy[1]-mx),Math.max(yy[1],yy[0]-mx)]; }      // 20 dicembre 2026: la via di Bellona (48) corre sul piede del Campidoglio: l'orlo a valle si alza al più di mezzo metro, perché di traverso non penda oltre il 13,5%; così anche la 18, dove vi entra la via sotto Botteghe Oscure (49)
      y0l.push(yy[0]); y0r.push(yy[1]); tl.push(hq(Z[q].L[0],Z[q].L[1])); tr.push(hq(Z[q].R[0],Z[q].R[1]));
      if(q>a) d.push(Math.hypot(Z[q].x-Z[q-1].x,Z[q].z-Z[q-1].z)); }
    function passa(y,t,o){ var s=[]; for(j=0;j<n;j++) s.push(Math.max(0,y[j]-t[j]));
      for(j=1;j<n;j++) s[j]=Math.max(s[j],s[j-1]-CALO_ALZA*d[j]);
      for(j=n-2;j>=0;j--) s[j]=Math.max(s[j],s[j+1]-CALO_ALZA*d[j+1]);
      for(j=0;j<n;j++) o.push(Math.max(y[j],t[j]+s[j])); }
    passa(y0l,tl,yl); passa(y0r,tr,yr); return [yl,yr,y0l,y0r]; }
  /* le carreggiate delle altre vie (per lo shader): distanza, negativa dentro */
  function campo(x,z,iv){ var L=G[cella(x,z)]||VUOTO, m=campoFor(x,z), q, r, jv, kk;
    for(q=0;q<L.length;q+=2){ jv=L[q]; kk=L[q+1]; if(jv===iv || V[jv].stub[kk]) continue;
      if(!sopra(jv,iv) && V[jv].sup[kk]&&V[jv].sup[kk].indexOf(iv)>=0 && V[jv].sup[kk+1]&&V[jv].sup[kk+1].indexOf(iv)>=0) continue;      // la parte di una via che entra che sta già nella carreggiata di questa
      r=seg(x,z,jv,kk); m=Math.min(m,r[0]-(r[1]-MARG_V)); }
    return Math.max(-.5,Math.min(1,m)); }
  /* la distanza dalla mezzeria della via più vicina (con segno, dal lato: si interpola giusta attraverso il nastro), per il sentiero degli anni tardi; 1 oltre il capo */
  function mezzeria(x,z,iv){ var L=G[cella(x,z)]||VUOTO, m=1e9, s=1, q, jv, kk;
    for(q=0;q<L.length;q+=2){ jv=L[q]; kk=L[q+1]; if(jv===iv || V[jv].stub[kk]) continue; var a=V[jv].P[kk], b=V[jv].P[kk+1], dx=b.x-a.x, dz=b.z-a.z, l2=dx*dx+dz*dz||1e-12, t=((x-a.x)*dx+(z-a.z)*dz)/l2;
      if((kk===0&&t<-.02)||(kk===V[jv].m-1&&t>1.02)) continue; var tc=Math.max(0,Math.min(1,t)), d=Math.hypot(a.x+dx*tc-x,a.z+dz*tc-z); if(d<m){ m=d; s=((x-a.x)*dz-(z-a.z)*dx)>0?1:-1; } }
    return m>1?1:m*s; }
  /* per ogni campione: le vie che lo precedono nella cui carreggiata cade */
  V.forEach(function(v,iv){ v.P.forEach(function(p,kk){ var L=G[cella(p.x,p.z)]||VUOTO, q, r, s=null;
    for(q=0;q<L.length;q+=2){ if(L[q]===iv || !sopra(L[q],iv)) continue; r=seg(p.x,p.z,L[q],L[q+1]); if(r[0]<r[1]-MARG_V){ if(!s) s=[]; if(s.indexOf(L[q])<0) s.push(L[q]); } }
    v.sup[kk]=s; }); });
  /* le sezioni di ogni via, dalla prima per precedenza */
  var ordine=S.map(function(s,iv){ return iv; }).sort(function(a,b){ return sopra(a,b)?-1:sopra(b,a)?1:0; }), nastri=new Array(NS), conti={tagli:0,punte:0,sezioni:0};
  ordine.forEach(function(iv){ var v=V[iv], cu=v.cu, L=v.L, n=Math.max(20,Math.round(L/(W[iv]<.5?2:3))), US=[], kk;
    for(kk=0;kk<=n;kk++) US.push(kk/n);
    v.P.forEach(function(p,kk2){ var vic=false, L2=G[cella(p.x,p.z)]||VUOTO, q, r;      // fitto vicino alle altre vie, ai fornici, agli angoli smussati
      for(q=0;q<L2.length&&!vic;q+=2){ if(L2[q]===iv) continue; r=seg(p.x,p.z,L2[q],L2[q+1]); if(r[0]<p.w+r[1]+(kk2%2?.1:K_INC+.45)) vic=true; }      // ogni 3 m dove i nastri si toccano, ogni 6 m nell'anello attorno
      if(!vic) vic=FOR.some(function(f){ return f.forn && Math.hypot(p.x-f.x,p.z-f.z)<f.r0+.8; });
      if(kk2<v.m && ANGOLI.some(function(a){ return a[0]===iv && Math.hypot(p.x-a[1],p.z-a[2])<a[3]+.4; })) US.push((kk2+1/3)/v.m,(kk2+2/3)/v.m);      // dentro la curva dell'angolo una sezione ogni metro
      if(!vic) vic=ANGOLI.some(function(a){ return a[0]===iv && Math.hypot(p.x-a[1],p.z-a[2])<a[3]+.8; });
      if(!vic && SOPRA_PIAZZA[iv]) vic=Math.abs(sopraPiazza(p.x,p.z,iv))<1;     // 20 dicembre 2026: attorno all'orlo della piazza sezioni fitte: lì la via scende in rampa (giu, più sotto) e passa dalla selce al travertino
      if(vic) US.push(kk2/v.m); });
    FOR.forEach(function(f){ if(!f.faccia || f.q>=W[iv]) return;      // 5 dicembre 2026: due sezioni a mezzo metro l'una dall'altra sulle due facce dell'arco (p dal centro), dove la via passa da piena a stretta
      function dd(u){ var p=cu.getPointAt(u); return Math.hypot(p.x-f.x,p.z-f.z); }
      for(var k4=0;k4<v.m;k4++){ var a4=v.P[k4], b4=v.P[k4+1], da=Math.hypot(a4.x-f.x,a4.z-f.z), db=Math.hypot(b4.x-f.x,b4.z-f.z);
        [f.p-.025,f.p+.025].forEach(function(r){ if((da-r)*(db-r)>0) return; var u0=k4/v.m, u1=(k4+1)/v.m, s0=da-r;
          for(var it=0;it<30;it++){ var um=(u0+u1)/2, sm=dd(um)-r; if(sm*s0>0){ u0=um; s0=sm; } else u1=um; } US.push((u0+u1)/2); }); } });
    US.sort(function(a,b){ return a-b; });
    /* 4 dicembre 2026 (l'utente, dall'iPhone: «una strada che costeggia l'acqua, la stessa che poco dopo risulta interrata»): fra due sezioni a 20-30 m il nastro è diritto, ma il terreno
       disegnato (una cella ogni 45 m, con le terrazze e la riva che scende nel letto) può gonfiarsi sopra la corda di più del metro di cui la via sta sopra: il terreno la copriva a pezzi
       (194 punti nel collaudo, fino a 5,7 m al Ludus Magnus e 17 m sul clivo della Vittoria). Ora dove a metà fra due sezioni il terreno sta più di 40 cm sopra la corda (al centro o a un orlo)
       si aggiunge la sezione di mezzo, fino a una ogni 1,5 m; e ogni sezione sta piana sulla corda più bassa che resta sopra il terreno in cinque punti di traverso (alzaSez, più sotto) */
    (function(){ var U2=[US[0]], q;
      function devia(u0,u1){ var a=sez0(u0), b=sez0(u1), m=sez0((u0+u1)/2), d=-1e9, k, t;      // cinque punti di traverso, come alzaSez
        function hT(s,t){ return hq(s.L[0]+(s.R[0]-s.L[0])*t,s.L[1]+(s.R[1]-s.L[1])*t); }
        for(k=0;k<=4;k++){ t=k/4; d=Math.max(d,hT(m,t)-(hT(a,t)+hT(b,t))/2); } return d; }
      function dividi(u0,u1,liv){ if(liv>5 || (u1-u0)*L<.15 || devia(u0,u1)<.04) return; var um=(u0+u1)/2; dividi(u0,um,liv+1); U2.push(um); dividi(um,u1,liv+1); }
      for(q=1;q<US.length;q++){ if(US[q]-US[q-1]>1e-9) dividi(US[q-1],US[q],0); U2.push(US[q]); }
      conti.aggiunte=(conti.aggiunte||0)+U2.length-US.length; US=U2; })();
    function sez0(u){ var p=cu.getPointAt(u), tg=cu.getTangentAt(u), nx=-tg.z, nz=tg.x, w=largaIn(W[iv],p.x,p.z);
      return {u:u, x:p.x, z:p.z, nx:nx, nz:nz, w:w, L:[p.x+nx*w,p.z+nz*w], R:[p.x-nx*w,p.z-nz*w]}; }
    /* 4 dicembre 2026 (l'utente, con la cattura di una via a V: «Cosa è questo? Si vede anche muovere sul terreno»): dove la via gira con un raggio più corto della sua mezza
       larghezza (strada 11 presso l'isola: 47 gradi) l'orlo interno del nastro tornava indietro e si incrociava: triangoli ripiegati uno sull'altro alla stessa quota, che
       lampeggiavano, col marciapiede dentro la carreggiata. Ora per ogni lato si cerca dove l'orlo torna indietro e dove i due rami in avanti si incrociano: fra i due punti tutte
       le sezioni hanno quel lato sul punto d'incrocio (un angolo vivo all'interno della curva, un ventaglio di triangoli senza sovrapposizioni). Vale per ogni via e ogni angolo. */
    var PIEGHE={L:[],R:[]};
    function sez(u){ var z=sez0(u), q, F; F=PIEGHE.L; for(q=0;q<F.length;q++) if(u>F[q][0]&&u<F[q][1]) z.L=[F[q][2],F[q][3]]; F=PIEGHE.R; for(q=0;q<F.length;q++) if(u>F[q][0]&&u<F[q][1]) z.R=[F[q][2],F[q][3]]; return z; }
    function rovescia(A,B){ return (B.L[0]-A.L[0])*(A.R[1]-A.L[1])-(B.L[1]-A.L[1])*(A.R[0]-A.L[0])>1e-7 || (B.L[0]-A.R[0])*(B.R[1]-A.R[1])-(B.L[1]-A.R[1])*(B.R[0]-A.R[0])>1e-7; }      // uno dei due triangoli fra due sezioni è girato al contrario
    (function(){ var Z0=[], pv=-1, nz0, lati=['L','R'], kc, ultimo=-1;
      US.forEach(function(u){ if(pv>=0 && (u-pv)*L<.03) return; pv=u; Z0.push(sez0(u)); }); nz0=Z0.length;
      function incr(a,b,c,d){ var rx=b[0]-a[0], rz=b[1]-a[1], sx=d[0]-c[0], sz=d[1]-c[1], den=rx*sz-rz*sx; if(Math.abs(den)<1e-12) return null;
        var t=((c[0]-a[0])*sz-(c[1]-a[1])*sx)/den, s=((c[0]-a[0])*rz-(c[1]-a[1])*rx)/den; return t>=0&&t<=1&&s>=0&&s<=1?[t,s,a[0]+rx*t,a[1]+rz*t]:null; }
      function indietro(Zl,k,lato){ return (Zl[k][lato][0]-Zl[k-1][lato][0])*(Zl[k].x-Zl[k-1].x)+(Zl[k][lato][1]-Zl[k-1][lato][1])*(Zl[k].z-Zl[k-1].z)<0; }
      function cerca(Zl){ var nl=Zl.length, li, lato, kq, a0, b0, tro, ii, jj, X;      // su una fila fitta di sezioni: dove un orlo torna indietro, e dove i due rami in avanti si incrociano
        for(li=0;li<2;li++){ lato=lati[li]; kq=1;
          while(kq<nl){ if(!indietro(Zl,kq,lato)){ kq++; continue; }
            a0=kq; b0=kq; while(b0+1<nl && indietro(Zl,b0+1,lato)) b0++;
            tro=null; for(ii=a0-1;ii>=1&&!tro;ii--) for(jj=b0;jj<nl-1&&!tro;jj++){ X=incr(Zl[ii-1][lato],Zl[ii][lato],Zl[jj][lato],Zl[jj+1][lato]);
              if(X) tro=[Zl[ii-1].u+X[0]*(Zl[ii].u-Zl[ii-1].u), Zl[jj].u+X[1]*(Zl[jj+1].u-Zl[jj].u), X[2], X[3]]; }
            kq=b0+1;
            if(tro && !PIEGHE[lato].some(function(F){ return F[0]<=tro[0]&&F[1]>=tro[1]; })){ PIEGHE[lato]=PIEGHE[lato].filter(function(F){ return !(tro[0]<=F[0]&&tro[1]>=F[1]); }); PIEGHE[lato].push(tro); while(kq<nl && Zl[kq].u<=tro[1]) kq++; } } } }      // una piega dentro un'altra non conta: vale la più larga
      var RAGP=Math.max(2.5,4*W[iv]), fatto=-1;      // il punto dove i due rami si incrociano può stare a più di due larghezze dall'angolo (47 gradi: 14 m per una via di 12)
      for(kc=1;kc<nz0;kc++){ if(Z0[kc].u<=fatto || !(rovescia(Z0[kc-1],Z0[kc]) || indietro(Z0,kc,'L') || indietro(Z0,kc,'R'))) continue;      // attorno a ogni punto sospetto la fila si rifà fitta (400 sezioni) e lì si cerca
        var ua=Math.max(0,Z0[kc].u-RAGP/L), ub=Math.min(1,Z0[kc].u+RAGP/L), fine=[], kf; for(kf=0;kf<=400;kf++) fine.push(sez0(ua+(ub-ua)*kf/400));
        cerca(fine); fatto=Z0[kc].u+RAGP*.4/L; } })();
    var Z=[], prev=-1, saltate=0; US.forEach(function(u){ if(prev>=0 && (u-prev)*L<.03) return; prev=u; var zz=sez(u);
      if(Z.length>0 && rovescia(Z[Z.length-1],zz)){ if(u>=1-1e-9){ while(Z.length>1 && rovescia(Z[Z.length-1],zz)) Z.pop(); } else if(saltate<6){ saltate++; return; } } saltate=0;      // dove il nastro si attorciglia lo stesso (un capo di via con un uncino) la sezione che gira un triangolo al contrario si salta
      Z.push(zz); });
    Z.forEach(function(z){ z.dL=dentroSup(z.L[0],z.L[1],iv); z.dR=dentroSup(z.R[0],z.R[1],iv); });
    /* le sezioni nuove dove un lato del nastro passa l'orlo di una via che precede */
    var Z2=[Z[0]];
    for(kk=1;kk<Z.length;kk++){ var a=Z[kk-1], b=Z[kk], nuove=[];
      ['L','R'].forEach(function(lato){ var da=a['d'+lato], db=b['d'+lato]; if((da<0)===(db<0) || da>1e8 || db>1e8) return;
        var u0=a.u, u1=b.u, it, um, sm; for(it=0;it<16;it++){ um=(u0+u1)/2; sm=sez(um); var dm=dentroSup(sm[lato][0],sm[lato][1],iv); if((dm<0)===(da<0)) u0=um; else u1=um; }
        var zn=sez((u0+u1)/2); zn.dL=dentroSup(zn.L[0],zn.L[1],iv); zn.dR=dentroSup(zn.R[0],zn.R[1],iv); zn['d'+lato]=0; nuove.push(zn); });
      nuove.sort(function(p,q){ return p.u-q.u; }).forEach(function(zn){ Z2.push(zn); }); Z2.push(b); }
    Z=Z2;
    /* via le sezioni tutte dentro; quelle a cavallo si accorciano fino all'orlo lungo la loro linea */
    Z.forEach(function(z){ z.uvL=0; z.uvR=1; var iL=z.dL<-1e-4, iR=z.dR<-1e-4; z.via=iL&&iR;
      if(iL!==iR && !z.via){ var O=iL?z.R:z.L, I=iL?z.L:z.R, t0b=0, t1b=1, it, tm; for(it=0;it<16;it++){ tm=(t0b+t1b)/2; if(dentroSup(O[0]+(I[0]-O[0])*tm,O[1]+(I[1]-O[1])*tm,iv)<0) t1b=tm; else t0b=tm; }
        var P2=[O[0]+(I[0]-O[0])*t0b,O[1]+(I[1]-O[1])*t0b]; if(iL){ z.L=P2; z.uvL=t0b>=1?0:1-t0b; } else { z.R=P2; z.uvR=t0b; } conti.tagli++; } });
    /* i pezzi che restano; quello oltre l'altra via, se è un capo corto, si toglie */
    var pezzi=[], cur=null; Z.forEach(function(z,zi){ if(z.via){ cur=null; return; } if(!cur){ cur={a:zi,b:zi}; pezzi.push(cur); } else cur.b=zi; });
    pezzi=pezzi.filter(function(pz){ var lung=(Z[pz.b].u-Z[pz.a].u)*L, capo=(pz.a===0&&pz.b<Z.length-1)||(pz.b===Z.length-1&&pz.a>0);
      if(capo && pezzi.length>1 && lung<1){ for(var kk3=0;kk3<=v.m;kk3++){ var uu=kk3/v.m; if(uu>=Z[pz.a].u-1e-9 && uu<=Z[pz.b].u+1e-9) v.stub[kk3]=1; } conti.punte++; return false; }
      return true; });
    nastri[iv]={Z:Z, pezzi:pezzi}; });
  /* i capi sul nastro di un'altra via (4 dicembre 2026, notte): il capo di un pezzo che finisce sulla carreggiata di una via che lo precede prendeva la quota del terreno sotto di
     sé, mentre l'altra via, alzata sopra un dosso, stava più in alto o più in basso (fino a 30 cm nel collaudo). Ora, per precedenza, ogni capo prende la quota del nastro su cui
     finisce e la differenza si spegne verso l'interno del pezzo col 10% della distanza (1 m ogni 10 m), mai sotto il terreno disegnato */
  function viaSotto(x,z,iv){ var L=G[cella(x,z)]||VUOTO, q, r, b=-1, bm=.15, jv; for(q=0;q<L.length;q+=2){ jv=L[q]; if(jv===iv || !sopra(jv,iv) || V[jv].stub[L[q+1]]) continue; r=seg(x,z,jv,L[q+1]); if(r[0]>1e8) r=segCapo(x,z,jv,L[q+1]); if(r[0]-r[1]<bm){ bm=r[0]-r[1]; b=jv; } } return b; }
  /* 4 dicembre 2026, giro dei difetti (riserva 490): due vie che si continuano testa a testa. Il capo di quella che viene dopo sta appena oltre il capo dell'altra, e seg() oltre un
     capo non vede via: il capo non prendeva la quota dell'altra e restava 17-27 cm sopra o sotto. Qui oltre il capo dell'altra si conta la via fino a 4 m (il nastro allungato da
     allunga() e un margine) */
  function segCapo(x,z,jv,kk){ var a=V[jv].P[kk], b=V[jv].P[kk+1], dx=b.x-a.x, dz=b.z-a.z, l2=dx*dx+dz*dz||1e-12, t0=((x-a.x)*dx+(z-a.z)*dz)/l2, t=Math.max(0,Math.min(1,t0)), fuori=Math.max(0,-t0,t0-1)*Math.sqrt(l2);
    if(fuori>.4) return [1e9,a.w]; return [Math.hypot(a.x+dx*t-x,a.z+dz*t-z), a.w+(b.w-a.w)*t]; }
  function quotaNastro(jv,x,z){ var N=nastri[jv], best=null, bd=2, q; if(!N) return null;
    N.pezzi.forEach(function(pz){ if(!pz.YP) return; for(q=pz.a;q<pz.b;q++){ var A=N.Z[q], B=N.Z[q+1], dx=B.x-A.x, dz=B.z-A.z, l2=dx*dx+dz*dz||1e-12, t=Math.max(0,Math.min(1,((x-A.x)*dx+(z-A.z)*dz)/l2)), d=Math.hypot(A.x+dx*t-x,A.z+dz*t-z); if(d<bd){ bd=d; best=[pz,q,t]; } } });
    if(!best) return null; var pz=best[0], j=best[1]-pz.a, A2=N.Z[best[1]], B2=N.Z[best[1]+1];
    function tr(S){ var rx=S.R[0]-S.L[0], rz=S.R[1]-S.L[1], l2=rx*rx+rz*rz||1e-12; return Math.max(0,Math.min(1,((x-S.L[0])*rx+(z-S.L[1])*rz)/l2)); }
    var sA=tr(A2), sB=tr(B2), yA=pz.YP[0][j]+(pz.YP[1][j]-pz.YP[0][j])*sA, yB=pz.YP[0][j+1]+(pz.YP[1][j+1]-pz.YP[0][j+1])*sB; return yA+(yB-yA)*best[2]; }
  var CALO_CAPO=.1;
  ordine.forEach(function(iv){ var Nz=nastri[iv]; Nz.pezzi.forEach(function(pz){ var YP=alzaPezzo(Nz.Z,pz.a,pz.b,iv), n=pz.b-pz.a+1;
    [[0,1],[n-1,-1]].forEach(function(cp){ var j0=cp[0], dir=cp[1], S=Nz.Z[pz.a+j0];
      [0,1].forEach(function(lato){ var P=lato?S.R:S.L, jv=viaSotto(P[0],P[1],iv); if(jv<0) return; var yt=quotaNastro(jv,P[0],P[1]); if(yt==null) return;        var dd=yt-YP[lato][j0], s=0, j, Pj, f; if(Math.abs(dd)<.005 || Math.abs(dd)>3) return;
        for(j=j0;j>=0&&j<n;j+=dir){ if(j!==j0) s+=Math.hypot(Nz.Z[pz.a+j].x-Nz.Z[pz.a+j-dir].x,Nz.Z[pz.a+j].z-Nz.Z[pz.a+j-dir].z); f=1-s*CALO_CAPO/Math.abs(dd); if(f<=0) break;
          Pj=lato?Nz.Z[pz.a+j].R:Nz.Z[pz.a+j].L; YP[lato][j]=Math.max(hq(Pj[0],Pj[1]),YP[lato][j]+dd*f); } }); });
    pz.YP=YP; }); });
  /* 18 dicembre 2026 (l'utente, sul clivo Capitolino: «l'angolo che diventa quasi spaccato»): dove il clivo (via 41) nasce dalla via 14 la sua testa è obliqua sulla 14, che
     scende verso il Foro, e la 41 sta in piano di traverso (alzata dalle sezioni vicine sulla rampa): lo spigolo sud della testa restava 8-10 cm di scena sopra la 14, un gradino di
     80 cm-1 m. La 41 precede la 14 e la correzione dei capi vale solo per chi viene dopo: qui, per questa sola coppia, la testa della 41 prende la quota della 14 sotto ciascun
     orlo e la differenza si spegne lungo la 41 come per i capi (CALO_CAPO), mai sotto il terreno */
  (function(){ var N=nastri[41]; if(!N || !nastri[14]) return; N.pezzi.forEach(function(pz){ if(pz.a!==0 || !pz.YP) return; var YP=pz.YP, n=pz.b-pz.a+1, S=N.Z[pz.a];
    [0,1].forEach(function(lato){ var P=lato?S.R:S.L, yt=quotaNastro(14,P[0],P[1]), dd, s=0, j, Pj, f; if(yt==null) return; dd=yt-YP[lato][0]; if(Math.abs(dd)<.005 || Math.abs(dd)>.3) return;
      for(j=0;j<n;j++){ if(j) s+=Math.hypot(N.Z[pz.a+j].x-N.Z[pz.a+j-1].x,N.Z[pz.a+j].z-N.Z[pz.a+j-1].z); f=1-s*CALO_CAPO/Math.abs(dd); if(f<=0) break;
        Pj=lato?N.Z[pz.a+j].R:N.Z[pz.a+j].L; YP[lato][j]=Math.max(hq(Pj[0],Pj[1]),YP[lato][j]+dd*f); } }); });
    /* e gli orli della 14 tagliati lungo la testa e il fianco della 41 (la correzione dei capi tocca solo la prima e l'ultima sezione del pezzo) stanno alla quota della 41 */
    nastri[14].pezzi.forEach(function(pz){ if(!pz.YP) return; for(var j=0;j<=pz.b-pz.a;j++){ var z=nastri[14].Z[pz.a+j];
      [0,1].forEach(function(lato){ var P=lato?z.R:z.L, orlo=lato?(z.uvR!==1||z.dR===0):(z.uvL!==0||z.dL===0), yt; if(!orlo || viaSotto(P[0],P[1],14)!==41) return; yt=quotaNastro(41,P[0],P[1]);
        if(yt!=null && Math.abs(yt-pz.YP[lato][j])<.3) pz.YP[lato][j]=Math.max(hq(P[0],P[1]),yt); }); } }); })();
  /* la geometria */
  var meshes=[];
  function giu(x,z,y,iv){ if(SOPRA_PIAZZA[iv]){ var sp=sopraPiazza(x,z,iv); return sp>.35?hq(x,z)+.035:sp>0?hq(x,z)+.05:sp<-.8?y:Math.max(hq(x,z)+.05,hq(x,z)+.05+(y-hq(x,z)-.05)*(-sp/.8)); }      // negli ultimi 8 m prima della piazza la via scende in rampa al piano delle lastre; dentro, a 3,5 m dall'orlo, il nastro sta 15 cm sotto le lastre della piazza, che lo coprono: alla stessa quota i suoi orli facevano righe a trattini; la quota per chi cammina resta quella delle lastre
 if(iv!==41) return y; var b=RM.viaBassa(x,z); return b>0?Math.max(hq(x,z)+.005,y-b):y; }      // il clivo dentro l'area Capitolina (RM.viaBassa, sopra): mai sotto 5 mm di scena dal suolo
  for(i=0;i<NS;i++){ var Nz=nastri[i], pos=[], uv=[], at=[], ai=[], idx=[], alt=[], tpo=[], ten=tenuta(i);
    Nz.pezzi.forEach(function(pz){ var YP=pz.YP;
      for(var q=pz.a;q<=pz.b;q++){ var z=Nz.Z[q], b0=pos.length/3, vs=sopraPiazza(z.x,z.z,i), va=vs>1?-.62:vs>0?-.6:ten(z.x,z.z), yy=[YP[0][q-pz.a],YP[1][q-pz.a]], dyL=yy[0]-YP[2][q-pz.a], dyR=yy[1]-YP[3][q-pz.a];
        pos.push(z.L[0],giu(z.L[0],z.L[1],yy[0]+.1-cala(z.L[0],z.L[1],i),i),z.L[1], z.R[0],giu(z.R[0],z.R[1],yy[1]+.1-cala(z.R[0],z.R[1],i),i),z.R[1]); uv.push(z.uvL,z.w,z.uvR,z.w); at.push(va,va); ai.push(campo(z.L[0],z.L[1],i),mezzeria(z.L[0],z.L[1],i),campo(z.R[0],z.R[1],i),mezzeria(z.R[0],z.R[1],i));
        var w2=z.nx==null?z.w:largaIn(W[i],z.x,z.z,true), intera=Math.abs(Math.hypot(z.L[0]-z.x,z.L[1]-z.z)-z.w)<1e-4 && Math.abs(Math.hypot(z.R[0]-z.x,z.R[1]-z.z)-z.w)<1e-4;      // la posizione larga solo dove l'orlo non è tagliato da un'altra via
        if(intera && w2-z.w>1e-5){ var L2=[z.x+z.nx*w2,z.z+z.nz*w2], R2=[z.x-z.nx*w2,z.z-z.nz*w2], y2=alzaSez(L2,R2), tq=tempoIn(z.x,z.z);
          alt.push(L2[0],giu(L2[0],L2[1],y2[0]+dyL+.1-cala(L2[0],L2[1],i),i),L2[1], R2[0],giu(R2[0],R2[1],y2[1]+dyR+.1-cala(R2[0],R2[1],i),i),R2[1]); tpo.push(tq[0],tq[1],tq[0],tq[1]); conti.larghe=(conti.larghe||0)+1; }
        else { alt.push(pos[pos.length-6],pos[pos.length-5],pos[pos.length-4],pos[pos.length-3],pos[pos.length-2],pos[pos.length-1]); tpo.push(-1e5,1e5,-1e5,1e5); }
        if(q<pz.b) idx.push(b0,b0+2,b0+1, b0+1,b0+2,b0+3); conti.sezioni++; } });
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
    g.setAttribute('aTenuta',new THREE.Float32BufferAttribute(at,1)); g.setAttribute('aIncr',new THREE.Float32BufferAttribute(ai,2));
    g.setAttribute('aAlt',new THREE.Float32BufferAttribute(alt,3)); g.setAttribute('aTempo',new THREE.Float32BufferAttribute(tpo,2));
    var me=new THREE.Mesh(g,materiale); me.receiveShadow=true; me.userData.gruppo='strade'; me.renderOrder=.4; me.userData.curva=V[i].cu; scene.add(me); meshes.push(me); }
  /* per i vicoli (js/citta.js): quanto si è dentro un nastro (e) e dentro una carreggiata (c), negativo dentro; e la quota del lastricato in un punto */
  RM.campoStrade=function(x,z,tranne){ var L=G[cella(x,z)]||VUOTO, e=1e9, c=1e9, q, r; for(q=0;q<L.length;q+=2){ if(L[q]===tranne || V[L[q]].stub[L[q+1]]) continue; r=seg(x,z,L[q],L[q+1]); e=Math.min(e,r[0]-r[1]); c=Math.min(c,r[0]-(r[1]-MARG_V)); } return {e:e, c:c}; };
  RM.incroci={conti:conti, ms:Math.round(performance.now()-t0)};
  return meshes; }
/* VIE CHIUSE DA UN EDIFICIO (27 dicembre 2026, riserva 1904). In VIE le vie non hanno un anno di fine: la via del Laterano (13) passava per il pavimento della sala degli undici letti di Leone III,
   costruita dopo il 799. Dall'anno «dal» il lastricato dentro il rettangolo (centro, giro, mezza larghezza e mezza lunghezza) non si disegna più: la via si ferma ai muri e riprende di là. Il tracciato
   resta quello di prima: per dove passasse la via dopo il 799 le fonti lette non lo dicono. */
RM.vieChiuse=[{mon:'aulaleone', dal:800, x:166.52, z:66.4, ry:.16, hx:.95, hz:2.85}];
RM.vieChiuse.forEach(function(q){ var co=Math.cos(q.ry), si=Math.sin(q.ry);
  q.loc=function(x,z){ var dx=x-q.x, dz=z-q.z; return [dx*co-dz*si,dx*si+dz*co]; };
  q.dentro=function(x,z){ var l=q.loc(x,z); return Math.abs(l[0])<q.hx && Math.abs(l[1])<q.hz; };
  /* le quote (0-1) del segmento a-b dove si entra e si esce dal rettangolo */
  q.tagli=function(a,b){ var A=q.loc(a[0],a[1]), B=q.loc(b[0],b[1]), u0=0, u1=1, i, H=[q.hx,q.hz]; for(i=0;i<2;i++){ var d=B[i]-A[i]; if(Math.abs(d)<1e-9){ if(Math.abs(A[i])>=H[i]) return []; continue; } var s=(-H[i]-A[i])/d, e=(H[i]-A[i])/d; if(s>e){ var m=s; s=e; e=m; } u0=Math.max(u0,s); u1=Math.min(u1,e); }
    return u0<u1?[u0,u1].filter(function(u){ return u>.02&&u<.98; }):[]; }; });
RM.moduli.push(function(anno){ var M=RM.magliaStrade; if(!M || !M.geometry.index) return; var g=M.geometry, I=g.index.array, cambiato=false;
  RM.vieChiuse.forEach(function(q){ var chiusa=anno>=q.dal, t;
    if(q.geo!==g){ q.geo=g; q.ora=false; q.tri=[]; var P=g.attributes.position, nv=RM.nVertStrade||0; for(t=0;t<I.length;t+=3){ var a=I[t], b=I[t+1], c=I[t+2]; if(a>=nv||b>=nv||c>=nv||a===b||b===c||a===c) continue; if(q.dentro((P.getX(a)+P.getX(b)+P.getX(c))/3,(P.getZ(a)+P.getZ(b)+P.getZ(c))/3)) q.tri.push([t,b,c]); } }
    if(chiusa===q.ora) return; q.ora=chiusa; cambiato=true; q.tri.forEach(function(u){ I[u[0]+1]=chiusa?I[u[0]]:u[1]; I[u[0]+2]=chiusa?I[u[0]]:u[2]; }); });
  if(cambiato){ g.index.needsUpdate=true; if(RM.quotaStrada) RM.quotaStrada.G=null; } });
/* la quota del lastricato delle vie (non dei vicoli) in un punto, o null: i triangoli della maglia delle strade in una griglia di 10 m, fatta alla prima domanda */
RM.quotaStrada=function(x,z){ var M=RM.magliaStrade; if(!M) return null; var Q=RM.quotaStrada, vc; for(vc=0;vc<RM.vieChiuse.length;vc++) if(RM.vieChiuse[vc].ora && RM.vieChiuse[vc].dentro(x,z)) return null;
  if(!Q.G){ Q.G={}; var g=M.geometry, P=g.attributes.position, I=g.index.array, nv=RM.nVertStrade||P.count, t;
    for(t=0;t<I.length;t+=3){ var a=I[t], b=I[t+1], c=I[t+2]; if(a>=nv||b>=nv||c>=nv || a===b||b===c||a===c) continue;
      var x0=Math.floor(Math.min(P.getX(a),P.getX(b),P.getX(c))), x1=Math.floor(Math.max(P.getX(a),P.getX(b),P.getX(c))), z0=Math.floor(Math.min(P.getZ(a),P.getZ(b),P.getZ(c))), z1=Math.floor(Math.max(P.getZ(a),P.getZ(b),P.getZ(c))), cx, cz;
      for(cx=x0;cx<=x1;cx++) for(cz=z0;cz<=z1;cz++){ var h=(cx+2000)*4096+cz+2000; (Q.G[h]||(Q.G[h]=[])).push(a,b,c); } } }
  var L=Q.G[(Math.floor(x)+2000)*4096+Math.floor(z)+2000], P2=M.geometry.attributes.position, best=null, q;
  if(!L) return null;
  for(q=0;q<L.length;q+=3){ var ax=P2.getX(L[q]), az=P2.getZ(L[q]), bx=P2.getX(L[q+1]), bz=P2.getZ(L[q+1]), cx2=P2.getX(L[q+2]), cz2=P2.getZ(L[q+2]), d=(bz-cz2)*(ax-cx2)+(cx2-bx)*(az-cz2);
    if(Math.abs(d)<1e-12) continue; var l1=((bz-cz2)*(x-cx2)+(cx2-bx)*(z-cz2))/d, l2=((cz2-az)*(x-cx2)+(ax-cx2)*(z-cz2))/d, l3=1-l1-l2;
    if(l1<-1e-6||l2<-1e-6||l3<-1e-6) continue; var y=l1*P2.getY(L[q])+l2*P2.getY(L[q+1])+l3*P2.getY(L[q+2]); if(best===null||y>best) best=y; }
  return best!==null && sopraPiazza(x,z,23)>.35 ? best+.018 : best; };      // sulla piazza del circo Flaminio chi cammina sta sulle lastre, 15 cm sopra il nastro della via 23 (giu, più sopra)
/* Le vie posate a terra (23 dicembre 2026, sera; l'utente, camminando: «A livello di terreno ci sono una marea di bug», con quattro catture: strade che fanno da ponte, vuoto sotto).
   Il nastro nasceva 1 m sopra il suolo disegnato, senza fianchi: un margine contro lo sfarfallio visto dall'alto, ma da terra sotto si vedeva il vuoto. Qui si abbassa fino a RM.VIA_SU (35 cm)
   sopra il suolo, dove il suolo lo permette: un campo a celle di 20 m (D: di quanto si può scendere, al più GIU_V) misurato sui triangoli del nastro, nella posizione stretta e in quella
   larga; il campo cambia al più di 7 mm di scena per unità, così le vie che si incrociano scendono insieme e restano nell'ordine di prima. Sulla piazza del circo Flaminio, dove il nastro
   era già basso, scende quanto le lastre (3 cm di scena). Chi legge RM.quotaStrada (gente, vicoli, soglie, scene) trova già la quota nuova. ?vie=alte torna a prima. */
RM.VIE_BASSE=!/[?&]vie=alte/.test(location.search); RM.VIA_SU=RM.VIE_BASSE?.035:.1;
function abbassaVie(){ var M=RM.magliaStrade; if(!RM.VIE_BASSE || !M || !RM.hSuolo) return; var g=M.geometry, P=g.attributes.position.array, A=g.attributes.aAlt.array, I=g.index.array, GIU_V=.065, C=2, x0=1e9, z0=1e9, x1=-1e9, z1=-1e9, i, t, q, t0=performance.now();
  [P,A].forEach(function(V){ for(i=0;i<V.length;i+=3){ if(V[i]<x0) x0=V[i]; if(V[i]>x1) x1=V[i]; if(V[i+2]<z0) z0=V[i+2]; if(V[i+2]>z1) z1=V[i+2]; } });
  x0-=C; z0-=C; var nx=Math.ceil((x1-x0)/C)+2, nz=Math.ceil((z1-z0)/C)+2, D=new Float32Array(nx*nz).fill(GIU_V), k4=.007*C, kd=k4*1.414;
  function segna(x,y,z){ var c=Math.floor((z-z0)/C)*nx+Math.floor((x-x0)/C), d; d=y-RM.hSuolo(x,z)-RM.VIA_SU; if(sopraPiazza(x,z,23)>-.2) d=Math.min(.03,d+RM.VIA_SU-.006); if(d<0) d=0; if(d<D[c]) D[c]=d; }
  [P,A].forEach(function(V){ for(t=0;t<I.length;t+=3){ var a=I[t]*3, b=I[t+1]*3, c=I[t+2]*3; if(a===b||b===c||a===c) continue;
    var n=Math.max(2,Math.min(12,Math.ceil(Math.max(Math.hypot(V[a]-V[b],V[a+2]-V[b+2]),Math.hypot(V[c]-V[b],V[c+2]-V[b+2]),Math.hypot(V[a]-V[c],V[a+2]-V[c+2]))/.45))), u, w;
    for(u=0;u<=n;u++) for(w=0;w<=n-u;w++){ var l=u/n, m=w/n, o=1-l-m; segna(V[a]*l+V[b]*m+V[c]*o,V[a+1]*l+V[b+1]*m+V[c+1]*o,V[a+2]*l+V[b+2]*m+V[c+2]*o); } } });
  for(q=0;q<2;q++){ var j, k, v; for(j=0;j<nz;j++) for(k=0;k<nx;k++){ i=j*nx+k; v=D[i]; if(k) v=Math.min(v,D[i-1]+k4); if(j){ v=Math.min(v,D[i-nx]+k4); if(k) v=Math.min(v,D[i-nx-1]+kd); if(k<nx-1) v=Math.min(v,D[i-nx+1]+kd); } D[i]=v; }
    for(j=nz-1;j>=0;j--) for(k=nx-1;k>=0;k--){ i=j*nx+k; v=D[i]; if(k<nx-1) v=Math.min(v,D[i+1]+k4); if(j<nz-1){ v=Math.min(v,D[i+nx]+k4); if(k<nx-1) v=Math.min(v,D[i+nx+1]+kd); if(k) v=Math.min(v,D[i+nx-1]+kd); } D[i]=v; } }
  function giuIn(x,z){ var fx=(x-x0)/C-.5, fz=(z-z0)/C-.5, ix=Math.max(0,Math.min(nx-2,Math.floor(fx))), iz=Math.max(0,Math.min(nz-2,Math.floor(fz))), a=Math.max(0,Math.min(1,fx-ix)), b=Math.max(0,Math.min(1,fz-iz)), o=iz*nx+ix; return (D[o]*(1-a)+D[o+1]*a)*(1-b)+(D[o+nx]*(1-a)+D[o+nx+1]*a)*b; }
  [P,A].forEach(function(V){ for(i=0;i<V.length;i+=3) V[i+1]-=giuIn(V[i],V[i+2]); });
  g.attributes.position.needsUpdate=true; g.attributes.aAlt.needsUpdate=true; RM.vieGiu={giuIn:giuIn, ms:Math.round(performance.now()-t0)}; }
RM.posa=function(){
  if(RM.suolo) return;
  posaSuolo(); rivaMilvio(); ripianiVie(RIPIANI.concat(RM.ripianiMon||[],[RIP_COLLE]));      // 17 dicembre 2026: in fondo il colle del Campidoglio (RIP_COLLE)      // RM.ripianiMon (9 dicembre 2026, riserva 863): i piani sotto i monumenti, da js/monumenti.js
  /* Le strade si disegnano sul loro tracciato (24 novembre 2026). La curva che le liscia, dove un tratto corto confina con uno lungo, sbordava dalla linea dei dati fino a 38 m e faceva
     cappi: ma porte, case e passanti si calcolano sulla linea, e così la strada passava accanto all'arco di Gallieno invece che sotto. Con un punto ogni 30 m lo scarto resta sotto i 3. */
  function fitta(l){ var o=[l[0]], k, a, b, n, j; for(k=0;k<l.length-1;k++){ a=l[k]; b=l[k+1]; n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3)); var U=[]; for(j=1;j<=n;j++) U.push(j/n); RM.vieChiuse.forEach(function(q){ q.tagli(a,b).forEach(function(u){ if(U.every(function(w){ return Math.abs(w-u)*Math.hypot(b[0]-a[0],b[1]-a[1])>.1; })) U.push(u); }); }); U.sort(function(p,q){ return p-q; }).forEach(function(u){ o.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]); }); } return o; }
  /* Le vie ancora battute verso l'800 (aTenuta, si veda lo shader delle strade): quelle che i percorsi da porta a porta dell'Itinerario di Einsiedeln seguono nel modello
     (src/testi/vita-roma-fonti.md, «Strade e rovine»: porta di San Pietro, Flaminia «per porticum usque columna Antonini», Numentana e Salaria, Tiburtina fino alla Suburra,
     Prenestina, Aurelia, Appia, «uia Lateranense», «uico longo», «uico patricii», «in uia latina intus in ciuitate»), più il Percorso del pellegrino (ITINERARIO di js/dati.js)
     dovunque passi. Indici di RM_TOPO.strade: 0 Flaminia e via Lata, 1 Appia, 2 Ostiense, 3 Aurelia, 4 Tiburtina, 5 Prenestina, 6 Alta Semita e Nomentana, 7 via di San Pietro,
     8 vico Longo, 9 Latina, 12 Salaria, 13 la via del Laterano, 14 la via Sacra, 15 vico Patrizio, 33 l'Argileto dal Foro al foro di Nerva (29 novembre 2026: è il primo tratto
     della stessa via della 4, che lo continua dall'arco a est del tempio di Minerva; prima si guastava con le case e il lastricato si staccava a metà). Le vie brevi del centro, la Portuense (10) e la via fra Trastevere e il Borgo (11) non sono nominate: si guastano con le case. */
  var TENUTE=[0,1,2,3,4,5,6,7,8,9,12,13,14,15,33,47,48], PEL=((window.RM_DATI||{}).ITINERARIO||{}).via||[];      // 47 (17 dicembre 2026): la via dal Foro Olitorio al Foro Boario, che l'itinerario di Einsiedeln percorre ancora (Montalbano 2025, pp. 341-342, riferito: src/testi/dossier/fori-e-riva-tevere.md, 2.1)
  PEL=PEL.map(function(q){ return RM.ll(q[0],q[1]); });
  /* 20 dicembre 2026: 48, la via di Bellona, continua la 47 (Vitti 2010, p. 565: solchi e rappezzi, uso prolungato); 49, la via sotto Botteghe Oscure, era percorsa ancora nel IX secolo su
     battuti di terra (Meneghini, src/testi/dossier/vie-medioevo.md): battuta a est dei templi di largo Argentina, non nel tratto lungo il portico di Pompeo, di cui la fonte non dice */
  function tenuta(i){ return function(x,z){ if(TENUTE.indexOf(i)>=0) return 1; if(i===49) return RM.sfuma(-72,-66,x); var dm=PEL.length>1?RM.distLinea(x,z,PEL,false):1e9; return 1-RM.sfuma(3,6,dm); }; }
  var pezzi=stradeIncroci(fitta,tenuta,matStrada);      // 3 dicembre 2026: prima RM.nastro per ogni via, intero (si veda sopra, «Strade e incroci»)
  unisciStrade(pezzi); RM.nVertStrade=RM.magliaStrade?RM.magliaStrade.geometry.attributes.position.count:0; abbassaVie();
  if(FIUME_VAR){ RM.curvaFiume=new THREE.CatmullRomCurve3(RM.FIUME.map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }),false,'catmullrom',.35); magliaFiume(); }      // la stessa curva che RM.nastro faceva per il fiume
  else RM.curvaFiume=RM.nastro(RM.FIUME,5.6,RM.matFiume,0,-.5).userData.curva;
};

/* ---- giorno / notte ---- */
RM.notte=0;
var fiumeG=RM.col(0x5a6c53), fiumeN=RM.col(0x10160f);
/* il velo del 536: sole pallido e azzurrognolo, cielo lattiginoso, ombre deboli (Cassiodoro, Variae XII 25; Procopio, Guerre IV 14) */
RM.velo=0;
var VELO={ alto:RM.col(0xa9b2ba), basso:RM.col(0xcfc9ba), sole:RM.col(0xc4d0e6) };
RM.applicaVelo=function(v){ if(Math.abs(v-RM.velo)<.004) return; RM.velo=v; RM.applicaLuce(RM.notte); };
/* La luce della veste del PC (24 novembre 2026): sole più caldo e un poco più forte, cielo più azzurro che riempie le ombre con una tinta fredda, la terra che rimanda
   un riflesso caldo; orizzonte meno giallo, perché la foschia della distanza (negli effetti a tutto schermo) è azzurrina. La notte resta quella di prima. */
var G2={ alto:RM.col(0x89abcc), basso:RM.col(0xe6e2d6), emiSu:RM.col(RM.luce2?0xccced2:0xb4cbeb), emiGiu:RM.col(0x7c6b55), sole:RM.col(RM.pietraPrima?0xffd9a6:0xffe7cc), iSole:RM.pietraPrima?3.2:2.9, iEmi:.74, esp:.9 }, G1=G; RM.luceVeste=G2;
/* Il colore del sole (21 dicembre 2026, giro della pietra; riserve 1506, 1541 e 1568): ffd9a6 tingeva tutto di 6-14 unità di croma (misure in src/prove/gpietra/diagnosi.md): travertino e marmo
   uscivano crema e uguali fra loro, i mattoni arancio. Ora ffe7cc, circa metà del giallo, a pari luce (iSole 2,9 invece di 3,2): resta più caldo del cielo, che riempie le ombre d'azzurro.
   Nella penombra dell'interno dell'800 (PEN 0) e di notte resta la luce di prima. SOLE_VECCHIO è quel colore, usato lì. ?pietra=prima rimette tutto com'era prima di questo giro. */
var SOLE_VECCHIO=RM.col(0xffd9a6), ISOLE_VECCHIO=3.2;
RM.hazeK={value:1}; RM.moduli.push(function(anno){ RM.hazeK.value=1-.45*RM.sfuma(560,760,anno); });      // 27 novembre 2026: quanta foschia della distanza (si veda VESTE_POST_C); una scelta di resa, non una notizia: il 300 non cambia
RM.hazeU={value:new THREE.Color(0xc9d3da)}; var HAZE_G=new THREE.Color(RM.luce2?0xd6d4cc:0xc9d3da), HAZE_N=new THREE.Color(0x1a2236);      // colore della foschia, già in sRGB: si mescola nella passata dei contorni
var SOLE_TARDO=RM.col(RM.pietraPrima?0xffbf80:0xffdfbd), SOLE_ALBA=RM.col(0xffbf80);      // il sole più caldo degli anni tardi (21 dicembre 2026: da ffbf80 a ffdfbd: col sole nuovo l'800 resta più caldo del 300, ma meno di prima); SOLE_ALBA: quello dell'alba dell'846, com'era
var ALBA_CIELO=RM.col(0xe9c2a6);      // l'orizzonte all'alba (RM.albaScena, solo nella prima riga della scena dell'846)
/* il piede della curva dei toni (si veda rmPiede, in testa al file): pieno di giorno, zero di notte e nella penombra dell'interno dell'800 (LUMI800.uPen di js/scene-tappe.js, 0,3 dentro, 1 fuori) */
/* Il riflesso del suolo (stesso giro): la luce che la terra e il lastricato al sole rimandano sulle facce verticali e sotto cornici, volte e architravi. Era un bruno scuro
   (7c6b55), circa un settimo di ciò che rimanda un suolo chiaro colpito dal sole a 27 gradi; ora è un poco più chiaro (RIMB, 9e8b6f; una versione più chiara, e6cfae, appiattiva troppo il 300). Tocca solo le facce verticali (per metà) e quelle
   rivolte in giù (per intero): il suolo, i tetti e l'ombra portata sul lastricato restano come prima. Solo con la veste (non in «bassa», che resta com'era), non di notte
   (la notte ha il suo colore), non nella penombra dell'interno dell'800. ?tono=prima rimette il bruno di prima. */
var ESPO=1.07, PIEDE_ORA=-1, PEN=1, RIMB=RM.col(0x9e8b6f);
var EMI_TARDO=RM.col(0xddcdb8);      // 21 dicembre 2026 (giro della pietra): negli anni tardi il cielo che riempie le ombre è meno azzurro; col travertino e il marmo non più crema le rovine in ombra venivano violacee, nelle fotografie il travertino in ombra è bruno. Non in «bassa», di notte né nell'interno dell'800
function suoloEmi(){ emi.color.copy(G.emiSu); if(G===G2 && !RM.pietraPrima) emi.color.lerp(EMI_TARDO,.45*(RM.tardo||0)*PEN); emi.color.lerp(N.emiSu,RM.notte||0); emi.groundColor.copy(G.emiGiu); if(G===G2 && !RM.tonoPrima) emi.groundColor.lerp(RIMB,PEN); emi.groundColor.lerp(N.emiGiu,RM.notte||0); }
function soleColore(){ var n=RM.notte||0, v=RM.velo*(1-n), td=(RM.tardo||0)*(1-n), al=(RM.albaScena||0)*(1-n), w=G===G2&&!RM.pietraPrima?1-PEN:0, i0=G.iSole+(ISOLE_VECCHIO-G.iSole)*w;      // w: quanto si torna al sole di prima (l'interno dell'800)
  sole.color.copy(G.sole).lerp(SOLE_VECCHIO,w).lerp(SOLE_TARDO,.35*td*(1-w)).lerp(SOLE_ALBA,.35*td*w).lerp(SOLE_ALBA,.6*al).lerp(N.sole,n).lerp(VELO.sole,v); sole.intensity=(i0+(N.iSole-i0)*n)*(1-.62*v)*(1+.08*td); }      // 27 dicembre 2026: da 1,15 a 1,08 (le piazze lasciate al sole si bruciavano)
function tonoOmbre(daLuce){ var p=1, l8=RM.prova800&&RM.prova800.lumi; if(l8) p=Math.max(0,Math.min(1,(l8.uPen.value-.3)/.7));
  if(p!==PEN){ PEN=p; if(!daLuce){ suoloEmi(); soleColore(); } }
  var q=RM.tonoPrima?0:(1-(RM.notte||0))*p, k=Math.round(q*64); if(k===PIEDE_ORA && renderer.toneMappingExposure===ESPO+8*k) return; PIEDE_ORA=k; renderer.toneMappingExposure=ESPO+8*k; }
RM.tonoOmbre=tonoOmbre;
/* La luce del giorno (21 dicembre 2026, riserva 1584; ?luce=prima torna a com'era): in età imperiale l'esposizione scende da 0,90 a 0,75 (era 0,65: troppo scuro), così al sole travertino e marmo non si schiacciano tutti e due nel bianco; fra il
   560 e il 760 (RM.tardo) risale piano a quella di oggi, perché più scuro l'800 perdeva i ruderi. Interno dell'800, notte e scene notturne (RM.notte oltre 0,7) non cambiano. */
var LUCE_GIU=/[?&]luce=prima/.test(location.search)?0:.15;
RM.applicaLuce=function(n){
  G=RM.vesteU.value>.5?G2:G1; RM.hazeU.value.copy(HAZE_G).lerp(HAZE_N,n); ESPO=RM.vesteU.value>.5?G2.esp-LUCE_GIU*(1-RM.tardo)*Math.max(0,1-1.4*n):1.07; RM.notte=n; tonoOmbre(true);
  var v=RM.velo*(1-n);
  cielo.material.uniforms.alto.value.copy(G.alto).lerp(N.alto,n).lerp(VELO.alto,v*.85); cielo.material.uniforms.basso.value.copy(G.basso).lerp(N.basso,n).lerp(VELO.basso,v*.85);
  scene.fog.color.copy(cielo.material.uniforms.basso.value);
  var al=(RM.albaScena||0)*(1-n);      // la luce degli anni tardi (td, in soleColore; si veda RM.tardo): zero fino al 550 e di notte; al: la luce d'alba di una scena (RM.albaScena, js/scene-tappe.js, 846), zero fuori dalla scena
  suoloEmi(); emi.intensity=(G.iEmi+(N.iEmi-G.iEmi)*n)*(1+.5*v)*(1+(G===G2?.16:0)*(RM.tardo||0)*(1-n)*PEN);      // 27 dicembre 2026: negli anni tardi le facce in ombra erano a L 30 (mattone, tufo), nelle fotografie dei Fori stanno fra 38 e 48
  if(al>0){ cielo.material.uniforms.basso.value.lerp(ALBA_CIELO,.55*al); scene.fog.color.copy(cielo.material.uniforms.basso.value); }      // 21 dicembre 2026: l'orizzonte rosato dell'alba (solo colori, nessun programma nuovo)
  soleColore();
  if(FIUME_VAR) RM.notteFiume.value=n; else RM.matFiume.color.copy(fiumeG).lerp(fiumeN,n);      // le varianti in prova scuriscono l'acqua nello shader
  RM.stelle.material.opacity=n*.9;
};
RM.applicaLuce(0);

/* ---- ciclo ---- */
/* ---- effetti a tutto schermo ----
   La scena viene disegnata su una tela intermedia con la sua mappa di profondità. Poi due passate a tutto schermo (dal 23 novembre 2026; prima era una sola):
   1. i contorni: una linea scura dove la profondità salta (sagome di edifici e colli);
   2. il finale: antialias (FXAA) su colori e contorni insieme, la sfocatura «da miniatura» verso l'alto e il basso dello schermo, un filo di saturazione.
   Con una passata sola i contorni si disegnavano dopo l'antialias e restavano a scalini, e i bordi degli edifici erano solo ammorbiditi. L'antialias a più campioni (MSAA)
   su questa tela è stato provato e scartato: con la profondità da riportare a un campione raddoppiava il tempo di ogni fotogramma.
   Serve WebGL2; altrimenti si disegna direttamente, con l'antialias della tela. */
/* nella passata dei contorni, con la veste: l'occlusione (quattro letture che coprono la scacchiera 2x2 della mezza risoluzione) e la foschia della distanza (non sul cielo) */
var VESTE_POST_C=['  if(uVeste>0.5){',
  '    if(uAO>0.0){ ivec2 iA=ivec2(gl_FragCoord.xy)/2, mA=min(textureSize(tAO,0)-1,ivec2(uLimA*vec2(textureSize(tAO,0)))); float lA=log2(1.0+p)*21.98, tA=31.7*(0.004*p+3.0*(min(abs(pa-p),abs(pb-p))+min(abs(pc-p),abs(pd-p))))/(1.0+p); float sA=0.0, wA=0.0;',      // 26 dicembre 2026: nove letture pesate 1-2-1 (le quattro rotazioni della scacchiera pesano uguale) e contate solo se stanno sulla stessa superficie: la profondità sta in verde e blu, in logaritmo (21,98 = 255/11,6). Prima quattro medie senza confronto: l'ombra di un portico colava sulle colonne e sulla cornice davanti. uLimA ferma le letture nella parte usata (scala adattiva)
  '      for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec3 vA=texelFetch(tAO,clamp(iA+ivec2(i,j),ivec2(0),mA),0).rgb; float w=float((2-abs(i))*(2-abs(j)))*(1.002-smoothstep(tA,2.5*tA,abs(vA.g*255.0+vA.b-lA))); sA+=w*vA.r; wA+=w; } float ao=sA/wA;',
  '      float aoK=uAO*(1.0-0.5*notte)*(1.0-0.35*smoothstep(250.0,700.0,p))*'+(RM.luce2?'(0.25+0.75*smoothstep(3.0,12.0,p))':'1.0')+'; aoK*=1.0-0.45*(1.0-notte)*smoothstep(0.42,0.85,dot(c,vec3(0.3,0.59,0.11))); c*=mix(vec3(1.0),vec3(1.0)-(1.0-ao)*vec3(0.88,1.0,1.12),aoK); }',      // da lontano più leggera: dalla vista d'insieme scuriva i vicoli fino a sporcare la città
  RM.luce2?'    { float lq=dot(c,vec3(0.3,0.59,0.11)); float wS=(1.0-smoothstep(0.1,0.45,lq))*(1.0-notte); c*=vec3(1.0+0.06*wS,1.0+0.02*wS,1.0-0.03*wS); float wQ=(1.0-smoothstep(0.2,0.6,lq))*(1.0-notte)*smoothstep(0.12,0.34,(c.r-c.g)/max(c.r,0.02)); c=mix(c,vec3(dot(c,vec3(0.3,0.59,0.11)))*vec3(1.05,0.99,0.93),0.62*wQ)*(1.0+0.1*wQ); }':'',      // le ombre calde (22 dicembre 2026): nelle ombre il rimbalzo del suolo e delle facciate al sole non è azzurro; solo toni scuri, di giorno
  '    float hz=(1.0-exp(-max(0.0,p-60.0)*0.0006))*0.38*uHazeK*step(p,3000.0);',      // uHazeK (27 novembre 2026): negli anni tardi la foschia si alleggerisce, perché le moli in rovina si stacchino dalla veduta larga; fino al 550 vale 1
  '    c=mix(c,uHaze,hz); contorno*=1.0-min(1.0,hz*1.5); }'].join(String.fromCharCode(10));
var NITIDO=/[?&]nitido=no/.test(location.search)?'0.0':'1.1';      // ?nitido=no: senza la nitidezza della passata finale (per le prove)
var post=null, ALTA=1;      // ALTA: quante volte i pixel dello schermo ha la tela degli effetti (1; 1,25 o 1,5 con l'«alta qualità», più sotto)
/* Per i colonnati che da lontano diventano una fascia (js/costruttore.js): dov'è l'occhio e quanti pixel fa un'unità a distanza 1. Si aggiornano a ogni disegno,
   anche per l'ombra, che così sceglie colonne o fascia come le vede la camera e non come le vede il sole (24 novembre 2026) */
RM.vistaU={uOcchio:{value:new THREE.Vector3()}, uPxScala:{value:1000}, uSogliaCol:{value:7}, uPxDis:{value:1000}};      // uPxDis (5 dicembre 2026, parte 0 bis): come uPxScala ma in pixel della parte disegnata (scala adattiva compresa), per le scale da lontano      // sotto i sette pixel di diametro una fila di colonne fitta (interasse di tre diametri) tremola: le misure del 24 novembre 2026 lo dicono
/* La direzione della corrente vicino a ciò che la camera guarda (per il riflesso vero del fiume): la tangente della curva del fiume nel punto più vicino a 15 unità davanti alla camera; una tabella di 300 punti, scritta alla prima richiesta. */
var CORR=null;
RM.corrente=function(cam,out){
  if(!CORR){ if(!RM.fiumeCurva) return; CORR=[]; for(var i=0;i<300;i++){ var u=RM.fiumeS0/RM.fiumeLung+(RM.fiumeS1-RM.fiumeS0)/RM.fiumeLung*i/299, pp=RM.fiumeCurva.getPointAt(u), gg=RM.fiumeCurva.getTangentAt(u), nn=Math.hypot(gg.x,gg.z)||1; CORR.push(pp.x,pp.z,gg.x/nn,gg.z/nn); } }
  var e=cam.matrixWorld.elements, fx=-e[8], fz=-e[10], nf=Math.hypot(fx,fz)||1, x=cam.position.x+fx/nf*15, z=cam.position.z+fz/nf*15, m=1e9, b=0, i, dx, dz, d;
  for(i=0;i<CORR.length;i+=4){ dx=CORR[i]-x; dz=CORR[i+1]-z; d=dx*dx+dz*dz; if(d<m){ m=d; b=i; } }
  out.set(CORR[b+2],CORR[b+3]); };
RM.occhio=function(cam,H,dis){ RM.vistaU.uOcchio.value.copy(cam.position); RM.vistaU.uPxScala.value=H/(2*Math.tan(cam.fov*Math.PI/360)/(cam.zoom||1)); RM.vistaU.uPxDis.value=RM.vistaU.uPxScala.value*(dis||1); };
(function(){
  if(!renderer.capabilities.isWebGL2) return;
  var NL=String.fromCharCode(10);
  var tela=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false});
  tela.texture.encoding=THREE.sRGBEncoding; tela.texture.generateMipmaps=false;
  tela.depthTexture=new THREE.DepthTexture(4,4); tela.depthTexture.type=THREE.FloatType;      // profondità a 32 bit in virgola mobile (25 novembre 2026; prima 24 bit interi): sugli iPhone il formato a 24 bit non c'è e il browser lo sostituisce; vicino a 1 la precisione è la stessa
  var PREC='precision highp float; precision highp sampler2D;';      // le trame lette nelle passate (profondità compresa) a piena precisione: in WebGL2 i campionatori sono «lowp» se non lo si dice, e le schede grafiche Apple lo rispettano
  var tela2=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false,stencilBuffer:false});
  tela2.texture.generateMipmaps=false;
  var uS={value:new THREE.Vector2(1,1)}, uLim={value:new THREE.Vector2(2,2)}, uLimA={value:new THREE.Vector2(2,2)}, uMaxT={value:new THREE.Vector2(3,3)}, scalaUsata=1, PIENA={W:4,H:4};      // la scala adattiva (28 novembre 2026, quinto giro; si veda RM.scalaAdatta): parte della tela usata, limite delle letture (2: nessuno), lo stesso nella mezza risoluzione, ultimo pixel per l'occlusione
  var uPx={value:new THREE.Vector2(1,1)}, uSfoca={value:1}, uNotte={value:0}, uDens={value:1}, uScala={value:1}, uLarga={value:1}, uAoK={value:new THREE.Vector2(1,1)};      // condivisi dalle due passate; uScala: pixel della tela per pixel dello schermo; uLarga: densità di disegno rispetto a quella di base (la linea dei contorni resta larga uguale in punti); uAoK: tela piena / due volte la mezza
  var VS='varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }';
  var FUOCO='float fuoco=smoothstep(0.24,0.52,abs(vUv.y-0.46))*sfoca;';                             // 0 al centro, 1 ai bordi alto e basso

  /* IL RIFLESSO VERO DEL FIUME (22 dicembre 2026; l'utente: «Mi devi stupire»). Il fiume è un piano orizzontale: per ogni pixel d'acqua che riflette (la maschera sta nell'alfa della tela:
     1 dappertutto, 1-k dove il materiale del fiume riflette di una quantità k) si segue il raggio riflesso, con la normale increspata, dentro la profondità già disegnata e si prende il
     colore di ciò che incontra: ponti, archi, case, templi, alberi, barche, quelli veri e nell'anno giusto. Nessun disegno in più, nessun programma in più, nessuna trama nuova (la trama
     delle pendenze, tFiume, è quella dell'acqua). Marcia nello spazio dello schermo: passi che si allungano, poi tre dimezzamenti; colpito se il raggio passa dietro una superficie per meno
     di uno spessore che cresce col passo; fuori dallo schermo o nel vuoto: niente (il cielo lo riflette già il fiume, col suo tetto). Il colore riflesso è più scuro e meno saturo del vero
     (acqua torbida). LIMITE: si riflette solo ciò che sta sullo schermo; quello che è fuori inquadratura, o nascosto dietro un altro oggetto, non compare. */
  var RIFL_GLSL=['#ifdef RIFL','uniform sampler2D tFiume; uniform float uRifl; uniform float uRPassi; uniform float uTempoF; uniform vec4 uPr; uniform mat4 uCamW; uniform mat4 uVista; uniform vec2 uFl; uniform vec2 uRK; uniform vec4 uRL; uniform vec2 uRM;',
    'float profL(vec2 uv){ float z=textureLod(tProf,min(uv*uS,uLim),0.0).x*2.0-1.0; return 2.0*vicino*lontano/(lontano+vicino-z*(lontano-vicino)); }',
    'vec3 riflesso(vec3 c,float k,float d){',
    '  vec3 P=vec3(((vUv*2.0-1.0)+uPr.zw)*d/uPr.xy,-d);',
    '  vec2 W=(uCamW*vec4(P,1.0)).xz;',
    '  float pw=d*2.0*px.y/(uS.y*uPr.y);',      // il lato di un pixel nel mondo, in unità
    '  float lod=clamp(log2(max(pw,1e-4)*150.0)+uRL.x,-1.5,9.0); float o0=floor(lod); float fo=lod-o0;',
    '  vec2 fl=uFl; vec2 pe=vec2(fl.y,-fl.x); vec2 q=vec2(dot(W,pe),dot(W,fl)); vec2 g=vec2(0.0);',
    '  for(int i=0;i<2;i++){ float n=o0+float(i); float la=exp2(n); float wv=i==0?1.0-fo:fo; float ph=fract(n*0.618); float vn=0.09*(0.75+0.5*ph); float an=(ph-0.5)*0.9;',      // le stesse ottave, la stessa velocità e lo stesso verso dell'acqua (vedi fiumeNuovo)
    '    vec2 u=vec2((q.x-vn*uTempoF*sin(an))/la,(q.y-vn*uTempoF*cos(an))/(la*2.6))+vec2(fract(n*0.37),fract(n*0.61));',
    '    vec2 sl=textureLod(tFiume,u,0.7).rg-0.5; g+=vec2(sl.x,sl.y*0.4)*wv; }',
    '  g*=uRK.x*(1.0-smoothstep(0.25,0.9,pw));',      // l'ampiezza: lontano le increspature sono più piccole di un pixel e il riflesso resta quasi liscio
    '  vec3 Nw=normalize(vec3(-(pe.x*g.x+fl.x*g.y),1.0,-(pe.y*g.x+fl.y*g.y)));',
    '  vec3 Rw=reflect(normalize(mat3(uCamW)*P),Nw); Rw.y=abs(Rw.y)+0.004; vec3 R=normalize(mat3(uVista)*Rw);',      // il raggio non scende mai sotto il pelo dell'acqua: guardando radente una pendenza maggiore dell'angolo di vista lo rivolterebbe verso il fondo (macchie nere nel riflesso); come negli specchi d'acqua si ribalta
    '  float t=max(0.1,pw*3.0), tl=0.0, th=-1.0, pf=1.0; float gr=uRK.y; vec2 uvH=vec2(0.0);',
    '  for(int i=0;i<16;i++){ if(float(i)>=uRPassi) break;',
    '    vec3 S=P+R*t; if(S.z>-vicino*2.0) break; vec2 uv=vec2(uPr.x*S.x/(-S.z)-uPr.z,uPr.y*S.y/(-S.z)-uPr.w)*0.5+0.5;',
    '    if(uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0) break;',
    '    float df=-S.z-profL(uv); float sp=uRL.y+uRL.z*t;',      // spessore: cresce col passo
    '    if(df>0.0){ if(df<sp*(pf>0.5?3.0:1.0)){ th=t; break; } pf=0.0; } else { tl=t; pf=1.0; } t*=gr; }',      // un passo che attraversa una superficie (dal davanti al dietro) la colpisce anche se la oltrepassa di molto: senza, nel riflesso restavano buchi
    '  if(th<0.0) return c;',
    '  for(int j=0;j<2;j++){ float tm=0.5*(tl+th); vec3 S=P+R*tm; vec2 uv=vec2(uPr.x*S.x/(-S.z)-uPr.z,uPr.y*S.y/(-S.z)-uPr.w)*0.5+0.5; if(-S.z-profL(uv)>0.0) th=tm; else tl=tm; }',
    '  vec3 S=P+R*th; vec2 uv=vec2(uPr.x*S.x/(-S.z)-uPr.z,uPr.y*S.y/(-S.z)-uPr.w)*0.5+0.5;',
    '  vec4 h=textureLod(tCol,min(uv*uS,uLim),0.0); if(h.a<0.95) return c;',      // mai l'acqua stessa
    '  float bordo=min(min(uv.x,1.0-uv.x),min(uv.y,1.0-uv.y)); float fade=smoothstep(0.0,0.07,bordo)*(1.0-smoothstep(uRM.x,uRM.y,th/(d*0.6+6.0)))*(1.0-smoothstep(0.55,0.98,th/(max(0.1,pw*3.0)*pow(gr,uRPassi-1.0))));',      // 25 dicembre 2026: dove il raggio arriva al limite dei suoi passi il riflesso sfuma, non si taglia di netto (il bordo orizzontale sotto i ponti)
    '  vec3 r=mix(vec3(dot(h.rgb,vec3(0.3,0.4,0.3))),h.rgb,0.72)*vec3(0.56,0.65,0.63);',      // acqua torbida: il riflesso più scuro e meno saturo del vero
    '  return mix(c,r,min(1.0,k*uRL.w)*fade); }','#endif'].join(NL);
  var matC=new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, toneMapped:false,
    uniforms:{ tCol:{value:tela.texture}, tProf:{value:tela.depthTexture}, px:uPx, vicino:{value:camera.near}, lontano:{value:camera.far}, notte:uNotte, sfoca:uSfoca, scala:uScala, larga:uLarga, aoK:uAoK, uTardo:RM.tardoU, uS:uS, uLim:uLim, uLimA:uLimA },
    vertexShader:VS,
    fragmentShader:[
      PREC,
      'uniform sampler2D tCol; uniform sampler2D tProf; uniform vec2 px; uniform float vicino; uniform float lontano; uniform float notte; uniform float sfoca; uniform float scala; uniform float larga; uniform vec2 aoK; uniform float uTardo; uniform vec2 uS; uniform vec2 uLim; uniform vec2 uLimA; varying vec2 vUv;',
      RM.VESTE?'uniform sampler2D tAO; uniform float uAO; uniform vec3 uHaze; uniform float uHazeK; uniform float uVeste;':'',
      'vec2 dV;',
      RM.VESTE?RIFL_GLSL:'',      // scala adattiva (28 novembre 2026): la scena occupa la parte uS della tela; dV sposta le letture dalla coordinata dello schermo a quella della tela (a scala 1 vale zero)
      'float prof(vec2 uv){ float z=texture2D(tProf,min(uv+dV,uLim)).x*2.0-1.0; return 2.0*vicino*lontano/(lontano+vicino-z*(lontano-vicino)); }',
      'void main(){',
      '  dV=vUv*uS-vUv;',
      '  vec4 c4=texture2D(tCol,min(vUv+dV,uLim)); vec3 c=c4.rgb;',
      '  '+FUOCO,
      /* Dal 24 novembre 2026 la linea sta da un lato solo, sul pixel più lontano (fuori dalla sagoma), ed è un po' più chiara: con i due lati ogni spigolo
         faceva una riga di due pixel che scattava avanti e indietro mentre la camera si muoveva (sui Fori da vicino il tremolio misurato cala di circa un decimo). La distanza che la
         spegne si misura sul pixel più vicino, perché la sagoma contro lo sfondo lontano resti segnata. */
      '  vec2 q=px*scala*larga;',                                                                         // i vicini a un pixel di schermo: con la tela più grande la linea resta larga uguale
      '  float p=prof(vUv), pa=prof(vUv+vec2(q.x,0.0)), pb=prof(vUv-vec2(q.x,0.0)), pc=prof(vUv+vec2(0.0,q.y)), pd=prof(vUv-vec2(0.0,q.y));',
      '  float salto=max(0.0,4.0*p-pa-pb-pc-pd)/p, pv=min(p,min(min(pa,pb),min(pc,pd)));',
      '  float contorno=smoothstep(0.006,0.03,salto)*(1.0-fuoco)*(1.0-smoothstep(500.0+600.0*uTardo,1400.0+900.0*uTardo,pv));',      // negli anni tardi (RM.tardo) la linea arriva più lontano: dalla veduta larga segna le sagome delle moli, alte, e quasi non i ruderi bassi (il salto è relativo alla distanza)
      RM.VESTE?'#ifdef RIFL\n  if(uRifl>0.5 && c4.a<'+(RM.luce2?'0.88':'0.92')+' && p<2500.0) c=riflesso(c,1.0-c4.a,p);\n#endif':'',
      RM.VESTE?VESTE_POST_C:'',
      RM.VESTE?'  c=mix(c,c*(uVeste>0.5?vec3(0.46,0.38,0.32):vec3(0.34,0.25,0.18)),contorno*(uVeste>0.5?(0.2+0.5*smoothstep(25.0,140.0,pv))*(0.8+0.2*uTardo):(0.5+0.2*uTardo))*(1.0-0.6*notte));':'  c=mix(c,c*vec3(0.34,0.25,0.18),contorno*(0.5+0.2*uTardo)*(1.0-0.6*notte));',
      '  gl_FragColor=vec4(c,1.0);',
      '}'].join(NL) });
  /* Veste del PC: occlusione d'ambiente (quanto un punto è chiuso dalle cose vicine: piedi dei muri, vicoli, cortili, attorno alle colonne) a metà risoluzione, letta dalla sola
     profondità. Otto prove in un disco il cui raggio nel mondo cresce con la distanza (3 m sui Fori da vicino, una quarantina di metri dalla vista d'insieme), ruotato a scacchiera 2x2
     e riunito nella passata dei contorni con quattro letture bilineari che coprono la scacchiera: il risultato è fermo sullo schermo, non brulica. Poi la foschia della distanza,
     azzurrina, che dà profondità alla vista d'insieme senza fare nebbia. Peso dell'occlusione: RM.QUALITA.ao (0 in «bassa»). */
  var RIFL_U=null, telaAO=null, matAO=null, uAO={value:0}, uNAO={value:8}, uTan={value:new THREE.Vector2(1,1)}, uPxS={value:1000};
  if(RM.VESTE){
    telaAO=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false,stencilBuffer:false}); telaAO.texture.generateMipmaps=false;
    matC.uniforms.tAO={value:telaAO.texture}; matC.uniforms.uAO=uAO; matC.uniforms.uHaze=RM.hazeU; matC.uniforms.uHazeK=RM.hazeK; matC.uniforms.uVeste=RM.vesteU;
    RIFL_U={tFiume:{value:RM.trameFiume().t}, uRifl:{value:0}, uRPassi:{value:RM.luce2?6:8}, uTempoF:RM.tempoFiume, uPr:{value:new THREE.Vector4(1,1,0,0)}, uCamW:{value:new THREE.Matrix4()}, uVista:{value:new THREE.Matrix4()}, uFl:{value:new THREE.Vector2(0,1)}, uRK:{value:new THREE.Vector2(0.35,2.0)}, uRL:{value:new THREE.Vector4(1.0,0.2,0.5,1.7)}, uRM:{value:new THREE.Vector2(0.18,0.5)}}; for(var kU in RIFL_U) matC.uniforms[kU]=RIFL_U[kU]; RM.rifU=RIFL_U;
    matAO=new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, toneMapped:false,
      uniforms:{ tProf:{value:tela.depthTexture}, px:uPx, vicino:{value:camera.near}, lontano:{value:camera.far}, uTan:uTan, uPxS:uPxS, uNAO:uNAO, uS:uS, uLim:uLim, uMaxT:uMaxT },
      vertexShader:VS,
      fragmentShader:[
        PREC,
        'uniform sampler2D tProf; uniform vec2 px; uniform float vicino; uniform float lontano; uniform vec2 uTan; uniform float uPxS; uniform float uNAO; uniform vec2 uS; uniform vec2 uLim; uniform vec2 uMaxT; varying vec2 vUv;',
        'float lin(float zt){ float z=zt*2.0-1.0; return 2.0*vicino*lontano/(lontano+vicino-z*(lontano-vicino)); }',
        'float prof(vec2 uv){ return lin(textureLod(tProf,min(uv,uLim),0.0).x); }',      // textureLod: nel giro delle prove la lettura non chiede derivate (WebGL2, come tutta questa passata); uLim: con la scala adattiva le letture restano nella parte disegnata
        'vec3 posV(vec2 uv,float d){ return vec3((uv/uS*2.0-1.0)*uTan*d,-d); }',      // uv/uS: la posizione nella parte disegnata (a scala 1 uS vale 1)
        'void main(){',
        /* Il punto di partenza è un pixel preciso della tela piena, il primo del blocco 2x2 (25 novembre 2026). Prima si leggeva la profondità al centro del pixel della mezza
           risoluzione, cioè esattamente sul confine fra quattro pixel della tela: quale dei quattro si prende lo decide l'arrotondamento della scheda grafica, e sugli iPhone
           cambiava da una riga all'altra. Le normali, prese dalle differenze fra pixel vicini, saltavano su quelle righe: righe orizzontali ferme sullo schermo. */
        '  ivec2 tx=min(ivec2(gl_FragCoord.xy)*2,ivec2(uMaxT)); vec2 u0=(vec2(tx)+0.5)*px;',      // uMaxT: l'ultimo pixel della parte disegnata (a scala 1 quello della tela)
        '  float d=lin(texelFetch(tProf,tx,0).x); if(d>3000.0){ gl_FragColor=vec4(1.0); return; }',
        /* 26 dicembre 2026: la normale dal vicino più prossimo in profondità, per lato (quattro letture). Con dFdx e dFdy, sugli spigoli, prendeva punti di due cose diverse: su lesene, cornici e statue lontane l'occlusione
           faceva macchie brune a chiazze che sembravano sporco del marmo */
        '  vec3 P=posV(u0,d); ivec2 mT=ivec2(uMaxT); float dl=lin(texelFetch(tProf,max(tx-ivec2(2,0),ivec2(0)),0).x), dr=lin(texelFetch(tProf,min(tx+ivec2(2,0),mT),0).x), dg=lin(texelFetch(tProf,max(tx-ivec2(0,2),ivec2(0)),0).x), ds=lin(texelFetch(tProf,min(tx+ivec2(0,2),mT),0).x);',
        '  vec2 ox=vec2(2.0*px.x,0.0), oy=vec2(0.0,2.0*px.y); vec3 Dx=abs(dl-d)<abs(dr-d)?P-posV(u0-ox,dl):posV(u0+ox,dr)-P; vec3 Dy=abs(dg-d)<abs(ds-d)?P-posV(u0-oy,dg):posV(u0+oy,ds)-P; vec3 N=normalize(cross(Dx,Dy));',
        '  float R=0.07+0.09*smoothstep(3.0,25.0,d)+d*0.0042+0.5*smoothstep(10.0,40.0,d); float rpx=min(R*uPxS/d,70.0);',                                    // raggio nel mondo e sullo schermo (pixel della tela piena)
        '  vec2 sc=mod(floor(gl_FragCoord.xy),2.0); float a0=(sc.x*2.0+sc.y)*0.3927; float ca=cos(a0); float sa=sin(a0); mat2 ro=mat2(ca,sa,-sa,ca);',
        '  float s=0.0; float R2=R*R;',
        '  for(int i=0;i<12;i++){ if(float(i)>=uNAO) break; float t=(float(i)+0.6)/uNAO; float a=float(i)*2.39996; vec2 o=ro*vec2(cos(a),sin(a))*sqrt(t)*rpx*px; vec2 uv=(floor((u0+o)/px)+0.5)*px;',      // quante prove: RM.QUALITA.aoN; ogni prova cade al centro di un pixel della tela, mai su un confine
        '    vec3 v=posV(uv,prof(uv))-P; float vv=dot(v,v); s+=max(0.0,dot(v,N)*inversesqrt(vv+1e-6)-0.08)*(1.0-smoothstep(R2,R2*4.0,vv)); }',
        '  float ao=clamp(1.0-s*1.68/uNAO,0.0,1.0); float tA=log2(1.0+d)*21.98; gl_FragColor=vec4(ao,floor(tA)/255.0,fract(tA),1.0);',
        '}'].join(NL) });
  }
  /* FXAA nella forma breve di Timothy Lottes (nove letture): cerca la direzione del bordo dai quattro angoli e media lungo quella */
  var mat=new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, toneMapped:false,
    uniforms:{ tCol:{value:tela2.texture}, px:uPx, sfoca:uSfoca, dens:uDens, notte:uNotte, scala:uScala, uS:uS, uLim:uLim },
    vertexShader:VS,
    fragmentShader:[
      PREC,
      'uniform sampler2D tCol; uniform vec2 px; uniform float sfoca; uniform float dens; uniform float scala; uniform vec2 uS; uniform vec2 uLim; varying vec2 vUv;',
      RM.VESTE?'uniform float uVeste; uniform float uGrado;':'',
      'vec2 dV;',
      '#define TC(u) texture2D(tCol,min((u)+dV,uLim))',      // scala adattiva: ogni lettura della tela si sposta nella parte disegnata e non ne esce; l'ultima passata così la ingrandisce sulla tela della pagina col filtro lineare (a scala 1 dV vale zero e uLim 2: le letture sono quelle di prima)
      'float lum(vec3 c){ return dot(c,vec3(0.299,0.587,0.114)); }',
      'void main(){',
      '  dV=vUv*uS-vUv;',
      '  vec3 c, nA, nB, nC, nD;',
      '  if(scala>1.01){ vec2 o=px*scala*0.25, u=px*scala; nA=texture2D(tCol,vUv+vec2(u.x,0.0)).rgb; nB=texture2D(tCol,vUv-vec2(u.x,0.0)).rgb; nC=texture2D(tCol,vUv+vec2(0.0,u.y)).rgb; nD=texture2D(tCol,vUv-vec2(0.0,u.y)).rgb;',                                                     // tela più grande dello schermo («alta qualità»): ogni pixel è la media di quattro letture bilineari, al posto dell'FXAA
      '    c=0.25*(texture2D(tCol,vUv-o).rgb+texture2D(tCol,vUv+vec2(o.x,-o.y)).rgb+texture2D(tCol,vUv+vec2(-o.x,o.y)).rgb+texture2D(tCol,vUv+o).rgb); } else {',
      '  vec3 cM=texture2D(tCol,vUv).rgb;',
      '  nA=texture2D(tCol,vUv+vec2(-px.x,-px.y)).rgb; nB=texture2D(tCol,vUv+vec2(px.x,-px.y)).rgb; nC=texture2D(tCol,vUv+vec2(-px.x,px.y)).rgb; nD=texture2D(tCol,vUv+px).rgb; float lNO=lum(nA), lNE=lum(nB), lSO=lum(nC), lSE=lum(nD), lM=lum(cM);',
      '  float l0=min(lM,min(min(lNO,lNE),min(lSO,lSE))), l1=max(lM,max(max(lNO,lNE),max(lSO,lSE)));',
      '  vec2 dir=vec2(-((lNO+lNE)-(lSO+lSE)),(lNO+lSO)-(lNE+lSE));',
      '  float riduci=max((lNO+lNE+lSO+lSE)*0.03125,0.0078125);',
      '  dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+riduci),vec2(-8.0),vec2(8.0))*px;',
      '  vec3 cA=0.5*(texture2D(tCol,vUv-dir*0.16667).rgb+texture2D(tCol,vUv+dir*0.16667).rgb);',
      '  vec3 cB=cA*0.5+0.25*(texture2D(tCol,vUv-dir*0.5).rgb+texture2D(tCol,vUv+dir*0.5).rgb);',
      '  float lB=lum(cB);',
      '  c=(lB<l0||lB>l1)?cA:cB; }',
      '  '+FUOCO,
      /* 26 dicembre 2026: nitidezza adattiva (il principio è quello del «contrast adaptive sharpening»: meno dove il contrasto è già forte o vicino al bianco e al nero). La media di quattro letture e l'FXAA ammorbidiscono tutto di
         circa un pixel, e capitelli, tegole e giunti sembravano sfocati. Il risultato resta fra il minimo e il massimo dei vicini, con poco margine: niente aloni sui profili */
      '  { vec3 mnN=min(c,min(min(nA,nB),min(nC,nD))), mxN=max(c,max(max(nA,nB),max(nC,nD))); float hN=max(lum(mxN),0.001), kN='+NITIDO+'*(1.0-fuoco)*sqrt(clamp(min(lum(mnN),1.0-min(1.0,lum(mxN)))/hN,0.0,1.0)); c=clamp(c+kN*(c-0.25*(nA+nB+nC+nD)),mnN-0.02,mxN+0.02); }',
      '  if(fuoco>0.02){ vec2 r=px*fuoco*2.1*dens*scala;',                                                // la sfocatura ha la stessa larghezza sullo schermo a ogni risoluzione
      '    c=(c*2.0+texture2D(tCol,vUv+vec2(r.x,0.0)).rgb+texture2D(tCol,vUv-vec2(r.x,0.0)).rgb+texture2D(tCol,vUv+vec2(0.0,r.y)).rgb+texture2D(tCol,vUv-vec2(0.0,r.y)).rgb',
      '      +texture2D(tCol,vUv+r*0.7).rgb+texture2D(tCol,vUv-r*0.7).rgb+texture2D(tCol,vUv+vec2(r.x,-r.y)*0.7).rgb+texture2D(tCol,vUv+vec2(-r.x,r.y)*0.7).rgb)/10.0; }',
      '  float g=lum(c); c=mix(vec3(g),c,1.1);',
      RM.VESTE?'  if(uVeste>0.5){ c=clamp(c,0.0,1.0); c=mix(c,c*c*(3.0-2.0*c),uGrado); }':'',      // veste: una curva a S leggera, più contrasto nei toni medi
      '  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))))-0.5)/255.0;',      // un filo di retino (mezzo gradino degli 8 bit, fermo sullo schermo): nelle penombre (l'interno di San Pietro nell'800) le sfumature scure non fanno più scalini di colore sugli schermi OLED (25 novembre 2026)
      '  gl_FragColor=vec4(c,1.0);',
      '}'].join(NL).split('texture2D(tCol,').join('TC(').replace('#define TC(u) TC(','#define TC(u) texture2D(tCol,') });
  if(RM.VESTE){ mat.uniforms.uVeste=RM.vesteU; mat.uniforms.uGrado=RM.gradoU={value:.32}; }
  var quadro=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat); quadro.frustumCulled=false;
  var scena2=new THREE.Scene(), camera2=new THREE.OrthographicCamera(-1,1,1,-1,0,1); scena2.add(quadro);
  post={ tela:tela, mat:mat, scena:scena2, camera:camera2, attivo:true, dens:uDens,
    /* misure in pixel veri delle due tele */
    misura:function(W,H){ W=Math.round(W); H=Math.round(H); PIENA.W=W; PIENA.H=H; tela.setSize(W,H); tela2.setSize(W,H); uPx.value.set(1/W,1/H);
      if(telaAO){ var wa=Math.max(2,(W+1)>>1), ha=Math.max(2,(H+1)>>1); telaAO.setSize(wa,ha); uAoK.value.set(W/(2*wa),H/(2*ha)); } scalaUsata=-1; },      // la mezza risoluzione per eccesso: con una tela dispari l'ultimo pixel ha il suo
    ao:uAO, aoN:uNAO, larga:uLarga, telaAO:telaAO,
    /* la parte della tela in cui si disegna (scala adattiva, 28 novembre 2026): le tele restano della grandezza piena, la scena si disegna nel rettangolo in basso a sinistra
       di s volte i lati (viewport e scissor di three, che con lo scissor pulisce solo quello) e le passate leggono lì; l'ultima ingrandisce sulla tela della pagina */
    alto:function(){ return Math.max(2,Math.round(PIENA.H*uS.value.y)); },      // l'altezza in pixel della parte disegnata (si veda RM.altoDisegno)
    parte:function(s){ var W=PIENA.W, H=PIENA.H, w=s>=1?W:Math.max(2,Math.round(W*s)), h=s>=1?H:Math.max(2,Math.round(H*s)); if(w===W && h===H) s=1;
      var k=s<1?w+'x'+h:1; if(k===scalaUsata) return; scalaUsata=k; var taglia=s<1;
      [tela,tela2].forEach(function(t){ t.viewport.set(0,0,w,h); t.scissor.set(0,0,w,h); t.scissorTest=taglia; });
      uS.value.set(w/W,h/H); uMaxT.value.set(w-1,h-1); if(taglia) uLim.value.set((w-.5)/W,(h-.5)/H); else uLim.value.set(2,2);
      if(telaAO){ var WA=telaAO.width, HA=telaAO.height, wa=taglia?Math.max(2,(w+1)>>1):WA, ha=taglia?Math.max(2,(h+1)>>1):HA; telaAO.viewport.set(0,0,wa,ha); telaAO.scissor.set(0,0,wa,ha); telaAO.scissorTest=taglia;
        uAoK.value.set(w/(2*WA),h/(2*HA)); if(taglia) uLimA.value.set((wa-.5)/WA,(ha-.5)/HA); else uLimA.value.set(2,2); } },
    /* la scena e le due passate, sulla tela della pagina. Chi disegna fuori dal ciclo (i fotogrammi delle infografiche, le prove) passa di qui, a scala 1; il ciclo dà la sua (s) */
    disegna:function(sc,cam,s){
      post.parte(s>0?s:1);
      var piena=Math.max(1,tela.width/Math.max(1,renderer.domElement.width));
      uScala.value=piena*uS.value.y;      // pixel della parte disegnata per pixel dello schermo: contorni, sfocatura e riduzione dell'«alta qualità» restano della stessa larghezza sullo schermo
      if(cam.isPerspectiveCamera) RM.occhio(cam,tela.height/piena,uScala.value);      // in pixel dello schermo: la soglia dei colonnati non cambia con la tela (né con la scala adattiva: le colonne non devono cambiare forma mentre la scala si muove)
      if(cam.isPerspectiveCamera && matC.uniforms.vicino.value!==cam.near){ matC.uniforms.vicino.value=cam.near; if(matAO) matAO.uniforms.vicino.value=cam.near; }      // il piano vicino può scendere per i primi piani (800, js/scene-tappe.js): le passate leggono la profondità con quello vero
      renderer.setRenderTarget(tela); renderer.render(sc,cam);
      if(RIFL_U){ var vuole=(RM.q>=1 && RM.q<=3); if(vuole!==!!matC.defines.RIFL){ if(vuole) matC.defines.RIFL=1; else delete matC.defines.RIFL; matC.needsUpdate=true; } }      // il codice del riflesso si compila solo ai gradini che lo accendono (media, alta, massima): ai telefoni la passata resta com'era
      if(RIFL_U){ var rOn=(RM.riflU.value>.5 && cam.isPerspectiveCamera)?1:0; RIFL_U.uRifl.value=rOn;      // il riflesso vero: la camera e la direzione della corrente vicino a lei
        if(rOn){ var pe=cam.projectionMatrix.elements; RIFL_U.uPr.value.set(pe[0],pe[5],pe[8],pe[9]); RIFL_U.uCamW.value.copy(cam.matrixWorld); RIFL_U.uVista.value.copy(cam.matrixWorldInverse); RM.corrente(cam,RIFL_U.uFl.value); } }
      if(telaAO && uAO.value>0 && cam.isPerspectiveCamera){ var ty=Math.tan(cam.fov*Math.PI/360)/(cam.zoom||1); uTan.value.set(ty*cam.aspect,ty); uPxS.value=tela.height*uS.value.y/(2*ty);
        if(RM.q===1) uNAO.value=tela.width*tela.height>1.6e6?4:RM.QUALITA.aoN[1];      // «media» su uno schermo grande (1920x1080): quattro prove invece di sei, perché il gradino non costi di più dove i pixel sono più del doppio
        quadro.material=matAO; renderer.setRenderTarget(telaAO); renderer.render(scena2,camera2); }
      quadro.material=matC; renderer.setRenderTarget(tela2); renderer.render(scena2,camera2);
      quadro.material=mat; renderer.setRenderTarget(null); renderer.render(scena2,camera2);
    } };
})();
RM.post=post;
/* L'altezza, in pixel veri, del rettangolo in cui la scena si disegna in questo momento (30 novembre 2026; l'utente: «verificare il numero di pixel da lontano se è ancora corretto»).
   Serve a chi dà ai punti una grandezza in pixel (il fumo di js/vita.js e di js/eventi.js): prima usavano l'altezza della tela della pagina, ma dal 28 novembre la scena si disegna
   in una parte più piccola della tela degli effetti (scala adattiva) e poi viene ingrandita, e ai gradini «alta» e «massima» la tela degli effetti è più grande di quella della
   pagina: sul telefono, con la scala a 0,4-0,62, il fumo usciva da 1,6 a 2,5 volte più largo del dovuto; sul PC ad «alta» e «massima» un poco più stretto. */
RM.altoDisegno=function(){ return (post && post.attivo)?post.alto():renderer.domElement.height; };
/* le misure della tela della pagina e delle tele degli effetti. La densità di disegno (pixel della tela per punto) è quella della scala della qualità (DENS, più sotto)
   o, sotto la densità di base, quella del regolatore di prima (prReg); la tela della pagina si rifà solo se cambia davvero, perché rifarla la svuota */
function misura(){
  var w=contenitore.clientWidth||1, h=contenitore.clientHeight||1, cv=renderer.domElement; misW=w; misH=h;
  var pr=(DENS>PR0+.001)?limita(DENS,w,h):(prReg||renderer.getPixelRatio());
  if(Math.abs(renderer.getPixelRatio()-pr)>.001 || cv.width!==Math.floor(w*pr) || cv.height!==Math.floor(h*pr)){ renderer.setPixelRatio(pr); renderer.setSize(w,h,false); }
  camera.aspect=w/h; camera.updateProjectionMatrix();
  if(post){ post.misura(Math.max(2,Math.floor(w*pr*ALTA)),Math.max(2,Math.floor(h*pr*ALTA))); post.dens.value=pr; post.larga.value=(PR0 && pr>PR0+.001)?pr/PR0:1; }
}
window.addEventListener('resize',misura); misura();
if(window.ResizeObserver) new ResizeObserver(misura).observe(contenitore);
/* Regolatore della qualità (rifatto il 23 novembre 2026).
   Prima scattava solo sotto i 28 fotogrammi al secondo, non risaliva mai, e il suo primo gradino (spegnere gli effetti a tutto schermo) su molte schede rallentava invece
   di alleggerire, perché riaccendeva l'antialias a più campioni. Le misure dicono che il tempo di un fotogramma dipende soprattutto dal numero di pixel: quindi
   - i gradini sono, nell'ordine: la risoluzione (da quella di partenza fino a un pixel per pixel, a passi di un terzo dei pixel), poi le ombre, poi passanti e fumo (RM.leggero);
   - si scende quando la media di cinquanta fotogrammi supera i 22 millesimi (sotto i 45 al secondo); dal 24 novembre 2026, sul PC, i 18,2 (sotto i 55: il gradino «media» deve tenere i 60);
   - dopo ogni discesa si controlla se è servita: se il guadagno è sotto il 7% il freno è altrove (il processore, o un telefono in risparmio energetico, che ferma tutto
     a 30 al secondo): si rimette com'era e ci si ferma;
   - dopo sei medie di fila a pieno ritmo si prova a risalire di un gradino di risoluzione; se non regge si torna giù e non si riprova più; in tutto si risale al massimo tre volte.
   I fotogrammi in cui l'anno sta cambiando non contano: lì si ricostruisce mezza città. ?qualita=fissa lo spegne (per le prove). RM.livello = gradino corrente, 0 = tutto. */
RM.livello=0;
var PR0=renderer.getPixelRatio(), prReg=PR0, PR_MIN=PR0>1?1:.8, GRADINI=[];
(function(){ var q=PR0; while(q>PR_MIN+.01){ q=Math.round(q*.82*100)/100; if(q-PR_MIN<.2) q=PR_MIN; GRADINI.push(q); } GRADINI.push('ombre','leggero'); })();
function metti(n){                                   // porta la scena al gradino n
  var pr=PR0, ombre=true, leggero=false, k, g;
  for(k=0;k<n;k++){ g=GRADINI[k]; if(typeof g==='number') pr=g; else if(g==='ombre') ombre=false; else leggero=true; }
  if(Math.abs(prReg-pr)>.001){ prReg=pr; misura(); }
  if(sole.castShadow!==ombre){ sole.castShadow=ombre; renderer.shadowMap.needsUpdate=true; }
  RM.leggero=leggero;
  RM.livello=n;
}
var SOGLIA=(piccolo||TOCCO_Q)?.022:.0182, prova=null, buone=0, noSalita=false, salite=0, fermo=/[?&]qualita=fissa/.test(location.search), scalda=40;
function regola(media){
  if(fermo) return;
  if(prova){
    var p=prova; prova=null;
    if(p.su){ if(media>.0185){ metti(RM.livello+1); noSalita=true; scalda=20; } return; }                                      // la risalita non ha retto
    if(media>p.prima*.93 && GRADINI[RM.livello-1]!=='leggero'){ metti(RM.livello-1); fermo=true; scalda=20; return; }           // la discesa non è servita
  }
  if(media>SOGLIA){ buone=0; if(RM.livello<GRADINI.length){ prova={prima:media}; metti(RM.livello+1); scalda=20; } return; }
  if(media<.0172 && RM.livello>0 && !noSalita && typeof GRADINI[RM.livello-1]==='number'){ if(++buone>=6){ buone=0; prova={su:true}; metti(RM.livello-1); scalda=20; if(++salite>=3) noSalita=true; } }
  else buone=0;
}
/* ---- La scala della qualità (24 novembre 2026; l'utente: «miglioralo al massimo e cerca un modo smart per renderlo il più fluido possibile», «metti uno switch»).
   Cinque gradini, dal più leggero: «bassa» (i telefoni com'erano fino al 24 novembre 2026), «telefono» (la veste senza le parti care: suolo ed erba, basolato, tetti e mattoni,
   Tevere, luce e foschia, poche figure vicine; niente occlusione, niente risoluzione maggiorata, ombre a 2048), «media» (il PC di riferimento, una Radeon integrata: deve tenere
   60 fotogrammi al secondo), «alta», «massima». Nelle file di RM.QUALITA l'indice è quello di NOMI_Q: «telefono» sta in coda (indice 4), così le file a quattro gradini scritte
   dai moduli restano valide; l'ordine della scala è SCALA. Le file a quattro si completano da sole (completaQ: il valore di TEL_Q, o quello di «bassa»).
   Ogni gradino è solo una fila di numeri (RM.QUALITA): risoluzione della tela degli effetti, lato della mappa delle ombre, e quelli che i moduli aggiungono
   (le figure vicine in js/vita.js, i ciuffi d'erba, gli alberi…), letti con RM.qp(nome). Chi deve rifare qualcosa al cambio si iscrive con RM.qualita.quando(fn).
   «Automatica» (la norma; ricordata nel browser come le scelte a mano) non riconosce i modelli dal nome: misura. Sui telefoni pretende i 60 al secondo pieni (qui sotto);
   sul PC ha soglie sue (si veda «Sul PC», più sotto).
   - Misura d'avvio (24 novembre 2026, sera; l'utente: «una qualità automatica che faccia un controllo sulla capacità di ogni telefono»): la prima volta che la città è sullo
     schermo, a scena tranquilla, si contano gli intervalli fra un fotogramma e l'altro (requestAnimationFrame è agganciato allo schermo, 60 o 120 volte al secondo: non si
     misurano i millesimi sotto il tetto ma quanti fotogrammi saltano) e il lavoro del processore, per poco più di un secondo; se è lento si scende di un gradino e si riprova;
     se è pulito, di nascosto, la scena si disegna una volta in più per fotogramma, poi due (la tela si ridisegna subito dopo: non si vede), e da quanto carico in più regge
     si sceglie il gradino di partenza con la tabella COSTO (costo di ogni gradino rispetto al «telefono», misurato sul PC a 393 x 852 punti con densità 3 e alzato per prudenza):
     la scena in più costa quasi un fotogramma intero, e se ne conta metà. In tutto tre o quattro secondi.
     Il gradino trovato si ricorda (localStorage «rm-qualita-auto», con la data e la misura dello schermo) e si rimisura dopo sette giorni o su un altro schermo.
   - Poi sale di un gradino quando per due secondi e mezzo la scena è tranquilla (niente volo, nessun cambio d'anno da un secondo e mezzo, camera ferma o mossa piano)
     e negli ultimi novanta fotogrammi il ritmo è pieno (media sotto 1,05 volte il periodo di riferimento, cioè 17,5 millesimi a 60 al secondo), nessuno degli ultimi venti è lungo
     e il lavoro del processore per fotogramma sta sotto i 10,5 millesimi; il tempo della scheda grafica dalla pagina non si legge: per questo dopo ogni passo si guarda il ritmo vero, e
   - scende subito di un gradino se la media degli ultimi venti fotogrammi supera 1,09 volte il periodo (18,2 millesimi) e almeno quattro sono lunghi: è un «ritorno»; dopo il primo
     non riprova per trenta secondi, dopo il secondo non sale più per tutta la visita. Sopra il gradino di partenza scende anche nei voli; sotto, solo a scena tranquilla.
   - Se rallenta dopo tre quarti di minuto senza inciampi (il telefono si scalda, entra in risparmio energetico) scende e non risale più (e il gradino più basso non si ricorda);
     se una discesa a scena tranquilla non migliora il ritmo il freno è altrove (un telefono in risparmio, fermo a 30 al secondo): si torna su e non si scende più.
   - Il periodo di riferimento è 1/60 di secondo; se nei fotogrammi in cui la città non si disegna lo schermo batte più piano di 36 volte al secondo (risparmio energetico) vale quello.
   - La risoluzione più alta (1,25 e 1,5 volte i pixel dello schermo: da lontano la città trema soprattutto per le migliaia di case di pochi pixel, e lì serve solo disegnare
     più pixel; la passata finale riduce la tela con quattro letture bilineari per pixel) vale solo a scena tranquilla: nei voli, nei cambi d'anno e negli spostamenti veloci
     la tela torna a 1, senza contarlo come ritorno. Cambiano solo le due tele intermedie, e solo ai passi. In automatica non si va oltre 2,25 pixel di tela per punto (risQ).
   Sotto «bassa» resta il regolatore di prima (risoluzione sotto 1, ombre, passanti): in automatica conta solo in «bassa», con una scelta a mano dove la tela è a 1.
   - Sul PC (25 novembre 2026). L'utente, col suo PC in «automatica (bassa)»: «Perché da pc mi va in qualità automatica (bassa) quando riesco a gestire comunque quella
     massima?», e dopo la prova: «stiamo parlando di un PC secondo me non possiamo fare gli stessi calcoli di un telefonino». La sua prova (grafica Intel integrata, finestra
     1528 x 794, densità 1,25, 60 Hz) dava bassa 59,4, telefono 58,6, media 56,9, alta 47,7, massima 39,6 al secondo (nei voli 39,1), 11 fotogrammi su 342 oltre 34 millesimi
     in «massima», il processore a 5-7 millesimi: il freno è la scheda grafica, e con la regola dei telefoni (scendere appena la media supera 18,2 millesimi) finiva in «bassa».
     Su un telefono i 60 pieni servono (calore, batteria, il dito che trascina la città); su un PC a schermo grande chi guarda preferisce il dettaglio, e 40 al secondo
     gli sembrano fluidi. PC vuol dire nessun tocco (TOCCO_Q) e uno schermo di almeno 700 punti sul lato corto (PC_Q); sui dispositivi al tocco (dal 22 dicembre 2026 non più
     i portatili col vetro sensibile: si veda TOCCO_Q) e sugli schermi piccoli resta tutto come sopra. Sul PC:
     · sale di un gradino se, a scena tranquilla, nei novanta fotogrammi il gradino attuale tiene almeno 42 al secondo (23,8 millesimi), con al più un fotogramma da 50
       millesimi e il processore sotto i 10,5;
     · scende se due finestre di novanta fotogrammi di fila stanno sotto i 35 al secondo (28,6 millesimi; il più lungo non conta), o se uno su otto dura 50 millesimi o più.
       Fra 42 e 35 c'è l'isteresi: a 60 Hz i fotogrammi durano 16,7, 33,3 o 50 millesimi, e un gradino da 40 al secondo è metà dell'uno e metà dell'altro; la media di venti
       balla di quattro millesimi, quella di novanta di uno, e due finestre di fila tolgono il caso (in mezz'ora simulata, con venti sequenze diverse, il PC dell'utente resta
       sempre in «massima»). «Lungo», sul PC, vuol dire 50 millesimi (PC_LUNGO, 45): oltre 20 lo è metà dei fotogrammi di un gradino che va benissimo a 40;
     · un gradino da cui si è scesi non si riprova per la visita (alta.tetto): una prova sola, niente altalena fra «media» e «alta»;
     · non scende sotto «media» se non quando «media» sta sotto i 24 al secondo (PC_PAVIMENTO: una macchina davvero debole); sotto, le soglie di sopra (35 e 42);
     · la misura d'avvio parte da «media» con le stesse soglie (pulita da 42, lenta sotto i 24);
     · il gradino ricordato porta nella firma la versione della regola (PC_REGOLA): quelli trovati con la regola dei telefoni si buttano e si rimisura. Le scelte a mano restano.
     Con uno schermo che batte più piano (risparmio, periodoV) le soglie si allargano come sopra. La densità oltre «massima» (solo con più di 2 pixel per punto) vuole
     ancora i 60 pieni. Prova senza schermo: node src/prove/automatica-pc.js (anche --semi=20, e con un'altra copia del file per confrontare le decisioni).
   ?qualita=bassa|telefono|media|alta|massima fissa un gradino (per le prove, non ricordato); ?qualita=fissa spegne i regolatori e tiene il gradino di partenza.
   ?prova=qualita carica js/prova-qualita.js, che prova i gradini uno dopo l'altro e dà una tabella (RM.qualita.forza e rilascia).
   RM.regolatore.alta per le prove: stato(), passo(dt,lavoro,ora,calmo) per simulare i tempi, azzera(). */
var NOMI_Q=['bassa','media','alta','massima','telefono'];
var SCALA=[0,4,1,2,3];      // l'ordine dei gradini, dal più leggero: bassa, telefono, media, alta, massima (indici delle file)
RM.QUALITA={ ris:[1,1,1.25,1.5,1], ombra:[1536,2048,4096,4096,2048], prato:[0,1,1,1,1],
  veste:[0,1,1,1,1],      // la veste (suolo, erba, luce, acqua, tetti): 0 in «bassa», che resta com'era
  ao:[0,.75,.8,.8,0],      // peso dell'occlusione d'ambiente negli effetti a tutto schermo
  aoN:[0,6,8,12,0],      // quante prove per pixel dell'occlusione (in «media» quattro sopra 1,6 milioni di pixel)
  dens:[0,2,2,3,0] };      // tetto della densità di disegno scelto a mano (0: quella di base, 1,5 sui telefoni, 2 sul PC; mai oltre quella dello schermo). In automatica la densità sale solo dopo «massima» (DPASSI)
/* La densità di disegno (25 novembre 2026; l'iPhone dell'utente, 393 x 852 punti a densità 3, teneva 60 al secondo anche in «massima» con la tela a 589 x 1042 pixel, metà
   della definizione dello schermo). Fino a oggi la tela della pagina aveva al più 1,5 pixel per punto sui telefoni e 2 sul PC (PR0), a ogni gradino; «alta» e «massima» davano
   più pixel solo alla tela degli effetti (ris, 1,25 e 1,5 volte), che la passata finale riduce alla tela della pagina, e il browser poi la ingrandisce allo schermo.
   Ora la densità è un altro numero della scala: in automatica, dopo «massima», due passi in più, a densità 2 e alla densità piena dello schermo (al più 3), uno alla volta e
   solo dopo cinque secondi tranquilli a ritmo pieno senza un solo fotogramma lungo; scendendo sono i primi a cadere. Con la densità alta la tela degli effetti non si
   allarga più (al più 2,25 pixel per punto in tutto: a densità 2 la scena costa quanto «massima» di prima, ma lo schermo la mostra più nitida; a densità 3 si disegna
   un pixel per pixel dello schermo). Un tetto ai pixel della tela della pagina (TETTO) tiene a bada tablet e schermi grandi. Sul PC a densità 1 o 2 non cambia nulla. */
var SCALA_FISSA=!post || /[?&]densita=fissa/.test(location.search);      // ?densita=fissa: niente scala adattiva (la scena sempre a tutta la tela, e nei voli la densità che torna alla base come prima del 28 novembre 2026), per confronto
var DPR=window.devicePixelRatio||1, DPIENA=Math.min(DPR,3), DPASSI=[PR0], TETTO=4.5e6, DENS=PR0, densMano=null, densProva=null, rifai=false;      // DPASSI: le densità della scala in automatica, dalla base; densMano: scelta dalla prova («Usa questo gradino»); rifai: la tela della pagina si rifà all'inizio del fotogramma seguente, non dopo averlo disegnato (si vedrebbe vuota)
if(DPIENA>PR0+.05){ if(DPIENA>2.05 && PR0<1.95) DPASSI.push(2); DPASSI.push(DPIENA); }
function limita(d,w,h){ if(d<=PR0+.001) return d; w=w||contenitore.clientWidth||1; h=h||contenitore.clientHeight||1;      // il tetto dei pixel, mai sotto la densità di base
  return Math.max(PR0,Math.min(d,Math.floor(Math.sqrt(TETTO/(w*h))*100)/100)); }
var TEL_Q={figScena:52000};      // il «telefono» nelle file a quattro gradini dei moduli: sui telefoni le scene preparano solo le persone di «bassa» (js/scene-tappe.js) e le mostrano tutte
function completaQ(){ for(var k in RM.QUALITA){ var v=RM.QUALITA[k]; if(Array.isArray(v) && v.length<5) v[4]=(k in TEL_Q)?TEL_Q[k]:v[0]; } }
var TARDO=1.35;      // 28 novembre 2026, quinto giro: sul banco da telefono la scheda grafica nell'800 sul Foro costa da 1,5 («telefono») a 1,75 volte («massima») il 300; si conta un terzo in più, il resto lo tiene la scala adattiva
var COSTO=[.95,1,1.15,1.5,1.9];      // costo di un fotogramma per gradino, nell'ordine della scala, rispetto al «telefono»: sulla Radeon a 393 x 852 (densità 3) 0,95 / 1 / 1,05 / 1,2 / 1,35, con la scena che pesa quasi tutto il fotogramma; qui alzati per le schede che pagano soprattutto i pixel (alta 1,56 e massima 2,25 volte i pixel)
/* LATO_SCH e PC_Q: in testa al file, accanto a `piccolo` (dal 26 dicembre 2026). Il PC (25 novembre 2026): conta lo schermo, non la finestra (un portatile a 1366 x 768 ha meno di 700 punti d'altezza dentro il browser) */
var PC_SALE=1/42, PC_SCENDE=1/35, PC_PAVIMENTO=1/24, PC_LUNGO=.045, PC_N=90, PC_REGOLA='pc3';      // le soglie del PC, in secondi per fotogramma (si veda in testa al blocco); PC_LUNGO: un fotogramma da 50 millesimi a 60 Hz; PC_N: i fotogrammi guardati per scendere (tutta la finestra, più di due secondi a 40 al secondo: con venti, fra 16,7 e 33,3 millesimi mescolati, la media balla di 4 millesimi e un gradino da 39 al secondo scenderebbe per caso); PC_REGOLA: la versione della regola, nella firma del gradino ricordato
var SENZA_AO=/[?&]ao=0/.test(location.search), FIRMA='';      // ?ao=0 spegne l'occlusione d'ambiente (per le prove: le righe orizzontali dell'iPhone, 25 novembre 2026)
try{ FIRMA=[screen.width,screen.height,Math.round((window.devicePixelRatio||1)*100)].join('x')+(PC_Q?'-'+PC_REGOLA:'')+'-s5'; }catch(e){}      // -s5 (28 novembre 2026, quinto giro): i gradini ricordati prima della scala adattiva erano scelti nel 235 senza margine per i secoli tardi: si rimisura      // sul PC la firma porta la versione della regola: i gradini ricordati con la regola dei telefoni (fino al 25 novembre 2026) non valgono più
var P_DEF=PC_Q?2:(piccolo||TOCCO_Q)?1:2, qScelta=null, qUrl=(/[?&]qualita=(bassa|telefono|media|alta|massima)/.exec(location.search)||[])[1], memAuto=null;      // senza misura: «telefono» sui dispositivi al tocco e sugli schermi piccoli, «media» sul PC
var TEL_DEF=!PC_Q && (piccolo||TOCCO_Q); RM.telDef=TEL_DEF;      // RM.telDef (21 dicembre 2026): lo legge js/costruttore.js per le lastre leggere dei fori sui telefoni (PAV_LIEVE); 13 dicembre 2026 (l'utente: «da mobile la versione automatica sia impostata su telefono di default. Con la possibilità ovviamente di cambiare»): sui telefoni, e su ogni dispositivo al tocco o a schermo piccolo, l'automatica parte da «telefono» (P_DEF) e, subito dopo (lo stesso giorno: «Fai in modo che può cambiare verso l'alto (a media o alta o massima) ma mai verso il basso sotto telefono»), può salire ma NON scende mai sotto «telefono»: P_MIN qui sotto è il gradino più basso dell'automatica; «bassa» resta solo come scelta a mano col bottone «Qualità». Con questo, sui telefoni in automatica, non lavora più nemmeno il regolatore di prima (risoluzione sotto 1, ombre spente), che in automatica conta solo in «bassa»
try{ var qMem=localStorage.getItem('rm-qualita'); if(NOMI_Q.indexOf(qMem)>=0){ qScelta=qMem; var dm=+localStorage.getItem('rm-qualita-dens'); if(dm>0) densMano=dm; }
  var ma=JSON.parse(localStorage.getItem('rm-qualita-auto')||'null'), et=ma?Date.now()-ma.t:-1; if(ma && NOMI_Q.indexOf(ma.g)>=0 && ma.s===FIRMA && et>=0 && et<7*864e5) memAuto=ma; }catch(e){}
if(qUrl){ qScelta=qUrl; var dU=+((/[?&]dens=([\d.]+)/.exec(location.search)||[])[1]); densMano=dU>0?dU:null; }      // ?qualita=massima&dens=2 per le prove
/* «Alta» e «massima» che stanno in un telefono (22 dicembre 2026; dall'iPhone dell'utente, a «massima», la pagina si ricaricava da sola). Misure sul banco (393 x 852, densità 3): da «telefono» a
   «massima» la memoria della scheda grafica passava da 129 a 235 MB al picco: 72 in più di sola mappa delle ombre (4096) e 34 di tele alla densità piena, che non si vedeva, perché la scala
   adattiva disegna comunque a metà altezza e ingrandisce. Sui telefoni: ombre a 2048 (viste a grandezza vera accanto a 4096: cambia di poco solo il punto dove comincia il sole sui fusti) e densità 2 ad «alta», 2,5 a «massima» (cinque MB in più: se no i due gradini sarebbero quasi uguali). ?telmax=prima torna a prima. */
if(TEL_DEF && !/[?&]telmax=prima/.test(location.search)){ RM.QUALITA.ombra=[1536,2048,2048,2048,2048]; RM.QUALITA.dens=[0,2,2,2.5,0]; DPIENA=Math.min(DPIENA,Math.max(2.5,PR0)); DPASSI=[PR0]; if(DPIENA>PR0+.05){ if(DPIENA>2.05 && PR0<1.95) DPASSI.push(2); DPASSI.push(DPIENA); } }
/* La ricaduta (22 dicembre 2026; l'utente, da iPhone con Safari: «ogni tanto mi muovo sulla mappa e va in refresh»): quando il telefono chiude la pagina da sé, Safari la riapre da capo e
   l'automatica ripartiva dal gradino ricordato, cioè dallo stesso peso. index.html (RM_ricaduta) tiene un segno finché la pagina è davanti e lo toglie quando la si lascia: se all'apertura
   il segno c'è ancora, la pagina è stata chiusa da fuori. Sui telefoni allora si dimenticano gradino ricordato e scelta a mano e per 30 giorni l'automatica non sale sopra «telefono»; una
   scelta fatta dopo, a mano, vale. ?ricaduta=1 lo finge, ?ricaduta=0 lo spegne. */
var CADUTA=false; if(TEL_DEF && !qUrl) try{
  if(window.RM_ricaduta && RM_ricaduta.ora){ localStorage.setItem('rm-ricaduta',JSON.stringify({t:Date.now(),s:FIRMA})); localStorage.removeItem('rm-qualita'); localStorage.removeItem('rm-qualita-dens'); localStorage.removeItem('rm-qualita-auto'); qScelta=null; densMano=null; memAuto=null; }
  var rc=JSON.parse(localStorage.getItem('rm-ricaduta')||'null'); CADUTA=!!(rc && rc.s===FIRMA && Date.now()-rc.t<30*864e5) && !/[?&]ricaduta=0/.test(location.search); }catch(e){}
RM.caduta=CADUTA;
var NS=SCALA.length, ND=DPASSI.length-1, TOP=CADUTA?SCALA.indexOf(NOMI_Q.indexOf('telefono')):NS-1+ND;      // in automatica la scala continua dopo «massima» con i passi della densità: posizioni da 0 a TOP
function posDi(nome){ return SCALA.indexOf(NOMI_Q.indexOf(nome)); }
function gDi(p){ return SCALA[Math.min(p,NS-1)]; }
function dpDi(p){ return Math.max(0,p-(NS-1)); }
var P_MIN=TEL_DEF?posDi('telefono'):0;      // il gradino più basso dell'automatica: «telefono» sui telefoni, «bassa» sul PC
var p0=qScelta?posDi(qScelta):Math.max(P_MIN,memAuto?posDi(memAuto.g)+(memAuto.g==='massima'?Math.min(memAuto.d||0,ND):0):P_DEF);
var alta={p:p0, g:gDi(p0), partenza:Math.min(p0,NS-1), ritorni:0, spenta:false, calore:false, giuFermo:false, verifica:null, blocco:0, discesa:-1e9, cambio:0, salvato:true, calma:0, f:[], motivo:'', calmo:true, calmoD:true, calmoDa:0, densFerma:false, ascoltatori:[]};      // calmoD: tranquilla da più di 0,7 secondi (la densità alta torna solo allora: non si rifà la tela a ogni tocco); densFerma: dopo una discesa dalla densità alta non la si riprova più
var altaAdatta=!fermo && !qScelta, provaQ=null;      // in automatica: nessuna scelta a mano, regolatore acceso
var avvio={fatta:!altaAdatta || !!memAuto, carico:0, f:[], calma:0, primo:0, scese:0};      // la misura d'avvio: si fa una volta, se non c'è un gradino ricordato
if(qUrl) fermo=true;
RM.q=alta.g;
RM.qp=function(nome){ completaQ(); var v=RM.QUALITA[nome]; return v?v[RM.q]:undefined; };
function rigaDens(g){ return Math.max(PR0,Math.min(DPIENA,RM.QUALITA.dens[g]||0)); }
/* la densità voluta adesso: nella prova quella chiesta, a mano quella scelta o il tetto del gradino, in automatica il passo della scala (la base nei voli e nei movimenti) */
function densQ(nominale){
  if(provaQ) return densProva||PR0;
  if(qScelta) return Math.max(PR0,Math.min(DPIENA,densMano||rigaDens(alta.g)));
  if(altaAdatta && !alta.calmoD && !nominale && SCALA_FISSA) return PR0;      // 28 novembre 2026, quinto giro: nei voli e nei gesti la densità non torna più alla base rifacendo la tela; lo fa la scala adattiva (RM.scalaAdatta, capMoto), senza rifare nulla. Con ?densita=fissa resta la regola di prima
  return DPASSI[dpDi(alta.p)]||PR0; }
/* la tela degli effetti: in automatica al più 2,25 pixel per punto e 1 nei voli (come prima: con la scala adattiva lo «1 nei voli» è il tetto capMoto, la tela non si rifà); con la densità alzata anche a mano */
function risQ(nominale){ var r=RM.QUALITA.ris[alta.g], d=limita(densQ(nominale));
  if(altaAdatta) return (alta.calmo || nominale || !SCALA_FISSA)?Math.min(r,Math.max(1,2.25/d)):1;
  return d>PR0+.001?Math.min(r,Math.max(1,2.25/d)):r; }
/* rimette densità e tela al gradino: la tela della pagina al fotogramma seguente, quella degli effetti subito (non si vede). Con la scala adattiva, a un cambio di gradino
   la scala riparte dal valore che dà lo stesso numero di pixel disegnati di prima (RM.scalaAdatta.compensa): il salto non si vede */
function aggiornaMisura(){ var d=densQ(), r=risQ(), E0=limita(DENS)*ALTA;
  if(Math.abs(d-DENS)>.001){ DENS=d; ALTA=r; rifai=true; if(RM.scalaAdatta) RM.scalaAdatta.compensa(E0/(limita(DENS)*ALTA)); return true; }
  if(r!==ALTA){ ALTA=r; if(!rifai) misura(); if(RM.scalaAdatta) RM.scalaAdatta.compensa(E0/(limita(DENS)*ALTA)); return true; }
  return false; }
function nomeQ(){ return NOMI_Q[alta.g]; }
function densTesto(){ var d=limita(densQ(true)); return d>PR0+.001?(d>=Math.min(DPR,3)-.01?', piena definizione':', densità '+String(Math.round(d*100)/100).replace('.',',')):''; }
function testoQ(){ return 'Qualità · '+(provaQ?'prova ('+nomeQ()+densTesto()+')':qScelta?nomeQ()+densTesto():'automatica ('+nomeQ()+densTesto()+')'); }
function applicaQ(){
  completaQ();
  RM.q=alta.g; var L=RM.QUALITA.ombra[alta.g]; RM.pratoU=RM.pratoU||{value:1}; RM.pratoU.value=RM.QUALITA.prato[alta.g];
  var ve=RM.VESTE?RM.QUALITA.veste[alta.g]:0; if(ve!==RM.vesteU.value){ RM.vesteU.value=ve; RM.applicaLuce(RM.notte); }
  if(post){ post.ao.value=(RM.VESTE && !SENZA_AO)?RM.QUALITA.ao[alta.g]:0; post.aoN.value=RM.QUALITA.aoN[alta.g]||8; }
  if(sole.shadow.mapSize.x!==L){ sole.shadow.mapSize.set(L,L); if(sole.shadow.map){ sole.shadow.map.dispose(); sole.shadow.map=null; } renderer.shadowMap.needsUpdate=true;
    if(ombraFissa) RM.ombraFissa(ombraFissa); }      // con il riquadro fermo di una scena: stesso centro e stesso lato, rimesso sui pixel interi della mappa nuova (prima il centro restava agganciato alla grandezza di prima)
  aggiornaMisura();
  alta.ascoltatori.forEach(function(fn){ try{ fn(alta.g); }catch(e){} });
  var b=document.getElementById('btnQualita'); if(b){ b.textContent=testoQ(); b.title='Qualità della città: automatica, bassa, telefono, media, alta, massima'; }
}
function mettiAlta(p,motivo){ p=Math.max(0,Math.min((qScelta||provaQ)?NS-1+ND:TOP,p)); alta.motivo=motivo||''; alta.f.length=0; alta.calma=0; somma=0; quanti=0; if(p===alta.p) return; alta.p=p; alta.g=gDi(p); alta.cambio=oraPasso||performance.now(); alta.assesta=alta.cambio+800; alta.salvato=false; applicaQ(); }      // assesta: i fotogrammi subito dopo un cambio (mappa delle ombre rifatta, alberi ricostruiti) sono lunghi e non dicono nulla del gradino
/* periodo di riferimento: 1/60 di secondo, o quello dello schermo se, nei fotogrammi in cui la città non si disegna, batte più piano di 36 volte al secondo (risparmio energetico) */
var vuoti=[], periodoV=0;
function mediana(a){ var b=a.slice().sort(function(x,y){ return x-y; }); return b[b.length>>1]; }
function TQ(){ return periodoV>1/36?periodoV:1/60; }
/* il gradino trovato si ricorda dopo venti secondi tenuti a scena tranquilla, non se si è scesi per il calore */
function ricorda(ora){
  if(alta.salvato || !altaAdatta || provaQ || !avvio.fatta || alta.calore || !alta.calmo || ora-alta.cambio<20000) return;
  salvaSubito(); }
function salvaSubito(){ alta.salvato=true; memAuto={g:nomeQ(), d:dpDi(alta.p), t:Date.now(), s:FIRMA}; try{ localStorage.setItem('rm-qualita-auto',JSON.stringify(memAuto)); }catch(e){} }
/* la misura d'avvio (si veda sopra): tre tempi di 72 fotogrammi, ognuno dopo 0,8 secondi di calma; il carico in più lo disegna il ciclo (avvio.carico) */
function misuraAvvio(dt,lavoro,ora,calmo,T){
  var a=avvio; if(!a.primo) a.primo=ora;
  var pazienza=ora-a.primo>20000;      // dopo venti secondi senza un momento tranquillo si misura lo stesso
  if(!calmo && !pazienza){ a.f.length=0; a.calma=0; return; }
  a.calma+=dt; if(a.calma<.8) return;
  a.f.push(dt,lavoro); if(a.f.length<144) return;
  var n=a.f.length/2, s=0, l=0, lunghi=0, l50=0, mx=0, k; for(k=0;k<a.f.length;k+=2){ s+=a.f[k]; l+=a.f[k+1]; if(a.f[k]>T*1.25) lunghi++; if(a.f[k]>PC_LUNGO) l50++; if(a.f[k]>mx) mx=a.f[k]; }      // lungo: oltre 20,8 millesimi a 60 al secondo; sul PC conta anche quelli da 50 (l50)
  if(mx>.1){ s-=mx; n--; lunghi--; l50--; }      // un intoppo isolato (la memoria che si libera, un'altra app) non dice nulla del gradino
  s/=n; l/=n+(mx>.1?1:0); a.f.length=0; a.calma=0;
  var pulito=s<T*1.05 && lunghi<=n*.04 && l<T*.63, lento=s>T*1.12 || lunghi>n*.12;
  if(PC_Q){ pulito=s<suPC(T) && l50<=n*.02 && l<T*.63; lento=s>giuPC(T) || (alta.p!==P_MEDIA && l50>n*.13); }      // sul PC le soglie del PC: si parte da «media», che scende solo sotto i 24 al secondo (il pavimento)
  a.ultima={media:+(s*1000).toFixed(1), lunghi:lunghi, lavoro:+(l*1000).toFixed(1), carico:a.carico, gradino:nomeQ()};
  if(lento && s<.1 && daVelo(ora)<RODA_2){ a.carico=0; return; }      // ingresso svelto: può essere ancora il rodaggio, si rimisura
  if(a.carico===0){
    if(lento && alta.p>P_MIN && a.scese<2){ a.scese++; mettiAlta(alta.p-1,'misura'); return; }      // lento: un gradino sotto, e si riprova
    if(pulito && !a.scese){ a.carico=1; return; }
    fineAvvio(alta.p); return; }
  if(pulito && a.carico<2){ a.carico=2; return; }
  var regge=pulito?a.carico:a.carico-1, m=1+.5*regge, c0=COSTO[Math.min(alta.p,NS-1)], p=Math.min(alta.p,NS-1);      // la scena disegnata k volte in più costa quasi k fotogrammi: ne contiamo metà, per prudenza
  while(p<SCALA.length-1 && COSTO[p+1]*TARDO<=c0*m) p++;      // TARDO: la misura si fa all'apertura, di solito nel 235, quando la città pesa meno; il gradino scelto deve reggere anche i secoli tardi
  fineAvvio(p);
}
/* le soglie del PC per fotogramma, col periodo di riferimento T (più larghe se lo schermo batte più piano): sale sotto i 42 al secondo, scende sopra i 35, a «media» solo sopra i 24 */
var P_MEDIA=posDi('media');
function suPC(T){ return Math.max(PC_SALE,T*1.05); }
function giuPC(T){ return alta.p===P_MEDIA?Math.max(PC_PAVIMENTO,T*1.09):Math.max(PC_SCENDE,T*1.09); }
/* sul PC si scende solo se due finestre di novanta fotogrammi di fila, una dopo l'altra e senza sovrapporsi, sono lente: con 16,7 e 33,3 millesimi mescolati una finestra
   sola di un gradino da 39 al secondo esce lenta per caso circa una volta su mille, e in mezz'ora di finestre ce ne sono ottocento (la simulazione di src/prove/automatica-pc.js) */
function lentoPC(lento,n){
  if(n<PC_N){ alta.contaPC=PC_N-1; alta.lentiPC=0; return false; }      // la finestra si sta riempiendo (dopo un cambio, un volo, uno scorrimento): la prima si giudica appena è piena
  if(++alta.contaPC<PC_N) return false;
  alta.contaPC=0; alta.lentiPC=lento?(alta.lentiPC||0)+1:0; return alta.lentiPC>=2; }
function fineAvvio(p){ p=Math.max(P_MIN,p); avvio.fatta=true; avvio.carico=0; alta.partenza=p; avvio.esito=NOMI_Q[SCALA[p]]; mettiAlta(p,'misura'); alta.blocco=performance.now()+4000; salvaSubito(); }
/* Isteresi (25 novembre 2026; sull'iPhone il gradino andava avanti e indietro fra «alta» e «massima»): non contano i fotogrammi del secondo dopo uno scorrimento della pagina,
   un cambio di misura (la barra degli indirizzi di Safari che entra ed esce), il ritorno della scheda in primo piano, e del secondo e mezzo dopo un cambio d'anno
   (si ricostruisce mezza città); la finestra delle misure si svuota. Per scendere non basta un fotogramma lungo isolato: il più lungo dei venti non conta nella media
   e ne servono almeno quattro oltre la soglia. Dopo una discesa vera non si risale per novanta secondi (prima trenta), dopo la seconda mai più; la densità alta,
   una volta scesa, non si riprova per tutta la visita. */
var disturbo=-1e9;
['scroll','resize','orientationchange'].forEach(function(e){ window.addEventListener(e,function(){ disturbo=performance.now(); },{passive:true}); });
document.addEventListener('visibilitychange',function(){ disturbo=performance.now(); });
var oraPasso=0;      // l'ora del fotogramma che si sta giudicando (le prove simulate la danno loro): i cambi decisi qui partono da lì
function passoAlta(dt,lavoro,ora,calmo){ oraPasso=ora; try{ giudica(dt,lavoro,ora,calmo); } finally { oraPasso=0; } }
/* Durante una scena animata (RM.scenaInCorso, da js/scene-tappe.js; 25 novembre 2026, l'utente dall'iPhone sull'800: scatti e «effetto flash») la qualità sta ferma:
   la camera si muove quasi sempre, e la densità alta che cadeva a ogni volo e tornava a ogni pausa rifaceva la tela della pagina (un fotogramma lungo, e la nitidezza che cambia),
   mentre un cambio di gradino accendeva o spegneva veste, occlusione e figure e rifaceva la mappa delle ombre a un'altra misura. In scena: densità e tela come a scena
   tranquilla, nessuna salita, la misura d'avvio rimandata; si scende solo se la scena proprio non regge (media oltre 1,25 volte il periodo, almeno otto fotogrammi lunghi su venti). */
function inScena(){ return !!(RM.scenaInCorso && RM.scenaInCorso()); }
/* Il rodaggio dell'ingresso svelto (26 dicembre 2026, notte). Alzato il velo, la scheda grafica finisce per conto suo di sistemare i programmi appena ricevuti: per una dozzina di secondi (misura su una
   AMD integrata) la stessa scena, con gli stessi disegni, va a 17-21 fotogrammi al secondo invece di 37, poi torna di colpo al suo ritmo. Chi giudicava allora scendeva a «telefono» e ci restava.
   Per quindici secondi dal velo la qualità non si giudica; fino a quaranta un giudizio «lento» della misura d'avvio si rifà, salvo sotto i dieci al secondo. */
var RODA_1=15000, RODA_2=40000;
function daVelo(ora){ return !pigro ? 1e9 : pigro.dati.alzatoMs ? ora-pigro.dati.alzatoMs : 0; }
function rodaggio(ora){ return daVelo(ora)<RODA_1; }
function giudica(dt,lavoro,ora,calmo){
  var sc=inScena(); if(sc) calmo=true;
  if(calmo!==alta.calmo){ alta.calmo=calmo; alta.calmoDa=ora; if(!calmo) alta.calmoD=false; if(aggiornaMisura()) alta.f.length=0; }      // nei voli la tela degli effetti e la densità tornano alla base, a scena tranquilla risalgono
  if(calmo && !alta.calmoD && ora-alta.calmoDa>700){ alta.calmoD=true; if(aggiornaMisura()){ alta.f.length=0; alta.assesta=ora+500; } }      // la densità alta torna dopo 0,7 secondi di calma: un tocco breve non rifà la tela due volte
  if(!altaAdatta || ora<(alta.assesta||0)) return;
  if(ora-disturbo<1000 || ora-ultimoAnno<1500 || rodaggio(ora)){ alta.f.length=0; alta.calma=0; return; }
  var T=TQ(), f=alta.f, k, n, s=0, l=0; f.push(dt,lavoro); if(f.length>180) f.splice(0,2);
  if(!avvio.fatta){ if(!sc) misuraAvvio(dt,lavoro,ora,calmo,T); return; }      // in scena la misura aspetta (disegnerebbe la scena due o tre volte per fotogramma)
  if(alta.verifica && f.length>=80){ var v=alta.verifica; alta.verifica=null; for(k=0;k<f.length;k+=2) s+=f[k]; s/=f.length/2;      // una discesa a scena tranquilla che non ha migliorato il ritmo: il freno è altrove, si torna su e non si scende più
    if(s>v.prima*.93 && s>(PC_Q?giuPC(T):T*1.09)){ mettiAlta(alta.p+1,'inutile'); alta.partenza=alta.p; alta.giuFermo=true; alta.spenta=true; return; } s=0; }
  var BLOCCO_GIU=SCALA_FISSA?90000:20000;      // dopo una discesa non si risale per novanta secondi; con la scala adattiva venti (nel frattempo il ritmo lo tiene lei, e il calore non si distingue più dal peso degli anni tardi)
  var puoGiu=SCALA_FISSA?(calmo || alta.p>alta.partenza):(calmo && RM.scalaAdatta.lascia(sc?3000:2000));      // con la scala adattiva (28 novembre 2026) si scende di gradino solo a camera ferma e quando la scala è al minimo da due secondi (o il freno è il processore, che la scala non toglie): fino ad allora i 60 li tiene lei
  if(alta.p>P_MIN && !alta.giuFermo && !alta.verifica && puoGiu){      // con una verifica in corso non si scende ancora: prima si vede se la discesa è servita
    var mx=0; n=Math.min(PC_Q?PC_N:20,f.length/2); for(k=0;k<n;k++){ var fk=f[f.length-2-2*k]; s+=fk; if(fk>mx) mx=fk; if(fk>(PC_Q?PC_LUNGO:T*1.09)) l++; }
    var giu=PC_Q?lentoPC((s-mx)/(n-1)>giuPC(T) || (alta.p>P_MEDIA && l>=n*.13),n):(n>=12 && (s-mx)/(n-1)>T*1.09 && l>=4);
    if(sc) giu=n>=20 && (s-mx)/(n-1)>T*1.25 && l>=8;      // in scena: solo se proprio non regge      // sul PC: novanta fotogrammi sotto i 35 al secondo di media (a «media» sotto i 24) o, sopra «media», uno su otto da 50 millesimi o più, due volte di fila
    if(giu){      // lento davvero: media alta anche senza il fotogramma più lungo, e almeno quattro lunghi, perché un singolo inciampo (la memoria che si libera, la barra di Safari) non basti
      var tenuto=ora-alta.cambio, prima=s/n, sotto=alta.p<=alta.partenza, dalla=alta.p>NS-1;
      if(dalla){ mettiAlta(calmo?alta.p-1:NS-2,'lento'); alta.densFerma=true; alta.blocco=ora+BLOCCO_GIU; return; }      // la densità alta scende per prima e non si riprova; nei voli non è accesa: è «massima» stessa a non reggere
      mettiAlta(alta.p-1,'lento'); if(ora-alta.discesa>3000) alta.ritorni++; alta.discesa=ora; alta.blocco=ora+BLOCCO_GIU; if(alta.ritorni>=2) alta.spenta=true;      // due discese di fila (da «massima» a «media») sono un ritorno solo
      if(PC_Q) alta.tetto=Math.min(alta.tetto||1e9,alta.p+1);      // sul PC un gradino che non ha retto non si riprova per tutta la visita: una prova sola, niente altalena
      if(tenuto>45000 && SCALA_FISSA){ alta.spenta=true; alta.calore=true; alta.motivo='calore'; }      // dopo tre quarti di minuto senza inciampi: il telefono si scalda o risparmia; si scende e non si risale
      if(sotto){ alta.partenza=alta.p; alta.verifica={prima:prima}; }
      return; }
    s=0; l=0;
  }
  ricorda(ora);
  var suDens=alta.p>=NS-1;      // il passo seguente è la densità: più prudenza
  if(sc || alta.spenta || !calmo || RM.livello>0 || alta.p>=TOP || ora<alta.blocco || (!SCALA_FISSA && !RM.scalaAdatta.piena(2500)) || (suDens && (alta.densFerma || !alta.calmoD)) || (PC_Q && alta.p+1>=(alta.tetto||1e9))){ alta.calma=0; return; }      // spenta: scende ancora se serve, ma non sale più
  alta.calma+=dt; if(alta.calma<(suDens?5:2.5) || f.length<180) return;
  var lunghi=0, l50=0; n=f.length/2; for(k=0;k<f.length;k+=2){ s+=f[k]; l+=f[k+1]; if((suDens || k>=f.length-40) && f[k]>T*1.09) lunghi++; if(f[k]>PC_LUNGO) l50++; }
  if(PC_Q && !suDens){ if(s/n<suPC(T) && l/n<T*.63 && l50<=1) mettiAlta(alta.p+1,'margine'); return; }      // sul PC: almeno 42 al secondo nei novanta fotogrammi, al più uno da 50 millesimi; verso la densità valgono le soglie piene, qui sotto
  if(suDens?(s/n<T*1.03 && l/n<T*.55 && !lunghi):(s/n<T*1.05 && l/n<T*.63 && !lunghi)) mettiAlta(alta.p+1,'margine');      // verso la densità: media più bassa, meno lavoro e nessun fotogramma lungo in tutti i novanta
}
function riparti(){ alta.tetto=1e9; alta.ritorni=0; alta.spenta=false; alta.calore=false; alta.giuFermo=false; alta.verifica=null; alta.blocco=0; alta.discesa=-1e9; alta.densFerma=false; }
RM.qualita={ nomi:NOMI_Q, scala:SCALA.map(function(g){ return NOMI_Q[g]; }), gradino:function(){ return alta.g; }, nome:nomeQ, automatica:function(){ return !qScelta; },
  quando:function(fn){ alta.ascoltatori.push(fn); },
  /* scegli(nome, densità): un gradino a mano; la densità (dalla prova, «Usa questo gradino») è facoltativa, senza vale il tetto del gradino (RM.QUALITA.dens) */
  scegli:function(nome,dens){ qScelta=NOMI_Q.indexOf(nome)>=0?nome:null; densMano=(qScelta && dens>0)?dens:null;
    try{ if(qScelta) localStorage.setItem('rm-qualita',qScelta); else localStorage.removeItem('rm-qualita'); if(densMano) localStorage.setItem('rm-qualita-dens',String(densMano)); else localStorage.removeItem('rm-qualita-dens'); }catch(e){}
    altaAdatta=!fermo && !qScelta && !provaQ; riparti();
    var pa=qScelta?posDi(qScelta):Math.max(P_MIN,memAuto?posDi(memAuto.g)+(memAuto.g==='massima'?Math.min(memAuto.d||0,ND):0):P_DEF); if(!qScelta && !memAuto){ avvio.fatta=false; avvio.primo=0; avvio.scese=0; avvio.carico=0; avvio.f.length=0; }      // tornando ad «automatica» senza un gradino ricordato si rimisura
    alta.partenza=Math.min(pa,NS-1); mettiAlta(pa,'scelta'); applicaQ(); },
  /* per la prova (js/prova-qualita.js): un gradino tenuto fermo, con la sua densità (facoltativa: senza, quella di base), senza regolatori e senza ricordarlo; rilascia() torna com'era */
  forza:function(nome,dens){ if(!provaQ) provaQ={p:alta.p, adatta:altaAdatta}; altaAdatta=false; densProva=dens>0?dens:null; avvio.carico=0; prova=null; buone=0; metti(0); mettiAlta(posDi(nome),'prova'); applicaQ(); },
  rilascia:function(){ if(!provaQ) return; var q=provaQ; provaQ=null; densProva=null; altaAdatta=q.adatta; mettiAlta(q.p,'fine prova'); applicaQ(); },
  /* la densità: quella di base, i passi dell'automatica, quella piena dello schermo, quella che si userebbe con d (dopo il tetto dei pixel) */
  densita:function(){ return {base:PR0, passi:DPASSI.slice(), piena:DPIENA, schermo:DPR, tetto:TETTO, ora:renderer.getPixelRatio(), voluta:limita(densQ(true))}; },
  limita:function(d){ return limita(d); },
  /* le soglie dell'automatica in fotogrammi al secondo (per la prova: js/prova-qualita.js giudica con le stesse): sul PC sale da 42, regge da 35, «media» scende sotto 24 */
  soglie:function(){ return PC_Q?{pc:true, sale:Math.round(1/PC_SALE), regge:Math.round(1/PC_SCENDE), pavimento:Math.round(1/PC_PAVIMENTO), lungo:Math.round(PC_LUNGO*1000)}:{pc:false}; },
  rimisura:function(){ try{ localStorage.removeItem('rm-qualita-auto'); }catch(e){} memAuto=null; if(!qScelta) RM.qualita.scegli(null); },
  stato:function(){ var cv=renderer.domElement; return {gradino:nomeQ(), passoDens:dpDi(alta.p), dens:renderer.getPixelRatio(), densAdesso:limita(densQ()), densMano:densMano, tela:[cv.width,cv.height], effetti:post?[post.tela.width,post.tela.height]:null, occl:(post&&post.telaAO)?[post.telaAO.width,post.telaAO.height]:null, densFerma:alta.densFerma,
    automatica:!qScelta, prova:!!provaQ, partenza:NOMI_Q[SCALA[alta.partenza]], misura:{fatta:avvio.fatta, carico:avvio.carico, esito:avvio.esito||null, ultima:avvio.ultima||null},
    ricordato:memAuto?memAuto.g+(memAuto.d?' a densità '+String(DPASSI[Math.min(memAuto.d,ND)]).replace('.',','):''):null, periodo:+(TQ()*1000).toFixed(2), schermo:periodoV?+(periodoV*1000).toFixed(2):null, ris:ALTA, pr:renderer.getPixelRatio(), ritorni:alta.ritorni, spenta:alta.spenta, calore:alta.calore, motivo:alta.motivo, livello:RM.livello, regola:PC_Q?'PC':'telefono', tetto:(alta.tetto||1e9)<NS?NOMI_Q[SCALA[alta.tetto]]:null, scala:RM.scalaAdatta?RM.scalaAdatta.stato().s:1}; } };
/* il bottone nel menu «Strumenti» (index.html): a ogni tocco il gradino seguente, automatica → bassa → telefono → media → alta → massima → automatica */
(function(){ var b=document.getElementById('btnQualita'); if(!b) return;
  b.addEventListener('click',function(){ var i=qScelta?posDi(qScelta)+1:0; RM.qualita.scegli(i<SCALA.length?NOMI_Q[SCALA[i]]:null); }); })();
applicaQ();
/* le file dei moduli caricati dopo (js/scene-tappe.js) si completano e si riapplicano a pagina pronta */
document.addEventListener('DOMContentLoaded',function(){ applicaQ(); });
RM.regolatore={ gradini:GRADINI, regola:regola, stato:function(){ return {livello:RM.livello, pr:renderer.getPixelRatio(), ombre:sole.castShadow, leggero:!!RM.leggero, fermo:fermo, noSalita:noSalita, ris:ALTA, qualita:nomeQ()}; },
  alta:{ stato:function(){ return {gradino:nomeQ(), ris:ALTA, adatta:altaAdatta, ritorni:alta.ritorni, spenta:alta.spenta, motivo:alta.motivo, partenza:NOMI_Q[SCALA[alta.partenza]], misura:avvio.fatta, blocco:Math.max(0,Math.round(alta.blocco-performance.now()))}; }, passo:passoAlta,
    azzera:function(){ altaAdatta=!qScelta; avvio.fatta=true; avvio.carico=0; alta.partenza=P_DEF; mettiAlta(P_DEF,'azzera'); riparti(); alta.calmo=true; } } };      // per le prove
/* ---- La scala adattiva (28 novembre 2026, quinto giro della fluidità sul telefono; l'utente dall'iPhone: «Inizialmente andava a 60 FPS anche in qualità massima ora invece
   scatta soprattutto nelle scene avanzate alto medievali», «trova una soluzione… ma trovala»).
   Sui telefoni recenti il freno dei secoli tardi è la scheda grafica: a densità 3 (1179 x 2556 pixel) gli shader dei ruderi costano il doppio del 300 (sul banco da 13,7 a 30
   millesimi nell'800 sul Foro, a «massima»). Prima lo teneva solo il regolatore a gradini, che rifaceva tele e ombre a ogni passo (uno scatto), aspettava novanta secondi e risaliva.
   Ora le tele degli effetti restano della grandezza del gradino e la scena si disegna, a ogni fotogramma, in un rettangolo s volte più piccolo (RM.post.parte; l'ultima passata lo
   ingrandisce sulla tela della pagina col filtro lineare): niente da rifare, e s cambia del 3% al più per fotogramma, a scatti che l'occhio non vede.
   - Il metro: dove c'è (Edge, Chrome) il tempo della scheda grafica, con le query a tempo (EXT_disjoint_timer_query_webgl2) attorno al disegno, letto due o tre fotogrammi dopo;
     si scende sopra il 90% del periodo (15 millesimi a 60 al secondo), si sale sotto il 78% (13). Dove non c'è (Safari) il tempo fra due fotogrammi: si scende del 3% a
     fotogramma finché, degli ultimi otto, due durano più di 1,25 periodi (e almeno tre degli ultimi venti); si sale dello 0,5% a fotogramma dopo un secondo senza un fotogramma
     lungo, non per quattro secondi dopo una discesa e, per venti secondi, non oltre il punto in cui si è dovuto scendere.
   - In tutti e due i casi si scende solo se il lavoro del processore sta sotto il 62% del periodo (10,3 millesimi): se il freno è il processore, disegnare meno pixel non serve.
     Non si giudica nei fotogrammi di un cambio d'anno, dell'arrivo a pezzi (js/pagina.js) e della scrittura delle case (js/citta.js): lì il lavoro è del processore.
     E dopo una discesa senza tempo della scheda grafica si controlla, un secondo e mezzo dopo, se il ritmo è migliorato: se si è scesi di almeno il 15% e non è migliorato
     si torna dove si era e per dieci secondi non si riprova (il freno è altrove: il processore, un telefono in risparmio, Safari che aspetta la scheda grafica dentro il JavaScript).
   - Limiti: mai sopra il gradino (s = 1), mai sotto il 62% dei lati né sotto 1,5 pixel per punto (la densità del gradino «telefono»; 1 sugli schermi a densità 1), scelti
     guardando il foglio del 28 novembre (src/prove/banco-telefono/foglio-scala.png): a «massima» sul telefono il 62% dà 1,86 pixel per punto, più del gradino «telefono»;
     da vicino si perde la grana fine del terreno e gli spigoli si ammorbidiscono, all'81% quasi nulla.
   - Nei voli e nei gesti, in automatica, il tetto (capMoto) è quello che prima si otteneva rifacendo le tele (densità di base, tela degli effetti a 1): ora ci si arriva a passi.
   - Il regolatore a gradini resta, ma scende solo a camera ferma con la scala al minimo da due secondi (o col processore come freno) e sale solo con la scala piena; a ogni
     cambio la scala riparte dallo stesso numero di pixel di prima (compensa). Ferma durante la misura d'avvio, la prova della qualità e in «bassa» (lì c'è il regolatore di prima).
   ?densita=fissa la spegne (scala 1 sempre, e nei voli la densità di prima); ?tempoGpu=0 fa finta che il tempo della scheda grafica non ci sia (la regola di Safari). */
RM.scalaAdatta=(function(){
  var gl=renderer.getContext(), ext=null; try{ if(GL2 && !SCALA_FISSA && !/[?&]tempoGpu=0/.test(location.search)) ext=gl.getExtension('EXT_disjoint_timer_query_webgl2'); }catch(e){ ext=null; }
  var MIN_LATO=.62, MIN_PX=Math.min(1.5,DPR)*(PC_Q?.75:1), GIU=.97, SU_GPU=1.01, SU_RITMO=1.005, RAMPA_GIU=.96, RAMPA_SU=1.02;
  /* 28 novembre 2026, sera: il confronto fra le versioni fatto dall'utente sull'iPhone (v/confronto.html: stessa vista dell'800 a «massima») dice che lì il tempo del
     fotogramma segue i PIXEL: la versione del 25 novembre mattina, con la tela a 1,5 pixel per punto, faceva 34-35 fotogrammi al secondo; tutte le seguenti, con la tela
     a 3 pixel per punto, da 15 a 20, qualunque cosa avessero in più. Circa 9 millesimi fissi più 10 per ogni milione di pixel disegnati: per i sessanta servono 0,75
     milioni di pixel, cioè 1,5 pixel per punto, e il limite di 0,62 dei lati fermava la scala a 1,7 milioni (26 millesimi: trenta al secondo, non sessanta). Sui
     dispositivi al tocco il limite dei lati scende a 0,4 (MIN_BASSO): resta quello di 1,5 pixel per punto. Se in fondo alla discesa i sessanta non arrivano lo stesso
     (rinuncia), il limite torna 0,62 per 45 secondi, poi 2 minuti, poi 5: meglio trenta fotogrammi nitidi che trenta sfocati. ?scala=prima rimette 0,62. */
  var MIN_BASSO=(TOCCO_Q && !/[?&]scala=prima/.test(location.search))?.4:MIN_LATO, ATTESE=[45000,120000,300000];
  (function(){ var m=/[?&]minpx=([\d.]+)/.exec(location.search); if(m) MIN_PX=+m[1]; })();      // per le prove su uno schermo meno denso di un telefono: ?minpx=0.5 lascia scendere la scala fino al limite dei lati
  var Q={s:1, t:1, cap:1, gpu:0, gpuE:0, gpuOra:-1e9, ivE:1/60, lavE:0, iv:[], verifica:null, noGiu:0, fermoSu:0, alMinDa:-1, pienaDa:-1, query:[], attiva:null, giu:0, su:0, n:0, rinFino:0, rinN:0, mem:{}, memB:null, memDa:0, memAnno:-1};
  function attiva(){ return !SCALA_FISSA && !provaQ && post && post.attivo && alta.g!==0 && !(altaAdatta && !avvio.fatta); }
  function minimo(){ var E=limita(DENS)*ALTA, lato=Q.rinFino>(Q.ora||0)?MIN_LATO:MIN_BASSO; return Math.min(1,Math.max(lato,MIN_PX/Math.max(.01,E))); }
  function rinuncia(ora){ Q.rinFino=ora+ATTESE[Math.min(Q.rinN,ATTESE.length-1)]; Q.rinN++; Q.ora=ora; Q.t=Math.max(Q.t,minimo()); Q.alMinDa=-1; }
  function capMoto(){ if(!altaAdatta) return 1; var E=limita(DENS)*ALTA, d=alta.calmoD?limita(DENS):PR0, r=alta.calmo?ALTA:1; return Math.min(1,(d*r)/E); }
  var api={
    /* la scala di questo fotogramma (chiamata dal ciclo prima del disegno): s insegue min(t, tetto dei voli) a passi */
    scala:function(){ if(Q.forzata && post){ Q.s=Q.forzata; return Q.s; }      // per le prove (il foglio delle tre scale): una scala tenuta ferma
      if(!attiva()){ Q.s=1; return 1; }
      var mn=minimo(), meta=Math.max(mn,Math.min(Q.t,capMoto())); Q.cap=capMoto();
      if(Q.s>meta) Q.s=Math.max(meta,Q.s*RAMPA_GIU); else if(Q.s<meta) Q.s=Math.min(meta,Q.s*RAMPA_SU);
      if(Q.s>.999) Q.s=1; return Q.s; },
    inizio:function(){ if(!ext || Q.attiva || !attiva() || minimo()>=.999) return; var q=Q.query.length>3?null:gl.createQuery(); if(!q) return; gl.beginQuery(ext.TIME_ELAPSED_EXT,q); Q.attiva=q; },      // dove la scala non può scendere (gradino «telefono» sui telefoni, densità 1 sul PC) niente query
    fine:function(){ if(!Q.attiva) return; gl.endQuery(ext.TIME_ELAPSED_EXT); Q.query.push(Q.attiva); Q.attiva=null; },
    /* dopo il fotogramma: iv e lavoro in secondi, calmo come per il regolatore */
    passo:function(iv,lav,ora,calmo){
      while(ext && Q.query.length){ var q=Q.query[0]; if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)) break; Q.query.shift();
        var dis=gl.getParameter(ext.GPU_DISJOINT_EXT), v=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e9; gl.deleteQuery(q);
        if(!dis && v>0 && v<.25){ Q.gpu=v; Q.gpuE=Q.gpuOra>ora-500?Q.gpuE*.8+v*.2:v; Q.gpuOra=ora; } }
      if(!attiva()){ Q.t=1; Q.alMinDa=-1; Q.pienaDa=ora; Q.verifica=null; return; }
      var T=PC_Q?Math.max(PC_SALE,TQ()):TQ(); if(!(iv>0) || iv>.25){ return; }      // sul PC il periodo è quello delle sue soglie (42 al secondo: chi guarda preferisce il dettaglio, si veda «Sul PC» più sopra), sui telefoni 1/60
      Q.n++; Q.ivE=Q.ivE*.9+iv*.1; Q.lavE=Q.lavE*.9+lav*.1; Q.iv.push(iv); if(Q.iv.length>60) Q.iv.shift();
      var mn=minimo(), conGpu=ora-Q.gpuOra<300, disturbo2=ora-disturbo<500 || ora-ultimoAnno<600 || (RM.arrivoInCorso && RM.arrivoInCorso()) || (RM.caseLavoro && RM.caseLavoro()), k, lunghi20=0, lunghi60=0;
      var lunghi8=0; for(k=0;k<Q.iv.length;k++){ var x=Q.iv[k]; if(x>(PC_Q?PC_LUNGO:T*1.25)){ lunghi60++; if(k>=Q.iv.length-20) lunghi20++; if(k>=Q.iv.length-8) lunghi8++; } }      // sul PC «lungo» vuol dire 50 millesimi (PC_LUNGO), come per il regolatore
      var cpuOk=Q.lavE<TQ()*.62;
      if(Q.verifica){ var vf=Q.verifica; if(++vf.n>=90){ Q.verifica=null; if(Q.ivE>vf.iv*.95 && Q.t<vf.t*.85){ Q.t=vf.t; Q.noGiu=ora+10000; if(MIN_BASSO<MIN_LATO && vf.t<=MIN_LATO+.05) rinuncia(ora); } } }      // un secondo e mezzo dopo l'inizio della discesa, scesi di almeno il 15%, il ritmo non è migliorato: il freno non è la scheda grafica, si torna dove si era
      if(!disturbo2){
        if(conGpu){
          if(Q.gpuE>T*.9 && cpuOk){ if(Q.t>mn){ Q.t=Math.max(mn,Q.t*GIU); Q.giu++; } Q.fermoSu=ora+1500; }
          else if(Q.gpuE<T*.78 && lunghi20===0 && ora>Q.fermoSu && Q.t<1){ Q.t=Math.min(1,Q.t*SU_GPU); Q.su++; } }
        else {
          if(lunghi8>=2 && lunghi20>=3 && cpuOk && ora>Q.noGiu){ if(Q.t>mn){ var t0=Q.t; Q.t=Math.max(mn,Q.t*GIU); Q.giu++; if(!Q.verifica && (!Q.giuDa || ora-Q.giuDa>1000)){ Q.verifica={t:t0, iv:Q.ivE, n:0}; Q.tetto=t0*GIU; Q.tettoFino=ora+20000; } Q.giuDa=ora; } Q.fermoSu=ora+4000; }      // si scende finché gli ultimi otto fotogrammi ne hanno di lunghi (non i venti: si scenderebbe troppo); tetto: per venti secondi non si risale oltre il punto in cui si è dovuto scendere, così le prove all'insù (qualche fotogramma lungo ognuna) sono una ogni venti secondi
          else if(lunghi60===0 && Q.iv.length>=60 && Q.ivE<T*1.03 && ora>Q.fermoSu && Q.t<1){ Q.t=Math.min(ora<(Q.tettoFino||0)?Math.max(Q.t,Q.tetto):1,Q.t*SU_RITMO); Q.su++; } } }
      /* 22 dicembre 2026 (l'utente, dall'iPhone: «dopo che parte una scena e torno alla versione normale riprende leggermente a scattare»): durante la scena la vista è vicina e
         leggera, la scala sale, e tornando alla vista larga restava alta, perché lì il processore lavora oltre la soglia e la discesa è vietata (misura: 0,696 fermo invece di
         0,62, un quarto di pixel in più). Ora, dove il tempo della scheda grafica non c'è, si ricorda la scala trovata a ogni distanza (una casella ogni raddoppio) e tornando
         a quella distanza si riparte da lì, se è più bassa; poi sale da sé se può. A ogni cambio d'anno si dimentica. */
      if(!conGpu && RM.controlli){ var bM=Math.round(Math.log2(Math.max(1,camera.position.distanceTo(RM.controlli.target)))); if(Q.memAnno!==annoScala){ Q.mem={}; Q.memAnno=annoScala; }
        if(bM!==Q.memB){ Q.memB=bM; Q.memDa=ora; Q.memFatta=false; } else if(!Q.memFatta && ora-Q.memDa>350){ Q.memFatta=true; if(Q.mem[bM]>Q.t){ Q.tetto=Math.max(Q.tetto||0,Q.mem[bM]); Q.fermoSu=Math.min(Q.fermoSu,ora+500); } if(Q.mem[bM]<Q.t){ Q.t=Math.max(mn,Q.mem[bM]); Q.tetto=Q.t; Q.tettoFino=ora+20000; Q.fermoSu=ora+4000; Q.verifica=null; } }
        else if(!disturbo2 && ora-Q.memDa>3000) Q.mem[bM]=Q.t; }
      if(Q.t<=mn+.001){ if(Q.alMinDa<0) Q.alMinDa=ora; } else Q.alMinDa=-1;
      if(MIN_BASSO<MIN_LATO && mn<MIN_LATO-.001 && Q.alMinDa>=0 && ora-Q.alMinDa>2500 && Q.ivE>T*1.35 && !disturbo2) rinuncia(ora);      // in fondo alla discesa da due secondi e mezzo e ancora oltre 22 millesimi a fotogramma: i sessanta non arrivano, si torna al limite di prima
      if(Q.s>=.999 && Q.t>=.999 && (!conGpu || PC_Q || Q.gpuE<T*.6)){ if(Q.pienaDa<0) Q.pienaDa=ora; } else Q.pienaDa=-1;      // per salire di gradino sui telefoni, con il tempo della scheda grafica, serve anche il margine (il gradino sopra costa fino a una volta e mezza); sul PC come prima
      Q.ora=ora; },
    /* per il regolatore a gradini: si può scendere (la scala è al minimo da ms millesimi, o il freno è il processore); si può salire (scala piena da ms millesimi) */
    lascia:function(ms){ if(!attiva()) return true; return (Q.alMinDa>=0 && (Q.ora||0)-Q.alMinDa>=ms) || Q.lavE>=TQ()*.62 || minimo()>=.999; },      // minimo 1: la scala non può scendere (sul PC a densità 1), decide il regolatore come prima
    piena:function(ms){ if(!attiva()) return true; return Q.pienaDa>=0 && (Q.ora||0)-Q.pienaDa>=ms; },
    /* dopo un cambio di gradino: f = pixel per punto di prima / di adesso; la scala riparte da lì (anche il valore corrente, perché il salto non si veda) */
    compensa:function(f){ if(!attiva() || !(f>0)) return; var mn=minimo(); Q.s=Math.max(mn,Math.min(1,Q.s*f)); Q.t=Math.max(mn,Math.min(1,Q.t*f)); Q.alMinDa=-1; Q.pienaDa=-1; },
    stato:function(){ return {s:+Q.s.toFixed(3), t:+Q.t.toFixed(3), cap:+Q.cap.toFixed(3), min:+minimo().toFixed(3), gpu:+(Q.gpu*1000).toFixed(2), gpuE:+(Q.gpuE*1000).toFixed(2), metro:ext?'scheda grafica':'ritmo', attiva:attiva(), giu:Q.giu, su:Q.su, lav:+(Q.lavE*1000).toFixed(1), px:+(limita(DENS)*ALTA*Q.s).toFixed(2)}; },
    forza:function(s){ Q.forzata=s>0?Math.max(.3,Math.min(1,s)):null; },      // per le prove: forza(0,7) tiene la scala a 0,7; forza() la rilascia
    fissa:SCALA_FISSA };
  return api;
})();
/* ---------- riquadri: le maglie a istanze divise per zona (27 novembre 2026, passaggio di fluidità) ----------
   Case, rovine, alberi, cumuli, campate degli acquedotti e le altre maglie a istanze grandi avevano frustumCulled=false: si disegnavano intere anche quando la camera
   ne guardava un angolo (misura: da vicino all'isola Tiberina, nell'800, 2,1 milioni di triangoli disegnati, 0,23 nell'inquadratura). Qui, senza toccare chi le scrive,
   ogni maglia così (ferma, opaca, grande) ha accanto fino a 5 x 5 copie per zona, che condividono geometria e materiale e portano solo le loro istanze, con una sfera
   che le contiene tutte: three le scarta da sé fuori dall'inquadratura e fuori dal riquadro delle ombre. Prima di ogni disegno (scene.onBeforeRender): se la maglia è
   cambiata da poco (un cambio d'anno, una figura che cammina) si disegna l'originale, come prima; se è ferma da dieci disegni le copie si rifanno una volta e, quando
   l'inquadratura vede meno del 60% dei suoi triangoli, si disegnano le copie al posto dell'originale (che resta visibile fuori dal disegno: raggi, conteggi, scrittori).
   Cambia solo l'ordine in cui le istanze arrivano alla scheda grafica. ?riquadri=0 lo spegne (per le prove). */
/* Sui dispositivi al tocco (28 novembre 2026, settimo giro): sull'iPhone dell'utente il costo segue il numero dei disegni, non i triangoli (0,4 milioni non lo frenano): al più
   3 x 3 copie, e un disegno in più vale quanto 60.000 triangoli (TOCCO_R); ?riquadri=pc rimette le copie del PC anche lì. */
RM.riquadri=(function(){
  var SPENTO=/[?&]riquadri=0/.test(location.search), TOCCO_R=TOCCO_Q && !/[?&]riquadri=pc/.test(location.search), N=TOCCO_R?3:5, QUIETE=10, SOGLIA=.6, DISEGNO=TOCCO_R?60000:8000, giro=0, cand=[], visti=new WeakSet(), fr=new THREE.Frustum(), pm=new THREE.Matrix4(), sf=new THREE.Sphere(), conta={copie:0,usate:0};      // DISEGNO: un disegno in più costa quanto circa 8.000 triangoli (misura del 27 novembre: 0,02-0,03 ms di lavoro di three per disegno, 9 ms per 2 milioni di triangoli)
  function adatta(o){ if(!o.isInstancedMesh || o.frustumCulled!==false || o.parent!==scene || visti.has(o)) return false; visti.add(o);
    var m=o.material, g=o.geometry; if(!m || Array.isArray(m) || m.transparent || !g || o.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender) return false;
    if(o.userData.gruppo==='vita' || o.userData.copiaDi) return false;      // la gente, gli animali e le barche si muovono (e lo shader delle figure sposta i vertici fuori dalla loro forma): restano come sono
    var n=g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0);
    return o.instanceMatrix.count>=32 && n/3*o.instanceMatrix.count>=20000; }
  function cerca(){ for(var i=0;i<scene.children.length;i++){ var o=scene.children[i]; if(adatta(o)) cand.push({o:o, firma:'', fermo:0, fatta:'', copie:[], tri:[]}); } }
  /* la sfera della geometria, calcolata ogni volta dai vertici (quella di three può essere vecchia, di prima che la geometria fosse riempita) */
  function sferaGeo(g){ var p=g.attributes.position, s=new THREE.Sphere(); if(!p || !p.count) return s; var b=new THREE.Box3().setFromBufferAttribute(p), v=new THREE.Vector3(), r2=0, i;
    b.getCenter(s.center); for(i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); r2=Math.max(r2,s.center.distanceToSquared(v)); } s.radius=Math.sqrt(r2); return s; }
  function firma(o){ var s=o.count+'|'+o.instanceMatrix.version+'|'+(o.instanceColor?o.instanceColor.version:'-')+'|'+o.geometry.id, a=o.geometry.attributes, k;
    for(k in a) if(a[k].isInstancedBufferAttribute) s+='|'+a[k].version; return s; }
  /* le copie per zona: le istanze vive si contano per cella di una griglia 5 x 5 sul loro riquadro, in ordine; ogni cella ha la sua geometria (stessi attributi, istanze sue) */
  function rifai(c){ var o=c.o, g=o.geometry, n=o.count, M=o.instanceMatrix.array, i, k;
    var gs=sferaGeo(g), gc=gs.center, gr=gs.radius;
    var X=new Float32Array(n), Z=new Float32Array(n), Y=new Float32Array(n), R=new Float32Array(n), x0=1e9, x1=-1e9, z0=1e9, z1=-1e9;
    for(i=0;i<n;i++){ var e=i*16, sx=M[e]*M[e]+M[e+1]*M[e+1]+M[e+2]*M[e+2], sy=M[e+4]*M[e+4]+M[e+5]*M[e+5]+M[e+6]*M[e+6], sz=M[e+8]*M[e+8]+M[e+9]*M[e+9]+M[e+10]*M[e+10];
      X[i]=M[e]*gc.x+M[e+4]*gc.y+M[e+8]*gc.z+M[e+12]; Y[i]=M[e+1]*gc.x+M[e+5]*gc.y+M[e+9]*gc.z+M[e+13]; Z[i]=M[e+2]*gc.x+M[e+6]*gc.y+M[e+10]*gc.z+M[e+14];
      R[i]=gr*Math.sqrt(Math.max(sx,sy,sz)); if(R[i]<=0) continue; if(X[i]<x0) x0=X[i]; if(X[i]>x1) x1=X[i]; if(Z[i]<z0) z0=Z[i]; if(Z[i]>z1) z1=Z[i]; }
    var cel=new Int16Array(n), quanti=new Int32Array(N*N), dx=(x1-x0)/N||1, dz=(z1-z0)/N||1;
    for(i=0;i<n;i++){ if(R[i]<=0){ cel[i]=-1; continue; } k=Math.min(N-1,Math.floor((X[i]-x0)/dx))+N*Math.min(N-1,Math.floor((Z[i]-z0)/dz)); cel[i]=k; quanti[k]++; }
    var ist=[], a=g.attributes, nome; for(nome in a) if(a[nome].isInstancedBufferAttribute) ist.push(nome);
    var tri=(g.index?g.index.count:a.position.count)/3;
    for(k=0;k<N*N;k++){ var q=c.copie[k];
      if(!quanti[k]){ if(q){ q.count=0; q.visible=false; } continue; }
      if(!q || q.instanceMatrix.count<quanti[k] || q.userData.geoDi!==g.id || q.userData.ist!==ist.join(',')){      // una copia nuova (o più grande, o di una geometria cambiata)
        if(q){ scene.remove(q); var gv=q.geometry; gv.index=null; for(nome in gv.attributes) if(!gv.attributes[nome].isInstancedBufferAttribute) delete gv.attributes[nome]; gv.dispose(); q.dispose(); }      // si liberano solo le istanze della copia: posizioni, normali e indici sono dell'originale e restano
        var cap=Math.max(quanti[k],q?(q.instanceMatrix.count<quanti[k]?Math.ceil(q.instanceMatrix.count*1.3):q.instanceMatrix.count):0), gq=new THREE.BufferGeometry(); gq.index=g.index; for(nome in a) if(!a[nome].isInstancedBufferAttribute) gq.setAttribute(nome,a[nome]);      // la capienza cresce solo se manca posto: prima cresceva di 1,3 volte a ogni cambio di geometria dell'originale, cioè a ogni cambio d'anno (riserva 1244)
        ist.forEach(function(s){ gq.setAttribute(s,new THREE.InstancedBufferAttribute(new Float32Array(cap*a[s].itemSize),a[s].itemSize)); });
        gq.groups=g.groups; gq.drawRange=g.drawRange; gq.boundingSphere=new THREE.Sphere();
        q=new THREE.InstancedMesh(gq,o.material,cap); if(o.instanceColor) q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3);
        q.userData={gruppo:o.userData.gruppo, copiaDi:o, geoDi:g.id, ist:ist.join(',')}; q.matrixAutoUpdate=false; q.frustumCulled=true; visti.add(q); scene.add(q); c.copie[k]=q; conta.copie++; }      // three dà frustumCulled=false a ogni InstancedMesh: qui serve vero
      q.count=0; }
    var cs=[], ch=[];
    for(k=0;k<N*N;k++){ cs[k]=[1e9,-1e9,1e9,-1e9,1e9,-1e9]; ch[k]=0; }
    var C=o.instanceColor?o.instanceColor.array:null;
    for(i=0;i<n;i++){ k=cel[i]; if(k<0) continue; var q2=c.copie[k], j=q2.count++, d=q2.instanceMatrix.array, s, t;
      for(t=0;t<16;t++) d[j*16+t]=M[i*16+t];
      if(C) for(t=0;t<3;t++) q2.instanceColor.array[j*3+t]=C[i*3+t];
      for(s=0;s<ist.length;s++){ var src=a[ist[s]], dst=q2.geometry.attributes[ist[s]], w=src.itemSize; for(t=0;t<w;t++) dst.array[j*w+t]=src.array[i*w+t]; }
      var b=cs[k]; if(X[i]-R[i]<b[0]) b[0]=X[i]-R[i]; if(X[i]+R[i]>b[1]) b[1]=X[i]+R[i]; if(Y[i]-R[i]<b[2]) b[2]=Y[i]-R[i]; if(Y[i]+R[i]>b[3]) b[3]=Y[i]+R[i]; if(Z[i]-R[i]<b[4]) b[4]=Z[i]-R[i]; if(Z[i]+R[i]>b[5]) b[5]=Z[i]+R[i]; }
    var CX=new Float64Array(N*N), CY=new Float64Array(N*N), CZ=new Float64Array(N*N), RR=new Float64Array(N*N);
    for(k=0;k<N*N;k++){ var b2=cs[k]; CX[k]=(b2[0]+b2[1])/2; CY[k]=(b2[2]+b2[3])/2; CZ[k]=(b2[4]+b2[5])/2; }
    for(i=0;i<n;i++){ k=cel[i]; if(k<0) continue; var dd=Math.sqrt((X[i]-CX[k])*(X[i]-CX[k])+(Y[i]-CY[k])*(Y[i]-CY[k])+(Z[i]-CZ[k])*(Z[i]-CZ[k]))+R[i]; if(dd>RR[k]) RR[k]=dd; }
    for(k=0;k<N*N;k++){ var q3=c.copie[k]; if(!q3 || !q3.count) continue;
      q3.geometry.boundingSphere.center.set(CX[k],CY[k],CZ[k]); q3.geometry.boundingSphere.radius=RR[k]*1.001+.01; ch[k]=q3.count*tri;
      q3.instanceMatrix.needsUpdate=true; if(q3.instanceColor) q3.instanceColor.needsUpdate=true; ist.forEach(function(s){ q3.geometry.attributes[s].needsUpdate=true; }); }
    c.tri=ch; c.fatta=c.firma; }
  var vecchio=scene.onBeforeRender, salvati=[], camPrima=null, pmPrima=new THREE.Matrix4();
  scene.onBeforeRender=function(r,s,camera){
    if(vecchio) vecchio.apply(this,arguments);
    if(SPENTO || preparando) return;      // nel disegno di prova di RM.prepara le copie restano nascoste (28 novembre 2026: prima la scelta si rifaceva anche lì, due millesimi a 4x per niente)
    if((giro++)%120===0) cerca();
    pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse); conta.usate=0;
    var stessa=camera===camPrima && pm.equals(pmPrima); if(!stessa){ fr.setFromProjectionMatrix(pm); pmPrima.copy(pm); camPrima=camera; }      // camera ferma: le scelte di prima valgono ancora (per le maglie che non sono cambiate)
    var t0=performance.now();      // le copie si rifanno al più per due millesimi a disegno: all'arrivo di una tappa le maglie cambiate sono decine, e quelle che aspettano si disegnano intere come prima
    for(var i=0;i<cand.length;i++){ var c=cand[i], o=c.o, f=firma(o), k, q, usa=false;
      if(f!==c.firma){ c.firma=f; c.fermo=0; } else c.fermo++;
      if(o.visible && o.parent===scene && c.fermo>=QUIETE && o.count>0 && (c.fatta===c.firma || performance.now()-t0<2)){
        if(c.fatta!==c.firma){ rifai(c); c.scelta=null; }
        if(stessa && c.scelta===c.fatta) usa=c.usa;
        else { c.scelta=c.fatta;
          if(c.swF!==c.fatta || !c.swM.equals(o.matrix)){ c.swF=c.fatta; c.swM=(c.swM||new THREE.Matrix4()).copy(o.matrix); c.sw=[];      // le sfere delle copie nel mondo, rifatte solo quando cambiano le copie o la maglia (28 novembre 2026: prima a ogni fotogramma in cui la camera si muoveva, un migliaio di matrici per fotogramma)
            for(k=0;k<c.copie.length;k++){ q=c.copie[k]; if(!q || !q.count){ c.sw[k]=null; continue; } q.matrix.copy(o.matrix); q.updateMatrixWorld(); c.sw[k]=new THREE.Sphere().copy(q.geometry.boundingSphere).applyMatrix4(q.matrixWorld); } }
          var tot=0, dentro=0, nd=0; for(k=0;k<c.copie.length;k++){ if(!c.sw[k]) continue; tot+=c.tri[k]; if(fr.intersectsSphere(c.sw[k])){ dentro+=c.tri[k]; nd++; } }
        var vero=o.count*(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3; usa=tot===0 || dentro<vero*SOGLIA && (nd-1)*DISEGNO<vero-dentro; c.quota=vero?dentro/vero:0; } }      // 26 dicembre 2026: il conto si fa su ciò che la maglia intera disegna davvero, comprese le istanze spente (scala zero): prima, con tutte le istanze spente (gli spezzoni degli acquedotti nel 300), si disegnava l'originale intero, 191.000 triangoli a vuoto
           // conviene solo se i triangoli risparmiati pagano i disegni in più
      else c.scelta=null;      // non scelta adesso: alla prossima volta si rifà il conto
      c.usa=usa;
      for(k=0;k<c.copie.length;k++){ q=c.copie[k]; if(!q) continue; q.visible=usa && q.count>0;
        if(usa){ q.material=o.material; q.customDepthMaterial=o.customDepthMaterial; q.customDistanceMaterial=o.customDistanceMaterial; q.castShadow=o.castShadow; q.receiveShadow=o.receiveShadow; q.renderOrder=o.renderOrder; if(!q.matrix.equals(o.matrix)){ q.matrix.copy(o.matrix); q.updateMatrixWorld(); } } }
      if(usa){ o.visible=false; salvati.push(o); conta.usate++; } }
  };
  var vecchioDopo=scene.onAfterRender;
  scene.onAfterRender=function(){ for(var i=0;i<salvati.length;i++) salvati[i].visible=true; salvati.length=0; if(vecchioDopo) vecchioDopo.apply(this,arguments); };
  /* lascia(o): la maglia o esce dalla città (una scena delle tappe lasciata andare, js/scene-tappe.js): via le sue copie, come quando si rifanno più grandi (11 dicembre 2026, notte) */
  function lascia(o){ togliDalleFile(o); for(var i=cand.length-1;i>=0;i--){ if(cand[i].o!==o) continue; cand[i].copie.forEach(function(q){ if(!q) return; scene.remove(q); var gv=q.geometry, nome; gv.index=null; for(nome in gv.attributes) if(!gv.attributes[nome].isInstancedBufferAttribute) delete gv.attributes[nome]; gv.dispose(); q.dispose(); }); cand.splice(i,1); } visti.delete(o); }
  return { lascia:lascia, copie:function(o){ for(var i=0;i<cand.length;i++) if(cand[i].o===o) return cand[i].copie; return []; }, stato:function(){ return {maglie:cand.length, copie:conta.copie, usate:conta.usate, spento:SPENTO}; }, spegni:function(si){ SPENTO=!!si; if(si) cand.forEach(function(c){ c.copie.forEach(function(q){ if(q) q.visible=false; }); }); },
    /* spegni(true): per le prove prima e dopo nella stessa pagina */
    maglie:function(){ return cand.map(function(c){ return {gruppo:c.o.userData.gruppo, istanze:c.o.count, fermo:c.fermo, usa:!!c.usa, quota:c.quota, vis:c.o.visible, copie:c.copie.filter(function(q){ return q&&q.count; }).length}; }); } };
})();
/* ---------- la selva: il verde a istanze a tre livelli (27 dicembre 2026; l'utente: «la città Romana va molto più fluida di quella dell'800») ----------
   Nell'800 più di un terzo dei triangoli era verde: migliaia di alberi disegnati interi anche a un chilometro. Lo shader delle foglie (RM.foglie in js/monumenti.js) da lontano tiene già solo una parte
   dei ciuffi, più larghi, ma i vertici degli altri si calcolavano lo stesso. Qui ogni pianta va, secondo la distanza, in una di tre maglie: tutti i ciuffi, quelli che restano a mezza distanza, quelli che
   restano da lontano. La regola è la stessa dello shader (fract di lfC sotto lfQ), dunque i ciuffi disegnati sono gli stessi. Le piante
   fuori dall'inquadratura non si disegnano. L'ombra la fa sempre la maglia intera (o le sue copie per zona), che si vede solo mentre si disegna la mappa delle ombre. Solo sui computer: sui dispositivi al
   tocco il costo segue i disegni, e qui ce n'è qualcuno in più. RM.fluido.selva=false lo spegne a pagina aperta (per le prove). */
RM.selva=(function(){
  var L=[], ombra=[], pm=new THREE.Matrix4(), fr=new THREE.Frustum(), LIV=[1,.66,.31], fatto=false, giro=0;
  function smorza(x){ x=Math.max(0,Math.min(1,(x-.004)/.012)); return .3+.7*x*x*(3-2*x); }
  /* la geometria di un livello: i triangoli del fusto e i ciuffi con la sorte sotto q, coi vertici uguali scritti una volta sola */
  function livello(g,q){ var a=g.attributes, K=a.lfC.array, A=a.lfA.array, I=g.index, n=I?I.count:a.position.count, nomi=['position','normal','color','uv','lfC','lfA'], fuori={}, idx=[], visti={}, m=0, i, k, s;
    nomi.forEach(function(s){ fuori[s]=[]; });
    for(i=0;i<n;i+=3){ var v0=I?I.getX(i):i; if(A[v0*2]*A[v0*2]+A[v0*2+1]*A[v0*2+1]>=.0001){ var f=K[v0*3]*127.1+K[v0*3+1]*311.7+K[v0*3+2]*74.7; f-=Math.floor(f); if(f>q+.004&&f<.9995) continue; }
      for(var kk=i;kk<i+3;kk++){ k=I?I.getX(kk):kk; var ch=''; nomi.forEach(function(s){ var w=a[s].itemSize, v=a[s].array, j; for(j=0;j<w;j++) ch+=v[k*w+j]+','; });
        if(visti[ch]===undefined){ visti[ch]=m++; nomi.forEach(function(s){ var w=a[s].itemSize, v=a[s].array, j; for(j=0;j<w;j++) fuori[s].push(v[k*w+j]); }); } idx.push(visti[ch]); } }
    var o=new THREE.BufferGeometry(); nomi.forEach(function(s){ o.setAttribute(s,new THREE.Float32BufferAttribute(fuori[s],a[s].itemSize)); }); o.setIndex(idx); return o; }
  function forma(e){ var g=e.m.geometry, a=g.attributes, i; if(e.liv) e.liv.forEach(function(d){ d.geometry.dispose(); }); e.geo=g; e.versione=-1; if(!a.lfC){ e.nulla=true; if(e.liv) e.liv.forEach(function(d){ d.visible=false; }); return; } e.nulla=false;
    var P=a.position.array, K=a.lfC.array, A=a.lfA.array, am=0, r=0, y0=1e9, y1=-1e9; for(i=0;i<a.position.count;i++){ var l=Math.hypot(A[i*2],A[i*2+1]); am=Math.max(am,l); y0=Math.min(y0,P[i*3+1]); y1=Math.max(y1,P[i*3+1]); }
    e.cy=(y0+y1)/2; for(i=0;i<a.position.count;i++) r=Math.max(r,Math.hypot(K[i*3],K[i*3+1]-e.cy,K[i*3+2])+1.83*Math.hypot(A[i*2],A[i*2+1])); e.r=r; e.am=am;
    var geo=LIV.map(function(q){ return livello(g,q); });
    if(!e.liv) e.liv=geo.map(function(q){ var d=new THREE.InstancedMesh(q,e.m.material,e.m.instanceMatrix.count); d.instanceMatrix.setUsage(THREE.DynamicDrawUsage); d.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(e.m.instanceMatrix.count*3).fill(1),3); d.instanceColor.setUsage(THREE.DynamicDrawUsage);
      d.castShadow=false; d.receiveShadow=true; d.frustumCulled=false; d.matrixAutoUpdate=false; d.renderOrder=e.m.renderOrder; d.visible=false; d.count=0; d.userData={gruppo:e.m.userData.gruppo,copiaDi:e.m}; scene.add(d); return d; });
    else e.liv.forEach(function(d,k){ d.geometry=geo[k]; }); }
  /* le istanze vive: centro, raggio e misura, rilette solo quando la maglia cambia */
  function leggi(e){ var M=e.m.instanceMatrix.array, n=e.m.count, i, j=0; if(!e.X||e.X.length<n*5) e.X=new Float32Array(Math.max(1,n)*5), e.I=new Int32Array(Math.max(1,n));
    for(i=0;i<n;i++){ var k=i*16, sx=Math.hypot(M[k],M[k+1],M[k+2]), sy=Math.hypot(M[k+4],M[k+5],M[k+6]), sz=Math.hypot(M[k+8],M[k+9],M[k+10]), s=Math.max(sx,sy,sz); if(s<1e-5) continue;
      e.X[j*5]=M[k+4]*e.cy+M[k+12]; e.X[j*5+1]=M[k+5]*e.cy+M[k+13]; e.X[j*5+2]=M[k+6]*e.cy+M[k+14]; e.X[j*5+3]=e.r*s; e.X[j*5+4]=sy; e.I[j++]=i; }
    e.n=j; e.versione=e.m.instanceMatrix.version; e.quante=n; e.tinte=e.m.instanceColor?e.m.instanceColor.version:0; }
  function dividi(e,camera){ var X=e.X, M=e.m.instanceMatrix.array, C=e.m.instanceColor?e.m.instanceColor.array:null, p=fr.planes, V=camera.matrixWorldInverse.elements, p11=camera.projectionMatrix.elements[5], c=[0,0,0], i, q, k, t;
    for(i=0;i<e.n;i++){ var x=X[i*5], y=X[i*5+1], z=X[i*5+2], r=X[i*5+3], dentro=true, dz=-(V[2]*x+V[6]*y+V[10]*z+V[14]), g=r+MARG+Math.max(0,dz)*.035; for(q=0;q<6;q++){ var w=p[q]; if(w.normal.x*x+w.normal.y*y+w.normal.z*z+w.constant<-g){ dentro=false; break; } } if(!dentro) continue;
      var zv=dz*.95-r-MARG, lf=zv>.01?smorza(e.am*X[i*5+4]*p11/zv):1; k=lf>LIV[1]?0:lf>LIV[2]?1:2;
      var d=e.liv[k], D=d.instanceMatrix.array, j=c[k]++, s=e.I[i]*16; for(t=0;t<16;t++) D[j*16+t]=M[s+t]; if(C){ D=d.instanceColor.array; s=e.I[i]*3; D[j*3]=C[s]; D[j*3+1]=C[s+1]; D[j*3+2]=C[s+2]; } }
    for(k=0;k<3;k++){ var o=e.liv[k]; o.count=c[k]; if(!c[k]) continue; o.instanceMatrix.updateRange.offset=0; o.instanceMatrix.updateRange.count=c[k]*16; o.instanceMatrix.needsUpdate=true; o.instanceColor.updateRange.offset=0; o.instanceColor.updateRange.count=c[k]*3; o.instanceColor.needsUpdate=true; } }
  var MARG=1.2, posP=new THREE.Vector3(1e9,0,0), quP=new THREE.Quaternion(), proP=0, posC=new THREE.Vector3(), quC=new THREE.Quaternion(), scC=new THREE.Vector3(), scatto=0;      // le liste si rifanno quando la camera si è spostata di 12 m o girata di due gradi; il margine copre la differenza
  function avvia(){ fatto=true; var prima=scene.onBeforeRender, dopo=scene.onAfterRender, SM=renderer.shadowMap, om=SM.render, tornano=[];
    scene.onBeforeRender=function(r,s,camera){ if(prima) prima.apply(this,arguments); ombra.length=0; tornano.length=0; var spenta=preparando||RM.fluido.selva===false||!camera.isPerspectiveCamera, i;
      if(!spenta){ camera.matrixWorld.decompose(posC,quC,scC); if(posC.distanceTo(posP)>MARG*.95||Math.abs(quC.dot(quP))<.99985||proP!==camera.projectionMatrix.elements[5]*1000+camera.projectionMatrix.elements[0]){ posP.copy(posC); quP.copy(quC); proP=camera.projectionMatrix.elements[5]*1000+camera.projectionMatrix.elements[0]; scatto++; pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse); fr.setFromProjectionMatrix(pm); } }
      for(i=0;i<L.length;i++){ var e=L[i], m=e.m, cp=RM.riquadri.copie(m), usate=cp.filter(function(q){ return q&&q.visible; }), vive=!spenta&&m.count>0&&(m.visible||usate.length>0);
        if(vive&&e.geo!==m.geometry) forma(e); if(!e.liv) continue; if(!vive||e.nulla){ e.liv.forEach(function(d){ d.visible=false; }); continue; }
        var nuove=e.versione!==m.instanceMatrix.version||e.quante!==m.count||(m.instanceColor&&e.tinte!==m.instanceColor.version); if(nuove) leggi(e); if(nuove||e.scatto!==scatto){ e.scatto=scatto; dividi(e,camera); }
        if(m.visible){ ombra.push(m); tornano.push(m); m.visible=false; } usate.forEach(function(q){ ombra.push(q); q.visible=false; });
        e.liv.forEach(function(d){ d.material=m.material; d.visible=d.count>0; }); } };
    SM.render=function(){ if(!ombra.length||(!SM.needsUpdate&&!SM.autoUpdate)) return om.apply(this,arguments); var i; for(i=0;i<ombra.length;i++) ombra[i].visible=true; try{ return om.apply(this,arguments); } finally{ for(i=0;i<ombra.length;i++) ombra[i].visible=false; } };
    scene.onAfterRender=function(){ for(var i=0;i<tornano.length;i++) tornano[i].visible=true; tornano.length=0; ombra.length=0; if(dopo) dopo.apply(this,arguments); }; }
  /* m: la maglia a istanze col materiale delle foglie */
  function aggiungi(m){ if(TOCCO_Q||!m) return; if(!fatto) avvia(); L.push({m:m,geo:null}); }
  return {aggiungi:aggiungi, stato:function(){ return L.map(function(e){ return {n:e.quante,livelli:e.liv?e.liv.map(function(d){ return [d.count,d.geometry.index.count/3]; }):null}; }); }};
})();
RM.livelliArcate=(function(){
  var gruppi=[], nascoste=[], aColori=[], ombre=[], attivo=false, telefono=false;
  var F=new THREE.Frustum(), veduta=new THREE.Matrix4(), proiezione=new THREE.Matrix4(), mondo=new THREE.Matrix4(), identita=new THREE.Matrix4(), scatola=new THREE.Box3();
  var piani=new Float64Array(42), cameraPrima, altezzaPrima, scatto=0;
  var proiezioneEsatta=new THREE.Matrix4(), vistaEsatta=new THREE.Matrix4(), cameraEsatta;
  var PASSO=.15, GIRO=.003, MARGINE=.03, ENTRA=.34, RESTA=.52, TETTO=2300000, byte=0;      // passo e giro fra due liste, margine fisso in unità, soglie del dettaglio in pixel
  function triangoli(g){ var n=g.index?g.index.count:g.attributes.position.count; return Math.max(0,Math.min(n-g.drawRange.start,g.drawRange.count))/3; }
  function cameraNuova(cam,altezza){
    if(cam!==cameraPrima || altezza!==altezzaPrima || !proiezione.equals(cam.projectionMatrix)) return true;
    var A=mondo.elements, B=cam.matrixWorld.elements, x=A[12]-B[12], y=A[13]-B[13], z=A[14]-B[14], q=0;
    if(x*x+y*y+z*z>PASSO*PASSO) return true;
    for(var i=0;i<11;i++){ if(i%4===3) continue; var d=A[i]-B[i]; q+=d*d; }
    return q>GIRO*GIRO;
  }
  function esatta(cam){
    if(cam===cameraEsatta && proiezioneEsatta.equals(cam.projectionMatrix) && vistaEsatta.equals(cam.matrixWorldInverse)) return;
    cameraEsatta=cam; proiezioneEsatta.copy(cam.projectionMatrix); vistaEsatta.copy(cam.matrixWorldInverse);
    F.setFromProjectionMatrix(veduta.multiplyMatrices(proiezioneEsatta,vistaEsatta));
  }
  function leggi(e){
    var m=e.m, g=m.geometry, p=g.attributes.position, n=m.count, M=m.instanceMatrix.array, b=e.limiti, s=e.stati;
    if(!b || s.length<n){
      var cap=s?s.length:0, nuovo=Math.min(m.instanceMatrix.count,Math.max(n,Math.ceil(cap*1.2)));
      if(byte+(nuovo-cap)*29>TETTO) nuovo=n;
      if(byte+(nuovo-cap)*29>TETTO) return false;
      b=e.limiti=new Float32Array(7*nuovo); s=e.stati=new Uint8Array(nuovo); byte+=(nuovo-cap)*29;
    } else s.fill(0,0,n);
    scatola.setFromBufferAttribute(p);     // la sfera di three qui può essere quella temporanea di RM.fluido.scarta
    var a=scatola.min, t=scatola.max, x=(a.x+t.x)*.5, y=(a.y+t.y)*.5, z=(a.z+t.z)*.5, hx=t.x-x, hy=t.y-y, hz=t.z-z;
    e.puo=!!e.forma && g===e.originale && p.version===0;
    var curva=telefono?.018:.02;      // include la corda del timpano, il giunto e il raggio della ghiera, anche al suo bordo esterno
    for(var i=0,j=0,k=0;i<n;i++,j+=16,k+=7){
      var a0=M[j], a1=M[j+1], a2=M[j+2], b0=M[j+4], b1=M[j+5], b2=M[j+6], c0=M[j+8], c1=M[j+9], c2=M[j+10];
      b[k]=x*a0+y*b0+z*c0+M[j+12]; b[k+1]=x*a1+y*b1+z*c1+M[j+13]; b[k+2]=x*a2+y*b2+z*c2+M[j+14];
      b[k+3]=hx*Math.abs(a0)+hy*Math.abs(b0)+hz*Math.abs(c0);
      b[k+4]=hx*Math.abs(a1)+hy*Math.abs(b1)+hz*Math.abs(c1);
      b[k+5]=hx*Math.abs(a2)+hy*Math.abs(b2)+hz*Math.abs(c2);
      if(e.puo){ var xy=Math.max(a0*a0+a1*a1+a2*a2,b0*b0+b1*b1+b2*b2), zz=c0*c0+c1*c1+c2*c2;
        b[k+6]=Math.sqrt(curva*curva*xy+.033*.033*zz); }      // curvatura e sporto della ghiera, dopo le scale effettive
    }
    e.matrici=m.instanceMatrix; e.versione=m.instanceMatrix.version; e.n=n; e.posizioni=p; e.versionePos=p.version; e.geo=g; e.scatto=-1; e.revisione++;
    return true;
  }
  function dividi(e){
    var b=e.limiti, s=e.stati, M=mondo.elements, P=proiezione.elements;
    var latoX=(1+Math.abs(P[8]))/Math.abs(P[0]), latoY=(1+Math.abs(P[9]))/Math.abs(P[5]);
    var focale=altezzaPrima*Math.abs(P[5])*.5*Math.hypot(1,latoX,latoY)*1.03;
    var x0=M[12], y0=M[13], z0=M[14], zx=M[8], zy=M[9], zz=M[10], ax=Math.abs(zx), ay=Math.abs(zy), az=Math.abs(zz);
    var vicino=0, lontano=0, cambia=false, entra=telefono?.66:ENTRA, resta=telefono?.79:RESTA;
    for(var i=0,k=0;i<e.n;i++,k+=7){
      var x=b[k], y=b[k+1], z=b[k+2], hx=b[k+3], hy=b[k+4], hz=b[k+5], dx=x-x0, dy=y-y0, dz=z-z0;
      var moto=PASSO+GIRO*(Math.abs(dx)+Math.abs(dy)+Math.abs(dz)+hx+hy+hz), prima=s[i], stato=prima&2, q;
      for(q=0;q<42;q+=7){
        if(piani[q]*x+piani[q+1]*y+piani[q+2]*z+piani[q+3]+piani[q+4]*hx+piani[q+5]*hy+piani[q+6]*hz<-moto-MARGINE) break;
      }
      if(q===42){
        var fondo=-(zx*dx+zy*dy+zz*dz)-ax*hx-ay*hy-az*hz-moto-MARGINE;
        stato=e.puo && b[k+6]*focale<(stato?resta:entra)*fondo?3:1;
        if(stato===1) vicino++; else lontano++;
      }
      if(stato!==prima){ s[i]=stato; cambia=true; }
    }
    if(cambia) e.revisione++;
    e.vicino=vicino; e.lontano=lontano; e.scatto=scatto;
  }
  function copia(e,leggera,solo,quante){
    var m=e.m, colore=m.instanceColor, q=leggera?e.remota:e.intera, g=leggera?e.leggera:e.geo;
    var prima=q?q.instanceMatrix.count:0, avevaTinta=!!(q && q.userData.capTinta), costo=colore?152:128;
    var cap=quante>prima?Math.min(e.n,Math.max(quante,Math.ceil(prima*1.2))):prima, primaPeso=prima*(avevaTinta?152:128);
    if(byte+cap*costo-primaPeso>TETTO) cap=Math.max(prima,quante);
    if(byte+cap*costo-primaPeso>TETTO) return null;
    if(!q || cap>prima || !!colore!==avevaTinta){
      if(q){ scene.remove(q); q.dispose(); }      // le geometrie sono condivise, i soli buffer della copia si rilasciano
      q=new THREE.InstancedMesh(g,m.material,cap); q.matrixAutoUpdate=false; q.frustumCulled=false; q.visible=false;
      q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      if(colore) q.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3).setUsage(THREE.DynamicDrawUsage);
      q.userData={copiaDi:m,capTinta:!!colore}; q.raycast=function(){}; scene.add(q);
      byte+=cap*costo-primaPeso;
      if(leggera) e.remota=q; else e.intera=q;
    }
    q.geometry=g; q.material=m.material; q.receiveShadow=m.receiveShadow; q.renderOrder=m.renderOrder; q.layers.mask=m.layers.mask;
    var dati=q.userData, tinta=colore?colore.version:-1;
    if(dati.revisione!==e.revisione || dati.colore!==colore || dati.tinta!==tinta || dati.solo!==solo){
      var A=q.instanceMatrix.array, M=m.instanceMatrix.array, B=colore?q.instanceColor.array:null, C=colore?colore.array:null, s=e.stati;
      var i,j=0,k,h;
      for(i=0;i<e.n;i++){
        if(!(s[i]&1) || (solo && s[i]!==solo)) continue;
        for(k=i*16,h=0;h<16;h++) A[j*16+h]=M[k+h];
        if(C){ k=i*3; h=j*3; B[h]=C[k]; B[h+1]=C[k+1]; B[h+2]=C[k+2]; }
        j++;
      }
      q.count=j; q.instanceMatrix.updateRange.count=j*16; q.instanceMatrix.needsUpdate=true;
      if(colore){ q.instanceColor.updateRange.count=j*3; q.instanceColor.needsUpdate=true; }
      dati.revisione=e.revisione; dati.colore=colore; dati.tinta=tinta; dati.solo=solo;
    }
    return q;
  }
  function copri(o){ if(!o || !o.visible) return; o.visible=false; nascoste.push(o); if(o.castShadow) ombre.push(o); }
  function avvia(){
    attivo=true; RM.fluido.arcate=true;
    var prima=scene.onBeforeRender, dopo=scene.onAfterRender, SM=renderer.shadowMap, om=SM.render;
    scene.onBeforeRender=function(r,s,cam){
      if(prima) prima.apply(this,arguments);
      if(preparando || RM.fluido.arcate===false || !cam.isPerspectiveCamera || SM.type===THREE.VSMShadowMap || (RM.vertici && !RM.vertici.spento && !RM.vertici.fatto)) return;
      var altezza=Math.max(renderer.domElement.height,RM.altoDisegno()), limite=telefono?1:4;      // sul telefono un disegno di margine per le altre maglie della scena
      esatta(cam);
      if(cameraNuova(cam,altezza)){
        cameraPrima=cam; altezzaPrima=altezza; mondo.copy(cam.matrixWorld); proiezione.copy(cam.projectionMatrix); scatto++;
        for(var f=0;f<6;f++){ var p=F.planes[f], a=p.normal, k=f*7;
          piani[k]=a.x; piani[k+1]=a.y; piani[k+2]=a.z; piani[k+3]=p.constant; piani[k+4]=Math.abs(a.x); piani[k+5]=Math.abs(a.y); piani[k+6]=Math.abs(a.z); }
      }
      for(var i=0;i<gruppi.length;i++){
        var e=gruppi[i], m=e.m, g=m.geometry, p0=g.attributes.position, cp=null, disegni=0, istanze=0, j, q;
        if(!m.count || m.parent!==scene || !m.matrixWorld.equals(identita) || !m.layers.test(cam.layers) || !m.material.visible || !p0) continue;
        if(m.visible){ if(m.frustumCulled && !F.intersectsObject(m)) continue; disegni=1; istanze=m.count; }
        else{
          cp=RM.riquadri.copie(m);
          for(j=0;j<cp.length;j++){ q=cp[j]; if(!q || !q.visible || !q.count || q.frustumCulled && !F.intersectsObject(q)) continue;
            disegni++; istanze+=q.count; }
          if(!disegni) continue;
        }
        if(e.matrici!==m.instanceMatrix || e.versione!==m.instanceMatrix.version || e.n!==m.count || e.geo!==g || e.posizioni!==p0 || e.versionePos!==p0.version){ if(!leggi(e)) continue; }
        if(e.scatto!==scatto) dividi(e);
        var n=e.vicino, l=e.lontano, divisa=n>0&&l>0&&(disegni>=2||limite>0), lontana=l>0&&(!n||divisa);
        if(lontana && !e.leggera) e.leggera=e.forma();
        var intere=lontana?n:n+l, dis=(intere?1:0)+(lontana?1:0), tri=triangoli(g);
        var costo=intere*tri+(lontana?l*triangoli(e.leggera):0), originale=istanze*tri;
        if(costo>originale || (costo===originale && dis>=disegni) || dis-disegni>limite) continue;
        var intera=intere?copia(e,false,lontana?1:0,intere):null, remota=lontana?copia(e,true,3,l):null;
        if((intere&&!intera)||(lontana&&!remota)) continue;
        limite-=Math.max(0,dis-disegni);
        if(cp){ for(j=0;j<cp.length;j++) copri(cp[j]); } else copri(m);
        if(intera){ intera.visible=true; aColori.push(intera); }
        if(remota){ remota.visible=true; aColori.push(remota); }
      }
    };
    SM.render=function(){
      if(!ombre.length || (!SM.needsUpdate && !SM.autoUpdate)) return om.apply(this,arguments);
      var i; for(i=0;i<ombre.length;i++) ombre[i].visible=true;
      try{ return om.apply(this,arguments); } finally{ for(i=0;i<ombre.length;i++) ombre[i].visible=false; }
    };
    scene.onAfterRender=function(){
      var i; for(i=0;i<aColori.length;i++) aColori[i].visible=false;
      for(i=0;i<nascoste.length;i++) nascoste[i].visible=true;
      aColori.length=nascoste.length=ombre.length=0;
      if(dopo) dopo.apply(this,arguments);
    };
  }
  return {aggiungi:function(maglie,forme,tel){
    if(!attivo) avvia(); telefono=tel;
    Object.keys(maglie).forEach(function(k){ var m=maglie[k]; gruppi.push({m:m,originale:m.geometry,forma:forme[k],revisione:0}); });
  }};
})();
/* ---------- disegni vuoti e matrici ferme (28 novembre 2026, notte; l'utente: «rendere più fluido tutto dal cell mantenendo tutto quello che abbiamo fatto») ----------
   Sul banco da telefono un fotogramma faceva da 17 a 45 disegni che non disegnano nulla: maglie a istanze con zero istanze (i pacchi delle case di un tipo che in
   quell'anno non c'è, le figure ferme) e geometrie vuote. three le prepara lo stesso (programma, uniformi, attributi: per le maglie a istanze tutti, a ogni disegno) e
   poi disegna zero triangoli. Qui, prima di ogni disegno della scena, si nascondono per quel disegno e si rimettono subito dopo: lo schermo non cambia (non avevano nulla
   da mostrare né ombre da gettare). Non durante RM.prepara, che le disegna apposta per preparare i programmi. RM.fluido.vuoti=false lo spegne a pagina aperta (per le prove). */
var preparando=false;
RM.fluido={vuoti:true, istanze:true, matrici:true, comune:true};      // gli interruttori di questo blocco e dei seguenti, a pagina aperta (per le prove prima e dopo nella stessa pagina: li usa js/prova-cause.js); i parametri d'indirizzo di prova sono tolti dal 29 novembre 2026
(function(){
  var cand=[], giro=0, nascoste=[];
  function nVert(g){ return g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0); }
  /* le candidate: le maglie a istanze, i punti e le linee (il loro conto cambia) e le maglie che all'ultima ricerca erano vuote; le altre hanno una geometria fatta una volta */
  function cerca(){ cand.length=0; scene.traverse(function(o){ if(o.isInstancedMesh||o.isPoints||o.isLine||(o.isMesh && o.geometry && (nVert(o.geometry)===0 || o.geometry.drawRange.count===0 || o.geometry.isInstancedBufferGeometry))) cand.push(o); }); }
  function vuota(o){ if(o.children.length) return false;      // 28 novembre 2026: chi ha figli non si nasconde (nascosto, nasconde anche loro). Le scene di js/scene-tappe.js appendono la maglia delle persone alla pedina e, quando si vedono le persone, danno alla pedina zero triangoli: la pedina nascosta portava via le persone (il corteo dell'800 spariva a «massima»)
    if(o.isInstancedMesh && o.count===0) return true; var g=o.geometry; if(!g) return false;
    return nVert(g)===0 || g.drawRange.count===0 || (g.isInstancedBufferGeometry && g.instanceCount===0); }
  var prima=scene.onBeforeRender, dopo=scene.onAfterRender;
  scene.onBeforeRender=function(){
    if(prima) prima.apply(this,arguments);
    if(preparando || !RM.fluido.vuoti) return;
    if((giro++)%60===0) cerca();
    for(var i=0;i<cand.length;i++){ var o=cand[i]; if(o.visible && vuota(o)){ o.visible=false; nascoste.push(o); } } };
  scene.onAfterRender=function(){ for(var i=0;i<nascoste.length;i++) nascoste[i].visible=true; nascoste.length=0; if(dopo) dopo.apply(this,arguments); };
})();
/* Le maglie a istanze fuori dall'inquadratura. Quasi tutte hanno frustumCulled=false (three le scarterebbe con la sfera della sola geometria, che non contiene le istanze),
   e quindi si disegnano anche quando nessuna istanza è nell'inquadratura: sul banco, da vicino (il Foro, l'isola), da 46 a 73 disegni su 90-150 erano di maglie tutte fuori.
   Qui, per la durata del disegno, una maglia ferma da otto fotogrammi riceve la sfera che contiene tutte le sue istanze (con un margine di dieci metri e del 5% per ciò che
   lo shader muove: zampe, braccia, piante che crescono) e three la scarta da sé quando è tutta fuori: dall'inquadratura nel disegno, dal riquadro della luce nella mappa
   delle ombre. Ciò che si vede non cambia. Le maglie grandi che cambiano (le case nel viaggio fra due tappe) restano come prima finché non stanno ferme; quelle con poche
   istanze (le figure vicine, le barche) hanno la sfera rifatta a ogni disegno; le copie dei riquadri hanno già
   le loro sfere; le geometrie usate da più maglie restano fuori. Fuori dal disegno la geometria ha di nuovo la sua sfera (per i raggi dei clic). RM.fluido.scarta=false lo spegne a pagina aperta. */
RM.fluido.scarta=true;
(function(){
  var QUIETE=8, cand=[], giro=0, stato=new WeakMap(), scambi=[];
  function sferaBase(g){ var p=g.attributes.position, s=g.__sfB; if(s && s.__p===p && s.__v===p.version) return s;
    s=new THREE.Sphere(); s.__p=p; s.__v=p?p.version:0; g.__sfB=s; if(!p || !p.count) return s;
    var b=new THREE.Box3().setFromBufferAttribute(p), v=new THREE.Vector3(), r2=0, i; b.getCenter(s.center); for(i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); r2=Math.max(r2,s.center.distanceToSquared(v)); } s.radius=Math.sqrt(r2); return s; }
  var X=new Float64Array(64), Y=new Float64Array(64), Z=new Float64Array(64), Rr=new Float64Array(64);
  function sferaTutte(o,base,s){ var n=o.count, M=o.instanceMatrix.array, c=base.center, i, e;
    if(X.length<n){ var L=Math.max(n,X.length*2); X=new Float64Array(L); Y=new Float64Array(L); Z=new Float64Array(L); Rr=new Float64Array(L); }
    var x0=1e30, x1=-1e30, y0=1e30, y1=-1e30, z0=1e30, z1=-1e30;
    for(i=0;i<n;i++){ e=i*16; var sx=M[e]*M[e]+M[e+1]*M[e+1]+M[e+2]*M[e+2], sy=M[e+4]*M[e+4]+M[e+5]*M[e+5]+M[e+6]*M[e+6], sz=M[e+8]*M[e+8]+M[e+9]*M[e+9]+M[e+10]*M[e+10];
      X[i]=M[e]*c.x+M[e+4]*c.y+M[e+8]*c.z+M[e+12]; Y[i]=M[e+1]*c.x+M[e+5]*c.y+M[e+9]*c.z+M[e+13]; Z[i]=M[e+2]*c.x+M[e+6]*c.y+M[e+10]*c.z+M[e+14]; Rr[i]=base.radius*Math.sqrt(Math.max(sx,sy,sz));
      if(X[i]-Rr[i]<x0) x0=X[i]-Rr[i]; if(X[i]+Rr[i]>x1) x1=X[i]+Rr[i]; if(Y[i]-Rr[i]<y0) y0=Y[i]-Rr[i]; if(Y[i]+Rr[i]>y1) y1=Y[i]+Rr[i]; if(Z[i]-Rr[i]<z0) z0=Z[i]-Rr[i]; if(Z[i]+Rr[i]>z1) z1=Z[i]+Rr[i]; }
    if(!s) s=new THREE.Sphere(); s.center.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2); var R=0;
    for(i=0;i<n;i++){ var d=Math.sqrt((X[i]-s.center.x)*(X[i]-s.center.x)+(Y[i]-s.center.y)*(Y[i]-s.center.y)+(Z[i]-s.center.z)*(Z[i]-s.center.z))+Rr[i]; if(d>R) R=d; }
    s.radius=R*1.05+1; return s; }
  function cerca(){ cand.length=0; var usi=new Map(), tutte=[]; scene.traverse(function(o){ if(o.isInstancedMesh && !o.userData.copiaDi){ tutte.push(o); usi.set(o.geometry,(usi.get(o.geometry)||0)+1); } });
    tutte.forEach(function(o){ if(usi.get(o.geometry)===1) cand.push(o); }); }
  var prima=scene.onBeforeRender, dopo=scene.onAfterRender;
  scene.onBeforeRender=function(){
    if(prima) prima.apply(this,arguments);
    if(preparando || !RM.fluido.scarta) return;
    if((giro++)%60===0) cerca();
    var t0=performance.now();
    for(var i=0;i<cand.length;i++){ var o=cand[i]; if(!o.visible || o.frustumCulled!==false || o.count===0) continue;
      var g=o.geometry, p=g.attributes.position, st=stato.get(o); if(!st){ st={v:-1,n:-1,g:null,pv:-1,fermo:0,sf:null,fatta:false,prima:null}; stato.set(o,st); }
      var piccola=o.count<=64;      // le maglie con poche istanze (le figure vicine, che si muovono a ogni fotogramma) hanno la sfera rifatta a ogni disegno: costa poco
      if(st.v!==o.instanceMatrix.version || st.n!==o.count || st.g!==g || st.pv!==(p?p.version:-2)){ st.v=o.instanceMatrix.version; st.n=o.count; st.g=g; st.pv=p?p.version:-2; st.fermo=0; st.fatta=false; if(!piccola) continue; }
      else if(!piccola && st.fermo<QUIETE){ st.fermo++; continue; }
      if(!st.fatta){ if(!piccola && performance.now()-t0>1.5) continue; st.sf=sferaTutte(o,sferaBase(g),st.sf); st.fatta=true; }      // al più un millesimo e mezzo a disegno per le sfere nuove delle maglie grandi
      st.prima=g.boundingSphere; g.boundingSphere=st.sf; o.frustumCulled=true; scambi.push(o,st); } };
  scene.onAfterRender=function(){ for(var i=0;i<scambi.length;i+=2){ var o=scambi[i]; o.geometry.boundingSphere=scambi[i+1].prima; o.frustumCulled=false; } scambi.length=0; if(dopo) dopo.apply(this,arguments); };
})();
/* Le maglie a istanze (case, rovine, cumuli, alberi, mura, acquedotti, gente: da 90 a 160 disegni a fotogramma). In three r128 ogni disegno di una InstancedMesh rifà da capo
   tutti gli attributi dei vertici (WebGLBindingStates.setup: «if(object.isInstancedMesh===true) updateBuffers=true»: per ognuno bindBuffer, vertexAttribPointer, divisori),
   mentre una maglia semplice ritrova il suo stato già pronto (vertex array object). Sul banco da telefono a 4x era il 28% del lavoro di three in un fotogramma.
   Qui, solo dentro il disegno, la maglia a istanze passa per la strada che three ha per le geometrie a istanze (InstancedBufferGeometry): una geometria gemella per
   ogni maglia, con gli stessi attributi (stessi oggetti, quindi stessi buffer), la matrice e il colore delle istanze presi dalla maglia come prima, e il materiale con
   USE_INSTANCING scritto nelle sue definizioni invece che dato da three (una «variante» che eredita tutto dal materiale vero: uniformi, colori, versione, onBeforeCompile).
   Lo shader è lo stesso, riga per riga, e anche l'ordine dei disegni (la lista di three porta il materiale vero): lo schermo non cambia. three rifà gli attributi solo
   quando cambiano (geometria, attributi, matrici delle istanze). Solo con WebGL2; i materiali ShaderMaterial e quelli col colore delle istanze ma senza colori dei
   vertici restano come prima. RM.fluido.istanze=false lo spegne a pagina aperta (per le prove). */
if(renderer.capabilities.isWebGL2) (function(){
  var ORIG=renderer.renderBufferDirect, GEMELLE=new WeakMap(), VAR=[new WeakMap(),new WeakMap()];
  function gemella(o,g){ var p=GEMELLE.get(o), a=g.attributes, k, n=0;
    if(p && p.__g===g && p.__im===o.instanceMatrix && p.__ic===o.instanceColor && p.index===g.index){ var ok=true; for(k in a){ n++; if(p.attributes[k]!==a[k]){ ok=false; break; } } if(ok && n===p.__n) return p; }
    /* La gemella passa solo da renderBufferDirect. Three r128 non la iscrive fra le geometrie da liberare.
       Eredita l'identificativo dell'originale, così dispose di g libera anche gli stati dei vertici usati qui.
       A parità di geometria e programma, __imx e __icx fanno rilegare gli attributi quando cambia la maglia. */
    p=Object.create(g); p.isInstancedBufferGeometry=true; p.attributes={}; p.__n=0;
    for(k in a){ p.attributes[k]=a[k]; p.__n++; }
    p.attributes.__imx=o.instanceMatrix; if(o.instanceColor) p.attributes.__icx=o.instanceColor;      // non li legge lo shader: servono a three per sapere quando rifare gli attributi
    p.index=g.index; p.drawRange=g.drawRange; p.groups=g.groups; p.boundingSphere=g.boundingSphere; p.boundingBox=g.boundingBox; p._maxInstanceCount=Infinity;
    p.__g=g; p.__im=o.instanceMatrix; p.__ic=o.instanceColor; GEMELLE.set(o,p); return p; }
  function variante(m,col){ var W=VAR[col?1:0], v=W.get(m);
    if(v && v.__df===m.defines) return v;
    if(!v){ v=Object.create(m); v._listeners={}; W.set(m,v); m.addEventListener('dispose',function(){ v.dispatchEvent({type:'dispose'}); }); }
    var d=Object.create(m.defines||null); d.USE_INSTANCING=''; if(col) d.USE_INSTANCING_COLOR='';      // le definizioni del materiale vero restano sotto: se ne aggiunge una, la variante la vede
    v.defines=d; v.__df=m.defines; return v; }
  /* I monumenti col materiale comune (RM.unoPerTutti in js/costruttore.js). Ogni RM.matRovina ha lo stesso shader ma uniformi sue (rovina, crepe, verde, patina, crolli…) e il
     suo colore: per three ogni monumento era un materiale nuovo, e a ognuno ricaricava tutte le uniformi del programma (luci, ombre, trame: una novantina di valori). Qui il
     monumento si disegna col materiale comune, dopo averci copiato le sue uniformi e il suo colore; se il disegno di prima era già col materiale comune (quindi col suo
     programma attivo) si caricano solo quelle, coi setter di three (che saltano i valori uguali). La lista dei disegni porta ancora il materiale del monumento: ordine e
     scarti restano quelli. Solo se le altre proprietà del materiale sono uguali a quelle del comune (lato, trasparenza, mappa, nebbia…); se no si disegna come prima. */
  var PROPRIE=['side','transparent','opacity','depthWrite','depthTest','visible','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','colorWrite','alphaTest','fog','vertexColors','roughness','metalness','flatShading','wireframe','blending','toneMapped','map','alphaMap','emissiveMap','normalMap','envMap','lightMap','aoMap','bumpMap','roughnessMap','metalnessMap','displacementMap','emissiveIntensity','shadowSide','clipShadows','clippingPlanes','clipIntersection','premultipliedAlpha','dithering','depthPacking','morphTargets','skinning','stencilWrite'];
  var OMBRA_P=['visible','wireframe','side','clipShadows','clippingPlanes','clipIntersection','wireframeLinewidth','linewidth'];      // ciò che three scrive sul materiale dell'ombra prima di ogni disegno (WebGLShadowMap.getDepthMaterial)
  var ultimo=null, gl=renderer.getContext();
  function uguali(m,c){ for(var i=0;i<PROPRIE.length;i++){ var k=PROPRIE[i]; if(m[k]!==c[k]) return false; }
    if(m.emissive && !m.emissive.equals(c.emissive)) return false; if(m.onBeforeCompile!==m.userData.rovina) return false;
    var d=m.defines, n=0, k2; for(k2 in d){ n++; if(!c.defines || d[k2]!==c.defines[k2]) return false; } for(k2 in c.defines) n--; return n===0; }
  function comune(m){ if(!RM.fluido.comune || !RM.unoPerTutti) return null; var C=RM.unoPerTutti(), c=m.isMeshDepthMaterial?C.userData.ombra:C;
    if(m===c || m.version!==c.version || !m.userData.u) return null;
    if(m.isMeshDepthMaterial){ for(var i=0;i<OMBRA_P.length;i++) c[OMBRA_P[i]]=m[OMBRA_P[i]]; }
    return uguali(m,c)?c:null; }
  function copia(m,c){ var u=m.userData.u, uc=c.userData.u, k, v, pu=null;
    if(ultimo===c){ var pr=renderer.properties.get(c).currentProgram; pu=pr?pr.getUniforms():null; }
    for(k in u){ v=u[k].value; if(typeof v==='number') uc[k].value=v; else uc[k].value.copy(v); if(pu) pu.setValue(gl,k,uc[k].value); }
    if(m.color){ c.color.copy(m.color); if(pu) pu.setValue(gl,'diffuse',c.color); } }
  /* Prima la profondità dei monumenti grandi sullo schermo (22 dicembre 2026, notte; RM.primaProfondita in js/costruttore.js, dove stanno le misure). Al primo disegno a colori della scena, prima di
     ogni altro, i monumenti la cui sfera è larga almeno PRIMA_R volte la distanza scrivono la sola profondità, dal più vicino; poi tutto si disegna come sempre. ?prima=no lo spegne
     (anche RM.fluido.prima=false a pagina aperta).
     27 dicembre 2026: anche sui dispositivi al tocco e con la soglia da 0,2 a 0,05 (millisecondi della scheda grafica, minimo di tre giri, soglia 0,2 e 0,05: PC Foro 800 30,6 e 24,2, città 800 31,5 e 27,4,
     Suburra 300 18,8 e 18,7; telefono emulato, spenta e 0,05: 35,8 e 20,1, 28,0 e 18,4, 11,7 e 11,2). Su un telefono vero non è provato: ?prima=no torna a prima. */
  RM.fluido.prima=!/[?&]prima=no/.test(location.search);
  var PRIMA_R=+((location.search.match(/[?&]primar=([.\d]+)/)||[0,.05])[1]), PRIMA_UG=!/[?&]uguale=no/.test(location.search), primaFatta=0, primaOra=false, primaCand=[], primaGiro=0, primaPronta=false, primaS=new THREE.Sphere(), primaM=new THREE.Matrix4(), primaF=new THREE.Frustum(), primaPos=new THREE.Vector3(), primaScelti=[], primaVecchio=scene.onBeforeRender;
  scene.onBeforeRender=function(r,s,camera){ if(primaVecchio) primaVecchio.apply(this,arguments); primaFatta=0; primaOra=RM.fluido.prima && camera===RM.camera && !!RM.primaProfondita; copOra=false; if(camera===RM.camera) copInizio(camera); };
  /* MONUMENTI COPERTI (27 dicembre 2026). Nel Foro dell'800 circa un terzo del tempo della scheda grafica andava in monumenti che non si vedono, perché stanno dietro un colle o un altro edificio (lo stadio di Domiziano,
     il teatro di Pompeo, il Pantheon…): vertici disegnati due volte per nessun punto. A fine disegno si chiede alla scheda se della scatola di ogni monumento (larga un poco di più) passa almeno un punto davanti alla
     profondità già scritta (ANY_SAMPLES_PASSED_CONSERVATIVE, WebGL 2); la risposta arriva uno o due fotogrammi dopo, senza fermare nulla. Chi risulta coperto non si disegna, né nella prima passata né a colori, e si
     richiede a ogni fotogramma; chi si vede si richiede ogni otto. L'immagine è la stessa: la scatola spunta prima del monumento. Quando la camera salta (più di 6 m o di 3 gradi in un fotogramma) si disegna tutto. Le ombre
     non cambiano: ne fanno parte anche i coperti. Un programma nuovo, minimo. ?coperti=no lo spegne (RM.fluido.coperti a pagina aperta); RM.fluido.copertiN: quanti */
  RM.fluido.coperti=!/[?&]coperti=no/.test(location.search); RM.fluido.copertiN=0;
  var copGl2=typeof WebGL2RenderingContext!=='undefined' && gl instanceof WebGL2RenderingContext, copOra=false, copGiro=0, copEra=0, copM=null, copSeme=null, copFatti=0, copProva=null, copEsiti=0, copMale=0, copVel=0, copAlta=0, copPos=new THREE.Vector3(1e9,0,0), copDir=new THREE.Vector3(), copP=new THREE.Vector3(), copD=new THREE.Vector3(), copV=new THREE.Vector3(), copInv=new THREE.Matrix4(), copLiberi=[];
  /* la geometria della scatola sale sulla scheda solo se la disegna three (projectObject): una copia minuscola sta nella scena per i primi tre disegni; prima di allora non si chiede nulla (senza, ogni risposta è «zero punti» e spariscono tutti) */
  function copNasce(){ copM=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.ShaderMaterial({vertexShader:'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',fragmentShader:'void main(){ gl_FragColor=vec4(0.0); }',colorWrite:false,depthWrite:false,side:THREE.DoubleSide})); copM.matrixAutoUpdate=false;
    copSeme=new THREE.Mesh(copM.geometry,copM.material); copSeme.frustumCulled=false; copSeme.castShadow=copSeme.receiveShadow=false; copSeme.scale.setScalar(1e-4); copSeme.position.set(0,-50,0); copSeme.updateMatrix(); copSeme.updateMatrixWorld(true); copSeme.onAfterRender=function(){ if(++copFatti===3) copSeme.visible=false; }; scene.add(copSeme); }
  function copInizio(camera){ if(!copM && RM.fluido.coperti && copGl2 && !preparando) copNasce(); var e=camera.matrixWorld.elements; copP.setFromMatrixPosition(camera.matrixWorld); copD.set(-e[8],-e[9],-e[10]);
    /* la risposta della scheda arriva qualche fotogramma dopo: chi si muove scopre intanto ciò che era nascosto. Da terra (sotto i 15 m) oltre 1,2 m a fotogramma non si nasconde nulla; dall'alto conta quanto ci si sposta rispetto all'altezza. Sotto quelle velocità la scatola si allarga con la corsa */
    copVel=copP.distanceTo(copPos); copAlta=Math.max(0,copP.y-RM.hRapida(copP.x,copP.z)); var salto=copVel>(copAlta<1.5?.12:.06*copAlta) || copD.dot(copDir)<.9986; copPos.copy(copP); copDir.copy(copD); copOra=RM.fluido.coperti && copGl2 && RM.fluido.prima && !preparando && copFatti>=3;
    if(salto || !copOra){ copEra++; for(var i=0;i<primaCand.length;i++) primaCand[i].__cop=false; } }
  /* prova di fiducia, tre volte all'inizio e poi ogni 600 fotogrammi: un cubetto a un palmo dall'occhio deve per forza risultare visibile. Se la scheda risponde «zero punti» lo scarto si spegne da sé e si disegna tutto come prima */
  function copFiducia(camera){ if(copProva){ if(!gl.getQueryParameter(copProva,gl.QUERY_RESULT_AVAILABLE)) return; if(gl.getQueryParameter(copProva,gl.QUERY_RESULT)) copEsiti++; else if(++copMale>1){ RM.fluido.coperti=false; RM.fluido.copertiSpento='risposte non credibili'; } gl.deleteQuery(copProva); copProva=null; }
    if(copEsiti>=3 && copGiro%600) return; var z=camera.near*4; copV.copy(copPos).addScaledVector(copDir,z); copM.matrixWorld.makeScale(z*.2,z*.2,z*.2).setPosition(copV); copScatola(camera,copProva=gl.createQuery()); }
  function copScatola(camera,q){ copM.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse,copM.matrixWorld); copM.normalMatrix.getNormalMatrix(copM.modelViewMatrix); gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE,q); ORIG.call(renderer,camera,null,copM.geometry,copM.material,copM,null); gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE); }
  function copChiedi(camera){ var i, o, g, b, q, n=0, d, m=.3; copGiro++; copFiducia(camera); if(copEsiti<3) return;
    for(i=0;i<primaCand.length;i++){ o=primaCand[i]; q=o.__cq;
      if(q && gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)){ if(o.__ce===copEra) o.__cop=!gl.getQueryParameter(q,gl.QUERY_RESULT); copLiberi.push(q); o.__cq=q=null; }
      else if(q && copGiro-o.__cg>12) o.__cop=false;      // risposta che non arriva: si disegna
      g=o.geometry; if(!g || !g.attributes.position || !inVista(o)){ o.__cop=false; continue; }
      if(!g.boundingSphere) g.computeBoundingSphere(); primaS.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); if(!primaF.intersectsSphere(primaS)){ o.__cop=false; continue; }
      if(o.__cop) n++; if(q || !(o.__cop || (copGiro+o.id)%8===0)) continue;
      d=primaS.center.distanceTo(copPos); m=copAlta<1.5?.3+8*copVel:.3+.015*d+4*copVel*Math.max(0,d/copAlta-1); if(m>6){ o.__cop=false; continue; }
      if(!g.boundingBox) g.computeBoundingBox(); b=g.boundingBox; d=b.distanceToPoint(copV.copy(copPos).applyMatrix4(copInv.copy(o.matrixWorld).invert())); if(d<.9+m){ o.__cop=false; continue; }      // la camera è dentro la scatola, o quasi
      copM.matrix.makeScale(b.max.x-b.min.x+2*m,b.max.y-b.min.y+2*m,b.max.z-b.min.z+2*m).setPosition((b.max.x+b.min.x)/2,(b.max.y+b.min.y)/2,(b.max.z+b.min.z)/2); copM.matrixWorld.multiplyMatrices(o.matrixWorld,copM.matrix);
      q=copLiberi.pop()||gl.createQuery(); copScatola(camera,q); o.__cq=q; o.__ce=copEra; o.__cg=copGiro; }
    RM.fluido.copertiN=n; ultimo=null; }
  var copDopo=scene.onAfterRender; scene.onAfterRender=function(r,s,camera){ if(copDopo) copDopo.apply(this,arguments); if(copOra && camera===RM.camera){ copOra=false; copChiedi(camera); } };
  function inVista(o){ for(;o;o=o.parent) if(!o.visible) return false; return true; }
  /* LA SCATOLA AL POSTO DELLA SFERA (27 dicembre 2026, sera). Three scarta chi sta fuori campo con la sfera d'ingombro, che per un edificio lungo e basso è quasi tutta vuota: guardando l'Emilia, la Giulia
     alle spalle entrava per tre metri di sfera e si disegnava intera due volte (300.000 triangoli per nessun punto). Qui chi passa con la sfera si riprova con la scatola vera, larga 3 m in più per parte come
     quella dei coperti: se gli otto angoli stanno tutti oltre lo stesso piano della veduta non si disegna, né nella prima passata né a colori. Le ombre non cambiano. L'immagine è la stessa. RM.fluido.scatole=false lo spegne */
  RM.fluido.scatole=!/[?&]scatole=no/.test(location.search); RM.fluido.scatoleN=0;
  var scaM=new THREE.Matrix4(), scaN=new Int8Array(6);
  function fuoriScatola(o,g,P){ if(!g.boundingBox) g.computeBoundingBox(); var b=g.boundingBox, m=.3, e=scaM.multiplyMatrices(P||primaM,o.matrixWorld).elements, k, x, y, z, X, Y, Z, W; if(b.min.x>b.max.x) return false; scaN.fill(0);
    for(k=0;k<8;k++){ x=k&1?b.max.x+m:b.min.x-m; y=k&2?b.max.y+m:b.min.y-m; z=k&4?b.max.z+m:b.min.z-m;
      X=e[0]*x+e[4]*y+e[8]*z+e[12]; Y=e[1]*x+e[5]*y+e[9]*z+e[13]; Z=e[2]*x+e[6]*y+e[10]*z+e[14]; W=e[3]*x+e[7]*y+e[11]*z+e[15];
      if(X>W) scaN[0]++; if(X<-W) scaN[1]++; if(Y>W) scaN[2]++; if(Y<-W) scaN[3]++; if(Z>W) scaN[4]++; if(Z<-W) scaN[5]++; }
    for(k=0;k<6;k++) if(scaN[k]===8) return true; return false; }
  RM.fluido.fuoriScatola=fuoriScatola;      // per la prova: src/prove/notte/rov7/prova-scatole.mjs
  function primaDisegna(camera,sc){ var i, k, o, g, d; RM.fluido.primaN=0; primaFatta=primaGiro+1;
    if((primaGiro++)%180===0){ primaCand.length=0; scene.traverse(function(q){ if(q.isMesh && !q.isInstancedMesh && q.material && q.material.userData && q.material.userData.rovina && !q.material.isMeshDepthMaterial) primaCand.push(q); }); }
    primaF.setFromProjectionMatrix(primaM.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)); primaPos.setFromMatrixPosition(camera.matrixWorld); primaScelti.length=0; RM.fluido.scatoleN=0;
    for(i=0;i<primaCand.length;i++){ o=primaCand[i]; g=o.geometry; if(!g || !g.attributes.position || !inVista(o)) continue; if(!g.boundingSphere) g.computeBoundingSphere();
      primaS.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); if(!primaF.intersectsSphere(primaS)) continue; if(RM.fluido.scatole && !preparando && fuoriScatola(o,g)){ o.__fu=primaFatta; RM.fluido.scatoleN++; continue; }
      d=primaS.center.distanceTo(primaPos); if(primaS.radius<PRIMA_R*d || !comune(o.material) || (copOra && o.__cop)) continue;
      o.__pd=Math.max(0,d-primaS.radius); primaScelti.push(o); }
    if(!primaScelti.length && primaPronta) return;
    primaScelti.sort(function(a,b){ return a.__pd-b.__pd; }); if(preparando) primaScelti.length=Math.min(1,primaScelti.length);
    var pm=RM.primaProfondita(); ultimo=null; pm.polygonOffset=!PRIMA_UG;
    for(k=0;k<primaScelti.length;k++){ o=primaScelti[k]; o.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld); o.normalMatrix.getNormalMatrix(o.modelViewMatrix);
      copia(o.material,pm); ultimo=null; ORIG.call(renderer,camera,sc,o.geometry,pm,o,null); ultimo=pm; primaPronta=true; o.__pg=primaFatta; }
    RM.fluido.primaN=primaScelti.length; ultimo=null; }
  renderer.renderBufferDirect=function(camera,sc,geometry,material,object,group){
    if(primaOra && sc===scene && camera===RM.camera){ primaOra=false; primaDisegna(camera,sc); object.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse,object.matrixWorld); object.normalMatrix.getNormalMatrix(object.modelViewMatrix); }
    if(group && group.ombraCasa!==undefined && material===object.customDepthMaterial && material.isMeshDepthMaterial){
      if(!group.ombraCasa) return;
      group=group.ombraCasa;
    }
    if(copOra && object.__cop && camera===RM.camera && sc===scene && material.userData && material.userData.rovina) return;      // coperto: si veda MONUMENTI COPERTI
    if(primaFatta && object.__fu===primaFatta && camera===RM.camera && sc===scene && material.userData && material.userData.rovina) return;      // fuori campo con la scatola: si veda LA SCATOLA AL POSTO DELLA SFERA
    if(object.isInstancedMesh!==true && material && material.userData && material.userData.rovina){ var cm=comune(material);
      if(cm){ copia(material,cm); ultimo=null; var ug=PRIMA_UG && primaFatta && object.__pg===primaFatta && camera===RM.camera && sc===scene; cm.depthWrite=!ug; cm.polygonOffset=ug; cm.polygonOffsetUnits=ug?-4:0;      // 26 dicembre 2026: dove la profondità c'è già, il colore si calcola una volta sola per punto; quattro passi di margine, perché su altre schede grafiche i due calcoli possono differire dell'ultima cifra
        ORIG.call(this,camera,sc,geometry,cm,object,group); cm.depthWrite=true; cm.polygonOffset=false; cm.polygonOffsetUnits=0; ultimo=cm; return; } }
    ultimo=null;
    if(object.isInstancedMesh===true && RM.fluido.istanze && material && !material.isShaderMaterial && geometry && !geometry.isInstancedBufferGeometry){
      var prof=material.isMeshDepthMaterial||material.isMeshDistanceMaterial, col=object.instanceColor!==null;
      if(!col || prof || material.vertexColors===true){
        if(col && material.isMeshDepthMaterial && !object.customDepthMaterial && !material.vertexColors &&
           material.onBeforeCompile===THREE.Material.prototype.onBeforeCompile && !(material.defines && 'USE_INSTANCING_COLOR' in material.defines)) col=false;      // profondità standard: il colore delle istanze non entra né nella posizione né nella profondità
        /* Il vertice riduce già a un punto i portici delle case oltre 160 unità. Se basta
           la quota per escluderli tutti, si salta il disegno a colori. Primo invio e ombre invariati. */
        if(object===RM.porticiCase && !prof && !preparando && camera===RM.camera &&
           camera.matrixWorld.elements[13]>object.userData.quotaPortici && renderer.properties.get(variante(material,col)).currentProgram) return;
        var p=gemella(object,geometry); p.instanceCount=object.count;
        object.isInstancedMesh=false;
        try{ ORIG.call(this,camera,sc,p,variante(material,col),object,group); } finally{ object.isInstancedMesh=true; }
        return; } }
    return ORIG.apply(this,arguments); };
})();
/* Le matrici: three a ogni disegno ricompone la matrice di ogni oggetto (1.200 nella città) da posizione, rotazione e scala, e la moltiplica per quella del genitore, anche
   se nulla si è mosso (sul banco a 4x da 0,8 a 1,9 millesimi a disegno). Qui la stessa regola di three (Object3D.updateMatrixWorld), ma la matrice si ricompone solo
   quando posizione, rotazione o scala sono cambiate da quella di prima, e quindi il mondo si rifà solo dove serve: i numeri sono gli stessi. Chi ha un updateMatrixWorld
   suo (le camere) lo usa. RM.fluido.matrici=false lo spegne a pagina aperta. */
(function(){
  var PROTO=THREE.Object3D.prototype.updateMatrixWorld;
  function passo(o,force){
    if(o.matrixAutoUpdate){ var p=o.position, q=o.quaternion, s=o.scale, c=o.__mc;
      if(!c || c[0]!==p.x || c[1]!==p.y || c[2]!==p.z || c[3]!==q._x || c[4]!==q._y || c[5]!==q._z || c[6]!==q._w || c[7]!==s.x || c[8]!==s.y || c[9]!==s.z){
        if(!c) c=o.__mc=new Float64Array(10); o.updateMatrix(); c[0]=p.x; c[1]=p.y; c[2]=p.z; c[3]=q._x; c[4]=q._y; c[5]=q._z; c[6]=q._w; c[7]=s.x; c[8]=s.y; c[9]=s.z; } }
    if(o.matrixWorldNeedsUpdate || force){ if(o.parent===null) o.matrixWorld.copy(o.matrix); else o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix); o.matrixWorldNeedsUpdate=false; force=true; }
    var ch=o.children; for(var i=0,l=ch.length;i<l;i++){ var c2=ch[i]; if(c2.updateMatrixWorld===PROTO) passo(c2,force); else c2.updateMatrixWorld(force); } }
  scene.updateMatrixWorld=function(force){ if(RM.fluido.matrici) passo(this,force); else PROTO.call(this,force); };
})();
/* RM.prepara(oggetti): i programmi della scheda grafica per queste cose, preparati disegnandole davvero una volta (27 novembre 2026, notte; l'utente: «rendere più fluido tutto
   dal cell»). renderer.compile di three prepara i programmi di tutta la scena con lo stato che trova, e le chiavi non coincidevano con quelle del disegno vero (istanze, luci,
   tela d'arrivo): sul banco da telefono la scena dell'800 pagava 1,2 secondi di compilazioni che poi non servivano. Qui tutto il resto si nasconde per un attimo, queste cose si
   disegnano sulla tela degli effetti con la camera vera e senza scarti fuori inquadratura, poi si rimette ogni cosa com'era; il fotogramma seguente ridisegna la tela da capo,
   quindi sullo schermo non si vede nulla. La mappa delle ombre non si tocca (nessun rifacimento). */
/* Con poco=true (la scena dell'800) le cose si preparano una per fotogramma, all'inizio del fotogramma: ogni programma nuovo blocca il filo principale finché la scheda grafica
   non l'ha compilato (three ne legge subito l'esito), e in fila sono tanti piccoli intoppi invece di un fermo lungo (sul banco 0,8 secondi tutti insieme). */
var daPreparare=[], quieti=[], quietiVisti=new WeakMap();
/* Quando si chiude una scena, i figli hanno ancora come padre il gruppo staccato.
   Una sola maglia in attesa può trattenere tutto il gruppo fino al prossimo momento di quiete. */
function togliDalleFile(o){
  function appartiene(m){ for(;m;m=m.parent) if(m===o) return true; return false; }
  var i;
  for(i=quieti.length-1;i>=0;i--) if(appartiene(quieti[i].m)) quieti.splice(i,1);
  for(i=daPreparare.length-1;i>=0;i--) if(appartiene(daPreparare[i])) daPreparare.splice(i,1);
}
RM.frame.push(function(){ if(!daPreparare.length) return; var o=daPreparare.shift(); if(o && o.parent) RM.prepara([o]); });
function chiaveMat(m){ return (Array.isArray(m.material)?m.material.map(function(x){ return x.uuid; }).join(','):m.material.uuid)+(m.isInstancedMesh?(preparaAllAvvio && m.instanceColor?'ic':'i'):'s'); }
/* A PAGINA FERMA (28 novembre 2026, terzo giro della fluidità sul telefono). RM.prepara(oggetti,'quieto') mette le maglie in una fila che si prepara solo quando la pagina è ferma:
   nessun tocco, rotella, tasto o scorrimento da mezzo secondo, nessun cambio d'anno, nessuna regia della carta, nessun arrivo a pezzi, nessuna scena in corso; una maglia per volta
   in un momento d'ozio del navigatore (requestIdleCallback), e al primo tocco la fila aspetta. Una maglia il cui programma c'è già costa un disegno di una cosa sola: in un
   momento d'ozio se ne fanno più d'una, finché non ne nasce uno nuovo. RM.preparaAffretta() passa ciò che resta alla fila di un fotogramma per volta (chi ne ha bisogno subito).
   Serve a: la prima apertura della scheda «Roma» sul telefono (la città sotto il velo, si veda js/pagina.js), la scena dell'800 e le altre scene delle tappe (js/scene-tappe.js).
   ombre:true prepara anche i programmi della mappa delle ombre (disegnandola con quella sola maglia): solo dove la città non si vede, poi la mappa si rifà. */
var quietiChiesti=0, TETTO_VOLO=+new URLSearchParams(location.search).get('volo')||6;      // ingresso svelto: quante cose della fila hanno già chiesto il loro programma, e quanti programmi insieme (?volo=N per le prove)
var ultimoTocco=0, quietoInCorso=false, quietoOmbre=false, ombraSporca=false;
['pointerdown','touchstart','wheel','keydown','scroll'].forEach(function(t){ window.addEventListener(t,function(){ ultimoTocco=performance.now(); },{capture:true,passive:true}); });
function ferma(){ var t=performance.now();
  return !RM.preparaPausa && !document.hidden && t-ultimoTocco>500 && t-ultimoAnno>500 && !volo && !(window.RM_mappa && RM_mappa.inRegia && RM_mappa.inRegia()) &&
    !(RM.arrivoInCorso && RM.arrivoInCorso()) && !(RM.caseLavoro && RM.caseLavoro()) && !(RM.scenaInCorso && RM.scenaInCorso()) && !daPreparare.length; }
var ozio=window.requestIdleCallback||function(f){ return setTimeout(function(){ var fine=performance.now()+8; f({timeRemaining:function(){ return Math.max(0,fine-performance.now()); }}); },60); };      // senza requestIdleCallback (Safari): otto millesimi veri per giro (28 novembre 2026, sesto giro: prima il tempo restante era sempre 10 e un giro poteva preparare decine di maglie in fila, sul banco fino a 35 disegni di prova in un fotogramma)
function giroQuieto(scad){ quietoInCorso=false; if(RM.preparaAlVelo || !quieti.length) return;
  if(!ferma()){ quietoInCorso=true; setTimeout(function(){ ozio(giroQuieto); },250); return; }
  var p0=(renderer.info.programs||[]).length, n=0;
  /* ingresso svelto: prima si chiedono i programmi di tutta la fila, al più sei in lavorazione (la scheda grafica deve anche disegnare), senza caricare né disegnare nulla; quando ci sono tutti si caricano le cose, come sempre */
  if(pigro && (quietiChiesti<quieti.length || pigro.inVolo())){ var libero=TETTO_VOLO-pigro.inVolo();
    if(libero>0 && quietiChiesti<quieti.length) pigro.chiedi(function(){ var t0=performance.now(); while(quietiChiesti<quieti.length && performance.now()-t0<5){ var q=quieti[quietiChiesti++]; if(q.m.parent) RM.prepara([q.m]); if((renderer.info.programs||[]).length-p0>=libero) break; } });
    quietoInCorso=true; if(quietiChiesti<quieti.length && libero>0) ozio(giroQuieto); else setTimeout(function(){ ozio(giroQuieto); },80); return; }
  if(pigro && !pigro.dati.programmiMs){ pigro.dati.programmiMs=Math.round(performance.now()); pigro.dati.programmi=p0; }
  while(quieti.length && (n===0 || scad.timeRemaining()>6)){ var e=quieti.shift(); n++; if(!e.m.parent) continue;
    if(pigro){ quietiChiesti=Math.max(0,quietiChiesti-1); pigro.inizio(); RM.prepara([e.m]); if(pigro.manca && (e.giri=(e.giri||0)+1)<60) quieti.push(e); else if(e.poi) e.poi(); if((renderer.info.programs||[]).length!==p0 || pigro.manca) break; continue; }
    RM.prepara([e.m],false,e.ombre && RM.fuoriVista);      // i programmi delle ombre solo se la città non si vede: la mappa disegnata con una maglia sola non deve comparire
    if((renderer.info.programs||[]).length!==p0) break; }      // ne è nato uno: si cede il passo
  if(!quieti.length && quietoOmbre){ quietoOmbre=false; RM.chiediOmbra(); }
  if(quieti.length){ quietoInCorso=true; if(pigro && pigro.manca) setTimeout(function(){ ozio(giroQuieto); },60); else ozio(giroQuieto); }
  else if(pigro && !pigro.dati.tuttoMs) pigro.dati.tuttoMs=Math.round(performance.now()); }
/* 27 dicembre 2026: le versioni rare. Il programma dei monumenti è uno solo e lungo; il Testaccio, che ha una trama, e San Pietro, che la scena dell'800 taglia con due piani, ne vogliono ciascuno una versione
   loro: chieste dietro il velo facevano aspettare da sole da dodici a ventisette secondi. RM.rara(prova,poi): prova() dà un materiale che chiede quella versione; si prepara a pagina ferma, poi si chiama poi().
   Restituisce false dove i programmi non si preparano così (telefoni, Safari): lì chi chiama mette subito la sua versione, come prima. */
RM.rara=function(prova,poi){ if(!pigro) return false;
  var g=new THREE.BoxGeometry(.01,.01,.01), n=g.attributes.position.count, o; g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3).fill(1),3));
  o=new THREE.Mesh(g,prova()); o.receiveShadow=true; o.visible=false; o.position.y=-900; scene.add(o); quietiVisti.set(o.material,{}); quietiVisti.get(o.material)[chiaveMat(o)]=1;
  quieti.push({m:o, ombre:false, poi:function(){ scene.remove(o); g.dispose(); if(poi) poi(); }}); return true; };
/* 27 dicembre 2026 (l'utente, sui sei secondi di «Preparo la scena…» nell'800 da telefono: «Non si può ridurre?»). Dove l'ingresso svelto non c'è, un programma che servirà fra poco si manda alla scheda
   grafica e non lo si aspetta: RM.anticipa(oggetti,poi) lo chiede, guarda ogni tanto se è pronto e allora chiama poi(lascia): chi l'ha chiesto chiama lascia() quando le sue cose lo adoperano (fino ad allora il programma è tenuto vivo). Restituisce false dove non si può (libreria senza inserti, estensione assente, Safari
   per iPhone, dove i programmi fuori dal velo sono spenti apposta: lì ?anticipa=1 lo accende per prova): chi chiama aspetta dietro il velo, come prima. */
RM.anticipa=function(oggetti,poi){
  if(pigro || !THREE.rmLotti || /[?&]anticipa=0/.test(location.search) || !(preparaAllAvvio || /[?&]anticipa=1/.test(location.search))) return false;
  var gl=renderer.getContext(), ext=null; try{ ext=gl.getExtension('KHR_parallel_shader_compile'); }catch(e){} if(!ext) return false;
  var voli=[], L={chiavi:new Map(),errore:null,inviato:function(p,verifica){ voli.push({p:p,verifica:verifica}); }}, rt=renderer.getRenderTarget(), t0=performance.now();
  function lascia(){ L.chiavi.forEach(function(rilascia){ rilascia(); }); L.chiavi.clear(); }
  renderer.rmLotto=L; try{ RM.prepara(oggetti); }catch(e){ L.errore=e; } finally{ renderer.rmLotto=null; renderer.setRenderTarget(rt); }
  if(L.errore){ console.warn('Programma in anticipo',L.errore); voli.forEach(function(s){ s.verifica(); }); lascia(); return false; }
  gl.flush();
  (function guarda(){
    if(!gl.isContextLost() && performance.now()-t0<90000 && voli.some(function(s){ return !gl.getProgramParameter(s.p,ext.COMPLETION_STATUS_KHR); })){ setTimeout(guarda,150); return; }
    voli.forEach(function(s){ s.verifica(); }); RM.anticipa.ms=Math.round(performance.now()-t0); RM.anticipa.n=voli.length; poi(lascia); })();
  return true; };
/* 28 novembre 2026, sera: su Safari per iPhone (al tocco e senza requestIdleCallback) la preparazione di tutti i programmi NON parte più: nel confronto fra le versioni fatto
   dall'utente, la pagina di oggi «com'è in rete» faceva 11 fotogrammi al secondo con fermi oltre il secondo per decine di secondi dopo il caricamento (89 programmi
   contro 54, la scena disegnata una volta e mezza per fotogramma), peggio che con tutti i pixel e senza preparazione (20). ?prepara=1 la riaccende lì. */
function preparaConsentita(){
  return !(/[?&]prepara=0/.test(location.search) || (TOCCO_Q && !window.requestIdleCallback && !/[?&]prepara=1/.test(location.search)));
}
var preparaAllAvvio=preparaConsentita();
/* INGRESSO SVELTO (26 dicembre 2026). Due terzi dell'attesa per entrare a Roma erano i 94 programmi della scheda grafica, preparati tutti dietro il velo: ma la prima veduta ne adopera una parte.
   Con la copia locale di three (js/three-r128-parallelo.min.js, inserti rmPigro) un programma nuovo si manda alla scheda e non lo si aspetta: finché non è pronto (COMPLETION_STATUS_KHR) le cose che
   lo adoperano non si disegnano. Dietro il velo si ripete la prima veduta finché non manca più nulla; poi il velo si alza e gli altri programmi si preparano a pagina ferma, pochi per volta (giroQuieto).
   Chi va in un posto o in un anno che li chiede prima vede una cosa comparire con un attimo di ritardo, invece di una scena ferma. Un cambio di luci (tutti i programmi insieme) aspetta come prima.
   Solo dove roma.html mette RM_SVELTO: per ora i computer; sui telefoni ?ingresso=svelto. ?ingresso=intero torna a prima. */
var pigro=(function(){
  if(!window.RM_SVELTO || !THREE.rmSvelto || !preparaAllAvvio) return null;
  var gl=renderer.getContext(), ext=null, attesa=new Map(), tenute=new Map(), giro=0, ultimo=-1e9, sonda=0;
  try{ ext=gl.getExtension('KHR_parallel_shader_compile'); }catch(e){}
  if(!ext) return null;
  function completo(p){ return gl.isContextLost() || !!gl.getProgramParameter(p,ext.COMPLETION_STATUS_KHR); }
  function chiude(p,s){ attesa.delete(p); s.verifica(); io.fatti++; }
  var io={manca:0, vivo:false, fatti:0, dati:{},
    occupato:function(ora){ if(!attesa.size) return ora-ultimo<1500; if(ora-sonda>250){ sonda=ora; io.inVolo(); } return attesa.size>0; },      // mentre la scheda grafica prepara programmi i fotogrammi sono più lenti: la qualità automatica non deve giudicare adesso
    nuovo:function(p,verifica){ ultimo=performance.now(); attesa.set(p,{verifica:verifica,t:performance.now(),giro:-1}); },
    pronto:function(p){ var s=attesa.get(p); if(!s) return true; if(s.giro!==giro){ s.giro=giro; if(completo(p)){ chiude(p,s); if(io.vivo) RM.chiediOmbra(); return true; } } io.manca++; return false; },
    /* un disegno per finta: three passa in rassegna le cose e chiede i loro programmi, senza caricare né disegnare nulla (rmLotto). I programmi restano tenuti (chiavi) finché la pagina vive */
    chiedi:function(disegna){ var L={chiavi:tenute,errore:null,inviato:function(p,verifica){ io.nuovo(p,verifica); }}, rt=renderer.getRenderTarget(); renderer.rmLotto=L; try{ disegna(); }catch(e){ L.errore=e; } finally{ renderer.rmLotto=null; renderer.setRenderTarget(rt); } if(L.errore) console.warn('Ingresso svelto, richiesta',L.errore); gl.flush(); },
    forza:function(p){ var s=attesa.get(p); if(s) chiude(p,s); },
    inizio:function(){ giro++; io.manca=0; },
    inVolo:function(){ var n=0, t=performance.now(); attesa.forEach(function(s,p){ if(completo(p)){ chiude(p,s); if(io.vivo) RM.chiediOmbra(); return; } if(t-s.t>90000){ attesa.delete(p); return; } n++; }); return n; } };
  renderer.rmPigro=io; RM.svelto=io.dati; return io;
})();
/* Prova con la sola copia locale di r128. Il giro di raccolta non consuma la coda della 03.
   La cache di three tiene un riferimento in più per chiave fino al primo disegno completo. */
var chiudiParallelo=null;
function avviaParallelo(){
  var auto=window.RM_avvii;
  if(!preparaConsentita() || (!auto && new URLSearchParams(location.search).get('parallelo')!=='1')) return null;
  if(auto && auto.precedenti===2){ RM.parallelo={stato:'03',motivo:'due aperture riuscite',precedenti:2}; return null; }
  var gl=renderer.getContext(), ext, link=0, velo=false, ultimo=0;
  var dati=RM.parallelo={stato:'03', motivo:'', inviatiPrimaLettura:0, attesaMs:null, bloccoMs:0, programmiAlVelo:0, nuoviDopoVelo:0, linkAlVelo:0};
  dati.precedenti=auto?auto.precedenti:null;
  dati.programmi=[]; dati.sondaggi=0;
  var partenza=0, mancanti=0;
  var lotto={chiavi:new Map(), errore:null, inviato:function(p,verifica,scarta){
    ultimo=performance.now(); if(!mancanti) partenza=ultimo;
    var traccia={n:++mancanti,invioMs:ultimo-partenza,prontoMs:null};
    dati.programmi.push(traccia);
    lavori.push({p:p,verifica:verifica,scarta:scarta,traccia:traccia});
  }}, lavori=[], controllati=0;
  function blocco(t){ dati.bloccoMs=Math.max(dati.bloccoMs,performance.now()-t); }
  function libera(){
    lotto.chiavi.forEach(function(rilascia){ rilascia(); }); lotto.chiavi.clear();
    lavori.length=0;
  }
  chiudiParallelo=function(t){
    libera(); blocco(t); dati.primoDisegnoMs=performance.now()-t; velo=true;
    dati.programmiAlVelo=renderer.info.programs.length; dati.linkAlVelo=link;
    if(auto && dati.stato==='parallelo') auto.segna();
    chiudiParallelo=null;
  };
  if(!THREE.rmLotti){ dati.motivo='copia locale assente'; return null; }
  renderer.rmContaLink=function(){ if(velo) dati.nuoviDopoVelo++; else link++; };
  try{ ext=gl.getExtension('KHR_parallel_shader_compile'); }
  catch(e){ dati.motivo=String(e); return null; }
  if(!ext){ dati.motivo='estensione assente'; return null; }
  function raccogli(fila,ombre,ripeti){
    var pronto=false, finito=false, limite=performance.now()+30000, maglie=[];
    fila.forEach(function(e){ if(e.m.parent) maglie.push(e.m); });
    dati.stato='invio';
    /* Una maglia può avere decine di figlie. Anche i loro buffer vanno distribuiti fra i giri. */
    function separa(lista){
      var viste=new Set();
      function figlie(m){
        if(m.isMesh || m.isPoints || m.isLine || m.isSprite) viste.add(m);
        m.children.forEach(function(c){ if(c.visible) figlie(c); });
      }
      lista.forEach(figlie);
      return Array.from(viste);
    }
    maglie=separa(maglie);
    var profondita=separa(ombre), indice=0, ombra=0;
    dati.tratti=[];
    function porzione(t){
      /* Ogni chiamata ripristina la scena prima di restituire il controllo alla carta. */
      while(indice<maglie.length){
        var m=maglie[indice++];
        if(m.parent) RM.prepara([m],false,false,true);
        if(lotto.errore) throw lotto.errore;
        if(performance.now()-t>=12) return false;
      }
      while(ombra<profondita.length && sole.castShadow){
        RM.prepara([profondita[ombra++]],false,true,true);
        if(lotto.errore) throw lotto.errore;
        if(performance.now()-t>=12) return false;
      }
      indice=ombra=0;
      return true;
    }
    function riprendi(err){
      if(finito) return;
      finito=true; renderer.rmLotto=null;
      try{
        if(err){
          dati.stato='03'; dati.motivo=String(err);
          for(var j=controllati;j<lavori.length;j++) lavori[j].scarta();
          libera();
        }else dati.stato='parallelo';
      }finally{ requestAnimationFrame(ripeti); }
    }
    /* Non riempire la coda della GPU di caricamenti mentre la carta deve rispondere.
       Dopo una porzione di disegno, o prima di ricominciare con la 03, su WebGL2
       si aspetta la coda senza bloccare il processore. Nessuna attesa fissa. */
    function smaltisci(continua){
      var segnale, fine=performance.now()+2500;
      function controlla(){
        try{
          if(performance.now()<fine && !gl.isContextLost() && gl.clientWaitSync(segnale,0,0)===gl.TIMEOUT_EXPIRED){
            requestAnimationFrame(controlla); return;
          }
        }catch(e){}
        try{ gl.deleteSync(segnale); }catch(e){}
        continua();
      }
      try{
        if(lavori.length && gl.fenceSync && !gl.isContextLost() && performance.now()<limite){
          segnale=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
          if(segnale){ gl.flush(); requestAnimationFrame(controlla); return; }
        }
      }catch(e){}
      requestAnimationFrame(continua);
    }
    function giro(){
      var t=performance.now(), rt=renderer.getRenderTarget(), fase=dati.stato;
      try{
        if(gl.isContextLost() || t>limite) throw Error('contesto perso o attesa oltre 30 s');
        if(!pronto){
          renderer.rmLotto=lotto;
          if(!porzione(t)){ requestAnimationFrame(giro); return; }
          if(post && post.attivo) post.disegna(new THREE.Scene(),camera,1);
          if(lotto.errore || !lavori.length) throw lotto.errore||Error('nessun programma');
          pronto=true; dati.stato='attesa'; limite=ultimo+30000;
          gl.flush();
        }else{
          if(!controllati){
            /* Si registra il primo sondaggio positivo per ciascun programma, anche fuori ordine. */
            dati.sondaggi++;
            for(var k=0;k<lavori.length;k++){
              var w=lavori[k];
              if(w.traccia.prontoMs===null && gl.getProgramParameter(w.p,ext.COMPLETION_STATUS_KHR)){
                w.traccia.prontoMs=performance.now()-partenza; mancanti--;
              }
            }
            if(mancanti){ requestAnimationFrame(giro); return; }
            dati.inviiMs=ultimo-partenza;
            dati.attesaMs=performance.now()-ultimo;
            dati.inviatiPrimaLettura=lavori.length; dati.stato='verifica';
          }
          while(controllati<lavori.length){
            var l=lavori[controllati];
            if(!gl.getProgramParameter(l.p,gl.LINK_STATUS)) throw Error('collegamento fallito');
            controllati++; l.verifica();
            if(performance.now()-t>=6 && controllati<lavori.length){ requestAnimationFrame(giro); return; }
          }
          /* Materiali e buffer pronti sotto il velo. La 03 conserva le eventuali nuove
             richieste arrivate durante l'attesa, e l'intera fila in caso di errore. */
          dati.stato='materiali';
          if(performance.now()-t>=12 || !porzione(t)){ smaltisci(giro); return; }
          ombre.length=0;
          var preparati=new Set(fila);
          for(var j=quieti.length-1;j>=0;j--) if(preparati.has(quieti[j])) quieti.splice(j,1);
          smaltisci(function(){ riprendi(); }); return;
        }
        requestAnimationFrame(giro);
      }catch(e){ smaltisci(function(){ riprendi(e); }); }
      finally{
        renderer.rmLotto=null; renderer.setRenderTarget(rt); blocco(t);
        dati.tratti.push({fase:fase,ms:performance.now()-t});
      }
    }
    requestAnimationFrame(giro);
  }
  return {raccogli:raccogli,blocco:blocco};
}

/* VERTICI RIUSATI (21 dicembre 2026, passo 1 dell'ottimizzazione). Quasi tutte le geometrie della città sono senza indice: tre vertici per triangolo, anche dove il vertice è lo stesso.
   Una volta sola, a costruzione finita (DOMContentLoaded: tutti i file sono stati eseguiti e il primo disegno vero non è ancora fatto), si tolgono i doppioni ESATTI (stessi bit in tutti gli
   attributi che non sono per istanza) e si mette l'indice, IN POSTO sulla stessa BufferGeometry (altri ne tengono il riferimento). L'ordine dei triangoli e dei vertici dentro il triangolo non
   cambia: groups e drawRange, che contano indici, restano validi; il disegno è identico al pixel. Uint16 sotto 65.536 vertici, se no Uint32. Mai vertici «quasi uguali». Se il risparmio
   è sotto il 10% la geometria resta com'è. Restano com'erano: le geometrie della gente, degli animali e delle barche (gruppo «vita»: lo shader muove i vertici), quelle col segno
   userData.viva (riscritte a pagina aperta: i tamponi delle mura, js/mura.js), quelle con attributi non Float32 o dinamici, le InstancedBufferGeometry. Le geometrie costruite a pagina
   aperta (cambi di qualità, scene delle tappe) restano senza indice. ?vertici=no lascia tutto com'è; RM.vertici dà ms, prima, dopo (vertici), geo (indicizzate), esaminate, saltate. */
RM.vertici=(function(){
  var NO=/[?&]vertici=no/.test(location.search), WR=typeof WeakRef==='function', reg=[], dati={ms:0,prima:0,dopo:0,geo:0,esaminate:0,saltate:0,fatto:false,spento:NO};
  var cacheV=null, idxV=null, scarto=[];
  function indicizza(g){
    var A=g.attributes, nomi=[], V=[], dim=[], nome, a, n, i, k, z, h, p, u, j, c, nk, w;
    if(g.index || !A.position || A.position.itemSize!==3) return 0;
    n=A.position.count; if(n<30) return 0;
    for(nome in A){ a=A[nome]; if(a.isInstancedBufferAttribute) continue;
      if(a.isInterleavedBufferAttribute || !(a.array instanceof Float32Array) || a.usage===THREE.DynamicDrawUsage || a.count!==n || a.array.length!==n*a.itemSize) return 0;
      if(nome==='position'){ nomi.unshift(nome); V.unshift(new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length)); dim.unshift(3); }
      else { nomi.push(nome); V.push(new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length)); dim.push(a.itemSize); } }
    nk=nomi.length; var P=V[0], N=nk>1&&dim[1]===3?V[1]:null;      // la posizione e, se c'è, la normale (la seconda) danno l'impronta; poi si confronta tutto
    /* Una tabella piccola, a una voce per impronta, che tiene l'ultimo vertice nuovo con quell'impronta: i doppioni stanno quasi sempre vicini (gli spigoli di uno stesso solido), quindi basta guardare
       indietro di poco e la tabella resta nella memoria veloce del processore; un doppione lontano che la tabella ha già sostituito resta com'è (un vertice in più, nessun errore).
       I vertici nuovi si scrivono subito in tamponi di lavoro (uno per attributo, riusati da una geometria all'altra), poi si copia solo la parte piena. */
    var T=1; while(T<n*2 && T<32768) T*=2; if(!cacheV) cacheV=new Int32Array(32768); cacheV.fill(0,0,T);
    if(!idxV || idxV.length<n) idxV=new Uint32Array(n);
    var W=[]; for(k=0;k<nk;k++){ if(!scarto[k] || scarto[k].length<n*dim[k]) scarto[k]=new Uint32Array(n*dim[k]); W.push(scarto[k]); }
    var mask=T-1, nu=0, idx=idxV, WP=W[0], WN=N?W[1]:null, troppi=n*.9, esteso=false;
    /* 26 dicembre 2026 (costruzione svelta): quasi tutte le geometrie sono posizione, normale, colore (3 numeri) più tipo e a volte fila (1): per quelle lo stesso giro è scritto per esteso,
       senza i cicli dentro il ciclo (stessa impronta, stessa tabella, stessi confronti: stesso risultato). Si smette appena i vertici nuovi superano il 90%: la geometria resta com'era */
    if((nk===4||nk===5) && dim[0]===3 && dim[1]===3 && dim[2]===3 && dim[3]===1 && (nk===4||dim[4]===1)){ nu=esteso_(P,V[1],V[2],V[3],nk===5?V[4]:null,W,n,mask,troppi,cacheV,idx); if(nu<0) return 0; esteso=true; }
    if(!esteso) for(i=0;i<n;i++){ var i3=i*3;
      h=Math.imul(2166136261^P[i3],16777619); h=Math.imul(h^P[i3+1],16777619); h=Math.imul(h^P[i3+2],16777619); if(N){ h=Math.imul(h^N[i3],16777619); h=Math.imul(h^N[i3+1],16777619); h=Math.imul(h^N[i3+2],16777619); }
      p=(h^(h>>>15))&mask; u=cacheV[p];
      if(u){ var j3=(u-1)*3;
        if(P[i3]===WP[j3] && P[i3+1]===WP[j3+1] && P[i3+2]===WP[j3+2] && (!N || (N[i3]===WN[j3] && N[i3+1]===WN[j3+1] && N[i3+2]===WN[j3+2]))){
          for(k=N?2:1;k<nk;k++){ z=dim[k]; w=V[k]; var o2=W[k], x=i*z, y=(u-1)*z, e=x+z; while(x<e && w[x]===o2[y]){ x++; y++; } if(x<e) break; }
          if(k===nk){ idx[i]=u-1; continue; } } }
      for(k=0;k<nk;k++){ z=dim[k]; w=V[k]; var o3=W[k], x2=i*z, y2=nu*z; for(c=0;c<z;c++) o3[y2+c]=w[x2+c]; }
      idx[i]=nu; cacheV[p]=++nu; if(nu>troppi) return 0; }
    if(nu>n*.9) return 0;
    for(k=0;k<nk;k++){ a=A[nomi[k]]; z=dim[k]; var b=new (RM.Lista||THREE.BufferAttribute)(new Float32Array(W[k].slice(0,nu*z).buffer),z,a.normalized); b.usage=a.usage; g.setAttribute(nomi[k],b); }
    var ix; if(nu<65536){ ix=new Uint16Array(n); for(i=0;i<n;i++) ix[i]=idx[i]; } else ix=idx.slice(0,n);
    g.setIndex(new THREE.BufferAttribute(ix,1));
    g.dispose();      // se il primo disegno parziale l'aveva già caricata, la scheda grafica lascia i vecchi tamponi e prende i nuovi
    dati.prima+=n; dati.dopo+=nu; dati.geo++; g.userData.vertici=[n,nu];
    return 1; }
  function esteso_(P,N,C,Q,F,W,n,mask,troppi,cache,idx){
    var WP=W[0], WN=W[1], WC=W[2], WQ=W[3], WF=F?W[4]:null, nu=0, i, i3, h, p, u, j, j3, a, b, c, d, e, f, g0, g1, g2, q, s;
    for(i=0,i3=0;i<n;i++,i3+=3){
      a=P[i3]; b=P[i3+1]; c=P[i3+2]; d=N[i3]; e=N[i3+1]; f=N[i3+2]; g0=C[i3]; g1=C[i3+1]; g2=C[i3+2]; q=Q[i]; s=F?F[i]:0;
      h=Math.imul(2166136261^a,16777619); h=Math.imul(h^b,16777619); h=Math.imul(h^c,16777619); h=Math.imul(h^d,16777619); h=Math.imul(h^e,16777619); h=Math.imul(h^f,16777619);
      p=(h^(h>>>15))&mask; u=cache[p];
      if(u){ j=u-1; j3=j*3;
        if(a===WP[j3] && b===WP[j3+1] && c===WP[j3+2] && d===WN[j3] && e===WN[j3+1] && f===WN[j3+2] && g0===WC[j3] && g1===WC[j3+1] && g2===WC[j3+2] && q===WQ[j] && (!F || s===WF[j])){ idx[i]=j; continue; } }
      j3=nu*3; WP[j3]=a; WP[j3+1]=b; WP[j3+2]=c; WN[j3]=d; WN[j3+1]=e; WN[j3+2]=f; WC[j3]=g0; WC[j3+1]=g1; WC[j3+2]=g2; WQ[nu]=q; if(F) WF[nu]=s;
      idx[i]=nu; cache[p]=++nu; if(nu>troppi) return -1; }
    return nu; }
  /* I dettagli minuti segnati da B.fine (js/costruttore.js) passano in coda, a gruppi interi di tre vertici: g.userData.grosso è quanti ne restano davanti */
  function inCoda(g){ var F=g.attributes.fine, f=F.array, n=F.count, i, k, l, nome, a, z, d, s, N=[0,0,0,0,0,0,0,0]; g.deleteAttribute('fine');
    if(g.index || (g.userData&&g.userData.codaFissa)) return; for(i=0;i<n;i+=3) N[f[i]|0]+=3; if(N[0]===n || N[0]===0) return;
    for(nome in g.attributes){ a=g.attributes[nome]; if(a.count!==n || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute) return; }
    var i1, o, e, m, R0=N[5], L0=N[4], F0=R0+L0+N[0], V0=F0+N[6], C=[R0+L0,V0,V0+N[1],V0+N[1]+N[2],R0,0,F0,n-N[7]];      // l'ordine: i remoti (grado 5, B.segnaRemoto), le forme da lontano (4, B.lontano), il grosso (0), ciò che i remoti sostituiscono (6), i fini (1), i medi (2), i finissimi (3), quelli da non disegnare mai (7)
    for(nome in g.attributes){ a=g.attributes[nome]; z=a.itemSize*3; s=a.array; d=new s.constructor(s.length); l=C.map(function(c){ return c/3*z; });
      for(i=0;i<n;i=i1){ k=f[i]|0; for(i1=i+3;i1<n && (f[i1]|0)===k;i1+=3); o=i*a.itemSize; e=Math.min(i1*a.itemSize,s.length); m=l[k]; if(e-o>48) d.set(s.subarray(o,e),m); else while(o<e) d[m++]=s[o++]; l[k]+=(i1-i)*a.itemSize; } a.array=d; a.needsUpdate=true; }      // a blocchi: i triangoli di seguito dello stesso grado si copiano insieme (26 dicembre 2026, costruzione svelta)
    g.userData.grosso=V0; g.userData.lontani=L0; g.userData.remoti=R0; g.userData.fondo=F0; g.userData.gradi=[V0,V0+N[1],V0+N[1]+N[2],N[7]?n-N[7]:Infinity]; dati.fini=(dati.fini||0)+n-N[0]; }      // gradi: quanti vertici si disegnano al grado 0 (solo il grosso), 1 (con i pezzi fini), 2 (con i medi), 3 (tutto)
  function applica(){
    var t0=performance.now(), esclusi=new Set(), scelti=new Set(), i, g;
    scene.traverse(function(o){ if(!o.geometry) return;
      var viva=!o.isMesh || o.isSkinnedMesh || (o.userData && o.userData.copiaDi) || (o.geometry.userData && o.geometry.userData.viva) || o.geometry.isInstancedBufferGeometry;
      if(!viva){ for(var q=o;q;q=q.parent) if(q.userData && q.userData.gruppo==='vita'){ viva=true; break; } }
      if(viva) esclusi.add(o.geometry); else scelti.add(o.geometry); });
    for(i=0;i<reg.length;i++){ g=WR?reg[i].deref():reg[i]; if(g && !g.userData.morta && !esclusi.has(g) && !scelti.has(g)) attesa.add(g); }      // 27 dicembre 2026: le geometrie fuori scena (le varianti degli altri anni) si riordinano dopo l'apertura, o quando servono (dati.pronta)
    reg.length=0;
    esclusi.forEach(function(x){ if(x.attributes && x.attributes.fine) x.deleteAttribute('fine'); });
    scelti.forEach(function(x){ if(!esclusi.has(x) && x.attributes.fine) inCoda(x); });
    scelti.forEach(function(x){ if(esclusi.has(x)) return; dati.esaminate++; if(!indicizza(x)) dati.saltate++; });
    cacheV=idxV=null; scarto.length=0; dati.fatto=true; dati.ms=+(performance.now()-t0).toFixed(1); }
  if(!NO) document.addEventListener('DOMContentLoaded',function(){ try{ applica(); }catch(e){ console.warn('Vertici riusati: interrotto',e); }
    RM.moduli.push(inScena); RM.frame.push(smaltisci); });
  function inScena(){ if(attesa.size) scene.traverse(function(o){ if(o.geometry && attesa.has(o.geometry)) una(o.geometry); }); }
  function smaltisci(){ if(!attesa.size) return; inScena(); if(!RM.disegnata || daVelo(performance.now())<3000) return; var t0=performance.now(); while(attesa.size && performance.now()-t0<4) una(attesa.values().next().value); if(!attesa.size){ cacheV=idxV=null; scarto.length=0; } }
  /* 27 dicembre 2026: ciò che all'apertura non è in scena aspetta qui; una geometria per fotogramma a pagina aperta, e subito se un cambio d'anno la mette in scena (dati.pronta, dal modulo in coda qui sotto) */
  var attesa=new Set();
  function una(g){ attesa.delete(g); if(g.userData.morta) return; if(g.attributes.fine) inCoda(g); dati.esaminate++; if(!indicizza(g)) dati.saltate++; }
  dati.attesa=attesa;
  dati.pronta=function(g){ if(g && attesa.has(g)) una(g); return g; };
  dati.tardi=function(g){ if(!NO && dati.fatto) una(g); return g; };      // una variante nata a pagina aperta
  dati.svuota=function(){ attesa.forEach(una); cacheV=idxV=null; scarto.length=0; };      // per le prove
  function morta(){ this.userData.morta=true; attesa.delete(this); }      // chi chiama dispose() ha finito con quella geometria (di solito ne ha fatta una nuova al suo posto): non si indicizza una geometria già scartata
  dati.registra=function(g){ if(NO || dati.fatto) return; g.addEventListener('dispose',morta); reg.push(WR?new WeakRef(g):g); };      // le geometrie del costruttore, anche quelle che non stanno in scena (varianti degli anni)
  return dati; })();
/* FORME A RIPOSO (28-29 dicembre 2026, ottimizzazione della memoria). Di ogni forma il browser tiene due copie: quella della scheda grafica, che serve a disegnare, e quella in memoria (attribute.array), che dopo il primo disegno
   non legge quasi più nessuno; in più i monumenti che cambiano negli anni tengono anche le forme che in quell'anno non si vedono. Nell'800 erano 403 MB sul PC e 140 sul telefono. Qui la copia in memoria si compatta:
   i valori di una forma sono pochi e ripetuti, quindi di ogni attributo si tiene la tavola dei valori diversi (coi loro bit esatti) e, per ogni vertice, il numero della voce. La copia della scheda grafica non si tocca: il disegno
   non cambia e non costa di più. Chi legge attribute.array (il verde, il tocco, le prove, un contesto grafico perso e ripreso) ritrova da sé la lista intera, identica al bit: la lettura la rifà e la rimette al suo posto.
   Possono riposare solo le liste che RM.vertici crea riordinando i vertici a costruzione finita (tipo RM.Lista): fin lì la città si costruisce con gli attributi comuni di three, perché un tipo in più, o array riscritto nel prototipo di tutti,
   allungava l'ingresso di due o tre secondi. Lista ha getX, getY e getZ suoi, così le letture degli altri attributi non incontrano un quinto tipo: oltre quattro il browser le fa dieci volte più lente (29 dicembre 2026).
   Si lavora quando nessuno tocca la pagina da due secondi e mezzo, al più tre millesimi per fotogramma, solo sulle forme del costruttore, mai su quelle vive o dinamiche, e solo su quelle che la scheda grafica ha già
   ricevuto: una forma mai mostrata (di un altro anno) resta intera, perché rifarla alla prima comparsa allungava il primo viaggio fra le tappe sul telefono.
   Dopo quattro risvegli una forma resta sveglia: qualcuno la legge spesso. Nel modo «A piedi» non si lavora. Se la memoria finisce mentre si compatta, il lavoro si butta e si smette (guasto): le liste restano intere. ?riposo=no la spegne. RM.riposo dà forme, prima e dopo (byte), risvegli, msRisvegli, msLavoro. */
RM.riposo=(function(){
  var dati={spento:/[?&]riposo=no/.test(location.search)||typeof WeakRef!=='function'||!RM.vertici, giro:true, forme:0, prima:0, dopo:0, risvegli:0, msRisvegli:0, msLavoro:0}; if(dati.spento) return dati;
  var note=[], coda=[], volte=new WeakMap(), tAnno=-1e9, tMano=-1e9, tSveglia=-1e9, lav=null, TAV=1<<17, tab=null, pal=null;
  class Lista extends THREE.BufferAttribute{ constructor(a,z,n){ super(a,z,n); this.riposo=null; this.caricata=false; this.onUploadCallback=caricata; }      // gli stessi campi, sempre, da sveglia e a riposo
    get array(){ return this.lista||sveglia(this); }
    set array(v){ if(this.riposo) alza(this); this.lista=v; }
    getX(i){ return (this.lista||sveglia(this))[i*this.itemSize]; }
    getY(i){ return (this.lista||sveglia(this))[i*this.itemSize+1]; }
    getZ(i){ return (this.lista||sveglia(this))[i*this.itemSize+2]; } }
  function caricata(){ this.caricata=true; dati.giro=true; }      // la chiama three quando ha dato la lista alla scheda grafica
  Lista.prototype.constructor=THREE.BufferAttribute;      // una copia (clone) torna un attributo comune
  RM.Lista=Lista;      // la usa indicizza, in RM.vertici
  var registra=RM.vertici.registra; RM.vertici.registra=function(g){ note.push(new WeakRef(g)); return registra.apply(this,arguments); };
  function adatta(g){ var A=g.attributes, k, a, sveglio=false; if(!A.position || A.position.count<300 || g.isInstancedBufferGeometry || g.userData.viva || (volte.get(g)|0)>3) return false;
    for(k in A){ a=A[k]; if(a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || a.usage===THREE.DynamicDrawUsage) return false; if(a.riposo || !(a instanceof Lista)) continue; if(!a.caricata) return false; if(!(a.array instanceof Float32Array) || a.array.length!==a.count*a.itemSize) return false; sveglio=true; }
    return sveglio; }
  /* la tavola dei valori diversi: w numeri per voce (1, oppure 3 presi insieme), dal posto c, ogni z. Si riempie a bocconi di 12.000 vertici: true quando è finita, null se le voci sono più di 65.536 */
  function tavola(p){ var a=p.a, U=p.U, n=a.count, z=a.itemSize, M=TAV-1, ix=p.ix, nu=p.nu, i=p.i, f=Math.min(n,i+12000), j, h, u, q, x, y, d;
    if(p.w===1) for(j=i*z+p.c;i<f;i++,j+=z){ x=U[j]; h=Math.imul(x^(x>>>15),0x9E3779B1); h=(h^(h>>>13))&M; while((u=tab[h])!==0 && pal[u-1]!==x) h=(h+1)&M; if(u===0){ if(nu===65536) return null; pal[nu]=x; u=tab[h]=++nu; } ix[i]=u-1; }
    else for(j=i*3;i<f;i++,j+=3){ x=U[j]; y=U[j+1]; d=U[j+2]; h=Math.imul(x^(x>>>15),0x9E3779B1); h=Math.imul(h^y^(y>>>15),0x85EBCA6B); h=Math.imul(h^(h>>>13)^d^(d>>>15),0xC2B2AE35); h=(h^(h>>>15))&M;
      while((u=tab[h])!==0){ q=(u-1)*3; if(pal[q]===x && pal[q+1]===y && pal[q+2]===d) break; h=(h+1)&M; } if(u===0){ if(nu===65536) return null; q=nu*3; pal[q]=x; pal[q+1]=y; pal[q+2]=d; u=tab[h]=++nu; } ix[i]=u-1; }
    p.nu=nu; p.i=i; return i===n; }
  function passo(){ var p=lav.passi[lav.k], a=p.a, n=a.count, z=a.itemSize, r, i, j, x; if(a.riposo){ p.ver=a.version; lav.k++; return; }
    if(!p.U){ p.ver=a.version; p.U=new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length); p.ix=new Uint16Array(n); p.nu=p.i=0; if(!tab){ tab=new Int32Array(TAV); pal=new Uint32Array(65536*3); } else tab.fill(0); }
    var ok=tavola(p); if(ok===false) return;
    if(ok===null && p.w===3){ lav.k++; p.U=p.ix=null; lav.passi.splice(lav.k,0,{a:a,w:1,c:0},{a:a,w:1,c:1},{a:a,w:1,c:2}); return; }
    if(ok) r={w:p.w, c:p.c, ix:p.nu<=256?new Uint8Array(p.ix):p.ix, v:pal.slice(0,p.nu*p.w)};
    if(!ok || r.v.byteLength+r.ix.byteLength>n*p.w*4){ x=new Uint32Array(n*p.w); if(p.w===3) x.set(p.U); else for(i=0,j=p.c;i<n;i++,j+=z) x[i]=p.U[j]; r={w:p.w,c:p.c,ix:null,v:x}; }
    lav.k++; p.U=p.ix=null; if(!lav.fatti.has(a)) lav.fatti.set(a,[]); lav.fatti.get(a).push(r); }
  function peso(L){ return L.reduce(function(s,r){ return s+r.v.byteLength+(r.ix?r.ix.byteLength:0); },0); }
  function corica(a,L){ dati.prima+=a.count*a.itemSize*4; dati.dopo+=peso(L); a.lista=null; a.riposo=L; }
  function alza(a){ dati.prima-=a.count*a.itemSize*4; dati.dopo-=peso(a.riposo); a.riposo=null; dati.giro=true; tSveglia=performance.now(); }
  function sveglia(a){ var t=performance.now(), n=a.count, z=a.itemSize, F=new Float32Array(n*z), V=new Uint32Array(F.buffer);
    a.riposo.forEach(function(r){ var ix=r.ix, v=r.v, i, j, q; if(r.w===3){ if(!ix) V.set(v); else for(i=0,j=0;i<n;i++,j+=3){ q=ix[i]*3; V[j]=v[q]; V[j+1]=v[q+1]; V[j+2]=v[q+2]; } } else if(!ix) for(i=0,j=r.c;i<n;i++,j+=z) V[j]=v[i]; else for(i=0,j=r.c;i<n;i++,j+=z) V[j]=v[ix[i]]; });
    alza(a); a.lista=F; dati.risvegli++; dati.msRisvegli+=performance.now()-t; return F; }
  function cerca(){ var S=new Set(); coda=[]; note=note.filter(function(w){ var g=w.deref(); if(!g || S.has(g)) return false; S.add(g); if(adatta(g)) coda.push(w); return true; }); }
  function comincia(g){ var A=g.attributes, k, a, c, P=[]; for(k in A){ a=A[k]; if(a.riposo || !(a instanceof Lista)) continue; if(a.itemSize===3 && k!=='position') P.push({a:a,w:3,c:0}); else for(c=0;c<a.itemSize;c++) P.push({a:a,w:1,c:c}); } lav={g:g, passi:P, k:0, fatti:new Map()}; }
  function finisci(){ var g=lav.g, v=volte.get(g)|0, ferma=lav.passi.every(function(p){ return p.a.version===p.ver; }); if(ferma){ volte.set(g,v+1); if(!v) dati.forme++; lav.fatti.forEach(function(L,a){ if(!a.riposo) corica(a,L); }); } lav=null; }      // ferma: nessuno l'ha riscritta intanto
  function lavora(){ if(dati.guasto) return; var t0=performance.now();
    if((RM.piedi && RM.piedi.attivo()) || t0-tMano<2500 || t0-tAnno<4000 || t0-tSveglia<4000 || !RM.disegnata || !RM.vertici.fatto || RM.vertici.attesa.size || RM.inViaggio) return;
    try{ if(!lav && !coda.length){ if(!dati.giro){ tab=pal=null; return; } dati.giro=false; cerca(); return; }
    do{ if(!lav){ var w=coda.shift(), g=w&&w.deref(); if(!g) break; comincia(g); } else if(lav.k<lav.passi.length) passo(); else finisci(); }while((lav||coda.length) && performance.now()-t0<2.5); }
    catch(e){ lav=tab=pal=null; coda=[]; dati.guasto=String(e&&e.message||e); }      // memoria finita a metà lavoro: la forma resta intera (corica arriva solo a lavoro finito) e non si riprova più
    dati.msLavoro+=performance.now()-t0; }
  ['pointerdown','pointermove','wheel','keydown','touchstart','touchmove'].forEach(function(e){ window.addEventListener(e,function(){ tMano=performance.now(); },{capture:true,passive:true}); });
  document.addEventListener('DOMContentLoaded',function(){ RM.moduli.push(function(){ dati.giro=true; lav=null; coda=[]; tAnno=performance.now(); }); RM.frame.push(lavora); });      // a ogni cambio d'anno il lavoro a metà si butta
  return dati; })();
RM.preparaAlVelo=preparaAllAvvio;
/* Ingresso svelto: roma.html chiama questi due fra un file e l'altro, mentre la città si costruisce. Tre programmi (il materiale dei monumenti e i suoi fratelli) vogliono da soli una ventina di secondi:
   chiesti prima di costruire i monumenti, la scheda grafica li prepara intanto (26 dicembre 2026). Senza ingresso svelto non fanno nulla. */
RM.ingresso={
  pesanti:function(){ if(!pigro || !RM.unoPerTutti) return; var g=new THREE.BoxGeometry(1,1,1), n=g.attributes.position.count, L=[RM.unoPerTutti(),RM.primaProfondita()].map(function(m){ var o=new THREE.Mesh(g,m); o.castShadow=o.receiveShadow=true; if(m.userData.rovina) o.customDepthMaterial=m.userData.ombra; return o; });
    g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3).fill(1),3)); L.forEach(function(o){ scene.add(o); });
    pigro.chiedi(function(){ L.forEach(function(o){ RM.prepara([o],false,true,true); }); }); L.forEach(function(o){ scene.remove(o); }); g.dispose(); },
  sguardo:function(){ if(!pigro || !RM.preparaAlVelo) return; var t=performance.now(); pigro.chiedi(function(){ renderer.shadowMap.needsUpdate=true; renderer.setRenderTarget(post?post.tela:null); renderer.render(scene,camera); }); (pigro.dati.sguardi=pigro.dati.sguardi||[]).push([Math.round(t),Math.round(performance.now()-t),renderer.info.programs.length]); } };
RM.preparaTutto=function(){
  if(!preparaConsentita()) return;
  RM.prepara(scene.children.filter(function(o){ return !o.isLight && !(o.userData && o.userData.copiaDi); }),'quieto',true);
};
/* Dietro il velo si cede il passo alla carta dopo ogni programma nuovo o dopo 6 ms di lavoro.
   Le ombre hanno una sola passata di prova. Il primo disegno della città intera rifà la mappa. */
if(RM.preparaAlVelo) document.addEventListener('DOMContentLoaded',function(){
  var ombre=[], iniziato=false, prova=avviaParallelo();
  function fine(){
    RM.preparaAlVelo=false; quietoOmbre=false;
    ombre.length=0; ombraSporca=ombraChiesta=true;
    if(window.RM_carica) RM_carica.citta('Il primo disegno');
  }
  /* si disegna la prima veduta (sulla tela degli effetti, dietro il velo) finché tutti i suoi programmi ci sono: un giro li chiede, i seguenti trovano ciò che i primi non potevano sapere (gli effetti, le ombre) */
  function passoSvelto(){
    if(!iniziato && RM.ingresso) RM.ingresso.sguardo();
    var D=pigro.dati, t=performance.now();
    try{
      if(!iniziato){ iniziato=true; D.inizioMs=Math.round(t); D.giri=0; if(RM.preparaPiena) RM.preparaPiena(); scene.updateMatrixWorld(true); RM.preparaTutto(); }
      if(t-D.inizioMs<60000 && pigro.inVolo()){ setTimeout(passoSvelto,40); return; }
      pigro.inizio(); D.giri++; renderer.shadowMap.needsUpdate=true;
      if(post && post.attivo) post.disegna(scene,camera,1); else renderer.render(scene,camera);
      if(pigro.manca && t-D.inizioMs<60000){ setTimeout(passoSvelto,40); return; }
    }catch(e){ console.warn('Ingresso svelto interrotto',e); }
    D.alVelo=renderer.info.programs.length; D.pronteMs=Math.round(performance.now()); D.restano=quieti.length;
    RM.preparaAlVelo=false; ombraSporca=ombraChiesta=true;
    if(window.RM_carica) RM_carica.citta('Il primo disegno');
  }
  if(pigro){ if(window.RM_carica) RM_carica.citta('Preparo la grafica'); requestAnimationFrame(passoSvelto); return; }
  function passo(){
    var inizio=performance.now();
    try{
      var scadenza=inizio+6, n=renderer.info.programs.length;
      if(!iniziato){
        iniziato=true;
        if(RM.preparaPiena) RM.preparaPiena();
        scene.updateMatrixWorld(true);
        RM.preparaTutto();
        var profondita=new Set();
        scene.traverse(function(m){
          if(!m.castShadow || !m.material || (m.userData && m.userData.copiaDi)) return;
          var k=(m.customDepthMaterial?m.customDepthMaterial.uuid:'base')+(m.isInstancedMesh?(m.instanceColor?'ic':'i'):'s');
          if(!profondita.has(k)){ profondita.add(k); ombre.push(m); }
        });
        if(prova){ prova.raccogli(quieti.slice(),ombre,passo); return; }
        if(performance.now()>=scadenza){ requestAnimationFrame(passo); return; }
      }
      while(quieti.length){
        var m=quieti.shift().m; if(!m.parent) continue;
        RM.prepara([m]);
        if(renderer.info.programs.length!==n || performance.now()>=scadenza){ requestAnimationFrame(passo); return; }
      }
      if(ombre.length && sole.castShadow) RM.prepara(ombre,false,true);
    }catch(e){ console.warn('Preparazione grafica interrotta',e); quieti.length=0; }
    finally{ if(prova) prova.blocco(inizio); }
    fine();
  }
  if(window.RM_carica) RM_carica.citta('Preparo la grafica');
  requestAnimationFrame(passo);
},{once:true});
RM.preparaAffretta=function(){ while(quieti.length){ var e=quieti.shift(); if(e.m.parent) daPreparare.push(e.m); } };
RM.preparaQuieti=function(){ return quieti.length; };      // per le prove
RM.prepara=function(oggetti,poco,ombre,separate){
  if(poco==='quieto'){ oggetti.forEach(function(o){ if(o) o.traverse(function(m){ if(!(m.isMesh||m.isPoints||m.isLine) || !m.material) return; var k=chiaveMat(m)+(ombre?'o':'');
      var chiavi=quietiVisti.get(m.material);
      if(!chiavi){ chiavi={}; quietiVisti.set(m.material,chiavi); }
      if(!chiavi[k]){ chiavi[k]=1; quieti.push({m:m, ombre:!!ombre}); if(ombre) quietoOmbre=true; } }); });
    if(!RM.preparaAlVelo && !quietoInCorso && quieti.length){ quietoInCorso=true; ozio(giroQuieto); } return; }
  if(poco){ var visti={}; oggetti.forEach(function(o){ if(o) o.traverse(function(m){ if(!(m.isMesh||m.isPoints||m.isLine) || !m.material) return;      // una maglia per materiale (e per tipo: con istanze o no), una per fotogramma
      var k=chiaveMat(m); if(!visti[k]){ visti[k]=1; daPreparare.push(m); } }); }); return; }
  var dentro=new Set(), antenati=new Set(), salv=[], cull=[];
  oggetti.forEach(function(o){ if(!o) return; dentro.add(o); if(!o.visible){ o.visible=true; salv.push([o,false]); } var p=o.parent; while(p && p!==scene){ antenati.add(p); p=p.parent; } });
  function nascondi(nodo){ nodo.children.forEach(function(c){ if(c.isLight) return; if(dentro.has(c)){ if(separate && c.children.length) nascondi(c); return; } if(antenati.has(c)){ if(!c.visible){ salv.push([c,false]); c.visible=true; } nascondi(c); return; } if(c.visible){ c.visible=false; salv.push([c,true]); } }); }
  nascondi(scene);
  dentro.forEach(function(o){ o.traverse(function(m){ if((m.isMesh||m.isPoints||m.isLine) && m.frustumCulled){ m.frustumCulled=false; cull.push(m); } }); });
  var rt=renderer.getRenderTarget(), sm=renderer.shadowMap, nu=sm.needsUpdate, au=sm.autoUpdate;
  if(ombre){ sm.needsUpdate=true; ombraChiesta=true; ombraSporca=true; }      // ombraSporca: al primo disegno vero la mappa si rifà subito, senza aspettare      // anche i programmi delle ombre: la mappa si disegna con questa sola maglia e si rifà al primo disegno vero
  else { sm.needsUpdate=false; sm.autoUpdate=false; }      // la mappa delle ombre non si rifà con la scena quasi vuota: un rifacimento chiesto in questo fotogramma resta per il disegno vero
  var su=scene.autoUpdate; scene.autoUpdate=false;      // 28 novembre 2026, quarto giro: il disegno di prova non rifà le matrici di tutta la città (le ha rifatte l'ultimo disegno vero; qui conta solo il programma): sul banco a 4x un millesimo e mezzo a prova, nel viaggio verso l'800 una prova per fotogramma
  try{ preparando=true; renderer.setRenderTarget(post?post.tela:null); renderer.render(scene,camera); }
  finally{ preparando=false; scene.autoUpdate=su; renderer.setRenderTarget(rt); sm.needsUpdate=nu; sm.autoUpdate=au; salv.forEach(function(s){ s[0].visible=s[1]; }); cull.forEach(function(m){ m.frustumCulled=true; }); }
};
var orologio=new THREE.Clock(), somma=0, quanti=0, occhioPrima=new THREE.Vector3(), puntoPrima=new THREE.Vector3();
/* Quando la scena non è sullo schermo (si è scesi a leggere, o sul telefono si guarda la mappa) non si disegna: la pagina scorre meglio e la batteria ringrazia. */
RM.fuoriVista=false;
RM.contenitoreInVista=function(){ return contenitore.clientWidth>40 && contenitore.clientHeight>40; };      // per il sipario (index.html): sul telefono, con la carta davanti, la città non ha misura
if(window.IntersectionObserver) new IntersectionObserver(function(v){ RM.fuoriVista=!v[v.length-1].isIntersecting; },{rootMargin:'80px'}).observe(contenitore);
var tsPrima=0;
/* 19 dicembre 2026, il tetto dei fotogrammi sugli schermi veloci (riserva 1481: il PC dell'utente a 300 Hz scaldava; patch dell'altro agente, regola rifatta «mai sotto 60», riserva 1496).
   Sopra i 60 Hz la città si disegna un battito ogni k, con k = parte intera di (16,67 + 0,25 millesimi) diviso il periodo dello schermo: fino a 117 Hz ogni battito, come prima;
   120 Hz ogni 2 (60 al secondo), 144 ogni 2 (72), 165 ogni 2 (82,5), 240 ogni 4, 300 ogni 5, 360 ogni 6 (60). Mai sotto i 60 al secondo (al più 59,1 su uno schermo appena sotto
   un multiplo di 60, per esempio 119 Hz: è il margine che tiene 120 e 300 Hz a 60 anche coi tempi arrotondati), e a cadenza regolare, senza alternare 2 e 3 battiti.
   Con k = 1 non si salta nulla: a 60 Hz il ciclo è quello di prima anche con battiti irregolari. Il periodo si rilegge ogni 60 richiami. Il più fidato è quello dei
   richiami che vengono dopo un disegno saltato (liberi): il filo era libero, arrivano al battito dopo (schermoP, la loro mediana). Senza richiami saltati vale la stima
   su tutti gli intervalli (stimaPeriodo: il punto al quarto, due medie attorno a lui, poi il tempo di tutti gli intervalli diviso il numero dei battiti, dove un battito
   perso o un disegno lungo contano per due o più), e il periodo dello schermo già trovato resta se il ritmo ne è un multiplo (è il lavoro a fermarlo), se no si cancella.
   Si disegna quando dall'ultimo disegno sono passati almeno k - 1/2 battiti: mezzo battito di margine per il tremolio dei tempi;
   un battito perso sposta il disegno al battito dopo, senza debito. Il tempo fra due disegni resta così sotto 1/60 di secondo quando la macchina regge, e uguale a prima
   quando non regge: misura d'avvio, regolatore e scala della qualità leggono ciò che leggerebbero su uno schermo a 60 Hz. ?ritmo=libero spegne il tetto; ?ritmo=30 resta com'era. */
/* La sonda: se ogni richiamo disegna e il disegno dura più di un battito (per esempio 12 millesimi su uno schermo a 300 Hz), i richiami arrivano solo dopo il lavoro e il
   ritmo sembra quello di uno schermo a 75 Hz: da soli i tempi non lo distinguono. Allora, quando il passo è 1 e il ritmo è più veloce di 69 al secondo, una volta si salta
   un disegno: i richiami dopo arrivano col filo libero e danno il periodo vero dello schermo (schermoP); se il primo è più corto di 6 millesimi se ne saltano
   fino a tre (8 millesimi a 360 Hz), perché un intervallo solo, col tremolio dei tempi, può sbagliare il divisore. Se il periodo è quello (uno schermo a 72-100 Hz) non si risonda
   finché il ritmo non cambia: lì costa un fotogramma ripetuto, una volta per visita. A 60 Hz non si sonda mai.
   19 dicembre 2026, dopo (l'utente sul fotogramma ripetuto: «Toglilo»): la sonda è solo di riserva. Il periodo dello schermo si misura PRIMA del primo disegno, nei richiami
   in cui la città non si disegna: dietro il velo dell'avvio (RM.preparaAlVelo) e quando la città è fuori vista o coperta dalla carta (battitoLibero, schermoDa: il gruppo
   degli intervalli più corti, se ne ha almeno cinque, dà il battito singolo; stimaPeriodo lo precisa; vale solo se quasi tutti gli altri ne sono multipli). Lo si passa ad aspettaBattito quando la città
   riprende a disegnarsi (schermoV → schermoP). periodoV, quello che legge TQ(), non serve qui: nasce solo a città nascosta (non all'avvio con la città in vista) ed è
   una mediana, che dietro il velo, col filo occupato dai programmi, può cadere su due battiti. La sonda resta per quando la misura manca (Safari sull'iPhone, che non ha
   il velo) o quando il ritmo smette di essere un multiplo del periodo noto (finestra spostata su un altro schermo). */
var passo60=1000/60, battitoPrima=0, disegnoPrima=0, saltato=false, intervalli=[], liberi=[], periodoB=0, passoB=1, schermoP=0, sondaOra=0, sondaS=0, sondaN=-1, sonde=0, liberiV=[], tsV=0, schermoV=0;
RM.ritmoLibero=/[?&]ritmo=libero(?:&|$)/.test(location.search);
RM.ritmoStato=function(){ return {periodo:+periodoB.toFixed(3), passo:passoB, schermo:+schermoP.toFixed(3), sonde:sonde, libero:!!RM.ritmoLibero, vuoto:+schermoV.toFixed(3), nVuoto:liberiV.length}; };      // per le prove
function multipli(a,q,minimo){      // quanti intervalli (fino a 8 battiti) sono multipli di q: vero se quasi tutti, o se sono troppo pochi per dire di no (minimo falso)
  var t=0, j=0, k, x, m; for(k=0;k<a.length;k++){ x=a[k]/q; m=Math.round(x); if(m>=1 && m<=8){ t++; if(Math.abs(x-m)<.25) j++; } }
  return t<20?!minimo:j>=t*.85;
}
function schermoDa(a){      // il battito dello schermo dagli intervalli dei richiami senza disegno: il terzo più corto, se almeno cinque intervalli valgono lui e quasi tutti gli altri ne sono multipli
  var b=a.slice().sort(function(x,y){ return x-y; }), q=b[Math.min(2,b.length-1)], n=0, s=0, k, v;
  for(k=0;k<a.length;k++) if(Math.abs(a[k]/q-1)<.3){ s+=a[k]; n++; }
  if(n<5) return 0;
  v=stimaPeriodo(a,s/n); return multipli(a,v,true)?v:0;      // la media del gruppo, poi il tempo totale diviso i battiti: il tremolio dei tempi si annulla
}
function battitoLibero(ts){
  if(tsV && ts>tsV){ var d=ts-tsV; if(d>=1 && d<100){ liberiV.push(d); if(liberiV.length>120) liberiV.shift(); if(liberiV.length>=20){ var v=schermoDa(liberiV); if(v) schermoV=v; } } }
  tsV=ts;
}
function passoDi(p){ return Math.max(1,Math.floor((passo60+.25)/p)); }
function stimaPeriodo(a,p0){      // p0: il battito singolo già noto a grandi linee (la mediana dei richiami liberi); se manca lo si cerca
  var b=a.slice().sort(function(x,y){ return x-y; }), p=p0||b[b.length>>2], s, n, k, m, j;
  if(!p0) for(j=0;j<2;j++){ s=0; n=0; for(k=0;k<a.length;k++) if(a[k]>p*.5 && a[k]<p*1.5){ s+=a[k]; n++; } if(n) p=s/n; }
  for(j=0;j<3;j++){ s=0; n=0; for(k=0;k<a.length;k++){ m=Math.round(a[k]/p); if(m>=1 && m<=8 && Math.abs(a[k]/p-m)<.35){ s+=a[k]; n+=m; } } if(n) p=s/n; }      // tempo totale diviso battiti contati, tre volte: ogni giro conta meglio i battiti del giro prima
  return p;
}
/* ?fermo=30: un multiplo intero del passo normale, mai una successione di passi diversi.
   Restano liberi i battiti della pagina, della carta e delle infografiche. */
var riposo=null;
/* 19 dicembre 2026, sera: ACCESO A TUTTI SUI PC, spento sui telefoni (TEL_DEF). L'utente l'ha provato: sul PC «funziona bene», sul telefono «leggermente a scatti i passanti».
   ?fermo=no lo spegne sul PC; ?fermo=30 lo accende anche su un telefono, per le prove. */
if((/[?&]fermo=30(?:&|$)/.test(location.search) || (!TEL_DEF && !/[?&]fermo=no(?:&|$)/.test(location.search))) && !RM.ritmoLibero &&
   !/[?&](?:ritmo=30|misura=1|prova=|scene=sempre|scene=tutte)/.test(location.search)) riposo=(function(){
  var dita=new Set(), tasti=new Set(), fino=0, lento=false, ripresa=false;
  var velo=document.getElementById('caricaRoma'), percorso=document.getElementById('itinerario'), play=document.getElementById('btnPlay');
  var pulsanti=document.getElementsByClassName('ev-scena-b'), opzioni={capture:true,passive:true};
  function sveglia(){ fino=performance.now()+1800; }      // al battito dopo pronto() è falso: la città esce dal riposo (ripresa) e disegna subito
  function gesto(e){
    if(e.type==='pointerup' || e.type==='pointercancel'){ if(!dita.delete(e.pointerId)) return; }
    else if(e.type==='keyup'){ if(!tasti.delete(e.code||e.key)) return; }
    else {
      if(e.target && e.target.closest && e.target.closest('.ig-finestra')) return;
      if(e.type==='pointerdown') dita.add(e.pointerId);
      if(e.type==='keydown') tasti.add(e.code||e.key);
    }
    sveglia();
  }
  function azzera(){ dita.clear(); tasti.clear(); sveglia(); }
  ['pointerdown','pointerup','pointercancel','wheel','keydown','keyup','input','resize','scroll'].forEach(function(n){ window.addEventListener(n,gesto,opzioni); });
  window.addEventListener('blur',azzera);
  document.addEventListener('visibilitychange',azzera);
  controlli.addEventListener('start',sveglia);
  controlli.addEventListener('change',function(){ if(!controlli.autoRotate) sveglia(); });
  function pronto(ts){
    if(ts<fino || dita.size || tasti.size || volo || !RM.disegnata || (velo && !velo.hidden) ||
       provaQ || (altaAdatta && !avvio.fatta) || avvio.carico || preparando || quieti.length || RM.inViaggio ||
       ts-ultimoAnno<1800 || spost.x!==spost.mx || spost.y!==spost.my || rifai ||
       (percorso && !percorso.hidden) || (play && play.textContent.charAt(0)==='■') ||
       document.body.classList.contains('scena-chiesta') || !ferma()) return false;
    return !pulsanti.length || !pulsanti[0].disabled;
  }
  var stato={passo:1, escludi:false}, resto=0;
  stato.camera=function(iv){
    if(!controlli.autoRotate){ resto=0; return; }
    var durata=Math.min(.1,iv)*1000/(periodoB*passoB)+resto;
    var passi=Math.max(1,Math.round(durata));
    resto=durata-passi;
    for(var k=1;k<passi;k++){ controlli.update(); dondola(0); }
  };
  stato.scegli=function(ts){
    var prima=lento, n=periodoB>0?Math.floor((1000/30+.25)/(periodoB*passoB)):1;
    lento=n>1 && pronto(ts);
    ripresa=prima && !lento;
    if(ripresa){ disegnoPrima=0; sondaN=-1; resto=0; }      // solo all'uscita dal riposo: un gesto a città già sveglia non anticipa il disegno né rompe una sonda
    stato.escludi=lento || ripresa;
    stato.passo=lento?n:1;
    return passoB*stato.passo;
  };
  RM.fermoStato=function(){ return {lento:lento, passo:passoB*stato.passo, escludi:stato.escludi}; };
  return stato;
})();
function aspettaBattito(ts){
  if(battitoPrima){ var d=ts-battitoPrima;
    if(d>=1 && d<100){
      if(saltato) liberi.push(d);      // dopo un disegno saltato: col filo libero, il periodo dello schermo
      if(sondaN>=0){ sondaS+=d; sondaN++;      // dentro la sonda: si saltano richiami finché i liberi coprono almeno 6 millesimi (al più tre), poi si divide
        if(sondaS<6 && sondaN<3){ intervalli.push(d); battitoPrima=ts; saltato=true; return true; }
        var e=sondaS/sondaN; if(e<periodoB*.8) periodoB/=Math.round(periodoB/e); schermoP=periodoB; passoB=passoDi(periodoB); sondaN=-1; }      // il ritmo era un multiplo del battito: lo si divide per quel numero
      intervalli.push(d);
      if(intervalli.length>=60){
        if(liberi.length) schermoP=stimaPeriodo(intervalli,mediana(liberi));      // i liberi dicono il battito, il tempo di tutti gli intervalli lo precisa (il tremolio dei tempi si annulla)
        else if(schermoP && !multipli(intervalli,schermoP)) schermoP=0;      // senza richiami saltati il periodo dello schermo resta finché gli intervalli ne sono multipli (anche quelli lunghi dei primi disegni); se no lo schermo è cambiato
        periodoB=schermoP||stimaPeriodo(intervalli); passoB=passoDi(periodoB); intervalli.length=0; liberi.length=0; } } }
  else { sondaN=-1;      // si riparte (primo disegno, città tornata in vista): una sonda a metà non vale più
    if(schermoV && Math.abs(schermoV-schermoP)>schermoV*.05){ schermoP=periodoB=schermoV; passoB=passoDi(periodoB); intervalli.length=0; liberi.length=0; } }      // il periodo misurato senza disegnare, se c'è
  battitoPrima=ts; saltato=false;
  var passoOra=riposo?riposo.scegli(ts):passoB;
  if(passoB===1 && periodoB>0 && periodoB<14.5 && !schermoP && disegnoPrima && ts-sondaOra>2000){ sondaOra=ts; sondaS=0; sondaN=0; sonde++; saltato=true; return true; }      // la sonda (si veda sopra)
  if(passoOra>1 && disegnoPrima && ts>=disegnoPrima && ts-disegnoPrima<(passoOra-.5)*periodoB){ saltato=true; return true; }      // non ancora: si aspetta il battito giusto
  disegnoPrima=ts; return false;
}
RM.ritmo30=/[?&]ritmo=30/.test(location.search);      // 28 novembre 2026, per le prove (js/prova-cause.js e ?ritmo=30): la città si disegna al più ogni 25 millesimi, cioè un battito sì e uno no su uno schermo a 60; spento di norma
(function ciclo(ts){
  requestAnimationFrame(ciclo);
  if(RM.preparaAlVelo){ orologio.getDelta(); battitoPrima=disegnoPrima=0; if(ts!=null) battitoLibero(ts); return; }      // dietro il velo non si disegna: si misura il battito dello schermo (battitoLibero)
  if(RM.ritmo30 && ts && tsPrima && ts-tsPrima<25) return;
  var iv=(ts && tsPrima)?(ts-tsPrima)/1000:0;
  if(RM.fuoriVista || document.body.classList.contains('impero-grande') || (RM.sottoFinestra && !RM.inViaggio)){ orologio.getDelta();      // 22 dicembre 2026, notte: anche sotto un'infografica (RM.sottoFinestra, js/infografiche.js): la città restava accesa dietro la finestra e le toglieva fotogrammi
         // sotto la carta a tutto schermo la città è coperta: disegnarla costava 6 ms a fotogramma (misura del 24 novembre 2026)
    tsPrima=ts||0; battitoPrima=disegnoPrima=0; if(ts!=null) battitoLibero(ts);
    if(iv>0 && iv<.2 && !document.hidden){ vuoti.push(iv); if(vuoti.length>60) vuoti.shift(); if(vuoti.length>=30 && vuoti.length%10===0) periodoV=mediana(vuoti); }      // senza disegnare: il battito dello schermo
    return; }
  tsV=0;      // il prossimo richiamo senza disegno non misura dal disegno di adesso
  if(pigro) pigro.inizio();
  if(!RM.ritmoLibero && !RM.ritmo30 && ts!=null){
    if(aspettaBattito(ts)) return;
  } else battitoPrima=disegnoPrima=0;
  tsPrima=ts||0;      // l'intervallo vero fra due disegni (iv), dal tempo che dà requestAnimationFrame: col tetto non supera 1/60 di secondo quando la macchina regge (si veda aspettaBattito), quindi alla qualità non serve sconto
  var grezzo=orologio.getDelta(), dt=Math.min(grezzo,.1), ora=performance.now();
  RM.dtScena=Math.min(grezzo,.25);      // 28 novembre 2026, sesto giro: il tempo delle scene delle tappe (js/scene-tappe.js) col tetto di un quarto di secondo, non di un decimo: a 9 fotogrammi al secondo la scena non dura di più; il tetto resta contro i salti dopo un cambio di finestra
  var escluso=riposo && riposo.escludi;      // anche il primo disegno dopo il riposo comprende una parte della pausa
  var occupata=!!(pigro && pigro.occupato(ora));
  if(!escluso && !occupata && !document.hidden && grezzo<.4 && ora-ultimoAnno>400){      // le pause (scheda nascosta, caricamento) e il viaggio fra due tappe non contano
    if(scalda>0) scalda--; else if(!provaQ && !inScena() && avvio.fatta && ALTA===1 && DENS<=PR0+.001 && (altaAdatta?alta.p===0:true)){ somma+=grezzo; quanti++; }      // il regolatore di prima: in automatica solo in «bassa» (sopra, il ritmo lo guarda la scala della qualità), con una scelta a mano dove la tela è a 1
    if(quanti>=50){ regola(somma/quanti); somma=0; quanti=0; }
  }
  if(riposo && riposo.passo>1){
    var alterna=RM.fluido.alterna;
    RM.fluido.alterna=false;      // a 30 sul telefono, passanti e fumo insieme per non scendere a 15
    try { for(var j=0;j<RM.frame.length;j++) RM.frame[j](dt); }
    finally { RM.fluido.alterna=alterna; }
    /* OrbitControls r128 integra angolo e smorzamento per chiamata. Si recuperano i soli
       passi della camera, senza ripetere i moduli né il disegno. */
    riposo.camera(iv);
  } else for(var i=0;i<RM.frame.length;i++) RM.frame[i](dt);
  controlli.update();
  if(RM.dopoControlli) RM.dopoControlli();      // 5 dicembre 2026: la camera del visitatore non entra nel terreno, nell'acqua, nelle case e nei muri (js/camera.js)
  if(ombraChiesta && (ombraSporca || (ora-ombraFatta>(TOCCO_Q?200:66) && !(TOCCO_Q && ora-ultimoAnno<150)))){ renderer.shadowMap.needsUpdate=true; ombraChiesta=false; ombraSporca=false; ombraFatta=ora; }      // 28 novembre 2026: sui dispositivi al tocco nel viaggio fra due tappe la mappa delle ombre aspetta l'arrivo (ogni rifacimento è un secondo disegno di tutta la città). Prima (27 novembre 2026, notte) nel viaggio la mappa delle ombre si rifaceva cinque volte al secondo, non quindici: sul banco da telefono ogni rifacimento costava da 5 a 24 millesimi di scheda grafica; all'arrivo si rifà sempre una volta dopo l'ultimo cambio, come prima
  if(rifai){ rifai=false; misura(); }      // un cambio di densità chiesto dopo il fotogramma di prima: la tela della pagina si rifà qui, prima di disegnare, e non resta vuota sullo schermo
  if(post && post.attivo){
    if(Math.abs(post.tela.width-renderer.domElement.width*ALTA)>renderer.domElement.width*ALTA*.02) misura();      // chi ha disegnato fuori dal ciclo (i fotogrammi delle infografiche) ha rimesso la tela a 1
    post.mat.uniforms.notte.value=RM.notte||0;
    post.mat.uniforms.sfoca.value=RM.sfuma(70,260,camera.position.distanceTo(controlli.target));      // l'effetto «plastico» sfoca i bordi solo da lontano: da vicino si vuole vedere nitido
    for(var ci=0;ci<avvio.carico;ci++){ renderer.setRenderTarget(post.tela); renderer.render(scene,camera); }      // la misura d'avvio: la scena disegnata una o due volte in più, di nascosto (la tela si ridisegna qui sotto)
    tonoOmbre();      // il piede della curva dei toni segue la penombra dell'interno dell'800 (si veda tonoOmbre)
    var sAd=RM.scalaAdatta.scala(); if(!escluso) RM.scalaAdatta.inizio();
    post.disegna(scene,camera,sAd); if(!escluso) RM.scalaAdatta.fine();      // la scala adattiva (si veda RM.scalaAdatta): la parte della tela in cui si disegna questo fotogramma
  } else { RM.occhio(camera,renderer.domElement.height); renderer.render(scene,camera); }
  if(escluso){ occhioPrima.copy(camera.position); puntoPrima.copy(controlli.target); }
  else if(post && post.attivo && !document.hidden && grezzo<.4){      // la camera si muove piano? (spostamento in quota della distanza, al secondo)
    var dd=camera.position.distanceTo(controlli.target)||1, mv=(camera.position.distanceTo(occhioPrima)+controlli.target.distanceTo(puntoPrima))/dd/Math.max(dt,.001);
    occhioPrima.copy(camera.position); puntoPrima.copy(controlli.target);
    var lavF=(performance.now()-ora)/1000, calmoF=!volo && ora-ultimoAnno>1500 && mv<.15;
    if(!occupata){ passoAlta(iv>0&&iv<.4?iv:grezzo,lavF,ora,calmoF);
      RM.scalaAdatta.passo(iv,lavF,ora,calmoF); }
  }
  if(!RM.disegnata && document.readyState!=='loading' && contenitore.clientWidth>40 && contenitore.clientHeight>40 && !(pigro && pigro.manca && ora-(pigro.dati.pronteMs||0)<9000)){ RM.disegnata=true; if(pigro){ pigro.vivo=true; pigro.dati.alzatoMs=Math.round(ora); if(quieti.length && !quietoInCorso){ quietoInCorso=true; setTimeout(function(){ ozio(giroQuieto); },1200); } } if(chiudiParallelo) chiudiParallelo(ora); if(window.RM_carica) RM_carica.cittaPronta(); }      // il primo disegno della città intera (tutti i file eseguiti): si toglie il velo dell'attesa (index.html). Sul telefono con la scheda della carta aperta la città non si disegna: il velo resta finché non la si apre
  RM.tsCitta=ts;      // per le prove: quale battito ha disegnato davvero
  RM.lavoro=performance.now()-ora;      // millesimi di lavoro del processore in questo fotogramma (per la prova della qualità)
})();
/* ?prova=qualita: la prova dei gradini sul telefono (js/prova-qualita.js), caricata solo a richiesta, con la versione di questo file */
(function(){ var sc=document.currentScript, v=sc && /\?v=[^&#]+/.exec(sc.src||''); RM.versione=v?v[0].slice(3):'';
  if(/[?&]misura=1/.test(location.search)) window.addEventListener('load',function(){ var s=document.createElement('script'); s.src='js/misura.js'+(v?v[0]:''); document.body.appendChild(s); });      // ?misura=1: il registratore della fluidità per il telefono vero (js/misura.js)
  var pr=/[?&]prova=(qualita|scena|cause)/.exec(location.search); if(!pr) return;      // ?prova=scena&anno=800: la prova di una scena animata (js/prova-scena.js); ?prova=cause: che cosa rallenta la città su questo dispositivo (js/prova-cause.js)
  window.addEventListener('load',function(){ var s=document.createElement('script'); s.src='js/prova-'+pr[1]+'.js'+(v?v[0]:''); document.body.appendChild(s); }); })();

})();
