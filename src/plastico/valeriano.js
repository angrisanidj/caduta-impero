/* La cattura di Valeriano, 260. Tavole per l'infografica: assedio, esercito, battaglia, cattura, marcia, sgabello.
   Shapur (corona a merli col grande globo, capelli a masse ai lati, barba, collana, brache larghe) e l'imperatore (tunica corta, mantello sulle spalle, corona d'alloro) seguono il rilievo di Naqsh-e Rostam;
   il gesto del re che tiene l'imperatore per il polso viene dallo stesso rilievo. Colori, luoghi, numero e pose degli altri sono schemi. Rossi i Romani, zafferano i Persiani: i colori dicono la parte */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function suolo(x,z){ return .13*Math.sin(x*.31+1)*Math.sin(z*.27)+.05*Math.sin(x*1.1+z*.8); }
function mac(x,z){ return .5+.28*Math.sin(x*.21+Math.sin(z*.17)*1.7)+.22*Math.sin(z*.37+1+Math.sin(x*.3)); }
function steppa(G,A,p,ciuffi){ G.tipo=3; var R=dado(5), a0=new THREE.Color('#d2b98a'), b0=new THREE.Color('#b39a63'); for(var x=-A;x<A;x+=p) for(var z=-A*1.7;z<A*.8;z+=p){ var c='#'+a0.clone().lerp(b0,Math.max(0,Math.min(1,mac(x,z)))).getHexString(); function q(a,b){ return [a,suolo(a,b),b]; } G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),c); }
  for(var i=0;i<(ciuffi||900);i++){ var a=(R()-.5)*A*1.5, b=-A+R()*A*1.5, n=3+Math.floor(R()*4); for(var k=0;k<n;k++){ var h=.1+R()*.22, u=a+(R()-.5)*.2, w=b+(R()-.5)*.12; G.tri([u-.024,suolo(u,w),w],[u+.024,suolo(u,w),w],[u+(R()-.5)*.16,suolo(u,w)+h,w],G.tono(R()<.5?'#a99a55':'#8f8a4a',.18)); } }
  for(i=0;i<110;i++){ var sx=(R()-.5)*A*1.5, sz=-A+R()*A*1.5, sr=.06+R()*.15; new PL.Penna(G,M0(),6).ell(V(sx,suolo(sx,sz)+sr*.3,sz),[sr*1.3,sr*.7,sr],G.tono('#b3a283',.2)); } G.tipo=0; }
var RO={varia:{maglia:.5,clavi:'#e2c27a',barba:.4,capelli:['#4a3323','#2f2018','#6b4a2c']},veste:'#b0372c',calzoni:'#6d5238',elmo:'#b9bfc2',cresta:'#cda23e',scudo:{col:'#a82a22',bordo:'#e6cb84'}}, PE={varia:{maglia:.12,ferro:'#b98f4a',clavi:'#8c2f4a',elmi:['#7b4a26','#8d5a2f','#6a3f22']},veste:'#dc9226',orlo:'#f0dcae',calzoni:'#efe2c2',elmo:'#7b4a26',cresta:false,lunghi:1,barba:1,capelli:'#2a1d15',pelle:'#c98f66',maniche:true};
function rom(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:suolo(x,z),ry:ry,posa:posa,lancia:true,fine:12},RO,o||{})); }
function per(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:suolo(x,z),ry:ry,posa:posa,fine:12},PE,o||{})); }
function percav(G,x,z,ry,passo,o){ return PL.cavaliere(G,Object.assign({x:x,z:z,y:suolo(x,z),ry:ry,passo:passo,lancia:passo?[1,.12,0]:true,asta:[1.7,1],fine:10,cavallo:{col:['#7a5233','#5a3a26','#a77a4a','#d8cbb4'][Math.abs(Math.round(x*3+z))%4],sella:'#a8501f'}},PE,o||{})); }
function caduto(G,x,z,ry,o){ rom(G,x+Math.cos(ry)*.85,z-Math.sin(ry)*.85,ry,'colpito',Object.assign({giu:1.45,y:suolo(x,z)+.13,scudo:null,lancia:null},o||{})); }
function scudo(G,x,z,g){ var P=new PL.Penna(G,M0(),12), n=V(.15,1,.35), c=V(x,suolo(x,z)+.09,z); P.disco(c,n,.3,.45,'#e6cb84',.045,g).disco(c.clone().add(V(0,.025,.005)),n,.26,.4,'#a82a22',.045,g).disco(c.clone().add(V(0,.06,.01)),n,.09,.09,'#d9b452',.06); }
/* le due masse di capelli e i nastri, come sul rilievo: si aggiungono alla testa della figura */
function chioma(G,u,ry,k){ var P=new PL.Penna(G,u.M,16), c=u.capo; [1,-1].forEach(function(s){ P.ell(c.clone().add(V(-.05,-.02,s*.14)),[.1,.11,.09],'#231811'); P.ell(c.clone().add(V(-.08,-.1,s*.12)),[.07,.07,.07],'#231811'); P.pelle([[c.clone().add(V(-.12,.05,s*.05)),V(1,0,0),V(0,0,1),.012,.05],[c.clone().add(V(-.3,-.1,s*.1)),V(1,0,0),V(0,0,1),.012,.07],[c.clone().add(V(-.44,-.34,s*.13)),V(1,0,0),V(0,0,1),.012,.085]],'#c9472f',{n:10}); }); }
function shapur(G,x,z,ry,posa,o){ var u=PL.uomo(G,Object.assign({x:x,z:z,y:suolo(x,z),ry:ry,posa:posa,veste:'#e2a12f',orlo:'#f6e7bf',calzoni:'#f4ead2',manto:'#8c2f4a',capelli:'#231811',barba:2,corona:'#e9c654',globo:'#f3ead6',collare:'#e9c654',cintura:'#8c2f4a',pelle:'#c98f66',maniche:true,fine:18,alto:1.86},o||{})); chioma(G,u,ry); return u; }
function shapurCav(G,x,z,ry,o){ PL.cavallo(G,{x:x,z:z,y:suolo(x,z),ry:ry,passo:0,col:'#e9e0cf',crine:'#b9a98c',sella:'#8c2f4a',fine:16,k:1.05}); return shapur(G,x,z,ry,'cavalca',Object.assign({y:suolo(x,z)+.03},o||{})); }
function valer(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:suolo(x,z),ry:ry,posa:posa,veste:'#efe6d2',orlo:'#c79a3c',manto:'#6d2358',capelli:'#8f877b',barba:1,barbacol:'#8f877b',diadema:'#7f8f3c',fine:18,alto:1.76},o||{})); }
function togato(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:suolo(x,z),ry:ry,posa:posa,veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,tavola:'#7c2a55',capelli:'#6b5a48',fine:14},o||{})); }
function esci(G,vista,o,altro){ var g=new THREE.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.03,raggio:26,sole:[-.62,.62,.55],csole:[1.2,1.02,.8],ccielo:[.55,.66,.86],isole:1.15,icielo:.95,amb:.18,espo:1.05},o||{}),L:1500,A:1000}; }
/* un drappello copiato: poche statuine diverse, ripetute (settecento uomini in poche geometrie) */
function copie(fa,n){ var l=[]; for(var i=0;i<n;i++){ var G=new S(); fa(G,i); l.push(G.maglia()); } return l; }
function metti(m,x,z,ry){ var c=m.clone(); c.position.set(x,suolo(x,z),z); c.rotation.y=ry||0; return c; }
/* mura di mattoni e pietra con torri quadrate: uno schema, non il rilievo di Edessa */
function mura(G){ PL.scala=.5; var z0=-15, i; G.tipo=2; [[-21,-2.4],[2.4,21]].forEach(function(q){ G.scatola((q[0]+q[1])/2,-.5,z0,q[1]-q[0],7.6,2.2,0,'#c9ab78'); for(var x=q[0]+.6;x<q[1]-.3;x+=1.5) G.scatola(x,7.1,z0+.85,.85,.95,.45,0,'#d3b684'); });
  [-20,-11.5,-3.6,3.6,11.5,20].forEach(function(x){ G.scatola(x,-.5,z0+.5,3.2,10.2,4,0,'#d0b27e'); for(i=0;i<3;i++){ G.scatola(x-1.2+i*1.2,9.7,z0+2.3,.7,.9,.4,0,'#dabd8a'); G.scatola(x-1.2+i*1.2,9.7,z0-1.3,.7,.9,.4,0,'#dabd8a'); } G.scatola(x,5.8,z0+2.53,.5,1.3,.06,0,'#3a2c1c'); });
  G.scatola(0,4.6,z0,4.6,2.9,2.4,0,'#cdae7a'); for(i=-1;i<2;i++) G.scatola(i*1.4,7.5,z0+.95,.8,.9,.4,0,'#dabd8a'); G.tipo=6; G.scatola(0,-.2,z0+.2,4.2,4.9,.5,0,'#5e4027'); for(i=0;i<4;i++) G.scatola(0,.6+i*1.1,z0+.5,4,.16,.12,0,'#33291f');
  G.tipo=1; var R=dado(3); for(i=0;i<26;i++){ var x=-20+R()*40, z=-19-R()*13, w=3+R()*3, h=3.4+R()*3.6; G.scatola(x,0,z,w,h,w*.8,0,G.tono('#d8c094',.12)); if(R()<.45) G.tetto(x,h,z,w,w*.8,.9,0,'#b8683f','#d8c094',.25); } G.tipo=0; }
function tenda(G,x,z,r,col){ var P=new PL.Penna(G,M0(),20), y=suolo(x,z); P.pelle([[V(x,y+r*1.25,z),V(1,0,0),V(0,0,1),.05,.05],[V(x,y+r*.72,z),V(1,0,0),V(0,0,1),r*.86,r*.86],[V(x,y,z),V(1,0,0),V(0,0,1),r,r]],col,{pieghe:14,prof:.04,n:42}); P.arto(V(x,y+r*1.2,z),V(x,y+r*1.55,z),.04,.03,'#6d4a2a').ell(V(x,y+r*1.58,z),[.09,.09,.09],'#e9c654'); }
function gira(f,a){ return function(){ var r=f(), h=new THREE.Group(); r.gruppo.rotation.y=a; h.add(r.gruppo); r.gruppo=h; return r; }; }
function sgab(G,k){ steppa(G,20,.8,1500); PL.cavallo(G,{x:.15,z:-.72,y:suolo(.15,-.72),ry:0,passo:0,col:'#e9e0cf',crine:'#b9a98c',sella:'#8c2f4a',fine:16,k:1.05});
  valer(G,-.05,.02,0,'carponi',{catene:1,manto:null,veste:'#7b2a68',orlo:null,ritocca:k===2?{C:34}:{}});
  if(k===0) shapur(G,-1.35,.75,.25,'parla',{manto:null}); if(k===1) shapur(G,-.52,.3,.42,'sale',{manto:null,ritocca:{L:12,H:.99,Gd:[-8,6,4],Gs:[88,4,84],Bd:[96,10,10],Bs:[92,8,14],C:-6}}); if(k===2){ var u=PL.uomo(G,{x:.13,z:-.72,y:suolo(.15,-.72)+.06,ry:0,posa:'cavalca',veste:'#e2a12f',calzoni:'#f4ead2',manto:'#8c2f4a',capelli:'#231811',barba:2,corona:'#e9c654',globo:'#f3ead6',collare:'#e9c654',cintura:'#8c2f4a',pelle:'#c98f66',maniche:true,fine:18,alto:1.86}); chioma(G,u); }
  per(G,1.95,-.5,PI,'porta',{lancia:null}); per(G,-2.6,-1.5,-.3,'lancia',{lancia:true}); per(G,-3.3,-.3,.1,'lancia',{lancia:true}); per(G,3.5,-1,3,'lancia',{lancia:true}); per(G,3,-2.6,3.5,'fermo'); per(G,.3,-3.4,-1.5,'lancia',{lancia:true}); per(G,-1.6,-3.2,-1.2,'fermo'); per(G,2,-3.7,-1.8,'lancia',{lancia:true});
  return esci(G,{cx:0,cz:-.45,w:6.6,el:14,y:1.12},{raggio:12,nb:.02,isole:1.2}); }
PL.opere.valeriano={quadri:{
  assedio:function(){ var G=new S(), i, R=dado(4); steppa(G,34,1.1,1400); mura(G); [[-13,3.5,2.3,'#e8d6a8'],[-9.2,6.4,2.1,'#d98f2b'],[14.6,4.2,2.4,'#e8d6a8']].forEach(function(q){ tenda(G,q[0],q[1],q[2],q[3]); });
    for(i=0;i<34;i++){ var x=-13+(i%17)*1.62+R()*.5, z=-6.2+Math.floor(i/17)*1.7+R()*.4; per(G,x,z,PI/2+(R()-.5)*.25,'arco',{arco:1,alto:2,fine:9}); } for(i=0;i<20;i++){ per(G,-10+(i%10)*2.1+R()*.4,-1.6+Math.floor(i/10)*1.5,PI/2+(R()-.5)*.2,'lancia',{lancia:true,alto:2,fine:9}); }
    for(i=0;i<13;i++) rom(G,-17+i*2.9+R(),-14.6,-PI/2,i%2?'lancia':'fermo',{y:7.15,alto:2,fine:8}); [[5.5,3.2,2.2],[8,5,2],[-4.8,4.4,1.1]].forEach(function(q,k){ percav(G,q[0],q[1],q[2],0,{alto:2,cavallo:{k:1.14,col:k%2?'#5a3a26':'#7a5233',sella:'#a8501f'}}); });
    PL.cavallo(G,{x:.6,z:3.9,y:suolo(.6,3.9),ry:2.2,passo:0,col:'#e9e0cf',crine:'#b9a98c',sella:'#8c2f4a',fine:14,k:1.28}); shapur(G,.6,3.9,2.2,'cavalca',{alto:2.28,y:suolo(.6,3.9)+.03,ritocca:{Bd:[92,16,8]}});
    return esci(G,{cx:0,cz:-8.6,w:35,el:33,y:3.4},{raggio:50,nb:.05}); },
  esercito:function(){ var G=new S(), R=dado(6), l=[], i, j; steppa(G,46,1.4,1500); var fa=copie(function(g,k){ PL.uomo(g,Object.assign({x:k*.003,z:0,y:0,ry:0,posa:k%2?'passo1':'passo2',lancia:true,fine:6},RO,{alto:1.72+k*.03})); },6), ca=copie(function(g,k){ PL.cavaliere(g,Object.assign({x:0,z:0,y:0,ry:0,passo:0,lancia:true,fine:6,cavallo:{col:['#7a5233','#5a3a26'][k],fine:6}},RO)); },2);
    for(var c=0;c<6;c++) for(i=0;i<11;i++) for(j=0;j<10;j++) l.push(metti(fa[Math.floor(R()*6)],6.4-(c%2)*13.2-i*1.08+(R()-.5)*.16,-15.5+Math.floor(c/2)*11.6+j*1.02+(R()-.5)*.14,(R()-.5)*.08)); for(i=0;i<40;i++) l.push(metti(ca[i%2],-17+(i%20)*1.95,i<20?-18.6:18.6,0));
    valer(G,9.6,2.2,-.12,'cavalca',{manto:'#6d2358',corazza:'#b98f3c',maniche:true,ritocca:{Bd:[96,10,10]}}); PL.cavallo(G,{x:9.6,z:2.2,y:suolo(9.6,2.2),ry:-.12,passo:0,col:'#efe6d6',crine:'#c9bda4',sella:'#6d2358',fine:14}); [[8.6,.2],[8.4,4.3],[8.5,6.2],[8.6,-1.8]].forEach(function(q,k){ rom(G,q[0],q[1],0,'passo1',{lancia:true,asta:[1.9,.9],bandiera:k%2?'#7c1f2a':'#c0392b'}); });
    return esci(G,{cx:-1.2,cz:-.4,w:30,el:27,y:1.2},{raggio:40,nb:.05},l); },
  battaglia:function(){ var G=new S(), i, R=dado(15); steppa(G,26,.9,1500); valer(G,0,0,-.5,'fermo',{corazza:'#b98f3c',maniche:true,spada:[.5,.9,0],ritocca:{Bd:[70,14,30]}}); for(i=0;i<12;i++){ var a=i/12*2*PI+.2, r=2.1+(i%2)*.35; rom(G,Math.cos(a)*r,Math.sin(a)*r*.9,-a,i%3?'colpisce':'lancia',{lancia:[1,.1,0]}); } rom(G,-.9,-.9,1.5,'lancia',{asta:[1.9,.9],bandiera:'#7c1f2a',scudo:null});
    for(i=0;i<9;i++){ a=i/9*2*PI+.5; r=5+(i%3)*.8; percav(G,Math.cos(a)*r,Math.sin(a)*r*.88-.4,PI-a,1+i%2); } for(i=0;i<9;i++){ a=i/9*2*PI+.12; per(G,Math.cos(a)*4.1,Math.sin(a)*3.7-.2,PI-a,'colpisce',{lancia:[1,.05,0]}); }
    [[-3.2,2.8,1],[3.3,-2.4,4],[3.4,3.1,2.2],[-3.4,-2.9,5],[.6,3.7,.3]].forEach(function(q){ caduto(G,q[0],q[1],q[2]); }); [[-1.2,3.3,1],[2.6,2.2,2],[-2.6,-3.8,.4],[4.7,.7,1.4]].forEach(function(q){ scudo(G,q[0],q[1],q[2]); }); return esci(G,{cx:0,cz:-.6,w:14.6,el:25,y:1},{raggio:22}); },
  cattura:function(){ var G=new S(), i, R=dado(8); steppa(G,24,.9,1500); shapurCav(G,1.15,-.35,PI+.12,{ritocca:{Bd:[70,34,14],L:4}});
    valer(G,-1.05,-.55,-.1,'fermo',{ritocca:{Bd:[108,8,18],Bs:[16,10,30],C:-10}}); per(G,-1.95,-1.15,-.3,'spinge',{ritocca:{L:8}}); per(G,-2.0,.35,.25,'lancia',{lancia:true});
    PL.uomo(G,{x:-.75,z:1.35,y:suolo(-.75,1.35),ry:.35,posa:'inginocchio',veste:'#b0372c',orlo:'#d9b04c',corazza:'#a98a4a',maniche:true,manto:'#7c1f2a',capelli:'#4a3323',barba:1,fine:15});      // il prefetto del pretorio
    togato(G,-3.1,1.5,.2,'prigione',{catene:1}); togato(G,-3.9,.4,.1,'prigione',{catene:1,capelli:'#b9b0a2',calvo:0}); togato(G,-2.5,2.5,.4,'inginocchio'); for(i=0;i<7;i++) rom(G,-4.4+(i%4)*.95+R()*.3,-2.7-Math.floor(i/4)*1.1,-.2,i%2?'prigione':'inginocchio',{lancia:null,scudo:null,elmo:i%3?null:'#b9bfc2',catene:i%2});
    [[3.3,-1.6,2.9],[3.7,.9,3.2],[4.8,-.4,3.1]].forEach(function(q){ percav(G,q[0],q[1],q[2],0); }); per(G,2.9,2.3,2.6,'lancia',{lancia:true}); per(G,-5.3,-1.4,0,'lancia',{lancia:true}); per(G,-5.1,1.9,.2,'lancia',{lancia:true}); per(G,.7,-3.1,-1.7,'lancia',{lancia:true}); per(G,2,-3.4,-2,'fermo');
    [[1.2,2.4,1],[.2,2.9,2.4],[-1.4,3.3,.4]].forEach(function(q){ scudo(G,q[0],q[1],q[2]); }); return esci(G,{cx:-.35,cz:-.55,w:10.2,el:17,y:1.2},{raggio:16,nb:.025}); },
  marcia:function(){ var G=new S(), i, R=dado(19); steppa(G,34,1,1900); for(i=0;i<46;i++){ var x=3.4-Math.floor(i/3)*1.15+R()*.3, z=-1.1+(i%3)*1.05+R()*.25+x*.12; if(i%7===3) togato(G,x,z,-.12,'prigione',{catene:1,fine:10}); else rom(G,x,z,-.12,'prigione',{ritocca:{Gd:[(i%2?24:-18),4,14],Gs:[(i%2?-18:24),4,14]},lancia:null,scudo:null,elmo:null,catene:1,fine:10,veste:['#b0372c','#a2543a','#b9775a'][i%3]}); }
    valer(G,5.1,.55,-.12,'prigione',{catene:1,ritocca:{Gd:[26,4,10],Gs:[-20,4,18]}}); shapurCav(G,9.2,.2,-.14); percav(G,7.4,-1.7,-.12,0); percav(G,7.2,2.7,-.12,0); [[1.4,-3.1],[-3.6,-3.4],[-9,-3.8],[2.2,3.7],[-3.2,3.3],[-8.6,2.7]].forEach(function(q){ percav(G,q[0],q[1],-.12,0); }); [[11.4,-1.6],[11.7,1.8]].forEach(function(q){ percav(G,q[0],q[1],-.12,0,{bandiera:'#8c2f4a',asta:[2,1]}); });
    return esci(G,{cx:2.4,cz:-.2,w:19,el:21,y:1.1},{raggio:30,nb:.04,sole:[-.8,.36,.5],csole:[1.35,.94,.6]}); },
  sgab0:gira(function(){ return sgab(new S(),0); },-.62), sgab1:gira(function(){ return sgab(new S(),1); },-.62), sgab2:gira(function(){ return sgab(new S(),2); },-.62)
}};
/* ---------- la salita a cavallo in movimento (24 dicembre 2026) ----------
   L'utente: «quando Shapur sale a cavallo e usa Valeriano come sgabello la scritta copre il viso di Shapur. Inoltre non potresti fare la scena in movimento?».
   Un fotogramma ogni SGDUR/(SGN-1) secondi: Shapur cammina, mette il piede destro sulla schiena di Valeriano e le mani sulla sella, spinge, passa la gamba sinistra sulla groppa e si siede.
   Le pose sono calcolate: piedi e mani seguono punti veri (schiena di Valeriano, sella) con una cinematica inversa a tre angoli per arto. Il gesto è lo schema di Lattanzio («imposito pede super dorsum»); il resto è mimica nostra */
/* RIFATTA il 25 dicembre 2026 (l'utente: «fai un check approfondito … la prima volta ha mostrato degli artefatti e le altre comunque è un po' weird»): 66 fotogrammi invece di 40, piu' fitti dove il gesto e' svelto; una pausa col piede sulla schiena, che e' il gesto di cui parla Lattanzio;
   via lo stalliere che stava proprio dietro il cavallo e si confondeva con il re; figure piu' grandi; il mantello non si buca piu'. In pagina ogni fotogramma e' un ritaglio solo (filmato.py, funzione filmato in js/infografiche.js) */
/* 25 dicembre 2026, pomeriggio (l'utente: «rendilo solo più fluido»): 24 pose al secondo a passo costante dove ci si muove, 12 dove è quasi fermo (la pausa col piede sulla schiena e l'assestamento sulla sella); 128 pose, numerate con tre cifre */
var SGT=(function(){ var l=[], t, i; for(t=0;t<2.74;t+=1/24) l.push(t); for(i=0;i<7;i++) l.push(2.75+i/12); for(t=3.3+1/24;t<5.06;t+=1/24) l.push(t); for(i=12;i>=0;i--) l.push(6.1-i/12); return l.map(function(q){ return Math.round(q*1000)/1000; }); })();
/* il tempo del gesto: identico fino al piede sulla schiena, poi quasi fermo per mezzo secondo */
function sgOrologio(t){ return t<2.72?t:t<3.3?2.72+(t-2.72)*.24:2.859+(t-3.3); }
var SGD=PI/180, SGN=SGT.length, SGDUR=6.1, SGS=1.86/1.75, SGMETA={}; window.SGMETA=SGMETA;
function sgsm(x){ x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
function sgmix(a,b,t){ return a+(b-a)*t; }
function sgvet(a,b,t){ return a.map(function(v,i){ return v+(b[i]-v)*t; }); }
/* curva morbida fra chiavi [t, valori...] (Hermite con tangenti alle differenze finite) */
function sgcr(K,t){ var n=K.length; if(t<=K[0][0]) return K[0].slice(1); if(t>=K[n-1][0]) return K[n-1].slice(1); var i=0; while(t>K[i+1][0]) i++; var p1=K[i], p2=K[i+1], p0=K[Math.max(0,i-1)], p3=K[Math.min(n-1,i+2)], h=p2[0]-p1[0], u=(t-p1[0])/h, u2=u*u, u3=u2*u, o=[];
  for(var j=1;j<p1.length;j++){ var m1=(p2[j]-p0[j])/(p2[0]-p0[0])*h, m2=(p3[j]-p1[j])/(p3[0]-p1[0])*h; o.push((2*u3-3*u2+1)*p1[j]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2[j]+(u3-u2)*m2); } return o; }
function sgdz(a,b,l){ a*=SGD; b*=SGD; return [Math.sin(a)*Math.cos(b),-Math.cos(a)*Math.cos(b),l*Math.sin(b)]; }
function sg3(A,b){ var M=[[A[0][0],A[0][1],A[0][2],b[0]],[A[1][0],A[1][1],A[1][2],b[1]],[A[2][0],A[2][1],A[2][2],b[2]]], i,j,k; for(i=0;i<3;i++){ var p=i; for(j=i+1;j<3;j++) if(Math.abs(M[j][i])>Math.abs(M[p][i])) p=j; var tm=M[i]; M[i]=M[p]; M[p]=tm; var d=M[i][i]||1e-12; for(j=i+1;j<3;j++){ var f=M[j][i]/d; for(k=i;k<4;k++) M[j][k]-=f*M[i][k]; } }
  var x=[0,0,0]; for(i=2;i>=0;i--){ var s=M[i][3]; for(j=i+1;j<3;j++) s-=M[i][j]*x[j]; x[i]=s/(M[i][i]||1e-12); } return x; }
function sgrisolvi(f,g,tg,lo,hi){ g=g.slice(); var i,j,k,e=9; for(var it=0;it<150;it++){ var f0=f(g), r=[f0[0]-tg[0],f0[1]-tg[1],f0[2]-tg[2]]; e=r[0]*r[0]+r[1]*r[1]+r[2]*r[2]; if(e<1e-8) break; var J=[[0,0,0],[0,0,0],[0,0,0]]; for(j=0;j<3;j++){ var g2=g.slice(); g2[j]+=.5; var f2=f(g2); for(i=0;i<3;i++) J[i][j]=(f2[i]-f0[i])/.5; }
    var A=[[0,0,0],[0,0,0],[0,0,0]], b=[0,0,0]; for(i=0;i<3;i++) for(j=0;j<3;j++) for(k=0;k<3;k++) A[i][j]+=J[k][i]*J[k][j]; for(i=0;i<3;i++){ A[i][i]+=2e-6; for(k=0;k<3;k++) b[i]-=J[k][i]*r[k]; }
    var d=sg3(A,b); for(j=0;j<3;j++) g[j]=Math.min(hi[j],Math.max(lo[j],g[j]+Math.max(-10,Math.min(10,d[j])))); } g.err=Math.sqrt(e); return g; }
/* mondo -> corpo (alto 1.86, radice x,y,z, giro ry) e ritorno */
function sgCorpo(P,r){ var vx=P[0]-r.x, vy=P[1]-r.y, vz=P[2]-r.z, c=Math.cos(r.ry), s=Math.sin(r.ry); return [(vx*c-vz*s)/SGS,vy/SGS,(vx*s+vz*c)/SGS]; }
function sgGamba(r,q,tw,g0){ var A=[0,r.H,q*.09], T=sgCorpo(tw,r); return sgrisolvi(function(g){ var d1=sgdz(g[0],g[1],q), d2=sgdz(g[0]-g[2],g[1]*.4,q); return [A[0]+d1[0]*.43+d2[0]*.42,A[1]+d1[1]*.43+d2[1]*.42,A[2]+d1[2]*.43+d2[2]*.42]; },g0,T,[-110,0,0],[130,85,135]); }
function sgBraccio(r,q,tw,g0){ var L=r.L*SGD, u=[Math.sin(L),Math.cos(L),0], T=sgCorpo(tw,r), A=[u[0]*.45,r.H+u[1]*.45,q*.19]; return sgrisolvi(function(g){ var d1=sgdz(g[0],g[1],q), d2=sgdz(g[0]+g[2],g[1]*.3,q); return [A[0]+d1[0]*.28+d2[0]*.25,A[1]+d1[1]*.28+d2[1]*.25,A[2]+d1[2]*.28+d2[2]*.25]; },g0,T,[-70,0,0],[175,100,150]); }
var SG_VX=.28, SG_VZ=-.12, SG_VY=.67, SG_CL=.075*SGS;      // piede sulla schiena di Valeriano (punto e quota), altezza della caviglia sul piano d'appoggio
function sgSuolo(x,z){ return suolo(x,z); }
function sgTerra(x,z){ return [x,sgSuolo(x,z)+SG_CL,z]; }
/* radice: [t, x, z, H, ry, L, C] */
var SG_RADICE=[[1.6,-.35,.36,.92,.85,4,0],[2.2,-.3,.3,.95,.85,14,0],[2.65,-.1,.12,1.06,.88,28,-4],[3.0,-.04,-.02,1.3,.9,40,-6],[3.35,.0,-.3,1.5,.7,42,-6],[3.75,.07,-.62,1.5,.3,28,-2],[4.25,.13,-.72,1.43,0,8,0],[5.0,.13,-.72,1.42,0,6,0]];
var SG_MANODX=[[1.7,.1,1.0,.4],[2.15,.25,1.38,-.3],[2.4,.34,1.4,-.4],[2.9,.36,1.45,-.44],[3.2,.42,1.57,-.52],[3.45,.43,1.64,-.6],[4.0,.43,1.65,-.66]];        // mano destra: sul pomo della sella, sopra la coscia
var SG_MANOSX=[[1.7,-.2,1.0,.4],[2.15,-.12,1.36,-.3],[2.45,-.05,1.4,-.4],[3.1,-.05,1.42,-.45],[3.5,-.1,1.48,-.75],[4.0,.0,1.45,-.85]];     // mano sinistra: dietro sulla sella
function sgPassoT(rx,rz,ry,f,l){ var c=Math.cos(ry), s=Math.sin(ry); return sgTerra(rx+(f*c+l*s)*SGS,rz+(-f*s+l*c)*SGS); }
var SG_RS=SG_RADICE[0], SG_PDX0=sgPassoT(SG_RS[1],SG_RS[2],SG_RS[4],.06,.12), SG_PSX0=sgPassoT(SG_RS[1],SG_RS[2],SG_RS[4],.06,-.12);
var SG_PIEDEDX=[[1.6].concat(SG_PDX0),[2.1].concat(SG_PDX0),[2.4,.12,.5,.1],[2.7,SG_VX,SG_VY+SG_CL,SG_VZ],[3.15,SG_VX,SG_VY+SG_CL,SG_VZ],[3.5,.2,1.0,-.2],[3.95,.28,.82,-.36]];
var SG_PIEDESX=[[1.6].concat(SG_PSX0),[2.2].concat(SG_PSX0),[2.55,-.3,.4,.3],[3.0,-.38,.8,.2],[3.3,-.7,1.5,-.35],[3.55,-.62,1.55,-.85],[3.85,-.3,1.15,-1.12],[4.1,.0,.9,-1.12]];
function sgStato(t){ var S={}, w=Math.max(0,Math.min(1,0));
  var r=sgcr(SG_RADICE,t), sit=sgsm((t-3.5)/1);
  /* camminata fino a 1.6; poi pose calcolate */
  var camm=t<1.6, X0=-2.1, Z0=.9, X1=SG_RADICE[0][1], Z1=SG_RADICE[0][2], tt=Math.min(t,1.6)/1.6, e=Math.sin(tt*Math.PI/2), rx,rz,ry,H,L,C,pose;
  if(camm){ rx=sgmix(X0,X1,e); rz=sgmix(Z0,Z1,e); var d=Math.hypot(rx-X0,rz-Z0), ph=d/.52, wv=Math.cos(Math.PI*ph), m=(wv+1)/2, P1=PL.POSE.passo1, P2=PL.POSE.passo2;
    ry=sgmix(.12,SG_RADICE[0][4],sgsm((t-.7)/.9)); H=.9+.035*(1-Math.abs(wv)); L=5; C=0;
    pose={Gd:sgvet(P2.Gd,P1.Gd,m),Gs:sgvet(P2.Gs,P1.Gs,m),Bd:sgvet([14,9,26],[-8,9,22],m),Bs:sgvet([-8,9,22],[14,9,26],m)};
    S={x:rx,z:rz,ry:ry,y:sgSuolo(rx,rz),H:H,L:L,C:C,Gd:pose.Gd,Gs:pose.Gs,Bd:pose.Bd,Bs:pose.Bs}; }
  if(t>=1.35){ var rr={x:r[0],z:r[1],y:sgSuolo(r[0],r[1])+.06*sit,H:r[2],ry:r[3],L:r[4],C:r[5]}, b=sgsm((t-1.35)/.35), g, G0=[[28,5,12],[-24,5,20]];
    var vdx=sgcr(SG_PIEDEDX,t), vsx=sgcr(SG_PIEDESX,t), mdx=sgcr(SG_MANODX,t), msx=sgcr(SG_MANOSX,t);
    var gd=sgGamba(rr,1,vdx,[20,10,40]), gs=sgGamba(rr,-1,vsx,[20,10,40]), bd=sgBraccio(rr,1,mdx,[40,20,50]), bs=sgBraccio(rr,-1,msx,[40,20,50]);
    var q=sgsm((t-4.0)/.9), C0=PL.POSE.cavalca;      // dal 4.0 ai gesti da seduto: gambe e braccia tornano alla posa di cavaliere
    var I={x:rr.x,z:rr.z,y:rr.y,ry:rr.ry,H:rr.H,L:rr.L,C:rr.C,Gd:sgvet(gd,C0.Gd,q),Gs:sgvet(gs,C0.Gs,q),Bd:sgvet(bd,C0.Bd,q),Bs:sgvet(bs,C0.Bs,q),err:[gd.err,gs.err,bd.err,bs.err]};
    if(camm){ S.x=sgmix(S.x,I.x,b); S.z=sgmix(S.z,I.z,b); S.y=sgmix(S.y,I.y,b); S.ry=sgmix(S.ry,I.ry,b); S.H=sgmix(S.H,I.H,b); S.L=sgmix(S.L,I.L,b); S.C=sgmix(S.C,I.C,b); ['Gd','Gs','Bd','Bs'].forEach(function(k){ S[k]=sgvet(S[k],I[k],b); }); S.err=I.err; } else S=I; }
  var vd=sgsm((t-2.6)/.15)*(1-sgsm((t-3.3)/.3)), nod=sgsm((t-3.7)/.3)*(1-sgsm((t-4.6)/.5)); S.vH=.45-.035*vd; S.vC=12+16*vd; S.testa=.07*nod; return S; }
function sgProietta(P,vista){ var a=-.62, c=Math.cos(a), s=Math.sin(a), X=P[0]*c+P[2]*s, Z=-P[0]*s+P[2]*c, Y=P[1], EL=vista.el*PI/180, mez=vista.w/2, alt=mez*1000/1500; return [((X-vista.cx)/mez+1)/2,(1-(((Y-vista.y)*Math.cos(EL)-(Z-vista.cz)*Math.sin(EL))/alt))/2]; }
var SG_FERMO=null;      // la steppa, il cavallo delle guardie e i soldati si costruiscono una volta sola
function sgabM(G,i){ var t=i<0?-1:SGT[i], st=i<0?null:sgStato(sgOrologio(t)), G0=new S(); if(!SG_FERMO){ steppa(G0,20,.8,1500); per(G0,1.95,-.5,PI,'porta',{lancia:null}); per(G0,-2.62,-.98,-.2,'lancia',{lancia:true}); per(G0,.12,-3.5,-1.35,'lancia',{lancia:true}); per(G0,1.1,-3.55,-1.7,'lancia',{lancia:true}); SG_FERMO=G0.maglia(); }
  PL.cavallo(G,{x:.15,z:-.72,y:suolo(.15,-.72),ry:0,passo:0,col:'#e9e0cf',crine:'#b9a98c',sella:'#8c2f4a',fine:16,k:1.05,testa:st?Math.round(st.testa*50)/50:0});
  valer(G,-.05,SG_VZ,0,'carponi',{catene:1,manto:null,veste:'#7b2a68',orlo:null,ritocca:{H:st?Math.round(st.vH*200)/200:.45,C:st?Math.round(st.vC/2)*2:12}});
  var V={cx:.08,cz:-.45,w:5.9,el:14,y:1.2};
  if(st){ var u=shapur(G,st.x,st.z,st.ry,'fermo',{y:st.y,manto:'#8c2f4a',mantoLungo:.6,mantoDietro:Math.round(.0062*Math.max(0,st.L-6)*100)/100,ritocca:{L:st.L,H:st.H,C:st.C,Gd:st.Gd,Gs:st.Gs,Bd:st.Bd,Bs:st.Bs}}), m=u.M.elements, cp=u.capo, wp=[m[0]*cp.x+m[4]*cp.y+m[8]*cp.z+m[12],m[1]*cp.x+m[5]*cp.y+m[9]*cp.z+m[13],m[2]*cp.x+m[6]*cp.y+m[10]*cp.z+m[14]];
    var a=sgProietta(wp,V), b=sgProietta([wp[0],wp[1]+.42,wp[2]],V); SGMETA['sg'+('00'+i).slice(-3)]={t:t,cx:a[0],cy:a[1],top:b[1],err:st.err}; }
  var fin=esci(G,V,{raggio:12,nb:.02,isole:1.2}); fin.gruppo.add(SG_FERMO); return fin; }
PL.opere.valeriano.quadri.sgBase=gira(function(){ return sgabM(new S(),-1); },-.62);
for(var sgi=0;sgi<SGN;sgi++) (function(i){ PL.opere.valeriano.quadri['sg'+('00'+i).slice(-3)]=gira(function(){ return sgabM(new S(),i); },-.62); })(sgi);
})();
