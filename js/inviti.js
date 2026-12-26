/* Gli inviti alle infografiche: la scheda grande nella tappa di casa, i richiami piccoli nelle altre, la durata. 26 dicembre 2026: usciti da js/infografiche.js (1,8 MB), che ora si scarica solo quando se ne apre una
   (l'utente: «renderla anche più leggera»). Titoli, inviti, tappe e segni vengono da js/inviti-dati.js, che src/collaudo/inviti-dati.mjs riscrive leggendo le infografiche: si rilancia quando cambiano un titolo, un quadro o le tappe. */
(function(){
'use strict';
var D=window.RM_DATI||{}, INFO=window.RM_INVITI||{}, V=(document.currentScript&&/\?v=[\w-]+/.exec(document.currentScript.src)||[''])[0];
function h(t,c,s,p){ var e=document.createElement(t); if(c) e.className=c; if(s!=null) e.textContent=s; if(p) p.appendChild(e); return e; }
function bottone(c,ico,et,p){ var b=h('button',c,null,p); b.type='button'; b.innerHTML=ico; b.setAttribute('aria-label',et); b.title=et; return b; }
var ICO={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>'};
/* il file delle infografiche a richiesta: una volta sola, poi si apre quella chiesta; se la rete manca il bottone lo dice e si può riprovare */
var attesa=null;
function porta(f){ return new Promise(function(si,no){ var s=document.createElement('script'); s.src=f+V; s.onload=si; s.onerror=function(){ s.remove(); no(new Error(f)); }; document.head.appendChild(s); }); }
function stile(f){ return new Promise(function(si,no){ if(document.querySelector('link[href^="'+f+'"]')) return si(); var l=document.createElement('link'); l.rel='stylesheet'; l.href=f+V; l.onload=si; l.onerror=function(){ l.remove(); no(new Error(f)); }; document.head.appendChild(l); }); }
function prepara(){ if(window.RM_infografiche) return Promise.resolve(); if(!attesa) attesa=Promise.all([stile('css/infografiche.css'),window.RM_TOPO?null:porta('js/roma-topo.js')]).then(function(){ return porta('js/infografiche.js'); }).catch(function(e){ attesa=null; throw e; }); return attesa; }
function apri(k,t,b){ if(window.RM_infografiche){ RM_infografiche.apri(k,t); return; }
  if(b) b.classList.add('ig-in-arrivo'); prepara().then(function(){ if(b) b.classList.remove('ig-in-arrivo'); RM_infografiche.apri(k,t); },function(){ if(!b) return; b.classList.remove('ig-in-arrivo'); var s=b.querySelector('.ig-k-sotto,small'); if(s) s.textContent='Non è arrivata: controlla la rete e tocca di nuovo'; }); }

/* il bottone sotto il testo della tappa */
var posto=document.getElementById('tDaLeggere'), box=null;
if(posto){ box=document.createElement('div'); box.className='ig-inviti'; box.hidden=true; posto.parentNode.insertBefore(box,posto); }
var MINI={abitare:1,acquedotti:1,adrianopoli:1,barbari:1,capobon:1,catalaunici:1,cielo:1,colosseo:1,costantinopoli:1,curia:1,goti:1,milvio:1,moneta:1,navi:1,partiti:1,poitiers:1,roma:1,sacchi:1,sacco:1,sanpietro:1,terre:1,valeriano:1,mura:1,governo:1,cristianesimo:1,pantheon:1,artu:1,cartagine:1};
var ORA_ICO='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 4.6V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
var FR_SU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', FR_GIU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* quanto dura ogni infografica, in secondi (24 dicembre 2026, l'utente: «visto che le infografiche hanno durate diverse perchè non metti di fianco sulla pagina quanto durano così uno lo sa?»). La tabella è scritta da
   src/collaudo/durate.mjs, che le apre tutte: chi cambia i tempi di un'infografica lo rilancia */
var DURATA={abitare:138,valeriano:41,mura:141,moneta:61,milvio:84,costantinopoli:211,colosseo:205,adrianopoli:83,cristianesimo:88,navi:40,artu:195,sacco:45,cartagine:218,barbari:109,catalaunici:96,sacchi:90,capobon:74,governo:63,terre:64,goti:122,acquedotti:74,cielo:107,roma:93,partiti:68,pantheon:166,curia:99,poitiers:113,sanpietro:215};
function durata(k){ var s=DURATA[k]; if(!s) return ''; s=Math.max(5,Math.round(s/5)*5); var m=Math.floor(s/60), r=s%60; return (m?m+' min':'')+(m&&r?' ':'')+(r?r+' s':''); }
function schedaInfo(k,t,forma){
  var d=INFO[k], b=h('button','ig-k ig-k-'+forma+' ig-inv-'+k); b.type='button';
  var m=h('span','ig-k-mini',null,b);
  if(MINI[k]){ var im=h('img',null,null,m); im.src='img/infografiche/mini/'+k+'.webp'; im.alt=''; im.width=640; im.height=420; im.loading='lazy'; im.decoding='async'; }
  else { m.className+=' ig-k-glifo'; m.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true" fill="currentColor">'+(INFO[k].glifo||'')+'</svg>'; }
  h('span','ig-k-play',null,m).innerHTML=ICO.play;
  var s=h('span','ig-k-testi',null,b); h('span','ig-k-occh','Infografica animata',s); h('b',null,d.titolo,s); h('span','ig-k-sotto',d.invito||'Guarda i '+d.quadri+' quadri',s); if(durata(k)){ var du=h('span','ig-k-dura',null,s); du.innerHTML=ORA_ICO; h('span',null,durata(k),du); du.setAttribute('aria-label','Dura '+durata(k)); }      // CINTA.invito
  b.addEventListener('click',function(){ apri(k,t,b); }); return b;
}
/* una tappa sola per ciascuna (23 dicembre 2026, l'utente: «stabilisci una unica data in cui fai vedere una infografica (la più rappresentativa per ciascuna) e nelle altre fai un reminder e basta»):
   la «casa» è l'anno della tappa ('i' = intermezzo) con la scheda grande; nelle altre tappe di INFO[k].tappe resta un richiamo piccolo, senza disegno */
var CASA={abitare:'235',valeriano:'260',mura:'271',moneta:'284i',milvio:'312',costantinopoli:'330',colosseo:'357',adrianopoli:'378',cristianesimo:'394',navi:'395i',artu:'409',sacco:'410',cartagine:'439',barbari:'439i',catalaunici:'451',
  capobon:'468',governo:'476',terre:'476i',goti:'493',acquedotti:'537',sacchi:'455',cielo:'542',roma:'590i',partiti:'590i',pantheon:'609',curia:'630',poitiers:'711',sanpietro:'800'};
function chiaveTappa(t){ return t.anno+(t.intermezzo?'i':''); }
function nomeCasa(k){ var c=CASA[k]; if(!/i$/.test(c)) return 'tappa del '+c; var t=(D.TAPPE||[]).filter(function(x){ return chiaveTappa(x)===c; })[0]; return t?'intermezzo «'+t.titolo+'»':''; }
function richiami(ci,t){
  var r=h('div','ig-k-anche',null,box); h('span','ig-k-anche-t','Se ne parla anche in',r); var f=h('div','ig-k-anche-f',null,r);
  ci.forEach(function(k){ var b=h('button','ig-k-r',null,f); b.type='button'; b.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true" fill="currentColor">'+(INFO[k].glifo||'')+'</svg>'; var s=h('span',null,null,b); h('b',null,INFO[k].titolo,s); h('small',null,nomeCasa(k)+(durata(k)?' · '+durata(k):''),s); b.setAttribute('aria-label','Apri l\'infografica «'+INFO[k].titolo+'», '+nomeCasa(k)+(durata(k)?', dura '+durata(k):'')); b.addEventListener('click',function(){ apri(k,t,b); }); });
}
function inviti(i,t){
  if(!box) return; box.textContent=''; var qui=chiaveTappa(t), ci=Object.keys(INFO).filter(function(k){ return CASA[k]===qui; }), altre=Object.keys(INFO).filter(function(k){ return CASA[k]!==qui&&INFO[k].tappe.indexOf(chiaveTappa(t))>=0; }); box.hidden=!ci.length&&!altre.length; if(box.hidden) return;
  if(ci.length===1) box.appendChild(schedaInfo(ci[0],t,'grande')); else if(ci.length) fila(ci,t);
  if(altre.length) richiami(altre,t);
}
function fila(ci,t){
  var testa=h('div','ig-k-testa',null,box); h('span','ig-k-etic','Infografiche animate · '+ci.length,testa);
  var fr=h('span','ig-k-frecce',null,testa), pista=h('div','ig-k-pista',null,box); pista.setAttribute('role','list');
  ci.forEach(function(k){ var li=h('div','ig-k-li',null,pista); li.setAttribute('role','listitem'); li.appendChild(schedaInfo(k,t,'carta')); });
  var pt=h('div','ig-k-punti',null,box); pt.setAttribute('aria-hidden','true'); ci.forEach(function(){ h('i',null,null,pt); });
  function passo(v){ return function(){ pista.scrollBy({left:v*(pista.querySelector('.ig-k-li').offsetWidth+10),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }; }
  var pr=bottone('ig-k-fr',FR_GIU,'Infografica precedente',fr), su=bottone('ig-k-fr',FR_SU,'Infografica successiva',fr); pr.addEventListener('click',passo(-1)); su.addEventListener('click',passo(1));
  function agg(){ var w=pista.scrollWidth, v=pista.clientWidth, x=pista.scrollLeft, n=ci.length, scorre=w>v+4, a=scorre?Math.round(x/(w-v)*(n-1)):0;      // freccette e punti solo se la fila non sta tutta nel riquadro
    [].forEach.call(pt.children,function(e,j){ e.className=j===a?'on':''; }); pr.disabled=x<4; su.disabled=x>w-v-4; fr.style.display=pt.style.display=scorre?'':'none'; }
  pista.addEventListener('scroll',function(){ requestAnimationFrame(agg); },{passive:true}); agg(); setTimeout(agg,300);      // la seconda lettura, dopo che le miniature hanno preso il loro posto
}
window.RM_inviti={CASA:CASA, DURATA:DURATA, durata:durata, prepara:prepara, apri:function(k,t){ apri(k,t); }};
if(window.RM_pagina && box){ RM_pagina.quando(inviti); var T0=(D.TAPPE||[])[RM_pagina.tappa()]; if(T0) inviti(RM_pagina.tappa(),T0); }      // anche la tappa aperta all'avvio
(function(){ if(/[?&]info=\w+/.test(location.search)) prepara(); })();      // ?info=…: la apre js/infografiche.js appena arriva
})();
