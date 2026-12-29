/* La camera del visitatore (5 dicembre 2026). Chi muove la città col dito, col mouse o coi bottoni + e − non scende sotto terra né sotto il pelo del Tevere
   (l'occhio resta almeno 1,5 m sopra il suolo disegnato, RM.hSuolo, o sopra l'acqua), il punto guardato non va sotto terra, e l'occhio non entra in case, rovine
   e monumenti: si ferma a circa 80 cm da un muro e ci scivola accanto. Restano aperti i passaggi veri: vie, vicoli, fornici, cortili, portici, fori, arene.
   Come: dalle maglie dei monumenti e della città (userData.gruppo 'monumenti' e 'citta', non le copie dei riquadri) si fa una pianta a celle di 50 cm, a riquadri di 240 m,
   (mura, porte, acquedotti, ponti e tombe di js/mura.js non hanno gruppo e per ora non fermano l'occhio: provato e tolto, la prova dei passaggi non finiva; riserva 652)
   solo attorno alla camera e solo quando serve, un po' per fotogramma (al più 3 millesimi sul PC, 1,5 sui dispositivi al tocco). In ogni cella: le fasce di quota dei muri
   (le facce quasi verticali; per ogni punto la fascia vera del triangolo su quella verticale) e le quote dei piani (le facce quasi orizzontali più alte di 1,2 m sul suolo).
   Muovendosi, l'occhio non può stare a meno di 80 cm da un muro alla sua quota né attraversare un piano (tetto, volta, piattaforma): partendo da fuori non si entra. Nessuna lettura dalla scheda grafica, nessun raggio contro la città.
   Limiti: la pianta segue la forma disegnata, non i tagli dello shader (crolli di RM.matRovina, case che sfumano): un muro crollato solo nello shader ferma ancora l'occhio.
   La regia, le scene, i voli di RM.vola dal codice, l'interno dell'800, lo spaccato della basilica di Massenzio e il «Prima e dopo» non sono toccati: il vincolo vale solo
   dopo un gesto del visitatore e si spegne a ogni volo che non è suo. RM.cameraLibera=true (o ?camera=libera) lo spegne del tutto. */
(function(){
  var RM=window.RM; if(!RM || !RM.controlli) return;
  RM.cameraLibera=/[?&]camera=libera/.test(location.search);
  var C=.05, CH=24, NC=Math.round(CH/C), MARG=.08, OCCHIO=.15, ACQUA=-.5, SU=.05, PIANO_MIN=.12;      // unità della scena: 1 = 10 m
  var TOCCO=!!RM.tocco, FETTA=TOCCO?1.5:3;
  var riq=new Map(), vecchi=null, versione=0, coda=[], lavoro=null, mano=false, ha=false, p0=new THREE.Vector3(), cur=new THREE.Vector3(), q=new THREE.Vector3(), annoR=null;
  var conta={riquadri:0, ms:0, urti:0}, PIEDI=false, PAV_MIN=.03, QS=.1, GS=Math.round(CH/QS);      // QS: le celle da 1 m dei tratti di muro esatti (22 dicembre 2026, giro r15)      // PIEDI (js/cammina.js, «A piedi», 22 dicembre 2026): la pianta tiene anche i piani bassi (gradini, podi, pavimenti rialzati) e le maglie di mura.js
  function chiave(i,j){ return (i+500)*1000+(j+500); }
  var ultimo=null, chiesto=null;
  function riquadro(x,z){ var u=ultimo, k, o; if(u && x>=u.x0 && x<u.x0+CH && z>=u.z0 && z<u.z0+CH) return u; k=chiave(Math.floor(x/CH),Math.floor(z/CH)); u=riq.get(k);
    if(u && u.pronto){ ultimo=u; return u; }
    if(vecchi){ o=vecchi.get(k); if(o && o.pronto) return o; }      // a piedi, dopo un cambio d'anno vale la pianta di prima finché la nuova non è pronta (r15)
    return u; }
  /* ---- la pianta di un riquadro ---- */
  function nuovo(i,j){ var r={i:i,j:j,x0:i*CH,z0:j*CH,cel:new Array(NC*NC),pronto:false,alto:-1e9,meshes:null,mi:0,ii:0,ti:0,sg:null,ns:0,ixc:null,ixl:null,ixs:null}; riq.set(chiave(i,j),r); coda.push(r); return r; }
  function cella(r,x,z){ var a=Math.floor((x-r.x0)/C), b=Math.floor((z-r.z0)/C); if(a<0||b<0||a>=NC||b>=NC) return null; var k=b*NC+a; return r.cel[k]||(r.cel[k]={w:[],c:[]}); }
  function sotto(c,v,piede,lo){ var k,u; for(k=0;k<c.c.length;k++){ u=c.c[k]; if(u>=piede-.02 && u<=lo+.002 && v-u<=.12) return true; } if(c.f) for(k=0;k<c.f.length;k++){ u=c.f[k]; if(u>=piede-.02 && u<=lo+.002 && v-u<=.12) return true; } return false; }      // c'è un piano percorribile (entro un passo) a meno di 12 cm sotto v
  function muro(r,x,z,y0,y1){ var c=cella(r,x,z); if(!c) return; var w=c.w; for(var k=0;k<w.length;k+=2) if(w[k]<=y0+.01 && w[k+1]>=y1-.01) return; w.push(y0,y1); if(y1>r.alto) r.alto=y1; }
  function piano(r,x,z,y){ var c=cella(r,x,z); if(!c) return; var cc=c.c; for(var k=0;k<cc.length;k++) if(Math.abs(cc[k]-y)<.03) return; cc.push(y); if(y>r.alto) r.alto=y; }
  function pavim(r,x,z,y){ var c=cella(r,x,z); if(!c) return; var f=c.f||(c.f=[]); for(var k=0;k<f.length;k++) if(Math.abs(f[k]-y)<.02) return; f.push(y); }      // i piani bassi, per chi va a piedi: la cima dei gradini e dei pavimenti sopra il suolo
  function regC(r,x,z,y){ var gl=RM.hSuolo(x,z); if(y<gl+PAV_MIN) return; if(y<gl+PIANO_MIN) pavim(r,x,z,y); else piano(r,x,z,y); }      // un punto di un triangolo grande: il piano e il suolo di quella cella (r15)
  function triangolo(r,ax,ay,az,bx,by,bz,cx,cy,cz){
    var mx0=Math.min(ax,bx,cx), mx1=Math.max(ax,bx,cx), mz0=Math.min(az,bz,cz), mz1=Math.max(az,bz,cz);
    if(mx1<r.x0-MARG || mx0>r.x0+CH+MARG || mz1<r.z0-MARG || mz0>r.z0+CH+MARG) return;
    var ux=bx-ax, uy=by-ay, uz=bz-az, vx=cx-ax, vy=cy-ay, vz=cz-az, nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, L=Math.sqrt(nx*nx+ny*ny+nz*nz);
    if(L<1e-7) return;      // istanze a scala zero (ciò che in quell'anno non c'è) e facce degeneri
    var y0=Math.min(ay,by,cy), y1=Math.max(ay,by,cy), s;
    if(Math.abs(ny)<.6*L){      // un muro: la sua traccia in pianta è il lato più lungo
      if(PIEDI) murale(r,ax,ay,az,bx,by,bz,cx,cy,cz);      // a piedi anche i tratti esatti (r15)
      if(PIEDI && Math.abs(ny)>.12*L){      // a piedi, una faccia inclinata (scarpata, falda ripida, muro a scarpa) occupa una fascia in pianta: ogni cella che copre ha la sua quota ± la pendenza
        var tg=Math.sqrt(nx*nx+nz*nz)/Math.abs(ny), dy=tg*.05+.01, ii0=Math.max(0,Math.floor((mx0-r.x0)/C)), ii1=Math.min(NC-1,Math.floor((mx1-r.x0)/C)), jj0=Math.max(0,Math.floor((mz0-r.z0)/C)), jj1=Math.min(NC-1,Math.floor((mz1-r.z0)/C)), dd=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);
        if(Math.abs(dd)>1e-9) for(var jj=jj0;jj<=jj1;jj++) for(var ii=ii0;ii<=ii1;ii++){ var xx=r.x0+(ii+.5)*C, zz=r.z0+(jj+.5)*C, m1=((bz-cz)*(xx-cx)+(cx-bx)*(zz-cz))/dd, m2=((cz-az)*(xx-cx)+(ax-cx)*(zz-cz))/dd, m3=1-m1-m2;
          if(m1<-.03||m2<-.03||m3<-.03) continue; var yy=m1*ay+m2*by+m3*cy; muro(r,xx,zz,Math.max(y0,yy-dy),Math.min(y1,yy+dy)); } }
      var d1=(bx-ax)*(bx-ax)+(bz-az)*(bz-az), d2=(cx-bx)*(cx-bx)+(cz-bz)*(cz-bz), d3=(ax-cx)*(ax-cx)+(az-cz)*(az-cz), px=ax, pz=az, qx=bx, qz=bz;
      if(d2>d1 && d2>=d3){ px=bx; pz=bz; qx=cx; qz=cz; } else if(d3>d1 && d3>d2){ px=cx; pz=cz; qx=ax; qz=az; }
      var dl=Math.sqrt(Math.max(d1,d2,d3)), n=Math.max(1,Math.ceil(dl/(C*.5))), ex=(qx-px)/dl, ez=(qz-pz)/dl;
      if(y1-y0<.005) return;
      var sa=(ax-px)*ex+(az-pz)*ez, sb=(bx-px)*ex+(bz-pz)*ez, sc=(cx-px)*ex+(cz-pz)*ez;      // in pianta il muro è una retta: ogni vertice con la sua ascissa s
      for(s=0;s<=n;s++){ var t=s/n, ss=t*dl, lo=1e9, hi=-1e9;      // la fascia di quota del triangolo sulla verticale di questo punto, non quella di tutto il triangolo (un arco grande non chiude il passaggio sotto)
        if((sa-ss)*(sb-ss)<=0){ var ya=Math.abs(sb-sa)<1e-9?Math.min(ay,by):ay+(by-ay)*(ss-sa)/(sb-sa), yb=Math.abs(sb-sa)<1e-9?Math.max(ay,by):ya; lo=Math.min(lo,ya,yb); hi=Math.max(hi,ya,yb); }
        if((sb-ss)*(sc-ss)<=0){ var yc=Math.abs(sc-sb)<1e-9?Math.min(by,cy):by+(cy-by)*(ss-sb)/(sc-sb), yd=Math.abs(sc-sb)<1e-9?Math.max(by,cy):yc; lo=Math.min(lo,yc,yd); hi=Math.max(hi,yc,yd); }
        if((sc-ss)*(sa-ss)<=0){ var ye=Math.abs(sa-sc)<1e-9?Math.min(cy,ay):cy+(ay-cy)*(ss-sc)/(sa-sc), yf=Math.abs(sa-sc)<1e-9?Math.max(cy,ay):ye; lo=Math.min(lo,ye,yf); hi=Math.max(hi,ye,yf); }
        if(hi>=lo) muro(r,px+ex*ss,pz+ez*ss,lo,hi); }
      return; }
    var g=RM.hSuolo((ax+bx+cx)/3,(az+bz+cz)/3), basso=y1<g+PIANO_MIN, reg=basso?pavim:piano, perCella=false;
    if(PIEDI && (mx1-mx0>.5 || mz1-mz0>.5)){      // a piedi un triangolo grande (una tettoia, un tetto piano, un pavimento) si giudica cella per cella contro il suolo di quella cella, non contro quello del baricentro: un soffitto a 1,9 m sul lato basso di un pendio stava "sotto terra" al baricentro e non entrava nella pianta (r15)
      var ga=RM.hSuolo(ax,az), gb=RM.hSuolo(bx,bz), gc=RM.hSuolo(cx,cz), gmn=Math.min(ga,gb,gc), gmx=Math.max(ga,gb,gc);
      if(y1<gmn+PAV_MIN) return; if(y0>=gmx+PIANO_MIN){ basso=false; reg=piano; } else if(y1<gmn+PIANO_MIN && y0>=gmx+PAV_MIN){ basso=true; reg=pavim; } else perCella=true;
    } else if(basso && (!PIEDI || y1<g+PAV_MIN)) return;      // pavimenti e lastricati a terra: l'occhio sta comunque 1,5 m sopra il suolo (a piedi invece contano da 3 cm)
    var i0=Math.max(0,Math.floor((mx0-r.x0)/C)), i1=Math.min(NC-1,Math.floor((mx1-r.x0)/C)), j0=Math.max(0,Math.floor((mz0-r.z0)/C)), j1=Math.min(NC-1,Math.floor((mz1-r.z0)/C));
    var den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz); if(Math.abs(den)<1e-9) return;
    for(var j=j0;j<=j1;j++) for(var i=i0;i<=i1;i++){ var x=r.x0+(i+.5)*C, z=r.z0+(j+.5)*C, l1=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den, l2=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den, l3=1-l1-l2;
      if(l1<-.02||l2<-.02||l3<-.02) continue; if(perCella) regC(r,x,z,l1*ay+l2*by+l3*cy); else reg(r,x,z,l1*ay+l2*by+l3*cy); }
    if(perCella){ regC(r,ax,az,ay); regC(r,bx,bz,by); regC(r,cx,cz,cy); } else { reg(r,ax,az,ay); reg(r,bx,bz,by); reg(r,cx,cz,cy); }
  }
  var M4=new THREE.Matrix4(), MI=new THREE.Matrix4(), SF=new THREE.Sphere(), BX=new THREE.Box3();
  function maglie(){ var l=[]; RM.scene.children.forEach(function(o){ var u=o.userData||{}, g=u.gruppo; if((g!=='monumenti'&&g!=='citta') || u.copiaDi || !o.isMesh || !o.visible) return;
    if(o.material && (o.material.transparent || o.material.visible===false)) return; if(!o.geometry || !o.geometry.attributes.position) return; l.push(o); });
    if(PIEDI) (RM.cliccabili||[]).forEach(function(c){ var o=c&&c.maglia; if(!o || !o.isMesh || !o.visible || l.indexOf(o)>=0 || (o.userData&&o.userData.copiaDi)) return;      // a piedi contano anche mura, porte, ponti e acquedotti di js/mura.js (riserva 652)
      if(o.material && (o.material.transparent || o.material.visible===false)) return; if(!o.geometry || !o.geometry.attributes.position) return; l.push(o); });
    return l; }
  function geoTri(r,o,m,t0,fine){      // i triangoli della geometria di o con la matrice m, da t0; si ferma a fine (tempo); restituisce dove è arrivato, o -1
    var g=o.geometry, p=g.attributes.position.array, ix=g.index?g.index.array:null, nT=ix?ix.length/3:g.attributes.position.count/3, e=m.elements, t, a, b, c;
    var tp=PIEDI&&g.attributes.fila&&g.attributes.tipo?g.attributes.tipo.array:null, tv, mon=o.userData&&o.userData.mon, fi=null;
    if(tp && mon && RM.rovina){ try{ if(RM.rovina(mon,annoR).r<.15) fi=g.attributes.fila.array; }catch(e){} }      // a piedi il velo dei colonnati (il piano che si vede solo da lontano: segno +5 oltre 10 in «tipo») non è un muro: fra le colonne si passa (29 dicembre 2026, ingressi dei fori)
    for(t=t0;t<nT;t++){
      if(tp){ tv=tp[ix?ix[t*3]:t*3]; if(tv>=10 && tv%10>=4.5) continue; }
      if(fi && fi[ix?ix[t*3]:t*3]<-.5) continue;      // i rocchi caduti di un colonnato quasi intero: lo shader ne mostra pochi, e quali lo decide la scheda grafica (MANCA in js/costruttore.js). Qui non sono muri: meglio attraversarne uno che si vede che urtarne molti che non si vedono (29 dicembre 2026)
      if((t&255)===0 && t>t0 && performance.now()>fine) return t;
      a=(ix?ix[t*3]:t*3)*3; b=(ix?ix[t*3+1]:t*3+1)*3; c=(ix?ix[t*3+2]:t*3+2)*3;
      triangolo(r,
        e[0]*p[a]+e[4]*p[a+1]+e[8]*p[a+2]+e[12], e[1]*p[a]+e[5]*p[a+1]+e[9]*p[a+2]+e[13], e[2]*p[a]+e[6]*p[a+1]+e[10]*p[a+2]+e[14],
        e[0]*p[b]+e[4]*p[b+1]+e[8]*p[b+2]+e[12], e[1]*p[b]+e[5]*p[b+1]+e[9]*p[b+2]+e[13], e[2]*p[b]+e[6]*p[b+1]+e[10]*p[b+2]+e[14],
        e[0]*p[c]+e[4]*p[c+1]+e[8]*p[c+2]+e[12], e[1]*p[c]+e[5]*p[c+1]+e[9]*p[c+2]+e[13], e[2]*p[c]+e[6]*p[c+1]+e[10]*p[c+2]+e[14]); }
    return -1; }
  function tocca(r,cx,cz,rad){ return cx+rad>=r.x0-MARG && cx-rad<=r.x0+CH+MARG && cz+rad>=r.z0-MARG && cz-rad<=r.z0+CH+MARG; }
  function avanza(r,fine){      // costruisce un pezzo del riquadro; true quando è finito
    if(!r.meshes){ r.meshes=maglie(); r.mi=0; r.ii=0; r.ti=0; }
    while(r.mi<r.meshes.length){
      var o=r.meshes[r.mi], g=o.geometry;
      if(!g.boundingSphere) g.computeBoundingSphere();
      o.updateMatrixWorld();
      if(o.isInstancedMesh){
        var im=o.instanceMatrix.array;
        while(r.ii<o.count){
          if(r.ti===0){ M4.fromArray(im,r.ii*16); MI.multiplyMatrices(o.matrixWorld,M4); SF.copy(g.boundingSphere).applyMatrix4(MI);
            if(!(SF.radius>1e-5) || !tocca(r,SF.center.x,SF.center.z,SF.radius)){ r.ii++; if((r.ii&63)===0 && performance.now()>fine) return false; continue; } }      // il tempo si guarda anche qui: migliaia di istanze lontane in fila superavano la fetta
          else { M4.fromArray(im,r.ii*16); MI.multiplyMatrices(o.matrixWorld,M4); }
          var k=geoTri(r,o,MI,r.ti,fine); if(k>=0){ r.ti=k; return false; } r.ti=0; r.ii++;
          if(performance.now()>fine) return false; }
      } else {
        if(r.ti===0){ if(!g.boundingBox) g.computeBoundingBox(); BX.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
          if(BX.max.x<r.x0-MARG || BX.min.x>r.x0+CH+MARG || BX.max.z<r.z0-MARG || BX.min.z>r.z0+CH+MARG){ r.mi++; r.ii=0; continue; } }
        var k2=geoTri(r,o,o.matrixWorld,r.ti,fine); if(k2>=0){ r.ti=k2; return false; } r.ti=0; }
      r.mi++; r.ii=0;
      if(performance.now()>fine) return false; }
    if(PIEDI && r.ns>0 && !r.ixc && !indicizza(r,fine)) return false;      // l'indice dei tratti, a fette
    r.pronto=true; r.meshes=null; conta.riquadri++; versione++; if(vecchi){ vecchi.delete(chiave(r.i,r.j)); if(!vecchi.size) vecchi=null; } return true; }
  function lavora(ms){ var t0=performance.now(), fine=t0+ms;
    while(coda.length && performance.now()<fine){ if(avanza(coda[0],fine)) coda.shift(); }
    conta.ms+=performance.now()-t0; }
  function chiedi(x,z,rag){ var i0=Math.floor((x-rag)/CH), i1=Math.floor((x+rag)/CH), j0=Math.floor((z-rag)/CH), j1=Math.floor((z+rag)/CH);
    for(var j=j0;j<=j1;j++) for(var i=i0;i<=i1;i++) if(!riq.get(chiave(i,j))) nuovo(i,j);
    var ci=Math.floor(x/CH), cj=Math.floor(z/CH); coda.sort(function(a,b){ return (Math.abs(a.i-ci)+Math.abs(a.j-cj))-(Math.abs(b.i-ci)+Math.abs(b.j-cj)); }); }
  /* ---- le prove sul movimento ---- */
  var VIC=[]; (function(){ var n=Math.ceil(MARG/C)+1, i, j; for(j=-n;j<=n;j++) for(i=-n;i<=n;i++) if(Math.hypot(i,j)*C<=MARG+C*.5) VIC.push(i*C,j*C); })();      // le celle entro 80 cm (più mezza cella)
  function vicino(x,y,z){      // la distanza dal muro più vicino alla quota dell'occhio, entro 80 cm (più mezza cella); Infinity se non ce n'è
    var xc=(Math.floor(x/C)+.5)*C, zc=(Math.floor(z/C)+.5)*C, m=Infinity, r0=riquadro(x,z);
    if(r0 && r0.pronto){ var a0=Math.floor((x-r0.x0)/C), b0=Math.floor((z-r0.z0)/C);      // la via breve, quando tutte le celle vicine stanno nello stesso riquadro
      if(a0>=3 && b0>=3 && a0<NC-3 && b0<NC-3){ if(y>r0.alto+SU) return m;
        for(var u=0;u<VIC.length;u+=2){ var c0=r0.cel[(b0+Math.round(VIC[u+1]/C))*NC+a0+Math.round(VIC[u]/C)]; if(!c0) continue; var d0=VIC[u]*VIC[u]+VIC[u+1]*VIC[u+1]; if(d0>=m) continue;
          for(var k0=0;k0<c0.w.length;k0+=2) if(y>=c0.w[k0]-SU && y<=c0.w[k0+1]+SU){ m=d0; break; } }
        return m; } }
    for(var v=0;v<VIC.length;v+=2){ var X=xc+VIC[v], Z=zc+VIC[v+1], r=riquadro(X,Z); if(!r||!r.pronto) continue; if(y>r.alto+SU) continue;
      var a=Math.floor((X-r.x0)/C), b=Math.floor((Z-r.z0)/C), c=r.cel[b*NC+a]; if(!c) continue; var w=c.w, d=VIC[v]*VIC[v]+VIC[v+1]*VIC[v+1];
      if(d>=m) continue;
      for(var k=0;k<w.length;k+=2) if(y>=w[k]-SU && y<=w[k+1]+SU){ m=d; break; } }
    return m; }
  function urta(x,y,z){ return vicino(x,y,z)<Infinity; }      // l'occhio a meno di 80 cm da un muro, alla sua quota
  function attraversa(x,z,ya,yb){      // fra ya e yb, in questa cella, c'è un piano?
    var r=riquadro(x,z); if(!r||!r.pronto) return false; var lo=Math.min(ya,yb)-SU, hi=Math.max(ya,yb)+SU; if(lo>r.alto+SU) return false;
    var a=Math.floor((x-r.x0)/C), b=Math.floor((z-r.z0)/C), c=r.cel[b*NC+a]; if(!c) return false;
    for(var k=0;k<c.c.length;k++) if(c.c[k]>=lo && c.c[k]<=hi) return true; return false; }
  function suolo(x,z){ return Math.max(RM.hSuolo(x,z),ACQUA)+OCCHIO; }
  var daP=new THREE.Vector3(1e9,0,0), daV=Infinity;      // la distanza dell'ultimo punto provato: il punto di partenza del passo dopo
  function prova(a,bx,by,bz){ var s=suolo(bx,bz); if(by<s) by=s; var da=(a.x===daP.x&&a.y===daP.y&&a.z===daP.z)?daV:vicino(a.x,a.y,a.z), dentro=da<Infinity, db=vicino(bx,by,bz);
    daP.set(bx,by,bz); daV=db;
    if(db<Infinity && (!dentro || db<da-1e-9)) return false;      // già troppo vicino a un muro (la regia può lasciare la camera lì): si può solo allontanarsene
    if(attraversa(bx,bz,a.y,by)) return false;      // nessun piano attraversato salendo o scendendo
    if((Math.floor(bx/C)!==Math.floor(a.x/C)||Math.floor(bz/C)!==Math.floor(a.z/C)) && !dentro && attraversa(bx,bz,a.y,a.y)) return false;      // né entrando di lato in una cella dove un piano sta all'altezza dell'occhio
    q.set(bx,by,bz); return true; }
  /* sposta l'occhio da a verso b a passi di 8 cm al più; dove urta prova a scivolare (solo x, solo z, solo quota); restituisce il punto raggiunto in a */
  function muovi(a,b){
    var dx=b.x-a.x, dy=b.y-a.y, dz=b.z-a.z, L=Math.sqrt(dx*dx+dy*dy+dz*dz); if(L<1e-6) return;
    var n=Math.min(600,Math.ceil(L/.08)); dx/=n; dy/=n; dz/=n; daP.x=1e9;      // passi di 80 cm al più anche nei gesti veloci (con 60 passi un salto di oltre 48 m in un fotogramma poteva scavalcare un muro)
    for(var s=0;s<n;s++){
      if(prova(a,a.x+dx,a.y+dy,a.z+dz) || prova(a,a.x+dx,a.y,a.z) || prova(a,a.x,a.y,a.z+dz) || prova(a,a.x,a.y+dy,a.z)) a.copy(q);
      else { conta.urti++; break; } } }
  /* ---- ogni fotogramma, dopo i controlli (js/base.js) ---- */
  /* Il piano vicino (5 dicembre 2026, sera; l'utente dall'iPhone: «Alcune parti del Campidoglio ancora vanno dentro quando passo con la camera»). La camera taglia via
     tutto ciò che sta a meno di RM.camera.near dall'occhio, e near vale 2 unità, cioè 20 m (js/base.js): fermarsi a 80 cm da un muro non bastava, il muro spariva lo stesso
     e si vedeva dentro. Finché guida il visitatore il piano vicino scende a 60 cm quando l'occhio sta sotto la cosa più alta dei riquadri attorno (o vicino a terra) e
     risale a 20 m sopra i tetti, dove la profondità serve fine per le cose lontane. Gli effetti a tutto schermo leggono già il valore vero (RM.post.disegna). Quando il
     vincolo si spegne (regia, scene, spaccato) torna quello di prima. */
  var NEAR0=RM.camera.near, NEAR_MIN=.06, nearMio=false, ALTO_IGNOTO=5;
  function pianoVicino(nv){ var c=RM.camera; if(Math.abs(c.near-nv)>nv*.04){ c.near=nv; c.updateProjectionMatrix(); } }
  function cimaAttorno(x,z,g){ var top=-1e9, k, rr; for(k=0;k<4;k++){ rr=riquadro(x+(k&1?2:-2),z+(k&2?2:-2)); top=Math.max(top,(rr&&rr.pronto)?rr.alto:g+ALTO_IGNOTO); } return top; }      // la cosa più alta entro 20 m; dove la pianta non c'è ancora si suppone 50 m
  function regolaVicino(cam,g){ var hh=cam.y-g+OCCHIO, lib=Math.max(0,cam.y-cimaAttorno(cam.x,cam.z,g)); nearMio=true; pianoVicino(Math.min(NEAR0,Math.max(NEAR_MIN,Math.min(hh*.4,NEAR_MIN+lib*.5)))); }
  var urgente=false, fermoDa=0;
  RM.dopoControlli=function(){
    var v=RM.voloAttivo?RM.voloAttivo():null;
    if(v && !v.utente) mano=false;
    if(RM.cameraLibera || RM.cameraPiedi || !mano || RM.senzaGiro || (RM.spaccato && RM.spaccato.aperto && RM.spaccato.aperto())){ ha=false; if(nearMio){ nearMio=false; pianoVicino(NEAR0); } return; }
    var cam=RM.camera.position, t=RM.controlli.target, gt=RM.hSuolo(t.x,t.z);
    if(t.y<gt) t.y=gt;      // il punto guardato non sotto terra
    var g=suolo(cam.x,cam.z);
    if(!ha){ p0.copy(cam); if(p0.y<g) p0.y=g; ha=true; }
    if(cam.y<g) cam.y=g;
    if(cam.x===p0.x && cam.y===p0.y && cam.z===p0.z){ regolaVicino(cam,g); return; }
    var r=riquadro(cam.x,cam.z);
    var kq=chiave(Math.floor(cam.x/CH),Math.floor(cam.z/CH));
    if(cam.y-g<80 && (!r || (kq!==chiesto && (!r.pronto||coda.length)))){ chiedi(cam.x,cam.z,8); chiesto=kq; r=riquadro(cam.x,cam.z); }      // sotto gli 800 m si prepara la pianta attorno, prima che serva (una volta per riquadro; sempre se il riquadro manca)
    if(Math.max(p0.y,cam.y)-g>60){ p0.copy(cam); fermoDa=0; regolaVicino(cam,g); return; }      // alto sopra la città: nessun urto possibile
    if((!r||!r.pronto) && cam.y-g<8){ urgente=true;      // la pianta di qui non è ancora pronta e si è già bassi: si costruisce più in fretta (fette più lunghe, qui sotto)…
      if(cam.y-g<4){ var ora=performance.now(); if(!fermoDa) fermoDa=ora;      // …e sotto i 40 m l'occhio aspetta dov'è, al più un secondo e mezzo: prima, in quei momenti, passava i muri
        if(ora-fermoDa<1500){ cam.copy(p0); if(cam.y<suolo(cam.x,cam.z)) cam.y=suolo(cam.x,cam.z); regolaVicino(cam,suolo(cam.x,cam.z)); return; } } }
    else fermoDa=0;
    cur.copy(p0); muovi(cur,cam); cam.copy(cur); p0.copy(cur);
    regolaVicino(cam,suolo(cam.x,cam.z));
  };
  function gesto(){ mano=true; }
  RM.renderer.domElement.addEventListener('pointerdown',gesto);
  RM.renderer.domElement.addEventListener('wheel',gesto,{passive:true});
  RM.controlli.addEventListener('start',gesto);
  /* 22 dicembre 2026 (l'utente dal telefono: «quando c'è una scena l'immagine completa rallenta … verifica se non rimane qualcosa attivato»): chi scendeva vicino, come fa ogni
     scena, e poi tornava alla vista completa si portava dietro questo lavoro, un pezzo a ogni fotogramma per molti secondi, dove nessun muro si può toccare. Ora sopra gli 800 m
     la fila si lascia andare, coi riquadri non finiti: tornando giù si chiedono di nuovo. */
  function lascia(){ coda.forEach(function(r){ riq.delete(chiave(r.i,r.j)); }); coda.length=0; ultimo=null; chiesto=null; }
  RM.frame.push(function(){ if(coda.length && (mano || PIEDI)){ var cp=RM.camera.position; if(!PIEDI && cp.y-RM.hRapida(cp.x,cp.z)>85) lascia(); else lavora(urgente?(PIEDI?(TOCCO?4:6):(TOCCO?6:8)):FETTA); } urgente=false; if(vecchi && !coda.length) vecchi=null; });      // fette di 6-8 millesimi solo finché l'occhio è basso dove la pianta manca (pochi fotogrammi)
  RM.moduli.push(function(anno){ if(anno!==annoR){ annoR=anno;
    if(PIEDI){ var vv=new Map(); if(vecchi) vecchi.forEach(function(t,k){ vv.set(k,t); }); riq.forEach(function(t,k){ if(t.pronto) vv.set(k,t); }); vecchi=vv.size?vv:null; } else vecchi=null;      // a piedi la pianta di prima resta finché la nuova si fa a fette (r15)
    riq.clear(); ultimo=null; coda.length=0; ha=false; chiesto=null; versione++; } });      // ogni anno ha le sue case e i suoi monumenti: la pianta si rifà quando serve
  /* ---- A piedi (js/cammina.js) ---- */
  var PASSO=.09, ALTEZZA=.19;      // il piede sale fino a 90 cm (23 dicembre 2026, sera; prima 50: l'utente «non si può salire su un gradino»; i podi del modello hanno gradini alti fino a 80 cm); la testa è 1,9 m sopra il piede
  function cellaDi(x,z){ var r=riquadro(x,z); if(!r||!r.pronto) return null; return r.cel[Math.floor((z-r.z0)/C)*NC+Math.floor((x-r.x0)/C)]||0; }

  /* ---- i tratti di muro esatti (22 dicembre 2026, giro r15; l'utente: «senza però "penetrare" negli edifici») ----
     Ogni triangolo ripido diventa uno o più tratti in pianta: x1,z1,x2,z2 e la fascia di quota a un capo (l1,h1) e all'altro (l2,h2), lineare fra i due.
     Un triangolo verticale dà due tratti (il terzo vertice spezza la fascia); uno inclinato, tagliato a fette orizzontali, un tratto per fetta. Il corpo (cerchio) li urta con la geometria,
     non con le celle da 50 cm: la distanza è esatta e si scivola lungo il muro. Un indice a celle da 1 m (CSR) per riquadro dà i tratti vicini. */
  function addSeg(r,x1,z1,x2,z2,l1,h1,l2,h2){ var n=r.ns, a=r.sg; if(!a){ a=r.sg=new Float32Array(8*4096); } else if((n+1)*8>a.length){ var g=new Float32Array(a.length*2); g.set(a); a=r.sg=g; }
    var o=n*8; a[o]=x1; a[o+1]=z1; a[o+2]=x2; a[o+3]=z2; a[o+4]=l1; a[o+5]=h1; a[o+6]=l2; a[o+7]=h2; r.ns=n+1; }
  var CP=new Float64Array(6), CD=new Float64Array(4);
  function corda(y,ax,ay,az,bx,by,bz,cx,cy,cz){      // i due punti più lontani dove il piano orizzontale y taglia il triangolo, in CD; 0 se non lo taglia
    var n=0, t, i, j, bd=-1, d;
    if((ay-y)*(by-y)<=0 && ay!==by){ t=(y-ay)/(by-ay); CP[n*2]=ax+(bx-ax)*t; CP[n*2+1]=az+(bz-az)*t; n++; }
    if((by-y)*(cy-y)<=0 && by!==cy){ t=(y-by)/(cy-by); CP[n*2]=bx+(cx-bx)*t; CP[n*2+1]=bz+(cz-bz)*t; n++; }
    if((cy-y)*(ay-y)<=0 && cy!==ay && n<3){ t=(y-cy)/(ay-cy); CP[n*2]=cx+(ax-cx)*t; CP[n*2+1]=cz+(az-cz)*t; n++; }
    if(!n) return 0; if(n===1){ CD[0]=CD[2]=CP[0]; CD[1]=CD[3]=CP[1]; return 1; }
    for(i=0;i<n;i++) for(j=i+1;j<n;j++){ d=(CP[i*2]-CP[j*2])*(CP[i*2]-CP[j*2])+(CP[i*2+1]-CP[j*2+1])*(CP[i*2+1]-CP[j*2+1]); if(d>bd){ bd=d; CD[0]=CP[i*2]; CD[1]=CP[i*2+1]; CD[2]=CP[j*2]; CD[3]=CP[j*2+1]; } }
    return n; }
  function murale(r,ax,ay,az,bx,by,bz,cx,cy,cz){
    var d1=(bx-ax)*(bx-ax)+(bz-az)*(bz-az), d2=(cx-bx)*(cx-bx)+(cz-bz)*(cz-bz), d3=(ax-cx)*(ax-cx)+(az-cz)*(az-cz), px=ax, pz=az, py=ay, qx=bx, qz=bz, qy=by, tx=cx, tz=cz, ty=cy;
    if(d2>d1 && d2>=d3){ px=bx; pz=bz; py=by; qx=cx; qz=cz; qy=cy; tx=ax; tz=az; ty=ay; } else if(d3>d1 && d3>d2){ px=cx; pz=cz; py=cy; qx=ax; qz=az; qy=ay; tx=bx; tz=bz; ty=by; }
    var dl=Math.sqrt(Math.max(d1,d2,d3)), y0=Math.min(ay,by,cy), y1=Math.max(ay,by,cy); if(dl<1e-5 || y1-y0<.003) return;
    var ex=(qx-px)/dl, ez=(qz-pz)/dl, sT=(tx-px)*ex+(tz-pz)*ez, w=Math.abs(-(tx-px)*ez+(tz-pz)*ex);
    if(w<=.004){      // verticale: due tratti, spezzati dove sta il terzo vertice
      if(sT<0) sT=0; else if(sT>dl) sT=dl; var yq=py+(qy-py)*sT/dl, lo=Math.min(ty,yq), hi=Math.max(ty,yq);
      if(sT>1e-5) addSeg(r,px,pz,px+ex*sT,pz+ez*sT,py,py,lo,hi); if(dl-sT>1e-5) addSeg(r,px+ex*sT,pz+ez*sT,qx,qz,lo,hi,qy,qy);
      return; }
    var ns=Math.min(40,Math.max(1,Math.ceil(w/.01))), k, ya, yb, n1, n2, ox, oz, ux, uz, s, v, smin, smax, vm, i, X=new Array(8);
    for(k=0;k<ns;k++){ ya=y0+(y1-y0)*k/ns; yb=y0+(y1-y0)*(k+1)/ns;
      n1=corda(ya,ax,ay,az,bx,by,bz,cx,cy,cz); if(!n1) continue; X[0]=CD[0]; X[1]=CD[1]; X[2]=CD[2]; X[3]=CD[3];
      n2=corda(yb,ax,ay,az,bx,by,bz,cx,cy,cz); if(!n2) continue; X[4]=CD[0]; X[5]=CD[1]; X[6]=CD[2]; X[7]=CD[3];
      ux=X[2]-X[0]; uz=X[3]-X[1]; s=Math.hypot(ux,uz); v=Math.hypot(X[6]-X[4],X[7]-X[5]); if(v>s){ ux=X[6]-X[4]; uz=X[7]-X[5]; s=v; } if(s<1e-5) continue; ux/=s; uz/=s; ox=X[0]; oz=X[1]; smin=1e9; smax=-1e9; vm=0;
      for(i=0;i<4;i++){ s=(X[i*2]-ox)*ux+(X[i*2+1]-oz)*uz; v=-(X[i*2]-ox)*uz+(X[i*2+1]-oz)*ux; if(s<smin) smin=s; if(s>smax) smax=s; vm+=v/4; }
      addSeg(r,ox+ux*smin-uz*vm,oz+uz*smin+ux*vm,ox+ux*smax-uz*vm,oz+uz*smax+ux*vm,ya,yb,ya,yb); } }
  var STAMP=new Int32Array(GS*GS), stamp=0, CEL=new Int32Array(GS*GS);
  function celleSeg(a,o,x0,z0){      // le celle da 1 m che il tratto tocca, in CEL; restituisce quante
    var x1=a[o]-x0, z1=a[o+1]-z0, x2=a[o+2]-x0, z2=a[o+3]-z0, n=0, e=.003, ia=Math.floor((Math.min(x1,x2)-e)/QS), ib=Math.floor((Math.max(x1,x2)+e)/QS), ja=Math.floor((Math.min(z1,z2)-e)/QS), jb=Math.floor((Math.max(z1,z2)+e)/QS), i, j, c, t, k, L, px, pz, i0, i1, j0, j1;
    if(ib<0||jb<0||ia>=GS||ja>=GS) return 0; stamp++;
    if((ib-ia+1)*(jb-ja+1)<=9){ if(ia<0) ia=0; if(ja<0) ja=0; if(ib>=GS) ib=GS-1; if(jb>=GS) jb=GS-1; for(j=ja;j<=jb;j++) for(i=ia;i<=ib;i++){ CEL[n++]=j*GS+i; } return n; }
    L=Math.hypot(x2-x1,z2-z1); k=Math.ceil(L/.04);
    for(t=0;t<=k;t++){ px=x1+(x2-x1)*t/k; pz=z1+(z2-z1)*t/k; i0=Math.floor((px-.02)/QS); i1=Math.floor((px+.02)/QS); j0=Math.floor((pz-.02)/QS); j1=Math.floor((pz+.02)/QS);
      for(j=j0;j<=j1;j++) for(i=i0;i<=i1;i++){ if(i<0||j<0||i>=GS||j>=GS) continue; c=j*GS+i; if(STAMP[c]===stamp) continue; STAMP[c]=stamp; CEL[n++]=c; } }
    return n; }
  function indicizza(r,fine){      // l'indice a celle da 1 m dei tratti, in due passate, a fette; true quando è finito
    var s=r.ixs, a=r.sg, n=r.ns, i, m, q, c, tot;
    if(!s) s=r.ixs={pass:0,i:0,cnt:new Int32Array(GS*GS+1),pos:null,lst:null};
    if(s.pass===0){ for(;s.i<n;s.i++){ if((s.i&127)===0 && s.i>0 && performance.now()>fine) return false; m=celleSeg(a,s.i*8,r.x0,r.z0); for(q=0;q<m;q++) s.cnt[CEL[q]+1]++; }
      for(c=0;c<GS*GS;c++) s.cnt[c+1]+=s.cnt[c]; tot=s.cnt[GS*GS]; s.lst=new Int32Array(tot); s.pos=new Int32Array(GS*GS); for(c=0;c<GS*GS;c++) s.pos[c]=s.cnt[c]; s.pass=1; s.i=0; }
    for(;s.i<n;s.i++){ if((s.i&127)===0 && s.i>0 && performance.now()>fine) return false; m=celleSeg(a,s.i*8,r.x0,r.z0); for(q=0;q<m;q++){ c=CEL[q]; s.lst[s.pos[c]++]=s.i; } }
    r.ixc=s.cnt; r.ixl=s.lst; r.ixs=null; return true; }
  var R1=.035, R2=.058, H1=.11, H2=.21, PUSH={x:0,z:0};      // il corpo: sotto 1,1 m di quota raggio 35 cm, sopra (petto, occhio, testa) 58 cm, fino a 2,1 m sopra il piede
  function urtoTratto(a,o,x,z,b0,b1,R){      // di quanto il cerchio (x,z,R) entra nel tratto o, alla fascia di quota [b0,b1]; la direzione per uscirne in PUSH; 0 se non lo tocca
    var x1=a[o], z1=a[o+1], dx=a[o+2]-x1, dz=a[o+3]-z1, dl=Math.sqrt(dx*dx+dz*dz), l1=a[o+4], h1=a[o+5], l2=a[o+6], h2=a[o+7], A, B, s, m, ux, uz, sc, hp, w, ex, ez, d;
    if(dl<1e-6){ if(l1>b1 || h1<b0) return 0; ex=x-x1; ez=z-z1; d=Math.sqrt(ex*ex+ez*ez); if(d>=R) return 0; if(d<1e-7){ PUSH.x=1; PUSH.z=0; } else { PUSH.x=ex/d; PUSH.z=ez/d; } return R-d; }
    ux=dx/dl; uz=dz/dl; sc=(x-x1)*ux+(z-z1)*uz; hp=-(x-x1)*uz+(z-z1)*ux; if(hp>=R || hp<=-R) return 0;
    w=Math.sqrt(R*R-hp*hp); A=sc-w; B=sc+w; if(A<0) A=0; if(B>dl) B=dl; if(A>B) return 0;
    m=(l2-l1)/dl; if(m===0){ if(l1>b1) return 0; } else { s=(b1-l1)/m; if(m>0){ if(s<B) B=s; } else if(s>A) A=s; }
    m=(h2-h1)/dl; if(m===0){ if(h1<b0) return 0; } else { s=(b0-h1)/m; if(m>0){ if(s>A) A=s; } else if(s<B) B=s; }
    if(A>B) return 0; s=sc<A?A:(sc>B?B:sc); ex=x-(x1+ux*s); ez=z-(z1+uz*s); d=Math.sqrt(ex*ex+ez*ez); if(d>=R) return 0;
    if(d<1e-7){ if(hp>=0){ ex=-uz; ez=ux; } else { ex=uz; ez=-ux; } PUSH.x=ex; PUSH.z=ez; return R; } PUSH.x=ex/d; PUSH.z=ez/d; return R-d; }
  function spingi(x,z,piede,o){      // il corpo in (x,z) con il piede a quota piede: 0 libero, 1 spostato fuori dai muri (in o), 2 la pianta non è pronta, 3 non si può uscire
    var it, i, j, ci0, ci1, cj0, cj1, r, k, e, a, idx, pen, best, bx, bz, qlo=piede+PASSO, qmid=piede+H1, qhi=piede+H2, X, Z;
    for(it=0;it<6;it++){ best=0; bx=0; bz=0; ci0=Math.floor((x-R2)/QS); ci1=Math.floor((x+R2)/QS); cj0=Math.floor((z-R2)/QS); cj1=Math.floor((z+R2)/QS);
      for(j=cj0;j<=cj1;j++) for(i=ci0;i<=ci1;i++){ X=(i+.5)*QS; Z=(j+.5)*QS; r=riquadro(X,Z); if(!r||!r.pronto){ if(!r) chiedi(X,Z,0); return 2; } if(!r.ixc) continue;
        k=Math.floor((Z-r.z0)/QS)*GS+Math.floor((X-r.x0)/QS); a=r.sg;
        for(e=r.ixc[k];e<r.ixc[k+1];e++){ idx=r.ixl[e]*8; pen=urtoTratto(a,idx,x,z,qmid,qhi,R2); if(pen>best){ best=pen; bx=PUSH.x; bz=PUSH.z; } pen=urtoTratto(a,idx,x,z,qlo,qmid,R1); if(pen>best){ best=pen; bx=PUSH.x; bz=PUSH.z; } } }
      if(best<1e-4) break; x+=bx*(best+.0005); z+=bz*(best+.0005); }
    if(it===6) return 3; if(it>0){ o.x=x; o.z=z; return 1; } return 0; }
  var RN2=[]; (function(){ for(var k=0;k<16;k++) RN2.push(Math.cos(k*Math.PI/8)*R2, Math.sin(k*Math.PI/8)*R2); })();
  function pianoPt(x,z,piede){ var c=cellaDi(x,z); if(c===null) return 2; if(!c) return 0; var lo2=piede+PASSO+.005, hi=piede+H2, k, v;
    for(k=0;k<c.c.length;k++){ v=c.c[k]; if(v>lo2 && v<hi && !sotto(c,v,piede,piede+PASSO)) return 1; }
    if(c.f) for(k=0;k<c.f.length;k++){ v=c.f[k]; if(v>lo2 && v<hi && !sotto(c,v,piede,piede+PASSO)) return 1; }
    return 0; }
  function piani(x,z,piede){ var r=pianoPt(x,z,piede), q=r, k; if(r===1) return 1; for(k=0;k<16;k++){ r=pianoPt(x+RN2[k*2],z+RN2[k*2+1],piede); if(r===1) return 1; if(r===2) q=2; } return q; }
  var piedi={
    pronto:function(x,z){ var r=riquadro(x,z); return !!(r&&r.pronto); },
    pavimento:function(x,z,piede){ var c=cellaDi(x,z); if(c===null) return NaN; if(!c) return -1e9; var best=-1e9, lim=piede+PASSO+1e-4, k, v; if(c.f) for(k=0;k<c.f.length;k++){ v=c.f[k]; if(v<=lim && v>best) best=v; } for(k=0;k<c.c.length;k++){ v=c.c[k]; if(v<=lim && v>best) best=v; } return best; },
    parete:function(x,z,piede){ var c=cellaDi(x,z); if(c===null) return 2; if(!c) return 0; var w=c.w, lo=piede+PASSO, lo2=piede+PASSO+.03, hi=piede+ALTEZZA, k, v; for(k=0;k<w.length;k+=2) if(w[k]<=hi && w[k+1]>=lo) return 1;
      for(k=0;k<c.c.length;k++){ v=c.c[k]; if(v>lo2 && v<hi && !sotto(c,v,piede,lo)) return 1; } if(c.f) for(k=0;k<c.f.length;k++){ v=c.f[k]; if(v>lo2 && v<hi && !sotto(c,v,piede,lo)) return 1; }      // falde, tettoie e sporti sotto 1,9 m dal piede (22 dicembre 2026, giro r11): una superficie piana tra 1,2 e 1,9 m sopra il piede è un tetto sulla testa; più in basso è un gradino o il raccordo di una rampa (ponti), che si sale o si scarta col salto massimo
      return 0; },
    soffitto:function(x,z,piede,alto){ var c=cellaDi(x,z); if(!c) return false; var lo=piede+ALTEZZA, hi=piede+(alto||1.2), k; for(k=0;k<c.c.length;k++) if(c.c[k]>lo && c.c[k]<hi) return true; return false; },
    versione:function(){ return versione; }, stantio:function(x,z,R){ if(!vecchi) return false; var d=[0,0,R,0,-R,0,0,R,0,-R], k, u; for(k=0;k<5;k++){ u=riq.get(chiave(Math.floor((x+d[k*2])/CH),Math.floor((z+d[k*2+1])/CH))); if(!u || !u.pronto) return true; } return false; },
    spingi:spingi, piani:piani, tratti:function(r){ return r.ns; },
    cella:function(x,z){ var c=cellaDi(x,z); return c===null?'nonpronta':c?{w:c.w.slice(),c:c.c.slice(),f:(c.f||[]).slice()}:null; },      // per le prove
    chiedi:function(x,z,rag){ chiedi(x,z,rag); }, urgenza:function(){ urgente=true; }, coda:function(){ return coda.length; },
    attiva:function(si){ si=!!si; if(PIEDI===si) return; PIEDI=si; RM.cameraPiedi=si; riq.clear(); vecchi=null; ultimo=null; coda.length=0; chiesto=null; ha=false; if(!si) mano=false; } };
  RM.vincoloCamera={ piedi:piedi, urta:urta, attraversa:attraversa, conta:conta, mano:function(s){ mano=s!==false; ha=false; },
    tutto:function(x,z,rag){ chiedi(x,z,rag); var t0=performance.now(); while(coda.length) lavora(1e6); return performance.now()-t0; },
    muovi:function(a,b){ var A=a.clone(); if(A.y<suolo(A.x,A.z)) A.y=suolo(A.x,A.z); muovi(A,b); return A; }, suolo:suolo, riquadri:riq };
})();
