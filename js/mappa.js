/* Mappa dell'Impero, in bozza: una regione, un colore, secondo il rapporto con Roma.
   Niente frecce: gli spostamenti dei gruppi arriveranno come popolazioni che si muovono nel tempo. */
(function(){
'use strict';
var G=window.RM_MAPPA, ospite=document.getElementById('mappa'); if(!G||!ospite) return;
var NS='http://www.w3.org/2000/svg';
var SPADA='M-1 2.1V-8L0-10.6L1-8V2.1ZM-3.4 2Q0 1.35 3.4 2V3.35Q0 2.75 -3.4 3.35ZM-.7 3.2H.7V5.9H-.7ZM0 5.65A1.4 1.4 0 1 1 0 8.45A1.4 1.4 0 1 1 0 5.65Z';      // una spada, punta in su: il segno di battaglia ne incrocia due (uguale a SPADA in js/infografiche.js)
function el(tipo,attr,padre){ var e=document.createElementNS(NS,tipo); for(var k in attr) e.setAttribute(k,attr[k]); if(padre) padre.appendChild(e); return e; }

var STATI=[['roma','governo di Roma'],['usurpatore','imperatore rivale'],['conteso','conteso'],['federati','alleati per trattato'],['regno:svevi',''],['regno:vandali',''],['regno:visigoti',''],['regno:burgundi',''],['regno:franchi',''],['regno:italia',''],['regno:longobardi',''],['regno:anglosassoni',''],['regno:asturie',''],['regno:britanni',''],['regno:turingi',''],['regno:gepidi',''],['regno:ombraunni',''],['regno:unni',''],['regno:avari',''],['regno:bulgari',''],['regno:moravi',''],['regno:persia',''],['regno:goti',''],['regno:alamanni',''],['regno:isola',''],['regno:mauri',''],['regno:slavi',''],['oriente','corte d\'Oriente'],['califfato','califfato'],['carolingio','impero dei Franchi'],['chiesa','terre della Chiesa'],['ignoto','nessun potere noto'],['perso','fuori dall\'impero'],['fuori','terre mai romane']];
/* i regni: colore e nome. I colori si ripetono solo fra regni che non sono mai sulla carta insieme. */
/* Colori rivisti il 23 novembre 2026 per chi non distingue i colori (src/prove/daltonismo.mjs: CIEDE2000 fra le coppie presenti insieme, sotto protanopia, deuteranopia e tritanopia;
   la differenza minima è passata da 2 a quasi 10). Restano il rosso di Roma, il beige delle terre perse, l'oro della Chiesa e la trama dei contesi */
var REGNI={persia:['#C79931','impero persiano'],svevi:['#AD6B0A','regno degli Svevi'],vandali:['#E4B622','regno dei Vandali'],visigoti:['#8054C3','regno dei Visigoti'],burgundi:['#C16BBC','regno dei Burgundi'],franchi:['#405D83','regni dei Franchi'],
  italia:['#90A889','regno d\'Italia'],longobardi:['#725302','regno e ducati dei Longobardi'],anglosassoni:['#7488B8','regni anglosassoni'],asturie:['#BF7A1E','regno delle Asturie'],
  britanni:['#ACC6FD','regni dei Britanni'],turingi:['#684856','regno dei Turingi'],gepidi:['#5F9088','regno dei Gepidi'],unni:['#67664E','dominio degli Unni'],avari:['#67664E','regno degli Avari'],
  bulgari:['#886B7E','regno dei Bulgari'],moravi:['#767C5F','principato di Moravia'],
  goti:['#8054C3','terre dei Goti'],alamanni:['#34346C','terre degli Alamanni'],isola:['#6F86C4','Britanni e Anglosassoni, confine ignoto'],mauri:['#84845A','regni dei Mauri'],slavi:['#92AE76','terre degli Slavi'],ombraunni:['#9C9B86','Unni: presenza senza un confine']};
/* le trame: due colori a righe dove due genti stanno insieme e il confine non è noto; una riga chiara dove le fonti non dicono chi governava */
var TRAME={conteso:['#EDE5D3','#BE7A70'],ignoto:['#E9E0CC','#B8A985'],'#6F86C4':['#C3D4F6','#8396CB'],'#9C9B86':['#E9E0CC','#9C9B86']};      // 29 dicembre 2026, Ricerca 29: prima del 400 circa la presenza degli Unni non ha un confine (Maenchen-Helfen pp. 26 e 40; Heather p. 136), quindi righe e non tinta piena
var svg=el('svg',{viewBox:'95 55 810 518',   /* ritaglio sull'Occidente: stesso rapporto del riquadro */ role:'img','aria-label':'Mappa dell\'Impero romano','preserveAspectRatio':'xMidYMid slice'},ospite);
/* ?carta=lieve (14 dicembre 2026, riserva 1334): durante la regia la carta si muove con una trasformazione CSS dell'svg e il viewBox si scrive solo all'inizio e alla fine
   di ogni tratto (lieveTratto, lieveMostra). Il telaio, grande come la carta, taglia ciò che l'svg ingrandito porterebbe fuori: legende, didascalia e bottoni restano fuori dal telaio. */
var LIEVE=!/[?&]carta=vecchia(&|$)/.test(location.search), telaio=null;      // dal 14 dicembre 2026 pomeriggio è acceso a tutti (l'utente, provato sul portatile: «non cade più. Manda in produzione»); ?carta=vecchia rimette lo zoom di prima, per i confronti
if(LIEVE){ telaio=document.createElement('div'); telaio.className='m-telaio'; telaio.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden'; ospite.insertBefore(telaio,svg); telaio.appendChild(svg); }
function rettoSvg(){ return (telaio||svg).getBoundingClientRect(); }      // la scatola ferma della carta: con ?carta=lieve quella del telaio, che la trasformazione non tocca
var defs=el('defs',{},svg), trama=el('pattern',{id:'trama-conteso',width:7,height:7,patternUnits:'userSpaceOnUse',patternTransform:'rotate(40)'},defs);
el('rect',{width:7,height:7,fill:'#DCD0B8'},trama); el('rect',{width:3.2,height:7,fill:'#9A2F2A'},trama);
/* il mare: più chiaro al centro, più fondo ai bordi; lungo le coste tre aloni chiari, come le linee d'acqua delle carte incise */
var gm=el('radialGradient',{id:'g-mare',cx:'52%',cy:'58%',r:'75%'},defs); [[0,'#DCE7E2'],[.55,'#C7D6D3'],[1,'#A9BFC0']].forEach(function(p){ el('stop',{offset:p[0],'stop-color':p[1]},gm); });
el('rect',{'class':'m-mare',width:G.w,height:G.h,fill:'url(#g-mare)'},svg);
[15,9,4].forEach(function(w,k){ el('path',{'class':'m-acque',d:G.terra,'stroke-width':w,'stroke-opacity':[.16,.22,.34][k]},svg); });
(G.mari||[]).forEach(function(m){ el('text',{'class':'m-nome-mare',x:m[0],y:m[1]},svg).textContent=m[2]; });
el('path',{'class':'m-terra',d:G.terra},svg);

var regioni={}, nomi={}, NOMI={britannia:'Britannia',gallia:'Gallie',belgica:'Belgica',aquitania:'Aquitania',hispania:'Hispania',italia_nord:'Italia',africa:'Africa',mauretania:'Mauretanie',pannonia:'Pannonia',balcani:'Grecia',tracia:'Tracia',anatolia:'Asia Minore',dacia:'Dacia',levante:'Siria',egitto:'Egitto'};
Object.keys(G.regioni).forEach(function(id){
  var r=G.regioni[id];
  regioni[id]=el('path',{'class':'m-regione perso',d:r.d},svg);
  el('title',{},regioni[id]).textContent=r.nome;
});
/* 843: le parti di Verdun (src/mappa/genera.mjs, VERDUN). Una velatura per fratello sopra il viola dei Franchi, sotto il rilievo: Carlo più chiaro, Ludovico più scuro, Lotario pieno.
   I pezzi delle regioni tagliate dalla linea servono al tocco di un nome: coprono di beige le parti degli altri due, come se fossero spente */
var verdunParti=el('g',{'class':'m-verdun-parti via'},svg), pezziV={};
if(G.verdun && G.verdun.parti){
  ['carlo','ludovico'].forEach(function(k){ if(G.verdun.parti[k]) el('path',{d:G.verdun.parti[k],'class':'tinta '+k},verdunParti); });
  Object.keys(G.verdun.pezzi||{}).forEach(function(k){ pezziV[k]=el('path',{d:G.verdun.pezzi[k],'class':'pezzo'},verdunParti); });
}
/* sopra i colori: la grana della carta, il rilievo, il filo delle coste e i fiumi */
(function(){
  try{                                                    // grana: un piccolo riquadro di rumore generato una volta sola e ripetuto
    var c=document.createElement('canvas'), n=96, x=c.getContext('2d'); c.width=c.height=n; var im=x.createImageData(n,n), s=7;
    for(var i=0;i<n*n;i++){ s=(s*16807+11)%2147483647; var v=150+(s%106); im.data[i*4]=v; im.data[i*4+1]=v-6; im.data[i*4+2]=v-18; im.data[i*4+3]=255; }
    x.putImageData(im,0,0);
    var pg=el('pattern',{id:'grana',width:n,height:n,patternUnits:'userSpaceOnUse'},defs); el('image',{href:c.toDataURL(),width:n,height:n},pg);
    el('rect',{'class':'m-grana',x:0,y:0,width:G.w,height:G.h,fill:'url(#grana)'},svg);
  }catch(e){}
  /* il rilievo vero: l'ombreggiatura di Natural Earth riproiettata sulla carta (src/mappa/rilievo.mjs e rilievo.py); grigio medio = piano, quindi sul mare non fa nulla */
  if(!LIEVE || /[?&]carta=svg(&|$)/.test(location.search)) el('image',{'class':'m-rilievo',href:'img/rilievo.jpg',x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none'},svg);
  el('path',{'class':'m-costa',d:G.terra},svg);
  var gf=el('g',{'class':'m-fiumi'},svg);
  (G.fiumi||[]).forEach(function(f){ el('path',{d:f.d,'class':f.forte?'forte':''},gf); });
})();
/* LA CARTA A STRATI (22 dicembre 2026, l'utente: «prendi la spunta da quella che hai fatto per il Senato che è veloce e fluida»). Mare, terra, regioni, rilievo, coste e fiumi
   non si disegnano più nell'svg ma su tele (canvas) sotto di lui, che la scheda grafica sposta, ingrandisce e scambia in dissolvenza senza ridisegnarle: una «base» con la carta
   intera e due «viste» nitide, fatte solo a carta ferma. L'svg resta padrone di geometria, tocchi, legende, scritte, popoli e scene; lì quei tratti sono invisibili (classe m-tele,
   css/carta.css) ma isPointInFill e i tocchi valgono come prima. Fondali: img/carta-mare-m.webp e img/carta-luce.webp, dalle quote vere (src/mappa/quote.mjs, fondale.mjs, fondale.py).
   ?carta=svg rimette la carta di prima. */
var tele=null;
if(LIEVE && window.Path2D && !/[?&]carta=svg(&|$)/.test(location.search)) tele=(function(){
  var stretto=Math.min(screen.width||1e4,screen.height||1e4)<=500, RB=stretto?1.3:2, PIXEL=stretto?1.5e6:2.6e6, SFUMA=900;
  var P={terra:new Path2D(G.terra),reg:{},fiumi:(G.fiumi||[]).map(function(f){ return [new Path2D(f.d),f.forte]; }),parti:{},pezzi:{}}, k;
  for(k in G.regioni) P.reg[k]=new Path2D(G.regioni[k].d);
  if(G.verdun && G.verdun.parti){ for(k in G.verdun.parti) if(G.verdun.parti[k]) P.parti[k]=new Path2D(G.verdun.parti[k]); for(k in G.verdun.pezzi||{}) P.pezzi[k]=new Path2D(G.verdun.pezzi[k]); }
  /* i vuoti fra una regione e l'altra li riempie il generatore (blocco VUOTI di src/mappa/genera.mjs, 30 dicembre 2026). Prima qui c'erano otto rettangoli dipinti sotto le regioni: dove oltre il Danubio
     non c'era colore si vedevano come blocchi rossi squadrati sulla riva nord */
  var css=getComputedStyle(document.documentElement), colori={}, stati={}, zona=null, zone={}, firma='', disegnata='', baseFatta='', vv=null, mossa=false, prossimo=0, attesaBase=0, dissolve=0, giri=0;
  function colore(s){ if(colori[s]===undefined) colori[s]=css.getPropertyValue('--st-'+s).trim()||'#DCD0B8'; return colori[s]; }
  function immagine(f){ var i=new Image(); i.decoding='async'; i.onload=function(){ i.pronta=true; baseFatta=disegnata=''; chiedi(0); }; i.src=f; return i; }
  var mare=immagine('img/carta-mare-m.webp'), luce=immagine('img/carta-luce.webp');
  function nuova(z){ var c=document.createElement('canvas'), o={c:c,x:c.getContext('2d',{alpha:false}),r:null,s:1,op:0}; c.className='m-tela'; c.setAttribute('aria-hidden','true'); c.style.zIndex=z; telaio.insertBefore(c,svg); return o; }
  var base=nuova(0), viste=[nuova(1),nuova(1)], su=0, tratteggi={};
  function qualeTrama(q){ return TRAME[q[0]]?q[0]:TRAME[q[1]]?q[1]:''; }
  function trama(x,k){      // le regioni contese: la stessa trama di #trama-conteso, 7 unità, girata di 40 gradi; k: la voce di TRAME
    var tratteggio=tratteggi[k], z=TRAME[k]||['rgba(0,0,0,0)','rgba(251,246,234,.55)']; if(!tratteggio){ var q=document.createElement('canvas'); q.width=q.height=28; var y=q.getContext('2d'); y.fillStyle=z[0]; y.fillRect(0,0,28,28); y.fillStyle=z[1]; y.fillRect(0,0,k==='discussa'?12:k==='conteso'||k==='ignoto'?10:14,28); tratteggio=tratteggi[k]=q; }
    var p=x.createPattern(tratteggio,'repeat'); try{ p.setTransform(new DOMMatrix().rotate(40).scale(.25)); }catch(e){} return p;
  }
  /* L'ATLANTE (23 dicembre 2026, l'utente: «Qualcosa di più professionale e carino per colori, città»): come nelle carte storiche stampate, il colore di uno stato è una tinta chiara
     all'interno e una fascia piena lungo i suoi confini, che sfuma verso il centro. I colori sono quelli di prima (la fascia li porta interi). La fascia si ricava da una maschera degli
     stati dello stesso colore, sfocata rimpicciolendola e ringrandendola (il filtro «blur» delle tele manca su Safari) */
  var tm=document.createElement('canvas'), tp=document.createElement('canvas'), tq=document.createElement('canvas'), tt=document.createElement('canvas');
  function tela2(c,w,h){ w=Math.max(2,Math.round(w)); h=Math.max(2,Math.round(h)); if(c.width!==w||c.height!==h){ c.width=w; c.height=h; } var y=c.getContext('2d'); y.setTransform(1,0,0,1,0,0); y.globalAlpha=1; y.globalCompositeOperation='source-over'; y.clearRect(0,0,w,h); y.imageSmoothingEnabled=true; y.imageSmoothingQuality='high'; return y; }
  function fasce(x,r,s,gruppi,larga){      // larga: la fascia, in unità della carta
    var q=Math.min(1,Math.sqrt((stretto?1.5e5:2.2e5)/(r[2]*s*r[3]*s))), S=s*q, w=r[2]*S, h=r[3]*S, f=Math.max(1.5,larga*S*.62), k;
    for(k in gruppi){ var g=gruppi[k], m=tela2(tm,w,h), u=g.u;
      m.setTransform(S,0,0,S,-r[0]*S,-r[1]*S); m.lineJoin='round'; m.lineWidth=2.2; m.fill(u); m.stroke(u);
      var a=tela2(tp,w/(f*.5),h/(f*.5)); a.drawImage(tm,0,0,tp.width,tp.height); var b=tela2(tq,w/f,h/f); b.drawImage(tp,0,0,tq.width,tq.height); a=tela2(tp,w/(f*.5),h/(f*.5)); a.drawImage(tq,0,0,tp.width,tp.height);
      var t=tela2(tt,w,h); t.fillStyle=g.c; t.fillRect(0,0,tt.width,tt.height); t.globalCompositeOperation='destination-out'; t.drawImage(tp,0,0,tt.width,tt.height); t.globalCompositeOperation='lighter'; t.drawImage(tt,0,0);
      x.save(); x.clip(u); x.globalAlpha=g.a; x.drawImage(tt,r[0],r[1],r[2],r[3]); x.restore(); }
  }
  var TINTA=.56, TERRA=[237,229,211];
  function chiara(h,t){ var a=/^#?(..)(..)(..)$/.exec(String(h).trim()); if(!a) return h; return 'rgb('+[1,2,3].map(function(i){ return Math.round(TERRA[i-1]+(parseInt(a[i],16)-TERRA[i-1])*t); }).join()+')'; }      // la tinta già mescolata alla terra: piena, così i buchi fra le province (BUCHI) e i fili sovrapposti non fanno macchie
  function dipingi(o,r,s){      // disegna sulla tela o il riquadro r della carta (x, y, larghezza, altezza) a s pixel per unità
    var c=o.c, x=o.x, w=Math.max(1,Math.round(r[2]*s)), h=Math.max(1,Math.round(r[3]*s)), id, q, spento=svg.classList.contains('m-fuoco'); giri++;
    if(c.width!==w||c.height!==h){ c.width=w; c.height=h; }
    x.setTransform(s,0,0,s,-r[0]*s,-r[1]*s); x.globalAlpha=1; x.globalCompositeOperation='source-over'; x.lineJoin='round'; x.lineCap='round'; x.imageSmoothingEnabled=true; x.imageSmoothingQuality='high';
    if(mare.pronta) x.drawImage(mare,0,0,G.w,G.h); else { x.fillStyle='#8FB6BA'; x.fillRect(0,0,G.w,G.h); }
    x.globalAlpha=.08; x.fillStyle='#D9E7E6'; x.fillRect(0,0,G.w,G.h); x.globalAlpha=1;      // appena più chiaro: la velatura a .34 cancellava i fondali (29 dicembre 2026, l'utente: «mancano alture e profondità»)
    x.strokeStyle='#F4FAF6'; [[11,.10],[6.5,.14],[2.8,.26]].forEach(function(a){ x.lineWidth=a[0]; x.globalAlpha=a[1]; x.stroke(P.terra); });      // gli aloni chiari lungo le coste, come le linee d'acqua delle carte incise
    x.globalAlpha=1; x.fillStyle='#EDE5D3'; x.fill(P.terra);
    x.lineWidth=.8; var tr={}, qt; function riga(k){ return tr[k]||(tr[k]=trama(x,k)); }
    var conZone=!tetra.classList.contains('via');
    var gr={}; for(id in P.reg){ q=stati[id]; if(!q||q[0]==='perso'||q[0]==='fuori') continue; var al=spento?(q[2]?(q[3]?.5:1):.16):1, ck=q[0]+q[1]+al; (gr[ck]=gr[ck]||{c:q[0]==='conteso'?colore('roma'):q[1],a:al*.92,t:al*(q[0]==='conteso'?.62:TINTA),h:qualeTrama(q),id:[]}).id.push(id); }
    for(var g1 in gr){ var g2=gr[g1], un=new Path2D(); g2.u=un; g2.id.forEach(function(i){ un.addPath(P.reg[i]); }); if(g2.h){ x.globalAlpha=g2.a/.92; x.fillStyle=x.strokeStyle=riga(g2.h); } else { x.globalAlpha=1; x.fillStyle=x.strokeStyle=chiara(g2.c,g2.t); } x.fill(un); x.stroke(un); }
    x.globalAlpha=1;
    fasce(x,r,s,gr,Math.max(5,9*Math.min(1.6,(r[2]/G.w)*2)));
    x.globalAlpha=1;
    /* la zona di una scena (i Britanni di Ambrosio Aureliano): una terra come le altre, con la tinta, la fascia lungo i bordi e il rilievo sopra (30 dicembre 2026, l'utente: «Rendi più carina la parte della mappa con i britanni di Ambrosio Aureliano») */
    if(zona&&G.zone&&G.zone[zona]){ var zz=zone[zona]||(zone[zona]=new Path2D(G.zone[zona].d)), zc=REGNI[G.zone[zona].stato][0]; x.fillStyle=x.strokeStyle=chiara(zc,TINTA+.1); x.fill(zz); x.stroke(zz); fasce(x,r,s,{z:{u:zz,c:zc,a:.92}},Math.max(5,9*Math.min(1.6,(r[2]/G.w)*2))); x.globalAlpha=1; }
    if(!verdunParti.classList.contains('via')){
      (fuocoV?[fuocoV]:['lotario','carlo','ludovico']).forEach(function(k){ x.fillStyle=COLORE_V[k];      // 29 dicembre 2026: tre tinte vere, le stesse della legenda. Lotario prende le sue regioni intere, poi le parti degli altri due coprono i tagli
        if(P.parti[k]){ x.globalAlpha=.86; x.fill(P.parti[k]); return; }
        (G.verdun.gruppi[k]||[]).forEach(function(i){ var inc=((G.verdun.incerte||{})[k]||[]).indexOf(i)>=0; if(!P.reg[i]||!stati[i]||['chiesa','perso','fuori'].indexOf(stati[i][0])>=0) return; x.globalAlpha=inc?.5:.86; x.fill(P.reg[i]); }); });
      for(id in P.pezzi) if(pezziV[id]&&pezziV[id].classList.contains('spento')){ x.globalAlpha=.84; x.fillStyle=colore('perso'); x.fill(P.pezzi[id]); }
    }
    /* 293-305: le zone di comando stanno qui e non nell'svg, che sta sopra le tele e copriva montagne e fiumi (29 dicembre 2026, l'utente: «mancano alture e profondità»): il rilievo è quello di tutta la carta */
    if(conZone) zoneT().forEach(function(z){ x.globalAlpha=.9*(zonaSpenta(z.k)?.22:1); x.fillStyle=x.strokeStyle=COLORE_T[z.k]; x.lineWidth=1; x.fill(z.p); x.stroke(z.p); if(z.riga){ x.fillStyle=riga('discussa'); x.fill(z.p); } });
    if(luce.pronta){ x.globalAlpha=.78; x.globalCompositeOperation='hard-light'; x.drawImage(luce,0,0,G.w,G.h); x.globalCompositeOperation='source-over'; }
    x.globalAlpha=1; x.strokeStyle='rgba(58,66,70,.6)'; x.lineWidth=.6; x.stroke(P.terra);
    P.fiumi.forEach(function(f){ x.strokeStyle=f[1]?'#6FA3B4':'rgba(111,163,180,.72)'; x.lineWidth=f[1]?1.15:.55; x.stroke(f[0]); });
    o.r=r; o.s=s;
  }
  var zt=null; function zoneT(){ return zt||(zt=ZONE_T.map(function(z){ var u=new Path2D(); (G.tetrarchia.gruppi[z[0]]||[]).forEach(function(i){ if(P.reg[i]) u.addPath(P.reg[i]); }); return {k:z[1],riga:z[0]!==z[1],p:u}; })); }
  function metti(o){      // la tela al suo posto sotto la parte visibile vv
    if(!o.r||!vv) return; var s=vv[4], lw=o.c.width, k=o.r[2]*s/lw;
    o.c.style.transform='translate('+((o.r[0]-vv[0])*s).toFixed(2)+'px,'+((o.r[1]-vv[1])*s).toFixed(2)+'px) scale('+k.toFixed(6)+')';
  }
  function posa(){ metti(base); metti(viste[0]); metti(viste[1]); }
  function firmaOra(){ var o='', id, q; for(id in regioni){ q=stati[id]; o+=q?q[0]+q[1]+(q[2]?'a':'')+(q[3]?'i':'')+';':';'; } for(id in pezziV) o+=pezziV[id].classList.contains('spento')?1:0; return o+svg.classList.contains('m-fuoco')+verdunParti.getAttribute('class')+(fuocoV||'')+tetra.getAttribute('class')+(fuocoT||'')+(zona||''); }
  /* 30 dicembre 2026 (l'utente: «C'è un momento in cui appare così», la Britannia azzurra a sud e gialla a nord con un taglio dritto): i passi di una scena cambiano i colori proprio mentre la carta si sposta, e i colori
     nuovi si dipingevano solo dentro l'inquadratura di prima. Ora, se la carta è in moto, si dipinge una volta sola la carta intera (o.intera), che entra in dissolvenza sopra tutto e alla fine diventa la base:
     nessuna pittura in più, perché la base andava comunque rifatta */
  function adotta(){ var n=viste[su], b=base; if(!n.intera) return; n.intera=false; base=n; viste[su]=b; b.r=null; baseFatta=n.firma;
    viste.forEach(function(o){ o.c.style.transition='none'; o.c.style.opacity=0; o.c.style.zIndex=1; }); base.c.style.transition='none'; base.c.style.zIndex=0; base.c.style.opacity=1; metti(base); }
  function rifaiBase(){ clearTimeout(attesaBase); attesaBase=0; if(baseFatta===firma) return; dipingi(base,[0,0,G.w,G.h],RB); baseFatta=firma; metti(base); }
  function leggi(){ for(var id in regioni){ var l=regioni[id].classList, q=statoDisegnato[id]; if(q) stati[id]=[q[0],q[1]||colore(q[0]),l.contains('acceso'),l.contains('incerto')]; } firma=firmaOra(); }
  function rifai(ms){
    prossimo=0; if(!vv||!(vv[4]>0)) return; leggi(); if(!mossa&&viste[su].firma===firma) adotta();
    var cambia=firma!==disegnata.split('|')[0], intera=cambia&&mossa&&!!disegnata&&!pocoMoto, r=intera?[0,0,G.w,G.h]:mossa&&viste[su].r?viste[su].r:vv.slice(0,4), dpr=Math.min(window.devicePixelRatio||1,3), s=intera?RB:mossa&&viste[su].r?viste[su].s:Math.min(vv[4]*dpr,Math.sqrt(PIXEL/(r[2]*r[3])));
    var f=firma+'|'+r.map(function(n){ return n.toFixed(2); }).join()+'|'+s.toFixed(3); if(f===disegnata) return;
    var o=viste[su], n=viste[1-su], prima=!!disegnata, durata=pocoMoto||!prima?0:cambia?ms:0;
    dipingi(n,r,s); n.intera=intera; n.firma=firma; metti(n); su=1-su; disegnata=f;
    n.c.style.transition='none'; n.c.style.zIndex=2; o.c.style.zIndex=1; clearTimeout(dissolve);
    if(durata){ n.c.style.opacity=0; void n.c.offsetWidth; n.c.style.transition='opacity '+durata+'ms ease'; n.c.style.opacity=1; dissolve=setTimeout(function(){ o.c.style.opacity=0; if(n.intera) adotta(); else rifaiBase(); },durata+60); }
    else { n.c.style.opacity=1; o.c.style.transition='none'; o.c.style.opacity=0; clearTimeout(attesaBase); attesaBase=setTimeout(rifaiBase,60); }
  }
  var msOra=0;
  function chiedi(ms){ msOra=Math.max(msOra,ms||0); if(!prossimo) prossimo=requestAnimationFrame(function(){ var m=msOra; msOra=0; rifai(m); }); }
  svg.classList.add('m-tele');
  return {
    ritaglio:function(rx,ry,rw,rh,fatto){      // vedi rilievoSopra
      function fai(){ var k=luce.naturalWidth/G.w, c=document.createElement('canvas'), w=c.width=Math.round(rw*k), h=c.height=Math.round(rh*k), y=c.getContext('2d'), m, p, i, v; y.drawImage(luce,rx*k,ry*k,rw*k,rh*k,0,0,w,h);
        m=y.getImageData(0,0,w,h); p=m.data; for(i=0;i<p.length;i+=4){ v=p[i]*2-255; p[i]=p[i+1]=p[i+2]=v<0?0:255; p[i+3]=Math.abs(v); } y.putImageData(m,0,0); fatto(c.toDataURL('image/png')); }
      if(luce.pronta) fai(); else luce.addEventListener('load',fai,{once:true}); },
    vedi:function(v,inMoto){      // la parte visibile è cambiata: v da vistoDi; in moto si spostano le tele e basta, da fermi se ne fa una nitida
      if(!v||!(v[4]>0)) return; vv=v; if(inMoto&&!mossa&&baseFatta&&baseFatta!==firma) rifaiBase(); mossa=!!inMoto; posa();
      if(!mossa) chiedi(0); else if(prossimo&&disegnata){ cancelAnimationFrame(prossimo); prossimo=0; if(msOra) chiedi(msOra); }
    },
    cambia:function(){ chiedi(SFUMA); },
    zona:function(z){ zona=z; },
    accendi:function(){ chiedi(350); },
    stato:function(){ return {giri:giri,base:[base.c.width,base.c.height],vista:[viste[su].c.width,viste[su].c.height],pronte:!!(mare.pronta&&luce.pronta)}; }
  };
})();
function teleVedi(inMoto,V){      // V: il riquadro della carta mostrato (se manca, il viewBox)
  var rc=rettoSvg(); if(!(rc.width>0&&rc.height>0)) return; var v=vistoDi(V||(svg.getAttribute('viewBox')||BASE.join(' ')).split(/[ ,]+/).map(Number),rc.width,rc.height);
  if(v&&v[4]>0) misuraCitta(v[4],inMoto);
  if(tele) tele.vedi(v,inMoto);
}
/* I nomi delle regioni e delle città, al loro posto di sempre. A ogni tappa un nome che finirebbe sotto un rombo, un segno della scena o una punta di freccia
   o sotto il cartellino di un popolo fermo al suo posto si sposta di poco (piazzaCitta, piazzaNomi); i cartellini dei luoghi li evitano tutti. */
/* UN POSTO SOLO PER OGNI NOME (27 dicembre 2026, l'utente: «le scritte delle regioni sulla mappa cambiano»). Prima un nome si spostava a ogni tappa e a ogni ingrandimento (Pannonia: dieci posti in 59 tappe).
   Questi scarti dal centro della regione sono stati cercati su tutte le tappe, alla misura del telefono, perché coprano meno rombi, punti e città possibile: a scansarsi sono i cartellini, il nome al più non si scrive. */
var POSTO_NOME={italia_nord:[72,121],gallia:[-35,13],hispania:[-24,25],africa:[1,4],balcani:[1,-12],anatolia:[-6,12],britannia:[-18,33],belgica:[22,-12],aquitania:[-14,20],pannonia:[8,11],mauretania:[-18,5],dacia:[18,-33],tracia:[1,2]};
var nomiPos=[];      // 30 dicembre 2026: «Aquitania» stava 35 unità sotto il centro, sulle coste basche; nelle scene ravvicinate del 418 e del 711 finiva in Spagna
Object.keys(G.regioni).forEach(function(id){
  var r=G.regioni[id]; if(!NOMI[id]) return;                                    // solo le regioni abbastanza grandi hanno il nome scritto sopra
  var yn=r.c[1]+(id==='italia_nord'?-14:id==='belgica'?-6:0);
  var car=(G.luoghi||{}).cartagine||G.citta.cartagine, xn=r.c[0]; if(id==='africa'&&car){ xn=car.x+4; yn=car.y+34; }      // la provincia d'Africa è intorno a Cartagine: il centro della regione cadeva in Libia, fuori dal ritaglio
  if(POSTO_NOME[id]){ xn+=POSTO_NOME[id][0]; yn+=POSTO_NOME[id][1]; }
  nomi[id]=el('text',{'class':'m-nome',x:xn,y:yn},svg); nomi[id].textContent=NOMI[id];
  nomiPos.push({id:id,x:xn,y:yn,w:NOMI[id].length*(window.matchMedia&&matchMedia('(max-width:700px)').matches?10.2:8.6)+6,ox:0,oy:0,n:nomiPos.length});
});
/* Ingombri sulla carta, in unità del disegno: [x del centro, y del centro, larghezza, altezza], oppure un cerchio [x, y, diametro, diametro, 1].
   copre() dice quanto due ingombri si sovrappongono: 0 se restano staccati di almeno un'unità e mezza */
function copre(a,b){
  var g=1.5, dx=Math.abs(a[0]-b[0]), dy=Math.abs(a[1]-b[1]);
  if(!a[4]&&!b[4]){ var ox=(a[2]+b[2])/2+g-dx, oy=(a[3]+b[3])/2+g-dy; return ox>0&&oy>0?ox*oy:0; }
  var c=a[4]?a:b, q=a[4]?b:a, r=c[2]/2+g, d=q[4]?Math.hypot(dx,dy)-q[2]/2:Math.hypot(Math.max(0,dx-q[2]/2),Math.max(0,dy-q[3]/2));
  return d<r?(r-d)*Math.min(c[2],q[2],q[3]):0;
}
function ingombro(r,lista){ var s=0; for(var i=0;i<lista.length;i++) s+=copre(r,lista[i]); return s; }
/* I nomi sullo schermo stretto (23 dicembre 2026, l'utente: «Ottimizza la mappa dell'impero per mobile»): nella carta intera sul telefono i nomi delle regioni erano di 5-6 pixel. Ora
   regioni e città crescono fino a 8,8 e 11 pixel veri (misureNomi, chiamata da mostraPopoli), e dove due nomi si toccherebbero resta quello della regione più grande */
var NF=0, CF=0, nomiStretti=false, PRIMI=['italia_nord','gallia','hispania','africa','balcani','anatolia','egitto','britannia'];
function misureNomi(){
  var lw=larghezzaSvg(), ppu=lw>0?lw/larghezzaVista():1, st=window.innerWidth<=700, b=st&&!grandeSi?14:11, cb=st&&!grandeSi?15:13.5;
  var nf=Math.round(Math.min(24,Math.max(b,(st?8.8:10)/ppu))*2)/2, cf=Math.round(Math.min(27,Math.max(cb,11/ppu))*2)/2; nomiStretti=nf>b+.5;
  if(nf!==NF){ NF=nf; svg.style.setProperty('--nf',nf+'px'); nomiPos.forEach(function(np){ var w0=0; try{ w0=nomi[np.id].getComputedTextLength(); }catch(e){} np.w=w0>4?w0+4:NOMI[np.id].length*nf*(nf===11?.782:.729)+6; }); nomiPos.sort(function(a,b){ function g(q){ var i=PRIMI.indexOf(q.id); return i<0?99:i; } return nomiStretti?g(a)-g(b):a.n-b.n; }); }
  if(cf!==CF){ CF=cf; svg.style.setProperty('--cf',cf+'px'); larghe={}; }
}
/* nello zoom della regia i nomi si disegnano più piccoli (--rz): qui la scatola come si vede adesso. Con quella a carta intera attorno a Edessa pareva tutto occupato, e «Persiani» finiva sulle spade (260) */
function rettoNomeOra(np){ var r=rettoNome(np,[0,0]); return rzOra<1?[r[0],np.y+(r[1]-np.y)*rzOra,r[2]*rzOra,r[3]*rzOra]:r; }
/* quanto si sposta il nome di una città nello zoom: di lato fino al disegno (m, la sua mezza misura adesso), in altezza in proporzione */
function accosto(v,m){ return v[0]?[-v[0]*Math.max(0,v[2]-m-2.4*rzOra),v[1]*(rzOra-1)]:[0,v[1]<0?Math.max(0,-v[1]-m-3*rzOra):Math.min(0,m+(.8*(CF||13.5)+1.5)*rzOra-v[1])]; }
function rettoCittaVista(cp,v,w){ if(!(rzOra<1)) return rettoCitta(cp,v,w); var sv=scalaVicina()||scalaOra||1, a=accosto(v,Math.max(nucleoDi(cp.x,cp.y),10.8*segniCitta[cp.id].s*sv)), f=Math.max(1,(CF||13.5)/15)*rzOra; w*=rzOra; return [cp.x+v[0]*(v[2]+w/2)+a[0],cp.y+v[1]+a[1]-4.7*f,w,16*f]; }
function rettoCittaOra(cp){ var w=largaCitta(cp.id); if(!(rzOra<1)) return rettoCitta(cp,[cp.lato,cp.dy,7],w); var c=segniCitta[cp.id], sv=scalaVicina()||scalaCitta(ppuIntera()), f=Math.max(1,(CF||13.5)/15)*rzOra; w*=rzOra;
  return [cp.x+cp.lato*(10.8*c.s*sv+2.4*rzOra+w/2),cp.y+cp.dy*rzOra-4.7*f,w,16*f]; }
function rettoNome(np,o){ var h=16*Math.max(1,(NF||11)/14); return [np.x+o[0],np.y+o[1]-.2*h,np.w,h]; }      // la scatola del testo: dalla linea di base 11 unità in su e 5 in giù
var annoCarta=document.createElement('p'); annoCarta.className='m-anno'; annoCarta.setAttribute('aria-hidden','true'); ospite.appendChild(annoCarta);
/* 843: la divisione di Verdun, come la tetrarchia (24 novembre 2026, l'utente: «non si capisce bene come i tre fratelli si sono divisi l'impero»).
   Il confine è ricalcolato sulle parti (a trattini quello della Frisia, senza fonte); i tre nomi si toccano, e anche le tre pastiglie nella riga sotto la carta */
var verdun=el('g',{'class':'m-verdun via'},svg), nomiV={}, areeV={}, fuocoV=null, notaV=null;
var COLORE_V={carlo:'#8DB4EA',lotario:'#8A3F9B',ludovico:'#3B3277'};      // chiaro, pieno, scuro: si distinguono anche senza il colore
var FRATELLI=[['carlo','Carlo il Calvo, re','Terre a ovest, con Reims e Laon'],['lotario','Lotario, imperatore','Fascia di mezzo, con Aquisgrana e Roma'],['ludovico','Ludovico il Germanico, re','Terre a est del Reno, con Magonza e Worms']];
var NOMEV={carlo:'Carlo il Calvo, re',lotario:'Lotario, imperatore',ludovico:'Ludovico il Germanico, re'};
if(G.verdun){
  if(G.verdun.confini) G.verdun.confini.forEach(function(l){ if(l.d) el('path',{d:l.d,'class':l.discussa?'discussa':''},verdun); });
  else G.verdun.linee.forEach(function(d){ el('path',{d:d},verdun); });
  G.verdun.nomi.forEach(function(n){ if(/Carlo/.test(n[2])) { n[0]-=38; n[1]+=14; } else if(/Lotario/.test(n[2])){ n[0]+=14; n[1]-=2; } else if(/Ludovico/.test(n[2])) n[0]+=9; });
  G.verdun.nomi.forEach(function(n){ var t=el('text',{x:n[0],y:n[1]},verdun); t.textContent=n[2]; if(n[3]) el('tspan',{x:n[0],dy:'.95em','class':'rango'},t).textContent=n[3];
    var k=n[4]; if(!k || !G.verdun.gruppi) return; var a={};
    (G.verdun.gruppi[k]||[]).forEach(function(id){ a[id]=1; }); ((G.verdun.incerte||{})[k]||[]).forEach(function(id){ a[id]=2; });
    nomiV[k]=t; areeV[k]=a; t.setAttribute('role','button'); t.setAttribute('tabindex','0'); t.setAttribute('aria-pressed','false'); t.setAttribute('aria-label',NOMEV[k]+': mostra la sua parte');
    t.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toccaVerdun(k); } });
  });
}
function verdunOra(){ return annoVisto!=null && annoVisto>=843; }
function toccaVerdun(k){ fuocoV=fuocoV===k?null:k; fuoco=fuocoP=fuocoT=null; applicaFuoco(); }
function nomeVerdunA(x,y){      // il nome di un fratello sotto il dito, con un margine, come per i tetrarchi
  if(!verdunOra()) return null;
  for(var k in nomiV){ var r=nomiV[k].getBoundingClientRect(); if(x>=r.left-10 && x<=r.right+10 && y>=r.top-8 && y<=r.bottom+8) return k; }
  return null;
}
/* la parte di ciascuno con le parole della pagina: tappa 843 in js/dati.js (testo e protagonisti), LUOGHI_TAPPA (Aquisgrana), commento di VERDUN in src/mappa/genera.mjs (le città del confine) */
var PARTE_V={carlo:'le terre a ovest. Sul confine restano a lui Reims, Laon, Amiens e Mâcon',
  lotario:'la fascia di mezzo, dal mare del Nord all\'Italia, con Aquisgrana e Roma. Sul confine sono sue Arras, Cambrai, Verdun, Lione, Vienne e Arles, e sul Reno Colonia, Bonn, Coblenza e Strasburgo. Più chiare le terre della Chiesa, legate all\'imperatore, e la Frisia, che la carta gli dà senza una fonte',
  ludovico:'le terre a est del Reno e, sulla riva sinistra, Magonza, Worms e Spira. Rezia e Norico gli vanno sulla carta perché stanno a est: nessuna fonte letta lo dice'};
function scriviNotaVerdun(){
  if(!notaV) return;
  notaV.textContent=fuocoV ? NOMEV[fuocoV]+': '+PARTE_V[fuocoV]+'. Le città del confine vengono dagli Annali di San Bertino, letti in un riassunto moderno. Tocca di nuovo il nome per rivedere tutta la carta.'
    : 'I puntini segnano la divisione di Verdun, del 10 agosto 843: a ovest Carlo il Calvo, nel mezzo Lotario, a est Ludovico il Germanico. La linea passa fra le città che il trattato dà all\'uno o all\'altro; fra una città e l\'altra è uno schema. Sono incerte la Frisia (a trattini), la Rezia e la riva destra del Rodano'+(annoVisto>=846?'; Pannonia e Dalmazia, franche dall\'846, non sono assegnate':'')+'. Tocca un nome, sulla carta o qui accanto, per vedere la sua parte.';
}      // 843: l'impero dei Franchi diviso fra i tre nipoti di Carlo Magno
/* IL RILIEVO SOPRA UNA ZONA DELL'SVG (29 dicembre 2026, l'utente: «Anche qui si perde profondità»): la zona di Ambrosio appartiene a un passo della scena e sta nell'svg, sopra le tele.
   tele.ritaglio dà il pezzo di img/carta-luce.webp che la copre, già sciolto in bianco e nero con la sua trasparenza: un'immagine di poche decine di punti, nessuna fusione dal vivo */
function rilievoSopra(d,dove,classe){
  if(!tele) return; var n=d.match(/-?[\d.]+/g).map(Number), a=[1e9,1e9,-1e9,-1e9], i, id='rilievo-'+classe;
  for(i=0;i+1<n.length;i+=2){ a[0]=Math.min(a[0],n[i]); a[1]=Math.min(a[1],n[i+1]); a[2]=Math.max(a[2],n[i]); a[3]=Math.max(a[3],n[i+1]); }
  a=[Math.floor(a[0]),Math.floor(a[1]),Math.ceil(a[2]),Math.ceil(a[3])]; var cp=el('clipPath',{id:id},dove); el('path',{d:d},cp);
  var im=el('image',{'class':classe,x:a[0],y:a[1],width:a[2]-a[0],height:a[3]-a[1],preserveAspectRatio:'none','clip-path':'url(#'+id+')'},dove);
  tele.ritaglio(a[0],a[1],a[2]-a[0],a[3]-a[1],function(u){ im.setAttribute('href',u); });
}
/* 293-305: le aree di comando della tetrarchia, come Verdun. Le linee sono i bordi comuni delle regioni (src/mappa/genera.mjs, TETRARCHIA, con le fonti); quelle discusse sono a trattini */
var tetra=el('g',{'class':'m-tetra via'},svg), nomiTetra={}, areeTetra={}, fuocoT=null, notaT=null, zoneTetra={};
/* quattro toni caldi, diversi anche per chiarezza (chi confonde rosso e verde li distingue): salmone chiaro, arancio bruno, mattone, vino scuro. Sono zone di comando, non Stati (29 dicembre 2026, l'utente: «Non è immediata la legenda con i 4 imperatori») */
var COLORE_T={massimiano:'#A8382E',costanzo:'#E9A27B',diocleziano:'#5A2842',galerio:'#C97526'};
var ZONE_T=[['costanzo','costanzo'],['massimiano','massimiano'],['hispania','massimiano'],['galerio','galerio'],['tracia','galerio'],['diocleziano','diocleziano']];      // gruppo di regioni, chi le comanda; dove i due nomi sono diversi la zona è discussa
var TETRARCHI=[['massimiano','Massimiano, augusto','Milano: Italia, Africa e Spagna (discussa)'],['costanzo','Costanzo, cesare','Treviri: le Gallie'],['diocleziano','Diocleziano, augusto','Nicomedia: Asia Minore, Siria, Egitto'],['galerio','Galerio, cesare','Sirmio: Balcani e Danubio (Tracia discussa)']];
if(G.tetrarchia){
  var pt=el('pattern',{id:'trama-disc',width:7,height:7,patternUnits:'userSpaceOnUse',patternTransform:'rotate(40)'},defs); el('rect',{width:3,height:7,fill:'#FBF6EA','fill-opacity':.55},pt);
  if(!tele) ZONE_T.forEach(function(z){      // con le tele le dipinge dipingi(), sotto il rilievo
    var D=(G.tetrarchia.gruppi[z[0]]||[]).map(function(id){ return G.regioni[id]?G.regioni[id].d:''; }).join(''); if(!D) return;
    var g=el('g',{'class':'zona-t','data-k':z[1]},tetra); el('path',{d:D,style:'fill:'+COLORE_T[z[1]]+';fill-opacity:.9;stroke:'+COLORE_T[z[1]]+';stroke-width:1;stroke-dasharray:none'},g); if(z[0]!==z[1]) el('path',{d:D,style:'fill:url(#trama-disc);stroke:none'},g);  });
  G.tetrarchia.linee.forEach(function(l){ if(l.d) el('path',{d:l.d,'class':l.discussa?'discussa':''},tetra); });
  /* ogni nome è un bottone: toccato, lascia vive le sole regioni della sua area (1) e, più chiare, quelle che gli sono attribuite senza accordo fra gli studiosi (2).
     Il tocco lo riconosce il gestore dei clic della carta (nomeTetraA), perché a tutto schermo la carta cattura il puntatore per il trascinamento. */
  G.tetrarchia.nomi.forEach(function(n){ var t=el('text',{x:n[0],y:n[1],'class':'m-capo'},tetra); t.textContent=n[2]; el('tspan',{x:n[0],dy:'.95em','class':'rango'},t).textContent=n[3];
    if(!n[4] || !G.tetrarchia.gruppi) return; var a={};
    (G.tetrarchia.gruppi[n[4]]||[]).forEach(function(id){ a[id]=1; }); (G.tetrarchia.gruppi[n[5]]||[]).forEach(function(id){ a[id]=2; });
    nomiTetra[n[4]]=t; areeTetra[n[4]]=a; t.setAttribute('role','button'); t.setAttribute('tabindex','0'); t.setAttribute('aria-pressed','false'); t.setAttribute('aria-label',n[2]+', '+n[3]+': mostra i territori che governa');
    t.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toccaTetra(n[4]); } });
  });
}
function toccaTetra(k){ fuocoT=fuocoT===k?null:k; fuoco=fuocoP=fuocoV=null; applicaFuoco(); }
function nomeTetraA(x,y){      // il nome di un tetrarca sotto il dito, con un margine: sul telefono le scritte sono piccole
  if(annoVisto==null || !tetrarchia(annoVisto)) return null;
  for(var k in nomiTetra){ var r=nomiTetra[k].getBoundingClientRect(); if(x>=r.left-10 && x<=r.right+10 && y>=r.top-8 && y<=r.bottom+8) return k; }
  return null;
}
/* la parte di ciascuno con le parole delle fonti lette (src/mappa/genera.mjs, TETRARCHIA): Aurelio Vittore 39, 30; la Hispania solo in Lattanzio 8, 3; la Britannia ripresa nel 296 (Eutropio IX 22) */
var PARTE={costanzo:'le Gallie al di là delle Alpi (Aurelio Vittore)', massimiano:'Italia e Africa (Aurelio Vittore). La Hispania è più chiara perché non è sicuro chi la comandasse: Lattanzio, il solo contemporaneo che la nomina, la dà a Massimiano; alcune ricostruzioni moderne la mettono con Costanzo',
  galerio:'l’Illirico fino allo stretto del Ponto (Aurelio Vittore). La Tracia è più chiara perché non è sicuro chi la comandasse: è di Galerio se le parole di Vittore valgono alla lettera; alcune ricostruzioni moderne la mettono con Diocleziano',      /* 29 novembre 2026, l'utente: «Perché l'Hispania si vede colorata in modo diverso…? Chi la controllava?»: la riga lo dice per esteso (fonti in src/mappa/genera.mjs, TETRARCHIA) */ diocleziano:'tutto il resto, cioè l’Oriente (Aurelio Vittore)'};
function britanniaDiCostanzo(){ return fuocoT==='costanzo' && annoVisto>=296; }
function scriviNotaTetra(){
  if(!notaT) return; var n=fuocoT && G.tetrarchia.nomi.filter(function(q){ return q[4]===fuocoT; })[0];
  notaT.textContent=n ? n[2]+', '+n[3]+': '+PARTE[fuocoT]+(fuocoT==='costanzo'?(britanniaDiCostanzo()?'; dal 296 anche la Britannia, ripresa agli usurpatori':'; la Britannia è in mano a un usurpatore'):'')+'. Tocca di nuovo il nome, o la residenza, per rivedere tutta la carta.'
    : 'Sono zone di comando, non quattro Stati: l\'impero resta uno e le leggi valgono ovunque. Le righe chiare segnano le terre su cui si discute (Spagna e Tracia). Fino al 296 circa Diocleziano sta più spesso a Sirmio. Tocca un nome per vedere la sua zona.';
}
function tetrarchia(anno){ return anno>=293 && anno<305; }      // la prima tetrarchia: dal 1° marzo 293 alle abdicazioni del 1° maggio 305
/* I DISEGNI DELLA CARTA rifatti il 22 dicembre 2026 (l'utente: «Anche i disegni sulla mappa dell'Impero li rivedrei e li migliorerei»). Sono segni, non ritratti: la città murata, lo scudo
   di un popolo, la nave di una rotta per mare non raffigurano una città, uno scudo o una nave precisi. Solo forme piene e sfumature: nessun filtro, che a ogni ridisegno costa */
[['ms-pietra',[[0,'#FBF3DF'],[1,'#C9B48C']]],['ms-tetto',[[0,'#D9775A'],[1,'#96402B']]],['ms-carta',[[0,'#FFFBF0'],[1,'#EEE0C2']]],['ms-oro',[[0,'#FBE6A8'],[.5,'#D9AE55'],[1,'#94692A']]],['ms-vela',[[0,'#FFF8E6'],[1,'#D9C49A']]],['ms-legno',[[0,'#8A5A33'],[1,'#432815']]],['ms-targa',[[0,'#8A2430'],[1,'#4E1119']]]]
  .forEach(function(q){ var g=el('linearGradient',{id:q[0],x1:0,y1:0,x2:.35,y2:1},defs); q[1].forEach(function(p){ el('stop',{offset:p[0],'stop-color':p[1]},g); }); });
/* LE CITTÀ, UNA PER UNA (23 dicembre 2026, l'utente: «Rendi più carine le città sulla mappa»): ognuna ha un suo edificio riconoscibile, che compare quando c'è davvero.
   Roma il Colosseo; Treviri la Porta Nigra (legni della fondazione tagliati nell'inverno 169/170); Cartagine il porto rotondo con l'isola e il tempio; Costantinopoli la colonna di porfido
   con la statua di Costantino dal 330, Santa Sofia dal 537; Milano San Lorenzo con le sue colonne dal 400 (la data è discussa, fra il 364 e i primi del V secolo; la cupola antica è perduta: tetto a padiglione);
   Ravenna il mausoleo di Teodorico dal 520. Prima, una città murata senza edifici precisi. Restano segni, non rilievi: proporzioni e numero degli archi sono semplificati */
var SEGNI_CITTA={roma:[[0,'colosseo']],treviri:[[0,'porta']],cartagine:[[0,'porto']],costantinopoli:[[0,'mura'],[330,'colonna'],[537,'sofia']],milano:[[0,'mura'],[400,'lorenzo']],ravenna:[[0,'mura'],[520,'teodorico']]};
/* I MEDAGLIONI (23 dicembre 2026, l'utente: «più professionale e carino per colori, città»): prima ogni città aveva un disegnino a più colori, di forma e misura diverse. Ora tutte lo stesso
   disco d'avorio col filo d'oro, e dentro la sagoma del monumento in una tinta sola; la città dell'evento ha il disco bordeaux e la sagoma d'oro. Pochi tracciati, leggibili anche a 24 pixel */
var DISEGNI_CITTA=(function(){
  function R(x,y,w,h){ return 'M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'z'; }
  function A(x,y,w,h){ var r=w/2; return 'M'+(x-r).toFixed(2)+' '+y+'v'+(-(h-r)).toFixed(2)+'a'+r+' '+r+' 0 0 1 '+w+' 0v'+(h-r).toFixed(2)+'z'; }
  function file(xs,y,w,h){ return xs.map(function(x){ return A(x,y,w,h); }).join(''); }
  var CINTA='M-6.6 5V-3.4h1v1h1v-1h1.2v1h1v-1h1V-.6h.9v-1h.9v1h.8v-1h.9v1h.9V-3.4h1v1h1v-1h1.2v1h1v-1h.9V5z';
  var FORME={
    mura:CINTA+A(0,5,2.6,4)+file([-4.2,4.2],1.6,1,1.9),
    colonna:'M-6.6 5V.2h1v1h1v-1h1.1v1h1.2V5zM6.6 5V.2h-1v1h-1v-1h-1.1v1h-1.2V5zM-2 5V3.6h4V5zM-1.1 3.2L-.85 -3.4h1.7L1.1 3.2zM-1.5 -3.8v-.8h3v.8zM-.6 -5L-.45 -6.7h.9L.6 -5z',
    sofia:'M-7 5V1.3Q-6.7 -1.6 -4 -2V-2.6h.7Q-2.6 -5.6 -.35 -5.9V-7.4h.7v1.5Q2.6 -5.6 3.3 -2.6h.7V-2Q6.7 -1.6 7 1.3V5z'+file([-5.3,5.3],5,1.3,2.6)+file([-2.2,0,2.2],5,1.4,3.3)+file([-1.6,0,1.6],-.2,.8,1.4),
    colosseo:'M-7 -2.6Q0 -5.8 7 -2.6V3.2Q0 6.3 -7 3.2zM-5.3 -2.5Q0 -.5 5.3 -2.5Q0 -4.4 -5.3 -2.5z'+A(-5.5,3.2,1.2,2)+A(-2.9,3.9,1.5,2.2)+A(0,4.1,1.6,2.3)+A(2.9,3.9,1.5,2.2)+A(5.5,3.2,1.2,2)+A(-5.5,.4,1.1,1.5)+A(-2.9,1,1.4,1.6)+A(0,1.2,1.5,1.6)+A(2.9,1,1.4,1.6)+A(5.5,.4,1.1,1.5),
    porta:'M-7 5V-4.6L-4.7 -6L-2.4 -4.6V-2.6H2.4V-4.6L4.7 -6L7 -4.6V5z'+file([-1.15,1.15],5,1.5,3.6)+file([-1.15,1.15],.4,1,1.7)+file([-5.7,-3.7,3.7,5.7],-1.7,.95,1.8)+file([-5.7,-3.7,3.7,5.7],1.3,.95,1.8)+file([-5.7,-3.7,3.7,5.7],4.2,.95,1.8),
    porto:'M-1.3 6.3A6.5 6.5 0 1 1 1.3 6.3L.8 4.2A4.3 4.3 0 1 0 -.8 4.2zM-2.5 0A2.5 2.5 0 1 0 2.5 0A2.5 2.5 0 1 0 -2.5 0z',
    lorenzo:'M-7 5V-3L-5.7 -4.6L-4.4 -3V-.8H-3V-3.2L0 -5.9L3 -3.2V-.8H4.4V-3L5.7 -4.6L7 -3V5z'+file([-5.7,5.7],-.6,.9,1.7)+file([-2.7,0,2.7],5,1.5,3.7)+file([-1.4,0,1.4],-1,.8,1.6),
    teodorico:'M-6 5V.6h.8V-2.2H-5.9V-3.2Q0 -6.3 5.9 -3.2V-2.2H5.2V.6H6V5z'+file([-4,-1.4,1.4,4],5,1.5,3)+R(-3.6,-1.3,1.1,.9)+R(-.55,-1.3,1.1,.9)+R(2.5,-1.3,1.1,.9)
  };
  var fuori={}; Object.keys(FORME).forEach(function(k){ fuori[k]=function(g,evento){
    el('ellipse',{cx:.7,cy:1.4,rx:10,ry:10,fill:'#1C120A','fill-opacity':.3},g); el('circle',{r:9.6,style:'fill:'+(evento?'#7A1F2B':'#FFFBF0')+';stroke:#B98F45;stroke-width:1.5'},g);
    el('circle',{r:8.3,style:'fill:none;stroke:'+(evento?'#E3BC66':'#7A1F2B')+';stroke-opacity:'+(evento?.55:.28)+';stroke-width:.45'},g);
    el('path',{d:FORME[k],fill:evento?'#F5DC9C':'#6B1B27','fill-rule':'evenodd',transform:'scale(.84) translate(0,'+(k==='porto'?0:.3)+')'},g); }; });
  return fuori;
})();
(function(){ var g=el('linearGradient',{id:'ms-porta',x1:0,y1:0,x2:.35,y2:1},defs); el('stop',{offset:0,'stop-color':'#D8CDB6'},g); el('stop',{offset:1,'stop-color':'#978A70'},g); })();
/* Quanto è grande il disegno di una città: sulla carta intera cresce, da vicino cala, così si riconosce sempre e non copre mai mezza regione. ppu = pixel per unità della carta:
   largo circa 20 pixel su un telefono, 27 nella carta in pagina, 45-70 a carta ingrandita */
function scalaCitta(ppu){ return ppu>0?Math.max(.6,Math.min(2.7,1.68*Math.pow(ppu,-.47)))*(passoOra!=null?.76:1):1; }      // durante un passo i medaglioni sono più piccoli: la strada fra due città vicine (Ravenna, Tagina, Roma) è tutta della freccia
function ppuIntera(){ var lw=larghezzaSvg(); return lw>0?lw/larghezzaVista():1; }      // la carta ferma, com'è quando si mettono i cartellini
function mezzaCitta(id,parte){ var c=segniCitta[id]; return c&&cittaAccese[id]?10.8*c.s*scalaCitta(ppuIntera())*(parte||1):0; }      // mezza larghezza, in unità della carta
/* vicino=true: nello zoom della regia i medaglioni si rimpiccioliscono, e contano per quanto sono grandi lì (378: «Valente» finiva sotto Costantinopoli perché attorno pareva tutto occupato) */
function ingombriCitta(vicino){ var o=[], sv=vicino?scalaVicina():0; for(var id in segniCitta){ if(!cittaAccese[id]) continue; var c=segniCitta[id], m=sv?10.8*c.s*sv:mezzaCitta(id); o.push([c.x,c.y,1.9*m,1.9*m]); } return o; }
var scalaOra=0;
function misuraCitta(ppu,inMoto){      // alla fine di ogni movimento; durante, solo se la differenza si vede (ogni ritocco fa ridisegnare la carta)
  if(!stratoScena) return; var s=scalaCitta(ppu); if(Math.abs(s/(scalaOra||9)-1)<(inMoto?.3:.02)) return; scalaOra=s;
  for(var id in segniCitta){ var c=segniCitta[id]; c.g.style.transform='translate('+c.x+'px,'+c.y+'px) scale('+(c.s*s).toFixed(3)+')'; }
  accostaNomi(); assediScala();
}
/* i nomi si mettono a misura della carta intera (piazzaCitta); quando la carta si avvicina e il disegno cala, il nome gli resta accanto. In moto non si tocca */
function accostaNomi(){ var i, cp, c, v, d, m; for(i=0;i<cittaPos.length;i++){ cp=cittaPos[i]; c=segniCitta[cp.id]; v=cp.v; if(!c||!v||!scritte[cp.id]) continue;
  var dx=0, dy=0, nc=nucleoDi(cp.x,cp.y);
  if(rzOra<1){ var acc=accosto(v,Math.max(nc,10.8*c.s*scalaOra)); dx=acc[0]; dy=acc[1]; }      // nello zoom della regia il nome si rimette a ridosso del disegno, com'è grande adesso
  else { m=10.8*c.s*((cp.s0||scalaOra)-scalaOra); d=nc>10.8*c.s*(cp.s0||scalaOra)?0:Math.max(0,m); dx=-v[0]*.86*d; dy=v[0]?0:v[1]<0?.92*d:-.92*d; }
  scritte[cp.id].style.transform=Math.abs(dx)+Math.abs(dy)<.3?'':'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)';
  var zr=rzOra<1?rzOra:1, fz=Math.max(1,(CF||13.5)/15)*zr, wz=largaCitta(cp.id)*zr; cp.rv=[cp.x+v[0]*(v[2]+wz/2)+dx,cp.y+v[1]+dy-4.7*fz,wz,16*fz]; } }      // rv: dove si vede davvero il nome adesso; le croci e le spade evitano quello (408: «Ravenna» sulla croce di Stilicone)
function assediScala(){ [].forEach.call(stratoScena.querySelectorAll('[data-zc]'),function(g){ g.setAttribute('transform','scale('+(+g.getAttribute('data-zc')*(scalaOra||1)).toFixed(3)+')'); }); }      // 30 dicembre 2026 (l'utente: «Alcuni cerchi concentrici non sono corretti»): lo scarto di 1,5 in alto era per i disegnini di prima; il medaglione è centrato sul punto
function segnoCitta(par,id,x,y,s){ return {g:el('g',{'class':'m-segno-citta','data-id':id,transform:'translate('+x+' '+y+') scale('+s+')'},par),id:id,x:x,y:y,s:s,ora:null}; }
/* Una città si vede solo nelle tappe che la riguardano (23 dicembre 2026, l'utente: «Le città sulle mappe falle vedere solo quando necessario. Roma falla più piccola»): se è fra i luoghi della tappa,
   o se ci passa una freccia, un assedio o un passo della scena. Roma c'è sempre: è lì che guarda l'altra scena. Chi è spenta non occupa posto (mezzaCitta 0, niente ingombro, niente nome) */
var cittaAccese={roma:1};
function cercaCitta(d,o){ if(typeof d==='string'){ if(segniCitta[d]) o[d]=1; } else if(d&&typeof d==='object') for(var k in d) cercaCitta(d[k],o); return o; }
function accendiCitta(luoghi,scena,passi){ cittaAccese=cercaCitta([(luoghi||[]).map(function(q){ return q[0]; }),scena,passi],{roma:1});
  for(var id in segniCitta){ var no=cittaAccese[id]?'':'none'; if(segniCitta[id].g.style.display!==no){ segniCitta[id].g.style.display=no; if(scritte[id]) scritte[id].style.display=no; } } }
function aggiornaCitta(anno,luoghi){ var qui={}; (luoghi||[]).forEach(function(q){ qui[q[0]]=1; });
  for(var id in segniCitta){ var c=segniCitta[id], q='mura', ch; (SEGNI_CITTA[id]||[]).forEach(function(r){ if(anno>=r[0]) q=r[1]; });
    ch=q+(qui[id]?'*':''); if(c.ora===ch) continue; c.ora=ch; while(c.g.firstChild) c.g.removeChild(c.g.firstChild);
    DISEGNI_CITTA[q](c.g,!!qui[id]); } }
var citta=el('g',{'class':'m-citta'},svg), scritte={}, segniCitta={}, cittaPos=[], larghe={};
if(G.citta.roma) el('circle',{'class':'m-battito',cx:G.citta.roma.x,cy:G.citta.roma.y,r:4},citta);      // Roma pulsa piano: è lì che guarda l'altra scena
['roma','ravenna','milano','treviri','cartagine','costantinopoli'].forEach(function(id){
  var c=G.citta[id], cap=id==='roma'||id==='costantinopoli'; segniCitta[id]=segnoCitta(citta,id,c.x,c.y,id==='roma'?.8:cap?.92:.8);
  var destra=id==='ravenna'||id==='treviri', dy=id==='milano'?-7:id==='roma'?14:4;
  scritte[id]=el('text',{x:c.x+(destra?7:-7),y:c.y+dy,'text-anchor':destra?'start':'end'},citta); scritte[id].textContent=c.nome;
  cittaPos.push({id:id,x:c.x,y:c.y,lato:destra?1:-1,dy:dy,v:null});
});
/* il nome di una città come ingombro: v=[lato (1 a destra del punto, -1 a sinistra, 0 centrato), linea di base rispetto al punto, distanza dal punto] */
function largaCitta(id){ var t=scritte[id], s=t.textContent, w=larghe[s]; if(!w){ try{ w=t.getComputedTextLength(); }catch(e){} if(w>4) larghe[s]=w; else w=s.length*6.3; } return w+4; }
function rettoCitta(cp,v,w){ var f=Math.max(1,(CF||13.5)/15); return [cp.x+v[0]*(v[2]+w/2),cp.y+v[1]-4.7*f,w,16*f]; }

/* I popoli: ciascuno è un punto dove stava il grosso del gruppo e un cartellino col nome; il colore dice il rapporto con Roma in quel momento
   (gli stessi colori delle regioni: verde per chi sta dentro per accordo, blu per chi ha un regno), la linea tratteggiata da dove veniva
   (l'ultimo tratto del cammino, con i suoi punti di passaggio via terra). Quando un gruppo ha un regno, il cartellino porta il nome del regno e la linea sparisce. */
var RAPPORTI=[['fuori','oltre il confine'],['accordo','insediati nell\'impero per accordo'],['armi','in armi dentro l\'impero'],['regno','con un proprio regno']];
var CLASSE={fuori:'fuori',accolti:'accordo',federati:'accordo',armi:'armi',regno:'regno'};
var REGNO={goti:'Regno dei Visigoti',ostrogoti:'Regno degli Ostrogoti',vandali:'Regno dei Vandali',svevi:'Regno degli Svevi',burgundi:'Regno dei Burgundi',franchi:'Regno dei Franchi',sassoni:'Regni anglosassoni',longobardi:'Regno dei Longobardi',avari:'Regno degli Avari',bulgari:'Regno dei Bulgari'};
var popoli={}, stratoRotte=el('g',{'class':'m-rotte'},svg), stratoPopoli=el('g',{'class':'m-popoli'},svg), ingr=0;
Object.keys(G.popoli||{}).forEach(function(id){
  var q=G.popoli[id], sotto=el('path',{'class':'m-rotta-f via'},stratoRotte), rotta=el('path',{'class':'m-rotta via'},stratoRotte), g=el('g',{'class':'m-popolo via'},stratoPopoli);
  /* lo scudo tondo, con l'umbone; le lance dietro solo per chi è in armi (css/carta.css) */
  var punto=el('g',{'class':'m-scudo'},g); el('ellipse',{cx:.8,cy:1.1,rx:4.9,ry:4.9,'class':'m-scudo-ombra'},punto); el('path',{d:'M-6.4 6.6L5.2 -7.2M6.4 6.6L-5.2 -7.2','class':'m-lance'},punto); el('path',{d:'M6.6 -8.9L6.1 -5.9L4.1 -7.6ZM-6.6 -8.9L-6.1 -5.9L-4.1 -7.6Z','class':'m-lance-punte'},punto);
  el('circle',{'class':'m-punto',r:4.5},punto); el('path',{d:'M-3 -1.6A3.4 3.4 0 0 1 1.6 -3','class':'m-scudo-luce'},punto); el('circle',{r:1.35,'class':'m-umbone'},punto);
  var c=el('g',{'class':'m-cartello'},g), omb=el('rect',{rx:2.5,ry:2.5,'class':'m-ombra'},c), fondo=el('rect',{rx:2.5,ry:2.5,'class':'m-fondo'},c), t=el('text',{},c);
  popoli[id]={g:g,c:c,omb:omb,fondo:fondo,t:t,punto:punto,filo:g.insertBefore(el('path',{'class':'m-filo'},g),punto),q:q,rotta:rotta,sotto:sotto,nome:'',larga:0};
});
/* I luoghi dell'evento della tappa: un rombo scuro che pulsa, col nome del luogo; che cosa vi accade lo dice la riga sotto la carta.
   Chi cade fuori dal disegno (Edessa, Palmira) sta sul bordo con una freccia. I cartellini dei popoli li evitano come evitano i nomi. */
var stratoLuoghi=el('g',{'class':'m-luoghi'},svg), luoghiOra=[], rigaLuoghi=document.createElement('p');
rigaLuoghi.className='legenda-luoghi'; rigaLuoghi.hidden=true; if(legendaPrima()) ospite.parentNode.insertBefore(rigaLuoghi,legendaPrima());
function legendaPrima(){ return document.getElementById('legendaMappa'); }
/* negli anni della tetrarchia la riga sotto la carta dice anche che cosa sono le linee tratteggiate (dopo i luoghi, se ce ne sono) */
function notaTetra(anno){
  notaT=null; if(!G.tetrarchia || !tetrarchia(anno)) return;
  var s=document.createElement('span'); s.className='tetra'; notaT=s; scriviNotaTetra();
  rigaLuoghi.appendChild(s); rigaLuoghi.hidden=false;
}
/* dal 843 la riga sotto la carta spiega la divisione di Verdun e ha tre pastiglie, una per fratello: sul telefono i nomi sulla carta sono piccoli */
function notaVerdun(anno){
  notaV=null; if(!G.verdun || !G.verdun.gruppi || anno==null || anno<843) return;
  var s=document.createElement('span'); s.className='tetra'; notaV=s; rigaLuoghi.appendChild(s);
  ['carlo','lotario','ludovico'].forEach(function(k){
    var b=document.createElement('span'); b.className='fratello'; b.setAttribute('data-v',k); b.textContent=NOMEV[k].split(',')[0];
    b.setAttribute('role','button'); b.setAttribute('tabindex','0'); b.setAttribute('aria-pressed',k===fuocoV?'true':'false'); b.setAttribute('aria-label',NOMEV[k]+': mostra la sua parte');
    b.addEventListener('click',function(){ toccaVerdun(k); });
    b.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toccaVerdun(k); } });
    rigaLuoghi.appendChild(b);
  });
  scriviNotaVerdun(); rigaLuoghi.hidden=false;
}
function scriviLuoghi(l){
  luoghiOra=l||[]; rigaLuoghi.textContent=''; rigaLuoghi.hidden=!luoghiOra.length;
  if(annoVisto!=null && tetrarchia(annoVisto)) return;      // le residenze e Carausio stanno nelle voci della legenda: qui non si ripetono (restano i rombi sulla carta)
  luoghiOra.forEach(function(q){ var p=(G.luoghi||{})[q[0]]||G.citta[q[0]]; if(!p) return; var s=document.createElement('span'), b=document.createElement('b'); b.textContent=p.nome; s.appendChild(b); s.appendChild(document.createTextNode(': '+q[1])); rigaLuoghi.appendChild(s);
    var k=annoVisto!=null && tetrarchia(annoVisto) && SEDI[q[0]]; if(!k || !areeTetra[k]) return;
    /* negli anni della tetrarchia la riga di una residenza è un bottone come il nome del tetrarca sulla carta (23 novembre 2026, l'utente: «questi devono essere clickabili
       ed interattivi per far vedere come si erano divisi l'impero») */
    s.className='sede'; s.setAttribute('data-t',k); s.setAttribute('role','button'); s.setAttribute('tabindex','0'); s.setAttribute('aria-pressed','false');
    s.addEventListener('click',function(){ toccaTetra(k); });
    s.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toccaTetra(k); } });
  });
}
var SEDI={nicomedia:'diocleziano',milano:'massimiano',treviri:'costanzo',sirmio:'galerio'};      // le residenze della tappa del 293 (Aurelio Vittore 39, 30)
/* dove stanno i rombi dei luoghi in questa vista: chi cade fuori dal bordo ci resta sopra */
function posLuoghi(){
  var out=[];
  luoghiOra.forEach(function(q){
    var p=(G.luoghi||{})[q[0]]||G.citta[q[0]]; if(!p) return;
    var x=Math.max(bordo[0],Math.min(bordo[1],p.x)), y=Math.max(bordo[2],Math.min(bordo[3],p.y));
    out.push({q:q,p:p,x:x,y:y,fuori:x!==p.x||y!==p.y,citta:!!G.citta[q[0]]&&!!scritte[q[0]]});
  });
  return out;
}
/* ciò che occupa un punto della carta (un rombo, l'anello di un assedio): mezzo lato del rombo, raggio dell'anello. Lo scrive disegnaScena */
var nucleiOra={};
function chiave(x,y){ return Math.round(x)+','+Math.round(y); }
function nucleoDi(x,y){ var n=nucleiOra[chiave(x,y)]; return n?Math.max(n.c,n.r):0; }
/* per un punto che cade dentro o accanto a un rombo o a un anello (il punto di un popolo sopra il luogo che assedia): quanto stargli lontano per uscirne */
function nucleoIntorno(x,y,nu){
  var m=0, c, p, d, n; nu=nu||nucleiOra;
  for(c in nu){ n=nu[c]; p=c.split(','); d=Math.hypot(+p[0]-x,+p[1]-y); if(d<Math.max(n.c,n.r)+6) m=Math.max(m,Math.max(n.c,n.r)+d); }
  return m;
}
/* i nomi delle città restano dove sono, se lì non c'è niente; altrimenti vanno dall'altra parte, sopra o sotto il punto */
function piazzaCitta(k,fissi,messi,prova){
  var ost=fissi.slice(), vicino=rzOra<1&&!prova, filiC=vicino?filiOra():[], pv=passoOra;
  cittaPos.forEach(function(cp){ if(!cittaAccese[cp.id]) return;
    var w=largaCitta(cp.id), nc=nucleoDi(cp.x,cp.y), mz=mezzaCitta(cp.id), gx=Math.max(.86*mz+1.5,nc+1.5*k), l=cp.lato, a=Math.max(nc,mz*.92), b=Math.max(nc,mz*.92);
    var prove=[], meglio=0, minimo=1e9, j, t;
    [0,10,20].forEach(function(e){ prove.push([l,cp.dy,gx+e],[l,4,gx+e],[-l,cp.dy,gx+e],[-l,4,gx+e],[0,-a-4-e,0],[0,b+12*Math.max(1,(CF||13.5)/15)+e,0]); }); [0,8].forEach(function(e){ [l,-l].forEach(function(z){ prove.push([z,-a*.8-e,gx*.6],[z,b*.8+9+e,gx*.6],[z,-a-8-e,2],[z,b+13+e,2]); }); });      // prima vicino al punto, poi un po' più in là
    for(j=0;j<prove.length;j++){ if(vicino){ var rq=rettoCittaVista(cp,prove[j],w); t=3*ingombro(rq,ost)+ingombro(rq,filiC)+(fuoriVista(rq,pv)&&!fuoriVista([cp.x,cp.y,1,1],pv)?1e6:0); } else t=ingombro(rettoCitta(cp,prove[j],w),ost); if(t<minimo){ minimo=t; meglio=j; if(!t) break; } }
    if(ingrandita()&&cp.j0!=null&&!(ingombro(rettoCitta(cp,prove[cp.j0],w),ost)>0)) meglio=cp.j0; else if(!prova) cp.j0=meglio;
    var v=prove[meglio], r=vicino?rettoCittaVista(cp,v,w):rettoCitta(cp,v,w), s=scritte[cp.id];
    if(!cp.v||cp.v.join()!==v.join()){ cp.v=v; s.setAttribute('x',(cp.x+v[0]*v[2]).toFixed(1)); s.setAttribute('y',(cp.y+v[1]).toFixed(1)); s.setAttribute('text-anchor',v[0]>0?'start':v[0]<0?'end':'middle'); }
    r.cp=cp; ost.push(r); messi.push(r); cp.s0=scalaCitta(ppuIntera());
  });
  if(scalaOra) accostaNomi();
}
/* i nomi delle regioni si scansano di poco, in su o in giù o di lato; se non trovano posto si fanno chiari */
function zoneOra(){ if(passoOra==null) return []; return [].filter.call(stratoScena.querySelectorAll('.zona'),function(z){ var g=z.closest('.passo'); return g&&g.getAttribute('data-p')===String(passoOra); }).map(function(z){ try{ var b=z.getBBox(); return [b.x+b.width/2,b.y+b.height/2,b.width,b.height]; }catch(e){ return [0,0,0,0]; } }); }      // le zone di una scena stanno sopra i nomi delle regioni: sotto una zona il nome non si scrive (409: «BRITANNIA» coperta a metà dai Britanni di Ambrosio)
function piazzaNomi(messi,fili){ var zone=zoneOra();      // il nome non si sposta mai: se nel suo posto c'è un segno, in quella tappa non si scrive
  nomiPos.forEach(function(np){ var n=nomi[np.id], r=rettoNome(np,[0,0]), fuori=!grandeSi&&(np.x<BASE[0]||np.x>BASE[0]+BASE[2]||np.y<BASE[1]||np.y>BASE[1]+BASE[3]+30), rn=rettoNomeOra(np), si=!fuori&&!(ingombro(r,messi)>0)&&!(fili&&ingombro(rn,fili)>0);      // fili: le frecce che si vedono adesso (410: Alarico sopra «ITALIA»)
   
    if(rzOra<1&&!fuori) si=!(ingombro(rn,messi)>0)&&!(fili&&ingombro(rn,fili)>0);
    if(zone.length&&ingombro(rn,zone)>0) si=false;
    n.style.opacity=si?'':'0'; if(si){ var rm=rzOra<1?rn:r; rm.reg=1; messi.push(rm); } });
}
var larghiL={};      // larghezza dei nomi dei luoghi, per testo e ingrandimento: misurarli costa (la pianta dei cartellini li rifà per tutte le tappe)
function disegnaLuoghi(k,H,messi,pos,ferma,scena){ var nomiS=nomiScatole(), fili=((scenaFatta&&scenaFatta.linee)||[]).filter(function(r){ return r.p==null; });      // scena: i segni e le punte delle frecce che arriveranno con la scena. A riposo non si vedono, ma il cartellino non si sposta più e il suo posto deve andar bene anche allora (756: la freccia attraversava «Pavia»)
  while(stratoLuoghi.firstChild) stratoLuoghi.removeChild(stratoLuoghi.firstChild);
  pos.forEach(function(l,il){
    var q=l.q, p=l.p, x=l.x, y=l.y, fuori=l.fuori, citta=l.citta, lato=3.9*k, nc=Math.max(nucleoDi(x,y),6.3*k);
    var g=el('g',{'class':'m-luogo',transform:'translate('+x+' '+y+')'},stratoLuoghi);
    el('circle',{'class':'m-battito',r:(4.8*k).toFixed(1),style:'stroke:#F3CF7A;stroke-width:'+(1.5*k).toFixed(1)},g);
    var gs=el('g',{transform:'scale('+k.toFixed(3)+')','class':'m-segno-luogo'},g);
    if(citta) while(g.firstChild) g.removeChild(g.firstChild);      // una città ha già il suo disegno: la base d'oro (aggiornaCitta) la accende
    else { el('path',{d:'M1 -4.2L6.6 1.4L1 7L-4.6 1.4Z',fill:'#1C120A','fill-opacity':.35},gs); el('path',{d:'M0 -5.8L5.8 0L0 5.8L-5.8 0Z',fill:'#7A1F2B',stroke:'url(#ms-oro)','stroke-width':1.5,'stroke-linejoin':'round'},gs);
      el('path',{d:'M0 -4.6V0H-4.6Z',fill:'#C2545C'},gs); el('path',{d:'M0 -4.6V0H4.6Z',fill:'#97303B'},gs); el('path',{d:'M0 4.6V0H4.6Z',fill:'#4E1119'},gs); }
    if(citta) return;                                                      // le città hanno già il nome scritto accanto
    var testo=p.nome+(fuori?' →':''), c=el('g',{},g), fondo=el('rect',{rx:2.5,ry:2.5,fill:'url(#ms-targa)',stroke:'#E3BC66','stroke-width':(.8*k).toFixed(2)},c), t=el('text',{'text-anchor':'middle',fill:'#FBF6EA','font-size':(11*k).toFixed(1),style:'font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-weight:600'},c);
    t.textContent=testo; var w=larghiL[testo+'|'+k]||0; if(!w){ try{ w=t.getComputedTextLength(); }catch(e){} if(w>4) larghiL[testo+'|'+k]=w; } var W=(w>4?w:testo.length*6.2*k)+12*k;
    /* di fianco, sopra, sotto, poi negli angoli e più lontano: vince il primo posto libero, o quello che copre di meno. Le distanze tengono conto di ciò che occupa il punto (rombo o anello) */
    var s=nc+1.7*k, dx=W/2+s, su=-H-s, dd=W/2+2*k, prove=[[dx,-H/2],[-dx,-H/2],[0,su],[0,s],[dd,su],[-dd,su],[dd,s],[-dd,s],[0,su-H-2*k],[0,s+H+2*k],[dd,su-H-2*k],[-dd,su-H-2*k],[dd,s+H+2*k],[-dd,s+H+2*k],[dx,su],[-dx,su],[dx,s],[-dx,s],[0,su-2*H-4*k],[0,s+2*H+4*k],[dx+14*k,-H/2],[-dx-14*k,-H/2]].concat(giraIntorno(34*k,62*k,9*k).map(function(z){ return [z[0]*1.3,z[1]-H/2]; })), meglio=0, minimo=1e9, j, cx, cy, tocca;
    if(ferma&&ferma.usa&&ferma.luo[il]!=null) prove=[prove[ferma.luo[il]]];
    for(j=0;j<prove.length;j++){ cx=Math.max(bordo[0]-6+W/2,Math.min(bordo[1]+6-W/2,x+prove[j][0])); cy=y+prove[j][1]+H/2; tocca=Math.abs(cx-(x+prove[j][0]))>1?W*4:0;      // un posto che va spinto dentro il bordo vale meno
      var rl=[cx,cy,W,H], il1=ingombro(rl,messi), il2=ingombro(rl,nomiS); tocca+=(il1>0?1e5+il1*40:0)+(il2>0?PESI.ln+il2*.5:0)+120*Math.max(0,lontano(rl,x,y)-s-2*k); if(scena){ var il3=ingombro(rl,scena); if(il3>0) tocca+=2600+il3*.5; }
      if(fili.length){ var il4=ingombro(rl,fili); if(il4>0) tocca+=1200+il4*4; }      // le linee delle frecce (429: lo stretto di Gibilterra; 274: Palmira)
      if(fuoriVista(rl,passoOra)) tocca+=2e5;      // durante l'avvicinamento la targa resta dentro l'inquadratura (429, telefono)
      if(tocca<minimo){ minimo=tocca; meglio=j; if(!tocca) break; } }
    cx=Math.max(bordo[0]+3+W/2,Math.min(bordo[1]-3-W/2,x+prove[meglio][0])); cx=x+dentroVista(x,cx-x,W,30); var dy=prove[meglio][1]; if(ferma&&!ferma.usa) ferma.luo[il]=meglio;
    fondo.setAttribute('x',(-W/2).toFixed(1)); fondo.setAttribute('width',W.toFixed(1)); fondo.setAttribute('height',H.toFixed(1)); t.setAttribute('y',(H*.72).toFixed(1));
    c.setAttribute('transform','translate('+(cx-x).toFixed(1)+' '+dy.toFixed(1)+')'); filo(g.insertBefore(el('path',{'class':'m-filo'},g),g.firstChild),cx-x,dy,W,H,k,false);
    messi.push([cx,y+dy+H/2,W,H]);
  });
}
/* La scena dell'evento: marce (frecce), rotte per mare (tratteggio), scontri (spade incrociate), assedi (anello) e sacchi (fiamma), disegnati sopra la carta mentre la regia la tiene vicina.
   I dati stanno in SCENE_CARTA (js/dati.js): partenza e arrivo vengono dai testi, il tracciato fra i due è schematico. A tutto schermo, e per chi ha chiesto meno animazioni, la scena resta ferma sulla carta. */
var bordo=[103,897,63,565];      // fuori dalla regia rombi e segni stanno dentro la vista normale; durante la regia la carta si può spingere fino al suo vero bordo (Edessa, Nisibi)
var stratoScena=el('g',{'class':'m-scena'},svg), COLORI_SCENA={roma:['#F1D99A','#6B1B27'],usurpatore:['#C98A2B','#4A2A12'],altri:['#35495A','#FFFBF0'],franchi:['#A9CBE6','#1F3345']};
/* un tono per ogni condottiero, sulla stessa base blu (30 dicembre 2026, l'utente: «Forse per gli arabi frecce di colore leggermente diverso (ma sempre dello stesso colore di base) per i vari condottieri?»).
   I Persiani e gli Avari della guerra con Eraclio hanno una tinta loro, perché nella scena del 711 vengono subito prima degli Arabi. La chiave sotto la carta (m-chiave) dice chi è chi */
var TINTE_CAPI={'Amr':'#27406B','Musa':'#2C6E7F','Tariq':'#5B7FA6','al-Samh':'#54558C','Abd al-Rahman':'#1B2E3C','Persiani':'#6A3B5E','Avari':'#5C5F34'};
function nomeCapo(e){ return e[3]||e[5]||''; }      // e[5]: il nome che va solo nella chiave, perché sulla carta è già scritto accanto a un'altra freccia
function coloriDi(e){ var c=COLORI_SCENA[e[1]]||COLORI_SCENA.altri, t=e[1]==='altri'&&TINTE_CAPI[nomeCapo(e)]; return t?[t,c[1]]:c; }
svg.appendChild(citta);      // le città e i loro nomi stanno sopra frecce e anelli della scena (29 dicembre 2026: il cammino di Alarico copriva Milano)
/* una marcia (dal 29 dicembre 2026 senza coda sbiadita alla partenza): un nastro sottile alla partenza e largo all'arrivo, che si scopre lungo il cammino con una maschera (il tratto della maschera è la vecchia linea, con la sua classe e i suoi tempi) */
var nNastri=0;
function nastro(via,k,col,d,pa,grosso){
  var n=via.length, sx=[], dx=[], cum=[0], i, id='mn'+(nNastri=(nNastri+1)%4000), a=via[0], z=via[n-1];
  for(i=1;i<n;i++) cum.push(cum[i-1]+Math.hypot(via[i][0]-via[i-1][0],via[i][1]-via[i-1][1]));
  for(i=0;i<n;i++){ var p=via[Math.max(0,i-1)], q=via[Math.min(n-1,i+1)], l=Math.hypot(q[0]-p[0],q[1]-p[1])||1, nx=-(q[1]-p[1])/l, ny=(q[0]-p[0])/l, w=(grosso?1.2+.55*Math.pow(cum[i]/(cum[n-1]||1),.8):.5+1.25*Math.pow(cum[i]/(cum[n-1]||1),.8))*k;
    sx.push((via[i][0]+nx*w).toFixed(2)+' '+(via[i][1]+ny*w).toFixed(2)); dx.unshift((via[i][0]-nx*w).toFixed(2)+' '+(via[i][1]-ny*w).toFixed(2)); }
  var D='M'+sx.concat(dx).join('L')+'Z', g=el('g',{mask:'url(#'+id+')'},pa), m=el('mask',{id:id,maskUnits:'userSpaceOnUse',x:-200,y:-200,width:1500,height:1100},pa);
  el('path',{'class':'marcia',d:d,pathLength:1,fill:'none',stroke:'#fff','stroke-width':(11*k).toFixed(2),'stroke-linejoin':'round'},m);
  [['f',col[0],.9],['b',col[1],.75]].forEach(function(c){ var s=el('linearGradient',{id:id+c[0],gradientUnits:'userSpaceOnUse',x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:z[0].toFixed(1),y2:z[1].toFixed(1)},pa); el('stop',{offset:0,'stop-color':c[1],'stop-opacity':c[2]},s); el('stop',{offset:.45,'stop-color':c[1]},s); });
  el('path',{d:D,transform:'translate('+(1.1*k).toFixed(2)+' '+(1.7*k).toFixed(2)+')',fill:'#1C120A','fill-opacity':.26},g);
  el('path',{d:D,fill:'url(#'+id+'f)',stroke:'url(#'+id+'b)','stroke-width':(1.5*k).toFixed(2),'stroke-linejoin':'round','paint-order':'stroke'},g);
}
function fiamma(gi){ el('path',{d:'M0 -24C5 -18 8 -14 6 -9C10 -11 9 -16 9 -16C13 -11 12 -4 6 -1C2 1 -3 1 -6 -1C-11 -4 -11 -11 -6 -15C-6 -11 -4 -10 -3 -11C-5 -16 -2 -20 0 -24Z',fill:'#C9431C',stroke:'#FBF6EA','stroke-width':1.2,'stroke-linejoin':'round','paint-order':'stroke'},gi); el('path',{d:'M.6 -17C3 -13 4.6 -10.6 3.4 -7.2C6 -8.4 6.2 -10.6 6.2 -10.6C7.6 -6.6 6 -2.8 3 -1.4C0 -.2 -3 -.4 -4.8 -2.2C-7 -5 -6.4 -8.6 -4.4 -10.6C-4 -8 -2.6 -7.4 -1.8 -8.2C-2.2 -11.6 -1 -14.6 .6 -17Z',fill:'#F08A2C'},gi); el('path',{d:'M1 -9.6C2.6 -7 3.4 -4.6 1.8 -2.4C.4 -1.2 -1.8 -1.2 -2.8 -2.6C-3.8 -4.6 -2.6 -6 -1.2 -6.4C-.6 -7.6 0 -8.4 1 -9.6Z',fill:'#FFE08A'},gi); }
function nave(pa,x,y,k,verso){      // scafo, remi, albero con la vela quadra
  var g=el('g',{'class':'punta nave',transform:'translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+(k*verso).toFixed(3)+' '+k.toFixed(3)+')'},pa), B='#2B1A0E';
  el('ellipse',{cx:0,cy:4.3,rx:9,ry:1.5,fill:'#EAF6F4','fill-opacity':.55},g);
  el('path',{d:'M-4.6 2.6L-6.4 5M-2.2 3L-4 5.2M.2 3.1L-1.6 5.3M2.6 3L.8 5.2M5 2.6L3.2 5',fill:'none',stroke:B,'stroke-width':.6,'stroke-linecap':'round'},g);
  el('path',{d:'M-8.4 -2.6Q-7.4 .4 -5.6 .6H5.2Q7.2 .3 8.8 -1.6Q8.4 3.6 4.4 3.9H-4.2Q-8 3.6 -8.4 -2.6Z',fill:'url(#ms-legno)',stroke:'#F6E9CF','stroke-width':1.6,'stroke-linejoin':'round','paint-order':'stroke'},g);
  el('path',{d:'M.4 .6V-9.6',stroke:B,'stroke-width':.8},g);
  el('path',{d:'M-4.4 -8.8H5Q6.6 -5 4.8 -1.2Q.4 -2.2 -4 -1.2Q-2.4 -5 -4.4 -8.8Z',fill:'url(#ms-vela)',stroke:B,'stroke-width':.6,'stroke-linejoin':'round'},g);
}
function puntoDi(k){ if(k&&typeof k==='object') return k; var p=(G.luoghi||{})[k]||G.citta[k]; return p?[p.x,p.y]:null; }
/* Si disegna prima dei cartellini e mette fra gli ingombri (fissi) i suoi segni e le punte delle frecce, così nomi e cartellini li evitano.
   Ordine: gli anelli degli assedi attorno ai luoghi; le frecce, che si fermano sul bordo del rombo o dell'anello e, se arrivano in più d'una nello stesso posto,
   si aprono a ventaglio; infine spade e fiamme, che si mettono accanto al luogo dalla parte libera (prima sopra, poi di lato, sotto, negli angoli).
   Il disegno dipende solo da scena, luoghi, bordo e ingrandimento: se non cambiano (a tutto schermo, trascinando la carta) si riusa quello di prima. */
/* Marce e rotte senza gomiti a zig-zag. I punti di passaggio servono a non tagliare il mare (o la terra, per le rotte): nel solo disegno
   un punto troppo vicino al precedente o al seguente (meno di 9 unità per k, cioè una decina di pixel) si salta, e ogni angolo si arrotonda con una curva,
   ma solo se la linea nuova resta sulla terra (sul mare, per le rotte). La prova è sulla costa della carta (G.terra, il tracciato m-costa): un tratto vicino
   a un punto di passaggio che già cade fuori (una città sulla riva) è tollerato per 3 unità. */
var costaPath=svg.querySelector('.m-costa'), puntoProva=svg.createSVGPoint();
function aTerra(x,y){ puntoProva.x=x; puntoProva.y=y; try{ return costaPath.isPointInFill(puntoProva); }catch(e){ return null; } }
function morbida(pp,k,terra){
  var p=pp.map(function(v){ return [v[0],v[1]]; }), dmin=9*k, i, j, l1, l2;
  function buono(x,y){ var t=aTerra(x,y); return t===null||t===terra; }
  function vicinoACattivo(x,y,ends){ for(var m=0;m<ends.length;m++) if(!buono(ends[m][0],ends[m][1]) && Math.hypot(x-ends[m][0],y-ends[m][1])<3) return true; return false; }
  function tuttiBuoni(cam,ends){ for(var m=0;m<cam.length;m++) if(!buono(cam[m][0],cam[m][1]) && !vicinoACattivo(cam[m][0],cam[m][1],ends)) return false; return true; }
  function tratto(a,b){ var l=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(2,Math.ceil(l/1.5)), out=[]; for(var m=1;m<n;m++) out.push([a[0]+(b[0]-a[0])*m/n,a[1]+(b[1]-a[1])*m/n]); return out; }
  function dist(a,b){ return Math.hypot(b[0]-a[0],b[1]-a[1]); }
  /* 1. si saltano i punti troppo vicini, dal più stretto in su, finché la scorciatoia resta dalla parte giusta della costa */
  for(;;){
    var cand=[];
    for(i=1;i<p.length-1;i++){ l1=dist(p[i-1],p[i]); l2=dist(p[i],p[i+1]); if(Math.min(l1,l2)<dmin) cand.push([Math.min(l1,l2),i]); }
    cand.sort(function(a,b){ return a[0]-b[0]; });
    for(j=0;j<cand.length;j++){ i=cand[j][1]; if(tuttiBuoni(tratto(p[i-1],p[i+1]),[p[i-1],p[i+1]])) break; }
    if(j>=cand.length) break;
    p.splice(i,1);
  }
  /* 2. ogni angolo diventa una curva (a metà del raggio se la curva intera uscirebbe dalla terra; altrimenti resta l'angolo) */
  var out=[p[0]];
  for(i=1;i<p.length-1;i++){
    var a=p[i-1], v=p[i], b=p[i+1]; l1=dist(a,v); l2=dist(v,b);
    var r=Math.min(.45*l1,.45*l2,14*k), fatto=false;
    for(var prova=0;prova<2 && r>1 && !fatto;prova++,r/=2){
      var p0=[v[0]+(a[0]-v[0])*r/l1,v[1]+(a[1]-v[1])*r/l1], p1=[v[0]+(b[0]-v[0])*r/l2,v[1]+(b[1]-v[1])*r/l2], cam=[];
      for(j=0;j<=6;j++){ var t=j/6, u=1-t; cam.push([u*u*p0[0]+2*u*t*v[0]+t*t*p1[0],u*u*p0[1]+2*u*t*v[1]+t*t*p1[1]]); }
      if(tuttiBuoni(cam,[v])){ Array.prototype.push.apply(out,cam); fatto=true; }
    }
    if(!fatto) out.push(v);
  }
  out.push(p[p.length-1]);
  return out;
}
/* scalaScena: durante lo zoom della regia la carta si ingrandisce di z volte; la scena (frecce, anelli, segni) si disegna più piccola (per z alla 0,35: 0,73 quando la carta cresce di 2,5 volte),
   così sullo schermo cresce un poco ma non diventa enorme rispetto alla carta. I rombi dei luoghi (kr) restano come sono */
var visteP={};      // l'inquadratura di ogni passo (o 's', la scena senza passi) durante la regia: nomi, croci e fuochi ci stanno dentro (378: «muore Valente» usciva a sinistra)
function fuoriVista(r,p){ var q=visteP[p!=null?p:'s']; if(!q||regia==null&&!(scalaScena<1)) return false; var m=3*(testoMin||1); return r[0]-r[2]/2<q[0]+m||r[0]+r[2]/2>q[0]+q[2]-m||r[1]-r[3]/2<q[1]+m||r[1]+r[3]/2>q[1]+q[3]-m; }
function scalaVicina(){ return scalaScena<1&&testoMin>0?scalaCitta(11.5/(11*testoMin))*(passoOra==null&&passiOra?.76:1):0; }      // quanto saranno grandi i medaglioni con l'inquadratura del passo; 0 a carta intera
var scenaFatta=null, scalaScena=1, testoMin=0;      // testoMin: durante la regia, la misura dei nomi sulle frecce (unità per k), perché sullo schermo siano di 11,5 pixel a ogni ingrandimento e su ogni schermo
function disegnaScena(sc,kr,pos,fissi,k){
  k=k||kr;
  var kt=testoMin>0?testoMin:k, ch=[kr,k,kt.toFixed(3),bordo.join()].join('|'), quale=sc;
  if(scenaFatta && scenaFatta.sc===quale && scenaFatta.l===luoghiOra && scenaFatta.ch===ch){ nucleiOra=scenaFatta.nuclei; Array.prototype.push.apply(fissi,scenaFatta.fissi); return; }
  while(stratoScena.firstChild) stratoScena.removeChild(stratoScena.firstChild);
  var nuovi=[], nuclei={}, G5=.5*k;
  for(var ic in segniCitta) if(cittaAccese[ic]) nuclei[chiave(segniCitta[ic].x,segniCitta[ic].y)]={c:mezzaCitta(ic,.6),r:0};      // frecce e segni si fermano al bordo del disegno, com'è a carta ingrandita
  pos.forEach(function(l){ var n=chiave(l.x,l.y); nuclei[n]={c:Math.max(6.3*kr,nuclei[n]?nuclei[n].c:0),r:0}; });
  nucleiOra=nuclei;
  function dentro(p){ return [Math.max(bordo[0],Math.min(bordo[1],p[0])),Math.max(bordo[2],Math.min(bordo[3],p[1]))]; }
  /* le marce si tengono solo dentro il disegno: schiacciate sul bordo della vista normale (fuori dalla regia) la costa libica diventava una riga dritta sul mare */
  function dentroCarta(p){ return [Math.max(8,Math.min(G.w-8,p[0])),Math.max(8,Math.min(G.h-8,p[1]))]; }
  function metti(r,q){ if(q!=null) r.p=q; fissi.push(r); nuovi.push(r); }      // r.p: il passo a cui appartiene; i segni di un passo non ostacolano quelli di un altro
  function suoi(lista,e){ return lista.filter(function(r){ return r.p==null||e.p==null||r.p===e.p; }); }
  sc=sc||[];
  /* una battaglia in un luogo senza città disegnata sta proprio sul luogo, e le frecce ci arrivano contro (23 dicembre 2026, l'utente: «non si capisce che Valente attacca i Goti ad Adrianopoli») */
  function centrato(e){ return e[0]==='scontro' && !(typeof e[1]==='string'&&segniCitta[e[1]]&&cittaAccese[e[1]]) && !sc.some(function(o){ return o!==e&&o[1]===e[1]&&o.p===e.p&&(o[0]==='assedio'||o[0]==='fuoco'||o[0]==='scontro'); }); }
  /* una scena a passi (PASSI_CARTA): i segni di ogni passo stanno in un gruppo suo, che la regia accende, schiarisce o nasconde */
  var gp=[]; sc.forEach(function(e){ if(e.p!=null) while(gp.length<=e.p) gp.push(el('g',{'class':'passo','data-p':gp.length},stratoScena)); });
  function dove(e){ return e.p!=null?gp[e.p]:stratoScena; }
  var anelli=[];      // gli anelli d'assedio coi loro disegni: NON appesi ai dati della scena, che cercaCitta percorre fino in fondo (un elemento della pagina dentro i dati la fa girare senza fine)
  sc.forEach(function(e){
    if(e[0]!=='assedio') return; var p=puntoDi(e[1]); if(!p) return; p=dentro(p);
    var g=el('g',{'class':'assedio',transform:'translate('+p[0]+' '+p[1]+')'},dove(e)), gi=el('g',{transform:'scale('+k+')'},g), n=chiave(p[0],p[1]); anelli.push([e,g]);
    /* l'assedio: il terrapieno attorno al luogo e la palizzata */
    if(!segniCitta[e[1]]) DISEGNI_CITTA.mura(el('g',{transform:'scale(.95)'},gi));      // una città senza medaglione suo (Alessandria, Verona, Pavia) lo prende qui: l'anello vuoto sulla costa pareva fuori posto (30 dicembre 2026, l'utente: «Alessandria è corretta come posizione?»)
    el('circle',{cx:.8,cy:1.1,r:12,fill:'none',stroke:'#1C120A','stroke-width':3.6,'stroke-opacity':.3},gi); el('circle',{r:12,fill:'none',stroke:'#5B3A1F','stroke-width':3.8},gi); el('circle',{r:12,fill:'none',stroke:'#C79B62','stroke-width':2.4},gi); el('circle',{r:12.1,fill:'none',stroke:'#4A2C15','stroke-width':3,'stroke-dasharray':'.9 1.61'},gi);
    var cs=segniCitta[e[1]], ra=cs?(scalaVicina()?15.7*cs.s*scalaVicina():Math.max(13.1*k,mezzaCitta(e[1],.75))):13.1*k; if(cs) gi.setAttribute('data-zc',(cs.s*1.12).toFixed(2));      // attorno a una città disegnata il terrapieno segue la grandezza del disegno
    (nuclei[n]=nuclei[n]||{c:0,r:0}).r=ra; metti([p[0],p[1],2*ra,2*ra,1],e.p);
  });
  sc.forEach(function(e){ if(!centrato(e)) return; var p=puntoDi(e[1]); if(!p) return; p=dentro(p); var n=chiave(p[0],p[1]); (nuclei[n]=nuclei[n]||{c:0,r:0}).r=10.4*k; e._r=[p[0],p[1],20.6*k,20.6*k,1]; metti(e._r,e.p); });
  /* un paese messo a sacco (23 dicembre 2026, l'utente: «mostra in qualche modo la Tracia che viene saccheggiata (tipo incendio?)»): la regione si scurisce e vi si accendono fuochi sparsi. I punti sono uno schema */
  sc.forEach(function(e){ if(e[0]!=='sacco') return; var g=el('g',{'class':'sacco'},dove(e)), reg=G.regioni[e[1]], kf=.62*k;
    if(reg) el('path',{d:reg.d,fill:'#6B1608','fill-opacity':.34,stroke:'#C9431C','stroke-width':.7,'stroke-opacity':.8},g);
    e[2].forEach(function(p,i){ var gi=el('g',{'class':'rogo',style:'transition-delay:'+(1.2+.22*i).toFixed(2)+'s',transform:'translate('+p[0]+' '+(p[1]+9*kf)+') scale('+kf.toFixed(3)+')'},g); el('ellipse',{cx:0,cy:-6,rx:17,ry:13,fill:'#F08A2C','fill-opacity':.30},gi); fiamma(gi); metti([p[0],p[1],17*kf,24*kf],e.p); }); });
  /* una zona di una scena sola (i Britanni liberi di Ambrosio Aureliano): la forma viene dal generatore, G.zone */
  sc.forEach(function(e){ if(e[0]!=='zona') return; var z=(G.zone||{})[e[1]]; if(!z) return;
    el('path',{'class':'zona',d:z.d,fill:tele?'none':(REGNI[z.stato]||['#6F86C4'])[0],'fill-opacity':.96},dove(e));      // con le tele la terra la dipingono loro (tele.zona); qui resta la forma, che tiene lontani i nomi (zoneOra)
    if(z.linea){ el('path',{'class':'zona-orlo',d:z.linea,'stroke-width':(6.5*k).toFixed(2)},dove(e)); el('path',{'class':'zona-linea',d:z.linea,'stroke-width':(2*k).toFixed(2),'stroke-dasharray':'0 '+(4.6*k).toFixed(2)},dove(e)); } });
  /* le tappe numerate di una marcia a più passi (quinto elemento): il gruppo del passo si riconosce da data-num e, finito il passo, resta il solo filo col numero */
  var numerata=sc.some(function(e){ return e[4]!=null; }), numeri=[];
  stratoScena.removeAttribute('data-numerata'); if(numerata){ stratoScena.setAttribute('data-numerata',''); sc.forEach(function(e){ if(e[4]!=null && e.p!=null) gp[e.p].setAttribute('data-num',''); }); }
  var frecce=[], gruppi={}, chiNumera=null, arriviN={}; sc.forEach(function(e){ if(e[4]==null) return; chiNumera=chiNumera||e[1]; arriviN[e[2][e[2].length-1]]=1; });
  sc.forEach(function(e){
    if(e[0]!=='marcia'&&e[0]!=='mare') return;
    var pp=[]; e[2].map(puntoDi).filter(Boolean).map(dentroCarta).forEach(function(p){ var u=pp[pp.length-1]; if(!u || Math.hypot(p[0]-u[0],p[1]-u[1])>.5) pp.push(p); });      // chi cade fuori dal bordo (Palmira, il Tigri, fuori dalla regia) sta sul bordo, come il suo rombo
    if(pp.length<2) return;
    var a=pp[pp.length-1], ctl=null, pts, da;
    if(pp.length===2){ var mx=(pp[0][0]+pp[1][0])/2, my=(pp[0][1]+pp[1][1])/2, nx=-(pp[1][1]-pp[0][1])*.12, ny=(pp[1][0]-pp[0][0])*.12; ctl=[mx+nx,my+ny]; da=ctl;
      pts=[]; for(var i=0;i<=16;i++){ var t=i/16, u1=1-t; pts.push([u1*u1*pp[0][0]+2*u1*t*ctl[0]+t*t*pp[1][0],u1*u1*pp[0][1]+2*u1*t*ctl[1]+t*t*pp[1][1]]); } }      // la curva, fatta a pezzetti
    else { pts=morbida(pp,k,e[0]==='marcia'); da=pts[pts.length-2]; }
    var f={e:e,pts:pts,a:a,f:Math.atan2(da[1]-a[1],da[0]-a[0]),n:nuclei[chiave(a[0],a[1])]}, c=chiave(a[0],a[1]); f.f0=f.f;
    frecce.push(f); (gruppi[c]=gruppi[c]||[]).push(f);
  });
  Object.keys(gruppi).forEach(function(c){      // frecce che arrivano nello stesso posto: almeno 60 gradi fra l'una e l'altra
    var gr=gruppi[c], it, i, u, v, d; if(gr.length<2) return; gr.sort(function(u,v){ return u.f-v.f; });
    for(it=0;it<12;it++) for(i=0;i<gr.length-1;i++){ u=gr[i]; v=gr[i+1]; d=v.f-u.f; if(d<Math.PI/3){ d=(Math.PI/3-d)/2; u.f-=d; v.f+=d; } }
  });
  /* il punto a distanza s dalla fine, camminando all'indietro lungo la spezzata: [x, y, indice dell'ultimo vertice che resta prima di lui] */
  function aRitroso(pts,s){
    for(var i=pts.length-1;i>0;i--){ var dx=pts[i][0]-pts[i-1][0], dy=pts[i][1]-pts[i-1][1], l=Math.hypot(dx,dy); if(s<=l){ var t=l?s/l:0; return [pts[i][0]-dx*t,pts[i][1]-dy*t,i-1]; } s-=l; }
    return [pts[0][0],pts[0][1],0];
  }
  /* frecce a ventaglio: l'ultimo tratto del cammino si piega piano attorno al luogo, finché arriva con l'angolo del ventaglio; l'ultimo pezzo, lungo r0, gira tutto */
  function piega(pts,a,delta,r0,r1){
    var out=[pts[pts.length-1]], sd=0, i, m, n;
    for(i=pts.length-1;i>0;i--){ var p=pts[i], q=pts[i-1], l=Math.hypot(p[0]-q[0],p[1]-q[1]); n=sd<r1?Math.max(1,Math.ceil(l/1.5)):1;
      for(m=1;m<=n;m++){ var t=m/n, x=p[0]+(q[0]-p[0])*t, y=p[1]+(q[1]-p[1])*t, dd=sd+l*t, w=dd<=r0?1:dd>=r1?0:(r1-dd)/(r1-r0); w=w*w*(3-2*w);
        var c=Math.cos(delta*w), sn=Math.sin(delta*w), dx=x-a[0], dy=y-a[1]; out.push([a[0]+dx*c-dy*sn,a[1]+dx*sn+dy*c]); }
      sd+=l; }
    return out.reverse();
  }
  /* La freccia: la linea finisce alla base della punta (mai oltre) e la punta prosegue l'ultimo tratto della linea, nella sua stessa direzione.
     Se la punta si ferma prima per non coprire un rombo o un anello, la linea si accorcia con lei. Punta lunga 8,5 e larga 9,2 unità per k; linea di 3,8 col bordo */
  frecce.forEach(function(f){
    var e=f.e, pts=f.pts, num=e[4]!=null, L=8.5*k, ux=Math.cos(f.f), uy=Math.sin(f.f), n=f.n, s=0, i, col=coloriDi(e), cl=e[0]==='mare'?'mare':'marcia';
    var lungo=0, ventaglio=gruppi[chiave(f.a[0],f.a[1])].length>1;
    for(i=1;i<pts.length;i++) lungo+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    if(lungo<12*k){ if(!num) return; L=lungo*.45; }      // un passaggio più corto della sua punta non si vede, salvo una tappa numerata (lo stretto di Gibilterra): allora la punta è piccola
    if(ventaglio && !num && Math.abs(f.f-f.f0)>.01){ var r1=Math.min(lungo*.8,40*k); pts=piega(pts,f.a,f.f-f.f0,r1*.4,r1); }
    if(n&&n.r) s=n.r+1.2*k; else if(n&&n.c) s=n.c/Math.max(Math.abs(ux),Math.abs(uy))+1.2*k; else if(ventaglio) s=4*k;      // la punta si ferma sul bordo di ciò che sta nel punto
    /* 30 dicembre 2026: se il cammino di una tappa numerata fa gomito a meno di una punta dalla fine (Ceuta-Gibilterra), la punta va dritta al luogo d'arrivo, e si accorcia se serve:
       prima proseguiva il tratto di là dal gomito e guardava altrove */
    var pu=pts[pts.length-1], gomito=false, ult=0, fu=Math.atan2(pu[1]-pts[pts.length-2][1],pu[0]-pts[pts.length-2][0]);
    if(num && !(n&&n.r)){ for(i=pts.length-1;i>0 && Math.cos(Math.atan2(pts[i][1]-pts[i-1][1],pts[i][0]-pts[i-1][0])-fu)>.8;i--) ult+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
      if(i>0 && ult<s+L+1.5*k){ gomito=true; s=0; L=Math.min(L,Math.max(ult,5.5*k)); } }
    /* fra la partenza e il bordo dell'anello non c'è posto per la punta (Gibilterra e la battaglia del 711): resta la linea che entra nell'anello, senza una punta storta infilata in mezzo */
    var senza=!!(num && n && n.r && lungo<s+L+.5*k); if(senza){ s=lungo*.15; L=0; }
    var altri=suoi(fissi,e);
    /* b: la cima della punta; via: la linea, che finisce alla base */
    var b, via, ang, ingo;
    function prova(){
      var q=aRitroso(pts,s+L), j, pr; via=pts.slice(0,q[2]+1); via.push([q[0],q[1]]);
      for(j=via.length-2;j>0 && Math.hypot(via[j][0]-q[0],via[j][1]-q[1])<.6;j--);      // la direzione dell'ultimo tratto vero, non di un pezzetto di mezza unità
      pr=via[j]; ang=Math.atan2(q[1]-pr[1],q[0]-pr[0]); if(gomito){ ang=Math.atan2(pu[1]-q[1],pu[0]-q[0]); L=Math.max(3*k,Math.hypot(pu[0]-q[0],pu[1]-q[1])); }
      var ca=Math.cos(ang), sa=Math.sin(ang); b=[q[0]+ca*L,q[1]+sa*L];
      var xs=[0], ys=[0];      // ingombro della punta: i tre vertici del triangolo, ruotati, attorno alla cima
      [[-8.5,-4.6],[-8.5,4.6]].forEach(function(v){ xs.push((v[0]*ca-v[1]*sa)*k); ys.push((v[0]*sa+v[1]*ca)*k); });
      var x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys);
      ingo=[b[0]+(x0+x1)/2,b[1]+(y0+y1)/2,x1-x0+1.3*k,y1-y0+1.3*k];
      return ingombro(ingo,altri);
    }
    /* se tocca ancora un segno vicino si ferma un po' prima, ma MAI più di un quarto della strada: prima arretrava finché trovava posto, e la marcia di Alarico su Roma si fermava ad Aquileia (23 dicembre 2026, l'utente) */
    var s0=s, sMax=num?s0:Math.min(s0+14*k,Math.max(s0,lungo*.25),lungo-L-4*k), bs=s0, bt=prova(), pt;
    while(bt>0 && s+1.5*k<=sMax){ s+=1.5*k; pt=prova(); if(pt<bt-.01){ bt=pt; bs=s; } }
    if(s!==bs){ s=bs; prova(); }
    /* anche la partenza non copre il rombo o l'anello del luogo da cui si muove: il tratto comincia sul loro bordo */
    var n0=num?null:nuclei[chiave(pts[0][0],pts[0][1])];
    if(n0 && via.length>1){ var vx=via[1][0]-via[0][0], vy=via[1][1]-via[0][1], vl=Math.hypot(vx,vy)||1, resta=n0.r?n0.r+1.2*k:n0.c/Math.max(Math.abs(vx/vl),Math.abs(vy/vl))+1.2*k;
      for(i=1;i<via.length-1||(i===via.length-1&&resta<Math.hypot(via[i][0]-via[i-1][0],via[i][1]-via[i-1][1])-3*k);i++){      // l'ultimo tratto deve restare lungo almeno un poco
        var l=Math.hypot(via[i][0]-via[i-1][0],via[i][1]-via[i-1][1]);
        if(resta<l){ via=[[via[i-1][0]+(via[i][0]-via[i-1][0])*resta/l,via[i-1][1]+(via[i][1]-via[i-1][1])*resta/l]].concat(via.slice(i)); break; }
        resta-=l; } }      // se il cammino è troppo corto resta com'è
    var d='M'+via.map(function(v){ return v[0].toFixed(1)+' '+v[1].toFixed(1); }).join('L'), pa=dove(e);
    var gn=pa;
    if(numerata){      // nelle scene numerate il nastro largo vive solo nel passo in corso; dopo resta un filo sottile (dal 30 dicembre 2026 anche per le marce dei Romani: prima perdevano la punta ma restavano larghe, due monconi; l'utente: «E le frecce precedenti?»)
      var filo=el('g',{'class':num||e[1]==='roma'?'filo':e[1]!==chiNumera?'filo extra altro':'filo extra'},pa), dt='M'+pts.map(function(v){ return v[0].toFixed(1)+' '+v[1].toFixed(1); }).join('L'), dn=d; d=dt; if(cl==='marcia'){ el('path',{d:d,fill:'none',stroke:col[1],'stroke-width':(3.4*k).toFixed(2),'stroke-linecap':'round','stroke-linejoin':'round'},filo); el('path',{d:d,fill:'none',stroke:col[0],'stroke-width':(1.5*k).toFixed(2),'stroke-linecap':'round','stroke-linejoin':'round'},filo); }
      else { el('path',{d:d,fill:'none',stroke:col[1],'stroke-width':(3.6*k).toFixed(2),'stroke-linecap':'round'},filo); el('path',{d:d,fill:'none',stroke:col[0],'stroke-width':(1.9*k).toFixed(2),'stroke-dasharray':(2.6*k).toFixed(1)+' '+(2*k).toFixed(1)},filo); }
      d=dn; if(num) numeri.push({e:e,a:f.via0=pts[pts.length-1],n:e[4],k:e[2][e[2].length-1],corta:lungo<12*k});
      if(cl==='marcia'){ gn=el('g',{'class':num||e[1]==='roma'?'nv':'nv extra'},pa); }
    }
    if(cl==='marcia'){ nastro(via,k,col,d,gn,num); }
    else {
      el('path',{'class':cl+' sotto',d:d,pathLength:1,fill:'none',stroke:col[1],'stroke-width':(3.8*k).toFixed(2),'stroke-linecap':'round','stroke-linejoin':'round'},pa);
      el('path',{'class':cl,d:d,pathLength:1,fill:'none',stroke:col[0],'stroke-width':(2*k).toFixed(2),'stroke-linecap':'round','stroke-linejoin':'round'},pa);
      if(lungo>46*k){ var qn=aRitroso(via,lungo*.42), vn=via[qn[2]+1]||via[via.length-1], versoN=vn[0]<via[qn[2]][0]?-1:1; nave(pa,qn[0],qn[1],k,versoN); metti([qn[0],qn[1]-1.5*k,17*k,15*k],e.p); }      // la nave dice che si va per mare: non è il ritratto di una nave
    }
    if(!senza) el('path',{'class':num||!numerata||e[1]==='roma'?'punta':'punta extra',d:'M0 0L-9.4 -5.2Q-7.6 0 -9.4 5.2Z',transform:'translate('+b[0].toFixed(2)+' '+b[1].toFixed(2)+') rotate('+(ang*180/Math.PI).toFixed(1)+') scale('+(k*L/(8.5*k))+')',fill:col[0],stroke:col[1],'stroke-width':1.2,'stroke-linejoin':'round'},pa);
    if(!senza) metti(ingo,e.p); f.via=via; f.col=col;
  });
  anelli.forEach(function(a){ var e=a[0]; if(sc.some(function(o){ var q=o[2]; return (o[0]==='marcia'||o[0]==='mare')&&o.p===e.p&&q.indexOf(e[1])>0&&q.indexOf(e[1])<q.length-1; })) a[1].parentNode.appendChild(a[1]); });      // una città assediata lungo il cammino, non alla fine (Aquileia nel 452), sta sopra la freccia, che prima la tagliava
  /* i numeri delle tappe: un tondo nel punto d'arrivo, spostato di poco se lì c'è già un tondo, una città o un rombo */
  var messiN=[], nominati={}, tondi={}, volteN={}, VERSO_N={tangeri:[-1,0],orleans:[-1,0],ctesifonte:[-1,1],samarra:[-1,0],aquileia:rettoSvg().width<620?[1,-1]:null}, CORTI_N=rettoSvg().width<620?{samarra:'',goti403:'',tibisco:'Tibisco'}:{};      // CORTI_N: su una carta stretta il nome lungo di un tondo si accorcia o si toglie (il testo del passo lo dice già). VERSO_N: Tangeri sta sull'oceano, non sulla punta della Spagna; su una carta stretta Aquileia sta sopra la strada, perché sotto finisce la freccia del ritorno (402); Orléans a sinistra, perché a destra partono le frecce verso i Campi Catalaunici; volteN: quante volte la marcia torna in un luogo (il tondo «1·6» è più largo)
  numeri.forEach(function(q){ if(typeof q.k==='string') volteN[q.k]=(volteN[q.k]||0)+1; });
  function nomeN(k){ var lu=typeof k==='string'&&((G.luoghi||{})[k]||G.citta[k]), n=k in CORTI_N?CORTI_N[k]:lu&&(lu.n||lu.nome); return n&&!(segniCitta[k]&&cittaAccese[k])?n:''; }
  numeri.forEach(function(q){
    var rr=7.4*kt, p=q.a, base=q.corta?rr*3.4:0, prove=[[0,0]], j, m, gia=typeof q.k==='string'?tondi[q.k]:null, testoN=gia?gia.n+'·'+q.n:String(q.n);
    if(base) prove=[]; [[1,-1],[-1,-1],[1,1],[-1,1],[0,-1],[1,0],[-1,0],[0,1]].forEach(function(d){ var l=Math.hypot(d[0],d[1]); [base||rr*1.5,(base||rr*1.5)+rr*1.6,(base||rr*1.5)+rr*3.2,(base||rr*1.5)+rr*5].forEach(function(v){ prove.push([d[0]/l*v,d[1]/l*v]); }); });
    var best=null, minimo=1e12, altri=suoi(fissi,q.e).concat(fissi.filter(function(r){ return r[4]===1&&r.p>q.e.p; }));      // il tondo resta anche nei passi dopo: lascia posto alle spade che verranno (402, telefono: «Aquileia» sopra Verona)
    /* dal 29 dicembre 2026 il posto si sceglie per il tondo e per il nome insieme, a destra o a sinistra (507: sul telefono «1·6 Tours» copriva «Vouillé») */
    var nomeQ=nomeN(q.k), largoN=nomeQ?nomeQ.length*5.8*kt+3*kt:0, mezzoN=volteN[q.k]>1?rr*1.75:rr, verso=VERSO_N[q.k], lato=1, scatola=null;
    for(j=0;j<prove.length;j++){ if(verso&&!(prove[j][0]*verso[0]>0&&(verso[1]?prove[j][1]*verso[1]>0:Math.abs(prove[j][1])<rr*.1))) continue;
      var r=[p[0]+prove[j][0],p[1]+prove[j][1],2*rr,2*rr]; (verso?[verso[0]]:r[0]>G.w*.8?[-1]:nomeQ?[1,-1]:[1]).forEach(function(la){
        var in0=la>0?r[0]-mezzoN:r[0]-mezzoN-largoN, tutto=[in0+mezzoN+largoN/2,r[1],2*mezzoN+largoN,2*rr];
        m=ingombro(tutto,messiN)*50+ingombro(r,altri)+(nomeQ?ingombro([r[0]+la*(mezzoN+largoN/2),r[1],largoN,rr*1.8],altri)*.6:0)+Math.hypot(prove[j][0],prove[j][1])*.05+(la<0?.4*kt:0)+(fuoriVista(tutto,q.e.p)?4000*kt*kt:0); if(m<minimo){ minimo=m; best=r; lato=la; scatola=tutto; } }); }
    if(gia){ best=gia.r; lato=gia.lato; } else { messiN.push(scatola); best.num=1; best[2]=2*mezzoN; metti(best,q.e.p); if(typeof q.k==='string') tondi[q.k]={n:q.n,r:best,lato:lato}; }
    var sopra=dove(q.e); if(q.e.p!=null){ sopra=el('g',{'class':'passo','data-p':q.e.p},stratoScena); sopra.setAttribute('data-num',''); }      // i tondi stanno sopra tutti i fili, anche dei passi seguenti
    var g=el('g',{'class':'num',transform:'translate('+best[0].toFixed(1)+' '+best[1].toFixed(1)+')'},sopra);
    if(Math.hypot(best[0]-p[0],best[1]-p[1])>rr*1.2) el('path',{d:'M0 0L'+(p[0]-best[0]).toFixed(1)+' '+(p[1]-best[1]).toFixed(1),stroke:'#35495A','stroke-width':(1*kt).toFixed(2),fill:'none'},g);
    if(gia) el('rect',{x:(-rr*1.75).toFixed(2),y:(-rr).toFixed(2),width:(rr*3.5).toFixed(2),height:(2*rr).toFixed(2),rx:rr.toFixed(2),fill:'#FFFBF0',stroke:'#35495A','stroke-width':(1.5*kt).toFixed(2)},g); else el('circle',{r:rr.toFixed(2),fill:'#FFFBF0',stroke:'#35495A','stroke-width':(1.5*kt).toFixed(2)},g);
    el('text',{'text-anchor':'middle',y:(3.3*kt).toFixed(2),'font-size':(9.6*kt).toFixed(2)},g).textContent=testoN;
    var nome=nomeQ; if(nome&&(gia||!nominati[q.k])){ nominati[q.k]=1; var sx=lato<0; el('text',{'class':'nome-n',x:((sx?-1:1)*(mezzoN+3*kt)).toFixed(1),y:(3.6*kt).toFixed(1),'text-anchor':sx?'end':'start','font-size':(10.5*kt).toFixed(2),stroke:'#FFFBF0','stroke-width':(3*kt).toFixed(2),'paint-order':'stroke'},g).textContent=nome; var lw=String(nome).length*5.8*kt, rNome=[best[0]+(sx?-1:1)*(mezzoN+lw/2),best[1],lw,rr*1.8]; rNome.num=1; metti(rNome,q.e.p); }
  });
  var ost=fissi.slice();      // spade e fiamme evitano anche i nomi, al loro posto di sempre
  nomiPos.forEach(function(np){ ost.push(rettoNomeOra(np)); });
  cittaPos.forEach(function(cp){ if(rzOra<1&&!cittaAccese[cp.id]) return; ost.push(rettoCittaOra(cp)); });
  /* Il nome sulla freccia (quarto elemento di una marcia: «Unni», «Ezio»): orizzontale, accanto alla linea (sopra, sotto o di lato), nel punto del cammino dove copre di meno
     le altre linee, i segni, i rombi e i nomi; si prova dal mezzo verso i capi. Diventa un ingombro anche lui, così spade e fiamme lo evitano */
  var linee=[], etichette=[];
  frecce.forEach(function(f){ if(!f.via) return; for(var i=1;i<f.via.length;i++){ var a=f.via[i-1], b2=f.via[i], l=Math.hypot(b2[0]-a[0],b2[1]-a[1]), n=Math.max(1,Math.ceil(l/(4*k)));
    for(var m=0;m<=n;m++){ var ql=[a[0]+(b2[0]-a[0])*m/n,a[1]+(b2[1]-a[1])*m/n,4.4*k,4.4*k]; if(f.e.p!=null) ql.p=f.e.p; if(f.e[4]!=null) ql.num=1; linee.push(ql); } } });
  frecce.forEach(function(f){
    var nome=f.e[3]; if(!nome||!f.via||f.via.length<2) return;
    var t=el('text',{'class':'m-nome-freccia','text-anchor':'middle','font-size':(11*kt).toFixed(2),'stroke-width':(3.2*kt).toFixed(2),fill:f.col===COLORI_SCENA.franchi?'#DCEBFA':'#FFF6DF'},dove(f.e)); t.textContent=nome;
    var W=0; try{ W=t.getComputedTextLength(); }catch(x){} if(!(W>2)) W=nome.length*6.1*kt; W+=3*kt; var H=12.5*kt;
    var cum=[0], i; for(i=1;i<f.via.length;i++) cum.push(cum[i-1]+Math.hypot(f.via[i][0]-f.via[i-1][0],f.via[i][1]-f.via[i-1][1]));
    var L=cum[cum.length-1], meglio=null, minimo=1e12, ostF=suoi(ost,f.e).concat(messiN), linF=suoi(linee,f.e);      // messiN: i tondi dei passi già fatti restano in vista (451: «Attila» sotto il 3 di Metz)
    [.5,.4,.6,.3,.7,.22,.78,.14].forEach(function(fr){
      var s=L*fr; for(i=1;i<cum.length-1&&cum[i]<s;i++); var u=(s-cum[i-1])/((cum[i]-cum[i-1])||1), x=f.via[i-1][0]+(f.via[i][0]-f.via[i-1][0])*u, y=f.via[i-1][1]+(f.via[i][1]-f.via[i-1][1])*u;
      [[0,-(H/2+3*k)],[0,H/2+3*k],[W/2+3.5*k,0],[-(W/2+3.5*k),0],[0,-(H*1.25+3*k)],[0,H*1.25+3*k],[W/2+10*k,-H*.7],[-(W/2+10*k),-H*.7],[W/2+10*k,H*.7],[-(W/2+10*k),H*.7]].forEach(function(o,j){
        var r=[x+o[0],y+o[1],W,H], c=3*ingombro(r,ostF)+ingombro(r,linF)+(r[0]-W/2<bordo[0]-4||r[0]+W/2>bordo[1]+4||r[1]-H/2<bordo[2]-4||r[1]+H/2>bordo[3]+4?400*k*k:0)+(fuoriVista(r,f.e.p)?4000*kt*kt:0)+Math.abs(fr-.5)*4*k+(j<4?j*.3:4+j)*k;
        if(c<minimo){ minimo=c; meglio=r; } });
    });
    t.setAttribute('x',meglio[0].toFixed(1)); t.setAttribute('y',(meglio[1]+H*.34).toFixed(1)); metti(meglio,f.e.p); ost.push(meglio); etichette.push(meglio);
  });
  /* scritte del passo (23 dicembre 2026): il nome del luogo di una battaglia, di un assedio o di un incendio che non è una città già segnata, e i «detti» (['detto', luogo o [x,y], testo]): una frase breve
     della didascalia messa sulla carta. Si piazzano dove coprono meno */
  function scritta(e,p,testo,cl,posti,piu){
    var g=el('g',{'class':cl},dove(e)), t=el('text',{'text-anchor':'middle','font-size':((cl==='detto'?10.6:11.6)*kt).toFixed(2)},g), W=0, H=15*kt, m=1e12, b=null, oo=suoi(ost,e).concat(messiN), ol=suoi(linee,e); t.textContent=testo;
    try{ W=t.getComputedTextLength(); }catch(x){} if(!(W>2)) W=testo.length*5.9*kt; W+=(cl==='detto'?11:4)*kt; if(cl==='detto') H=17*kt;
    posti(W,H).forEach(function(o,j){ var r=[p[0]+o[0],p[1]+o[1],W,H], c=3*ingombro(r,oo)+ingombro(r,ol)+j*.4*k+(fuoriVista(r,e.p)?4000*kt*kt:0)+(r[0]-W/2<bordo[0]-4||r[0]+W/2>bordo[1]+4||r[1]-H/2<bordo[2]-4||r[1]+H/2>bordo[3]+4?400*k*k:0); if(c<m){ m=c; b=r; } });
    if(piu && m>12*k*k) piu(W,H).forEach(function(o,j){ var r=[p[0]+o[0],p[1]+o[1],W,H], c=3*ingombro(r,oo)+ingombro(r,ol)+(5+j*.4)*k+(fuoriVista(r,e.p)?4000*kt*kt:0); if(c<m){ m=c; b=r; } });      // posti più larghi, solo se nei primi la scritta resta coperta (732 sul telefono: «Poitiers» sotto le spade)
    if(cl==='detto') g.insertBefore(el('rect',{x:(b[0]-W/2).toFixed(1),y:(b[1]-H/2).toFixed(1),width:W.toFixed(1),height:H.toFixed(1),rx:(3*kt).toFixed(1),fill:'#FFFBF0','fill-opacity':.95,stroke:'#B98F45','stroke-width':(.8*kt).toFixed(2)}),t);
    t.setAttribute('x',b[0].toFixed(1)); t.setAttribute('y',(b[1]+H*(cl==='detto'?.23:.27)).toFixed(1)); metti(b,e.p); ost.push(b); etichette.push(b);
  }
  /* il nome di una gente scritto sulla sua terra, come nelle carte storiche: la prima riga in lettere maiuscole larghe, la seconda in corsivo (['terra', luogo, nome, seguito]) */
  function nomeTerra(e,p){
    var g=el('g',{'class':'terra'},dove(e)), t=el('text',{'class':'grande','text-anchor':'middle','font-size':(13.4*kt).toFixed(2)},g), u=el('text',{'class':'piccolo','text-anchor':'middle','font-size':(12.6*kt).toFixed(2)},g), W=0, H=31*kt, m=1e12, b=null, oo=suoi(ost,e).concat(messiN);
    t.textContent=e[2]; u.textContent=e[3]||''; try{ W=Math.max(t.getComputedTextLength(),u.getComputedTextLength()); }catch(x){} W=Math.max(W,e[2].length*11.8*kt,(e[3]||'').length*6.2*kt)+9*kt;      // la misura del testo può mancare (gruppo spento) e non conta mai lo spazio fra le maiuscole né l'alone: sul telefono «Aureliano» finiva sotto «Sassoni»
    [[0,0],[0,H/2],[0,-H/2],[W/6,0],[-W/6,0],[W/6,H/2],[-W/6,H/2],[W/6,-H/2],[-W/6,-H/2],[W/3,0],[-W/3,0],[W/3,H/2],[-W/3,H/2],[0,H],[0,-H]].forEach(function(o,j){ var r=[p[0]+o[0],p[1]+o[1],W,H], c=3*ingombro(r,oo)+j*.4*k+(fuoriVista(r,e.p)?4000*kt*kt:0); if(c<m){ m=c; b=r; } });
    t.setAttribute('x',b[0].toFixed(1)); t.setAttribute('y',(b[1]-2.2*kt).toFixed(1)); u.setAttribute('x',b[0].toFixed(1)); u.setAttribute('y',(b[1]+11.8*kt).toFixed(1)); metti(b,e.p); ost.push(b); etichette.push(b);
  }
  function attorno(rx,ry){ return function(W,H){ var a=rx+W/2+1.5*k, b=ry+H/2+k; return [[0,b],[a,0],[-a,0],[0,-b],[a*.8,b*.8],[-a*.8,b*.8],[a*.8,-b*.8],[-a*.8,-b*.8]]; }; }
  var gia={}; sc.forEach(function(e){ var ql=(G.luoghi||{})[e[1]]; if(e.p==null && (e[0]==='detto' || !ql || pos.some(function(l){ return Math.hypot(l.x-ql.x,l.y-ql.y)<4; }))) return;      // senza passi il nome si scrive solo dove non c'è già un cartellino (312: Verona)
    if(e[0]==='terra'){ var pt=puntoDi(e[1]); if(pt&&e.p!=null) nomeTerra(e,pt); return; }
    if(e[0]==='detto'){ var pd=puntoDi(e[1]); if(pd) scritta(e,pd,e[2],'detto',function(W,H){ return [[0,0],[0,H],[0,-H],[W/4,H],[-W/4,H],[W/4,-H],[-W/4,-H],[0,2*H],[0,-2*H]]; },function(W,H){ var a=W/2+15*k; return [[-a,0],[a,0],[-a,H*.8],[a,H*.8],[-a,-H*.8],[a,-H*.8],[-a*1.3,0],[a*1.3,0],[0,3*H],[0,-3*H]]; }); return; }
    if((e[0]!=='scontro'&&e[0]!=='assedio'&&e[0]!=='fuoco')||e[2]===0||typeof e[1]!=='string'||scritte[e[1]]&&cittaAccese[e[1]]||gia[e.p+e[1]]||arriviN[e[1]]) return;
    var q=(G.luoghi||{})[e[1]]||G.citta[e[1]]; if(!q) return; gia[e.p+e[1]]=1; var pq=dentro([q.x,q.y]), mz=e[0]==='assedio'?13.4*k:e._r?10.4*k:4*k; scritta(e,pq,q.nome,'m-nome-scena',attorno(mz,mz)); });
  sc.forEach(function(e){
    var tipo=e[0]; if(tipo!=='scontro'&&tipo!=='fuoco'&&tipo!=='morte') return; var p=puntoDi(e[1]); if(!p) return; p=dentro(p);
    if(tipo==='morte'){      // una morte che conta nel racconto (Stilicone, Alarico): una croce in un tondo chiaro, accanto al luogo
      var mw=8.6*k, cm=Math.max(nucleoDi(p[0],p[1]),4*k)+G5, prm=[[0,-(cm+mw)],[cm+mw,0],[-(cm+mw),0],[0,cm+mw]], jm, rm, best=0, bm=1e9, latoN=0, cpN=null; if(typeof e[1]==='string'&&segniCitta[e[1]]&&cittaAccese[e[1]]) cittaPos.forEach(function(cp){ if(cp.id===e[1]){ latoN=cp.lato; cpN=cp; } });      // latoN: dalla parte del nome della città la croce non ci va (408: Ravenna)
      for(jm=0;jm<prm.length;jm++){ rm=[p[0]+prm[jm][0],p[1]+prm[jm][1],2*mw,2*mw,1]; var tm=ingombro(rm,suoi(ost,e).concat(messiN))+ingombro(rm,suoi(linee,e))+(prm[jm][0]*latoN>0?1e5:0)+(fuoriVista(rm,e.p)?1e6:0); if(tm<bm){ bm=tm; best=jm; if(!tm) break; } }
      rm=[p[0]+prm[best][0],p[1]+prm[best][1],2*mw,2*mw,1]; metti(rm,e.p); ost.push(rm);
      var gm=el('g',{'class':'morte',transform:'translate('+rm[0].toFixed(1)+' '+rm[1].toFixed(1)+')'},dove(e)), gmi=el('g',{transform:'scale('+k+')'},gm);
      gm._alt=altriPosti(p,cm+mw,cm+mw,[0,0]); gm._r=rm; gm._lc=[0,0]; gm._cp=cpN;
      if(typeof e[2]==='string'){      // accanto alla croce il nome di chi muore: viaggia con lei (29 dicembre 2026: le croci mute)
        var lm=e[2].length*6.4*kt, dxm=mw+2*kt+lm/2, posm=[[dxm,0],[-dxm,0],[0,mw+9*kt],[0,-(mw+9*kt)],[dxm,mw*.9],[-dxm,mw*.9],[dxm,-mw*.9],[-dxm,-mw*.9],[lm*.4,-(mw+9*kt)],[-lm*.4,-(mw+9*kt)],[lm*.4,mw+9*kt],[-lm*.4,mw+9*kt]], om=suoi(ost,e).concat(messiN), olm=suoi(linee,e), rn=null, mm=1e12;      // a destra, a sinistra, sotto o sopra: dove copre meno
        posm.forEach(function(o,j){ var q=[rm[0]+o[0],rm[1]+o[1],lm,15*kt], c=3*ingombro(q,om)+ingombro(q,olm)+j*.3*kt+(fuoriVista(q,e.p)?4000*kt*kt:0)+(q[0]+lm/2>bordo[1]||q[0]-lm/2<bordo[0]?400*kt*kt:0); if(c<mm){ mm=c; rn=q; } });
        var gn=el('g',{'class':'m-nome-scena'},gm), tn=el('text',{x:(rn[0]-rm[0]).toFixed(1),y:(rn[1]-rm[1]+4*kt).toFixed(1),'text-anchor':'middle','font-size':(11.6*kt).toFixed(2)},gn); tn.textContent=e[2]; gm._nome={r:rn,t:tn,posti:posm,giu:4*kt};
        metti(rn,e.p); ost.push(rn); etichette.push(rn); }
      el('circle',{cx:.8,cy:1.2,r:8.2,fill:'#1C120A','fill-opacity':.32},gmi); el('circle',{r:7.6,fill:'url(#ms-carta)',stroke:'#7A1F2B','stroke-width':1.4},gmi); el('circle',{r:6.1,fill:'none',stroke:'#A9843F','stroke-width':.5},gmi); el('path',{d:'M0 -4.8V5M-3.4 -1.6H3.4',fill:'none',stroke:'#6B1B27','stroke-width':1.9,'stroke-linecap':'round'},gmi);
      return;
    }
    var scontro=tipo==='scontro', sw=(scontro?10.3:12.6)*k, sh=(scontro?10.3:13.1)*k, lc=scontro?[0,-15]:[1,-11.5], c=Math.max(nucleoDi(p[0],p[1]),4*k)+G5, ox=c+sw, oy=c+sh;
    var prove=[[0,-oy],[ox,0],[-ox,0],[0,oy],[.76*ox,-.76*oy],[-.76*ox,-.76*oy],[.76*ox,.76*oy],[-.76*ox,.76*oy]], meglio=0, minimo=1e9, j, r, t;      // in diagonale basta stare a tre quarti: a distanza piena la fiamma di Roma finiva in Abruzzo
    var fermo=e._r, ostS=suoi(ost,e); if(fermo){ prove=[[0,0]]; }
    for(j=0;j<prove.length;j++){ r=[p[0]+prove[j][0],p[1]+prove[j][1],2*sw,2*sh,scontro?1:0];
      t=ingombro(r,ostS)+(r[0]-sw<bordo[0]-6||r[0]+sw>bordo[1]+6||r[1]-sh<bordo[2]-6||r[1]+sh>bordo[3]+6?500*k:0);      // fuori dal bordo vale meno
      if(t<minimo){ minimo=t; meglio=j; if(!t) break; } }
    r=[p[0]+prove[meglio][0],p[1]+prove[meglio][1],2*sw,2*sh,scontro?1:0]; if(!fermo) metti(r,e.p); ost.push(r); delete e._r;
    var g=el('g',{'class':tipo,transform:'translate('+(r[0]-lc[0]*k).toFixed(1)+' '+(r[1]-lc[1]*k).toFixed(1)+')'},dove(e)), gi=el('g',{transform:'scale('+k+')'},g);
    if(!fermo) g._alt=altriPosti(p,ox,oy,[lc[0]*k,lc[1]*k]); g._r=r; g._lc=[lc[0]*k,lc[1]*k];      // i posti di riserva, se poi una scritta finisce sotto (sistemaSegni)
    if(scontro){ el('circle',{cx:.9,cy:-13.6,r:10.2,fill:'#1C120A','fill-opacity':.34},gi); el('circle',{r:9.5,cy:-15,fill:'url(#ms-carta)',stroke:'#7A1F2B','stroke-width':1.7},gi); el('circle',{r:7.9,cy:-15,fill:'none',stroke:'#B98F45','stroke-width':.55},gi);      // due spade incrociate, piene, con l'alone del disco dove si incrociano (24 novembre 2026: lo stesso disegno di SPADA in js/infografiche.js)
      var gs=el('g',{transform:'translate(0 -14.6) scale(.69)'},gi); [-45,45].forEach(function(a){ el('path',{d:SPADA,transform:'rotate('+a+')',fill:'#8E2A2A',stroke:'#FBF6EA','stroke-width':1.1,'stroke-linejoin':'round','paint-order':'stroke'},gs); }); }
    else el('path',{d:'M0 -24C5 -18 8 -14 6 -9C10 -11 9 -16 9 -16C13 -11 12 -4 6 -1C2 1 -3 1 -6 -1C-11 -4 -11 -11 -6 -15C-6 -11 -4 -10 -3 -11C-5 -16 -2 -20 0 -24Z',fill:'#C9431C',stroke:'#FBF6EA','stroke-width':1.2,'stroke-linejoin':'round','paint-order':'stroke'},gi), el('path',{d:'M.6 -17C3 -13 4.6 -10.6 3.4 -7.2C6 -8.4 6.2 -10.6 6.2 -10.6C7.6 -6.6 6 -2.8 3 -1.4C0 -.2 -3 -.4 -4.8 -2.2C-7 -5 -6.4 -8.6 -4.4 -10.6C-4 -8 -2.6 -7.4 -1.8 -8.2C-2.2 -11.6 -1 -14.6 .6 -17Z',fill:'#F08A2C'},gi), el('path',{d:'M1 -9.6C2.6 -7 3.4 -4.6 1.8 -2.4C.4 -1.2 -1.8 -1.2 -2.8 -2.6C-3.8 -4.6 -2.6 -6 -1.2 -6.4C-.6 -7.6 0 -8.4 1 -9.6Z',fill:'#FFE08A'},gi);
  });
  assediScala(); scenaFatta={sc:quale,l:luoghiOra,ch:ch,fissi:nuovi,nuclei:nuclei,etichette:etichette,linee:linee};      // i nomi sulle frecce contano come scritte per sistemaSegni
  if(gp.length) classiPassi(passoInVista());      // ridisegnata durante la regia (cambia l'ingrandimento), la scena tiene il passo in corso
}
/* posti di riserva di un segno attorno al suo luogo p: le otto direzioni a una e a una volta e mezza la distanza; lc è lo scarto fra il centro del segno e il punto del suo disegno */
function altriPosti(p,ox,oy,lc){ var out=[]; [1,1.55].forEach(function(m){ [[0,-1],[1,0],[-1,0],[0,1],[.76,-.76],[-.76,-.76],[.76,.76],[-.76,.76]].forEach(function(d){ out.push([p[0]+d[0]*ox*m-lc[0],p[1]+d[1]*oy*m-lc[1]]); }); }); return out; }
/* Le battaglie, i fuochi e le croci non coprono le scritte (richiesta dell'utente, 23 novembre 2026). Si piazzano prima di nomi, città e cartellini, che poi li evitano;
   ma quando una scritta non trova un posto libero si mette dove copre di meno, anche sopra un segno. Allora, a scritte piazzate, è il segno che si sposta: nel primo dei suoi posti di riserva
   che non tocca scritte (né altri segni, rombi, punte), o in quello che ne tocca meno. Il conto si fa sulle posizioni d'arrivo, in unità della carta: sullo schermo i cartellini dei popoli
   scivolano per quasi un secondo e misurarli lì darebbe posti vecchi. Gli anelli degli assedi stanno sulla città e non si spostano: sono i cartellini a evitarli (migliorePop). */
var ultimiTesti=[], ultimiFissi=[];
function sistemaSegni(testi,fissi){
  var segni=[].slice.call(stratoScena.querySelectorAll('.scontro,.fuoco,.morte')).filter(function(g){ if(!g._alt) return false; var pa=g.parentNode; return !(pa.classList&&pa.classList.contains('passo')&&!pa.classList.contains('viva')&&passoInVista()!=null); });
  if(!segni.length||!testi) return;
  function senza(lista,r){ return lista.filter(function(x){ return x!==r; }); }
  function diAdesso(x){ return passoOra==null||x.p==null||x.p===passoOra||(x.num&&x.p<passoOra); }      // durante un passo i segni degli altri passi non si vedono: non occupano posto
  testi=testi.filter(diAdesso).map(function(x){ return !(rzOra<1)&&x.cp&&x.cp.rv?x.cp.rv:x; }).concat(fissi.filter(function(x){ return x.num&&diAdesso(x); })); var tutti=fissi; fissi=fissi.filter(diAdesso);
  /* una croce su una città non va mai dalla parte del nome: la carta si avvicina dopo, e il nome scivola verso il disegno (408: «Ravenna» copriva la croce di Stilicone) */
  function sulNome(g,q){ var cp=g._cp; return cp&&cp.v&&cp.v[0]&&(q[0]-cp.x)*cp.v[0]>1&&Math.abs(q[1]-cp.y)<q[3]/2+9?1e5:0; }
  var pv=passoInVista(), fili=((scenaFatta&&scenaFatta.linee)||[]).filter(function(x){ return x.p==null||x.p===pv||(x.num&&x.p<pv); });
  function fuoriBordo(q){ return fuoriVista(q,pv)||q[0]-q[2]/2<bordo[0]-6||q[0]+q[2]/2>bordo[1]+6||q[1]-q[3]/2<bordo[2]-6||q[1]+q[3]/2>bordo[3]+6; }
  /* una croce porta con sé il nome di chi muore: il posto si sceglie per tutti e due (378: «muore Valente» finiva sulle spade quando la croce si spostava) */
  function nomeDi(N,q,ost){ var m=1e12, best=null; N.posti.forEach(function(o,j){ var x=[q[0]+o[0],q[1]+o[1],N.r[2],N.r[3]], v=10*ingombro(x,ost)+ingombro(x,fili)+j*.05+(fuoriBordo(x)?1e5:0); if(v<m){ m=v; best=x; } }); return {m:m,r:best}; }
  segni.forEach(function(g){
    var r=g._r, N=g._nome, scr=N?senza(testi,N.r):testi, altri=senza(fissi,r).concat(segni.filter(function(h){ return h!==g; }).map(function(h){ return h._r; }));
    if(N) altri=senza(altri,N.r);
    var suFilo=g._cp||g.classList.contains('fuoco')||N?3:.5;      // una croce o un fuoco accanto alla freccia, non sopra (408, Stilicone; 410, Alarico)
    if(!sulNome(g,r) && !ingombro(r,scr) && !(suFilo*ingombro(r,fili)>.2*r[2]*r[3]) && !(N&&ingombro(N.r,scr.concat(altri)))) return;
    var n0=N?nomeDi(N,r,scr.concat(altri)):null, nomeM=n0, meglio=null, minimo=10*ingombro(r,scr)+ingombro(r,altri)+(n0?n0.m:0)+sulNome(g,r)+suFilo*ingombro(r,fili);
    for(var j=0;j<g._alt.length && minimo>0;j++){ var q=[g._alt[j][0]+g._lc[0],g._alt[j][1]+g._lc[1],r[2],r[3],r[4]], nq=N?nomeDi(N,q,scr.concat(altri)):null, c=10*ingombro(q,scr)+ingombro(q,altri)+(fuoriVista(q,pv)||q[0]<bordo[0]-6||q[0]>bordo[1]+6||q[1]<bordo[2]-6||q[1]>bordo[3]+6?1e6:0)+(j>=8?(g.classList.contains('fuoco')?.6:.2)*r[2]*r[3]:0)+(nq?nq.m:0)+sulNome(g,q)+suFilo*ingombro(q,fili); if(c<minimo){ minimo=c; meglio=j; nomeM=nq; } }
    if(meglio!=null){
      var nr=[g._alt[meglio][0]+g._lc[0],g._alt[meglio][1]+g._lc[1],r[2],r[3],r[4]], i=fissi.indexOf(r), it=tutti.indexOf(r); nr.p=r.p; if(i>=0) fissi[i]=nr; if(it>=0) tutti[it]=nr;
      g._r=nr; g.setAttribute('transform','translate('+g._alt[meglio][0].toFixed(1)+' '+g._alt[meglio][1].toFixed(1)+')'); }
    if(N&&nomeM.r){ N.r[0]=nomeM.r[0]; N.r[1]=nomeM.r[1]; N.t.setAttribute('x',(N.r[0]-g._r[0]).toFixed(1)); N.t.setAttribute('y',(N.r[1]-g._r[1]+N.giu).toFixed(1)); }
  });
}
/* il passo che si vede quando la regia non c'è (a tutto schermo, o per chi ha chiesto meno animazioni): l'ultimo, con i precedenti più chiari */
function passoInVista(){ return passoOra!=null?passoOra:passiOra?passiOra.length-1:null; }
/* Regia: a ogni tappa la carta si avvicina ai luoghi dell'evento, li mostra per qualche secondo con una didascalia e torna alla vista intera.
   Anche a tutto schermo, se chi guarda non ha mosso la carta (dal 23 novembre 2026: «Perché non si vede lo zoom quando metto la mappa a piena pagina?»); mai per chi ha chiesto meno animazioni.
   Se i luoghi sono troppo lontani fra loro la carta resta intera. */
/* Scene a passi (PASSI_CARTA in js/dati.js): passoOra è il passo che la regia mostra (null: nessuno, si vedono tutti insieme). I passi già visti restano più chiari (classe prima),
   quello in corso si disegna (viva), i seguenti non si vedono. Un passo può ricolorare alcune regioni: la carta torna ai colori della tappa a regia finita. */
var passiOra=null, passoOra=null, luoghiRegia=null, statiTappa={}, ricolorata=false;
/* 23 dicembre 2026 (l'utente: «Il resto dopo è un po' confusionario»): durante la regia, del passato resta solo il passo appena prima, e solo se una marcia di adesso riparte da dove finiva una delle sue */
function passoContinua(i){ var A=passiOra&&passiOra[i-1], B=passiOra&&passiOra[i]; if(!A||!B) return false; function vie(q){ return q.sc.filter(function(e){ return e[0]==='marcia'||e[0]==='mare'; }).map(function(e){ return e[2]; }); }
  return vie(A).some(function(a){ return vie(B).some(function(b){ return a[a.length-1]===b[0]; }); }); }
function classiPassi(i){
  var gs=stratoScena.querySelectorAll('.passo'), tutti=passoOra==null, seguita=!tutti&&passoContinua(i);
  for(var j=0;j<gs.length;j++){ var p=+gs[j].getAttribute('data-p'), nm=gs[j].hasAttribute('data-num'); gs[j].setAttribute('class','passo'+(i==null?'':p===i?' viva':p<i&&(tutti||nm||(p===i-1&&seguita))?' prima':'')); }
}
var statoDisegnato={};      // per le tele: stato e, per i regni, colore
function coloraRegioni(stati,zona){      // zona: la forma di scena del passo in corso (zonaPasso), dipinta dalle tele
  for(var id in regioni){
    var s=stati[id]||'perso', chi=s.indexOf('regno:')===0?s.slice(6):''; if(chi) s='regno'; statoDisegnato[id]=[s,chi&&REGNI[chi]?REGNI[chi][0]:''];
    regioni[id].setAttribute('class','m-regione '+s); regioni[id].style.color=chi&&REGNI[chi]?REGNI[chi][0]:'';
    if(nomi[id]) nomi[id].setAttribute('class','m-nome'+(s==='perso'||s==='ignoto'?' chiaro':s==='roma'?' avorio':''));
  }
  if(tele){ tele.zona(zona||null); tele.cambia(); }
}
function zonaPasso(i){ var e=passiOra&&passiOra[i]&&passiOra[i].sc.filter(function(q){ return q[0]==='zona'; })[0]; return e?e[1]:null; }
function statiPasso(i){ var q=passiOra&&passiOra[i], o={}, k; for(k in statiTappa) o[k]=statiTappa[k]; if(q&&q.regioni) for(k in q.regioni) o[k]=q.regioni[k]; return o; }
/* la barra dei passi, sotto la carta (a tutto schermo in alto a destra, sopra la carta): un bottone per passo (l'anno) e uno per ricominciare. Toccato, un passo fa ripartire la regia da lì */
var barraPassi=document.createElement('div'); barraPassi.className='m-passi'; barraPassi.hidden=true; barraPassi.setAttribute('role','group'); barraPassi.setAttribute('aria-label','La scena passo per passo'); ospite.parentNode.insertBefore(barraPassi,rigaLuoghi);      // sotto la carta, sopra la riga dei luoghi: sulla carta coprirebbe l'anno
function faiBarra(){
  faiSotto();
  barraPassi.textContent=''; barraPassi.hidden=!passiOra; if(!passiOra) return;
  var et=document.createElement('b'); et.textContent='Passo per passo'; barraPassi.appendChild(et);
  var b0=document.createElement('button'); b0.type='button'; b0.className='m-passo-via'; b0.textContent='▶'; b0.title='Rivedi la scena dall\'inizio'; b0.setAttribute('aria-label','Rivedi la scena dall\'inizio'); barraPassi.appendChild(b0);
  b0.addEventListener('click',function(){ suPasso(0,true); });
  passiOra.forEach(function(q,i){ var b=document.createElement('button'); b.type='button'; b.className='m-passo'; b.textContent=q.b||q.a; b.setAttribute('aria-label','Passo '+(i+1)+', '+q.a+': '+q.t); b.title=q.t; barraPassi.appendChild(b);
    b.addEventListener('click',function(){ suPasso(i); }); });
}
/* SUL TELEFONO la didascalia sta SOTTO la carta, mai sopra (23 dicembre 2026, l'utente: «Qui la scritta copre praticamente tutto ciò che avviene in Britannia»): fra la riga dei passi e le legende, nello stesso posto
   della riga dei luoghi. I testi di tutti i passi stanno uno sull'altro nella stessa casella, alta quanto il più lungo: cambiando passo la pagina non salta. A tutto schermo resta sulla carta, che le fa posto (staDentro) */
var testiSotto=document.createElement('div'), didSotto=document.createElement('div'); testiSotto.className='m-testi'; didSotto.className='m-did-sotto'; didSotto.setAttribute('aria-hidden','true');
rigaLuoghi.parentNode.insertBefore(testiSotto,rigaLuoghi); testiSotto.appendChild(rigaLuoghi); testiSotto.appendChild(didSotto);
function sottoCarta(){ return true; }
/* LA CHIAVE DELLE FRECCE (30 dicembre 2026, l'utente: «Queste due frecce sono confusionarie. Un minimo di legenda?»): in fondo al testo di ogni passo, chi marcia col suo colore e che cosa vogliono dire l'anello, le spade e la fiamma */
function segnoChiave(tipo,c){
  var s=document.createElementNS('http://www.w3.org/2000/svg','svg'), f=tipo==='marcia'||tipo==='mare', g; s.setAttribute('viewBox',f?'0 0 30 14':'-11 -11 22 22'); s.setAttribute('width',f?30:17); s.setAttribute('height',f?14:17); s.setAttribute('aria-hidden','true');
  if(f){ var h=tipo==='mare'?1.7:3.4, bordo=c[1]==='#FFFBF0'?'#241E1A':c[1]; el('path',{d:'M1.5 7H20',stroke:bordo,'stroke-width':h+1.8,'stroke-linecap':'round',fill:'none'},s); el('path',{d:'M29 7L18.6 1.4Q20.6 7 18.6 12.6Z',fill:c[0],stroke:bordo,'stroke-width':1,'stroke-linejoin':'round'},s); el('path',{d:'M1.5 7H20.6',stroke:c[0],'stroke-width':h,'stroke-linecap':'round',fill:'none'},s); }
  else if(tipo==='assedio'){ el('circle',{r:8.6,fill:'none',stroke:'#5B3A1F','stroke-width':3.8},s); el('circle',{r:8.6,fill:'none',stroke:'#C79B62','stroke-width':2.4},s); el('circle',{r:8.6,fill:'none',stroke:'#4A2C15','stroke-width':3,'stroke-dasharray':'.9 1.8'},s); }
  else if(tipo==='scontro'){ el('circle',{r:9.5,fill:'#FFFBF0',stroke:'#7A1F2B','stroke-width':1.7},s); g=el('g',{transform:'translate(0 .4) scale(.69)'},s); [-45,45].forEach(function(a){ el('path',{d:SPADA,transform:'rotate('+a+')',fill:'#8E2A2A'},g); }); }
  else { g=el('g',{transform:'translate(0 9.4) scale(.8)'},s); fiamma(g); }
  return s; }
function chiaveScena(sc){
  var riga=document.createElement('i'), visti={}, nomi={assedio:'assedio',scontro:'battaglia',fuoco:'incendio o saccheggio'}; riga.className='m-chiave';
  (sc||[]).forEach(function(e){ var mv=e[0]==='marcia'||e[0]==='mare', n=mv?nomeCapo(e):e[2]===0?'':nomi[e[0]], k=e[0]+(mv?e[1]+n:''), u; if(!n||visti[k]) return; visti[k]=1; if(mv&&e[0]==='mare') n+=' (per mare)';
    u=document.createElement('u'); u.appendChild(segnoChiave(e[0],mv?coloriDi(e):null)); u.appendChild(document.createTextNode(n)); if(mv&&riga._f){ riga.insertBefore(u,riga._f.nextSibling); riga._f=u; } else if(mv){ riga.insertBefore(u,riga.firstChild); riga._f=u; } else riga.appendChild(u); });      // prima le frecce, poi i segni
  return riga.childNodes.length?riga:null; }
function faiSotto(){ didSotto.textContent=''; testiSotto.classList.remove('con-passo'); testiSotto.classList.toggle('a-passi',!!passiOra); (passiOra||[]).forEach(function(q){ var p=document.createElement('p'), b=document.createElement('b'); b.textContent=q.a; p.appendChild(b); p.appendChild(document.createTextNode(' '+q.t)); var ch=chiaveScena(q.sc); if(ch) p.appendChild(ch); didSotto.appendChild(p); }); }
function segnaPasso(i){ var ps=didSotto.children, js; for(js=0;js<ps.length;js++) ps[js].classList.toggle('viva',js===i); testiSotto.classList.toggle('con-passo',i>=0&&!!ps[i]);
  var bs=barraPassi.querySelectorAll('.m-passo'); for(var j=0;j<bs.length;j++){ if(j===i) bs[j].setAttribute('aria-current','step'); else bs[j].removeAttribute('aria-current'); bs[j].classList.toggle('fatto',j<i); }
  var porta=function(){ if(bs[i] && barraPassi.scrollWidth>barraPassi.clientWidth) barraPassi.scrollLeft=bs[i].offsetLeft-barraPassi.clientWidth/2+bs[i].offsetWidth/2; }; porta(); requestAnimationFrame(porta); }      // la barra scorre: il passo acceso resta in vista. Due volte perché, scegliendo un passo con un tocco, in quel momento la barra è nascosta e non scorre (30 dicembre 2026: nel 711 il passo acceso restava fuori)
/* mentre gira una scena senza passi i cartellini stanno fermi dove sono; il nome di un popolo che una freccia, un anello o una fiamma attraversa si toglie, e torna quando la scena finisce (resta il suo punto) */
function scopriPopoli(){ for(var id in popoli){ popoli[id].c.classList.remove('sotto-scena'); popoli[id].filo.classList.remove('sotto-scena'); } }
function copriPopoli(){ if(passiOra) return; var pt=[]; [].forEach.call(stratoScena.querySelectorAll('path,circle,use'),function(e){ if(e.closest('defs,mask,clipPath')) return; var m=e.getScreenCTM(), L=0, s, q, b; if(!m) return; try{ L=e.getTotalLength?e.getTotalLength():0; }catch(x){} if(!(L>0)){ b=e.getBoundingClientRect(); if(b.width) pt.push([b.left+b.width/2,b.top+b.height/2]); return; } for(s=0;s<=L;s+=L/48){ q=e.getPointAtLength(s); pt.push([q.x*m.a+q.y*m.c+m.e,q.x*m.b+q.y*m.d+m.f]); } });
  for(var id in popoli){ var p=popoli[id], b=p.fondo.getBoundingClientRect(), n=0, i; for(i=0;i<pt.length&&n<2;i++) if(pt[i][0]>b.left&&pt[i][0]<b.right&&pt[i][1]>b.top&&pt[i][1]<b.bottom) n++; [].forEach.call(stratoLuoghi.querySelectorAll('rect'),function(z){ var r=z.getBoundingClientRect(); if(r.width&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top) n=2; }); p.c.classList.toggle('sotto-scena',n>1); p.filo.classList.toggle('sotto-scena',n>1); } }
/* una scena senza passi (27 dicembre 2026): le note dei suoi luoghi si leggono sotto la carta mentre gira, al posto del testo della tappa, come i passi delle altre */
function notaSotto(){ if(passiOra||!didTesto.childNodes.length) return; didSotto.textContent=''; var p=document.createElement('p'); p.className='viva'; [].forEach.call(didTesto.childNodes,function(s){ p.appendChild(s.cloneNode(true)); }); var ch=chiaveScena(scenaOra); if(ch) p.appendChild(ch); didSotto.appendChild(p); testiSotto.classList.add('con-passo'); }
function suPasso(i,daCapo){
  /* ▶ (daCapo) riparte sempre dalla carta d'insieme (23 novembre 2026, l'utente: «non dovrebbe ripartire ogni volta dalla mappa generale»): la carta torna intera, ci resta un secondo,
     poi la regia rifà tutti i passi e alla fine torna alla scena intera */
  if(!pocoMoto && daCapo){ fermaRegia(); giro=setTimeout(function(){ giro=0; avviaRegia(luoghiRegia,scenaOra,0,true); },1000); return; }
  if(!pocoMoto){ avviaRegia(luoghiRegia,scenaOra,i,true); return; }
  /* chi ha chiesto meno animazioni: il passo si mostra fermo, senza zoom; toccato di nuovo, si torna alla scena intera.
     ▶ (daCapo) fa tutto il giro anche qui (23 novembre 2026, l'utente: «quando clicchi su play dovrebbe fare tutto il giro»): un passo dopo l'altro, fermi, col tempo di leggere */
  if(daCapo){ giroFermo(0); return; }
  if(passoOra===i){ fermaRegia(); return; }
  mostraFermo(i);
}
/* alla città: quale anno racconta ora la carta (i fuochi del sacco aspettano il loro passo: js/eventi.js) */
function segnalaPasso(i){ if(window.RM && RM.passoCarta) RM.passoCarta(i!=null&&passiOra&&passiOra[i]?parseInt(passiOra[i].a,10):null, annoVisto); }
function mostraFermo(i){
  fermaRegia(); passoOra=i; segnalaPasso(i); svg.classList.add('in-passi'); classiPassi(i); stratoScena.setAttribute('class','m-scena passi ferma'); coloraRegioni(statiPasso(i),zonaPasso(i)); ricolorata=true; segnaPasso(i);
  scriviDidascalia({i:i}); didascalia.classList.add('viva');
}
var giro=0;
function giroFermo(i){ if(!passiOra || i>=passiOra.length){ fermaRegia(); rimettiVia(); return; } mostraFermo(i); giro=setTimeout(function(){ giroFermo(i+1); },Math.min(7500,2800+passiOra[i].t.length*22)); }
/* La didascalia della regia si può chiudere (23 novembre 2026, l'utente: «anche qui la scritta dovrebbe essere chiudibile»): la × la toglie per questa tappa, la regia continua;
   resta una «i» rotonda che la riporta. Alla tappa seguente ricompare. */
var regia=null, scenaOra=null, annoVisto=null, didChiusa=false, didascalia=document.createElement('div'); didascalia.className='m-didascalia'; ospite.appendChild(didascalia);
var didTesto=document.createElement('div'); didTesto.className='m-did-testo'; didTesto.setAttribute('aria-hidden','true'); didascalia.appendChild(didTesto);
var didX=document.createElement('button'); didX.type='button'; didX.className='m-did-chiudi'; didX.textContent='×'; didX.setAttribute('aria-label','Chiudi la didascalia'); didascalia.appendChild(didX);
var didI=document.createElement('button'); didI.type='button'; didI.className='m-did-riapri'; didI.textContent='i'; didI.title='Mostra la didascalia'; didI.setAttribute('aria-label','Mostra la didascalia'); didascalia.appendChild(didI);
function chiudiDid(si){ didChiusa=si; didascalia.classList.toggle('chiusa',si); }
didX.addEventListener('click',function(e){ e.stopPropagation(); chiudiDid(true); });
didI.addEventListener('click',function(e){ e.stopPropagation(); chiudiDid(false); });
var pocoMoto=window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches && !/[?&]moto=1/.test(location.search);      // ?moto=1 forza l'animazione, per le prove
/* All'apertura la regia aspetta il via (23 novembre 2026, l'utente: «quando apri per la prima volta la pagina non farmi subito lo zoom su Magonza. Aspetta che io dia il via»):
   la scena della tappa d'arrivo resta ferma sulla carta intera, con il bottone «▶ Guarda la scena». Dal primo gesto di chi guarda (tocco, clic, tasto, rotella) le tappe seguenti
   partono come sempre. ?moto=1 (le prove) non aspetta, se non c'è anche ?attendi=1 */
var aspetta=!pocoMoto;      // ?moto=1&attendi=1: per provare l'attesa
var bVia=document.createElement('button'); bVia.type='button'; bVia.className='m-fuori m-via'; bVia.hidden=true; bVia.textContent='▶ Guarda la scena'; bVia.setAttribute('aria-label','Guarda la scena di questa tappa sulla carta'); ospite.appendChild(bVia);
bVia.addEventListener('click',function(e){ e.stopPropagation(); avviaRegia(luoghiRegia,scenaOra,0,true); });
function via(){ aspetta=false; ['pointerdown','keydown','wheel'].forEach(function(n){ document.removeEventListener(n,via,true); }); }
if(false) ['pointerdown','keydown','wheel'].forEach(function(n){ document.addEventListener(n,via,{capture:true,passive:true}); });
/* a scena finita, o fermata da chi guarda, «Guarda la scena» torna: si può rivedere senza cambiare tappa */
function rimettiVia(){ if((luoghiRegia&&luoghiRegia.length)||passiOra) bVia.hidden=false; }
function fermaRegia(){
  if(vista.dentro){ vista.dentro=false; vista.k=1; gestoAzzera(); }      // tappa nuova: la carta ingrandita col pizzico torna intera
  bVia.hidden=true; segnalaPasso(null); scopriPopoli();
  var r=regia; if(r){ cancelAnimationFrame(r.rf); regia=null; }
  clearTimeout(giro); giro=0;      // anche il giro dei passi fermi
  passoOra=null; svg.classList.remove('in-passi'); classiPassi(passoInVista()); segnaPasso(-1); if(ricolorata){ ricolorata=false; coloraRegioni(statiTappa); }
  if(bordo[0]!==103){ bordo=[103,897,63,565]; scalaScena=1; testoMin=0; visteP={}; if(annoVisto!=null) mostraPopoli(annoVisto); }
  didascalia.classList.remove('viva'); document.body.classList.remove('carta-in-regia');
  stratoScena.setAttribute('class','m-scena'+(grandeSi||pocoMoto||aspetta?' viva ferma':''));
  if(LIEVE){ lieveFerma(); if(!grandeSi) scriviVB(BASE.join(' ')); else if(r) applicaVista(); }      // ?carta=lieve: via la trasformazione, e il viewBox si riscrive solo se cambia
  else if(!grandeSi) svg.setAttribute('viewBox',BASE.join(' ')); else if(r) applicaVista();      // a tutto schermo si torna alla vista di chi guarda
  if(r) requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(!regia) volo(false); }); });      // due fotogrammi dopo: il ridisegno è lungo e la dissolvenza si perdeva, le scritte comparivano di colpo
}
/* 31 dicembre 2026 (l'utente: «le scritte prima si rimpiccioliscono poi tornano a crescere»): la misura dei nomi cambia con l'inquadratura, e si vedeva cambiare a carta ancora intera, prima dello zoom.
   Ora le scritte svaniscono (SFUMA), la carta si muove senza, e tornano all'arrivo già della loro misura. Classi sull'svg: in-volo (nomi, cartellini e tondi nascosti), parte (anche le frecce), secco (senza dissolvenza) */
var SFUMA=230;
function volo(si,parte,secco){ var c=svg.classList; if(si){ c.toggle('secco',!!secco); c.add('in-volo'); c.toggle('parte',!!parte); } else if(c.contains('in-volo')){ svg.getBoundingClientRect(); c.remove('in-volo','parte','secco'); } }
/* ?carta=lieve: lo zoom della regia senza ridisegnare la carta a ogni fotogramma (riserva 1334). All'inizio di un tratto (da A a B) l'attributo viewBox prende,
   se quello di adesso non basta, un riquadro U che contiene ciò che si vede lungo tutto il tratto; a ogni fotogramma cambia solo la trasformazione CSS dell'svg
   (scala sempre di almeno 1, quindi senza bordi vuoti), che la scheda grafica compone senza ridisegnare; a fine tratto il viewBox è B e la trasformazione sparisce. */
var lieve={chiave:null,u:null,L:0,H:0,aperto:false,fatto:false,B:null,tB:'',rifatti:0};
function vistoDi(v,L,H){ var s=Math.max(L/v[2],H/v[3]), w=L/s, h=H/s; return [v[0]+v[2]/2-w/2,v[1]+v[3]/2-h/2,w,h,s]; }      // la parte di un viewBox che si vede in una scatola L x H (preserveAspectRatio slice), e i pixel per unità
function dentroVisto(a,b){ var m=.3; return a[0]>=b[0]-m && a[1]>=b[1]-m && a[0]+a[2]<=b[0]+b[2]+m && a[1]+a[3]<=b[1]+b[3]+m; }      // il riquadro a sta dentro b, con un margine di 0,3 unità
function scriviVB(t){ if(svg.getAttribute('viewBox')!==t) svg.setAttribute('viewBox',t); teleVedi(false); }      // lo stesso testo non si riscrive
function testoVB(v,c){ return v.map(function(x){ return x.toFixed(c); }).join(' '); }
function lieveTogli(){ if(!lieve.aperto) return; lieve.aperto=false; svg.style.transform=''; svg.style.transformOrigin=''; svg.style.willChange=''; }      // senza will-change alla fine il browser non tiene uno strato per sempre
function lieveFerma(){ lieveTogli(); lieve.chiave=null; lieve.u=null; lieve.fatto=false; }
function lieveTratto(A,B,tB){
  var rc=rettoSvg(), L=rc.width, H=rc.height; lieve.L=L; lieve.H=H; lieve.u=null; if(!(L>0&&H>0)) return;      // carta nascosta: si scrive il viewBox come prima (lieveMostra)
  var viste=[0,.25,.5,.75,1].map(function(k){ return vistoDi([0,1,2,3].map(function(j){ return A[j]+(B[j]-A[j])*k; }),L,H); });
  function basta(v){ var vv=vistoDi(v,L,H); return viste.every(function(q){ return dentroVisto(q,vv); }); }
  var ora=(svg.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number);
  if(ora.length===4 && ora.every(isFinite) && ora[2]>0 && ora[3]>0 && basta(ora)){ lieve.u=ora; return; }      // il disegno di adesso contiene tutto il tratto: nulla da ridisegnare (lo zoom che si avvicina)
  if(basta(B)){ scriviVB(tB); lieve.u=tB.split(/[ ,]+/).map(Number); return; }      // l'arrivo contiene tutto (la carta si allontana): si disegna subito l'arrivo, che a fine tratto non cambia
  var x0=1e9, y0=1e9, x1=-1e9, y1=-1e9; viste.forEach(function(q){ x0=Math.min(x0,q[0]); y0=Math.min(y0,q[1]); x1=Math.max(x1,q[0]+q[2]); y1=Math.max(y1,q[1]+q[3]); });
  var w=x1-x0+1, h=y1-y0+1, q=L/H; if(w/h<q) w=h*q; else h=w/q;      // il riquadro che racchiude le parti viste, allargato al rapporto della scatola
  var t=testoVB([(x0+x1)/2-w/2,(y0+y1)/2-h/2,w,h],2); scriviVB(t); lieve.u=t.split(' ').map(Number);
}
function lieveMostra(V){
  if(!lieve.u){ lieveTogli(); scriviVB(testoVB(V,1)); return; }      // senza misure si fa come prima
  var L=lieve.L, H=lieve.H, vv=vistoDi(V,L,H), vu=vistoDi(lieve.u,L,H);
  if(!dentroVisto(vv,vu)){ lieve.rifatti++; lieveTratto(V,lieve.B,lieve.tB); if(!lieve.u){ lieveTogli(); scriviVB(testoVB(V,1)); return; } L=lieve.L; H=lieve.H; vv=vistoDi(V,L,H); vu=vistoDi(lieve.u,L,H); }      // per prudenza: se la vista esce dal disegno, U si rifà da qui
  var k=vv[4]/vu[4], tx=L/2*(1-k)+(vu[0]+vu[2]/2-vv[0]-vv[2]/2)*vv[4], ty=H/2*(1-k)+(vu[1]+vu[3]/2-vv[1]-vv[3]/2)*vv[4];      // scala e spostamento che mostrano V col disegno di U (origine in alto a sinistra)
  if(tele) tele.vedi(vv,true);
  if(!lieve.aperto){ if(Math.abs(k-1)<1e-4 && Math.abs(tx)<.05 && Math.abs(ty)<.05) return; lieve.aperto=true; svg.style.transformOrigin='0 0'; svg.style.willChange='transform'; }
  svg.style.transform='translate('+tx.toFixed(2)+'px,'+ty.toFixed(2)+'px) scale('+k.toFixed(5)+')';
}
function lievePasso(n,A,B,k,tB){      // un fotogramma della regia con ?carta=lieve; n: il tratto (foto.length per il ritorno)
  if(lieve.chiave!==n){ lieveTogli(); lieve.chiave=n; lieve.fatto=false; lieve.B=B; lieve.tB=tB; if(k<1) lieveTratto(A,B,tB); }
  if(lieve.fatto) return;      // fermi sull'inquadratura: nulla da scrivere
  if(k>=1){ lieveTogli(); scriviVB(tB); lieve.fatto=true; return; }      // fine del tratto: il viewBox vero e via la trasformazione, nello stesso fotogramma
  lieveMostra([0,1,2,3].map(function(j){ return A[j]+(B[j]-A[j])*k; }));
}
function riquadroLuoghi(l,massimo,minimo){      // minimo: di quante volte al più si avvicina; con minimo (i passi) anche i margini sono più stretti
  var xs=[], ys=[]; l.forEach(function(q){ var p=puntoDi(q[0]); if(p){ xs.push(Math.max(8,Math.min(G.w-8,p[0]))); ys.push(Math.max(8,Math.min(G.h-8,p[1]))); } });
  if(!xs.length) return null;
  var x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys), rap=BASE[3]/BASE[2];
  var mx=minimo?Math.min(130,56+.7*(x1-x0)):230, my=minimo?Math.min(104,40+.7*(y1-y0)):170,      // nei passi una scena piccola si guarda più da vicino (23 dicembre 2026: Tagina, Adrianopoli, i Campi Catalaunici)
      w=Math.max(BASE[2]/(minimo||2.5),x1-x0+mx), h=w*rap; if(h<y1-y0+my){ h=y1-y0+my; w=h/rap; }
  if(w>BASE[2]*(massimo||.8)) return null;
  return [Math.max(0,Math.min(G.w-w,(x0+x1)/2-w/2)), Math.max(0,Math.min(G.h-h,(y0+y1)/2-h/2)), w, h];
}
function estremiDi(l){ var o=[1e9,1e9,-1e9,-1e9]; l.forEach(function(q){ var p=puntoDi(q[0]); if(!p) return; var x=Math.max(8,Math.min(G.w-8,p[0])), y=Math.max(8,Math.min(G.h-8,p[1])); o=[Math.min(o[0],x),Math.min(o[1],y),Math.max(o[2],x),Math.max(o[3],y)]; }); return o[0]<1e9?o:null; }
/* la didascalia copre una parte c dell'altezza della carta: l'inquadratura si allarga finché la scena, col posto per nomi e segni, sta tutta nella parte libera; [riquadro, didascalia in alto?] */
function staDentro(f,c){
  var a=f.a, q=f.q, m=30*scalaDi(a), w=a[2], h=a[3], r=w/h, serve=q[3]-q[1]+2*m, lim=function(y){ return Math.max(0,Math.min(G.h-h,y)); }, cx=a[0]+w/2, mezzo=(q[1]+q[3])/2;
  if(serve>h*(1-c)){ h=Math.min(G.h,serve/(1-c)); w=h*r; if(w>G.w){ w=G.w; h=w/r; } }
  var y1=lim(mezzo-h*(1-c)/2), y2=lim(mezzo-h*(1+c)/2), c1=Math.max(0,q[3]+m-(y1+h*(1-c)))+Math.max(0,y1-q[1]+m), c2=Math.max(0,y2+h*c-q[1]+m)+Math.max(0,q[3]+m-(y2+h)), alto=c2<c1-.5;
  return [[Math.max(0,Math.min(G.w-w,cx-w/2)),alto?y2:y1,w,h],alto];
}
function testoDi(a){ var w=rettoSvg().width; return w>0?11.5/11*a[2]/w:0; }      // 11,5 pixel sullo schermo con quell'inquadratura
function scalaDi(a){ return Math.min(1,Math.pow(a[2]/BASE[2],.35)); }
function capiDi(sc){ var capi=[]; sc.forEach(function(e){ if(e[0]==='marcia'||e[0]==='mare') e[2].forEach(function(q){ capi.push([q]); }); else if(e[0]==='sacco') e[2].forEach(function(q){ capi.push([q]); }); else capi.push([e[1]]); }); return capi; }
/* a tutto schermo il riquadro della carta ha un altro rapporto: la finestra della regia lo prende, restando dentro il disegno */
function suSchermo(a){
  if(!grandeSi) return a; var rc=rettoSvg(), q=rc.width/(rc.height||1); if(!(q>0)) return a;
  var w=a[2], h=a[3]; if(w/h>q) h=w/q; else w=h*q; if(w>G.w){ w=G.w; h=w/q; } if(h>G.h){ h=G.h; w=h*q; }
  var cx=a[0]+a[2]/2, cy=a[1]+a[3]/2; return [Math.max(0,Math.min(G.w-w,cx-w/2)),Math.max(0,Math.min(G.h-h,cy-h/2)),w,h];
}
function scriviDidascalia(f){
  didTesto.textContent='';
  if(f.i!=null){ var q=passiOra[f.i], s=document.createElement('span'), b=document.createElement('b'); b.textContent=q.a+' · '; s.appendChild(b); s.appendChild(document.createTextNode(q.t)); didTesto.appendChild(s); return; }
  var a=f.a; f.l.forEach(function(q){ var p=(G.luoghi||{})[q[0]]||G.citta[q[0]]; if(!p) return; var px=Math.max(8,Math.min(G.w-8,p.x)); if(px<a[0]-2||px>a[0]+a[2]+2||p.y<a[1]-2||p.y>a[1]+a[3]+2) return;      // nella didascalia solo i luoghi che lo zoom inquadra
    var s=document.createElement('span'), b=document.createElement('b'); b.textContent=p.nome; s.appendChild(b); s.appendChild(document.createTextNode(': '+q[1])); didTesto.appendChild(s); });
}
/* La regia è una fila di inquadrature: per una scena semplice una sola, per una scena a passi una per passo (da «da» in poi). Ognuna entra in 0,9 secondi dalla precedente e resta ferma
   il tempo di leggere la didascalia; alla fine la carta torna alla vista di partenza. A tutto schermo parte solo se chi guarda non ha mosso la carta (o se ha toccato un passo), e si ferma al primo tocco */
function avviaRegia(l,sc,da,forza){
  var inCorso=!!regia; fermaRegia(); luoghiRegia=l;
  if(pocoMoto) return;
  if(aspetta && !forza){ if((l&&l.length)||passiOra) bVia.hidden=false; return; }      // si aspetta il via: la scena resta ferma (fermaRegia l'ha già accesa)
  if(grandeSi && (!forza && !vista.libera || Object.keys(dita).length)){ if(!forza && ((l&&l.length)||passiOra)) bVia.hidden=false; return; }      // 15 dicembre 2026: chi guarda ha mosso la carta, la regia non parte da sola: il bottone «▶ Guarda la scena» la fa partire, e alla fine la carta torna dove lui l'aveva lasciata
  if(gst.u||gst.dito||gst.ruota) gestoAzzera();      // un gesto ancora aperto si chiude: la regia parte dal viewBox vero della vista
  var passi=passiOra, foto=[], i, a;
  if(passi){ for(i=da||0;i<passi.length;i++){ var cp=capiDi(passi[i].sc).concat((passi[i].vista||[]).map(function(k){ return [k]; })); foto.push({a:riquadroLuoghi(cp,.92,6.5)||BASE.slice(),i:i,q:estremiDi(cp)}); } }      // vista: luoghi da tenere nell'inquadratura anche senza segni (un passo che racconta soltanto)      // un passo può stare stretto: la carta si avvicina fino a 3,4 volte
  else {
    if(!l || !l.length) return;
    a=null; if(sc && sc.length) a=riquadroLuoghi(capiDi(sc),.92);      // con una scena, lo zoom tiene dentro marce e rotte
    if(!a) a=riquadroLuoghi(l); if(!a){ l=l.slice(0,1); a=riquadroLuoghi(l); }      // luoghi troppo lontani fra loro: la carta si avvicina al primo, quello del titolo
    if(!a) return; foto.push({a:a,l:l,q:estremiDi(sc&&sc.length?capiDi(sc):l)});
  }
  if(!foto.length) return;
  foto.forEach(function(f,n){ f.a=suSchermo(f.a); f.ferma=f.i!=null?Math.min(7500,2800+passi[f.i].t.length*22):sc&&sc.length?4500:3200;
    f.sfuma=n?(Math.abs(Math.log(f.a[2]/foto[n-1].a[2]))>.06?SFUMA:0):inCorso?0:SFUMA; });      // fra due passi alla stessa distanza la carta scorre soltanto: le scritte restano
  function prepara(){      // a scritte svanite: ogni inquadratura ha la sua misura della scena (un passo largo, la guerra persiana, non si disegna minuscolo) e, col bordo vero della carta, si rifanno scena, nomi e cartellini
    r.pronta=true; visteP={}; foto.forEach(function(f){ visteP[f.i!=null?f.i:'s']=f.a; });
    var mb=rettoSvg().width<620?13:8; bordo=[mb,G.w-mb,mb,G.h-mb]; scalaScena=scalaDi(foto[0].a); testoMin=testoDi(foto[0].a);      // mb: sul telefono i segni sono più grandi, e un luogo oltre il bordo (Ctesifonte, 363) sta un poco più dentro: le spade restavano tagliate
    if(passi) passoOra=foto[0].i; stratoScena.setAttribute('class','m-scena'+(passi?' passi':''));
    if(annoVisto!=null) mostraPopoli(annoVisto);
  }
  var vb=(svg.getAttribute('viewBox')||BASE.join(' ')).split(/[ ,]+/).map(Number), r=regia={t0:0,rf:0,n:-1,da:vb,foto:foto,fine:false}, ENTRA=900, ESCE=900;
  if(LIEVE) r.daTesto=svg.getAttribute('viewBox')||BASE.join(' ');      // il ritorno riscrive lo stesso testo: fermaRegia poi non lo cambia
  function inizia(n){
    var f=foto[n]; r.n=n; scriviDidascalia(f); didascalia.classList.add('viva'); document.body.classList.add('carta-in-regia');      // a tutto schermo, sulla carta larga, la riga dei luoghi in alto si nasconde
    /* la didascalia copre il fondo della carta: l'inquadratura scende di metà della sua altezza, così la scena sta nella parte libera (al più 55 unità: il margine del riquadro è di 65 unità per lato nei passi, 85 altrove) */
    var sotto=grandeSi&&window.innerWidth<=640?comandi.offsetHeight+8:0;      // in piedi, a tutto schermo, la didascalia in alto scende sotto i comandi (css/carta.css): la fascia coperta è più alta
    var hs=rettoSvg().height, c=hs>0&&!sottoCarta()?Math.min(.62,(didascalia.offsetHeight+12+sotto)/hs):0, sd=c>0&&f.q?staDentro(f,c):[f.a,false], alto=sd[1];      // anche così la scena finirebbe sotto la didascalia (la costa d'Africa), o ci starebbe a meno di 30 unità, che servono al nome sotto la freccia: la didascalia va in alto
    didascalia.classList.toggle('in-alto',alto); f.a=sd[0];
    var sn=scalaDi(f.a), tm=testoDi(f.a); if(Math.abs(sn-scalaScena)>.02 || Math.abs(tm-testoMin)>.02){ scalaScena=sn; testoMin=tm; if(annoVisto!=null) mostraPopoli(annoVisto); svg.getBoundingClientRect(); }      // ridisegnata col passo di prima: il nuovo poi si traccia
    if(f.i!=null){ segnalaPasso(f.i); svg.classList.add('in-passi'); passoOra=f.i; classiPassi(f.i); segnaPasso(f.i); coloraRegioni(statiPasso(f.i),zonaPasso(f.i)); ricolorata=true; nomiDelPasso(); }
    else notaSotto();
    sistemaSegni(ultimiTesti,ultimiFissi); copriPopoli(); tagli();      // con il passo nuovo acceso
  }
  function passo(ora){
    if(regia!==r) return; if(!r.t0) r.t0=ora;
    var t=ora-r.t0, acc=0, n, u, k, A, B;
    for(n=0;n<foto.length;n++){ if(t<acc+foto[n].sfuma+ENTRA+foto[n].ferma) break; acc+=foto[n].sfuma+ENTRA+foto[n].ferma; }
    u=t-acc-(n<foto.length?foto[n].sfuma:SFUMA);
    if(u<0){ if(r.sfuma!==n){ r.sfuma=n; if(n!==r.n) volo(true,true); } r.rf=requestAnimationFrame(passo); return; }      // le scritte svaniscono, la carta è ancora ferma
    if(n<foto.length){
      if(n!==r.n){ var w0=performance.now(); if(!r.pronta) prepara(); inizia(n); if(foto[n].sfuma||svg.classList.contains('in-volo')) volo(true,false,svg.classList.contains('secco')); r.t0+=performance.now()-w0; u=0; }      // il tempo del ridisegno non si toglie allo zoom, che altrimenti partiva con un salto
      k=Math.min(1,u/ENTRA); A=n?foto[n-1].a:r.da; B=foto[n].a;
      if(u>=ENTRA && r.giunta!==n){ r.giunta=n;
        if(!passi){ copriPopoli(); setTimeout(function(){ if(regia===r&&!r.fine) copriPopoli(); },1300); stratoScena.setAttribute('class','m-scena viva'); }      // chi parte appena cambiata tappa: i cartellini si stanno ancora spostando
        r.arrivo=true; }
    } else {
      if(!r.fine){ volo(true,true); r.fine=true; scopriPopoli(); segnalaPasso(null); didascalia.classList.remove('viva'); document.body.classList.remove('carta-in-regia'); passoOra=null; svg.classList.remove('in-passi'); classiPassi(passoInVista()); segnaPasso(-1); if(ricolorata){ ricolorata=false; coloraRegioni(statiTappa); }
        stratoScena.setAttribute('class','m-scena'+(grandeSi?' viva ferma':'')); }
      k=Math.min(1,u/ESCE); A=foto[foto.length-1].a; B=r.da;
      if(u>=ESCE){ fermaRegia(); rimettiVia(); return; }
    }
    k=k*k*(3-2*k);
    if(LIEVE) lievePasso(n,A,B,k,n<foto.length?testoVB(B,1):r.daTesto);      // ?carta=lieve: il viewBox solo a inizio e fine tratto, in mezzo la trasformazione
    else svg.setAttribute('viewBox',[0,1,2,3].map(function(j){ return (A[j]+(B[j]-A[j])*k).toFixed(1); }).join(' '));
    if(r.arrivo){ r.arrivo=false; volo(false); }      // all'inquadratura definitiva, nello stesso fotogramma
    r.rf=requestAnimationFrame(passo);
  }
  if(inCorso) volo(true,true,true);      // toccato un passo mentre la carta è in moto: le scritte sono già via
  r.rf=requestAnimationFrame(passo);
}
/* UN MOVIMENTO, UN SEGNO (29 dicembre 2026, l'utente: «Perché due cose assieme, la linea tratteggiata e la freccia nel 402?»): la rotta a punti si disegna solo se il gruppo è arrivato lì dopo la tappa di prima
   e se la scena della tappa non ha già una sua freccia che passa di lì; mostra solo l'ultimo tratto. Niente rotta per i Goti del 382 (stanno nelle terre avute per patto) e per i Bulgari del 681 nel 711 (il cammino è di trent'anni prima) */
var SENZA_ROTTA={'vandali|402':1,'goti|382':1,'bulgari|681':1,'svevi|409':1};      // gli Svevi fanno nel 409 la strada di Vandali e Alani: una linea sola (punto 9)
function frecciaDiScena(v,x0,y0){      // una marcia o una rotta di un popolo che passa a meno di 26 unità dal punto
  return (scenaOra||[]).some(function(e){ if((e[0]!=='marcia'&&e[0]!=='mare')||e[1]==='roma'||e[1]==='usurpatore') return false; var pp=e[2].map(puntoDi).filter(Boolean), i;
    for(i=1;i<pp.length;i++){ var ax=pp[i-1][0], ay=pp[i-1][1], dx=pp[i][0]-ax, dy=pp[i][1]-ay, l2=dx*dx+dy*dy, t=l2?Math.max(0,Math.min(1,((v[1]-ax)*dx+(v[2]-ay)*dy)/l2)):0; if(Math.hypot(v[1]-ax-t*dx,v[2]-ay-t*dy)<26) return true; }
    return false; });
}
/* Dove sta un popolo in un anno: visibile o no, colore (rapporto con Roma), punto [anno, x, y, …] e nome */
function statoPopolo(id,anno){
  var q=popoli[id].q, u=-1, i; for(i=0;i<q.t.length;i++) if(anno>=q.t[i][0]) u=i;
  var via=u<0||anno>q.fine, cl=via?'via':CLASSE[q.t[u][3]], v=q.t[Math.max(0,u)], nome=q.nome;
  for(i=0;i<q.poi.length;i++) if(anno>=q.poi[i][0]) nome=q.poi[i][1];
  if(cl==='regno' && REGNO[id]) nome=id==='franchi'&&anno>=843?'Regni dei Franchi':id==='franchi'&&anno>=800?'Impero dei Franchi':REGNO[id];      // dopo il Natale dell'800 e dopo la divisione di Verdun il nome cambia
  return {u:u,via:via,cl:cl,v:v,nome:nome};
}
/* la larghezza di un cartellino, misurata su un testo nascosto con le stesse misure (--pf) */
var misuraPop=el('text',{},el('g',{'class':'m-cartello',style:'visibility:hidden'},svg)), larghePop={};
function larghezzaPop(nome,k){
  var c=nome+'|'+k, w=larghePop[c]; if(w) return w;
  misuraPop.textContent=nome; w=0; try{ w=misuraPop.getComputedTextLength(); }catch(e){}
  if(w>4){ w+=12*k; larghePop[c]=w; return w; }
  return nome.length*5.6*k+12*k;
}
/* i posti che un cartellino prova, in ordine di preferenza: sopra il punto, sotto, di fianco, negli angoli, più lontano. nc: ciò che occupa il punto (rombo o anello), da cui il cartellino esce */
function postiPop(W,nc,k,H){
  var su=Math.max(7*k,nc+1.5*k), giu=Math.max(8*k,nc+1.5*k), lato=W/2+Math.max(9*k,nc+1.5*k), dd=W/2+3*k;
  return [[0,-H-su],[0,giu],[lato,-H/2],[-lato,-H/2],[dd,-H-su],[-dd,-H-su],[dd,giu],[-dd,giu],[0,-2*H-su-2*k],[0,H+giu+2*k],[dd,-2*H-su-2*k],[-dd,-2*H-su-2*k],[lato,-H-su],[-lato,-H-su],[lato,giu],[-lato,giu],[0,-3*H-su-4*k]];
}
/* per la pianta delle soste, dopo i posti vicini, qualche posto più lontano: meglio un cartellino un po' discosto ma fermo che uno che salta in una tappa
   (i Burgundi del 406 a tutto schermo sul telefono: lì la marcia e il rombo di Magonza occupano tutti i posti vicini). Si usano solo se i vicini costano eccezioni. */
/* una sosta il cui cartellino va per primo da una parte precisa, quella della terra: sotto il punto dell'Epiro c'è lo Ionio, e i Goti del 406 sembravano arrivare dal mare (29 dicembre 2026, l'utente: «I Goti tornano a mare in Grecia? Sicuro?») */
var LATO_POP={'goti|611':[2,6]};      // i numeri sono i posti di postiPop: di fianco a destra, poi in basso a destra
function latoPrima(id,v,posti){ var L=LATO_POP[id+'|'+Math.round(v[1])]; return L?L.map(function(j){ return posti[j]; }).concat(posti.filter(function(q,i){ return L.indexOf(i)<0; })):posti; }
/* due soste che sul telefono non trovano un posto vicino libero: qui il posto è scritto a mano, dal punto al bordo alto del cartellino, in unità di k. Si prova per ultimo, solo sullo schermo stretto, e non paga la vicinanza a un altro popolo, perché il filo dice di chi è (30 dicembre 2026):
   i Vandali del 418 finivano in mare accanto alla Sardegna, i Visigoti di Narbona (526, 534) sopra la Gallia dei Franchi */
var POSTI_SUOI={'vandali|177':[[-10,-75.7]],'goti|326':[[0,33.4]]};
function postiSuoi(id,v,k){ return (nomiStretti&&POSTI_SUOI[id+'|'+Math.round(v[1])]||[]).map(function(o){ return [o[0]*k,o[1]*k]; }); }
function postiLontani(W,nc,k,H){
  var su=Math.max(7*k,nc+1.5*k), giu=Math.max(8*k,nc+1.5*k), lato=W/2+Math.max(9*k,nc+1.5*k)+W*.55, dd=W/2+3*k+W*.5;
  return [[0,-4*H-su-6*k],[0,2*H+giu+4*k],[lato,-H/2],[-lato,-H/2],[lato,-H-su],[-lato,-H-su],[lato,giu],[-lato,giu],[dd,-3*H-su-4*k],[-dd,-3*H-su-4*k],[dd,2*H+giu+4*k],[-dd,2*H+giu+4*k]];
}
/* LE PRECEDENZE (27 dicembre 2026): il cartellino di un luogo sta attaccato al suo rombo, quello di un popolo più vicino al proprio punto che a ogni altro; nessuno copre un segno o un'altra scritta;
   il nome di una regione si risparmia se si può, altrimenti in quella tappa non si scrive. I costi: un segno coperto 100.000, un punto altrui più vicino 30.000, un nome coperto 1.500 e più, la distanza un poco per unità */
function nomiScatole(){ return nomiPos.filter(function(np){ return grandeSi||!(np.x<BASE[0]||np.x>BASE[0]+BASE[2]||np.y<BASE[1]||np.y>BASE[1]+BASE[3]+30); }).map(function(np){ return rettoNome(np,[0,0]); }); }
var PESI={n:5000,d:140,ln:3000};
function lontano(r,x,y){ return Math.hypot(Math.max(0,Math.abs(r[0]-x)-r[2]/2),Math.max(0,Math.abs(r[1]-y)-r[3]/2)); }
/* due punti quasi attaccati nel nord-ovest della Spagna (Svevi e Vandali Asdingi, 411-418): sul telefono nessun posto vicino era più vicino agli Svevi, e il cartellino finiva in mezzo al mare, accanto alla Sardegna.
   Qui si accetta un posto vicino a tutti e due: il filo dice di chi è (30 dicembre 2026) */
var FITTI={'153|300':1,'177|303':1};      // solo fra loro due: più vicino a un terzo popolo costa come sempre
function costoPop(v,r,k,duri,nomiS,punti,scena){
  var h=ingombro(r,duri), n=ingombro(r,nomiS), d=lontano(r,v[1],v[2]), pena=0, c=(h>0?1e5+h*40:0)+(n>0?PESI.n+n*.5:0)+PESI.d*Math.max(0,d-9*k), i, q;
  for(i=0;i<punti.length;i++){ q=punti[i]; if(Math.abs(q[0]-v[1])+Math.abs(q[1]-v[2])<1) continue; if(lontano(r,q[0],q[1])<d+1){ if(FITTI[Math.round(v[1])+'|'+Math.round(v[2])]&&FITTI[Math.round(q[0])+'|'+Math.round(q[1])]) pena=4e3; else { pena=3e4; break; } } } c+=pena; if(scena){ n=ingombro(r,scena); if(n>0) c+=2600+n*.5; }      // la scena che arriverà: come per i cartellini dei luoghi
  return c;
}
/* il filo dal punto al suo cartellino, solo quando sono lontani o un altro punto è più vicino: cx, su = centro e bordo alto del cartellino rispetto al punto */
function filo(e,cx,su,W,H,k,serve){ var x=Math.max(cx-W/2,Math.min(cx+W/2,0)), y=Math.max(su,Math.min(su+H,0)), d=Math.hypot(x,y); if(!serve&&d<=13*k||d<7*k){ e.setAttribute('d',''); return; } e.setAttribute('d','M'+(x/d*5*k).toFixed(1)+' '+(y/d*5*k).toFixed(1)+'L'+x.toFixed(1)+' '+y.toFixed(1)); e.setAttribute('stroke-width',(1.1*k).toFixed(2)); }
/* a tutto schermo un cartellino che uscirebbe dal bordo scivola dentro, se il suo punto si vede */
function dentroVista(x,ox,W,m){ m=m||0; if(!grandeSi) return ox; var vb=(svg.getAttribute('viewBox')||'').split(' ').map(Number), rc=rettoSvg(); if(rc.width>0&&vb[2]>0) vb=vistoDi(vb,rc.width,rc.height); var a=vb[0]+3+W/2, b=vb[0]+vb[2]-3-W/2; if(!(vb[2]>0)||x<vb[0]-m||x>vb[0]+vb[2]+m||a>b) return ox; return Math.max(a,Math.min(b,x+ox))-x; }
function rettoPop(v,o,W,H){ return [Math.max(98+W/2,Math.min(902-W/2,v[1]+o[0])),v[2]+o[1]+H/2,W,H]; }      // 98 e 902, non 97 e 903 (30 dicembre 2026): il bordo della vista è un ostacolo a 96 e 904 e `copre` vuole un'unità e mezza di aria; prima ogni cartellino appoggiato al bordo risultava coperto e il «Regno degli Svevi» finiva accanto alla Sardegna
function migliorePop(v,prove,W,H,k,duri,nomiS,punti,scena){      // il posto che costa meno; a parità il primo della lista
  var meglio=0, minimo=1e9, j, t;
  for(j=0;j<prove.length;j++){ t=costoPop(v,rettoPop(v,prove[j],W,H),k,duri,nomiS,punti,scena); if(t<minimo){ minimo=t; meglio=j; if(!t) break; } }
  return prove[meglio];
}
/* Cartellini fermi durante la sosta. Finché un popolo resta nello stesso punto con lo stesso nome in tappe consecutive (una «sosta»), il suo cartellino
   sta nello stesso posto in tutte quelle tappe: prima un popolo sembrava spostarsi solo perché in una tappa comparivano i rombi di Treviri e Milano.
   La pianta si fa per tutte le tappe insieme e per un ingrandimento k: per ogni tappa si rifanno in prova (fuori vista) rombi, scena, nomi e cartellini
   dei luoghi; poi, popolo per popolo e sosta per sosta, vince il posto che costringe a meno eccezioni e, fra questi, sommato su tutte le tappe della sosta
   copre di meno (nomi, cartellini dei luoghi); a parità il primo della lista, che è il più vicino. In una tappa in cui quel posto copre un rombo, un segno
   della scena o un altro cartellino si accetta l'eccezione: lì il cartellino cerca il suo posto da solo. Cambiando misure (telefono, tutto schermo, ingrandimento) la pianta si rifà. */
/* PROVA DEL REDESIGN: nessuna scritta su un'altra, su un'icona o tagliata dal bordo. I quattro bordi della vista e i puntini dei popoli sono ostacoli come gli altri; un nome che non trova posto non si scrive */
function bordiVista(){ if(grandeSi){ var vb=(svg.getAttribute('viewBox')||'').split(' ').map(Number); if(vb.length<4||!(vb[2]>0)) return []; var a=vb[0], b=vb[1], c=vb[2], d=vb[3]; return [[a+c/2,b,c,3],[a+c/2,b+d,c,3],[a,b+d/2,3,d],[a+c,b+d/2,3,d]]; }      // a tutto schermo solo il filo del bordo: ciò che sta fuori dalla vista resta al suo posto
  var x=BASE[0], y=BASE[1], w=BASE[2], h=BASE[3]; return [[x+w/2,y-99,3000,200],[x+w/2,y+h+99,3000,200],[x-99,y+h/2,200,3000],[x+w+99,y+h/2,200,3000]]; }
function puntiAnno(anno,k){ var o=[], id, st; for(id in popoli){ st=statoPopolo(id,anno); if(!st.via) o.push([st.v[1],st.v[2],13*k-3,13*k-3,1]); } return o; }
var mariPos=null;
function giraIntorno(da,a,passo){ var o=[], r, i; for(r=da;r<=a;r+=passo) for(i=0;i<16;i++) o.push([Math.round(r*1.35*Math.cos(i*Math.PI/8)),Math.round(r*Math.sin(i*Math.PI/8))]); return o; }
var GIRO_NOMI=giraIntorno(44,72,9);
function piazzaMari(ost){ if(!mariPos) mariPos=[].map.call(svg.querySelectorAll('.m-nome-mare'),function(e){ var w=0; try{ w=e.getComputedTextLength(); }catch(x){} var x0=+(e.getAttribute('data-x')||e.getAttribute('x')), y0=+(e.getAttribute('data-y')||e.getAttribute('y')); e.setAttribute('data-x',x0); e.setAttribute('data-y',y0); return {e:e,x:x0,y:y0,w:w||e.textContent.length*11}; });
  mariPos.forEach(function(m){ var r=[m.x,m.y-4,m.w+2,15], si=!(ingombro(r,ost)>0); m.e.style.opacity=si?'':'0'; if(si) ost.push(r); }); }
var piante={}, ultimoGesto=0, BORDO=[103,897,63,565];      // ultimoGesto: quando la rotella o le due dita hanno ingrandito l'ultima volta, a gesto già avviato (gesto(), più sotto)
function tappeCarta(){ return ((window.RM_DATI||{}).TAPPE||[]).filter(function(t){ return t.regioni; }); }      // anche gli intermezzi (284, 395, 439, 476): la carta li mostra
function chiaveTappa(anno,l,sc){ return anno+'|'+(l||[]).map(function(q){ return q[0]; }).join()+'|'+(sc?sc.length:0); }      // l'intermezzo del 395 e la tappa del 395 hanno lo stesso anno
/* i nomi dei tetrarchi (293-305) come ingombri: i cartellini dei popoli e i nomi delle città li evitano (23 novembre 2026: «Costanzo» finiva sotto il cartellino degli Alamanni) */
function tetraIngombri(anno,k){
  var out=[]; if(anno==null) return out;
  if(G.tetrarchia && tetrarchia(anno)) out=G.tetrarchia.nomi.filter(function(n){ return n[4]; }).map(function(n){ return [n[0], n[1]+3*k, Math.max(n[2].length,n[3].length)*6*k+8, 26*k]; });
  /* dal 843 anche i nomi dei tre fratelli di Verdun (24 novembre 2026) */
  if(G.verdun && anno>=843) out=out.concat(G.verdun.nomi.map(function(n){ return [n[0], n[1]+3*k, Math.max(n[2].length,(n[3]||'').length)*6*k+8, 26*k]; }));
  return out;
}
function ingombriTappa(t,k,H){
  var salva=[luoghiOra,scenaFatta,stratoScena,stratoLuoghi,bordo,nucleiOra,scalaScena,testoMin,rzOra,visteP], bz=scritte.costantinopoli, nb=bz?bz.textContent:'';
  luoghiOra=t.luoghi||[]; scenaFatta=null; bordo=BORDO; scalaScena=1; testoMin=0; rzOra=1; visteP={}; stratoScena=el('g',{}); stratoLuoghi=el('g',{style:'visibility:hidden'},svg);
  if(bz) bz.textContent=t.anno<330?'Bisanzio':G.citta.costantinopoli.nome;
  var pos=posLuoghi(), fissi=pos.map(function(l){ return [l.x,l.y,14*k,14*k]; }).concat(tetraIngombri(t.anno,k)).concat(ingombriCitta());
  fissi=fissi.concat(bordiVista(),puntiAnno(t.anno,k)); var dopo=[]; disegnaScena(t.scena||null,k,pos,dopo);      // la scena a riposo non si vede: i suoi segni contano solo mentre va, tranne che per i cartellini dei luoghi
  var duri=fissi.slice(); piazzaCitta(k,fissi,duri,true); disegnaLuoghi(k,H,duri,pos,null,dopo);
  var out={fissi:duri,dopo:dopo,punti:puntiAnno(t.anno,k),nuclei:nucleiOra};
  svg.removeChild(stratoLuoghi); if(bz) bz.textContent=nb;
  luoghiOra=salva[0]; scenaFatta=salva[1]; stratoScena=salva[2]; stratoLuoghi=salva[3]; bordo=salva[4]; nucleiOra=salva[5]; scalaScena=salva[6]; testoMin=salva[7]; rzOra=salva[8]; visteP=salva[9];
  return out;
}
/* ARIA (27 dicembre 2026): la larghezza dei nomi delle regioni qui sopra è una stima, più stretta del vero sui telefoni («Belgica» 77 unità contro 101): un cartellino poteva finire a due punti dal nome.
   Finita la pianta, chi sta troppo vicino a un nome, misurato davvero, si scosta di poco, e solo se nel posto nuovo non copre nulla di più; la sosta resta tutta allo stesso posto. */
function nomiVeri(){ return nomiPos.map(function(np){ var w=0; try{ w=nomi[np.id].getComputedTextLength(); }catch(e){} var r=rettoNome(np,[0,0]); r[2]=Math.max(r[2],w); return r; }); }
function aria(r,veri){ var m=1e9; veri.forEach(function(n){ m=Math.min(m,Math.max(Math.abs(r[0]-n[0])-(r[2]+n[2])/2,Math.abs(r[1]-n[1])-(r[3]+n[3])/2)); }); return m; }
function daiAria(soste,ob,posti,nomiS,k,H){
  var veri=nomiVeri(), vuole=5.5*k, giro=[]; for(var dx=-14;dx<=14;dx+=2) for(var dy=-8;dy<=8;dy+=2) if(dx||dy) giro.push([dx*k,dy*k]);
  giro.sort(function(a,b){ return Math.hypot(a[0],a[1]*1.3)-Math.hypot(b[0],b[1]*1.3); });
  soste.forEach(function(so){ so.gruppi.forEach(function(g){
    var scritti=veri.filter(function(n,i){ return nomiS.length!==veri.length||g.a.some(function(a){ return !(ingombro(nomiS[i],ob[a].fissi.concat(posti[a]))>0); }); }), ora=aria(g.r,scritti), quasi=null, piu=Math.max(ora+1,.6*vuole); if(ora>=vuole) return;      // un nome che in quelle tappe non si scrive non conta
    function male(o,r){ var c=0; g.a.forEach(function(a){ c+=ingombro(r,ob[a].fissi)+ingombro(r,ob[a].dopo)+ingombro(r,posti[a].filter(function(q){ return q!==g.r; }))+ingombro(r,nomiS); var d=lontano(r,so.v[1],so.v[2]); ob[a].punti.forEach(function(q){ if(Math.abs(q[0]-so.v[1])+Math.abs(q[1]-so.v[2])>=1&&lontano(r,q[0],q[1])<d+1) c+=3e4; }); }); return c; }
    var base=male(g.o,g.r), W=g.r[2];
    for(var i=0;i<giro.length;i++){ var o=[g.o[0]+giro[i][0],g.o[1]+giro[i][1]], r=rettoPop(so.v,o,W,H), r1=aria(r,scritti); if(r1<piu||male(o,r)>base+.01) continue; quasi=[o,r]; piu=r1+.01; if(r1>=vuole) break; }
    if(quasi){ g.a.forEach(function(a){ posti[a][posti[a].indexOf(g.r)]=quasi[1]; }); g.o[0]=quasi[0][0]; g.o[1]=quasi[0][1]; g.r=quasi[1]; }
  }); });
}
function faiPianta(k){
  var nomiS=nomiScatole(), T=tappeCarta(), H=15*k, ob=T.map(function(t){ return ingombriTappa(t,k,H); }), posti=T.map(function(){ return []; }), out={}, soste=[], id, n=0;
  for(id in popoli){
    var st=T.map(function(t){ return statoPopolo(id,t.anno); }), i=0, f; out[id]={};
    while(i<T.length){
      if(st[i].via){ i++; continue; }
      var v=st[i].v; for(f=i;f+1<T.length && !st[f+1].via && st[f+1].v[1]===v[1] && st[f+1].v[2]===v[2] && st[f+1].nome===st[i].nome;) f++;
      soste.push({id:id,i:i,f:f,v:v,nome:st[i].nome,n:n++}); i=f+1;
    }
  }
  soste.sort(function(a,b){ return (b.f-b.i)-(a.f-a.i) || a.n-b.n; });      // scelgono prima le soste più lunghe: è lì che un cartellino che salta si nota di più
  soste.forEach(function(so){
    var v=so.v, a, j, W=larghezzaPop(so.nome,k), nc=0; for(a=so.i;a<=so.f;a++) nc=Math.max(nc,nucleoIntorno(v[1],v[2],ob[a].nuclei));
    var prove=latoPrima(so.id,v,postiPop(W,nc,k,H)).concat(postiLontani(W,nc,k,H),postiSuoi(so.id,v,k)), suoi=postiSuoi(so.id,v,k).length, meglio=0, minimo=1e9, r, tot;
    for(j=0;j<prove.length;j++){ r=rettoPop(v,prove[j],W,H); tot=0;
      for(a=so.i;a<=so.f;a++) tot+=costoPop(v,r,k,ob[a].fissi.concat(posti[a]),nomiS,ob[a].punti,ob[a].dopo);      // ogni tappa in cui il posto copre qualcosa che non si sposta costa un'eccezione: prima le meno eccezioni, poi il meno ingombro
      if(j>=prove.length-suoi) tot=Math.max(0,tot-3e4*(so.f-so.i+1)); if(tot<minimo){ minimo=tot; meglio=j; if(!tot) break; } }
    var scelto=prove[meglio].slice(), rs=rettoPop(v,scelto,W,H), g0={o:scelto,r:rs,a:[]}; so.gruppi=[g0];
    for(a=so.i;a<=so.f;a++){ var o=scelto; r=rs;
      if(ingombro(r,ob[a].fissi)+ingombro(r,posti[a])>0){ o=migliorePop(v,prove,W,H,k,ob[a].fissi.concat(posti[a]),nomiS,ob[a].punti,ob[a].dopo); o=o.slice(); r=rettoPop(v,o,W,H); so.gruppi.push({o:o,r:r,a:[a]}); } else g0.a.push(a);      // l'eccezione
      out[so.id][chiaveTappa(T[a].anno,T[a].luoghi,T[a].scena)]={o:o}; posti[a].push(r); }
  });
  daiAria(soste,ob,posti,nomiS,k,H);
  return {k:k,p:out};
}
/* I posti si decidono una volta sola, sulla carta nel suo riquadro. A tutto schermo e ingrandita valgono gli stessi, riscalati: ogni cartellino resta dalla stessa parte del suo punto (27 dicembre 2026).
   `fermi` li tiene tappa per tappa; se la tappa si è aperta a tutto schermo, comeNelRiquadro() li cerca in prova, fuori vista, con le misure del riquadro (largoN) */
var piantaBase=null, fermi={}, provaN=false, largoN=0;
function ingrandita(){ return !provaN&&(grandeSi||!!vista.dentro); }
function fermaDi(anno){ var c=chiaveTappa(anno,luoghiOra,scenaOra), f=fermi[c]; if(ingrandita()) return f?{usa:true,luo:f.luo,pop:f.pop}:null; return fermi[c]={luo:{},pop:{}}; }
function comeNelRiquadro(anno){
  if(!ingrandita()||regia||passoOra!=null||!largoN||fermi[chiaveTappa(anno,luoghiOra,scenaOra)]) return;
  var g=grandeSi, d=vista.dentro, k=vista.k; provaN=true; grandeSi=false; vista.dentro=false; vista.k=1;
  try{ mostraPopoli(anno); }finally{ provaN=false; grandeSi=g; vista.dentro=d; vista.k=k; }
}
function piantaPer(k){
  if(ingrandita()&&piantaBase) return piantaBase;
  if(!piante[k]){ if(Object.keys(piante).length>8) piante={}; piante[k]=faiPianta(k); }
  return piantaBase=piante[k];
}
function caratteriArrivati(){ NF=0; mariPos=null; piante={}; piantaBase=null; fermi={}; larghePop={}; larghiL={}; larghe={}; if(annoVisto!=null) mostraPopoli(annoVisto); }      // con i caratteri veri le misure cambiano
if(document.fonts && document.fonts.ready) document.fonts.ready.then(caratteriArrivati);
if(document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone',caratteriArrivati);      // dal 26 novembre 2026 la carta si disegna prima della città, spesso prima che i caratteri comincino a caricarsi: «ready» può essere già risolta quando le misure si prendono coi caratteri di riserva, e senza questo la pianta dei cartellini restava fatta su quelle
/* su uno schermo stretto la carta rimpicciolisce: cartellini e punti si ingrandiscono per restare leggibili */
/* a tutto schermo restano della stessa misura sullo schermo anche quando si ingrandisce la carta */
function ingrandimento(){
  var lw=larghezzaSvg(), ppu=lw>0?lw/larghezzaVista():1, k=lw<=0?1:grandeSi?Math.max(.4,Math.min(1.8,Math.max(10,Math.min(14,Math.min(window.innerWidth,window.innerHeight)/40))/11.5/ppu)):Math.max(vista.dentro?.35:1,Math.min(2.2,(window.innerWidth<=700?.85:.7)/ppu));      // a tutto schermo: scritte di 10-14 pixel; ingrandita nel riquadro, le scritte restano grandi uguali
  return Math.round(k*20)/20;
}
var rzOra=1;
var fissiTutti=[];
/* cambiato il passo senza cambiare inquadratura, i nomi di città e regioni si scansano dai segni di adesso */
function filiOra(){ return ((scenaFatta&&scenaFatta.linee)||[]).filter(function(r){ return r.p==null||r.p===passoOra||(r.num&&r.p<passoOra); }); }
function nomiDelPasso(){ var f=fissiTutti.filter(function(r){ return r.p==null||r.p===passoOra||(r.num&&r.p<passoOra); }), m=f.slice(); piazzaCitta(ingrandimento(),f,m); piazzaNomi(m,filiOra()); ultimiFissi=f; ultimiTesti=m.slice(f.length).concat((scenaFatta&&scenaFatta.etichette)||[]); piazzaMari(m.slice()); }
var ANNI_TAPPE=null;
function viene(q,anno){      // dove stava un popolo nella tappa di prima: il numero della sosta, o -1
  if(!ANNI_TAPPE) ANNI_TAPPE=tappeCarta().map(function(t){ return t.anno; }); var a=-1e9, i, u=-1; for(i=0;i<ANNI_TAPPE.length;i++) if(ANNI_TAPPE[i]<anno && ANNI_TAPPE[i]>a) a=ANNI_TAPPE[i];
  for(i=0;i<q.t.length;i++) if(a>=q.t[i][0]) u=i; return u; }
/* quando si cambia tappa i popoli camminano per quasi due secondi: il cartellino si spegne in partenza e si riaccende all'arrivo, così non passa sopra le altre scritte (27 dicembre 2026, l'utente: «Occhio alle scritte che si sovrappongono») */
var arrivi=0; function inCammino(p,anno){ var ora=performance.now(), q=p.v[1]+','+p.v[2]+(p.via?' via ':' ')+p.nome+p.c.style.transform; if(p.annoEra!=null&&p.annoEra!==anno&&p.era!==q) p.fino=ora+1750+(p.corsa?p.corsa.dura-1800:0); p.era=q; p.annoEra=anno; if(p.fino>ora){ p.g.classList.add('m-corre'); clearTimeout(arrivi); arrivi=setTimeout(arrivati,p.fino-ora+30); } }
function arrivati(){ var ora=performance.now(), resta=0; for(var id in popoli){ var p=popoli[id]; if(p.fino>ora) resta=Math.max(resta,p.fino-ora); else p.g.classList.remove('m-corre'); } if(resta) arrivi=setTimeout(arrivati,resta+30); }
function capiDentro(anno){ var c=tetra.querySelectorAll('.m-capo'), i, b, dx; for(i=0;i<c.length;i++){ c[i].removeAttribute('transform'); if(!tetrarchia(anno)) continue; try{ b=c[i].getBBox(); }catch(e){ continue; } dx=Math.min(0,bordo[1]-6-b.x-b.width); if(dx<0) c[i].setAttribute('transform','translate('+dx.toFixed(1)+' 0)'); } }
/* I POPOLI CAMMINANO PER TERRA (30 dicembre 2026, l'utente: «L'icona dei goti qui sembra ancora muoversi via mare?»): il segno scivolava in linea retta da una sosta all'altra, e fra il 402 e il 406 i Goti
   passavano sull'Adriatico. Ora segue i punti di passaggio di tutte le soste in mezzo (gli stessi della rotta a punti, quinto elemento di POPOLI in src/mappa/genera.mjs), in avanti e all'indietro.
   Un salto lungo sulla linea del tempo (più di quattro soste) non rifà tutta la storia: il segno si spegne e si riaccende al suo posto. Chi ha chiesto meno animazioni lo trova già arrivato */
function strada(q,da,a){ var giu=a<da, i0=Math.min(da,a), i1=Math.max(da,a), l=[[q.t[i0][1],q.t[i0][2]]], i; for(i=i0+1;i<=i1;i++) l=l.concat(q.t[i][4]||[],[[q.t[i][1],q.t[i][2]]]); return giu?l.reverse():l; }
function misura(l){ var o=[0], i; for(i=1;i<l.length;i++) o.push(o[i-1]+Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1])); return o; }
function posaIn(p){ return 'translate('+p[0]+'px,'+p[1]+'px)'; }
function camminaPopolo(p,u,via){
  var da=p.sosta, corsa=p.corsa; p.sosta=via?null:u; if(da===undefined){ if(p.g.animate) p.g.style.transition='opacity .8s ease'; return; }      // la prima volta è già al suo posto
  if(!p.g.animate || da===p.sosta) return;
  var l, m, i, f=0, resta=null, adesso=corsa&&corsa.a.playState==='running'?corsa.a.effect.getComputedTiming().progress:null;
  if(adesso!=null){ m=misura(corsa.l); f=adesso*m[m.length-1]; for(i=1;i<m.length-1&&m[i]<f;i++); var g=(f-m[i-1])/((m[i]-m[i-1])||1), pt=[corsa.l[i-1][0]+(corsa.l[i][0]-corsa.l[i-1][0])*g,corsa.l[i-1][1]+(corsa.l[i][1]-corsa.l[i-1][1])*g];
    resta=(da!=null&&p.sosta!=null&&(p.sosta-da)*(da-corsa.da)<0)?{l:[pt].concat(corsa.l.slice(0,i).reverse()),u:corsa.da}:{l:[pt].concat(corsa.l.slice(i)),u:da}; }      // a metà strada: chi va avanti finisce il cammino, chi torna indietro rifà i suoi passi
  if(corsa){ corsa.a.cancel(); p.corsa=null; }
  if(da==null || p.sosta==null || pocoMoto) return;
  if(Math.abs(u-da)>4){ try{ p.g.animate([{transform:posaIn([p.q.t[da][1],p.q.t[da][2]])},{transform:posaIn([p.q.t[da][1],p.q.t[da][2]]),opacity:0,offset:.42},{transform:posaIn([p.q.t[u][1],p.q.t[u][2]]),opacity:0,offset:.43},{transform:posaIn([p.q.t[u][1],p.q.t[u][2]])}],{duration:1300,easing:'ease'}); }catch(e){} return; }
  l=resta?resta.l.concat(strada(p.q,resta.u,u).slice(1)):strada(p.q,da,u); m=misura(l); if(!(m[m.length-1]>.5)) return;
  var dura=Math.round(Math.min(3400,1500+m[m.length-1]*2.6));      // un cammino lungo (dalla Calabria alla Gallia) dura di più, così si segue con l'occhio
  try{ p.corsa={l:l,da:da,dura:dura,a:p.g.animate(l.map(function(z,j){ return {transform:posaIn(z),offset:Math.min(1,m[j]/m[m.length-1])}; }),{duration:dura,easing:'ease'})}; }catch(e){}
}
function mostraPopoli(anno){
  comeNelRiquadro(anno);
  var visti={}, id, i, k=ingrandimento(); capiDentro(anno);
  if(k!==ingr){ ingr=k; svg.style.setProperty('--pf',(11.5*k).toFixed(1)+'px'); for(id in popoli) popoli[id].punto.setAttribute('transform','scale('+(k*rzOra).toFixed(3)+')'); }
  misureNomi();
  /* nello zoom della regia la carta cresce fino a 2,5 volte: i cartellini, i punti e i nomi si disegnano più piccoli, così sullo schermo crescono di poco (prima un cartellino usciva dalla carta) */
  var rz=scalaScena<1?Math.pow(scalaScena,2.3):1; if(rz!==rzOra){ rzOra=rz; svg.style.setProperty('--rz',rz.toFixed(3)); for(id in popoli) popoli[id].punto.setAttribute('transform','scale('+(k*rz).toFixed(3)+')'); if(scalaOra) accostaNomi(); }
  var pianta=piantaPer(k), sc=pianta?k/pianta.k:1;
  /* l'ordine conta: prima ciò che non si sposta (rombi), poi la scena (anelli, frecce, spade, fiamme), poi i cartellini dei popoli che hanno il posto della loro sosta,
     poi i nomi di città e regioni e i cartellini dei luoghi, che si scansano e li evitano; infine i cartellini dei popoli che il posto della sosta qui non l'hanno */
  var kl=k*(rz<1?Math.min(1,rz*1.15):1);      // nello zoom della regia rombi e cartellini dei luoghi crescono di poco (29 dicembre 2026: «Magonza» e «Pollenzo» enormi)
  var inPassi=!!passiOra&&passoOra!=null;      // durante i passi cartellini, punti dei popoli e rombi sono spenti (css/carta-racconto.css, .in-passi): non occupano posto (410: il fuoco di Roma finiva in Puglia)
  var H=15*k, pos=posLuoghi(), fissi=(inPassi?[]:pos).map(function(l){ return [l.x,l.y,14*kl,14*kl]; }).concat(tetraIngombri(anno,k)).concat(ingombriCitta(true));
  fissi=fissi.concat(scalaScena<1&&!grandeSi?[]:bordiVista(),inPassi?[]:puntiAnno(anno,k));      // durante l'avvicinamento il bordo della carta intera non conta: vale l'inquadratura (fuoriVista). Nel 260 l'Eufrate sta oltre quel bordo e «Persiani» finiva sotto le spade
  var riposo=fissi.slice(), inScenaOra=!!regia||passoOra!=null; disegnaScena(scenaOra,kl,pos,fissi,k*scalaScena);
  var dopo=inScenaOra?null:fissi.slice(riposo.length); fissiTutti=fissi; if(!inScenaOra) fissi=riposo; if(passoOra!=null) fissi=fissi.filter(function(r){ return r.p==null||r.p===passoOra||(r.num&&r.p<passoOra); });      // num: i tondi numerati dei passi già fatti restano in vista (410: «Ravenna» sul nome di Rimini)
  var ferma=!inScenaOra&&fermaDi(anno), duri=fissi.slice(); piazzaCitta(k,fissi,duri); disegnaLuoghi(kl,15*kl,duri,pos,ferma,dopo);
  var posti=[], qui={}, suFreccia={}; if(inScenaOra||bordo[0]===8) (scenaOra||[]).forEach(function(e){ if((e[0]==='marcia'||e[0]==='mare')&&e[3]&&(passoOra==null||e.p==null||e.p===passoOra)) suFreccia[e[3]]=1; }); if(suFreccia['Vandali, Alani e Svevi']) suFreccia['Svevi']=suFreccia['Vandali e Alani']=1; if(suFreccia.Vandali) suFreccia['Vandali e Alani']=1;      // il nome sulla freccia basta: niente secondo cartellino sopra il primo
  for(id in popoli){
    var p=popoli[id], q=p.q, s=statoPopolo(id,anno), u=s.u, via=s.via, cl=s.cl, v=s.v, nome=s.nome;
    p.g.setAttribute('class','m-popolo '+cl); camminaPopolo(p,u,via); p.g.style.transform=posaIn([v[1],v[2]]); p.v=v; p.via=via;      // p.v serve a segnaVivi
    if(p.nome!==nome){ p.nome=nome; p.t.textContent=nome; }
    var up=viene(q,anno), arriva=!via && up>=0 && up<u && (q.t[up][1]!==q.t[u][1] || q.t[up][2]!==q.t[u][2]);      // 25 dicembre 2026 (l'utente: «si vedono ogni tanto muoversi gli Alamanni ma senza che ci sia una freccia»): prima gli spostamenti lunghi più di 40 anni, o arrivati da troppo tempo, non avevano la linea (19 casi)
    var d='';      // solo l'ultimo tratto: il cammino che ha portato il gruppo dov'è ora
    if(arriva && u>0 && !inScenaOra && !SENZA_ROTTA[id+'|'+q.t[u][0]] && !frecciaDiScena(v,q.t[u-1][1],q.t[u-1][2])){
      var pa=[[q.t[u-1][1],q.t[u-1][2]]].concat(q.t[u][4]||[],[[q.t[u][1],q.t[u][2]]]), lg=0; for(i=1;i<pa.length;i++) lg+=Math.hypot(pa[i][0]-pa[i-1][0],pa[i][1]-pa[i-1][1]);
      if(lg>=14) d='M'+pa.map(function(z){ return z[0]+' '+z[1]; }).join('L'); }
    p.rotta.setAttribute('d',d||'M0 0'); p.sotto.setAttribute('d',d||'M0 0'); p.rotta.setAttribute('class','m-rotta '+(d?cl:'via')); p.sotto.setAttribute('class','m-rotta-f'+(d?'':' via'));
    if(via) continue;
    visti[cl]=1;
    /* il posto della sosta, dalla pianta; se qui copre un rombo, un segno della scena o un altro cartellino (durante lo zoom la scena cambia), il cartellino cercherà il suo posto da solo */
    var W=larghezzaPop(nome,k), x=pianta&&pianta.p[id]&&pianta.p[id][chiaveTappa(anno,luoghiOra,scenaOra)], o=x?[x.o[0]*sc,x.o[1]*sc]:null;
    if(ferma&&ferma.usa&&ferma.pop[id]) o=[dentroVista(v[1],ferma.pop[id][0]*k,W),ferma.pop[id][1]*k];
    else if(o && ingombro(rettoPop(v,o,W,H),duri)+ingombro(rettoPop(v,o,W,H),posti)>0) o=null;
    if(o) posti.push(rettoPop(v,o,W,H));
    qui[id]={v:v,W:W,o:o,ripete:!!suFreccia[nome]};
  }
  var fp=duri.concat(posti), messi=fp.slice(), nomiS=nomiScatole(), puntiS=puntiAnno(anno,k);
  for(id in qui){
    var c=qui[id], r; p=popoli[id]; v=c.v; W=c.W; o=c.o;
    p.c.style.opacity=''; if(!o){ var nq=nucleoIntorno(v[1],v[2]), pq=latoPrima(id,v,postiPop(W,nq,k,H)).concat(postiLontani(W,nq,k,H),postiSuoi(id,v,k),giraIntorno(24*k,60*k,6*k).map(function(z){ return [z[0]*(W/2+20*k)/(40*k),z[1]-H/2]; })); o=migliorePop(v,pq,W,H,k,messi,nomiS,puntiS); if(ingombro(rettoPop(v,o,W,H),messi)>0) p.c.style.opacity='0'; else messi.push(rettoPop(v,o,W,H)); }
    if(c.ripete) p.c.style.opacity='0'; p.punto.style.opacity=p.c.style.opacity==='0'?'0':'';
    if(ferma&&!ferma.usa) ferma.pop[id]=p.c.style.opacity==='0'?null:[o[0]/k,o[1]/k];
    r=rettoPop(v,o,W,H);
    p.fondo.setAttribute('x',(-W/2).toFixed(1)); p.fondo.setAttribute('width',W.toFixed(1)); p.fondo.setAttribute('height',H.toFixed(1)); p.omb.setAttribute('x',(-W/2+1.1*k).toFixed(1)); p.omb.setAttribute('y',(1.4*k).toFixed(1)); p.omb.setAttribute('width',W.toFixed(1)); p.omb.setAttribute('height',H.toFixed(1)); p.t.setAttribute('y',(H*.72).toFixed(1));
    p.c.style.transform='translate('+((r[0]-v[1])*rz).toFixed(1)+'px,'+(o[1]*rz).toFixed(1)+'px)'+(rz<1?' scale('+rz.toFixed(3)+')':'');
    if(p.c.style.opacity==='0') p.filo.setAttribute('d',''); else{ var dl=lontano(r,v[1],v[2]), altro=puntiS.some(function(z){ return Math.abs(z[0]-v[1])+Math.abs(z[1]-v[2])>=1&&lontano(r,z[0],z[1])<dl+1; }); filo(p.filo,(r[0]-v[1])*rz,o[1]*rz,W*rz,H*rz,k*rz,altro); }
    inCammino(p,anno);
  }
  piazzaNomi(messi,scalaScena<1&&!passiOra?filiOra():null); piazzaMari(messi.slice()); tagli();
  ultimiTesti=(inPassi?[]:posti).concat(duri.filter(function(x){ return x.cp; }),messi.slice(fp.length).filter(function(x){ return !inPassi||x.reg; }),(scenaFatta&&scenaFatta.etichette)||[]); ultimiFissi=fissi; sistemaSegni(ultimiTesti,ultimiFissi);
  segnaVivi();      // le classi dei gruppi sono appena state riscritte
  return visti;
}
/* Con una voce degli stati accesa (o un tetrarca, o un fratello di Verdun) restano vivi i popoli il cui punto cade in una regione accesa: punto, cartellino e rotta
   (26 novembre 2026, l'utente: «quando faccio un click su una pillola il nome ("Unni" in questo caso), va visto»); gli altri restano attenuati (css/carta.css) */
function segnaVivi(){
  var acc=[], id, k, p, si, pt=svg.createSVGPoint();
  if(svg.classList.contains('m-fuoco')) for(k in regioni) if(regioni[k].classList.contains('acceso')) acc.push(regioni[k]);
  for(id in popoli){ p=popoli[id]; si=false;
    if(acc.length && p.v && !p.via){ pt.x=p.v[1]; pt.y=p.v[2]; for(k=0;k<acc.length && !si;k++){ try{ si=acc[k].isPointInFill(pt); }catch(e){} } }
    p.g.classList.toggle('vivo',si); p.rotta.classList.toggle('vivo',si); p.sotto.classList.toggle('vivo',si);
  }
}

/* Le legende mostrano solo ciò che c'è sulla carta in quella tappa, e le voci cambiano nome col tempo (l'impero «d'Occidente» esiste dal 395).
   Sul PC il riquadro della carta tiene l'altezza della tappa con più voci, così la pagina non salta da una tappa all'altra (spazioLegende). */
function campione(s){ return s==='conteso'?'repeating-linear-gradient(130deg,#9A2F2A 0 3px,#DCD0B8 3px 6px)':s==='regno:isola'?'repeating-linear-gradient(130deg,#6F86C4 0 3px,#C3D4F6 3px 6px)':s==='regno:ombraunni'?'repeating-linear-gradient(130deg,#9C9B86 0 3px,#E9E0CC 3px 6px)':s==='ignoto'?'repeating-linear-gradient(130deg,#A8976F 0 2px,#EDE5D3 2px 6px)':s.indexOf('regno:')===0?REGNI[s.slice(6)][0]:'var(--st-'+s+')'; }      // il quadratino della legenda
function voceStato(s,anno){
  if(s==='usurpatore' && tetrarchia(anno)) return 'Carausio, poi Alletto: ribelli in Britannia fino al 296';
  if(s.indexOf('regno:')===0){ var c=s.slice(6); return c==='italia'?(anno<493?'regno d\'Italia di Odoacre':'regno degli Ostrogoti'):c==='franchi'&&anno<511?'regno dei Franchi':REGNI[c][1]; }
  return s==='roma'?(anno<395?'impero romano':'impero d\'Occidente'):s==='usurpatore'?(anno<455?'territorio con un imperatore rivale':'territorio romano che il governo di Ravenna non controlla più'):s==='conteso'?'regione contesa in guerra':
    s==='federati'?'popoli insediati per trattato':s==='regno'?'regno':s==='oriente'?'impero d\'Oriente':
    s==='califfato'?(anno<750?'califfato':'califfato ed emirati arabi'):s==='carolingio'?(anno<843?'impero dei Franchi':'regni franchi dopo la divisione dell\'843'):s==='chiesa'?'terre della Chiesa':s==='ignoto'?'nessun potere noto':s==='fuori'?'terre mai romane':(anno<395?'abbandonata da Roma':'fuori dal controllo romano');
}
/* lo scudo di un popolo nella legenda: lo stesso segno della carta, coi suoi colori (css/stile.css, .m-popolo) */
function scudoLegenda(dove,cl){ var s=document.createElementNS('http://www.w3.org/2000/svg','svg'); s.setAttribute('viewBox','-9 -9 18 18'); s.setAttribute('class','m-popolo '+cl); s.setAttribute('aria-hidden','true');
  el('path',{d:'M-6.4 6.6L5.2 -7.2M6.4 6.6L-5.2 -7.2','class':'m-lance'},s); el('path',{d:'M6.6 -8.9L6.1 -5.9L4.1 -7.6ZM-6.6 -8.9L-6.1 -5.9L-4.1 -7.6Z','class':'m-lance-punte'},s);
  el('circle',{r:6.3,fill:'none',stroke:'#2B2420','stroke-width':1},s); el('circle',{'class':'m-punto',r:5.2},s); el('path',{d:'M-3.4 -1.8A3.9 3.9 0 0 1 1.8 -3.4','class':'m-scudo-luce'},s); el('circle',{r:1.6,'class':'m-umbone'},s); dove.appendChild(s); }
var legenda=document.getElementById('legendaMappa'), legendaPopoli=document.getElementById('legendaPopoli'), vociStati={}, vociPopoli={};
/* La legenda risponde. Ogni voce è un bottone: toccata, lascia vive sulla carta le sole regioni di quel colore (o i soli popoli con quel rapporto) e attenua il resto;
   un secondo tocco rilascia. Toccare una regione fa comparire un cartellino con il suo nome e il suo stato in quell'anno, e segna la voce in legenda.
   Sui telefoni la legenda sta su due righe: se le voci sono di più, un bottone «+N» la apre per intero (css/carta.css). */
var fuoco=null, fuocoP=null, statoOra={}, inMisura=false;
/* 31 dicembre 2026 (l'utente, con «Carausio» acceso nel 293: «Fa vedere tutta la mappa, non solo la Britannia»): le zone dei quattro imperatori si spengono anche quando è accesa la voce di un territorio che non è il loro */
function zonaSpenta(k){ return fuocoT?fuocoT!==k:!!fuoco&&fuoco!=='roma'; }
function applicaFuoco(){
  if(fuoco && (!vociStati[fuoco] || vociStati[fuoco].v.hidden)) fuoco=null;      // la voce accesa non c'è più in questa tappa
  if(fuocoP && (!vociPopoli[fuocoP] || vociPopoli[fuocoP].hidden)) fuocoP=null;
  if(fuocoT && (!areeTetra[fuocoT] || annoVisto==null || !tetrarchia(annoVisto))) fuocoT=null;      // fuori dagli anni della tetrarchia il nome acceso si spegne
  if(fuocoV && (!areeV[fuocoV] || !verdunOra())) fuocoV=null;      // prima del 843 il fratello acceso si spegne
  var at=fuocoT?areeTetra[fuocoT]:fuocoV?areeV[fuocoV]:null, k, q;
  svg.classList.toggle('m-fuoco',!!fuoco||!!at); if(fuocoP) svg.setAttribute('data-fuoco',fuocoP); else svg.removeAttribute('data-fuoco');
  for(k in regioni){ q=at?(at[k]||(k==='britannia'&&britanniaDiCostanzo()?1:0)):0; regioni[k].classList.toggle('acceso',at?!!q:(!!fuoco && (statoOra[k]||'perso')===fuoco)); regioni[k].classList.toggle('incerto',q===2); }
  for(k in nomiTetra) nomiTetra[k].setAttribute('aria-pressed',k===fuocoT?'true':'false');
  [].forEach.call(rigaLuoghi.querySelectorAll('.sede'),function(r){ r.setAttribute('aria-pressed',r.getAttribute('data-t')===fuocoT?'true':'false'); });      // le residenze sotto la carta
  tetra.classList.toggle('con-fuoco',!!fuocoT||zonaSpenta()); scriviNotaTetra();
  [].forEach.call(tetra.querySelectorAll('.zona-t'),function(g){ g.classList.toggle('spenta',zonaSpenta(g.getAttribute('data-k'))); });
  vociT.forEach(function(v){ v.setAttribute('aria-pressed',v.getAttribute('data-t')===fuocoT?'true':'false'); });
  vociV.forEach(function(v){ v.setAttribute('aria-pressed',v.getAttribute('data-t')===fuocoV?'true':'false'); });
  /* Verdun: il nome acceso, le pastiglie sotto la carta e, nelle regioni tagliate, le parti degli altri due coperte di beige */
  for(k in nomiV) nomiV[k].setAttribute('aria-pressed',k===fuocoV?'true':'false');
  for(k in pezziV) pezziV[k].classList.toggle('spento',!!fuocoV && k!==fuocoV);
  [].forEach.call(rigaLuoghi.querySelectorAll('.fratello'),function(r){ r.setAttribute('aria-pressed',r.getAttribute('data-v')===fuocoV?'true':'false'); });
  verdun.classList.toggle('con-fuoco',!!fuocoV); verdunParti.classList.toggle('con-fuoco',!!fuocoV); scriviNotaVerdun();
  for(k in vociStati) vociStati[k].v.setAttribute('aria-pressed',k===fuoco?'true':'false');
  for(k in vociPopoli) vociPopoli[k].setAttribute('aria-pressed',k===fuocoP?'true':'false');
  legenda.classList.toggle('con-fuoco',!!fuoco); if(legendaPopoli) legendaPopoli.classList.toggle('con-fuoco',!!fuocoP);
  segnaVivi(); if(tele) tele.accendi(); if(window.RM_racconto&&RM_racconto.segnaVoci) RM_racconto.segnaVoci();
  if(grandeSi && !inMisura) adatta();      // a tutto schermo in verticale la carta prende l'altezza lasciata da ciò che sta sotto in questa tappa (legende, note della tetrarchia e di Verdun, che cambiano col tocco)
}
function voceCliccabile(v,fa){
  v.setAttribute('role','button'); v.tabIndex=0; v.setAttribute('aria-pressed','false'); v.addEventListener('click',fa);
  v.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); fa(); } });
}
function bottoneAltre(el){
  var b=document.createElement('button'); b.type='button'; b.className='leg-altre'; b.hidden=true; el.appendChild(b); el._altre=b;
  b.addEventListener('click',function(){ el.classList.toggle('aperta'); misuraLegende(); if(grandeSi) adatta(); });
}
function misuraLegende(){
  [legenda,legendaPopoli].forEach(function(el){
    if(!el || !el._altre) return; var b=el._altre; el.classList.remove('tagliata'); el.style.maxHeight='';
    if(el.classList.contains('aperta')){ b.hidden=false; b.textContent='meno'; b.setAttribute('aria-label','Mostra meno voci della legenda'); return; }
    /* sul telefono la legenda chiusa si taglia sopra la prima riga che non entra intera (una voce lunga va su due righe e sposta le altre): niente voci che affiorano a metà */
    var lim=parseFloat(getComputedStyle(el).maxHeight);
    function taglia(){ el.style.maxHeight=''; if(!isFinite(lim)) return; var cs=getComputedStyle(el), sotto0=parseFloat(cs.paddingBottom)+parseFloat(cs.borderBottomWidth), t0=el.getBoundingClientRect().top, taglio=null;
      [].forEach.call(el.querySelectorAll('span'),function(v){ if(v.hidden) return; var r=v.getBoundingClientRect(); if(r.height && r.bottom-t0>lim-sotto0+.5 && (taglio===null||r.top<taglio)) taglio=r.top; });
      if(taglio!==null && taglio-t0<lim) el.style.maxHeight=Math.max(0,Math.round(taglio-t0))+'px'; }
    taglia();
    var sotto=function(){ var fondo=el.getBoundingClientRect().bottom-3, q=0; [].forEach.call(el.querySelectorAll('span'),function(v){ if(!v.hidden && v.getBoundingClientRect().top>=fondo) q++; }); return q; }, n=sotto();
    if(!n){ b.hidden=true; return; }
    el.classList.add('tagliata'); taglia(); n=sotto();      // fa posto al bottone (le righe cambiano: si ritaglia), poi riconta le voci rimaste sotto
    b.hidden=!n; b.textContent='+'+n; b.setAttribute('aria-label','Mostra le altre '+n+' voci della legenda'); if(!n) el.classList.remove('tagliata');
  });
}
STATI.forEach(function(s){
  var v=document.createElement('span'), i=document.createElement('i'), t=document.createTextNode(s[1]||voceStato(s[0],600));
  i.style.background=campione(s[0]);
  v.appendChild(i); v.appendChild(t); legenda.appendChild(v); vociStati[s[0]]={v:v,t:t};
  voceCliccabile(v,function(){ fuoco=fuoco===s[0]?null:s[0]; fuocoP=fuocoT=fuocoV=null; applicaFuoco(); });
});
bottoneAltre(legenda);
var vociT=[];
if(G.tetrarchia) TETRARCHI.forEach(function(q){
  var v=document.createElement('span'), i=document.createElement('i'); i.style.background=COLORE_T[q[0]]; v.setAttribute('data-t',q[0]); v.appendChild(i); v.appendChild(document.createTextNode(q[1]+' · '+q[2])); v.className='lunga'; v.hidden=true; legenda.insertBefore(v,legenda.firstChild&&vociT.length?vociT[vociT.length-1].nextSibling:legenda.firstChild); vociT.push(v);
  voceCliccabile(v,function(){ toccaTetra(q[0]); });
});
/* 843: tre voci come quelle dei tetrarchi; js/racconto.js le mette in vista sotto la carta (29 dicembre 2026, l'utente: «la legenda della divisione deve essere più visibile») */
var vociV=[];
if(G.verdun && G.verdun.gruppi) FRATELLI.forEach(function(q){
  var v=document.createElement('span'), i=document.createElement('i'); i.style.background=COLORE_V[q[0]]; v.setAttribute('data-t',q[0]); v.appendChild(i); v.appendChild(document.createTextNode(q[1]+' · '+q[2])); v.className='lunga'; v.hidden=true; legenda.insertBefore(v,vociV.length?vociV[vociV.length-1].nextSibling:legenda.firstChild); vociV.push(v);
  voceCliccabile(v,function(){ toccaVerdun(q[0]); });
});
if(legendaPopoli && G.popoli) RAPPORTI.forEach(function(r){ var v=document.createElement('span'), i=document.createElement('i'); scudoLegenda(i,r[0]); v.appendChild(i); v.appendChild(document.createTextNode(r[1])); legendaPopoli.appendChild(v); vociPopoli[r[0]]=v;
  voceCliccabile(v,function(){ fuocoP=fuocoP===r[0]?null:r[0]; fuoco=fuocoT=fuocoV=null; applicaFuoco(); }); });
if(legendaPopoli) bottoneAltre(legendaPopoli);
var ultimo=null, legendeMax=0;
/* Le legende sono alte quanto le loro voci: niente più fascia vuota fra gli stati e «I popoli» nelle tappe con poche voci. Perché la pagina non salti
   da una tappa all'altra, sul PC (carta in pagina, più larga di 700 punti) l'altezza della tappa con più voci la tiene il riquadro della carta,
   e lo spazio che avanza resta in fondo, sotto la nota. A tutto schermo la misura (legendeMax) serve ad adatta() per lasciare posto alle legende. */
function spazioLegende(){
  var prima=ultimo, T=(window.RM_DATI||{}).TAPPE||[], alta=0, r, riq=legenda.parentNode, largo=document.body.classList.contains('impero-largo'), fisso=false; inMisura=true;      // 23 novembre 2026: l'utente non vuole lo spazio vuoto sotto la nota; il riquadro finisce con le sue legende (la linea del tempo resta ferma in fondo)
  legenda.style.minHeight=''; riq.style.minHeight='';
  if(legendaPopoli){ legendaPopoli.style.minHeight=''; for(r in vociPopoli) vociPopoli[r].hidden=false; }
  if(largo) document.body.classList.remove('impero-largo');      // si misura con le legende sotto la carta
  legendeMax=0;
  T.forEach(function(t){ if(!t.regioni) return; aggiornaLegende(t.regioni,t.anno,null); legendeMax=Math.max(legendeMax,legenda.offsetHeight+(legendaPopoli?legendaPopoli.offsetHeight:0)); if(fisso) alta=Math.max(alta,riq.offsetHeight); });
  if(alta) riq.style.minHeight=alta+'px';
  if(largo) document.body.classList.add('impero-largo');
  inMisura=false; ultimo=prima; if(ultimo) aggiornaLegende(ultimo[0],ultimo[1],ultimo[2]); else misuraLegende();
  if(grandeSi) adatta();
}
function aggiornaLegende(stati,anno,visti){
  ultimo=[stati,anno,visti]; var ci={}, id, s;
  for(id in regioni) ci[stati[id]||'perso']=1;
  var tt=anno!=null?tetrarchia(anno):annoVisto!=null&&tetrarchia(annoVisto);
  vociT.forEach(function(v){ v.hidden=!tt; }); vociV.forEach(function(v){ v.hidden=!((anno!=null?anno:annoVisto)>=843); });
  for(s in vociStati){ vociStati[s].v.hidden=!ci[s]||(tt&&s==='roma'); if(anno!=null){ var n=voceStato(s,anno); if(vociStati[s].t.nodeValue!==n){ vociStati[s].t.nodeValue=n; vociStati[s].v.classList.toggle('lunga',n.length>38); } } }
  if(visti) for(s in vociPopoli) vociPopoli[s].hidden=!visti[s];
  if(!inMisura) misuraLegende();
}
/* il cartellino di una regione toccata: nome e stato in quell'anno */
var chi=document.createElement('p'), chiOra=0, giu=null; chi.className='m-chi'; chi.hidden=true; chi.setAttribute('aria-live','polite'); ospite.appendChild(chi);
function nascondiChi(){ clearTimeout(chiOra); if(!chi.hidden){ chi.hidden=true; for(var k in vociStati) vociStati[k].v.classList.remove('indicata'); } }
function regioneA(cx,cy){
  var m=svg.getScreenCTM(); if(!m) return null; var pt=svg.createSVGPoint(); pt.x=cx; pt.y=cy; pt=pt.matrixTransform(m.inverse());
  var ids=Object.keys(regioni); for(var i=ids.length-1;i>=0;i--){ try{ if(regioni[ids[i]].isPointInFill(pt)) return ids[i]; }catch(e){ return null; } }      // dall'ultima disegnata: è quella che si vede
  return null;
}
svg.addEventListener('pointerdown',function(e){ giu=[e.clientX,e.clientY]; nascondiChi(); });
svg.addEventListener('click',function(e){
  if(giu && Math.hypot(e.clientX-giu[0],e.clientY-giu[1])>6) return;      // era un trascinamento della carta
  var kt=nomeTetraA(e.clientX,e.clientY); if(kt){ toccaTetra(kt); return; }      // un nome della tetrarchia: accende la sua parte
  var kv=nomeVerdunA(e.clientX,e.clientY); if(kv){ toccaVerdun(kv); return; }      // un fratello di Verdun: accende la sua parte
  var id=regioneA(e.clientX,e.clientY); if(!id) return;
  var st=statoOra[id]||'perso', r=ospite.getBoundingClientRect(), b=document.createElement('b'), x=e.clientX-r.left, y=e.clientY-r.top;
  chi.textContent=''; b.textContent=G.regioni[id].nome; chi.appendChild(b); chi.appendChild(document.createTextNode(st==='fuori'?'mai appartenuta all\'impero':voceStato(st,annoVisto!=null?annoVisto:600)));
  chi.hidden=false; var w=chi.offsetWidth, sotto=y<chi.offsetHeight+18;
  chi.style.left=Math.max(w/2+6,Math.min(r.width-w/2-6,x))+'px'; chi.style.top=(sotto?y+16:y-12)+'px'; chi.classList.toggle('sotto',sotto);
  var v=vociStati[st]; if(v && !v.v.hidden){ v.v.classList.add('indicata'); if(v.v.getBoundingClientRect().top>=legenda.getBoundingClientRect().bottom-2){ legenda.classList.add('aperta'); misuraLegende(); } }      // la voce era fra quelle nascoste: la legenda si apre
  clearTimeout(chiOra); chiOra=setTimeout(nascondiChi,5000);
});
/* Su Safari per iPhone, scorrendo, la barra degli indirizzi entra ed esce e la finestra cambia di continuo la sola altezza: in pagina le legende non dipendono
   dall'altezza, quindi non si rimisurano (prima ogni volta si rifacevano tutte, una per tappa, e la pagina poteva dare scatti mentre si legge). A tutto schermo sì. */
/* riappare: sul telefono la carta torna visibile dopo essere stata nascosta dalla scheda «Roma»; va ridisegnata, perché da nascosta i cartellini si misurano su una larghezza zero (24 novembre 2026) */
var attesa=0, largPrima=window.innerWidth, svgPrima=1; if(tele && window.ResizeObserver) new ResizeObserver(function(){ if(!regia) teleVedi(false); }).observe(telaio);      // la carta cambia misura, o ricompare: le tele seguono
window.addEventListener('resize',function(){ var w=window.innerWidth, soloAltezza=w===largPrima, ls=rettoSvg().width, riappare=ls>0&&!svgPrima; largPrima=w; svgPrima=ls; if(grandeSi && regia){ if(soloAltezza){ clearTimeout(attesa); attesa=setTimeout(function poi(){ if(regia) attesa=setTimeout(poi,600); else adatta(); },600); return; } fermaRegia(); } if(LIEVE && regia) lieve.chiave=null; adatta(); if(soloAltezza && !grandeSi && !riappare) return; clearTimeout(attesa); attesa=setTimeout(function(){ spazioLegende(); if(ultimo&&ultimo[1]!=null) mostraPopoli(ultimo[1]); segnaFuori(); },200); });
spazioLegende();

/* A tutto schermo la carta riempie la finestra e si può ingrandire e trascinare (rotella, due dita, i bottoni + e −). La finestra sulla carta (viewBox) prende
   il rapporto del riquadro, non esce mai dal disegno (G.w x G.h) e a ingrandimento 1 mostra almeno il ritaglio di sempre. Fuori dallo schermo intero la carta
   resta ferma, così sui telefoni la pagina scorre. */
var BASE=[95,55,810,518], vista={k:1,cx:500,cy:314,w:BASE[2],h:BASE[3]}, grandeSi=false, daRifare=0;
function larghezzaVista(){ return !grandeSi?(vista.dentro?BASE[2]/vista.k:BASE[2]):(vista.alto?BASE[2]:vista.w)/vista.k; }      // vista.dentro: carta ingrandita col pizzico nel suo riquadro
/* La larghezza della carta sullo schermo. A tutto schermo la decide adatta() e non cambia ingrandendo o trascinando: si misura una volta sola (24 novembre 2026).
   Misurarla dopo ogni cambio del viewBox costringeva il browser a rifare subito l'impaginazione di tutte le scritte (20 ms a ogni scatto della rotella) */
var largoSvg=0;
function larghezzaSvg(){ if(!grandeSi){ if(provaN) return largoN; var ln=rettoSvg().width; if(ln>0&&Math.abs(ln-largoN)>1){ largoN=ln; fermi={}; piantaBase=null; } return ln; } if(!largoSvg) largoSvg=rettoSvg().width; return largoSvg;}
/* Trascinare, pizzicare e la rotella a tutto schermo senza ridisegnare la carta a ogni mossa (15 dicembre 2026; la regola nata col crash del 14: un attributo che fa
   ridisegnare un SVG grande non si anima a ogni fotogramma). Durante un gesto (dito o mouse giù, o una raffica di rotella) il viewBox resta fermo su un riquadro U
   e cambia solo la trasformazione CSS dell'svg, che la scheda grafica compone; il viewBox vero si scrive a gesto finito. U è la vista allargata di GESTO_F volte per lato
   (dentro il disegno), e l'svg è grande altrettanto e spostato, tagliato dal telaio: trascinando la scala resta 1 e la carta resta nitida; U si rifà (un ridisegno)
   quando la vista ne esce o quando, avvicinandosi, la scala supera GESTO_K. Cartellini e nomi restano quelli di prima fino alla fine del gesto. */
var GESTO_F=1.5, GESTO_K=1.6, PAUSA_ROTELLA=180, gst={dito:false,ruota:false,mosso:false,u:null,sU:1,off:[0,0],L:0,H:0,f:1,aperto:false,t:'',timer:0,rifatti:0};      // PAUSA_ROTELLA: millisecondi senza scatti dopo cui la raffica di rotella è finita
function gestoTogli(){ if(!gst.u) return; gst.u=null; if(gst.aperto||gst.f!==1){ svg.style.transform=''; svg.style.transformOrigin=''; svg.style.willChange=''; svg.style.left=svg.style.top=svg.style.width=svg.style.height=''; } gst.aperto=false; gst.f=1; }      // via trasformazione e misure: il viewBox lo scrive chi chiama
function gestoFissa(){ if(!gst.u) return; gestoTogli(); if(gst.t) scriviVB(gst.t); }      // la carta torna ferma sulla vista di adesso
function gestoAzzera(){ gst.dito=gst.ruota=false; clearTimeout(gst.timer); gst.timer=0; gst.mosso=false; gestoFissa(); }
function gestoFine(){ if(gst.dito||gst.ruota) return; var m=gst.mosso; gst.mosso=false; gestoFissa(); if(m && (grandeSi||vista.dentro)) applicaVista(); }      // a gesto finito il viewBox vero e, se l'ingrandimento è cambiato, cartellini e nomi rifatti (applicaVista)
function gestoDentro(a,b){ var m=.01; return a[0]>=b[0]-m && a[1]>=b[1]-m && a[0]+a[2]<=b[0]+b[2]+m && a[1]+a[3]<=b[1]+b[3]+m; }      // senza margine: ai bordi non deve restare nemmeno una riga vuota
function gestoRifai(vv,L,H){      // U attorno alla parte vista vv, e l'svg grande L·f x H·f, spostato in modo che a scala 1 mostri vv al suo posto
  var fx=Math.max(1,Math.min(GESTO_F,G.w/vv[2])), fy=Math.max(1,Math.min(GESTO_F,G.h/vv[3])), w=vv[2]*fx, h=vv[3]*fy, s=vv[4];      // un margine per lato: sul telefono in piedi la vista prende già tutta l'altezza del disegno, ma di lato c'è posto
  var u=[Math.max(0,Math.min(G.w-w,vv[0]+vv[2]/2-w/2)),Math.max(0,Math.min(G.h-h,vv[1]+vv[3]/2-h/2)),w,h], off=[(u[0]-vv[0])*s,(u[1]-vv[1])*s];
  svg.style.left=off[0].toFixed(2)+'px'; svg.style.top=off[1].toFixed(2)+'px'; svg.style.width=(L*fx).toFixed(2)+'px'; svg.style.height=(H*fy).toFixed(2)+'px';
  svg.setAttribute('viewBox',testoVB(u,3)); gst.u=u; gst.sU=s; gst.off=off; gst.L=L; gst.H=H; gst.f=2; gst.rifatti++;      // gst.f diverso da 1: l'svg ha misure sue, da togliere a gesto finito
}
function gestoMostra(V,t){
  gst.t=t; var rc=rettoSvg(), L=rc.width, H=rc.height; if(!(L>0&&H>0)){ gestoTogli(); scriviVB(t); return; }
  var vv=vistoDi(V,L,H);
  if(!gst.u){ var a=(svg.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number); if(a.length===4 && a.every(isFinite) && a[2]>0 && a[3]>0){ var va=vistoDi(a,L,H); gst.u=va.slice(0,4); gst.sU=va[4]; gst.off=[0,0]; gst.L=L; gst.H=H; gst.f=1; } }      // all'inizio U è ciò che si vede già: avvicinandosi non si ridisegna nulla
  if(!gst.u || L!==gst.L || H!==gst.H || vv[4]/gst.sU>GESTO_K || !gestoDentro(vv,gst.u)){ if(gst.u && (L!==gst.L || H!==gst.H)) gestoTogli(); gestoRifai(vv,L,H); }
  if(tele) tele.vedi(vv,true);
  var k=vv[4]/gst.sU, tx=(gst.u[0]-vv[0])*vv[4]-gst.off[0], ty=(gst.u[1]-vv[1])*vv[4]-gst.off[1];      // scala e spostamento (origine in alto a sinistra dell'svg) che mostrano vv col disegno di U
  if(!gst.aperto){ if(Math.abs(k-1)<1e-4 && Math.abs(tx)<.05 && Math.abs(ty)<.05) return; gst.aperto=true; svg.style.transformOrigin='0 0'; svg.style.willChange='transform'; }
  svg.style.transform='translate('+tx.toFixed(2)+'px,'+ty.toFixed(2)+'px) scale('+k.toFixed(5)+')';
}
/* a tutto schermo: un nome che il bordo della vista taglierebbe a metà si nasconde finché non torna intero */
var dopoTagli=0, dopoTagli2=0; function tagli(){ clearTimeout(dopoTagli); clearTimeout(dopoTagli2); dopoTagli=setTimeout(segnaTagli,160); dopoTagli2=setTimeout(segnaTagli,1150); }      // il secondo controllo a zoom fermo: a metà dello zoom «Roma» risultava fuori e il suo disegno spariva
function segnaTagli(){ var q=svg.querySelectorAll('.m-nome,.m-nome-mare,.m-citta text,.m-segno-citta,.m-popolo,.m-luogo,.m-scena .num'), R=ospite.getBoundingClientRect(), via=[], i; for(i=0;i<q.length;i++){ if(!grandeSi&&!vista.dentro&&!regia){ via.push(0); continue; } var e=q[i], c=e.querySelector?e.querySelector('.m-cartello')||e:e, r=c.getBoundingClientRect(); via.push(r.width&&(r.left<R.left-1||r.right>R.right+1||r.top<R.top-1||r.bottom>R.bottom+1)&&!(r.right<R.left||r.left>R.right||r.bottom<R.top||r.top>R.bottom)?1:0); }
  for(i=0;i<q.length;i++) q[i].classList.toggle('m-tagliato',!!via[i]);
  if(grandeSi||vista.dentro||regia) for(var id in segniCitta){ var sg=segniCitta[id].g, rg=sg.getBoundingClientRect(); if(scritte[id]&&rg.width&&(sg.classList.contains('m-tagliato')||rg.right<R.left||rg.left>R.right||rg.bottom<R.top||rg.top>R.bottom)) scritte[id].classList.add('m-tagliato'); }      // «Roma» da sola nel mare, col disegno fuori dal bordo
  var vb=(svg.getAttribute('viewBox')||'').split(' ').map(Number), sc=R.width/(vb[2]||BASE[2]); if(!grandeSi){ [].forEach.call(svg.querySelectorAll('.m-capo,.m-verdun text'),function(e){ e.removeAttribute('transform'); e.classList.remove('m-tagliato'); }); capiDentro(annoVisto); return; }      // fino al 30 dicembre 2026 qui si toglieva lo spostamento appena dato: sul telefono «Nicomedia» restava tagliata
  /* a tutto schermo il nome di un imperatore o di un fratello che il bordo taglia rientra; se lì finirebbe su una città («Galerio» su «Roma») o se è fuori per più di metà, si spegne finché non torna intero */
  var citta=[].map.call(svg.querySelectorAll('.m-citta text:not(.m-tagliato),.m-segno-citta:not(.m-tagliato)'),function(e){ return e.getBoundingClientRect(); });
  [].forEach.call(svg.querySelectorAll('.m-capo,.m-verdun text'),function(e){ e.removeAttribute('transform'); var r=e.getBoundingClientRect(), d=r.right-R.right+8, g=R.left+8-r.left, s=d>0?-d:g>0?g:0, a=r.left+s, b=r.right+s, no=!!r.width&&(Math.abs(s)>r.width*.5||r.top<R.top-1||r.bottom>R.bottom+1);
    if(s&&!no){ no=citta.some(function(q){ return q.width&&q.left<b&&q.right>a&&q.top<r.bottom&&q.bottom>r.top; }); if(!no) e.setAttribute('transform','translate('+(s/sc).toFixed(1)+' 0)'); }
    e.classList.toggle('m-tagliato',no); }); }
if(window.MutationObserver) new MutationObserver(tagli).observe(svg,{attributes:true,attributeFilter:['viewBox']});
function applicaVista(){ tagli();
  if(!grandeSi && !vista.dentro){ gestoTogli(); svg.setAttribute('viewBox',BASE.join(' ')); teleVedi(false); return; }
  if(vista.k<=1.001){ vista.k=1; vista.cx=500; vista.cy=314; }      // tornati all'ingrandimento 1 si rivede la carta intera, centrata come sempre: non resta spostata verso il punto che si stava guardando
  var w=vista.w/vista.k, h=vista.h/vista.k, cresce=false;
  if(vista.alto){ w=BASE[2]/vista.k; h=Math.min(G.h,w*vista.alto/vista.aw); var hp=Math.round(vista.aw*h/w)+'px'; cresce=ospite.style.height!==hp; ospite.style.height=hp; largoSvg=0; }      // schermo alto e stretto: ingrandendo, il riquadro cresce in altezza finché c'è posto (e la larghezza si rimisura)
  vista.cx=Math.max(w/2,Math.min(G.w-w/2,vista.cx)); vista.cy=Math.max(h/2,Math.min(G.h-h/2,vista.cy));
  var t=(vista.cx-w/2).toFixed(1)+' '+(vista.cy-h/2).toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1);
  if(LIEVE && (gst.dito||gst.ruota)){ gst.mosso=true; if(!cresce){ gestoMostra([vista.cx-w/2,vista.cy-h/2,w,h],t); return; } gestoTogli(); }      // durante un gesto cambia solo la trasformazione (gestoMostra); se il riquadro cresce in altezza (schermo alto e stretto) la carta si ridisegna come prima
  if(LIEVE) scriviVB(t); else svg.setAttribute('viewBox',t);
  if(!daRifare) daRifare=requestAnimationFrame(function(){ daRifare=0; if(ultimo&&ultimo[1]!=null && (ingrandimento()!==ingr || !largoSvg)) mostraPopoli(ultimo[1]); });      // trascinando la carta l'ingrandimento non cambia e cartellini, nomi e scena restano come sono: non si rifanno
}
/* misura del riquadro della carta: tutta la finestra meno la linea del tempo, che non copre mai la carta */
function adatta(){
  gestoFissa(); largoSvg=0; if(!grandeSi) return;      // misure nuove: la larghezza della carta si rimisura (un gesto a metà riparte dalle misure nuove)
  var tp=document.querySelector('.tempo'), H=window.innerHeight, largo=window.innerWidth>H, ht=tp?tp.offsetHeight:62, aw=window.innerWidth-(largo?(window.innerWidth<1000?264:330):0), ah=Math.max(120,H-ht);
  document.body.classList.remove('impero-largo');                       // le legende si misurano al loro posto, sotto la carta
  var legende=Math.max(legendeMax,legenda.offsetHeight+(legendaPopoli?legendaPopoli.offsetHeight:0))+8;      // lo spazio della tappa con più voci (spazioLegende)
  vista.alto=0; vista.aw=aw;
  if(!largo){        // telefono in verticale: la carta in alto, le legende sotto. 27 novembre 2026: su un telefono stretto lo spazio delle legende della tappa più lunga (legendeMax) superava mezzo schermo e si finiva nel ramo qui sotto, con la carta ferma a 296 punti d'altezza e il vuoto sotto: ora decide la forma dello schermo
    ospite.style.width=aw+'px'; document.body.style.setProperty('--tempo',(tp?tp.offsetHeight:92)+'px');
    /* 27 novembre 2026 (l'utente, dall'iPhone: «potresti anche ingrandirla verticalmente su telefonino per ridurre lo spazio vuoto sotto (occhio a quando ci sono tante scritte
       in legenda però)»): la carta prende tutta l'altezza che resta sopra la linea del tempo, tolto ciò che sta sotto di lei in QUESTA tappa (riga dei luoghi, legende, parti
       della tetrarchia e di Verdun), misurato al suo posto; prima toglieva lo spazio della tappa con più voci, e nel 235 sotto le due voci restava mezzo schermo vuoto.
       Si rifà a ogni tappa (aggiornaLegende), quando la legenda si apre e alla rotazione. Se chi guarda non ha mosso la carta, l'ingrandimento la riempie. */
    var riq=ospite.parentNode, rr=riq.getBoundingClientRect(), ro=ospite.getBoundingClientRect(), fondo=ro.bottom;
    [].forEach.call(riq.children,function(e){ if(e===ospite) return; var cs=getComputedStyle(e); if(cs.display==='none' || cs.position==='absolute' || cs.position==='fixed' || !e.getClientRects().length) return;
      var b=e.getBoundingClientRect().bottom+(parseFloat(cs.marginBottom)||0); if(b>fondo) fondo=b; });
    var sopra=ro.top-rr.top+riq.scrollTop, sotto=fondo-ro.bottom, padB=parseFloat(getComputedStyle(riq).paddingBottom)||ht;
    vista.alto=Math.max(120,Math.floor(riq.clientHeight-padB-sopra-sotto-4),Math.floor((riq.clientHeight-padB)*.58));      // 23 dicembre 2026: mai meno di quasi sei decimi dello schermo; le legende lunghe scorrono sotto col dito
    vista.alto=Math.min(vista.alto,Math.floor(vista.aw*G.h/770));      // mai così alta da tagliare la Spagna o la Tracia: la carta ha la stessa altezza in tutte le tappe
    if(vista.libera){ vista.k=Math.max(1,BASE[2]*vista.alto/(G.h*vista.aw)); }      // la carta riempie il riquadro più alto (prima della mano di chi guarda)
    applicaVista(); return;
  }
  var a=aw/ah, aa=Math.max(BASE[2]/G.h,Math.min(G.w/BASE[3],a)), mw=a>aa?ah*aa:aw, mh=a>aa?ah:aw/aa;
  ospite.style.width=Math.round(mw)+'px'; ospite.style.height=Math.round(mh)+'px';
  if(aa>=BASE[2]/BASE[3]){ vista.h=BASE[3]; vista.w=BASE[3]*aa; } else { vista.w=BASE[2]; vista.h=BASE[2]/aa; }
  document.body.classList.toggle('impero-colonna',largo);            // sotto la carta non c'è posto per le legende: vanno sopra la carta, sull'Oceano
  document.body.style.setProperty('--tempo',(tp?tp.offsetHeight:92)+'px');
  applicaVista();
}
var comandi=document.createElement('div'); comandi.className='comandi-scena comandi-mappa';
function bottone(t,et,cl){ var b=document.createElement('button'); b.type='button'; b.className=cl; b.textContent=t; b.setAttribute('aria-label',et); b.title=et; comandi.appendChild(b); return b; }
var bMeno=bottone('−','Allontana','zoom'), bPiu=bottone('+','Avvicina','zoom'), bGrande=bottone('⤢','Carta a tutto schermo','grande'); bGrande.setAttribute('aria-pressed','false');
ospite.appendChild(comandi);
/* Telefono coricato: la carta, le legende e la linea del tempo non stanno insieme sullo schermo (audit del design, proposta 3; 23 novembre 2026). Un invito sulla carta propone il tutto
   schermo; non si apre da solo. Chiuso con la ×, per questa visita non torna */
var invita=document.createElement('div'); invita.className='m-invita'; invita.hidden=true;
var invSi=document.createElement('button'); invSi.type='button'; invSi.textContent='⤢ Guarda la carta a tutto schermo'; invita.appendChild(invSi);
var invNo=document.createElement('button'); invNo.type='button'; invNo.className='no'; invNo.textContent='×'; invNo.setAttribute('aria-label','Non ora'); invita.appendChild(invNo);
ospite.appendChild(invita);
var mqCoricato=window.matchMedia?window.matchMedia('(orientation:landscape) and (max-height:500px) and (max-width:1000px)'):null;
function invitoGrande(){ var no=false; try{ no=sessionStorage.getItem('rm-invito-grande')==='no'; }catch(e){} invita.hidden=no||grandeSi||!mqCoricato||!mqCoricato.matches; }
invSi.addEventListener('click',function(e){ e.stopPropagation(); grande(true); });
invNo.addEventListener('click',function(e){ e.stopPropagation(); try{ sessionStorage.setItem('rm-invito-grande','no'); }catch(er){} invita.hidden=true; });
if(mqCoricato){ if(mqCoricato.addEventListener) mqCoricato.addEventListener('change',invitoGrande); else if(mqCoricato.addListener) mqCoricato.addListener(invitoGrande); }
setTimeout(invitoGrande,0);
var scrollPrima=null;      // dove stava la pagina prima di aprire la carta a tutto schermo
function grande(si){
  if(si && !grandeSi) scrollPrima=window.scrollY;
  vista.dentro=false;
  gestoAzzera();      // un gesto a metà si chiude
  var andava=!!regia; fermaRegia(); if(andava) rimettiVia(); grandeSi=si; legenda.parentNode.style.minHeight=''; setTimeout(function(){ if(!regia) stratoScena.setAttribute('class','m-scena'+(grandeSi||pocoMoto?' viva ferma':'')); },60);      // a tutto schermo la scena dell'evento resta ferma sulla carta (la ridisegna mostraPopoli, con le nuove misure)
  document.body.classList.toggle('impero-grande',si); if(!si) document.body.classList.remove('impero-largo'); invitoGrande();      // queste due istruzioni erano finite per sbaglio dentro il commento della riga sopra
  bGrande.textContent=si?'✕':'⤢'; bGrande.setAttribute('aria-pressed',si?'true':'false'); bGrande.title=si?'Chiudi':'Tutto schermo'; bGrande.setAttribute('aria-label',si?'Esci dallo schermo intero':'Carta a tutto schermo');
  dita={}; presa=null; vista.libera=si; setTimeout(segnaFuori,120);      // il bottone «Continua a…»: via a tutto schermo, di nuovo all'uscita (con le misure nuove)
        // a tutto schermo la barra dei passi sta sulla carta, in basso al centro
  if(si){ vista.k=1; vista.cx=500; vista.cy=314; adatta(); if(vista.alto){ vista.k=Math.max(1,BASE[2]*vista.alto/(G.h*vista.aw)); vista.cx=502; vista.cy=330; applicaVista(); } }      // in verticale si parte con la carta che riempie il riquadro, sull'Italia: il bottone − la mostra intera
  else { vista.alto=0; ospite.style.width=ospite.style.height=''; applicaVista();
    /* Su un iPhone, appena usciti dallo schermo intero, la carta è rimasta ingrandita e più alta del riquadro (cattura dell'utente, 22 novembre 2026). In Chrome non si riproduce
       e il codice qui sopra rimette già il ritaglio di sempre: per prudenza lo si riscrive da capo al fotogramma dopo e ancora dopo un terzo di secondo, e nei CSS (css/carta.css)
       il disegno non può più allungare il riquadro. Da riprovare su un telefono vero. */
    var rimetti=function(){ if(grandeSi || regia) return; svg.removeAttribute('viewBox'); svg.setAttribute('viewBox',BASE.join(' ')); teleVedi(false); };
    requestAnimationFrame(rimetti); setTimeout(rimetti,320);
    /* 27 novembre 2026 (cattura dell'utente dall'iPhone, tappa del 780): tornati dallo schermo intero la legenda restava tagliata ma senza i bottoni «+10» e «+1».
       A tutto schermo le legende non hanno il limite d'altezza e misuraLegende nasconde i bottoni; all'uscita la larghezza della finestra non cambia e il gestore di
       resize esce prima di rimisurare. Qui si rimisurano a impaginazione tornata, e la pagina torna dove stava prima di aprire la carta grande. */
    var scr=scrollPrima, torna=function(){ if(grandeSi) return; if(ultimo&&ultimo[1]!=null&&ingrandimento()!==ingr) mostraPopoli(ultimo[1]); misuraLegende(); if(scr!=null && Math.abs(window.scrollY-scr)>2) window.scrollTo(0,scr); };
    requestAnimationFrame(torna); setTimeout(torna,340); }
  ingr=0; largoSvg=0; window.dispatchEvent(new Event('resize'));                    // il gestore qui sopra rifà misure, legende e cartellini
  if(si) setTimeout(function(){ if(grandeSi && vista.libera && annoVisto!=null && !regia) avviaRegia(luoghiRegia,scenaOra); },500);      // aperta la carta grande, la regia della tappa riparte lì
}
function unita(){ return larghezzaVista()/(larghezzaSvg()||1); }      // unità della carta per pixel
function zoomSu(f,px,py){
  if(regia){ fermaRegia(); rimettiVia(); } vista.libera=false;
  var k0=vista.k, k1=Math.max(1,Math.min(6,k0*f)); if(k1===k0) return;
  if(px!=null){ var r=rettoSvg(), u=unita(); vista.cx+=(px-r.left-r.width/2)*u*(1-k0/k1); vista.cy+=(py-r.top-r.height/2)*u*(1-k0/k1); }      // resta fermo il punto sotto il cursore
  vista.k=k1; applicaVista();
}
var dita={}, presa=null;
function distanza(){ var id=Object.keys(dita), a=dita[id[0]], b=dita[id[1]]; return Math.hypot(a[0]-b[0],a[1]-b[1])||1; }
function prendi(){ var id=Object.keys(dita); presa=id.length===1?{x:dita[id[0]][0],y:dita[id[0]][1],cx:vista.cx,cy:vista.cy}:id.length===2?{d:distanza(),k:vista.k}:null; }
function lascia(e){ delete dita[e.pointerId]; prendi(); svg.style.cursor=''; if(gst.dito && !Object.keys(dita).length){ gst.dito=false; gestoFine(); } }      // l'ultimo dito alzato: il gesto è finito
svg.addEventListener('pointerdown',function(e){ if(!grandeSi) return; if(e.isPrimary) dita={};      // un tocco nuovo azzera i tocchi rimasti appesi: senza, un dito «fantasma» faceva leggere ogni trascinamento come un pizzico
  if(regia){ fermaRegia(); rimettiVia(); } vista.libera=false;      // il primo tocco ferma la regia: da qui la carta la muove chi guarda
  dita[e.pointerId]=[e.clientX,e.clientY]; try{ svg.setPointerCapture(e.pointerId); }catch(x){} prendi(); svg.style.cursor='grabbing'; if(LIEVE) gst.dito=true; });      // da qui al dito alzato il gesto non riscrive il viewBox (gestoMostra)
svg.addEventListener('pointermove',function(e){
  if(!grandeSi||!dita[e.pointerId]||!presa) return; dita[e.pointerId]=[e.clientX,e.clientY];
  if(presa.d==null){ var u=unita(); vista.cx=presa.cx-(e.clientX-presa.x)*u; vista.cy=presa.cy-(e.clientY-presa.y)*u; }
  else { gesto(); vista.k=Math.max(1,Math.min(6,presa.k*distanza()/presa.d)); }
  applicaVista();
});
svg.addEventListener('pointerup',lascia); svg.addEventListener('pointercancel',lascia); svg.addEventListener('lostpointercapture',lascia);
/* IL PIZZICO NEL RIQUADRO (25 dicembre 2026; l'utente: «Quando faccio pinch con le dita sulla mappa dell'Impero o quella di Roma deve ingrandirmi quella non lo schermo. Ogni volta che ingrandisce lo schermo la pagina crasha»).
   Un dito scorre la pagina, due dita ingrandiscono e spostano la carta dov'e', senza aprirla; stretta fino in fondo torna intera. Lo zoom della pagina e' spento nei CSS (touch-action) e, sui Safari vecchi, da «gesturestart» in js/pagina.js */
(function(){ var pz=null;
  function due(e){ var a=e.touches[0], b=e.touches[1]; return {d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}; }
  var campo=document.getElementById('scene')||ospite;      // si ascolta tutta la sezione: conta il punto fra le due dita, e un dito può stare fuori dalla carta
  campo.addEventListener('touchstart',function(e){ if(grandeSi || e.touches.length!==2 || document.body.classList.contains('roma-grande')) return; var g0=due(e), r0=ospite.getBoundingClientRect(); if(!r0.width || g0.x<r0.left || g0.x>r0.right || g0.y<r0.top || g0.y>r0.bottom) return; if(e.cancelable) e.preventDefault();
    var v=(svg.getAttribute('viewBox')||BASE.join(' ')).split(/[ ,]+/).map(Number), q=svg.getBoundingClientRect(), o=ospite.getBoundingClientRect(), s=Math.max(q.width/v[2],q.height/v[3]);      // che cosa si vede adesso, anche a meta' della regia (che sposta il disegno con una trasformazione)
    if(s>0&&o.width>0) v=[v[0]+v[2]/2+(o.left+o.width/2-q.left-q.width/2)/s-o.width/s/2,v[1]+v[3]/2+(o.top+o.height/2-q.top-q.height/2)/s-o.height/s/2,o.width/s,o.height/s]; else v=BASE.slice(); if(regia||giro||vista.dentro) fermaRegia();
    vista.w=BASE[2]; vista.h=BASE[3]; vista.alto=0; vista.dentro=true; vista.k=Math.max(1,Math.min(6,BASE[2]/v[2])); vista.cx=v[0]+v[2]/2; vista.cy=v[1]+v[3]/2; vista.libera=false; nascondiChi();
    var g=due(e), r=ospite.getBoundingClientRect(), u=unita(); pz={d:g.d,k:vista.k,px:vista.cx+(g.x-r.left-r.width/2)*u,py:vista.cy+(g.y-r.top-r.height/2)*u}; if(LIEVE) gst.dito=true; applicaVista(); },{passive:false});
  campo.addEventListener('touchmove',function(e){ if(!pz || e.touches.length!==2) return; if(e.cancelable) e.preventDefault(); gesto(); var g=due(e), r=ospite.getBoundingClientRect();
    vista.k=Math.max(1,Math.min(6,pz.k*g.d/pz.d)); var u=BASE[2]/vista.k/(r.width||1); vista.cx=pz.px-(g.x-r.left-r.width/2)*u; vista.cy=pz.py-(g.y-r.top-r.height/2)*u; applicaVista(); },{passive:false});      // il punto fra le due dita resta sotto le dita
  function fine(e){ if(!pz || e.touches.length>1) return; pz=null; gst.dito=false; gestoFine(); if(vista.k<=1.02){ vista.dentro=false; vista.k=1; applicaVista(); if(annoVisto!=null) mostraPopoli(annoVisto); } }
  window.addEventListener('touchend',fine); window.addEventListener('touchcancel',fine); })();
var gestoPrima=0;
function gesto(){ var ora=Date.now(); if(ora-gestoPrima<250) ultimoGesto=ora; gestoPrima=ora; }      // solo a gesto avviato: un solo scatto della rotella rifà subito la pianta dei cartellini, come prima
svg.addEventListener('wheel',function(e){ if(!grandeSi) return; e.preventDefault(); gesto(); if(LIEVE){ gst.ruota=true; clearTimeout(gst.timer); gst.timer=setTimeout(function(){ gst.ruota=false; gst.timer=0; gestoFine(); },PAUSA_ROTELLA); } zoomSu(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY); },{passive:false});
bPiu.addEventListener('click',function(){ zoomSu(1.5); }); bMeno.addEventListener('click',function(){ zoomSu(1/1.5); });
bGrande.addEventListener('click',function(){ grande(!grandeSi); });
window.addEventListener('keydown',function(e){ if(e.key==='Escape'&&grandeSi) grande(false); });

/* la nota in corsivo sotto le legende: sui telefoni sta su due righe e si apre con un tocco (css/carta.css) */
(function(){ var n=document.querySelector('.riquadro.impero .legenda-popoli:last-of-type'); if(!n||n.id) return; n.classList.add('legenda-nota'); n.addEventListener('click',function(){ n.classList.toggle('aperta'); }); })();
/* Carta piccola per le schede d'atto (js/atti.js): mare, terra, regioni colorate e Roma; niente popoli, nomi, rilievo. mostra(stati) la ricolora.
   La trama delle regioni contese è sua, perché quella della carta grande non si vede quando il suo riquadro è nascosto. */
function miniatura(){
  var s=document.createElementNS(NS,'svg'), pezzi={}, id;
  s.setAttribute('viewBox',BASE.join(' ')); s.setAttribute('class','m-mini'); s.setAttribute('aria-hidden','true'); s.setAttribute('preserveAspectRatio','xMidYMid slice');
  var pt=el('pattern',{id:'trama-mini',width:9,height:9,patternUnits:'userSpaceOnUse',patternTransform:'rotate(40)'},el('defs',{},s)); el('rect',{width:9,height:9,fill:'#DCD0B8'},pt); el('rect',{width:4.2,height:9,fill:'#9A2F2A'},pt);
  [['isola','#C3D4F6','#6F86C4',4.5],['ignoto','#E9E0CC','#B8A985',3.2]].forEach(function(q){ var p2=el('pattern',{id:'trama-mini-'+q[0],width:9,height:9,patternUnits:'userSpaceOnUse',patternTransform:'rotate(40)'},s.querySelector('defs')); el('rect',{width:9,height:9,fill:q[1]},p2); el('rect',{width:q[3],height:9,fill:q[2]},p2); });
  el('rect',{x:0,y:0,width:G.w,height:G.h,fill:'#8FB6BA'},s); el('image',{'class':'m-mini-mare',href:'img/carta-mare-m.webp',x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none'},s);
  [[8,.14],[3.5,.26]].forEach(function(q){ el('path',{'class':'m-mini-riva',d:G.terra,'stroke-width':q[0],'stroke-opacity':q[1]},s); }); el('path',{'class':'m-terra',d:G.terra},s);
  for(id in G.regioni) pezzi[id]=el('path',{'class':'m-regione perso',d:G.regioni[id].d},s);
  el('image',{'class':'m-mini-luce',href:'img/carta-luce.webp',x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none'},s);      // il rilievo della carta grande (22 dicembre 2026)
  el('path',{'class':'m-costa',d:G.terra},s);
  /* i nomi, pochi e grandi (la carta è larga poco più di 300 punti): le regioni maggiori e tre città. Chiari sulle regioni colorate, scuri su quelle perse, come nella carta grande */
  var nomiMini={}, MINI=['britannia','gallia','hispania','italia_nord','africa','balcani','anatolia','egitto'], citta={}, stato={}, fuoco=null;
  MINI.forEach(function(id){ var r=G.regioni[id]; if(!r||!NOMI[id]) return; nomiMini[id]=el('text',{'class':'m-mini-nome',x:r.c[0],y:r.c[1]+(id==='italia_nord'?-14:0)},s); nomiMini[id].textContent=NOMI[id]; });
  ['costantinopoli','cartagine','roma'].forEach(function(k){ var c=G.citta[k]; if(!c) return;
    if(k!=='roma') el('circle',{'class':'m-mini-citta',cx:c.x,cy:c.y,r:4.5},s); else el('circle',{'class':'m-mini-roma',cx:c.x,cy:c.y,r:6.5},s);
    var sx=k==='roma'?9:-9, sy=k==='cartagine'?22:k==='costantinopoli'?-11:5;      // Bisanzio sopra a sinistra, lontano da «Asia Minore»
    citta[k]=el('text',{'class':'m-mini-citta-nome'+(k==='roma'?' roma':''),x:c.x+sx,y:c.y+sy,'text-anchor':k==='roma'?'start':'end'},s); citta[k].textContent=c.nome; });
  function accendi(){ for(var id in pezzi) pezzi[id].classList.toggle('spento',!!fuoco&&stato[id]!==fuoco); s.classList.toggle('m-fuoco',!!fuoco); }
  return {svg:s,
    mostra:function(stati,anno){
      for(var id in pezzi){ var st=stati[id]||'perso', chi=st.indexOf('regno:')===0?st.slice(6):''; stato[id]=st; if(chi) st='regno'; pezzi[id].setAttribute('class','m-regione '+st); pezzi[id].style.color=chi&&REGNI[chi]?REGNI[chi][0]:''; pezzi[id].style.fill=pezzi[id].style.stroke=chi==='isola'||st==='ignoto'?'url(#trama-mini-'+(chi||st)+')':''; }
      for(var n in nomiMini){ var sn=stato[n]; nomiMini[n].setAttribute('class','m-mini-nome'+(sn==='roma'?'':' chiaro')); }
      if(citta.costantinopoli && anno!=null) citta.costantinopoli.textContent=anno<330?'Bisanzio':G.citta.costantinopoli.nome;
      accendi();
    },
    /* la voce di legenda toccata lascia accese le sole regioni di quello stato; null le riaccende tutte */
    fuoco:function(k){ fuoco=k||null; accendi(); }};
}
/* La scena che esce dalla carta (23 novembre 2026: la marcia di Giuliano del 363 si vedeva solo durante lo zoom; la carta d'insieme finisce ad Antiochia).
   Allargare la vista d'insieme per una sola tappa farebbe saltare i cartellini: sul bordo da cui la scena esce compare invece un bottone «Continua a est ▸»
   che fa partire lo zoom sulla scena intera; con meno animazioni la carta si avvicina ferma, e un secondo tocco la riporta alla vista intera. Non a tutto schermo, dove la carta si muove a mano. */
var bFuori=document.createElement('button'); bFuori.type='button'; bFuori.className='m-fuori'; bFuori.hidden=true; ospite.appendChild(bFuori);
var fuoriFermo=false, fuoriLato='est';
function visibile(){      // la parte del disegno che si vede davvero: sul telefono il riquadro è più alto e la carta si taglia ai lati (preserveAspectRatio slice)
  var rc=rettoSvg(), q=rc.width/(rc.height||1), b=BASE.slice(); if(!(q>0)) return b;
  if(q<b[2]/b[3]){ var w=b[3]*q; b[0]+=(b[2]-w)/2; b[2]=w; } else { var h=b[2]/q; b[1]+=(b[3]-h)/2; b[3]=h; }
  return b;
}
function segnaFuori(){
  bFuori.hidden=true; fuoriFermo=false; if(!scenaOra || !scenaOra.length || grandeSi) return;
  var v=visibile(), m=6, x0=v[0]+m, x1=v[0]+v[2]-m, y0=v[1]+m, y1=v[1]+v[3]-m, fuori=[];
  capiDi(scenaOra).forEach(function(c){ var p=puntoDi(c[0]); if(p && (p[0]<x0||p[0]>x1||p[1]<y0||p[1]>y1)) fuori.push(p); });
  if(!fuori.length) return;
  var mx=0, my=0; fuori.forEach(function(p){ mx+=p[0]/fuori.length; my+=p[1]/fuori.length; });
  fuoriLato=mx>x1?'est':mx<x0?'ovest':my<y0?'nord':'sud';
  bFuori.setAttribute('data-lato',fuoriLato); bFuori.style.top=bFuori.style.left='';
  if(fuoriLato==='est'||fuoriLato==='ovest') bFuori.style.top=Math.max(14,Math.min(80,(Math.max(y0,Math.min(y1,my))-v[1])/v[3]*100))+'%';
  else bFuori.style.left=Math.max(20,Math.min(80,(Math.max(x0,Math.min(x1,mx))-v[0])/v[2]*100))+'%';
  scriviFuori(); bFuori.hidden=false;
}
function scriviFuori(){
  var t=fuoriFermo?'Torna alla carta intera':'Continua a '+fuoriLato;
  var fr={est:' ▸',ovest:' ◂',nord:' ▴',sud:' ▾'}[fuoriLato]; bFuori.textContent=t+(fuoriFermo?'':fr);
  bFuori.setAttribute('aria-label',fuoriFermo?'Torna alla carta intera':'La scena continua fuori dalla carta, verso '+fuoriLato+': guardala tutta');
}
bFuori.addEventListener('click',function(){
  if(!pocoMoto){ avviaRegia(luoghiRegia,scenaOra,0,true); return; }
  if(fuoriFermo){ fermaRegia(); fuoriFermo=false; scriviFuori(); return; }
  var a=riquadroLuoghi(capiDi(scenaOra),.92); if(!a) return; visteP={s:suSchermo(a)};
  bordo=[8,G.w-8,8,G.h-8]; scalaScena=scalaDi(a); testoMin=testoDi(a); if(annoVisto!=null) mostraPopoli(annoVisto);
  svg.setAttribute('viewBox',a.map(function(x){ return x.toFixed(1); }).join(' ')); teleVedi(false); fuoriFermo=true; scriviFuori();
});
var anticipo=null;      // la carta d'apertura già disegnata (mostra con anticipa): dati e misure, e se la regia è rimandata
window.RM_mappa={  adatta:function(){ adatta(); ingr=0; if(annoVisto!=null) mostraPopoli(annoVisto); },
  tele:function(){ return tele?tele.stato():null; },      // per le prove
  grande:grande,
  miniatura:miniatura,
  fermaRegia:fermaRegia,      // per le prove: riporta subito la carta alla vista intera, senza aspettare la fine dello zoom
  inRegia:function(){ return !!(regia && passiOra && !regia.fine); },      // la regia sta mostrando i passi della tappa: la città aspetta il suo anno (js/scene-tappe.js, 410)
  /* le voci di legenda presenti in una o più carte, con i nomi che valgono nell'anno dato: [colore o fondo, nome] */
  vociPresenti:function(elenco,anno){
    var ci={}, out=[]; elenco.forEach(function(stati){ for(var id in regioni) ci[stati[id]||'perso']=1; });
    STATI.forEach(function(s){ if(ci[s[0]]) out.push([campione(s[0]), voceStato(s[0],anno), s[0]]); });      // il terzo elemento è lo stato: serve alla legenda che risponde (js/atti.js)
    return out;
  },
  /* anticipa: la carta d'apertura, disegnata da index.html prima dei file della città (26 novembre 2026). La regia che partirebbe subito (con ?moto=1)
     aspetta js/pagina.js: mentre la città si costruisce il browser disegna pochi fotogrammi e lo zoom andrebbe a scatti. Quando js/pagina.js chiede la stessa tappa
     (gli stessi dati, non una copia) e il disegno ha ancora le stesse misure, la carta non si rifà: parte solo la regia rimandata. Altrimenti si ridisegna tutto, come prima. */
  mostra:function(stati,anno,luoghi,scena,passi,anticipa){
    if(anticipo){ var a=anticipo, ra=rettoSvg(); anticipo=null;
      if(!anticipa && a.dati[0]===stati && a.dati[1]===anno && a.dati[2]===luoghi && a.dati[3]===scena && a.dati[4]===passi && Math.abs(ra.width-a.w)<.5 && Math.abs(ra.height-a.h)<.5){ if(a.regia && !regia) avviaRegia(luoghi,scenaOra); return; } }
    if(anno!=null){ fermaRegia(); if(anno!==annoVisto) chiudiDid(false); /* tappa nuova: la didascalia chiusa ricompare */ annoVisto=anno; scriviLuoghi(luoghi); scenaOra=scena||null; passiOra=passi&&passi.length?passi:null; statiTappa=stati; faiBarra(); }      // la scena va saputa prima dei cartellini: mostraPopoli la disegna e la fa evitare
    if(anno!=null){ accendiCitta(luoghi,scena,passi); aggiornaCitta(anno,luoghi); }
    if(anno!=null && scritte.costantinopoli){ var nc=anno<330?'Bisanzio':G.citta.costantinopoli.nome; if(scritte.costantinopoli.textContent!==nc) scritte.costantinopoli.textContent=nc; }      // prima di piazzare i nomi: Bisanzio è più corto
    var visti=anno!=null?mostraPopoli(anno):null, rimanda=anticipa && !aspetta && !pocoMoto;      // con l'attesa del via (o senza animazioni) avviaRegia non anima nulla: si chiama subito, e mostra il bottone «▶ Guarda la scena»
    if(anno!=null){ if(rimanda) luoghiRegia=luoghi; else avviaRegia(luoghi,scenaOra); }
    if(anno!=null){ tetra.setAttribute('class','m-tetra'+(tetrarchia(anno)?'':' via')); svg.classList.toggle('m-conzone',tetrarchia(anno)); notaTetra(anno); notaVerdun(anno); }
    if(anno!=null){ verdun.setAttribute('class','m-verdun'+(anno>=843?'':' via')); verdunParti.setAttribute('class','m-verdun-parti'+(anno>=843?'':' via')); var ta=String(Math.round(anno)); if(annoCarta.textContent!==ta) annoCarta.textContent=ta; }
    aggiornaLegende(stati,anno,visti);
    for(var id in regioni) statoOra[id]=stati[id]||'perso';
    if(!ricolorata) coloraRegioni(stati);      // durante un passo che ricolora (Arabi del 711) i colori restano quelli del passo
    applicaFuoco(); nascondiChi();      // la voce accesa in legenda resta accesa da una tappa all'altra, finché c'è
    if(anno!=null) segnaFuori();
    if(anticipa && anno!=null){ var rb=rettoSvg(); anticipo={dati:[stati,anno,luoghi,scena,passi],w:rb.width,h:rb.height,regia:rimanda}; }
  },
  /* quota dell'Occidente governata da Roma, pesata per regione: federati e contesi valgono metà, ma solo finché c'è un governo romano d'Occidente (fino al 480, quando muore Giulio Nepote
     in Dalmazia). Dopo, una regione contesa lo è fra altri (Goti e Costantinopoli, Visigoti e Arabi, Bizantini e Saraceni) e non conta: prima del 22 novembre 2026 la spia dava il 9% nel 711 */
  territorio:function(stati,anno){
    var tot=0, ok=0, meta=anno==null||anno<=480?.5:0;
    for(var id in G.regioni){ if(G.regioni[id].est||G.regioni[id].oltre) continue; var p=G.regioni[id].peso; tot+=p; ok+=p*(stati[id]==='roma'?1:(stati[id]==='federati'||stati[id]==='conteso')?meta:0); }
    return ok/tot*100;
  },
  /* superficie dell'Occidente intero sulla carta, in km²: la proiezione è conforme e fra Roma, Milano, Ravenna, Cartagine e Costantinopoli un'unità del disegno vale 5,20 km (misurato il 22 novembre 2026 sulle distanze reali
     fra le città: quattro coppie, da 5,199 a 5,203), cioè 27,06 km² per unità quadrata. Fa circa 2,72 milioni di km², Agri Decumates e Mauretanie interne compresi (2,75 prima del 24 novembre 2026, quando le regioni sbordavano sul mare) */
  kmqOvest:function(){ var tot=0; for(var id in G.regioni){ if(!G.regioni[id].est && !G.regioni[id].oltre) tot+=G.regioni[id].peso; } return tot*27.06; },
  /* territori governati dalla corte d'Oriente, fatto 100 l'Oriente del 395 (senza la Dacia, già perduta): con Giustiniano supera 100, perché riprende pezzi d'Occidente */
  territorioEst:function(stati){
    var base=0, ok=0, id, p, s;
    for(id in G.regioni){ if(G.regioni[id].oltre) continue; p=G.regioni[id].peso; s=stati[id]; if(G.regioni[id].est && id!=='dacia') base+=p; ok+=p*((s==='oriente'||(G.regioni[id].est&&s==='roma'))?1:(G.regioni[id].est&&(s==='conteso'||s==='federati'))?.5:0); }
    return ok/base*100;
  }
};
})();
