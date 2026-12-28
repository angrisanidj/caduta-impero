/* Roma a pagina piena (roma.html, 26 dicembre 2026; l'utente: «farla a pagina piena oppure di poterla chiudere», «bisogna potersi muovere con il tempo anche sulla pagina in 3d», «un velo carino ogni volta che la carica»).
   Lo schermo intero è lo stesso di prima (classe roma-grande); qui restano: la chiusura, che torna alla pagina sulla tappa di adesso, il cartiglio con titolo e testo della tappa, il velo che si apre sulla città, gli arrivi (?monumento=<id>, ?scena=1 fa partire la scena della tappa, ?citta=1 va dove succede). */
(function(){
'use strict';
var P=window.RM_pagina, D=window.RM_DATI, RM=window.RM, $=function(i){ return document.getElementById(i); }; if(!P||!D) return;
var chiave=window.RM_indirizzi.chiave, qui=function(){ return D.TAPPE[P.tappa()]; }, cerca=new URLSearchParams(location.search);
function casa(){ return 'index.html#'+chiave(qui()); }
/* chiudere: se la pagina di prima è quella leggera si torna indietro (la si ritrova com'era, senza ricaricarla), sulla tappa di adesso.
   27 dicembre 2026 (l'utente: «Chiudi la scena della Roma 3D non funziona?»): dentro un'app o un riquadro il tasto Indietro del browser può non fare nulla; lì si va dritti alla pagina, e altrove, se dopo
   otto decimi si è ancora qui, ci si va lo stesso. Il bottone risponde subito («Torno alla storia…»), perché su un telefono lasciare la città può prendere un paio di secondi */
var andato=false, ripiego=0; addEventListener('pagehide',function(){ andato=true; clearTimeout(ripiego); }); addEventListener('pageshow',function(){ andato=false; clearTimeout(ripiego); torno(false); });
function torno(si){ if(!n) return; n.querySelector('span').textContent=si?'Torno alla storia…':'Chiudi'; n.setAttribute('aria-busy',si?'true':'false'); }
function chiudi(){ var riquadro=true; try{ riquadro=window.top!==window; }catch(e){} torno(true); try{ sessionStorage.setItem('rm-torna',chiave(qui())); }catch(e){} if(!riquadro && /\/(index\.html)?(\?[^#]*)?(#.*)?$/.test(document.referrer) && document.referrer.indexOf(location.origin)===0 && history.length>1){ clearTimeout(ripiego); ripiego=setTimeout(function(){ if(!andato) location.replace(casa()); },1500); history.back(); } else location.href=casa(); }
P.grande(true);
var n=document.createElement('button'); n.type='button'; n.id='btnChiudi'; n.className='chiudi-roma'; n.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>Chiudi</span>'; n.setAttribute('aria-label','Chiudi la Roma in 3D e torna alla storia'); n.title='Torna alla storia'; document.querySelector('.riquadro.roma').appendChild(n); n.addEventListener('click',chiudi);
document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !e.defaultPrevented && $('scheda').hidden && !document.body.classList.contains('a-piedi')) chiudi(); });
/* il cartiglio: anno e titolo della tappa; un tocco apre il testo */
var c=document.createElement('section'); c.className='cartiglio'; c.innerHTML='<button type="button" aria-expanded="false"><b></b><span></span><i aria-hidden="true"></i></button><div hidden><p></p></div>'; document.querySelector('.riquadro.roma').appendChild(c);
var b=c.querySelector('button'), box=c.querySelector('div'), q=c.querySelector('p');
b.addEventListener('click',function(){ var si=box.hidden; box.hidden=!si; b.setAttribute('aria-expanded',si?'true':'false'); c.classList.toggle('aperto',si); });
function scrivi(){ var t=qui(); c.querySelector('b').textContent=t.intermezzo?'Intermezzo':t.anno; c.querySelector('button span').textContent=t.titolo; q.textContent=t.testo; box.scrollTop=0; document.title=(t.intermezzo?t.titolo:t.titolo+', '+t.anno)+' · Roma in 3D'; }
/* il numero degli abitanti sta sotto il cartiglio, che con un titolo lungo ha due righe: l'altezza vera passa al foglio di stile */
function sotto(){ c.parentNode.style.setProperty('--sotto-cartiglio',Math.round(c.offsetTop+b.offsetHeight)+'px'); }
if(window.ResizeObserver) new ResizeObserver(sotto).observe(b); addEventListener('resize',sotto);
P.quando(scrivi); scrivi(); sotto();
/* gli arrivi: un monumento, o la scena della tappa */
function scena(n){ var s=P.statoScena&&P.statoScena(); if(s && (s.costruendo || s.chiesta!==null) || n>20) return; P.chiediScena(); setTimeout(scena,400,n+1); }      // la tappa può arrivare un attimo dopo il velo: si riprova finché la scena non parte
function arriva(){ var id=cerca.get('monumento'); if(id && RM && RM.apriScheda) RM.apriScheda(id); else if(cerca.get('scena') && P.chiediScena) scena(0); else if(cerca.get('citta') && RM && RM.regiaTappa) RM.regiaTappa(qui()); }
(function guarda(){ if(window.RM_carica && RM_carica.alzato()) setTimeout(arriva,900); else setTimeout(guarda,150); })();
})();
