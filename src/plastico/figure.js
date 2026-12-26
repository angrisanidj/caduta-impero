/* Statuine per il plastico: uomini e cavalli fatti di solidi tondi, da mettere in posa. Misure in metri; la figura guarda verso +x, z e' la sua destra.
   Sono schemi: vesti e armi seguono le immagini citate nelle schede di chi le usa, volti e pose sono di fantasia.
   PL.uomo(G,{x,z,y,ry,alto,posa,veste,manto,...}), PL.cavallo(G,{...}), PL.tenda, PL.lancia */
(function(){
var T=THREE, PI=Math.PI, V=function(x,y,z){ return new T.Vector3(x,y,z); };
var SF={}; function sfera(n){ return SF[n]||(SF[n]=new T.SphereGeometry(1,n,Math.max(5,Math.round(n*.7)))); }
function Penna(G,M,fine){ this.G=G; this.M=M; this.n=fine||10; }
Penna.prototype={
  ell:function(c,r,col,rot){ var m=new T.Matrix4().makeTranslation(c.x,c.y,c.z); if(rot) m.multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rot[0],rot[1],rot[2]))); m.multiply(new T.Matrix4().makeScale(r[0],r[1],r[2])); this.G.geo(sfera(this.n),new T.Matrix4().multiplyMatrices(this.M,m),col); return this; },
  /* tubo rastremato fra due punti, coi capi tondi */
  arto:function(a,b,ra,rb,col,nudo){ var d=b.clone().sub(a), l=d.length()||1e-4, q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().divideScalar(l)), g=new T.CylinderGeometry(rb,ra,l,this.n,1,true), m=new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,V(1,1,1)); this.G.geo(g,new T.Matrix4().multiplyMatrices(this.M,m),col);
    if(!nudo) this.ell(a,[ra,ra,ra],col).ell(b,[rb,rb,rb],col); return this; },
  /* pelle tesa fra anelli: ogni anello [centro, asse avanti, asse destra, raggio avanti, raggio destra]; pieghe: quante e quanto profonde; da,a: arco (0 = davanti) */
  pelle:function(an,col,o){ o=o||{}; var n=o.n||Math.max(12,this.n*2), A=o.da==null?0:o.da, B=o.a==null?2*PI:o.a, k=o.pieghe||0, pr=o.prof||0, R=[], i,j, c2=o.col2, self=this;
    for(i=0;i<an.length;i++){ var r=[], f=an.length>1?i/(an.length-1):0; for(j=0;j<=n;j++){ var t=A+(B-A)*j/n, w=1+(k?Math.cos(t*k+(o.fase||0)+f*.8)*pr*f:0), q=an[i][0].clone().addScaledVector(an[i][1],Math.cos(t)*an[i][3]*w).addScaledVector(an[i][2],Math.sin(t)*an[i][4]*w); r.push(q); } R.push(r); }
    var pos=[],nor=[],N=[]; for(i=0;i<R.length;i++){ N.push([]); for(j=0;j<=n;j++){ var du=R[i][Math.min(n,j+1)].clone().sub(R[i][Math.max(0,j-1)]), dv=R[Math.min(R.length-1,i+1)][j].clone().sub(R[Math.max(0,i-1)][j]); if(!o.da&&B-A>6.2&&(j===0||j===n)) du=R[i][1].clone().sub(R[i][n-1]); var nn=dv.cross(du); if(nn.lengthSq()<1e-12) nn=V(0,1,0); nn.normalize(); var fu=R[i][j].clone().sub(an[i][0]); if(nn.dot(fu)<0) nn.negate(); N[i].push(nn); } }
    function v(i,j){ pos.push(R[i][j].x,R[i][j].y,R[i][j].z); nor.push(N[i][j].x,N[i][j].y,N[i][j].z); }
    for(i=0;i<R.length-1;i++) for(j=0;j<n;j++){ var ge=R[i+1][j].clone().sub(R[i][j]).cross(R[i+1][j+1].clone().sub(R[i][j])); if(ge.dot(N[i][j])>=0){ v(i,j); v(i+1,j); v(i+1,j+1); v(i,j); v(i+1,j+1); v(i,j+1); } else { v(i,j); v(i+1,j+1); v(i+1,j); v(i,j); v(i,j+1); v(i+1,j+1); } }      // il verso dei triangoli segue la normale
    var g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new T.Float32BufferAttribute(nor,3)); this.G.geo(g,this.M,col); return this; },
  disco:function(c,nor,rx,ry,col,bombe,giro){ var q=new T.Quaternion().setFromUnitVectors(V(0,0,1),nor.clone().normalize()), m=new T.Matrix4().compose(c,q,V(1,1,1)); if(giro) m.multiply(new T.Matrix4().makeRotationZ(giro)); m.multiply(new T.Matrix4().makeScale(rx,ry,bombe||.03)); this.G.geo(sfera(Math.max(12,this.n)),new T.Matrix4().multiplyMatrices(this.M,m),col); return this; }
};
function radice(o){ var s=(o.alto||1.75)/1.75; return new T.Matrix4().makeTranslation(o.x||0,o.y||0,o.z||0).multiply(new T.Matrix4().makeRotationY(o.ry||0)).multiply(o.giu?new T.Matrix4().makeRotationZ(o.giu):new T.Matrix4()).multiply(o.lato?new T.Matrix4().makeRotationX(o.lato):new T.Matrix4()).multiply(new T.Matrix4().makeScale(s,s,s)); }
var g=PI/180;
/* pose: L inclinazione del busto in avanti, H altezza del bacino, C piega del capo; Bd e Bs braccia destra e sinistra [alza avanti, apre, gomito]; Gd e Gs gambe [anca avanti, apre, ginocchio] in gradi */
var POSE={
  fermo:{L:2,H:.92,C:0,Bd:[12,10,30],Bs:[8,14,62],Gd:[3,5,4],Gs:[-3,5,3]},
  lancia:{L:3,H:.92,C:0,Bd:[24,22,80],Bs:[10,18,78],Gd:[8,6,6],Gs:[-8,6,5]},
  passo1:{L:5,H:.9,C:0,Bd:[-20,9,14],Bs:[24,9,34],Gd:[30,4,12],Gs:[-22,4,24]},
  passo2:{L:5,H:.9,C:0,Bd:[24,9,34],Bs:[-20,9,14],Gd:[-22,4,24],Gs:[30,4,12]},
  colpisce:{L:14,H:.86,C:-4,Bd:[110,24,30],Bs:[55,14,55],Gd:[-28,8,14],Gs:[42,8,46]},
  corre:{L:20,H:.88,C:-10,Bd:[60,12,80],Bs:[-40,12,70],Gd:[52,4,50],Gs:[-34,4,58]},
  corre2:{L:20,H:.88,C:-10,Bd:[-40,12,70],Bs:[60,12,80],Gd:[-34,4,58],Gs:[52,4,50]},
  arco:{L:0,H:.9,C:0,Bd:[84,30,110],Bs:[92,6,4],Gd:[-16,10,8],Gs:[22,10,16]},
  parla:{L:0,H:.92,C:0,Bd:[70,30,60],Bs:[14,10,40],Gd:[4,5,5],Gs:[-4,5,4]},
  carponi:{L:84,H:.45,C:12,Bd:[2,4,-2],Bs:[-3,4,-2],Gd:[4,6,94],Gs:[-4,6,90]},
  inginocchio:{L:10,H:.5,C:30,Bd:[30,8,70],Bs:[30,8,70],Gd:[6,6,96],Gs:[0,6,92]},
  prigione:{L:16,H:.9,C:28,Bd:[-22,-4,-24],Bs:[-22,-4,-24],Gd:[16,4,10],Gs:[-14,4,16]},
  sale:{L:16,H:1.12,C:-4,Bd:[86,14,30],Bs:[80,12,40],Gd:[-6,8,6],Gs:[72,12,84]},
  colpito:{L:-14,H:.84,C:-26,Bd:[48,48,40],Bs:[60,30,96],Gd:[34,8,44],Gs:[-6,8,38]},
  spinge:{L:30,H:.82,C:-10,Bd:[78,8,14],Bs:[84,8,10],Gd:[-34,6,18],Gs:[36,6,52]},
  porta:{L:8,H:.88,C:-4,Bd:[60,18,60],Bs:[60,18,60],Gd:[24,5,14],Gs:[-18,5,22]},
  siede:{L:4,H:.62,C:0,Bd:[40,14,50],Bs:[34,14,56],Gd:[82,10,82],Gs:[80,10,80]},
  cavalca:{L:6,H:1.42,C:0,Bd:[36,20,70],Bs:[44,12,66],Gd:[34,34,52],Gs:[34,34,52]},
  carica:{L:20,H:1.42,C:-8,Bd:[62,26,60],Bs:[52,12,60],Gd:[24,34,60],Gs:[24,34,60]}
};
function direz(a,b,lato){ a*=g; b*=g; return V(Math.sin(a)*Math.cos(b),-Math.cos(a)*Math.cos(b),lato*Math.sin(b)); }
/* piccole differenze fra i soldati di una fila, sempre le stesse per lo stesso posto: tinta della veste, statura, barba, maglia di ferro a una parte di loro */
function varia(o){ var v=o.varia, h=function(k){ var s=Math.sin((o.sx!=null?o.sx:o.x||0)*12.9898+(o.sz!=null?o.sz:o.z||0)*78.233+k*37.719)*43758.5453; return s-Math.floor(s); }, c=new T.Color(o.veste), q={}; c.offsetHSL((h(1)-.5)*.02,(h(2)-.5)*.1,(h(3)-.5)*(v.tinta==null?.09:v.tinta)); q.veste='#'+c.getHexString(); q.alto=(o.alto||1.75)*(1+(h(4)-.5)*.05);
  if(!o.corazza&&h(5)<(v.maglia||0)) q.corazza=v.ferro||'#8d9598'; else if(v.clavi&&h(6)<.6) q.clavi=v.clavi; if(v.barba&&o.barba==null) q.barba=h(7)<v.barba?1:0; if(v.capelli) q.capelli=v.capelli[Math.floor(h(8)*v.capelli.length)]; if(v.elmi&&o.elmo) q.elmo=v.elmi[Math.floor(h(9)*v.elmi.length)]; q.cintura=o.cintura||['#5a3b24','#6e4a2a','#3f2b1c'][Math.floor(h(10)*3)]; return Object.assign({},o,q); }
function uomo(G,o){ if(o.varia&&PL.corpi) o=varia(o);
  var passo=/^passo/.test(o.posa||'')?{}:null; if(passo){ if(o.lancia||o.spada||o.torcia||o.croce||o.bastone||o.insegna) passo.Bd=[24,14,72]; if(o.scudo) passo.Bs=[28,12,72]; }      // chi cammina a mani libere muove le braccia al contrario delle gambe; chi porta qualcosa la tiene davanti
  var p=Object.assign({},POSE[o.posa||'fermo'],passo||{},o.ritocca||{}), M=radice(o), P=new Penna(G,M,o.fine||10), tp=G.tipo; G.tipo=0;
  var pelle=o.pelle||'#d6a078', veste=o.veste||'#c9b38f', cap=o.capelli||'#4a3323', L=p.L*g, u=V(Math.sin(L),Math.cos(L),0), av=V(Math.cos(L),-Math.sin(L),0), de=V(0,0,1), H=V(0,p.H,0), Sc=H.clone().addScaledVector(u,.5);
  /* gambe */
  var gin=[], pie=[], GB=[], BR=[], MD=!!(PL.corpi&&!o.semplice); [['Gd',1],['Gs',-1]].forEach(function(q){ var c=p[q[0]], A=H.clone().addScaledVector(de,q[1]*.09), K=A.clone().addScaledVector(direz(c[0],c[1],q[1]),.43), F=K.clone().addScaledVector(direz(c[0]-c[2],c[1]*.4,q[1]),.42), cg=o.calzoni||(o.nudegambe===false?veste:pelle); gin.push(K); pie.push(F); var pf=direz(c[0]-c[2]+90,0,1); if(p.L>70||c[2]>80) pf=direz(c[0]-c[2]+20,0,1); if(o.piedipiatti) pf=V(1,0,0); GB.push({A:[A.x,A.y,A.z],K:[K.x,K.y,K.z],F:[F.x,F.y,F.z],pf:[pf.x,pf.y,pf.z]}); if(MD) return;
    P.arto(A,K,.085,.062,o.calzoni||veste); P.arto(K,F,.06,.04,cg); P.arto(F,F.clone().addScaledVector(pf,.15),.045,.036,o.scarpe||'#5a3b24'); });
  /* busto */
  var busto=[[H,av,de,.125,.17],[H.clone().addScaledVector(u,.16),av,de,.115,.155],[H.clone().addScaledVector(u,.34),av,de,.14,.19],[H.clone().addScaledVector(u,.46),av,de,.118,.2],[H.clone().addScaledVector(u,.52),av,de,.07,.12],[H.clone().addScaledVector(u,.56),av,de,.052,.055]];
  if(!MD) P.pelle(busto,o.corazza||veste);
  /* la gonna della tunica: dal bacino a sopra (o sotto) il ginocchio, larga quanto le gambe */
  if(MD){}
  else if(p.H<1.3&&p.L<60&&o.gonna!==false){ var mk=gin[0].clone().add(gin[1]).multiplyScalar(.5), ln=o.lunga?1.65:.92, giu=mk.clone().sub(H).multiplyScalar(ln), sp=Math.abs(gin[0].x-gin[1].x)*.5; if(giu.y>-.24) giu.y=-.24;
    P.pelle([[H.clone().addScaledVector(u,.12),av,de,.12,.16],[H.clone().addScaledVector(giu,.45),V(1,0,0),de,.17+sp*.62,.2],[H.clone().add(giu),V(1,0,0),de,.215+sp*1.05,.235]],veste,{pieghe:9,prof:.1}); if(o.orlo) P.pelle([[H.clone().addScaledVector(giu,.93),V(1,0,0),de,.196+sp*.9,.224],[H.clone().addScaledVector(giu,1.01),V(1,0,0),de,.206+sp*.97,.232]],o.orlo,{pieghe:9,prof:.1}); }
  else if(p.L>=60&&o.gonna!==false){ P.pelle([[H.clone().addScaledVector(u,.1),av,de,.13,.17],[H.clone().add(V(-.05,-.02,0)),V(.4,1,0).normalize(),de,.17,.2],[H.clone().add(V(-.1,-.24,0)),V(1,0,0),de,.18,.22]],veste,{pieghe:8,prof:.07}); }
  if(!MD) P.pelle([[H.clone().addScaledVector(u,.1),av,de,.128,.168],[H.clone().addScaledVector(u,.14),av,de,.126,.166]],o.cintura||'#5a3b24');
  /* braccia e mani */
  var mani=[]; [['Bd',1],['Bs',-1]].forEach(function(q){ var c=p[q[0]], A=Sc.clone().addScaledVector(de,q[1]*.19).addScaledVector(u,-.05), E=A.clone().addScaledVector(direz(c[0],c[1],q[1]),.28), Mn=E.clone().addScaledVector(direz(c[0]+c[2],c[1]*.3,q[1]),.25);
    if(MD){ BR.push({A:[A.x,A.y,A.z],E:[E.x,E.y,E.z],M:[Mn.x,Mn.y,Mn.z]}); mani.push(Mn.clone().addScaledVector(direz(c[0]+c[2],c[1]*.3,q[1]),.075)); return; }
    P.arto(A,E,.066,.052,o.corazza&&!o.maniche?pelle:veste); P.arto(E,Mn,o.maniche===false?.045:.05,.034,o.maniche===false?pelle:veste); P.ell(Mn.clone().addScaledVector(direz(c[0]+c[2],c[1]*.3,q[1]),.045),[.045,.05,.03],pelle); mani.push(Mn.clone().addScaledVector(direz(c[0]+c[2],c[1]*.3,q[1]),.04)); });
  if(o.catene) P.arto(mani[0],mani[1],.02,.02,'#4d4a48');
  /* capo */
  var hc=L*.6+p.C*g, hu=V(Math.sin(hc),Math.cos(hc),0), ha=V(Math.cos(hc),-Math.sin(hc),0), Cn=Sc.clone().addScaledVector(u,.05), Te=Cn.clone().addScaledVector(hu,.17), rot=[0,0,-hc]; function pt(a,b,c){ return Te.clone().addScaledVector(ha,a).addScaledVector(hu,b).addScaledVector(de,c); }
  if(MD) PL.corpi.uomo(G,M,o,p,{gambe:GB,braccia:BR,Te:[Te.x,Te.y,0],hu:[hu.x,hu.y,0],ha:[ha.x,ha.y,0],Cn:[Cn.x,Cn.y,0],hc:hc});
  else {
  P.arto(Cn,Te,.052,.05,pelle); P.ell(Te,[.098,.124,.085],pelle,rot); P.ell(pt(.03,-.06,0),[.066,.06,.062],pelle,rot); P.ell(pt(.105,-.012,0),[.022,.034,.015],pelle,rot);
  if(o.fine>9){ [1,-1].forEach(function(s){ P.ell(pt(.088,.018,s*.033),[.012,.01,.015],'#2c1d14',rot); P.ell(pt(.09,.042,s*.034),[.01,.008,.024],cap,rot); P.ell(pt(-.005,0,s*.086),[.02,.03,.012],pelle,rot); }); P.ell(pt(.092,-.058,0),[.01,.008,.024],'#9a5a44',rot); }
  if(o.elmo){ var me=o.elmo===true?'#a9adad':o.elmo; P.ell(pt(-.006,.045,0),[.118,.106,.104],me,rot); if(o.cresta!==false) P.ell(pt(-.006,.07,0),[.122,.1,.014],o.cresta||'#c9a24a',rot); [1,-1].forEach(function(s){ P.ell(pt(.03,-.03,s*.078),[.04,.07,.014],me,rot); }); P.ell(pt(-.09,-.045,0),[.03,.06,.075],me,rot); if(o.pennacchio) P.ell(pt(-.02,.19,0),[.13,.06,.02],o.pennacchio,rot); }
  else if(!o.calvo){ P.ell(pt(-.024,.03,0),[.104,.116,.1],cap,rot); if(o.lunghi) P.ell(pt(-.06,-.06,0),[.06,.13,.09],cap,rot); }
  if(o.barba) P.ell(pt(.045,-.085,0),[.062,.062+(o.barba===2?.05:0),.062],o.barbacol||cap,rot);
  }
  if(o.diadema){ P.pelle([[pt(-.012,.045,0),ha,de,.112,.103],[pt(-.012,.075,0),ha,de,.106,.098]],o.diadema); if(o.fine>9) P.ell(pt(.1,.062,0),[.012,.018,.018],'#7f1d2c',rot); }
  if(o.corona){ P.pelle([[pt(-.01,.05,0),ha,de,.115,.105],[pt(-.01,.13,0),ha,de,.125,.115]],o.corona); for(var kk=0;kk<8;kk++){ var ak=kk*PI/4; P.ell(pt(-.01+Math.cos(ak)*.12,.15,Math.sin(ak)*.11),[.018,.035,.018],o.corona,rot); } if(o.globo) P.ell(pt(-.01,.24,0),[.1,.1,.1],o.globo,rot); }
  if(o.collare) P.pelle([[Cn.clone().addScaledVector(u,-.01),av,de,.085,.1],[Cn.clone().addScaledVector(u,-.04),av,de,.105,.125]],o.collare);
  /* mantello: dalle spalle in giu', aperto davanti; clamide = fermato sulla spalla destra e chiuso a sinistra */
  if(o.manto&&(!MD||p.L>60)){ var cl=o.clamide, da=cl?-3.75:1.25, al=cl?.62:2*PI-1.25, lungo=o.mantoLungo||1.02, bas=p.H>1.3?.55:Math.min(lungo,Sc.y-.12), dietro=p.L>60?0:.06+Math.max(0,p.L)*.004, ce=Sc.clone().addScaledVector(u,.02);
    if(p.L>60) P.pelle([[ce,av,de,.12,.17],[Sc.clone().addScaledVector(u,-.14),av,de,.17,.23],[H.clone().addScaledVector(u,.14),av,de,.17,.25],[H.clone().add(V(-.12,-.1,0)),V(.5,.9,0).normalize(),de,.2,.27]],o.manto,{da:1.0,a:2*PI-1.0,pieghe:7,prof:.05});
    else P.pelle([[ce.clone().addScaledVector(u,.02),av,de,.095,.13],[Sc.clone().addScaledVector(u,-.06),av,de,.165,.235],[Sc.clone().add(V(-dietro,-.4*bas/1.02-.1,0)),V(1,0,0),de,.23,.28],[Sc.clone().add(V(-dietro*2.4-(o.vento||0),-bas,0)),V(1,0,0),de,.27,.32]],o.manto,{da:da,a:al,pieghe:10,prof:.085}); var fb=Sc.clone().addScaledVector(av,cl?.1:.13).addScaledVector(de,cl?.15:0).addScaledVector(u,-.02); P.ell(fb,[.03,.035,.03],'#e0b64e');
    if(o.tavola) P.pelle([[Sc.clone().add(V(-.02,-.34,0)),V(1,0,0),de,.235,.29],[Sc.clone().add(V(-.03,-.62,0)),V(1,0,0),de,.255,.31]],o.tavola,{da:-1.5,a:-.35,n:6}); }
  /* armi */
  if(o.scudo){ var sc=o.scudo, m0=mani[1].clone().add(V(.05,.0,-.02)), nn=V(.86,.12,-.5); if(p.L<0) nn=V(.6,.3,-.7); if(o.scudoLato) nn=V(.25,.1,-1); var rx=sc.tondo?.36:.3, ry=sc.tondo?.36:.46; if(sc.k){ rx*=sc.k; ry*=sc.k; } P.disco(m0,nn,rx,ry,sc.bordo||'#e6d2a0',.045).disco(m0.clone().addScaledVector(nn.clone().normalize(),.022),nn,rx*.88,ry*.9,sc.col||'#a8322a',.045).disco(m0.clone().addScaledVector(nn.clone().normalize(),.05),nn,rx*.3,rx*.3,sc.umbone||'#e3c56a',.07); }
  if(o.lancia){ var ml=mani[0], dl=o.lancia===true?V(.12,1,0):V(o.lancia[0],o.lancia[1],o.lancia[2]||0), su=o.asta||[1.15,.95]; dl.normalize(); var A1=ml.clone().addScaledVector(dl,-su[1]), B1=ml.clone().addScaledVector(dl,su[0]); if(A1.y<.03&&dl.y>.5) A1=ml.clone().addScaledVector(dl,-(ml.y-.02)/dl.y); P.arto(A1,B1,o.grossa||.017,o.grossa||.017,'#7a5a38'); P.arto(B1,B1.clone().addScaledVector(dl,.2),.034,.004,'#c8cbc9'); if(o.bandiera){ var q0=B1.clone().addScaledVector(dl,-.06), G2=G, mt=M; function w(v){ v=v.clone().applyMatrix4(mt); return [v.x,v.y,v.z]; } G.quad(w(q0),w(q0.clone().add(V(0,-.5,0))),w(q0.clone().add(V(-.62,-.46,.05))),w(q0.clone().add(V(-.62,-.02,.05))),o.bandiera); } }
  if(o.spada){ var ds=o.spada===true?V(.7,.8,0):V(o.spada[0],o.spada[1],o.spada[2]||0); ds.normalize(); P.arto(mani[0].clone().addScaledVector(ds,.04),mani[0].clone().addScaledVector(ds,.72),.024,.012,'#d5d8d6'); P.arto(mani[0].clone().add(V(-.06,.03,0)),mani[0].clone().add(V(.06,.0,0)),.016,.016,'#c9a24a'); }
  if(o.arco){ var ma=mani[1], pr=null; for(var ii=0;ii<=8;ii++){ var t=(ii/8-.5)*1.9, qv=ma.clone().add(V(-.34*(1-Math.cos(t)),Math.sin(t)*.68,0)); if(pr) P.arto(pr,qv,.016,.016,'#6b4a2a'); pr=qv; } }
  if(o.fascio){ var mf=mani[0].clone().add(mani[1]).multiplyScalar(.5).add(V(.12,.08,0)); for(var jj=0;jj<9;jj++){ var aj=jj*2.4, rj=.05*Math.sqrt(jj); P.arto(mf.clone().add(V(Math.cos(aj)*rj,Math.sin(aj)*rj,-.45)),mf.clone().add(V(Math.cos(aj)*rj*1.3,Math.sin(aj)*rj*1.3,.45)),.036,.036,jj%2?'#d9b566':'#b98f45'); } }
  G.tipo=tp; return {mani:mani,capo:Te,M:M}; }
/* il cavallo: passo 0 fermo, 1 e 2 galoppo; il cavaliere si mette con posa 'cavalca' alla stessa x,z,ry */
function cavallo(G,o){ if(PL.corpi&&!o.semplice) return PL.corpi.cavallo(G,radice({x:o.x,z:o.z,y:o.y,ry:o.ry,alto:1.75*(o.k||1),giu:o.giu,lato:o.lato}),o); var M=radice({x:o.x,z:o.z,y:o.y,ry:o.ry,alto:1.75*(o.k||1)}), P=new Penna(G,M,o.fine||9), c=o.col||'#7a5233', cr=o.crine||'#2f2018', tp=G.tipo, k=o.passo||0; G.tipo=0; var y=1.02+(k?.06:0);
  P.ell(V(0,y,0),[.62,.29,.255],c).ell(V(.44,y+.05,0),[.32,.31,.24],c).ell(V(-.46,y+.05,0),[.33,.31,.265],c);
  var gi=o.testa||0, a=V(.6,y+.14,0), b=V(.98,y+.6-gi*.4,0), t=V(1.3,y+.44-gi*.6,0); P.arto(a,b,.2,.115,c).arto(b,t,.115,.066,c).ell(b.clone().add(V(.05,0,0)),[.13,.12,.09],c); [1,-1].forEach(function(s){ P.arto(b.clone().add(V(-.01,.08,s*.05)),b.clone().add(V(.02,.2,s*.06)),.03,.008,c); });
  P.arto(a.clone().add(V(-.1,.17,0)),b.clone().add(V(-.09,.08,0)),.05,.04,cr); P.arto(V(-.76,y+.18,0),V(-.98-(k?.18:0),y-.08+(k?.16:0),0),.06,.05,cr).arto(V(-.98-(k?.18:0),y-.08+(k?.16:0),0),V(-1.03-(k?.3:0),y-.55+(k?.4:0),0),.055,.02,cr);
  var Z=k===0?[[2,0],[-3,2],[4,-4],[-6,3]]:k===1?[[58,-62],[40,-40],[-46,30],[-30,44]]:[[-18,-70],[10,-86],[34,40],[20,60]];
  [[.44,.13],[.4,-.13],[-.5,.14],[-.46,-.14]].forEach(function(q,i){ var z=Z[i], dv=i<2, A=V(q[0],y-.1,q[1]), K=A.clone().add(V(Math.sin(z[0]*g)*.44,-Math.cos(z[0]*g)*.44,0)), a2=dv?z[0]+z[1]:z[0]-z[1], F=K.clone().add(V(Math.sin(a2*g)*.44,-Math.cos(a2*g)*.44,0)); if(k===0) F.y=.05; P.arto(A,K,i<2?.1:.125,.055,c).arto(K,F,.052,.036,c).ell(F,[.055,.05,.05],cr); });
  if(o.sella!==false){ P.pelle([[V(-.02,y+.02,0),V(1,0,0),V(0,1,0),.01,.01],[V(-.02,y+.02,0),V(1,0,0),V(0,1,0),.01,.01]],c); P.ell(V(-.02,y+.13,0),[.3,.2,.262],o.sella||'#8a2f2a'); P.ell(V(-.26,y+.32,0),[.05,.1,.16],'#5a3b24').ell(V(.22,y+.32,0),[.04,.08,.13],'#5a3b24'); }
  if(o.finimenti!==false){ P.arto(b.clone().add(V(.02,-.02,.1)),t.clone().add(V(-.04,.02,.07)),.014,.014,'#4a2f1c',1); } G.tipo=tp; }
function cavaliere(G,o){ cavallo(G,Object.assign({x:o.x,z:o.z,y:o.y,ry:o.ry,passo:o.passo},o.cavallo||{})); return uomo(G,Object.assign({posa:o.passo?'carica':'cavalca'},o,{y:(o.y||0)+(o.passo?.06:0)})); }
PL.uomo=uomo; PL.cavallo=cavallo; PL.cavaliere=cavaliere; PL.Penna=Penna; PL.POSE=POSE; PL.v3=V;
})();
