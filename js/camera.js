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
  var riq=new Map(), coda=[], lavoro=null, mano=false, ha=false, p0=new THREE.Vector3(), cur=new THREE.Vector3(), q=new THREE.Vector3(), annoR=null;
  var conta={riquadri:0, ms:0, urti:0};
  function chiave(i,j){ return (i+500)*1000+(j+500); }
  var ultimo=null, chiesto=null;
  function riquadro(x,z){ var u=ultimo; if(u && x>=u.x0 && x<u.x0+CH && z>=u.z0 && z<u.z0+CH) return u; u=riq.get(chiave(Math.floor(x/CH),Math.floor(z/CH))); if(u) ultimo=u; return u; }
  /* ---- la pianta di un riquadro ---- */
  function nuovo(i,j){ var r={i:i,j:j,x0:i*CH,z0:j*CH,cel:new Array(NC*NC),pronto:false,alto:-1e9,meshes:null,mi:0,ii:0,ti:0}; riq.set(chiave(i,j),r); coda.push(r); return r; }
  function cella(r,x,z){ var a=Math.floor((x-r.x0)/C), b=Math.floor((z-r.z0)/C); if(a<0||b<0||a>=NC||b>=NC) return null; var k=b*NC+a; return r.cel[k]||(r.cel[k]={w:[],c:[]}); }
  function muro(r,x,z,y0,y1){ var c=cella(r,x,z); if(!c) return; var w=c.w; for(var k=0;k<w.length;k+=2) if(w[k]<=y0+.01 && w[k+1]>=y1-.01) return; w.push(y0,y1); if(y1>r.alto) r.alto=y1; }
  function piano(r,x,z,y){ var c=cella(r,x,z); if(!c) return; var cc=c.c; for(var k=0;k<cc.length;k++) if(Math.abs(cc[k]-y)<.03) return; cc.push(y); if(y>r.alto) r.alto=y; }
  function triangolo(r,ax,ay,az,bx,by,bz,cx,cy,cz){
    var mx0=Math.min(ax,bx,cx), mx1=Math.max(ax,bx,cx), mz0=Math.min(az,bz,cz), mz1=Math.max(az,bz,cz);
    if(mx1<r.x0-MARG || mx0>r.x0+CH+MARG || mz1<r.z0-MARG || mz0>r.z0+CH+MARG) return;
    var ux=bx-ax, uy=by-ay, uz=bz-az, vx=cx-ax, vy=cy-ay, vz=cz-az, nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, L=Math.sqrt(nx*nx+ny*ny+nz*nz);
    if(L<1e-7) return;      // istanze a scala zero (ciò che in quell'anno non c'è) e facce degeneri
    var y0=Math.min(ay,by,cy), y1=Math.max(ay,by,cy), s;
    if(Math.abs(ny)<.6*L){      // un muro: la sua traccia in pianta è il lato più lungo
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
    var g=RM.hSuolo((ax+bx+cx)/3,(az+bz+cz)/3); if(y1<g+PIANO_MIN) return;      // pavimenti e lastricati a terra: l'occhio sta comunque 1,5 m sopra il suolo
    var i0=Math.max(0,Math.floor((mx0-r.x0)/C)), i1=Math.min(NC-1,Math.floor((mx1-r.x0)/C)), j0=Math.max(0,Math.floor((mz0-r.z0)/C)), j1=Math.min(NC-1,Math.floor((mz1-r.z0)/C));
    var den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz); if(Math.abs(den)<1e-9) return;
    for(var j=j0;j<=j1;j++) for(var i=i0;i<=i1;i++){ var x=r.x0+(i+.5)*C, z=r.z0+(j+.5)*C, l1=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den, l2=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den, l3=1-l1-l2;
      if(l1<-.02||l2<-.02||l3<-.02) continue; piano(r,x,z,l1*ay+l2*by+l3*cy); }
    piano(r,ax,az,ay); piano(r,bx,bz,by); piano(r,cx,cz,cy);
  }
  var M4=new THREE.Matrix4(), MI=new THREE.Matrix4(), SF=new THREE.Sphere(), BX=new THREE.Box3();
  function maglie(){ var l=[]; RM.scene.children.forEach(function(o){ var u=o.userData||{}, g=u.gruppo; if((g!=='monumenti'&&g!=='citta') || u.copiaDi || !o.isMesh || !o.visible) return;
    if(o.material && (o.material.transparent || o.material.visible===false)) return; if(!o.geometry || !o.geometry.attributes.position) return; l.push(o); }); return l; }
  function geoTri(r,o,m,t0,fine){      // i triangoli della geometria di o con la matrice m, da t0; si ferma a fine (tempo); restituisce dove è arrivato, o -1
    var g=o.geometry, p=g.attributes.position.array, ix=g.index?g.index.array:null, nT=ix?ix.length/3:g.attributes.position.count/3, e=m.elements, t, a, b, c;
    for(t=t0;t<nT;t++){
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
    r.pronto=true; r.meshes=null; conta.riquadri++; return true; }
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
    if(RM.cameraLibera || !mano || RM.senzaGiro || (RM.spaccato && RM.spaccato.aperto && RM.spaccato.aperto())){ ha=false; if(nearMio){ nearMio=false; pianoVicino(NEAR0); } return; }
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
  RM.frame.push(function(){ if(coda.length && mano){ var cp=RM.camera.position; if(cp.y-RM.hRapida(cp.x,cp.z)>85) lascia(); else lavora(urgente?(TOCCO?6:8):FETTA); } urgente=false; });      // fette di 6-8 millesimi solo finché l'occhio è basso dove la pianta manca (pochi fotogrammi)
  RM.moduli.push(function(anno){ if(anno!==annoR){ annoR=anno; riq.clear(); ultimo=null; coda.length=0; ha=false; chiesto=null; } });      // ogni anno ha le sue case e i suoi monumenti: la pianta si rifà quando serve
  RM.vincoloCamera={ urta:urta, attraversa:attraversa, conta:conta, mano:function(s){ mano=s!==false; ha=false; },
    tutto:function(x,z,rag){ chiedi(x,z,rag); var t0=performance.now(); while(coda.length) lavora(1e6); return performance.now()-t0; },
    muovi:function(a,b){ var A=a.clone(); if(A.y<suolo(A.x,A.z)) A.y=suolo(A.x,A.z); muovi(A,b); return A; }, suolo:suolo, riquadri:riq };
})();
