/* La veduta di Roma nella pagina leggera: un'immagine per tappa, sempre dallo stesso punto, che sfuma nella successiva, e il bottone che apre la città in 3D sull'anno giusto (26 dicembre 2026).
   Le immagini (img/vedute/<anno>.webp, _t piccola per il telefono, _v in piedi per il velo di roma.html) le fa src/roma/vedute.mjs dal modello: se la città cambia si rifanno. */
(function(){
'use strict';
var P=window.RM_pagina, D=window.RM_DATI, osp=document.getElementById('scena'), entra=document.getElementById('entraRoma'), nota=document.getElementById('entraNota'), scheda=document.getElementById('scheda');
if(!P||!D||!osp||!entra) return;
var chiave=window.RM_indirizzi.chiave, stretto=window.matchMedia('(max-width:760px)'), strati=[], su=-1, messa='', turno=0, riprova=0;      // riprova: una veduta non arrivata si richiede, ogni volta dopo un po' di più
for(var i=0;i<2;i++){ var im=document.createElement('img'); im.alt=''; im.decoding='async'; im.className='ved'; osp.appendChild(im); strati.push(im); }
function nome(t){ return 'img/vedute/'+t.anno+(stretto.matches?'_t':'')+'.webp'; }
function nelAnno(a){ return (a>=800&&a<900?"nell'":'nel ')+a; }
function mostra(){ var t=D.TAPPE[P.tappa()], f=nome(t), k=++turno;
  entra.href='roma.html#'+chiave(t); nota.textContent='La città '+nelAnno(t.anno)+', a schermo intero'; osp.setAttribute('aria-label','Veduta di Roma '+nelAnno(t.anno)+', dal modello');
  if(f===messa) return; var alt=strati[su===0?1:0], v=new Image(); v.onload=function(){ if(k!==turno) return; alt.src=f; messa=f; var pronto=function(){ if(k!==turno) return; strati.forEach(function(e){ e.classList.toggle('vis',e===alt); }); su=strati.indexOf(alt); }; if(alt.decode) alt.decode().then(pronto,pronto); else pronto(); }; v.onerror=function(){ if(k===turno) setTimeout(function(){ if(k===turno){ v.src=f+'?r='+(++riprova); } },1500+riprova*2500); }; v.src=f; }
/* le tappe con una scena in 3D (js/elenco-monumenti.js): l'invito «Guarda la scena» porta in Roma e la fa partire */
var conScena=(window.RM_ELENCO||{}).SCENE||[]; P.haScena=function(t){ return conScena.indexOf(chiave(t))>=0; }; P.chiediScena=function(){ location.href='roma.html?scena=1#'+chiave(D.TAPPE[P.tappa()]); }; if(window.daLeggere && daLeggere.ultima) daLeggere(daLeggere.ultima);
P.quando(mostra); if(stretto.addEventListener) stretto.addEventListener('change',mostra); mostra();
/* chi sta per entrare trova la strada già aperta: i file più grandi della città si chiedono quando il dito o il mouse arriva sul bottone */
var V=(document.currentScript&&/\?v=[\w-]+/.exec(document.currentScript.src)||[''])[0], chiesti=false; function anticipa(){ if(chiesti) return; chiesti=true; var c=navigator.connection; if(c&&c.saveData) return; ['roma.html','js/monumenti.js','js/citta.js','js/base.js','js/scene-tappe.js'].forEach(function(f){ var l=document.createElement('link'); l.rel='prefetch'; l.href=f+(f==='roma.html'?'':V); document.head.appendChild(l); }); }
['pointerenter','touchstart','focus'].forEach(function(e){ entra.addEventListener(e,anticipa,{passive:true}); });
/* «Guarda la città» sotto il testo e la scheda di un monumento portano in Roma, sul posto */
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('#tCitta .ic-bottone'); if(!b) return; e.stopPropagation(); e.preventDefault(); location.href='roma.html?citta=1#'+chiave(D.TAPPE[P.tappa()]); },true);
/* i testi delle schede (js/schede.js, 180 KB compressi) arrivano quando se ne apre una; se la rete manca la scheda si apre lo stesso, senza il racconto */
var li=document.getElementById('elencoMonumenti'), sch=null;
function schede(){ if(D.SCHEDE) return Promise.resolve(); if(!sch) sch=new Promise(function(si){ var s=document.createElement('script'); s.src='js/schede.js'+V; s.onload=si; s.onerror=function(){ s.remove(); sch=null; si(); }; document.head.appendChild(s); }); return sch; }
if(li){ li.addEventListener('pointerenter',schede,{passive:true}); li.addEventListener('touchstart',schede,{passive:true});
  li.addEventListener('click',function(e){ if(D.SCHEDE||li.senzaSchede) return; var b=e.target.closest('button,li'); if(!b) return; e.stopPropagation(); e.preventDefault(); li.setAttribute('aria-busy','true'); schede().then(function(){ li.removeAttribute('aria-busy'); li.senzaSchede=!D.SCHEDE; b.click(); li.senzaSchede=false; }); },true); }
if(scheda&&window.MutationObserver) new MutationObserver(function(){ if(scheda.hidden||scheda.querySelector('.sk-3d')) return; var id=P.schedaAperta&&P.schedaAperta(); if(!id) return; var a=document.createElement('a'); a.className='sk-3d'; a.href='roma.html?monumento='+id+'#'+chiave(D.TAPPE[P.tappa()]); a.textContent='Vedilo nella Roma in 3D'; scheda.appendChild(a); }).observe(scheda,{childList:true,attributes:true,attributeFilter:['hidden']});
/* chi chiude la città ritrova la tappa a cui era arrivato lì (js/solo-roma.js la lascia in «rm-torna») e il riquadro di Roma davanti, anche quando il browser rimette la pagina com'era */
window.addEventListener('pageshow',function(){ var k=null; try{ k=sessionStorage.getItem('rm-torna'); sessionStorage.removeItem('rm-torna'); }catch(e){} if(!k) return;
  var i=window.RM_indirizzi.tappa('#'+k); if(i>=0 && i!==P.tappa()) P.vai(i,true);
  var sc=document.getElementById('scene'), b=document.querySelector('.schede button[data-vista="roma"]'); if(b && b.offsetParent && sc && sc.getAttribute('data-vista')!=='roma') b.click();
  setTimeout(function(){ if(sc) sc.scrollIntoView({block:'start',behavior:'instant'}); },60); });
})();
