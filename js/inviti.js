/* Le infografiche a richiesta: il file (js/infografiche.js, 1,8 MB) arriva solo quando se ne apre una. Qui stanno la tappa di casa e la durata di ciascuna e il caricatore; le schede e i richiami li disegna js/racconto.js.
   Titoli, inviti, tappe e segni vengono da js/inviti-dati.js, che src/collaudo/leggera.mjs riscrive leggendo le infografiche. */
(function(){
'use strict';
var V=(document.currentScript&&/\?v=[\w-]+/.exec(document.currentScript.src)||[''])[0], attesa=null;
var CARATTERI='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap';      // le infografiche hanno i loro caratteri: le scritte sono state misurate con questi
function porta(f){ return new Promise(function(si,no){ var s=document.createElement('script'); s.src=f+V; s.onload=si; s.onerror=function(){ s.remove(); no(new Error(f)); }; document.head.appendChild(s); }); }
function stile(f){ return new Promise(function(si,no){ if(document.querySelector('link[href^="'+f+'"]')) return si(); var l=document.createElement('link'); l.rel='stylesheet'; l.href=f+V; l.onload=si; l.onerror=function(){ l.remove(); no(new Error(f)); }; document.head.appendChild(l); }); }
/* se i caratteri non arrivano in tre secondi si apre lo stesso, con quelli di riserva */
function caratteri(){ var l=document.createElement('link'); l.rel='stylesheet'; l.href=CARATTERI; var arrivo=new Promise(function(si){ l.onload=function(){ if(!document.fonts||!document.fonts.load) return si(); Promise.all(['600 16px Cinzel','700 16px Cinzel','400 16px "EB Garamond"','500 16px "EB Garamond"','600 16px "EB Garamond"','italic 400 16px "EB Garamond"'].map(function(f){ return document.fonts.load(f); })).then(si,si); }; l.onerror=function(){ l.remove(); si(); }; }); document.head.appendChild(l); return Promise.race([arrivo,new Promise(function(si){ setTimeout(si,3000); })]); }
function prepara(){ if(window.RM_infografiche) return Promise.resolve(); if(!attesa) attesa=Promise.all([stile('css/infografiche.css'),window.RM_TOPO?null:porta('js/roma-topo.js'),caratteri()]).then(function(){ return porta('js/infografiche.js'); }).catch(function(e){ attesa=null; throw e; }); return attesa; }
/* quanto dura ogni infografica, in secondi (24 dicembre 2026, l'utente: «visto che le infografiche hanno durate diverse perchè non metti di fianco sulla pagina quanto durano così uno lo sa?»). La tabella è scritta da
   src/collaudo/durate.mjs, che le apre tutte: chi cambia i tempi di un'infografica lo rilancia */
var DURATA={abitare:138,valeriano:41,mura:141,moneta:61,milvio:84,costantinopoli:211,colosseo:205,adrianopoli:83,cristianesimo:88,navi:40,artu:195,sacco:45,cartagine:218,barbari:109,catalaunici:96,sacchi:90,capobon:74,governo:63,terre:68,goti:122,acquedotti:74,cielo:107,roma:93,partiti:68,pantheon:171,curia:99,poitiers:113,sanpietro:215};
function durata(k){ var s=DURATA[k]; if(!s) return ''; s=Math.max(5,Math.round(s/5)*5); var m=Math.floor(s/60), r=s%60; return (m?m+'\u00a0min':'')+(m&&r?'\u00a0':'')+(r?r+'\u00a0s':''); }
/* una tappa sola per ciascuna (23 dicembre 2026, l'utente: «stabilisci una unica data in cui fai vedere una infografica (la più rappresentativa per ciascuna) e nelle altre fai un reminder e basta»):
   la «casa» è l'anno della tappa ('i' = intermezzo) con la scheda grande; nelle altre tappe di INFO[k].tappe resta un richiamo piccolo, senza disegno */
var CASA={abitare:'235',valeriano:'260',mura:'271',moneta:'284i',milvio:'312',costantinopoli:'330',colosseo:'357',adrianopoli:'378',cristianesimo:'394',navi:'395i',artu:'409',sacco:'410',cartagine:'439',barbari:'439i',catalaunici:'451',
  capobon:'468',governo:'476',terre:'476i',goti:'493',acquedotti:'537',sacchi:'455',cielo:'542',roma:'546',partiti:'590i',pantheon:'609',curia:'630',poitiers:'711',sanpietro:'800'};
window.RM_inviti={CASA:CASA, DURATA:DURATA, durata:durata, prepara:prepara, apri:function(k,t){ return prepara().then(function(){ window.RM_infografiche.apri(k,t); }); }};
})();
