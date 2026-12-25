/* «Il cielo, il fiume, la malattia», 590: i sette cortei di Gregorio (Gregorio di Tours, Storie X, 1, letto nel testo latino il 25 dicembre 2026: clero, abati con i monaci, badesse con le monache, bambini, laici, vedove, donne sposate).
   'santamaria', 'santamaria-v': la piazza davanti alla basilica, dalle misure del modello della città (js/monumenti.js, mariamaggiore: Krautheimer; altezze, finestre della facciata e portico sono schema).
   'fila_<gruppo><persona>': una persona in nove pose per tre direzioni (sei passi, ferma, in preghiera); le foglia src/plastico/cortei.py nel foglio img/infografiche/cortei/gente.webp.
   Vesti da src/testi/dossier/ricerca-18-5-persone.md e src/testi/vita-roma-fonti.md: dalmatica bianca e pianeta castagna, monaci in bruno e grigio, la vedova Turtura in scuro (528), cuffia e velo bianchi delle sposate, tuniche giallo scuro dei laici; le tinte delle monache e dei bambini sono una scelta nostra. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function mix(a,b,t){ return '#'+new THREE.Color(a).lerp(new THREE.Color(b),Math.max(0,Math.min(1,t))).getHexString(); }
/* il passo: n da 0 a 5 */
function passo(n,mani){ var t=n/6*2*PI, s=Math.sin(t), c=Math.cos(t), q={L:4,C:mani?10:2,H:.905+.012*Math.cos(2*t),Gd:[25*s,4,6+36*Math.max(0,c)],Gs:[-25*s,4,6+36*Math.max(0,-c)]};
  if(mani){ q.Bd=[34,-9,92]; q.Bs=[34,-9,92]; } else { q.Bd=[-20*s,9,20]; q.Bs=[20*s,9,20]; } return q; }
var PREGA={L:-2,C:-14,Bd:[68,34,74],Bs:[68,34,74]};
/* [veste, altro]: due persone per gruppo */
var GENTE={
  clero:[{veste:'#efe6d2',lunga:1,orlo:'#8c2435',manto:'#7a4a2e',mantoLungo:.98,capelli:'#6a5242',barba:1},{veste:'#f2ead8',lunga:1,orlo:'#8c2435',capelli:'#3a2a20',manto:'#8a5a34',mantoLungo:.92}],
  monaci:[{veste:'#6f5a47',lunga:1,manto:'#54443a',mantoLungo:1.1,capelli:'#4a3a2e',barba:2,cintura:'#3a2c20'},{veste:'#85796a',lunga:1,manto:'#675c50',mantoLungo:1.1,capelli:'#8d857b',barba:2,cintura:'#3a2c20'}],
  monache:[{veste:'#8f8a92',lunga:1,donna:1,velo:'#d9d3c6',veloLungo:.8,capelli:'#5a4636'},{veste:'#7f7a84',lunga:1,donna:1,velo:'#cfc8ba',veloLungo:.8,capelli:'#5a4636'}],
  bambini:[{veste:'#d9b25e',alto:1.22,capelli:'#5a3d26',calzoni:'#d6a078'},{veste:'#b9c08a',alto:1.12,capelli:'#8a5f38',calzoni:'#d6a078'}],
  laici:[{veste:'#c99a45',calzoni:'#8c7452',capelli:'#33241a',manto:'#6e4a2c',mantoLungo:.8},{veste:'#d6b06a',calzoni:'#7d6a50',capelli:'#6b4a30',barba:1}],
  vedove:[{veste:'#3c3036',lunga:1,donna:1,velo:'#2c2329',veloLungo:.95,capelli:'#7a6a60'},{veste:'#4a3a3c',lunga:1,donna:1,velo:'#33282c',veloLungo:.95,capelli:'#8a7a70'}],
  spose:[{veste:'#b5533c',lunga:1,donna:1,orlo:'#e8c878',velo:'#f6f0e4',veloLungo:.6,capelli:'#4a3020'},{veste:'#3f7f86',lunga:1,donna:1,orlo:'#e8c878',velo:'#f6f0e4',veloLungo:.55,capelli:'#6a4428'}]
};
PL.cortei={ordine:Object.keys(GENTE),pose:8,dir:[-15,35,72]};
var OZ={nb:.04,sole:[-.62,.62,.5],csole:[1.2,1.02,.82],ccielo:[.58,.68,.88],isole:1.15,icielo:.95,amb:.22,espo:1.08,ombra:1024};
function fila(k,j){ return function(){ var G=new S(), n, d, i=0, o=GENTE[k][j], mani=k!=='bambini'&&k!=='laici'||j===1; PL.cortei.dir.forEach(function(a){ for(n=0;n<8;n++){ var p=n<6?passo(n,mani):n===6?{C:mani?12:2,Bd:mani?[34,-9,92]:[8,9,24],Bs:mani?[34,-9,92]:[4,9,24]}:PREGA; PL.uomo(G,Object.assign({x:i*1.5,z:0,y:0,ry:a*PI/180,posa:'fermo',alto:1.74,fine:13},o,{ritocca:p})); i++; } });
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:(i-1)*.75,cz:0,w:i*1.5,el:12,y:.92,D:60},opzioni:Object.assign({},OZ,{raggio:22,ombra:4096}),L:i*78,A:112}; }; }
/* ---- la piazza ---- */
function albero(G,x,z,h,seme){ var R=dado(seme), P=new PL.Penna(G,M0(),10), i; G.tipo=6; P.arto(V(x,-.1,z),V(x+h*.03,h*.5,z),h*.04,h*.026,'#7a5a3e'); for(i=0;i<5;i++){ var b=i*1.3+R(); P.arto(V(x+h*.02,h*.36,z),V(x+Math.cos(b)*h*.17,h*.62,z+Math.sin(b)*h*.17),h*.018,h*.008,'#7a5a3e'); } G.tipo=3; P=new PL.Penna(G,M0(),11); for(i=0;i<230;i++){ var a=R()*6.28,q=Math.sqrt(R()),u=R(),w=.4+u*.56; q*=h*.33*(Math.sin((w-.34)/.66*PI)*.9+.2); P.ell(V(x+Math.cos(a)*q,h*w,z+Math.sin(a)*q),[h*.046,h*.034,h*.046],G.tono('#7a8f4c',.4),[R(),R(),R()]); } G.tipo=0; }
function casa(G,x,z,sx,h,sz,ry,col,seme){ var R=dado(seme), n=Math.max(1,Math.round(sx/3.2)), c=Math.cos(ry), s=Math.sin(ry), i; G.tipo=2; G.scatola(x,-.2,z,sx,h+.2,sz,ry,col); G.tipo=4; G.tetto(x,h,z,sx,sz,sz*.24,ry,'#b8683f',col,.35); G.tipo=0;
  for(i=0;i<n;i++){ var u=(i+.5)/n*sx-sx/2, v=sz/2+.03; G.scatola(x+u*c+v*s,h*.6,z-u*s+v*c,.85,1.15,.08,ry,'#4a3626'); if(i===Math.floor(n/2)) G.scatola(x+u*c+v*s,0,z-u*s+v*c,1.3,2.3,.08,ry,'#5a4028'); } G.tipo=0; }
function piazza(vista,L,A){ return function(){ PL.scala=.34; var G=new S(), R=dado(21), x, z, i, k, MA='#c08f63', MC='#d2a87c', TR='#e2d3b4', p=1.2;
  G.tipo=3; for(x=-90;x<90;x+=p) for(z=-110;z<26;z+=p){ var via=Math.min(Math.abs(x)*.6+Math.max(0,-z-24)*3, Math.abs(z+5+Math.sin(x*.09)*2.4)), n=Math.sin(x*.31+Math.sin(z*.23)*1.7)*.5+.5, c=mix(mix('#b4b46a','#8d9b55',n),'#c9b78c',.25); if(via<8.5) c=mix(mix('#cdb48a','#bda27a',n),c,Math.max(0,(via-6)/2.5)); var h=function(a,b){ return .05*Math.sin(a*.21)*Math.sin(b*.19); }; G.quad([x,h(x,z),z],[x,h(x,z+p),z+p],[x+p,h(x+p,z+p),z+p],[x+p,h(x+p,z),z],c); }
  /* il sagrato di lastre */
  G.tipo=7; for(z=-23.4;z<-13;z+=1.3) for(x=-14.5+((z*10|0)%2?0:.6);x<14;){ var w=1.2+R()*.9; G.scatola(x+w/2,.0,z+.65,Math.min(w,14.6-x)-.04,.12+R()*.015,1.26,0,G.tono('#cfc3a8',.12)); x+=w; }
  /* la basilica: navata, navatelle, tetti */
  var zf=-30, lu=73, nv=8.85, an=17.5, hn=16.2, ha=8.4, zm=zf-lu/2; G.tipo=2;
  G.pannello([-nv,zf],[nv,zf],0,hn,[{u:nv,w:2.6,b:0,h:4.8,arco:false},{u:nv-6.8,w:1.7,b:10.4,h:3.3,arco:true},{u:nv-3.4,w:1.7,b:10.4,h:3.3,arco:true},{u:nv,w:1.7,b:10.4,h:3.3,arco:true},{u:nv+3.4,w:1.7,b:10.4,h:3.3,arco:true},{u:nv+6.8,w:1.7,b:10.4,h:3.3,arco:true}],.9,[0,1],MC);
  G.scatola(0,0,zf-1.2,17,16,.2,0,'#4c3a2c');      // il buio dietro le finestre
  [1,-1].forEach(function(s){ G.scatola(s*(nv-.45),0,zm-.5,.9,hn,lu-1,0,MA); G.pannello(s>0?[nv,zf]:[-an,zf],s>0?[an,zf]:[-nv,zf],0,ha,[{u:4.3,w:1.9,b:0,h:3.6,arco:false}],.8,[0,1],MA); G.scatola(s*(nv+an)/2,0,zf-.9,8,7.5,.2,0,'#4c3a2c'); G.scatola(s*(an-.4),0,zm,.8,ha-1.6,lu,0,MA);
    G.tipo=4; G.quad([s*(an+.5),ha-2.0,zf+.4],[s*(an+.5),ha-2.0,zf-lu],[s*nv,ha+2.3,zf-lu],[s*nv,ha+2.3,zf+.4],'#b8683f'); G.tipo=2; G.tri([s*an,ha-1.9,zf],[s*nv,ha-1.9,zf],[s*nv,ha+2.2,zf],MA);
    for(k=0;k<21;k++) G.scatola(s*(nv+.02),10.6,zf-2.6-k*3.33,.1,3.5,1.9,0,'#5a4634'); });
  G.tipo=4; G.tetto(0,hn,zm,lu+.9,nv*2,4.6,PI/2,'#b8683f',MC,.55); G.tipo=2; G.tri([-nv,hn,zf+.5],[nv,hn,zf+.5],[0,hn+4.35,zf+.5],MC); G.tipo=0; G.scatola(0,hn-.12,zf+.3,nv*2+.5,.3,.55,0,TR); G.cilindro(0,hn+1.9,zf+.02,.1,.01,MC,8);
  /* il portico: 26 x 9 m, quattro sostegni a coppie di colonne */
  G.tipo=1; G.scatola(0,0,-25.6,26.4,.34,9.2,0,'#cfc3a8'); G.tipo=0; [-12.2,-4.3,4.3,12.2].forEach(function(xc){ [-.62,.62].forEach(function(d){ var xx=xc+d; G.scatola(xx,.34,-21.8,1.0,.24,1.0,0,TR); G.cilindro(xx,.58,-21.8,.4,4.7,G.tono('#d9cdb6',.1),14,.34); G.cilindro(xx,5.2,-21.8,.36,.5,'#e9dfc8',14,.56); G.scatola(xx,5.68,-21.8,1.12,.16,1.12,0,'#e9dfc8'); }); });
  G.scatola(0,5.84,-21.8,26.6,.95,1.0,0,TR); G.scatola(0,6.79,-21.7,27.1,.28,1.4,0,'#efe4cb'); G.tipo=4; G.quad([-13.4,7.05,-20.9],[13.4,7.05,-20.9],[13.4,9.2,-30],[-13.4,9.2,-30],'#b8683f'); G.tipo=2; [1,-1].forEach(function(s){ G.scatola(s*12.9,.3,-26.2,.7,6.4,7.4,0,MA); G.tri([s*13.2,6.7,-21.2],[s*13.2,6.7,-30],[s*13.2,9.1,-30],MA); }); G.tipo=0;
  /* attorno: muri d'orto, case, alberi (schema) */
  G.tipo=1; G.scatola(-34,0,-16,26,1.9,.6,.12,'#b9a27c'); G.scatola(35,0,-15,28,2.1,.6,-.1,'#b9a27c'); G.tipo=0;
  casa(G,-40,-30,13,6.2,8,.22,'#c9a27a',3); casa(G,-29,-46,10,7.4,8,.1,'#bb8f68',4); casa(G,41,-29,14,5.6,8,-.2,'#c4a07c',5); casa(G,30,-48,11,7.8,8,-.05,'#b98c64',6); casa(G,-58,-22,12,5,8,.4,'#b98c64',7); casa(G,60,-20,13,5.4,8,-.42,'#c9a27a',8);
  [[-24.5,-24,7.5],[25,-23,8],[-48,-12,7],[47,-9,7.4],[-33,-9,5.6],[-66,-40,9],[64,-42,9],[33.5,-6,5.2]].forEach(function(t,j){ albero(G,t[0],t[1],t[2],31+j); });
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:vista,opzioni:Object.assign({},OZ,{raggio:62,ombra:4096}),L:L,A:A}; }; }
/* la stessa camera di CORTEI_VISTA in js/infografiche.js */
var Q={santamaria:piazza({fov:30,da:[0,7.6,36],a:[0,5.4,-10],cx:0,cz:-20,w:90},1640,860), 'santamaria-v':piazza({fov:31,da:[0,7.6,38],a:[0,5,-10],cx:0,cz:-20,w:90},1080,930)};
PL.cortei.ordine.forEach(function(k){ [0,1].forEach(function(j){ Q['fila_'+k+j]=fila(k,j); }); });
PL.opere.cortei={quadri:Q};
})();
