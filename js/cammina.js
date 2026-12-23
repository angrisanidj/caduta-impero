/* «A piedi» (22 dicembre 2026; l'utente: «A valle dovresti fare in modo che io possa scendere a livello terra sulla mappa senza però "penetrare" negli edifici»).
   Un modo della scena: la camera scende dal punto che si guarda al punto di strada libero più vicino (via, vicolo, piazza), a 1,7 m dal suolo, e si cammina.
   Non si entra negli edifici: gli urti vengono dalla pianta di js/camera.js (celle di 50 cm: fasce di quota dei muri, piani; quando si va a piedi la pianta tiene anche
   i piani bassi, gradini e podi, e le maglie di js/mura.js: mura, porte, ponti, acquedotti, tombe). Il corpo è un cerchio di 45 cm; il piede segue il piano più alto che sta
   fino a 50 cm sopra il piede di adesso (gradini, podi bassi); un muro che incrocia la fascia fra 50 cm e 1,9 m sopra il piede ferma; si scivola lungo i muri.
   Nessun raggio contro la città, nessun programma grafico nuovo: solo la pianta (celle) e l'orbita di three.js tenuta ferma (OrbitControls spento, il punto guardato 17 unità avanti,
   più lontano della distanza minima di js/base.js, così nulla la rimette indietro). Fuori da qui il modo non lascia traccia: a ogni uscita (bottone, Esc, una scena, «Prima e dopo»,
   la vista d'insieme) la camera, il campo visivo e i limiti dei controlli tornano com'erano. Limiti detti in pagina: i muri crollati solo nello shader (RM.matRovina) fermano ancora. */
(function(){
'use strict';
var RM=window.RM; if(!RM || RM.guasto || !RM.vincoloCamera || !RM.vincoloCamera.piedi || !RM.camera || !RM.controlli || !RM.renderer) return;
var PV=RM.vincoloCamera.piedi, cam=RM.camera, ctl=RM.controlli, tela=RM.renderer.domElement, B=document.body, PI=Math.PI;
var OCCHIO=.17, RAG=.045, PASSO=.09, ACQUA_MIN=-.42, NEAR=.035, FOV_P=60, SUB=.02, DT=17.2, V_CAM=.4, V_CORRI=1.2, V_LEV=.6, SU=60*PI/180, GIU=50*PI/180;
var MENO=!!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]moto=1/.test(location.search));
var S={fase:null, x:0, z:0, y:0, yv:0, yaw:0, pitch:0, vx:0, vz:0, meta:null, volo:null, rotella:0, joy:{x:0,y:0}, tasti:{}, salvato:null, entrata:null, anno:null, tAnno:0, ferma:0, fine:0};
var io=false, ultimaScheda=0, schede=0;      // io: le chiamate nostre a RM.vola; ultimaScheda: l'ora dell'ultima scheda aperta da un clic (il clic sul monumento non fa camminare)
var $=function(id){ return document.getElementById(id); };
var misure={fotogrammi:0, ms:0, max:0, entrate:0, salite:0, urti:0, attese:0};
/* ---- la camera di prima, per rimetterla ---- */
var FOV0=cam.fov, NEAR0=cam.near;
/* ---- la strada: vie (RM.campoStrade), piazze e vicoli ---- */
var GV=null;
function griglieVicoli(){ GV={}; (RM.vicoliLinee||[]).forEach(function(v,i){ for(var k=0;k<v.n;k++){ var c=Math.floor(v.p[k*4]/4)+','+Math.floor(v.p[k*4+1]/4); (GV[c]||(GV[c]=[])).push(i*1e4+k); } }); }
function vicolo(x,z){ if(!GV) griglieVicoli(); var VL=RM.vicoliLinee||[], c0=Math.floor(x/4), c1=Math.floor(z/4), a, b, L, q, v, k;
  for(a=-1;a<=1;a++) for(b=-1;b<=1;b++){ L=GV[(c0+a)+','+(c1+b)]; if(!L) continue;
    for(q=0;q<L.length;q++){ v=VL[Math.floor(L[q]/1e4)]; k=L[q]%1e4; if(Math.hypot(v.p[k*4]-x,v.p[k*4+1]-z)<v.p[k*4+3]+.05) return true; } } return false; }
function sullaVia(x,z){ if(RM.campoStrade && RM.campoStrade(x,z).e<.01) return true; if(RM.piazze && RM.piazze.dentro && RM.piazze.dentro(x,z)) return true; return vicolo(x,z); }
/* ---- gli urti ---- */
var RN=[], k0; for(k0=0;k0<16;k0++) RN.push(Math.cos(k0*PI/8)*RAG, Math.sin(k0*PI/8)*RAG);
var cx=0, cz=0, pf=0, PO={x:0,z:0};      // cx, cz, pf: dove si può andare, e la quota del piede lì
function libera(x,z,piede){      // true: il corpo sta libero (muri esatti di js/camera.js e piani sopra la testa); false: no; null: la pianta di qui non è pronta
  var st=PV.spingi(x,z,piede,PO); if(st===2) return null; if(st!==0) return false; st=PV.piani(x,z,piede); if(st===2) return null; return st===0; }
function murati(x,z,piede){ var l=libera(x,z,piede); return l===true?0:(l===null?99:1); }      // per le prove
function piedeIn(x,z,rif){ var g=RM.hSuolo(x,z), p=PV.pavimento(x,z,rif), q=RM.quotaStrada?RM.quotaStrada(x,z):null; if(q!=null && q>g && q<=Math.max(rif,g)+PASSO) g=q; return p>g?p:g; }      // 23 dicembre 2026, sera: sul lastricato delle vie si cammina sopra, non sul suolo sotto
function prova(nx,nz){      // 0 si può (cx, cz, pf), 1 urto, 2 la pianta di là non è pronta
  var x=nx, z=nz, f, r, i, q;      // il corpo che entra in un muro viene spinto fuori, lungo il muro (si scivola); la quota del piede si rifà a ogni spinta
  for(i=0;i<3;i++){
    if(!PV.pronto(x,z)) return 2;
    f=piedeIn(x,z,S.y);
    if(f>S.y+PASSO+.002) return 1;      // un salto troppo alto (un muro basso della pianta, un dirupo)
    if(f<ACQUA_MIN) return 1;      // il Tevere, senza un ponte sotto i piedi
    r=PV.spingi(x,z,f>S.y?f:S.y,PO); if(r===2) return 2;      // scendendo (un ponte che finisce in una rampa) i muri si contano dalla quota di partenza: la faccia fra i due livelli sta sotto il piede (r15)
     if(r===3) return 1; if(r===0) break; x=PO.x; z=PO.z; }
  if(i===3) return 1;
  if(f<S.y-.003){ for(i=0;i<3;i++){ r=PV.spingi(x,z,f,PO); if(r===2) return 2; if(r===3) return 1; if(r===0) break; x=PO.x; z=PO.z; if(!PV.pronto(x,z)) return 2; f=piedeIn(x,z,S.y); if(f>S.y+PASSO+.002||f<ACQUA_MIN) return 1; } if(i===3) return 1; }      // scendendo, atterrati i muri si contano di nuovo dalla quota nuova: dopo un salto il corpo non resta dentro la faccia che ha appena scavalcato (r15, avversario)
  q=PV.piani(x,z,f); if(q===2) return 2; if(q && PV.piani(S.x,S.z,S.y)!==1) return 1;      // chi si trova già sotto un piano basso può sempre uscirne
  cx=x; cz=z; pf=f; return 0; }
function accetta(){ S.x=cx; S.z=cz; S.y=pf; }
function avanza(sx,sz){
  var r=prova(S.x+sx,S.z+sz); if(r===0){ accetta(); return true; } if(r===2){ misure.attese++; return false; }
  if(Math.abs(sx)>1e-6){ r=prova(S.x+sx,S.z); if(r===0){ accetta(); return true; } }
  if(Math.abs(sz)>1e-6){ r=prova(S.x,S.z+sz); if(r===0){ accetta(); return true; } }
  misure.urti++; return false; }
function muovi(dx,dz){ var L=Math.hypot(dx,dz); if(L<1e-9) return true; var n=Math.min(40,Math.ceil(L/SUB)), i; dx/=n; dz/=n;
  for(i=0;i<n;i++) if(!avanza(dx,dz)) return i>0; return true; }
/* ---- un posto libero: fuori dai muri, non nel fiume, non dentro una casa; con la strada se si chiede ---- */
function muriIntorno(x,z,piede,passo,n){      // in quante delle otto direzioni c'è un muro entro passo*n (a passi di passo)
  var d, k, c, s, m=0;
  for(d=0;d<8;d++){ c=Math.cos(d*PI/4); s=Math.sin(d*PI/4); for(k=1;k<=n;k++){ if(PV.parete(x+c*k*passo,z+s*k*passo,piede)===1){ m++; break; } } }
  return m; }
function interno(x,z,piede){      // un tetto sopra la testa (fino a 35 m: una cupola) e un muro entro 25 m in almeno cinque direzioni su otto: si è dentro un edificio chiuso
  if(!PV.soffitto(x,z,piede,3.5)) return false; return muriIntorno(x,z,piede,.05,50)>=5; }
/* ---- gli ingombri dei monumenti: dentro uno di essi (arena, cortile, terme) si atterra solo su una via e non in un recinto ---- */
var OB=null, vB=new THREE.Vector3();
function ingombri(){ OB=[]; (RM.MONUMENTI||[]).forEach(function(o){ var g=o.g; if(!g || !g.geometry || !g.visible || !(o.presenza>.5)) return; if(!g.geometry.boundingBox) g.geometry.computeBoundingBox(); g.updateMatrixWorld(true);
  OB.push({b:g.geometry.boundingBox, I:new THREE.Matrix4().copy(g.matrixWorld).invert()}); }); }
function dentroIngombro(x,z){ if(!OB) ingombri(); var i, q; for(i=0;i<OB.length;i++){ q=OB[i]; vB.set(x,q.b.min.y+.01,z).applyMatrix4(q.I); if(vB.x>q.b.min.x && vB.x<q.b.max.x && vB.z>q.b.min.z && vB.z<q.b.max.z) return true; } return false; }
function valido(x,z,strada){ if(!PV.pronto(x,z)) return null; var f=piedeIn(x,z,RM.hSuolo(x,z)); if(f<ACQUA_MIN) return null;
  if(strada && !sullaVia(x,z)) return null; if(libera(x,z,f)!==true) return null; if(interno(x,z,f)) return null; return f; }
function cercaLibero(x0,z0,R,strada){      // in cerchi sempre più larghi attorno a x0,z0; restituisce {x,z,y} o null (usata dalle prove)
  var r, n, k, a, x, z, f, passo=.1;
  for(r=0;r<=R;r+=passo){ n=r===0?1:Math.max(6,Math.ceil(2*PI*r/.2)); for(k=0;k<n;k++){ a=k*2*PI/n; x=x0+r*Math.cos(a); z=z0+r*Math.sin(a); f=valido(x,z,strada); if(f!==null) return {x:x,z:z,y:f}; } }
  return null; }
var PEN_STRADA=.8, PEN_INGOMBRO=1.5;      // 8 m in più per chi non sta su una via; 15 m in più per una via dentro l'ingombro di un monumento
function avviaRicerca(x0,z0,R,rilassa){ return {x0:x0,z0:z0,R:R,rilassa:rilassa,r:0,k:0,best:null,costo:1e9}; }
function lavoraRicerca(q,ms){      // il posto migliore entro R: il più vicino, con una piccola preferenza per le vie; dentro l'ingombro di un monumento solo vie e non recinti (rilassa: anche altro). A fette di ms millesimi (r15): true quando ha finito, il risultato in q.best
  var t0=performance.now(), r, n, a, x, z, f, via, dentro, c, ok, cnt=0;
  while(q.r<=q.R && q.r<=q.costo){ r=q.r; n=r===0?1:Math.max(6,Math.ceil(2*PI*r/.2));
    while(q.k<n){ a=q.k*2*PI/n; x=q.x0+r*Math.cos(a); z=q.z0+r*Math.sin(a); q.k++;
      f=valido(x,z,false); if(f!==null){ via=sullaVia(x,z); dentro=dentroIngombro(x,z); c=r+(via?0:PEN_STRADA)+muriIntorno(x,z,f,.05,40)*.2; ok=true;      // chi ha un muro a meno di 2 m in più direzioni costa di più: si atterra in uno spazio aperto, non con la faccia contro un muro
        if(dentro){ if(!q.rilassa && (!via || muriIntorno(x,z,f,.1,60)>=7)) ok=false; c+=PEN_INGOMBRO; }
        if(ok && c<q.costo){ q.costo=c; q.best={x:x,z:z,y:f}; } }
      if(((++cnt)&3)===0 && performance.now()-t0>ms) return false; }
    q.r+=.1; q.k=0; }
  return true; }
function cercaPosto(x0,z0,R,rilassa){ var q=avviaRicerca(x0,z0,R,rilassa); lavoraRicerca(q,1e9); return q.best; }
function prontaIntorno(x,z,R){ return PV.pronto(x-R,z-R) && PV.pronto(x+R,z-R) && PV.pronto(x-R,z+R) && PV.pronto(x+R,z+R) && PV.pronto(x,z); }
/* ---- l'interfaccia ---- */
var btn=$('btnPiedi'), riq=document.querySelector('.riquadro.roma'), torna=null, aiuto=null, lev=null, levPunto=null, aiutoT=0;
function crea(tag,cl,testo,padre){ var e=document.createElement(tag); if(cl) e.className=cl; if(testo) e.textContent=testo; if(padre) padre.appendChild(e); return e; }
if(riq){
  torna=crea('button','piedi-torna','Torna in alto',riq); torna.type='button'; torna.id='piediTorna'; torna.hidden=true; torna.setAttribute('aria-label','Torna in alto: esci dal modo a piedi');
  aiuto=crea('p','piedi-aiuto','',riq); aiuto.id='piediAiuto'; aiuto.hidden=true; aiuto.setAttribute('role','status');
  lev=crea('div','levetta','',riq); lev.id='levetta'; lev.hidden=true; lev.setAttribute('aria-label','Levetta per camminare'); levPunto=crea('i','','',lev);
}
function dici(t,quanto){ if(!aiuto) return; aiuto.textContent=t; aiuto.hidden=!t; aiuto.classList.remove('via'); clearTimeout(aiutoT); if(quanto) aiutoT=setTimeout(function(){ aiuto.classList.add('via'); setTimeout(function(){ if(aiuto.classList.contains('via')) aiuto.hidden=true; },900); },quanto); }
function aiutoTesto(){ return (B.classList.contains('tocco')?'Un dito per guardare, la levetta per camminare. Tocca il suolo per andare lì.':'Trascina per guardare. W A S D o le frecce per camminare, Maiusc per correre. Clic sul suolo per andare lì. Esc per salire.')+' Versione beta: qualche punto è ancora da sistemare.'; }
/* ---- il volo d'entrata e il piano vicino ---- */
var lerp=function(a,b,t){ return a+(b-a)*t; }, dolce=function(t){ return t*t*(3-2*t); };
function fovP(){ var a=cam.aspect||1.6; return a<.9?Math.min(80,60+(0.9-a)*70):FOV_P; }      // in verticale (telefono) il campo orizzontale scenderebbe a 33 gradi: si allarga la veduta fino a circa 75 gradi in verticale
function nearVolo(t){ cam.near=Math.exp(lerp(Math.log(NEAR0),Math.log(NEAR),t)); }
function metti(){      // la camera dal piede, dal giro e dall'inclinazione
  var ey=S.yv+OCCHIO, cp=Math.cos(S.pitch); cam.position.set(S.x,ey,S.z);
  ctl.target.set(S.x+Math.sin(S.yaw)*cp*DT, ey+Math.sin(S.pitch)*DT, S.z+Math.cos(S.yaw)*cp*DT); }
function fermaVolo(){ tela.dispatchEvent(new Event('pointerdown')); window.dispatchEvent(new Event('pointerup')); }      // il volo di js/base.js si ferma al «pointerdown» sulla scena (come in js/prova-qualita.js)
function salva(){ S.salvato={abilitato:ctl.enabled, minD:ctl.minDistance, maxPol:ctl.maxPolarAngle, minPol:ctl.minPolarAngle, rot:ctl.autoRotate, senza:RM.senzaGiro, damp:ctl.enableDamping}; }
function configura(){ ctl.enabled=false; ctl.minDistance=.4; ctl.maxPolarAngle=PI*.99; ctl.autoRotate=false; RM.senzaGiro=true; ctl.enableDamping=false; }
function ripristina(){ var s=S.salvato; if(!s) return; ctl.enabled=s.abilitato; ctl.maxPolarAngle=s.maxPol; ctl.minPolarAngle=s.minPol; ctl.enableDamping=s.damp; ctl.autoRotate=false;
  ctl.minDistance=Math.min(s.minD,Math.max(.4,cam.position.distanceTo(ctl.target)*.85)); RM.senzaGiro=s.senza; S.salvato=null; cam.fov=FOV0; cam.near=NEAR0; cam.updateProjectionMatrix(); }
function legge(x0,z0){ var dx=ctl.target.x-cam.position.x, dz=ctl.target.z-cam.position.z; return Math.hypot(dx,dz)>1e-3?Math.atan2(dx,dz):S.yaw; }
/* ---- entrare ---- */
function entra(opz){
  opz=opz||{}; if(S.fase==='esce'){ S.fase=null; ripristina(); } if(S.fase) return false;
  var con=$('confronto'); if(con && !con.hidden && $('btnConfronto')) $('btnConfronto').click();
  if(RM.toccoApre && RM.toccoApre()) { setTimeout(function(){ entra(opz); },250); return true; }      // sui telefoni la scena si apre a tutto schermo prima
  var x0=opz.x!=null?opz.x:ctl.target.x, z0=opz.z!=null?opz.z:ctl.target.z;
  S.yaw=opz.yaw!=null?opz.yaw:legge(); S.pitch=opz.pitch!=null?opz.pitch:-.08; S.vx=S.vz=0; S.meta=null; S.rotella=0; S.joy.x=S.joy.y=0; S.tasti={};
  OB=null; S.largo=false; S.rc=null; S.rilassa=false; S.cerca=null; salva(); configura(); fermaVolo(); RM.cameraPiedi=true; PV.attiva(true);
  S.entrata={x:x0,z:z0,esatto:!!opz.esatto,da:performance.now()}; S.fase='prepara'; PV.chiedi(x0,z0,8);
  B.classList.add('a-piedi'); if(btn){ btn.setAttribute('aria-pressed','true'); btn.title='Torna in alto'; } if(torna) torna.hidden=false; if(lev) lev.hidden=!B.classList.contains('tocco');
  dici('Preparo le strade…',0); misure.entrate++; return true; }
function liberaDa(x,z,piede,ang,max){ var k, c=Math.sin(ang), s=Math.cos(ang); for(k=1;k*.1<=max;k++) if(PV.parete(x+c*k*.1,z+s*k*.1,piede)===1) return k*.1; return max; }
function sguardoLibero(p){      // se davanti, entro 3,5 m, c'è un muro, lo sguardo si gira verso la direzione più libera (la più vicina a quella di prima)
  if(liberaDa(p.x,p.z,p.y,S.yaw,.35)>=.35) return; var best=-1, by=S.yaw, k, a, d, sc;
  for(k=0;k<16;k++){ a=S.yaw+k*PI/8; d=liberaDa(p.x,p.z,p.y,a,3); sc=d-Math.min(k,16-k)*.02; if(sc>best){ best=sc; by=a; } }
  S.yaw=by; }
function parti(p){      // la pianta è pronta: il volo verso il punto trovato
  if(!S.entrata.esatto) sguardoLibero(p);
  var p0=cam.position.clone(), t0=ctl.target.clone();
  S.x=p.x; S.z=p.z; S.y=p.y; S.yv=p.y; metti();
  var x1=cam.position.x, y1=cam.position.y, z1=cam.position.z, tx=ctl.target.x, ty=ctl.target.y, tz=ctl.target.z;
  if(MENO || S.entrata.esatto){ S.fase='piedi'; cam.fov=fovP(); cam.near=NEAR; cam.updateProjectionMatrix(); dici(aiutoTesto(),8000); return; }
  cam.position.copy(p0); ctl.target.copy(t0);
  S.volo={t:0,dur:1.5,p0:p0,t0:t0,p1:[x1,y1,z1],t1:[tx,ty,tz],fov0:FOV0};
  S.fase='volo'; dici('',0); }
/* ---- uscire ---- */
function esci(opz){
  opz=opz||{}; if(!S.fase) return; var f=S.fase, x=S.x, z=S.z;
  S.tasti={}; S.joy.x=S.joy.y=0; S.meta=null; S.vx=S.vz=0; S.rc=null; S.cerca=null; if(torna) torna.hidden=true; if(lev) lev.hidden=true; dici('',0);
  B.classList.remove('a-piedi'); if(btn){ btn.setAttribute('aria-pressed','false'); btn.title='Scendi a piedi nella città: versione beta, in prova'; }
  RM.cameraPiedi=false; PV.attiva(false); etichetteRipristina();
  if(f==='prepara'){ S.fase=null; ripristina(); return; }
  S.fase='esce'; S.fine=performance.now(); S.volo=null;
  if(opz.vola!==false){ io=true; try{ if(RM.vola) RM.vola(x,z,30); } finally { io=false; } } }
RM.piedi={ suolo:function(cx,cy){ return suoloCliccato(cx,cy); }, attivo:function(){ return !!S.fase; }, camminando:function(){ return S.fase==='piedi'; }, entra:entra, esci:esci, stato:S, misure:misure,
  prova:{ muovi:function(dx,dz){ return muovi(dx,dz); }, poni:function(x,z){ S.x=x; S.z=z; S.y=piedeIn(x,z,RM.hSuolo(x,z)); S.yv=S.y; metti(); }, libero:cercaLibero, valido:valido, murati:murati, sullaVia:sullaVia, interno:interno, pronta:prontaIntorno, piedeIn:piedeIn } };
/* ---- i comandi: tastiera, trascinamento, rotella, levetta, tocco sul suolo ---- */
var TASTI={w:'su',ArrowUp:'su',s:'giu',ArrowDown:'giu',a:'sx',ArrowLeft:'sx',d:'dx',ArrowRight:'dx',q:'gsx',e:'gdx'};
function tastiera(ev){ if(S.fase!=='piedi') return false; if(ev.ctrlKey||ev.metaKey||ev.altKey) return false;
  var t=ev.target, tag=t&&t.tagName; if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(t&&t.isContentEditable)) return false;
  if(t&&t.closest&&t.closest('.tempo,.scheda,#strumenti,.confronto,[role=dialog]')) return false;      // la linea del tempo tiene le sue frecce
  if(!B.classList.contains('roma-grande') && !(t===tela || (riq&&t&&riq.contains(t)))) return false;      // fuori dallo schermo intero solo con la scena in primo piano
  return true; }
window.addEventListener('keydown',function(ev){
  if(ev.key==='Escape' && (S.fase==='prepara' || S.fase==='volo' || S.fase==='piedi')){ ev.stopImmediatePropagation(); ev.preventDefault(); esci(); return; }
  if(!tastiera(ev)) return; var k=TASTI[ev.key]||TASTI[(ev.key||'').toLowerCase()]; if(ev.key==='Shift'){ S.tasti.corri=true; return; }
  if(!k) return; S.tasti[k]=true; S.meta=null; ev.preventDefault(); ev.stopImmediatePropagation(); },true);      // le frecce che camminano non arrivano alla linea del tempo (js/pagina.js)
window.addEventListener('keyup',function(ev){ if(ev.key==='Shift'){ S.tasti.corri=false; return; } var k=TASTI[ev.key]||TASTI[(ev.key||'').toLowerCase()]; if(k){ S.tasti[k]=false; if(S.fase==='piedi' && tastiera(ev)) ev.stopImmediatePropagation(); } },true);
window.addEventListener('blur',function(){ S.tasti={}; });
var dragId=null, dragX=0, dragY=0, dragT=0, dragMosso=false, dnX=0, dnY=0, dnT=-1e9;      // dn*: dove e quando è cominciato l'ultimo tocco (r15: la scheda si apre dopo il rilascio, quando dragId è già nullo)
tela.addEventListener('pointerdown',function(ev){ if(S.fase!=='piedi' || dragId!==null) return; if(ev.pointerType==='mouse' && ev.button!==0) return;
  dragId=ev.pointerId; dragX=ev.clientX; dragY=ev.clientY; dragT=performance.now(); dragMosso=false; dnX=dragX; dnY=dragY; dnT=dragT; try{ tela.setPointerCapture(ev.pointerId); }catch(e){} tela.tabIndex=0; try{ tela.focus({preventScroll:true}); }catch(e){} });
tela.addEventListener('pointermove',function(ev){ if(ev.pointerId!==dragId || S.fase!=='piedi') return; var dx=ev.clientX-dragX, dy=ev.clientY-dragY;
  if(!dragMosso && Math.hypot(dx,dy)<6) return; dragMosso=true;
  var h=tela.clientHeight||700, w=tela.clientWidth||1000, kk=2*Math.atan(Math.tan(cam.fov*PI/360))/h;      // un pixel vale quanto il campo visivo diviso l'altezza: la scena segue il dito
  S.yaw+=dx*kk; S.pitch=Math.max(-GIU,Math.min(SU,S.pitch+dy*kk)); dragX=ev.clientX; dragY=ev.clientY; });
function fineDrag(ev){ if(ev.pointerId!==dragId) return; var mosso=dragMosso, dt=performance.now()-dragT; dragId=null; try{ tela.releasePointerCapture(ev.pointerId); }catch(e){}
  if(mosso || dt>500 || ev.type==='pointercancel' || S.fase!=='piedi') return;
  if(performance.now()-ultimaScheda<150) return;      // il clic ha aperto la scheda di un monumento (js/monumenti.js)
  vaiA(ev.clientX,ev.clientY); }
tela.addEventListener('pointerup',fineDrag); tela.addEventListener('pointercancel',fineDrag);
var V3=new THREE.Vector3(), V4=new THREE.Vector3();
function vaiA(cx,cy){      // il raggio dello schermo contro il suolo (la sua quota, RM.hSuolo): ci si cammina; se il clic cade su un pavimento o un podio, si va lì (r15)
  var sc=suoloCliccato(cx,cy); if(sc){ S.meta={x:sc.x,z:sc.z,t:performance.now(),d0:Math.hypot(sc.x-S.x,sc.z-S.z),f:0}; return; }
  var r=tela.getBoundingClientRect(), nx=(cx-r.left)/r.width*2-1, ny=-((cy-r.top)/r.height*2-1); cam.updateMatrixWorld();
  V3.set(nx,ny,.5).unproject(cam); V3.sub(cam.position).normalize(); if(V3.y>-.01) return;
  var t=.02, x, y, z, i; for(i=0;i<400;i++){ x=cam.position.x+V3.x*t; y=cam.position.y+V3.y*t; z=cam.position.z+V3.z*t; if(y<RM.hSuolo(x,z)) break; t+=Math.max(.02,t*.03); if(t>60) return; }
  if(i>=400) return; S.meta={x:x,z:z,t:performance.now(),d0:Math.hypot(x-S.x,z-S.z),f:0}; }
tela.addEventListener('wheel',function(ev){ if(S.fase!=='piedi') return; ev.preventDefault(); S.rotella+=-ev.deltaY*(ev.deltaMode===1?.03:.0035); S.meta=null; },{passive:false});
if(lev){ var levId=null, LR=44;
  lev.addEventListener('pointerdown',function(ev){ if(levId!==null) return; levId=ev.pointerId; try{ lev.setPointerCapture(ev.pointerId); }catch(e){} S.meta=null; leva(ev); ev.preventDefault(); });
  lev.addEventListener('pointermove',function(ev){ if(ev.pointerId===levId) leva(ev); });
  var levFine=function(ev){ if(ev.pointerId!==levId) return; levId=null; S.joy.x=S.joy.y=0; levPunto.style.transform='translate(-50%,-50%)'; };
  lev.addEventListener('pointerup',levFine); lev.addEventListener('pointercancel',levFine);
  var leva=function(ev){ var r=lev.getBoundingClientRect(), dx=ev.clientX-(r.left+r.width/2), dy=ev.clientY-(r.top+r.height/2), l=Math.hypot(dx,dy), m=Math.min(1,l/LR); if(l>0){ dx/=l; dy/=l; }
    S.joy.x=dx*m; S.joy.y=dy*m; levPunto.style.transform='translate(calc(-50% + '+(dx*m*LR).toFixed(1)+'px),calc(-50% + '+(dy*m*LR).toFixed(1)+'px))'; }; }
if(torna) torna.addEventListener('click',function(){ esci(); });
if(btn) btn.addEventListener('click',function(){ if(S.fase) esci(); else entra(); });
/* ---- entrare avvicinandosi ancora, già al minimo: la rotella, il bottone +, due dita ---- */
function alMinimo(){ return !S.fase && cam.position.distanceTo(ctl.target)<=ctl.minDistance*1.06+.01 && cam.position.y-RM.hSuolo(cam.position.x,cam.position.z)<60; }
var rotAcc=0, rotT=0;
tela.addEventListener('wheel',function(ev){ if(S.fase || ev.deltaY>=0 || !alMinimo()){ rotAcc=0; return; } var t=performance.now(); if(t-rotT>1200) rotAcc=0; rotT=t; rotAcc+=-ev.deltaY*(ev.deltaMode===1?33:1); if(rotAcc>=300){ rotAcc=0; entra(); } },{passive:true});
var dita={}, spread0=0;
tela.addEventListener('pointerdown',function(ev){ if(ev.pointerType==='touch') dita[ev.pointerId]=[ev.clientX,ev.clientY]; spread0=0; });
tela.addEventListener('pointermove',function(ev){ if(S.fase || !dita[ev.pointerId]) return; dita[ev.pointerId]=[ev.clientX,ev.clientY]; var ks=Object.keys(dita); if(ks.length!==2) return;
  var a=dita[ks[0]], b=dita[ks[1]], d=Math.hypot(a[0]-b[0],a[1]-b[1]); if(!spread0) spread0=d; if(d-spread0>110 && alMinimo()){ spread0=0; entra(); } });
function levaDito(ev){ delete dita[ev.pointerId]; spread0=0; } tela.addEventListener('pointerup',levaDito); tela.addEventListener('pointercancel',levaDito);
/* ---- chi muove la camera da fuori: si esce dal modo (la regia di una tappa, cambiando anno, non deve spostarci) ---- */
function intercetta(nome){ var o=RM[nome]; if(typeof o!=='function') return; RM[nome]=function(){
  if(S.fase && !io){ if(RM.inTappa) return; esci({vola:false}); }      // inTappa: la regia del cambio di tappa (js/pagina.js) non ci sposta; tutto il resto sì
  return o.apply(this,arguments); }; }
['vola','volaA','segui','vistaInsieme'].forEach(intercetta);
(function(){ var z0=RM.zoom; if(typeof z0!=='function') return; RM.zoom=function(f){ if(S.fase) return; if(f<1 && alMinimo()){ entra(); return; } return z0.apply(this,arguments); }; })();
var RG=new THREE.Raycaster(), P2=new THREE.Vector2(), NV=new THREE.Vector3();
function suoloCliccato(cx,cy){      // il raggio dello schermo contro i monumenti: se colpisce una faccia che guarda in su (ny > 0,7) a una quota che si raggiunge camminando (fino a 4,5 m sopra il piede, 6 m sotto, o a meno di 2,5 m dal suolo) il punto colpito; altrimenti null (un muro, un tetto alto: si apre la scheda)
  var r=tela.getBoundingClientRect(), bers=[]; P2.set((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height*2-1)); cam.updateMatrixWorld(); RG.setFromCamera(P2,cam);
  (RM.MONUMENTI||[]).forEach(function(o){ if(o.g && o.g.visible && o.presenza>.5 && o.nome) bers.push(o.g); }); (RM.cliccabili||[]).forEach(function(c){ if(c.maglia && c.maglia.visible && bers.indexOf(c.maglia)<0) bers.push(c.maglia); });
  RM.scene.children.forEach(function(o){ var u=o.userData||{}; if((u.gruppo==='monumenti'||u.gruppo==='citta') && !u.copiaDi && o.isMesh && o.visible && bers.indexOf(o)<0 && o.material && !o.material.transparent && o.material.visible!==false) bers.push(o); });      // anche le maglie senza nome (piazze, pavimenti, case): il raggio si ferma sul primo piano che incontra davvero (r15)
  var h=RG.intersectObjects(bers,false); if(!h.length || !h[0].face) return null; var q=h[0]; NV.copy(q.face.normal).transformDirection(q.object.matrixWorld); if(NV.dot(RG.ray.direction)>0) NV.negate(); if(NV.y<=.7) return null;
  var dy=q.point.y-S.y, g=q.point.y-RM.hSuolo(q.point.x,q.point.z); if(g<.25 || (dy<=.45 && dy>=-.6)) return {x:q.point.x,z:q.point.z,y:q.point.y}; return null; }
function clicSulSuolo(){      // il clic che sta finendo cade su un piano quasi orizzontale che si raggiunge a piedi (la piazza del Foro, il pavimento di una basilica, un gradino)? Allora si cammina e la scheda non si apre (r15: prima solo entro 2,5 m dal suolo)
  if(dragMosso || performance.now()-dnT>900) return false; return !!suoloCliccato(dnX,dnY); }
(function(){ var a0=RM.apriScheda; if(typeof a0!=='function') return; RM.apriScheda=function(id){
    if(S.fase==='piedi' && clicSulSuolo()) return;      // il suolo di un monumento non è il monumento: a piedi ci si cammina (22 dicembre 2026, giro r11)
    ultimaScheda=performance.now();      // a piedi la scheda si apre e la camera resta dov'è
    if(S.fase==='piedi'){ var v=RM.vola; io=true; RM.vola=function(){}; try{ return a0.apply(this,arguments); } finally { RM.vola=v; io=false; } }
    return a0.apply(this,arguments); }; })();
/* ---- l'anno cambia: si resta lì; se là è nato un edificio ci si sposta al punto libero più vicino ---- */
RM.moduli.push(function(anno){ if(anno!==S.anno){ OB=null; S.anno=anno; S.tAnno=performance.now(); S.ricalcola=true; S.kc=-1; } });
/* ---- le etichette: solo quelle vicine (entro 80 m), non coperte da un muro, al più sei ---- */
var etTocche=[];
function coperto(x,z,y){      // il segmento dall'occhio al punto (x,y,z): un muro nella cella lo ferma?
  var ex=S.x, ez=S.z, ey=S.y+OCCHIO, L=Math.hypot(x-ex,z-ez), n=Math.ceil(L/.05), i, t;
  for(i=1;i<n;i++){ t=i/n; if(PV.parete(ex+(x-ex)*t,ez+(z-ez)*t,(ey+(y-ey)*t)-.1-PASSO)===1) return true; } return false; }
function etichette(){
  var M=RM.MONUMENTI||[], ex=RM.etichetteExtra||[], lista=[], i, o, d, p;
  for(i=0;i<M.length;i++){ o=M[i]; if(!o.div || !o.visEt) continue; var X=o.ex!=null?o.ex:o.x, Z=o.ez!=null?o.ez:o.z; d=Math.hypot(X-S.x,Z-S.z); lista.push({o:o,d:d,x:X,z:Z,y:o.g.position.y+(o.ey!=null?o.ey:o.eyTetto!=null?o.eyTetto:7)}); }
  for(i=0;i<ex.length;i++){ o=ex[i]; if(!o.div || !o.visEt) continue; d=Math.hypot(o.x-S.x,o.z-S.z); lista.push({o:o,d:d,x:o.x,z:o.z,y:o.y+o.ey}); }
  lista.sort(function(a,b){ return a.d-b.d; }); var mostrate=0;
  lista.forEach(function(q){ var si=q.d<8 && mostrate<6 && !coperto(q.x,q.z,q.y); if(si) mostrate++; var v=si?'visible':'hidden'; if(q.o.div.style.visibility!==v){ q.o.div.style.visibility=v; if(etTocche.indexOf(q.o)<0) etTocche.push(q.o); } }); }
function etichetteRipristina(){ etTocche.forEach(function(o){ if(o.div) o.div.style.visibility=o.visEt?'visible':'hidden'; }); etTocche.length=0; }
/* ---- ogni fotogramma ---- */
var fotoEt=0;
RM.frame.push(function(dt){
  var f=S.fase; if(!f) return; var t0=performance.now();
  if(f==='prepara'){
    var e=S.entrata, R=S.largo?18:10; if(e.esatto){ if(prontaIntorno(e.x,e.z,.5)){ var q=valido(e.x,e.z,false); parti(q!==null?{x:e.x,z:e.z,y:q}:{x:e.x,z:e.z,y:piedeIn(e.x,e.z,RM.hSuolo(e.x,e.z))}); } else { PV.chiedi(e.x,e.z,2); PV.urgenza(); } return; }
    if(performance.now()-S.tAnno<500){ return; }
    if(!prontaIntorno(e.x,e.z,R)){ if(((S.nc=(S.nc||0)+1)%30)===1) PV.chiedi(e.x,e.z,R); PV.urgenza(); return; }
    if(!S.rc) S.rc=avviaRicerca(e.x,e.z,R,S.rilassa); if(!lavoraRicerca(S.rc,5)) return;      // la ricerca del posto a fette di 5 ms (r15)
    var p=S.rc.best; S.rc=null;
    if(!p && !S.largo){ S.largo=true; return; }      // niente entro 100 m (siamo dentro un monumento grande): si guarda più in là, fino a 180 m
    if(!p && !S.rilassa){ S.rilassa=true; return; }
    if(!p){ dici('Qui non c’è un punto dove camminare: avvicinati a una via.',4000); esci({vola:false}); return; }
    parti(p); return; }
  if(f==='volo'){ var v=S.volo; v.t=Math.min(1,v.t+dt/v.dur); var k=dolce(v.t);
    cam.position.set(lerp(v.p0.x,v.p1[0],k),lerp(v.p0.y,v.p1[1],k),lerp(v.p0.z,v.p1[2],k)); ctl.target.set(lerp(v.t0.x,v.t1[0],k),lerp(v.t0.y,v.t1[1],k),lerp(v.t0.z,v.t1[2],k));
    cam.fov=lerp(v.fov0,fovP(),k); nearVolo(k); cam.updateProjectionMatrix();
    if(v.t>=1){ S.volo=null; S.fase='piedi'; cam.fov=fovP(); cam.near=NEAR; cam.updateProjectionMatrix(); dici(aiutoTesto(),9000); } return; }
  if(f==='esce'){ var vo=RM.voloAttivo?RM.voloAttivo():null, dopo=performance.now()-S.fine, k2=Math.min(1,dopo/1500);
    cam.fov=lerp(fovP(),FOV0,dolce(k2)); nearVolo(1-dolce(k2)); cam.updateProjectionMatrix();
    if((!vo && dopo>200) || dopo>3000){ S.fase=null; ripristina(); } return; }
  /* a piedi */
  RM.cameraPiedi=true; var fv=fovP(); if(Math.abs(cam.fov-fv)>.05){ cam.fov=fv; cam.updateProjectionMatrix(); }
  if(B.classList.contains('tocco') && !B.classList.contains('roma-grande')){ esci(); return; }      // il telefono ha chiuso lo schermo intero
  var attesaAnno=performance.now()-S.tAnno<450 || RM.inViaggio;
  if(attesaAnno){ S.vx=S.vz=0; metti(); return; }
  var ver=PV.versione(); if(ver!==S.ver){ S.ver=ver; S.ricalcola=true; }      // una pianta nuova è pronta: si ricontrolla il posto
  if(S.ricalcola && !S.cerca){ if(PV.stantio(S.x,S.z,2.5)){ PV.urgenza(); }      // le piante nuove attorno non ci sono ancora: si cammina con quelle di prima, e si fanno a fette di 6 ms
    else { if(!PV.pronto(S.x,S.z)){ PV.chiedi(S.x,S.z,3); PV.urgenza(); S.vx=S.vz=0; metti(); return; }
      S.ricalcola=false; var rif=S.y; S.y=Math.max(RM.hSuolo(S.x,S.z),(function(){ var p=PV.pavimento(S.x,S.z,rif); return p>-1e8?p:-1e9; })());
      if(libera(S.x,S.z,S.y)!==true || interno(S.x,S.z,S.y)){ if(!prontaIntorno(S.x,S.z,12)){ S.ricalcola=true; PV.chiedi(S.x,S.z,12); PV.urgenza(); S.vx=S.vz=0; metti(); return; } S.cerca=avviaRicerca(S.x,S.z,12,true); } } }
  if(S.cerca){ if(lavoraRicerca(S.cerca,4)){ var p2=S.cerca.best; S.cerca=null; if(p2){ S.x=p2.x; S.z=p2.z; S.y=p2.y; dici('Qui è nato un edificio: ti ho spostato di qualche passo.',4500); } } else { S.vx=S.vz=0; metti(); return; } }
  if(!PV.pronto(S.x,S.z)){ PV.chiedi(S.x,S.z,3); PV.urgenza(); S.vx=S.vz=0; metti(); return; }
  var kc=Math.floor(S.x/24)*1e4+Math.floor(S.z/24); if(kc!==S.kc || (S.nc=(S.nc||0)+1)%120===0){ S.kc=kc; PV.chiedi(S.x,S.z,8); }      // le piante attorno, a ogni riquadro nuovo
  var T=S.tasti, fw=0, st=0, v2=T.corri?V_CORRI:V_CAM, i;
  if(T.su) fw+=1; if(T.giu) fw-=1; if(T.dx) st+=1; if(T.sx) st-=1;
  if(T.gsx) S.yaw+=dt*1.2; if(T.gdx) S.yaw-=dt*1.2;
  if(S.joy.x||S.joy.y){ fw+=-S.joy.y; st+=S.joy.x; v2=V_LEV; }
  var sf=Math.sin(S.yaw), cf=Math.cos(S.yaw), tx=0, tz=0;
  if(S.meta){ var mx=S.meta.x-S.x, mz=S.meta.z-S.z, dm=Math.hypot(mx,mz); if(dm<.05){ S.meta=null; } else { tx=mx/dm; tz=mz/dm; v2=V_CAM*1.4; } }
  if(!S.meta){ tx=sf*fw-cf*st; tz=cf*fw+sf*st; }      // avanti (sin,cos), a destra (−cos,sin)
  var lt=Math.hypot(tx,tz); if(lt>1){ tx/=lt; tz/=lt; }
  var kk=Math.min(1,dt/.12); S.vx+=(tx*v2-S.vx)*kk; S.vz+=(tz*v2-S.vz)*kk;
  var dx=S.vx*dt, dz=S.vz*dt;
  if(S.rotella){ var passo=Math.sign(S.rotella)*Math.min(Math.abs(S.rotella),1.8*dt); S.rotella-=passo; dx+=sf*passo; dz+=cf*passo; }
  if(dx||dz){ var xp=S.x, zp=S.z, ok=muovi(dx,dz); if(!ok){ S.vx*=.3; S.vz*=.3; }
    if(S.meta){ var mo=Math.hypot(S.x-xp,S.z-zp), att=Math.hypot(dx,dz); S.meta.f=mo<att*.3?S.meta.f+dt:0; if(S.meta.f>.6){ var resto=Math.hypot(S.meta.x-S.x,S.meta.z-S.z); S.meta=null; if(resto>.5) dici('Di qui non si arriva in linea retta: cerca una scala o una rampa.',3500); } } }      // fermo da più di mezzo secondo: si dice, invece di non fare nulla (r15)
  S.yv+= (S.y-S.yv)*Math.min(1,dt*12); if(Math.abs(S.y-S.yv)>1) S.yv=S.y;
  metti();
  if(((++fotoEt)&3)===0) etichette();
  var ms=performance.now()-t0; misure.fotogrammi++; misure.ms+=ms; if(ms>misure.max) misure.max=ms;
});
RM.frame.push(function(){ if(!S.fase && etTocche.length) etichetteRipristina(); });
/* il bottone non c'è dove manca la pianta degli urti */
if(btn) btn.hidden=false;
})();
