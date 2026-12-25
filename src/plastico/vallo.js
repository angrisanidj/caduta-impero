/* IL VALLO DI ADRIANO E LA SALA DI BIRDOSWALD, tavole del plastico per «Artù» (25 dicembre 2026). Misure in metri, ripresa in prospettiva (vista.da, vista.a, vista.fov).
   Fonti lette: Wikipedia «Hadrian's Wall», «Milecastle», «Milecastle 39», «Turret (Hadrian's Wall)» (muro largo 2,3-2,9 m e per Beda alto 12 piedi; fortino con porta a nord e a sud, 20-30 soldati in due file di alloggi, mura alte 5-6 m;
   il 39 ha l'asse lungo da nord a sud, forno di pietra nell'angolo sud-est, abitato fino alla fine del IV secolo; le torrette del tratto centrale abbandonate e demolite fra fine II e III secolo). Fotografia guardata: «Milecastle 39 on Hadrian's Wall» (pubblico dominio),
   da ovest verso est: il muro che scende nella sella e risale sulle rupi, il lago a nord. T. Wilmott, Birdoswald, 1997, pp. 214, 223-224 e fig. 154 (sala 23 x 8,6 m: cinque coppie di appoggi a 1, 4, 13, 19 e 22 m circa, travi curve, muri di zolle, tetto di paglia: ipotesi dello scavatore).
   Schemi nostri, detti in pagina: merli, torre sulla porta, tetti, uomini, animali, focolare e arredi. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, C=THREE.Color, M0=function(){ return new THREE.Matrix4(); }, Q={};
function mix(a,b,t){ return '#'+new C(a).lerp(new C(b),Math.max(0,Math.min(1,t))).getHexString(); }
var RT=PL.dado(77); function tn(c,a){ return mix(c,RT()<.5?'#3a3226':'#fff4dc',RT()*a*1.6); }
function lisc(a,b,x){ var t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); }
function h2(i,j){ var s=Math.sin(i*127.1+j*311.7)*43758.5453; return s-Math.floor(s); }
function rum(x,z){ var i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j; u=u*u*(3-2*u); v=v*v*(3-2*v); return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v; }
function fbm(x,z){ return rum(x,z)*.5+rum(x*2.1+7,z*2.1+3)*.28+rum(x*4.3+1,z*4.3+9)*.14+rum(x*8.7+5,z*8.7+2)*.08; }
/* RIFATTO il 25 dicembre 2026 (l'utente: «La parte del Vallo si può ancora migliorare»): il terreno e il tracciato sono quelli veri del fortino 39, Castle Nick (quote di Terrain Tiles, muro e lago di OpenStreetMap, in vallo-suolo.js),
   visti dalla spalla a ovest come nella fotografia guardata. Le rupi a nord sono ravvivate: le quote pubbliche arrotondano le pareti. */
var VS=window.VALLO_SUOLO;
function griglia(g,x,d){ var i=(d-g.d0)/g.p, j=(x-g.x0)/g.p; i=Math.max(0,Math.min(g.nd-1.001,i)); j=Math.max(0,Math.min(g.nx-1.001,j)); var a=Math.floor(i),b=Math.floor(j),u=i-a,v=j-b,k=a*g.nx+b,q=g.q; return ((q[k]*(1-v)+q[k+1]*v)*(1-u)+(q[k+g.nx]*(1-v)+q[k+g.nx+1]*v)*u)/10; }
function quota(x,d){ var a=VS.vic, m=Math.min(d-a.d0,a.d0+a.p*(a.nd-1)-d,x-a.x0,a.x0+a.p*(a.nx-1)-x), f=lisc(0,60,m); return f>=1?griglia(a,x,d):f<=0?griglia(VS.lon,x,d):griglia(a,x,d)*f+griglia(VS.lon,x,d)*(1-f); }
function asse(d){ var L=VS.muro,i=1; while(i<L.length-1&&L[i][0]<d) i++; var a=L[Math.max(0,i-2)],b=L[i-1],c=L[i],e=L[Math.min(L.length-1,i+1)],t=Math.max(0,Math.min(1,(d-b[0])/(c[0]-b[0]))), m1=(c[1]-a[1])/(c[0]-a[0])*(c[0]-b[0]), m2=(e[1]-b[1])/(e[0]-b[0])*(c[0]-b[0]), t2=t*t,t3=t2*t; return (2*t3-3*t2+1)*b[1]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*c[1]+(t3-t2)*m2; }
function linea(d){ var x=d>22&&d<48?0:d>12&&d<=22?asse(12)*(1-lisc(12,22,d)):d>=48&&d<60?asse(60)*lisc(48,60,d):asse(d), y=(quota(x,d-3)+quota(x,d)+quota(x,d+3))/3, f=lisc(14,25,d)*(1-lisc(45,56,d)); return [x,y*(1-f)-.1*f]; }
/* quota del terreno: x verso sud, d verso est */
function suolo(x,d){ var q=linea(d), s=x-q[0], y, ru=lisc(205,250,d)*(1-lisc(520,640,d)), f;
  if(s<-2.5&&s>-70&&ru>0){ var u=(-s-2.5)/67.5, w=lisc(.03,.34,u)*.55+u*.45; y=quota(q[0]-2.5-(w*ru+u*(1-ru))*67.5,d); } else y=quota(x,d);
  f=lisc(9,1.5,Math.abs(s)); y=y*(1-f)+(q[1]-(s<0?.25:.1))*f;      // la sede del muro
  f=lisc(-9,-1,x)*(1-lisc(22,34,x))*lisc(15,25,d)*(1-lisc(45,57,d)); y=y*(1-f)-.15*f;      // il piano del fortino
  return y+(fbm(x*.11,d*.11)-.5)*1.3*lisc(4,16,Math.abs(s))*(1-f)+(fbm(x*.45+3,d*.45)-.5)*.5*lisc(2.5,6,Math.abs(s))*(1-f); }
function castro(x,d){ return x>-3&&x<24&&d>24&&d<46; }
var HAZE='#c9d6d8';
function foschia(c,dist){ var f=1-Math.exp(-Math.pow(dist/1500,1.15)); return mix(c,HAZE,f*.92); }
function terra(G,cam){ var i,j,NZ=380,NX=360; G.tipo=3; var D=[],d=-14; for(i=0;i<=NZ;i++){ D.push(d); d+=.3*Math.pow(1.0195,i); }
  function P(i,j){ var d=D[i], u=j/NX*2-1, lar=30+(d+16)*.86, x=8+(u*.5+.5*u*u*u)*lar; return [x,suolo(x,d),-d]; }
  var R=[]; for(i=0;i<=NZ;i++){ R.push([]); for(j=0;j<=NX;j++) R[i].push(P(i,j)); }
  function col(p,q,r){ var x=p[0],d=-p[2],s=x-linea(d)[0],dist=Math.hypot(x-cam[0],p[2]-cam[2]), ux=q[0]-p[0], uy=q[1]-p[1], vz=r[2]-p[2], vy=r[1]-p[1], pend=Math.hypot(uy/(ux||1),vy/(vz||1)), a=fbm(x*.03,d*.03), b=fbm(x*.16+4,d*.16);
    var c=mix('#5f7a35','#87974a',a*1.25-.1); c=mix(c,'#a9a25c',lisc(.45,.74,b)*.5); c=mix(c,mix('#7a6350','#86794c',b),lisc(.54,.7,fbm(x*.02+9,d*.02+2))*.7*lisc(20,80,Math.abs(s)+d*.1)); c=mix(c,'#46592c',lisc(.58,.76,fbm(x*.33+2,d*.33+8))*.4*(1-lisc(60,200,d)));      // erba, erba secca, brughiera
    var ro=lisc(.72,1.15,pend+(b-.5)*.55)*(s<0?1:.75); c=mix(c,mix('#5f5c56','#aba596',Math.pow(rum(d*.5+x*.09,p[1]*.35+x*.2),1.1)),ro); if(ro>.3) c=mix(c,'#3f3d39',lisc(.62,.8,rum(d*.95,p[1]*.12))*.55*ro);      // rupe di dolerite a colonne: toni verticali
    if(s>14&&s<80&&d>52&&d<130) c=mix(c,mix('#7f7f68','#a29f86',b),lisc(.58,.68,fbm(x*.13+21,d*.2+4))*.55);      // affioramenti sul dosso a sud, come nella fotografia
    if(s>-1.6&&s<7&&d<900) c=mix(c,'#a89a68',.4*lisc(.35,.7,fbm(x*.4,d*.09))*(1-lisc(2.2,6,Math.abs(s-3.4))));      // il sentiero dietro il muro
    c=mix(c,'#33402a',.42*lisc(.47,.6,fbm(x*.0052+3.3,d*.0036+1.7))*lisc(60,170,dist));      // le ombre delle nuvole
    c=mix(c,'#26331c',.3); c=mix(c,'#1f2917',.5*(1-lisc(1.4,6,Math.abs(s)))*(1-lisc(300,900,d)));      // il prato più scuro del muro, e ancora di più al suo piede
    if(s>1&&x>1&&castro(x,d)) c=mix('#a2916c','#8f7d58',b);
    return foschia(c,dist); }
  for(i=0;i<NZ;i++) for(j=0;j<NX;j++){ var a=R[i][j],b=R[i][j+1],c=R[i+1][j+1],e=R[i+1][j]; G.quad(a,b,c,e,col(a,b,e)); }
  G.tipo=0; }
/* il lago sotto le rupi, a nord: il contorno vero di Crag Lough */
function lago(G,cam){ var y=VS.ql+1.1, p=VS.lago.slice(0,-1).map(function(q){ return new THREE.Vector2(q[1],-q[0]); }); G.tipo=0; THREE.ShapeUtils.triangulateShape(p,[]).forEach(function(t){ var a=p[t[0]],b=p[t[1]],c=p[t[2]]; if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>0){ var k=b; b=c; c=k; } G.tri([a.x,y,a.y],[b.x,y,b.y],[c.x,y,c.y],foschia('#6f97b4',Math.hypot(a.x,a.y))); }); }
/* il muro: tratti che seguono il terreno, facce di conci, cima piana col camminamento e merli a nord */
function muro(G,cam){ var d=-13.4, H=4.3, B=1.25, passo, prec=null, k=0; G.tipo=1;
  function sez(d){ var q=linea(d), e=linea(d+.5), a=Math.atan2(e[0]-q[0],.5); return {x:q[0],y:q[1],nx:Math.cos(a),nz:Math.sin(a),d:d}; }
  function pt(s,o,h){ return [s.x+s.nx*o,s.y+h,-s.d+s.nz*o]; }
  while(d<1300){ passo=d<130?1.4:d<320?3:d<700?6:16; if(d>25.2&&d<43.8){ prec=null; d=44; continue; } var s=sez(d), t=sez(Math.min(d+passo,d<25.3?25.3:1e9)), dist=Math.hypot(s.x-cam[0],-d-cam[2]), lon=lisc(108,125,d), c=foschia(tn(mix('#d3c7a8','#fff6dd',lon),.08),dist*.45), cs=foschia(tn(mix('#e2d8bd','#fffaea',lon),.06),dist*.45);      // pietra chiara, più chiara lontano, dove il muro volta le spalle al sole (l'utente: «Fai in modo che il Vallo sia più visibile rispetto allo sfondo»)
    G.quad(pt(s,B,-1.4),pt(t,B,-1.4),pt(t,B,H),pt(s,B,H),c); G.quad(pt(t,-B,-2.6),pt(s,-B,-2.6),pt(s,-B,H),pt(t,-B,H),c); G.tipo=2; G.quad(pt(s,B,H),pt(t,B,H),pt(t,-B,H),pt(s,-B,H),cs); G.tipo=1;
    if(d<420){ var pz=d<120?1:2, w; G.quad(pt(s,-B+.5,H),pt(t,-B+.5,H),pt(t,-B+.5,H+.75),pt(s,-B+.5,H+.75),c).quad(pt(t,-B,H),pt(s,-B,H),pt(s,-B,H+.75),pt(t,-B,H+.75),c).quad(pt(s,-B+.5,H+.75),pt(t,-B+.5,H+.75),pt(t,-B,H+.75),pt(s,-B,H+.75),cs);
      if((k%2===0)&&h2(k,3)>.06){ var e=t; G.quad(pt(s,-B+.5,H+.75),pt(e,-B+.5,H+.75),pt(e,-B+.5,H+1.5),pt(s,-B+.5,H+1.5),c).quad(pt(e,-B,H+.75),pt(s,-B,H+.75),pt(s,-B,H+1.5),pt(e,-B,H+1.5),c).quad(pt(s,-B+.5,H+1.5),pt(e,-B+.5,H+1.5),pt(e,-B,H+1.5),pt(s,-B,H+1.5),cs).quad(pt(s,-B,H+.75),pt(s,-B+.5,H+.75),pt(s,-B+.5,H+1.5),pt(s,-B,H+1.5),c).quad(pt(e,-B+.5,H+.75),pt(e,-B,H+.75),pt(e,-B,H+1.5),pt(e,-B+.5,H+1.5),c); } }
    d+=passo; k++; } G.tipo=0; }
/* un muro dritto con merli dalla parte di fuori: da A a B (x,z), y0 piede, H altezza, sp spessore; fuori = verso dove stanno i merli */
function cinta(G,A,B,y0,H,sp,fu,R,o){ o=o||{}; var dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2,n=[-dz/L*fu,dx/L*fu]; G.tipo=1; G.scatola(mx,y0,mz,L,H,sp,ry,o.col||'#d0c4a5'); G.tipo=2; G.scatola(mx,y0+H,mz,L,.06,sp,ry,'#ddd2b6'); G.tipo=1; if(o.liscio){ G.tipo=0; return; }
  var ox=mx+n[0]*(sp/2-.27), oz=mz+n[1]*(sp/2-.27); G.scatola(ox,y0+H,oz,L,.75,.5,ry,'#d0c4a5'); var N=Math.max(1,Math.round(L/2.9)), i; for(i=0;i<N;i++){ var u=(i+.5)/N-.5; G.scatola(ox+dx*u,y0+H+.75,oz+dz*u,1.45,.75,.5,ry,G.tono('#d6caac',.08)); } G.tipo=0; }
/* un muro che segue una spezzata di punti [x,z] (angoli uniti), alto H da y0, spesso sp; fu = da che parte stanno parapetto e merli (+1 a destra di chi cammina) */
function murata(G,pt,y0,H,sp,fu,chiuso,o){ o=o||{}; var n=pt.length, N=[], i, L=[0], col=o.col||'#cbbf9f'; function dirz(a,b){ var l=Math.hypot(b[0]-a[0],b[1]-a[1])||1; return [(b[0]-a[0])/l,(b[1]-a[1])/l]; }
  for(i=0;i<n;i++){ var a=pt[(i-1+n)%n],b=pt[i],e=pt[(i+1)%n], d1=(i||chiuso)?dirz(a,b):dirz(b,e), d2=(i<n-1||chiuso)?dirz(b,e):d1, m=[-(d1[1]+d2[1]),d1[0]+d2[0]], l=Math.hypot(m[0],m[1])||1, k=1/Math.max(.5,((-d1[1])*m[0]+d1[0]*m[1])/l); N.push([m[0]/l*k,m[1]/l*k]); if(i) L.push(L[i-1]+Math.hypot(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1])); }
  var M=chiuso?n:n-1; if(chiuso) L.push(L[n-1]+Math.hypot(pt[0][0]-pt[n-1][0],pt[0][1]-pt[n-1][1])); function P(i,of,y){ i=(i+n)%n; return [pt[i][0]+N[i][0]*of,y,pt[i][1]+N[i][1]*of]; }
  function tratto(i,f0,f1,o0,o1,ya,yb,c){ function Q(f,of,y){ var A=P(i,of,y),B=P(i+1,of,y); return [A[0]+(B[0]-A[0])*f,y,A[2]+(B[2]-A[2])*f]; } G.tipo=1; G.quad(Q(f0,o1,ya),Q(f1,o1,ya),Q(f1,o1,yb),Q(f0,o1,yb),c).quad(Q(f1,o0,ya),Q(f0,o0,ya),Q(f0,o0,yb),Q(f1,o0,yb),c); G.tipo=2; G.quad(Q(f0,o1,yb),Q(f1,o1,yb),Q(f1,o0,yb),Q(f0,o0,yb),mix(c,'#fff4dc',.08)); G.tipo=1; G.quad(Q(f0,o0,ya),Q(f0,o1,ya),Q(f0,o1,yb),Q(f0,o0,yb),c).quad(Q(f1,o1,ya),Q(f1,o0,ya),Q(f1,o0,yb),Q(f1,o1,yb),c); }
  var h=sp/2, e0=fu>0?h-.5:-h, e1=fu>0?h:-h+.5; for(i=0;i<M;i++){ if(!o.solopar) tratto(i,0,1,-h,h,y0,y0+H,tn(col,.05)); if(o.liscio) continue; tratto(i,0,1,e0,e1,y0+H,y0+H+.75,tn(col,.05)); }
  if(!o.liscio){ var T=L[M], q=Math.max(1,Math.round(T/2.9)), p=T/q, j; for(j=0;j<q;j++){ var u0=(j+.25)*p, u1=(j+.75)*p; for(i=0;i<M;i++){ var a0=Math.max(u0,L[i]), a1=Math.min(u1,L[i+1]); if(a1-a0<.05) continue; tratto(i,(a0-L[i])/(L[i+1]-L[i]),(a1-L[i])/(L[i+1]-L[i]),e0,e1,y0+H+.75,y0+H+1.5,tn(col,.09)); } } } G.tipo=0; }
function arcoP(cx,cz,r,a0,a1,n){ var o=[],i; for(i=0;i<=n;i++){ var a=a0+(a1-a0)*i/n; o.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r]); } return o; }
/* tetto a due falde di lastre o di paglia, con lo spessore della gronda */
function tettoF(G,x,y,z,sx,sz,h,ry,col,tipo,sp){ var c=Math.cos(ry),s=Math.sin(ry),o=.45,hx=sx/2+.3,hz=sz/2+o,k=h/(sz/2)*o; function q(a,b,g){ return [x+a*c+b*s,y+g,z-a*s+b*c]; } sp=sp||.16; G.tipo=tipo; G.quad(q(-hx,hz,-k),q(hx,hz,-k),q(hx,0,h),q(-hx,0,h),col).quad(q(hx,-hz,-k),q(-hx,-hz,-k),q(-hx,0,h),q(hx,0,h),col);
  var c2=mix(col,'#3a2c1e',.35); G.tipo=0; G.quad(q(-hx,hz,-k-sp),q(hx,hz,-k-sp),q(hx,hz,-k),q(-hx,hz,-k),c2).quad(q(hx,-hz,-k-sp),q(-hx,-hz,-k-sp),q(-hx,-hz,-k),q(hx,-hz,-k),c2); [-1,1].forEach(function(t){ G.quad(q(t*hx,-hz,-k-sp),q(t*hx,0,h-sp),q(t*hx,0,h),q(t*hx,-hz,-k),c2).quad(q(t*hx,0,h-sp),q(t*hx,hz,-k-sp),q(t*hx,hz,-k),q(t*hx,0,h),c2); }); }
var SOLD={veste:'#a5502f',calzoni:'#6b5a43',elmo:'#a9adad',cresta:false,scudo:{col:'#a8392c',bordo:'#d9b452'},pelle:'#d8a77e',capelli:'#4a3323',maniche:true,manto:'#6d5a3a',fine:12,alto:1.75,cintura:'#4a2f1c'};
function om(G,x,y,z,fx,fz,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:Math.atan2(-fz,fx),posa:posa},o)); }
function pecora(G,x,y,z,ry,k,R){ var P=new PL.Penna(G,M0().makeTranslation(x,y,z).multiply(M0().makeRotationY(ry)).multiply(M0().makeScale(k,k,k)),9), l=R()<.8?'#e2dac6':'#8d7a64', t=R()<.6?'#4a3d33':'#d8ccb4', giu=R()<.6; P.ell(V(0,.55,0),[.46,.27,.24],l).ell(V(-.2,.6,0),[.26,.24,.24],l).ell(V(.22,.6,0),[.24,.22,.22],l); [[.28,.12],[.26,-.12],[-.3,.12],[-.28,-.12]].forEach(function(q){ P.arto(V(q[0],.38,q[1]),V(q[0],.02,q[1]),.045,.035,t); }); if(giu) P.arto(V(.42,.6,0),V(.62,.3,0),.1,.085,l).ell(V(.68,.2,0),[.13,.075,.07],t); else P.arto(V(.42,.68,0),V(.56,.88,0),.1,.08,l).ell(V(.66,.9,0),[.14,.08,.075],t); }
/* ---------- quadro 2: il fortino miliario 39 dopo il 383, da ovest verso est; a sinistra il nord ---------- */
Q.vallo=function(){ PL.pietra=.2; PL.scala=1; PL.grana=1; PL.tegola=.62; PL.malta=.7; var G=new S(), R=dado(39), cam=[13.5,27.5,15], i;
  terra(G,cam); lago(G,cam); muro(G,cam);
  /* il fortino: lato nord sul filo del muro, 15,5 m da ovest a est e 19 da nord a sud; angoli a sud smussati */
  var W=26.2,E=43.8,Nn=0,Sd=20.2,y0=-1.2,H=6.4, zW=-W, zE=-E, t=2.5, xn=0;
  murata(G,[[xn,zW+1.25],[xn,-32.4]],y0,H,t,-1); murata(G,[[xn,-37.6],[xn,zE-1.25]],y0,H,t,-1);      // lato nord, ai due lati della porta (merli verso nord)
  murata(G,[[1.25,zW]].concat(arcoP(Sd-4,zW-4,4,PI/2,0,5)).concat([[Sd,-33]]),y0,H,t,-1); murata(G,[[Sd,-37]].concat(arcoP(Sd-4,zE+4,4,0,-PI/2,5)).concat([[1.25,zE]]),y0,H,t,-1);
  /* porta sud: arco nel muro; porta nord: arco e torre merlata (ricostruzione) */
  function porta(x){ G.tipo=1; G.pannello([x+1.25,-32.3],[x+1.25,-37.7],y0,y0+H,[{u:2.7,w:3,b:0,h:4.3,arco:1}],2.5,[-1,0],'#a89c83'); G.pannello([x-1.25,-37.7],[x-1.25,-32.3],y0,y0+H,[{u:2.7,w:3,b:0,h:4.3,arco:1}],.3,[1,0],'#a89c83'); G.tipo=2; G.scatola(x,y0+H-.04,-35,2.5,.06,5.5,0,'#b0a58d'); G.tipo=1; }
  porta(Sd); murata(G,[[Sd,-32.9],[Sd,-37.1]],y0,H,t,1,false,{solopar:1}); porta(0);
  (function(){ var yt=y0+H, h=4.4, cx=.25, a=2.35, b=3.3; G.tipo=1; G.scatola(cx,yt,-35,a*2,h,b*2,0,'#a89c83'); G.tipo=2; G.scatola(cx,yt+h-.02,-35,a*2,.05,b*2,0,'#b0a58d'); murata(G,[[cx-a+.26,-35+b-.26],[cx-a+.26,-35-b+.26],[cx+a-.26,-35-b+.26],[cx+a-.26,-35+b-.26]],yt+h,0,.52,-1,true,{solopar:1});
    function fin(x,z,nx,nz,w,hh,yb){ var ry=Math.atan2(nx,nz), c=Math.cos(ry), se=Math.sin(ry), i, P=[]; for(i=0;i<=8;i++){ var an=PI*i/8; P.push([Math.cos(an)*w/2,yb+hh-w/2+Math.sin(an)*w/2]); } P.push([-w/2,yb]); P.push([w/2,yb]); function W(q){ return [x+q[0]*c+nx*.03,q[1],z-q[0]*se+nz*.03]; } G.tipo=0; for(i=1;i<P.length-1;i++) G.tri(W(P[0]),W(P[i]),W(P[i+1]),'#2c2620'); G.tipo=1; }
    [-1.6,1.6].forEach(function(z){ fin(cx+a,-35+z,1,0,.75,1.5,yt+1.4); fin(cx-a,-35+z,-1,0,.75,1.5,yt+1.4); }); fin(cx,-35+b,0,1,.95,2.1,yt+.05); fin(cx,-35-b,0,-1,.95,2.1,yt+.05); })();
  /* i due alloggi ai lati della strada interna: muri bassi di pietra, tetti di lastre (ipotesi) */
  [[-29.9,1],[-40.1,-1]].forEach(function(q){ var z=q[0]; G.tipo=1; G.scatola(9.6,y0,z,12.4,3.3,3.5,0,'#a99c82'); G.tipo=0; [5.2,9.6,14].forEach(function(x){ G.scatola(x,y0+1.1,z-q[1]*1.76,1,1.75,.08,0,'#4a3626'); G.scatola(x,y0+2.85,z-q[1]*1.78,1.3,.16,.12,0,'#6b4e34'); }); tettoF(G,9.6,y0+3.35,z,12.4,3.5,1.5,0,'#8d8270',2); });
  /* il forno nell'angolo sud-est, con la legna */
  var P=new PL.Penna(G,M0(),14); G.tipo=1; G.cilindro(16.4,y0+1.1,-40.2,1.15,.55,'#9d927b',18); G.tipo=0; P.ell(V(16.4,y0+1.62,-40.2),[1.08,.72,1.08],'#a08d70'); P.disco(V(15.36,y0+1.85,-39.9),V(-1,.15,.25),.36,.32,'#2a1c14',.1); G.cilindro(16.4,y0+2.25,-40.2,.16,.16,'#7d6c55',8); for(i=0;i<9;i++) P.arto(V(13.9+i%3*.22,y0+1.25+Math.floor(i/3)*.2,-38.2),V(13.9+i%3*.22,y0+1.25+Math.floor(i/3)*.2,-39.4),.1,.1,'#6b4a30');
  /* la torretta abbandonata, piu' avanti: solo il giro basso dei muri */
  (function(){ var d=88,q=linea(d),x=q[0]+3.6,y=suolo(x,d)-.6; G.tipo=1; [[0,-2.7,5.6,1,1.9],[0,2.7,5.6,1,1.1],[2.7,0,1,5.6,1.5]].forEach(function(b,i){ for(var k=0;k<4;k++){ var a=(k-1.5)/4; G.scatola(x+b[0]+(b[2]>2?a*b[2]:0),y,-d+b[1]+(b[3]>2?a*b[3]:0),b[2]>2?b[2]/4:b[2],b[4]+R()*.9,b[3]>2?b[3]/4:b[3],0,foschia('#a89c83',88)); } }); G.tipo=0; })();
  /* sassi delle rupi, ciuffi d'erba in primo piano */
  (function(){ var P=new PL.Penna(G,M0(),7); function sasso(x,d,r){ var y=suolo(x,d); G.tipo=6; for(var k=0;k<3;k++) P.ell(V(x+(R()-.5)*r*1.6,y+r*.08,-d+(R()-.5)*r*1.6),[r*(.5+R()*.5),r*(.32+R()*.3),r*(.4+R()*.45)],foschia(mix('#85817a','#b3ad9d',R()),d+15),[R(),R()*3,R()*.6]); G.tipo=0; }
    for(i=0;i<90;i++){ var dd=215+R()*330, ql=linea(dd); sasso(ql[0]-16-R()*26,dd,.7+R()*1.3); }
    for(i=0;i<1500;i++){ var d=54+R()*76, li=linea(d)[0], x=li+14+R()*62; if(fbm(x*.13+21,d*.2+4)>.6) sasso(x,d,.22+R()*.5); }
    for(i=0;i<26;i++){ var a=-12+R()*60, x1=linea(a)[0]+(R()<.4?-4-R()*9:22+R()*26); sasso(x1,a,.2+R()*.35); } })();
  for(i=0;i<15000;i++){ var a=-13+Math.pow(R(),1.5)*105, x=a>24&&a<46?(R()<.6?22.8+R()*26:-3-R()*14):(-24+R()*72), li=linea(a)[0]; if(Math.abs(x-li)<1.8) x=li+2+R()*3; if(x>1&&x<22&&a>25&&a<45) continue; var y=suolo(x,a), c1=mix(mix('#5d7a34','#8f9a4c',R()),'#b7ab68',R()*R()), k; for(k=0;k<4;k++){ var u=x+(R()-.5)*.3,w=-a+(R()-.5)*.3,hh=.14+R()*.3; G.tri([u-.035,y,w],[u+.035,y,w],[u+(R()-.5)*.28,y+hh,w],c1); } }
  /* gente: due di guardia fermi, uno alla porta sud, uno al forno, uno che parla nella strada (la sentinella che cammina è una figura della pagina) */
  om(G,-.9,y0+H+4.4+.04,-33.9,-1,.1,'fermo',Object.assign({},SOLD,{lancia:true})); om(G,Sd+2.6,suolo(Sd+2.6,33.2)+.02,-33.2,1,.25,'fermo',Object.assign({},SOLD,{lancia:true,manto:'#5a6a4a'}));
  om(G,14.7,y0+1.22,-38.7,1,-.5,'porta',{veste:'#c3a878',calzoni:'#6b5a43',capelli:'#3a281a',pelle:'#d1a074',alto:1.72,fine:12}); om(G,11.4,y0+1.22,-35.2,-1,.1,'parla',{veste:'#8a6a4a',calzoni:'#5a4a38',capelli:'#6b4a2a',pelle:'#d8a77e',barba:1,alto:1.76,fine:12,manto:'#7a3a2c'}); om(G,9.9,y0+1.22,-35,1,-.05,'fermo',{veste:'#a5502f',calzoni:'#6b5a43',capelli:'#4a3323',pelle:'#c98f68',alto:1.74,fine:12});
  /* il gregge sul prato a sud, col pastore: chi resta vive di quello che trova */
  [[30,40],[32,42.5],[28.6,43.5],[34,39.5],[36.2,43],[31.6,46],[38,41],[35,47],[29.5,48.5],[40,45.5],[33.4,50]].forEach(function(q){ pecora(G,q[0],suolo(q[0],q[1])+.02,-q[1],R()*6.28,1.15,R); }); om(G,26.6,suolo(26.6,46.5)+.02,-46.5,1,.1,'fermo',{veste:'#b9a47a',calzoni:'#6b5a43',capelli:'#4a3323',pelle:'#d1a074',alto:1.72,fine:12,manto:'#7d6a4a',bastone:1,lancia:[.05,1,0],asta:[.55,.95]});
  var g=new THREE.Group(); g.add(G.maglia()); var yb=y0+H;
  return {gruppo:g,vista:{fov:43,da:cam,a:[10.5,6.7,-62],cx:14,cz:-50,w:150,vicino:.5,lontano:5000},opzioni:{raggio:105,ombra:4096,nb:.05,sole:[.62,.62,.5],csole:[1.16,1.05,.86],ccielo:[.82,.9,1.02],isole:1.26,icielo:1.12,amb:.3,espo:1.02,
    punti:[[16.4,y0+2.4,-40.2,'forno'],[9.6,y0+4.9,-29.9,'alloggi'],[.4,yb+5.8,-35,'torre'],[20,yb,-41,'fortino'],[linea(88)[0]+3.6,suolo(linea(88)[0]+3.6,88)+1.6,-88,'torretta'],[-40,30,-430,'rupi'],[-90,VS.ql+1,-600,'lago'],[0,yb+.1,-29,'m29'],[0,yb+.1,-42,'m42']].concat([-1,2,5,8,11,14,17,20,24,46,52,58,64,70,76,82,90,98].map(function(d){ var q=linea(d); return [q[0]+.3,q[1]+4.32,-d,'g'+d]; })).concat([-1,8,17,24,46,58,70,82,98].map(function(d){ var q=linea(d); return [q[0]+.3,q[1]+6.07,-d,'t'+d]; }))}}; };
/* ---------- quadro 5: la sala di legno di Birdoswald, vista da sud, dentro il forte ormai senza esercito; ovest a sinistra, il Vallo sullo sfondo ---------- */
Q.sala=function(){ PL.pietra=.3; PL.scala=1; PL.grana=1; PL.tegola=.5; PL.malta=.7; var G=new S(), R=dado(410), i, j, k, X0=-11.5, X1=11.5, Z0=-4.3, Z1=4.3, cam=[2.2,18.4,30];
  function q0(x,z){ var d=Math.max(Math.abs(x)-12.5,Math.abs(z)-5.2,0); return .16*(fbm(x*.18+5,z*.18)-.5)*lisc(0,4,d)+lisc(-30,-60,z)*-.6; }
  /* terra battuta attorno alla sala, erba piu' in la' */
  G.tipo=3; (function(){ var N=150,xs=[],zs=[]; for(i=0;i<=N;i++){ xs.push(-70+140*(i/N)); } for(j=0;j<=N;j++){ zs.push(24-130*Math.pow(j/N,1.25)); } for(j=0;j<N;j++) for(i=0;i<N;i++){ var x=(xs[i]+xs[i+1])/2,z=(zs[j]+zs[j+1])/2,a=fbm(x*.09,z*.09),b=fbm(x*.5+3,z*.5), er=lisc(.42,.6,a+.10*lisc(10,26,Math.abs(z))+.12*lisc(12,30,Math.abs(x))-.18*lisc(3,1,Math.abs(z+7.5))), c=mix(mix('#9f8a66','#87745a',b),mix('#6f7b46','#8b8f57',b),er), dentro=x>X0&&x<X1&&z>Z0&&z<Z1; if(dentro) c=mix('#8a7250','#a0865c',b);
      if(z>-10.6&&z<-4.6&&!dentro) c=mix(c,mix('#9c968a','#7f7a6e',rum(x*1.6,z*1.6)),.55);
      var d=Math.hypot(x-cam[0],z-cam[2]); c=foschia(c,d*2.6); function P(i,j){ return [xs[i],q0(xs[i],zs[j]),zs[j]]; } G.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),c); } })(); G.tipo=0;
  /* i muri di zolle, larghi 1,3 m, con le due porte di fronte (campata da 9 m) */
  var HM=1.75, zol=['#6f6a3e','#7d7648','#655c38','#857a50'];
  function zolle(x0,x1,z0,z1){ var y,n=6,hh=HM/n; for(y=0;y<n;y++){ var L=Math.max(x1-x0,z1-z0),lx=(x1-x0)>(z1-z0),m=Math.max(1,Math.round(L/.95)),u; for(u=0;u<m;u++){ var a=u/m,b=1/m,sfa=(y%2)*.5*b; var cx=lx?x0+(a+b/2)*(x1-x0):(x0+x1)/2, cz=lx?(z0+z1)/2:z0+(a+b/2)*(z1-z0), st=1-.035*y; G.scatola(cx,y*hh,cz,lx?(x1-x0)*b*.995:(x1-x0)*st,hh*.99,lx?(z1-z0)*st:(z1-z0)*b*.995,0,mix(zol[Math.floor(R()*4)],'#93925a',y/n*.35)); } } }
  var PX0=-3.8, PX1=-2; zolle(X0,PX0,Z1-1.25,Z1); zolle(PX1,X1,Z1-1.25,Z1); zolle(X0,PX0,Z0,Z0+1.25); zolle(PX1,X1,Z0,Z0+1.25); zolle(X0,X0+1.2,Z0+1.25,Z1-1.25); zolle(X1-1.2,X1,Z0+1.25,Z1-1.25);
  [[Z1-.62],[Z0+.62]].forEach(function(z){ [PX0+.06,PX1-.06].forEach(function(x){ G.scatola(x,0,z[0],.16,1.78,1.27,0,'#6b4a30'); }); G.scatola((PX0+PX1)/2,1.74,z[0],1.95,.12,.34,0,'#6b4a30'); });
  /* le cinque coppie di travi curve, su basi di pietra a 1, 4, 13, 19 e 22 m dal lato ovest */
  var P=new PL.Penna(G,M0(),10), leg='#7a5a3c', YR=6.5, CRU=[[2.95,.2],[2.96,1],[2.94,1.8],[2.82,2.6],[2.52,3.4],[2.08,4.1],[1.56,4.75],[1,5.4],[.45,6.02],[0,6.45]]; function arcoL(x,t){ for(var q=0;q<CRU.length-1;q++) P.arto(V(x,CRU[q][1]-.05*Math.min(q,5),t*CRU[q][0]*.965),V(x,CRU[q+1][1]-.05*Math.min(q+1,5),t*CRU[q+1][0]*.965),.17-.006*q,.165-.006*q,tn(leg,.03)); }
  var CC=[1,4,13,19,22].map(function(m){ return X0+m; }); CC.forEach(function(x){ [-1,1].forEach(function(t){ G.tipo=1; G.scatola(x,-.05,t*2.95,.62,.26,.62,0,'#a9a08c'); G.tipo=0; arcoL(x,t); }); P.arto(V(x,3.3,-2.6),V(x,3.3,2.6),.12,.12,leg); });
  P.arto(V(X0-.3,YR,0),V(X1+.3,YR,0),.12,.12,leg); [-1,1].forEach(function(t){ P.arto(V(X0-.2,3.9,t*2.35),V(X1+.2,3.9,t*2.35),.1,.1,leg); P.arto(V(X0-.2,1.9,t*3.75),V(X1+.2,1.9,t*3.75),.1,.1,leg); });
  /* il tetto di paglia: tutta la falda a nord, quella a sud solo ai due capi (spaccato) */
  function falda(x0,x1,t,cz,hz,yg,yr){ cz=cz||0; hz=hz||Z1+.75; yg=yg||1.45; yr=yr||YR+.3; var zg=t*hz,sp=.34,n=Math.max(1,Math.round((x1-x0)/.13)),m=22,a,b; for(a=0;a<n;a++){ var gr=(RT()-.5)*.10; for(b=0;b<m;b++){ var xa=x0+(x1-x0)*a/n,xb=x0+(x1-x0)*(a+1)/n,u=b/m,v=(b+1)/m, st=b%4===0?.30:b%4===1?.12:0, c=mix(mix('#b89c62','#8f7a50',fbm(xa*2.2,b*.35+t)*1.1+gr+RT()*.25),'#5e4c2e',st); c=mix(c,'#7f7d5a',.35*(1-u)*fbm(xa*.7+3,b*.2)); function y(w){ return yg+(yr-yg)*w+.02*Math.sin(xa*1.7+w*5); } G.quad([xa,y(u),cz+zg*(1-u)],[xb,y(u),cz+zg*(1-u)],[xb,y(v),cz+zg*(1-v)],[xa,y(v),cz+zg*(1-v)],c); } }
    var c2='#7d6638',c3='#6d5733'; G.quad([x0,yg-sp,cz+zg],[x1,yg-sp,cz+zg],[x1,yg+.03,cz+zg],[x0,yg+.03,cz+zg],c2); [x0,x1].forEach(function(x){ G.quad([x,yg-sp,cz+zg],[x,yr-sp,cz],[x,yr+.03,cz],[x,yg+.03,cz+zg],c2); }); G.quad([x0,yg-sp,cz+zg],[x1,yg-sp,cz+zg],[x1,yr-sp,cz],[x0,yr-sp,cz],c3); }
  var S1=X0+3.4, S2=X1-3.6; falda(X0-.55,X1+.55,-1); falda(X0-.55,S1,1); falda(S2,X1+.55,1); for(i=0;i<40;i++){ var xk=X0-.4+(X1-X0+.8)*i/39; if(xk>S1&&xk<S2) continue; P.arto(V(xk,YR+.42,-.35),V(xk+.25,YR+.42,.35),.05,.05,'#8c6f3a'); }
  /* i timpani di assi */
  [X0+.25,X1-.25].forEach(function(x){ for(k=0;k<13;k++){ var z=-3+6*k/12, hh=(1-Math.abs(z)/(Z1+.3))*(YR-1.5); if(hh>.1) G.scatola(x,HM,z,.1,hh,.47,0,G.tono('#8a6440',.09)); } });
  /* dentro: focolare di pietra, panche, tavola, lo scranno del capo; paglia a terra */
  var FX=.6; for(i=0;i<16;i++){ var a=i/16*2*PI; G.tipo=0; P.ell(V(FX+Math.cos(a)*1.15,.12,Math.sin(a)*.72),[.2,.14,.17],G.tono('#8b867b',.12)); } for(i=0;i<5;i++) P.arto(V(FX-.7+R()*.3,.16+.05*i,-.35+R()*.7),V(FX+.5+R()*.3,.18+.05*i,-.35+R()*.7),.085,.07,'#4a3222');
  for(i=0;i<420;i++){ var sx=X0+1.4+R()*(X1-X0-2.8), sz=-2.9+R()*5.8; if(Math.hypot(sx-FX,(sz)*1.4)<1.7) continue; var sa=R()*PI; G.tri([sx-Math.cos(sa)*.22,.05,sz-Math.sin(sa)*.22],[sx+Math.cos(sa)*.22,.05,sz+Math.sin(sa)*.22],[sx+.03,.075,sz+.03],mix('#d8bf7e','#b89a58',R())); }
  function panca(x,z,l,ry){ G.scatola(x,.40,z,l,.08,.42,ry||0,'#8f6a42'); var c=Math.cos(ry||0),s=Math.sin(ry||0); [-1,1].forEach(function(t){ G.scatola(x+t*(l/2-.2)*c,0,z-t*(l/2-.2)*s,.09,.4,.36,ry||0,'#6b4a30'); }); }
  panca(.4,-2.05,4.6); panca(.6,2.2,3.6); panca(6.4,-1.9,3.4);
  G.scatola(6.4,.72,-.9,3.6,.09,.95,0,'#9a7248'); [-1,1].forEach(function(t){ G.scatola(6.4+t*1.5,0,-.9,.1,.72,.8,0,'#6b4a30'); }); [[5.3,-.8],[6.1,-1.1],[6.9,-.75],[7.6,-1]].forEach(function(c,n){ P.ell(V(c[0],.86,c[1]),n%2?[.17,.07,.17]:[.09,.12,.09],n%2?'#b98a52':'#a3552f'); });
  G.scatola(4.0,0,.1,.75,.5,.8,0,'#7a4a30'); G.scatola(4.34,.5,.1,.1,1.05,.8,0,'#7a4a30'); [-.44,.44].forEach(function(z){ G.scatola(4.0,.5,.1+z,.75,.32,.07,0,'#8a5636'); });
  var CV=[['#7d8262','#6b5a43','#5a3826','#d8a77e',1],['#6c6a7c','#5a4a38','#8a5a2e','#c98f68',0],['#95604c','#6b5a43','#3a281a','#d1a074',1],['#b7a27c','#5a4a38','#7a5a3a','#d8a77e',0],['#647783','#6b5a43','#4a3323','#d1a074',1]];
  function ospite(x,z,fx,fz,posa,n,o){ var c=CV[n%5]; om(G,x,0.03,z,fx,fz,posa,Object.assign({veste:c[0],calzoni:c[1],capelli:c[2],pelle:c[3],barba:c[4],alto:1.68+.05*(n%3),fine:12,maniche:true,cintura:'#4a2f1c'},o||{})); }
  ospite(3.95,.1,-1,0,'siede',0,{veste:'#7a2f34',manto:'#8e2434',barba:1,alto:1.8,capelli:'#9a7a4a'});      // il capo, sullo scranno, verso il fuoco
  ospite(-1.2,-1.98,.15,1,'siede',1); ospite(-.1,-1.98,0,1,'siede',2); ospite(1.2,-1.98,-.1,1,'siede',3); ospite(2.2,-1.98,-.2,1,'siede',4); ospite(-.5,2.12,.1,-1,'siede',3); ospite(1.6,2.12,-.1,-1,'siede',0);
  ospite(5.6,-1.86,.1,1,'siede',2); ospite(7.2,-1.86,-.1,1,'siede',1); ospite(2.55,.95,1,-.55,'porta',4,{maniche:true}); ospite(-3.0,1.6,.9,-.5,'fermo',2,{lancia:true,manto:'#5a6a4a'}); ospite(-5.9,.4,1,.1,'parla',1,{manto:'#6d5a3a'}); ospite(-4.95,.5,-1,0,'fermo',3);
  ospite(-3.2,6.6,.1,-1,'fermo',4,{lancia:true,manto:'#7a3a2c'}); ospite(-9.2,7.6,1,-.2,'passo1',3); ospite(-8.2,7.5,1,-.2,'passo2',0,{manto:'#6d5a3a'});
  [[-10.1,-1.6],[-10.1,.2],[-9.5,1.5],[9.6,1.4],[9.7,-1.7],[9,-2.2]].forEach(function(b){ P.ell(V(b[0],.42,b[1]),[.38,.44,.38],'#8a6238'); [.2,.62].forEach(function(y){ G.cilindro(b[0],y,b[1],.4,.05,'#4a3626',12); }); });
  /* il granaio romano in rovina davanti: muri bassi coi contrafforti */
  G.tipo=1; for(i=0;i<26;i++){ var gx=-15+i*1.25; if(gx>-5&&gx<-1.2) continue; G.scatola(gx,-.1,11.4,1.24,.45+R()*.55,.95,0,G.tono('#a39a85',.08)); if(i%4===1) G.scatola(gx,-.1,10.65,.9,.4+R()*.4,.6,0,'#a39a85'); } G.tipo=0; for(i=0;i<60;i++){ var rx=-16+R()*34, rz=9.6+R()*4.4; if(rx>-5.4&&rx<-.8) continue; P.ell(V(rx,.06,rz),[.14+R()*.2,.1+R()*.12,.14+R()*.16],G.tono('#9a917d',.14)); }
  /* la porta ovest del forte con le due torri, e il muro del forte */
  G.tipo=1; (function(){ var xg=-20.5; [[-13],[-2.6]].forEach(function(z){ G.scatola(xg,-.2,z[0],4.6,8.6,4.6,0,'#a89d86'); for(k=0;k<3;k++){ [-1,1].forEach(function(t){ G.scatola(xg+t*2.02,8.4,z[0]-1.7+k*1.7,.5,.95,.95,0,'#b0a58d'); G.scatola(xg-1.7+k*1.7,8.4,z[0]+t*2.02,.95,.95,.5,0,'#b0a58d'); }); } });
    G.pannello([xg+1.2,-4.9],[xg+1.2,-10.7],-.2,5.6,[{u:2.9,w:3.4,b:0,h:4.2,arco:1}],2.2,[-1,0],'#a89d86'); murata(G,[[xg,-15.3],[xg,-52]],-.2,4.4,2,-1); murata(G,[[xg,20],[xg,-.3]],-.2,4.4,2,-1); })();
  /* il Vallo a nord e la terra che scende oltre */
  G.tipo=1; murata(G,[[-60,-53],[70,-53]],-.4,4.6,2.5,-1,false,{col:foschia('#a99e88',140)}); G.tipo=0;
  /* due case di legno piccole verso il fondo (edifici lungo la strada: ipotesi) */
  [[14.5,-19,8.5,4.6],[-7,-23,10,4.8]].forEach(function(c){ G.scatola(c[0],-.1,c[1],c[2],2,c[3],0,'#8a7a50'); [-1,1].forEach(function(t){ falda(c[0]-c[2]/2-.4,c[0]+c[2]/2+.4,t,c[1],c[3]/2+.6,1.6,4.7); }); });
  for(i=0;i<900;i++){ var ex=-16+R()*36, ez=5+R()*16; if(ex>-6&&ex<0&&ez<13) continue; if(fbm(ex*.09,ez*.09)<.5) continue; var ey=q0(ex,ez); for(k=0;k<4;k++){ var eu=ex+(R()-.5)*.24,ew=ez+(R()-.5)*.24; G.tri([eu-.03,ey,ew],[eu+.03,ey,ew],[eu+(R()-.5)*.2,ey+.14+R()*.22,ew],mix('#6d7a42','#a39a62',R())); } }
  var g=new THREE.Group(); g.add(G.maglia());
  return {gruppo:g,vista:{fov:36,da:cam,a:[-1.4,.4,-5.4],cx:-3,cz:-10,w:70,vicino:.5,lontano:900},opzioni:{raggio:50,ombra:4096,nb:.03,sole:[-.55,.72,.62],csole:[1.18,1.04,.84],ccielo:[.80,.88,1.02],isole:1.25,icielo:.95,amb:.22,espo:1.02,fuochi:[{x:FX,y:.8,z:0,col:'#ff7a2a',f:1.5,d:7}],
    punti:[[FX,.25,0,'fuoco'],[FX,6.9,0,'colmo'],[X0,0,Z1+.5,'o'],[X1,0,Z1+.5,'e'],[X1+.9,0,Z1,'s'],[X1+.9,0,Z0,'n'],[8.8,4.6,2.9,'paglia'],[CC[2],4.4,1.6,'trave'],[4,1.9,.1,'capo'],[-8.6,.9,Z1,'zolle'],[-20.5,7,-2.6,'porta'],[12,.6,11.4,'granaio'],[20,4.4,-53,'vallo']]}}; };
PL.opere=PL.opere||{}; PL.opere.vallo={quadri:Q}; PL.valloQ=Q; PL.valloU={mix:mix,fbm:fbm,rum:rum,lisc:lisc,cinta:cinta,tettoF:tettoF,om:om,pecora:pecora,SOLD:SOLD,V:V,M0:M0};
})();
