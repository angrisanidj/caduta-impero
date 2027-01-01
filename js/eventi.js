/* Sacchi e assedi: incendi con colonne di fumo scuro, accampamenti goti attorno alle mura (RM.accampamenti, anche per il 410 e il 472 di js/scene-tappe.js), piena del Tevere, cielo velato del 536, didascalia dell'evento in corso.
   I dati stanno in dati.js (EVENTI). Gli isolati bruciati li gestisce citta.js, le brecce nelle mura mura.js. */
(function(){
'use strict';
var RM=window.RM, D=window.RM_DATI, didascalia=document.getElementById('evento');
var EV=D.EVENTI||[];
function atto(ev,anno){ return RM.sfuma(ev.da-.5,ev.da,anno)*(1-RM.sfuma(ev.a,ev.piena?Math.floor(ev.a)+1:ev.a+1.2,anno)); }     // 0…1: quanto l'evento è in scena. Le piene (15 dicembre 2026, riserva 1360) calano entro l'anno: a zero all'anno intero dopo (590, 792); prima l'acqua e la didascalia restavano nel 590 e nel 792
/* la didascalia funziona anche senza 3D */
/* La didascalia si può chiudere (23 novembre 2026, l'utente: «Fai in modo che sia possibile cancellare queste scritte»): la × la toglie finché in scena resta lo stesso evento;
   al posto suo resta un piccolo bottone «i» che la riporta. Un evento nuovo la mostra di nuovo. */
var testoEv=null, chiusa=null, riapri=null, ultimo=null;
if(didascalia){
  testoEv=document.createElement('span'); testoEv.className='ev-testo'; didascalia.textContent=''; didascalia.appendChild(testoEv);
  var x=document.createElement('button'); x.type='button'; x.className='ev-chiudi'; x.setAttribute('aria-label','Chiudi la didascalia'); x.textContent='×'; didascalia.appendChild(x);
  riapri=document.createElement('button'); riapri.type='button'; riapri.className='ev-riapri'; riapri.setAttribute('aria-label','Mostra la didascalia dell\'evento'); riapri.title='Mostra la didascalia'; riapri.textContent='i';
  didascalia.appendChild(riapri);      // dentro la didascalia: ne eredita le posizioni (tutto schermo, telefono, «Prima e dopo»)
  x.addEventListener('click',function(e){ e.stopPropagation(); chiusa=ultimo; aggiorna(); });
  riapri.addEventListener('click',function(e){ e.stopPropagation(); chiusa=null; aggiorna(); });
}
/* A tutto schermo sui dispositivi stretti (fino a 1000 punti, o telefono coricato) la didascalia parte raccolta a tre righe (due col telefono coricato), con «continua ▾»
   che la apre per intero e «riduci ▴» che la richiude (24 novembre 2026: le didascalie lunghe del 410, 455, 800, 846, 852 coprivano metà della scena che raccontano).
   Si apre solo al tocco: un evento nuovo, o una scena animata che va avanti, la lasciano raccolta. Stili .ev-continua in fondo a css/stile.css.
   Dal 15 dicembre 2026 (riserva 1361) anche sul PC, dentro la pagina e a tutto schermo: raccolta a tre righe (classe pc-racc); le didascalie corte restano intere. */
var aperta=false, continua=null, stretto=window.matchMedia?matchMedia('(max-width:1000px), (max-height:559px) and (orientation:landscape)'):null, rafMisura=0;
if(didascalia){
  testoEv.id='evTesto';
  continua=document.createElement('button'); continua.type='button'; continua.className='ev-continua'; continua.setAttribute('aria-controls','evTesto'); continua.setAttribute('aria-expanded','false');
  didascalia.insertBefore(continua,testoEv.nextSibling);
  continua.addEventListener('click',function(e){ e.stopPropagation(); aperta=!aperta; misura(); });
  window.addEventListener('resize',presto);
  if(window.MutationObserver) new MutationObserver(presto).observe(document.body,{attributes:true,attributeFilter:['class']});      // aperto o chiuso lo schermo intero
}
function presto(){ if(!rafMisura) rafMisura=requestAnimationFrame(function(){ rafMisura=0; misura(); }); }
function misura(){
  if(!continua) return;
  var st=!!(stretto && stretto.matches), s=st?document.body.classList.contains('roma-grande'):!didascalia.classList.contains('breve');      // 15 dicembre 2026 (riserva 1361): anche sul PC, dentro la pagina e a tutto schermo, salvo la didascalia breve dell'800 che ha il suo bottone
  didascalia.classList.toggle('pc-racc',!st && s);      // gli stili del PC (fondo di css/stile.css); sui dispositivi stretti valgono quelli di prima
  didascalia.classList.toggle('raccolta',s && !aperta);
  var t=s && (aperta || testoEv.scrollHeight>testoEv.clientHeight+2);      // c'è davvero altro da leggere?
  didascalia.classList.toggle('tronca',t);
  var etichetta=aperta?'riduci ▴':'continua ▾'; if(continua.textContent!==etichetta) continua.textContent=etichetta;
  continua.setAttribute('aria-expanded',aperta?'true':'false'); continua.setAttribute('aria-label',aperta?'Riduci la didascalia':'Leggi tutta la didascalia');
}
function aggiorna(){ var c=!!ultimo && chiusa===ultimo; didascalia.classList.toggle('vivo',!!ultimo); didascalia.classList.toggle('chiusa',c); presto(); }
/* La didascalia breve (25 novembre 2026, sera; l'utente: la scena dell'incoronazione dell'800 «spettacolare»; sul PC la didascalia ne copriva un terzo). Una scena animata
   che dà, per ogni suo tempo, una riga con la fonte e le riserve (js/scene-tappe.js, quarto elemento delle «righe») la mette qui con RM.didascaliaBreve(testo): sul PC la
   didascalia si riduce a quella riga, larga e bassa, con il bottone «Tutta la didascalia ▾» che riapre il testo intero; RM.didascaliaBreve(null) la rimette com'era.
   Sui dispositivi stretti non cambia nulla: lì la didascalia parte già raccolta (più sopra). Stili .evento.breve e .ev-tutta in fondo a css/stile.css. */
var breveT=null, tutta=false, btnTutta=null;
if(didascalia){
  btnTutta=document.createElement('button'); btnTutta.type='button'; btnTutta.className='ev-tutta'; btnTutta.setAttribute('aria-controls','evTesto'); btnTutta.setAttribute('aria-expanded','false');
  didascalia.insertBefore(btnTutta,testoEv.nextSibling);
  btnTutta.addEventListener('click',function(e){ e.stopPropagation(); tutta=!tutta; mostraTesto(ultimo); });
}
function suPC(){ return !(stretto && stretto.matches); }
function mostraTesto(ev){
  if(!didascalia) return;
  var b=!!breveT && suPC(), t=b && !tutta ? breveT : (ev?ev.testo:testoEv.textContent);
  if(testoEv.textContent!==t){ testoEv.textContent=t; presto(); }
  didascalia.classList.toggle('breve',b); didascalia.classList.toggle('breve-tutta',b && tutta);
  var et=tutta?'Riduci ▴':'Tutta la didascalia ▾'; if(btnTutta.textContent!==et) btnTutta.textContent=et; btnTutta.setAttribute('aria-expanded',tutta?'true':'false');
}
if(RM) RM.didascaliaBreve=function(t){ breveT=t||null; if(!breveT) tutta=false; mostraTesto(ultimo); };
window.addEventListener('resize',function(){ if(breveT) mostraTesto(ultimo); });      // dal PC al telefono coricato e ritorno
function scrivi(anno){
  var vivo=null; EV.forEach(function(ev){ ev.q=atto(ev,anno); if(ev.q>.5) vivo=ev; });
  if(!didascalia) return;
  if(vivo) mostraTesto(vivo);
  if(vivo!==ultimo){ ultimo=vivo; aperta=false; if(chiusa && chiusa!==vivo) chiusa=null; aggiorna(); }      // evento nuovo: di nuovo raccolta
}
if(!RM||RM.guasto){ if(RM&&RM.moduli) RM.moduli.push(scrivi); return; }
var P=RM.P, rnd=RM.casuale(410), NL=String.fromCharCode(10), tempo=0;

/* ---------- gli accampamenti (rifatti il 31 dicembre 2026; l'utente: «Questa è molto brutta comunque, gli accampamenti goti andranno rifatti anche sulla mappa 3D») ----------
   Prima: sette rettangoli uguali di quattro assi lisce, pieni di coni larghi dieci metri. Un generatore solo, RM.accampamenti, serve il 537 (qui), il 410 e il 472 (js/scene-tappe.js, campo()).
   CERTO (Procopio, Guerre V 19, 2-3 e 11; VI 5, 17): sei campi fra porta Flaminia e la Prenestina e uno oltre il Tevere, nei campi di Nerone; un fosso profondo tutto attorno, la terra cavata
   ammucchiata sul lato INTERNO come un muro, in cima moltissimi pali aguzzi e fitti; sentinelle (V 25, 8); cavalli, muli e bestie al pascolo fuori (V 25, 9); la cavalleria con lancia e spada, gli
   arcieri a piedi dietro uomini con lo scudo (V 27, 27-28).
   SECONDO PARKER E HODGKIN (1874 e 1885): i posti. Procopio non li dice, nessuno scavo li conferma.
   PER CONFRONTO: le tende a telo steso su pali, aperte davanti, con gli scudi appesi (Iliade ambrosiana, circa 500); le capanne rettangolari di legno e frasche (Collegno, Frascaro, Mombello).
   IPOTESI: ogni misura, la forma dei recinti, le porte, la disposizione, i carri, i colori, il re nel campo di Villa Borghese, dove stanno gli uomini e quanti sono.
   MAI: cerchi di carri, torri, porte monumentali, muri, macchine d'assedio, bandiere, donne e bambini, fiamme, arcieri a cavallo, staffe, barbe. L'ottavo campo (Campo Barbarico, fra gli acquedotti, solo
   dall'estate) non c'è: gli acquedotti del modello finiscono un chilometro e mezzo prima.
   Come è fatto: una maglia sola (recinti, tende, capanne, carri) in cui ogni campo ha una parte comune e una lontana; quando la camera si avvicina a un campo, la sua parte lontana lascia il posto a una
   vicina, scritta in un tratto riservato in coda alla stessa maglia (l'indice sceglie che cosa si disegna). Una maglia trasparente per il suolo consumato, i sentieri e le ombre a terra (lo stesso materiale della
   terra smossa di js/scene-tappe.js). Uomini e cavalli a istanze, solo nel campo vicino. Tutto nasce quando serve e si libera quando si va via. */
RM.accampamenti=(function(){
  var TEL=!!RM.piccolo||!!RM.tocco, PI=Math.PI;
  function k(h){ var c=RM.col(h); return [c.r,c.g,c.b]; }
  function per(c,f){ return [c[0]*f,c[1]*f,c[2]*f]; }
  function fra(a,b,t){ return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]; }
  var RIVA=null;      // attorno a ponte Milvio js/base.js posa sopra il terreno una seconda maglia (RM.rivaMilvio), fino a mezzo metro più alta: lì la quota è la sua. L'elenco dei suoi triangoli vive solo mentre si costruisce il campo
  function qs(x,z){ var y=(RM.hSuolo||RM.h)(x,z), i, t, a, b, c, e; if(RIVA) for(i=0;i<RIVA.length;i++){ t=RIVA[i]; if(x<t[9]||x>t[10]||z<t[11]||z>t[12]) continue; e=(t[5]-t[8])*(t[0]-t[6])+(t[6]-t[3])*(t[2]-t[8]); if(!e) continue; a=((t[5]-t[8])*(x-t[6])+(t[6]-t[3])*(z-t[8]))/e; b=((t[8]-t[2])*(x-t[6])+(t[0]-t[6])*(z-t[8]))/e; c=1-a-b; if(a>-1e-4&&b>-1e-4&&c>-1e-4) y=Math.max(y,a*t[1]+b*t[4]+c*t[7]); } return y; }
  function cercaRiva(x,z,R){ var m=RM.rivaMilvio&&RM.rivaMilvio.maglia, L=[], g, p, I, n, i; if(!m||!m.visible) return null; g=m.geometry; p=g.attributes.position; I=g.index?g.index.array:null; n=I?I.length:p.count;
    for(i=0;i<n;i+=3){ var t=[]; for(var j=0;j<3;j++){ var k=I?I[i+j]:i+j; t.push(p.getX(k),p.getY(k),p.getZ(k)); } t.push(Math.min(t[0],t[3],t[6]),Math.max(t[0],t[3],t[6]),Math.min(t[2],t[5],t[8]),Math.max(t[2],t[5],t[8])); if(t[10]>x-R&&t[9]<x+R&&t[12]>z-R&&t[11]<z+R) L.push(t); } return L.length?L:null; }
  /* i colori: ipotesi, spenti (cuoio, lana non tinta, legno, paglia, terra) */
  var K={ terra:k(0x72634f), terraS:k(0x544739), terraC:k(0x877961), buca:k(0x33291f), erba:k(0x6c7347), palo:k(0x7a6146), paloC:k(0x9a8261), paloS:k(0x4b3a2a), legno:k(0x5f4a36), legnoS:k(0x3f3024), buio:k(0x1a1410),
    paglia:k(0x988a66), frasca:k(0x71694e), argilla:k(0x8d7b62), cenere:k(0x3a3632), rosso:k(0x74392b), ferro:k(0x84878a), cuoioS:k(0x6b4f36), fieno:k(0x8f8160), pelle:k(0xa98570) };
  var TELE=[0x87705a,0x725c47,0x9a8469,0x968f83,0x88827a,0x8b745b,0x6f5c4b,0xafa48c].map(k);      // cuoio, lana grigia e bruna, una chiara
  var MANTI=[0x5b4538,0x6a5546,0x3c312b,0x7a6b59,0x8b8479,0x4a3d33].map(k);      // i mantelli dei cavalli

  /* un mucchio di triangoli, in coordinate del mondo. Le normali date a mano (la terra, i pali) devono stare dalla parte del verso dei vertici: se no il triangolo si gira */
  function M(){ this.p=[]; this.n=[]; this.c=[]; this.t=[]; this.q=0; }      // t: il segno della grana (q quello corrente). 4: la grana a masse e ciuffi che RM.matPietra() ha già per le chiome (js/costruttore.js, FOGLIE_C): qui serve per la terra smossa e per le frasche, senza un programma in più
  M.prototype.tri=function(a,b,c,ca,cb,cc,na,nb,nc){
    var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2], nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, l=Math.hypot(nx,ny,nz)||1, t; cb=cb||ca; cc=cc||ca;
    if(l<1e-12) return this;
    if(na){ nb=nb||na; nc=nc||na; if(nx*(na[0]+nb[0]+nc[0])+ny*(na[1]+nb[1]+nc[1])+nz*(na[2]+nb[2]+nc[2])<0){ t=b; b=c; c=t; t=cb; cb=cc; cc=t; t=nb; nb=nc; nc=t; } }
    else na=nb=nc=[nx/l,ny/l,nz/l];
    this.t.push(this.q,this.q,this.q); this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); this.n.push(na[0],na[1],na[2],nb[0],nb[1],nb[2],nc[0],nc[1],nc[2]); this.c.push(ca[0],ca[1],ca[2],cb[0],cb[1],cb[2],cc[0],cc[1],cc[2]); return this; };
  M.prototype.quad=function(a,b,c,d,ca,cb,cc,cd,na,nb,nc,nd){ cb=cb||ca; cc=cc||ca; cd=cd||ca; return this.tri(a,b,c,ca,cb,cc,na,nb,nc).tri(a,c,d,ca,cc,cd,na,nc,nd); };
  /* un'asta fra due punti: tre facce, senza tappi */
  M.prototype.asta=function(a,b,r,c,c2){ var d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], l=Math.hypot(d[0],d[1],d[2])||1, u, w, i, P=[], Q=[]; d=d.map(function(q){ return q/l; });
    u=Math.abs(d[1])>.8?[1,0,0]:[0,1,0]; w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]]; l=Math.hypot(w[0],w[1],w[2]); w=w.map(function(q){ return q/l; }); u=[w[1]*d[2]-w[2]*d[1],w[2]*d[0]-w[0]*d[2],w[0]*d[1]-w[1]*d[0]];
    for(i=0;i<3;i++){ var t=i*2.0944+.5, e=[0,1,2].map(function(j){ return (u[j]*Math.cos(t)+w[j]*Math.sin(t))*r; }); P.push([a[0]+e[0],a[1]+e[1],a[2]+e[2]]); Q.push([b[0]+e[0],b[1]+e[1],b[2]+e[2]]); }
    for(i=0;i<3;i++) this.quad(P[i],P[(i+1)%3],Q[(i+1)%3],Q[i],c,c,c2||c,c2||c); return this; };
  M.prototype.disco=function(o,u,v,r,n,c,c2){ for(var i=0;i<n;i++){ var a=i/n*2*PI, b=(i+1)/n*2*PI; function P(t){ return [0,1,2].map(function(j){ return o[j]+(u[j]*Math.cos(t)+v[j]*Math.sin(t))*r; }); } this.tri(o,P(a),P(b),c2&&i%2?c2:c); } return this; };
  /* un riferimento posato a terra: f(x di lato, alzata, z in avanti) → punto del mondo, ognuno sulla quota del suo suolo */
  function posto(x,z,ry){ var ca=Math.cos(ry), sa=Math.sin(ry); var f=function(lx,h,lz){ var X=x+lx*ca+lz*sa, Z=z-lx*sa+lz*ca; return [X,qs(X,Z)+h,Z]; }; f.v=function(dx,dy,dz){ return [dx*ca+dz*sa,dy,-dx*sa+dz*ca]; }; return f; }

  /* ---- i ripari. g: 0 da lontano, 1 da vicino ---- */
  function tendaFalde(F,x,z,ry,w,l,h,c,g,r){      // a doppio spiovente, bassa; colmo lungo z, aperta davanti (+z)
    var f=posto(x,z,ry), b=per(c,.62), a=per(c,1.06), m=per(c,.88), s, W=w/2, L=l/2, hm=h*(.9+.05*r()), A=f(0,h,L), C=f(0,hm,-L);
    if(!g){ var lato=f.v(1,0,0)[0];      // da lontano (giro 3): il telo incavato, due pezzi per falda, le due falde ben diverse in luce (il sole viene da ovest, -x) e l'ingresso scuro
      [-1,1].forEach(function(s){ var lu=1.02-.3*s*lato, lo=per(c,.62*lu), me=per(c,.82*lu), hi=per(c,1.2*lu), o1=f(s*W*1.14,0,-L), o2=f(s*W*1.14,0,L), m1=f(s*W*.42,h*.38,-L), m2=f(s*W*.42,h*.38,L); F.quad(o1,o2,m2,m1,lo,lo,me,me).quad(m1,m2,A,C,me,me,hi,hi); });
      F.tri(f(-W*.8,0,-L*.95),f(W*.8,0,-L*.95),f(0,hm*.93,-L*.95),per(c,.5),per(c,.5),per(c,.8)); F.tri(f(-W*.62,0,L*.93),f(W*.62,0,L*.93),f(0,h*.86,L*.93),K.buio,K.buio,per(c,.4)); return; }
    var hk=.4+.05*r(), kx=.56-.06*r(), I=f(0,(h+hm)/2-.012,0);      // il telo si insacca fra il colmo e l'orlo, il colmo fra i due pali
    for(s=-1;s<=1;s+=2){ var o1=f(s*W*1.06,.004,-L), o2=f(s*W*(1+.1*r()),.004,L), m1=f(s*W*kx,h*hk,-L), m2=f(s*W*kx,h*hk,L), mm=f(s*W*kx*.92,h*hk*.93,0), om=f(s*W*(.98+.08*r()),.004,0);
      var t1=.93+.13*r(), t2=.93+.13*r(), b1=per(b,t1), b2=per(b,t2), n1=per(m,t1*.96), n2=per(m,t2*.96), n3=per(m,t2*1.04), n4=per(m,t1*1.04);      // quattro pannelli cuciti, ognuno con la sua tinta
      F.quad(o1,om,mm,m1,b1,b1,n1,n1).quad(om,o2,m2,mm,b2,b2,n2,n2).quad(m1,mm,I,C,n3,n3,per(a,t2),per(a,t2)).quad(mm,m2,A,I,n4,n4,per(a,t1),per(a,t1));
      F.tri(f(s*W*.99,.004,L),f(s*W*(.35+.3*r()),.004,L+.03),A,b,b,m); }      // i due lembi dell'ingresso, scostati
    F.tri(f(-W*.9,.002,L-.05),f(W*.9,.002,L-.05),f(0,h*.93,L-.05),K.buio); F.tri(f(-W,0,-L),f(W,0,-L),C,b,b,m);
    F.asta(f(0,0,L+.004),f(.004,h+.028,L+.006),.0045,K.legno).asta(f(0,hm*.9,-L-.004),f(-.004,hm+.024,-L-.006),.0045,K.legno);
    F.tri(f(0,h,L),f(.004,h,L),f(.03,0,L+.15),K.paloS); }
  function mix(a,b,t){ return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]; }
  function tendaTelo(F,x,z,ry,w,l,h,c,g,r,re){      // un telo teso su pali, aperto davanti, più alto al centro (Iliade ambrosiana, tavola XXXVII: qui fig. 13)
    var f=posto(x,z,ry), b=per(c,.6), a=per(c,1.08), m=per(c,.86), in_=per(c,.34), W=w/2, L=l/2, hl=h*.66, hb=h*.42, s;
    var FC=f(0,h,L), BC=f(0,h*.72,-L), mF=[-1,1].map(function(s){ return f(s*W*.52,(h+hl)/2-h*.07,L); }), mB=[-1,1].map(function(s){ return f(s*W*.52,h*.52,-L); });
    [-1,1].forEach(function(s,i){ var FL=f(s*W,hl,L), BL=f(s*W*.98,hb,-L), F0=f(s*W*1.03,0,L), B0=f(s*W*1.03,0,-L);
      if(re){ for(var j=0;j<5;j++){ var j0=j/5, j1=(j+1)/5, u=j%2?.84:1.08, FJ=mix(FL,BL,j0), FK=mix(FL,BL,j1), MJ=mix(mF[i],mB[i],j0), MK=mix(mF[i],mB[i],j1), CJ=mix(FC,BC,j0), CK=mix(FC,BC,j1), e=.012*(j%2?1:0), g1=.012*(j%2?0:1); MJ[1]-=e; MK[1]-=g1; F.quad(FJ,MJ,MK,FK,per(m,u),per(m,u*1.1),per(m,u),per(b,u)).quad(MJ,CJ,CK,MK,per(m,u*1.1),per(a,u),per(a,u*.9),per(m,u)); } }      // il telo grande: cinque ferzi cuciti, che si insaccano un poco
      else if(g){ var w1=.88+.22*r(), w2=.88+.22*r(); F.quad(FL,mF[i],mB[i],BL,per(m,w1),per(a,w1),per(m,w1),per(b,w1)).quad(mF[i],FC,BC,mB[i],per(a,w2),per(a,w2),per(m,w2),per(m,w2)); } else F.quad(FL,FC,BC,BL,m,a,m,b);
      F.quad(F0,FL,BL,B0,b,m,m,b).tri(BL,BC,B0,m,m,b).tri(BC,f(0,0,-L),B0,m,b,b); });
    F.quad(f(-W*.97,.002,L*.35),f(W*.97,.002,L*.35),f(W*.95,hl*.86,L*.35),f(-W*.95,hl*.86,L*.35),in_,in_,per(c,.5),per(c,.5));      // l'interno in ombra
    if(!g&&!re) return;
    [[-W,hl],[0,h],[W,hl]].forEach(function(q){ F.asta(f(q[0],0,L+.006),f(q[0],q[1]+(re?.03:.02),L+.006),re?.009:.0045,K.legno); });
    [[-W,hl,-W*.52,(h+hl)/2-h*.07],[-W*.52,(h+hl)/2-h*.07,0,h],[W,hl,W*.52,(h+hl)/2-h*.07],[W*.52,(h+hl)/2-h*.07,0,h]].forEach(function(q){ var e=re?.06:.022; F.quad(f(q[0],q[1],L+.008),f(q[2],q[3],L+.008),f(q[2],q[3]-e,L+.012),f(q[0],q[1]-e,L+.012),a,a,b,b); });      // il lembo che pende davanti
    if(re) [[-W,hl],[0,h],[W,hl]].forEach(function(q){ var o=f(q[0],q[1]-.005,L+.03), u=f.v(1,0,0), v=[0,1,0], n=f.v(0,0,.006); F.disco(o,u,v,.05,TEL?8:14,K.cuoioS).disco([o[0]+n[0],o[1],o[2]+n[2]],u,v,.035,TEL?8:14,per(K.argilla,.75)).disco([o[0]+2*n[0],o[1],o[2]+2*n[2]],u,v,.017,8,K.ferro); });      // gli scudi tondi appesi in cima ai pali, come nella fig. 13
    else if(r()<.35){ s=r()<.5?-1:1; var q=f(s*W,hl*.75,L+.02); F.disco(q,f.v(1,0,0),[0,1,0],.036,8,K.cuoioS).disco([q[0]+f.v(0,0,.004)[0],q[1],q[2]+f.v(0,0,.004)[2]],f.v(1,0,0),[0,1,0],.01,6,K.ferro); } }
  /* la tenda chiara a cono, circa una su cinque (confronto: Pentateuco Ashburnham, dossier § 11.4; ipotesi): otto lati, il palo che sporge, l'ingresso scuro. Il telo è insaccato a metà altezza: non è una piramide */
  var CHIARE=[0xa89a7a,0x988a6d,0xb2a486].map(k);
  function tendaCono(F,x,z,ry,w,h,cs,g,r){
    var f=posto(x,z,ry), R=w*.6, c=per(CHIARE[(r()*3)|0],cs), i, lato=f.v(1,0,0)[0], lz=f.v(1,0,0)[2], a0=-Math.PI/8, H=h*(.95+.1*r());
    function P(i,q,y){ var a=a0+i*Math.PI/4; return f(Math.sin(a)*R*q,y,Math.cos(a)*R*q); }
    function luce(i){ var a=a0+(i+.5)*Math.PI/4, nx=f.v(Math.sin(a),0,Math.cos(a))[0]; return (1-.28*nx)*(i%2?.93:1.04); }
    var A=f(0,H,0);
    for(i=0;i<8;i++){ var u=luce(i), lo=per(c,.66*u), me=per(c,.86*u), hi=per(c,1.08*u);
      if(g){ F.quad(P(i,1,0),P(i+1,1,0),P(i+1,.6,H*.3),P(i,.6,H*.3),lo,lo,me,me).tri(P(i,.6,H*.3),P(i+1,.6,H*.3),A,me,me,hi); }
      else F.tri(P(i,1,0),P(i+1,1,0),A,lo,lo,hi); }
    F.tri(f(-R*.3,0,R*.93+.006),f(R*.3,0,R*.93+.006),f(0,H*.58,R*.46+.012),K.buio);      // l'ingresso
    if(g){ F.asta(f(0,H*.9,0),f(.004,H+.06,.003),.006,K.legno); for(i=0;i<8;i+=2){ var q=P(i,1.28,.004), v=P(i,.62,H*.3); F.asta(q,v,.0015,K.paglia); } }
    else F.tri(f(-.011,H*.96,0),f(.011,H*.96,0),f(0,H+.065,0),K.legnoS); }
  function capanna(F,x,z,ry,w,l,h,g,r){      // rettangolare, di legno, rami e argilla, col tetto di frasche o di paglia (confronto: Collegno, Frascaro, Mombello)
    var f=posto(x,z,ry), pa=r()<.5?K.argilla:K.legno, pb=per(pa,.55), pt=per(pa,.9), te=r()<.55?K.paglia:K.frasca, tb=per(te,.62), ta=per(te,1), W=w/2, L=l/2, hp=h*.46, sp=.028, A=f(0,h,L+.02), C=f(0,h*.98,-L-.02);
    [-1,1].forEach(function(s){ F.quad(f(s*W,0,-L),f(s*W,0,L),f(s*W,hp,L),f(s*W,hp,-L),pb,pb,pt,pt); if(!g&&s<0){ F.tri(f(-W,0,-L),f(W,0,-L),f(0,h,-L),pb,pb,pt); return; } F.quad(f(-W,0,s*L),f(W,0,s*L),f(W,hp,s*L),f(-W,hp,s*L),pb,pb,pt,pt).tri(f(-W,hp,s*L),f(W,hp,s*L),f(0,h*.97,s*L),pt,pt,per(pa,.6)); });
    [-1,1].forEach(function(s){ var e1=f(s*(W+sp),hp-.022,-L-.02), e2=f(s*(W+sp),hp-.022,L+.02);
      if(!g){ F.quad(e1,e2,A,C,tb,tb,ta,ta); return; }
      var y=hp-.022+(h-hp+.022)*.5, m1=f(s*(W+sp)*.52,y+.006,-L-.022), m2=f(s*(W+sp)*.52,y+.006,L+.022), n1=f(s*(W+sp)*.57,y-.012,-L-.02), n2=f(s*(W+sp)*.57,y-.012,L+.02), tm=per(te,.8*(.9+.2*r()));
      F.q=4; F.quad(e1,e2,m2,m1,tb,tb,tm,tm).quad(n1,n2,A,C,tb,per(te,.72),ta,per(ta,.9)); F.q=0;      // due mani di frasche, una sopra l'altra
      for(var i=0;i<5;i++){ var t=-L+l*(i+.5*r()+.2)/5, w1=.03+.02*r(); F.tri(f(s*(W+sp-.004),hp-.02,t),f(s*(W+sp-.004),hp-.02,t+w1),f(s*(W+sp+.012),hp-.048,t+w1*.5),tb); } });      // l'orlo sfrangiato
    if(!g) return;
    F.quad(f(-W*.32,.002,L+.003),f(W*.2,.002,L+.003),f(W*.2,hp*.92,L+.003),f(-W*.32,hp*.92,L+.003),K.buio);
    F.asta(f(-W*.34,0,L+.006),f(-W*.34,hp,L+.006),.005,K.legnoS).asta(f(W*.22,0,L+.006),f(W*.22,hp,L+.006),.005,K.legnoS);
    F.asta(f(-.035,h-.03,L*.6),f(.03,h+.024,L*.6),.005,K.legnoS).asta(f(.035,h-.03,-L*.5),f(-.03,h+.024,-L*.5),.005,K.legnoS); }
  function carro(F,x,z,ry,g,r){      // un carro fermo a due ruote, con le stanghe a terra. L'aspetto di un carro goto non è noto: ipotesi
    var f=posto(x,z,ry), W=.075, L=.15, h0=.062, h1=.115, c=K.legno, s, i, cop=r()<.4, pr=-.02;
    function P(a,h,b){ return f(a,h-b*.16,b); }      // il pianale pende in avanti: le stanghe toccano terra
    if(!g){ var tl=cop?TELE[(r()*5)|0]:K.fieno, to=cop?.05:-.01; F.quad(P(-W,h1,-L),P(-W,h1,L),P(0,h1+to,L),P(0,h1+to,-L),per(tl,.75),per(tl,.75),tl,tl).quad(P(W,h1,-L),P(W,h1,L),P(0,h1+to,L),P(0,h1+to,-L),per(tl,.75),per(tl,.75),tl,tl); [-1,1].forEach(function(s){ F.quad(P(s*W,.03,-L),P(s*W,.03,L),P(s*W,h1,L),P(s*W,h1,-L),per(c,.5),per(c,.5),c,c).tri(f(s*.09,0,-.05),f(s*.09,0,.02),f(s*.09,.1,-.015),per(c,.5)); }); F.tri(P(-W,h0,L),P(W,h0,L),f(0,.01,L+.2),c); return; }
    F.quad(P(-W,h0,-L),P(W,h0,-L),P(W,h0,L),P(-W,h0,L),per(c,.95));
    [-1,1].forEach(function(s){ F.quad(P(s*W,h0-.012,-L),P(s*W,h0-.012,L),P(s*(W+.008),h1,L),P(s*(W+.008),h1,-L),per(c,.6),per(c,.6),per(c,1.1),per(c,1.1)); F.quad(P(-W,h0-.01,s*L),P(W,h0-.01,s*L),P(W,h1-.01,s*L),P(-W,h1-.01,s*L),per(c,.55),per(c,.55),c,c); });
    if(cop){ var t=TELE[(r()*5)|0]; F.quad(P(-W-.01,h1-.01,-L),P(-W-.01,h1-.01,L),P(0,h1+.05,L*.9),P(0,h1+.055,-L*.9),per(t,.7),per(t,.7),t,t).quad(P(W+.01,h1-.01,-L),P(W+.01,h1-.01,L),P(0,h1+.05,L*.9),P(0,h1+.055,-L*.9),per(t,.7),per(t,.7),t,t); }
    else F.quad(P(-W*.9,h1-.03,-L*.9),P(W*.9,h1-.022,-L*.9),P(W*.9,h1-.028,L*.8),P(-W*.9,h1-.016,L*.8),K.fieno,per(K.fieno,.8),K.fieno,per(K.fieno,.85));
    [-1,1].forEach(function(s){ var o=f(s*(W+.024),.056,pr); if(g) F.disco(o,f.v(0,0,1),[0,1,0],.056,12,per(c,.9),per(c,.32)).disco([o[0]+f.v(s*.003,0,0)[0],o[1],o[2]+f.v(s*.003,0,0)[2]],f.v(0,0,1),[0,1,0],.014,6,K.legnoS); else F.disco(o,f.v(0,0,1),[0,1,0],.056,6,per(c,.6)); });
    F.asta(P(-W*.7,h0,L),f(-W*.55,.012,L+.2),.006,c).asta(P(W*.7,h0,L),f(W*.55,.012,L+.2),.006,c); }
  function cavalloLontano(F,x,z,ry,c){      // da lontano: corpo, collo, testa, quattro zampe, coda. Quattordici triangoli
    var f=posto(x,z,ry), b=per(c,.55), a=per(c,1.1), n=per(c,.35);
    [-1,1].forEach(function(s){ F.quad(f(s*.032,.085,-.085),f(s*.032,.09,.06),f(0,.155,.05),f(0,.152,-.08),b,b,a,a).tri(f(s*.03,.1,-.092),f(s*.02,.1,-.045),f(s*.024,0,-.075),b).tri(f(s*.03,.1,.018),f(s*.02,.1,.062),f(s*.024,0,.05),b).tri(f(s*.02,.105,.05),f(0,.155,.02),f(0,.212,.088),b,a,a); });
    F.tri(f(0,.215,.075),f(0,.175,.09),f(0,.165,.145),a).tri(f(0,.15,-.08),f(.004,.14,-.1),f(0,.05,-.105),n); }
  function cavalloMinimo(F,x,z,ry,c){ var f=posto(x,z,ry), b=per(c,.5), a=per(c,1.05); F.quad(f(-.022,.075,-.09),f(.022,.075,.06),f(0,.155,.05),f(0,.152,-.08),b,b,a,a).tri(f(0,.09,.03),f(0,.155,-.01),f(0,.205,.12),a).tri(f(-.01,.1,-.09),f(.01,.1,-.05),f(0,0,-.07),b).tri(f(-.01,.1,.02),f(.01,.1,.06),f(0,0,.05),b); }      // cinque triangoli: i cavalli dei campi dove non siamo
  function omino(F,x,z,y,ry,c,arma){      // un uomo da lontano: tunica, gambe, testa coi capelli; chi è armato ha il mantello scuro, lo scudo e la lancia
    var f=posto(x,z,ry), i, P=[], Q=[], pe=K.pelle, ca=K.legnoS, m=arma?per(c,.55):c; function g(a,h,b){ var p=f(a,h,b); p[1]+=y; return p; }
    for(i=0;i<4;i++){ var t=i*1.5708+.785; P.push(g(Math.cos(t)*.027,.055,Math.sin(t)*.02)); Q.push(g(Math.cos(t)*.022,.143,Math.sin(t)*.012)); }
    for(i=0;i<4;i++) F.quad(P[i],P[(i+1)%4],Q[(i+1)%4],Q[i],per(m,.75),per(m,.75),i===0?c:m,i===0?c:m);
    [-1,1].forEach(function(s){ F.tri(g(s*.004,.06,.006),g(s*.016,.06,-.006),g(s*.01,0,.004),ca); }); F.tri(g(-.009,.147,.006),g(.009,.147,.006),g(0,.172,.004),pe,pe,ca).tri(g(-.01,.145,-.006),g(.01,.145,-.006),g(0,.174,.002),ca).tri(Q[0],Q[1],g(0,.15,0),m).tri(Q[2],Q[3],g(0,.15,0),m);
    if(arma) F.quad(g(.04,.06,.012),g(.034,.1,.036),g(.03,.138,.006),g(.036,.1,-.024),K.cuoioS).tri(g(-.026,.0,.011),g(-.022,.0,.011),g(-.024,.245,.011),K.legno,K.legno,K.ferro); }

  /* ---- la gente e le bestie da lontano (giro 3) ---- */
  var TUN=[0x8b8274,0x6f5b45,0xa39477,0x5c5a4c,0x7a5140,0x5c6060,0x94825f,0x4e453b].map(k);      // le stoffe: ipotesi, colori spenti
  function seduto(F,x,z,ry,c){      // un uomo seduto a terra, le ginocchia alzate
    var f=posto(x,z,ry), i, P=[], Q=[];
    for(i=0;i<4;i++){ var t=i*1.5708+.785; P.push(f(Math.cos(t)*.028,.012,Math.sin(t)*.022)); Q.push(f(Math.cos(t)*.022,.093,Math.sin(t)*.012)); }
    for(i=0;i<4;i++) F.quad(P[i],P[(i+1)%4],Q[(i+1)%4],Q[i],per(c,.7),per(c,.7),c,c);
    F.tri(f(-.01,.096,.004),f(.01,.096,.004),f(0,.122,.002),K.pelle,K.pelle,K.legnoS).tri(f(-.011,.095,-.007),f(.011,.095,-.007),f(0,.125,0),K.legnoS).tri(Q[0],Q[1],f(0,.1,0),c).tri(Q[2],Q[3],f(0,.1,0),c);
    [-1,1].forEach(function(s){ F.tri(f(s*.012,.022,.012),f(s*.024,.058,.052),f(s*.02,.02,.04),K.legnoS).tri(f(s*.024,.058,.052),f(s*.022,0,.074),f(s*.02,.02,.04),K.legnoS); }); }
  function portatore(F,x,z,ry,c,acqua){      // chi porta legna in spalla o due otri appesi a un bastone
    omino(F,x,z,0,ry,c,false); var f=posto(x,z,ry), i;
    if(acqua){ F.tri(f(-.075,.142,0),f(.075,.142,0),f(.075,.149,0),K.legno); [-1,1].forEach(function(s){ F.tri(f(s*.07,.142,0),f(s*.07-.022,.078,0),f(s*.07+.022,.078,0),K.cuoioS).tri(f(s*.07,.142,0),f(s*.07,.078,.022),f(s*.07,.078,-.022),per(K.cuoioS,.7)); }); }
    else for(i=0;i<5;i++){ var gx=.03+[0,.011,-.011,.006,-.006][i], gy=.139+[0,.003,.003,.013,.013][i], gl=.052+.012*(i%3); F.asta(f(gx,gy+.006,-gl),f(gx+.003*(i-2),gy-.004,gl),.0052,per(K.legno,.7+.12*i)); } }      // un fascio di rami sulla spalla destra
  /* gli uomini dei campi del 410 e del 472: una ventina (sul telefono otto), nella maglia del campo */
  function genteCampo(F,o,D,r){
    var n=0, quanti=TEL?8:22, tu=function(){ var q=TUN[(r()*TUN.length)|0]; return per(q,.9+.3*r()); };
    function ok(x,z){ return !(o.vieta&&o.vieta(x,z)); }
    D.fuochi.forEach(function(q,j){ if(j>(TEL?1:4)) return; var i, m=TEL?2:2+((r()*2)|0), a0=r()*6.28; for(i=0;i<m&&n<quanti;i++){ var a=a0+i*(1.5+.6*r()), d=.15+.05*r(), x=q[0]+Math.cos(a)*d, z=q[1]+Math.sin(a)*d, ry=Math.atan2(q[0]-x,q[1]-z); if(!ok(x,z)) continue; if(i%2) seduto(F,x,z,ry,tu()); else omino(F,x,z,0,ry,tu(),r()<.3); n++; } });
    var i, L=piste(D).filter(function(p){ return p.w>=.25; }); for(i=0;i<(TEL?2:5)&&n<quanti;i++){ var p=L[i%L.length]; if(!p) break; var k0=(r()*(p.L.length-1))|0, a=p.L[k0], b=p.L[k0+1], u=r(), x=a[0]+(b[0]-a[0])*u, z=a[1]+(b[1]-a[1])*u, s=r()<.5?1:-1; if(!ok(x,z)) continue; portatore(F,x,z,Math.atan2((b[0]-a[0])*s,(b[1]-a[1])*s),tu(),i%2); n++; }
    for(i=1;i<D.ripari.length&&n<quanti;i+=TEL?11:7){ var sh=D.ripari[i], x=sh.x+Math.sin(sh.ry)*(sh.l*.5+.07), z=sh.z+Math.cos(sh.ry)*(sh.l*.5+.07); if(!ok(x,z)) continue; if(i%3) omino(F,x,z,0,sh.ry+(r()-.5),tu(),false); else seduto(F,x,z,sh.ry+(r()-.5),tu()); n++; }
    D.cavalli.forEach(function(f){ if(n>=quanti) return; var s=r()<.5?-1:1, x=f.x+Math.cos(f.ry)*s*(f.l/2+.12), z=f.z-Math.sin(f.ry)*s*(f.l/2+.12); if(!ok(x,z)) return; omino(F,x,z,0,Math.atan2(f.x-x,f.z-z),tu(),false); n++; });
    return n; }

  /* ---- il recinto ---- */
  /* dal poligono (coordinate locali) a un giro smussato e un poco mosso, a passo quasi uguale, nel mondo; u: il verso dell'interno */
  function giro(o,r){
    var P=o.giro.map(function(q){ return q.slice(); }), i, j, n, Q, ca=Math.cos(o.ry), sa=Math.sin(o.ry), L=0, S=[0], out=[], pa=TEL?1.6:.9, a, b, t, cx=0, cz=0;
    for(i=0,t=0;i<P.length;i++){ a=P[i]; b=P[(i+1)%P.length]; t+=a[0]*b[1]-b[0]*a[1]; } if(t<0) P.reverse();      // l'interno a sinistra di chi percorre il giro
    for(j=0;j<(o.tondo==null?3:o.tondo);j++){ Q=[]; for(i=0;i<P.length;i++){ a=P[i]; b=P[(i+1)%P.length]; t=j?.25:o.smusso||.18; Q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],[b[0]+(a[0]-b[0])*t,b[1]+(a[1]-b[1])*t]); } P=Q; }
    n=P.length; for(i=0;i<n;i++){ a=P[i]; b=P[(i+1)%n]; L+=Math.hypot(b[0]-a[0],b[1]-a[1]); S.push(L); }
    var f1=r()*6.28, f2=r()*6.28, k1=3+((r()*3)|0), amp=o.mosso==null?.16:o.mosso, m=Math.round(L/pa);
    for(j=0,i=0;j<m;j++){ t=L*j/m; while(S[i+1]<t) i++; a=P[i]; b=P[(i+1)%n]; var e=(t-S[i])/((S[i+1]-S[i])||1), lx=a[0]+(b[0]-a[0])*e, lz=a[1]+(b[1]-a[1])*e, dx=b[0]-a[0], dz=b[1]-a[1], dl=Math.hypot(dx,dz)||1;
      var w=-amp*(1+Math.sin(j/m*6.283*k1+f1)*.6+Math.sin(j/m*6.283*(k1*2+1)+f2)*.4); lx+=dz/dl*w; lz-=dx/dl*w; out.push([o.x+lx*ca+lz*sa,o.z-lx*sa+lz*ca]); }      // solo verso l'interno: il fosso non esce dal posto controllato
    for(i=0;i<m;i++){ cx+=out[i][0]/m; cz+=out[i][1]/m; }
    out.centro=[cx,cz]; return out; }
  function dentro(G,x,z){ var c=false, i, j; for(i=0,j=G.length-1;i<G.length;j=i++){ if((G[i][1]>z)!==(G[j][1]>z) && x<(G[j][0]-G[i][0])*(z-G[i][1])/(G[j][1]-G[i][1])+G[i][0]) c=!c; } return c; }
  function dGiro(G,x,z){ var d=1e9, i, n=G.length; for(i=0;i<n;i++){ var a=G[i], b=G[(i+1)%n], dx=b[0]-a[0], dz=b[1]-a[1], t=((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1); t=t<0?0:t>1?1:t; var e=(x-a[0]-dx*t), g=(z-a[1]-dz*t), h=e*e+g*g; if(h<d) d=h; } return Math.sqrt(d); }
  /* taglia il giro alle porte: rende gli archi fra una porta e l'altra, e per ogni porta il suo punto, il verso di fuori e la mezza luce */
  function archi(G,porte,larga){
    var n=G.length, S=[0], i, L, por=[], arc=[]; for(i=0;i<n;i++) S.push(S[i]+Math.hypot(G[(i+1)%n][0]-G[i][0],G[(i+1)%n][1]-G[i][1])); L=S[n];
    function at(s){ s=((s%L)+L)%L; for(var i=0;S[i+1]<s;) i++; var a=G[i], b=G[(i+1)%n], t=(s-S[i])/((S[i+1]-S[i])||1), dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1; return {x:a[0]+dx*t, z:a[1]+dz*t, tx:dx/l, tz:dz/l, u:[-dz/l,dx/l]}; }      // u: verso l'interno (il giro va in senso antiorario in x, z)
    porte.forEach(function(q,j){ var b=0, m=-1e9, s, p, c=G.centro, vx=q[0]-c[0], vz=q[1]-c[1], l=Math.hypot(vx,vz)||1; for(s=0;s<L;s+=.25){ p=at(s); var d=((p.x-c[0])*vx+(p.z-c[1])*vz)/l-2.2*Math.abs((p.x-c[0])*vz-(p.z-c[1])*vx)/l; if(d>m){ m=d; b=s; } } p=at(b); p.s=b; p.j=j; por.push(p); });
    por.sort(function(a,b){ return a.s-b.s; });
    por.forEach(function(p,j){ var q=por[(j+1)%por.length], s0=p.s+larga/2, s1=q.s-larga/2+(j===por.length-1?L:0), T=[0,.16,.42], A=[], i, l=s1-s0, ult=.42, dir=null, t; for(t=.7;t<l-.7;t+=.2){ var e=at(s0+t), g=Math.atan2(e.tz,e.tx), gi=dir==null?0:Math.abs(Math.atan2(Math.sin(g-dir),Math.cos(g-dir))); if(t-ult>(TEL?4.2:2.9)||gi>(TEL?.42:.13)&&t-ult>.3){ T.push(t); ult=t; dir=g; } if(dir==null) dir=g; } T.push(l-.42,l-.16,l);      // passo largo sui tratti diritti, fitto nelle curve
      function sporge(a,b,g){ var P=at(s0+a), Q=at(s0+b), out=[], d=[0,.24,.5,.8], e=0; d.forEach(function(w){ for(var k=.25;k<.8;k+=.25){ var x=P.x+P.u[0]*w+(Q.x+Q.u[0]*w-P.x-P.u[0]*w)*k, z=P.z+P.u[1]*w+(Q.z+Q.u[1]*w-P.z-P.u[1]*w)*k; e=Math.max(e,qs(x,z)-qs(P.x+P.u[0]*w,P.z+P.u[1]*w)*(1-k)-qs(Q.x+Q.u[0]*w,Q.z+Q.u[1]*w)*k); } }); if(e>.011&&b-a>.3&&g<4){ var m=(a+b)/2; return sporge(a,m,g+1).concat([m],sporge(m,b,g+1)); } return out; }      // dove il terreno fa un dosso fra due nodi, un nodo in più: se no l'erba spunta dal fosso
      for(i=0,t=T;i<t.length-1;i++) T=T.concat(sporge(t[i],t[i+1],0)); T.sort(function(a,b){ return a-b; });
      T.forEach(function(t){ var a=at(s0+t); a.t=Math.min(t,l-t); a.s=t; if(A.length&&t-A[A.length-1].s<.12) return; A.push(a); }); A.lungo=l; A.at=function(t){ return at(s0+t); }; arc.push(A); });
    return {porte:por, archi:arc}; }
  function norm(u,b,y){ var l=Math.hypot(b,y); return [u[0]*b/l,y/l,u[1]*b/l]; }
  /* fosso e terrapieno (Procopio V 19, 11; VI 5, 17). Il suolo non si può scavare: il fosso è una striscia posata a terra, con le due scarpe e il fondo scuri nei vertici e le normali delle scarpe vere,
     così il sole ne illumina una e lascia in ombra l'altra. La terra sta dentro */
  var FO=.46, TERRA_Q=4.43;      // la larghezza del fosso; il segno della terra smossa nel materiale (js/costruttore.js, FOGLIE_C)
  function altoTerra(a,seme){ return (.165+.04*(RM.rumore(a.x*.9+seme,a.z*.9)-.5)*2)*RM.sfuma(0,.42,a.t); }
  function sezione(a,seme,rz){ var u=a.u, q=RM.rumore, m=RM.sfuma(0,.3,a.t), h=altoTerra(a,seme), v=.8+.42*q(a.x*.7+seme,a.z*.7), v2=.82+.38*q(a.x*1.9,a.z*1.9+seme), er=Math.max(0,q(a.x*.35+7,a.z*.35+seme)-.52)*1.5, lar=FO*(.55+.45*m), z0=(FO-lar)/2, z=[0,0,0,0], su=[.86,.46,.2], cr=[.3,.95,.09];      // le strisce piane del fosso guardano dalla parte opposta al sole, e la cresta un poco: viste in controluce, radenti, il riflesso del materiale le faceva bianche
           // rz: quanto la terra è smossa (0 da lontano)
      if(rz) z=[1,2,3,4].map(function(k){ return (q(a.x*(5+k)+k*9+seme,a.z*(6-k*.4)-k*5)-.5)*rz*RM.sfuma(0,.42,a.t); });
      function P(d,y){ var x=a.x+u[0]*d, z=a.z+u[1]*d; return [x,qs(x,z)+y,z]; }
      var T=fra(per(K.terra,v),K.erba,er*.7), TC=fra(per(K.terraC,v2),K.erba,er*.5), S=per(K.terraS,v), g1=1+z[0]*6, g2=1+z[2]*6;
      return { e:P(z0-.03,.014), a:P(z0+.02+z[0]*.6,.036), b:P(z0+lar*.3+z[1]*.4,.031), c:P(z0+lar*.62+z[1]*.4,.031), d:P(FO+.015+z[2]*.5,.038), f:P(FO+.15+z[1]*.5,Math.max(.038,h*.94+z[2]*.8)), g:P(FO+.29+z[3]*.5,Math.max(.036,h+z[0]*.8)), i:P(FO+.29+.14*m+.02+z[2]*.7,.012), su:su, cr:cr,
        nE:norm(u,.62,.78), nI:norm(u,-.66,.75), nT:norm(u,-.62-z[2]*5,.78), nD:norm(u,.7+z[3]*5,.71), ce:per(fra(TC,K.erba,.5+.5*q(a.x*3.3+3,a.z*3.1)),.5+.55*q(a.x*4.7,a.z*4.3+seme)), ca:per(fra(T,K.erba,.55*q(a.x*5.3,a.z*4.9)),.5*g1), cb:fra(per(K.buca,1.05*v2),per(TC,.9),1-m), cc:fra(per(K.buca,.8*v2),per(TC,.9),1-m), cd:fra(per(S,.46*g2),per(TC,.9),1-m), cf:per(T,g2), cg:per(TC,1.2*g1), ci:per(T,.55), piu:per(T,.5*g1) }; }
  function terrapieno(F,A,seme,i,fine){      // il tratto fra il nodo i e il seguente; fine: da vicino, la terra smossa a zolle
    var a=A[i], b=A[i+1], n=fine?Math.max(1,Math.round((b.s-a.s)/.2)):1, j, p=sezione(a,seme,0), o;
    for(j=1;j<=n;j++){ if(j===n) o=sezione(b,seme,0); else { var s=a.s+(b.s-a.s)*j/n, t=j/n, k=A.at(s); k.x=a.x+(b.x-a.x)*t+(k.x-a.x-(b.x-a.x)*t)*Math.min(1,Math.min(t,1-t)*6); k.z=a.z+(b.z-a.z)*t+(k.z-a.z-(b.z-a.z)*t)*Math.min(1,Math.min(t,1-t)*6); k.t=Math.min(s,A.lungo-s); o=sezione(k,seme,.09); }
      F.quad(p.e,o.e,o.a,p.a,p.ce,o.ce,o.ca,p.ca,p.su).quad(p.a,o.a,o.b,p.b,p.ca,o.ca,o.cb,p.cb,p.nE,o.nE,o.nE,p.nE).quad(p.b,o.b,o.c,p.c,p.cb,o.cb,o.cc,p.cc,p.su).quad(p.c,o.c,o.d,p.d,p.cc,o.cc,o.cd,p.cd,p.nI,o.nI,o.nI,p.nI)
       ;
      F.q=TERRA_Q; F.quad(p.d,o.d,o.f,p.f,p.piu,o.piu,o.cf,p.cf,p.nT,o.nT,o.nT,p.nT).quad(p.f,o.f,o.g,p.g,p.cf,o.cf,o.cg,p.cg,p.cr).quad(p.g,o.g,o.i,p.i,p.cg,o.cg,o.ci,p.ci,p.nD,o.nD,o.nD,p.nD); F.q=0;
      p=o; } }
  /* i pali: aguzzi, fitti, ognuno alto e inclinato a modo suo. Nei campi lontani un triangolo ogni due metri (g 0), nel campo vicino uno ogni metro (g 2); da presso (g 1) due facce ad angolo, con la punta */
  function pali(F,A,seme,g,r,s0,s1){
    var s=Math.max(s0,.2)+.02*r(), passo=g===1?(TEL?.095:.056):g?(TEL?.22:.08):(TEL?.6:.165);
    for(s1=Math.min(s1,A.lungo-.18);s<s1;s+=passo*(.82+.36*r())){ var a=A.at(s), u=a.u, d=FO+.2+.02*(r()-.5), x=a.x+u[0]*d, z=a.z+u[1]*d, h; a.t=Math.min(s,A.lungo-s); h=altoTerra(a,seme); if(h<.05) continue;
      var y=qs(x,z)+h-.045, H=.165+.06*r(), i1=(r()-.5)*.045, i2=(r()-.62)*.05, w=g===1?(TEL?.022:.016)+.007*r():g?(TEL?.034:.024):TEL?.055:.042, c=fra(K.palo,r()<.3?K.paloC:K.paloS,r()*.7), b=per(c,.55), tp=per(K.paloC,.95+.25*r()), tx=a.tx, tz=a.tz;
      if(g!==1){ F.tri([x-tx*w,y,z-tz*w],[x+tx*w,y,z+tz*w],[x+tx*i1+u[0]*i2,y+H,z+tz*i1+u[1]*i2],b,b,tp,[-u[0]*.8,.6,-u[1]*.8]); continue; }
      function Q(l,f,t){ return [x+tx*(l+i1*t)+u[0]*(f+i2*t),y+H*t,z+tz*(l+i1*t)+u[1]*(f+i2*t)]; }
      var A0=Q(-w,.004,0), B0=Q(0,-w*.9,0), C0=Q(w,.004,0), kt=.72, A1=Q(-w*.92,.004,kt), B1=Q(0,-w*.85,kt), C1=Q(w*.92,.004,kt), T=Q(0,0,1), cm=per(c,1.05);
      if(TEL){ var s1n=[-u[0]*.8-tx*.5,.3,-u[1]*.8-tz*.5], s2n=[-u[0]*.8+tx*.5,.3,-u[1]*.8+tz*.5]; F.quad(A0,C0,C1,A1,b,b,cm,cm,s1n,s2n,s2n,s1n).tri(A1,C1,T,cm,cm,tp,s1n,s2n,s1n); continue; }      // sul telefono una faccia sola, con le normali di un tondo
      F.quad(A0,B0,B1,A1,b,b,cm,cm).quad(B0,C0,C1,B1,b,b,cm,cm).tri(A1,B1,T,cm,cm,tp).tri(B1,C1,T,per(tp,.8),per(tp,.8),tp); } }
  /* la staccionata leggera del 410 e del 472 (ipotesi): le fonti lette per quegli anni non descrivono né fosso né terra; paletti e due correnti */
  function staccionata(F,A,r,vieta){      // dove c'è una casa o la via si ferma; i pezzi più corti di tre unità non si fanno
    var n=Math.max(2,Math.round(A.lungo/(TEL?.7:.42))), P=[], i, j, k, p=null; for(i=0;i<=n;i++){ var a=A.at(A.lungo*i/n), x=a.x+(r()-.5)*.03, z=a.z+(r()-.5)*.03; P.push(vieta&&vieta(x,z)?null:[x,qs(x,z),z]); }
    for(i=0;i<=n;i=j+1){ for(j=i;j<=n&&P[j];) j++; if(j>i&&(j-i)*A.lungo/n<3) for(k=i;k<j;k++) P[k]=null; }
    P.forEach(function(q){ var h=.13+.035*r(), dx=(r()-.5)*.025, dz=(r()-.5)*.025, c=per(K.legno,.8+.5*r()), g1=.012*r(), g2=.012*r(); if(!q){ p=null; return; } var x=q[0], y=q[1], z=q[2];
      F.asta([x,y,z],[x+dx,y+h,z+dz],TEL?.012:.0095,per(c,.7),c); if(p) F.asta([p[0],p[1]+.05+g1,p[2]],[x,y+.05+g2,z],TEL?.011:.0065,per(c,.8)).asta([p[0],p[1]+.1+g2,p[2]],[x,y+.1+g1,z],TEL?.011:.0065,per(c,.95)); p=q; }); }

  /* ---- la disposizione: chi sta dove. Uguale per la parte lontana e per la vicina ---- */
  function disponi(o,G,R,r){
    var D={ripari:[],carri:[],cavalli:[],fuochi:[],fuori:[],uomini:[],piazza:null}, c=G.centro, occ=[], por=R.porte, i, j, t, x, z, n;
    var bb=[1e9,1e9,-1e9,-1e9]; G.forEach(function(q){ bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])]; });
    function via(x,z){ var m=1e9; por.forEach(function(p){ var dx=c[0]-p.x, dz=c[1]-p.z, l2=dx*dx+dz*dz, t=Math.max(0,Math.min(1,((x-p.x)*dx+(z-p.z)*dz)/l2)), l=Math.sqrt(l2), w=Math.sin(t*3.14)*o.piega, X=p.x+dx*t-dz/l*w, Z=p.z+dz*t+dx/l*w; m=Math.min(m,Math.hypot(x-X,z-Z)); }); return m; }      // il passaggio da una porta all'altra, un poco storto
    function libero(x,z,rg,bordo,v){ if(!dentro(G,x,z) || dGiro(G,x,z)<bordo || via(x,z)<v) return false; if(o.vieta&&o.vieta(x,z)) return false; for(var i=0;i<occ.length;i++) if(Math.hypot(x-occ[i][0],z-occ[i][1])<rg+occ[i][2]) return false; return true; }
    var bo=o.trincea?FO+.75:.35;
    if(o.re){ D.piazza=[c[0]+o.re[0],c[1]+o.re[1],2.1]; occ.push(D.piazza); }
    /* i cavalli legati a una corda, in file; i carri dalla parte del retro, sparsi, mai in cerchio */
    function cerca(rg,bordo,v,dove){ for(var t=0;t<160;t++){ var x=bb[0]+(bb[2]-bb[0])*r(), z=bb[1]+(bb[3]-bb[1])*r(); if(dove&&((x-c[0])*dove[0]+(z-c[1])*dove[1])<dove[2]) continue; if(libero(x,z,rg,bordo,v)) return [x,z]; } return null; }
    var dietro=por.filter(function(p){ return p.j===(o.dietro||0); })[0]||por[0], vd=[dietro.x-c[0],dietro.z-c[1]], ld=Math.hypot(vd[0],vd[1])||1; vd=[vd[0]/ld,vd[1]/ld,ld*.12];
    for(n=0;n<o.file;n++){ var m=TEL?Math.round(o.perFila*.7):o.perFila, lu=m*.115+.2, q=cerca(lu/2+.2,bo+lu*.35,.6,n%2?null:vd); if(!q) continue; var ry=o.ry+(r()<.5?0:PI/2)+(r()-.5)*.5; occ.push([q[0],q[1],lu/2+.1]); D.cavalli.push({x:q[0],z:q[1],ry:ry,n:m,l:lu,manti:Array.from({length:m},function(){ return [(r()*MANTI.length)|0,r()<.86,r()]; })}); }
    q=cerca(.9,bo+.5,.7,vd)||cerca(.7,bo+.3,.6); var nc=TEL?Math.ceil(o.carri/2):o.carri, vc=o.ry+(r()-.5)*.9; if(q) for(i=0;i<nc;i++){ for(t=0;t<30;t++){ var a, d, lx=((i>>1)-(Math.ceil(nc/2)-1)/2)*.6+(r()-.5)*(.16+t*.12), lz=(i%2-.5)*.86+(r()-.5)*(.18+t*.1); x=q[0]+lx*Math.cos(vc)+lz*Math.sin(vc); z=q[1]-lx*Math.sin(vc)+lz*Math.cos(vc); if(libero(x,z,.3,bo-.1,.55)){ occ.push([x,z,.36]); D.carri.push([x,z,vc+(r()-.5)*.4+(i%2?PI:0)]); break; } } }      // due file storte, uno accanto all'altro: sparsi, da lontano facevano pensare a un cerchio di carri; le stanghe stanno nel loro cerchio
    /* tende e capanne a gruppi attorno a un fuoco (giro 3): vicine fra loro, rivolte al fuoco, lo spiazzo al centro e il lato verso la pista aperto; i gruppi stanno lungo le piste, con un vuoto chiaro fra l'uno e l'altro.
       Circa un riparo su cinque è una tenda a cono, un terzo capanne */
    var resta=Math.round(o.ripari*(TEL?.48:1)), giri=0, tipoG, gruppi=[];
    while(resta>0 && giri++<900){ n=Math.min(resta,4+((r()*r()*6)|0)); var rag=.33+.066*n, vuoto=giri<300?.62:giri<600?.34:.14, p=null;
      for(t=0;t<30&&!p;t++){ x=bb[0]+(bb[2]-bb[0])*r(); z=bb[1]+(bb[3]-bb[1])*r(); d=via(x,z); if(d<rag*.6+.36||(giri<450&&giri%2&&d>rag+2.2)) continue; if(!dentro(G,x,z)||dGiro(G,x,z)<bo+rag*.55||(o.vieta&&o.vieta(x,z))) continue;
        if(gruppi.every(function(g){ return Math.hypot(g[0]-x,g[1]-z)>g[2]+rag+vuoto; })&&occ.every(function(q){ return Math.hypot(q[0]-x,q[1]-z)>q[2]+.25; })) p=[x,z]; }
      if(!p) continue;
      var fronte=Math.atan2(via(p[0],p[1]-.3)-via(p[0],p[1]+.3),via(p[0]-.3,p[1])-via(p[0]+.3,p[1])), fatti=0; tipoG=r();      // verso la pista
      for(i=0;i<n;i++){ a=fronte+.62+(i+.5)*(5.04/n)+(r()-.5)*.14; d=rag*(.94+.14*r()); x=p[0]+Math.cos(a)*d; z=p[1]+Math.sin(a)*d; var cono=r()<.2, cap=!cono&&(tipoG<.3?r()<.85:r()<.1), w=cono?.27+.06*r():.27+.07*r(), l=cap?.33+.13*r():cono?w:.29+.1*r(), gr=(cono?w*.62:Math.hypot(w,l)*.52)*(o.trincea?1:1.1);
        if(!libero(x,z,gr,bo,.36)) continue; occ.push([x,z,gr]); fatti++; resta--;
        D.ripari.push({x:x,z:z,ry:Math.atan2(p[0]-x,p[1]-z)+(r()-.5)*.3,t:cono?3:cap?2:(r()<.3?1:0),w:w,l:l,h:cono?.25+.04*r():cap?.225+.04*r():.175+.05*r(),c:(r()*TELE.length)|0,v:.84+.3*r(),s:(r()*1e6)|0}); if(resta<=0) break; }
      if(fatti>1){ gruppi.push([p[0],p[1],rag+.16]); occ.push([p[0],p[1],rag*.5]); if(D.fuochi.length<(TEL?14:30)) D.fuochi.push([p[0],p[1],fatti]); } }
    /* un branco al pascolo fuori (Procopio V 25, 9); il posto è ipotesi */
    if(o.pascolo) for(i=0;i<o.pascolo[2]*(TEL?.6:1);i++){ for(t=0;t<40;t++){ a=r()*6.283; d=2.6*Math.sqrt(r()); x=o.pascolo[0]+Math.cos(a)*d*1.5; z=o.pascolo[1]+Math.sin(a)*d; if(dentro(G,x,z)||dGiro(G,x,z)<1.2||(o.vieta&&o.vieta(x,z))||D.fuori.some(function(q){ return Math.hypot(q[0]-x,q[1]-z)<.32; })) continue; D.fuori.push([x,z,r()*6.283,(r()*MANTI.length)|0,r()]); break; } }
    D.vie=por.map(function(p){ var L=[], i, dx=c[0]-p.x, dz=c[1]-p.z, l=Math.hypot(dx,dz)||1; for(i=0;i<=6;i++){ var t=i/6, w=Math.sin(t*3.14)*o.piega; L.push([p.x+dx*t-dz/l*w,p.z+dz*t+dx/l*w]); } return L; });      // da ogni porta al mezzo: le piste che si disegnano a terra
    return D; }

  function riparo(F,s,g){ var r=RM.casuale(s.s), c=per(TELE[s.c],s.v); if(s.t===3) tendaCono(F,s.x,s.z,s.ry,s.w,s.h,s.v,g,r); else if(s.t===2) capanna(F,s.x,s.z,s.ry,s.w,s.l,s.h,g,r); else if(s.t===1) tendaTelo(F,s.x,s.z,s.ry,s.w*1.1,s.l,s.h*1.12,c,g,r); else tendaFalde(F,s.x,s.z,s.ry,s.w,s.l,s.h,c,g,r); }
  function reTenda(F,o,D){ if(!D.piazza) return; tendaTelo(F,D.piazza[0],D.piazza[1],o.re[2],1.05,.72,.44,K.rosso,1,RM.casuale(5),true); }
  function cavLegati(D,fn){ D.cavalli.forEach(function(f){ var ca=Math.cos(f.ry), sa=Math.sin(f.ry); f.manti.forEach(function(m,i){ if(!m[1]) return; var lx=(i-(f.n-1)/2)*.115, s=i%2?1:-1, lz=s*.13; fn(f.x+lx*ca+lz*sa,f.z-lx*sa+lz*ca,f.ry+(s>0?PI:0)+(m[2]-.5)*.3,m[0],m[2]); }); }); }
  function corde(F,D){ D.cavalli.forEach(function(f){ var p=posto(f.x,f.z,f.ry), L=f.l/2, i, n=Math.max(2,Math.round(f.l/.5)); for(i=0;i<=n;i++){ var t=-L+f.l*i/n; F.asta(p(t,0,0),p(t,.125,0),.007,K.legno); if(i<n) F.asta(p(t,.115,0),p(t+f.l/n,.108,0),.0028,K.paglia); } }); }
  function minuto(F,D,r){      // da vicino: la cenere e la legna dei fuochi (niente fiamme), le lance appoggiate, il fieno. Rende un elenco di [x, z, chi lo disegna]
    var E=[];
    D.fuochi.forEach(function(q){ var g=r()*6; E.push([q[0],q[1],function(){ var f=posto(q[0],q[1],g), i; for(i=0;i<7;i++){ var a=i/7*6.283, b=(i+1)/7*6.283, R=.05; F.tri(f(0,.016,0),f(Math.cos(a)*R*1.1,.009,Math.sin(a)*R),f(Math.cos(b)*R*1.1,.009,Math.sin(b)*R),K.buio,K.cenere,K.cenere); }
      for(i=0;i<6;i++){ var s=i*1.05+g, R1=.062+.008*(i%2), sx=Math.cos(s)*R1, sz=Math.sin(s)*R1, cs=per(K.ferro,.55+.12*(i%3)); F.tri(f(sx-.014,0,sz-.008),f(sx+.013,0,sz-.01),f(sx,.02,sz),cs).tri(f(sx+.013,0,sz-.01),f(sx+.002,0,sz+.014),f(sx,.02,sz),cs).tri(f(sx+.002,0,sz+.014),f(sx-.014,0,sz-.008),f(sx,.02,sz),per(cs,.7)); }
      F.asta(f(-.04,.012,-.02),f(.045,.02,.012),.007,K.legnoS).asta(f(-.03,.013,.03),f(.03,.02,-.03),.006,K.legno).asta(f(.075,.008,-.04),f(.085,.01,.06),.009,K.legno); }]); });
    D.ripari.forEach(function(s,i){ if(i%5===2) E.push([s.x,s.z,function(){ var f=posto(s.x,s.z,s.ry), x=s.w*.5+.07, z=s.l*.35, j; for(j=0;j<3;j++){ var a=j*2.09+i, c=f(x+Math.cos(a)*.045,0,z+Math.sin(a)*.045), d=f(x-Math.cos(a)*.012,.22,z-Math.sin(a)*.012); F.asta(c,d,.0022,K.legno).tri([d[0]-.004,d[1],d[2]],[d[0]+.004,d[1],d[2]],[d[0]+(d[0]-c[0])*.08,d[1]+.03,d[2]+(d[2]-c[2])*.08],K.ferro); } }]); });
    D.cavalli.forEach(function(f){ var g=[r(),r(),r(),r()]; E.push([f.x,f.z,function(){ for(var i=0;i<4;i++){ var p=posto(f.x,f.z,f.ry), t=(i-1.5)*f.l/4, w=.05+.02*g[i], j, z=(g[3-i]-.5)*.05; for(j=0;j<5;j++){ var a=j/5*6.283, b=(j+1)/5*6.283; F.tri(p(t,.03,z),p(t+Math.cos(a)*w,.004,z+Math.sin(a)*w*.7),p(t+Math.cos(b)*w,.004,z+Math.sin(b)*w*.7),K.fieno,per(K.fieno,.6),per(K.fieno,.6)); } } }]); });
    return E; }

  /* ---- il suolo consumato: colori con la trasparenza nei vertici (r, g, b, alfa), sopra la maglia vera del terreno, triangolo per triangolo ---- */
  function S(){ this.p=[]; this.c=[]; }
  S.prototype.tri=function(a,b,c,ca,cb,cc){ if((b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])<0){ var t=b; b=c; c=t; t=cb; cb=cc; cc=t; } this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); this.c.push(ca[0],ca[1],ca[2],ca[3],cb[0],cb[1],cb[2],cb[3],cc[0],cc[1],cc[2],cc[3]); return this; };
  S.prototype.macchia=function(x,z,rx,rz,ry,al,n,y,k,r){ var f=posto(x,z,ry), i, R=[], c=k?[k[0],k[1],k[2],al]:[.02,.016,.012,al], o=[c[0],c[1],c[2],0]; y=y||.022; for(i=0;i<n;i++) R.push(r?.75+.5*r():1); for(i=0;i<n;i++){ var a=i/n*6.283, b=(i+1)/n*6.283, p=R[i], q=R[(i+1)%n]; this.tri(f(0,y,0),f(Math.cos(a)*rx*p,y,Math.sin(a)*rz*p),f(Math.cos(b)*rx*q,y,Math.sin(b)*rz*q),c,o,o); } return this; };
  function bordiMaglia(q0,q1,fisso,asse){      // i bordi delle celle del terreno disegnato lungo x (asse 0) o lungo z (asse 1), un poco oltre q0 e q1
    if(!RM.suoloTri) return null; function c(v){ return Math.floor((asse?RM.suoloTri(fisso,v):RM.suoloTri(v,fisso))/2); }
    var L=[], v=q0-9, u=c(v), w; for(;v<q1+9;v+=.5){ w=c(v+.5); if(w!==u){ var a=v, b=v+.5, i; for(i=0;i<22;i++){ var m=(a+b)/2; if(c(m)===u) a=m; else b=m; } L.push((a+b)/2); u=w; } } return L; }
  function* consumatoG(T,o,G,D,seme,tinta){      // tinta, se c'è: la pittura del suolo (pittore()) al posto della terra uniforme
    var bb=[1e9,1e9,-1e9,-1e9], fa=o.fascia||7, i, j, a, b; G.forEach(function(q){ bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])]; });
    var X=bordiMaglia(bb[0]-fa,bb[2]+fa,o.z,0), Z=bordiMaglia(bb[1]-fa,bb[3]+fa,o.x,1); if(!X||X.length<2||Z.length<2) return;
    var n=TEL?1:2, me={}, q=RM.rumore, to=o.tono||1.06;
    function v(x,z){ var ch=x.toFixed(3)+','+z.toFixed(3); if(me[ch]) return me[ch]; var d=dGiro(G,x,z), de=dentro(G,x,z), r1=q(x*.16+seme,z*.16), r2=q(x*.42,z*.42+seme), al, c;
      if(de){ var r3=q(x*1.1+seme,z*1.1); al=o.trincea===false?Math.min(.8,.26+.66*r1*(.5+r2)):Math.min(.95,.8+.16*r1); c=fra(K.terra,r2>.5?K.terraC:K.terraS,Math.min(1,Math.abs(r2-.5)*2.4)); c=per(fra(c,K.erba,Math.max(0,Math.min(.55,(.56-r1)*2.2*r3))),.84+.34*r3); } else { var F1=fa*(.55+.9*r1); al=.72*Math.pow(Math.max(0,1-d/F1),1.35); c=fra(fra(K.terra,K.terraC,r2),K.erba,Math.min(.75,d/F1)); }
      if(D.piazza) al=Math.max(al,.9*Math.max(0,1-Math.pow(Math.hypot(x-D.piazza[0],z-D.piazza[1])/3.6,3))*(.8+.25*r1));      // lo spiazzo del re
      if(o.sgombro?o.sgombro(x,z):o.vieta&&o.vieta(x,z)) al=0; if(tinta&&al>0){ var p=tinta(x,z);      /* dove il dipinto è erba il velo si dirada, e si vede il prato vero che c'è sotto */ c=de?p:fra(c,p,Math.max(0,1-d/3)); if(de) al*=1-.5*RM.sfuma(.8,.95,p[1]/p[0]); } return (me[ch]=[[x,qs(x,z)+.009,z],[c[0]*to,c[1]*to,c[2]*to,al]]); }
    var PZ=RM.ripiani&&RM.ripiani.sostituiti||[];
    function pezzo(p0,p1,p2,m,H){ var i, j; function P(a,b){ var u=a/m, w=b/m; return v(p0[0]+(p1[0]-p0[0])*u+(p2[0]-p0[0])*w,p0[1]+(p1[1]-p0[1])*u+(p2[1]-p0[1])*w); }      // un triangolo del terreno, diviso in m per lato con la stessa griglia
      function t(A,B,C){ if(A[1][3]+B[1][3]+C[1][3]>.02) T.tri(A[0],B[0],C[0],A[1],B[1],C[1]); } for(i=0;i<m;i++) for(j=0;j<m-i;j++){ t(P(i,j),P(i+1,j),P(i,j+1)); if(i+j<m-1) t(P(i+1,j),P(i+1,j+1),P(i,j+1)); } }
    var fatti=0;
    for(i=0;i<X.length-1;i++) for(j=0;j<Z.length-1;j++){ var x0=X[i], x1=X[i+1], z0=Z[j], z1=Z[j+1], mx=(x0+x1)/2, mz=(z0+z1)/2, de=dentro(G,mx,mz), dm=dGiro(G,mx,mz), m=dm>5&&!de&&!o.fitto?1:n; if(dm>13&&!de) continue; if(o.solo&&!de&&dm>Math.max(x1-x0,z1-z0)) continue;
      if(o.fitto) n=m=Math.max(1,Math.round(Math.max(x1-x0,z1-z0)/o.fitto));      // nel 410 e nel 472 fitto è il lato, in unità, dei triangoli del velo
      var due=[[[x0,z0],[x0,z1],[x1,z0]],[[x1,z1],[x1,z0],[x0,z1]]], h2;
      for(h2=0;h2<2;h2++){ var t=due[h2], k=RM.suoloTri((t[0][0]*2+t[1][0]+t[2][0])/4,(t[0][1]*2+t[1][1]+t[2][1])/4), Q=PZ[k]; if(Q) pezzo([Q.xs[0],Q.zs[0]],[Q.xs[1],Q.zs[1]],[Q.xs[2],Q.zs[2]],o.fitto?Q.n*Math.max(1,Math.round(m/Q.n)):Q.n); else pezzo(t[0],t[1],t[2],m); yield 0; } }      // le due metà di ogni cella, come in RM.hSuolo (js/base.js); dove attorno a una casa il terreno è più fine, la sua griglia
  }
  /* da lontano la maglia del suolo è larga e le piste non si vedrebbero: una striscia chiara posata sopra, dentro il recinto */
  function stradeLontane(T,o,G,D,vic){ var w0=TEL?.15:.12, pi=vic?TE.pista:per(TE.pista,.95), q=RM.rumore, pa=vic?(TEL?.8:.45):1.1;      // vic: da vicino, a passi corti e coi bordi incerti
    piste(D).forEach(function(p){ var gr=p.w>.25, w=gr?w0:w0*.5, al=vic?(gr?.62:.34):gr?.42:.15, l=0, S=[0], k, i=0, t, prima=null; for(k=1;k<p.L.length;k++){ l+=Math.hypot(p.L[k][0]-p.L[k-1][0],p.L[k][1]-p.L[k-1][1]); S.push(l); } if(!vic&&!gr&&l>4.5) return; var tot=Math.max(1,Math.round(l/pa));
      for(k=0;k<=tot;k++){ t=l*k/tot; while(i<p.L.length-2&&S[i+1]<t) i++; var a=p.L[i], b=p.L[i+1], u=(t-S[i])/((S[i+1]-S[i])||1), dx=b[0]-a[0], dz=b[1]-a[1], d=Math.hypot(dx,dz)||1, x=a[0]+dx*u, z=a[1]+dz*u, n1=q(x*1.3+o.seme%37,z*1.3), n2=q(x*1.1,z*1.1+o.seme%41), f=al*(vic?.65+.6*n1:1)*(gr?1:Math.min(1,(l-t)/1.2)), ora=null;
        if(dentro(G,x,z)&&!(o.vieta&&o.vieta(x,z))&&!(o.sgombro&&o.sgombro(x,z))) ora=[[-2.1*(.75+.5*n1),0],[-.6,f],[.6,f],[2.1*(.75+.5*n2),0]].map(function(v){ var X=x-dz/d*w*v[0], Z=z+dx/d*w*v[0]; return [[X,qs(X,Z)+.0165,Z],[pi[0],pi[1],pi[2],v[1]]]; });
        if(ora&&prima) for(var h=0;h<3;h++){ T.tri(prima[h][0],ora[h][0],ora[h+1][0],prima[h][1],ora[h][1],ora[h+1][1]); T.tri(prima[h][0],ora[h+1][0],prima[h+1][0],prima[h][1],ora[h+1][1],prima[h+1][1]); } prima=ora; } }); }
  function solchi(T,o,G,D){ var q=RM.rumore, pa=TEL?.8:.5, c=per(TE.fango,.62);      // i solchi dei carri: due strisce deboli coi bordi sfumati, interrotte dove la terra è dura, nel velo trasparente (disegnati nella maglia piena sembravano fili neri)
    piste(D).forEach(function(p){ if(p.w<.25) return; [-.085,.085].forEach(function(off){ var l=0, S=[0], k, i=0, t, prima=null; for(k=1;k<p.L.length;k++){ l+=Math.hypot(p.L[k][0]-p.L[k-1][0],p.L[k][1]-p.L[k-1][1]); S.push(l); } var tot=Math.max(1,Math.round(l/pa));
      for(k=0;k<=tot;k++){ t=l*k/tot; while(i<p.L.length-2&&S[i+1]<t) i++; var a=p.L[i], b=p.L[i+1], u=(t-S[i])/((S[i+1]-S[i])||1), dx=b[0]-a[0], dz=b[1]-a[1], d=Math.hypot(dx,dz)||1, x=a[0]+dx*u, z=a[1]+dz*u, n=q(x*1.7+off*40,z*1.7), v=off+(q(x*.9,z*.9+o.seme%31)-.5)*.1, al=.42*RM.sfuma(.25,.6,n)*Math.min(1,t/1.6,(l-t)/1.6), ora=null;
        if(dentro(G,x,z)&&!(o.vieta&&o.vieta(x,z))) ora=[[-.034,0],[0,al],[.034,0]].map(function(w){ var X=x-dz/d*(v+w[0]), Z=z+dx/d*(v+w[0]); return [[X,qs(X,Z)+.019,Z],[c[0],c[1],c[2],w[1]]]; });
        if(ora&&prima) for(var h=0;h<2;h++){ T.tri(prima[h][0],ora[h][0],ora[h+1][0],prima[h][1],ora[h][1],ora[h+1][1]); T.tri(prima[h][0],ora[h+1][0],prima[h+1][0],prima[h][1],ora[h+1][1],prima[h+1][1]); } prima=ora; } }); }); }
  function smorza(f){ return function(x,z){ return fra(f(x,z),TE.bruna,.2); }; }      // da lontano le chiazze, coi vertici radi, facevano una mimetica: si smorzano
  function scorri(g){ var x; do{ x=g.next(); }while(!x.done); }      // un lavoro a fette fatto tutto in un colpo
  function consumato(T,o,G,D,seme,tinta){ scorri(consumatoG(T,o,G,D,seme,tinta)); }
  /* da vicino, sotto il velo sfumato, un fondo pieno dentro il recinto, nella maglia grande: porta la grana della terra pestata, che il velo non ha */
  function* fondoG(F,o,G,D,seme,tinta){ F.q=TERRA_Q; var o2=Object.create(o); o2.fitto=TEL?2.1:.66; o2.fascia=.1; o2.solo=true; o2.sgombro=null; o2.vieta=null;      // 31 dicembre 2026, giro 3: il fondo anche sul telefono, più largo di maglia, coi colori del terreno dipinto
    function k(q){ return per(q.slice(0,3),1.12); }
    function su(p){ return [p[0],qs(p[0],p[2])+.0125,p[2]]; }
    function taglio(p,q,cp,cq){ var a=0, b=1, m, g; for(g=0;g<8;g++){ m=(a+b)/2; if(dentro(G,p[0]+(q[0]-p[0])*m,p[2]+(q[2]-p[2])*m)) a=m; else b=m; } return [[p[0]+(q[0]-p[0])*a,0,p[2]+(q[2]-p[2])*a],cp.map(function(v,i){ return v+(cq[i]-v)*a; })]; }      // il punto dove un lato passa l'orlo del recinto: lo stesso per i due triangoli che hanno quel lato, quindi niente fessure
    function tre(a,b,c,ca,cb,cc){ F.tri(su(a),su(b),su(c),k(ca),k(cb),k(cc),[.2,.975,.06]); }
    function metti(P,C){ var I=P.map(function(p){ return dentro(G,p[0],p[2]); }), n=I.filter(Boolean).length, i, a, b, c, u, w; if(!n) return; if(n===3){ tre(P[0],P[1],P[2],C[0],C[1],C[2]); return; }      // i triangoli a cavallo dell'orlo si tagliano: il fondo finisce sotto il fosso e la terra, e non esce dove il recinto rientra
      if(n===1){ i=I.indexOf(true); a=P[i]; b=(i+1)%3; c=(i+2)%3; u=taglio(a,P[b],C[i],C[b]); w=taglio(a,P[c],C[i],C[c]); tre(a,u[0],w[0],C[i],u[1],w[1]); return; }
      i=I.indexOf(false); b=(i+1)%3; c=(i+2)%3; u=taglio(P[b],P[i],C[b],C[i]); w=taglio(P[c],P[i],C[c],C[i]); tre(u[0],P[b],P[c],u[1],C[b],C[c]); tre(u[0],P[c],w[0],u[1],C[c],w[1]); }
    var g=consumatoG({tri:function(a,b,c,ca,cb,cc){ metti([a,b,c],[ca,cb,cc]); }},o2,G,D,seme,tinta), x; do{ x=g.next(); if(!x.done){ F.q=0; yield 0; F.q=TERRA_Q; } }while(!x.done); F.q=0; }

  /* ---- il suolo disegnato (31 dicembre 2026, giro 3; l'utente: «Risolvi i difetti»; i giudici: «suolo interno bruno e piatto»). IPOTESI, come tutto il suolo: nessuna fonte dice com'era. Piste battute chiare,
     solchi doppi dei carri, terra scura e smossa dove stanno i cavalli, paglia, cenere ai fuochi, erba rimasta lungo il recinto, dietro le tende e a chiazze. Colori sempre spenti ---- */
  var TE={fango:k(0x5a4b3a), bruna:k(0x6b5c48), secca:k(0x7e725d), ocra:k(0x82735a), rossa:k(0x6c5a49), pista:k(0x95876a), orlo:k(0x5b4c3a), erbaA:k(0x5a5d40), erbaB:k(0x676643), erbaS:k(0x797153), stalla:k(0x443829), cenere:k(0x6c665b), brace:k(0x2c2722), paglia:k(0x9f9067), pagliaS:k(0x82755a)};      // vicini fra loro: coi colori più lontani, da vicino, il suolo era a macchie arancioni e verdi
  function morbida(L){ var o=[L[0]], i; for(i=0;i<L.length-1;i++){ var a=L[i], b=L[i+1]; if(i) o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]); if(i<L.length-2) o.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]); } o.push(L[L.length-1]); return o; }      // gli angoli di una linea spezzata tagliati a un quarto, i capi fermi
  /* le piste del campo: da porta a porta, e da quella verso ogni fuoco */
  function piste(D){
    if(D.piste) return D.piste; var L=[], tu=[];
    (D.vie.length===2?[D.vie[0].concat(D.vie[1].slice(0,-1).reverse())]:D.vie).forEach(function(q){ q=morbida(morbida(q)); L.push({L:q,w:.3}); tu=tu.concat(q); });
    var da=D.fuochi.map(function(f){ var m=1e9; tu.forEach(function(q){ m=Math.min(m,Math.hypot(q[0]-f[0],q[1]-f[1])); }); return [m,f]; }).sort(function(a,b){ return a[0]-b[0]; });      // dal più vicino alla pista al più lontano: ogni fuoco si lega al posto già battuto più vicino, la pista o un altro fuoco, e i sentieri si diramano (legati tutti alla pista facevano una raggiera)
    da.forEach(function(w,i){ var f=w[1], b=null, m=1e9, s=i*7.3%1>.5?1:-1, k=.1+.1*(i*.618%1); tu.forEach(function(q){ var d=Math.hypot(q[0]-f[0],q[1]-f[1]); if(d<m){ m=d; b=q; } }); if(!b||m>6) return; tu.push([f[0],f[1]]); if(m<.5) return;
      L.push({L:morbida(morbida([b,[b[0]+(f[0]-b[0])*.35+(f[1]-b[1])*k*s,b[1]+(f[1]-b[1])*.35-(f[0]-b[0])*k*s],[b[0]+(f[0]-b[0])*.72-(f[1]-b[1])*k*s*.5,b[1]+(f[1]-b[1])*.72+(f[0]-b[0])*k*s*.5],[f[0],f[1]]])),w:.17}); });
    return (D.piste=L); }
  function dSeg(x,z,a,b){ var dx=b[0]-a[0], dz=b[1]-a[1], t=((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1); t=t<0?0:t>1?1:t; dx=x-a[0]-dx*t; dz=z-a[1]-dz*t; return Math.sqrt(dx*dx+dz*dz); }
  function pittore(o,G,D,seme){
    var s=seme%53, q=RM.rumore, sf=RM.sfuma, segs=[], griglia={}, i;
    piste(D).forEach(function(p){ for(var i=0;i<p.L.length-1;i++) segs.push([p.L[i],p.L[i+1],p.w]); });
    D.ripari.forEach(function(r){ var x=r.x-Math.sin(r.ry)*(r.l*.5+.2), z=r.z-Math.cos(r.ry)*(r.l*.5+.2), k=Math.floor(x)+','+Math.floor(z); (griglia[k]=griglia[k]||[]).push([x,z]); });      // dietro ogni riparo l'erba resta
    function dietro(x,z){ var m=9, a, b, i, L; for(a=-1;a<=1;a++) for(b=-1;b<=1;b++){ L=griglia[(Math.floor(x)+a)+','+(Math.floor(z)+b)]; if(L) for(i=0;i<L.length;i++) m=Math.min(m,Math.hypot(x-L[i][0],z-L[i][1])); } return m; }
    var f=function(x,z){
      var n1=q(x*.55+s,z*.55), n2=q(x*1.25,z*1.25+s), n3=q(x*2.7+s,z*2.7-s), wx=(n2-.5)*.9, wz=(n3-.5)*.6, t=q((x+wx)*1.05+s*2,(z+wz)*1.05)*.65+n1*.35, c, i, e, dp=9, dw=0, d, v;
      c=t<.5?fra(TE.fango,TE.bruna,sf(.24,.44,t)):fra(fra(TE.bruna,TE.ocra,sf(.46,.6,t)),TE.secca,sf(.62,.76,t));
      if(n1>.58) c=fra(c,TE.rossa,sf(.58,.74,n1)*.5); c=fra(c,TE.bruna,.45);
      for(i=0;i<segs.length;i++){ d=dSeg(x+wx*.16,z+wz*.16,segs[i][0],segs[i][1])-segs[i][2]; if(d<dp){ dp=d; dw=segs[i][2]; } }
      e=1-sf(.4,1.35,dGiro(G,x,z)+(n2-.5)*1.8+(n3-.5)*1.3);      // lungo il recinto
      e=Math.max(e,1-sf(.16,.46,dietro(x,z)+(n3-.5)*.4));
      v=q((x+wx)*1.15-s,(z+wz)*1.15+s); e=Math.max(e,sf(.6,.76,v+(n3-.5)*.22)*.85);      // chiazze coi bordi frastagliati
      e*=sf(.02,.3,dp);
      if(e>.01) c=fra(c,fra(n3>.5?TE.erbaB:TE.erbaA,TE.erbaS,sf(.55,.75,n1)),e*(.62+.3*n3));
      if(D.piazza){ d=Math.hypot(x-D.piazza[0],z-D.piazza[1])+(n2-.5)*.9; if(d<2.2) c=fra(c,TE.ocra,(1-sf(1.2,2.2,d))*.75); }
      for(i=0;i<D.cavalli.length;i++){ var h=D.cavalli[i], dx=x-h.x, dz=z-h.z; if(Math.abs(dx)>h.l/2+1||Math.abs(dz)>h.l/2+1) continue; var ca=Math.cos(h.ry), sa=Math.sin(h.ry); d=Math.hypot((dx*ca-dz*sa)/(h.l/2+.3),(dx*sa+dz*ca)/.46)+(n3-.5)*.7+(n2-.5)*.4; if(d<1.1) c=fra(c,TE.stalla,(1-sf(.75,1.1,d))*.92); }
      for(i=0;i<D.fuochi.length;i++){ d=Math.hypot(x-D.fuochi[i][0],z-D.fuochi[i][1]); if(d<.65){ d+=(n3-.5)*.3; c=fra(c,TE.cenere,(1-sf(.14,.4,d))*.75); if(d<.14) c=TE.brace; } }
      return per(c,.92+.16*q(x*1.9-s,z*1.9)); };
    return f; }
  /* le cose che il colore dei vertici non può disegnare con un orlo netto: la paglia, l'erba a ciuffi, le zolle (piste e solchi stanno nel velo trasparente: stradeLontane e solchi; le pozze, provate, sembravano lastre). Geometria posata sul fondo, a più di quattro millimetri (unità) l'uno dall'altro */
  function* decoraG(F,o,G,D,R,seme){
    var r=RM.casuale(seme*7+3), q=RM.rumore, y0=.0172, up=[0,1,0], L=piste(D), i, j, n=0;
    function P(x,z,h){ return [x,qs(x,z)+h,z]; }
    function ok(x,z){ return dentro(G,x,z)&&!(o.vieta&&o.vieta(x,z))&&!(o.sgombro&&o.sgombro(x,z)); }
    /* paglia a mucchietti: sotto i cavalli e davanti alle tende */
    function filo(x,z,c,l){ var a=r()*6.283, dx=Math.cos(a)*l, dz=Math.sin(a)*l, w=.008+.006*r(); F.tri(P(x-dx,z-dz,y0+.009),P(x+dz/l*w,z-dx/l*w,y0+.011),P(x+dx,z+dz,y0+.009+.008*r()),c,per(c,.9),c,up,up,up); }
    F.q=0;
    D.cavalli.forEach(function(h){ var ca=Math.cos(h.ry), sa=Math.sin(h.ry), k; for(k=0;k<(TEL?9:44);k++){ var lx=(r()-.5)*(h.l+.5), lz=(r()-.5)*.7, x=h.x+lx*ca+lz*sa, z=h.z-lx*sa+lz*ca; if(ok(x,z)) filo(x,z,per(r()<.3?TE.pagliaS:TE.paglia,.8+.4*r()),.045+.04*r()); } });
    yield 0;
    for(i=0;i<D.ripari.length;i+=TEL?5:2){ var s=D.ripari[i]; if(r()<.45) continue; var fx=s.x+Math.sin(s.ry)*(s.l*.5+.1), fz=s.z+Math.cos(s.ry)*(s.l*.5+.1); for(j=0;j<(TEL?2:4);j++){ var x=fx+(r()-.5)*.26, z=fz+(r()-.5)*.26; if(ok(x,z)) filo(x,z,per(TE.paglia,.75+.35*r()),.035+.03*r()); } if(!(i%10)) yield 0; }
    /* zolle dove pestano i cavalli */
    F.q=TERRA_Q; D.cavalli.forEach(function(h){ var ca=Math.cos(h.ry), sa=Math.sin(h.ry), k; for(k=0;k<(TEL?3:14);k++){ var lx=(r()-.5)*(h.l+.4), lz=(r()<.5?-1:1)*(.16+.24*r()), x=h.x+lx*ca+lz*sa, z=h.z-lx*sa+lz*ca, w=.02+.025*r(), c=per(TE.stalla,.7+.6*r()); if(!ok(x,z)) continue; var a0=P(x-w,z,y0), a1=P(x+w,z+w*.4,y0), a2=P(x,z-w,y0), t=P(x+w*.2,z-w*.1,y0+.022); F.tri(a0,a1,t,c).tri(a1,a2,t,per(c,.75)).tri(a2,a0,t,per(c,1.2)); } }); F.q=0;
  }
  /* i ciuffi d'erba in piedi: lungo il recinto e dietro le tende. Si disegnano solo da vicino */
  function* ciuffiG(F,o,G,D,seme){
    var r=RM.casuale(seme*11+5), q=RM.rumore, i, j, up=[0,1,0], fatti=0, quanti=TEL?70:330;
    function ciuffo(x,z){ var y=qs(x,z)+.012, k, c=per(r()<.3?TE.erbaS:r()<.5?TE.erbaA:TE.erbaB,.95+.25*r()); for(k=0;k<3;k++){ var a=r()*6.283, w=.005+.005*r(), h=.018+.024*r(), dx=Math.cos(a)*w, dz=Math.sin(a)*w, ox=(r()-.5)*.07, oz=(r()-.5)*.07, c0=per(c,.9), c1=per(c,1.25); [1,-1].forEach(function(s){ var X=x+ox-Math.sin(a)*.0012*s, Z=z+oz+Math.cos(a)*.0012*s; F.tri([X-dx*s,y,Z-dz*s],[X+dx*s,y,Z+dz*s],[X+dz*1.6,y+h,Z-dx*1.6],c0,c0,c1,up,up,up); }); } }
    var bb=[1e9,1e9,-1e9,-1e9]; G.forEach(function(p){ bb=[Math.min(bb[0],p[0]),Math.min(bb[1],p[1]),Math.max(bb[2],p[0]),Math.max(bb[3],p[1])]; });
    for(i=0;i<3000&&fatti<quanti;i++){ var x=bb[0]+(bb[2]-bb[0])*r(), z=bb[1]+(bb[3]-bb[1])*r(); if(!dentro(G,x,z)) continue; var d=dGiro(G,x,z); if(d<(o.trincea?.82:.2)) continue; if(d>1.7&&q(x*.9+seme,z*.9)<.66) continue; if(o.vieta&&o.vieta(x,z)) continue; ciuffo(x,z); fatti++; if(!(fatti%30)) yield 0; }
    for(i=0;i<D.ripari.length;i+=TEL?4:2){ var s=D.ripari[i], x1=s.x-Math.sin(s.ry)*(s.l*.5+.08), z1=s.z-Math.cos(s.ry)*(s.l*.5+.08); if(dentro(G,x1,z1)) ciuffo(x1+(r()-.5)*.14,z1+(r()-.5)*.14); if(!(i%16)) yield 0; }
  }
  function sentiero(T,L,w,sfuma,seme,pa,to,fo,no,dritto){      // pa: il passo; to: la tinta; fo: quanto si vede; no: dove non va      // un sentiero battuto lungo una spezzata: scuro al centro, sfumato ai lati e, se chiesto, in fondo
    var P=[], i, j, l=0, S0=[0]; for(i=1;i<L.length;i++){ l+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]); S0.push(l); }
    pa=pa||(TEL?3:1.7); to=to||.85; fo=fo||1; var n=Math.max(3,Math.round(l/pa)); for(j=0,i=0;j<=n;j++){ var s=l*j/n; while(i<L.length-2&&S0[i+1]<s) i++; var t=(s-S0[i])/((S0[i+1]-S0[i])||1), dx=L[i+1][0]-L[i][0], dz=L[i+1][1]-L[i][1], d=Math.hypot(dx,dz)||1, o=dritto?0:.35*Math.sin(s*.55+seme)*Math.min(1,s/2,(l-s)/2); P.push([L[i][0]+dx*t-dz/d*o,L[i][1]+dz*t+dx/d*o,-dz/d,dx/d,s]); }
    for(j=0;j<n;j++){ var a=P[j], b=P[j+1]; function v(p,k,al){ var x=p[0]+p[2]*k*w, z=p[1]+p[3]*k*w, f=(sfuma===2?Math.min(1,p[4]/.8)*Math.min(1,(l-p[4])/.8):sfuma?1-RM.sfuma(l*.45,l,p[4]):1), r=RM.rumore(x*.9,z*.9+seme), c=fra(K.terraC,K.terra,r); return [[x,qs(x,z)+.016,z],[c[0]*to,c[1]*to,c[2]*to,no&&no(x,z)?0:al*f*fo*(.75+.4*r)]]; }
      [[-1,0,-.35,.85],[-.35,.85,.35,.85],[.35,.85,1,0]].forEach(function(q){ var A=v(a,q[0],q[1]), B=v(b,q[0],q[1]), C=v(b,q[2],q[3]), E=v(a,q[2],q[3]); T.tri(A[0],B[0],C[0],A[1],B[1],C[1]).tri(A[0],C[0],E[0],A[1],C[1],E[1]); }); } }
  function interno(T,o,D,r,seme,solo){      // da vicino: le piste battute dalle porte al mezzo, quelle verso i fuochi, la terra bruciata attorno ai fuochi, la paglia sotto i cavalli. IPOTESI: nessuna fonte dice com'era il suolo
    var no=o.sgombro||null, pa=TEL?2:1; if(!solo) piste(D).forEach(function(p,i){ if(p.w>=.25) sentiero(T,p.L,.3,false,seme+i,pa,1.12,.9,no,true); else sentiero(T,p.L,.15,2,seme+i*2,pa*.7,1.1,.7,no,true); }); if(D.piazza&&!solo) T.macchia(D.piazza[0],D.piazza[1],1.5,1.2,o.re[2],.6,10,.016,per(K.terraC,1.12),r);
    D.fuochi.forEach(function(f){ T.macchia(f[0],f[1],.34,.3,f[0],.55,8,.018,K.terraC,r).macchia(f[0],f[1],.15,.13,f[1],.85,7,.02,K.cenere,r); });
    D.cavalli.forEach(function(f){ T.macchia(f.x,f.z,f.l/2+.22,.33,f.ry,.6,10,.017,K.fieno,r); }); D.carri.forEach(function(c){ T.macchia(c[0]+.05,c[1]+.02,.15,.24,c[2],.55,6,.02); }); }
  function ombreRipari(T,D,lunga,forza){      // l'ombra del sole (viene da ovest) accanto a ogni riparo: la mappa delle ombre, per cose alte due metri, qui non basta
    D.ripari.forEach(function(s){ var c=Math.cos(s.ry), d=Math.sin(s.ry), L=s.h*(lunga||1.15), rd=s.t===3?.35:.5, P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(q){ var lx=q[0]*s.w*rd, lz=q[1]*s.l*rd; return [s.x+lx*c+lz*d,s.z-lx*d+lz*c]; }), al=[.02,.016,.012,forza||.55], o=[.02,.016,.012,0];
      function p(q,e){ var x=q[0]+e*.963*L, z=q[1]+e*.27*L; return [x,qs(x,z)+.02,z]; }
      P.sort(function(a,b){ return (-a[0]*.27+a[1]*.963)-(-b[0]*.27+b[1]*.963); }); var A=P[0], B=P[3];
      T.tri(p(A,0),p([(A[0]+B[0])/2,(A[1]+B[1])/2],1.25),p(B,0),al,o,al); }); }

  /* ---- un campo per una scena che ha la sua maglia (410 e 472): tutto nel Costruttore B, senza trincea, nessun disegno in più ---- */
  function campo(B,o,T){      // T: il suolo consumato e le ombre, che js/scene-tappe.js mette nella maglia della terra smossa delle tombe (già disegnata in quegli anni)
    var r=RM.casuale(o.seme), F=new M(), G, R, D; o.trincea=false; o.piega=o.piega||.4; RIVA=cercaRiva(o.x,o.z,16); G=giro(o,r); R=archi(G,o.porte,o.luce||.5); D=disponi(o,G,R,r);
    if(T&&RM.suoloTri){ o.fitto=(TEL?1.8:1.1)*(RIVA?.6:1); o.fascia=2.6; o.tono=1.02; consumato(T,o,G,D,o.seme%89,pittore(o,G,D,o.seme%89)); interno(T,o,D,RM.casuale(o.seme+3),o.seme%31); ombreRipari(T,D,1.75,.62); solchi(T,o,G,D); scorri(decoraG(F,o,G,D,R,o.seme)); }
    genteCampo(F,o,D,RM.casuale(o.seme+13));
    var g=TEL?0:1; R.archi.forEach(function(A){ staccionata(F,A,r,o.ferma||o.vieta); }); D.ripari.forEach(function(s){ riparo(F,s,g); }); D.carri.forEach(function(c){ carro(F,c[0],c[1],c[2],g,r); }); corde(F,D); if(g) minuto(F,D,r).forEach(function(q){ q[2](); });
    var cav=[]; cavLegati(D,function(x,z,ry,m){ cav.push([x,z,ry,m]); }); D.fuori.forEach(function(q){ cav.push(q); });
    cav.forEach(function(q){ if(TEL||!RM.cavalloLeggero) cavalloLontano(F,q[0],q[1],q[2],MANTI[q[3]]); });
    var i, n=F.p.length/3; for(i=0;i<F.p.length;i++){ B.pos.push(F.p[i]); B.nor.push(F.n[i]); B.col.push(Math.min(.8,F.c[i]*1.15+.004)); } for(i=0;i<n;i++){ B.tip.push(F.t[i]); B.fil.push(0); }      // un poco più chiari: nel 537 il sole è velato, qui no
    if(!TEL&&RM.cavalloLeggero) cav.forEach(function(q){ var c=MANTI[q[3]]; B.dentro(q[0],qs(q[0],q[1]),q[1],q[2],function(B){ RM.cavalloLeggero(B,new THREE.Color(c[0],c[1],c[2])); }); });
    RIVA=null; return {triangoli:n/3, D:D}; }

  return {M:M,S:S,K:K,k:k,per:per,fra:fra,qs:qs,TEL:TEL,FO:FO,MANTI:MANTI,posto:posto,giro:giro,archi:archi,dentro:dentro,dGiro:dGiro,altoTerra:altoTerra,terrapieno:terrapieno,pali:pali,omino:omino,disponi:disponi,riparo:riparo,reTenda:reTenda,carro:carro,
    cavalloLontano:cavalloLontano,cavalloMinimo:cavalloMinimo,cavLegati:cavLegati,corde:corde,minuto:minuto,consumato:consumato,consumatoG:consumatoG,fondoG:fondoG,decoraG:decoraG,ciuffiG:ciuffiG,pittore:pittore, smorza:smorza, stradeLontane:stradeLontane,solchi:solchi,piste:piste,sentiero:sentiero,interno:interno,ombreRipari:ombreRipari,
    seduto:seduto,portatore:portatore,TUN:TUN,campo:campo}; })();

/* I sette campi del 537. Posti e misure: la consegna del 31 dicembre 2026 (fonti/campi-goti-537.md, § 6.3 e § 11.1). Il punto è ipotesi. Tre campi stanno un poco più in là perché al loro posto il modello ha delle case,
   che non si toccano: il 2 da (5; -220) a (15; -228), 128 m; il 4 da (255; -122) a (252,5; -122,5), 25 m, e girato di 52 gradi; il 5 da (268; -52) a (271; -57,5), 63 m.
   giro: il bordo esterno del fosso, in unità, attorno a x, z (il campo 2: raggi ogni dieci gradi, un ovale irregolare che rientra davanti a due case). porte: verso dove guardano. */
var CAMPI=[
  {n:'Flaminia', x:-68, z:-250, ry:-.23, giro:[[-3.5,10],[12,9.2],[13,-9.5],[-13.5,-10]], porte:[[-98,-262],[-52,-276]], dietro:1, ripari:170, file:4, perFila:9, carri:7, piega:.9, seme:53701, pascolo:[-50,-272,11]},      // trapezio, a est della via Flaminia: il bordo sta a circa 130 m dalla via e a 195 dalle mura
  {n:'Villa Borghese', x:15, z:-228, ry:0, giro:[13.9,14,14.6,15,15,15,15,15,15,15,15,15,14.3,13,10.9,8.2,8.2,8.2,8.2,8.3,8.7,11,12.5,13.1,12.7,11.6,10.5,10.5,10.5,10.5,11.3,12.7,13.6,13.9,13.9,13.9].map(function(r,i){ return [r*Math.cos(i*Math.PI/18),r*Math.sin(i*Math.PI/18)]; }), tondo:1, porte:[[8,-196],[4,-262]], dietro:1, ripari:215, file:4, perFila:11, carri:9, piega:1.5, seme:53702, re:[2.6,-1.2,2.79], pascolo:[36,-246,9]},      // il re qui: ipotesi di Parker
  {n:'Nomentana', x:173, z:-250, ry:.74, giro:[[-14,9],[13,10],[14,-8.5],[-12.5,-10]], porte:[[196,-228],[152,-276]], dietro:1, ripari:165, file:5, perFila:8, carri:6, piega:-.8, seme:53703, pascolo:[196,-262,10]},      // rettangolo storto lungo la via
  {n:'Tiburtina, a nord', x:252.5, z:-122.5, ry:.29, giro:[[-10.5,9],[12,7],[10.5,-9],[-12,-6.5]], porte:[[279,-108],[226,-122]], dietro:1, ripari:125, file:3, perFila:10, carri:6, piega:1.1, seme:53704},      // quadrilatero irregolare
  {n:'Tiburtina, a sud', x:271, z:-57.5, ry:-1.62, giro:[[-12,8.6],[11.6,9],[12,-8.7],[-11.5,-9]], tondo:4, porte:[[258,-84],[300,-60]], dietro:1, ripari:130, file:4, perFila:7, carri:8, piega:-1.2, seme:53705, pascolo:[292,-64,9]},      // quasi quadrato, angoli tondi
  {n:'Prenestina', x:324, z:-3, ry:-1.40, giro:[[-12,9],[12,9],[12,-9],[-12,-9]], tondo:3, smusso:.14, porte:[[321,22],[330,-30]], dietro:1, ripari:122, file:3, perFila:9, carri:5, piega:.5, seme:53706},      // rettangolo
  {n:'Campo di Nerone', x:-215, z:-183, ry:.73, giro:[[-17,13],[17,13],[17,-13],[-17,-13]], tondo:3, smusso:.13, mosso:.08, porte:[[-184,-148],[-238,-226]], dietro:1, ripari:235, file:6, perFila:12, carri:10, piega:.35, seme:53707, pascolo:[-246,-200,14]}];      // il più regolare e il più grande: lo teneva Marcia (V 19, 12)
/* La fila dei numeri a caso di questo modulo: i campi di prima ne pescavano tanti così (sette griglie di nove per sette tende). Si pescano ancora, a vuoto, perché i fumi degli altri eventi, che pescano dopo,
   restino identici; i campi nuovi hanno ognuno una fila sua (seme) */
(function(){ for(var q=0;q<7*63;q++){ if(rnd()<.22) continue; for(var j=0;j<5;j++) rnd(); } })();

var campi=(function(){
  var A=RM.accampamenti, TEL=A.TEL, M=A.M, stato=null, it=null, matS=null, matT=null, vicino=-1, gUom=null, gCav=null, MENO=window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches, qOra=0, evita=[], O3=new THREE.Object3D();
  var VICINO=TEL?68:76, FINE=TEL?0:13, PALI=TEL?11:14, PERSONE=TEL?6:11, CAPA=TEL?23000:160000, CAPT=TEL?4800:12000, N_A=TEL?2:5, N_M=TEL?1:5, N_C=TEL?2:7;      // da quante unità un campo diventa «il campo vicino»; dentro di lui, fino a quante si vedono i ripari fini, i pali fitti, le persone e i cavalli veri; vertici riservati; quante persone e cavalli veri al più
  var TUNICHE=[0x8b8274,0x6f5b45,0xa39477,0x5c5a4c,0x7a5140,0x5c6060,0x94825f,0x4e453b].map(function(h){ return RM.col(h); });      // le stoffe: ipotesi, colori spenti

  /* le case attorno a un campo: né suolo consumato né cavalli ci vanno sopra (nessuna casa si tocca) */
  function vietaDi(o){ var L=(RM.isolati||[]).filter(function(b){ return Math.hypot(b.x-o.x,b.z-o.z)<44; }); return function(x,z){ for(var i=0;i<L.length;i++){ var b=L[i], c=Math.cos(b.ry), s=Math.sin(b.ry), dx=x-b.x, dz=z-b.z; if(Math.abs(dx*c-dz*s)<b.w/2+.3 && Math.abs(dx*s+dz*c)<b.d/2+.3) return true; } return false; }; }
  /* il sentiero da una porta: alla via più vicina se è a meno di trecento metri e nessuna casa sta in mezzo, se no verso dove guarda la porta, e si perde nell'erba */
  function strada(p){ var b=null, m=1e9; (RM.STRADE||[]).forEach(function(L){ for(var i=0;i<L.length-1;i++){ var a=L[i], c=L[i+1], dx=c[0]-a[0], dz=c[1]-a[1], t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.z-a[1])*dz)/(dx*dx+dz*dz||1))), x=a[0]+dx*t, z=a[1]+dz*t, d=Math.hypot(x-p.x,z-p.z); if(d<m){ m=d; b=[x,z]; } } }); return m<30?b:null; }
  function sentieri(o,R){ return R.porte.map(function(p,i){ var q=o.porte.slice().sort(function(a,b){ return Math.hypot(a[0]-p.x,a[1]-p.z)-Math.hypot(b[0]-p.x,b[1]-p.z); })[0], v=[-p.u[0],-p.u[1]], a=[p.x+p.u[0]*.9,p.z+p.u[1]*.9], b=[p.x+v[0]*1.2,p.z+v[1]*1.2], s=strada(p), f, via=!!s, k, w;
      f=(s&&((s[0]-p.x)*v[0]+(s[1]-p.z)*v[1])>0)?s:(via=false,[p.x+(q[0]-p.x)*.8,p.z+(q[1]-p.z)*.8]);
      for(k=0;k<15;k++){ w=(k%2?1:-1)*Math.ceil(k/2)*1.6; var dx=f[0]-b[0], dz=f[1]-b[1], l=Math.hypot(dx,dz)||1, m=[(b[0]+f[0])/2-dz/l*w,(b[1]+f[1])/2+dx/l*w], ok=true, t; for(t=0;t<=1&&ok;t+=.04){ var x=t<.5?b[0]+(m[0]-b[0])*t*2:m[0]+(f[0]-m[0])*(t*2-1), z=t<.5?b[1]+(m[1]-b[1])*t*2:m[1]+(f[1]-m[1])*(t*2-1); if(o.vieta(x,z)) ok=false; } if(ok) return {L:[a,b,m,f],sfuma:!via}; }
      return {L:[a,b,[p.x+v[0]*3,p.z+v[1]*3]],sfuma:true}; }); }

  /* costruisce tutto, un pezzo per volta (function*: nel viaggio fra due tappe cede il passo a ogni fotogramma) */
  function* fai(){
    var F=new M(), T=new A.S(), P=[], i, o, r, G, R, D, c;
    for(i=0;i<CAMPI.length;i++){ o=CAMPI[i]; o.trincea=true; o.vieta=vietaDi(o); r=RM.casuale(o.seme); G=A.giro(o,r); R=A.archi(G,o.porte,.5); D=A.disponi(o,G,R,r); D.fuochi.push([o.x,o.z,3]);
      c={o:o,G:G,R:R,D:D,c0:F.p.length/3}; A.reTenda(F,o,D); c.c1=F.p.length/3;
      c.cose=[]; var cosa=function(tipo,x,z,fn,q){ var a=F.p.length/3; fn(); c.cose.push({t:tipo,x:x,z:z,a:a,b:F.p.length/3,q:q}); };
      R.archi.forEach(function(a){ for(var i=0;i<a.length-1;i++) cosa('terra',(a[i].x+a[i+1].x)/2,(a[i].z+a[i+1].z)/2,function(){ A.terrapieno(F,a,o.seme%97,i,0); },[a,i]); }); yield;
      R.archi.forEach(function(a){ for(var s=0;s<a.lungo;s+=2.5){ var p=a.at(s+1.25); cosa('pali',p.x,p.z,function(){ A.pali(F,a,o.seme%97,0,r,s,s+2.5); },[a,s]); } }); D.ripari.forEach(function(s){ cosa('riparo',s.x,s.z,function(){ A.riparo(F,s,0); },s); });
      D.carri.forEach(function(q){ cosa('carro',q[0],q[1],function(){ A.carro(F,q[0],q[1],q[2],0,RM.casuale((q[0]*100)|0)); },q); }); A.cavLegati(D,function(x,z,ry,m,v){ cosa('cavallo',x,z,function(){ A.cavalloMinimo(F,x,z,ry,A.MANTI[m]); },[x,z,ry,m,v]); });
      D.fuori.forEach(function(q){ cosa('cavallo',q[0],q[1],function(){ A.cavalloMinimo(F,q[0],q[1],q[2],A.MANTI[q[3]]); },q); }); c.l1=F.p.length/3; yield;
      c.t0=T.p.length/3; yield* A.consumatoG(T,o,G,D,o.seme%89,A.smorza(A.pittore(o,G,D,o.seme%89))); A.stradeLontane(T,o,G,D); c.t1=T.p.length/3; yield; sentieri(o,R).forEach(function(s,j){ A.sentiero(T,s.L,.34,s.sfuma,j*3+i); }); A.ombreRipari(T,D); P.push(c); yield; }
    /* la maglia: i vertici di tutti i campi, poi il tratto riservato alla parte vicina */
    var nv=F.p.length/3, nt=T.p.length/3, g=new THREE.BufferGeometry(), t=new THREE.BufferGeometry();
    function att(a,cap,w){ var f=new Float32Array(cap*w); f.set(a); return new THREE.BufferAttribute(f,w); }
    g.setAttribute('position',att(F.p,nv+CAPA,3)); g.setAttribute('normal',att(F.n,nv+CAPA,3)); g.setAttribute('color',att(F.c,nv+CAPA,3)); g.setAttribute('tipo',att(F.t,nv+CAPA,1)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(nv+CAPA),1));
    var no=new Float32Array((nt+CAPT)*3); for(i=1;i<no.length;i+=3) no[i]=1;
    t.setAttribute('position',att(T.p,nt+CAPT,3)); t.setAttribute('normal',new THREE.BufferAttribute(no,3)); t.setAttribute('color',att(T.c,nt+CAPT,4)); t.setDrawRange(0,nt);
    g.userData.viva=t.userData.viva=true;      // si riscrivono a pagina aperta: RM.vertici (js/base.js) le lascia stare
    g.boundingSphere=t.boundingSphere=new THREE.Sphere(new THREE.Vector3(50,4,-140),330);
    matS=matS||RM.matPietra(); matT=matT||new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-.25,polygonOffsetUnits:-2});
    var m=new THREE.Mesh(g,matS), s=new THREE.Mesh(t,matT); m.castShadow=m.receiveShadow=true; s.receiveShadow=true; s.renderOrder=.6; m.name='campi dei Goti'; s.name='suolo dei campi'; s.userData.noZona=true; m.raycast=s.raycast=function(){}; m.visible=s.visible=false;
    RM.scene.add(m); RM.scene.add(s); stato={P:P,m:m,s:s,nv:nv,nt:nt,nVic:0,nudo:-1,alfe:[],uomini:null,cose:[],veri:{a:[],m:[],cavallo:[]},cam:[0,0,0]}; vicino=-1; indice(); return true;
  }
  /* Quali triangoli si disegnano. Dei campi lontani tutto, com'è. Del campo vicino ogni cosa (un tratto di pali, un riparo, un carro, un uomo, un cavallo) ha una forma semplice (a-b) e, nel tratto riservato, una fine (c-d):
     si sceglie con la distanza dalla camera. I pochi uomini e cavalli più vicini si tolgono di qui e si disegnano a istanze */
  /* vicino a un campo il velo di terra, dentro il recinto, lascia il posto al fondo pieno (RM.accampamenti.fondo): i due stanno a tre centimetri e mezzo, e oltre una certa distanza la profondità non li distingueva più (si vedeva una riga netta) */
  function velo(j){ if(stato.nudo===j) return; var C=stato.s.geometry.attributes.color, a=C.array, i, c, p=stato.s.geometry.attributes.position.array, da=1e9, fi=0; function su(k){ da=Math.min(da,k.t0*4); fi=Math.max(fi,k.t1*4); }
    if(stato.nudo>=0){ c=stato.P[stato.nudo]; stato.alfe.forEach(function(q){ a[q[0]]=q[1]; }); su(c); } stato.alfe=[]; stato.nudo=j;
    if(j>=0){ c=stato.P[j]; if(!c.sotto){ var g=sottoG(c); while(!g.next().done){} } c.sotto.forEach(function(i){ stato.alfe.push([i*4+3,a[i*4+3]]); a[i*4+3]=0; }); su(c); }
    aggiorna(C,da,fi-da); }
  function aggiorna(q,da,n){ var u=q.updateRange; if(u.count>0){ var f=Math.max(u.offset+u.count,da+n); da=Math.min(da,u.offset); n=f-da; } u.offset=da; u.count=n; q.needsUpdate=true; }      // due scritture nello stesso fotogramma: si manda alla scheda il tratto che le contiene tutte e due
  function indice(){ var I=stato.m.geometry.index, a=I.array, n=0, C=RM.camera.position, cv=stato.P[vicino]; if(!cv||stato.nVic) velo(cv&&Math.hypot(C.x-cv.o.x,C.y-A.qs(cv.o.x,cv.o.z),C.z-cv.o.z)<90?vicino:-1); var lim=stato.nv+CAPA; function tratto(q,z){ for(z=Math.min(z,lim);q<z;q++) a[n++]=q; }
    stato.P.forEach(function(c,j){ if(j!==vicino){ tratto(c.c0,c.l1); return; } tratto(c.c0,c.c1);
      var L=c.cose.concat(stato.cose), V={a:[],m:[],cavallo:[]}, y=C.y-A.qs(c.o.x,c.o.z);
      L.forEach(function(q){ q.d=Math.hypot(q.x-C.x,q.z-C.z,y); q.via=false; if(q.t==='cavallo'||q.t==='a'||q.t==='m'){ if(q.d<PERSONE||q.sempre) V[q.t].push(q); } });
      [['a',N_A,0],['m',N_M,1],['cavallo',N_C,2]].forEach(function(k){ var G=k[2]===2?stato.cav:stato.uomini&&stato.uomini[k[2]], E=V[k[0]]; if(!G) return; E.sort(function(p,q){ return (q.sempre?1:0)-(p.sempre?1:0)||p.d-q.d; }); E=E.slice(0,k[1]); E.forEach(function(q){ q.via=true; }); stato.veri[k[0]]=E; metti(G,E.map(function(q){ return q.q; }),k[2]===2); G.visible=!!(E.length&&qOra>.97); });
      var pal=!TEL&&y>5?24:PALI;      // dall'alto, dove si vede il recinto e non la gente, i pali interi arrivano più lontano
      L.forEach(function(q){ if(q.via) return; if(q.t==='ciuffi'){ if(q.d<34) tratto(q.a,q.b); return; } var fine=q.d2!=null&&q.d<(q.t==='pali'?pal:q.t==='cavallo'?99:q.t==='terra'?12:q.t==='capo'?9:q.t==='minuto'?Math.min(FINE,7):FINE); if(fine) tratto(q.c2,q.d2); else if(q.m2) tratto(q.m1,q.m2); else tratto(q.a,q.b); }); });
    stato.m.geometry.setDrawRange(0,n); I.updateRange.offset=0; I.updateRange.count=n; I.needsUpdate=true; stato.cam=[C.x,C.y,C.z]; }

  /* ---- gli uomini: il corpo dei passanti (RM.figureVive, js/vita.js), vestito secondo la Ricerca 36-2: capelli lunghi fin sopra le orecchie con la frangia, baffi senza barba (medaglione di Teodorico, moneta di
     Teodato: sono re, per gli altri è confronto), tunica corta, calzoni con le fasce al polpaccio (i due vinti del piatto di Isola Rizza), mantello fermato sulla spalla destra. I colori sono ipotesi ---- */
  var CAPEL=[RM.col(0x3e2a1c),RM.col(0x6a4d30)], CALZ=RM.col(0x5b5146), FASCIA=RM.col(0x8d7f68), LEGN=RM.col(0x6e5539), FER=RM.col(0x7f8285), ORO=RM.col(0x9c7a3a), CUO=RM.col(0x5d4430);
  function mantello(corto){      // un telo sulle spalle: chiuso a destra, copre la sinistra e la schiena; il braccio destro resta libero
    var Y=corto?[[1.475,.06],[1.415,.165],[1.3,.208],[1.1,.212],[.88,.226]]:[[1.475,.06],[1.415,.165],[1.3,.208],[1.08,.215],[.84,.232],[.62,.25]], N=TEL?6:9, p=[], j, i;
    function v(j,i){ var y=Y[j][0], R=Y[j][1], w=j/(Y.length-1), a0=-1.02+.35*w, a1=4.35-.2*w, t=i/N, fi=a0+(a1-a0)*t, pi=1+.05*w*(i%2?1:-1), su=Math.max(0,1-Math.abs(t-.12)*7)*.16*w; return [Math.sin(fi)*R*pi,y+su,Math.cos(fi)*R*pi*.84]; }
    for(j=0;j<Y.length-1;j++) for(i=0;i<N;i++){ var a=v(j,i), b=v(j+1,i), c=v(j+1,i+1), d=v(j,i+1); p.push.apply(p,a.concat(b,c,a,c,d)); }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.computeVertexNormals(); return g; }
  function capelli(){ var a=new THREE.CylinderGeometry(.086,.098,.155,TEL?6:10,1,true,.95,4.38).scale(.98,1,1.1).translate(0,1.578,-.002), b=new THREE.CylinderGeometry(.08,.089,.05,TEL?4:6,1,true,-.98,1.96).scale(.98,1,1.1).translate(0,1.664,.006); return [a,b]; }      // la zazzera attorno al capo, aperta sul viso, e la frangia
  function goto_(tipo,n){      // tipo: 'lancia' (scudo, lancia, mantello), 'mani' (senza armi), 'arco', 'capo' (elmo a spicchi, corazza), 'sella'
    var v={orlo:tipo==='sella'?.8:.57, maniche:'lunghe', cintura:tipo!=='sella'}, k=tipo==='mani'||tipo==='arco'?1:0, E=[], ch=CAPEL[k], hc=capelli(), sella=tipo==='sella'; if(sella) v.seduto=true;
    if(tipo==='lancia'||tipo==='capo') v.scudo={r:.42,col:CUO}; if(tipo==='lancia'||tipo==='capo') v.lancia=true; if(tipo==='capo') v.corazza=RM.col(0x74777a);
    if(tipo==='capo'){ E.push([new THREE.SphereGeometry(.1,10,5,0,Math.PI*2,0,Math.PI*.5).scale(.97,1.28,1.12).translate(0,1.622,0),FER,0]); for(var i=0;i<3;i++) E.push([new THREE.TorusGeometry(.1,.0075,3,10,Math.PI).scale(1,1.3,1).rotateY(i*1.047).translate(0,1.622,0).scale(1,1,1.1),ORO,0]);
      E.push([new THREE.CylinderGeometry(.101,.103,.028,10,1,true).scale(.98,1,1.12).translate(0,1.625,0),ORO,0],[new THREE.SphereGeometry(.012,5,3).translate(0,1.755,0),ORO,0]); [-1,1].forEach(function(s){ E.push([new THREE.BoxGeometry(.012,.085,.055).translate(s*.082,1.572,.03),FER,0]); }); }
    else hc.forEach(function(g){ E.push([g,ch,0]); });
    E.push([new THREE.BoxGeometry(.058,.013,.016).translate(0,1.5525,.0945),ch,0]);      // i baffi, senza barba
    if(tipo==='lancia'||tipo==='capo') E.push([mantello(false),MANT,0],[new THREE.OctahedronGeometry(.02,0).translate(-.13,1.4,.105),ORO,0]);      // la fibula sulla spalla destra
    if(sella){ E.push([mantello(true),MANT,0],[new THREE.CylinderGeometry(.013,.013,2.6,4).rotateX(.12).translate(-.24,1.35,.2),LEGN,0],[new THREE.ConeGeometry(.028,.2,4).rotateX(.12).translate(-.24,2.72,.365),FER,0]); }
    if(tipo==='sella'||tipo==='mani') E.push([new THREE.BoxGeometry(.028,.72,.012).rotateX(sella?.9:.35).translate(sella?.17:.2,sella?.92:.72,sella?-.12:-.07),CUO,0],[new THREE.BoxGeometry(.075,.02,.02).rotateX(sella?.9:.35).translate(sella?.17:.2,sella?1.16:1.07,sella?.17:.055),FER,0]);      // la spada, a sinistra
    if(tipo==='arco'){ var q=[[0,-.86],[.1,-.45],[.13,0],[.1,.45],[0,.86]], j; for(j=0;j<4;j++){ var a=q[j], b=q[j+1], dy=b[1]-a[1], dz=b[0]-a[0], l=Math.hypot(dy,dz); E.push([new THREE.CylinderGeometry(.011,.011,l,4,1,true).rotateX(Math.atan2(dz,dy)).translate(.23,.92+(a[1]+b[1])/2,.14+(a[0]+b[0])/2),RM.col(0x8a6238),0]); }      // l'arco semplice, lungo quanto un uomo (ipotesi: nessun arco goto conosciuto)
      E.push([new THREE.CylinderGeometry(.0025,.0025,1.72,3,1,true).translate(.23,.92,.14),LEGN,0],[new THREE.CylinderGeometry(.045,.035,.6,6).rotateZ(.25).translate(-.2,.78,-.06),CUO,0]); }      // la corda e la faretra alla cintura
    if(!sella) [-1,1].forEach(function(s){ E.push([new THREE.BoxGeometry(.066,.05,.2).translate(s*.092,.028,.045),CUO,s]); });      // le scarpe basse: una scatola (quelle dei passanti sono 112 triangoli)
    var g=leggera(RM.figureVive.geo(v,k?3:0,3,E,n)), p=g.attributes.position, c=g.attributes.color, f=g.attributes.fisso, i3, os=g.attributes.oscilla, h, sc;
    for(i3=0;i3<p.count;i3+=3){ var y=Math.max(p.getY(i3),p.getY(i3+1),p.getY(i3+2)), gamba=Math.abs(Math.abs(os.getX(i3))-1)<.01 && f.getX(i3)>1.5 && f.getX(i3)<2.5, fas=y<.0335&&!sella, r0=c.getX(i3)-MANT.r, mant=Math.abs(r0)<1e-5&&Math.abs(c.getY(i3)-MANT.g)<1e-5, cap=Math.abs(c.getX(i3)-ch.r)<1e-5&&Math.abs(c.getY(i3)-ch.g)<1e-5;
      for(h=i3;h<i3+3;h++){ if(gamba){ sc=fas?FASCIA:CALZ; c.setXYZ(h,sc.r,sc.g,sc.b); f.setX(h,1); } else if(mant){ c.setXYZ(h,.5,.43,.37); f.setX(h,0); } else if(cap) f.setX(h,3); else if(sella&&Math.abs(os.getX(h))>1.5&&f.getX(h)>1.5&&f.getX(h)<2.5&&y>.0885){ f.setX(h,0); c.setXYZ(h,.86,.81,.7); } } }      // i calzoni e la fascia al polpaccio; il mantello prende, più scuro, la tinta della tunica; a cavallo le maniche lunghe
    if(sella) for(h=0;h<p.count;h++){ var Y=p.getY(h), X=p.getX(h), Z=p.getZ(h); if(Y<.099&&(Z>.012||Y<.082)&&Math.abs(os.getX(h))<1.5){ var ap=Math.min(1,Math.max(0,(.095-Y)*70+Z*13)); p.setXYZ(h,X+(X<0?-1:1)*.019*ap,Y-.006*ap,Z-.009*ap); } }      // le gambe attorno al cavallo, come cavaliereVero in js/scene-tappe.js
    return g; }
  /* via le scarpe a cupola dei passanti: i triangoli bassi delle gambe che non sono pelle */
  function leggera(g){ var A=g.attributes, os=A.oscilla, p=A.position, f=A.fisso, n=p.count, T=[], i, j; for(i=0;i<n;i+=3){ var via=Math.abs(Math.abs(os.getX(i))-1)<.01 && f.getX(i)>3.5 && Math.max(p.getY(i),p.getY(i+1),p.getY(i+2))<.0068 && Math.abs(Math.abs(p.getX(i))-.009)<.0062 && !scatola(p,i); if(!via) T.push(i,i+1,i+2); }
    for(var nome in A){ var a=A[nome]; if(a.isInstancedBufferAttribute) continue; var w=a.itemSize, o=new Float32Array(T.length*w); for(i=0;i<T.length;i++) for(j=0;j<w;j++) o[i*w+j]=a.array[T[i]*w+j]; g.setAttribute(nome,new THREE.Float32BufferAttribute(o,w)); } return g; }
  function scatola(p,i){ for(var j=i;j<i+3;j++) if(Math.abs(p.getY(j)-.0003)>2e-4&&Math.abs(p.getY(j)-.0053)>2e-4) return false; return true; }      // la nostra: tutti i vertici a tre millimetri o a cinque centimetri da terra
  var MANT=new THREE.Color(.123,.077,.031);      // un segno per riconoscere il mantello nella figura finita, non un colore

  /* una figura ferma, scritta nella parte vicina: i capi, gli arcieri, chi è a cavallo (pochi e diversi: a istanze costerebbero un disegno per ognuno) */
  function posa(F,g,tinta,x,y,z,ry){ var p=g.attributes.position, n=g.attributes.normal, c=g.attributes.color, f=g.attributes.fisso, I=g.index?g.index.array:null, N=I?I.length:p.count, ca=Math.cos(ry), sa=Math.sin(ry), j, i, w;
    for(j=0;j<N;j++){ i=I?I[j]:j; var X=p.getX(i), Z=p.getZ(i), nx=n.getX(i), nz=n.getZ(i); F.t.push(0); F.p.push(x+X*ca+Z*sa,y+p.getY(i),z-X*sa+Z*ca); F.n.push(nx*ca+nz*sa,n.getY(i),-nx*sa+nz*ca); w=f&&f.getX(i)>.5?null:tinta; F.c.push(c.getX(i)*(w?w[0]:1),c.getY(i)*(w?w[1]:1),c.getZ(i)*(w?w[2]:1)); } }
  /* La parte vicina di un campo si costruisce a fette (31 dicembre 2026, giro 3: prima era un colpo solo di 33-71 ms al computer). Finché non è pronta si vede la parte lontana; la scrittura nella scheda è divisa anch'essa,
     un tratto per fotogramma, e solo mentre nessun indice guarda quel tratto. «yield 0»: si può continuare se c'è tempo; «yield 1»: per questo fotogramma basta. Se la camera va altrove il lavoro si butta */
  var lav=null, lavJ=-1, PEZZO=TEL?6000:14000;
  function* sottoG(c){ var p=stato.s.geometry.attributes.position.array, L=[], i; for(i=c.t0;i<c.t1;i++){ if(A.dentro(c.G,p[i*3],p[i*3+2])) L.push(i); if(!((i-c.t0)%300)) yield 0; } c.sotto=L; }      // i vertici del velo che stanno dentro il recinto
  function* vicinoG(j){
    var c=stato.P[j], D=c.D, F=new M(), T=new A.S(), r=RM.casuale(c.o.seme+7), sm=c.o.seme%97, U={giri:[]}, cose=[], nv=stato.nv, i, k, q, L;
    function punta(){ return F.p.length/3; }
    function segna(t,x,z,a0,q){ var k={t:t,x:x,z:z,q:q,a:nv+a0,b:nv+punta()}; cose.push(k); return k; }
    function cosa(t,x,z,fn,q){ var a=punta(); if(fn) fn(); return segna(t,x,z,a,q); }
    function finisci(q,fn){ var a=punta(); if(a>CAPA-(TEL?1800:7000)){ q.nd=null; return; } fn(); q.nc=nv+a; q.nd=nv+punta(); }      // le forme fini: in campi provvisori, passano a q.c2/d2 solo quando il campo è pronto
    var tinta=A.pittore(c.o,c.G,D,c.o.seme%89); yield 0;
    var a0=punta(); yield* A.fondoG(F,c.o,c.G,D,c.o.seme%89,tinta); segna('fondo',c.o.x,c.o.z,a0); yield 0;
    a0=punta(); yield* A.decoraG(F,c.o,c.G,D,c.R,c.o.seme); segna('fondo',c.o.x,c.o.z,a0); yield 0;
    a0=punta(); yield* A.ciuffiG(F,c.o,c.G,D,c.o.seme); segna('ciuffi',c.o.x,c.o.z,a0); yield 0;
    A.stradeLontane(T,c.o,c.G,D,1); yield 0; A.solchi(T,c.o,c.G,D); yield 0; A.interno(T,c.o,D,RM.casuale(c.o.seme+3),sm,true); yield 0;      // le piste e la cenere stanno nel velo trasparente, sopra il fondo
    yield* gente(c,U,F,r,cosa,finisci,punta);
    for(i=0;i<c.cose.length;i++){ q=c.cose[i]; q.nd=null; q.n1=q.n2=null;
      if(q.t==='pali'){ finisci(q,function(){ A.pali(F,q.q[0],sm,2,r,q.q[1],q.q[1]+2.5); }); q.n1=q.nc; q.n2=q.nd; finisci(q,function(){ A.pali(F,q.q[0],sm,1,r,q.q[1],q.q[1]+2.5); }); }
      else if(q.t==='cavallo') finisci(q,function(){ A.cavalloLontano(F,q.q[0],q.q[1],q.q[2],A.MANTI[q.q[3]]); });
      else if(TEL) continue;
      else if(q.t==='terra') finisci(q,function(){ A.terrapieno(F,q.q[0],sm,q.q[1],1); });
      else if(q.t==='carro') finisci(q,function(){ A.carro(F,q.q[0],q.q[1],q.q[2],1,RM.casuale((q.q[0]*100)|0)); });
      else continue;
      yield 0; }
    if(!TEL) for(i=0;i<c.cose.length;i++){ q=c.cose[i]; if(q.t!=='riparo') continue; finisci(q,function(){ A.riparo(F,q.q,1); }); yield 0; }
    cosa('corde',c.o.x,c.o.z,function(){ A.corde(F,D); }); yield 0;
    if(!TEL){ L=A.minuto(F,D,r); for(i=0;i<L.length;i++){ finisci(cosa('minuto',L[i][0],L[i][1]),L[i][2]); yield 0; } }
    else cosa('corde',c.o.x,c.o.z,function(){ D.fuochi.forEach(function(f,n){ if(n>9) return; var p=A.posto(f[0],f[1],n), K=A.K; p=A.posto(f[0],f[1],n); F.tri(p(-.05,.028,-.02),p(.05,.03,.012),p(.05,.04,.02),K.legnoS).tri(p(-.03,.028,.035),p(.03,.03,-.035),p(.035,.04,-.03),K.legno).tri(p(-.04,.026,-.035),p(.045,.026,-.025),p(0,.026,.045),K.buio,K.cenere,K.cenere); }); });      // sul telefono i fuochi: la cenere e due legni, se no restava una macchia ovale senza niente sopra
    var tutte=c.cose.concat(cose);
    for(i=0;i<tutte.length;i++){ q=tutte[i]; if(q.t==='cavallo') T.macchia(q.x+.02,q.z+.01,.055,.13,q.q[2],.5,TEL?4:6); else if((q.t==='a'||q.t==='m'||q.t==='s')&&!q.q.su) T.macchia(q.x+.012,q.z+.004,.03,.026,0,.42,4); if(!(i%20)) yield 0; }
    if(!c.sotto) yield* sottoG(c);
    var n=Math.min(CAPA,punta()), nt=Math.min(CAPT,T.p.length/3), g=stato.m.geometry, t=stato.s.geometry; nt-=nt%3; n-=n%3;
    /* da qui si scrive: se il tratto era di un altro campo in mostra, quello torna alla parte lontana */
    yield 1; if(vicino>=0){ vicino=-1; stato.nVic=stato.nTer=0; stato.cose=[]; spegni(); stato.s.geometry.setDrawRange(0,stato.nt); indice(); if(RM.chiediOmbra) RM.chiediOmbra(); yield 1; }
    function scrivi(q,a,da,quanti,w,base){ q.array.set(a.slice(da*w,(da+quanti)*w),(base+da)*w); aggiorna(q,(base+da)*w,quanti*w); }
    for(k=0;k<n;k+=PEZZO){ var m=Math.min(PEZZO,n-k), at=g.attributes; scrivi(at.position,F.p,k,m,3,nv); scrivi(at.normal,F.n,k,m,3,nv); scrivi(at.color,F.c,k,m,3,nv); scrivi(at.tipo,F.t,k,m,1,nv); yield 1; }
    scrivi(t.attributes.position,T.p,0,nt,3,stato.nt); scrivi(t.attributes.color,T.c,0,nt,4,stato.nt); yield 1;
    yield* istanzeG(); yield 1;
    for(i=0;i<c.cose.length;i++){ q=c.cose[i]; if(q.nd!=null){ q.c2=q.nc; q.d2=q.nd; } else q.d2=null; q.m1=q.n1; q.m2=q.n2; }
    cose.forEach(function(q){ if(q.nd!=null){ q.c2=q.nc; q.d2=q.nd; } });
    vicino=j; stato.cose=cose; stato.U=U; stato.veri={a:[],m:[],cavallo:[]}; stato.nVic=n; stato.nTer=nt; stato.vuole=punta(); stato.s.geometry.setDrawRange(0,stato.nt+nt); indice(); if(RM.chiediOmbra) RM.chiediOmbra();
  }
  function* gente(c,U,F,r,cosa,finisci,punta){
    var D=c.D, S=A.FO+.335, i, j, st=TEL?22:8, n=0, sm=c.o.seme%97, fr=c.R.porte.filter(function(q){ return q.j===0; })[0], H=A.qs;
    function tinta(k){ var q=TUNICHE[(k*5+c.o.seme)%TUNICHE.length], f=1.05+((k*.37)%1)*.45; return [q.r*f,q.g*f,q.b*f]; }
    function uomo(t,x,z,ry,q){ q=q||{}; q[0]=x; q[1]=z; q.ry=ry; q.k=n++; q.c=tinta(q.k); return cosa(t,x,z,q.giro?null:q.fa?function(){ q.fa(F,x,z,ry,q.c); }:function(){ A.omino(F,x,z,q.y||0,ry,q.c,t==='a'); },q); }
    function libero(x,z){ return A.dentro(c.G,x,z)&&!c.o.vieta(x,z)&&!D.ripari.some(function(s){ return Math.hypot(s.x-x,s.z-z)<Math.min(s.w,s.l)*.5+.02; })&&!D.carri.some(function(q){ return Math.hypot(q[0]-x,q[1]-z)<.2; }); }
    function siede(F,x,z,ry,q){ A.seduto(F,x,z,ry,q); }
    function legna(F,x,z,ry,q){ A.portatore(F,x,z,ry,q,false); }
    function acqua(F,x,z,ry,q){ A.portatore(F,x,z,ry,q,true); }
    for(j=0;j<c.R.archi.length;j++){ var a=c.R.archi[j]; for(var s=2.5+r()*3;s<a.lungo-2;s+=st*(.8+.5*r())){ var p=a.at(s); p.t=Math.min(s,a.lungo-s); uomo('a',p.x+p.u[0]*S,p.z+p.u[1]*S,Math.atan2(-p.u[0],-p.u[1])+(r()-.5)*.9,{y:A.altoTerra(p,sm),su:true}); }      // le sentinelle in cima alla terra, dietro i pali
      if(!TEL||j===0){ var g={a:a,s:a.lungo*(.2+.3*r()),v:.125+.02*r(),d:r()<.5?1:-1,da:a.lungo*.12,z:a.lungo*.88,seme:sm}, q=uomo('a',0,0,0,{y:0,su:true,moto:MENO?0:.85,giro:g}); q.sempre=true; g.q=q.q; U.giri.push(g); passo(g,0); q.x=g.q[0]; q.z=g.q[1]; }      // chi fa la ronda, al passo (1,25-1,45 m/s)
      yield 0; }
    c.R.porte.forEach(function(p){ [-1,1].forEach(function(s){ if(TEL&&s>0) return; uomo('a',p.x+p.tx*s*.36+p.u[0]*.95,p.z+p.tz*s*.36+p.u[1]*.95,Math.atan2(-p.u[0],-p.u[1])+s*.25); }); });
    for(j=0;j<D.fuochi.length;j++){ var f=D.fuochi[j], m=TEL?(j<12?(j%3?1:2):0):2+(r()<.45?1:0), a0=r()*6.28; for(i=0;i<m;i++){ var a=a0+i*(1.3+.9*r()), d=.15+.06*r(), x=f[0]+Math.cos(a)*d, z=f[1]+Math.sin(a)*d, ry=Math.atan2(f[0]-x,f[1]-z)+(r()-.5)*.4; if(i%2===0) uomo('s',x,z,ry,{fa:siede}); else uomo('m',x,z,ry,{b:i%3===0?2:-1}); } if(!(j%4)) yield 0; }      // attorno ai fuochi, seduti e in piedi
    var vie=A.piste(D).filter(function(p){ return p.w>=.25; }), porta=TEL?5:11;      // chi porta legna o acqua lungo una pista
    var tentativi=porta*3; for(i=0;i<tentativi&&porta>0&&vie.length;i++){ var P=vie[i%vie.length].L, k0=(r()*(P.length-1))|0, A0=P[k0], B0=P[k0+1], u=r(), x=A0[0]+(B0[0]-A0[0])*u+(r()-.5)*.2, z=A0[1]+(B0[1]-A0[1])*u+(r()-.5)*.2, v=r()<.5?1:-1; if(!libero(x,z)) continue; uomo('s',x,z,Math.atan2((B0[0]-A0[0])*v,(B0[1]-A0[1])*v),{fa:i%2?acqua:legna}); porta--; }
    yield 0;
    for(i=2;i<D.ripari.length;i+=TEL?9:8){ var sh=D.ripari[i], x=sh.x+Math.sin(sh.ry)*(sh.l*.5+.06), z=sh.z+Math.cos(sh.ry)*(sh.l*.5+.06); if(!libero(x,z)) continue; if(i%3) uomo('m',x,z,sh.ry+(r()-.5)*.8,{b:0}); else uomo('s',x,z,sh.ry+(r()-.5)*.8,{fa:siede}); }      // sulla porta della tenda
    yield 0;
    D.cavalli.forEach(function(f,j){ if(TEL&&j>1) return; (TEL?[r()<.5?-1:1]:[-1,1]).forEach(function(s){ var x=f.x+Math.cos(f.ry)*s*(f.l/2+.12), z=f.z-Math.sin(f.ry)*s*(f.l/2+.12); if(c.o.vieta(x,z)) return; uomo('m',x,z,Math.atan2(f.x-x,f.z-z),{b:-1}); }); });      // chi bada ai cavalli
    yield 0;
    if(TEL||!RM.figureVive) return;
    /* pochi, diversi dagli altri: un capo (due nel campo del re) con l'elmo a spicchi; tre arcieri a piedi, a capo scoperto e senza scudo, dietro tre uomini con lo scudo (V 27, 27-28); chi va a cavallo ha lancia e spada, mai l'arco, e niente staffe */
    var gC=goto_('capo',1); yield 0; var gA=goto_('arco',1); yield 0; var gS=goto_('sella',1); yield 0;
    var x, z, k, vr=Math.atan2(-fr.u[0],-fr.u[1]), ar=c.o.re?c.o.re[2]:0, L=D.piazza?[[D.piazza[0]+Math.sin(ar)*.8-Math.cos(ar)*.3,D.piazza[1]+Math.cos(ar)*.8+Math.sin(ar)*.3],[D.piazza[0]+Math.sin(ar)*.86+Math.cos(ar)*.24,D.piazza[1]+Math.cos(ar)*.86-Math.sin(ar)*.24]]:[[fr.x+fr.u[0]*1.9+fr.tx*.5,fr.z+fr.u[1]*1.9+fr.tz*.5]];
    function raro(g,x,z,y,ry,arma){ var t=tinta(n++), q=cosa('capo',x,z,function(){ A.omino(F,x,z,y,ry,t,arma); }); finisci(q,function(){ posa(F,g,t,x,H(x,z)+y,z,ry); }); }
    for(i=0;i<L.length;i++){ raro(gC,L[i][0],L[i][1],0,D.piazza?ar-.3+r()*.5:vr,true); yield 0; }
    for(i=-1;i<=1;i++){ x=fr.x+fr.u[0]*1.5-fr.tx*(1.05+i*.13); z=fr.z+fr.u[1]*1.5-fr.tz*(1.05+i*.13); raro(gA,x,z,0,vr+i*.1,false); uomo('a',x-fr.u[0]*.17,z-fr.u[1]*.17,vr); yield 0; }
    if(RM.cavalloLeggero) for(i=0;i<2;i++){ x=fr.x-fr.u[0]*(1.6+i*.55)+fr.tx*(i*.3-.12); z=fr.z-fr.u[1]*(1.6+i*.55)+fr.tz*(i*.3-.12); if(c.o.vieta(x,z)) continue; k=vr+(i?.25:-.1); (function(x,z,k,m){ cosa('cavallo',x,z,function(){ A.cavalloLontano(F,x,z,k,A.MANTI[m]); },[x,z,k,m,.5]); raro(gS,x-Math.sin(k)*.01,z-Math.cos(k)*.01,.068,k,true); })(x,z,k,(r()*A.MANTI.length)|0); yield 0; }
    [gC,gA,gS].forEach(function(g){ g.dispose(); }); }
  function passo(g,dt){ g.s+=g.v*g.d*dt; if(g.s>g.z){ g.s=g.z; g.d=-1; } if(g.s<g.da){ g.s=g.da; g.d=1; } var p=g.a.at(g.s), S=A.FO+.335; p.t=Math.min(g.s,g.a.lungo-g.s); g.q[0]=p.x+p.u[0]*S; g.q[1]=p.z+p.u[1]*S; g.q.y=A.altoTerra(p,g.seme); g.q.ry=Math.atan2(p.tx*g.d,p.tz*g.d); }

  /* le istanze: uomini con la lancia, uomini senza, cavalli. Tre maglie, accese solo da vicino, coi materiali che la città ha già. Una per fotogramma */
  function* istanzeG(){
    if(!RM.figureVive) return;
    function mk(g,mat,n){ var m=new THREE.InstancedMesh(g,mat,n); m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3); m.count=0; m.visible=false; m.frustumCulled=false; m.receiveShadow=true; m.castShadow=false; m.userData.noZona=true; m.raycast=function(){}; RM.scene.add(m); return m; }
    if(!stato.uomini){ if(!stato.meta_){ stato.meta_=mk(goto_('lancia',N_A),RM.figureVive.mat(),N_A); yield 1; } stato.uomini=[stato.meta_,mk(goto_('mani',N_M),RM.figureVive.mat(),N_M)]; stato.meta_=null; yield 1; }
    if(!stato.cav && RM.cavalloLeggero){ var B=new RM.Costruttore(), g=new THREE.BufferGeometry(); RM.cavalloLeggero(B,new THREE.Color(1,1,1)); ['pos','nor','col'].forEach(function(k,i){ g.setAttribute(['position','normal','color'][i],new THREE.Float32BufferAttribute(B[k],3)); }); g.setAttribute('tipo',new THREE.Float32BufferAttribute(B.tip,1)); stato.cav=mk(g,matS,N_C); } }
  function siede(q,cav){ O3.position.set(q[0],A.qs(q[0],q[1])+(q.y||0)-.003,q[1]); O3.rotation.set(0,cav?q[2]:q.ry,0); O3.scale.setScalar(cav?.95+.12*q[4]:.95+((q.k*.618)%1)*.09); O3.updateMatrix(); return O3.matrix; }
  function metti(m,L,cav){ var g=m.geometry.attributes; L.forEach(function(q,i){ var c=cav?A.MANTI[q[3]]:q.c; m.setMatrixAt(i,siede(q,cav)); m.instanceColor.setXYZ(i,c[0],c[1],c[2]);
      if(!cav){ g.fase.setX(i,q.k*1.7); g.moto.setX(i,q.moto||0); g.posa.setXYZ(i,((q.k*.771)%1-.5)*.7,q.b||0,((q.k*.413)%1-.5)*.006); } });
    m.count=L.length; m.instanceMatrix.needsUpdate=true; m.instanceColor.needsUpdate=true; if(!cav) ['fase','moto','posa'].forEach(function(k){ g[k].needsUpdate=true; }); }
  function butta(){ lav=null; lavJ=-1; }
  function scegli(){      // quale campo è vicino alla camera; e, dentro di lui, che cosa si vede fino
    var C=RM.camera.position, b=-1, m=1e9, u=stato.cam, mosso=Math.hypot(C.x-u[0],C.y-u[1],C.z-u[2])>.6;
    stato.P.forEach(function(c,j){ var d=Math.hypot(C.x-c.o.x,C.y-A.qs(c.o.x,c.o.z),C.z-c.o.z)-(j===vicino||j===lavJ?6:0); if(d<m){ m=d; b=j; } }); if(m>VICINO) b=-1;
    if(b<0){ var era=vicino>=0||lav; butta(); if(vicino>=0||era){ vicino=-1; stato.nVic=stato.nTer=0; stato.cose=[]; spegni(); stato.s.geometry.setDrawRange(0,stato.nt); indice(); if(RM.chiediOmbra) RM.chiediOmbra(); } return; }
    if(lav && lavJ!==b) butta();
    if(!lav && b!==vicino){ lavJ=b; lav=vicinoG(b); }
    if(vicino>=0 && !stato.riprova && stato.cav==null && RM.cavalloLeggero && !lav){ stato.riprova=true; rifai(); }
    if(mosso) indice(); }
  function rifai(){ if(vicino<0) return false; lavJ=vicino; lav=vicinoG(vicino); return true; }      // aperta la pagina nel 537 vicino a un campo, il cavallo di js/scene-tappe.js arriva dopo
  function spegni(){ (stato.uomini||[]).concat(stato.cav||[]).forEach(function(o){ o.visible=false; }); }
  function libera(){ it=null; butta(); if(!stato) return; [stato.m,stato.s,stato.cav,stato.meta_].concat(stato.uomini||[]).forEach(function(o){ if(!o) return; if(RM.riquadri&&RM.riquadri.lascia) RM.riquadri.lascia(o); RM.scene.remove(o); o.geometry.dispose(); if(o.dispose) o.dispose(); }); stato=null; vicino=-1; }
  function fine(){ if(!it) it=fai(); var x; do{ x=it.next(); }while(!x.done); it=null; }
  /* la tappa dove si sta andando ha i campi? (nel viaggio fra due tappe l'anno passa sopra il 537 anche quando si va altrove: allora non si costruisce niente) */
  function meta(){ if(!window.RM_pagina||!RM_pagina.tappa||!D.TAPPE) return false; var t=D.TAPPE[RM_pagina.tappa()]; return !!t && EV.some(function(e){ return e.campi && atto(e,t.anno)>.02; }); }
  function anno(q){      // q: quanto l'assedio è in scena, 0-1
    qOra=q; if(RM.inViaggio){ if(!stato&&!it&&meta()) it=fai(); } else if(q>.02){ if(!stato) fine(); } else libera();
    var on=!!(stato&&q>.02); if(stato){ stato.m.visible=stato.s.visible=on; var giu=-(1-RM.sfuma(0,1,q))*1.1; stato.m.position.y=giu; stato.s.position.y=q>.97?0:giu*.02; matT.opacity=q*q; if(!on||q<.97) spegni(); else if(vicino>=0) indice(); }      // sorgono dal suolo tutti insieme, da undici metri sotto: con scale.y il fosso e la terra si staccavano dal pendio
    /* la gente di tutti i giorni e l'erba alta stanno fuori dai recinti finché ci sono i Goti */
    var fuori=on&&q>.5; if(fuori!==!!evita.length&&RM.vitaEvita){ if(fuori) CAMPI.forEach(function(c){ var e={x:c.x,z:c.z,r:15}; evita.push(e); RM.vitaEvita.push(e); }); else { evita.forEach(function(e){ var i=RM.vitaEvita.indexOf(e); if(i>=0) RM.vitaEvita.splice(i,1); }); evita=[]; } }
  }
  RM.frame.push(function(dt){
    var t2=performance.now();
    if(it){ var t0=performance.now(), x; do{ x=it.next(); }while(!x.done&&performance.now()-t0<(TEL?4:7)); if(x.done){ it=null; if(qOra>.02) anno(qOra); } }      // costruiti durante il viaggio e non ancora in scena: restano pronti e nascosti; li mostra o li libera il modulo dell'anno
    if(!stato||!stato.m.visible) return; if(!RM.inViaggio) scegli();
    if(lav){ var t1=performance.now(), y; do{ y=lav.next(); }while(!y.done&&y.value!==1&&performance.now()-t1<(TEL?3:3.5)); if(y.done) butta(); }      // una fetta per fotogramma
    stato.ms=performance.now()-t2;
    if(vicino>=0&&stato.uomini&&stato.uomini[0].visible&&!MENO){ var m=stato.uomini[0], mossi=false; stato.veri.a.forEach(function(q,i){ if(!q.q.giro) return; passo(q.q.giro,Math.min(.1,dt)); q.x=q.q[0]; q.z=q.q[1]; m.setMatrixAt(i,siede(q.q)); mossi=true; }); if(mossi) m.instanceMatrix.needsUpdate=true; } });
  /* l'erba vera di js/vita.js (i ciuffi a fili, da terra) legge RM.senzaErba quando cambia l'anno, prima di questo modulo: perciò questo pezzo sta in testa alla fila. Fuori dagli anni dell'assedio l'elenco è quello di sempre */
  var erba=null; function erbaVia(){ if(erba) return erba; erba=[]; CAMPI.forEach(function(c){ var G=A.giro(c,RM.casuale(c.seme)), n=G.length, i, k=9, m=1e9, C=G.centro; G.forEach(function(p){ m=Math.min(m,Math.hypot(p[0]-C[0],p[1]-C[1])); });
      function q(i){ var p=G[Math.round(i*n/k)%n]; return [p[0]+(C[0]-p[0])*.07,p[1]+(C[1]-p[1])*.07]; } for(i=0;i<k;i++){ var a=q(i), b=q(i+1); erba.push([a[0],a[1],b[0],b[1],1.25,'pontemilvio']); }
      var ca=Math.cos(c.ry), sa=Math.sin(c.ry); erba.push([C[0]-ca*3.5,C[1]+sa*3.5,C[0]+ca*3.5,C[1]-sa*3.5,m+.6,'pontemilvio']); }); return erba; }      // il recinto, una fascia per tratto, e il mezzo; il nome è quello di un monumento in piedi in tutti gli anni: serve solo a js/vita.js per tenere buona la voce
  RM.moduli.unshift(function(a){ var S=RM.senzaErba||[], q=0; if(erba) S=S.filter(function(e){ return erba.indexOf(e)<0; }); EV.forEach(function(e){ if(e.campi) q=Math.max(q,atto(e,a)); }); if(q>.5) S=S.concat(erbaVia()); if(RM.senzaErba||q>.5) RM.senzaErba=S; });
  return {anno:anno, prove:function(){ return {pronti:!!stato, vicino:vicino, lavoro:!!lav, ms:stato?stato.ms:0, vertici:stato?stato.nv:0, triVicini:stato?stato.nVic/3:0, vuole:stato?stato.vuole/3:0, terra:stato?(stato.nt+(stato.nTer||0))/3:0, disegnati:stato?stato.m.geometry.drawRange.count/3:0, uomini:stato&&stato.uomini?stato.uomini.map(function(m){ return [m.count,m.visible,m.geometry.attributes.position.count/3]; }):null, cavalli:stato&&stato.cav?[stato.cav.count,stato.cav.visible,stato.cav.geometry.attributes.position.count/3]:null, campi:stato?stato.P.map(function(c){ return {n:c.o.n,comune:(c.c1-c.c0)/3,lontano:(c.l1-c.c1)/3,ripari:c.D.ripari.length,capanne:c.D.ripari.filter(function(s){ return s.t===2; }).length,carri:c.D.carri.length,file:c.D.cavalli.length,fuori:c.D.fuori.length,fuochi:c.D.fuochi.length,porte:c.R.porte.map(function(p){ return [+p.x.toFixed(1),+p.z.toFixed(1)]; })}; }):null}; }, stato:function(){ return stato; }};
})();
RM.campiGoti=campi;      // per le prove

/* ---------- fuochi e fumo ---------- */
var fonti=[];                                 // {x,y,z,forza,ev,alto,chiaro}
EV.forEach(function(ev){
  (ev.fuochi||[]).forEach(function(f){
    for(var k=0;k<5;k++){ var a=rnd()*6.283, r=Math.sqrt(rnd())*7*f[2], x=f[0]+Math.cos(a)*r, z=f[1]+Math.sin(a)*r; fonti.push({x:x,y:RM.h(x,z)+1.2,z:z,forza:f[2]*(.6+.6*rnd()),ev:ev,alto:38+14*rnd(),fiamma:true,rit:f[3]}); }      // f[3]: dopo quanti secondi della messa in scena si accende (RM.tempoFuochi)
  });
  if(ev.campi) CAMPI.forEach(function(c){ fonti.push({x:c.x,y:RM.h(c.x,c.z)+.1,z:c.z,forza:.42,ev:ev,alto:3.4,fiamma:false,filo:.11}); });      // filo: il fumo di un fuoco da campo, una colonna sottile che si allarga (31 dicembre 2026: prima erano palle da cinquanta metri, le stesse degli incendi)
});
var PER=9, NF=fonti.length*PER, fPos=new Float32Array(NF*3), fAlfa=new Float32Array(NF), fFase=new Float32Array(NF), fTag=new Float32Array(NF).fill(1), FILO=fonti.some(function(f){ return f.filo; }), i;
for(i=0;i<NF;i++) fFase[i]=rnd();
var gFumo=new THREE.BufferGeometry();
gFumo.setAttribute('position',new THREE.BufferAttribute(fPos,3)); gFumo.setAttribute('alfa',new THREE.BufferAttribute(fAlfa,1)); gFumo.setAttribute('taglia',new THREE.BufferAttribute(fTag,1));
var texFumo=RM.tela(64,64,function(g){ var q=g.createRadialGradient(32,32,0,32,32,32); q.addColorStop(0,'rgba(255,255,255,1)'); q.addColorStop(.5,'rgba(255,255,255,.5)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fillRect(0,0,64,64); },false);
var matFumo=new THREE.ShaderMaterial({
  transparent:true, depthWrite:false,
  uniforms:{ map:{value:texFumo}, colore:{value:RM.col(0x3f3a36)}, lato:{value:1} },
  vertexShader:['attribute float alfa; attribute float taglia; varying float vA; uniform float lato; varying float vF;','void main(){ vA=alfa; vF=step(taglia,0.99); vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=(10.0+26.0*alfa)*taglia*lato/-mv.z; gl_Position=projectionMatrix*mv; }'].join(NL),
  fragmentShader:['uniform sampler2D map; uniform vec3 colore; varying float vA; varying float vF;','void main(){ gl_FragColor=vec4(mix(colore,vec3(0.3,0.295,0.28),vF),texture2D(map,gl_PointCoord).a*vA);','#include <encodings_fragment>','}'].join(NL)
});
var fumo=new THREE.Points(gFumo,matFumo); fumo.frustumCulled=false; fumo.visible=false; RM.scene.add(fumo);
/* bagliore delle fiamme */
var fiamme=fonti.filter(function(f){ return f.fiamma; }), bPos=new Float32Array(fiamme.length*3), bCol=new Float32Array(fiamme.length*3);
fiamme.forEach(function(f,k){ bPos[k*3]=f.x; bPos[k*3+1]=f.y+.6; bPos[k*3+2]=f.z; });
var gBagl=new THREE.BufferGeometry();
gBagl.setAttribute('position',new THREE.BufferAttribute(bPos,3)); gBagl.setAttribute('color',new THREE.BufferAttribute(bCol,3));
var texAlone=RM.tela(32,32,function(g){ var q=g.createRadialGradient(16,16,0,16,16,16); q.addColorStop(0,'rgba(255,220,150,1)'); q.addColorStop(.3,'rgba(255,140,50,.55)'); q.addColorStop(1,'rgba(255,90,20,0)'); g.fillStyle=q; g.fillRect(0,0,32,32); },false);
var bagliori=new THREE.Points(gBagl,new THREE.PointsMaterial({size:15,map:texAlone,vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,sizeAttenuation:true,fog:false}));
bagliori.frustumCulled=false; bagliori.visible=false; RM.scene.add(bagliori);

/* ---------- piena del Tevere e cielo velato ----------
   La piena è un velo d'acqua sulle zone più basse e più vicine al fiume: l'estensione è indicativa, non una ricostruzione idraulica
   (il rilievo della scena è accentuato, quindi l'acqua ha uno spessore fisso e non la profondità vera).
   La maglia si costruisce la prima volta che serve. */
/* 26 novembre 2026: l'acqua che allaga è la stessa del fiume (l'utente ha scelto il Tevere grigio-verde scuro): stessa tinta come appare sullo schermo, lo stesso cielo riflesso che
   cresce guardando radente; dove l'acqua è bassa resta trasparente e lascia vedere il suolo. Prima era un velo chiaro con il letto del fiume scuro in mezzo. Con ?fiume=vecchio torna il velo di prima. */
var AF=RM.acquaFiume&&RM.fiumeVar?RM.acquaFiume:null;
var piena=null, matPiena=new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, uniforms:{ livello:{value:-9}, colore:{value:RM.col(AF?0x343c36:0x8a9478)}, onda:{value:2}, cieloA:AF?AF.cieloA:{value:new THREE.Color(0,0,0)}, cieloB:AF?AF.cieloB:{value:new THREE.Color(0,0,0)}, uRifl:{value:AF?1:0} },
  /* onda: dove è arrivata l'ondata, lungo il fiume (lungo: 0 a monte, 1 a valle); a monte del fronte l'acqua è salita, a valle no; sul fronte una fascia chiara di schiuma */
  vertexShader:['attribute float soglia; attribute float lungo; uniform float livello; uniform float onda; varying float vF; varying float vS; varying vec3 vW;',
    'void main(){ float k=clamp((onda-lungo)/0.045,0.0,1.0); float lv=mix(-1.4,livello,k); vF=clamp((lv-soglia)*0.6,0.0,0.24);',
    ' vS=(1.0-smoothstep(0.0,0.02,abs(onda-lungo-0.012)))*step(onda,1.5); vec4 wp=modelMatrix*vec4(position.x,position.y+vF+vS*0.05,position.z,1.0); vW=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }'].join(NL),
  fragmentShader:['uniform vec3 colore; uniform vec3 cieloA; uniform vec3 cieloB; uniform float uRifl; varying float vF; varying float vS; varying vec3 vW;',
    'void main(){ if(vF<0.004) discard; vec3 V=normalize(cameraPosition-vW); float Ff=0.02+0.98*pow(1.0-max(V.y,0.0),5.0);',
    ' vec3 cie=mix(cieloB,cieloA,0.5); cie=mix(vec3(dot(cie,vec3(0.3,0.4,0.3))),cie,0.6)*vec3(0.72,0.8,0.86); vec3 c=colore+uRifl*cie*min(0.3,0.03+Ff);',      // lo stesso tetto del fiume (26 novembre 2026): radente non diventa bianca c=mix(c,vec3(0.93,0.9,0.82)*(uRifl>0.5?0.6:1.0),vS*0.75);',      // il cielo riflesso, come sul fiume; il fronte dell'ondata resta chiaro di schiuma
    ' gl_FragColor=vec4(c,smoothstep(0.0,uRifl>0.5?0.1:0.07,vF)*(uRifl>0.5?0.93+0.05*vS:0.84+0.12*vS));','#include <encodings_fragment>','}'].join(NL)
});
var coloreAcqua=RM.col(AF?0x343c36:0x8a9478);      // la tinta del fiume come appare sullo schermo (il velo non è illuminato dalla scena: la luce è già nel colore)
function posaPiena(){
  var PS=5, X0=-340, Z0=-420, NX=137, NZ=173, pos=new Float32Array(NX*NZ*3), sg=new Float32Array(NX*NZ), lu=new Float32Array(NX*NZ), ind=[], c, r, k=0;
  var cf=RM.curvaFiume, N=400, cp=[], j; for(j=0;j<=N;j++){ var q=cf.getPoint(j/N); cp.push([q.x,q.z]); }      // per l'ondata: a che punto del fiume corrisponde ogni vertice
  for(r=0;r<NZ;r++) for(c=0;c<NX;c++,k++){
    var x=X0+c*PS, z=Z0+r*PS, y=RM.h(x,z); pos[k*3]=x; pos[k*3+1]=y; pos[k*3+2]=z;
    sg[k]=y+Math.max(0,RM.distFiume(x,z)-90)*.012;                               // lontano dal fiume l'acqua arriva meno in alto
    var m=1e12, mj=0; for(j=0;j<=N;j+=2){ var dx=cp[j][0]-x, dz=cp[j][1]-z, dd=dx*dx+dz*dz; if(dd<m){ m=dd; mj=j; } } lu[k]=mj/N;
  }
  for(r=0;r<NZ-1;r++) for(c=0;c<NX-1;c++){ k=r*NX+c; if(Math.min(sg[k],sg[k+1],sg[k+NX],sg[k+NX+1])>3.2) continue; ind.push(k,k+NX,k+1,k+1,k+NX,k+NX+1); }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('soglia',new THREE.BufferAttribute(sg,1)); g.setAttribute('lungo',new THREE.BufferAttribute(lu,1)); g.setIndex(ind);
  piena=new THREE.Mesh(g,matPiena); piena.frustumCulled=false; piena.renderOrder=2; RM.scene.add(piena);
}
/* L'ondata (23 novembre 2026, l'utente: «per l'alluvione mostra l'ondata di piena e l'alluvione»): arrivati sulla tappa di una piena il fiume è ancora nel suo letto; poi l'ondata scende
   da ponte Milvio verso valle in sette secondi e dietro di lei l'acqua sale. Il fronte e la sua velocità sono una resa, non un calcolo idraulico (nel 791 l'acqua entra da porta Flaminia,
   a nord: il verso è quello giusto). Con meno animazioni la piena c'è subito, ferma. */
var ondaAnim=null, MENO_ONDA=window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches && !/[?&]moto=1/.test(location.search);
var ONDA=(function(){ var cf=RM.curvaFiume, a=0, b=1, ma=1e9, mb=1e9, i, q, d; for(i=0;i<=600;i++){ q=cf.getPoint(i/600); d=Math.hypot(q.x+152,q.z+479); if(d<ma){ ma=d; a=i/600; } d=Math.hypot(q.x+125,q.z-480); if(d<mb){ mb=d; b=i/600; } } return [a-.02,b+.06]; })();      // da ponte Milvio a valle di San Paolo
/* dal 24 novembre 2026 il tempo dell'ondata avanza con il dt di RM.frame: quando la scena non si vede si ferma, e chi apre la città dopo non la trova già passata.
   La fa partire la regia della città (js/scene-tappe.js), anche dal bottone «Guarda la città» del telefono */
RM.ondaPiena=function(ritardo){ if(MENO_ONDA) return; ondaAnim={t:-(ritardo||0)/1000}; };
var ondaFissa=/[?&]onda=([0-9.]+)/.exec(location.search);      // per le prove senza finestra: ?onda=0.45 ferma il fronte in quel punto del fiume
function ondaOra(){
  if(ondaFissa) return +ondaFissa[1];
  if(!ondaAnim) return 2; var t=ondaAnim.t; if(t<0) return ONDA[0];
  if(t>7.5){ ondaAnim=null; return 2; } var k=Math.min(1,t/7); k=k*k*(3-2*k); return ONDA[0]+(ONDA[1]-ONDA[0])*k;
}
RM.frame.push(function(dt){ if(ondaAnim){ ondaAnim.t+=dt; if(piena) matPiena.uniforms.onda.value=ondaOra(); } });
function pienaEVelo(){
  var qp=0, qv=0; EV.forEach(function(ev){ if(ev.piena) qp=Math.max(qp,ev.q); if(ev.velo) qv=Math.max(qv,ev.q); });
  if(qp>.01 && !piena) posaPiena();
  if(piena){ piena.visible=qp>.01; matPiena.uniforms.livello.value=-1.4+qp*4.25; matPiena.uniforms.onda.value=ondaOra(); matPiena.uniforms.colore.value.copy(coloreAcqua).multiplyScalar(1-.75*RM.notte); }
  if(RM.applicaVelo) RM.applicaVelo(qv);
}

/* I fuochi della città seguono la carta (23 novembre 2026, l'utente: «l'incendio del sacco di Roma del 410 deve essere visibile solo quando "passo per passo" arriva al 410»):
   finché la regia della carta mostra un passo di un anno precedente a quello della tappa, fuoco e fumo restano spenti; poi salgono in un paio di secondi. js/mappa.js chiama RM.passoCarta */
var fuocoCarta=1, fuocoMira=1;
/* Fuochi che aspettano il loro momento nella messa in scena della tappa (24 novembre 2026, il 410 in tre tempi): un fuoco con un quarto valore in EVENTI si accende quei secondi
   dopo l'inizio della scena; js/scene-tappe.js dice a che punto è (RM.tempoFuochi(id, secondi), o null quando la scena è al suo quadro finale: allora sono tutti accesi). */
var tempiScena={};
RM.tempoFuochi=function(id,t){ tempiScena[id]=t; };
function ritardo(f){ var t=tempiScena[f.ev.id]; return (f.rit==null||t==null)?1:RM.sfuma(f.rit,f.rit+1.5,t); }
RM.passoCarta=function(y,anno){ fuocoMira=(y!=null && anno!=null && y<Math.floor(anno))?0:1; RM.passoCartaOra=y; RM.suPassoCarta.forEach(function(f){ f(y,anno); }); };      // passoCartaOra e suPassoCarta: anche la messa in scena del 410 aspetta il suo passo (js/scene-tappe.js)
RM.passoCartaOra=null; RM.suPassoCarta=[];
var acceso=false;
/* 28 novembre 2026 (fluidità sul telefono): la maglia della piena nasceva al primo anno di piena attraversato, nel mezzo del viaggio fra due tappe (sul banco a 4x un
   fotogramma da 120 millesimi, più il suo programma). Se la preparazione parte dietro il velo, la piena nascosta nasce lì. Altrimenti resta il momento d'ozio del 28 novembre. */
RM.preparaPiena=function(){ if(!piena){ posaPiena(); piena.visible=false; } };
if(!RM.preparaAlVelo) (window.requestIdleCallback||function(f){ return setTimeout(f,1200); })(RM.preparaPiena,{timeout:2000});
RM.moduli.push(function(anno){
  scrivi(anno); pienaEVelo();
  acceso=false; EV.forEach(function(ev){ if(ev.q>.01 && ((ev.fuochi&&ev.fuochi.length)||ev.campi)) acceso=true; });
  fumo.visible=acceso;
  /* 31 dicembre 2026: il bagliore si disegna solo quando c'è un fuoco acceso (nel 537 si disegnava, nero, senza nessuna fiamma) e quando i fuochi dell'anno stanno nell'inquadratura */
  var lum=fiamme.filter(function(f){ return f.ev.q>.01; }); bagliori.visible=lum.length>0; if(lum.length){ var P3=lum.map(function(f){ return new THREE.Vector3(f.x,f.y+.6,f.z); }), sf=gBagl.boundingSphere||(gBagl.boundingSphere=new THREE.Sphere()); sf.setFromPoints(P3); sf.radius+=12; bagliori.frustumCulled=true; }
  var qc=0; EV.forEach(function(ev){ if(ev.campi) qc=Math.max(qc,ev.q); });
  campi.anno(qc);
});
RM.frame.push(function(dt){
  if(!acceso) return;
  tempo+=dt; fuocoCarta+=(fuocoMira-fuocoCarta)*Math.min(1,dt*1.2);
  matFumo.uniforms.lato.value=(RM.altoDisegno?RM.altoDisegno():RM.renderer.domElement.height)*.5;      // 30 novembre 2026: i pixel della parte disegnata (RM.altoDisegno in js/base.js)
  for(var k=0;k<NF;k++){
    var f=fonti[(k/PER)|0], p=(fFase[k]+tempo*.05*(1+(k%4)*.15))%1, o=k*3;
    fPos[o]=f.x+p*f.alto*.9+Math.sin(tempo*.25+k)*1.2*p; fPos[o+1]=f.y+p*f.alto; fPos[o+2]=f.z+p*f.alto*.35+Math.cos(tempo*.2+k)*1.2*p;
    fAlfa[k]=Math.sin(Math.PI*Math.pow(p,.6))*.62*f.forza*f.ev.q*fuocoCarta*ritardo(f);
    if(f.filo){ p=((k%PER)/PER+tempo*.045)%1; var s=Math.pow(p,1.5)*f.alto; fPos[o]=f.x+s*.75+Math.sin(tempo*.25+p*4)*.16*p; fPos[o+1]=f.y+s; fPos[o+2]=f.z+s*.3+Math.cos(tempo*.2+p*5)*.16*p; fTag[k]=f.filo*(.7+2*p); fAlfa[k]=Math.sin(Math.PI*Math.pow(p,.6))*.62*f.forza*f.ev.q*fuocoCarta*ritardo(f); }      // sbuffi a distanza uguale, uno dietro l'altro: un filo, non palle sparse
  }
  gFumo.attributes.position.needsUpdate=true; gFumo.attributes.alfa.needsUpdate=true; if(FILO) gFumo.attributes.taglia.needsUpdate=true;
  fiamme.forEach(function(f,j){
    var l=fuocoCarta*f.ev.q*f.forza*ritardo(f)*(.65+.35*Math.sin(tempo*9+j*2.3)*Math.sin(tempo*5.3+j)), n=.5+.5*RM.notte;       // di notte il bagliore si vede di più
    bCol[j*3]=l*n; bCol[j*3+1]=l*.55*n; bCol[j*3+2]=l*.2*n;
  });
  gBagl.attributes.color.needsUpdate=true;
});
})();
