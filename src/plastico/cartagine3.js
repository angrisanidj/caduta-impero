/* «La vendetta di Cartagine?», terza versione (23 dicembre 2026): UNA città vista SEMPRE dallo stesso punto (da est, dal mare, con la collina di Birsa dietro), che cambia negli anni.
   TUTTO SCHEMA: la pianta dei porti segue la sagoma dei due bacini di «Karta Karthago fr.png» (Commons, pubblico dominio dichiarato), le distanze sono accorciate di circa tre volte; strade, case, mura, navi, persone, colori e numeri sono di fantasia
   dove il fascicolo (src/testi/dossier/cartagine.md) e Appiano non dicono altro. Dettagli presi da Appiano, Libica 95-96, 121, 127-128 (traduzione White, archive.org `romanhistoryofap01appi`): triplo muro verso terra alto 45 piedi, muro semplice sul mare;
   due porti uniti da un'imboccatura di 70 piedi chiusa da catene; nel porto interno un'isola con la casa dell'ammiraglio e 220 ricoveri per navi; tre vie salgono dal foro a Birsa, con case di sei piani; Scipione sbarra l'imboccatura con una diga.
   Regole di questo file: ogni isolato ha i suoi numeri a caso FISSI (funzione hb), uguali in tutti gli stati, così ciò che resta non si sposta di un pixel da una tavola all'altra; ciò che cambia (case, rovine, fuoco, cantieri) lo decide solo lo stato.
   Metri. x verso destra, z verso chi guarda (est, il mare). node src/plastico/scatta.mjs cartagine3 <uscita> 1350x900 96 [quadri]; le tavole _v (810x1080) hanno una camera loro, fissa. */
PL.opere.cartagine3={quadri:{}};
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, T=THREE, sin=Math.sin, cos=Math.cos, Q=PL.opere.cartagine3.quadri, kt=PL.kt, M0=function(){ return new T.Matrix4(); };
function mix(a,b,k){ return '#'+new T.Color(a).lerp(new T.Color(b),Math.max(0,Math.min(1,k))).getHexString(); }
function sm(t){ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); }
function rum(x,z){ return .5+.28*Math.sin(x*.21+Math.sin(z*.17)*1.7)+.22*Math.sin(z*.37+1+Math.sin(x*.3)); }
function hb(X,Z,k){ var q=Math.sin(X*127.1+Z*311.7+k*74.7)*43758.5453; return q-Math.floor(q); }      /* numero a caso fisso di un posto: lo stesso in tutti gli stati */
var ORO='#E4B622', OROS='#6E5200';
/* ---- la camera: sempre la stessa ---- */
var VT={cx:40,cz:-85,w:430,el:34,y:0}, VTV={cx:-4,cz:-98,w:305,el:34,y:0}, GIRO=-.28;
function esci(G,v,o,altro){ controllaNavi(); var g=new T.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); (G.fumi||[]).forEach(function(m){ g.add(m); });
  var r={gruppo:g,vista:v?VTV:VT,opzioni:Object.assign({nb:.05,raggio:300,sole:[-.55,.58,.55],csole:[1.2,1.02,.84],ccielo:[.58,.7,.9],isole:1.2,icielo:.95,amb:.24,espo:1.05,ombra:4096},o||{}),L:v?810:1350,A:v?1080:900};
  var h=new T.Group(); g.rotation.y=GIRO; h.add(g); r.gruppo=h; var cx=r.vista.cx, cz=r.vista.cz; r.vista=Object.assign({},r.vista,{cx:cx*cos(GIRO)+cz*sin(GIRO),cz:-cx*sin(GIRO)+cz*cos(GIRO)});
  if(r.opzioni.punti) r.opzioni.punti=r.opzioni.punti.map(function(q){ return [q[0]*cos(GIRO)+q[2]*sin(GIRO),q[1],-q[0]*sin(GIRO)+q[2]*cos(GIRO)].concat(q.slice(3)); });
  if(r.opzioni.fuochi) r.opzioni.fuochi=r.opzioni.fuochi.map(function(f){ return Object.assign({},f,{x:f.x*cos(GIRO)+f.z*sin(GIRO),z:-f.x*sin(GIRO)+f.z*cos(GIRO)}); });
  return r; }
/* ---- il suolo ---- */
function hC(x,z){ var zz=kt.zc(x); if(z>zz&&kt.bacino(x,z)<=0) return Math.max(-3.4,.5-(z-zz)*.55); return kt.hBase(x,z); }
function terra3(G){ kt.terra(G,{x0:-440,x1:560,z0:-520,z1:150,p:3,h:hC,c:cTerra}); mare3(G); }
function cTerra(x,z,h){ var q=kt.cBase(x,z,h); if(q[1]===3&&z<kt.zc(x)-12&&h>1.2){ var m=rum(x*1.3,z*1.3), c=mix('#b9a574','#9c9a5a',m); if(m>.62) c=mix(c,'#85955a',.5); return [c,3]; } return q; }
/* il mare: calmo, a onde piccole, con la riva più chiara; niente macchie di schiuma (tipo 0 = senza il disegno della schiuma) */
function mare3(G){ var p=2.6, x0=-330, x1=470, z0=-130, z1=330, nx=Math.round((x1-x0)/p), nz=Math.round((z1-z0)/p), N=[], i, j, a=new T.Color('#23627c').convertSRGBToLinear(), b=new T.Color('#4a9aa6').convertSRGBToLinear(), s=new T.Color('#79bdb4').convertSRGBToLinear(), bc=new T.Color('#3b7f86').convertSRGBToLinear(), sch=new T.Color('#dcebe6').convertSRGBToLinear();
  function H(x,z){ return .018*sin(x*.35+z*.12+sin(z*.09)*1.6)+.012*sin(x*.8-z*.31+1); }
  for(i=0;i<=nx;i++) for(j=0;j<=nz;j++){ var x=x0+i*p, z=z0+j*p, h=H(x,z), d=z-kt.zc(x), c, bac=kt.bacino(x,z);
    var t=sm(d/130); c=s.clone().lerp(b,sm(d/38)).lerp(a,t*.9); c.lerp(bc,bac>-2?.5*sm((bac+2)/8):0);
    var m=rum(x*.35,z*.35), fascia=sin((x*.5+z*.18)*.35+rum(x*.1,z*.1)*5)*.5+.5; c.lerp(a,(m-.5)*.3); c.lerp(b,sm((fascia-.7)*3)*.1*sm(d/20)); if(d<5&&d>-3) c.lerp(sch,.55*sm((5-d)/5));
    var n=V(H(x-.3,z)-H(x+.3,z),.6,H(x,z-.3)-H(x,z+.3)).normalize(); N.push([x,h,z,n.x,n.y,n.z,c.r,c.g,c.b]); }
  function pm(q){ G.p.push(q[0],q[1],q[2]); G.n.push(q[3],q[4],q[5]); G.c.push(q[6],q[7],q[8]); G.t.push(0); }
  for(i=0;i<nx;i++) for(j=0;j<nz;j++){ var A=N[i*(nz+1)+j],B=N[i*(nz+1)+j+1],C=N[(i+1)*(nz+1)+j+1],D=N[(i+1)*(nz+1)+j]; pm(A);pm(B);pm(C);pm(A);pm(C);pm(D); } }
/* ---- fuoco e fumo: immagini sfumate, non coni ---- */
var FTX=[]; function texFiamma(v){ if(FTX[v]) return FTX[v]; var W=128, H=256, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
  function forma(sc,dx,top){ var pts=[], n=14, i; for(i=0;i<=n;i++){ var t=i/n, w=Math.sin(Math.PI*Math.pow(t,.72))*W*.42*sc*(1-.28*t); pts.push([W/2+dx*t*t+Math.sin(t*5+v*2)*6*t,H-6-t*(H-14)*top,w]); } g.beginPath(); for(i=0;i<=n;i++) g.lineTo(pts[i][0]+pts[i][2],pts[i][1]); for(i=n;i>=0;i--) g.lineTo(pts[i][0]-pts[i][2]*(1+.1*Math.sin(i*2+v)),pts[i][1]); g.closePath(); }
  var cols=[['rgba(70,12,6,0)','rgba(150,30,10,.8)','rgba(196,44,14,1)',1,0,1],['rgba(200,70,14,0)','rgba(232,100,20,.95)','rgba(244,120,26,1)',.8,-4,.86],['rgba(255,170,50,0)','rgba(255,196,64,.9)','rgba(255,206,84,1)',.56,-6,.6],['rgba(255,244,200,0)','rgba(255,240,180,.7)','rgba(255,250,224,1)',.3,-8,.34]];
  cols.forEach(function(q,k){ var gr=g.createLinearGradient(0,H,0,0); gr.addColorStop(0,q[2]); gr.addColorStop(.5,q[1]); gr.addColorStop(1,q[0]); g.fillStyle=gr; forma(q[3],(v%2?1:-1)*(10+k*4),q[5]); g.fill(); });
  return FTX[v]=new T.CanvasTexture(c); }
function fiamme(G,x,y,z,h,R,n,largo){ largo=largo||1; (G.fumi=G.fumi||[]); var i;
  for(i=0;i<n;i++){ var a=R()*6.28, d=R()*h*.3, hh=h*(.45+R()*.7), ww=hh*(.3+R()*.14)*largo, m=new T.SpriteMaterial({map:texFiamma(i%4),transparent:true,depthWrite:false,opacity:.97}), sp=new T.Sprite(m); sp.position.set(x+cos(a)*d,y+hh*.5,z+sin(a)*d*.6+.05*i/n); sp.scale.set(ww,hh,1); m.rotation=(R()-.5)*.22; G.fumi.push(sp); } }
var TXF=null; function texF(){ if(TXF) return TXF; var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d'), r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'rgba(255,255,255,.9)'); r.addColorStop(.5,'rgba(255,255,255,.4)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return TXF=new T.CanvasTexture(c); }
function sprite(G,x,y,z,r,col,op){ (G.fumi=G.fumi||[]); var m=new T.SpriteMaterial({map:texF(),color:new T.Color(col).convertSRGBToLinear(),opacity:op,transparent:true,depthWrite:false}), sp=new T.Sprite(m); sp.position.set(x,y,z); sp.scale.set(r*2,r*2,1); G.fumi.push(sp); }
function colonnaFumo(G,x,y,z,n,R,k,vx,scuro){ for(var i=0;i<n;i++){ var f=i/n, r=(2.2+f*7.5)*k, col=scuro?['#171514','#211e1c','#2c2926','#3a3733'][Math.min(3,Math.floor(f*4))]:['#8d8883','#9d9893','#aca7a2','#bab5b0'][Math.min(3,Math.floor(f*4))]; sprite(G,x+f*f*26*k*(vx==null?1:vx)+(R()-.5)*3*k,y+f*(scuro?62:46)*k+R(),z+(R()-.5)*3,r*(.7+R()*.6),col,(scuro?.95:.8)*(1-f*.45)); } }
/* ---- un solido costruito all'origine e poi posato: serve per carri e figure sul terreno in pendenza ---- */
function inserisci(G,fn,x,y,z,ry,k){ var G2=new S(), c=cos(ry), s=sin(ry), i; fn(G2); k=k||1;
  for(i=0;i<G2.p.length;i+=3){ var px=G2.p[i]*k, py=G2.p[i+1]*k, pz=G2.p[i+2]*k, nx=G2.n[i], nz=G2.n[i+2]; G.p.push(x+px*c+pz*s,y+py,z-px*s+pz*c); G.n.push(nx*c+nz*s,G2.n[i+1],-nx*s+nz*c); G.c.push(G2.c[i],G2.c[i+1],G2.c[i+2]); G.t.push(G2.t[i/3]); } }
/* ---- le case di un isolato: tutti i numeri a caso nascono dal posto (X,Z), mai dallo stato ---- */
var S_ERBA=false, CAL=['#ece1c8','#e4d3ac','#d9c49a','#efe6d2','#d3bd92','#e8c9a0','#cfa97c','#f2ead8','#dccaa4'], TEG=['#b8613a','#a8532f','#c46f45','#9a4a2c','#b0683f'], BX=40, BZ=31, STR=5;
var BIRSA=kt.BIRSA, FORO=[34,-40];
/* le tre vie che salgono dal foro a Birsa (Appiano 128): fisse in tutti gli stati; ai loro lati niente case del reticolo */
var VIE3=[[[34,-44],[52,-96]],[[34,-44],[74,-92]],[[34,-44],[100,-88]]];
function distSeg(x,z,A,B){ var dx=B[0]-A[0], dz=B[1]-A[1], t=Math.max(0,Math.min(1,((x-A[0])*dx+(z-A[1])*dz)/(dx*dx+dz*dz))); return Math.hypot(x-(A[0]+t*dx),z-(A[1]+t*dz)); }
function vicinoVia(x,z){ for(var i=0;i<VIE3.length;i++) if(distSeg(x,z,VIE3[i][0],VIE3[i][1])<7.5) return true; return false; }
var ACQ=[[-64,-346],[-34,-176]];
function vicino(x,z){ return Math.hypot(x-BIRSA[0],z-BIRSA[1])<115; }      /* attorno a Birsa le case sono alte: Appiano 128, case di sei piani */
function dentroB(x,z){ return Math.hypot(x-BIRSA[0],z-BIRSA[1])<42; }
function lastrico(G,x0,z0,x1,z1,w,col){ if(S_ERBA) col=mix(col||'#d6ccb2','#9aa466',.55); var L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(L/5)), i, dx=(x1-x0)/L, dz=(z1-z0)/L, px=-dz*w/2, pz=dx*w/2; G.tipo=1;
  for(i=0;i<n;i++){ var a=[x0+(x1-x0)*i/n,z0+(z1-z0)*i/n], b=[x0+(x1-x0)*(i+1)/n,z0+(z1-z0)*(i+1)/n]; if(kt.bacino(a[0],a[1])>-4||kt.bacino(b[0],b[1])>-4||a[1]>kt.zc(a[0])-3) continue; var ha=hC(a[0],a[1])+.12, hb2=hC(b[0],b[1])+.12;
    G.quad([a[0]-px,ha,a[1]-pz],[a[0]+px,ha,a[1]+pz],[b[0]+px,hb2,b[1]+pz],[b[0]-px,hb2,b[1]-pz],col||'#d6ccb2'); } G.tipo=0; }
/* una casa in rovina: muri bassi e spezzati, qualche pezzo alto con i vani, macerie, cespugli; rov = quanto è caduta (0-1) */
function ruderi(G,x,z,w,d,y,rov,R){ var i, col=mix('#d8cdb4','#b9ad92',R()); G.tipo=3; G.quad([x-w/2,y+.09,z-d/2],[x-w/2,y+.09,z+d/2],[x+w/2,y+.09,z+d/2],[x+w/2,y+.09,z-d/2],mix('#6e6254','#9a8c76',R())); G.tipo=1;
  [[0,-d/2,w,.9],[0,d/2,w,.9],[-w/2,0,.9,d],[w/2,0,.9,d]].forEach(function(q){ var h=(.9+R()*(q[2]>q[3]?2.4:3))*(1.1-rov*.3), tr=R(); if(tr<.08+rov*.16) return; var L=(q[2]>q[3]?q[2]:q[3])*(.5+R()*.5); G.scatola(x+q[0]+(R()-.5)*(q[2]>q[3]?(q[2]-L):0),y-.2,z+q[1]+(R()-.5)*(q[3]>q[2]?(q[3]-L):0),q[2]>q[3]?L:q[2],h,q[2]>q[3]?q[3]:L,0,mix(col,'#6a5e50',.18+rov*.2)); });
  if(R()<.4*(1.2-rov*.6)){ G.scatola(x+(R()-.5)*w*.5,y-.2,z-d/2,.9,4.5+R()*3,2.4,0,col); }
  for(i=0;i<5;i++) G.scatola(x+(R()-.5)*w*.8,y-.1,z+(R()-.5)*d*.7,.8+R()*1.8,.5+R()*.8,.8+R()*1.6,R()*3,mix('#d8cdb4','#8e8270',R()));
  G.tipo=0; if(R()<.3+rov*.25){ var P=new PL.Penna(G,M0(),6), r=.8+R()*1.2+rov*.6; P.ell(V(x+(R()-.5)*w*.6,y+r*.4,z+(R()-.5)*d*.6),[r,r*.6,r*.9],mix('#6f7f3e','#8a9a50',R())); } }
/* st: era 'p' (case puniche, tetto piano) o 'r' (case romane, tegole); vb quota di isolati lasciati alle rovine dei punici; rov quota di case cadute; fuoco quota di case in fiamme; cant quota di isolati in cantiere;
   mon: siti dei monumenti liberi; tetti quota di tetti a tegole; orti quota di isolati-orto */
function quartiere3(G,st,fx){ S_ERBA=!!st.erba; var X, Z, rom=st.era==='r', x0=-310, x1=450, z0=-232, z1=62, F=[];
  function ok(x,z){ return kt.bacino(x,z)<-10&&hC(x,z)>1.1&&z<kt.zc(x)-9&&Math.hypot(x-kt.MIL[0],z-kt.MIL[1])>58&&!dentroB(x,z)&&!(st.mon&&salta(x,z)); }
  for(X=x0;X<=x1;X+=BX) lastrico(G,X,z0,X,z1,(Math.round((X-x0)/BX)%4===0)?STR*1.6:STR,rom?'#d3c9ae':'#d6ccb2');
  for(Z=z0;Z<=z1;Z+=BZ) lastrico(G,x0,Z,x1,Z,(Math.round((Z-z0)/BZ)%4===0)?STR*1.6:STR,rom?'#d3c9ae':'#d6ccb2');
  VIE3.forEach(function(v){ var L=Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1]), n=Math.round(L/4), i; G.tipo=1; for(i=0;i<n;i++){ var a0=i/n, a1=(i+1)/n, ax=v[0][0]+(v[1][0]-v[0][0])*a0, az=v[0][1]+(v[1][1]-v[0][1])*a0, bx=v[0][0]+(v[1][0]-v[0][0])*a1, bz=v[0][1]+(v[1][1]-v[0][1])*a1, dx=(bx-ax)/L*n, dz=(bz-az)/L*n, w=3.2, ha=hC(ax,az)+.16, hb2=hC(bx,bz)+.16;
      G.quad([ax-dz*w,ha,az+dx*w],[ax+dz*w,ha,az-dx*w],[bx+dz*w,hb2,bz-dx*w],[bx-dz*w,hb2,bz+dx*w],rom?'#d6ccb0':'#d9cfb4'); } G.tipo=0; });
  for(X=x0;X<x1;X+=BX) for(Z=z0;Z<z1;Z+=BZ){ var cx=X+BX/2, cz=Z+BZ/2, a0=X+STR/2+.8, a1=X+BX-STR/2-.8, b0=Z+STR/2+.8, b1=Z+BZ-STR/2-.8;
    if(!(ok(a0,b0)&&ok(a1,b0)&&ok(a0,b1)&&ok(a1,b1)&&ok(cx,cz))) continue;
    var R=dado(Math.round(X*7.3+Z*13.7)+5000), u0=hb(X,Z,1), tipo=hb(X,Z,2), alto=vicino(cx,cz), yb=Math.min(hC(a0,b0),hC(a1,b0),hC(a0,b1),hC(a1,b1),hC(cx,cz)),
        vuota=u0<(st.vb||0), eraB=vuota?'p':st.era, romB=eraB==='r', rovB=vuota?1:(st.rov||0), fuocoB=vuota?0:(st.fuoco||0);
    if(st.cant&&!vuota&&hb(X,Z,4)<st.cant&&u0<(st.vb||0)+.3){ /* isolato in cantiere: pietre squadrate, terra battuta, una gru */ var Rc=dado(Math.round(X*5+Z*11)+77); G.tipo=1; for(var q=0;q<5;q++) G.scatola(a0+3+Rc()*(a1-a0-8),yb,b0+3+Rc()*(b1-b0-8),2.2+Rc()*1.6,.9+Rc()*.9,1.8+Rc()*1.2,Rc()*.4,mix('#d8cdb4','#c4b896',Rc())); G.tipo=3; G.quad([a0,yb+.15,b0],[a0,yb+.15,b1],[a1,yb+.15,b1],[a1,yb+.15,b0],mix('#b9ad8c','#a89a78',Rc())); G.tipo=0; if(hb(X,Z,5)<.3) kt.gru(G,cx,cz,hC,Rc); continue; }
    if(tipo<(st.orti==null?.13:st.orti)){ /* orto: terra scura, filari e palme; la casetta resta */ G.tipo=3; var y0=Math.max(hC(a0,b0),hC(a1,b1))+.15; G.quad([a0,y0,b0],[a0,y0,b1],[a1,y0,b1],[a1,y0,b0],mix('#7d8a4a','#8f9a58',hb(X,Z,6))); G.tipo=0;
      for(var k=0;k<5;k++){ var px=a0+3+hb(X,Z,10+k)*(a1-a0-6), pz=b0+3+hb(X,Z,20+k)*(b1-b0-6); if(hb(X,Z,30+k)<.6) kt.palma(G,px,pz,hC,dado(k+Math.round(X)),.8); else kt.cipresso(G,px,pz,hC,dado(k+Math.round(Z))); }
      var rc=a0+hb(X,Z,7)*(a1-a0-9); if(hb(X,Z,8)<rovB) ruderi(G,rc+4,b1-5,8,6,y0,rovB,dado(Math.round(X+Z)+3)); else kt.casa(G,rc+4,y0,b1-5,8,6,3.8,0,{R:dado(Math.round(X+Z)+3),senzaDettagli:1,tetto:romB,tegola:TEG[Math.floor(hb(X,Z,9)*5)]}); continue; }
    var dA=8+R()*3, dB=8+R()*3, rows=[[b0+dA/2,dA],[b1-dB/2,dB]], cortile=(b1-b0)-dA-dB;
    rows.forEach(function(rw,ri){ var u=a0; while(u<a1-4){ var w=Math.min(a1-u,6+R()*4); if(a1-u-w<4) w=a1-u; var h0=R(), hP=alto?10+h0*8:5+h0*7, hR=alto?10+h0*8:4+h0*5, hcasa=romB?hR:hP, cxh=u+w/2, col=CAL[Math.floor(R()*CAL.length)], teg=TEG[Math.floor(R()*TEG.length)], sd=R()<.25, hr=hb(cxh,rw[0]+ri*3,11), hf=hb(cxh,rw[0]+ri*3,12), Rh=dado(Math.round(cxh*17+rw[0]*5)+9), ht=hb(cxh,rw[0],13), hd=hb(cxh,rw[0],14); u+=w;
        if(vicinoVia(cxh,rw[0])||(st.mon&&distSeg(cxh,rw[0],ACQ[0],ACQ[1])<9)) continue;
        var caduta=hr<rovB, fuoco=!caduta&&hf<(typeof fuocoB==='function'?fuocoB(cxh,rw[0]):fuocoB);
        if(caduta){ ruderi(G,cxh,rw[0],w,rw[1],yb,rovB,Rh); continue; }
        kt.casa(G,cxh,yb,rw[0],w,rw[1],hcasa,0,{R:Rh,col:fuoco?mix(col,'#4a3a30',.5):col,tetto:romB&&!alto&&!(st.senzaTetto&&hb(cxh,rw[0],17)<st.senzaTetto)?ht<(st.tetti==null?.9:st.tetti):false,tegola:teg,senzaDettagli:sd||hd<.2});
        if(fuoco){ F.push([cxh,yb+hcasa,rw[0],hcasa,w,rw[1]]); G.tipo=0; G.quad([cxh-w/2+.4,yb+hcasa+.15,rw[0]-rw[1]/2+.4],[cxh-w/2+.4,yb+hcasa+.15,rw[0]+rw[1]/2-.4],[cxh+w/2-.4,yb+hcasa+.15,rw[0]+rw[1]/2-.4],[cxh+w/2-.4,yb+hcasa+.15,rw[0]-rw[1]/2+.4],(hb(cxh,rw[0],15)<.4?mix('#26201b','#3a302a',hr):mix('#c4501c','#e8802c',hr))); } } });
    if(cortile>2){ G.tipo=3; var yc=yb+.2; G.quad([a0,yc,b0+dA],[a0,yc,b1-dB],[a1,yc,b1-dB],[a1,yc,b0+dA],mix('#cdbd94','#b5a577',hb(X,Z,15))); G.tipo=0; if(hb(X,Z,16)<.55&&rovB<.6) kt.palma(G,cx+(hb(X,Z,17)-.5)*10,cz+(hb(X,Z,18)-.5)*2,hC,dado(Math.round(X)+1),.7); }
    if(rovB>0) kt.cespugli(G,{n:Math.round(1+rovB*3+(st.erba||0)*3),x0:a0,x1:a1,z0:b0,z1:b1,seme:Math.round(X*3+Z)}); }
  if(fx) fx.F=F; return F; }
/* siti dei monumenti romani (liberi da case dall'età di Augusto compiuta) */
var SITI={terme:[175,22],circo:[-105,-72],foro:[20,-65]};
function salta(x,z){ return (x>120&&x<235&&z>-30&&z<60)||(x>-185&&x<-25&&z>-98&&z<-46)||(x>-20&&x<62&&z>-90&&z<-40); }
/* ---- porti, mura, collina ---- */
function banchine(G,rom,rov){ var i, MIL=kt.MIL, COM=kt.COM, zm=kt.zc(COM[0]); G.tipo=1;
  for(i=0;i<46;i++){ var th=i/46*2*PI; if(Math.abs(Math.atan2(Math.sin(th-PI),Math.cos(th-PI)))<.3) continue; var r=37.6, x=MIL[0]+cos(th)*r, z=MIL[1]+sin(th)*r; G.scatola(x,.85,z,5,.7,3.4,-th+PI/2,'#dfd3b6'); }
  [-1,1].forEach(function(l){ var x=COM[0]+l*19.6; G.scatola(x,.85,(zm+46)/2,3,.7,zm+56,0,'#dfd3b6'); for(i=0;i<6;i++){ var zz=4+i*11; G.scatola(x-l*4.5,.85,zz,9,.6,1.8,0,'#d3c7a8'); } });
  G.scatola(COM[0],.85,-11.5,38,.7,3,0,'#dfd3b6'); G.tipo=0;
  [-1,1].forEach(function(l){ for(i=0;i<6;i++){ var zz=-2+i*11.5, x=COM[0]+l*24.2; if(rov) ruderi(G,x,zz,7,9.6,hC(x,zz),rov,dado(i+l*9+40)); else kt.casa(G,x,hC(x,zz),zz,7,9.6,4.4,0,{R:dado(i+l*9+40),col:CAL[(i+3)%CAL.length],tetto:!!rom,tegola:TEG[i%5],senzaDettagli:1}); } });
  var zq=kt.zc(COM[0]); G.tipo=1; G.scatola(COM[0]-26,.3,zq+34,3.4,1,62,0,'#d3c7a8'); G.scatola(COM[0]+26,.3,zq+34,3.4,1,62,0,'#d3c7a8'); G.tipo=0; }
function porti3(G,rom,rov){ if(!rov) return kt.porti(G,{tetti:rom});
  var R=dado(33), MIL=kt.MIL, COM=kt.COM, i, zm=kt.zc(COM[0]); G.tipo=1; G.cilindro(MIL[0],1,MIL[1],5.4,4.2,'#d3c7a8',18); for(i=0;i<9;i++){ var a2=i*.7; G.scatola(MIL[0]+cos(a2)*4.6,4,MIL[1]+sin(a2)*4.6,1.4+R()*1.6,.5+R()*1.4,1.2+R()*1.4,R()*3,mix('#d3c7a8','#8e8270',R())); } G.tipo=0; kt.cespugli(G,{n:4,x0:MIL[0]-5,x1:MIL[0]+5,z0:MIL[1]-5,z1:MIL[1]+5,seme:3});
  [-1,1].forEach(function(l){ ruderi(G,COM[0]+l*24,zm-2,6,6,hC(COM[0]+l*24,zm-2),1,R); });
  for(i=0;i<18;i++){ var th=i/18*2*PI+.1, r=43, x=MIL[0]+cos(th)*r, z=MIL[1]+sin(th)*r; ruderi(G,x,z,6.5,11,hC(x,z),rov,R); }
  for(i=0;i<5;i++){ var zz=-4+i*14; [-1,1].forEach(function(l){ var x=COM[0]+l*(18+7.5); ruderi(G,x,zz,8,11,hC(x,zz),rov,R); }); } }
function collina(G,o){ var B=kt.BIRSA, hb0=hC(B[0],B[1]), i, sw=[[-1,0],[1,0],[0,-1],[0,1]]; G.tipo=3; sw.forEach(function(q){ var hx=q[0]?37:32, hz=q[1]?32:37, ex=q[0]?q[0]*(hx+6):0, ez=q[1]?q[1]*(hz+6):0, px=q[0]?0:1, pz=q[1]?0:1; G.quad([B[0]+q[0]*hx-px*37,hb0-.4,B[1]+q[1]*hz-pz*32],[B[0]+q[0]*hx+px*37,hb0-.4,B[1]+q[1]*hz+pz*32],[B[0]+ex+px*43,hb0-6.9,B[1]+ez+pz*37],[B[0]+ex-px*43,hb0-6.9,B[1]+ez-pz*37],'#b3a784'); }); G.tipo=1; G.scatola(B[0],hb0-7,B[1],74,7,64,0,'#b9ab8a'); G.scatola(B[0],hb0-1,B[1],60,2.2,50,0,'#d9ccb0'); G.scatola(B[0],hb0+1.2,B[1],52,1.8,42,0,'#e2d7bd');
  for(i=0;i<7;i++) G.scatola(B[0],hb0-1+i*.5,B[1]+25+(7-i)*1,16,.6,1.4,0,'#e8dec6'); G.tipo=0;
  if(o.rov){ var R=dado(61); G.tipo=1; G.scatola(B[0]-1,hb0+3,B[1]-3,22,1,30,0,'#e0d5bb'); for(i=0;i<5;i++) G.cilindro(B[0]-9+i*4.4+R()*.6,hb0+4,B[1]-8+R()*3,.8,R()<.4?7:2.5+R()*3,'#efe6d2',10,.6); for(i=0;i<14;i++) G.scatola(B[0]-12+R()*26,hb0+4,B[1]-16+R()*26,.9+R()*2.2,.4+R()*.9,.9+R()*1.8,R()*3,mix('#e0d5bb','#b4a98c',R())); G.tipo=0; kt.cespugli(G,{n:10,x0:B[0]-24,x1:B[0]+24,z0:B[1]-20,z1:B[1]+20,seme:8}); }
  else { kt.tempio(G,B[0]-1,hb0+3,B[1]-3,18,26,0,{h:10,n:6}); if(o.due) kt.tempio(G,B[0]+22,hb0+3,B[1]+6,10,16,0,{h:7,n:4});
    G.tipo=1; [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.scatola(B[0]+q[0]*24,hb0+3,B[1]+q[1]*19,1.6,6,1.6,0,'#efe6d2'); }); G.tipo=0; } }
/* il muro punico: triplo verso terra, alto 45 piedi (circa 13 m), torri ogni 200 piedi (Appiano 95); qui bastano due file; rov: ridotto a un muretto */
var MURA_P=[[-300,-222],[-110,-272],[70,-292],[250,-272],[440,-210]];
function muroPunico(G,rov){ [0,1].forEach(function(k){ kt.muro(G,MURA_P.map(function(p){ return [p[0],p[1]-k*13]; }),rov?(k?1.6:2.4):(k?10:13),3.4,k?'#cfc3a6':'#d8cdb4',{h:hC,torri:rov?0:(k?0:1)}); }); }
/* le mura del 425: blocchi squadrati chiari, torri agli angoli; l'altezza non si conosce (ipotesi), il tracciato è uno schema; rotto = tratti caduti (533) o quasi spariti (dopo il 698) */
var MURA_R=[[-300,-236],[-110,-286],[70,-306],[250,-286],[440,-224]];
function muroDel425(G,rotto){ var i, R=dado(425); for(i=0;i<MURA_R.length-1;i++){ var A=MURA_R[i], B=MURA_R[i+1], n=3, k; for(k=0;k<n;k++){ var a=[A[0]+(B[0]-A[0])*k/n,A[1]+(B[1]-A[1])*k/n], b=[A[0]+(B[0]-A[0])*(k+1)/n,A[1]+(B[1]-A[1])*(k+1)/n], r=R(), alt=rotto===2?(r<.55?0:1.6+r*1.5):(rotto===1&&r<.3?2.2+r*3:6.5);
      if(alt<=0) continue; kt.muro(G,[a,b],alt,3.5,'#c9c5ba',{h:hC,torri:(rotto||k)?0:1}); } }
  if(rotto!==2){ var P=[10,-304], y=hC(P[0],P[1])-2; G.tipo=1; G.scatola(P[0]-6,y,P[1],5.4,16,6.4,0,'#e6dbc0'); G.scatola(P[0]+6,y,P[1],5.4,16,6.4,0,'#e6dbc0'); G.scatola(P[0]-7.2,y+16,P[1],7,.9,7.6,0,'#efe6d2'); G.scatola(P[0]+7.2,y+16,P[1],7,.9,7.6,0,'#efe6d2'); G.tipo=0; } }
/* campi, strade e alberi fuori dalle mura: fissi */
function campagna(G){ var i, R=dado(404);
  [[-190,-300,70,50,'#b9a45e'],[-100,-320,80,46,'#8f9f55'],[50,-330,70,40,'#9aa860'],[150,-318,70,46,'#c0aa62'],[-40,-300,40,28,'#a8a85e'],[240,-300,64,44,'#8fa056'],[330,-270,70,44,'#b7a35d']].forEach(function(q){ var y=hC(q[0],q[1])+.2; G.tipo=3; G.quad([q[0]-q[2]/2,y,q[1]-q[3]/2],[q[0]-q[2]/2,y,q[1]+q[3]/2],[q[0]+q[2]/2,y+.1,q[1]+q[3]/2],[q[0]+q[2]/2,y+.1,q[1]-q[3]/2],q[4]); G.tipo=0; });
  G.tipo=1; (function(){ var ax=10, n=24, i; for(i=0;i<n;i++){ var z0=-304-i*4, z1=z0-4, ha=hC(ax,z0)+.14, hb2=hC(ax,z1)+.14; G.quad([ax-3,ha,z0],[ax+3,ha,z0],[ax+3,hb2,z1],[ax-3,hb2,z1],'#d3c9ae'); } })(); G.tipo=0;
  for(i=0;i<26;i++){ var x=-250+R()*620, z=-340+R()*70; if(R()<.5) kt.cipresso(G,x,z,hC,R); else kt.palma(G,x,z,hC,R,.9); } }
function alberiFissi(G){ var R=dado(3), n=0, t=0; while(n<150&&t++<3000){ var x=-300+R()*730, z=-232+R()*290; if(hC(x,z)<1.3||kt.bacino(x,z)>-7||z>kt.zc(x)-6||dentroB(x,z)) continue; if(R()<.55) kt.palma(G,x,z,hC,R,.9); else kt.cipresso(G,x,z,hC,R); n++; } }
/* ---- navi ---- */
var NAV=[], MOLO=null;      /* registro delle navi e del molo, per il controllo che nessuno scafo tocchi molo o altri scafi (24 dicembre 2026) */
function flotta(G,o){ var MIL=kt.MIL, i;
  (o.galee||[]).forEach(function(q){ NAV.push({x:q[0],z:q[1],ry:q[2],hl:12.4*(q[3]||1.25),hw:2.5*(q[3]||1.25),t:'g'}); PL.galea(G,{x:q[0],z:q[1],y:.5,ry:q[2],k:q[3]||1.25,fine:8,remi:q[4]||false,vela:q[5]===1,albero:q[5]===1,col:o.colG}); });
  if(o.rotonda) for(i=0;i<o.rotonda;i++){ var th=.35+i*(2*PI-.7)/o.rotonda+((i*7)%3)*.02, r=27; PL.galea(G,{x:MIL[0]+cos(th)*r,z:MIL[1]+sin(th)*r,y:.55,ry:-th+PI,k:.72,fine:8,remi:false,vela:false,albero:false,col:o.colG}); }
  (o.onerarie||[]).forEach(function(q){ NAV.push({x:q[0],z:q[1],ry:q[2],hl:11*(q[3]||.8)*1.6,hw:3.3*(q[3]||.8)*1.6,t:'o'}); PL.oneraria(G,{x:q[0],z:q[1],y:.5,ry:q[2],k:(q[3]||.8)*1.6,fine:8,carico:q[4]!==0,vela:q[5]||o.vela,scafo:o.scafo}); }); }
var ON_PORTO=[[kt.COM[0]-10,12,-PI/2,.8],[kt.COM[0]+9,30,-PI/2,.8],[kt.COM[0]-9,44,-PI/2,.8],[kt.COM[0]+10,3,-PI/2,.6]], ON_MARE=[[40,95,-.4,.85,1],[130,110,-.15,.85],[-40,120,.2,.8],[230,105,-.3,.85],[-10,150,.1,.8],[90,150,-.2,.85],[300,125,-.1,.85]];
/* ---- i monumenti romani ---- */
function monconi(G,x,z,w,d,n,R){ var i; G.tipo=1; for(i=0;i<n;i++){ var t=i/n*4, lato=Math.floor(t), u=t-lato, px=lato%2===0?x-w/2+u*w:x+(lato===1?w/2:-w/2), pz=lato%2===1?z-d/2+u*d:z+(lato===0?-d/2:d/2); G.scatola(px,hC(px,pz)-.2,pz,2+R()*4,.5+R()*2.6,1.6+R()*2.4,R()*3,mix('#d8cdb4','#8e8270',R()*.8)); }
  for(i=0;i<10;i++){ var qx=x+(R()-.5)*w, qz=z+(R()-.5)*d; G.scatola(qx,hC(qx,qz)-.1,qz,1+R()*2.2,.4+R()*.9,1+R()*2,R()*3,mix('#d8cdb4','#8e8270',R())); } G.tipo=0; kt.cespugli(G,{n:8,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,seme:Math.round(x)}); }
function monumenti(G,rov){ var yt=hC(175,22)+.3, i, yf=hC(20,-65), R0=dado(99);
  if(rov>.85){ monconi(G,175,22,96,64,16,R0); monconi(G,SITI.circo[0],SITI.circo[1],160,40,20,R0); }
  else { kt.terme(G,175,22,yt,rov>.45); kt.circo(G,SITI.circo[0],SITI.circo[1],hC(SITI.circo[0],SITI.circo[1])+.2,150);
    (function(){ var cx=SITI.circo[0], cz=SITI.circo[1], yc=hC(cx,cz)+.2, u; [-1,1].forEach(function(sg){ var vani=[]; for(u=5;u<145;u+=7.5) vani.push({u:u,w:4.6,b:0,h:9,arco:1}); G.tipo=1; G.pannello([cx-75,cz+sg*19],[cx+75,cz+sg*19],yc,yc+(rov>.45?8:16),vani,3,[0,-sg],'#d8cdb4'); G.tipo=0; }); })(); }
  kt.acquedotto(G,ACQ[0],ACQ[1],4,rov>.85?10:24);
  if(rov>.85){ for(i=0;i<5;i++){ var qx=20+(R0()-.5)*60, qz=-65+(R0()-.5)*40; G.tipo=1; G.scatola(qx,hC(qx,qz)-.2,qz,2+R0()*3,.6+R0()*2,2+R0()*3,R0()*3,mix('#d8cdb4','#8e8270',R0())); G.tipo=0; } return; }
  G.tipo=1; G.scatola(20,yf-3,-65,70,3.4,48,0,'#d6c9a8'); G.tipo=0; kt.casa(G,20,yf+.4,-78,50,12,9,0,{tetto:1,R:dado(5),col:'#efe6d2'}); for(i=0;i<8;i++) G.cilindro(-3+i*6.6,yf+.4,-71.5,.6,8,'#f1e9d6',9,.5); }
/* ---- la città: la base, uguale in tutti gli stati ---- */
function base(G,st){ kt=PL.kt; PL.scala=3; terra3(G); var fx={}; quartiere3(G,st,fx); collina(G,{due:st.due,rov:st.collinaRov}); banchine(G,st.era==='r',st.portoRov); porti3(G,st.era==='r',st.portoRov); campagna(G); alberiFissi(G); return fx; }
/* ---- gli stati ---- */
var STATI={
  punica:{era:'p'}, assedio:{era:'p',fuoco:function(x,z){ return Math.hypot(x-70,z+70)<72?.5:0; }}, fuoco:{era:'p',fuoco:function(x,z){ return .42+.4*(1-Math.min(1,Math.hypot(x-60,z+70)/230)); }},
  vuoto:{era:'p',rov:1,collinaRov:1,portoRov:.9}, gracco:{era:'p',rov:1,collinaRov:1,portoRov:.9,erba:1},
  augusto:{era:'r',vb:.5,cant:.35,tetti:.9,collinaRov:0,portoRov:0},
  africana:{era:'r',vb:0,due:true,mon:true}, mura:{era:'r',vb:0,due:true,mon:true}, vandali:{era:'r',vb:0,due:true,mon:true}, porto455:{era:'r',vb:0,due:true,mon:true},
  belisario:{era:'r',vb:0,due:true,mon:true}, svuota:{era:'r',vb:0,due:true,mon:true,rov:.5,erba:1,portoRov:.5,senzaTetto:.45,collinaRov:0}, cava:{era:'r',vb:0,due:true,mon:true,rov:.93,erba:1,portoRov:.9,senzaTetto:.8,collinaRov:1}
};
function insegna(G,x,z,col,k){ var y=hC(x,z), h=7*(k||1); G.tipo=6; G.cilindro(x,y,z,.25*(k||1),h,'#5a3a20',5); G.tipo=0; G.quad([x,y+h,z],[x+4.2*(k||1),y+h-.4,z+.3],[x+4.2*(k||1),y+h-2.8*(k||1),z+.3],[x,y+h-2.8*(k||1),z],col); G.quad([x,y+h,z],[x,y+h-2.8*(k||1),z],[x+4.2*(k||1),y+h-2.8*(k||1),z+.3],[x+4.2*(k||1),y+h-.4,z+.3],mix(col,'#6E5200',.3)); }
var SOLE_ALTO={raggio:300,nb:.1}, SOLE_TRAMONTO={raggio:300,nb:.1,sole:[-.72,.2,.38],csole:[1.6,.84,.46],ccielo:[.5,.46,.66],isole:1.1,icielo:.8,amb:.2,espo:1.08};
var FIG={rom:{veste:'#a83a2e',calzoni:'#7a5a3a',corazza:'#8d939a',elmo:'#a9afb4',cresta:'#c9a24a',scudo:{col:'#8f2a22',bordo:'#e6cb84'},maniche:true},
  van:{veste:ORO,calzoni:'#7a6a4a',capelli:'#c9a24a',barba:1,barbacol:'#b8923c',maniche:true,pelle:'#d9a07a',scudo:{tondo:1,col:ORO,bordo:OROS}},
  biz:{veste:'#a8372c',calzoni:'#3d4a6a',corazza:'#9a9a9a',elmo:'#b5883a',cresta:'#a8372c',scudo:{col:'#a8372c',bordo:'#e6cb84',tondo:1},maniche:true},
  civ:[{veste:'#c7a877'},{veste:'#a8553d',manto:'#6d5238'},{veste:'#6f8a86'},{veste:'#d8c9a4',manto:'#8a3a2c'},{veste:'#8c7a4e'},{veste:'#e8dcc0',manto:'#7a3a5a'}]};
/* una persona, ingrandita (le figure a 3 px per metro sarebbero puntini): k = ingrandimento; il disegno dice che sono ingrandite */
function persona(G,tipo,x,z,ry,posa,k,o){ var b=FIG[tipo]; if(tipo==='civ') b=FIG.civ[Math.floor(Math.abs(x*7+z)*3)%6];
  PL.uomo(G,Object.assign({x:x,z:z,y:hC(x,z)+.1,ry:ry||0,posa:posa||'fermo',alto:1.8*(k||2.4),fine:8},b,o||{})); }
function carroSu(G,x,z,ry,R,k,carico){ var y=hC(x,z); inserisci(G,function(g){ PL.carro(g,0,0,0,R,0); if(carico){ var P=new PL.Penna(g,M0(),8); P.arto(V(-1.2,1.9,.1),V(1.2,1.9,.1),.42,.42,'#efe6d2'); P.arto(V(-1.2,1.9,.1),V(-1.3,1.9,.1),.45,.45,'#d8cdb4'); } },x,y,z,ry,k||2.2); }
function piazza(G){ var A=[[8,-30],[8,-66],[62,-66],[62,-30]]; G.tipo=1; G.quad([A[0][0],hC(A[0][0],A[0][1])+.1,A[0][1]],[A[1][0],hC(A[1][0],A[1][1])+.1,A[1][1]],[A[2][0],hC(A[2][0],A[2][1])+.1,A[2][1]],[A[3][0],hC(A[3][0],A[3][1])+.1,A[3][1]],'#dcd2b6'); G.tipo=0; }
/* ============ le tavole ============ */

/* ---- il controllo: nessuna nave tocca il molo, la riva o un'altra nave (margine di 1,5 m) ---- */
function rettPts(r){ var c=cos(r.ry), s=sin(r.ry); return [[-r.hl,-r.hw],[r.hl,-r.hw],[r.hl,r.hw],[-r.hl,r.hw]].map(function(p){ return [r.x+p[0]*c+p[1]*s, r.z-p[0]*s+p[1]*c]; }); }
function sovrap(A,B,m){ var P=[rettPts(A),rettPts(B)], i, j, k; for(k=0;k<2;k++) for(i=0;i<4;i++){ var a=P[k][i], b=P[k][(i+1)%4], nx=-(b[1]-a[1]), nz=b[0]-a[0], l=Math.hypot(nx,nz); nx/=l; nz/=l; var mn=[1e9,1e9], mx=[-1e9,-1e9]; for(j=0;j<2;j++) P[j].forEach(function(q){ var d=q[0]*nx+q[1]*nz; mn[j]=Math.min(mn[j],d); mx[j]=Math.max(mx[j],d); }); if(mx[0]+m<mn[1]||mx[1]+m<mn[0]) return false; } return true; }
function acqua(x,z){ return kt.bacino(x,z)>0||z>kt.zc(x); }
function controllaNavi(){ var i, j, brutti=0; for(i=0;i<NAV.length;i++){ var n=NAV[i]; if(MOLO&&sovrap(n,MOLO,2)){ brutti++; console.log('NAVE-SUL-MOLO',Math.round(n.x),Math.round(n.z)); }
    for(j=i+1;j<NAV.length;j++) if(sovrap(n,NAV[j],1.5)){ brutti++; console.log('NAVI-SI-TOCCANO',Math.round(n.x),Math.round(n.z),Math.round(NAV[j].x),Math.round(NAV[j].z)); }
    var c=cos(n.ry), s=sin(n.ry); [-.85,0,.85].forEach(function(f){ var x=n.x+f*n.hl*c, z=n.z-f*n.hl*s; if(!acqua(x,z)){ brutti++; console.log('NAVE-A-TERRA',Math.round(x),Math.round(z)); } }); }
  console.log('controllo navi: '+NAV.length+' scafi, '+brutti+' problemi'); }

/* gente a piedi lungo la via della riva, sulle banchine e in qualche via: figure ingrandite, 24 dicembre 2026 */
function gente(G,st){ var R=dado(77), i, n=st.rov>=.9?4:st.rov>=.5?10:26; for(i=0;i<n;i++){ var x=-110+i*(340/n)+R()*8, z=kt.zc(x)-8.5+(R()-.5)*3.2, fu=i%2; persona(G,'civ',x,z,fu?PI/2:-PI/2,fu?'passo1':'passo2',2.7,{fine:5}); }
  if(!(st.rov>=.5)){ var q=kt.COM[0]+23; for(i=0;i<6;i++) persona(G,'civ',q+1.5+(i%2)*2,6+i*6,PI/2,i%2?'passo1':'passo2',2.6,{fine:5}); } }
function stato(v,sto){ NAV.length=0; MOLO=null; var G=new S(), st=STATI[sto], fx=base(G,st); piazza(G); gente(G,st); if(st.era==='p') muroPunico(G,st.rov); if(st.mon) monumenti(G,st.rov||0); return {G:G,st:st,F:fx.F}; }
/* fiamme sulle case che bruciano; ogni tanto una colonna di fumo; fuochi = luci puntiformi (poche) */
function incendio(G,F,R,k,fumo){ var fu=[]; F.forEach(function(q,i){ var nera=hb(q[0],q[2],15)<.4, t=hb(q[0],q[2],16); if(nera){ if(t<.5) colonnaFumo(G,q[0],q[1]+2,q[2],7,R,.5,.5,true); return; }
    var g=t<.35?.55:t<.8?1:1.7; fiamme(G,q[0]+(t-.5)*3,q[1]-.3,q[2],(2+q[3]*.4*k)*g,R,t<.35?2:4,1.5+g*.5); if(t>.6) colonnaFumo(G,q[0],q[1]+4,q[2],10+Math.round(g*4),R,.9*g,.7,true); if(i%38===0) fu.push({x:q[0],y:q[1]+4,z:q[2],col:'#ff8a30',f:2.4,d:46}); }); return fu; }
var COL_ROM={scafo:'#5d3a24',fascia:'#a8372c',bordo:'#3d2616',vela:'#b0382c',tenda:'#a8372c'}, COL_VAN={scafo:'#7b4a2a',fascia:ORO,bordo:'#4e2f1c',vela:ORO,tenda:'#8a6a1e',segno:OROS}, COL_BIZ={scafo:'#5a3a2a',fascia:'#a8372c',bordo:'#3d2616',vela:'#a8372c',tenda:'#a8372c'};
/* la flotta di Roma e la diga di Scipione (Appiano, Libica 121: 24 piedi in cima e il quadruplo alla base: nel disegno è più larga, per vederla) */
function diga(G){ var A=[-134,64], B=[-102,114], dx=B[0]-A[0], dz=B[1]-A[1], L=Math.hypot(dx,dz), ry=Math.atan2(-dz,dx); MOLO={x:(A[0]+B[0])/2,z:(A[1]+B[1])/2,ry:ry,hl:L/2,hw:5.5}; G.tipo=1; G.scatola((A[0]+B[0])/2,-.9,(A[1]+B[1])/2,L,2.2,11,ry,'#cdbf9f'); G.scatola((A[0]+B[0])/2,-.9,(A[1]+B[1])/2,L,3.6,6,ry,'#d8cdb4'); G.tipo=0; }
function flottaRomana(G){ var i, g=[]; for(i=0;i<8;i++) if(i!==1) g.push([-165+i*50,108+(i%2)*6,PI,1.3]);      /* la seconda stava sul molo */ for(i=0;i<6;i++) g.push([-140+i*56,134+(i%2)*5,PI,1.3]); flotta(G,{galee:g,colG:COL_ROM,onerarie:[[-110,160,PI,.8,0,'#d8cdb0'],[20,165,PI,.8,0,'#d8cdb0'],[150,158,PI,.8,0,'#d8cdb0']]}); }
function campoRomano(G){ var i, j, R=dado(146); for(i=0;i<7;i++) for(j=0;j<3;j++){ var x=-90+i*28+R()*4, z=-322-j*7+R()*2, y=hC(x,z); G.tetto(x,y,z,6.5,5,2.6,0,'#efe6d0','#e6dcc2',.2); }
  G.tipo=1; G.scatola(40,hC(40,-316)-.4,-316,220,2,3,0,'#a98f66'); G.scatola(40,hC(40,-346)-.4,-346,220,2,3,0,'#a98f66'); G.tipo=0; for(i=0;i<4;i++) insegna(G,-60+i*70,-318,'#a8372c',1.2);
  [[-30,-280],[80,-292],[180,-282]].forEach(function(q){ var y=hC(q[0],q[1]), R2=dado(q[0]); G.tipo=6; G.scatola(q[0],y,q[1],7,15,6,0,'#7a5a38'); G.scatola(q[0],y+15,q[1],8,.6,7,0,'#5a3a20'); G.tipo=0; G.quad([q[0]-3.5,y+15.6,q[1]+3.2],[q[0]+3.5,y+15.6,q[1]+3.2],[q[0]+3.5,y+18,q[1]+3.2],[q[0]-3.5,y+18,q[1]+3.2],'#a8372c'); }); }
function assedio(v){ var r=stato(v,'assedio'), G=r.G, R0=dado(70); incendio(G,r.F,R0,.9,5);
  flottaRomana(G); diga(G); campoRomano(G); flotta(G,{rotonda:10,onerarie:[[kt.COM[0]-10,12,-PI/2,.8],[kt.COM[0]+9,30,-PI/2,.8]]});
  var R=dado(7); [[60,-62],[84,-80],[44,-72],[96,-52],[26,-88]].forEach(function(p,i){ colonnaFumo(G,p[0],hC(p[0],p[1])+8,p[1],12,R,.55,.6,true); });
  [[50,-56,'passo1'],[56,-62,'passo2'],[62,-70,'passo1'],[68,-76,'passo2'],[74,-84,'passo1'],[44,-52,'passo2'],[52,-66,'passo1']].forEach(function(q,i){ persona(G,'rom',q[0]+(i%2)*3,q[1],-PI/2-.5,q[2],2.7,{fine:7}); });
  return esci(G,v,SOLE_ALTO); }
Q.assedio3=function(){ return assedio(0); }; Q.assedio3_v=function(){ return assedio(1); };

function Qp(v){ var r=stato(v,'punica'); flotta(r.G,{rotonda:10,onerarie:ON_PORTO.concat(ON_MARE)}); return esci(r.G,v,SOLE_ALTO); }
Q.punica3=function(){ return Qp(0); }; Q.punica3_v=function(){ return Qp(1); };
function fuoco(v){ var r=stato(v,'fuoco'), G=r.G, R=dado(146), fu=incendio(G,r.F,R,1.25,4);
  flottaRomana(G); diga(G); campoRomano(G); flotta(G,{rotonda:5});
  return esci(G,v,Object.assign({},SOLE_TRAMONTO,{fuochi:fu.slice(0,24)})); }
Q.fuoco3=function(){ return fuoco(0); }; Q.fuoco3_v=function(){ return fuoco(1); };
function vuoto(v,sto){ var r=stato(v,sto||'vuoto'), G=r.G; diga(G); return {G:G,r:r}; }
function Qv(v){ var o=vuoto(v); flotta(o.G,{onerarie:[[40,130,-.1,.7,0],[-150,150,.2,.7,0]]}); return esci(o.G,v,SOLE_ALTO); }
Q.vuoto3=function(){ return Qv(0); }; Q.vuoto3_v=function(){ return Qv(1); };
/* Gracco, 122 a.C.: sul terreno sgombro i picchetti delle misure (ingranditi: a 3 pixel per metro un picchetto vero non si vedrebbe), alcuni strappati */
function gracco(v){ var o=vuoto(v,'gracco'), G=o.G, R=dado(122), x, z, n=0;
  for(x=-120;x<=250;x+=30) for(z=-200;z<=20;z+=30){ if(dentroB(x,z)||kt.bacino(x,z)>-8||z>kt.zc(x)-12||Math.hypot(x-kt.MIL[0],z-kt.MIL[1])<58) continue; var y=hC(x,z), tolto=R()<.14;
    G.tipo=6; if(tolto){ var a=R()*6.28; G.scatola(x+cos(a)*2,y+.2,z+sin(a)*2,5,.5,.6,a,'#8a6a3a'); } else { G.cilindro(x,y,z,.38,5.2,'#8a6a3a',5); G.quad([x,y+5.2,z],[x+3.2,y+4.9,z+.2],[x+3.2,y+3.4,z+.2],[x,y+3.7,z],'#a8372c'); } G.tipo=0; n++; }
  [-210,-150,-90,-30,30].forEach(function(zz){ lastrico(G,-125,zz,255,zz,1.3,'#e8dcc0'); }); for(x=-120;x<=250;x+=60) lastrico(G,x,-210,x,30,1.3,'#e8dcc0');
  flotta(G,{onerarie:[[100,150,-.1,.7,0]]}); return esci(G,v,SOLE_ALTO); }
Q.gracco3=function(){ return gracco(0); }; Q.gracco3_v=function(){ return gracco(1); };
var ON_GRANO=ON_PORTO.concat(ON_MARE);
function cantieri(G){ var R=dado(29); [[-40,-20],[95,-35],[180,-60],[-120,-40],[10,10],[230,0]].forEach(function(q){ kt.gru(G,q[0],q[1],hC,R); }); }
function augusto(v){ var r=stato(v,'augusto'), G=r.G; cantieri(G); flotta(G,{onerarie:ON_PORTO.slice(0,2).concat(ON_MARE.slice(0,3))}); return esci(G,v,SOLE_ALTO); }
Q.augusto3=function(){ return augusto(0); }; Q.augusto3_v=function(){ return augusto(1); };
function romana(v,sto,extra){ var r=stato(v,sto), G=r.G; if(extra) extra(G,r); return esci(G,v,SOLE_ALTO); }
Q.africana3=function(){ return romana(0,'africana',function(G){ flotta(G,{rotonda:4,onerarie:ON_GRANO}); }); }; Q.africana3_v=function(){ return romana(1,'africana',function(G){ flotta(G,{rotonda:4,onerarie:ON_GRANO}); }); };
function mura(v,vand){ return romana(v,'mura',function(G){ muroDel425(G,0); flotta(G,{rotonda:4,onerarie:ON_GRANO}); if(vand) vandali(G); }); }
function vandali(G){ var R=dado(439), i;
  /* la colonna: uomini con scudi gialli e carri, sulla via della riva davanti ai porti (persone e carri ingranditi circa 5 volte) */
  for(i=0;i<5;i++){ var xc=-20+i*48; carroSu(G,xc,kt.zc(xc)-15,0,R,4.8); }
  for(i=0;i<30;i++){ var x=-50+i*9.3, z=kt.zc(x)-8.5+(i%2?1.6:-1.6); persona(G,'van',x,z,PI/2,i%2?'passo1':'passo2',4.8,{fine:7}); } }
Q.mura3=function(){ return mura(0,0); }; Q.mura3_v=function(){ return mura(1,0); };
Q.vandali3=function(){ return mura(0,1); }; Q.vandali3_v=function(){ return mura(1,1); };
/* 455: la flotta vandala nel porto, con vele giallo oro; sulla banchina casse del bottino e gruppi di prigionieri (figure ingrandite) */
function porto455(v){ return romana(v,'porto455',function(G){ muroDel425(G,0); var R=dado(455), i;
  var vandOn=[[kt.COM[0]-10,12,-PI/2,.85,1,ORO],[kt.COM[0]+9,30,-PI/2,.85,1,ORO],[kt.COM[0]-9,44,-PI/2,.85,1,ORO],[kt.COM[0]+10,3,-PI/2,.6,1,ORO],[-60,108,-.3,.9,1,ORO],[10,120,.1,.9,1,ORO],[70,108,-.2,.9,1,ORO],[130,125,0,.9,1,ORO],[-130,130,.2,.9,1,ORO],[190,112,-.1,.9,1,ORO],[40,160,-.15,.9,1,ORO],[-90,170,.1,.9,1,ORO]];
  flotta(G,{rotonda:6,colG:COL_VAN,onerarie:vandOn});
  var qx=kt.COM[0]+23, zq=kt.zc(kt.COM[0]); G.tipo=6; for(i=0;i<9;i++) G.scatola(qx+2+(i%3)*3.6,hC(qx,10)+.9,0+Math.floor(i/3)*3.4+8,3,2.2,2.8,R()*.4,i%2?'#7a5634':'#9a7446'); G.tipo=0;
  for(i=0;i<12;i++) persona(G,'civ',qx+4+(i%4)*3.3,34+Math.floor(i/4)*4+R()*2,-PI/2+.4*(R()-.5),'fermo',2.5,{fine:6});
  for(i=0;i<4;i++) persona(G,'van',qx+1.5,26+i*5,PI,'fermo',2.6,{fine:7}); }); }
Q.porto4553=function(){ return porto455(0); }; Q.porto4553_v=function(){ return porto455(1); };
function belisario(v,fase){ return romana(v,'belisario',function(G){ muroDel425(G,1); var R=dado(533), i;
  flotta(G,{rotonda:3,colG:COL_BIZ,onerarie:[[kt.COM[0]-10,12,-PI/2,.85,1,'#d9c9a6'],[kt.COM[0]+9,30,-PI/2,.85,1,'#d9c9a6'],[-40,110,.1,.9,1,'#d9c9a6'],[60,122,-.2,.9,1,'#d9c9a6'],[150,116,-.1,.9,1,'#d9c9a6']].concat([[-110,150,0,.9,1,'#a8372c'],[0,160,.1,.9,1,'#a8372c'],[110,150,-.1,.9,1,'#a8372c']])});
  for(i=0;i<30;i++){ var x=-120+i*9, z=kt.zc(x)-8.5+(i%2?1.6:-1.6); persona(G,'biz',x,z,PI/2,i%2?'passo1':'passo2',6.4,{fine:8}); } persona(G,'biz',-8,kt.zc(-8)-17,PI/2,'fermo',7.2,{fine:9,manto:'#4a2f5a'}); }); }
Q.belisario3=function(){ return belisario(0); }; Q.belisario3_v=function(){ return belisario(1); };
function svuota(v){ return romana(v,'svuota',function(G){ muroDel425(G,2); flotta(G,{onerarie:[[-100,140,.1,.7,0],[100,150,-.1,.7,0]]}); var R=dado(698); colonnaFumo(G,-10,hC(-10,-30)+6,-30,9,R,.5,.6,false); }); }
Q.svuota3=function(){ return svuota(0); }; Q.svuota3_v=function(){ return svuota(1); };
function cava(v){ return romana(v,'cava',function(G){ muroDel425(G,2); var R=dado(700), i;
  flotta(G,{onerarie:[[kt.COM[0]-10,12,-PI/2,.85,0],[kt.COM[0]+10,30,-PI/2,.85,0,'#d8cdb0'],[-60,130,.1,.8,0],[90,140,-.1,.8,0]]});
  [[-40,25],[-20,5],[10,-15],[40,-30],[60,-18],[80,10],[110,20]].forEach(function(p,i){ carroSu(G,p[0],p[1],(i%2?0:PI)+.3,R,3.4,true); });
  for(i=0;i<6;i++){ var x=-60+R()*160, z=-120+R()*110; if(hC(x,z)<1.4) continue; G.tipo=1; G.cilindro(x,hC(x,z)+.1,z,1.2,1.3,'#efe6d2',10); G.tipo=0; }
  var gr=[[-100,-4],[-85,30]]; gr.forEach(function(q){ kt.gru(G,q[0],q[1],hC,R); }); }); }
Q.cava3=function(){ return cava(0); }; Q.cava3_v=function(){ return cava(1); };

/* ============ 24 dicembre 2026: l'incendio del 146 a.C. ============
   Appiano (Libica 127-131): Scipione prende il porto e sale verso Birsa per le tre vie, casa per casa; le case sono di sei piani; gli abitanti fuggono verso Birsa; i Romani incendiano e il fuoco avanza quartiere per quartiere; sul colle c'e' il tempio di Eshmun (Asclepio).
   La tavola di base e' scura e senza fiamme; fiamme, fumo, faville e riflessi stanno in 8 fogli trasparenti (nomi fuoco3_f0..7) che la pagina sovrappone a ciclo. Tutto schema: la linea del fuoco (davanti case intatte, dietro case arse) e' un'ipotesi che segue il racconto. */
var TXG=[]; function texFuoco(v){ if(TXG[v]) return TXG[v]; var W=128, H=256, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d'), R=dado(300+v), n=3+(v%3), i, t;
  var lingue=[]; for(i=0;i<n;i++){ var u=(i+.5)/n, alt=(.55+.45*Math.sin(Math.PI*u))*(.7+.3*R()), cx=W*(.2+.6*u)+(R()-.5)*10; lingue.push([cx,alt,W*(.12+.07*R()),(R()-.5)*28]); }
  var strati=[['rgba(120,20,8,.0)','rgba(168,36,12,.85)','rgba(196,52,16,1)',1,1],['rgba(230,90,20,0)','rgba(240,110,24,.95)','rgba(250,130,34,1)',.82,.8],['rgba(255,170,50,0)','rgba(255,200,70,.95)','rgba(255,214,96,1)',.58,.58],['rgba(255,244,200,0)','rgba(255,244,196,.8)','rgba(255,252,230,1)',.3,.32]];
  strati.forEach(function(q){ lingue.forEach(function(L){ var h=(H-10)*L[1]*q[3], w=L[2]*q[4], x0=L[0], y0=H-4, top=y0-h; var gr=g.createLinearGradient(0,y0,0,top); gr.addColorStop(0,q[2]); gr.addColorStop(.55,q[1]); gr.addColorStop(1,q[0]); g.fillStyle=gr;
      g.beginPath(); g.moveTo(x0-w,y0); g.bezierCurveTo(x0-w*1.25,y0-h*.38,x0-w*.5+L[3]*.2,y0-h*.7,x0+L[3],top); g.bezierCurveTo(x0+w*.55+L[3]*.2,y0-h*.62,x0+w*1.25,y0-h*.36,x0+w,y0); g.closePath(); g.fill(); }); });
  var cut=document.createElement('canvas'); cut.width=W; cut.height=H; return TXG[v]=new T.CanvasTexture(c); }
function fiammaK(G,x,y,z,h,R,n,largo){ G.fumi=G.fumi||[]; for(var i=0;i<n;i++){ var a=R()*6.28, d=R()*h*.35, hh=h*(.5+R()*.75), ww=hh*(.42+R()*.18)*(largo||1), m=new T.SpriteMaterial({map:texFuoco(Math.floor(R()*6)),transparent:true,depthWrite:false,opacity:.98}), sp=new T.Sprite(m); sp.position.set(x+cos(a)*d,y+hh*.46,z+sin(a)*d*.6+.05*i/n); sp.scale.set(ww,hh,1); m.rotation=(R()-.5)*.16; G.fumi.push(sp); } }
function faville(G,x,y,z,R,n,r){ for(var i=0;i<n;i++){ var f=R(); sprite(G,x+(R()-.3)*r*1.6+f*r*.8,y+f*r*1.5+R()*3,z+(R()-.5)*r,.35+R()*.5,R()<.5?'#ffd27a':'#ff9a3a',.95); } }
function baglioreSu(G,x,y,z,r,op){ sprite(G,x,y,z,r,'#ff6a1a',op); }
function progresso(x,z){ var A=kt.MIL, B=kt.BIRSA, dx=B[0]-A[0], dz=B[1]-A[1]; return ((x-A[0])*dx+(z-A[1])*dz)/(dx*dx+dz*dz); }
function lateraleDa(x,z){ var A=kt.MIL, B=kt.BIRSA, dx=B[0]-A[0], dz=B[1]-A[1], L=Math.hypot(dx,dz); return Math.abs(((x-A[0])*dz-(z-A[1])*dx)/L); }
/* la linea del fuoco: dietro (verso il porto) case arse, sul fronte fiamme alte, davanti case intatte; piu' lontano dall'asse porto-Birsa, meno fuoco */
STATI.fuoco.fuoco=function(x,z){ var p=progresso(x,z), l=lateraleDa(x,z); return (p<.92?.96:.12)*Math.max(0,1-l/300); };
STATI.assedio.fuoco=function(x,z){ var p=progresso(x,z), l=lateraleDa(x,z); return (p<.42&&p>-.1?.75:.02)*Math.max(0,1-l/260); };
function chiaviFuoco(F,fronte){ return F.map(function(q){ var p=progresso(q[0],q[2]); return {q:q,p:p,stato:p<fronte-.3?'spenta':p<fronte+.05?'viva':'inizio'}; }); }
/* un foglio di fiamme: k = numero del foglio (cambia solo il caso), fronte = dove sta il fuoco (0 porto, 1 Birsa), forza = scala delle fiamme */
function foglioFuoco(F,k,fronte,forza,tempio){ var G=new S(), R=dado(900+k*7919), K=chiaviFuoco(F,fronte), i, n=0;
  K.forEach(function(e,ix){ var q=e.q, h=q[3], fz=forza; if(e.stato==='spenta'){ if(ix%3===0) colonnaFumo(G,q[0],q[1]+1,q[2],8,R,.75*fz,.8,true); if(ix%2===0) fiammaK(G,q[0]+(R()-.5)*q[4]*.5,q[1]-.4,q[2],1.4+R()*1.3,R,2,1); if(ix%5===0) faville(G,q[0],q[1],q[2],R,2,5); return; }
    if(e.stato==='viva'){ var g=1.6+R()*1.5, w=Math.max(2,Math.round(q[4]/4));
      for(var c=0;c<w;c++) fiammaK(G,q[0]+(c/(w-.99)-.5)*q[4]*.7,q[1]-.5,q[2]+(R()-.5)*q[5]*.5,(3.2+h*.52)*g*fz*.62,R,2,1.5);
      if(ix%2===0) colonnaFumo(G,q[0],q[1]+h*.4,q[2],14,R,(1+R()*.9)*fz,.8+R()*.5,true); if(ix%3===0) faville(G,q[0],q[1]+h*.5,q[2],R,5,9); baglioreSu(G,q[0],q[1]+h*.2,q[2],13,.2); n++; return; }
    if(ix%2===0) fiammaK(G,q[0],q[1]-.3,q[2],1.6+R()*2.2,R,2,1.2); if(ix%7===0) colonnaFumo(G,q[0],q[1]+2,q[2],6,R,.45,.7,true); });
  if(tempio){ var B=kt.BIRSA, yb=hC(B[0],B[1]); for(i=0;i<9;i++){ var a=i/9*6.28; fiammaK(G,B[0]+cos(a)*13,yb+9,B[1]+sin(a)*10,7+R()*6,R,2,1.2); } colonnaFumo(G,B[0]-6,yb+14,B[1],16,R,1.9,.9,true); faville(G,B[0],yb+14,B[1],R,14,16); baglioreSu(G,B[0],yb+12,B[1],34,.2); }
  /* riflessi sul mare davanti ai quartieri che bruciano */
  for(i=0;i<16;i++){ var xx=-120+i*26+R()*14, zz=kt.zc(xx)+10+R()*40; sprite(G,xx,.6,zz,14+R()*12,'#ff7a22',.28+.12*R()); }
  return G; }
var ARSI={fuoco:{fronte:.62,forza:1.3,tempio:true}, assedio:{fronte:.3,forza:.62,tempio:false}}; var FCACHE={};
function foglio(v,sto,k){ var key=sto+v; var r=FCACHE[key]||(FCACHE[key]=stato(v,sto)); var o=ARSI[sto], G=foglioFuoco(r.F,k,o.fronte,o.forza,o.tempio), e=esci(G,v,{espo:1.1,isole:.2,icielo:.2,amb:.05});
  e.L=v?540:900; e.A=v?720:600; return e; }
/* la tavola di base: ora del giorno, case arse e accese; luci di fuoco che si riflettono sui muri (senza fiamme: stanno nei fogli) */
var NOTTE={raggio:300,nb:.1,sole:[-.72,.12,.38],csole:[.95,.34,.16],ccielo:[.2,.17,.32],isole:.6,icielo:.3,amb:.05,espo:1.15};
function puntiFuoco(F,fronte){ return chiaviFuoco(F,fronte).filter(function(e){ return e.stato!=='inizio'; }).map(function(e){ var q=e.q; return [q[0],q[1],q[2],+q[4].toFixed(1),+q[3].toFixed(1),e.stato==='viva'?1:0,+e.p.toFixed(2)]; }); }      // case che ardono, per le fiamme disegnate dalla pagina (25 dicembre 2026)
function luciFuoco(F,fronte,n,forza){ var K=chiaviFuoco(F,fronte).filter(function(e){ return e.stato==='viva'; }), out=[], passo=Math.max(1,Math.floor(K.length/n)); K.forEach(function(e,i){ if(i%passo===0&&out.length<n) out.push({x:e.q[0],y:e.q[1]+3,z:e.q[2],col:'#ff6420',f:forza||1.9,d:46}); }); return out; }
function Qfuoco(v){ var r=stato(v,'fuoco'), G=r.G; flottaRomana(G); diga(G); campoRomano(G); flotta(G,{rotonda:5}); scipione(G);
  var op=Object.assign({},NOTTE,{fuochi:luciFuoco(r.F,ARSI.fuoco.fronte,44).concat([{x:kt.BIRSA[0],y:hC(kt.BIRSA[0],kt.BIRSA[1])+4,z:kt.BIRSA[1]+16,col:'#ff6a24',f:1.6,d:70}]),punti:puntiFuoco(r.F,ARSI.fuoco.fronte)}); return esci(G,v,op); }
function Qassedio(v){ var r=stato(v,'assedio'), G=r.G, R0=dado(70); flottaRomana(G); diga(G); campoRomano(G); flotta(G,{rotonda:10,onerarie:[[kt.COM[0]-10,12,-PI/2,.8],[kt.COM[0]+9,30,-PI/2,.8]]});
  [[50,-56,'passo1'],[56,-62,'passo2'],[62,-70,'passo1'],[68,-76,'passo2'],[74,-84,'passo1'],[44,-52,'passo2'],[52,-66,'passo1']].forEach(function(q,i){ persona(G,'rom',q[0]+(i%2)*3,q[1],-PI/2-.5,q[2],2.7,{fine:7}); });
  var op=Object.assign({},SOLE_TRAMONTO,{csole:[1.5,.78,.42],fuochi:luciFuoco(r.F,ARSI.assedio.fronte,16,1.3),punti:puntiFuoco(r.F,ARSI.assedio.fronte)}); return esci(G,v,op); }
/* Scipione in primo piano, di spalle, sulla punta del molo, con due ufficiali (figure ingrandite circa otto volte: lo dice la nota) */
function scipione(G){ var B=kt.BIRSA, px=95, pz=kt.zc(95)-3, ang=Math.atan2(-(B[1]-pz),B[0]-px); persona(G,'rom',px,pz,ang,'fermo',9.5,{fine:10,manto:'#a8372c',elmo:null}); persona(G,'rom',px+11,pz+3,ang+.2,'fermo',7.5,{fine:8}); persona(G,'rom',px-10,pz,ang-.2,'fermo',7.5,{fine:8}); }
Q.fuoco3=function(){ return Qfuoco(0); }; Q.fuoco3_v=function(){ return Qfuoco(1); };
Q.assedio3=function(){ return Qassedio(0); }; Q.assedio3_v=function(){ return Qassedio(1); };
(function(){ for(var k=0;k<8;k++) (function(k){ Q['fuoco3_f'+k]=function(){ return foglio(0,'fuoco',k); }; Q['fuoco3_f'+k+'_v']=function(){ return foglio(1,'fuoco',k); }; if(k<6){ Q['assedio3_f'+k]=function(){ return foglio(0,'assedio',k); }; Q['assedio3_f'+k+'_v']=function(){ return foglio(1,'assedio',k); }; } })(k); })();
})();
