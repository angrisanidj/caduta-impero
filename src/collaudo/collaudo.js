/* Il collaudo della città (4 dicembre 2026). Si carica nella pagina (lo fa da sé src/collaudo/gira.mjs; a mano, dalla console:
     var s=document.createElement('script'); s.src='src/collaudo/collaudo.js?'+Date.now(); document.head.appendChild(s);
   poi:  RM_collaudo({anno:300}).then(r=>console.log(r))
   Porta la città all'anno con RM_pagina.anno(y), aspetta che sia scritta, e conta i difetti per classe. Restituisce
     {anno, classi:{nome:{n, soglia, tolleranza, casi:[{x,z,che,quanto,dove}] (i primi 20 dal più grande)}}, peso:{…}, dati:{…}}
   Coordinate dei casi in METRI (unità della scena per 10); «dove» è il monumento con nome più vicino. Legge la geometria DISEGNATA (vertici, matrici), non i dati da cui nasce.
   Nulla di questo file gira nella pagina normale: non è caricato da index.html.
   Le classi e i loro limiti sono descritti in src/design/collaudo.md. Riusa la logica di src/prove/tappeto-3dic/tappeto.js (3 dicembre) e di src/prove/difetti-28nov/ (28 novembre). */
(function(){
'use strict';
var U=10, MAXC=20;
function vis(o){ while(o){ if(!o.visible) return false; o=o.parent; } return true; }
function mt(v){ return Math.round(v*U*10)/10; }
function dSeg(px,pz,ax,az,bx,bz){ var dx=bx-ax, dz=bz-az, L=dx*dx+dz*dz||1e-12, t=Math.max(0,Math.min(1,((px-ax)*dx+(pz-az)*dz)/L)); return Math.hypot(ax+t*dx-px,az+t*dz-pz); }
function dLinea(x,z,l){ var m=1e9; for(var i=0;i<l.length-1;i++) m=Math.min(m,dSeg(x,z,l[i][0],l[i][1],l[i+1][0],l[i+1][1])); return m; }
function attesa(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function presente(id,anno){ if(!id||!RM.statoMonumento) return true; return RM.statoMonumento(id,anno).s0!=='assente'; }

/* ---------- i monumenti: i gruppi della scena con userData.gruppo 'monumenti' (anche quelli senza nome, che RM.MONUMENTI non elenca) ---------- */
var MON=[], NOMI=[];
function elencaMonumenti(){ var perG=new Map(); (RM.MONUMENTI||[]).forEach(function(o){ if(o.g) perG.set(o.g,o); });
  NOMI=(RM.MONUMENTI||[]).filter(function(o){ return o.x!=null && o.nome; });
  MON=[]; RM.scene.children.forEach(function(g){ if(g.userData.gruppo!=='monumenti' || g.isInstancedMesh || !g.isMesh) return; var o=perG.get(g);
    var cen=null; if(!o){ var bb=new THREE.Box3().setFromObject(g); cen=bb.isEmpty()?g.position:bb.getCenter(new THREE.Vector3()); }
    MON.push({g:g, o:o||null, mon:g.userData.mon||(o?o.id:null), come:g.userData.come||null, id:o?o.id:(g.userData.mon?g.userData.mon+', ':'')+'senza nome a ('+mt(cen.x)+', '+mt(cen.z)+'), '+luogo(cen.x,cen.z), nome:o?o.nome:null, i:MON.length}); });
  NOMI=(RM.MONUMENTI||[]).filter(function(o){ return o.x!=null && o.nome; }); }
function luogo(x,z){ var b=null, d=1e9; NOMI.forEach(function(o){ var q=Math.hypot(o.x-x,o.z-z)-(o.raggio||0)*.5; if(q<d){ d=q; b=o; } }); return b?b.nome+(d>3?' ('+Math.round(Math.max(0,d)*U)+' m)':''):'?'; }

/* ---------- i triangoli rivolti in su o in giù di suolo, strade e monumenti, in secchi di 1 unità ---------- */
var SEC=null, TRI=null, ACQ=null, ACQT=null;
function chiave(ix,iz){ return (ix+3000)*8192+iz+3000; }
var GR=16;      // i triangoli grandi (il suolo lontano, largo fino a centinaia di metri) vanno in secchi di 16 unità: nei secchi piccoli sarebbero milioni di voci
function metti(S,j,x0,x1,z0,z1){ if((Math.floor(x1)-Math.floor(x0)+1)*(Math.floor(z1)-Math.floor(z0)+1)>64){ var G=S.g||(S.g={}); for(var gx=Math.floor(x0/GR);gx<=Math.floor(x1/GR);gx++) for(var gz=Math.floor(z0/GR);gz<=Math.floor(z1/GR);gz++){ var k=chiave(gx,gz); (G[k]||(G[k]=[])).push(j); } return; }
  for(var ix=Math.floor(x0);ix<=Math.floor(x1);ix++) for(var iz=Math.floor(z0);iz<=Math.floor(z1);iz++){ var h=chiave(ix,iz); (S[h]||(S[h]=[])).push(j); } }
function secchio(S,x,z){ var L=S[chiave(Math.floor(x),Math.floor(z))], G=S.g&&S.g[chiave(Math.floor(x/GR),Math.floor(z/GR))]; if(!G) return L; if(!L) return G; return L.concat(G); }
function prepara(){ SEC={}; TRI=[]; ACQ={}; ACQT=[]; RM.scene.updateMatrixWorld(true);
  var A=new THREE.Vector3(), B=new THREE.Vector3(), C=new THREE.Vector3();
  function aggiungi(o,lab,mi){ var g=o.geometry, P=g.attributes.position, I=g.index, nt=I?I.count/3:P.count/3, W=o.matrixWorld, ten=g.attributes.aTenuta, nv=RM.nVertStrade||1e9, lon=I?((g.userData.lontani||0)+(g.userData.remoti||0))/3:0;      // lontani: le versioni semplici dei muri rotti, disegnate solo da lontano al posto dei pezzi veri; stanno in testa all'indice e insieme ai pezzi veri non si vedono mai (27 dicembre 2026)
    for(var t=lon;t<nt;t++){ var a=I?I.getX(t*3):t*3, b=I?I.getX(t*3+1):t*3+1, c=I?I.getX(t*3+2):t*3+2;
      A.fromBufferAttribute(P,a).applyMatrix4(W); B.fromBufferAttribute(P,b).applyMatrix4(W); C.fromBufferAttribute(P,c).applyMatrix4(W);
      var nx=(B.y-A.y)*(C.z-A.z)-(B.z-A.z)*(C.y-A.y), ny=(B.z-A.z)*(C.x-A.x)-(B.x-A.x)*(C.z-A.z), nz=(B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x), L=Math.hypot(nx,ny,nz); if(L<1e-9) continue;
      if(Math.abs(ny)/L<.6) continue;
      var x0=Math.min(A.x,B.x,C.x), x1=Math.max(A.x,B.x,C.x), z0=Math.min(A.z,B.z,C.z), z1=Math.max(A.z,B.z,C.z); if((x1-x0>60||z1-z0>60) && lab!=='suolo') continue;
      var vic=lab==='strade' && (a>=nv || (ten && ten.getX(a)<-.5));
      if(vic && ten && ten.getX(a)<-1.5 && ANNO>=-ten.getX(a)) continue;      // vicolo sotto un monumento già costruito: lo shader lo scarta
      var tr={ax:A.x,ay:A.y,az:A.z,bx:B.x,by:B.y,bz:B.z,cx:C.x,cy:C.y,cz:C.z,o:lab,su:ny>0,mi:mi,vic:vic,ti:t,ogg:o,va:a};
      var j=TRI.length; TRI.push(tr); metti(SEC,j,x0,x1,z0,z1); } }
  aggiungi(RM.suolo,'suolo',-1); if(RM.rivaMilvio&&RM.rivaMilvio.maglia) aggiungi(RM.rivaMilvio.maglia,'suolo',-1); if(RM.ripiani&&RM.ripiani.maglia) aggiungi(RM.ripiani.maglia,'suolo',-1);
  if(RM.magliaStrade) aggiungi(RM.magliaStrade,'strade',-1);
  MON.forEach(function(m){ if(!vis(m.g)) return; m.g.traverse(function(c){ if(!c.isMesh || c.isInstancedMesh || !vis(c)) return; var mm=Array.isArray(c.material)?c.material[0]:c.material; if(mm&&mm.transparent) return; aggiungi(c,'mon',m.i); }); });
  /* l'acqua del Tevere: la maglia col materiale del fiume (in pianta) */
  var F=null; RM.scene.traverse(function(o){ if(o.isMesh && o.material===RM.matFiume && (!F || o.geometry.attributes.position.count>F.geometry.attributes.position.count)) F=o; });
  if(F){ var g=F.geometry, P=g.attributes.position, I=g.index, nt=I?I.count/3:P.count/3; F.updateMatrixWorld(true);
    for(var t=0;t<nt;t++){ A.fromBufferAttribute(P,I?I.getX(t*3):t*3).applyMatrix4(F.matrixWorld); B.fromBufferAttribute(P,I?I.getX(t*3+1):t*3+1).applyMatrix4(F.matrixWorld); C.fromBufferAttribute(P,I?I.getX(t*3+2):t*3+2).applyMatrix4(F.matrixWorld);
      var tr={ax:A.x,az:A.z,bx:B.x,bz:B.z,cx:C.x,cz:C.z,ay:0,by:0,cy:0}, j=ACQT.length; ACQT.push(tr);
      metti(ACQ,j,Math.min(A.x,B.x,C.x),Math.max(A.x,B.x,C.x),Math.min(A.z,B.z,C.z),Math.max(A.z,B.z,C.z)); } }
  return TRI.length; }
function quotaTri(t,x,z,m){ var d=(t.bz-t.cz)*(t.ax-t.cx)+(t.cx-t.bx)*(t.az-t.cz); if(Math.abs(d)<1e-12) return null; m=m||-1e-6;
  var l1=((t.bz-t.cz)*(x-t.cx)+(t.cx-t.bx)*(z-t.cz))/d, l2=((t.cz-t.az)*(x-t.cx)+(t.ax-t.cx)*(z-t.cz))/d, l3=1-l1-l2;
  if(l1<m||l2<m||l3<m) return null; return l1*t.ay+l2*t.by+l3*t.cy; }
function colonna(x,z,filtro,marg){ var L=secchio(SEC,x,z), out=[]; if(!L) return out;
  for(var i=0;i<L.length;i++){ var t=TRI[L[i]]; if(filtro && !filtro(t)) continue; var y=quotaTri(t,x,z,marg); if(y!=null) out.push({y:y,t:t}); }
  out.sort(function(a,b){ return b.y-a.y; }); return out; }
function suoloA(x,z){ var c=colonna(x,z,function(t){ return t.o==='suolo'; }); return c.length?c[0].y:null; }
function inAcqua(x,z){ var L=secchio(ACQ,x,z); if(!L) return false; for(var i=0;i<L.length;i++) if(quotaTri(ACQT[L[i]],x,z)!=null) return true; return false; }
function vicinoAcqua(x,z,r){ if(inAcqua(x,z)) return 0; for(var k=0;k<12;k++){ var a=k*Math.PI/6; if(inAcqua(x+Math.cos(a)*r,z+Math.sin(a)*r)) return r; } return null; }

/* ---------- l'elenco dei casi: raggruppati per vicinanza, ordinati dal più grande ---------- */
function classe(soglia,tol){ return {n:0, soglia:soglia, tolleranza:tol||0, casi:[], _tutti:[]}; }
function caso(C,x,z,che,quanto,extra){ var c={x:mt(x),z:mt(z),che:che,quanto:quanto,dove:luogo(x,z)}; if(extra) Object.assign(c,extra); C._tutti.push(c); }
function chiudi(C,passo,perChe){ var G={}, L=[];
  C._tutti.forEach(function(c){ var k=(perChe?c.che+'|':'')+(passo?Math.round(c.x/passo)+','+Math.round(c.z/passo):L.length+'');
    if(!passo){ L.push(c); return; } if(!G[k]){ G[k]=Object.assign({punti:0},c); L.push(G[k]); } var g=G[k]; g.punti++; if(Math.abs(c.quanto)>Math.abs(g.quanto)){ g.quanto=c.quanto; g.x=c.x; g.z=c.z; } });
  L.sort(function(a,b){ return Math.abs(b.quanto)-Math.abs(a.quanto); });
  C.n=L.length; C.casi=L.slice(0,MAXC); C.tuttiCasi=L.length>MAXC?L.slice(0,400):undefined; delete C._tutti; return C; }

var ANNO=0, LARGHE=null;
function larghe(i){ return (LARGHE&&LARGHE[i])||.4; }

/* ================= STRADE ================= */
function strade(K){ var S=RM_TOPO.strade, NS=S.length;
  /* 1. triangoli girati al contrario (segno dell'area in pianta) nelle vie (non nei vicoli) */
  var C=classe('triangoli del nastro delle vie con l\'area in pianta di segno opposto alla maggioranza (oltre 0,01 m²)');
  var g=RM.magliaStrade.geometry, P=g.attributes.position, I=g.index.array, nv=RM.nVertStrade, pos=0, neg=0, cand=[];
  for(var t=0;t<I.length;t+=3){ var a=I[t], b=I[t+1], c=I[t+2]; if(a>=nv||b>=nv||c>=nv) continue;
    var ar=((P.getX(b)-P.getX(a))*(P.getZ(c)-P.getZ(a))-(P.getX(c)-P.getX(a))*(P.getZ(b)-P.getZ(a)))/2; if(Math.abs(ar)<1e-4) continue;
    if(ar>0) pos++; else neg++; cand.push([ar,(P.getX(a)+P.getX(b)+P.getX(c))/3,(P.getZ(a)+P.getZ(b)+P.getZ(c))/3]); }
  var segno=pos>=neg?1:-1; cand.forEach(function(q){ if(q[0]*segno<0) caso(C,q[1],q[2],'triangolo girato',Math.round(Math.abs(q[0])*U*U*100)/100); });
  K['strade.girati']=chiudi(C,0);
  /* 2. terreno sopra il lastricato; 3. nastro in acqua o a meno di 3 m; 4. nastro dentro un monumento; 5. strettoie; 6. vie negli horti */
  var C2=classe('punti di una via (centro e orli, ogni 3 m) dove il suolo disegnato sta più di 2 cm sopra il lastricato'), C3=classe('punti di una via (centro e orli, ogni 3 m) nel Tevere o a meno di 3 m dall\'acqua, fuori dai ponti'),
      C4=classe('tratti di via sotto una superficie di un monumento presente più di 2,5 m sopra il lastricato, fuori da archi, porte e ponti'), C6=classe('tratti di via dentro un horto o un recinto presente nell\'anno (zone dei monumenti horti*, castra*)');
  var ponti=RM.ponti||[], porte=RM.portePosti||[], strz=RM.strozzature||[];
  function suPonte(x,z){ return ponti.some(function(pn){ if(!pn.piedi||pn.piedi.length<2) return false; var a=pn.piedi[0], b=pn.piedi[1], dx=b.x-a.x, dz=b.z-a.z, L=Math.hypot(dx,dz), s=((x-a.x)*dx+(z-a.z)*dz)/L, l=Math.abs(((x-a.x)*dz-(z-a.z)*dx)/L); return s>-1.2&&s<L+1.2&&l<(pn.larga||.5)+.5; }); }
  /* horti e recinti: il contorno convesso dei vertici del monumento visibile nell'anno, ristretto di 5 m */
  var ZH=MON.filter(function(m){ return vis(m.g) && /^horti|^castra/.test(m.id); }).map(function(m){ var pts=[], V=new THREE.Vector3();
      m.g.traverse(function(c){ if(!c.isMesh||c.isInstancedMesh||!vis(c)) return; var P=c.geometry.attributes.position, st=Math.max(1,Math.floor(P.count/4000)); for(var k=0;k<P.count;k+=st){ V.fromBufferAttribute(P,k).applyMatrix4(c.matrixWorld); pts.push([V.x,V.z]); } });
      pts.sort(function(a,b){ return a[0]-b[0]||a[1]-b[1]; }); function cr(o,a,b){ return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]); } var lo=[], up=[];
      pts.forEach(function(p){ while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0) lo.pop(); lo.push(p); }); for(var k=pts.length-1;k>=0;k--){ var p=pts[k]; while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0) up.pop(); up.push(p); }
      return {mon:m.id, h:lo.slice(0,-1).concat(up.slice(0,-1))}; }).filter(function(q){ return q.h.length>2; });
  var VIE_PASSANTI={castranova:[13], tiberiana:[39,19]};      // 5 dicembre 2026: la strada 13 (via del Laterano) attraversa i Castra Nova entrando e uscendo dai due varchi dei muri ovest ed est (js/monumenti.js); il recinto è disegnato attorno a lei      // 7 dicembre 2026 (Palatino quater): la via 39 passa nella galleria sotto l'ampliamento di Adriano e la via Nova (19) sotto i cinque archi di contrasto e l'arco di Serlorenzi, che stanno nella voce tiberiana
  function dentroH(H,x,z){ for(var i=0;i<H.length;i++){ var a=H[i], b=H[(i+1)%H.length], L=Math.hypot(b[0]-a[0],b[1]-a[1])||1; if(((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/L<.5) return false; } return true; }
  for(var i=0;i<NS;i++){ var l=S[i], w=larghe(i), cur4=null, cur6=null;
    for(var k=0;k<l.length-1;k++){ var A0=l[k], B0=l[k+1], L=Math.hypot(B0[0]-A0[0],B0[1]-A0[1]); if(L<1e-6) continue; var n=Math.max(1,Math.ceil(L/.3)), ux=(B0[0]-A0[0])/L, uz=(B0[1]-A0[1])/L;
      for(var j=0;j<n;j++){ var cx=A0[0]+ux*L*j/n, cz=A0[1]+uz*L*j/n;
        var ponte=suPonte(cx,cz);
        [0,-.85,.85].forEach(function(q){ var x=cx-uz*w*q, z=cz+ux*w*q, ys=RM.quotaStrada(x,z); if(ys==null) return;
          var s=suoloA(x,z); if(s!=null && s-ys>.002) caso(C2,x,z,'suolo sopra la via '+i,Math.round((s-ys)*U*100),{strada:i});
          if(!ponte){ var va=vicinoAcqua(x,z,.3); if(va!=null) caso(C3,x,z,(va===0?'nell\'acqua':'a meno di 3 m dall\'acqua')+', via '+i,va===0?3:1,{strada:i}); } });
        /* dentro un monumento: raggio sul centro */
        var arco=strz.some(function(s){ return Math.hypot(s[0]-cx,s[1]-cz)<s[2]+.3; }) || porte.some(function(p){ return Math.hypot(p.x-cx,p.z-cz)<2.5; });
        if(!arco && !ponte){ var ys0=RM.quotaStrada(cx,cz); if(ys0!=null){ var col=colonna(cx,cz,function(t){ return t.o==='mon'; }), hit=null; for(var q=0;q<col.length;q++) if(col[q].y>ys0+.25){ hit=col[q]; break; }
            if(hit&&(VIE_PASSANTI[MON[hit.t.mi].id]||[]).indexOf(i)>=0) hit=null;      // 5 dicembre 2026 (giro 2 ter): il clivo della Vittoria (via 39) passa sotto gli archi della Domus Tiberiana, come dice la fonte
            if(hit){ var mm=MON[hit.t.mi]; if(cur4&&cur4.mi===hit.t.mi){ cur4.n++; } else { cur4={mi:hit.t.mi,n:1}; caso(C4,cx,cz,'via '+i+' sotto '+(mm.nome||mm.id),Math.round((hit.y-ys0)*U*10)/10,{strada:i,monumento:mm.id}); } } else cur4=null; } else cur4=null; } else cur4=null;
        var zh=null; for(var q2=0;q2<ZH.length;q2++){ if((VIE_PASSANTI[ZH[q2].mon]||[]).indexOf(i)>=0) continue; if(dentroH(ZH[q2].h,cx,cz)){ zh=ZH[q2]; break; } }      // VIE_PASSANTI: vie che entrano e escono da un recinto per i varchi disegnati
        if(zh){ if(!(cur6&&cur6.mon===zh.mon)){ cur6={mon:zh.mon}; caso(C6,cx,cz,'via '+i+' dentro '+zh.mon,1,{strada:i,monumento:zh.mon}); } else C6._tutti[C6._tutti.length-1].quanto++; } else cur6=null; } } }
  K['strade.suoloSopra']=chiudi(C2,3); K['strade.acqua']=chiudi(C3,3); K['strade.dentroMonumenti']=chiudi(C4,0); K['strade.inHortiRecinti']=chiudi(C6,0);
  /* strettoie senza motivo: ogni voce di RM.strozzature che stringe una via, con la porta o l'arco presente nell'anno */
  var C5=classe('voci di RM.strozzature che stringono una via in un anno in cui la porta (mura dal 271) o l\'arco non c\'è');
  strz.forEach(function(s){ var via=-1, dv=1e9; for(var i=0;i<NS;i++){ var d=dLinea(s[0],s[1],S[i]); if(d<dv){ dv=d; via=i; } }
    if(s[6]==='via') return;      // 4 dicembre 2026: la via che si stringe da sé (via Lata all'innesto del clivo Argentario), non un arco
    if(s[4]!=null&&ANNO<s[4] || s[5]!=null&&ANNO>=s[5]) return;      // 4 dicembre 2026: fuori dagli anni della voce la via non si stringe (stradeIncroci in js/base.js)
    if(dv>s[2]) { caso(C5,s[0],s[1],'strozzatura senza via',1); return; }
    if(s[3]>=larghe(via)*.95) return;
    var porta=porte.filter(function(p){ return Math.hypot(p.x-s[0],p.z-s[1])<2.5; })[0];
    if(porta && s[4]==null && ANNO<271) return;      // una porta senza anni stringe la via anche prima delle mura (porta Maggiore e porta Tiburtina: archi degli acquedotti, che non stanno fra i monumenti del collaudo; js/monumenti.js, RM.portePosti)
    if(porta){ if(ANNO<271) caso(C5,s[0],s[1],'via '+via+' stretta a '+Math.round(s[3]*2*U)+' m alla '+(porta.nome||'porta')+' prima delle mura',Math.round((larghe(via)-s[3])*2*U),{strada:via}); return; }
    /* l'arco c'è se sopra la via, entro il raggio della strozzatura, c'è una faccia di monumento visibile più di 3 m sopra il lastricato (la volta del fornice) o i suoi piedritti accanto */
    var ys=RM.quotaStrada(s[0],s[1]); if(ys==null) ys=RM.hSuolo(s[0],s[1]); var arco=[];
    for(var a=0;a<12&&!arco.length;a++){ var rr=a?Math.min(s[2],1.5)*(a<6?.4:.9):0, an=a*Math.PI/3, x=s[0]+Math.cos(an)*rr, z=s[1]+Math.sin(an)*rr;
      if(colonna(x,z,function(t){ return t.o==='mon'; }).some(function(c){ return c.y>ys+.3; })) arco.push(1); }
    if(!arco.length && (RM.campateAcquedotti||[]).some(function(e){ return e.vis && !e.sotto && !e.porta && Math.hypot(e.x-s[0],e.z-s[1])<Math.max(s[2],e.len/2) && e.cima>ys+.3; })) arco.push(1);      // 4 dicembre 2026: anche una campata d'acquedotto è un arco (l'arco di Druso, campata dell'Antoniniano sull'Appia)
    if(!arco.length) caso(C5,s[0],s[1],'via '+via+' stretta a '+Math.round(s[3]*2*U)+' m senza un arco presente nell\'anno',Math.round((larghe(via)-s[3])*2*U),{strada:via}); });
  K['strade.strettoie']=chiudi(C5,0);
  /* vie che attraversano le mura fuori da una porta (dal 271) */
  var C7=classe('vie che tagliano il tracciato delle mura (dal 271) a più di 25 m da una porta e fuori dai tratti sul fiume'), MU=RM.MURA;
  if(ANNO>=271) for(var i=0;i<NS;i++){ var l=S[i]; for(var k=0;k<l.length-1;k++){ var p=l[k], r=[l[k+1][0]-p[0],l[k+1][1]-p[1]];
      for(var j=0;j<MU.length;j++){ var q=MU[j], w2=MU[(j+1)%MU.length], sv=[w2[0]-q[0],w2[1]-q[1]], den=r[0]*sv[1]-r[1]*sv[0]; if(Math.abs(den)<1e-9) continue;
        var tt=((q[0]-p[0])*sv[1]-(q[1]-p[1])*sv[0])/den, uu=((q[0]-p[0])*r[1]-(q[1]-p[1])*r[0])/den; if(tt<0||tt>1||uu<0||uu>1) continue;
        var x=p[0]+r[0]*tt, z=p[1]+r[1]*tt; if(RM.distFiume((q[0]+w2[0])/2,(q[1]+w2[1])/2)<2.5) continue;
        var dp=porte.reduce(function(m,o){ return Math.min(m,Math.hypot(o.x-x,o.z-z)); },1e9); if(dp>2.5) caso(C7,x,z,'via '+i+' attraverso le mura',Math.round(dp*U),{strada:i}); } } }
  K['strade.attraversoMura']=chiudi(C7,0);
  /* capi di via nel nulla */
  var C8=classe('capi di via a più di 12 m da un\'altra via, a più di 30 m da porta e testa di ponte, non dentro (o a 15 m da) un monumento presente, entro 3,8 km'), piedi=[];
  ponti.forEach(function(pn){ (pn.piedi||[]).forEach(function(f){ piedi.push(f); }); });
  var BB=MON.filter(function(m){ return vis(m.g); }).map(function(m){ return {m:m,b:new THREE.Box3().setFromObject(m.g)}; });
  for(var i=0;i<NS;i++){ [0,S[i].length-1].forEach(function(j){ var p=S[i][j], d=1e9; for(var k=0;k<NS;k++) if(k!==i) d=Math.min(d,dLinea(p[0],p[1],S[k])-larghe(k));
      var dp=porte.reduce(function(m,o){ return Math.min(m,Math.hypot(o.x-p[0],o.z-p[1])); },1e9), dpo=piedi.reduce(function(m,f){ return Math.min(m,Math.hypot(f.x-p[0],f.z-p[1])); },1e9);
      var dm=1e9, mv=null; BB.forEach(function(q){ var b=q.b, dd=Math.hypot(Math.max(b.min.x-p[0],0,p[0]-b.max.x),Math.max(b.min.z-p[1],0,p[1]-b.max.z)); if(dd<dm){ dm=dd; mv=q.m; } });
      if(d>1.2 && dp>3 && dpo>3 && dm>1.5 && Math.hypot(p[0],p[1])<380) caso(C8,p[0],p[1],'capo '+(j?'finale':'iniziale')+' della via '+i,Math.round(Math.min(d,dp,dpo,dm)*U),{strada:i}); }); }
  K['strade.capi']=chiudi(C8,0);
  /* vie doppie (a meno di 25 m per più di 60 m) e svincoli (angolo sotto i 30 gradi) */
  var C9=classe('coppie di vie con gli assi a meno di 25 m per più di 60 m di fila'), C10=classe('incontri fra due vie (incrocio o capo che tocca) con un angolo sotto i 30 gradi');
  for(var i=0;i<NS;i++) for(var k=i+1;k<NS;k++){ var l=S[i], run=0, x0=0, z0=0, dmin=1e9, fatto=false;
      for(var a=0;a<l.length-1&&!fatto;a++){ var L=Math.hypot(l[a+1][0]-l[a][0],l[a+1][1]-l[a][1]), n=Math.max(1,Math.ceil(L/.5));
        for(var j=0;j<n;j++){ var x=l[a][0]+(l[a+1][0]-l[a][0])*j/n, z=l[a][1]+(l[a+1][1]-l[a][1])*j/n, d=dLinea(x,z,S[k]);
          if(d<2.5){ if(!run){ x0=x; z0=z; dmin=1e9; } run+=L/n; dmin=Math.min(dmin,d); } else { if(run>6){ caso(C9,x0,z0,'vie '+i+' e '+k+' affiancate per '+Math.round(run*U)+' m (a '+Math.round(dmin*U)+'-25 m)',Math.round(run*U),{strade:[i,k]}); fatto=true; break; } run=0; } } }
      if(!fatto && run>6) caso(C9,x0,z0,'vie '+i+' e '+k+' affiancate per '+Math.round(run*U)+' m',Math.round(run*U),{strade:[i,k]});
      /* angoli: incroci fra segmenti e capi che toccano l'altra via */
      var m=S[k];
      function ang(u,v){ var c=Math.abs(u[0]*v[0]+u[1]*v[1])/(Math.hypot(u[0],u[1])*Math.hypot(v[0],v[1])||1); return Math.acos(Math.min(1,c))*180/Math.PI; }
      /* 4 dicembre 2026: due vie che si toccano coi capi e proseguono l'una nell'altra (testa a testa: clivo Argentario e via Lata, vico Iugario e via dei ponti alla porta Carmentale) non fanno uno svincolo: fra loro non c'è un cuneo. Il caso resta se l'una torna indietro sull'altra */
      function testaATesta(A1,B1,x,z){ function capo(L){ var a=L[0], b=L[L.length-1]; if(Math.hypot(a[0]-x,a[1]-z)<1.2) return {p:a,d:[L[1][0]-a[0],L[1][1]-a[1]]}; if(Math.hypot(b[0]-x,b[1]-z)<1.2) return {p:b,d:[L[L.length-2][0]-b[0],L[L.length-2][1]-b[1]]}; return null; }
        var ca=capo(A1), cb=capo(B1); if(!ca||!cb||Math.hypot(ca.p[0]-cb.p[0],ca.p[1]-cb.p[1])>1.2) return false; return ca.d[0]*cb.d[0]+ca.d[1]*cb.d[1]<0; }      // le due direzioni lasciano il capo comune da parti opposte: la via prosegue
      for(var a=0;a<l.length-1;a++) for(var b=0;b<m.length-1;b++){ var p=l[a], r=[l[a+1][0]-p[0],l[a+1][1]-p[1]], q=m[b], sv=[m[b+1][0]-q[0],m[b+1][1]-q[1]], den=r[0]*sv[1]-r[1]*sv[0]; if(Math.abs(den)<1e-9) continue;
        var tt=((q[0]-p[0])*sv[1]-(q[1]-p[1])*sv[0])/den, uu=((q[0]-p[0])*r[1]-(q[1]-p[1])*r[0])/den; if(tt<0||tt>1||uu<0||uu>1) continue; var an=ang(r,sv); if(an<30 && !testaATesta(l,m,p[0]+r[0]*tt,p[1]+r[1]*tt)) caso(C10,p[0]+r[0]*tt,p[1]+r[1]*tt,'vie '+i+' e '+k+' si incrociano a '+Math.round(an)+' gradi',Math.round(30-an),{strade:[i,k]}); }
      [[l,m,i,k],[m,l,k,i]].forEach(function(z4){ var A1=z4[0], B1=z4[1]; [0,A1.length-1].forEach(function(j){ var p=A1[j], pp=A1[j?j-1:1], best=1e9, bs=-1;
          for(var b=0;b<B1.length-1;b++){ var d=dSeg(p[0],p[1],B1[b][0],B1[b][1],B1[b+1][0],B1[b+1][1]); if(d<best){ best=d; bs=b; } }
          if(best<1.2 && bs>=0){ var an=ang([p[0]-pp[0],p[1]-pp[1]],[B1[bs+1][0]-B1[bs][0],B1[bs+1][1]-B1[bs][1]]); if(an<30 && !testaATesta(A1,B1,p[0],p[1])) caso(C10,p[0],p[1],'la via '+z4[2]+' entra nella '+z4[3]+' a '+Math.round(an)+' gradi',Math.round(30-an),{strade:[z4[2],z4[3]]}); } }); }); }
  K['strade.doppie']=chiudi(C9,0); K['strade.svincoli']=chiudi(C10,2.5);
  /* angoli stretti sulla linea di mezzo (sotto i 120 gradi fra due tratti) */
  var C11=classe('angoli sotto i 120 gradi fra due tratti consecutivi della linea di mezzo di una via');
  for(var i=0;i<NS;i++){ var l=S[i]; for(var h=1;h<l.length-1;h++){ var ux=l[h][0]-l[h-1][0], uz=l[h][1]-l[h-1][1], vx=l[h+1][0]-l[h][0], vz=l[h+1][1]-l[h][1], lu=Math.hypot(ux,uz), lv=Math.hypot(vx,vz); if(lu<1e-4||lv<1e-4) continue;
      var a=180-Math.acos(Math.max(-1,Math.min(1,(ux*vx+uz*vz)/(lu*lv))))*180/Math.PI; if(a<120) caso(C11,l[h][0],l[h][1],'via '+i+': angolo di '+Math.round(a)+' gradi',Math.round(120-a),{strada:i}); } }
  K['strade.angoli']=chiudi(C11,0);
  /* facce alla stessa quota: via su via, via su vicolo (lungo i nastri, ogni 2,5 m) */
  var C12=classe('punti dove due nastri diversi (via/via o via/vicolo) hanno facce rivolte allo stesso verso a meno di 3 cm');
  var vist={};
  for(var i=0;i<NS;i++){ var l=S[i], w=larghe(i); for(var k=0;k<l.length-1;k++){ var A0=l[k], B0=l[k+1], L=Math.hypot(B0[0]-A0[0],B0[1]-A0[1]); if(L<1e-6) continue; var n=Math.max(1,Math.ceil(L/.25)), ux=(B0[0]-A0[0])/L, uz=(B0[1]-A0[1])/L;
      for(var j=0;j<n;j++){ for(var q=-1;q<=1;q+=.5){ var x=A0[0]+ux*L*j/n-uz*w*q*.95, z=A0[1]+uz*L*j/n+ux*w*q*.95, col=colonna(x,z,function(t){ return t.o==='strade' && t.su; },1e-3);
          for(var c=0;c<col.length-1;c++){ var a=col[c], b=col[c+1]; if(a.y-b.y>.003) continue; if(a.t.ti===b.t.ti) continue;
            if(Math.abs(a.t.ti-b.t.ti)<3 && !a.t.vic && !b.t.vic) continue;      // triangoli vicini dello stesso pezzo di nastro
            var tipo=(a.t.vic||b.t.vic)?'via/vicolo':'via/via'; if(a.t.vic&&b.t.vic) continue; caso(C12,x,z,tipo,Math.round((.003-(a.y-b.y))*U*1000)/10); break; } } } } }
  K['strade.stessaQuota']=chiudi(C12,2,true);
  stradeForma(K);
}
/* La forma del nastro (4 dicembre 2026; l'utente: «una strada che viene interrata ogni tanto»; la correzione del primo lancio aveva tolto il terreno dalle vie inclinandole di traverso
   e mettendo gradini, che il collaudo non vedeva). Si legge la maglia delle strade: sotto RM.nVertStrade i vertici stanno a coppie (2s orlo sinistro, 2s+1 orlo destro della
   sezione s) e due sezioni vicine dello stesso nastro hanno i triangoli (2s, 2s+2, 2s+1). I vicoli (oltre RM.nVertStrade) sono esclusi: le loro soglie sono gradini voluti.
   strade.inclinate: sezioni con pendenza di traverso oltre il 15% (orli larghi almeno 2 m: le sezioni tagliate a un incrocio sono più strette), in gruppi di 30 m.
   strade.gradini: (a) fra due sezioni vicine dello stesso nastro (meno di 40 m) un orlo sale o scende più del 30% E più di 10 cm oltre quanto sale o scende il terreno disegnato
   sotto di lui (una salita vera, che segue il pendio, non è un gradino); (b) il capo di un nastro (orli e mezzo) che sta più di 15 cm sopra o sotto il nastro di un'altra
   via (o di un altro pezzo della stessa) nello stesso punto o 1,5 m oltre il capo. In gruppi di 30 m.
   strade.sospese: orli più di 50 cm sopra la quota normale (il lastricato sta 1 m sopra il terreno disegnato: RM.posa), cioè col vuoto sotto. In gruppi di 30 m. */
function stradeForma(K){ var g=RM.magliaStrade.geometry, P=g.attributes.position, I=g.index.array, nv=RM.nVertStrade, ns=nv>>1, s, t;
  var X=function(v){ return P.getX(v); }, Y=function(v){ return P.getY(v); }, Z=function(v){ return P.getZ(v); };
  var VIA={}; function via(x,z){ var k=Math.round(x)+','+Math.round(z); if(VIA[k]!=null) return VIA[k]; var b=-1, d=1e9; RM_TOPO.strade.forEach(function(l,i){ var q=dLinea(x,z,l); if(q<d){ d=q; b=i; } }); return VIA[k]=b; }
  var dopo=new Int32Array(ns).fill(-1), prima=new Int32Array(ns).fill(-1);
  for(t=0;t<I.length;t+=3){ var a=I[t]; if(a<nv && (a&1)===0 && I[t+1]===a+2 && I[t+2]===a+1 && a+3<nv){ dopo[a>>1]=(a>>1)+1; prima[(a>>1)+1]=a>>1; } }
  var pezzo=new Int32Array(ns).fill(-1), np=0; for(s=0;s<ns;s++){ if(pezzo[s]>=0) continue; if(prima[s]>=0 && pezzo[prima[s]]>=0){ pezzo[s]=pezzo[prima[s]]; continue; } var q=s; while(q>=0 && pezzo[q]<0){ pezzo[q]=np; q=dopo[q]; } np++; }
  /* inclinate e sospese */
  var CI=classe('sezioni delle vie con pendenza di traverso oltre il 15% (orli a più di 2 m), in gruppi di 30 m; quanto = pendenza in %'),
      CS=classe('orli delle vie più di 50 cm sopra la quota normale (1 m sopra il terreno disegnato), col vuoto sotto; in gruppi di 30 m; quanto = cm oltre la quota normale');
  for(s=0;s<ns;s++){ var l=2*s, r=l+1, wh=Math.hypot(X(l)-X(r),Z(l)-Z(r)); if(wh<.2) continue; var pe=Math.abs(Y(l)-Y(r))/wh, cx=(X(l)+X(r))/2, cz=(Z(l)+Z(r))/2;
    if(pe>.15) caso(CI,cx,cz,'via '+via(cx,cz)+' inclinata di traverso',Math.round(pe*100));
    [l,r].forEach(function(v){ var su=suoloA(X(v),Z(v)); if(su==null) return; var al=Y(v)-.1-su; if(al>.05) caso(CS,X(v),Z(v),'orlo della via '+via(X(v),Z(v))+' sospeso',Math.round(al*U*100)); }); }
  K['strade.inclinate']=chiudi(CI,30); K['strade.sospese']=chiudi(CS,30);
  /* gradini lungo il nastro */
  var CG=classe('gradini delle vie: fra due sezioni vicine (meno di 40 m) un orlo sale o scende più del 30% e più di 10 cm oltre il terreno sotto di lui; o il capo di un nastro più di 15 cm sopra o sotto il nastro che lo continua o lo incrocia; in gruppi di 30 m; quanto = cm');
  for(s=0;s<ns;s++){ if(dopo[s]<0) continue; [0,1].forEach(function(lato){ var v0=2*s+lato, v1=2*(s+1)+lato, d=Math.hypot(X(v1)-X(v0),Z(v1)-Z(v0)); if(d>4||d<1e-3) return;
      var dy=Y(v1)-Y(v0), s0=suoloA(X(v0),Z(v0)), s1=suoloA(X(v1),Z(v1)), dt=(s0==null||s1==null)?0:s1-s0;
      if(Math.abs(dy)/d>.3 && Math.abs(dy-dt)>.01) caso(CG,(X(v0)+X(v1))/2,(Z(v0)+Z(v1))/2,'gradino lungo la via '+via(X(v0),Z(v0)),Math.round(Math.abs(dy-dt)*U*100)); }); }
  /* gradini fra due nastri: i triangoli delle vie in secchi di 1 unità, col loro pezzo */
  var GT={}; for(t=0;t<I.length;t+=3){ var a2=I[t], b2=I[t+1], c2=I[t+2]; if(a2>=nv||b2>=nv||c2>=nv) continue; var x0=Math.floor(Math.min(X(a2),X(b2),X(c2))), x1=Math.floor(Math.max(X(a2),X(b2),X(c2))), z0=Math.floor(Math.min(Z(a2),Z(b2),Z(c2))), z1=Math.floor(Math.max(Z(a2),Z(b2),Z(c2)));
    if(x1-x0>8||z1-z0>8) continue; for(var ix=x0;ix<=x1;ix++) for(var iz=z0;iz<=z1;iz++){ var h=ix*100000+iz; (GT[h]||(GT[h]=[])).push(t); } }
  function quoteAltri(x,z,pz){ var L=GT[Math.floor(x)*100000+Math.floor(z)]||[], o=[]; L.forEach(function(t3){ var a3=I[t3]; if(pezzo[a3>>1]===pz) return;
      var y=quotaTri({ax:X(a3),ay:Y(a3),az:Z(a3),bx:X(I[t3+1]),by:Y(I[t3+1]),bz:Z(I[t3+1]),cx:X(I[t3+2]),cy:Y(I[t3+2]),cz:Z(I[t3+2])},x,z,-.02); if(y!=null) o.push(y); }); return o; }
  for(s=0;s<ns;s++){ var capo=(prima[s]<0)?1:(dopo[s]<0)?-1:0; if(!capo) continue; var nb=capo>0?dopo[s]:prima[s]; if(nb<0) continue;
    var l3=2*s, r3=l3+1, mx=(X(l3)+X(r3))/2, mz=(Z(l3)+Z(r3))/2, nx=mx-(X(2*nb)+X(2*nb+1))/2, nz=mz-(Z(2*nb)+Z(2*nb+1))/2, nl=Math.hypot(nx,nz)||1, peg=0, px=0, pz2=0;
    var punta=Math.hypot(X(l3)-X(r3),Z(l3)-Z(r3))<.05;      // 4 dicembre 2026, giro dei difetti: un capo a punta (i due orli nello stesso punto: la via tagliata di sbieco sull'orlo di un'altra) sta già dentro l'altra via; 1,5 m oltre la punta si misurava la pendenza di traverso dell'altra via (fino a 27 cm), non un gradino: lì si guarda solo la punta
    var yn=[Y(2*nb),Y(2*nb+1),(Y(2*nb)+Y(2*nb+1))/2];      // 4 dicembre 2026, giro dei difetti: 1,5 m oltre il capo la quota attesa è quella del nastro proseguito con la sua pendenza (da la sezione accanto al capo), non quella del capo: una via che continua in salita o in discesa al 13% faceva «gradini» di 19-22 cm che non c'erano (vie 0/18, 23, 32)
    [[X(l3),Z(l3),Y(l3)],[X(r3),Z(r3),Y(r3)],[mx,mz,(Y(l3)+Y(r3))/2]].forEach(function(p,ip){ (punta?[0]:[0,.15]).forEach(function(o){ var x=p[0]+nx/nl*o, z=p[1]+nz/nl*o, q=quoteAltri(x,z,pezzo[s]); if(!q.length) return;
        var at=p[2]+(o?(p[2]-yn[ip])/nl*o:0), m=q.reduce(function(a4,b4){ return Math.abs(b4-at)<Math.abs(a4-at)?b4:a4; }); if(Math.abs(m-at)>peg){ peg=Math.abs(m-at); px=p[0]; pz2=p[1]; } }); });
    if(peg>.015) caso(CG,px,pz2,'capo della via '+via(px,pz2)+' fuori quota sul nastro accanto',Math.round(peg*U*100)); }
  K['strade.gradini']=chiudi(CG,30); }

/* ================= PIANI ================= */
/* 25 dicembre 2026: 'saturno' non conta in questa classe: dal 700 senza il tetto sulla cella, l'angolo posteriore del suo podio sta sotto il pendio del Campidoglio, che dietro il tempio sale fino a 3 m sopra la cima del podio (come per la classe appoggio, sepolto) */
function piani(K){ var C=classe('monumenti presenti con punti (griglia di 5 m) dove il suolo disegnato sta più di 2 cm sopra la superficie più alta del monumento; quanto = cm al punto peggiore'),
  C2=classe('voci di RM.pianiFermi coperte da superfici di monumento visibili per più del 5 e meno del 50%: il terreno resta schiacciato dove il monumento non c\'è (sotto il 5% il monumento manca nell\'anno e non conta)');
  var per={};
  MON.forEach(function(m){ if(!vis(m.g)) return; var bb=new THREE.Box3().setFromObject(m.g); if(bb.isEmpty()) return;
    var n=0, tot=0, mx=0, dove=null;
    for(var x=bb.min.x+.25;x<bb.max.x;x+=.5) for(var z=bb.min.z+.25;z<bb.max.z;z+=.5){ var col=colonna(x,z,function(t){ return t.o==='mon' && t.mi===m.i && t.su; }); if(!col.length) continue; tot++; var tc=col[0].t; if(Math.abs((tc.bx-tc.ax)*(tc.cz-tc.az)-(tc.bz-tc.az)*(tc.cx-tc.ax))/2<.01) continue;      // 27 dicembre 2026: un triangolo sotto il metro quadro è l'orlo di un mucchio di macerie, che deve entrare nella terra: non è un pavimento
      var s=suoloA(x,z); if(s==null) continue; var d=s-col[0].y; if(d>.002 && m.mon!=='saturno'){ n++; if(d>mx){ mx=d; dove=[x,z]; } } }
    if(n) caso(C,dove[0],dove[1],(m.nome||m.id)+': '+n+' punti su '+tot,Math.round(mx*U*100),{monumento:m.id,punti:n,su:tot}); });
  K['piani.suoloSopra']=chiudi(C,0);
  (RM.pianiFermi||[]).forEach(function(f){ var tot=0, ok=0;
    for(var a=-1;a<=1.001;a+=.25) for(var b=-1;b<=1.001;b+=.25){ var lx=a*f[4]*.9, lz=b*f[5]*.9, x=f[0]+lx*f[2]+lz*f[3], z=f[1]-lx*f[3]+lz*f[2]; tot++;
      var col=colonna(x,z,function(t){ return t.o==='mon' && t.su; }); if(col.length) ok++; }
    if(ok/tot<.05) return;      // quasi nulla sotto: il monumento del piano non c'è nell'anno (terme di Costantino nel 300, cantine dopo il 271…), il piano non fa danni
    if(ok/tot<.5) caso(C2,f[0],f[1],'piano fermo a quota '+mt(f[6])+' m ('+Math.round(f[4]*2*U)+' x '+Math.round(f[5]*2*U)+' m): coperto '+Math.round(ok/tot*100)+'%',Math.round((1-ok/tot)*100)); });
  K['piani.fermiScoperti']=chiudi(C2,0); }

/* ================= ACQUEDOTTI ================= */
var CASTELLO={0:1,1:1,2:1,3:1};      // le linee che finiscono in un castello (castello:true in LINEE di js/mura.js: Claudia e Aniene Nuovo, Marcia, Vergine, Traiana)
function acquedotti(K){ var E=(RM.campateAcquedotti||[]).filter(function(e){ return !e.suolo; }), T=(RM.campateAcquedotti||[]), per={};
  T.forEach(function(e){ (per[e.li]||(per[e.li]=[])).push(e); });
  var C1=classe('capi e interruzioni delle arcate a più di 15 m da un castello, un monumento, un\'altra linea, e dentro 3,8 km; quanto = altezza dell\'ultima arcata in m'),
      C2=classe('pile di una linea dentro la luce o la pila di un\'altra linea'), C3=classe('pile dentro la carreggiata di una via'), C4=classe('altezza massima delle pile per linea (solo registro: casi oltre 30 m)'),
      C5=classe('campate col piede più di 50 cm sopra il suolo disegnato o col canale sotto il suolo');
  var BB=MON.filter(function(m){ return vis(m.g); }).map(function(m){ return new THREE.Box3().setFromObject(m.g); });
  function vicinoMon(x,z){ return BB.some(function(b){ return x>b.min.x-1.5&&x<b.max.x+1.5&&z>b.min.z-1.5&&z<b.max.z+1.5; }); }
  function capi(e){ var c=Math.cos(e.ang), s=-Math.sin(e.ang); return [[e.x-c*e.len/2,e.z-s*e.len/2],[e.x+c*e.len/2,e.z+s*e.len/2]]; }
  Object.keys(per).forEach(function(li){ var L=per[li].slice().sort(function(a,b){ return a.ord-b.ord; }), hmax=0, hx=0, hz=0;
    L.forEach(function(e){ var h=e.cima-e.y-.2; if(h>hmax){ hmax=h; hx=e.x; hz=e.z; } });
    if(hmax>3) caso(C4,hx,hz,'linea '+li+': pile alte fino a '+Math.round(hmax*U)+' m',Math.round(hmax*U));
    if(L[0].suolo) return;
    for(var k=0;k<L.length;k++){ var e=L[k], prima=L[k-1], dopo=L[k+1];
      [[prima,0],[dopo,1]].forEach(function(z2){ var v=z2[0], cp=capi(e)[z2[1]], aperto=!v || Math.hypot(v.x-e.x,v.z-e.z)>(e.len+v.len)/2*1.4; if(!aperto) return;
        var x=cp[0], z=cp[1], alto=e.cima-RM.hSuolo(x,z);
        if(Math.hypot(x,z)>380) return; if(!v && z2[1]===1 && CASTELLO[li]) return;
        if(vicinoMon(x,z)) return;
        if(e.pieno && alto<.6) return;      // 4 dicembre 2026: una testata (campata piena dal suolo al canale, js/mura.js) alta meno di 6 m è il canale che entra nel terreno o ne esce (inizi della Vergine e dell'Antoniniano): non è un capo nel vuoto; più alta resta un caso
        var altra=T.some(function(q){ return q.li!=e.li && Math.hypot(q.x-x,q.z-z)<1.5; }); if(altra) return;
        var pv=(RM.portePosti||[]).filter(function(p){ return Math.hypot(p.x-x,p.z-z)<3; })[0];
        caso(C1,x,z,'linea '+li+': '+(v?'interruzione':'capo')+' (campata '+e.ord+')'+(pv?' a '+Math.round(Math.hypot(pv.x-x,pv.z-z)*U)+' m dalla '+pv.nome:''),Math.round(alto*U)); }); }
    });
  /* incroci fra linee: campate di linee diverse con le scatole in pianta che si toccano */
  var G={}; T.forEach(function(e,i){ var k=Math.floor(e.x/2)+','+Math.floor(e.z/2); (G[k]||(G[k]=[])).push(i); });
  function rett(e){ var c=Math.cos(e.ang), s=-Math.sin(e.ang); return {x:e.x,z:e.z,ux:c,uz:s,a:e.len/2,b:(e.larga||.25)/2}; }
  function tocca(A,B){ var ax=[[A.ux,A.uz],[-A.uz,A.ux],[B.ux,B.uz],[-B.uz,B.ux]]; for(var i=0;i<4;i++){ var n=ax[i], pa=Math.abs(A.ux*n[0]+A.uz*n[1])*A.a+Math.abs(-A.uz*n[0]+A.ux*n[1])*A.b, pb=Math.abs(B.ux*n[0]+B.uz*n[1])*B.a+Math.abs(-B.uz*n[0]+B.ux*n[1])*B.b, d=Math.abs((B.x-A.x)*n[0]+(B.z-A.z)*n[1]); if(d>pa+pb-.01) return false; } return true; }
  var visti={};
  T.forEach(function(e,i){ var cx=Math.floor(e.x/2), cz=Math.floor(e.z/2); for(var a=-1;a<=1;a++) for(var b=-1;b<=1;b++){ (G[(cx+a)+','+(cz+b)]||[]).forEach(function(j){ if(j<=i) return; var f=T[j]; if(f.li===e.li) return;
      var kk=Math.min(e.li,f.li)+'-'+Math.max(e.li,f.li)+'@'+Math.round(e.x)+','+Math.round(e.z); if(visti[kk]) return;
      if(tocca(rett(e),rett(f))){ visti[kk]=1; caso(C2,(e.x+f.x)/2,(e.z+f.z)/2,'linee '+e.li+' e '+f.li+' si compenetrano',Math.round(Math.min(e.cima-e.y,f.cima-f.y)*U)); } }); } });
  /* pile sulla carreggiata; appoggio */
  T.forEach(function(e){ var cp=capi(e);
    if(!e.suolo) cp.forEach(function(p){ var ys=RM.quotaStrada(p[0],p[1]); if(ys!=null) caso(C3,p[0],p[1],'pila della linea '+e.li+' sulla via',1,{linea:e.li}); });
    var g=Math.min(RM.hSuolo(cp[0][0],cp[0][1]),RM.hSuolo(cp[1][0],cp[1][1]),RM.hSuolo(e.x,e.z)), gm=Math.max(RM.hSuolo(cp[0][0],cp[0][1]),RM.hSuolo(cp[1][0],cp[1][1]),RM.hSuolo(e.x,e.z));
    if(e.y-g>.05) caso(C5,e.x,e.z,'linea '+e.li+': piede sospeso',Math.round((e.y-g)*U*100)/100);
    else if(!e.suolo && gm>e.cima) caso(C5,e.x,e.z,'linea '+e.li+': canale sotto il suolo',Math.round((gm-e.cima)*U*100)/100); });
  K['acquedotti.capi']=chiudi(C1,0); K['acquedotti.incroci']=chiudi(C2,3); K['acquedotti.pileSullaVia']=chiudi(C3,1.5); K['acquedotti.altezze']=chiudi(C4,0); K['acquedotti.appoggio']=chiudi(C5,1); }

/* ================= APPOGGIO (per specie, con la quota del piede vera) ================= */
function appoggio(K){ var C=classe('case (isolati) col piede più di 50 cm sopra il suolo disegnato in un angolo, o il terreno sopra la cima del muro'),
  C2=classe('porte delle mura: piede sopra il suolo disegnato al centro, o fondazione più profonda dei 3 m più il dislivello (dal 271)'), C9=classe('alberi col piede del tronco sospeso oltre 50 cm su suolo, via o monumento (22 dicembre 2026; riserva 1609)'), C3=classe('istanze di alberi e chiese minori con la base sospesa oltre 50 cm (nessun punto della base a meno di 50 cm da suolo, via o monumento)'),
    C4=classe('case (isolati) con la parte cieca dello zoccolo più alta di 5 m: sotto la soglia i primi 9 m sono piani con finestre e botteghe, sotto è sostruzione (dal 4 dicembre 2026, sera: prima si contava tutto lo zoccolo, b.y meno b.piedeY, oltre 5 m); quanto = metri di parte cieca'),
    C7=classe('case (isolati) con più di 9 m di muro sotto la soglia (dalla base della casa, b.y meno 1,5 m, al suolo disegnato più basso del lotto): i lotti troppo ripidi per un terrazzo; quanto = metri'),
    C6=classe('case (isolati, anche in rovina e i lotti dei nuclei altomedievali) sepolte: il suolo disegnato, nella griglia 7 x 7 del lotto o lungo il perimetro dei muri, arriva a meno di 3 m dalla cima del muro, o sopra (dal 4 dicembre 2026, sera; prima: più di 1 m sopra la soglia); quanto = metri che mancano ai 3 m'),
    C8=classe('case incassate a monte (solo registro, non è un difetto): il suolo sta più di 1 m sopra la soglia, ma almeno 3 m di muro restano fuori; quanto = metri sopra la soglia');
  /* appoggio.sepolte (4 dicembre 2026; l'utente, con una cattura del Quirinale: «le case che per metà finiscono sotto il terreno»): il caso opposto dello zoccolo. La casa sta su
     RM.h al centro del lotto; il suolo disegnato è una maglia larga (45-64 m) che fra due vertici passa sopra o sotto RM.h. appoggio.case guardava solo il terreno sopra la cima del muro */
  (RM.isolati||[]).forEach(function(b){ if((b.nasce && ANNO<b.nasce) || (b.via && ANNO>=b.via-1)) return; if(b.y==null) return;
    var c=Math.cos(b.ry||0), s=Math.sin(b.ry||0), w=(b.w||1)/2, d=(b.d||1)/2, so=b.y-(b.tipo===3?.02:.06), mx=-1e9, u, v;
    for(u=0;u<=12;u++) for(v=0;v<=12;v++){ if(u%2 && v%2 && u>0 && u<12 && v>0 && v<12) continue; if((u%2||v%2) && !(u===0||u===12||v===0||v===12)) continue;
      var lx=(u/6-1)*w, lz=(v/6-1)*d; mx=Math.max(mx,RM.hSuolo(b.x+lx*c+lz*s,b.z-lx*s+lz*c)-so); }
    /* 4 dicembre 2026, sera (case incassate a monte, js/citta.js): sepolta se il suolo arriva a meno di 3 m dalla cima del muro (72% dell'altezza dell'istanza in quest'anno);
       col suolo più di 1 m sopra la soglia ma almeno 3 m di muro fuori è «incassata» (solo registro) */
    var kA=b.nasce?1:(b.lasciato!=null && ANNO>=b.lasciato && b.bassa0!=null)?b.bassa0:Math.max(b.kMonte||0,1-.42*RM.sfuma(470,720,ANNO)), cimaM=.72*(b.alt*kA+.15)-.15+.06, fuori=cimaM-mx;      // l'altezza della casa in quest'anno (lasciata: quella che aveva quando fu lasciata)
    var lasc=b.lasciato!=null && ANNO>=b.lasciato;      // una casa lasciata (rovina) è sepolta solo se il suolo supera la cima che aveva: il guscio incassato nel colle esce per la sua parte
    if(fuori<(lasc?0:.3) && mx>.1) caso(C6,b.x,b.z,'casa (tipo '+b.tipo+', forma '+b.fm+') sepolta: il suolo a '+mt(fuori)+' m dalla cima del muro',Math.round((.3-fuori)*U*10)/10);
    else if(mx>.1) caso(C8,b.x,b.z,'casa (tipo '+b.tipo+', forma '+b.fm+') incassata di '+mt(mx)+' m a monte',Math.round(mx*U*10)/10); });
  (RM.isolati||[]).forEach(function(b){ if((b.nasce && ANNO<b.nasce) || (b.via && ANNO>=b.via-1)) return; if(b.y==null) return;
    var c=Math.cos(b.ry||0), s=Math.sin(b.ry||0), w=(b.w||1)/2, d=(b.d||1)/2, hs=[];
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(q){ var lx=q[0]*w*.95, lz=q[1]*d*.95; hs.push(RM.hSuolo(b.x+lx*c+lz*s,b.z-lx*s+lz*c)); });
    var mn=Math.min.apply(null,hs), pY=b.piedeY!=null?b.piedeY:b.y;      /* 4 dicembre 2026: b.piedeY è la base disegnata più alta fra le forme della casa, con lo zoccolo (aPiede in js/citta.js); prima si confrontava b.y, che stava da 0,6 a 1,5 m sopra la base vera */
    if(pY-mn>.05) caso(C,b.x,b.z,'casa (tipo '+b.tipo+') col piede sospeso',Math.round((pY-mn)*U*10)/10);
    var sotto=b.piedeY!=null?b.y-.15-b.piedeY:0;      /* 4 dicembre 2026, sera (le case sui pendii): la casa sta sul lato a monte e sotto la soglia a valle continua con piani abitati per 9 m (js/citta.js, CASA_SOTTO); oltre, sostruzione a filari */
    if(sotto-.9>.5) caso(C4,b.x,b.z,'casa (tipo '+b.tipo+', forma '+b.fm+') con '+mt(sotto-.9)+' m di sostruzione cieca sotto i piani a valle',Math.round((sotto-.9)*U*10)/10);
    if(sotto>.9) caso(C7,b.x,b.z,'casa (tipo '+b.tipo+', forma '+b.fm+') con '+mt(sotto)+' m di muro sotto la soglia',Math.round(sotto*U*10)/10); });
  /* la base di una porta è il punto più basso del suolo sotto di lei meno 3 m di fondazione (js/mura.js): si controlla che lo sia ancora */
  if(ANNO>=271) (RM.porte||[]).forEach(function(p){ if(p.y==null) return; var piede=p.y+.3, g=RM.hSuolo(p.x,p.z), sotto=g-piede, dis=(p.dislivello||0);
    if(piede-g>.05) caso(C2,p.x,p.z,(p.nome||p.id||'porta')+': base sospesa '+mt(piede-g)+' m',Math.round((piede-g)*U*10)/10);
    else if(sotto>dis+.05) caso(C2,p.x,p.z,(p.nome||p.id||'porta')+': fondazione sotto il suolo di '+mt(sotto+.3)+' m (attesi 3 + '+mt(dis)+')',Math.round((sotto-dis)*U*10)/10); });
  /* istanze: per gruppo citta (alberi), nuclei, mura; la base della scatola contro suolo, vie e monumenti. Dal 22 dicembre 2026 per gli alberi conta anche il piede del tronco (le chiome a ciuffi hanno una scatola larga il doppio, che sporge dai terrazzi) e una classe a parte, appoggio.tronchi, guarda solo quello, con la quota del piede stesso: gli alberi sono un poco inclinati e l'angolo di una scatola larga scende */
  var M=new THREE.Matrix4(), W=new THREE.Matrix4(), V=new THREE.Vector3(), per={};
  RM.scene.traverse(function(ob){ if(!ob.isInstancedMesh || !vis(ob)) return; var gr=ob.userData.gruppo||'-'; if(gr==='vita'||gr==='monumenti') return;
    var g=ob.geometry; if(!g.boundingBox) g.computeBoundingBox(); var bb=g.boundingBox, alto=bb.max.y-bb.min.y, largo=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z);
    /* 22 dicembre 2026: le maglie con aPiede sono case e domus in rovina, col basamento che scende fino a terra nello shader: passavano per alberi sospesi (falsi casi, riserva 1609). 27 dicembre 2026: quelle con aPatina sono i pezzi delle chiese minori (js/nuclei.js): l'aula alta passava per un albero, e quella di San Silvestro in Capite sta apposta sul tetto del monastero */
    /* solo alberi (gruppo citta) e chiese minori (nuclei): le maglie senza gruppo (mura, ponti, pezzi degli acquedotti) hanno la scatola che non parte dal piede e danno solo falsi casi */
    var specie=gr==='citta'?(alto>largo*1.2&&largo<2&&!g.attributes.aPiede&&!g.attributes.aPatina?'albero':null):(gr==='nuclei'?'chiesa minore':null); if(!specie) return;
    for(var k=0;k<ob.count;k++){ ob.getMatrixAt(k,M); W.multiplyMatrices(ob.matrixWorld,M); if(Math.abs(W.elements[0])+Math.abs(W.elements[5])+Math.abs(W.elements[10])<1e-6) continue;
      var lo=1e9, pts=[]; [[bb.min.x,bb.min.z],[bb.max.x,bb.min.z],[bb.min.x,bb.max.z],[bb.max.x,bb.max.z],[(bb.min.x+bb.max.x)/2,(bb.min.z+bb.max.z)/2]].concat(gr==='citta'?[[0,0]]:[]).forEach(function(p){ V.set(p[0],bb.min.y,p[1]).applyMatrix4(W); lo=Math.min(lo,V.y); pts.push([V.x,V.z,V.y]); });
      var ok=false, sc=1e9; pts.forEach(function(p){ if(ok) return; var lo1=p===pts[5]?p[2]:lo; var gy=RM.hSuolo(p[0],p[1]); sc=Math.min(sc,lo1-gy); if(lo1-gy<=.05){ ok=true; return; } var col=colonna(p[0],p[1],function(t){ return t.su && t.o!=='suolo'; }); for(var i=0;i<col.length;i++) if(Math.abs(col[i].y-lo1)<=.05){ ok=true; return; } });
      if(gr==='citta'){ var pt=pts[5], alt=pt[2]-RM.hSuolo(pt[0],pt[1]); if(alt>.05 && !colonna(pt[0],pt[1],function(t){ return t.su && t.o!=='suolo'; }).some(function(q){ return Math.abs(q.y-pt[2])<=.05; })) caso(C9,pt[0],pt[1],'tronco sospeso',Math.round(alt*U*10)/10,{specie:specie}); }
      if(!ok) caso(C3,pts[4][0],pts[4][1],specie+' ('+gr+') sospesa',Math.round(sc*U*10)/10,{specie:specie}); } });
  K['appoggio.case']=chiudi(C,0); K['appoggio.porte']=chiudi(C2,0); K['appoggio.istanze']=chiudi(C3,1,true); K['appoggio.tronchi']=chiudi(C9,0,true); K['appoggio.zoccoli']=chiudi(C4,0); K['appoggio.sottoSoglia']=chiudi(C7,0); K['appoggio.sepolte']=chiudi(C6,0); K['appoggio.incassate']=chiudi(C8,0); }

/* ================= SCALE E APPOGGIO DEI MONUMENTI (5 dicembre 2026, giro A) =================
   L'utente, dall'iPhone: «Ci sono delle scale dove non ci si arriva, altre che sono immerse nel terreno»; «L'arco di Tito è sospeso a mezz'aria?».
   Le scale le registra chi le disegna (B.scala in js/costruttore.js, RM.scale in js/monumenti.js: punti dal piede al capo, in coordinate del mondo). Contano solo le scale dei
   monumenti presenti e visibili nell'anno.
   scale.sepolte: un gradino (o il piede) col piano più di 25 cm sotto il suolo disegnato nel suo punto; quanto = cm al gradino peggiore.
   scale.sospese: il piede più di 30 cm sopra la superficie più alta che ha sotto (suolo, via, monumento), o il capo senza un piano entro 30 cm; quanto = cm.
   scale.alzate: un'alzata (fra due punti registrati) più alta di 50 cm: un gradino che non si sale; quanto = cm dell'alzata più alta.
   scale.isolate: il piede a più di 12 m da un posto dove si cammina (via o vicolo, un piano di monumento entro 1 m dal suolo, il capo di un'altra scala raggiungibile, o un piano
   alla quota del capo di una scala raggiungibile dello stesso monumento, o di una voce legata a lui con «come», dal 13 dicembre 2026) alla stessa quota (entro 1 m più 25 cm ogni 10 m di distanza); quanto = metri al posto più vicino, o 99.
   appoggio.monumenti: per ogni monumento presente, il piede (il vertice più basso entro 2 m da quattro punti presso gli angoli della pianta, al 90%, e dal centro) contro la
   superficie più alta sotto di lui (suolo disegnato, via, altro monumento). 27 dicembre 2026: si leggono TUTTI i vertici (prima uno ogni due o tre nei monumenti con più di 160.000, e il piede del teatro di Pompeo sfuggiva) e un piede entro 2 m basta, come dice la regola (prima 30 cm: il Settizodio risultava sospeso ma poggia): sospeso oltre 30 cm, o sepolto oltre 1 m sotto il suolo; quanto = cm. */
var SC_TOL=.03;
function scaleEAppoggio(K){ var S=(RM.scale||[]).filter(function(s){ return presente(s.mon,ANNO) && MON.some(function(m){ return m.mon===s.mon && vis(m.g); }); });
  var CS=classe('scale con un gradino (o il piede) più di 25 cm sotto il suolo disegnato; quanto = cm al gradino peggiore'),
      CP=classe('scale col piede più di 30 cm sopra la superficie che ha sotto, o col capo senza un piano entro 30 cm; quanto = cm'),
      CA=classe('scale con un\'alzata più alta di 50 cm (fra due punti registrati); quanto = cm'),
      CI=classe('scale col piede a più di 12 m da un posto dove si cammina (via, vicolo, piano di monumento a terra, capo di un\'altra scala raggiungibile); quanto = metri, 99 oltre 30 m');
  function nomeS(s){ return (s.nome||s.mon); }
  function sotto(x,z,y){ var c=colonna(x,z,function(t){ return t.su; },1e-3), m=null; for(var i=0;i<c.length;i++){ if(c[i].y<=y+SC_TOL){ m=c[i].y; break; } } var s=RM.hSuolo(x,z); return m==null?s:Math.max(m,Math.min(s,y+SC_TOL)); }
  S.forEach(function(s){ var p=s.p, i, peg=0, pp=null;
    for(i=0;i<p.length-1;i++){ var d=RM.hSuolo(p[i][0],p[i][2])-p[i][1]; if(d>.025 && d>peg){ peg=d; pp=p[i]; } }
    if(pp) caso(CS,pp[0],pp[2],nomeS(s)+': gradino '+Math.round(peg*U*100)+' cm sotto il suolo',Math.round(peg*U*100),{monumento:s.mon});
    var a=p[0], su=sotto(a[0],a[2],a[1]); if(a[1]-su>SC_TOL) caso(CP,a[0],a[2],nomeS(s)+': piede '+Math.round((a[1]-su)*U*100)+' cm sopra ciò che ha sotto',Math.round((a[1]-su)*U*100),{monumento:s.mon});
    var c=p[p.length-1], cc=colonna(c[0],c[2],function(t){ return t.su; },1e-3), ok=cc.some(function(q){ return Math.abs(q.y-c[1])<=SC_TOL; }) || Math.abs(RM.hSuolo(c[0],c[2])-c[1])<=SC_TOL;
    if(!ok){ var near=cc.reduce(function(m,q){ return Math.min(m,Math.abs(q.y-c[1])); },Math.abs(RM.hSuolo(c[0],c[2])-c[1])); caso(CP,c[0],c[2],nomeS(s)+': capo senza piano ('+Math.round(near*U*100)+' cm)',Math.round(near*U*100),{monumento:s.mon}); }
    var al=0; for(i=1;i<p.length;i++) al=Math.max(al,Math.abs(p[i][1]-p[i-1][1])); if(al>.05) caso(CA,a[0],a[2],nomeS(s)+': alzata di '+Math.round(al*U*100)+' cm',Math.round(al*U*100),{monumento:s.mon}); });
  /* raggiungibili: si parte dalle scale col piede vicino a una via, a un vicolo o a un piano a terra; poi i capi delle scale raggiunte rendono raggiungibili i piani alla loro quota */
  var R=S.map(function(){ return false; }), dist=S.map(function(){ return 99; });
  var COME_DI={}; MON.forEach(function(m){ if(m.come && m.mon) COME_DI[m.mon]=m.come; });      /* 13 dicembre 2026 (teatri, passo 9b): la scala di una voce legata a un'altra con «come» (il propileo del portico d'Ottavia, che ne è la porta) rende raggiungibile il piano della voce su cui poggia, alla quota del suo capo: è il «monumento su cui poggia» del commento qui sotto, che il codice non guardava. LIMITE, misurato: la regola guarda le quote, non se il passaggio è aperto. Su una copia di HEAD (propileo ancora a cella piena, ma con la scala già al piano del portico) da sola porta scale.isolate da 3 a 2: toglie il caso della scala di Giove nel cortile. Vale perché dal passo 9b il propileo è davvero aperto sulle due fronti (guardato nelle vedute); chi lo richiude o chiude un'altra voce «come» deve ricontrollarlo a occhio. Nessun'altra voce cambia */
  function aTerra(t,x,z){ return t.o==='mon' && t.y<=RM.hSuolo(x,z)+.1; }
  function cerca(s,pred){ var a=s.p[0], best=99; for(var ri=0;ri<=4;ri++){ var r=ri*.3, na=ri?12:1; for(var k=0;k<na;k++){ var an=k*Math.PI/6, x=a[0]+Math.cos(an)*r, z=a[2]+Math.sin(an)*r, tol=.1+.025*r;
      var col=colonna(x,z,function(t){ return t.su && (t.o==='strade' || t.o==='mon'); },1e-3);
      for(var q=0;q<col.length;q++){ var t=col[q]; if(Math.abs(t.y-a[1])>tol) continue; t={o:t.t.o,y:t.y,mi:t.t.mi}; if(pred(t,x,z)){ best=Math.min(best,r); break; } } } if(best<99) break; } return best; }
  S.forEach(function(s,i){ var d=cerca(s,function(t,x,z){ return t.o==='strade' || aTerra(t,x,z); }); if(d<99){ R[i]=true; dist[i]=d; } });
  for(var giro=0;giro<6;giro++){ var cambiato=false;
    S.forEach(function(s,i){ if(R[i]) return; var a=s.p[0];
      /* il capo di un'altra scala raggiungibile accanto al piede, o un piano dello stesso monumento (o del monumento su cui poggia) alla quota del capo di una sua scala raggiungibile */
      var vic=S.some(function(o,j){ if(!R[j]||j===i) return false; var c=o.p[o.p.length-1]; return Math.hypot(c[0]-a[0],c[2]-a[2])<1.2 && Math.abs(c[1]-a[1])<.1; });
      var d=vic?0:cerca(s,function(t){ if(t.o!=='mon') return false; var mm=MON[t.mi]; return S.some(function(o,j){ if(!R[j]) return false; var c=o.p[o.p.length-1]; return (o.mon===mm.mon || COME_DI[o.mon]===mm.mon) && Math.abs(c[1]-t.y)<.05; }); });
      if(d<99){ R[i]=true; dist[i]=d; cambiato=true; } });
    if(!cambiato) break; }
  S.forEach(function(s,i){ if(R[i]) return; var a=s.p[0], b=99;      /* quanto è lontano il posto più vicino dove si cammina, anche a un'altra quota (per l'elenco) */
    for(var r=1.5;r<=3;r+=.5){ for(var k=0;k<16&&b>=99;k++){ var an=k*Math.PI/8, x=a[0]+Math.cos(an)*r, z=a[2]+Math.sin(an)*r; if(colonna(x,z,function(t){ return t.su && t.o==='strade'; },1e-3).length) b=r; } if(b<99) break; }
    caso(CI,a[0],a[2],nomeS(s)+': piede lontano da vie e piazze'+(b<99?' (una via a '+Math.round(b*U)+' m)':' (nessuna via entro 30 m)'),b<99?Math.round(b*U):99,{monumento:s.mon}); });
  K['scale.sepolte']=chiudi(CS,0); K['scale.sospese']=chiudi(CP,0); K['scale.alzate']=chiudi(CA,0); K['scale.isolate']=chiudi(CI,0);
  /* appoggio dei monumenti */
  var CM=classe('monumenti presenti col piede (vertice più basso entro 2 m da un punto presso gli angoli della pianta o dal centro) più di 30 cm sopra la superficie sotto di lui, o più di 1 m sotto il suolo disegnato; quanto = cm'), V=new THREE.Vector3();
  MON.forEach(function(m){ if(!vis(m.g) || !m.g.geometry || !m.g.geometry.attributes.position) return; var g=m.g.geometry; if(!g.boundingBox) g.computeBoundingBox(); var bb=g.boundingBox, W=m.g.matrixWorld;
    var cx=(bb.min.x+bb.max.x)/2, cz=(bb.min.z+bb.max.z)/2, hx=(bb.max.x-bb.min.x)/2*.9, hz=(bb.max.z-bb.min.z)/2*.9;
    /* la pianta (scatola locale) divisa in 3 x 3: in ogni cella d'angolo e in quella di mezzo il vertice più basso; il sospeso si guarda solo agli angoli (in mezzo stanno fornici, volte, corti) */
    var hx3=(bb.max.x-bb.min.x)/3, hz3=(bb.max.z-bb.min.z)/3, cel=[[0,0],[2,0],[2,2],[0,2],[1,1]].map(function(q){ return {i:q[0],j:q[1],lo:1e9,x:0,z:0}; });
    var P=g.attributes.position, st=1, I3=new THREE.Matrix4();
    for(var k=0;k<P.count;k+=st){ var lx=P.getX(k), lz=P.getZ(k), ci=Math.min(2,Math.floor((lx-bb.min.x)/(hx3||1))), cj=Math.min(2,Math.floor((lz-bb.min.z)/(hz3||1)));
      for(var j=0;j<5;j++){ var q=cel[j]; if(q.i!==ci||q.j!==cj) continue; V.fromBufferAttribute(P,k).applyMatrix4(W); if(V.y<q.lo){ q.lo=V.y; q.x=V.x; q.z=V.z; } } }
    var peg=0, dove=null, che='', gmin=Math.min.apply(null,cel.map(function(q){ return q.lo; })), soglia=gmin+Math.max(.3,(bb.max.y-bb.min.y)/3);      // una cella d'angolo che ha solo parti alte (il braccio di una statua, la cornice) non è un piede
    cel.forEach(function(q,j){ if(q.lo>1e8) return; var s=RM.hSuolo(q.x,q.z), su=sotto(q.x,q.z,q.lo);
      if(inAcqua(q.x,q.z)) return;      // nell'acqua (mulini, pile): il fondo non conta
      if(j<4 && q.lo<=soglia && q.lo-su>.03 && q.lo-su>peg){      // 11 dicembre 2026 (riserva 943): il confine di una cella può tagliare una faccia e lasciarle solo vertici alti, col piede a pochi centimetri nella cella accanto (capo rotondo della porticus del Sessorio: piede a 1,6 cm, 3 cm sotto il suolo); non è sospeso se la stessa maglia ha un vertice entro 30 cm in pianta che tocca la superficie di sotto. Provato su HEAD nei sei anni: nessun caso di prima cambia
        var tocca=false; for(var k2=0;k2<P.count && !tocca;k2+=st){ V.fromBufferAttribute(P,k2).applyMatrix4(W); if(V.y<=su+.03 && (V.x-q.x)*(V.x-q.x)+(V.z-q.z)*(V.z-q.z)<.04) tocca=true; }
        if(!tocca){ peg=q.lo-su; dove=q; che='sospeso'; } }
      else if(s-q.lo>.1 && s-q.lo-.1>peg){ peg=s-q.lo-.1; dove=q; che='sepolto'; } });
    if(dove && !(che==='sospeso' && /^(rostribronzi|divobronzi|dioclebronzi|rostricolonne|ulpiastatue|atticoulpia|atticoulpiarov|tettoulpiabr|tettoulpia|tettoulpiarov|vaschecirco|pulvinar|pulvinarrovina|fangocirco|tegolepietro|pignapietro)$/.test(m.mon||'')) && !(che==='sepolto' && /^(paceaula|tabularium|arce|saturno)$/.test(m.mon||''))) caso(CM,dove.x,dove.z,(m.nome||m.id)+(m.come?' (come: '+m.come+')':'')+': '+che+' di '+Math.round((che==='sospeso'?peg:peg+.1)*U*100)+' cm',Math.round(peg*U*100),{monumento:m.id,tipo:che}); });
  /* 27 dicembre 2026: ammessi sospesi, guardati in foto: le vasche sulla spina del Circo Massimo, il pulvinar (e la sua rovina) sulla cavea, il fango dell'arena, le tegole sul tetto e la Pigna sul suo piede nell'atrio di San Pietro: poggiano su altre maglie */
  /* 25 dicembre 2026: 'saturno' pure: il podio del tempio sta contro il pendio del Campidoglio, che nel modello dietro il tempio sale fino a 9 m sopra la sua base (sonda del terreno: giro di Saturno, Vespasiano e Concordia) */
  /* 23 dicembre 2026: 'paceaula' e' ammessa sepolta: lo spigolo est del Tempio della Pace sta contro il pendio della Velia, che nel modello lì è 4 m più alto del suo pavimento (riserva 1694) */
  /* 24 dicembre 2026: 'tabularium' e 'arce' pure: il Tabularium è costruito contro il colle e i muri di tufo dell'Arce scendono dentro il pendio (Arata 2010) */
  /* 24 dicembre 2026, sera: 'ulpiastatue' ammessa sospesa: quadrighe, bighe, aquile e cavalli del Foro di Traiano stanno sui cornicioni della basilica (guardate in foto). 26 dicembre: 'atticoulpia' e 'atticoulpiarov' pure, l'attico della facciata sopra il portico: prima era dentro la voce della basilica, ora è a parte perché dal 780 ha le lacune. 27 dicembre, sera: 'tettoulpiabr', 'tettoulpia' e 'tettoulpiarov', il tetto della stessa basilica, che poggia sui muri della voce del foro (guardato dall'alto a 550, 700 e 800) */
  K['appoggio.monumenti']=chiudi(CM,0);
  /* le testate dei ponti (5 dicembre 2026, giro A; l'utente: «Questo ponte di legno … finisce nel vuoto?»): il piede di ogni rampa (RM.ponti[i].piedi, da rampe() in js/mura.js)
     deve toccare il lastricato di una via entro 3 m, alla sua quota (entro 50 cm). Sull'isola Tiberina vale il piano dell'isola. Non contano i ponti chiusi o assenti in quell'anno */
  var CT=classe('piedi delle rampe dei ponti presenti a più di 3 m dal lastricato di una via (non un vicolo), sull\'isola escluso; quanto = metri, 99 oltre 30 m');
  (RM.ponti||[]).forEach(function(p){ if(!p.piedi) return; var st=RM.statoMonumento?RM.statoMonumento(p.id,ANNO).s0:'uso'; if(st==='assente'||st==='chiuso') return;
    p.piedi.forEach(function(f,k){ if(RM.isolaTiberina && RM.isolaTiberina.dentro && RM.isolaTiberina.dentro(f.x,f.z)) return; var best=99;
      for(var r=0;r<=3&&best>=99;r+=.1){ var na=r?Math.max(8,Math.round(r*40)):1; for(var j=0;j<na;j++){ var an=j*2*Math.PI/na, x=f.x+Math.cos(an)*r, z=f.z+Math.sin(an)*r;
          if(colonna(x,z,function(t){ return t.su && t.o==='strade' && !t.vic; },1e-3).some(function(c){ return Math.abs(c.y-f.y)<.5; })){ best=r; break; } } }
      if(best*U>3) caso(CT,f.x,f.z,(p.nome||p.id)+': testata '+(k+1)+' senza via'+(best<99?' (una via a '+Math.round(best*U)+' m)':' (nessuna via entro 30 m)'),best<99?Math.round(best*U):99,{monumento:p.id}); }); });
  K['ponti.testate']=chiudi(CT,0); }

/* ================= INGRESSI DEI MONUMENTI (5 dicembre 2026, giro A, seconda metà) =================
   L'utente, con una cattura dall'alto di Balbo, portico d'Ottavia, Apollo, Bellona e Marcello: «Vedi altri monumenti senza una via di ingresso comunque».
   Ogni monumento con un nome dichiara il suo ingresso (o.ingresso, tabella INGRESSI in js/monumenti.js): null non conta; 'scala' = i piedi delle sue scale registrate (verso fuori:
   dal secondo punto al piede); 'giro' = punti lungo il contorno della pianta, 1,5 m fuori (verso fuori: dal centro); 'x+'... = il mezzo di quel lato; [x, z] = un punto.
   Un ingresso va bene se entro 8 m davanti a lui (ventaglio di 120 gradi) c'è un posto dove si cammina alla sua quota (entro 1 m più 25 cm ogni 10 m): nastro di una via o di un
   vicolo, o un piano di un monumento (piazza, lastricato, gradini, anche dello stesso monumento) che non sia la scala da cui parte, e se nei 6 m davanti non c'è una casa o un
   altro monumento più alto di 2 m. Il monumento conta se nessun suo ingresso va bene; quanto = metri al posto più vicino (99 oltre 30 m), o 0 se è chiuso davanti. */
function ingressi(K){ var C=classe('monumenti presenti il cui ingresso (o.ingresso in js/monumenti.js) sta a più di 8 m da una via, un vicolo, una piazza o un lastricato alla sua quota, o è chiuso entro 6 m davanti da una casa o da un altro monumento; quanto = metri (99 oltre 30 m; 0 = chiuso davanti)');
  var IS=RM.isolati||[], H={}, V=new THREE.Vector3();
  IS.forEach(function(b,i){ if((b.nasce && ANNO<b.nasce) || (b.via && ANNO>=b.via-1)) return; var cx=Math.floor(b.x/6), cz=Math.floor(b.z/6); for(var a=-1;a<=1;a++) for(var c=-1;c<=1;c++){ var kk=(cx+a)+','+(cz+c); (H[kk]||(H[kk]=[])).push(i); } });
  function inCasa(x,z){ var L=H[Math.floor(x/6)+','+Math.floor(z/6)]||[]; for(var i=0;i<L.length;i++){ var b=IS[L[i]], dx=x-b.x, dz=z-b.z, ca=Math.cos(b.ry||0), sa=Math.sin(b.ry||0); if(Math.abs(dx*ca-dz*sa)<b.w/2-.05 && Math.abs(dx*sa+dz*ca)<b.d/2-.05) return true; } return false; }
  function quotaDi(x,z){ var c=colonna(x,z,function(t){ return t.su && (t.o==='strade'||t.o==='mon'); },1e-3), s=RM.hSuolo(x,z); for(var i=0;i<c.length;i++) if(c[i].y<=s+.4) return Math.max(s,c[i].y); return s; }
  /* un ingresso: punto (x, z), quota y, verso fuori (dx, dz), scala da escludere (i suoi triangoli stanno entro 1 m dal piede, dietro) */
  function prova(e,mi){ var bloc=false, r, k, x, z;
    for(r=.15;r<=.6&&!bloc;r+=.15){ x=e.x+e.dx*r; z=e.z+e.dz*r; if(inCasa(x,z)) bloc=true;
      else if(colonna(x,z,function(t){ return t.su && t.o==='mon' && t.mi!==mi; },1e-3).some(function(c){ return c.y>e.y+.2; })) bloc=true; }
    var best=99;
    for(r=.1;r<=3&&best>=99;r+=.1){ for(k=-4;k<=4;k++){ var an=k*Math.PI/12, ca=Math.cos(an), sa=Math.sin(an), ux=e.dx*ca-e.dz*sa, uz=e.dx*sa+e.dz*ca; x=e.x+ux*r; z=e.z+uz*r;
        var tol=.1+.025*r, col=colonna(x,z,function(t){ return t.su && (t.o==='strade'||t.o==='mon'); },1e-3);
        if(col.some(function(c){ return Math.abs(c.y-e.y)<=tol && !(c.t.o==='mon' && c.t.mi===mi && r<.12); })){ best=r; break; } } }
    return {bloc:bloc, d:best}; }
  MON.forEach(function(m){ var o=m.o; if(!o || !o.nome || o.ingresso===null || !vis(m.g) || !m.g.geometry) return; if(!presente(o.id,ANNO)) return;
    var g=m.g.geometry; if(!g.boundingBox) g.computeBoundingBox(); var bb=g.boundingBox, W=m.g.matrixWorld, E=[], cxl=(bb.min.x+bb.max.x)/2, czl=(bb.min.z+bb.max.z)/2;
    function mondo(lx,lz){ V.set(lx,0,lz).applyMatrix4(W); return [V.x,V.z]; }
    function aggiungi(lx,lz,vx,vz){ var p=mondo(lx,lz), q=mondo(lx+vx,lz+vz), dx=q[0]-p[0], dz=q[1]-p[1], L=Math.hypot(dx,dz)||1; dx/=L; dz/=L; var x=p[0]+dx*.15, z=p[1]+dz*.15; E.push({x:x,z:z,dx:dx,dz:dz,y:quotaDi(x,z)}); }
    var ing=o.ingresso, lista=Array.isArray(ing)?ing:[ing];
    if(ing==null){ caso(C,o.x,o.z,o.nome+': ingresso non dichiarato',99,{monumento:o.id}); return; }
    lista.forEach(function(q){
      if(q==='scala') (RM.scale||[]).forEach(function(s){ if(s.mon!==o.id) return; var a=s.p[0], b=s.p[1]||a, dx=a[0]-b[0], dz=a[2]-b[2], L=Math.hypot(dx,dz)||1; E.push({x:a[0]+dx/L*.05,z:a[2]+dz/L*.05,dx:dx/L,dz:dz/L,y:a[1]}); });
      else if(q==='giro'){ var n=10, i; for(i=0;i<n;i++){ var t=(i+.5)/n, lx=bb.min.x+(bb.max.x-bb.min.x)*t, lz=bb.min.z+(bb.max.z-bb.min.z)*t;
          aggiungi(lx,bb.min.z,0,-1); aggiungi(lx,bb.max.z,0,1); aggiungi(bb.min.x,lz,-1,0); aggiungi(bb.max.x,lz,1,0); } }
      else if(q==='x+') aggiungi(bb.max.x,czl,1,0); else if(q==='x-') aggiungi(bb.min.x,czl,-1,0); else if(q==='z+') aggiungi(cxl,bb.max.z,0,1); else if(q==='z-') aggiungi(cxl,bb.min.z,0,-1);
      else if(Array.isArray(q)) aggiungi(q[0],q[1],q[0]-cxl,q[1]-czl); });
    if(!E.length){ caso(C,o.x,o.z,o.nome+': nessun ingresso trovato ('+JSON.stringify(ing)+')',99,{monumento:o.id}); return; }
    var ok=false, bd=99, chiuso=0;
    for(var i=0;i<E.length&&!ok;i++){ var r=prova(E[i],m.i); if(!r.bloc && r.d*U<=8) ok=true; else { if(r.bloc) chiuso++; else bd=Math.min(bd,r.d); } }
    if(!ok) caso(C,o.x,o.z,o.nome+': '+(bd<99?'il posto più vicino dove si cammina a '+Math.round(bd*U)+' m':(chiuso===E.length?'chiuso davanti':'nessuna via entro 30 m'))+(chiuso?' ('+chiuso+' ingressi chiusi davanti)':''),bd<99?Math.round(bd*U):(chiuso===E.length?0:99),{monumento:o.id}); });
  K['ingressi.monumenti']=chiudi(C,0); }

/* ================= INGOMBRI ================= */
var HS={};
function hsCella(x,z){ var k=Math.round(x*2)*100000+Math.round(z*2); var v=HS[k]; if(v===undefined) v=HS[k]=RM.hSuolo(Math.round(x*2)/2,Math.round(z*2)/2); return v; }      // il suolo al centro della cella di 5 m (basta per le impronte)
function impronte(){ var IMP={}, A=new THREE.Vector3(), B=new THREE.Vector3(), Cc=new THREE.Vector3();
  MON.forEach(function(m){ if(!vis(m.g)) return; var celle={};
    m.g.traverse(function(c){ if(!c.isMesh || c.isInstancedMesh || !vis(c)) return; var g=c.geometry, P=g.attributes.position, I=g.index, nt=I?I.count/3:P.count/3, W=c.matrixWorld;
      for(var t=0;t<nt;t++){ A.fromBufferAttribute(P,I?I.getX(3*t):3*t).applyMatrix4(W); B.fromBufferAttribute(P,I?I.getX(3*t+1):3*t+1).applyMatrix4(W); Cc.fromBufferAttribute(P,I?I.getX(3*t+2):3*t+2).applyMatrix4(W);
        var lato=Math.max(Math.hypot(A.x-B.x,A.z-B.z),Math.hypot(B.x-Cc.x,B.z-Cc.z),Math.hypot(Cc.x-A.x,Cc.z-A.z)), ns=Math.max(1,Math.min(12,Math.ceil(lato/.4)));
        for(var s=0;s<=ns;s++) for(var r=0;r<=ns-s;r++){ var w1=s/ns, w2=r/ns, w3=1-w1-w2, x=A.x*w1+B.x*w2+Cc.x*w3, y=A.y*w1+B.y*w2+Cc.y*w3, z=A.z*w1+B.z*w2+Cc.z*w3;
          var kc=Math.round(x*2)+','+Math.round(z*2); if(y-hsCella(x,z)<.1) continue; var ce=celle[kc]; if(!ce) celle[kc]=[y,y]; else { if(y<ce[0]) ce[0]=y; if(y>ce[1]) ce[1]=y; } } } });
    IMP[m.i]=celle; });
  return IMP; }
function ingombri(K){ var IMP=impronte(), CEL={}, coppie={};
  Object.keys(IMP).forEach(function(i){ Object.keys(IMP[i]).forEach(function(k){ (CEL[k]||(CEL[k]=[])).push(+i); }); });
  /* due monumenti si compenetrano in una cella se le loro fasce di quota si sovrappongono per più di 1 m (un edificio su una piattaforma non conta) */
  Object.keys(CEL).forEach(function(k){ var L=CEL[k]; for(var a=0;a<L.length;a++) for(var b=a+1;b<L.length;b++){ var ra=IMP[L[a]][k], rb=IMP[L[b]][k]; if(Math.min(ra[1],rb[1])-Math.max(ra[0],rb[0])<.1) continue;
      var q=Math.min(L[a],L[b])+'+'+Math.max(L[a],L[b]); var p=k.split(','); (coppie[q]||(coppie[q]={n:0,x:p[0]/2,z:p[1]/2})).n++; } });
  var C=classe('coppie di monumenti presenti insieme che occupano le stesse celle di 5 m con fasce di quota sovrapposte per più di 1 m (oltre 1 m dal suolo), per almeno 50 m²; quanto = m²; dal 4 dicembre 2026 non contano le coppie fra un pezzo e il suo edificio (campo come di js/monumenti.js: la cima del Colosseo, il pulvinar nel Circo)');
  /* 10 dicembre 2026 (Sessorio, punto 4; riserva 873): coppie ACCOSTATE PER FONTE. Due voci che per le fonti si toccano o hanno un muro in comune stanno per forza nelle stesse celle di 5 m. Per ognuna c'è un tetto in m², che è l'impronta comune misurata con le maglie a contatto e senza compenetrazione (distanze vere nella riserva 873): sotto il tetto la coppia non conta, sopra conta. Chi sposta uno dei due corpi e fa crescere l'impronta comune se la ritrova segnata. Una coppia entra qui solo con la fonte e la distanza misurata scritte accanto */
  var ACCOSTATI={
    'foronerva+pace':400, 'pace+paceaula':400, 'paceaula+pacepronao':250, 'paceaula+pacecolonne':250, 'pace+paceangolo':200, 'paceangolo+paceaula':125, 'cosma+pace':200, 'cosma+paceaula':125, 'cosma+romolo':100, 'paceangolo+romolo':100,      // 23 dicembre 2026 (Tempio della Pace): un complesso solo in più voci perché le parti hanno fini diverse; col foro di Nerva il muro è comune (Meneghini 2023 fig. 1), la rotonda tocca la sala d'angolo (Krautheimer I, fig. 86)
    'rostri+rostribronzi':300, 'divobronzi+divogiulio':100, 'dioclebronzi+rostridiocleziano':350, 'rostri+rostricolonne':75, 'rostribronzi+rostricolonne':75,      // 22 dicembre 2026 (Rostri): speroni di bronzo appesi ai muri della tribuna e del tempio di Cesare e colonne sul suo piano, in voci a parte perché hanno una fine diversa
    'croce+sessoriopalazzo':225,      // la porticus ha per muro nord il muro sud-sud-ovest di Santa Croce (Colli; FOLD&R 124, fig. 1); il battistero è chiuso dal muro della porticus. Distanza 0: muro in comune
    'sessorioaula+sessoriopalazzo':175,      // lo stesso, prima del 330: le cinque arcate dell'aula danno dentro la porticus
    'sessoriano+sessoriopalazzo':75,      // fino al 271 la porticus è una sola, disegnata da due voci (dentro e fuori dal posto delle future mura): i due tratti si toccano di testa a (263,5; 53,5), senza vuoto né doppioni
    'castrensemura+sessoriopalazzo':125,      // l'anfiteatro dal 271, voce delle mura: come la riga sotto; 125 dal 10 dicembre 2026 (riserva 893): dal 750 l'anello del capo ha la cima rotta a triangoli piccoli, che mettono punti in una cella in più, la (248,5; 48,5); pianta e distanza (0,56 m) non cambiano
    'castrense+sessoriopalazzo':100,      // il capo circolare della porticus è tangente all'anfiteatro (FOLD&R 124, fig. 1; decisione 3 del fascicolo): 0,56 m dal muro dell'anello, 5-7 cm dalla cornice
    'portaviminale+servianetermini':50,      // 11 dicembre 2026 (terme, passo 2.4): il muro della porta e quello del tratto di Termini sono lo stesso muro dell'agger (Lanciani, Forma Urbis tav. 17): si toccano sul capo (133,8; -107,38); misurati di testa, senza accavallarsi, hanno due celle comuni, (133,5; -107,5) e (134; -107,5), 50 m²; nel modello si accavallano di 40 cm per chiudere la tacca del gomito, con le stesse due celle
    'foroaugusto+forotraiano':525,      // 21 dicembre 2026 (giro dei Fori, riserva 1565): i fori si toccano per fonte (Meneghini 2023 fig. 1): fra Augusto e Traiano la corte e il lato spezzato di Traiano a contatto coi muri di Augusto
    'saepta+termeagrippa':600,      // 22 dicembre 2026 (Ricerca 9): il muro ovest dei Saepta (via della Minerva) e il lato est delle terme di Agrippa (frammento 38) stanno a contatto: 1 m fra i due muri nel modello
    'saepta+termeagrippa':600,      // 22 dicembre 2026 (Ricerca 9): il muro ovest dei Saepta (via della Minerva) e il lato est delle terme di Agrippa (frammento 38) stanno a contatto: 1 m fra i due muri nel modello
    'concordia+tabularium':225, 'tabularium+vespasiano':125, 'concordia+vespasiano':150, 'concordia+concordiastatue':150,      // 24 dicembre 2026 (Campidoglio): il retro dei due templi sta contro il muro di base del Tabularium (Hülsen 1909, p. 94: lì il muro non ha finestre perché vi si appoggiava la Concordia) e i due templi distano fra loro un paio di metri (contorni di OpenStreetMap); le statue stanno sul podio del tempio, in una voce a parte
    'pantheonpiazza+termenerone':125,      // 25 dicembre 2026 (Pantheon girato di 5,5 gradi): le terme cominciano all'angolo nord-ovest del Pantheon («extending from the north-west corner of the Pantheon to the stadium», Platner e Ashby, Thermae Neronianae); guardato dall'alto e da terra: i muri si accostano e non si incrociano
    'arcoaugusto+divogiulio':50,      // 24 dicembre 2026 (arco di Augusto rifatto): le fondazioni dell'arco stanno «on the short axis of the former temple and close to it» (Platner e Ashby, p. 34); le due celle sono quelle dove la cornice del passaggio laterale sfiora il podio; pianta invariata
    'apollo+ottavia':50,      // 27 dicembre 2026: il tempio di Apollo Sosiano (contorno di OpenStreetMap, via 182282759) e il muro est del portico d'Ottavia (spigolo di Vitti, dossier teatri): fra le colonne e il muro 1,4 m misurati a cinque altezze, nessun incrocio
    'foroaugusto+forocesare':325 };      // lo stesso: muri e portici di Cesare e di Augusto quasi a contatto (LTUR II fig. 116; Meneghini 2023 fig. 1)
  Object.keys(coppie).forEach(function(q){ var e=coppie[q], ij=q.split('+'), A=MON[+ij[0]], B=MON[+ij[1]]; if(e.n<2) return; if((A.come && A.come===B.mon) || (B.come && B.come===A.mon)) return; var tetto=ACCOSTATI[[A.id,B.id].sort().join('+')]||ACCOSTATI[[A.mon||A.id,B.mon||B.id].sort().join('+')]; if(tetto && e.n*25<=tetto) return; caso(C,e.x,e.z,(A.nome||A.id)+' e '+(B.nome||B.id),e.n*25,{monumenti:[A.id,B.id]}); });
  K['ingombri.monumenti']=chiudi(C,0);
  /* case dentro monumenti, sulle vie, nell'acqua, attraverso le mura */
  var C2=classe('case (isolati presenti) col centro dentro l\'impronta di un monumento, sopra una via, nell\'acqua o tagliate dalle mura');
  var tutte={}; Object.keys(IMP).forEach(function(i){ Object.keys(IMP[i]).forEach(function(k){ tutte[k]=+i; }); });
  var MU=RM.MURA;
  (RM.isolati||[]).forEach(function(b){ if((b.nasce && ANNO<b.nasce) || (b.via && ANNO>=b.via-1)) return;
    var k=Math.round(b.x*2)+','+Math.round(b.z*2); if(tutte[k]!=null){ var m=MON[tutte[k]]; caso(C2,b.x,b.z,'casa dentro '+(m.nome||m.id),2); return; }
    var c=Math.cos(b.ry||0), s=Math.sin(b.ry||0), w=(b.w||1)/2, d=(b.d||1)/2, su=0;
    [[0,0],[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]].forEach(function(q){ var lx=q[0]*w, lz=q[1]*d, x=b.x+lx*c+lz*s, z=b.z-lx*s+lz*c; if(RM.quotaStrada(x,z)!=null) su++; });
    if(su>=2){ caso(C2,b.x,b.z,'casa sopra una via ('+su+' punti su 5)',su); return; }
    if(inAcqua(b.x,b.z)){ caso(C2,b.x,b.z,'casa nell\'acqua',3); return; }
    if(ANNO>=271){ var r=Math.hypot(w,d); for(var j=0;j<MU.length;j++){ var p=MU[j], q=MU[(j+1)%MU.length]; if(dSeg(b.x,b.z,p[0],p[1],q[0],q[1])<Math.min(w,d)*.8){ caso(C2,b.x,b.z,'casa tagliata dalle mura',1); return; } } } });
  K['ingombri.case']=chiudi(C2,0);
  /* 30 dicembre 2026 (l'utente: «Una casa nel Circo Variano?»): una casa su una pista o in un cortile non tocca nessun muro, e la classe qui sopra non la vede. Trentadue raggi dal centro della casa, fino a 600 m:
     se almeno 27 incontrano lo stesso monumento, la casa gli sta dentro */
  var C2b=classe('case (isolati presenti) chiuse dentro un monumento: almeno 27 raggi su 32 dal centro della casa incontrano lo stesso monumento entro 600 m; quanto = raggi');
  (RM.isolati||[]).forEach(function(b){ if((b.nasce && ANNO<b.nasce) || (b.via && ANNO>=b.via-1)) return; var cont={};
    for(var a=0;a<32;a++){ var ca=Math.cos(a*Math.PI/16), sa=Math.sin(a*Math.PI/16), visti={}; for(var d=.25;d<60;d+=.25){ var q=CEL[Math.round((b.x+ca*d)*2)+','+Math.round((b.z+sa*d)*2)]; if(q) for(var n=0;n<q.length;n++){ var m=MON[q[n]].id; if(!visti[m]){ visti[m]=1; cont[m]=(cont[m]||0)+1; } } } }
    Object.keys(cont).forEach(function(m){ if(cont[m]>=27) caso(C2b,b.x,b.z,'casa chiusa dentro '+m,cont[m]); }); });
  K['ingombri.caseChiuse']=chiudi(C2b,0);
  /* angolo muro-strada di ogni porta (dal 271) */
  var C3=classe('porte con la via che entra a meno di 75 gradi dal muro; quanto = 90 meno l\'angolo');
  if(ANNO>=271) (RM.portePosti||[]).forEach(function(p){ if(p.senzaStrada) return; var best=1e9, dir=null; RM_TOPO.strade.forEach(function(l){ for(var i=0;i<l.length-1;i++){ var d=dSeg(p.x,p.z,l[i][0],l[i][1],l[i+1][0],l[i+1][1]); if(d<best){ best=d; dir=[l[i+1][0]-l[i][0],l[i+1][1]-l[i][1]]; } } });
    if(!dir) return; var L=Math.hypot(dir[0],dir[1]), inc=Math.acos(Math.min(1,Math.abs(Math.cos(p.ang)*dir[0]/L-Math.sin(p.ang)*dir[1]/L)))*180/Math.PI;
    if(inc<75) caso(C3,p.x,p.z,(p.nome||p.id)+': '+Math.round(inc)+' gradi',Math.round(90-inc)); });
  K['ingombri.portaStrada']=chiudi(C3,0); }

/* ================= FACCE ALLA STESSA QUOTA nei monumenti ================= */
/* 27 dicembre 2026: due falde che si tagliano ad angolo stanno a meno di 3 cm solo lungo una riga, e una griglia le trova o no per caso (più tetti e cornici veri, più incroci): fra due pezzi di monumento contano solo le facce quasi
   parallele (la fascia dei 3 cm larga più di 20 cm: sotto gli 8,5 gradi) e grandi almeno un metro quadro tutte e due (i sassi dei cumuli no), e di colore diverso se sono dello stesso monumento (due lastre dello stesso marmo alla stessa quota danno lo stesso punto). Contro il suolo contano tutte, come prima */
function incrocio(p,q){ if(p.o==='suolo'||q.o==='suolo') return false; function n(t){ var a=[t.bx-t.ax,t.by-t.ay,t.bz-t.az], b=[t.cx-t.ax,t.cy-t.ay,t.cz-t.az], v=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], l=Math.hypot(v[0],v[1],v[2])||1e-9; return [v[0]/l,v[1]/l,v[2]/l,l/2]; }
  function tn(t){ var k=t.ogg&&t.ogg.geometry&&t.ogg.geometry.attributes.color; return k?[Math.round(k.getX(t.va)*50),Math.round(k.getY(t.va)*50),Math.round(k.getZ(t.va)*50)].join('/'):'-'+Math.random(); }
  if(p.mi===q.mi && tn(p)===tn(q)) return true;
  var a=n(p), b=n(q); return a[3]<.01 || b[3]<.01 || Math.hypot(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])>.148; }
function facce(K){ var C=classe('monumenti (o coppie monumento/monumento, monumento/suolo) con punti di una griglia di 5 m dove due facce quasi parallele, rivolte allo stesso verso, stanno a meno di 3 cm; n = monumenti o coppie, quanto = punti'), AGG={};
  MON.forEach(function(m){ if(!vis(m.g)) return; var bb=new THREE.Box3().setFromObject(m.g); if(bb.isEmpty()) return;
    for(var x=bb.min.x+.13;x<bb.max.x;x+=.5) for(var z=bb.min.z+.11;z<bb.max.z;z+=.5){ var col=colonna(x,z,function(t){ return t.o==='mon' || t.o==='suolo'; },1e-3);
      for(var c=0;c<col.length-1;c++){ var a=col[c], b=col[c+1]; if(a.y-b.y>.003) continue; if(a.t===b.t || a.t.su!==b.t.su) continue; if(a.t.o==='suolo'&&b.t.o==='suolo') continue;
        if(a.t.mi!==m.i && b.t.mi!==m.i) continue; if(incrocio(a.t,b.t)) continue;
        var ma=a.t.o==='suolo'?'suolo':(MON[a.t.mi].nome||MON[a.t.mi].id), mb=b.t.o==='suolo'?'suolo':(MON[b.t.mi].nome||MON[b.t.mi].id);
        var et=ma===mb?ma+' (dentro di sé)':[ma,mb].sort().join(' / '), q=AGG[et]||(AGG[et]={x:x,z:z,n:0}); q.n++; break; } } });
  /* un caso per monumento (o coppia): quanto = punti della griglia di 5 m, cioè circa 25 m² l'uno */
  Object.keys(AGG).forEach(function(et){ var q=AGG[et]; caso(C,q.x,q.z,et+': '+q.n+' punti',q.n); });
  K['facce.monumenti']=chiudi(C,0); }

/* ================= FACCE CHE SFARFALLANO (27 dicembre 2026) =================
   facce.monumenti qui sopra conta ogni vicinanza, anche un cumulo in pendenza che taglia il prato o due facce sepolte: non sfarfallano. Questa voce conta solo quelle che si vedono tremolare:
   la faccia più alta del punto e quella subito sotto, parallele (meno di mezzo grado), a meno di 3 cm, di colore diverso o di monumenti diversi (o monumento e suolo), non sepolte. Deve restare a 0. */
function sfarfalla(K){ var C=classe('monumenti (o coppie) con facce in vista, parallele, di colore diverso, a meno di 3 cm; quanto = metri quadri circa'), AGG={};
  function nor(t){ var a=[t.bx-t.ax,t.by-t.ay,t.bz-t.az], b=[t.cx-t.ax,t.cy-t.ay,t.cz-t.az], n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], l=Math.hypot(n[0],n[1],n[2])||1; return [n[0]/l,n[1]/l,n[2]/l]; }
  function seno(p,q){ var a=nor(p), b=nor(q); return Math.hypot(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]); }
  function tinta(t){ var k=t.ogg&&t.ogg.geometry&&t.ogg.geometry.attributes.color; return k?[Math.round(k.getX(t.va)*50),Math.round(k.getY(t.va)*50),Math.round(k.getZ(t.va)*50)].join('/'):'-'; }
  MON.forEach(function(m){ if(!vis(m.g)) return; var bb=new THREE.Box3().setFromObject(m.g); if(bb.isEmpty()) return; var ps=Math.max(.2,Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/150);
    for(var x=bb.min.x+.0137;x<bb.max.x;x+=ps) for(var z=bb.min.z+.0071;z<bb.max.z;z+=ps){ var col=colonna(x,z,function(t){ return t.su && (t.o==='mon' || t.o==='suolo'); },1e-3); if(col.length<2) continue; var a=col[0], b=col[1];
      if(a.y-b.y>.003 || a.t===b.t || (a.t.o==='suolo'&&b.t.o==='suolo')) continue; if(a.t.mi!==m.i && b.t.mi!==m.i) continue; var stesso=a.t.o===b.t.o && a.t.mi===b.t.mi, ca=tinta(a.t), cb=tinta(b.t); if(stesso && ca===cb) continue; if(seno(a.t,b.t)>.009) continue;
      var ma=a.t.o==='suolo'?'suolo':(MON[a.t.mi].nome||MON[a.t.mi].id), mb=b.t.o==='suolo'?'suolo':(MON[b.t.mi].nome||MON[b.t.mi].id), et=stesso?ma+' (dentro di sé)':[ma,mb].sort().join(' / '), q=AGG[et]||(AGG[et]={x:x,z:z,y:a.y,d:a.y-b.y,c:ca+' su '+cb,n:0}); q.n+=ps*ps*100; } });
  Object.keys(AGG).forEach(function(et){ var q=AGG[et]; caso(C,q.x,q.z,et+': '+Math.round(q.n)+' m2, quota '+q.y.toFixed(3)+', scarto '+(q.d*1000).toFixed(0)+' cm, tinte '+q.c,Math.round(q.n)); });
  K['facce.sfarfallano']=chiudi(C,0); }

/* ================= GENTE ================= */
function gente(K){ var GP=null; RM.scene.traverse(function(o){ if(o.isPoints && o.userData.gruppo==='vita' && (!GP || o.geometry.attributes.position.count>GP.geometry.attributes.position.count)) GP=o; });
  var C=classe('passanti (6 fotogrammi) fuori da vie, vicoli, monumenti e piazze, sotto il suolo o dentro una casa; quanto = per mille delle figure; fra due giri lo stesso anno varia di circa 15 per mille',20); if(!GP){ K['gente']=chiudi(C,0); return; }
  var IS=RM.isolati||[], H={};
  IS.forEach(function(b,i){ if((b.nasce && ANNO<b.nasce) || (b.via && ANNO>=b.via-1)) return; var cx=Math.floor(b.x/6), cz=Math.floor(b.z/6); for(var a=-1;a<=1;a++) for(var c=-1;c<=1;c++){ var kk=(cx+a)+','+(cz+c); (H[kk]||(H[kk]=[])).push(i); } });
  function inCasa(x,z){ var L=H[Math.floor(x/6)+','+Math.floor(z/6)]||[]; for(var i=0;i<L.length;i++){ var b=IS[L[i]], dx=x-b.x, dz=z-b.z, ca=Math.cos(b.ry||0), sa=Math.sin(b.ry||0); if(Math.abs(dx*ca-dz*sa)<b.w/2-.05 && Math.abs(dx*sa+dz*ca)<b.d/2-.05) return true; } return false; }
  var cnt={fuori:0,sotto:0,casa:0,acqua:0}, tot=0, posti=[], GR={}, CS=classe('persone ferme nell\'aria: il piede più di 25 cm sopra la superficie più alta che ha sotto (monumento, strada o suolo); un fotogramma',4);      // 26 dicembre 2026: dal 23 la gente di quattro piazze galleggiava di mezzo metro e nessuna classe lo vedeva
  /* 4 dicembre 2026 (sera): la classe ballava fino a 40 per mille fra due giri dello stesso anno, secondo che cosa era girato prima. Ora a ogni giro: camera ferma e lontana
     (nessun passante vicino diventa persona e sparisce dai punti), giochi e corse spenti, e i posti dei luoghi affollati (provaLuoghi di js/vita.js, che lavora a tempo,
     1,5 ms per fotogramma) finiti prima di contare. Resta il moto dei passanti, che dipende dal tempo passato dall'apertura: pochi per mille. */
  var Cm=RM.camera, cp=Cm.position.clone(), cq=Cm.quaternion.clone(), sG=RM.senzaGiochi, sC=RM.senzaCorse, LU=(RM.vitaProve&&RM.vitaProve.luoghi)||[];
  Cm.position.set(0,400,700); Cm.lookAt(0,0,0); Cm.updateMatrixWorld(true); RM.senzaGiochi=true; RM.senzaCorse=true;
  for(var w=0;w<400 && LU.some(function(L){ return L.vis && (!L.ok || L.prova); });w++) RM.frame.forEach(function(fn){ fn(.02); });
  for(var f=0;f<6;f++){ RM.frame.forEach(function(fn){ fn(.25); }); var P=GP.geometry.attributes.position;
    for(var k=0;k<P.count;k++){ var x=P.getX(k), y=P.getY(k), z=P.getZ(k); if(y<-50) continue; tot++;
      var col=colonna(x,z,function(t){ return t.su; }), st=null, mo=null, g0=suoloA(x,z); if(g0==null) g0=RM.hSuolo(x,z);
      for(var i=0;i<col.length;i++){ var c=col[i]; if(c.t.o==='strade' && !st && Math.abs(c.y-y)<.3) st=c; if(c.t.o==='mon' && Math.abs(c.y-y)<.3 && !mo) mo=c; }
      if(f===0){ var piede=y-.2, sup=g0; for(i=0;i<col.length;i++) if(col[i].y<=piede+.03 && col[i].y>sup) sup=col[i].y; if(piede-sup>.025) caso(CS,x,z,'sospesa di '+Math.round((piede-sup)*1000)/100+' m',Math.round((piede-sup)*100)/10); }
      var dove=null;
      if(st||mo) dove=null; else if(inAcqua(x,z)) dove='acqua'; else if(inCasa(x,z)) dove='casa'; else if(g0-y>.08) dove='sotto'; else dove='fuori';
      if(dove){ cnt[dove]++; if(f===0) posti.push([x,z,dove]); } } }
  Cm.position.copy(cp); Cm.quaternion.copy(cq); Cm.updateMatrixWorld(true); RM.senzaGiochi=sG; RM.senzaCorse=sC;      // tutto com'era
  posti.forEach(function(p){ caso(C,p[0],p[1],p[2],1); });
  chiudi(C,3,true);
  C.n=Math.round((cnt.fuori+cnt.sotto+cnt.casa+cnt.acqua)/Math.max(1,tot)*1000);
  C.perMille={}; Object.keys(cnt).forEach(function(k){ C.perMille[k]=Math.round(cnt[k]/Math.max(1,tot)*1000); }); C.figure=tot;
  K['gente']=C; CS._tutti.forEach(function(q){ GR[q.dove]=(GR[q.dove]||0)+1; }); K['gente.sospesa']=chiudi(CS,0); K['gente.sospesa'].luoghi=Object.keys(GR).sort(function(a,b){ return GR[b]-GR[a]; }).slice(0,30).map(function(k){ return [k,GR[k]]; }); }

/* ================= DATI ================= */
function dati(K){ var D=window.RM_DATI||{}, out={};
  out.tappe=(D.TAPPE||[]).length; out.monumenti=Object.keys(D.MONUMENTI||{}).length; out.schede=Object.keys(D.SCHEDE||{}).length; out.certezza=Object.keys(D.CERTEZZA||{}).length; out.chiese=(D.CHIESE||[]).length;
  out.case=(RM.contaCase||[]).reduce(function(a,b){ return a+b; },0); out.vicoli=RM.vicoli&&RM.vicoli.length!=null?RM.vicoli.length:(RM.vicoli&&RM.vicoli.tratti?RM.vicoli.tratti.length:null); out.strade=RM_TOPO.strade.length;
  out.monumentiScena=MON.length; out.monumentiConNome=(RM.MONUMENTI||[]).length;
  var C=classe('monumenti con nome senza storia in MONUMENTI di js/dati.js, senza scheda o senza certezza');
  (RM.MONUMENTI||[]).forEach(function(o){ if(!o.g) return; var mancano=[]; if(!(D.MONUMENTI||{})[o.id]) mancano.push('storia'); if(!(D.SCHEDE||{})[o.id]) mancano.push('scheda'); if(!(D.CERTEZZA||{})[o.id]) mancano.push('certezza');
    if(mancano.length) caso(C,o.x||0,o.z||0,(o.nome||o.id)+' ('+o.id+'): manca '+mancano.join(', '),mancano.length,{monumento:o.id}); });
  K['dati.monumenti']=chiudi(C,0); return out; }

/* ================= PESO ================= */
/* 5 dicembre 2026 (giro 3 bis, riserva 577): la misura ballava (nel 300 da 243 a 265 disegni e da 1,98 a 2,06 milioni di triangoli con lo stesso codice) perché dipendeva
   da quanti disegni erano passati dal cambio d'anno: js/base.js nasconde le maglie vuote e scarta le maglie a istanze fuori inquadratura con elenchi rifatti ogni 60 disegni
   e sfere date solo dopo otto disegni fermi, e i moduli della vita scelgono le figure dalla camera dell'ultimo fotogramma. Ora, sempre nello stesso stato: camera della
   vista d'insieme, giochi e corse spenti, tre fotogrammi di 0,02 s con quella camera, poi la scena si disegna (senza mappa delle ombre) finché i disegni non restano
   uguali per dieci volte di fila dopo almeno 70 disegni; si conta l'ultimo. Alla fine camera, giochi e corse tornano com'erano. «programmiUsati» conta i programmi
   adoperati in quell'ultimo disegno (non cambia con la preparazione dei programmi fatta a pagina ferma, che fa crescere «programmi»). */
function peso(){ var R=RM.renderer, Cm=RM.camera, P=RM.post, sm=R.shadowMap;
  var cp=Cm.position.clone(), cq=Cm.quaternion.clone(), ct=RM.controlli?RM.controlli.target.clone():null, sG=RM.senzaGiochi, sC=RM.senzaCorse, nu=sm.needsUpdate;
  var a=20*Math.PI/180, el=42*Math.PI/180, d=560, tx=20, tz=-10, ty=RM.hSuolo(tx,tz);
  function metti(){ Cm.position.set(tx+Math.sin(a)*Math.cos(el)*d,ty+Math.sin(el)*d,tz+Math.cos(a)*Math.cos(el)*d); Cm.lookAt(tx,ty,tz); Cm.updateMatrixWorld(true); if(RM.controlli) RM.controlli.target.set(tx,ty,tz); }
  RM.senzaGiochi=true; RM.senzaCorse=true; metti(); RM_pagina.anno(ANNO);      // i giochi del Colosseo si spengono solo riapplicando l'anno (giochi.aggiorna è un modulo, non un fotogramma): senza, i triangoli del 235-522 ballavano di 8-47 mila
  for(var f=0;f<3;f++){ RM.frame.forEach(function(fn){ fn(.02); }); metti(); }
  function disegna(){ sm.needsUpdate=false; if(P&&P.attivo&&P.disegna){ P.disegna(RM.scene,Cm); } else R.render(RM.scene,Cm); }
  var prec=-1, stabili=0, giri=0, out=null, orig=R.renderBufferDirect, usati=new Set(), props=R.properties;
  try{ for(var k=0;k<160;k++){ R.info.autoReset=false; R.info.reset(); disegna(); var c=R.info.render.calls; giri++;
      if(c===prec) stabili++; else stabili=0; prec=c; if(k>=70 && stabili>=10) break; }
    R.renderBufferDirect=function(cam,sc,geo,mat){ var r=orig.apply(this,arguments); try{ var pp=props&&props.get(mat); var pr=pp&&(pp.currentProgram||pp.program); if(pr) usati.add(pr.id); }catch(e){} return r; };
    R.info.autoReset=false; R.info.reset(); disegna();
    out={disegni:R.info.render.calls, triangoli:R.info.render.triangles, programmi:(R.info.programs||[]).length, programmiUsati:usati.size, giri:giri+1, fermo:stabili>=10}; }
  finally{ R.renderBufferDirect=orig; R.info.autoReset=true; sm.needsUpdate=nu; RM.senzaGiochi=sG; RM.senzaCorse=sC; RM_pagina.anno(ANNO);
    Cm.position.copy(cp); Cm.quaternion.copy(cq); Cm.updateMatrixWorld(true); if(ct&&RM.controlli) RM.controlli.target.copy(ct); }
  return out; }

/* ================= il giro di un anno ================= */
window.RM_collaudo=async function(op){ op=op||{}; var t0=performance.now(), anno=op.anno||300; ANNO=anno; LARGHE=RM_TOPO.stradeLarghe;
  var tempi={}, t=performance.now();
  if(!op.riusa){      // riusa: stessa pagina e stesso anno della chiamata di prima (gira.mjs chiama una classe per volta, per dire a che punto è)
    if(window.RM_mappa&&RM_mappa.fermaRegia) RM_mappa.fermaRegia();
    RM.senzaGiro=true;
    RM_pagina.anno(anno); for(var i=0;i<4;i++){ RM.frame.forEach(function(f){ f(.1); }); await attesa(30); }
    RM_pagina.anno(anno); RM.scene.updateMatrixWorld(true);
    elencaMonumenti(); prepara(); tempi.prepara=Math.round(performance.now()-t); }
  var K={}, dt;
  var passi=[['strade',strade],['piani',piani],['acquedotti',acquedotti],['appoggio',appoggio],['scale',scaleEAppoggio],['ingressi',ingressi],['ingombri',ingombri],['facce',facce],['sfarfalla',sfarfalla],['gente',gente]];
  var datiOut=null;
  for(var p=0;p<passi.length;p++){ if(op.solo && op.solo.indexOf(passi[p][0])<0) continue; t=performance.now(); try{ passi[p][1](K); }catch(e){ K['errore.'+passi[p][0]]={n:1,soglia:'errore nel collaudo',casi:[{x:0,z:0,che:String(e&&e.stack||e).slice(0,400),quanto:1}]}; } tempi[passi[p][0]]=Math.round(performance.now()-t); await attesa(0); }
  if(!op.solo || op.solo.indexOf('dati')>=0) datiOut=dati(K);
  var ps=op.peso?peso():null;
  return {anno:anno, classi:K, dati:datiOut, peso:ps, tempi:tempi, ms:Math.round(performance.now()-t0)}; };

/* ================= il giro fotografico: un'inquadratura e il confronto con un'altra immagine ================= */
window.RM_collaudoFoto=function(v,w,h){ w=w||480; h=h||320; var Rd=RM.renderer, Cm=RM.camera, P=RM.post;
  var a=(v.az||0)*Math.PI/180, el=(v.el==null?35:v.el)*Math.PI/180, d=v.d, q=RM.hSuolo(v.x,v.z)+.5;
  for(var i=0;i<2;i++){ Cm.position.set(v.x+Math.sin(a)*Math.cos(el)*d,q+Math.sin(el)*d,v.z+Math.cos(a)*Math.cos(el)*d); Cm.lookAt(v.x,q,v.z); Cm.updateMatrixWorld(true); if(RM.controlli) RM.controlli.target.set(v.x,q,v.z); if(!i) RM.frame.forEach(function(f){ f(.05); }); }
  Cm.aspect=w/h; Cm.clearViewOffset(); Cm.updateProjectionMatrix(); Rd.setPixelRatio(1); Rd.setSize(w,h,false); Rd.shadowMap.needsUpdate=true;
  if(P&&P.attivo){ P.misura(w,h); if(P.mat&&P.mat.uniforms.sfoca) P.mat.uniforms.sfoca.value=0; P.disegna(RM.scene,Cm); } else Rd.render(RM.scene,Cm);
  return Rd.domElement.toDataURL('image/jpeg',.85); };
window.RM_collaudoDiff=function(urlA,urlB){ function carica(u){ return new Promise(function(r,e){ var im=new Image(); im.onload=function(){ r(im); }; im.onerror=e; im.src=u; }); }
  return Promise.all([carica(urlA),carica(urlB)]).then(function(L){ var w=L[0].width, h=L[0].height; if(L[1].width!==w||L[1].height!==h) return 1;
    function pix(im){ var c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d'); g.drawImage(im,0,0); return g.getImageData(0,0,w,h).data; }
    var A=pix(L[0]), B=pix(L[1]), n=0; for(var i=0;i<A.length;i+=4){ if(Math.abs(A[i]-B[i])>24||Math.abs(A[i+1]-B[i+1])>24||Math.abs(A[i+2]-B[i+2])>24) n++; } return n/(w*h); }); };
window.RM_collaudoFoglio=function(urls,titoli,col){ col=col||6; function carica(u){ return new Promise(function(r){ var im=new Image(); im.onload=function(){ r(im); }; im.onerror=function(){ r(null); }; im.src=u; }); }
  return Promise.all(urls.map(carica)).then(function(L){ var w=240, h=160, rows=Math.ceil(L.length/col), c=document.createElement('canvas'); c.width=w*col; c.height=(h+16)*rows; var g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.font='11px sans-serif'; g.fillStyle='#000';
    L.forEach(function(im,i){ var x=(i%col)*w, y=Math.floor(i/col)*(h+16); if(im) g.drawImage(im,x,y+16,w,h); g.fillText(titoli[i]||'',x+3,y+12); }); return c.toDataURL('image/jpeg',.85); }); };
})();
