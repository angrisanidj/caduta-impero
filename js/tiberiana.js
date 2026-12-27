/* La Domus Tiberiana (26 dicembre 2026, giro del mattino). Fonti: src/testi/dossier/ricerca-17-4-domus-tiberiana.md, ricerca-20-mausoleo-traiano-tiberiana.md sez. 4, ricerca-25-pietre.md; pianta di OpenStreetMap (relazione 1860920) riportata
   sul modello; sezione di E. Monaco (Filetici e altri 2015, fig. 5) e rilievo di Serlorenzi e altri 2016 (fig. 2) per le altezze.
   Coordinate «di Krause»: centro (4,10; 26,34), girate di -0,7685; +x verso sud-est, +z verso sud-ovest, 1 = 10 m. Il fronte verso il Foro segue la via Nova: coordinate (s, o), s lungo la via verso est, o dalla mezzeria della via verso il colle.
   Che cosa viene dalle fonti: il contorno (OpenStreetMap), le botteghe a due piani sulla via Nova, i due ordini di arcate alti 4,3 e 7 m a circa 15 m dalla fronte delle botteghe, il clivo della Vittoria che passa sotto una volta, il criptoportico
   lungo il lato sud-est, la corte di circa 30 x 46 m con l'esedra verso il Foro (Krause, congetturale), il criptoportico centrale sotto la corte, l'edificio di Giovanni VII (Dey 2019). SCHEMA: i due gradoni di sostruzione che coprono
   l'altezza in più del colle del modello (più alto del vero), numero e forma degli archi fuori dall'ampliamento, i muri sugli altri lati, i giardini, la rovina. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.tiberiana=function(K){
var muroForato=K.muroForato, muroRotto=K.muroRotto, guscio=K.guscio, portico=K.portico, semePal=K.semePal, tmBlocchi=K.tmBlocchi, macerieBasse=K.macerieBasse;
var PRATO=K.PRATO, PRATO_L=K.PRATO_LASCIATO, MATT=K.TIB_MATT, GHI=K.TIB_GHIERA, INTON=K.TIB_INTON, MUR=K.TIB_MURATO, COLATA=K.TIB_COLATA, STU=K.TIB_STU, STU_G=K.TIB_STU_G, STU_M=K.TIB_STU_M;
var CX=4.0975, CZ=26.3425, R=-.7685, cR=Math.cos(R), sR=Math.sin(R);
var N0x=-6.35, N0z=-11.03, DNx=.936, DNz=-.352, NNx=.352, NNz=.936, RY=Math.atan2(-DNz,DNx);      // la via Nova
function V(s,o){ return [N0x+DNx*s+NNx*o, N0z+DNz*s+NNz*o]; }
function diKrause(wx,wz){ var dx=wx-CX, dz=wz-CZ; return [dx*cR-dz*sR, dx*sR+dz*cR]; }
/* i nuovi posti: la corte sta sopra il criptoportico centrale di OpenStreetMap (relazione 1856081, centro (1,65; -0,3)) */
var DX=1.6, DZ=-.25, KX0=-1.56, KX1=1.48, KZ0=-2.16, KZ1=2.41, CX0=-1.06, CX1=.98, CZ0=-1.59, CZ1=1.875, HW=1.0;

return function(B,Y0,f){
  f=f||0;
  /* fase: 1 dal 537 la peschiera asciutta, 2 dal 750 il giardino lasciato, 3 dall'800 la rovina, 4 dal 706 l'edificio di Giovanni VII nella corte senza tetti (fino al 750) */
  var secca=f>0, selv=f>=2&&f<4, rov=f===3, corteRotta=f===4||f===2||f===3, gio=f===4||f===2||f===3;
  var iSt=rov?0:(f===2?1:(secca?1:0));      // lo stucco caduto a zone (secondo tono) dal 537, mattone nudo dall'800
  var TM=rov?MATT:tinta(secca?0xc4ae8e:0xcdb894,.05), TG=rov?GHI:STU_G[secca?1:0], TMU=rov?MUR:STU_M[secca?1:0], TIN=INTON;
  /* ogni livello ha la sua tinta: in basso più scura e sporca, in cima più chiara (l'intonaco non è documentato livello per livello: schema, detto nella scheda). Dall'800 il mattone, più scuro in basso */
  function lum(c){ return .3*c.r+.59*c.g+.11*c.b; }
  function tinta(hex,tipo){ var c=RM.col(hex); c.tipo=rov?0:tipo; return c; }
  var M0=rov?tinta(0x93755a,0):tinta(secca?0xa08d70:0xac9779,.05), M1=rov?tinta(0x9e7f62,0):tinta(secca?0xb0966f:0xbda37c,.05), M2=rov?tinta(0xaa8a6b,0):tinta(secca?0xbda37e:0xc7ae88,.05);
  var OMB=RM.col(0x4e4034), PAV=RM.col(0x8a7e6c);
  /* dall'800 tre campate del lato verso il Velabro sono crollate in cima, ognuna larga un arco: il muro sotto resta, la terrazza arretra lì (schema) */
  var NB=8.93/9, NOTCH=rov?[[1,.42],[4,.68],[7,.36]].map(function(q){ return [-7.33+NB*q[0], -7.33+NB*(q[0]+1), q[1], q[0]]; }):[];
  /* i finti blocchi dello stucco: filari segnati di 2 m, giunti sfalsati, tinta appena più scura (schema; da lontano si spengono). fr: i vani da saltare [x, larghezza, dal basso, in alto] */
  function filari(B,x0,x1,y0,y1,z,col,fr){ return;      // 26 dicembre 2026: tolti i listelli in rilievo: i finti blocchi li disegna già lo shader dello stucco, e le due maglie insieme davano righe nere grosse
 var c=col.clone().multiplyScalar(.82); c.tipo=0;
    B.fine(function(B){ var y, k=0; for(y=y0+.2;y<y1-.05;y+=.2,k++){ var a=x0, q=fr.filter(function(w){ return y>w[2]&&y<w[3]; }).sort(function(m,n){ return m[0]-n[0]; });
        q.concat([[x1+1e3,0]]).forEach(function(w){ var b=Math.min(x1,w[0]-w[1]/2-.02), u; if(b-a>.04){ B.scatola(b-a,.012,.006,(a+b)/2,y,z,c); for(u=a+.12+(k%2)*.22;u<b-.03;u+=.44) B.scatola(.01,.19,.006,u,y-.19,z,c); } a=Math.max(a,w[0]+w[1]/2+.02); }); } }); }
  var PC=!RM.piccolo, TEL=RM.telDef||RM.piccolo, T=7.22-Y0, TT=T+.6, yb=.6-Y0, TV=P.travertino, i, j, k;
  function gS(x,z){ var wx=CX+x*cR+z*sR, wz=CZ-x*sR+z*cR; return (RM.hSuolo?RM.hSuolo(wx,wz):RM.h(wx,wz))-Y0; }
  function gV(s,o){ var p=V(s,o); return gS(p[0],p[1]); }

  /* un rettangolo verticale: la faccia guarda il verso n=(nx,nz) */
  function parete(a,b,y0,y1,col,n){ var ux=b[0]-a[0], uz=b[1]-a[1];
    if(uz*n[0]-ux*n[1]<0) B.quad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],col); else B.quad([b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],col); }
  function piano(a,b,c,d,y,col){ var s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if(s<0) B.quad([a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[d[0],y,d[1]],col); else B.quad([d[0],y,d[1]],[c[0],y,c[1]],[b[0],y,b[1]],[a[0],y,a[1]],col); }
  function ghiera(xc,ys,a,s,z,col,N){ var k; for(k=0;k<N;k++){ var t0=PI*(1-k/N), t1=PI*(1-(k+1)/N), c0=Math.cos(t0), s0=Math.sin(t0), c1=Math.cos(t1), s1=Math.sin(t1), b=a+s;
      B.quad([xc+a*c1,ys+a*s1,z],[xc+a*c0,ys+a*s0,z],[xc+b*c0,ys+b*s0,z],[xc+b*c1,ys+b*s1,z],col); } }

  /* come muroForato di monumenti.js, ma con N tratti per arco scelti qui: per gli archi che si guardano da sotto (archi di contrasto, botteghe) */
  function muroArco(B,w,h,p,fornici,col,N,sotto){ var P2=p/2, W2=w/2, ord=fornici.slice().sort(function(q,r){ return q[0]-r[0]; });
    function arco(f){ var a=f[1]/2, hs=f[2]-a, l=[], k; for(k=0;k<=N;k++){ var g=PI*(1-k/N); l.push([f[0]+a*Math.cos(g),hs+a*Math.sin(g)]); } return l; }
    [1,-1].forEach(function(q){ var z=q*P2, xa=-W2;
      function faccia(P0,P1,P2b,P3){ if(q>0) B.quad(P0,P1,P2b,P3,col); else B.quad(P1,P0,P3,P2b,col); }
      ord.forEach(function(f){ var l=arco(f), k; faccia([xa,0,z],[l[0][0],0,z],[l[0][0],h,z],[xa,h,z]); for(k=0;k<N;k++) faccia([l[k][0],l[k][1],z],[l[k+1][0],l[k+1][1],z],[l[k+1][0],h,z],[l[k][0],h,z]); xa=l[N][0]; });
      faccia([xa,0,z],[W2,0,z],[W2,h,z],[xa,h,z]); });
    ord.forEach(function(f){ var l=arco(f), a=f[1]/2, x0=f[0]-a, x1=f[0]+a, y0=l[0][1], y1=l[N][1], k;
      B.quad([x0,0,P2],[x0,y0,P2],[x0,y0,-P2],[x0,0,-P2],col).quad([x1,0,-P2],[x1,y1,-P2],[x1,y1,P2],[x1,0,P2],col);
      for(k=0;k<N;k++) B.quad([l[k][0],l[k][1],P2],[l[k+1][0],l[k+1][1],P2],[l[k+1][0],l[k+1][1],-P2],[l[k][0],l[k][1],-P2],sotto||col); });
    B.quad([-W2,0,-P2],[-W2,0,P2],[-W2,h,P2],[-W2,h,-P2],col).quad([W2,0,P2],[W2,0,-P2],[W2,h,-P2],[W2,h,P2],col).quad([-W2,h,P2],[W2,h,P2],[W2,h,-P2],[-W2,h,-P2],col); }

  /* UNA PARETE DI FRONTE ai gradoni o alle arcate: da s0 a s1 alla distanza o, dalla quota y0, alta h, spessa p (la faccia a o). op: na archi, aw luce, ah altezza dell'arco (dal piede), cornice (quota della cornice di travertino),
     doppia (ghiera doppia), fin (finestrelle sopra gli archi), sill. Gli archi sono veri (muroForato): dietro, in fondo, il vano scuro. */
  function fronte(s0,s1,o,y0,h,p,op){
    var L=s1-s0, c=V((s0+s1)/2,o+p/2), na=op.na||Math.max(1,Math.round(L/.58)), pas=L/na, aw=op.aw||.3, ah=Math.min(op.ah||.9,h-.1), fr=[], i;
    var inv=B.infisso; B.infisso='no';
    for(i=0;i<na;i++){ var x=-L/2+pas*(i+.5), pp=V((s0+s1)/2+x,o-.1), sc=op.hole?op.hole(i):ah; if(sc>.12 && gS(pp[0],pp[1])<y0+sc*.45) fr.push([x,aw,sc]); }
    B.dentro(c[0],y0,c[1],RY,function(B){
      muroForato(B,L+.004,h,p,fr,op.col||TM,0);
      fr.forEach(function(w){ B.vano(w[0],.004,p/2+.012,-1,0,w[1]*.92,w[2]-.02,false); });
      var zf=-p/2-.004;
      if(PC) filari(B,-L/2,L/2,0,h-(op.cornice?.12:0),zf,op.col||TM,fr.map(function(w){ return [w[0],w[1]+.1,-1,w[2]+.05]; }).concat(op.fin?fr.length?[]:Array.from({length:na},function(_,i){ return [-L/2+pas*(i+.5),.24,h*.38-.02,h*.38+.32]; }):[]));
      if(PC) B.fine(function(){ fr.forEach(function(w){ var a=w[1]/2, ys=w[2]-a; ghiera(w[0],ys,a,.05,zf,TG,16); if(op.doppia) ghiera(w[0],ys,a+.05,.038,zf-.004,TMU,16); }); });
      if(op.cornice){ B.scatola(L+.02,.056,.14,0,h-.06,-p/2-.035,TV); B.scatola(L+.02,.03,.08,0,h-.092,-p/2-.015,TG); B.scatola(L+.02,.05,.012,0,h-.145,-p/2-.006,OMB);
        if(PC) B.fine(function(B){ var m; for(m=-L/2+.12;m<L/2-.05;m+=.29) B.scatola(.05,.056,.1,m,h-.155,-p/2-.02,TG); }); }
      if(op.imposta) B.scatola(L+.02,.03,.04,0,ah-aw/2-.03,-p/2-.015,TG);
      if(op.fin){ B.infisso='finestra'; for(i=0;i<na;i++){ var x=-L/2+pas*(i+.5), pf=V((s0+s1)/2+x,o-.1); if(gS(pf[0],pf[1])<y0+h*.28) B.vano(x,h*.38,-p/2-.006,-1,0,.2,.3,true); } B.infisso='no'; }
      if(PC) B.fine(function(B){ var m; for(m=0;m<na;m++){ var rk=semePal(c[0]*7.1+m*3.3,y0*5.7+m); if(rk<.3) B.scatola(.04+.05*rk,.18+.3*semePal(m,c[1]),.008,-L/2+pas*(m+.5)+(rk-.15),h-.45-.3*semePal(m,o),-p/2-.006,COLATA); } });      // colature scure
    });
    B.infisso=inv; return fr;
  }
  /* il camminamento sopra una parete di fronte: il piano da o0 a o1, il parapetto sul filo (dall'800 a tratti, con l'erba e gli arbusti) */
  function camminamento(s0,s1,o0,o1,y,parap){
    piano(V(s0,o0),V(s1,o0),V(s1,o1),V(s0,o1),y+.005,rov?PRATO_L:PAV);
    var L=s1-s0, c=V((s0+s1)/2,o0+.025), i;
    B.dentro(c[0],y,c[1],RY,function(B){
      if(parap!==false){ if(!rov){ B.scatola(L,.09,.035,0,-.004,0,TM).scatola(L,.022,.065,0,.086,0,TV); if(PC) B.fine(function(B){ var m; for(m=-L/2+.05;m<L/2;m+=.3) B.scatola(.05,.1248,.055,m,-.0088,0,TG); }); }
        else for(i=0;i<Math.round(L/.5);i++){ var q=semePal(s0+i,y*3); if(q<.45) B.scatola(L/Math.round(L/.5)*(.5+q),.03+.1*q,.035,-L/2+(i+.5)*.5,-.004,0,TM); } } });
    if(rov) ciuffi(s0,s1,o0+.07,o1-.05,y,Math.round(L*(o1-o0)*3.4),s0*13+y);
  }
  /* erba e arbusti (dall'800) */
  function ciuffi(s0,s1,o0,o1,y,n,seme){ var i; for(i=0;i<n;i++){ var a=semePal(seme,i*3.1), b=semePal(seme+.7,i*7.7), q=semePal(seme,i*1.3), p=V(s0+(s1-s0)*a,o0+(o1-o0)*b), r=.035+.085*q*q;
      B.geo(new THREE.SphereGeometry(r,5,3).scale(1.35,.72,1.1).translate(p[0],y+r*.28,p[1]),q<.5?P.chioma:P.chioma2); } }

  /* ---- la fila delle botteghe sulla via Nova: due piani e il tetto a terrazza, a tratti, ognuno sul suo terreno (Serlorenzi: campate di circa 5,8 m) ---- */
  var SW0=0, SJ=4.2, SE=12.2;      // l'ampliamento di Adriano (a ovest) da SW0 a SJ, poi il resto del fronte fino a SE
  var OS=.55;      // la fronte delle botteghe
  var yVia=-1e9; for(k=0;k<=12;k++) yVia=Math.max(yVia,gV(SE*k/12,.2));
  var yShop=yVia+1.12;
  var galPts=[];      // il clivo della Vittoria dentro il fronte
  (function(){ var st=window.RM_TOPO&&window.RM_TOPO.strade[39]; if(!st) return; var q=st.map(function(p){ return diKrause(p[0],p[1]); });
    for(i=0;i<q.length-1;i++){ var a=q[i], b=q[i+1], n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.6); for(k=0;k<n;k++){ var t=k/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t, s=(x-N0x)*DNx+(z-N0z)*DNz, o=(x-N0x)*NNx+(z-N0z)*NNz;
          if(s>-.02&&x<6.35&&o>1.4&&o<5.4) galPts.push([x,z]); } } })();
  var yCl=yVia; galPts.forEach(function(p){ yCl=Math.max(yCl,gS(p[0],p[1])); });
  var yG=yCl+1.08;      // la volta del clivo, circa 11 m dal selciato (Filetici e altri 2015)

  var SB=SJ;
  for(var s0=0;s0<SE-.1;s0+=1.16){ var s1=Math.min(s0+1.16,SE), ya=Math.min(gV(s0,OS-.1),gV(s1,OS-.1))-.08, o1=s0<SJ-.05?1.2:1.7;
    var sm=(s0+s1)/2, h=yShop-ya, c=V(sm,OS+.16), rk=semePal(s0*3.7,2.1), hh=rov&&rk<.3?h*(.55+rk):h;
    (function(s0,s1,ya,h,hh,c){ B.dentro(c[0],ya,c[1],RY,function(B){ var L=s1-s0, nc=2, m, inv=B.infisso;
        var fr=[]; for(m=0;m<nc;m++){ var x=-L/2+L/nc*(m+.5); if(hh>.6) fr.push([x,.36,.54]); }
        B.infisso='no'; muroArco(B,L+.004,hh,.32,fr,M0,PC?20:8); fr.forEach(function(w){ B.vano(w[0],.006,.17,-1,0,w[1]*.94,w[2]-.02,false); });
        if(PC) fr.forEach(function(w){ ghiera(w[0],w[2]-w[1]/2,w[1]/2,.042,-.164,TG,20); });
        for(m=0;m<nc;m++){ var x=-L/2+L/nc*(m+.5); if(hh>.95){ B.infisso='finestra'; B.vano(x,.72,-.166,-1,0,.17,.24,true); B.infisso='no'; } }
        B.infisso=inv;
        if(hh>h*.99){ B.scatola(L+.02,.05,.1,0,h-.055,-.18,TV); if(!rov) B.scatola(L,.04,.3,0,.62,-.18,TV); }      // la cornice sotto la terrazza e il balcone sulle mensole fra i due piani (schema)
        if(PC&&!rov) B.fine(function(B){ for(m=0;m<4;m++) B.scatola(.05,.07,.13,-L/2+L/4*(m+.5),.55,-.23,TG); });
      }); })(s0,s1,ya,h,hh,c);
    if(rov&&hh<h){ /* un tratto caduto: il muro di dietro resta */ parete(V(s0,OS+.3),V(s1,OS+.3),ya,yShop,M0,[-NNx,-NNz]); }
  }
  /* la terrazza delle botteghe */
  camminamento(SW0,SJ,OS,1.2,yShop,true); camminamento(SJ,SE,OS,1.7,yShop,true);

  /* ---- i due gradoni di sostruzione (SCHEMA: il colle del modello è più alto del vero) ---- */
  var yB=TT-1.65, yA=yShop+(yB-yShop)*.5;
  /* ovest, sotto l'ampliamento: i gradoni a 6,5 e 10,5 m dalla via, le arcate vere a 15 m dalle botteghe */
  fronte(SW0,SJ,1.2,yb,yA-yb-.02,.3,{na:7,col:M1,hole:function(){ return 0; }});      // il muro dal piede fino al primo gradone
  fronte(SW0,SJ,1.17,yShop,yA-yShop,.26,{na:7,col:M1,hole:function(){ return 0; },cornice:true,fin:true});
  camminamento(SW0,SJ,1.2,1.6,yA);
  fronte(SW0,SJ,1.6,yA,yB-yA,.3,{na:7,col:M2,aw:.34,ah:(yB-yA)-.4,cornice:true,doppia:true,imposta:true});
  camminamento(SW0,SJ,1.6,2.05,yB);
  /* est: i gradoni più indietro e più bassi nel disegno, con archi più fitti */
  var nE=13;
  fronte(SJ,SE,1.7,yb,yA-yb-.02,.3,{na:nE,col:M1,hole:function(){ return 0; }});
  fronte(SJ,SE,1.67,yShop,yA-yShop,.26,{na:nE,col:M1,hole:function(){ return 0; },cornice:true,fin:true});
  camminamento(SJ,SE,1.7,2.3,yA);
  fronte(SJ,SE,2.3,yA,yB-yA,.3,{na:nE,col:M2,aw:.36,ah:(yB-yA)-.45,cornice:true,doppia:true,imposta:true});
  camminamento(SJ,SE,2.3,3.0,yB);
  /* le testate fra il blocco ovest e il resto */
  (function(){ var n=[DNx,DNz];
    parete(V(SJ,1.2),V(SJ,1.7),yShop,yA,TM,n); parete(V(SJ,1.6),V(SJ,2.3),yA,yB,TM,n); parete(V(SJ,2.05),V(SJ,3.0),yB,TT,TM,n);
    var c=V(SJ+.006,2.6); B.infisso='no'; B.vano(c[0],yB+.02,c[1],-NNx,-NNz,.34,.42,false); B.vano(c[0],yB+.62,c[1],-NNx,-NNz,.34,.66,false); B.infisso=null; })();

  /* ---- LE DUE ARCATE VERE, sopra: primo ordine alto 5,7 m (arco di 4,3), secondo 10,8 m (arco di 7, luce 3) e la cornice a 1,6 m dalla cima ---- */
  function arcate(s0,s1,o,na,aw){
    var h1=TT-1.08-yB, h2=1.08, L=s1-s0, pas=L/na, m, brk={};
    if(rov){ for(m=0;m<na;m++){ var q=semePal(o*11+m*2.7,L); if(s0===SW0){ brk[m]=(m===0?[.6,0]:m===na-1?[1,.45]:null); if(m===1&&na===7) brk[m]=[1,.93]; }
          else brk[m]=q<.34?[q<.12?.5:1, q<.12?0:(.2+q*1.6)]:q<.55?[1,.75+q*.3]:null; } }
    /* un solo muro per tutto il tratto se è intero, altrimenti uno per campata */
    var tagli=[]; if(!rov) tagli.push([0,na,null]); else { var a=0; for(m=1;m<=na;m++) if(m===na||brk[m]||brk[m-1]){ tagli.push([a,m,brk[a]]); a=m; } }
    tagli.forEach(function(t){ var a0=s0+pas*t[0], a1=s0+pas*t[1], q=t[2], n=t[1]-t[0];
      var k1=q?q[0]:1, k2=q?q[1]:1, hh1=h1*(k1<1?k1+.1:1), hh2=h2*k2;
      fronte(a0,a1,o,yB,hh1,.3,{na:n,aw:aw,ah:.43,cornice:k1>=1,doppia:true,hole:function(){ return Math.min(.43,hh1-.06); }});
      if(k1>=1 && hh2>.14){ fronte(a0,a1,o,yB+h1,hh2,.3,{na:n,aw:aw,ah:.71,doppia:true,hole:function(){ return Math.min(.71,hh2-.06); }});
        if(hh2>.99){ var c=V((a0+a1)/2,o-.03); B.dentro(c[0],TT-.17,c[1],RY,function(B){ B.scatola(a1-a0+.02,.06,.16,0,0,0,TV); if(PC) B.fine(function(B){ var x; for(x=-(a1-a0)/2+.1;x<(a1-a0)/2;x+=.27) B.scatola(.045,.05,.09,x,-.05,-.02,TG); }); }); } }
      if(q){ var yy=yB+(k1<1?hh1:h1+hh2), A=V(a0,o+.15), Bq=V(a1,o+.15); muroRotto(B,A[0],A[1],Bq[0],Bq[1],.3,yy-.0155,.22,.12,TM,false); }      // la cresta spezzata
    });
    return brk;
  }
  var brW=arcate(SW0,SJ,2.05,7,.3), brE=arcate(SJ,SE,3.0,13,.3);
  if(rov){ stanze(SW0,SJ,2.05,7,brW); stanze(SJ,SE,3.0,13,brE); }
  /* le stanze a volta dietro le campate rotte: il fondo, i tramezzi e i monconi delle volte coi bordi irregolari */
  function stanze(s0,s1,o,na,brk){ var pas=(s1-s0)/na, m; for(m=0;m<na;m++){ var a0=s0+pas*m, a1=a0+pas, ob=o+.75, n=[-NNx,-NNz];
      if(!brk[m]){ piano(V(a0,o+.28),V(a1,o+.28),V(a1,ob),V(a0,ob),TT+.02,PRATO_L); parete(V(a0,ob),V(a1,ob),yB,TT-.02,TM,[NNx,NNz]); continue; }      // campata intera: il piano sopra resta
      piano(V(a0,o+.3),V(a1,o+.3),V(a1,ob),V(a0,ob),yB+.009,PRATO_L);
      parete(V(a0,ob),V(a1,ob),yB,TT-.02,TM,n);
      [a0,a1].forEach(function(sx,side){ parete(V(sx,o+.3),V(sx,ob),yB,TT-.02-(side?.12*semePal(m,o):0),TM,side?[-DNx,-DNz]:[DNx,DNz]); });
      /* monconi di volta: un arco a segmenti che si ferma prima del colmo, a due profondità diverse */
      var rag=pas/2-.02, cy=yB+.5, side2; for(side2=0;side2<2;side2++){ var ang=PI*(.22+.22*semePal(m*3+side2,o*7)), prof=.18+.4*semePal(m*5+side2,o*3), d;
        var prev=null; for(d=0;d<=4;d++){ var t=ang*d/4, x=(side2?a1-rag*(1-Math.cos(t)):a0+rag*(1-Math.cos(t))), y=cy+rag*Math.sin(t), back=prof*(1-.35*semePal(m+d*1.7,side2+o)), p=V(x,o+.3), pb=V(x,o+.3+back);
          if(prev){ B.quad([prev[0][0],prev[2],prev[0][1]],[p[0],y,p[1]],[pb[0],y,pb[1]],[prev[1][0],prev[2],prev[1][1]],TIN); B.quad([prev[1][0],prev[2],prev[1][1]],[pb[0],y,pb[1]],[p[0],y,p[1]],[prev[0][0],prev[2],prev[0][1]],TIN);
            B.quad([prev[0][0],prev[2],prev[0][1]],[prev[0][0],prev[2]+.09,prev[0][1]],[p[0],y+.09,p[1]],[p[0],y,p[1]],MATT); B.quad([p[0],y,p[1]],[p[0],y+.09,p[1]],[prev[0][0],prev[2]+.09,prev[0][1]],[prev[0][0],prev[2],prev[0][1]],MATT); }
          prev=[p,pb,y]; } } } }
  if(rov){      // le macerie ai piedi delle brecce, sul camminamento, e al piede delle botteghe
    Object.keys(brW).forEach(function(m){ if(!brW[m]) return; var p=V(SW0+(SJ/7)*(+m+.5),1.82); macerieBasse(B,p[0],p[1],.3,.2,.2,yB+.004,+m*7+3,6,MATT); });
    Object.keys(brE).forEach(function(m){ if(!brE[m]||+m%2) return; var p=V(SJ+((SE-SJ)/13)*(+m+.5),2.65); macerieBasse(B,p[0],p[1],.34,.26,.2,yB+.004,+m*11+5,6,MATT); });
    for(k=0;k<7;k++){ var s=.6+k*1.7+semePal(k,3), p=V(s,OS-.2); macerieBasse(B,p[0],p[1],.32+.2*semePal(k,1),.16,.16+.12*semePal(k,2),gS(p[0],p[1]),k*13+1,7,MATT); }
    ciuffi(SW0+.2,SJ,OS+.1,.95,yShop,7,4.1); ciuffi(SJ,SE,OS+.1,1.3,yShop,14,9.3);
  }
  /* le testate est e ovest del fronte */
  (function(){ var nw=[-DNx,-DNz], ne=[DNx,DNz], oW=3.95;
    parete(V(SE,OS),V(SE,1.7),yb,yShop,M0,ne); parete(V(SE,1.7),V(SE,2.3),yb,yA,M1,ne); parete(V(SE,2.3),V(SE,3.0),yb,yB,M2,ne);
    /* a ovest, verso il Velabro: la faccia dell'ampliamento, col fornice del clivo */
    var piano0=yb, ycl=0;
    var c=V(0,3.1), A=V(0,OS), Bq=V(0,oW), L=oW-OS, ry=Math.atan2(-(Bq[1]-A[1]),Bq[0]-A[0]);
    var gy=Math.max(gS(c[0]-.2,c[1]),gS(c[0],c[1])), hcl=gy+1.05;
    B.infisso='no';
    function lato(o0,o1,y0,y1){ parete(V(0,o0),V(0,o1),y0,y1,o0<1.3?M0:o0<1.9?M1:TM,nw); }
    lato(OS,1.2,yb,yShop); lato(1.2,1.6,yb,yA); lato(1.6,2.05,yb,yB); lato(2.05,2.72,yb,TT); lato(2.72,3.48,hcl,TT); lato(3.48,oW,yb,TT);
    B.vano(V(0,3.1)[0]-DNx*.008,gy,V(0,3.1)[1]-DNz*.008,NNx,NNz,.76,1.05,false);
    /* la testata non resta cieca: i vani dei livelli vicini proseguono col loro passo, con le stesse cornici che girano l'angolo (nessuna fonte dice com'era: è un'ipotesi, detta nella scheda); in basso una zoccolatura */
    var oM=(OS+oW)/2, ryT=Math.atan2(NNz,-NNx);      // x locale = verso la via; la faccia guarda -z
    B.dentro(V(0,oM)[0],0,V(0,oM)[1],ryT,function(B){
      function X(o){ return oM-o; }
      function sopra(o){ var p=V(-.1,o); return gS(p[0],p[1]); }
      function fila(o0,y,w,h,arco,col){ var n=Math.floor((oW-o0)/.58), k, fr=[]; for(k=0;k<n;k++){ var o=o0+(oW-o0)/n*(k+.5);
            if(o>2.72-w/2-.08&&o<3.48+w/2+.08&&y<hcl+.05) continue; if(sopra(o)>y+h*.3) continue;
            B.infisso=arco?'no':'finestra'; B.vano(X(o),y,-.006,-1,0,w,h,!arco); B.infisso='no'; fr.push([X(o),w+.1,y-.02,y+h+.04]);
            if(arco&&PC){ var a=w/2, ys=y+h-a, i; for(i=0;i<8;i++){ var t0=PI*(1-i/8), t1=PI*(1-(i+1)/8), b=a+.05; B.quad([X(o)+a*Math.cos(t1),ys+a*Math.sin(t1),-.008],[X(o)+a*Math.cos(t0),ys+a*Math.sin(t0),-.008],[X(o)+b*Math.cos(t0),ys+b*Math.sin(t0),-.008],[X(o)+b*Math.cos(t1),ys+b*Math.sin(t1),-.008],TG); } }
            if(!arco&&PC) B.scatola(w+.08,.03,.03,X(o),y-.03,-.012,TG).scatola(w+.08,.035,.025,X(o),y+h,-.01,TG); }
          return fr; }
      var F0=fila(OS,yShop-.46,.17,.26,false), F1=fila(1.2,yShop+(yA-yShop)*.38,.2,.3,false), F2=fila(1.6,yA+.06,.36,Math.max(.3,yB-yA-.45),true), F3=fila(2.05,yB+.004,.3,.43,true), F4=fila(2.05,TT-1.08,.3,.71,true);
      [[OS,yShop],[1.2,yA],[1.6,yB],[2.05,TT-.11]].forEach(function(q,i){ var len=oW-q[0], xc=X((q[0]+oW)/2); if(i===3&&rov) return; B.scatola(len,.06,.11,xc,q[1]-.06,-.045,TV); B.scatola(len,.03,.06,xc,q[1]-.092,-.02,TG); B.scatola(len,.045,.012,xc,q[1]-.14,-.006,OMB); });
      if(PC){ filari(B,X(oW),X(OS),yVia,yShop-.14,-.004,M0,F0.concat(F1)); filari(B,X(oW),X(1.2),yShop,yA-.14,-.004,M1,F1); filari(B,X(oW),X(1.6),yA,yB-.14,-.004,M2,F2); filari(B,X(oW),X(2.05),yB,TT-.2,-.004,TM,F3.concat(F4)); }
      var ZOC=RM.col(rov?0x7d6450:0x8d7c66), k; for(k=0;k<6;k++){ var o0=OS+(oW-OS)/6*k, o1=o0+(oW-OS)/6, om=(o0+o1)/2; if(om>2.66&&om<3.54) continue; var g=Math.min(sopra(o0),sopra(o1)); B.scatola(o1-o0+.002,.42,.06,X(om),g-.1,-.03,ZOC); }
    });
    B.infisso=null; })();

  /* ---- la galleria del clivo (volta a circa 11 m): due pareti e la volta lungo la via, dentro il fronte ---- */
  (function(){ var n=galPts.length; if(n<2) return; var h2=.34, i, L=[], Rr=[];
    for(i=0;i<n;i++){ var a=galPts[Math.max(0,i-1)], b=galPts[Math.min(n-1,i+1)], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1, nx=-dz/l, nz=dx/l; if(nx*NNx+nz*NNz<0){ nx=-nx; nz=-nz; }      // nx,nz: verso il colle
      L.push([galPts[i][0]-nx*h2,galPts[i][1]-nz*h2,nx,nz]); Rr.push([galPts[i][0]+nx*h2,galPts[i][1]+nz*h2,nx,nz]); }
    var SCURO=RM.col(0x6b5a4a);
    for(i=0;i<n-1;i++){ var ya=Math.min(gS(L[i][0],L[i][1]),gS(L[i+1][0],L[i+1][1]))-.1;
      parete(L[i],L[i+1],ya,yG,SCURO,[L[i][2],L[i][3]]); parete(Rr[i],Rr[i+1],ya,yG,SCURO,[-Rr[i][2],-Rr[i][3]]);
      var a=L[i], b=L[i+1], c=Rr[i+1], d=Rr[i]; B.quad([a[0],yG,a[1]],[d[0],yG,d[1]],[c[0],yG,c[1]],[b[0],yG,b[1]],SCURO); B.quad([b[0],yG,b[1]],[c[0],yG,c[1]],[d[0],yG,d[1]],[a[0],yG,a[1]],SCURO); } })();

  /* ---- il corpo del palazzo: il contorno riportato da OpenStreetMap, i muri, il piano in cima ---- */
  var XO=-4.96, XO2=-3.38;
  var NE=V(SE,3.0);
  var PERIM=[[XO,-7.33],[XO,1.6],[XO2,1.6],[XO2,7.08],[-1.7,7.08],[-1.7,6.6],[2.9,6.6],[2.9,5.83],[5.4,5.83],[5.4,5.5],[6.95,5.5],[7.15,4.07],[7.1,1.0],[6.75,-5.9],[6.1,-11.0],NE];
  for(i=0;i<PERIM.length-1;i++){ var a=PERIM[i], b=PERIM[i+1], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1, nx=dz/l, nz=-dx/l;
    if(i===13){ /* la faccia sud-est in alto a nord-est: il fornice d'uscita del clivo */ var gy=gS(6.1,-10.9); parete(a,[6.1+.066*(-.34-.0),-10.9+.34],yb,TT,TM,[nx,nz]); parete([6.05,-10.56],[6.06,-11.24+.34],gy+1.05,TT,TM,[nx,nz]); continue; }
    if(i===14){ var p1=[6.1,-11.0], p2=[6.1,-11.3]; var gy2=gS(6.1,-10.9); parete(p1,p2,gy2+1.05,TT,TM,[1,0]); parete(p2,NE,yb,TT,TM,[1,0]); B.infisso='no'; B.vano(6.11,gy2,-11.0,0,-1,.64,1.05,false); B.infisso=null; continue; }
    if(i===0&&rov){ var za=a[1]; NOTCH.forEach(function(q){ parete([XO,za],[XO,q[0]],yb,TT,TM,[nx,nz]); parete([XO,q[0]],[XO,q[1]],yb,TT-q[2],TM,[nx,nz]); za=q[1]; }); parete([XO,za],b,yb,TT,TM,[nx,nz]); continue; }
    parete(a,b,yb,TT,TM,[nx,nz]); }
  parete(V(0,3.95),[XO,-7.33],yb,TT,TM,[-DNx,-DNz]);
  var deck=[V(0,2.05),V(SJ,2.05),V(SJ,3.0),NE,[6.1,-11.0]];
  deck=deck.concat([[6.75,-5.9],[7.1,1.0],[7.15,4.07],[6.95,5.5],[5.4,5.5],[5.4,5.83],[2.9,5.83],[2.9,6.6],[-1.7,6.6],[-1.7,7.08],[XO2,7.08],[XO2,1.6],[XO,1.6],[XO,-7.33],V(0,3.95)]);
  if(rov){      // dall'800 il piano arretra di 75 cm dietro le campate rotte: lo coprono le stanze
    deck[0]=V(0,2.8); deck[1]=V(SJ,2.8); deck[2]=V(SJ,3.75); deck[3]=V(SE,3.75); }
  if(rov){ var iXO=-1; for(i=0;i<deck.length-1;i++) if(deck[i][0]===XO&&deck[i][1]===1.6&&deck[i+1][1]===-7.33) iXO=i;
    if(iXO>=0){ var ins=[]; NOTCH.slice().reverse().forEach(function(q){ ins.push([XO,q[1]],[XO+.4,q[1]],[XO+.4,q[0]],[XO,q[0]]); }); Array.prototype.splice.apply(deck,[iXO+1,0].concat(ins)); }
    NOTCH.forEach(function(q){ var y=TT-q[2]; piano([XO,q[0]],[XO+.4,q[0]],[XO+.4,q[1]],[XO,q[1]],y,PRATO_L); parete([XO+.4,q[0]],[XO+.4,q[1]],y,TT,TM,[-1,0]); parete([XO,q[0]],[XO+.4,q[0]],y,TT,TM,[0,1]); parete([XO,q[1]],[XO+.4,q[1]],y,TT,TM,[0,-1]); ciuffiK(XO+.05,XO+.35,q[0]+.1,q[1]-.1,y); }); }
  function ciuffiK(x0,x1,z0,z1,y){ var k; for(k=0;k<5;k++){ var r=.04+.05*semePal(k,z0); B.geo(new THREE.SphereGeometry(r,5,3).scale(1.3,.7,1.1).translate(x0+(x1-x0)*semePal(k,z1),y+r*.3,z0+(z1-z0)*semePal(z0,k*3.3)),k%2?P.chioma:P.chioma2); } }
  function poligono(pts,y,col){ var v=pts.map(function(p){ return new THREE.Vector2(p[0],p[1]); }), tr=THREE.ShapeUtils.triangulateShape(v,[]), q;
    for(q=0;q<tr.length;q++){ var a=pts[tr[q][0]], b=pts[tr[q][1]], c=pts[tr[q][2]], s=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]); if(s>0){ var t=b; b=c; c=t; } B.tri([a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],col); } }
  var ltP=B.lt; B.lt=3; poligono(deck,TT+.02,(selv||rov)?PRATO_L:PRATO); B.lt=ltP;
  /* parapetto sul filo delle arcate (non quello di marmo della loggia di Domiziano, che forse è di Rosa) */
  if(!rov) [[SW0,SJ,2.05],[SJ,SE,3.0]].forEach(function(q){ var c=V((q[0]+q[1])/2,q[2]+.03); B.dentro(c[0],TT,c[1],RY,function(B){ B.scatola(q[1]-q[0],.1,.05,0,0,0,TM).scatola(q[1]-q[0],.02,.08,0,.1,0,TV); }); });

  /* ---- i fronti ad archi sui lati verso il Velabro e la Magna Mater (SCHEMA; dal 537 lo stucco caduto, dall'800 la cresta rotta a tratti) ---- */
  function fianco(A,Bq,n,top,ord,na,aw,op){
    var dx=Bq[0]-A[0], dz=Bq[1]-A[1], L=Math.hypot(dx,dz), ux=dx/L, uz=dz/L, ry=Math.atan2(-uz,ux), sl=(n[0]*-uz+n[1]*ux)>0?1:-1, rn=RM.casuale(Math.floor(semePal(A[0]+Bq[1]*.3,A[1]+Bq[0]*.7)*9e5)+5);
    var mx=(A[0]+Bq[0])/2+n[0]*.195, mz=(A[1]+Bq[1])/2+n[1]*.195, pe=[], sp=0, y0, ll, ya=1e9, stretti=op&&op.stretti;
    for(j=0;j<=10;j++) ya=Math.min(ya,gS(A[0]+dx*j/10+n[0]*.4,A[1]+dz*j/10+n[1]*.4)); ya-=.25;
    for(ll=0;ll<ord;ll++){ pe.push(1.3-.6*ll/Math.max(1,ord-1)); sp+=pe[ll]; }
    y0=ya;
    for(ll=0;ll<ord;ll++){ var h=(top-ya)*pe[ll]/sp, cima=ord>2&&ll===ord-1, ah=Math.min(h*(cima?.5:.72),1.7), awl=cima?aw*.55:aw, fr=[], rotto=rov&&ll>=ord-(ord>=3?2:1), pezzi=null, mur=[], TL=ll===0?M0:ll<Math.ceil(ord/2)?M1:TM;
      if(stretti&&ll>0){ awl=aw*.62; ah=Math.min(h*.82,awl*3); }
      if(op&&op.notch) rotto=rov&&ll===ord-1;
      if(rotto&&op&&op.notch){ pezzi=[]; var u1=0; NOTCH.forEach(function(q){ if(q[3]>u1) pezzi.push([u1,q[3],h]); pezzi.push([q[3],q[3]+1,h-q[2]]); u1=q[3]+1; }); if(u1<na) pezzi.push([u1,na,h]); }
      else if(rotto){ pezzi=[]; var u0=0; while(u0<na){ var kk=Math.min(na-u0,1+Math.floor(rn()*(ll===ord-1?4:3))), hq=rn(); pezzi.push([u0,u0+kk,h*(ll===ord-1?(hq<.3?1:.45+.5*hq):(hq<.4?1:.4+.5*hq))]); u0+=kk; } }
      for(i=0;i<na;i++){ var u=-L/2+L/na*(i+.5), qx=A[0]+ux*(u+L/2), qz=A[1]+uz*(u+L/2), hP=h;
        if(pezzi) pezzi.forEach(function(p){ if(i>=p[0]&&i<p[1]) hP=p[2]; });
        var ahP=(pezzi&&ah+.1>=hP)?(PC?hP-.12:0):ah;
        if(gS(qx+n[0]*.4,qz+n[1]*.4)<y0+ah*.45&&ahP>ah*.45){ var rk=semePal(A[0]*3.7+i*5.3+ll*11.1,A[1]*2.9+ll*3.3), murato=PC&&!pezzi&&ll>0&&rk<.12;
          if(murato){ mur.push([u,awl,ahP]); fr.push([u,awl,ahP,false]); var iv=B.infisso; B.infisso='finestra'; B.vano(qx+n[0]*.33,y0+Math.min(h*.4,ahP-.35),qz+n[1]*.33,n[1],-n[0],.1,.2,true); B.infisso=iv; continue; }
          fr.push([u,awl,ahP,ahP<ah]); B.vano(qx+n[0]*.008,y0+.04,qz+n[1]*.008,n[1],-n[0],awl*.8,ahP-.1,ahP<ah); } }
      if(pezzi){ var y0p=y0; if(PC) pezzi.forEach(function(p){ var a0=-L/2+L/na*p[0], a1=-L/2+L/na*p[1], cu=(a0+a1)/2, frp=fr.filter(function(q){ return q[0]>a0&&q[0]<a1; }).map(function(q){ return [q[0]-cu,q[1],q[2]]; });
          B.dentro(mx+ux*cu,y0p,mz+uz*cu,ry,function(B){ muroForato(B,a1-a0+.004,p[2],.35,frp,TL,0); });
          if(p[2]<h*.97) muroRotto(B,mx+ux*a0,mz+uz*a0,mx+ux*a1,mz+uz*a1,.35,y0p+p[2]-.0155,.18,.1,TL,false); });
        else B.dentro(mx,y0p,mz,ry,function(B){ B.scatola(L,h*.7,.3,0,0,0,TM); });
        y0+=h; continue; }
      if(PC) (function(y0,h,fr){ B.dentro(mx,y0,mz,ry,function(B){ muroForato(B,L,h,.35,fr,TL,0);
        filari(B,-L/2,L/2,0,h-(ll<ord-1?.1:0),sl*.178,TL,fr.map(function(w){ return [w[0],w[1]+.1,-1,w[2]+.05]; }));
        mur.forEach(function(w){ var a=w[1]/2, ys=w[2]-a, k2; B.scatola(w[1]+.01,ys,.03,w[0],0,sl*.115,TMU); for(k2=1;k2<=3;k2++){ var tt=(k2-.5)/3, ww=2*a*Math.sqrt(Math.max(.01,1-tt*tt))+.02; B.scatola(ww,a/3+.004,.03,w[0],ys+a*(k2-1)/3,sl*.115,TMU); } });
        if(ll<ord-1){ var iu0=0, iu1=na, sot=function(q){ var u=-L/2+L/na*(q+.5); return gS(A[0]+ux*(u+L/2)+n[0]*.4,A[1]+uz*(u+L/2)+n[1]*.4)>y0+h-.02; }; while(iu0<na&&sot(iu0)) iu0++; while(iu1>iu0&&sot(iu1-1)) iu1--;      // 27 dicembre 2026: la fascia fra i due piani solo dove il muro è fuori terra; al capo est finiva 4 m dentro il colle
          if(iu1>iu0){ var lv=L*(iu1-iu0)/na, cv=-L/2+L*(iu0+iu1)/2/na; B.scatola(lv+.1,.07,.52,cv,h-.035,.12*sl,TV); B.scatola(lv,.06,.012,cv,h-.1,.18*sl,OMB); } }
        B.fine(function(B){ var zf=sl*.182;
          fr.forEach(function(w){ if(!w[3]){ var k2, N=8, a=w[1]/2, ys=w[2]-a; for(k2=0;k2<N;k2++){ var t0=PI*(1-k2/N), t1=PI*(1-(k2+1)/N), b=a+.06, P0=[w[0]+a*Math.cos(t0),ys+a*Math.sin(t0),zf], P1=[w[0]+a*Math.cos(t1),ys+a*Math.sin(t1),zf], Q1=[w[0]+b*Math.cos(t1),ys+b*Math.sin(t1),zf], Q0=[w[0]+b*Math.cos(t0),ys+b*Math.sin(t0),zf]; if(sl>0) B.quad(P0,P1,Q1,Q0,TG); else B.quad(P1,P0,Q0,Q1,TG); } } });
          var m; for(m=0;m<na;m++){ var uc=-L/2+L/na*(m+.5); if(semePal(uc*7.3,h*3.1)<.3) B.scatola(.03,.2+.25*semePal(uc,h),.012,uc+.06,h-.16-.2*semePal(uc,h),sl*.18,COLATA); } }); }); })(y0,h,fr);
      else B.dentro(mx,y0,mz,ry,function(B){ muroForato(B,L,h,.35,fr,TL,0); });
      y0+=h; }
  }
  fianco([XO,-7.33],[XO,1.6],[-1,0],TT,4,9,.55,{stretti:true,notch:true});
  fianco([XO2,1.6],[XO2,7.08],[-1,0],TT,3,6,.55,{stretti:true});
  fianco([XO2,7.08],[-1.7,7.08],[0,1],TT,2,2,.55);
  fianco([-1.7,6.6],[2.9,6.6],[0,1],TT,2,5,.55);
  fianco([2.9,5.83],[5.4,5.83],[0,1],TT,2,3,.55);
  /* la faccia sud-est, dietro il criptoportico: una fila di finestrelle sotto il piano (SCHEMA) */
  (function(){ var iv=B.infisso; B.infisso='finestra'; [[[7.1,1.0],[7.15,4.07]],[[6.75,-5.9],[7.1,1.0]]].forEach(function(q){ var a=q[0], b=q[1], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz), nx=dz/l, nz=-dx/l, m, n=Math.round(l/.6); for(m=0;m<n;m++){ var t=(m+.5)/n; B.vano(a[0]+dx*t+nx*.006,T+.22,a[1]+dz*t+nz*.006,nz,-nx,.16,.26,true); } }); B.infisso=iv; })();
  /* il balcone a un ordine sul lato verso il Velabro (Platner e Ashby, «all round the exterior of the substructions») */
  (function(){ var m, yL=TT-1.6, x=XO-.37-.21;
    if(!rov) B.scatola(.42,.05,8.8,x,TT-.05,-2.9,TV).scatola(.035,.1,8.8,x-.19,TT,-2.9,TM);
    else { var zc=-7.3; NOTCH.concat([[1.5,1.5,0]]).forEach(function(q){ if(q[0]-zc>.1) B.scatola(.42,.05,q[0]-zc,x,TT-.05,(zc+q[0])/2,TV); zc=q[1]; }); }
    B.scatola(.42,.05,8.8,x,yL,-2.9,TV); for(m=-7.1;m<=1.2;m+=rov?.9:8.8) if(!rov||semePal(m,yL)<.6) B.scatola(.035,.1,rov?.8:8.6,x-.19,yL+.05,rov?m:-2.9,TM);
    if(PC) for(m=-7.0;m<=1.4;m+=.52){ B.scatola(.3,.08,.1,x+.06,yL-.086,m,TV); if(!NOTCH.some(function(q){ return m>q[0]-.05&&m<q[1]+.05; })) B.scatola(.3,.08,.1,x+.06,TT-.136,m,TV); } })();

  /* ---- la fila degli edifici bassi lungo la Nova Via a est del palazzo (Serlorenzi), a pezzi, ognuno sul suo terreno ---- */
  for(var sx=SE+.02;sx<17.3;sx+=1.7){ var s1b=Math.min(sx+1.7,17.43), c=V((sx+s1b)/2,1.05), yr0=Math.min(gV(sx,.55),gV(s1b,.55))-.06;
    (function(s0,s1,c,yr0){ B.dentro(c[0],yr0,c[1],RY,function(B){ var w=s1-s0;
      B.scatola(w-.02,.9,1,0,0,0,TM); if(!rov) B.falde(w-.02,.18,1.04,0,.9,0,P.coppi,0,TM);
      var nc=Math.max(1,Math.round(w/.58)), m; for(m=0;m<nc;m++){ var x=-w/2+w/nc*(m+.5); B.vano(x,.02,-.508,-1,0,.3,.42).vano(x,.55,-.508,-1,0,.16,.22); } }); })(sx,s1b,c,yr0); }
  /* le tre rampe verso il colle, dal tetto della fila a est (schema) */
  RM.tiberianaRampe=0; [13.8,16.6].forEach(function(s){ var a=V(s,1.55), b=V(s,3.0), ya=gS(a[0],a[1])+.9, yb2=gS(b[0],b[1])+.05; if(yb2<ya+.3) return; RM.tiberianaRampe++;
    B.dentro((a[0]+b[0])/2,0,(a[1]+b[1])/2,RY,function(B){ var p=[[-.18,ya,-.725],[.18,ya,-.725],[.18,yb2,.725],[-.18,yb2,.725]];
      B.quad(p[0],p[1],p[2],p[3],TV).quad([-.18,ya-.2,-.725],[.18,ya-.2,-.725],p[1],p[0],TM).quad([.18,ya-.2,-.725],[.18,yb2-.2,.725],p[2],p[1],TM).quad([-.18,yb2-.2,.725],[-.18,ya-.2,-.725],p[0],p[3],TM); }); });
  /* gli archi che scavalcano la via Nova: cinque archi di contrasto presso la casa delle Vestali e uno più avanti (Serlorenzi); misure schema */
  [.8,1.6,2.4,3.2,4.0,9.2].forEach(function(s,q){ var a=V(s,.55), b=V(s,-.75), yv=gV(s,0), top=yv+(q===5?1.5:1.25);
    var dx=a[0]-b[0], dz=a[1]-b[1], L=Math.hypot(dx,dz), ry=Math.atan2(-dz/L,dx/L);
    B.dentro((a[0]+b[0])/2,yv-.15,(a[1]+b[1])/2,ry,function(B){ var H=top-yv+.15, ha=(q===5?1.05:.85)+.15, x0=.75-L/2, k; var N=PC?24:10, LIS=M0, LISV=null; if(!rov){ LIS=P.intonaco.clone().multiplyScalar(lum(M0)/lum(P.intonaco)); LIS.tipo=0; LISV=LIS.clone(); LISV.tipo=.48; } muroArco(B,L,H,.25,[[x0,1.0,ha]],LIS,N,LISV);
      B.scatola(L+.06,.06,.33,0,H,0,TV).scatola(L+.02,.03,.28,0,H-.032,0,TG);      // la cimasa di travertino e la ghiera sulle due facce (schema)
      if(PC) [-.129,.129].forEach(function(z){ for(k=0;k<N;k++){ var t0=PI*(1-k/N), t1=PI*(1-(k+1)/N), ys=ha-.5, P0=[x0+.5*Math.cos(t0),ys+.5*Math.sin(t0),z], P1=[x0+.5*Math.cos(t1),ys+.5*Math.sin(t1),z], Q0=[x0+.57*Math.cos(t0),ys+.57*Math.sin(t0),z], Q1=[x0+.57*Math.cos(t1),ys+.57*Math.sin(t1),z]; if(z<0) B.quad(P1,P0,Q0,Q1,TG); else B.quad(P0,P1,Q1,Q0,TG); } }); }); });

  /* ---- il criptoportico lungo il lato sud-est (OpenStreetMap, «Criptoportico Neroniano»; Romanelli: diciotto bocche di lupo) ---- */
  [[[7.36,5.5],[7.35,1.2]],[[7.35,1.2],[6.82,-7.1]]].forEach(function(q){ var A=q[0], Bq=q[1], dx=Bq[0]-A[0], dz=Bq[1]-A[1], L=Math.hypot(dx,dz), ux=dx/L, uz=dz/L, ya=1e9, ry=Math.atan2(-uz,ux);
    for(j=0;j<=8;j++) ya=Math.min(ya,gS(A[0]+dx*j/8,A[1]+dz*j/8)); ya-=.1;
    B.dentro((A[0]+Bq[0])/2,ya,(A[1]+Bq[1])/2,ry,function(B){ B.scatola(L+.02,T+.14-ya,.41,0,0,0,TM); });
    var nb=Math.round(L/.62); for(i=0;i<nb;i++){ var t=(i+.5)/nb, qx=A[0]+dx*t, qz=A[1]+dz*t, yy=T+.148;
      B.quad([qx-ux*.07-uz*.06,yy,qz-uz*.07+ux*.06],[qx-ux*.07+uz*.06,yy,qz-uz*.07-ux*.06],[qx+ux*.07+uz*.06,yy,qz+uz*.07-ux*.06],[qx+ux*.07-uz*.06,yy,qz+uz*.07+ux*.06],P.ombra); } });

  /* ---- in cima: i viali, i giardini, la corte con l'esedra ---- */
  var yC=TT+.02, K0=KX0+DX, K1=KX1+DX, Z0=KZ0+DZ, Z1=KZ1+DZ, ZE=5.8;
  /* 27 dicembre 2026: le siepi si fermano prima dell'orlo della peschiera (prima la attraversavano) */
  function aggira(L,s){ var z=(s[2]+s[3])/2, q=(z-4.6)/.84; if(Math.abs(q)>=1 || s[1]-s[0]<s[3]-s[2]){ L.push(s); return L; } var h=.51*Math.sqrt(1-q*q), a=5.45-h, b=5.45+h;
    if(s[1]<=a||s[0]>=b) L.push(s); else { if(a-s[0]>.06) L.push([s[0],a,s[2],s[3]]); if(s[1]-b>.06) L.push([b,s[1],s[2],s[3]]); } return L; }
  if(!selv&&!rov){
    [[-4.14,K0-.04,-.3,.3],[K1+.04,6.45,-.3,.3],[-4.6,-4.14,-4.9,1.4],[6.3,6.75,-4.9,4.9],[1.28,1.88,-9.4,Z0-.42],[1.28,1.88,Z1+.04,ZE]].forEach(function(r){ B.scatola(r[1]-r[0],.01,r[3]-r[2],(r[0]+r[1])/2,yC,(r[2]+r[3])/2,P.terra); });
    [[-4.14,-.5,-4.44,-2.3],[3.55,6.1,-4.44,-2.3],[-3.0,-.5,2.3,4.44],[3.55,6.1,2.3,4.44]].forEach(function(g,gi){
      [[g[0],g[1],g[2],g[2]+.05],[g[0],g[1],g[3]-.05,g[3]],[g[0],g[0]+.05,g[2]+.05,g[3]-.05],[g[1]-.05,g[1],g[2]+.05,g[3]-.05]].reduce(aggira,[]).forEach(function(s){ B.scatola(s[1]-s[0],.06,s[3]-s[2],(s[0]+s[1])/2,yC,(s[2]+s[3])/2,P.chioma); }); });
    [[-5.5,-4.9],[5.0,5.6]].forEach(function(t){ [[K0+.1,1.2],[1.96,K1-.1]].forEach(function(u){ var ltA=B.lt; B.lt=3; B.scatola(u[1]-u[0]-.1,.04,t[1]-t[0]-.1,(u[0]+u[1])/2,yC,(t[0]+t[1])/2,PRATO); B.lt=ltA;
      [[u[0],u[1],t[0],t[0]+.05],[u[0],u[1],t[1]-.05,t[1]],[u[0],u[0]+.05,t[0]+.05,t[1]-.05],[u[1]-.05,u[1],t[0]+.05,t[1]-.05]].forEach(function(s){ B.scatola(s[1]-s[0],.07,s[3]-s[2],(s[0]+s[1])/2,yC,(s[2]+s[3])/2,P.chioma); }); }); });
  }
  /* le aiuole dei quattro giardini e il prato mosso (schema); dal 750 il verde cresce a chiazze, dall'800 anche cespugli e mucchi di macerie sul piano */
  /* 27 dicembre 2026: due chiazze (o una chiazza e un vialetto) che si toccano stavano a volte alla stessa quota e sfarfallavano: ognuna prende il primo livello libero, 4,5 cm uno dall'altro, sopra la terra dei vialetti */
  var POSATE=[[KX0+1.41,KZ0+2.68,.55,.7,.02]];      // il pavimento dell'edificio di Giovanni VII, 2 cm sopra il piano della corte
  if(rov) [[-.6,-1.1],[.7,.3],[-.4,1.3],[.6,-1.4]].forEach(function(q){ POSATE.push([q[0],q[1],.3,.26,.02]); });
  var MONC=[[-3.6,-1.2,0],[-3.0,3.4,1],[4.9,-1.0,0],[4.2,3.2,1],[1.5,-4.6,1],[1.5,4.4,0]];
  if(rov) MONC.forEach(function(q,m){ var l=(.8+.7*semePal(m,9))/2; POSATE.push([q[0],q[1],q[2]?l:.07,q[2]?.07:l,.02]); });      // la cima bassa dei monconi di muro (2 cm sul modello, 20 veri): nessuna chiazza d'erba alla stessa quota      // e i mucchi di macerie
  function livello(x,z,a,b){ var base=(selv||rov)?.0045:.0205, k=0, y, occupato=function(q){ return Math.abs(q[4]-y)<.004 && Math.abs(q[0]-x)<.9*(q[2]+a) && Math.abs(q[1]-z)<.9*(q[3]+b); }; do { y=base+.0045*k++; } while(k<14 && POSATE.some(occupato)); POSATE.push([x,z,a,b,y]); return y; }
  function chiazza(x,z,a,b,col){ if(Math.hypot((x-5.45)/(.44+.84*a),(z-4.6)/(.77+.84*b))<1) return;      // 27 dicembre 2026: niente erba sopra la peschiera (stava a un centimetro dall'acqua e tremolava)
    var lt0=B.lt, k, P0=[], dy=livello(x,z,a,b); B.lt=3; for(k=0;k<9;k++){ var g=k*PI*2/9, r=.5+.34*semePal(x*3+k,z*5); P0.push([x+a*r*Math.cos(g),z+b*r*Math.sin(g)]); }      // chiazza storta, non un riquadro
    for(k=0;k<9;k++){ var u=P0[k], v=P0[(k+1)%9]; B.tri([x,yC+dy,z],[v[0],yC+dy,v[1]],[u[0],yC+dy,u[1]],col); } B.lt=lt0; }
  /* sta sul piano (col suo ingombro m)? niente erba, sassi o rocchi oltre il bordo */
  function sulPiano(x,z,m){ return [[0,0],[-m,0],[m,0],[0,-m],[0,m]].every(function(d){ var px=x+d[0], pz=z+d[1], i, j, c=false; for(i=0,j=deck.length-1;i<deck.length;j=i++){ var a=deck[i], b=deck[j]; if((a[1]>pz)!==(b[1]>pz)&&px<(b[0]-a[0])*(pz-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; }); }
  if(!selv&&!rov){
    [[-4.14,-.5,-4.44,-2.3],[3.55,6.1,-4.44,-2.3],[-3.0,-.5,2.3,4.44],[3.55,6.1,2.3,4.44]].forEach(function(g,gi){
      var w=g[1]-g[0], d=g[3]-g[2], cx=(g[0]+g[1])/2, cz=(g[2]+g[3])/2;
      B.scatola(w-.1,.012,.12,cx,yC,cz,P.terra).scatola(.12,.012,d-.1,cx,yC+.004,cz,P.terra);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q,qi){ var x=cx+q[0]*(w/4+.02), z=cz+q[1]*(d/4+.02), a=w/2-.24, b=d/2-.24; if(gi===3 && qi===3) return;      // qui sta la peschiera
        chiazza(x,z,a,b,RM.col(0x66763f));
        [[x,z-b/2,a,.045],[x,z+b/2,a,.045],[x-a/2,z,.045,b],[x+a/2,z,.045,b]].forEach(function(s){ B.scatola(s[2],.055,s[3],s[0],yC,s[1],P.chioma); }); });
      B.cilindro(.14,.0745,cx,yC-.0045,cz,P.marmo,.14,12).cilindro(.1,.02,cx,yC+.06,cz,P.acqua,.1,12); });
  }
  (function(){ var n=selv||rov?110:40; for(i=0;i<n;i++){ var x=-4.3+10.6*semePal(i,11.3), z=-6.2+11.4*semePal(i,4.7); if((x>K0-.45&&x<K1+.45&&z>Z0-.7&&z<Z1+.45)||!sulPiano(x,z,.55)) continue; if(!selv&&!rov&&((x>-4.9&&x<0&&z>-4.9&&z<-1.9)||(x>3.1&&x<6.5&&z>-4.9&&z<-1.9)||(x>-3.5&&x<0&&z>1.9&&z<4.9)||(x>3.1&&x<6.5&&z>1.9&&z<4.9))) continue;
      var q=semePal(i,2.9); chiazza(x,z,.35+.75*q,.3+.6*semePal(i,8.1),(selv||rov)?(q<.3?RM.col(0x9a8a68):q<.65?RM.col(0x78794c):RM.col(0x66713f)):(q<.5?RM.col(0x848a58):RM.col(0x6c7646))); } })();
  if(selv||rov){ for(i=0;i<(rov?150:60);i++){ var x=-4.3+10.6*semePal(i,21.7), z=-6.2+11.4*semePal(i,14.9); if((x>K0-.2&&x<K1+.2&&z>Z0-.6&&z<Z1+.2)||!sulPiano(x,z,.14)) continue; var r=.04+.1*semePal(i,6.3)*semePal(i,7.9);
      B.geo(new THREE.SphereGeometry(r,5,3).scale(1.35,.75,1.1).translate(x,yC+r*.3,z),i%2?P.chioma:P.chioma2); } }
  if(rov){ [[-3.4,-5.3],[-4.0,1.0],[-2.2,5.3],[4.4,5.0],[5.9,1.4],[5.7,-3.4],[3.8,-7.0],[-.9,-5.6],[1.7,3.6]].forEach(function(q,m){ if(sulPiano(q[0],q[1],.5)) macerieBasse(B,q[0],q[1],.32+.2*semePal(m,3),.22,.05+.04*semePal(m,5),yC+.0045,m*19+3,12,MATT); });
    /* monconi di muri e di pilastri rimasti in piedi sul piano (schema) */
    MONC.forEach(function(q,m){ var lun=.8+.7*semePal(m,9), a=q[2]?[q[0]-lun/2,q[1]]:[q[0],q[1]-lun/2], b=q[2]?[q[0]+lun/2,q[1]]:[q[0],q[1]+lun/2]; muroRotto(B,a[0],a[1],b[0],b[1],.14,yC,.3+.22*semePal(m,2),.25,MATT,false); }); }
  [[K0,-6.6,Z0],[K1,-6.6,Z0],[K0,Z1,ZE],[K1,Z1,ZE]].forEach(function(m){ var L=m[2]-m[1];      // i due muri sottili fra le fasce (Krause), fuori dalla corte
    B.scatola(.07,rov?.14:.3,L,m[0],yC,(m[1]+m[2])/2,TIN); if(!rov) B.scatola(.11,.025,L,m[0],yC+.3,(m[1]+m[2])/2,TV); });
  B.dentro(DX,0,DZ,0,function(B){ corte(B); });
  function corte(B){
    var i, k;
    [[KX0,CX0],[CX1,KX1]].forEach(function(u){ var w=u[1]-u[0], d=KZ1-KZ0, x=(u[0]+u[1])/2, z=(KZ0+KZ1)/2;
      if(corteRotta){ guscio(B,w,HW*(rov?.8:1),d,x,yC,z,TIN,.5); return; }
      B.scatola(w,HW,d,x,yC,z,TIN).falde(d,.26,w+.08,x,yC+HW,z,P.coppi,PI/2,TIN); });
    [[CZ1,KZ1],[KZ0,CZ0]].forEach(function(t){ var w=CX1-CX0+.04, d=t[1]-t[0], x=(CX0+CX1)/2, z=(t[0]+t[1])/2;
      if(corteRotta){ guscio(B,w,(HW-.02)*(rov?.8:1),d,x,yC,z,TIN,.5); return; }
      B.scatola(w,HW-.02,d,x,yC,z,TIN).falde(w,.26,d+.08,x,yC+HW-.02,z,P.coppi,0,TIN); });
    if(!rov){ B.aperture(KX0,KZ0+.2,KX0,KZ1-.2,9,yC+.12,.3,.16,true).aperture(KX1,KZ1-.2,KX1,KZ0+.2,9,yC+.12,.3,.16,true).aperture(KX0+.2,KZ1,KX1-.2,KZ1,6,yC+.12,.3,.16,true); }
    if(!corteRotta){ B.aperture(KX0,KZ0+.2,KX0,KZ1-.2,9,yC+.58,.24,.14,true).aperture(KX1,KZ1-.2,KX1,KZ0+.2,9,yC+.58,.24,.14,true).aperture(KX0+.2,KZ1,KX1-.2,KZ1,6,yC+.58,.24,.14,true); B.aperture(KX1-.2,KZ0,.56,KZ0,2,yC+.58,.24,.14,true).aperture(-.84,KZ0,KX0+.2,KZ0,2,yC+.58,.24,.14,true); }
    (function(){ var q=.08, a0=CX0+q, a1=CX1-q, b0=CZ0+q, b1=CZ1-q, hc=.6, dx=(a1-a0)/4, dz=(b1-b0)/7;
      if(!rov){ B.colonne(a0,b0,a0,b1,8,hc,.032,yC).colonne(a1,b0,a1,b1,8,hc,.032,yC).colonne(a0+dx,b0,a1-dx,b0,3,hc,.032,yC).colonne(a0+dx,b1,a1-dx,b1,3,hc,.032,yC); }
      else { for(k=0;k<8;k++){ var z=b0+dz*k*7/7; [a0,a1].forEach(function(x){ var h=.6*(.15+.8*semePal(x*9,k*3.1)); if(semePal(x,k)<.62) B.cilindro(.03,h,x,yC,b0+(b1-b0)/7*k,P.marmo,.028,8); else B.geo(new THREE.CylinderGeometry(.03,.03,.22,8).rotateZ(PI/2).rotateY(k*1.7).translate(x+(x<0?.14:-.14),yC+.03,b0+(b1-b0)/7*k),P.marmo); }); } }
      if(!corteRotta) [[CX0,a0+.03,b0-.03,b1+.03],[a1-.03,CX1,b0-.03,b1+.03],[a0+.03,a1-.03,CZ0,b0+.03],[a0+.03,a1-.03,b1-.03,CZ1]].forEach(function(r){ B.scatola(r[1]-r[0],.035,r[3]-r[2],(r[0]+r[1])/2,yC+hc,(r[2]+r[3])/2,P.coppi); });
      var ltA=B.lt; B.lt=3; B.scatola(a1-a0-.1,.02,b1-b0-.1,(a0+a1)/2,yC,(b0+b1)/2,(selv||rov||corteRotta)?PRATO_L:PRATO); B.lt=ltA;
      if(!gio) for(i=0;i<4;i++) B.scatola(.12,.012,.08,-.4+i*.42,yC+.021,i%2?-1.2:1.4,P.ombra); })();      // le bocche di luce del criptoportico centrale
    var ex=-.14, rx=.67, rz=.38, pr=[];      // l'esedra ribassata sul lato verso il Foro
    for(k=0;k<=12;k++){ var a=PI*k/12; pr.push([ex+rx*Math.cos(a),KZ0-rz*Math.sin(a)]); }
    var he=rov?.45:HW*.8;
    B.striscia(pr,yC,pr,yC+he,TIN,false).striscia(pr.slice().reverse(),yC,pr.slice().reverse(),yC+he,TIN,false);
    for(k=0;k<(corteRotta?0:4);k++){ var t0=PI/2*k/4, t1=PI/2*(k+1)/4, r0=Math.cos(t0), r1=Math.cos(t1);
      var a0=pr.map(function(p){ return [ex+(p[0]-ex)*r0,KZ0+(p[1]-KZ0)*r0]; }), a1=pr.map(function(p){ return [ex+(p[0]-ex)*r1,KZ0+(p[1]-KZ0)*r1]; });
      B.striscia(a0,yC+HW*.8+.3*Math.sin(t0),a1,yC+HW*.8+.3*Math.sin(t1),P.coppi,false).striscia(a0.slice().reverse(),yC+HW*.8+.3*Math.sin(t0),a1.slice().reverse(),yC+HW*.8+.3*Math.sin(t1),P.coppi,false); }
    if(gio) giovanni(B);
    if(rov){ [[-.6,-1.1],[.7,.3],[-.4,1.3],[.6,-1.4]].forEach(function(q,i){ macerieBasse(B,q[0],q[1],.26,.2,.12,yC+.02,i*17+2,8,MATT); });
      for(i=0;i<22;i++){ var x=CX0+.1+(CX1-CX0-.2)*semePal(i,5), z=CZ0+.1+(CZ1-CZ0-.2)*semePal(i,9), r=.04+.06*semePal(i,2); if(!(x>KX0+.9&&x<KX0+1.95&&z>KZ0+2&&z<KZ0+3.4)) B.geo(new THREE.SphereGeometry(r,5,3).scale(1.3,.7,1.1).translate(x,yC+r*.3,z),i%2?P.chioma:P.chioma2); } }
  }
  /* L'EDIFICIO DELL'VIII SECOLO (Dey 2019, fig. 6): a «L» di 12,4 x 9,4 m, un piano, muri di tufelli e pezzi di mattone e di marmo senza corsi; il lato corto verso l'esedra a 20,6 m dal muro dell'esedra, il fianco nord-ovest a 9,4 m dal muro della corte;
     la rientranza nell'angolo est; la porta sul lato corto a sud-ovest. Gli ambienti «a» (nel portico nord-ovest) e «c» (nell'angolo nord). Altezza, tetto e finestre SCHEMA. */
  function giovanni(B){
    var x0=KX0+.94, x1=x0+.94, z0=KZ0+2.06, z1=z0+1.24, xn=x1-.34, zn=z0+.49, H=.36, y=yC+.02, k;
    var C1=RM.col(0xb6a488), C2=RM.col(0xa08468), C3=RM.col(0xc9c0ae), MUR1=rov?C2:C1;
    function muro(a,b,n,h){ parete(a,b,y,y+h,MUR1,n); parete([a[0]-n[0]*.06,a[1]-n[1]*.06],[b[0]-n[0]*.06,b[1]-n[1]*.06],y,y+h,C2,[-n[0],-n[1]]); piano(a,b,[b[0]-n[0]*.06,b[1]-n[1]*.06],[a[0]-n[0]*.06,a[1]-n[1]*.06],y+h,C3);
      if(PC) B.fine(function(B){ var L=Math.hypot(b[0]-a[0],b[1]-a[1]), m, nm=Math.round(L*26); for(m=0;m<nm;m++){ var t=semePal(a[0]+m,a[1]*3), v=semePal(a[1]+m,a[0]*5), x=a[0]+(b[0]-a[0])*t+n[0]*.003, z=a[1]+(b[1]-a[1])*t+n[1]*.003; B.scatola(.035+.04*v,.022+.02*t,.006,x,y+.03+(h-.08)*v,z,m%3===0?C3:C2,Math.atan2(-(b[1]-a[1]),b[0]-a[0])); } }); }
    var W=[[x0,z0],[xn,z0],[xn,zn],[x1,zn],[x1,z1],[x0,z1]], NN=[[0,-1],[1,0],[0,-1],[1,0],[0,1],[-1,0]];
    for(k=0;k<6;k++) muro(W[k],W[(k+1)%6],NN[k],H);
    var iv=B.infisso; B.infisso='porta'; B.vano((x0+x1)/2-.05,y,z1+.006,1,0,.25,.27,true);
    B.infisso='finestra'; [z0+.3,z0+.85].forEach(function(z){ B.vano(x0-.006,y+.17,z,0,1,.09,.12,true); }); B.vano(x1+.006,y+.17,z0+.9,0,-1,.09,.12,true); B.vano(x0+.22,y+.17,z0-.006,-1,0,.09,.12,true); B.infisso=iv;
    if(!rov){ B.falde(z1-z0+.08,.17,xn-x0+.08,(x0+xn)/2,y+H,(z0+z1)/2,P.coppi,PI/2,MUR1);
      B.quad([xn,y+H+.1,zn],[xn,y+H+.1,z1+.04],[x1+.04,y+H,z1+.04],[x1+.04,y+H,zn],P.coppi); B.tri([xn,y+H,zn],[xn,y+H+.1,zn],[x1,y+H,zn],MUR1); B.tri([xn,y+H,z1],[x1,y+H,z1],[xn,y+H+.1,z1],MUR1); }
    else { B.falde(.5,.16,xn-x0+.08,(x0+xn)/2,y+H,z1-.24,P.coppi,PI/2,MUR1); ciuffiK(x0,x1,z0,z1,y+.01); }
    function ciuffiK(a,b,c,d,yy){ var i; for(i=0;i<8;i++){ var r=.03+.04*semePal(i,a); B.geo(new THREE.SphereGeometry(r,5,3).scale(1.2,.7,1).translate(a+(b-a)*semePal(i,c),yy+r*.3,c+(d-c)*semePal(i,d)),P.chioma); } }
    /* gli ambienti «a» e «c» nel portico: muri bassi e tetto a una falda (SCHEMA l'alzato) */
    [[KX0+.55,KX0+1.0,KZ0+.9,KZ0+1.74],[KX0+.56,KX0+1.06,KZ0+.62,KZ0+.66]].forEach(function(q,j){ if(j) q=[CX0+.04,CX0+.54,CZ0+.04,CZ0+.7]; else q=[KX0+.52,KX0+.97,KZ0+.9,KZ0+1.74];
      var h=.24; [[[q[0],q[2]],[q[1],q[2]],[0,-1]],[[q[1],q[2]],[q[1],q[3]],[1,0]],[[q[1],q[3]],[q[0],q[3]],[0,1]],[[q[0],q[3]],[q[0],q[2]],[-1,0]]].forEach(function(e){ muro(e[0],e[1],e[2],h); });
      if(!rov) B.quad([q[0]-.03,y+h+.1,q[2]-.03],[q[0]-.03,y+h+.1,q[3]+.03],[q[1]+.03,y+h,q[3]+.03],[q[1]+.03,y+h,q[2]-.03],P.coppi); });
  }
  /* la peschiera ellittica col canale, nell'angolo sud: orlo di marmo, acqua fino al 537 */
  (function(){ var cx=5.45, cz=4.6, ra=.42, rb=.75, N=18, y1=TT+.08, yA2=TT+.055, o=[], q=[];
    for(i=0;i<N;i++){ var a=2*PI*i/N; o.push([cx+ra*Math.cos(a),cz+rb*Math.sin(a)]); q.push([cx+(ra-.06)*Math.cos(a),cz+(rb-.06)*Math.sin(a)]); }
    for(i=0;i<N;i++){ var a0=o[i], a1=o[(i+1)%N], b0=q[i], b1=q[(i+1)%N];
      B.quad([a1[0],TT+.02,a1[1]],[a0[0],TT+.02,a0[1]],[a0[0],y1,a0[1]],[a1[0],y1,a1[1]],P.marmo).quad([a1[0],y1,a1[1]],[a0[0],y1,a0[1]],[b0[0],y1,b0[1]],[b1[0],y1,b1[1]],P.marmo)
       .quad([b1[0],y1,b1[1]],[b0[0],y1,b0[1]],[b0[0],yA2-.035,b0[1]],[b1[0],yA2-.035,b1[1]],P.marmo).tri([cx,yA2,cz],[b1[0],yA2,b1[1]],[b0[0],yA2,b0[1]],secca?P.terra:P.acqua); }
    [-.05,.05].forEach(function(d){ B.scatola(.015,.03,rb*2-.14,cx+d,yA2-.012,cz,P.marmo); }); })();
  /* il giardino pensile col portico sopra gli archi dell'angolo nord (Krause p. 786: un peristilio a giardino) */
  if(!rov) portico(B,2.0,2.0,-3.3,TT+.02,-8.25,.55,P.prato);
  else { for(k=0;k<6;k++){ var x=-4.2+(k%3)*.85, z=-8.9+Math.floor(k/3)*1.3; if(semePal(k,4)<.7&&sulPiano(x,z,.12)) B.cilindro(.028,.1+.35*semePal(k,8),x,TT+.02,z,P.marmo,.024,8); } }
};
};
})();
