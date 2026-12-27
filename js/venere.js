/* IL TEMPIO DI VENERE E ROMA RIFATTO (25 dicembre 2026, gruppo V del quarto giro). Mandato sui fatti: src/testi/dossier/ricerca-17-7-venere-roma.md (Ferrajoli, tesi di Napoli; Viscontini 2025; Platner e Ashby;
   Hülsen 1909; Lanciani; Taylor e Cresy; figure 1a-1d, 2b, 2c, 3a, 4b guardate). Coordinate della voce: 1 unità = 10 m, +x verso il Colosseo, -x verso il Foro, +z verso la via Sacra.
   FONTE (dalla tesi di Ferrajoli e dalla pianta di lavoro): stilobate 111,66 x 54,14 m su sette gradini; due file di colonne tutt'intorno, dieci sulle fronti e ventidue sui fianchi, con le colonne d'angolo
   a 105,735 x 48,22 m d'asse e i passi della fronte 6,00 - 5,52 - 5,52 - 5,035 - 5,035 m; una terza fila davanti alle celle; in tutto 124 colonne; colonna di 17,76 m (diametro 1,776), corinzia scanalata
   di proconnesio; trabeazione di 4,82 m (architrave a due fasce, fregio liscio, cornice a mensoloni, sima con teste di leone); frontone di 18,5 gradi (circa 8,9 m); due celle schiena contro schiena, muri di
   mattoni di Massenzio spessi 2,3 m e alti circa 26 (blocco di circa 77 x 30 m), pronao con le ante, absidi di circa 10,6 m di luce; portici di granito grigio alti circa 11,2 m con colonne di 1,20 m di
   diametro e passo di circa 4,6 m, a nord una fila davanti al muro di fondo, a sud due file aperte; un propileo di circa 27 x 15 m al mezzo di ogni lato lungo, con quattro colonne davanti e quattro dietro;
   nessun portico sui lati corti; tetto a due spioventi di tegole di bronzo dorato (Platner e Ashby: «gilt tiles»).
   SCHEMA (detto in scheda): tutta la trabeazione fuori dalle misure complessive (le tre parti sono in proporzione), il disegno delle mensole e delle teste di leone (solo da vicino), l'interno delle celle
   (intonaco liscio e nicchie dell'abside come vani scuri), la forma e l'altezza dei propilei, il nome e la fila delle colonne cadute nell'847 (soprattutto a ovest: scelta nostra), le volte rimaste, la scala
   e le due rampe verso il Colosseo, le nicchie del muro verso la via Sacra, il colore del granito dei portici. Le scale dei propilei verso le vie non sono disegnate.
   Le tre geometrie (st: 0 fino al 629, con le tegole di bronzo dorato; 1 dal 630 al 846, senza tegole, col tetto di legno che il modello fa marcire; 2 dall'847, in rovina) stanno nella stessa maglia
   e cambiano per anno (blocco in fondo a js/monumenti.js, come per i templi del Foro). */
RM.venereRoma=function(K){
  var P=K.P, PI=Math.PI, tmCol=K.tmCol, tmTrab=K.tmTrab, tmLat=K.tmLat, tmScanal=K.tmScanal, tmMuroRotto=K.tmMuroRotto, tmBlocchi=K.tmBlocchi, scalaSuolo=K.scalaSuolo, facciaV=K.facciaV, suSuolo=K.suSuolo, arcoCieco=K.arcoCieco, arto=K.arto;
  var YP=.70, NG=7, RG=.03, PG=.0335, YS=YP+NG*RG, HC=1.776, RC=.0888, YC=YS+HC, TRAB=.482, YT=YC+TRAB;      // piano della terrazza, sette gradini di 3 cm (30 cm veri), stilobate, colonna, cima delle colonne, cima della trabeazione
  var XE=5.28675, ZE=2.411, XI=4.78325, ZI=1.9075, XT=4.27975, PA=.5035, ZF=[.30,.852,1.404,1.9075,2.411];      // assi delle colonne (fascicolo: 52,8675 / 24,11 / 47,8325 / 19,075 / 42,7975 m)
  var YM=3.3, XC=.62, XF=2.67, XP=3.86, ZM=1.52, TM=.23;      // cima dei muri delle celle (circa 26 m sopra la terrazza), fondo delle celle, fronte delle celle, fine delle ante, fianchi, spessore dei muri
  var HP=1.12, RP=.06, ZN=-4.25, ZS1=3.9, ZS2=4.54, XPR=1.35;      // portici: altezza di 11,2 m, raggio, fila nord, due file sud, mezza larghezza dei propilei (27 m)
  var LS=1.5, ZC=.2;      // la scalinata verso il Foro: larga 30 m, dal mezzo dell'asse verso la via Sacra (lz da -0,9 a 2,1). A nord non può allargarsi: urta la scalinata e il portico sud della basilica di Massenzio; a sud il terreno del modello sale e il primo gradino supererebbe mezzo metro
  function hash(a,b,c){ var s=Math.sin(a*12.9898+b*78.233+c*37.719)*43758.5453; return s-Math.floor(s); }

  /* quadrilatero a gradoni (B.quadS) col verso giusto: hint è la direzione verso cui deve guardare; D4 sono gli scarti dei quattro vertici (da lontano il gradino si chiude sul piano dei cigli, vedi B.quadS) */
  function quadSO(B,Q,col,D,ped,hint){
    var a=[Q[1][0]-Q[0][0],Q[1][1]-Q[0][1],Q[1][2]-Q[0][2]], b=[Q[2][0]-Q[0][0],Q[2][1]-Q[0][1],Q[2][2]-Q[0][2]], n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    if(n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]<0){ Q=[Q[0],Q[3],Q[2],Q[1]]; D=[D[0],D[3],D[2],D[1]]; }
    B.quadS(Q[0],Q[1],Q[2],Q[3],col,D[0],D[1],D[2],D[3],ped); }
  /* una salita a gradini: P(s,t) dà [x,z] lungo il percorso (s) e di traverso (t); w mezza larghezza; passi: {s0,s1,y,col} dal basso, yb la quota di partenza.
     Alzata e pedata di ogni gradino sono quadrilateri B.quadS: sotto i sei pixel d'alzata i gradini si chiudono sul piano dei cigli e non fanno più onde (riserve 679 e 1600) */
  function salita(B,P2,w,passi,yb){
    var p0=P2(0,0), p1=P2(1,0), dx=p1[0]-p0[0], dz=p1[1]-p0[1], i;
    for(i=0;i<passi.length;i++){ var g=passi[i], prev=i?passi[i-1].y:yb, rise=g.y-prev, nx=i<passi.length-1?passi[i+1].y-g.y:0;
      function V(s,t,y){ var q=P2(s,t); return [q[0],y,q[1]]; }
      if(rise>.002) quadSO(B,[V(g.s0,-w,prev),V(g.s0,w,prev),V(g.s0,w,g.y),V(g.s0,-w,g.y)],g.col,[i?rise:0,i?rise:0,0,0],false,[-dx,0,-dz]);
      quadSO(B,[V(g.s0,-w,g.y),V(g.s0,w,g.y),V(g.s1,w,g.y),V(g.s1,-w,g.y)],g.col,[0,0,nx>.002?nx:0,nx>.002?nx:0],nx>.002,[0,1,0]); } }
  /* un prisma lungo un percorso (guance e cornici delle scale): P(s,t) come sopra, s da s0 a s1, t da t0 a t1, fondo yb, cima yt0 in s0 e yt1 in s1 */
  function prismaG(B,P2,s0,s1,t0,t1,yb,yt0,yt1,col){
    var p0=P2(0,0), p1=P2(1,0), dx=p1[0]-p0[0], dz=p1[1]-p0[1];
    function V(s,t,y){ var q=P2(s,t); return [q[0],y,q[1]]; }
    facciaV(B,V(s0,t1,yb),V(s1,t1,yb),V(s1,t1,yt1),V(s0,t1,yt0),col,[-dz,0,dx]); facciaV(B,V(s0,t0,yb),V(s1,t0,yb),V(s1,t0,yt1),V(s0,t0,yt0),col,[dz,0,-dx]);
    facciaV(B,V(s0,t0,yt0),V(s1,t0,yt1),V(s1,t1,yt1),V(s0,t1,yt0),col,[0,1,0]); facciaV(B,V(s0,t0,yb),V(s0,t1,yb),V(s0,t1,yt0),V(s0,t0,yt0),col,[-dx,0,-dz]); }

  /* l'elenco delle 124 colonne del tempio: [x, z, fila] con fila 0 esterna, 1 interna, 2 terza davanti alle celle */
  function elencoColonne(){ var L=[], i, s, q, k;
    for(i=0;i<22;i++) for(q=-1;q<=1;q+=2) L.push([-XE+i*PA,q*ZE,0]);
    for(i=0;i<20;i++) for(q=-1;q<=1;q+=2) L.push([-XI+i*PA,q*ZI,1]);
    for(s=-1;s<=1;s+=2){ for(k=0;k<4;k++) for(q=-1;q<=1;q+=2) L.push([s*XE,q*ZF[k],0]); for(k=0;k<3;k++) for(q=-1;q<=1;q+=2){ L.push([s*XI,q*ZF[k],1]); L.push([s*XT,q*ZF[k],2]); } }
    return L; }
  var COL=elencoColonne();
  function resta(c,st){ if(st<2) return true; var x=c[0], pf=x<-3?.78:x<-1?.6:x<1.5?.4:x<3.5?.3:.22; return hash(c[0],c[1],c[2]+3)>pf; }      // l'847: cadono più colonne a ovest (verso il Foro), meno a est (scelta nostra, detta in scheda)

  function colonna(B,c,tel){ tmCol(B,c[0],c[1],HC,RC,YS,P.marmo); tmScanal(B,c[0],c[1],YS+.18,HC-.36,RC,P.marmo,16); }

  /* i sette gradini del tempio: ognuno parte dal piano della terrazza, così non ci sono facce che combaciano con quelle sotto */
  function gradini(B){ var k, e0x=5.583+(NG-1)*PG, e0z=2.707+(NG-1)*PG;
    for(k=0;k<NG-1;k++){      // i sei gradini bassi sono anelli a gradoni (alzata e pedata, B.quadS); il più alto resta il blocco, con la sua cima e il suo fianco
      var ex=e0x-k*PG, ez=e0z-k*PG, ix=ex-PG, iz=ez-PG, y0=k?YP+RG*k:YP, y1=YP+RG*(k+1), dA=k?RG:0, dB=RG, sg=[[1,0],[-1,0],[0,1],[0,-1]];
      sg.forEach(function(v){ var nx=v[0], nz=v[1], ax=nx?ex*nx:0, az=nz?ez*nz:0;      // il lato è a x=±ex (nx) o a z=±ez (nz)
        var tx=nz?1:0, tz=nx?1:0, L=nx?ez:ex, Li=nx?iz:ix, bx=nx?ex*nx:0, bz=nz?ez*nz:0, ibx=nx?ix*nx:0, ibz=nz?iz*nz:0;
        quadSO(B,[[bx-tx*L,y0,bz-tz*L],[bx+tx*L,y0,bz+tz*L],[bx+tx*L,y1,bz+tz*L],[bx-tx*L,y1,bz-tz*L]],P.marmo,[dA,dA,0,0],false,[nx,0,nz]);
        quadSO(B,[[bx-tx*L,y1,bz-tz*L],[bx+tx*L,y1,bz+tz*L],[ibx+tx*Li,y1,ibz+tz*Li],[ibx-tx*Li,y1,ibz-tz*Li]],P.marmo,[0,0,dB,dB],true,[0,1,0]); });
    }
    B.scatola(2*5.583,RG*NG+.003+.01*(NG-1),2*2.707,0,YP-.003-.01*(NG-1),0,P.marmo); }

  /* un lato della trabeazione fra due colonne in piedi, o intero (o: opzioni di tmTrab) */
  var OT={c:P.marmo,ext:.09,t:.2,nf:2,ha:.148,hf:.15,hc:.115,po:.12,hs:.047,mens:true,den:.083};

  function trabeazioni(B,st){
    var i, k;
    if(st<2){
      tmTrab(B,-XE,-ZE,XE,-ZE,0,-1,YC,OT); tmTrab(B,-XE,ZE,XE,ZE,0,1,YC,OT);
      [-1,1].forEach(function(s){ tmTrab(B,s*XE,-ZE,s*XE,ZE,s,0,YC,tmLat(OT,true)); });
      [-1,1].forEach(function(q){ B.scatola(2*XI+.1,.148,.2,0,YC,q*ZI,P.marmo); });      // le travi della fila interna sui fianchi
      [-1,1].forEach(function(s){ B.scatola(.2,.14,2*ZI+.1,s*XI,YC-.005,0,P.marmo); B.scatola(.2,.148,2*ZF[2]+.1,s*XT,YC,0,P.marmo); });      // le travi delle teste 5 mm più basse di quelle dei fianchi: dove si incrociano non hanno facce alla stessa quota
      return; }
    /* nella rovina: un pezzo di trave per ogni coppia di colonne vicine rimaste in piedi (niente travi in aria) */
    /* la fila esterna in ordine: nord da ovest a est, fronte est dal nord al sud, sud da est a ovest, fronte ovest dal sud al nord */
    var zs=[-ZE,-ZF[3],-ZF[2],-ZF[1],-ZF[0],ZF[0],ZF[1],ZF[2],ZF[3],ZE], ring=[], j;
    for(i=0;i<22;i++) ring.push([-XE+i*PA,-ZE,0,0,-1]);
    for(j=1;j<9;j++) ring.push([XE,zs[j],0,1,0]);
    for(i=21;i>=0;i--) ring.push([-XE+i*PA,ZE,0,0,1]);
    for(j=8;j>=1;j--) ring.push([-XE,zs[j],0,-1,0]);
    var n=ring.length;
    function sta(c){ return resta([c[0],c[1],0],2); }
    for(i=0;i<n;i++){ var a=ring[i], b=ring[(i+1)%n]; if(!sta(a)||!sta(b)) continue;
      var lungo=Math.abs(a[0]-b[0])>Math.abs(a[1]-b[1]), nx=lungo?0:(a[3]!==0?a[3]:b[3]), nz=lungo?(a[4]!==0?a[4]:b[4]):0, o2=Object.assign({},OT,{ext:0});
      var angA=Math.abs(a[0])>XE-.01&&Math.abs(a[1])>ZE-.01, angB=Math.abs(b[0])>XE-.01&&Math.abs(b[1])>ZE-.01;
      if(!lungo){ o2.tr=angA?.104:0; o2.te=angB?.104:0; if(!(o2.tr||o2.te)){ o2.tr=0; o2.te=0; } }
      tmTrab(B,a[0],a[1],b[0],b[1],nx,nz,YC,o2); }
    /* fila interna e terza fila: architravi soltanto, fra due colonne in piedi */
    function spezza(lista,fila){ var u; for(u=0;u<lista.length-1;u++){ var a=lista[u], b=lista[u+1]; if(!resta([a[0],a[1],fila],2)||!resta([b[0],b[1],fila],2)) continue; B.scatola(Math.abs(b[0]-a[0])||.2,.148,Math.abs(b[1]-a[1])||.2,(a[0]+b[0])/2,YC,(a[1]+b[1])/2,P.marmo); } }
    [-1,1].forEach(function(q){ var l=[]; for(i=0;i<20;i++) l.push([-XI+i*PA,q*ZI]); spezza(l,1); });
    [-1,1].forEach(function(s){ var l=[]; [-ZI].concat([-ZF[2],-ZF[1],-ZF[0],ZF[0],ZF[1],ZF[2]]).concat([ZI]).forEach(function(z){ l.push([s*XI,z]); }); spezza(l,1); });
  }

  /* gradini caduti, rocchi e macerie della rovina */
  function macerie(B,st,tel){
    var c=P.marmo, i, k;
    COL.forEach(function(q,j){ if(resta(q,st)) return; var h0=.06+.5*hash(q[0],q[1],9)*hash(q[1],q[0],4), cx=q[0], cz=q[1];
      B.cilindro(RC*1.35,.035,cx,YS,cz,c,RC*1.28,tel?6:10); B.cilindro(RC*.98,h0,cx,YS+.035,cz,c,RC*.9,tel?6:10);      // il piede e un moncone
      if(tel&&j%2) return;
      for(k=0;k<(tel?1:2);k++){ var an=hash(cx,cz,k+11)*6.283, L=.4+.5*hash(cx,cz,k+21), ds=.25+.9*hash(cx,cz,k+31), ox=cx+Math.cos(an)*ds-Math.cos(an)*L/2, oz=cz+Math.sin(an)*ds-Math.sin(an)*L/2, ye=(Math.abs(ox)<5.6&&Math.abs(oz)<2.7?YS:YP)+RC;
        arto(B,[ox,ye,oz],[ox+Math.cos(an)*L,ye,oz+Math.sin(an)*L],RC*.93,RC*.93,c,tel?5:8,false); } });
    tmBlocchi(B,-5.6,0,.5,2.2,tel?8:16,c,3,YP);      // blocchi di trabeazione e di cornice, più fitti a ovest
    tmBlocchi(B,-3.2,-2.8,2.2,.3,tel?5:10,c,7,YP); tmBlocchi(B,-3.2,2.8,2.2,.3,tel?5:10,c,12,YP);
    tmBlocchi(B,5.2,0,.4,1.8,tel?4:8,c,5,YP);
  }

  /* le celle: due, schiena contro schiena. st 2: i muri rotti a gradoni, il nucleo con le absidi in piedi, qualche resto di volta */
  function celle(B,st,tel){
    var BR=st<2?P.marmo:P.mattone, I=P.intonaco, sg;      // 26 dicembre 2026 (verifica delle pietre): le celle erano di mattoni «entirely covered with marble» (Platner e Ashby); quando il marmo sia stato tolto non si sa: il grande spoglio dei Fori è legato ai cantieri dei papi del IX secolo, quindi qui manca solo dall'847, quando il tempio crolla (scelta nostra)
    B.scatola(2*XC,YM-.88,2*ZM,0,.88,0,BR);      // il nucleo fra le due absidi
    [-1,1].forEach(function(s){
      var xm=s*(XF+XP)/2, xi=s*(XC+XF)/2, xf=s*(XF+TM/2), lx0=s*XC, lx1=s*XP;
      if(st<2){
        [-1,1].forEach(function(q){ B.scatola(XP-XC,YM-.88,TM,s*(XC+XP)/2,.88,q*(ZM-TM/2),BR); });      // i lunghi muri delle celle e le ante, fino a 38,6 m dal mezzo
        B.scatola(TM,YM-.88,ZM-TM-.31,xf,.88,-(ZM-TM+.31)/2,BR); B.scatola(TM,YM-.88,ZM-TM-.31,xf,.88,(ZM-TM+.31)/2,BR);      // i due piedritti del muro frontale, la porta è larga 6,2 m
        B.scatola(TM,YM-2.11-.0,.62,xf,2.11,0,BR);      // l'architrave sopra la porta, alta 12 m
      } else {
        [-1,1].forEach(function(q,k){ tmMuroRotto(B,lx0,q*(ZM-TM/2),lx1,q*(ZM-TM/2),YM-.88,TM,BR,.88,4+k*3+(s>0?5:0),s<0?.12:.3); });
        [-1,1].forEach(function(q,k){ tmMuroRotto(B,xf,q*.31,xf,q*(ZM-TM-.01),YM-.88,TM,BR,.88,2+k,.2); });
      }
      if(!tel||st<2){
        /* l'interno: intonaco liscio sui due fianchi, l'abside come vano scuro, il soffitto (schema) */
        [-1,1].forEach(function(q){ B.scatola(XF-XC,YM-1.5,.02,xi,.93,q*(ZM-TM-.05),I); });
        B.vano(s*(XC+.003)*1,.91,0,0,-s,1.06,1.9,false);
        if(st<2) B.scatola(XF-XC,.05,2*(ZM-TM),xi,3.0,0,I);
      }
      if(!tel&&st<2) B.fine(function(B){ [-1,1].forEach(function(q){ B.scatola(.05,1.25,.05,xf+s*(TM/2+.03),.91,q*.34,P.marmo); B.scatola(.05,.05,.78,xf+s*(TM/2+.03),.91+1.2,0,P.marmo); }); });      // gli stipiti della porta
      if(!tel&&st<2) B.fine(function(B){ B.vano(xf+s*(TM/2+.004),.91,0,0,s>0?-1:1,.62,1.2,false); });
    });
    if(st===2){ [-1,1].forEach(function(s){ B.scatola(.8,.28,2*ZM-2*TM-.04,s*(XC+.4),YM-.22,0,P.cocci); }); }      // il resto della volta sopra le absidi, cappa di cocciopesto
    else B.scatola(2*XF,.12,2*ZM-.1,0,YM,0,P.cocci);      // sopra le celle la volta chiusa, con la sua cappa piana (erba sopra, nelle tarde stagioni)
  }

  /* i portici e i propilei: colonne di granito numerate dal costruttore (nella rovina ne mancano a caso), travi per ogni campata legate alla colonna di sinistra */
  function portici(B,st,tel){
    var G=P.granito, M=P.marmo, T=P.travertino, e=.12;
    function fila(x0,x1,z,vers){ var n=Math.max(3,Math.round(Math.abs(x1-x0)/.46)+1), i, id0, f0=B.fc, sp=Math.abs(x1-x0)/(n-1);
      B.colonne(x0,z,x1,z,n,HP,RP,YP,G); id0=B.ultimaFila;
      for(i=0;i<n-1;i++){ if(id0) B.fc=id0+i+1; B.scatola(sp,.1,.14,x0+sp*(i+.5)*(x1>x0?1:-1),YP+HP,z,M); }
      B.fc=f0; return n; }
    var lati=[[-6.9,-XPR-.1],[XPR+.1,6.9]];
    lati.forEach(function(t){ fila(t[0],t[1],ZN,1); fila(t[0],t[1],ZS1,1); fila(t[0],t[1],ZS2,1); });
    /* muro di fondo a nord, con la sua cima, interrotto dal propileo; nella rovina rotto a gradoni */
    lati.forEach(function(t,k){ var lx=Math.abs(t[1]-t[0]), cx=(t[0]+t[1])/2;
      if(st<2) B.scatola(lx,HP+.12,.2,cx,YP,-4.8,T); else tmMuroRotto(B,t[0],-4.8,t[1],-4.8,HP+.12,.2,T,YP,6+k,.22);
      if(st<2){ [[-4.4],[4.22]].forEach(function(zz){ var z=zz[0];      // i tetti dei portici (schema: piani, di tegole) con sotto il tavolato di legno e sulle testate una fascia di pietra
          B.scatola(lx+.04,.035,.76,cx,YP+HP+.06,z,P.tronco); B.scatola(lx+.06,.04,.8,cx,YP+HP+.1,z,P.coppi);
          B.scatola(.07,.17,.86,cx+(cx<0?-1:1)*(lx/2+.035),YP+HP+.03,z,T); B.scatola(.07,.17,.86,cx-(cx<0?-1:1)*(lx/2+.035),YP+HP+.03,z,T); }); }
    });
    /* i propilei: quattro colonne davanti e quattro dietro, pilastri ai lati, frontone */
    [[-1,-4.7,-3.7,-4.25],[1,4.7,3.7,4.25]].forEach(function(p){ var sg=p[0], zs=[p[1],p[2]];
      zs.forEach(function(z){ [-.99,-.33,.33,.99].forEach(function(x,i){ if(st===2&&hash(x,z,17)<.5) return; tmCol(B,x,z,HP,.075,YP,M); }); });
      [-1,1].forEach(function(s){ B.scatola(.14,HP+.05,1.5,s*(XPR-.07),YP,p[3],M); });
      if(st<2){ B.scatola(2.6,.1,1.5,0,YP+HP,p[3],M); B.falde(1.6,.3,2.8,0,YP+HP+.1,p[3],st===0?P.oro:P.legnoNudo,PI/2,M,.08); }
    });
  }

  /* il muro della terrazza verso la via Sacra: nicchie su due ordini (arcoCieco) fino al propileo; verso il Colosseo fronte liscia */
  function muriTerrazza(B,hV,tel){
    var i, q2;
    for(i=0;i<2;i++) [[-6.5,-XPR-.15],[XPR+.15,6.5]].forEach(function(t){ var cnt=Math.max(1,Math.round(Math.abs(t[1]-t[0])/1.3)), w=Math.abs(t[1]-t[0])/cnt, k;
      for(k=0;k<cnt;k++){ var cx=t[0]+w*(k+.5), g=hV(cx,5.3), q=i?[-.6,1.1]:[-1.9,1.1]; if(q[0]+q[1]<g+.2) continue; arcoCieco(B,cx,q[0],5.075,1,0,w*.62,q[1]); } });
    /* basamento, fasce e cornice (SCHEMA, dette in scheda; il muro è alto fino a 32 m perché il rilievo del modello è accentuato 1,8 volte): le fasce corrono continue da una lesena all'altra e girano sullo spigolo
       (nord e ovest, est), la cornice sta sotto il piano di marmo su tutti i lati; a ovest si fermano contro le guance dello scalone */
    var HW=7.33, ZW=5.01, zg0=ZC-LS-.2, zg1=ZC+LS+.2, X3=P.travertino;
    [-1.4,-.2].forEach(function(y){      // le due fasce
      B.scatola(2*HW,.12,.12,0,y,-ZW-.06,X3);      // a nord, spigoli compresi
      [[-ZW,zg0],[zg1,ZW]].forEach(function(t){ B.scatola(.12,.12,t[1]-t[0],-HW+.06,y,(t[0]+t[1])/2,X3); });      // a ovest, fra gli spigoli e le guance
      B.scatola(.12,.12,2*ZW-.0,HW-.06-.0,y,0,X3); });      // a est, tutto il lato
    B.scatola(.16,.44,zg0+ZW,-7.28,-2.58,(-ZW+zg0)/2,X3); B.scatola(.16,.44,ZW-zg1,-7.28,-2.58,(zg1+ZW)/2,X3);      // il basamento a ovest
    B.scatola(.16,.44,2*ZW,7.28,-2.58,0,X3);      // e a est
    B.scatola(.2,.2,9.8,-7.3,.46,0,X3); B.scatola(.2,.2,9.8,7.3,.46,0,X3);      // la cornice sotto il piano, ovest e est
    B.scatola(14.5,.2,.2,0,.46,-5.1,X3); B.scatola(14.5,.2,.1,0,.46,4.98,X3);      // nord e sud
    if(!tel){ var xs; for(xs=-6.5;xs<=6.51;xs+=1.3) B.scatola(.34,3.7,.16,xs,-3.25,-5.07,X3);
      [-4.6,-3.6,-2.6,3.0,4.0,4.8].forEach(function(z){ B.scatola(.16,3.0,.34,-7.27,-2.55,z,X3); }); }
  }

  /* (le guance di scalone e rampe sono prismaG) */
  /* LA SCALINATA VERSO IL FORO (25 dicembre 2026): quattro rampe di quaranta gradini (alzata 20 cm, pedata 27 cm) separate da tre ripiani profondi 4,4 m, con le guance ai lati e una cornice sopra le guance; gli ultimi undici gradini
     sono di marmo, gli altri di travertino. Ripiani e rampe sono SCHEMA (Platner e Ashby: «a wide flight of steps»; Ferrajoli la vuole larga, senza numeri). Alzate e pedate sono quadrilateri B.quadS (si chiudono da lontano). */
  function scalone(B,hV){
    var X0=-12.9, Hc=function(x){ return Math.max(hV(x,ZC),hV(x,ZC-LS)-.06,hV(x,ZC+LS)-.06)+.01; }, ye=Math.min(Hc(X0)-.02,YP-.5), hmin=Math.min(hV(X0,ZC),hV(X0,ZC-LS),hV(X0,ZC+LS)), NR=4, NS=40, PE=.027, LP=.44, ys=(YP-ye)/(NR*NS), f, i, x=X0, y=ye, z0=ZC-LS, z1=ZC+LS, fondo=Math.min(ye,hmin)-.25, pt=[[X0,ye,ZC]], cheek=[], passi=[];
    for(f=0;f<NR;f++){ var xe=x+NS*PE, y0=y;
      for(i=0;i<NS;i++){ var xi=x+i*PE, ya=Math.min(YP-.01,Math.max(y+ys,Hc(xi+PE))), ult=(f===NR-1&&i>=NS-11), fine=(i===NS-1);
        passi.push({s0:xi,s1:fine?(f<NR-1?xe+LP:-7.25):xi+PE,y:ya,col:ult?P.marmo:P.travertino}); pt.push([xi+PE/2,ya,ZC]); y=ya; }      // se il terreno sale più in fretta della scala il gradino segue il terreno
      cheek.push([x,f<NR-1?xe+LP:-7.25,y0,y]); x=xe; if(f<NR-1){ pt.push([x+LP/2,y,ZC]); x+=LP; } }
    salita(B,function(s,t){ return [s,ZC+t]; },LS,passi,ye);
    pt.push([-7.0,YP,ZC]); B.scala(pt,LS);      // per il collaudo, come scalaSuolo
    [z0-.09,z1+.09].forEach(function(zc){ var a=zc-.08, b=zc+.08;
      cheek.forEach(function(c){ var P2=function(s,t){ return [s,t]; }; prismaG(B,P2,c[0],c[1],a,b,fondo-.3,c[2]+.28,c[3]+.28,P.travertino); prismaG(B,P2,c[0],c[1],a-.05,b+.05,c[2]+.28,c[2]+.33,c[3]+.33,P.marmo); }); }); }

  /* le due rampe verso il Colosseo, agli angoli del lato est: gradini come lo scalone, una guancia con cornice dalla parte esterna, la stessa pietra del muro della terrazza */
  function rampe(B,hV){
    [-1,1].forEach(function(q){
      var P2=function(s,t){ return [7.56+q*t,q*(5.0-s)]; }, L=3.75, ye=hV(7.56,q*5.0)-.02, n=Math.max(8,Math.ceil((YP-ye)/.02)), pe=L/n, ys=(YP-ye)/n, passi=[], pt=[[7.56,ye,q*5.0]], i, y=ye;
      for(i=0;i<n;i++){ var s=i*pe, c=P2(s+pe/2,0), ya=Math.min(YP-.01,Math.max(y+ys,hV(c[0],c[1])+.02)); passi.push({s0:s,s1:i===n-1?L+.04:s+pe,y:ya,col:P.travertino}); pt.push([c[0],ya,c[1]]); y=ya; }
      salita(B,P2,.27,passi,ye); pt.push([7.56,YP,q*1.2]); B.scala(pt,.27);
      var fondo=Math.min(ye,hV(7.83,q*5.0))-.3; prismaG(B,P2,0,L+.04,Math.min(q*.36,q*.5),Math.max(q*.36,q*.5),fondo,ye+.28,YP+.28,P.travertino); prismaG(B,P2,0,L+.04,Math.min(q*.31,q*.55),Math.max(q*.31,q*.55),ye+.28,ye+.33,YP+.33,P.marmo);
    }); }

  /* il tetto dopo il 630 (il bronzo è via, il legno resta, ma guasto da due secoli): solo l'orditura: colmo, due correnti, travicelli ogni 4 m, le catene sulle colonne, e qualche tratto di tavole rimasto attaccato ai travicelli
     (SCHEMA: nessuna fonte dice quanto resta); nei frontoni il timpano con le perdite: a est manca il triangolo di mezzo, a ovest anche quello in cima. Il legno è P.tronco, che il degrado dei tetti non taglia. */
  function trave(B,x,p,q,w,t,col){      // una trave nel piano x=cost, da p=[y,z] a q=[y,z], larga w (lungo x), spessa t
    var dy=q[0]-p[0], dz=q[1]-p[1], l=Math.hypot(dy,dz)||1, ny=-dz/l*t/2, nz=dy/l*t/2, a=x-w/2, b=x+w/2;
    function V(xx,pp,sg){ return [xx,pp[0]+sg*ny,pp[1]+sg*nz]; }
    facciaV(B,V(a,p,1),V(b,p,1),V(b,q,1),V(a,q,1),col,[0,ny,nz]); facciaV(B,V(a,p,-1),V(b,p,-1),V(b,q,-1),V(a,q,-1),col,[0,-ny,-nz]);
    facciaV(B,V(a,p,-1),V(a,p,1),V(a,q,1),V(a,q,-1),col,[-1,0,0]); facciaV(B,V(b,p,-1),V(b,p,1),V(b,q,1),V(b,q,-1),col,[1,0,0]); }
  function tettoSenzaBronzo(B){
    var W=5.4, D=2.6, h=.88, xo=5.3, Zg=D-.12, yb=h*.12/D, ya=h-.004, T=P.tronco, i, q;
    B.dentro(0,YT,0,0,function(B){
      B.scatola(2*W,.05,.06,0,h-.02,0,T);      // il colmo
      [-1,1].forEach(function(q){ B.scatola(2*W,.04,.05,0,h*.5,q*D*.5,T); });      // i due correnti a mezza falda
      for(i=0;i<=27;i++){ var x=-W+i*(2*W/27); [-1,1].forEach(function(q){ trave(B,x,[0,q*D],[h-.02,0],.035,.04,T); }); }      // i travicelli
      for(i=0;i<22;i++){ var xc=-XE+i*PA; B.scatola(.05,.04,2*D,xc,0,0,T); }      // le catene sulle colonne
      for(i=0;i<27;i++) [-1,1].forEach(function(q){ var hh=hash(i,q,41); if(hh<.2){ var x0=-W+i*(2*W/27), x1=x0+2*W/27, s0=.05+hh*3.5, s1=s0+.25;      // qualche tratto di tavole, vicino alla gronda o al colmo
          var yA=h*s0*0+ (1-s0)*0, y0=0; function Y(s){ return s*(h-.02); } function Z(s){ return q*D*(1-s); }
          [.028,.022].forEach(function(o,io){ facciaV(B,[x0,Y(s0)+o,Z(s0)],[x1,Y(s0)+o,Z(s0)],[x1,Y(s1)+o,Z(s1)],[x0,Y(s1)+o,Z(s1)],T,[0,io?-1:1,0]); }); } });
      [-1,1].forEach(function(q){ var x=q*xo, Pp=[x,yb,Zg], Qq=[x,yb,-Zg], A=[x,ya,0], mPQ=[x,yb,0], mPA=[x,(yb+ya)/2,Zg/2], mQA=[x,(yb+ya)/2,-Zg/2], T2=function(a,b,c){ return q>0?B.tri(a,b,c,P.marmo):B.tri(b,a,c,P.marmo); };
        T2(Pp,mPQ,mPA); T2(mPQ,Qq,mQA); if(q>0) T2(mPA,mQA,A);
        var xb=q*(xo+.025); [-1,1].forEach(function(r){ facciaV(B,[xb,yb-.02,r*(Zg+.05)],[xb,h+.01,0],[xb,h-.15,0],[xb,yb-.02,r*(Zg-.2)],P.marmo,[q,0,0]); }); }); });
  }

  return {
    fa:function(B,st){      // st: 0 (fino al 629), 1 (630-846), 2 (dall'847)
      var tel=RM.telDef||RM.piccolo, hV=suSuolo(36.3,17.8,-.42);
      B.scatola(14.5,3.95,10,0,-3.3,0,P.travertino).scatola(14.56,.08,10.06,0,.62,0,P.marmo);      // il podio e il piano di marmo che lo copre (come prima: 50 cm di distanza)
      /* la scalinata verso il Foro: larga quanto la fronte del tempio, in travertino fin dove il terreno la porta, poi undici gradini di marmo in cima */
      scalone(B,hV);
      rampe(B,hV);      // le due rampe verso il Colosseo agli angoli
      B.scatola(.54,2.43,2.5,7.56,-1.73,0,P.travertino);
      muriTerrazza(B,hV,tel);
      gradini(B);
      COL.forEach(function(c){ if(resta(c,st)) colonna(B,c,tel); });
      trabeazioni(B,st);
      celle(B,st,tel);
      portici(B,st,tel);
      if(st===0) B.falde(10.8,.88,5.2,0,YT,0,P.oro,0,P.marmo,.12); else if(st===1) tettoSenzaBronzo(B);
      else macerie(B,st,tel);
      return B; }
  };
};
