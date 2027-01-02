/* «Costantinopoli, la nuova Roma» (23 dicembre 2026). Tavole del plastico per l'infografica `costantinopoli`: la città vista SEMPRE dallo stesso punto (da ovest-sud-ovest, dall'alto),
   che nasce, si riempie, si svuota e resta in piedi; in mezzo le scene da vicino (foro, mura in sezione, terremoto del 447, Santa Sofia in spaccato, Nika, peste, fuoco greco).
   COSTA: OpenStreetMap (ODbL), file costantinopoli-suolo.js; le rive di oggi, con due ritocchi (porto di Eleuterio a Yenikapì, che oggi è interrato). Il rilievo è SCHEMATICO (cresce con la distanza dal mare, accentuato 1,5 volte).
   POSIZIONI: coordinate del fascicolo costantinopoli.md §1 (OpenStreetMap per ciò che resta, Wikipedia per ciò che è scomparso: indicative). Case, strade minori, navi, folla, colori: schemi.
   MURA E TORRI sono ingrandite (2,5 volte) per vederle a questa distanza: lo dice la nota in pagina. Metri; origine a Santa Sofia; x est, z sud.
   node src/plastico/scatta-ks.mjs costantinopoli <uscita> LxA campioni [quadri] */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, T=THREE, cos=Math.cos, sin=Math.sin;
var LA0=41.0085, LO0=28.98, KX=111320*cos(LA0*PI/180), KZ=111195;
function LL(la,lo){ return [(lo-LO0)*KX, -(la-LA0)*KZ]; }
var LM=T.Math||T.MathUtils; function cl(v,a,b){ return v<a?a:v>b?b:v; }
var memoL={}; function lin(c){ if(Array.isArray(c)) return c; return memoL[c]||(memoL[c]=(function(){ var k=new T.Color(c); k.convertSRGBToLinear(); return [k.r,k.g,k.b]; })()); }
function mix(a,b,t){ a=lin(a); b=lin(b); t=cl(t,0,1); return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]; }
function scala(c,f){ c=lin(c); return [c[0]*f,c[1]*f,c[2]*f]; }
/* ---- il suolo: quota schematica dalla distanza dal mare ---- */
var EX=1.5;
/* il porto di Teodosio (Eleuterio, Yenikapi), oggi interrato: conca e bocca verso il mare, ricostruite a mano; da qui in poi PLC.d le comprende, cosi' case, strade e colture non ci finiscono sopra */
var BACINO=LL(41.0047,28.9522);
(function(){ var d0=PLC.d, A=[-2200,470], B=[-2010,860], ux=B[0]-A[0], uz=B[1]-A[1], L2=ux*ux+uz*uz; PLC.d=function(x,z){ var d=d0(x,z), a=(x-BACINO[0])/330, b=(z-BACINO[1])/150, r=Math.sqrt(a*a+b*b), t=cl(((x-A[0])*ux+(z-A[1])*uz)/L2,0,1); if(r<2.4) d=Math.min(d,(r-1)*150); return Math.min(d,Math.max(Math.hypot(x-A[0]-ux*t,z-A[1]-uz*t)-75,-60)); }; })();
function Y(x,z){ var d=PLC.d(x,z); if(d<0) return Math.max(-30,d*.12); var u=Math.min(d,170)*.15+Math.min(Math.max(d-170,0),1800)*.011; return EX*Math.min(u,46); }
function vtx(G,p,n,c){ G.p.push(p[0],p[1],p[2]); G.n.push(n[0],n[1],n[2]); G.c.push(c[0],c[1],c[2]); G.t.push(G.tipo); }
function nuvola(x,z){ var a=sin(x*.00071+z*.0004)*sin(z*.00093-x*.0003+1)+.5*sin(x*.0017+z*.0013+2), t=cl((a*.5+.5-.42)/.3,0,1); return 1-.13*t*t*(3-2*t); }      // ombre di nuvole, ferme in tutti i quadri
function normale(x,z,f){ var e=14, a=f(x-e,z)-f(x+e,z), b=f(x,z-e)-f(x,z+e), l=Math.hypot(a,2*e,b); return [a/l,2*e/l,b/l]; }
/* la terra e il mare. o: step, verde (colori), secco 0..1, bacino (porto di Eleuterio), campi */
function dMod(x,z){ return PLC.d(x,z); }
function terreno(G,R,o){ o=o||{}; var st=o.step||25, nx=Math.ceil((R[1]-R[0])/st), nz=Math.ceil((R[3]-R[2])/st), i,j, Rn=dado(21), grano=o.grano||1;
  function Yd(x,z){ var d=dMod(x,z); if(d<0) return Math.max(-30,d*.12); var u=Math.min(d,170)*.15+Math.min(Math.max(d-170,0),1800)*.011; return EX*Math.min(u,46); }
  var verde=o.verde||'#9ea866', verde2=o.verde2||'#868f52', alto='#b3ad76', sabbia='#d8c9a2', secco=o.secco||0;
  function col(x,z,d,y){ var m=.5+.5*sin(x*.011+sin(z*.009)*2.1)*sin(z*.013+1.3)+.2*sin(x*.05)*sin(z*.043), c=mix(verde,verde2,m); if(secco) c=mix(c,'#c1b27c',secco*(.4+.4*m)); c=mix(c,alto,cl((y-30)/50,0,1)*.5); if(o.tan&&(dentroMura(x,z)||dSycae(x,z,1)>0)) c=mix(c,'#cdb88a',.78); if(o.neve) c=mix(c,'#eef2f4',.8); c=mix(c,sabbia,cl(1-(d-6)/22,0,1)); return scala(c,nuvola(x,z)); }
  G.tipo=3; var Hs=[],Ds=[]; for(i=0;i<=nx;i++) for(j=0;j<=nz;j++){ var x=R[0]+i*st, z=R[2]+j*st; Hs.push(Yd(x,z)); Ds.push(dMod(x,z)); }
  function H(i,j){ return Hs[i*(nz+1)+j]; } function D(i,j){ return Ds[i*(nz+1)+j]; }
  function P(i,j){ var x=R[0]+i*st, z=R[2]+j*st, y=H(i,j), n=normale(x,z,Yd); return [[x,y,z],n,col(x,z,D(i,j),y)]; }
  for(i=0;i<nx;i++) for(j=0;j<nz;j++){ if(Math.max(D(i,j),D(i+1,j),D(i,j+1),D(i+1,j+1))<-45) continue; var a=P(i,j),b=P(i,j+1),c=P(i+1,j+1),d=P(i+1,j); [a,b,c,a,c,d].forEach(function(q){ vtx(G,q[0],q[1],q[2]); }); }
  /* il mare: piano a 50 m, colore dalla distanza dalla riva */
  G.tipo=5; var s2=50, mx=Math.ceil((R[1]-R[0])/s2), mz=Math.ceil((R[3]-R[2])/s2), prof=o.mare||['#7dbcbb','#2d718d'], nn=[0,1,0];
  function Q(i,j){ var x=R[0]+i*s2, z=R[2]+j*s2, d=dMod(x,z); return [[x,0,z],nn,scala(mix(prof[0],prof[1],cl(-d/520,0,1)),nuvola(x,z))]; }
  for(i=0;i<mx;i++) for(j=0;j<mz;j++){ var d0=Math.min(PLC.d(R[0]+i*s2,R[2]+j*s2),PLC.d(R[0]+(i+1)*s2,R[2]+(j+1)*s2)); if(d0>120&&dMod(R[0]+i*s2,R[2]+j*s2)>120&&dMod(R[0]+(i+1)*s2,R[2]+(j+1)*s2)>120) continue; var a2=Q(i,j),b2=Q(i,j+1),c2=Q(i+1,j+1),d2=Q(i+1,j); [a2,b2,c2,a2,c2,d2].forEach(function(q){ vtx(G,q[0],q[1],q[2]); }); }
  G.tipo=0; }
/* ---- pezzi di città ---- */
function bar(G,a,b,w,h,col,y0,incasso){ var dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz); if(L<.1) return; var yb=(y0==null?Math.min(Y(a[0],a[1]),Y(b[0],b[1])):y0)-(incasso==null?2:incasso); G.scatola((a[0]+b[0])/2,yb,(a[1]+b[1])/2,L+.5,h+(incasso==null?2:incasso),w,Math.atan2(-dz,dx),col); }
function sulpoli(pts,f,passo){ var tot=0,i; for(i=0;i<pts.length-1;i++) tot+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]); var acc=0; for(i=0;i<pts.length-1;i++){ var L=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]), n=Math.max(1,Math.round(L/passo)); for(var k=0;k<n;k++){ var t=k/n; f([pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t],[pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]],acc+L*t); } acc+=L; } }
function torre(G,x,z,ry,w,h,col,tetto,y0){ var y=(y0==null?Y(x,z):y0)-2; G.tipo=2; G.scatola(x,y,z,w,h+2,w*.95,ry,col); G.tipo=1; G.scatola(x,y+h+2,z,w*1.15,2.2,w*1.1,ry,'#bfae8c'); if(tetto){ G.tipo=4; G.tetto(x,y+h+4.2,z,w*1.1,w*1.05,w*.35,ry,tetto,null,.4); } G.tipo=0; }
function cupola(G,x,y,z,r,col,alta){ var m=new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeScale(r,r*(alta||.8),r)); G.geo(new T.SphereGeometry(1,20,10,0,2*PI,0,PI/2),m,col); }
function colonna(G,x,z,r,h,col,y0){ var y=y0==null?Y(x,z):y0; G.tipo=1; G.cilindro(x,y,z,r*1.5,2,'#d9cfb8',12); G.cilindro(x,y+2,z,r,h,col,14,r*.92); G.cilindro(x,y+2+h,z,r*1.35,2.2,'#d9cfb8',12); G.tipo=0; }
var NEVE=false; function mn(c){ return NEVE?mix(c,'#f1f4f6',.72):c; }
var TEGOLE=['#b1694a','#bb7552','#a65f44','#c58459','#a97256','#9c6a54'], MURI=['#e0d2b0','#d6c29c','#e6d9ba','#cdb994'];
/* le mura di terra di Teodosio: vertici del fascicolo §1.1 (OpenStreetMap), da sud a nord */
var MURA=[[40.98887,28.92115],[40.98902,28.92015],[40.99245,28.92335],[40.99420,28.92207],[40.99708,28.92129],[40.99915,28.92072],[41.00225,28.92101],[41.00483,28.92162],[41.00819,28.92253],[41.01100,28.92258],[41.01409,28.92207],[41.01676,28.92290],[41.01920,28.92442],[41.02251,28.92730],[41.02418,28.92912],[41.02707,28.93207],[41.02868,28.93404],[41.03057,28.93560],[41.03389,28.94028]].map(function(p){ return LL(p[0],p[1]); });
var PORTE=[['Porta d’Oro',40.99296,28.92264],['Belgrado',40.99983,28.92054],['Silivri',41.00608,28.92183]].map(function(p){ return LL(p[1],p[2]); });
function muraTeodosio(G,o){ o=o||{}; var k=o.k||2.5, R=dado(4), rovine=o.rovine||[], crolla=function(s){ return rovine.some(function(r){ return s>r[0]&&s<r[1]; }); };
  sulpoli(MURA,function(p,d,s){ var q=[p[0]+d[0]/Math.hypot(d[0],d[1])*14,p[1]+d[1]/Math.hypot(d[0],d[1])*14]; if(crolla(s)&&o.crollati) return; G.tipo=2; bar(G,p,q,2.1*k,(o.alto||12)*k*.62,'#e7dbbd'); }, 14);
  /* torri del muro grande ogni circa 55 m */
  var nT=0; sulpoli(MURA,function(p,d,s){ var L=Math.hypot(d[0],d[1]), n=[-d[1]/L,d[0]/L], ang=Math.atan2(-d[1],d[0]); if(!crolla(s)||!o.crollati) torre(G,p[0]+n[0]*(-3),p[1]+n[1]*(-3),ang,4.2*k,(17*k*.62),'#e7dbbd',null); else { G.tipo=2; G.scatola(p[0],Y(p[0],p[1])-1,p[1],4.2*k,3*k*.6,4*k,ang,'#a9967a'); } nT++; },55);
  /* muro esterno, più basso, e fossato scuro */
  var est=MURA.map(function(p,i){ var a=MURA[Math.max(0,i-1)], b=MURA[Math.min(MURA.length-1,i+1)], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz); return [p[0]-dz/L*(-22),p[1]+dx/L*(-22)]; });
  sulpoli(est,function(p,d){ var q=[p[0]+d[0]/Math.hypot(d[0],d[1])*14,p[1]+d[1]/Math.hypot(d[0],d[1])*14]; G.tipo=2; bar(G,p,q,1.2*k,9*k*.6,'#d9c7a2'); },14);
  if(o.porte) PORTE.forEach(function(q){ G.tipo=1; G.scatola(q[0],Y(q[0],q[1])-1,q[1],9*k,11*k*.65,6*k,0,'#e3d6b6'); }); G.tipo=0; }
/* le mura sul mare (ipotesi dove detto): una cortina sottile lungo la riva */
function muraMare(G,R,k){ var x,z,i=0; G.tipo=2; for(x=R[0];x<R[1];x+=22) for(z=R[2];z<R[3];z+=22){ var d=PLC.d(x,z); if(d>5&&d<15&&x>-4700){ var gx=PLC.d(x+10,z)-PLC.d(x-10,z), gz=PLC.d(x,z+10)-PLC.d(x,z-10), L=Math.hypot(gx,gz)||1, tx=-gz/L, tz=gx/L; if(PLC.d(x,z)<0) continue; bar(G,[x-tx*13,z-tz*13],[x+tx*13,z+tz*13],2.2*(k||1.6),8*(k||1.6)*.55,'#cdb994',null,1.5); } } G.tipo=0; }
/* le strade: nastro sul terreno */
function nastro(G,pts,w,col,dy){ var P=[]; sulpoli(pts,function(p){ P.push(p); },20); P.push(pts[pts.length-1]); var i; G.tipo=1;
  for(i=0;i<P.length-1;i++){ var a=P[i],b=P[i+1], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz)||1, nx=-dz/L*w/2, nz=dx/L*w/2, ya=Y(a[0],a[1])+(dy||.7), yb=Y(b[0],b[1])+(dy||.7);
    G.quad([a[0]-nx,ya,a[1]-nz],[b[0]-nx,yb,b[1]-nz],[b[0]+nx,yb,b[1]+nz],[a[0]+nx,ya,a[1]+nz],col); G.quad([a[0]+nx,ya,a[1]+nz],[b[0]+nx,yb,b[1]+nz],[b[0]-nx,yb,b[1]-nz],[a[0]-nx,ya,a[1]-nz],col); } G.tipo=0; }
/* la Mese: dal Milion al foro di Costantino, a quello di Teodosio, al Bue, ad Arcadio e alla Porta d'Oro (ipotesi nostra su coordinate di Wikipedia) */
var P_MILION=LL(41.00807,28.97802), P_COST=LL(41.00861,28.97111), P_TEO=LL(41.00972,28.96361), P_BUE=LL(41.01000,28.95306), P_ARC=LL(41.00780,28.94310), P_ORO=LL(40.99296,28.92264);
var MESE=[P_MILION,[-170,-60],P_COST,[-560,-60],P_TEO,[-1050,-130],P_BUE,[-1500,-70],[-1950,40],P_ARC,[-2900,430],[-3600,640],[-4150,1120],P_ORO];
var P_IPPO=LL(41.00639,28.97583), P_ACQ=LL(41.01616,28.95517), P_ELEU=BACINO, P_SERP=LL(41.00566,28.97511), P_OBEL=LL(41.00590,28.97540), P_IRENE=LL(41.00972,28.98111), P_BUC=LL(41.00250,28.97556), P_PAL=LL(41.00583,28.97722), P_APOST=LL(41.01972,28.94972), P_ASPAR=LL(41.02583,28.94972), P_AEZIO=LL(41.02778,28.93917), P_POLIEUTTO=LL(41.01423,28.95296);
var ASSE_IPPO=40*PI/180;      // il lato lungo dell'ippodromo corre da nord-est a sud-ovest: ipotesi sulla pianta, la sfendone a sud-ovest
/* ippodromo: due lati lunghi, la curva (sfendone) a sud-ovest, i carceres a nord-est; coordinate locali (u lungo l'asse verso nord-est, v di traverso) */
function ippodromo(G,o){ o=o||{}; var L=o.L||450, Wd=o.W||130, c=P_IPPO, a=ASSE_IPPO, ux=[sin(a),-cos(a)], vx=[cos(a),sin(a)], r=Wd/2, half=L/2-r, n=14, i, yb=Y(c[0],c[1]), sab=o.sabbia||'#dcc9a0', gr=o.gradi||'#d6c6a2';
  function pt(u,v){ return [c[0]+ux[0]*u+vx[0]*v,c[1]+ux[1]*u+vx[1]*v]; }
  function curva(k,i){ var t=PI*i/n; return pt(-half-sin(t)*k,-cos(t)*k); }
  /* sabbia dell'arena: rettangolo e ventaglio della curva */ G.tipo=0; var y1=yb+1.2;
  function tr(p,q,s){ G.tri([p[0],y1,p[1]],[q[0],y1,q[1]],[s[0],y1,s[1]],sab); G.tri([s[0],y1,s[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],sab); }
  var A0=pt(half,-r+3),A1=pt(-half,-r+3),A2=pt(-half,r-3),A3=pt(half,r-3); tr(A0,A1,A2); tr(A0,A2,A3); var cm=pt(-half,0); for(i=0;i<n;i++) tr(cm,curva(r-3,i),curva(r-3,i+1));
  /* gradinate */ G.tipo=1; function nastroG(P0,P1,w,h){ bar(G,P0,P1,w,h,gr,yb,.5); }
  nastroG(pt(half,-r-14),pt(-half,-r-14),28,16); nastroG(pt(-half,r+14),pt(half,r+14),28,16); for(i=0;i<n;i++) nastroG(curva(r+14,i),curva(r+14,i+1),28,16);
  nastroG(pt(half+6,-r-28),pt(half+6,r+28),14,20);      // i carceres
  /* la spina: muro lungo al centro con l'obelisco e la colonna serpentina */
  G.tipo=1; bar(G,pt(-half+70,0),pt(half-90,0),7,5,'#c9b890',yb,.5);
  if(o.spina!==false){ var ob=pt(-20,0); G.cilindro(ob[0],yb+5,ob[1],2.6,28,'#d9a79a',6,.5); var se=pt(-70,0); G.cilindro(se[0],yb+5,se[1],1.6,9,'#a98a4c',8,.8); }
  if(o.cavalli){ G.tipo=0; [-12,-4,4,12].forEach(function(v){ var q=pt(half+9,v); G.scatola(q[0],yb+22,q[1],4,5,3,a,'#d6a63e'); }); }
  G.tipo=0; return {pt:pt,half:half,r:r,yb:yb,a:a}; }
/* il Gran Palazzo: terrazze a sud-est di Santa Sofia fino al mare (disegno schematico: il fascicolo dà solo i dati di §9) */
function palazzo(G,o){ var R=dado(31), i; G.tipo=2; var base=LL(41.00560,28.97790);
  var corpi=[[0,0,90,60,14,'#e1ccA0'],[-120,70,70,50,12,'#d9c297'],[40,110,80,55,13,'#e3d1ab'],[-60,150,100,60,12,'#d6c092'],[110,40,60,50,11,'#d9c297'],[-10,210,70,50,12,'#e0cba2'],[90,170,60,45,11,'#d6c092'],[-150,-10,50,40,11,'#e3d1ab']];
  corpi.forEach(function(q,k){ var x=base[0]+q[0], z=base[1]+q[1]; G.tipo=2; G.scatola(x,Y(x,z)-1,z,q[2],q[4]+1,q[3],.3,q[5].replace('A','a')); G.tipo=4; G.tetto(x,Y(x,z)+q[4],z,q[2]*1.02,q[3]*1.02,5,.3,TEGOLE[k%5],null,.8); G.tipo=0; });
  cupola(G,base[0]+4,Y(base[0],base[1])+14,base[1]+3,16,'#9bb0a3',.85); cupola(G,base[0]-62,Y(base[0]-62,base[1]+150)+12,base[1]+150,12,'#9bb0a3',.85);
  /* la Calce (ingresso verso l'Augusteon) */ var ch=LL(41.00775,28.97930); G.tipo=2; G.scatola(ch[0],Y(ch[0],ch[1])-1,ch[1],36,16,22,.3,'#e8d9b8'); G.tipo=4; G.tetto(ch[0],Y(ch[0],ch[1])+15,ch[1],38,24,6,.3,'#c0623f',null,.8); G.tipo=0; }
/* ---- zone da lasciare libere dalle case e il tessuto delle case (schema: isolati di case a tetto di tegole, in file irregolari) ---- */
function HH(i,j,k){ var t=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453; return t-Math.floor(t); }      // caso per cella: una casa che resta in due stati resta identica
function Zn(p,a,b,ang){ return {c:p,a:a,b:b,t:ang||0}; }
function dentro(z,x,y){ var dx=x-z.c[0], dz=y-z.c[1], c=cos(z.t), s=sin(z.t), u=(dx*c+dz*s)/z.a, v=(-dx*s+dz*c)/z.b; return u*u+v*v<1; }
function tessuto(G,o){ var R=dado(o.seme||5), st=o.passo||30, th=o.th==null?-.42:o.th, c=cos(th), s=sin(th), n=0, Z=o.escludi||[];
  for(var u=-7200;u<2600;u+=st) for(var v=-6200;v<4200;v+=st){ var iu=Math.round((u+7200)/st), iv=Math.round((v+6200)/st), jx=o.grande?(HH(iu,iv,1)-.5)*7:(R()-.5)*7, jz=o.grande?(HH(iu,iv,2)-.5)*7:(R()-.5)*7, x=c*u-s*v+jx, z=s*u+c*v+jz; if(x<o.x0||x>o.x1||z<o.z0||z>o.z1) continue; var de=o.dens(x,z)*(.62+.7*(.5+.5*sin(x*.0021+sin(z*.0017)*2)*sin(z*.0026+1))); if(de<=0) continue; if(o.grande?HH(iu,iv,3)>de*(o.fine?.82:1.15):R()>de) continue; if(!o.grande&&((((u+9000)%150)<16)||(((v+9000)%110)<13))) continue; var d=PLC.d(x,z); if(d<(o.riva||30)) continue; var skip=false; for(var i=0;i<Z.length;i++) if(dentro(Z[i],x,z)){ skip=true; break; } if(skip) continue;
    if(o.grande){ var gw=o.fine?14+HH(iu,iv,4)*8:34+HH(iu,iv,4)*16, gp=o.fine?11+HH(iu,iv,5)*6:28+HH(iu,iv,5)*15, gce=cl(1-Math.hypot(x+300,z+100)/2600,0,1), gh=o.fine?(6+HH(iu,iv,6)*5)*(1+.5*gce)+(HH(iu,iv,7)<.1?4:0):(8+HH(iu,iv,6)*12)*(1+.6*gce)+(HH(iu,iv,7)<.12?9:0), gy=Y(x,z)-.6, gr=th+(HH(iu,iv,8)-.5)*.1, qh=((Math.floor(x/420)*7+Math.floor(z/420)*13)&7), ti=(HH(iu,iv,9)<.6?qh:(HH(iu,iv,10)*6|0))%6, mi=(HH(iu,iv,11)<.6?qh:(HH(iu,iv,12)*4|0))%4; G.tipo=2; G.scatola(x,gy,z,gw,gh,gp,gr,MURI[mi]); G.tipo=4; G.tetto(x,gy+gh,z,gw*1.05,gp*1.05,(o.fine?2.4:3.6)+HH(iu,iv,13)*(o.fine?1:1.6),gr,mn(TEGOLE[ti]),null,.5); n++; continue; }
    var w=13+R()*13, p=9+R()*8, ce=cl(1-Math.hypot(x+300,z+100)/2600,0,1), h=(5+R()*5)*(1+.7*ce)+(R()<.07?5:0), y=Y(x,z)-.6, ry=th+(R()-.5)*.25;
    G.tipo=2; G.scatola(x,y,z,w,h,p,ry,MURI[(R()*4)|0]); G.tipo=4; G.tetto(x,y+h,z,w*1.04,p*1.04,2.4+R()*1.2,ry,TEGOLE[(R()*6)|0],null,.5); n++; }
  G.tipo=0; return n; }
function strade(G,o){ var th=-.42, c=cos(th), s=sin(th), st=o.passo, tipi=[0,1], col=o.col||'#d3c194';
  for(var dir=0;dir<2;dir++) for(var q=-7200+st/2; q<(dir?4200:2600); q+=st){ var run=[]; for(var t=(dir?-7200:-6200); t<(dir?2600:4200); t+=45){ var u=dir?t:q, v=dir?q:t, x=c*u-s*v, z=s*u+c*v, ok=(x>=o.x0&&x<=o.x1&&z>=o.z0&&z<=o.z1&&PLC.d(x,z)>34&&o.dens(x,z)>(o.soglia||.14)); if(ok) run.push([x,z]); else { if(run.length>2) nastro(G,run,o.larga||11,col,.55); run=[]; } } if(run.length>2) nastro(G,run,o.larga||11,col,.55); } }
function campi(G,o){ var R=dado(o.seme||8), th=-.42, c=cos(th), s=sin(th), cols=['#8fa24f','#a9ab57','#7d974a','#b8aa62','#9aa754']; G.tipo=3;
  for(var u=-7200;u<2600;u+=70) for(var v=-6200;v<4200;v+=70){ var ju=Math.round((u+7200)/70), jv=Math.round((v+6200)/70), x=c*u-s*v, z=s*u+c*v; if(x<o.x0||x>o.x1||z<o.z0||z>o.z1) continue; var de=o.dens(x,z); if(de<=0||HH(ju,jv,21)>de) continue; var d=PLC.d(x,z); if(d<40) continue; var ok=true; (o.escludi||[]).forEach(function(q){ if(dentro(q,x,z)) ok=false; }); if(!ok) continue;
    var y=Y(x,z)+.5, w=34+HH(ju,jv,22)*20, p=30+HH(ju,jv,23)*18, col=cols[(HH(ju,jv,24)*5)|0], ry=th+(HH(ju,jv,25)<.5?0:1.57), cc=cos(ry), ss=sin(ry);
    function q(a,b){ return [x+a*cc+b*ss,y,z-a*ss+b*cc]; } G.quad(q(-w/2,-p/2),q(-w/2,p/2),q(w/2,p/2),q(w/2,-p/2),col); G.quad(q(w/2,-p/2),q(w/2,p/2),q(-w/2,p/2),q(-w/2,-p/2),col);
    for(var k=-2;k<=2;k++){ var l0=q(-w/2+3,k*p/5.5), l1=q(w/2-3,k*p/5.5), l2=q(w/2-3,k*p/5.5+1.4), l3=q(-w/2+3,k*p/5.5+1.4); G.quad(l0,l1,l2,l3,'#6f8a3f'); } } G.tipo=0; }
/* barchette sul Corno d'Oro e davanti ai porti: schema (scafo, vela) */
function barche(G,pts,k,col){ var R=dado(17); pts.forEach(function(p){ var ry=R()*6.28; G.tipo=6; G.scatola(p[0],.2,p[1],16*k,3*k,5*k,ry,'#6b4a2c'); G.scatola(p[0],3*k,p[1],1.2*k,13*k,1.2*k,ry,'#5a3b24'); G.tipo=0; G.scatola(p[0]+sin(ry)*1,3.5*k,p[1]+cos(ry)*1,7*k,9*k,.5*k,ry+1.57,col||'#f1e9d4'); }); }
function alberi(G,pts,k){ var R=dado(2); G.tipo=0; pts.forEach(function(p){ var y=Y(p[0],p[1]); G.cilindro(p[0],y,p[1],.6*k,4*k,'#5a4430',5); G.cilindro(p[0],y+3*k,p[1],3.2*k,6*k,R()<.5?'#5c7a3a':'#6a8444',7,.4*k); }); }
function esci(G,vista,o,altro){ var g=new T.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.05,raggio:vista.w*.7,sole:[-.62,.74,.5],csole:[1.1,1.0,.84],ccielo:[.6,.7,.9],isole:1.2,icielo:.95,amb:.22,espo:1.05,ombra:4096},o||{}),L:1500,A:1000}; }
function gira(r,a){ var h=new T.Group(); r.gruppo.rotation.y=a; h.add(r.gruppo); r.gruppo=h; var cx=r.vista.cx, cz=r.vista.cz; r.vista=Object.assign({},r.vista,{cx:cx*cos(a)+cz*sin(a),cz:-cx*sin(a)+cz*cos(a)}); return r; }
/* ---- la veduta fissa: sempre dallo stesso punto ---- */
var AZ=1.4, VF={cx:-2050,cz:-250,w:6900,el:40,y:0,D:7000};      // da ovest-sud-ovest, dall'alto: 80 gradi di rotazione (osservatore a circa 260 gradi di rotta)
var SOFIA_P=[0,0];
/* Santa Sofia vista dall'alto: tipo 0 prima del 360 (nessuna chiesa), 1 basilica col tetto di legno, 2 la chiesa di Giustiniano con la cupola */
function sofiaAlto(G,tipo){ var x=SOFIA_P[0]+30, z=SOFIA_P[1]-5, y=Y(x,z)+1, k=window.KSOFIA||1.6; if(!tipo) return; G.tipo=1;
  if(tipo===1){ G.scatola(x,y-2,z,76*k*.7,18*k*.7,48*k*.7,0,'#e1d2ae'); G.tipo=4; G.tetto(x,y+14,z,76*k*.7,48*k*.7,8,0,'#a8503a',null,.8); G.tipo=0; return; }
  k*=.78; var PB='#93a0a6', PS='#7f8c93', MT='#dcc79c'; G.scatola(x,y-4,z,76*k,17*k,70*k,0,MT); G.scatola(x,y-4+17*k,z,76*k,1.2*k,70*k,0,PS);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.scatola(x+q[0]*19*k,y-4,z+q[1]*37*k,9*k,25*k,13*k,0,'#cbb285'); G.scatola(x+q[0]*19*k,y-4+25*k,z+q[1]*37*k,9.4*k,1.2*k,13.4*k,0,PS); });
  G.scatola(x-42*k,y-4,z,11*k,12*k,58*k,0,'#e0cda4'); G.scatola(x-42*k,y-4+12*k,z,11.4*k,1.2*k,58.4*k,0,PS); G.scatola(x,y-4,z,36*k,30*k,36*k,0,MT); G.tipo=0;
  cupola(G,x-18*k,y-4+17*k,z,16*k,PS,.8); cupola(G,x+18*k,y-4+17*k,z,16*k,PS,.8); G.tipo=1; G.cilindro(x,y-4+30*k,z,16.6*k,4*k,MT,24); G.tipo=0; cupola(G,x,y-4+34*k,z,16.6*k,PB,.72); }
/* la città nel tempo. S: anno e opzioni */
function bandaV(x,z){ return dentroMura(x,z)&&x<-2150+240*Math.sin(z*.0011)-80&&x>muroX(z)+70; }
function moli(G,anno){ var pts=[BACINO,P_BUE,LL(41.0105,28.9500),LL(41.0205,28.9680),LL(41.0160,28.9560)]; pts.forEach(function(p){ var e=40, gx=PLC.d(p[0]+e,p[1])-PLC.d(p[0]-e,p[1]), gz=PLC.d(p[0],p[1]+e)-PLC.d(p[0],p[1]-e), l=Math.hypot(gx,gz)||1; gx/=l; gz/=l; var q=[p[0],p[1]], k=0; while(PLC.d(q[0],q[1])>0&&k++<80){ q[0]-=gx*12; q[1]-=gz*12; } if(k>=80) return; var ry=Math.atan2(gz,-gx), L=140, mx=q[0]-gx*(L/2-20), mz=q[1]-gz*(L/2-20); G.tipo=1; G.scatola(mx,-1.6,mz,L,2.6,16,ry,'#d9cba8'); G.tipo=6; for(var b=0;b<4;b++){ var u=(b-1.5)*32, bx=mx-gx*u*0+(-gz)*0+(-gx)*0, ox=mx+gz*24+(gx)*u*-1*0, oz=mz-gx*24; ox=mx+gz*24+(-gx)*u; oz=mz-gx*24+(-gz)*u; G.scatola(ox,-.6,oz,30,6,9,ry,'#6b4a2c'); G.scatola(ox,5,oz,3,22,3,0,'#5a3a20'); } G.tipo=0; }); }
function citta(S){ var G=new S0(), R=[-9500,7500,-8800,6000], escl=[], ip, k;
  NEVE=!!S.neve; terreno(G,R,{neve:S.neve,step:S.passo||50,verde:S.verde,verde2:S.verde2,secco:S.secco||0,grano:1,tan:S.grande&&S.anno>=413});
  var zIppo=Zn(P_IPPO,330,115,-ASSE_IPPO+PI/2); var zPal=Zn(LL(41.0058,28.9780),260,230,0), zSofia=Zn([30,-5],80*(window.KSOFIA||1.6)/1.6,70*(window.KSOFIA||1.6)/1.6,0), zIrene=Zn(P_IRENE,60,50,0);
  var zFori=[Zn(P_COST,95,70,0),Zn(P_TEO,110,90,.2),Zn(P_BUE,80,70,0),Zn(P_ARC,90,80,0)], zAcq=null, zCis=[Zn(P_ASPAR,95,70,0),Zn(P_AEZIO,120,60,0)], zPorto=Zn(BACINO,350,160,0);
  escl=[zIppo,zSofia,zIrene,zPorto].concat(S.fori?zFori:[],S.palazzo?[zPal]:[],S.cisterne?zCis:[]);
  if(S.mura==='teodosio'){ muraTeodosio(G,{k:6.5,porte:true,rovine:S.rovine,crollati:S.crollati}); if(S.mare) muraMare(G,[-4700,1800,-5200,2400],1.8); }
  if(S.muroCost){ var cs=[LL(41.0239,28.9594),LL(41.0200,28.9565),LL(41.0150,28.9540),LL(41.0095,28.9518),LL(41.0045,28.9506),LL(40.9985,28.9505)]; var tr=cs; G.tipo=0; sulpoli(tr,function(p,d,s){ if(Math.floor(s/60)%2) return; var q=[p[0]+d[0]/Math.hypot(d[0],d[1])*30,p[1]+d[1]/Math.hypot(d[0],d[1])*30]; bar(G,p,q,10,7,'#f0c24a',null,1); },30); }
  if(S.mese!==0) nastro(G,MESE.slice(0,S.mese||MESE.length),S.grande?40:16,S.grande?'#f4ecd2':'#d9c9a6',.9);
  if(S.fori){ [[P_COST,95,70,1],[P_TEO,95,80,0],[P_BUE,70,60,0],[P_ARC,80,70,0]].forEach(function(f,i){ if(i>=(S.fori||0)) return; var c=f[0], y=Y(c[0],c[1])+.9; G.tipo=1; G.scatola(c[0],y-1.4,c[1],f[1]*1.9,2,f[2]*1.9,f[3]?0:.2,'#e6d8b8'); }); var cc=P_COST; colonna(G,cc[0],cc[1],3.2,36,'#7a3f55'); G.tipo=0; G.scatola(cc[0],Y(cc[0],cc[1])+40,cc[1],3,5,3,0,'#c9a24a'); }
  var dd=S.dens; if(S.grande&&S.mura&&S.dens){ var d0=S.dens; dd=function(x,z){ return bandaV(x,z)?d0(x,z)*.3:d0(x,z); }; if(S.anno<700) campi(G,{dens:function(x,z){ return bandaV(x,z)?.62:0; },x0:-6800,x1:600,z0:-4300,z1:3200,escludi:escl,seme:13}); }
  if(S.grande) moli(G,S.anno);
  var n=0; if(S.dens){ n=tessuto(G,{dens:dd,x0:S.x0||-6900,x1:S.x1||800,z0:S.z0||-4000,z1:S.z1||2500,escludi:escl,seme:S.seme||5,passo:S.fine?32:S.grande?64:(S.casa||30),grande:S.grande,fine:S.fine}); if(S.grande) strade(G,{dens:dd,x0:S.x0||-6900,x1:S.x1||800,z0:S.z0||-4000,z1:S.z1||2500,passo:S.fine?32:64,larga:S.fine?6.5:11,soglia:S.fine?.5:null,col:S.fine?'#eadfbf':null}); }
  if(S.fuori) campi(G,{dens:function(x,z){ return ((x<muroX(z)-70&&x>-6800&&z>-4300&&z<3200)||(oltreCorno(x,z)&&z>-4300&&!dSycae(x,z,1)))?.5:0; },x0:-6800,x1:600,z0:-4300,z1:3200,escludi:escl,seme:11});
  if(S.campi) campi(G,{dens:S.campi,x0:-5000,x1:600,z0:-4200,z1:2500,escludi:escl,seme:S.seme||5});
  if(S.ippo){ ip=ippodromo(G,{cavalli:S.anno>=330}); }
  if(S.palazzo) palazzo(G);
  sofiaAlto(G,S.sofia||0);
  if(S.irene){ var ii=P_IRENE, yi=Y(ii[0],ii[1]); G.tipo=1; G.scatola(ii[0],yi-1,ii[1],48,16,28,0,'#dccdaa'); cupola(G,ii[0],yi+15,ii[1],9,'#8f9aa0',.8); G.tipo=0; }
  if(S.acq){ var A0=[P_ACQ[0]-480*cos(.8),P_ACQ[1]-480*sin(.8)], A1=[P_ACQ[0]+480*cos(.8),P_ACQ[1]+480*sin(.8)]; var yt=Math.max(Y(A0[0],A0[1]),Y(A1[0],A1[1]))+2; G.tipo=1; var yb0=Y(P_ACQ[0],P_ACQ[1]); bar(G,A0,A1,12,29+(Y(P_ACQ[0],P_ACQ[1])<yt?0:0),'#d2c19c',yb0-18,0); G.tipo=0; }
  if(S.cisterne){ G.tipo=5; zCis.forEach(function(z){ var y=Y(z.c[0],z.c[1])+.8, a=z.a*.8, b=z.b*.8; G.quad([z.c[0]-a,y,z.c[1]-b],[z.c[0]-a,y,z.c[1]+b],[z.c[0]+a,y,z.c[1]+b],[z.c[0]+a,y,z.c[1]-b],'#3f7f93'); G.quad([z.c[0]+a,y,z.c[1]-b],[z.c[0]+a,y,z.c[1]+b],[z.c[0]-a,y,z.c[1]+b],[z.c[0]-a,y,z.c[1]-b],'#3f7f93'); }); G.tipo=0; }
  if(S.apostoli){ var ap=P_APOST, ya=Y(ap[0],ap[1]); G.tipo=2; G.scatola(ap[0],ya-1,ap[1],60,16,60,0,'#dccdaa'); cupola(G,ap[0],ya+15,ap[1],12,'#8f9aa0',.8); G.tipo=0; }
  if(S.barche){ var bp=[]; var Rb=dado(3); for(k=0;k<S.barche;k++){ var t=Rb(), bx=LL(41.0175+t*.017,28.972-t*.027+(Rb()-.5)*.003); if(PLC.d(bx[0],bx[1])<-60) bp.push(bx); } barche(G,bp,1.6); }
  if(S.alberi){ var Ra=dado(9), ap2=[]; for(k=0;k<S.alberi;k++){ var ax=-5500+Ra()*5500, az=-3800+Ra()*6000; if(PLC.d(ax,az)>60&&S.dens(ax,az)<.2) ap2.push([ax,az]); } alberi(G,ap2,3); }
  if(S.extra) S.extra(G);
  var r=esci(G,S.vista||VF,S.luce||{}); r.n=n; return gira(r,AZ); }
var S0=S;
/* densità delle case: schemi */
function muroX(z){ var i; for(i=0;i<MURA.length-1;i++){ var a=MURA[i], b=MURA[i+1]; if((z<=a[1]&&z>=b[1])) return a[0]+(b[0]-a[0])*(a[1]-z)/(a[1]-b[1]); } return z>MURA[0][1]?MURA[0][0]:MURA[MURA.length-1][0]; }
/* la mezzeria del Corno d'Oro: di la' c'e' Galata, dove si disegna solo un sobborgo (Sycae, la XIII regione; la sua estensione e' uno schema) */
var CORNO=[[-3500,-4600],[-3200,-3950],[-2650,-3300],[-2400,-2750],[-2000,-2600],[-1600,-2200],[-1300,-1750],[-950,-1400],[-200,-1250],[400,-1150],[2600,-1900]];
function oltreCorno(x,z){ for(var i=0;i<CORNO.length-1;i++){ var a=CORNO[i], b=CORNO[i+1]; if(x>=a[0]&&x<b[0]) return z<a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]); } return false; }
function dSycae(x,z,k){ var r=Math.hypot((x+560)/620,(z+1880)/420); return r<1?k*(1-.35*r):0; }
function dentroMura(x,z){ return x<1300&&!oltreCorno(x,z)&&z<MURA[0][1]+200&&z>MURA[MURA.length-1][1]-300&&x>muroX(z)+40; }
function dV(max,calo){ return function(x,z){ if(!dentroMura(x,z)) return oltreCorno(x,z)?dSycae(x,z,max):0; var t=cl((-x-200)/4600,0,1); return Math.max(.12,max-calo*t); }; }
function dBis(x,z){ if(oltreCorno(x,z)) return 0; var r=Math.hypot(x-130,z+260); return r>780?0:Math.min(.85,1.15*(1-r/780)); }
function dCost(x,z){ if(oltreCorno(x,z)) return dSycae(x,z,.5); var cx=-2250+240*Math.sin(z*.0011); if(x<cx) return 0; var t=cl((-x-100)/2100,0,1); return .92-.45*t; }
function dSvuota(x,z){ if(!dentroMura(x,z)) return oltreCorno(x,z)?dSycae(x,z,.25):0; var m=Math.min(dist1(x,z,MESE),9999), nearP=Math.hypot(x+100,z-60)<900?1:0; return nearP?(.78-.5*cl(Math.hypot(x+100,z-60)/900,0,1)):(m<150?.3:.04); }
function dist1(x,z,L){ var b=1e9; L.forEach(function(p){ var d=Math.hypot(p[0]-x,p[1]-z); if(d<b) b=d; }); return b; }
function dCampiVuoti(x,z){ if(!dentroMura(x,z)) return 0; return Math.hypot(x+100,z-60)<1000?0:.55; }
/* i sette quadri della veduta fissa */
var Q={};
Q.f324=function(){ return citta({anno:324,mese:0,dens:dBis,x0:-800,x1:900,z0:-1400,z1:500,ippo:true,passo:80,casa:26,verde:'#a8ad6b',barche:20,seme:3,luce:{sole:[-.5,.62,.6]}}); };
Q.f330=function(){ return citta({anno:330,dens:dCost,x0:-2700,x1:800,z0:-2400,z1:1100,ippo:true,palazzo:true,fori:1,muroCost:true,mese:5,barche:34,alberi:60,seme:4,luce:{sole:[-.5,.62,.6]}}); };
Q.f413=function(){ return citta({fuori:true,anno:413,dens:dV(.9,.75),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:1,irene:false,barche:50,alberi:90,mare:true,seme:5,luce:{sole:[-.5,.6,.62]}}); };
Q.f450=function(){ return citta({fuori:true,anno:450,dens:dV(.97,.5),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:1,acq:true,barche:80,alberi:90,mare:true,seme:6,luce:{sole:[-.5,.6,.62]}}); };
Q.f537=function(){ return citta({fuori:true,anno:537,dens:dV(.97,.5),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:2,irene:true,acq:true,cisterne:true,apostoli:true,barche:90,alberi:90,mare:true,seme:6,luce:{sole:[-.5,.6,.62]}}); };
Q.f626x=function(){ return citta({fuori:true,anno:626,dens:dV(.9,.45),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:2,irene:true,acq:false,cisterne:true,apostoli:true,barche:40,alberi:90,mare:true,seme:6,luce:{sole:[-.5,.6,.62]}}); };
Q.f750=function(){ return citta({fuori:true,anno:750,dens:dSvuota,campi:dCampiVuoti,mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:2,irene:true,acq:true,cisterne:true,apostoli:true,barche:14,alberi:260,mare:true,seme:7,secco:.35,luce:{sole:[-.5,.6,.62]}}); };
/* ================= le scene da vicino ================= */
function snella(v,w,h){ var r={L:v?810:1500,A:v?1080:1000}; return r; }
function piano(G,x0,x1,z0,z1,y,col){ G.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],col); G.quad([x1,y,z0],[x1,y,z1],[x0,y,z1],[x0,y,z0],col); }
var UO={veste:'#c9b38f',alto:1.75,fine:11};
function omino(G,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa||'fermo'},UO,o||{})); }
var VERDE_C='#3f9a56', BLU_C='#2f5fb0';
/* ---- 4. le mura di Teodosio in sezione, dal lato di chi attacca (Turnbull 2004 su Wikipedia; schema) ---- */
function murafronte(G,z0,z1,o){ o=o||{}; var zc=(z0+z1)/2, L=z1-z0, k, B=o.B||-7;
  function terra(x0,x1,top,col){ G.tipo=3; G.scatola((x0+x1)/2,B,zc,x1-x0,top-B-.5,L,0,'#7d5f3d'); G.scatola((x0+x1)/2,top-.5,zc,x1-x0,.5,L,0,col); }
  terra(-190,-62,0,'#a39a63'); terra(-62,-42,-6,'#8a7752'); terra(-42,-22,0,'#a49c66'); terra(-22,-5.5,0,'#aaa16c'); terra(0,90,0,'#9b9561'); terra(-5.5,0,0,'#aaa16c');
  G.tipo=3; G.scatola(-5.75,B,zc,.5,7,L,0,'#aaa16c');
  /* il muretto sul bordo interno del fossato (1,5 m, merlato) */ 
  /* muro esterno: 2 m, alto 9, merli; torri larghe 4, alte 13 */ G.tipo=2; G.scatola(-21,0,zc,2,9,L,0,'#d8c59f'); G.tipo=1; for(k=z0;k<z1;k+=2.2) G.scatola(-21.5,9,k,.8,1.1,1.1,0,'#d0bd98');
  /* la faccia tagliata dei due muri, più scura: è la sezione */ G.tipo=0; G.scatola(-21,0,z1+.1,2,9,.3,0,'#b99a68'); G.scatola(-2.75,0,z1+.1,5.5,12,.3,0,'#b08f5e');
  var Te=o.torriE||[z0+26,z0+78], Ti=o.torriI||[z0+10,z0+66];
  Te.forEach(function(zz){ G.tipo=2; G.scatola(-23.3,0,zz,5.6,13,4.6,0,'#d8c59f'); G.tipo=1; G.scatola(-23.3,13,zz,6.4,.9,5.4,0,'#cbb996'); for(var a=-2;a<=2;a+=1) { G.scatola(-26.4,13.9,zz+a*1.1,.8,1.1,.8,0,'#cbb996'); } });
  /* muro interno: 4,5-6 m, alto 12; sul camminamento i merli; torri 10-12 m, alte 17 */ G.tipo=2; G.scatola(-2.75,0,zc,5.5,12,L,0,'#d4bf96'); G.tipo=1; for(k=z0;k<z1;k+=2.4){ G.scatola(-4.8,12,k,1.0,1.2,1.2,0,'#c9b48c'); }
  Ti.forEach(function(zz){ G.tipo=2; G.scatola(-5.5,0,zz,11,17,10,0,'#d4bf96'); G.tipo=1; G.scatola(-5.5,17,zz,12,.9,11,0,'#c9b48c'); for(var a=-2;a<=2;a++){ G.scatola(-10.8,17.9,zz+a*2,.9,1.2,1.0,0,'#c9b48c'); G.scatola(-0.2,17.9,zz+a*2,.9,1.2,1.0,0,'#c9b48c'); } G.tipo=4; G.tetto(-5.5,18,zz,10,9,3.2,PI/2,'#a8503a',null,.6); G.tipo=1; G.scatola(-9,4,zz+5.02,1.7,3.2,.3,0,'#4a3a2a'); });
  G.tipo=0; }
function muraSezione(v){ var G=new S(), z1=14, z0=-44; murafronte(G,z0,z1,{torriE:[-16],torriI:[-24]});
  /* case sulla città, a destra, dietro il muro */ G.tipo=2; [[16,-10],[18,-34],[30,-18],[27,-55],[17,-70],[34,-80]].forEach(function(q,i){ G.tipo=2; G.scatola(q[0],0,q[1],11+(i%2)*3,7+(i%3)*1.4,10,0,'#d9c8a3'); G.tipo=4; G.tetto(q[0],7+(i%3)*1.4,q[1],12.4+(i%2)*3,11,2.4,0,TEGOLE[i%6],null,.5); });
  G.tipo=0; omino(G,-31,0,z1-3,0,'fermo',{veste:'#8a6d4b',alto:1.75}); omino(G,-28.5,0,z1-4,.3,'parla',{veste:'#6b7f4a',alto:1.75}); omino(G,-54,0,z1-2,0,'fermo',{veste:'#a05a3a',alto:1.75}); omino(G,-36,0,z1-6,PI,'lancia',{lancia:true,elmo:true,veste:'#a54a3a',alto:1.78});
  omino(G,-3,12,z1-5,PI,'lancia',{lancia:true,elmo:true,veste:'#a54a3a',alto:1.78,scudo:{col:'#a54a3a',bordo:'#d9c79a',tondo:1}}); omino(G,-21,9,z1-14,PI,'fermo',{lancia:true,elmo:true,veste:'#a54a3a'});
  /* alberelli e sassi fuori */ var Rr=dado(5); for(var i=0;i<26;i++){ var x=-185+Rr()*115, z=z0+Rr()*(z1-z0); G.tipo=1; G.scatola(x,0,z,.8+Rr(),.5,.7+Rr(),Rr()*3,'#9b9078'); }
  var r=esci(G,{cx:-30,cz:z1,w:66,el:8,y:10.3,D:400},{raggio:150,nb:.03,sole:[-.62,.55,.56],csole:[1.2,1.02,.82],isole:1.2,icielo:.95,amb:.24,espo:1.05}); r.L=1500; r.A=760; return r; }
/* ---- 5. il terremoto del 447 e il rifacimento: la cortina vista da fuori ---- */
function cortina(G,o){ var x0=-62, x1=62, k; G.tipo=3; G.scatola(0,-12,-18,180,12,160,0,'#a39a63'); G.scatola(0,-12,34,180,12,40,0,'#8a7752'); G.tipo=3;
  var TI=[-52,2,56], TE=[-30,26];
  /* muro esterno e torri */ function tutto(a,b,w,h,col,ci,eliminato,zz){ G.tipo=2; if(!eliminato) G.scatola((a+b)/2,0,zz,b-a,h,w,0,col); }
  G.tipo=2; [[x0-6,-40],[44,x1+6]].forEach(function(t){ G.scatola((t[0]+t[1])/2,0,12,t[1]-t[0],o.stato==='crollo'?5:9,2,0,'#d8c59f'); });
  
  /* muro interno: il tratto crollato dipende da o.stato */
  var st=o.stato, rubble=[]; G.tipo=2;
  var segs=[[-62,-58],[-46,-8],[8,50],[62,62]]; if(st==='crollo') segs=[[-62,-60],[-42,-6]]; 
  function muro(a,b){ G.tipo=2; G.scatola((a+b)/2,0,-4,b-a,12,5.5,0,'#d4bf96'); G.tipo=1; for(var q=a;q<b;q+=2.4) G.scatola(q,12,-2.3,1.1,1.2,1.0,0,'#c9b48c'); G.tipo=0; }
  if(st==='crollo'){ muro(-62,-38); muro(-14,-6); /* il resto a terra */ }
  else if(st==='rifatto'||st==='cantiere'){ muro(-62,62); }
  /* torri */ TI.forEach(function(tx,i){ var giu=(st==='crollo')&&(i!==0); if(!giu){ G.tipo=2; G.scatola(tx,0,-1.8,11,i===0&&st==='crollo'?10:17,10,0,'#d4bf96'); G.tipo=1; G.scatola(tx,i===0&&st==='crollo'?10:17,-1.8,12,.9,11,0,'#c9b48c'); if(!(i===0&&st==='crollo')){ G.tipo=4; G.tetto(tx,18,-1.8,10,9,3.2,0,'#a8503a',null,.6); } }
    if(giu||(st==='cantiere'&&i===1)){ /* se è crollata: cumulo di mattoni e blocchi */ }
  });
  /* macerie al posto dei tratti caduti */ var R=dado(13);
  function macerie(cx,cz,rx,rz,n,h){ G.tipo=2; for(var i=0;i<n;i++){ var a=R()*6.28, r=Math.sqrt(R()), x=cx+Math.cos(a)*r*rx, z=cz+Math.sin(a)*r*rz, hh=Math.max(.3,h*(1-r*.9))*(.4+R()*.8), s=.6+R()*1.9; G.scatola(x,hh*.5-.3,z,s*1.3,s*.7,s,R()*3,['#cdb994','#bfa986','#d8c59f','#a89577'][(R()*4)|0]); } }
  if(st==='crollo'){ macerie(2,6,20,16,110,5.4); macerie(-26,4,14,10,60,3.6); macerie(54,0,10,9,50,3.4); macerie(-50,5,7,9,25,2.6); macerie(26,26,10,5,30,2); /* due blocchi di muro, ancora interi, caduti in avanti */ G.tipo=2; G.scatola(14,0,10,15,3.4,5.5,.18,'#d4bf96'); G.scatola(-22,0,14,10,3,5,-.3,'#d4bf96'); G.scatola(46,.5,10,8,2.5,5,.1,'#d4bf96');
    /* la porta aperta e il segno del terremoto: crepe come strisce scure nella torre rimasta */ G.tipo=0; G.scatola(-52,10,3.2,.5,7,.3,.2,'#4a3a2a'); G.scatola(-50.6,4,3.2,.4,6,.3,-.3,'#4a3a2a'); }
  if(st==='cantiere'){ macerie(30,6,6,6,18,1.4); /* le impalcature: pali e tavole di legno in fronte alle parti nuove */ G.tipo=6; [-50,-20,10,38].forEach(function(px){ [0,8].forEach(function(dy){ G.scatola(px,dy,4,22,.3,3.2,0,'#a77b49'); }); for(var q=0;q<=4;q++) G.scatola(px-10+q*5,0,5.4,.35,18,.35,0,'#8b6232'); }); G.tipo=0; }
  G.tipo=0; }
function terremoto(stato,v){ var G=new S(); cortina(G,{stato:stato}); var i, R=dado(23);
  /* la città dietro e un po' di campo davanti */ G.tipo=2; [[-40,-22],[-18,-30],[10,-26],[34,-24],[58,-30],[-58,-34]].forEach(function(q,k){ G.tipo=2; G.scatola(q[0],0,q[1],12,7.5+(k%2)*2,10,0,'#d9c8a3'); G.tipo=4; G.tetto(q[0],7.5+(k%2)*2,q[1],13.4,11.4,2.5,0,TEGOLE[k%6],null,.5); });
  G.tipo=0;
  if(stato==='crollo'){ [[-22,24,.4,'passo1'],[-12,30,.2,'fermo'],[22,22,-.4,'parla'],[34,27,.5,'fermo'],[48,23,-.3,'passo2'],[-42,25,.2,'passo1']].forEach(function(q,k){ omino(G,q[0],0,q[1],q[2]+PI/2+(k%2?0:.4),q[3],{veste:['#8a6d4b','#7a8a5a','#a05a3a','#6e6e78','#b59a6a','#8b6b8d'][k%6]}); });
    omino(G,3,4.4,16,PI/2,'colpito',{veste:'#8a6d4b',giu:0}); }
  if(stato==='cantiere'){ var cols=[BLU_C,VERDE_C], pos=[[-52,0,14,'porta'],[-47,0,16,'passo1'],[-40,0,20,'porta'],[-31,0,22,'passo2'],[-22,0,17,'porta'],[-12,0,19,'passo1'],[-3,0,15,'porta'],[7,0,21,'passo2'],[14,0,17,'porta'],[24,0,22,'passo1'],[33,0,18,'porta'],[42,0,20,'passo2'],[50,0,16,'porta'],[-46,8,6,'sale'],[-18,8,6,'sale'],[12,8,6,'sale'],[40,8,6,'sale'],[-8,0,26,'fermo'],[28,0,28,'parla']];
    pos.forEach(function(q,k){ omino(G,q[0],q[1],q[2],PI*(k%3===0?.5:-.5)+(k%2?0.2:-0.2),q[3],{veste:cols[k%2],calzoni:'#7a6a50',alto:1.75}); });
    /* due bandiere, azzurra e verde, delle fazioni dei Demi */ var P=new PL.Penna(G,new T.Matrix4(),8); [[-36,BLU_C],[24,VERDE_C]].forEach(function(b){ P.arto(V(b[0],0,30),V(b[0],6.5,30),.07,.06,'#6b4a2a'); G.quad([b[0],6.4,30],[b[0]+2.6,5.6,30],[b[0]+2.6,4.1,30],[b[0],4.9,30],b[1]); G.quad([b[0]+2.6,5.6,30],[b[0],6.4,30],[b[0],4.9,30],[b[0]+2.6,4.1,30],b[1]); }); }
  var r=esci(G,{cx:0,cz:4,w:v?84:92,el:30,y:v?7:5},{raggio:140,nb:.03,sole:[-.62,.55,.56],csole:[1.2,1.02,.82],isole:1.2,icielo:.95,amb:.24,espo:1.05}); r.L=v?810:1500; r.A=v?1080:1000; return r; }
Q.mura=function(){ return muraSezione(false); }; Q.mura_v=Q.mura;
Q.crollo=function(){ return terremoto('crollo',false); }; Q.crollo_v=function(){ return terremoto('crollo',true); };
Q.cantiere=function(){ return terremoto('cantiere',false); }; Q.cantiere_v=function(){ return terremoto('cantiere',true); };
/* ---- 8. Santa Sofia in spaccato (537): sezione sull'asse lungo, vista dalla navata verso nord. Misure del fascicolo §6: 82x73 m fuori, luce interna 76 m, base quadrata di circa 31 m, cupola di circa 31 m,
   quaranta finestre alla base, apice a circa 49,5 m (55,6 m dopo il 562). La forma è uno SCHEMA: pennacchi, esedre, gallerie e decorazione sono semplificati ---- */
function arcoForo(f,u,y0,w,h){ var q=new T.Path(), r=w/2; q.moveTo(u-r,y0); q.lineTo(u+r,y0); q.lineTo(u+r,y0+h-r); q.absarc(u,y0+h-r,r,0,PI,false); q.lineTo(u-r,y0); f.holes.push(q); }
function timpano(G,z,col,fine){ var f=new T.Shape(); f.moveTo(-15.5,15); f.lineTo(15.5,15); f.lineTo(15.5,20.5); f.absarc(0,20.5,15.5,0,PI,false); f.lineTo(-15.5,15); var k;
  for(k=0;k<5;k++) arcoForo(f,-12+k*6,16.6,3,5.4); for(k=0;k<7;k++) arcoForo(f,-12.6+k*4.2,26,2.6,5.4); if(fine) for(k=0;k<3;k++) arcoForo(f,-6+k*6,34,2.2,3);
  G.tipo=2; G.geo(new T.ExtrudeGeometry(f,{depth:1.7,bevelEnabled:false,curveSegments:12}),new T.Matrix4().makeTranslation(0,0,z),col); G.tipo=0; }
function spicchio(G,R,cx,cy,cz,ph0,dph,th0,th1,col){ G.geo(new T.SphereGeometry(R,Math.max(2,Math.ceil(dph*7)),10,ph0,dph,th0,th1-th0),new T.Matrix4().makeTranslation(cx,cy,cz),col); }
function sofiaSezione(v){ var G=new S(), k, R0=16.0, cy=33.5, yb=37.5, thM=Math.acos((yb-cy)/R0);
  G.tipo=1; G.scatola(0,-.6,-20,100,.6,60,0,'#cbbd9f'); G.tipo=0; G.scatola(0,-.01,-20,76,.04,56,0,'#b9a984'); G.tipo=3; G.scatola(0,-8,-18,100,7.4,56,0,'#7d5f3d'); G.tipo=0;
  /* muro nord con finestre e pareti di testa */ var f=new T.Shape(); f.moveTo(-42,0); f.lineTo(42,0); f.lineTo(42,26); f.lineTo(-42,26); f.lineTo(-42,0); for(k=0;k<9;k++) arcoForo(f,-34+k*8.5,14,2.6,7); G.tipo=2; G.geo(new T.ExtrudeGeometry(f,{depth:2,bevelEnabled:false,curveSegments:8}),new T.Matrix4().makeTranslation(0,0,-37),'#d7c49c'); G.tipo=0;
  /* tamburo con le quaranta finestre: metà cilindro, in ogni settore la luce occupa il terzo di mezzo */ for(k=0;k<40;k++){ var d0=PI+k*PI/40, dd=PI/40/3; function pu(a,y,r){ return [r*Math.cos(a),y,r*Math.sin(a)]; }
    for(var q=0;q<3;q++){ var a0=d0+q*dd, a1=a0+dd, col=q===1?[2.6,2.3,1.6]:'#cfbd94'; G.quad(pu(a0,yb-3,15.4),pu(a1,yb-3,15.4),pu(a1,yb,15.4),pu(a0,yb,15.4),col); G.quad(pu(a1,yb-3,15.4),pu(a0,yb-3,15.4),pu(a0,yb,15.4),pu(a1,yb,15.4),col); } }
  /* la cupola: a spicchi dorati, fuori di piombo */ for(k=0;k<40;k++) spicchio(G,R0-.15,0,cy,0,PI+k*PI/40,PI/40,0,thM,k%2?'#c3993f':'#d9b658'); spicchio(G,R0+.8,0,cy,0,PI,PI,0,thM,'#98a2a4');
  /* le due mezze cupole, quarti di sfera, e le esedre */ [[1,0],[-1,0]].forEach(function(q,i){ var s=q[0], ph0=s>0?PI:1.5*PI; for(var j=0;j<10;j++) spicchio(G,15.4,s*15.5,20.5,0,ph0+j*PI/20,PI/20,0,PI/2,j%2?'#c3993f':'#d9b658'); spicchio(G,16.3,s*15.5,20.5,0,ph0,PI/2,0,PI/2,'#98a2a4');
    for(var j2=0;j2<5;j2++) spicchio(G,9.2,s*31,12,0,ph0+j2*PI/10,PI/10,0,PI/2,j2%2?'#c3993f':'#d9b658'); spicchio(G,10,s*31,12,0,ph0,PI/2,0,PI/2,'#98a2a4'); });
  /* i muri a quarto di cerchio sotto le semicupole (le absidi): pareti con finestre luminose */ [[1],[-1]].forEach(function(q){ var s=q[0], ph0=s>0?PI:1.5*PI; for(var j=0;j<10;j++){ var a0=ph0+j*PI/20, a1=a0+PI/20, cxx=s*15.5; function pv(a,y){ return [cxx+15.4*Math.cos(a)*(-1)*(-1),y,15.4*Math.sin(a)]; }
      var fin=j%2===1; G.quad(pv(a0,12),pv(a1,12),pv(a1,20.5),pv(a0,20.5),fin?[3.2,2.9,2.1]:'#cfbd94'); G.quad(pv(a1,12),pv(a0,12),pv(a0,20.5),pv(a1,20.5),fin?[3.2,2.9,2.1]:'#cfbd94'); } });
  /* il timpano nord e i grandi piloni, le arcate delle gallerie */ timpano(G,-17.2,'#d7c49c',true); G.tipo=2; [-1,1].forEach(function(s){ G.scatola(s*18.6,0,-16.5,7.2,21,6.8,0,'#cdbb94'); }); G.tipo=0;
  /* gallerie: quattro colonne verdi sotto e sei bianche sopra */ for(k=0;k<4;k++){ var cx=-8.4+k*5.6; G.tipo=1; G.cilindro(cx,0,-15.6,.65,7.4,'#4f7456',12,.55); G.cilindro(cx,7.4,-15.6,.85,.7,'#e0d6bc',10); } G.scatola(0,8.1,-15.6,26,1.0,1.8,0,'#d7c49c');
  for(k=0;k<7;k++){ var cx2=-12.6+k*4.2; G.cilindro(cx2,9.1,-15.6,.46,5.4,'#e8dfc6',10,.4); } G.scatola(0,14.5,-15.6,28,.6,1.8,0,'#d7c49c'); G.tipo=0;
  /* sul muro nord, dietro: le colonne dei portici laterali e due lampade appese */ var P=new PL.Penna(G,new T.Matrix4(),8); [-10,0,10].forEach(function(x){ P.arto(V(x,40,0),V(x,31.5,0),.04,.04,'#6b5a3a',1); P.ell(V(x,31,0),[.5,.35,.5],'#e8c25a'); });
  /* la gente, minuscola: una processione verso l'altare a est e gruppi ai lati */ var Rr=dado(41), vest=['#c9b38f','#a05a3a','#6e8a6a','#8b6b8d','#d9d2c0','#6e6e78','#b59a6a','#3f6a8a'];
  for(k=0;k<44;k++){ var x=-30+Rr()*58, z=-4-Rr()*24; if(Math.abs(z+10)<3.5&&x>-20&&x<24) { x+=0; } omino(G,x,0,z,(k%5===0?PI:(Rr()-.5)*3.2),k%6===0?'inginocchio':(k%4===0?'parla':'fermo'),{veste:vest[k%8],alto:1.65+Rr()*.18,fine:9}); }
  [[8,-3],[12,-3.5],[16,-3.1],[20,-3.6]].forEach(function(q,i){ omino(G,q[0],0,q[1],0,'passo'+(1+i%2),{veste:i===0?'#7a1d2c':'#f0e8d4',manto:i===0?'#6d1f3a':null,alto:1.78,fine:12,corona:i===0?'#d9b452':null}); });
  var r=esci(G,{cx:0,cz:0,w:v?70:98,el:12,y:v?24:21,D:600},{raggio:70,nb:.04,sole:[-.55,.78,.62],csole:[1.25,1.05,.84],ccielo:[.62,.7,.9],isole:1.15,icielo:1.0,amb:.3,espo:1.12,ombra:4096}); r.L=v?810:1500; r.A=v?1080:1000; return r; }

/* ---- 8 bis. Santa Sofia da fuori, da sud-ovest a tre quarti (537): schema sulle misure del fascicolo §6 (82x73 m, cupola di circa 31 m con apice a 49,5 m e quaranta finestre alla base, due semicupole). Contrafforti, absidi e atrio sono SCHEMA ---- */
var CAP2=['#2a1c14','#4a3323','#6b4a2c','#1f1814','#8a7a68'];
function sofiaFuori(v){ PL.scala=.45; var G=new S(), k, R0=16.0, cy=33.5, yb=37.5, thM=Math.acos((yb-cy)/R0), Rr=dado(91), PIOMBO='#8e989b', PIOMBO2='#7f898c', MATT='#d3b98f', INT='#e3d6b6';
  G.tipo=1; G.scatola(0,-.3,0,230,.3,200,0,'#cdbf9f'); G.tipo=3; G.scatola(0,-4,0,600,3.7,520,0,'#a89a74'); G.tipo=0;
  /* corpo basso: muri 21 m con tre ordini di finestre ad arco, tetto di piombo */ G.tipo=2; G.scatola(0,0,0,62,21,70,0,MATT); G.tipo=0;
  for(var sd=-1;sd<=1;sd+=2){ for(k=0;k<9;k++){ var wx=-26+k*6.5; G.tipo=0; G.scatola(wx,6,sd*35.04,2.4,5,.1,0,'#3b2f26'); G.cilindro(wx,11,sd*35.04,1.2,.1,'#3b2f26',10); G.scatola(wx,14,sd*35.04,2.4,4.6,.1,0,'#3b2f26'); G.scatola(wx,17.5,sd*35.04,2.4,3,.1,0,'#3b2f26'); }
    G.scatola(0,21,sd*17.5,62,.5,35,0,PIOMBO2); G.tipo=4; G.tetto(0,21.5,sd*25,62,19,3.2,0,PIOMBO,null,.5); G.tipo=0; }
  /* la parte centrale alzata, con i grandi timpani a nord e a sud */ G.tipo=2; G.scatola(0,0,0,31,37.5,31,0,MATT); G.tipo=0;
  [-1,1].forEach(function(sd){ var f=new T.Shape(); f.moveTo(-15.5,15); f.lineTo(15.5,15); f.lineTo(15.5,20.5); f.absarc(0,20.5,15.5,0,PI,false); f.lineTo(-15.5,15); var q; for(q=0;q<5;q++) arcoForo(f,-12+q*6,16.6,3,5.4); for(q=0;q<7;q++) arcoForo(f,-12.6+q*4.2,26,2.6,5.4); G.tipo=2; G.geo(new T.ExtrudeGeometry(f,{depth:1.6,bevelEnabled:false,curveSegments:12}),new T.Matrix4().makeTranslation(0,0,sd>0?15.5:-17.1),MATT); G.tipo=0; });
  /* quattro grandi contrafforti sui lati lunghi */ [-1,1].forEach(function(sd){ [-20,20].forEach(function(bx){ G.tipo=2; G.scatola(bx,0,sd*43,7,29,16,0,'#c3a97f'); G.tipo=4; G.tetto(bx,29,sd*43,16.6,7.6,2,PI/2,PIOMBO2,null,.3); G.tipo=0; }); G.tipo=2; G.scatola(0,0,sd*40.2,34,17,10,0,'#c3a97f'); G.tipo=0; });
  /* semicupole est e ovest, abside e nartece */ [1,-1].forEach(function(s){ var ph0=s>0?PI/2:-PI/2; for(var j=0;j<20;j++) spicchio(G,15.5,s*15.5,20.5,0,ph0+j*PI/20,PI/20,0,PI/2,j%2?PIOMBO:PIOMBO2); G.tipo=2; });
  G.tipo=2; G.scatola(31,0,0,3,21,31,0,MATT); G.tipo=0;
  G.tipo=2; G.cilindro(32.5,0,0,9,19,MATT,20,9); G.tipo=0; for(k=0;k<5;k++){ var aa=-PI/3+k*PI/6; G.scatola(32.5+9.05*Math.cos(aa),7,9.05*Math.sin(aa),.3,5,1.6,-aa,'#3b2f26'); } for(var j3=0;j3<10;j3++) spicchio(G,9.2,32.5,19,0,-PI/2+j3*PI/10+PI/2*0+PI/2*0,PI/10,0,PI/2,j3%2?PIOMBO:PIOMBO2);
  G.tipo=2; G.scatola(-37,0,0,12,15,56,0,INT); G.tipo=4; G.tetto(-37,15,0,58,13,3,PI/2,PIOMBO,null,.3); G.tipo=0; for(k=0;k<7;k++) G.scatola(-43.04,5,-24+k*8,.1,4.5,2,0,'#3b2f26');
  /* tamburo: quaranta finestre; cupola a spicchi di piombo */ G.tipo=2; G.cilindro(0,yb-8,0,15.5,8.2,MATT,40,15.5); G.tipo=0; function pu(a,y,r){ return [r*Math.cos(a),y,r*Math.sin(a)]; }
  for(k=0;k<40;k++){ var a0=k*2*PI/40, a1=a0+2*PI/40, am=(a0+a1)/2; G.quad(pu(am-.04,yb-6.4,15.62),pu(am+.04,yb-6.4,15.62),pu(am+.04,yb-1.6,15.62),pu(am-.04,yb-1.6,15.62),[.17,.13,.1]); G.quad(pu(am+.04,yb-6.4,15.62),pu(am-.04,yb-6.4,15.62),pu(am-.04,yb-1.6,15.62),pu(am+.04,yb-1.6,15.62),[.17,.13,.1]); }
  for(k=0;k<40;k++) spicchio(G,R0+.3,0,cy,0,k*2*PI/40,2*PI/40,0,thM,k%2?PIOMBO:PIOMBO2); G.tipo=0; G.cilindro(0,cy+R0-.4,0,.4,2.4,'#c9a95a',8,.6);
  /* la piazza: gente, case attorno, qualche bancarella */ var vest=['#c9b38f','#a05a3a','#6e8a6a','#8b6b8d','#d9d2c0','#6e6e78','#b59a6a','#3f6a8a'];
  var pp=[[-28,46,.2,'parla'],[-24,44,2.9,'parla'],[-18,52,.5,'fermo'],[-10,48,-.3,'passo1'],[-4,56,1.1,'fermo'],[2,50,2.2,'parla'],[8,46,-.8,'passo2'],[14,54,.3,'fermo'],[20,48,2.7,'parla'],[26,56,-1.2,'passo1'],[32,44,.9,'fermo'],[-34,58,1.9,'fermo'],[-14,60,-1.9,'passo2'],[-22,58,.8,'fermo'],[6,62,-.4,'passo1'],[16,64,2.3,'fermo'],[-6,66,1.5,'passo2'],[24,66,.2,'parla'],[36,58,-.7,'fermo'],[-40,50,.4,'passo1'],[-2,42,2.5,'parla'],[40,48,3.1,'fermo'],[11,40,-2.4,'passo1'],[-30,36,2.1,'fermo'],[30,38,-.5,'fermo']];
  pp.forEach(function(q,j){ PL.uomo(G,Object.assign({x:q[0],y:0,z:q[1],ry:q[2],posa:q[3],fine:12,alto:1.64+(j%4)*.06,veste:vest[j%8],calzoni:'#6b5a42',capelli:CAP2[j%5],barba:j%3===0?1:0,clavi:j%2===0},j%6===1?{lunga:1,donna:true,velo:'#e2d6b8',alto:1.6}:(j%9===4?{bimbo:true,alto:1.05}:{}))); });
  for(k=0;k<32;k++){ var ta=Rr()*6.28, ra=1.0, hx=Math.cos(ta)*(115+Rr()*70), hz=Math.sin(ta)*(100+Rr()*55); if(Math.hypot(hx/108,hz/98)<1) continue; var hh=7+Rr()*5, an=Rr()*3, w1=14+Rr()*8, d1=11+Rr()*5; G.tipo=2; G.scatola(hx,0,hz,w1,hh,d1,an,MURI[k%4]); G.tipo=4; G.tetto(hx,hh,hz,w1*1.05,d1*1.05,2.8,an,TEGOLE[k%6],null,.5); }
  G.tipo=0; var r=gira(esci(G,{cx:v?-2:-2,cz:v?8:10,w:v?98:128,el:24,y:v?24:21,D:800},{raggio:200,nb:.04,sole:[-.5,.74,.5],csole:[1.25,1.05,.84],ccielo:[.62,.7,.9],isole:1.15,icielo:1.0,amb:.3,espo:1.1,ombra:4096}),PI/4); r.L=v?810:1500; r.A=v?1080:1000; return r; }
Q.sofia=function(){ return sofiaFuori(false); }; Q.sofia_v=function(){ return sofiaFuori(true); };
/* ---- 3. il foro di Costantino con la colonna di porfido (Mese): foro ovale, colonna su base di marmo; la statua di Costantino-Helios (bronzo) con la corona a sette raggi ---- */
function foroCost(v){ var G=new S(), k, Rr=dado(51); G.tipo=3; G.scatola(0,-3,0,260,3,260,0,'#c9bf9f'); G.tipo=1; var a=78, b=55;
  /* lastricato ovale (schema) */ for(k=0;k<36;k++){ var t0=k*2*PI/36, t1=(k+1)*2*PI/36; G.tri([0,.05,0],[a*Math.cos(t0),.05,b*Math.sin(t0)],[a*Math.cos(t1),.05,b*Math.sin(t1)],k%2?'#e3d8bc':'#dccfae'); G.tri([a*Math.cos(t1),.05,b*Math.sin(t1)],[a*Math.cos(t0),.05,b*Math.sin(t0)],[0,.05,0],k%2?'#e3d8bc':'#dccfae'); }
  /* portico: colonne e architrave attorno all'ovale */ for(k=0;k<44;k++){ var t=k*2*PI/44, x=(a+4)*Math.cos(t), z=(b+4)*Math.sin(t); G.cilindro(x,0,z,.55,8,'#e6dcc2',10,.46); G.cilindro(x,8,z,.78,.5,'#d4c8a8',8); } for(k=0;k<44;k++){ var t2=k*2*PI/44, t3=(k+1)*2*PI/44; var p0=[(a+4)*Math.cos(t2),8.5,(b+4)*Math.sin(t2)], p1=[(a+4)*Math.cos(t3),8.5,(b+4)*Math.sin(t3)]; bar(G,[p0[0],p0[2]],[p1[0],p1[2]],3,1.1,'#d8cba8',8.4,0); }
  /* il tetto del portico, a falda, e le case dietro */ G.tipo=4; for(k=0;k<44;k+=1){ var u0=k*2*PI/44, u1=(k+1)*2*PI/44; function pp(t,r,y){ return [(a+r)*Math.cos(t),y,(b+r)*Math.sin(t)]; } G.quad(pp(u0,4,9.6),pp(u1,4,9.6),pp(u1,12,8.6),pp(u0,12,8.6),k%2?'#b4694b':'#a85f45'); G.quad(pp(u0,12,8.6),pp(u1,12,8.6),pp(u1,4,9.6),pp(u0,4,9.6),'#a85f45'); } G.tipo=0;
  /* la colonna: base di marmo, otto tamburi di porfido, capitello e la statua di bronzo (schema: 37 m con la statua) */ G.tipo=1; G.scatola(0,.05,0,13,2.4,13,0,'#eee6d0'); G.scatola(0,2.4,0,10,2.4,10,0,'#eee6d0'); G.scatola(0,4.8,0,8,2.4,8,0,'#e6dcc2'); G.tipo=0; var y=7.2; for(k=0;k<8;k++){ G.cilindro(0,y,0,2.6,3.5,'#7d3d55',20,2.55); G.cilindro(0,y+3.5,0,2.75,.28,'#b9a56c',20,2.75); y+=3.78; } G.cilindro(0,y,0,3.6,1.2,'#d9c88a',18,3.0); G.cilindro(0,y+1.2,0,3,.6,'#d9c88a',18,3); y+=1.8;
  G.tipo=0; var P=new PL.Penna(G,new T.Matrix4(),14); P.arto(V(0,y,0),V(0,y+5.6,0),.9,.7,'#a67a37'); P.ell(V(0,y+6.3,0),[.55,.62,.55],'#b5883e'); P.arto(V(.2,y+5,0),V(2.8,y+7.2,0),.12,.1,'#8a6428'); P.arto(V(-.4,y+4.4,0),V(-1.5,y+2.4,0),.18,.15,'#a67a37'); for(k=0;k<7;k++){ var ra=(k-3)*.32; P.arto(V(0,y+6.8,0),V(Math.sin(ra)*.2,y+8.3,Math.cos(ra)*1.6*0+ra*1.2),.06,.03,'#d9b452'); }
  for(k=0;k<46;k++){ var ta=Rr()*2*PI, ra=1.5+Rr()*.7, hx=(a+22)*ra*Math.cos(ta)*.95+0, hz=(b+22)*ra*Math.sin(ta)*.95; if(Math.hypot(hx/(a+16),hz/(b+16))<1.15) continue; var hh=7+Rr()*5, an=Math.atan2(hz,hx)*-1+PI/2, w1=14+Rr()*8, d1=11+Rr()*5; G.tipo=2; G.scatola(hx,0,hz,w1,hh,d1,an,MURI[k%4]); G.tipo=4; G.tetto(hx,hh,hz,w1*1.05,d1*1.05,2.8,an,TEGOLE[k%6],null,.5); }
  G.tipo=0; /* la gente del foro: venditori, passanti, due cortei; schemi */ var vest=['#c9b38f','#a05a3a','#6e8a6a','#8b6b8d','#d9d2c0','#6e6e78','#b59a6a','#3f6a8a','#b3472f','#e3d9b4'];
  for(k=0;k<70;k++){ var t4=Rr()*2*PI, r4=.25+.7*Math.sqrt(Rr()), x4=a*.95*r4*Math.cos(t4), z4=b*.95*r4*Math.sin(t4); if(Math.hypot(x4,z4)<10) continue; var pose=['fermo','parla','passo1','passo2','fermo','porta'][k%6]; omino(G,x4,0,z4,Rr()*6.28,pose,{veste:vest[k%10],alto:1.62+Rr()*.2,fine:9,calzoni:k%3?'#8a7a5a':'#9a8a6a'}); }
  /* banchi con tende (schema) */ for(k=0;k<7;k++){ var tx=-60+k*20, tz=36+(k%2)*6; G.tipo=6; G.scatola(tx,0,tz,3.2,1.1,1.6,0,'#8b6232'); G.tipo=4; G.tetto(tx,2.4,tz,4,2.6,.7,0,['#a8503a','#c9b27a','#6e8a6a'][k%3],null,.2); G.tipo=0; }
  var r=esci(G,{cx:0,cz:v?-4:0,w:v?100:150,el:27,y:v?17:14,D:900},{raggio:140,nb:.04,sole:[-.55,.6,.58],csole:[1.25,1.02,.8],isole:1.2,icielo:.95,amb:.24,espo:1.05,ombra:4096}); r.L=v?810:1500; r.A=v?1080:1000; return r; }
Q.foro=function(){ return foroCost(false); }; Q.foro_v=function(){ return foroCost(true); };
/* ---- fiamme e fumo ---- */
function fiamma(G,x,y,z,k,fumo){ if(PL.det){ PL.FUOCHI=PL.FUOCHI||[]; if(fumo) PL.FUOCHI.push(['s',x,y+3*k,z,k*fumo*2.6]); PL.FUOCHI.push(['f',x,y,z,5.2*k]); return; } var tp=G.tipo; G.tipo=0; [['#ff8a1c',1,.55,[3,1.5,.35]],['#ffd04a',.7,.38,[3,2.5,.8]],['#ff6a14',.5,.7,[2.6,1,.2]]].forEach(function(q,i){ G.cilindro(x+(i-1)*.5*k,y,z+(i%2?.3:-.3)*k,.9*k*q[2],5.5*k*q[1]+i*.6*k,q[3],7,.05*k); });
  if(fumo){ var n=fumo, yy=y+5*k; for(var j=0;j<n;j++){ var r=(1.2+j*.7)*k, g=.5-.22*j/n; G.cilindro(x+j*1.6*k,yy,z-j*.3*k,r,5*k,[g,g*.98,g*.95],9,r*1.25); yy+=4.6*k; } } G.tipo=tp; }
/* ---- 7. Nika: l'ippodromo dall'alto, la folla nelle gradinate (blu e verdi), il fuoco dietro; due gruppi di soldati entrano (Procopio, Guerre I 24, senza sangue) ---- */
function nika(v){ var G=new S(), R=dado(61), r=62, half=95, X1=110, k, t;
  G.tipo=3; G.scatola(0,-3,0,420,3,320,0,'#b9ab84'); G.tipo=0; var sab='#dcc9a0'; piano(G,-half,X1,-r+2,r-2,.15,sab); for(k=0;k<24;k++){ var a0=PI/2+k*PI/24, a1=a0+PI/24; G.tri([-half,.15,0],[-half+(r-2)*Math.cos(a0),.15,(r-2)*Math.sin(a0)],[-half+(r-2)*Math.cos(a1),.15,(r-2)*Math.sin(a1)],sab); G.tri([-half+(r-2)*Math.cos(a1),.15,(r-2)*Math.sin(a1)],[-half+(r-2)*Math.cos(a0),.15,(r-2)*Math.sin(a0)],[-half,.15,0],sab); }
  function bordo(t2,f){ var ro=r+3+t2*7; f([-half,ro,0]); }
  /* gradinate a gradoni e folla: una fila di pezzi colorati per gradone */ var BL='#2f5fb0', VE='#3f9a56', NE=['#d9d2c0','#c9b38f','#a05a3a','#8b6b8d','#6e6e78'];
  function gradone(P0,P1,ro,t2,sidecol){ var h=4+t2*5.6; bar(G,P0,P1,7,h,'#dccfae',0,0); var L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]), n=Math.floor(L/1.15), dx=(P1[0]-P0[0])/L, dz=(P1[1]-P0[1])/L; G.tipo=0; for(var q=0;q<n;q++){ var x=P0[0]+dx*q*1.15+dx*.3, z=P0[1]+dz*q*1.15+dz*.3, col=sidecol||(R()<.5?BL:VE); if(R()<.12) col=NE[(R()*5)|0]; G.scatola(x,h,z,.75,1.5+R()*.3,.6,0,col); G.scatola(x,h+1.5,z,.55,.35,.55,0,'#c9976b'); } }
  for(t=0;t<4;t++){ var ro=r+4+t*7; gradone([-half,-ro-3.5],[X1,-ro-3.5],ro,t,VE); gradone([X1,ro+3.5],[-half,ro+3.5],ro,t,BL);
    for(k=0;k<24;k++){ var b0=PI/2+k*PI/24, b1=b0+PI/24, rr=ro+3.5; gradone([-half+rr*Math.cos(b0),rr*Math.sin(b0)],[-half+rr*Math.cos(b1),rr*Math.sin(b1)],ro,t,k<12?BL:VE); } }
  gradone([X1+9,-r-12],[X1+9,r+12],r,0,NE[1]);
  /* la spina con l'obelisco di Teodosio, la colonna serpentina */ G.tipo=1; bar(G,[-70,0],[95,0],6,3.2,'#c9b890',0,0); G.cilindro(0,3.2,0,2.6,28,'#d9a79a',6,1.4); G.cilindro(-45,3.2,0,1.6,9,'#a98a4c',8,.9); G.cilindro(40,3.2,0,1.2,6,'#d9c08a',8,.8);
  /* il fuoco, dietro, a nord: un edificio in fiamme e il fumo */ G.tipo=2; G.scatola(30,0,-r-52,70,22,26,0,'#c9b48c'); fiamma(G,10,22,-r-52,2.6,7); fiamma(G,34,22,-r-52,3,9); fiamma(G,56,22,-r-50,2.2,6); fiamma(G,22,0,-r-38,1.5,0); G.tipo=0;
  for(k=0;k<14;k++){ var hx=-140+k*30+R()*8, hz=-r-48-R()*30; if(hx>-10&&hx<70) continue; G.tipo=2; G.scatola(hx,0,hz,18,9+R()*5,14,0,MURI[k%4]); G.tipo=4; G.tetto(hx,10,hz,19,15,3,0,TEGOLE[k%6],null,.5); G.tipo=0; }
  /* la folla radunata al centro dell'arena, i soldati da due porte: schemi */ var vest=['#c9b38f','#a05a3a','#6e8a6a','#8b6b8d','#d9d2c0','#6e6e78','#b59a6a'];
  for(k=0;k<90;k++){ var ax=-8+(R()-.5)*80, az=(R()-.5)*46; if(Math.abs(az)<4&&ax>-72) continue; omino(G,ax,.15,az,R()*6.28,['fermo','parla','corre','fermo'][k%4],{veste:vest[k%7],alto:3.5,fine:8,calzoni:'#8a7a5a'}); }
  var RS={veste:'#a54a3a',elmo:true,scudo:{col:'#a54a3a',bordo:'#d9c79a',tondo:1,k:1.3},lancia:true,alto:3.6,fine:8};
  for(k=0;k<22;k++){ omino(G,-half+22+((k%11)*3.4),.15,-14+Math.floor(k/11)*3.5+(k%3),0,'lancia',Object.assign({},RS,{veste:'#c9402f'})); }
  for(k=0;k<22;k++){ omino(G,X1-22-((k%11)*3.4),.15,18+Math.floor(k/11)*3.5+(k%3),PI,'lancia',Object.assign({},RS,{veste:'#8a3a30'})); }
  var r2=esci(G,{cx:-8,cz:v?8:11,w:v?112:150,el:36,y:12,D:1500},{raggio:200,nb:.05,sole:[-.5,.7,.5],csole:[1.2,1.0,.78],isole:1.15,icielo:.95,amb:.26,espo:1.06,ombra:4096,fuochi:[{x:30,y:30,z:-r-50,col:'#ff9a3c',f:6,d:90}]}); r2.L=v?810:1500; r2.A=v?1080:1000; return r2; }
/* ---- 9. la peste del 542: una via vuota di Sycae; sullo sfondo le torri della cinta scoperchiate (Procopio, Guerre II 23). Sobria: niente corpi ---- */
function peste(v){ var G=new S(), R=dado(71), k, P=new PL.Penna(G,new T.Matrix4(),10);
  G.tipo=3; G.scatola(0,-3,-20,160,3,220,0,'#a89a74'); G.tipo=1; G.scatola(0,.02,-20,8,.12,200,0,'#bfb293'); G.tipo=3; G.scatola(0,.04,-20,8.4,.02,200,0,'#a99c7b');
  /* due file di case: a sinistra le facciate (porte chiuse con la croce di calce? no: solo porte e imposte chiuse), a destra i fianchi e i tetti */
  for(k=0;k<4;k++){ var z=-8-k*9.2, w=9, hh=8.5+R()*3.4; var cc=MURI[k%4];
    G.tipo=2; G.scatola(-4-w/2,0,z,w,hh,8.4,0,cc); G.tipo=4; G.tetto(-4-w/2,hh,z,w*1.04,9,2.6,PI/2,TEGOLE[(k*5)%6],null,.5);
    G.tipo=6; G.scatola(-3.96,0,z,.12,2.7,1.5,0,'#4a2f1c'); G.scatola(-3.96,5.2,z-2.6,.1,1.9,1.1,0,'#5a3b24'); G.scatola(-3.96,5.2,z+2.6,.1,1.9,1.1,0,'#5a3b24'); G.scatola(-3.97,hh-1.6,z,.1,1.4,2.6,0,'#5a3b24'); G.tipo=0;
    var hh2=8+R()*4; G.tipo=2; G.scatola(4+w/2,0,z,w,hh2,8.4,0,MURI[(k+2)%4]); G.tipo=4; G.tetto(4+w/2,hh2,z,w*1.04,9,2.6,PI/2,TEGOLE[(k*3+1)%6],null,.5); G.tipo=0; }
  /* la torre della cinta, scoperchiata, in fondo alla via: senza tetto, con le travi bruciate */ G.tipo=2; G.scatola(0,0,-42,20,11.5,12,0,'#d4bf96'); G.tipo=1; G.scatola(0,11.5,-42,21,.9,13,0,'#c9b48c'); for(var q=-8;q<=8;q+=4){ G.tipo=6; G.scatola(q,12.4,-42,.6,.6,11,0,'#5a3b24'); } G.tipo=2; G.scatola(-24,0,-42,28,9,4,0,'#d4bf96'); G.scatola(24,0,-42,28,9,4,0,'#d4bf96'); G.tipo=0; G.scatola(0,0,-35.9,5,4.2,.2,0,'#4a2f1c');
  /* in primo piano: barella coperta con due portatori, carro con telo, un uomo sull'uscio */ omino(G,-1,0,-1.2,0,'porta',{veste:'#8a7a5a',alto:1.78,fine:13}); omino(G,-1,0,3,0,'porta',{veste:'#7a6a50',alto:1.78,fine:13}); G.tipo=0; G.scatola(-1,1.0,.9,.9,.18,3.6,0,'#7d5935'); G.scatola(-1,1.18,.9,.8,.35,3.1,0,'#e9e1cc');
  G.tipo=6; G.scatola(2.1,1.0,-9,2.2,.3,5,0,'#7d5935'); [-2,2].forEach(function(dz){ P.disco(V(2.1,.8,-9+dz*.9),V(1,0,0),.8,.9,'#5a3b24',.12); P.disco(V(2.1,.8,-9+dz*.9),V(1,0,0),.8,.9,'#5a3b24',.12); }); G.tipo=0; G.scatola(2.1,1.3,-9,1.9,1.1,4.4,0,'#d9d2c0'); omino(G,2.1,0,-6.4,PI,'passo1',{veste:'#6e6e78',alto:1.75,fine:13});
  omino(G,-5.2,0,-16,PI/2*-1,'fermo',{veste:'#a05a3a',alto:1.75,fine:13}); omino(G,3.4,0,-30,0,'fermo',{veste:'#6a5a44',alto:1.75,fine:11});
  G.tipo=0; var r=gira(esci(G,{cx:0,cz:v?-12:-13,w:v?30:40,el:11,y:v?6:5.5,D:400},{raggio:110,nb:.03,sole:[-.45,.6,.6],csole:[1.05,.98,.9],ccielo:[.62,.68,.78],isole:.9,icielo:1.0,amb:.32,espo:1.0,ombra:4096}),-.5); r.L=v?810:1500; r.A=v?1080:1000; return r; }
/* ---- 11. 717-718: la catena sul Corno d'Oro, navi arabe che bruciano, neve sul campo (Teofane per Wikipedia: venti navi pesanti con duemila marinai, fuoco greco; catena fra la città e Galata) ---- */
function fuocoGreco(v){ var G=new S(), R=dado(81), k; G.tipo=0; var mareC=['#6aa6a8','#2a6882'];
  PL.mare(G,{x0:-260,x1:260,z0:-150,z1:62,p:3,a:mareC[1],b:mareC[0],k:.8,rada:true});
  G.tipo=3; G.scatola(0,-4,-205,540,4.2,110,0,'#eef1f2'); G.scatola(0,-4,98,540,4.2,64,0,'#eef1f2');      // rive innevate: nord (campo arabo) e sud (la città)
  /* le mura sul mare con le torri e la neve sui merli */ G.tipo=2; G.scatola(0,0,70,540,10,5,0,'#d8c59f'); G.tipo=0; G.scatola(0,10,70,540,.6,5.4,0,'#f3f5f5'); for(k=-5;k<=5;k++){ G.tipo=2; G.scatola(k*46,0,66,9,15,9,0,'#d4bf96'); G.tipo=0; G.scatola(k*46,15,66,10,.7,10,0,'#f3f5f5'); }
  for(k=0;k<26;k++){ var hx=-250+k*20+R()*8; G.tipo=2; G.scatola(hx,0,92+R()*14,12,7,10,0,MURI[k%4]); G.tipo=0; G.scatola(hx,7,95,12.6,.4,10.4,0,'#f3f5f5'); G.tipo=4; G.tetto(hx,7.4,95,13,10.6,2.2,0,'#e5e9ea',null,.4); }
  /* la catena: botti e corde fra la torre a sinistra e la riva di Galata a destra */ G.tipo=6; var cz=-30; for(k=-30;k<=30;k++){ G.cilindro(k*8.5-0,0,cz+Math.sin(k*.4)*1.2,1.1,1.6,'#7d5935',8,1.0); } G.tipo=0; G.scatola(0,.9,cz,520,.35,.4,0,'#3d3a36');
  G.tipo=2; G.scatola(-262,0,cz,10,22,10,0,'#d4bf96'); G.scatola(262,0,cz,10,18,10,0,'#d4bf96');
  /* tende arabe sul campo, con la neve sui tetti */ for(k=0;k<34;k++){ var tx=-250+R()*500, tz=-170-R()*70, tt=(k%2); G.tipo=0; G.tetto(tx,0,tz,9,7,3.5,0,tt?'#e9ecec':'#cfd3d2',null,.2); G.scatola(tx,0,tz,9,.2,7,0,'#dfe3e3'); } for(k=0;k<9;k++){ fiamma(G,-220+k*55,0,-190,.5,0); }
  /* le navi: arabe (verdi) in fiamme, i brulotti bizantini che le raggiungono */ var VA={scafo:'#3f4a3a',fascia:'#c9a34e',vela:'#e2913f',drappo:'#d9701f',tenda:'#5a7a3a',bordo:'#2b3326',poppa:'#33402e'}, BZ={scafo:'#7d3a28',fascia:'#e3b85a',vela:'#f6ecd6',segno:'#b5281f',drappo:'#c22f24',tenda:'#c23a2c',bordo:'#54251a'};
  var NA=[[-130,-78,.3,1],[-70,-95,-.2,1],[-10,-80,.4,0],[60,-100,-.3,1],[120,-85,.2,0],[-170,-110,.1,0],[160,-118,-.1,0],[20,-120,.2,0]];
  NA.forEach(function(q){ PL.galea(G,{x:q[0],z:q[1],y:.2,ry:q[2]+PI+PI,k:1.7,fine:6,col:VA,remi:'su',gonfia:1.2,casotto:false}); if(q[3]){ fiamma(G,q[0]+(R()-.5)*8,6,q[1],1.7,6); fiamma(G,q[0]+8,4,q[1]+1,1.2,0); } });
  [[-118,-20,.1],[-30,-18,-.05],[44,-22,.1],[112,-16,0]].forEach(function(q){ PL.galea(G,{x:q[0],z:q[1],y:.2,ry:q[2],k:1.7,fine:6,col:BZ,remi:false,vela:false,casotto:true}); var sx=q[0]+14; var Pn=new PL.Penna(G,new T.Matrix4(),6); Pn.arto(V(q[0]+10,2.2,q[1]),V(sx+4,2.8,q[1]-2),.35,.2,'#7a6a52',1); fiamma(G,sx+6,2.8,q[1]-2.4,.9,0); });
  var r=esci(G,{cx:0,cz:-40,w:v?210:300,el:30,y:4,D:1500},{raggio:300,nb:.05,sole:[-.55,.55,.5],csole:[1.0,.96,.92],ccielo:[.66,.74,.9],isole:1.0,icielo:1.1,amb:.32,espo:1.08,ombra:4096,fuochi:[{x:-130,y:8,z:-78,col:'#ff9a3c',f:5,d:70},{x:60,y:8,z:-100,col:'#ff9a3c',f:5,d:70}]}); r.L=v?810:1500; r.A=v?1080:1000; return r; }
Q.nika=function(){ return nika(false); }; Q.nika_v=function(){ return nika(true); };
Q.peste=function(){ return peste(false); }; Q.peste_v=function(){ return peste(true); };
Q.fuoco=function(){ return fuocoGreco(false); }; Q.fuoco_v=function(){ return fuocoGreco(true); };
/* ---- 10. l'assedio del 626: gli Avari a terra davanti alle mura, i Persiani a Calcedonia, la flotta nel Bosforo e nel Corno d'Oro. Segnaposti ingranditi di ordine di battaglia schematico ---- */
function accampamento(G,c,n,spr,col,flag){ var R=dado(Math.abs(c[0]|0)+3); for(var k=0;k<n;k++){ var x=c[0]+(R()-.5)*spr[0], z=c[1]+(R()-.5)*spr[1]; if(PLC.d(x,z)<60) continue; var y=Y(x,z); G.tipo=0; G.scatola(x,y,z,76,1,62,0,'#7a6a50'); G.tetto(x,y,z,74,60,30,R()*.3,col,null,.3); }
  var y0=Y(c[0],c[1]); G.cilindro(c[0],y0,c[1],4,170,'#6b4a2a',6); G.scatola(c[0]+42,y0+125,c[1],80,45,3,0,flag); }
function navi(G,pts,col){ pts.forEach(function(p){ G.tipo=6; G.scatola(p[0],.3,p[1],88,12,28,p[2]||0,col); G.scatola(p[0],12,p[1],5,56,5,p[2]||0,'#5a3b24'); G.tipo=0; G.scatola(p[0]+2,18,p[1],40,46,2,(p[2]||0)+1.57,'#f1e9d4'); }); }
function assedio626(G){ var k; for(k=0;k<9;k++){ var z=-2300+k*430, x=muroX(z)-520+(k%2)*160; accampamento(G,[x,z],7,[330,300],'#8a5a3a','#b5281f'); }
  var pc=LL(40.9855,29.028), pu=LL(41.0045,29.022); accampamento(G,pc,9,[420,380],'#2f8484','#1f5a8a'); accampamento(G,pu,6,[300,240],'#2f8484','#1f5a8a');
  navi(G,[LL(41.0155,28.9885),LL(41.0210,28.9945),LL(41.0120,29.0000),LL(41.0270,28.9990),LL(41.0310,28.9920),LL(41.0060,28.9960)].map(function(p,i){ return [p[0],p[1],.4+i*.3]; }),'#6b4a2c');
  var sl=[]; for(k=0;k<26;k++){ var t=k/26, q=LL(41.0285+t*.0035,28.9760-t*.0170+(((k*37)%11)-5)*.0005); if(PLC.d(q[0],q[1])<-55) sl.push([q[0],q[1],.3+t]); } navi(G,sl,'#4a3a2a'); }
Q.f626=function(){ window.KSOFIA=5; return citta({grande:true,vista:VG(-650,150,8800),anno:626,fuori:true,dens:dV(.9,.45),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:2,irene:true,cisterne:true,apostoli:true,barche:12,alberi:60,mare:true,seme:6,acq:false,extra:assedio626,luce:{sole:[-.5,.6,.62]}}); };
/* ---- vedute nuove del 23 dicembre: plastico di città, camera vicina ---- */
function cantieri330(G){ var R=dado(33), ps=[P_COST,P_TEO,P_BUE,P_ARC,P_IPPO,LL(41.0058,28.9780),[-60,-20],[-240,-80],LL(41.0118,28.9640),LL(41.0075,28.9520)];
  ps.forEach(function(p,i){ var y=Y(p[0],p[1]), k;
    G.tipo=6; for(k=0;k<4;k++){ G.cilindro(p[0]+(k%2?22:-22),y,p[1]+(k<2?-16:16),1.2,34,'#6b4a2c',6); } G.scatola(p[0],y+30,p[1],52,1.6,38,0,'#7a5634'); G.scatola(p[0],y+14,p[1],52,1.2,38,0,'#7a5634'); G.tipo=0;
    G.tipo=1; for(k=0;k<9;k++) G.scatola(p[0]+(R()-.5)*90,y,p[1]+30+R()*36,12+R()*8,5+R()*4,9+R()*5,R()*3,G.tono('#e2d6b8',.1)); G.tipo=0;
    G.tipo=6; G.cilindro(p[0]+34,y,p[1]-4,1.4,70,'#5a3a20',6); G.scatola(p[0]+34,y+68,p[1]-4,2,2,64,0,'#5a3a20'); G.scatola(p[0]+34,y+60,p[1]+22,3,8,3,0,'#c9b48a'); G.tipo=0; }); }
var VG=function(cx,cz,w){ return {cx:cx,cz:cz,w:w,el:40,y:0,D:7000}; };
Q.f324=function(){ window.KSOFIA=5; return citta({grande:true,anno:324,mese:0,dens:dBis,x0:-800,x1:900,z0:-1400,z1:500,ippo:true,passo:80,casa:26,verde:'#a8ad6b',barche:26,seme:3,vista:VG(60,-260,2100),luce:{sole:[-.5,.5,.6]}}); };
Q.f330=function(){ window.KSOFIA=5; return citta({grande:true,anno:330,dens:dCost,x0:-2700,x1:800,z0:-2400,z1:1100,ippo:true,palazzo:true,fori:1,muroCost:true,mese:5,barche:40,alberi:60,seme:4,extra:cantieri330,vista:VG(-800,-250,3400),luce:{sole:[-.5,.5,.6]}}); };
Q.f450=function(){ window.KSOFIA=5; return citta({grande:true,fuori:true,anno:450,dens:dV(.97,.5),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:1,acq:true,barche:90,alberi:90,mare:true,seme:6,vista:VG(-2200,-250,5400),luce:{sole:[-.5,.5,.6]}}); };
Q.f537=function(){ window.KSOFIA=5; return citta({grande:true,fuori:true,anno:537,dens:dV(.97,.5),mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:2,irene:true,acq:true,cisterne:true,apostoli:true,barche:90,alberi:90,mare:true,seme:6,vista:VG(-1500,-250,4600),luce:{sole:[-.5,.5,.6]}}); };
Q.f750=function(){ window.KSOFIA=5; return citta({grande:true,fuori:true,anno:750,dens:dSvuota,campi:dCampiVuoti,mura:'teodosio',fori:4,ippo:true,palazzo:true,sofia:2,irene:true,acq:true,cisterne:true,apostoli:true,barche:14,alberi:260,mare:true,seme:7,secco:.35,vista:VG(-2200,-250,5400),luce:{sole:[-.5,.5,.6]}}); };

/* ---- extra delle vedute ---- */
function sfera(G,x,y,z,r,col){ G.geo(new T.SphereGeometry(1,10,7),new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeScale(r,r*.8,r)),col); }
function rogo(G,x,y,z,r,fumo){ if(PL.det){ PL.FUOCHI=PL.FUOCHI||[]; PL.FUOCHI.push(['s',x,y+r*.8,z,r*4.6]); PL.FUOCHI.push(['f',x,y,z,r*1.7]); return; } var tp=G.tipo; G.tipo=0; [['#ff7a14',1.25,2.2,[3.6,1.3,.25],0,0],['#ffb62e',.8,1.8,[3.8,2.6,.6],.6,.45],['#ff5a0c',.75,1.5,[3.2,.9,.12],-.6,-.4]].forEach(function(q){ G.cilindro(x+q[4]*r,y,z+q[5]*r,r*q[1],r*q[2],q[3],9,r*q[1]*.08); });
  var n=fumo||4, j; for(j=0;j<n;j++){ var t=j/n, g=.11+.12*t; sfera(G,x+r*(1.3+j*1.1),y+r*(1.7+j*.55),z-r*(.5+j*.4),r*(.65+j*.35),[g*1.05,g*.95,g*.85]); } G.tipo=tp; }
function fuochi532(G){ var pp=[[30,-5,46,5],[-90,60,30,4],[-20,-120,32,4],[120,90,28,4],[-150,-40,24,3],[60,-150,24,3]]; pp.forEach(function(q){ rogo(G,q[0],Y(q[0],q[1])+14,q[1],q[2],q[3]); });
  var ci=P_IPPO; rogo(G,ci[0]+70,Y(ci[0],ci[1])+14,ci[1]-40,28,4); rogo(G,ci[0]-90,Y(ci[0],ci[1])+14,ci[1]+50,24,3); }
function crolli447(G){ var R=dado(47), k; [[250,650],[900,1250],[1500,1950],[2300,2750],[3000,3400],[3700,4100],[4400,4700],[5000,5400]].forEach(function(r){ sulpoli(MURA,function(p,d,s){ if(s<r[0]||s>r[1]) return; G.tipo=1; for(var i=0;i<3;i++) G.scatola(p[0]+(R()-.5)*40,Y(p[0],p[1])-1,p[1]+(R()-.5)*40,40+R()*30,12+R()*10,32+R()*20,R()*3,['#a47c58','#946e4c','#b8946c'][i]); },30); }); G.tipo=0; }
function catena717(G,navi_){ var a=LL(41.0158,28.9775), b=LL(41.0252,28.9745), n=26, k; G.tipo=6; for(k=0;k<=n;k++){ var t=k/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; G.scatola(x,.2,z,28,9,28,0,'#5a3a20'); } G.tipo=0; }
var MARE_V=[[340,520],[640,360],[500,420],[460,480],[600,400],[560,460],[520,380],[600,460],[600,300],[520,460],[380,500],[420,500],[560,360],[640,440],[500,500],[440,440],[540,420],[540,500]];      // punti di mare nel riquadro della veduta (cdb/p4.mjs)
function navi717(G,fiamme){ var pp=MARE_V.map(function(q,i){ return [q[0],q[1],1.5+(i%3)*.25]; }); navi(G,pp,'#6b4a2c'); if(fiamme) pp.slice(0,11).forEach(function(q){ rogo(G,q[0],10,q[1],11,3); }); }
function flotta626(G){ navi(G,MARE_V.slice(3,15).map(function(q,i){ return [q[0],q[1],1.1+(i%3)*.2]; }),'#8a5a3a'); }
function peste542(G){ var R=dado(42), k; G.tipo=3; for(k=0;k<16;k++){ var t=k/16, x=muroX(-2000+t*4200)-120-R()*150, z=-2000+t*4200+(R()-.5)*60; if(PLC.d(x,z)<60) continue; var y=Y(x,z)+.6, w=34+R()*20, p=16+R()*14; G.quad([x-w/2,y,z-p/2],[x-w/2,y,z+p/2],[x+w/2,y,z+p/2],[x+w/2,y,z-p/2],'#5b4a34'); G.quad([x+w/2,y,z-p/2],[x+w/2,y,z+p/2],[x-w/2,y,z+p/2],[x-w/2,y,z-p/2],'#5b4a34'); }
  [[-760,-1960],[-520,-1790],[-330,-1860],[-640,-2080]].forEach(function(q){ torre(G,q[0],q[1],0,24,52,'#cdbb94',null); G.tipo=0; G.scatola(q[0],Y(q[0],q[1])+50,q[1],24,2,24,0,'#4a3a2a'); }); G.tipo=0; }
function accampamentiNeve(G){ var k; for(k=0;k<7;k++){ var z=-2300+k*430, x=muroX(z)-480+(k%2)*140; accampamento(G,[x,z],6,[330,300],'#f0f2f4','#2f7a4a'); } }
/* ================= LA VEDUTA FISSA (23 dicembre 2026, sera): una camera sola per tutti i quadri ================= */
var VC={cx:-190,cz:-30,w:1600,el:37,y:0,D:6000}, LUCEC={sole:[-.5,.5,.6]};
var VCV={cx:-290,cz:0,w:1080,el:38,y:0,D:6000};      /* 30 dicembre 2026: un po' piu' larga, perche' ci stia anche il foro di Costantino */
function veduta(S,v){ window.KSOFIA=3.6; var ex=window.VCAM_X; if(ex) VC=ex; var r=citta(Object.assign({grande:true,vista:v?VCV:VC,luce:LUCEC,seme:6,ippo:true},S)); if(v){ r.L=810; r.A=1080; } return r; }
var CORE={fine:true,x0:-1500,x1:1300,z0:-1200,z1:1100,mare:true,palazzo:true,ippo:true,barche:30,alberi:50};
var STATO={
  g324:{anno:324,mese:0,dens:dBis,verde:'#a8ad6b'},
  g330:{anno:330,dens:dCost,fori:1,muroCost:true,mese:5,extra:cantieri330},
  g450:{anno:450,dens:dV(.97,.5),fori:4,sofia:1},
  g532:{anno:532,dens:dV(.97,.5),fori:4,sofia:1,extra:fuochi532},
  g537:{anno:537,dens:dV(.97,.5),fori:4,sofia:2,irene:true,cisterne:true,apostoli:true},
  g626:{anno:626,dens:dV(.9,.45),fori:4,sofia:2,irene:true,cisterne:true,apostoli:true,barche:12,extra:flotta626},
  g717a:{anno:717,dens:dSvuota,campi:dCampiVuoti,fori:4,sofia:2,irene:true,cisterne:true,apostoli:true,barche:0,alberi:120,secco:.2,extra:function(G){ navi717(G,true); }},
  g717b:{anno:717,neve:true,dens:dSvuota,campi:dCampiVuoti,fori:4,sofia:2,irene:true,cisterne:true,apostoli:true,barche:0,alberi:120,secco:.2,extra:function(G){ navi717(G,false); }},
  g750:{anno:750,dens:dSvuota,campi:dCampiVuoti,fori:4,sofia:2,irene:true,cisterne:true,apostoli:true,barche:14,alberi:200,secco:.35}
};
Object.keys(STATO).forEach(function(k){ STATO[k]=Object.assign({},CORE,STATO[k]); });
Object.keys(STATO).forEach(function(k){ Q[k]=function(){ return veduta(STATO[k]); }; Q[k+'_v']=function(){ return veduta(STATO[k],true); }; });
PL.opere.costantinopoli={quadri:Q};
PL.kos={LL:LL,vtx:vtx,mix:mix,lin:lin,scala:scala,cl:cl,sulpoli:sulpoli,spicchio:spicchio,arcoForo:arcoForo,AZ:AZ,P:{MILION:P_MILION,COST:P_COST,TEO:P_TEO,IPPO:P_IPPO,SERP:P_SERP,OBEL:P_OBEL,IRENE:P_IRENE,BUC:P_BUC},ASSE:ASSE_IPPO,TEGOLE:TEGOLE,CAP2:CAP2,sofiaFuori:sofiaFuori};
})();
