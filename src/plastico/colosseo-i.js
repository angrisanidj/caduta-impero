/* L'arena, l'ingresso, i restauri e le navi di «Il Colosseo, storia di un luogo» (25 dicembre 2026, osservazioni dell'utente: «L'arbitro sembra volare e la scena non è per nulla fluida»,
   «Il monaco sembra scendere dal cielo», «Le navi nell'arena finiscono una sopra l'altra», «figure più grandi di altre»). Regola: figure e fondo vengono dalla STESSA scena e dalla stessa camera.
   I filmati (gladiatori, monaco, cacce) sono fotogrammi interi della scena: src/plastico/filmato.py ne tiene solo cio' che cambia rispetto al fondo. Le persone che camminano e le navi sono fogli a griglia
   (ogni casella una posa, camera con la stessa inclinazione, ombra a terra) che la pagina posa coi piedi sul punto giusto. Vesti, pose, armi e navi sono uno schema. */
(function(){
var H=PL.colH, S=H.S, dado=H.dado, E=H.E, d=H.d, pi=Math.PI, Q=H.Q, K=H.K, T=THREE, chiusa=H.chiusa, C=PL.cacce, V=PL.v3;
var g=pi/180;
function lerp(a,b,f){ return a+(b-a)*f; } function sm(f){ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); } function fr(x){ return x-Math.floor(x); }
function due(i,n){ i=''+i; while(i.length<(n||2)) i='0'+i; return i; }
/* il fondo (cio' che non si muove) si costruisce una volta per pagina e si ricopia in ogni fotogramma */
var MEMO={};
function fondo(k,f,sc){ if(!MEMO[k]){ PL.scala=sc; var G=new S(); f(G); MEMO[k]=G; } PL.scala=sc; var a=MEMO[k], n=new S(); n.p=a.p.slice(); n.n=a.n.slice(); n.c=a.c.slice(); n.t=a.t.slice(); if(a.corpi) n.corpi=a.corpi.slice(); return n; }
function quadro(G,vista,op,L,A){ var gr=new T.Group(); gr.add(G.maglia(PL.materia())); return {gruppo:gr,vista:vista,opzioni:op,L:L,A:A}; }
/* ---------- gambe: dati il punto del piede e l'altezza del bacino (metri della figura), gli angoli di figure.js; il piede d'appoggio resta dov'e' ---------- */
function gamba(fx,fy,Ha,ap){ var dx=fx, dy=fy-Ha, D=Math.min(.846,Math.hypot(dx,dy)), k=Math.acos(Math.max(-1,Math.min(1,(D*D-.43*.43-.42*.42)/(2*.43*.42)))), a=Math.atan2(dx,-dy)+Math.atan2(.42*Math.sin(k),.43+.42*Math.cos(k)); return [a/g,ap==null?6:ap,k/g]; }
/* ---------- l'arena da vicino: sabbia, podio con la porta del monaco aperta, parapetto, pubblico (stessi colori di colosseo-f) ---------- */
var VG={cx:0,cz:0,w:10.4,y:2.9,el:17}, VGq={cx:0,cz:0,w:8,y:2.9,el:17}, OG={velo:0,raggio:9,nb:.02};
var NP=12;      /* pose della folla che protesta, un giro in 0,6 secondi */
function podioG(G,prot){ var R=dado(5), Rp=dado(31), z=-2.7, i, j, m=['#efe8db','#e6ddcd','#f3eee3','#e2d8c8']; G.tipo=3; G.quad([-22,0,z],[-22,0,14],[22,0,14],[22,0,z],'#e2c389'); G.quad([-22,0,z-3],[-22,0,z],[22,0,z],[22,0,z-3],'#1f1712'); G.tipo=0;
  for(i=0;i<170;i++){ var x=(R()-.5)*15, zz=-2.3+R()*6, a=R()*3; G.cilindro(x,.001,zz,.05+R()*.07,.006,G.tono(R()<.6?'#d9b981':'#e9cf9a',.03),9); }
  var porte=[-4.5,0,4.5], pw=1.2, ph=2.34, AP=3.2;
  G.scatola(0,0,z-.62,30,AP,.5,0,'#cbbfac'); [[-15,-5.1],[-3.9,-.62],[.62,3.9],[5.1,15]].forEach(function(q){ var c=(q[0]+q[1])/2, l=q[1]-q[0]; G.scatola(c,0,z-.2,l,AP,.34,0,'#cbbfac'); G.scatola(c,0,z-.06,l,.38,.16,0,'#d6cab8'); G.scatola(c,.38,z-.08,l,.07,.14,0,'#f3ecdf'); });
  G.scatola(0,ph+.36,z-.2,30,AP-ph-.36,.34,0,'#cbbfac');
  [[-6.6,1.9],[-2.55,1.75],[2.55,1.75],[6.6,1.9]].forEach(function(q,k){ var cx=q[0], w=q[1]; G.scatola(cx,.52,z-.01,w,2.12,.06,0,m[k%4]); [.52,2.55].forEach(function(y){ G.scatola(cx,y,z+.04,w,.09,.05,0,'#fbf6ea'); }); [-1,1].forEach(function(s){ G.scatola(cx+s*(w/2-.045),.52,z+.04,.09,2.12,.05,0,'#fbf6ea'); }); G.scatola(cx,.8,z+.03,w-.5,1.56,.04,0,k%2?'#d9bfa6':'#cfc6bb'); });
  porte.forEach(function(p,k){ var aperta=k===1; G.scatola(p,0,z-.36,pw+.04,ph,.03,0,'#1f1712'); [-1,1].forEach(function(s){ G.scatola(p+s*(pw/2+.13),0,z+.06,.26,ph,.34,0,'#f0e8da'); G.scatola(p+s*(pw/2+.01),0,z-.18,.04,ph,.36,0,'#4a3b2c'); }); G.scatola(p,ph,z+.06,pw+.52,.26,.38,0,'#f0e8da'); G.scatola(p,ph+.26,z+.08,pw+.72,.1,.48,0,'#fdf9ef');
    if(!aperta){ for(j=0;j<=7;j++) G.scatola(p-pw/2+.02+j*(pw-.04)/7,0,z+.14,.045,ph,.045,0,'#6f5a3c'); [.35,1.0,1.65].forEach(function(y){ G.scatola(p,y,z+.14,pw,.06,.05,0,'#6f5a3c'); }); }
    else { /* la grata aperta, ribaltata contro il muro */ var x0=p+pw/2+.3; for(j=0;j<=7;j++) G.scatola(x0+j*(pw-.04)/7,0,z+.16,.045,ph,.045,0,'#6f5a3c'); [.35,1.0,1.65].forEach(function(y){ G.scatola(x0+pw/2,y,z+.16,pw,.06,.05,0,'#6f5a3c'); }); } });
  [[2.7,.1,.1],[2.8,.12,.2],[2.92,.14,.32],[3.06,.14,.24]].forEach(function(q,k){ G.scatola(0,q[0],z-.1+q[2]/2,30,q[1],q[2]+.2,0,['#e9e1d2','#fbf6ea','#efe8db','#dcd2c1'][k]); });
  G.scatola(0,AP,z-.1,30,.5,.16,0,'#f1eadc'); G.scatola(0,AP+.5,z-.1,30,.08,.24,0,'#fdf9ef'); for(i=-8;i<=8;i++) G.scatola(i*2.05+.2,AP,z-.02,.2,.5,.12,0,'#fdf9ef'); G.scatola(0,AP-.1,z-3,30,.1,6,0,'#d6cbb8');
  var ve=['#f4eddc','#efe6d2','#e8dcc4','#f6f1e4','#a8322a','#3f6d8e','#c9973f','#6f8455','#8a5a86','#b8674a','#d9b98a','#5c7d86'], cp=['#4a3323','#2c1c12','#6d5a48','#8a7a68','#b9b2a6','#7a4a26'];
  for(j=0;j<4;j++){ var y=AP+j*.44, zr=z-.75-j*.82; G.scatola(0,y,zr-.42,30,.46,.5,0,'#ece4d5'); G.scatola(0,y-.02,zr-.42,30,.03,.9,0,'#d9cfbf'); for(i=-15;i<=15;i++){ var px=i*.62+(j%2)*.31+(R()-.5)*.14, vuoto=R()<.05, q0=R(), q1=R(), q2=R(), q3=R(), q4=R(), q5=R(); if(Math.abs(px)>7.4||vuoto) continue;
      var alza=prot?Rp()<.92:q0<.13, v=ve[j===0?Math.floor(q1*4):Math.floor(q1*ve.length)], donna=j>1&&q2<.3, rb=Rp(), rb2=Rp(), rb3=Rp();
      var om=prot?Math.sin((prot-1)*2*pi/NP+rb2*9):0; PL.uomo(G,{x:px,y:y-(alza?0:.02),z:zr-(alza?-.02:.12),ry:-pi/2+(q3-.5)*.5-px*.03,alto:1.64+q4*.16,posa:alza?'parla':'siede',ritocca:!alza?{C:6,L:8+q5*8}:prot?(rb<.4?{Bd:[150+rb2*20+22*om,24,20+18*om],Bs:[146+rb3*20-22*om,24,24],L:4+3*om}:rb<.75?{Bd:[88+rb2*16+26*om,8,6+20*om],Bs:[20,14,60],L:10-4*om}:{Bd:[60+rb2*40+30*om,40,80],Bs:[60+rb3*40-30*om,40,80],L:-4+3*om}):{Bd:[120+q5*50,18,20],Bs:q1<.5?[118+q5*50,18,24]:[20,12,40]},veste:v,toga:!prot&&j===0&&q2<.6?'#efe8d8':undefined,manto:!prot&&j&&q3<.4?ve[4+Math.floor(q4*8)]:undefined,lunga:true,maniche:true,capelli:cp[Math.floor(q5*6)],barba:!donna&&q0<.35?1:0,donna:donna,fine:7}); } } }
function orme(G){ var R=dado(12), i; G.tipo=3; for(i=0;i<110;i++){ var x=(R()-.5)*8, z=-2+R()*4, a=R()*3.1; G.scatola(x,.005,z,.14+R()*.14,.008,.08,a,G.tono('#d4ac70',.05)); } G.tipo=0; }
function sfondoG(G){ podioG(G,0); orme(G); }
function baseG(){ return fondo('gl',sfondoG,.14); }
/* ---------- gladiatori: ciclo di 2,5 secondi. Metri della scena; i piedi d'appoggio restano fermi (cambiano posto solo con un passo alzato) ---------- */
var AF=2.2, SF=AF/1.75, ZR=.85, ZM=.7;
/* chiavi: [u, rx bacino, H, L, piede avanti, piede dietro, punta del tridente [x,y,z], Bd, Bs] */
var G0=[-1.5,.84,14,-1.05,-2.0,[-.18,1.3,1.2],[42,16,74],[52,24,44]];
var KR=[[0].concat(G0),[.1,-1.6,.8,12,-1.05,-2.0,[-.38,1.36,1.2],[30,16,88],[56,24,40]],[.24,-1.22,.756,28,-.42,-2.0,null,[38,30,58],[30,32,34]],[.31,-1.22,.756,28,-.42,-2.0,null,[38,30,58],[30,32,34]],[.46].concat(G0),
  [.56,-1.66,.84,8,-1.22,-2.22,[-.55,2.0,1.2],[78,14,56],[70,20,50]],[.66,-1.8,.82,0,-1.38,-2.36,[-.66,2.3,1.12],[104,14,46],[96,16,52]],[.74,-1.8,.82,0,-1.38,-2.36,[-.66,2.3,1.12],[104,14,46],[96,16,52]],
  [.86,-1.55,.84,12,-1.05,-2.1,[-.34,1.16,1.22],[40,16,76],[88,26,18]],[1].concat(G0)];
/* [u, rx, H, L, piede avanti, dietro, scudo [cx,cy,cz,gira], spada [avanti,su], Bd, Bs] */
var M0=[1.3,.8,15,.82,1.82,[.36,.76,-.42,.5],[.85,-.2],[18,20,72],[58,14,50]];
var KM=[[0].concat(M0),[.1].concat(M0),[.24,1.44,.756,18,.82,2.0,[.43,.88,-.4,.42],[.95,-.2],[34,26,80],[70,12,42]],[.31,1.44,.756,18,.82,2.0,[.43,.88,-.4,.42],[.95,-.2],[34,26,80],[70,12,42]],[.45].concat(M0),
  [.54,1.2,.84,6,.82,1.82,[.3,.8,-.44,.6],[-.3,.95],[158,28,36],[46,20,56]],[.66,.82,.76,24,.34,1.38,[.3,.72,-.44,.72],null,[96,18,24],[40,26,60]],[.74,.82,.76,24,.34,1.38,[.3,.72,-.44,.72],null,[96,18,24],[40,26,60]],[.9].concat(M0),[1].concat(M0)];
var SR=[1,-1.74,.9,3,-1.45,-2.08,[-1.3,2.62,1.05],[24,14,66],[8,16,30]], SM=[1,1.62,.9,4,1.3,1.98,[.2,.64,-.42,.5],[.3,-.95],[10,10,26],[28,14,44]];
function mixv(a,b,f){ return a.map(function(v,i){ return Array.isArray(v)?mixv(v,b[i],f):v+(b[i]-v)*f; }); }
function chiave(Kk,u){ var i=0; while(i<Kk.length-2&&u>=Kk[i+1][0]) i++; var a=Kk[i], b=Kk[i+1]; return [a,b,(u-a[0])/(b[0]-a[0])]; }
function alzata(a,b,f){ return Math.abs(a-b)<.01?0:Math.sin(pi*f); }
function pezzi(Kk,u,SF2,stop){ var c=chiave(Kk,u), a=c[0], b=c[1], f=sm(c[2]), o={rx:lerp(a[1],b[1],f),H:lerp(a[2],b[2],f),L:lerp(a[3],b[3],f),av:lerp(a[4],b[4],f),die:lerp(a[5],b[5],f),av_y:.17*alzata(a[4],b[4],f),die_y:.15*alzata(a[5],b[5],f),a:a,b:b,f:f};
  if(stop>0){ var s=sm(stop), av0=o.av, die0=o.die; o.rx=lerp(o.rx,SF2[1],s); o.H=lerp(o.H,SF2[2],s); o.L=lerp(o.L,SF2[3],s); o.av=lerp(av0,SF2[4],sm(stop*1.6-.6)); o.die=lerp(die0,SF2[5],sm(stop*1.6)); o.av_y=.15*Math.sin(pi*Math.max(0,Math.min(1,stop*1.6-.6))); o.die_y=.15*Math.sin(pi*Math.min(1,stop*1.6)); } return o; }
/* un combattente: dir +1 guarda a destra, -1 a sinistra; «avanti» e' la gamba sinistra */
function corpo(G,o,dir,z,extra){ var q=function(wx,wy){ return gamba(dir*(wx-o.rx)/SF,.066+wy/SF,o.H,7); };
  return PL.uomo(G,Object.assign({x:o.rx,y:0,z:z,ry:dir>0?0:pi,alto:AF,posa:'fermo',piedipiatti:true,fine:12,ritocca:{L:o.L,H:o.H,Bd:extra.Bd,Bs:extra.Bs,Gs:q(o.av,o.av_y),Gd:q(o.die,o.die_y),C:-o.L*.5},maniche:false},extra.o)); }
function penna(G){ return new PL.Penna(G,new T.Matrix4(),10); }
function mano(u,k){ return u.mani[k].clone().applyMatrix4(u.M); }
function scudoW(o,sc){ return V(o.rx-(sc[0]+.2)*SF,(sc[1]+.04)*SF,ZM-(sc[2]-.1)*SF); }      // il punto della faccia dello scudo dove arriva il tridente
function tridenteW(G,h,tip){ var q=tip.clone().sub(h).normalize(), base=tip.clone().addScaledVector(q,-.34), coda=tip.clone().addScaledVector(q,-2.25), lat=V(-q.y,q.x,0).normalize(), P=penna(G), k; if(coda.y<.03&&q.y>0) coda=tip.clone().addScaledVector(q,-(tip.y-.03)/q.y);
  P.arto(coda,base,.027,.027,'#6f4f2e'); for(k=-1;k<=1;k++){ var b=base.clone().addScaledVector(lat,k*.11); P.arto(base,b,.022,.019,'#8f959a'); P.arto(b,b.clone().addScaledVector(q,.34),.024,.005,'#aeb6ba'); } return {tip:tip,base:base,q:q}; }
function rete(G,u,av){ var P=penna(G), m=mano(u,1), n=7, r=8, i, j, gr=[], col='#8d7448', piombo='#5b5146', Rn=dado(77); for(i=0;i<=n;i++){ gr[i]=[]; for(j=0;j<=r;j++){ var k=(i/n-.5)*2, x, y, z; if(j<=2){ var f=j/2; x=m.x-.1*f+k*.008*(1+f*5)+(j===1?.03*Math.sin(i):0); y=m.y+(.07-m.y)*f*(2-f); z=m.z-.04+k*.01*(1+f*6); } else { var g2=(j-2)/(r-2), a=k*1.25; x=m.x-.12-g2*(.62-.16*k*k)*Math.cos(a*.6)+av*g2+(Rn()-.5)*.17; y=.012+.075*Rn()*Rn()*(1-g2*.5); z=m.z-.05+Math.sin(a)*(.16+.36*g2)+(Rn()-.5)*.17; } gr[i][j]=V(x,y,z); } }
  for(i=0;i<=n;i++) for(j=0;j<r;j++){ if(j<2){ if(i===1||i===3||i===5) P.arto(gr[i][j],gr[i][j+1],.011,.011,col,1); continue; } P.arto(gr[i][j],gr[i][j+1],.0065,.0065,col,1); if(i<n&&j>1) P.arto(gr[i][j+1],gr[i+1][j+1],.0065,.0065,col,1); }
  for(i=0;i<=n;i++) P.ell(gr[i][r],[.026,.018,.026],piombo); }
function imbraccia(um,gira){ var h=um.mani[1]; return [h.x-.12*Math.sin(gira),Math.max(.62,h.y),h.z-.12*Math.cos(gira),gira]; }
function bersaglio(){ var o=pezzi(KM,.27,SM,0), t=new S(), u=corpo(t,o,-1,ZM,{Bd:KM[2][8],Bs:KM[2][9],o:{}}); return scudoW(o,imbraccia(u,KM[2][6][3])); }
/* u da 0 a 1 = il ciclo; stop da 0 a 1 = abbassano le armi (il monaco); idle da 0 a 1 = fermi, ma vivi (respiro, l'arbitro che richiama) */
function duello(G,u,stop,senzaArbitro,idle){
  var r=pezzi(KR,u,SR,stop), m=pezzi(KM,u,SM,stop), s=sm(stop||0), w=idle==null?0:Math.sin(2*pi*idle), w2=idle==null?0:Math.sin(2*pi*idle+2)-Math.sin(2);
  if(idle!=null){ r.H+=.014*w; r.L+=3*w; m.H+=.014*w2; m.L+=2.5*w2; }
  var sc=mixv(m.a[6],m.b[6],m.f); if(s) sc=mixv(sc,SM[6],s);
  var ra=r.a, rb=r.b, tipDi=function(k){ return k[6]||null; }, bers=bersaglio();
  var T0=tipDi(ra)||[bers.x,bers.y,bers.z], T1=tipDi(rb)||[bers.x,bers.y,bers.z], tip=mixv(T0,T1,r.f); if(s) tip=mixv(tip,SR[6],s);
  var rBd=mixv(ra[7],rb[7],r.f), rBs=mixv(ra[8],rb[8],r.f); if(s){ rBd=mixv(rBd,SR[7],s); rBs=mixv(rBs,SR[8],s); } if(idle!=null){ rBd=[rBd[0]+7*w,rBd[1],rBd[2]+5*w]; tip=mixv(tip,[tip[0]+.04,tip[1]+.14,tip[2]],(w+1)/2-.5); }
  var ur=corpo(G,r,1,ZR,{Bd:rBd,Bs:rBs,o:{veste:'#2f7a62',orlo:'#e3c56a',cintura:'#c9a24a',corazza:'#dca67c',nudo:1,pelle:'#dca67c',capelli:'#3a261a'}}), hr=mano(ur,0);
  var tr=tridenteW(G,hr,V(tip[0],tip[1],tip[2]));
  rete(G,ur,(u>.74&&u<.96)?.45*Math.sin(pi*(u-.74)/.22*2)*(1-s):0);
  var mBd=mixv(m.a[8],m.b[8],m.f), mBs=mixv(m.a[9],m.b[9],m.f); if(s){ mBd=mixv(mBd,SM[8],s); mBs=mixv(mBs,SM[9],s); } if(idle!=null){ mBd=[mBd[0]+9*w2,mBd[1],mBd[2]+6*w2]; }
  var um=corpo(G,m,-1,ZM,{Bd:mBd,Bs:mBs,o:{veste:'#f0e6cf',orlo:'#a8322a',cintura:'#c9a24a',elmo:'#b9a35e',cresta:'#a8322a',corazza:'#cf966c',nudo:1,pelle:'#cf966c'}}), hm=mano(um,0);
  /* la spada: di solito segue la posa; nel colpo di mezzo (0,66-0,74) va a toccare l'asta del tridente, che la para */
  var dr=function(k){ return k[7]?V(-k[7][0],k[7][1],0).normalize():tr.tip.clone().addScaledVector(tr.q,-.62).sub(hm).normalize(); }, ds=dr(m.a).lerp(dr(m.b),m.f).normalize(); if(s) ds.lerp(V(-SM[7][0],SM[7][1],0).normalize(),s).normalize();
  var P=penna(G), lung=.92; if(u>.6&&u<.8&&!s){ var p=tr.tip.clone().addScaledVector(tr.q,-.62); lung=lerp(.92,Math.max(.7,Math.min(1.15,p.distanceTo(hm))),sm(1-Math.abs(u-.7)/.1)); }
  P.arto(hm.clone().addScaledVector(ds,.04),hm.clone().addScaledVector(ds,lung),.032,.012,'#c9ced2'); var lat=V(-ds.y,ds.x,0); P.arto(hm.clone().addScaledVector(lat,.08),hm.clone().addScaledVector(lat,-.08),.022,.022,'#c9a24a');
  var im=imbraccia(um,sc[3]); H.scudone(G,um,im[0],im[1],im[2],im[3]);
  if(!senzaArbitro) arbitro(G,u,s,idle); }
/* l'arbitro, dietro a destra: si sposta di lato a piccoli passi seguendo lo scontro, con la bacchetta; davanti a lui non passa niente */
var ARB=2.62;      /* sul telefono in piedi l'arbitro sta piu' vicino, o il bordo lo taglia */
function arbX(u){ return ARB+(ARB>2?.18:.08)*Math.sin(2*pi*u); }
function arbitro(G,u,s,idle){ var z=-1.45, ry=-pi/2-.34*(1-s), x=arbX(u), Ha=.9, w=idle==null?0:Math.sin(2*pi*idle);
  function piede(lato,off){ var f=fr(u*2+off), passo=Math.floor(u*2+off), t0=(passo-off)/2, a=arbX(t0), b=arbX(t0+.5), q=sm(Math.min(1,f/.4)); return {x:lerp(a,b,q)-lato*.15, y:f<.4?.09*Math.sin(pi*f/.4):0}; }
  var pd=piede(1,0), ps=piede(-1,.5);
  function ang(p,lato){ var lz=(x-p.x)/(SF*.955), b=(lz*lato-.09)/.6; var q=gamba(0,.066+p.y/SF,Ha,0); q[1]=Math.max(-14,Math.min(30,b/g)); return q; }
  var ua=PL.uomo(G,{x:x,y:0,z:z,ry:ry,alto:AF*.98,posa:'fermo',piedipiatti:true,fine:12,ritocca:{L:2,H:Ha,Bd:[lerp(62,20,s)+34*Math.max(0,w),34,lerp(62,30,s)],Bs:[lerp(24,8,s),14,lerp(46,20,s)+24*Math.max(0,-w)],Gd:ang(pd,1),Gs:ang(ps,-1)},veste:'#f1ead9',orlo:'#8d2f2a',clavi:true,cintura:'#8d2f2a',scarpe:'#4a2f1d',capelli:'#4a3323'}); /* tunica sotto il ginocchio: con la veste lunga i piedi sparivano e sembrava sospeso */
  var h=mano(ua,0), dir=V(-lerp(.45,.2,s),lerp(.9,-1,s),.1).normalize(), P=penna(G); P.arto(h.clone().addScaledVector(dir,-.2),h.clone().addScaledVector(dir,lerp(1.1,.85,s)),.022,.018,'#7a5a38'); }
/* ---------- il monaco: esce dalla porta del podio, corre sulla sabbia e si mette in mezzo ---------- */
var MZ0=-3.25, MZ1=.72, MV=2.25, ML=1.9, DUTY=.52, ENTRA=.6;
/* una gamba in moto a velocita' costante: dist = strada fatta (metri), ritorna [spostamento del piede rispetto al bacino, alzata] in metri della scena */
function andatura(dist,off,L,duty,alz){ var p=fr(dist/L+off); if(p<duty) return [L*duty/2-L*p,0]; var w=(p-duty)/(1-duty), q=w*w*(3-2*w); return [-L*duty/2+L*duty*q+(L*(1-duty))*(q-w)*0,alz*Math.sin(pi*w)]; }
function monacoStato(t){ var dur=(MZ1-MZ0)/MV, tt=Math.max(0,Math.min(dur,t)), dist=MV*tt, ferma=sm((t-dur)/.3), apre=sm((t-dur-.05)/.5); return {z:MZ0+dist,dist:dist,ferma:ferma,apre:apre,dur:dur,corre:t<dur}; }
function monaco(G,t,idle){ var m=monacoStato(t), s=AF/1.75, f=m.ferma, w=idle==null?0:Math.sin(2*pi*idle), w2=idle==null?0:Math.sin(2*pi*idle+pi), Ha=lerp(.85+.028*Math.cos(4*pi*m.dist/ML),.9,f);
  function leg(off,sta){ var a=andatura(m.dist,off,ML,DUTY,.3); return gamba(lerp(a[0],sta,f)/s,.066+lerp(a[1],0,f)/s,Ha,7); }
  var sw=Math.sin(2*pi*m.dist/ML);
  var ry=-pi/2+.5*f; if(f>.01){ var tp=G.tipo; G.tipo=3; [-1,1].forEach(function(l){ var cx=Math.cos(ry), cz=-Math.sin(ry), px=l*.15*-cz, pz=l*.15*cx; G.cilindro(px+cx*.07,.004,m.z+pz+cz*.07,.17,.004,'#b08f58',14); }); G.tipo=tp; }
  var u=PL.uomo(G,{x:0,y:0,z:m.z,ry:ry,alto:AF,posa:'fermo',piedipiatti:true,fine:12,ritocca:{L:lerp(13,0,f),H:Ha,C:lerp(-8,-4,f),Gd:leg(0,.1),Gs:leg(.5,-.12),
      Bd:[lerp(lerp(38*sw+8,8,f),52,m.apre)+14*w,lerp(lerp(12,14,f),56,m.apre)+7*w,lerp(lerp(56,30,f),62,m.apre)-12*w],Bs:[lerp(lerp(-38*sw+8,8,f),14,m.apre)+9*w2,lerp(lerp(12,14,f),68,m.apre)+6*w2,lerp(lerp(56,30,f),22,m.apre)-8*w2]},
    veste:'#54402f',lunga:true,calzoni:'#8a6a4c',scarpe:'#3a2517',cintura:'#d8c08a',barba:2,barbacol:'#4a382a',capelli:'#4a382a'}); }
/* ---------- tavole ---------- */
function fotog(nome,f,vista,L,A,sc){ Q[nome]=function(){ var G=baseG(); PL.scala=.14; f(G); return quadro(G,vista,OG,L,A); }; }
Q.arena_gl=function(){ return quadro(baseG(),VG,OG,1350,900); }; Q.arena_gl_q=function(){ return quadro(baseG(),VGq,OG,1080,940); };
['','B','C','D','E','F','G','H','I','J','K','L'].map(function(l,i){ return [l,i+1]; }).forEach(function(p){ var f=function(){ return fondo('glp'+p[0],function(G){ podioG(G,p[1]); orme(G); },.14); }; Q['arena_glp'+p[0]]=function(){ return quadro(f(),VG,OG,1350,900); }; Q['arena_glp'+p[0]+'_q']=function(){ return quadro(f(),VGq,OG,1080,940); }; });
var NF=60;
[['',VG,1350,900],['q',VGq,1080,940]].forEach(function(v){ var i;
  for(i=0;i<NF;i++) (function(i){ fotog('gg'+v[0]+due(i),function(G){ ARB=v[0]?1.9:2.62; duello(G,i/NF,0); },v[1],v[2],v[3]); })(i);
  /* la scena del monaco, tutta intera: 0-59 si combatte e lui entra, 60-83 si fermano, 84-107 fermi ma vivi (ciclo di un secondo) */
  for(i=0;i<108;i++) (function(i){ fotog('sq'+v[0]+due(i,3),function(G){ ARB=v[0]?1.9:2.62; var sec=i<60?i/24:i<84?2.5+(i-59)/24:3.5+(i-84)/24, p=i<84?null:(i-84)/24; duello(G,i<60?i/60:0,i<60?0:i<84?(i-59)/24:1,0,p); if(sec>=ENTRA) monaco(G,sec-ENTRA,p); },v[1],v[2],v[3]); })(i); });
/* la scena intera a un istante, per controllare */
fotog('pg_a',function(G){ duello(G,.27,0); },VG,1350,900); fotog('pg_b',function(G){ duello(G,.7,0); },VG,1350,900); fotog('pg_c',function(G){ monaco(G,2.6); duello(G,0,1); },VG,1350,900); fotog('pg_d',function(G){ monaco(G,.6); duello(G,.56,0); },VGq,1080,940); fotog('pg_f',function(G){ monaco(G,1.5); duello(G,.27,0); },VG,1350,900); fotog('pg_g',function(G){ duello(G,.26,0); },VGq,1080,940); fotog('pg_e',function(G){ monaco(G,.05); duello(G,.02,0); },VGq,1080,940);
/* ---------- fogli a griglia: ogni casella una figura, ripresa con la stessa inclinazione della scena, coi piedi nel punto (ax,ay) della casella ---------- */
function trasla(G,da,dc,dx,dz){ for(var i=da;i<G.p.length;i+=3){ G.p[i]+=dx; G.p[i+2]+=dz; } (G.corpi||[]).slice(dc).forEach(function(q){ q[1].premultiply(new T.Matrix4().makeTranslation(dx,0,dz)); }); }      /* i corpi lisci stanno a parte (corpi.js), con la loro matrice */
function griglia(nome,o){ Q[nome]=function(){ var G=new S(), W=o.cols*o.wm, Ht=o.rows*o.hm, SEn=Math.sin(o.el*g), i, j; PL.scala=o.sc||.1;
    for(i=0;i<o.rows;i++) for(j=0;j<o.cols;j++){ var da=G.p.length, dc=(G.corpi||[]).length; if(o.fa(G,j,i)===false) continue; trasla(G,da,dc,(j+o.ax)*o.wm-W/2,-(Ht/2-(i+o.ay)*o.hm)/SEn); }
    return quadro(G,{cx:0,cz:0,w:W,y:0,el:o.el},{velo:0,raggio:Math.max(W,Ht/SEn)*.6,nb:.02,ombraterra:o.ombra||.3,ombra:4096},Math.round(W*o.px),Math.round(Ht*o.px)); }; }
/* persone che camminano: 32 pose per un ciclo di due passi (L metri), sulle direzioni date (gradi; 0 = verso destra, 90 = verso chi guarda) */
var VESTI=[['#e9dfca',null,'#7a5a3a'],['#8d3b34',null,'#4a2f1c'],['#4f6f7a','#d9c7a5','#2c1c12'],['#b8893f',null,'#5a3b24']];
function camminatore(G,dirG,f,L,alto,o){ var s=alto/1.75, dist=f*L, Ha=.87+.025*Math.cos(4*pi*f);
  function leg(off){ var a=andatura(dist,off,L,.6,.17*s); return gamba(a[0]/s,.066+a[1]/s,Ha,6); }
  var sw=Math.sin(2*pi*f);
  return PL.uomo(G,Object.assign({x:0,y:0,z:0,ry:-dirG*g,alto:alto,posa:'fermo',piedipiatti:true,fine:8,ritocca:{L:6,H:Ha,Gd:leg(0),Gs:leg(.5),Bd:[24*sw+4,10,30],Bs:[-24*sw+4,10,30]}},o)); }
var PL_W={L:2.0,alto:2.55,dirI:[238,250,262,270,278,290,302],wm:48/18,hm:64/18,px:18};
VESTI.forEach(function(v,k){ griglia('gente'+k,{cols:32,rows:PL_W.dirI.length,wm:PL_W.wm,hm:PL_W.hm,px:PL_W.px,el:24,ax:.5,ay:52/64,fa:function(G,f,h){ camminatore(G,PL_W.dirI[h],f/32,PL_W.L,PL_W.alto,{veste:v[0],manto:v[1]||undefined,capelli:v[2],lunga:k!==3}); }}); });
/* gli operai: portano una cesta o un blocco sulla spalla (8 direzioni), tirano la fune, martellano. 24 pose */
var OP={L:1.8,alto:2.55,dir:[0,45,90,135,180,225,270,315],wm:64/18,hm:72/18,px:18};
function operaio(k){ return {veste:['#f3ecdc','#8f3b2c','#3f5f7c','#efe4cb'][k%4],capelli:'#2c1c12',lunga:false,cintura:'#5a3b24',calzoni:k%2?'#5a3e2c':undefined}; }
griglia('operai_c',{cols:32,rows:8,wm:OP.wm,hm:OP.hm,px:OP.px,el:24,ax:.5,ay:58/72,fa:function(G,f,h){ var s=OP.alto/1.75, p=f/32, u=camminatore(G,OP.dir[h],p,OP.L,OP.alto,Object.assign(operaio(h),{ritocca:{L:14,H:.85+.02*Math.cos(4*pi*p),Gd:gamba(andatura(p*OP.L,0,OP.L,.6,.17*s)[0]/s,.066+andatura(p*OP.L,0,OP.L,.6,.17*s)[1]/s,.85+.02*Math.cos(4*pi*p),6),Gs:gamba(andatura(p*OP.L,.5,OP.L,.6,.17*s)[0]/s,.066+andatura(p*OP.L,.5,OP.L,.6,.17*s)[1]/s,.85+.02*Math.cos(4*pi*p),6),Bd:[62,44,112],Bs:[20+10*Math.sin(2*pi*p),12,40],C:-6}}));
    var sp=V(0,(.85+.55)*1,.24).applyMatrix4(u.M), a=-OP.dir[h]*g; G.tipo=1; G.scatola(sp.x,sp.y,sp.z,.6,.38,.42,a,h%2?'#e3cfa4':'#d2b58a'); G.tipo=0; }});
function tira(G,f,dir,k){ var w=Math.sin(2*pi*f), u=PL.uomo(G,Object.assign({x:0,y:0,z:0,ry:-dir*g,alto:OP.alto,posa:'fermo',piedipiatti:true,fine:8,ritocca:{L:-6-12*w,H:.8-.02*w,Gd:gamba(.34+.07*w,.066,.8-.02*w,8),Gs:gamba(-.14+.07*w,.066,.8-.02*w,8),Bd:[82+10*w,6,26-18*w],Bs:[74+10*w,6,34-18*w],C:4}},operaio(k))); return u; }
griglia('operai_t',{cols:24,rows:4,wm:OP.wm,hm:OP.hm,px:OP.px,el:24,ax:.5,ay:58/72,fa:function(G,f,r){ tira(G,fr(f/24+(r%2)*.5),r<2?0:180,r); }});
griglia('operai_m',{cols:24,rows:4,wm:OP.wm,hm:OP.hm,px:OP.px,el:24,ax:.5,ay:58/72,fa:function(G,f,r){ var p=f/24, su=p<.62?sm(p/.62):1-sm((p-.62)/.14), dir=[30,150,70,110][r], u=PL.uomo(G,Object.assign({x:0,y:0,z:0,ry:-dir*g,alto:OP.alto,posa:'fermo',piedipiatti:true,fine:8,ritocca:{L:24-12*su,H:.84,Gd:gamba(.22,.066,.84,8),Gs:gamba(-.2,.066,.84,8),Bd:[40+100*su,14,30+55*su],Bs:[50,14,46],C:12}},operaio(r+1)));
    var h=mano(u,0), a=-dir*g, av=V(Math.cos(a),0,-Math.sin(a)), dm=av.clone().multiplyScalar(1-su*.9).add(V(0,-.5+1.4*su,0)).normalize(), P=penna(G), fine=h.clone().addScaledVector(dm,.42); P.arto(h,fine,.035,.035,'#7a5a38'); P.arto(fine.clone().add(V(-.1*av.z,0,.1*av.x)),fine.clone().add(V(.1*av.z,0,-.1*av.x)),.1,.1,'#5f6468');
    var w=V(Math.cos(a)*.75,0,-Math.sin(a)*.75); G.tipo=1; G.scatola(w.x,0,w.z,.62,.62,.62,a,'#dcc7a0'); G.tipo=0; }});
/* ---------- i gladiatori piccoli per il quadro del pubblico: stesso ciclo, senza fondo ---------- */
griglia('glad_p',{cols:10,rows:6,wm:5.4,hm:3.6,px:40,el:17,ax:.5,ay:.84,sc:.14,fa:function(G,c,r){ duello(G,(r*10+c)/60,0,1); }});
/* ---------- la battaglia navale: due galee grandi per parte, voga in 32 pose; l'acqua senza navi e' una tavola a parte ---------- */
var NA={sperone:'#6e5128',scafo:'#8a2f22',fascia:'#e8b94f',vela:'#f6ecd6',segno:'#b5281f',drappo:'#c22f24',tenda:'#c23a2c',bordo:'#54251a'}, NB={sperone:'#6e5128',scafo:'#2f5548',fascia:'#e0d08a',vela:'#e6eadc',segno:'#1f6a52',drappo:'#2c7a5c',tenda:'#3f7a5a',bordo:'#1f3a30',poppa:'#2a4a40'};
var NK=.95;
H.griglia=griglia; griglia('navi',{cols:8,rows:8,wm:24,hm:17,px:12,el:48,ax:.5,ay:.7,sc:.3,ombra:.34,fa:function(G,c,r){ var n=r*8+c, b=n>=32, f=(n%32)/32; H.nvGalea(G,{x:0,y:.05,z:0,ry:b?pi:0,k:NK,col:b?NB:NA,fine:8,voga:f,vela:false,casotto:true,scudi:b?['#2c7a5c','#e6eadc']:['#c22f24','#e8b94f'],gonfia:1.1,remo:.9}); }});
/* i soldati sui ponti: 16 pose dell'affondo di lancia, riga 0 guarda a destra (Corinzi), riga 1 a sinistra (Corciresi) */
griglia('marinai',{cols:16,rows:2,wm:6.4,hm:5,px:12,el:48,ax:.5,ay:.8,sc:.14,ombra:.3,fa:function(G,c,r){ var a=Math.sin(2*pi*c/16), av=Math.max(0,a), col=r?['#2c7a5c','#e6eadc']:['#c22f24','#e8b94f'];
  PL.uomo(G,{x:0,y:0,z:0,ry:r?pi:0,alto:3.6,posa:'fermo',piedipiatti:true,fine:8,ritocca:{L:8+14*av,H:.83,Gd:gamba(.26,.066,.83,8),Gs:gamba(-.22,.066,.83,8),Bd:[40+52*av+14*a,16,86-62*av],Bs:[62,18,52],C:-4},veste:col[0],orlo:col[1],elmo:'#b9a35e',cresta:col[0],lancia:[1,.16,0],asta:[1.5,.9],scudo:{tondo:true,k:.8,col:col[0],bordo:col[1]},maniche:false,corazza:col[0]}); }});
/* ---------- da vicino: la facciata sud con gli ingressi (inaugurazione) e col ponteggio (restauri) ---------- */
var VZ={cx:0,cz:80,w:90,y:18,el:24}, VZq={cx:0,cz:80,w:60,y:18,el:24};
function inz(G){ H.Q.inaugurazione.f(G); }
Q.inz=function(){ return quadro(fondo('inz',inz,.55),VZ,{velo:0,raggio:90},1350,900); }; Q.inz_q=function(){ return quadro(fondo('inz',inz,.55),VZq,{velo:0,raggio:70},1080,940); };
/* dove passano e lavorano gli operai della pagina (COL_PORTA, COL_TIRA, COL_BATTE): li' i blocchi sparsi per terra non si mettono, o le figure ci camminano dentro */
var OPSTA=[[-12,108,4,108],[-6,112,12,112],[-32,112,-16,112],[-20,116,-2,116],[2,97,2,105],[11,97,11,105],[-9,96,-9,103],[-31,104.3,-37,104.3],[-17,105.5],[7,101],[14,109],[-36,113],[-4,100.5],[-13.2,101.2,-11.8,102.8]];
function occupato(x,z,r){ return OPSTA.some(function(q){ var ax=q[0],az=q[1],dx=q.length>2?q[2]-ax:0,dz=q.length>2?q[3]-az:0, t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1))); return Math.hypot(x-ax-dx*t,z-az-dz*t)<r+1.5; }); }
function rez(G){ G.scatola=function(x,y,z,sx,sy,sz,ry,col){ if(y<1&&sy<4&&sx<4.5&&sz<4.5&&z>90&&z<125&&occupato(x,z,Math.hypot(sx,sz)/2)) return this; return H.S.prototype.scatola.call(this,x,y,z,sx,sy,sz,ry,col); };
  H.Q.restauri.f(G); delete G.scatola;
  /* una gru a terra col suo argano, davanti al ponteggio, e le ceste di materiale */ H.gruSu(G,-21,.35,102,17,0,1); G.tipo=6; G.scatola(-29,.35,104,3.2,1.6,2.2,0,K.LE); G.tipo=1; G.scatola(-13,.35,103,3,1.5,2.4,.3,'#e3cfa4'); G.scatola(12,.35,105,3.4,1.4,2.4,-.2,'#d2b58a'); G.tipo=0; }
var VR={cx:-8,cz:92,w:80,y:12,el:24}, VRq={cx:-19,cz:92,w:50,y:7,el:24};
Q.rez=function(){ return quadro(fondo('rez',rez,.55),VR,{velo:0,raggio:85},1350,900); }; Q.rez_q=function(){ return quadro(fondo('rez',rez,.55),VRq,{velo:0,raggio:70},1080,940); };
/* i restauri, veduta intera: il Colosso intero dentro il quadro, non tagliato dal bordo */
(function(){ var f=Q.restauri.f, op=Q.restauri.op; Q.restauri=chiusa(f,{cx:-18,cz:-21.6,w:290},op); Q.restauri_v=function(){ var r=chiusa(f,{cx:-22,cz:-21.6,w:252},op)(); r.L=810; r.A=1080; return r; }; })();
/* la battaglia navale piu' da vicino: le navi devono vedersi */
(function(){ var f=Q.acqua.f; Q.acqua=chiusa(f,{cx:0,cz:-6,w:112}); Q.acqua_v=function(){ var r=chiusa(f,{cx:0,cz:-6,w:72})(); r.L=810; r.A=1080; return r; }; })();
})();
