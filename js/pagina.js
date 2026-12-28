/* Regia della pagina: tappe, anno che scorre, cruscotto, linea del tempo, schede, giorno e notte.
   Funziona anche senza il 3D: la scena di Roma è solo uno dei destinatari dell'anno corrente. */
(function(){
'use strict';
var D=window.RM_DATI, RM=window.RM||{moduli:[]}, MAPPA=window.RM_mappa;
var T=D.TAPPE, A0=235, A1=852;
var chiaveTappa=window.RM_indirizzi.chiave, tappaDaIndirizzo=window.RM_indirizzi.tappa;      // indirizzi delle tappe (#552, #439-barbari, i vecchi #tappa-N): stanno in index.html, perché la carta d'apertura si disegna prima di questo file e deve scegliere la stessa tappa
var $=function(id){ return document.getElementById(id); };
var nf=new Intl.NumberFormat('it-IT');
var avvio=true, idx=0, anno=T[0].anno, meta=anno, vel=0, notte=0, metaNotte=0, coda=null, ascolto=[];      // ascolto: chi vuole sapere quando cambia la tappa (js/atti.js)

/* ---------- cruscotto ---------- */
var territorio=T.map(function(t){ return [t.anno, MAPPA?MAPPA.territorio(t.regioni,t.anno):100]; });
var territorioEst=T.map(function(t){ return [t.anno, MAPPA&&MAPPA.territorioEst?MAPPA.territorioEst(t.regioni):100]; });
function aGradini(p){ var o=[]; p.forEach(function(q,i){ if(i) o.push([q[0],p[i-1][1]]); o.push(q); }); o.push([A1,p[p.length-1][1]]); return o; }
function arrotonda(n){ var p=n>=200000?10000:n>=20000?5000:1000; return Math.round(n/p)*p; }
var SPIE=[
 {id:'territorio', nome:'Occidente governato da Roma', stima:true, punti:aGradini(territorio), altra:aGradini(territorioEst), max:125,
  quota:function(a){ var k=0; for(var i=0;i<territorio.length;i++) if(territorio[i][0]<=a+.001) k=i; return territorio[k][1]; },
  val:function(a){ return Math.round(this.quota(a))+'%'; },
  /* la quota tradotta in chilometri quadrati, misurati su questa carta (js/mappa.js, kmqOvest): un ordine di grandezza, non un dato pubblicato */
  notaA:function(a){ var q=MAPPA&&MAPPA.kmqOvest?this.quota(a)/100*MAPPA.kmqOvest():0, s=q>=950000?(q/1e6).toFixed(1).replace('.',',')+' milioni di km²':q>=10000?nf.format(Math.round(q/10000)*10000)+' km²':'';
    return 'percentuale del territorio'+(s?': circa '+s+' su questa carta':', per regioni')+'; tratteggio: i territori di Costantinopoli (395 = 100)'; }},
 {id:'argento', nome:D.CURVE.argento.nome, punti:D.CURVE.argento.punti, max:50, fine:D.CURVE.argento.fine,
  val:function(a){ return a<=D.CURVE.argento.fine ? Math.round(D.interp(this.punti,a))+'%' : 'oro'; },
  notaA:function(a){ return a<=D.CURVE.argento.fine ? D.CURVE.argento.nota : D.CURVE.argento.dopo; }},
 {id:'popolazione', nome:D.CURVE.popolazione.nome, stima:true, punti:D.CURVE.popolazione.punti, banda:D.CURVE.popolazione.banda, max:1200000,
  val:function(a){ return '≈ '+nf.format(arrotonda(D.interp(this.punti,a))); },
  notaA:function(a){ return forchetta(a); }},
 {id:'commerci', nome:D.CURVE.commerci.nome, nota:D.CURVE.commerci.nota, stima:true, punti:D.CURVE.commerci.punti, max:100,
  val:function(a){ return String(Math.round(D.interp(this.punti,a))); }}
];
/* forchetta delle stime pubblicate per l'anno dato */
function forchetta(a){
  var b=D.CURVE.popolazione.banda; if(!b) return 'stima';
  var lo=D.interp(b.map(function(p){ return [p[0],p[1]]; }),a), hi=D.interp(b.map(function(p){ return [p[0],p[2]]; }),a);
  return 'stime da '+nf.format(arrotonda(lo))+' a '+nf.format(arrotonda(hi));
}
var X=function(a){ return (Math.max(A0,Math.min(A1,a))-A0)/(A1-A0)*200; };
SPIE.forEach(function(s){
  var d=s.punti.map(function(p,i){ return (i?'L':'M')+X(p[0]).toFixed(1)+' '+(38-p[1]/s.max*34).toFixed(1); }).join('');
  var box=document.createElement('div'); box.className='spia'+(s.stima?' stima':'');
  box.innerHTML='<p class="etichetta">'+s.nome+'</p><b></b><small></small>'+
    '<svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">'+(s.banda?'<path class="banda" d="'+
      s.banda.map(function(p,i){ return (i?'L':'M')+X(p[0]).toFixed(1)+' '+(38-p[2]/s.max*34).toFixed(1); }).join('')+
      s.banda.slice().reverse().map(function(p){ return 'L'+X(p[0]).toFixed(1)+' '+(38-p[1]/s.max*34).toFixed(1); }).join('')+'Z"/>':'')+
    (s.altra?'<path class="altra" d="'+s.altra.map(function(p,i){ return (i?'L':'M')+X(p[0]).toFixed(1)+' '+(38-p[1]/s.max*34).toFixed(1); }).join('')+'"/>':'')+
    '<path d="'+d+'"/><line y1="0" y2="40"/></svg>';
  $('cruscotto').appendChild(box); s.box=box;
  s.b=box.querySelector('b'); s.small=box.querySelector('small'); s.linea=box.querySelector('line');
});
/* dietro il velo dell'avvio la città sta ferma al 550, in attesa del riavvolgimento: riquadri ed elenco dicono già l'anno della tappa scritta accanto (21 dicembre 2026; prima, col titolo «235», davano 0% e 70.000) */
function annoDetto(){ return riavvolgimento&&RM.preparaAlVelo?meta:anno; }
function scriviSpie(){
  var anno=annoDetto();
  var via=anno>330.5, sm=SPIE[1]; if(sm.box.hidden!==via){ sm.box.hidden=via; $('cruscotto').classList.toggle('tre',via); }      // dopo Costantino la moneta è il solido d'oro e non cambia più: la spia esce, quella del territorio prende la riga
  SPIE.forEach(function(s){
    var v=s.val(anno); if(s.b.textContent!==v) s.b.textContent=v;
    var n=s.notaA?s.notaA(anno):s.nota; if(s.small.textContent!==n) s.small.textContent=n;
    var x=X(anno).toFixed(1); s.linea.setAttribute('x1',x); s.linea.setAttribute('x2',x);
  });
  var pop='≈ '+nf.format(arrotonda(D.interp(D.CURVE.popolazione.punti,anno)));
  if($('abitanti').textContent!==pop) $('abitanti').textContent=pop;
  var fo=forchetta(anno); if($('abitantiNota') && $('abitantiNota').textContent!==fo) $('abitantiNota').textContent=fo;
}

/* ---------- monumenti ---------- */
var NOMI_CERTEZZA={A:'posizione e forma certe',B:'posizione certa, forma ricostruita',C:'ipotesi'};
var NOMI_STATO={uso:'in uso',chiuso:'in disuso',abbandonato:'abbandonato, ma in piedi',spogliato:'spogliato',bruciato:'bruciato',crollato:'danneggiato da un terremoto',cava:'usato come cava',assente:'non ancora costruito'};
var NOMI_PORTA={uso:'in uso',chiuso:'murata',crollato:'abbattuta dalla piena',assente:'non ancora costruita'};      // le porte delle mura (js/mura.js, RM.statoPorta)
var NOMI_STATO_MON={circonerone:{abbandonato:'sepolto, non se ne vede nulla'}, insulaaracoeli:{abbandonato:'in rovina, abitata in parte'}};      // 15 dicembre 2026 (riserva 1353): il circo Vaticano nel modello non ha più muri; «abbandonato, ma in piedi» era falso (Liverani 2025)
/* un monumento che nella tappa non c'è più: con un anno (a) si distingue da quello non ancora costruito; se continua in un altro si dice quale, o si dà lo stato di quello (27 dicembre 2026: aprendo la Curia nel 357 e andando all'800 si leggeva «non ancora costruito») */
var DOPO_MON={curia:'diventata la chiesa di Sant’Adriano',rotondavaticana:'rifatto e in uso',curiaantica:'ricostruita da Diocleziano',eurisace:'nascosto dentro la torre della porta',sepolcrosulpicio:'nascosto dentro la torre della porta',paolocostantino:'sostituita dalla basilica più grande',marcoaurelio:'non più qui, ora al Laterano',pigna:'non più qui, ora nell’atrio di San Pietro'}, EREDE_MON={emilia:'emiliarovina',castrapretorio:'castrapretoriorasa',castrense:'castrensemura'};
function finito(m,a){ var s=(D.MONUMENTI||{})[m.id]; return !!s&&s.some(function(x){ return x[1]!=='assente'&&x[0]<=a; }); }
function nomeStato(m,st,a){ if(st==='assente'&&a!==undefined&&finito(m,a)){ if(DOPO_MON[m.id]) return DOPO_MON[m.id]; if(EREDE_MON[m.id]){ var qe=RM.statoMonumento(EREDE_MON[m.id],a); return NOMI_STATO[qe.t>.5?qe.s1:qe.s0]; } return 'scomparso'; } var sm=NOMI_STATO_MON[m.id]; if(sm&&sm[st]) return sm[st]; if(m.porta) return NOMI_PORTA[st]||NOMI_STATO[st]; if(m.chiesa) return {uso:'in uso',assente:'non ancora costruita',crollato:'non c’è più'}[st]||NOMI_STATO[st]; var s=(D.MONUMENTI||{})[m.id]; return st==='assente'&&s&&s[0][1]!=='assente'?'scomparso':NOMI_STATO[st]; }      // «assente» dopo essere esistito vuol dire sparito, non «non ancora costruito»
function nelAnno(a){ a=Math.round(a); var v=a===8||a===11||(a>=80&&a<90)||(a>=800&&a<900); return (v?"nell'":'nel ')+a; }      // 15 dicembre 2026 (riserva 1359): «nell'800», «nell'8», «nell'11»: davanti a un numero che si legge con una vocale
var voci=(RM.MONUMENTI||[]).map(function(m){
  var li=document.createElement('li'), s=document.createElement('span'); li.appendChild(s); $('elencoMonumenti').appendChild(li); return {m:m,li:li,s:s,st:''};
});
if(!voci.length) document.querySelector('.stato-roma').hidden=true;
/* sui telefoni l'elenco è lungo: si apre per intero solo a richiesta (il bottone si vede solo lì, css/stile.css) */
/* Sul PC (25 novembre 2026, l'utente: «Riesci a fare in modo che si eviti lo spazio bianco sotto e che la grandezza della finestra "monumenti di Roma" dipenda da quella
   affianco e se manca qualcosa c'è da cliccare "mostra altri"?») il riquadro finisce dove finisce la colonna del testo. Come si misura: con tutte le voci visibili si leggono
   le altezze delle righe, poi si riempiono le colonne dell'elenco in ordine (come fa il browser, che non spezza una voce) finché si sta nello spazio che va dal capo
   dell'elenco al fondo del testo, tolto il posto del bottone. Le voci che non ci stanno prendono «hidden» (niente fuoco da tastiera, mai una riga tagliata a metà); almeno
   otto righe anche accanto a un testo cortissimo. Si rimisura quando cambia la colonna del testo (ResizeObserver; senza, ridimensionamento e immagini caricate), quando
   cambia l'elenco e a ogni tappa, che lo richiude. */
var contaElenco=0, contaMonumenti=function(){}, mostraVoce=function(){};
(function(){ var sr=document.querySelector('.stato-roma'), bm=$('btnMonumenti'), ul=$('elencoMonumenti'), tp=document.querySelector('.tappa'), co=document.querySelector('.colonne'); if(!bm) return;
  var pc=matchMedia('(min-width:1001px)'), aperto=false, taglia=false, nascoste=0, tagliato=false;
  function scrivi(){
    if(pc.matches){ bm.setAttribute('aria-expanded',aperto?'true':'false'); bm.textContent=aperto?'Mostra meno':'Mostra altri ('+nascoste+')'; bm.hidden=!taglia; return; }
    var c=sr.classList.contains('corto'); bm.setAttribute('aria-expanded',c?'false':'true'); bm.textContent=c?'Mostra tutti i '+contaElenco+' monumenti':'Mostra meno'; bm.hidden=contaElenco<=20;      // venti stanno nelle due colonne dell'elenco corto
  }
  function quante(h,col,H){ var c=1, s=0; for(var i=0;i<h.length;i++){ if(s>0 && s+h[i]>H){ c++; s=0; } if(c>col || h[i]>H) return i; s+=h[i]; } return h.length; }      // quante voci, in fila, stanno in «col» colonne alte H
  function nascondi(vis){ var da=vis.length-nascoste, fu=document.activeElement, perso=false;
    vis.forEach(function(v,i){ var h=taglia && !aperto && i>=da; if(h && v.li===fu) perso=true; v.li.hidden=h; });
    if(perso && !bm.hidden) bm.focus(); }      // una voce col fuoco che sparisce lo passa al bottone
  function misura(){
    var vis=voci.filter(function(v){ return v.st && v.st!=='assente'; });
    if(!pc.matches || !vis.length || sr.hidden){      // telefono e schermi medi: com'era (il bottone dei telefoni, css/stile.css)
      if(tagliato){ voci.forEach(function(v){ v.li.hidden=v.st==='assente'; }); tagliato=false; }
      taglia=false; aperto=false; nascoste=0; sr.classList.remove('taglia'); scrivi(); return;
    }
    var nx=co && co.nextElementSibling, an=nx && co.getBoundingClientRect().bottom<0 ? nx.getBoundingClientRect().top : null;      // chi legge più sotto non deve vedere la pagina saltare
    vis.forEach(function(v){ v.li.hidden=false; }); sr.classList.remove('taglia');
    var fondo=tp.getBoundingClientRect().bottom, rU=ul.getBoundingClientRect(), sotto=sr.getBoundingClientRect().bottom-rU.bottom;
    taglia=false; nascoste=0;
    if(rU.bottom+sotto>fondo+1){
      sr.classList.add('taglia'); bm.hidden=false; bm.textContent='Mostra altri ('+vis.length+')';      // il bottone, per misurare il suo posto
      var sottoB=sr.getBoundingClientRect().bottom-ul.getBoundingClientRect().bottom, col=parseInt(getComputedStyle(ul).columnCount,10)||1;
      var alte=vis.map(function(v){ return v.li.getBoundingClientRect().height; });
      var k=Math.max(quante(alte,col,fondo-rU.top-sottoB),8*col);
      if(k<vis.length){ taglia=true; nascoste=vis.length-k; } else sr.classList.remove('taglia');
    }
    if(!taglia) aperto=false;
    tagliato=true; scrivi(); nascondi(vis);
    if(an!=null){ var d=nx.getBoundingClientRect().top-an; if(Math.abs(d)>.5) window.scrollBy(0,d); }
  }
  sr.classList.add('corto'); bm.addEventListener('click',function(){
    if(pc.matches){      // PC: si apre sotto, il bottone scende; chiudendo, il bottone resta dov'era sullo schermo (la pagina non salta)
      var y=bm.getBoundingClientRect().top; aperto=!aperto; scrivi(); nascondi(voci.filter(function(v){ return v.st && v.st!=='assente'; }));
      if(!aperto){ var d=bm.getBoundingClientRect().top-y; if(Math.abs(d)>.5) window.scrollBy(0,d); }
      return;
    }
    sr.classList.toggle('corto'); scrivi();
    if(sr.classList.contains('corto') && sr.getBoundingClientRect().top<0) sr.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); });      // chiudendo l'elenco lungo si torna al suo inizio, non in mezzo alla pagina
  contaMonumenti=function(n){ contaElenco=n; misura(); };
  mostraVoce=function(m){ if(!pc.matches || !taglia || aperto) return; var v=voci.filter(function(w){ return w.m===m; })[0]; if(v && v.li.hidden && v.st!=='assente'){ aperto=true; scrivi(); nascondi(voci.filter(function(w){ return w.st && w.st!=='assente'; })); } };      // il nome evidenziato da un clic sulla scena dev'essere visibile
  ascolto.push(function(){ aperto=false; misura(); });      // a ogni tappa l'elenco torna chiuso
  var attesa=0; function poi(){ if(!attesa) attesa=setTimeout(function(){ attesa=0; misura(); },60); }      // setTimeout, non requestAnimationFrame: gira anche quando la scheda non disegna
  if(window.ResizeObserver && tp){ var ro=new ResizeObserver(function(){ misura(); }); ro.observe(tp); if($('cruscotto')) ro.observe($('cruscotto')); }      // anche le spie sopra l'elenco, che cambiano con l'anno
  else if(tp) tp.addEventListener('load',poi,true);      // senza ResizeObserver: i ritratti che arrivano allungano il testo
  window.addEventListener('resize',poi);
  if(pc.addEventListener) pc.addEventListener('change',misura); else if(pc.addListener) pc.addListener(misura);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(poi);
})();
/* Scheda di un monumento: che cos'è, in che stato è nell'anno corrente, le date che contano.
   Raccolta e aperta (3 dicembre 2026; l'utente: «prende troppo spazio. Va fatto più smart»). Si apre RACCOLTA e lascia vedere il monumento: nome, stato nell'anno,
   il segno della certezza in tre parole, la prima frase del racconto (fraseBreve) e, se c'è, lo spaccato. «Leggi tutto» la APRE: tre parti, una aperta per volta
   (il racconto, che cosa sappiamo, le date), con i bottoni delle parti sopra il testo: chi cerca le date non scorre prima tutto il racconto. Sul telefono in piedi
   (fino a 560 punti) è un foglio dal basso, alto al più un terzo dello schermo e due terzi aperto, che si tira su e giù dalla maniglia o dalla testa e, tirato giù, si chiude.
   Aperta o raccolta e la parte scelta valgono per tutta la visita (variabili, niente localStorage); la riscrittura a ogni anno tiene fuoco e scorrimento. */
var schedaDi=null, schedaChiave='', skAperta=false, skParte='racconto', skCima=false;
function esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
/* la prima frase del racconto: al primo punto (o ! ?) fuori da parentesi e virgolette, seguito da uno spazio e da una maiuscola o una cifra, che non chiuda un'abbreviazione;
   non oltre 160 caratteri (con 20 di tolleranza): una prima frase più lunga si taglia a una virgola, a un punto e virgola o a uno spazio, coi puntini */
var SK_ABBR=/(?:^|[\s(«'’])(?:ca|cfr|cap|capp|cod|ed|f|ff|fig|n|nn|p|pp|s|ss|sg|sgg|sec|secc|S|SS|v|vol|voll|tav|lib|ep|art|op|cit|ms|nr|St|Mt|sig|dott|prof|[A-Z]|[a-z])$/;
function fraseBreve(t){
  t=String(t||'').replace(/\s+/g,' ').trim(); var MAX=160, par=0, gui=0;
  for(var i=0;i<t.length;i++){
    var ch=t.charAt(i), fine=false;
    if(ch==='('||ch==='[') par++; else if((ch===')'||ch===']')&&par) par--; else if(ch==='«') gui++;
    else if(ch==='»'&&gui){ gui--; fine=!gui&&!par&&/[.!?]/.test(t.charAt(i-1)); }
    else if(/[.!?]/.test(ch)&&!par&&!gui) fine=!(ch==='.'&&SK_ABBR.test(t.slice(Math.max(0,i-8),i)));
    if(!fine) continue;
    var dopo=t.slice(i+1); if(dopo&&!/^ [«"(]?[A-ZÀ-Ý0-9]/.test(dopo)) continue;
    if(i+1<=MAX+20) return t.slice(0,i+1);
    break;
  }
  if(t.length<=MAX+20) return t;
  var c=t.slice(0,MAX), j=Math.max(c.lastIndexOf(', '),c.lastIndexOf('; '),c.lastIndexOf(': '),c.lastIndexOf(' – '));
  if(j<70) j=c.lastIndexOf(' ');
  while(j>40&&/[A-ZÀ-Ý]/.test(t.charAt(j+1))&&t.charAt(j-1)!==',') j=c.lastIndexOf(' ',j-1);      // non spezzare un nome proprio («del Circo… Massimo»)
  return c.slice(0,j>40?j:MAX).replace(/(\s(?:e|o|di|del|della|dei|degli|delle|a|al|alla|da|dal|dalla|in|nel|nella|su|sul|sulla|con|per|il|lo|la|i|gli|le|un|una|che))+$/,'').replace(/[\s,;:.(«–]+$/,'')+'…';
}
function skFoglio(){ return window.matchMedia('(max-width:560px)').matches; }
/* l'anno da cui comincia una data scritta a parole («772-795», «oggi»): in grigio ciò che per la tappa è ancora futuro; la stessa regola di js/racconto.js */
function daAnno(k){ if(typeof k==='number') return k; if(/a\.C\.|^fino /.test(k)) return -1; if(k==='oggi') return 2000; var n=/\d+/.exec(k), s=/\b([IVX]+)\b(?=[^a-z]*(?:[IVX]+\b[^a-z]*)?(?:o [a-z ]*[IVX]+ )?(?:e [a-z' ]*[IVX]+ )?secolo)/.exec(k), m={Medioevo:501,Duecento:1201,Trecento:1301,Quattrocento:1401,Cinquecento:1501,Seicento:1601,Settecento:1701,Ottocento:1801,Novecento:1901}, q; for(q in m) if(k.indexOf(q)>=0) return m[q]+(/^fine/.test(k)?80:0); if(n) return +n[0]; if(!s) return -1;
  var v={I:1,V:5,X:10}, r=s[1], x=0, i; for(i=0;i<r.length;i++) x+=v[r[i]]<(v[r[i+1]]||0)?-v[r[i]]:v[r[i]]; return (x-1)*100+1+(/^dopo/.test(k)?100:/fine d/.test(k.slice(0,s.index))?80:/^seconda metà/.test(k)?50:/^metà/.test(k)?40:0); }
function scriviScheda(){
  if(!schedaDi) return;
  var m=schedaDi, q=m.porta&&RM.statoPorta?{s0:RM.statoPorta(m.id,anno),t:0}:m.chiesa&&RM.statoChiesa?{s0:RM.statoChiesa(m.id,anno),t:0}:RM.statoMonumento(m.id,anno), st=q.t>.5?q.s1:q.s0, sc=(D.SCHEDE||{})[m.id]||{}, ce=(D.CERTEZZA||{}).provvisorio?null:(D.CERTEZZA||{})[m.id];
  var spa=(m.id==='massenzio'||m.id==='colossocostantino')&&RM.spaccato&&RM.spaccato.puo(anno,m.id), chiave=m.id+st+Math.round(anno)+(spa?(RM.spaccato.aperto()?'A':'C'):'')+(skAperta?'+':'-')+skParte;      // lo spaccato della basilica di Massenzio (29 novembre 2026; RM.spaccato in js/monumenti.js)
  if(chiave===schedaChiave) return; schedaChiave=chiave;
  var el=$('scheda'), at=document.activeElement, fk=at&&el.contains(at)?at.getAttribute('data-k'):null, cp=el.querySelector('.sk-corpo'), sy=cp&&!skCima&&el.getAttribute('data-id')===m.id?cp.scrollTop:0;      // fuoco e scorrimento sopravvivono alla riscrittura
  skCima=false;
  var date=sc.date||[], righe=date.map(function(r){ var futura=daAnno(r[0])>anno+.5; return '<li'+(futura?' class="futura"':'')+'><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></li>'; }).join('');
  var cosa=sc.cosa?String(sc.cosa).trim():'', breve=cosa?fraseBreve(cosa):'';
  var parti=[]; if(cosa) parti.push(['racconto','Il racconto']); if(ce) parti.push(['sapere','Che cosa sappiamo']); if(date.length) parti.push(['date','Le date · '+date.length]);
  var altro=breve!==cosa||!!(ce&&ce[1])||date.length>0, aperta=skAperta&&altro, parte=parti.filter(function(p){ return p[0]===skParte; }).length?skParte:(parti[0]||[''])[0];
  var h='<div class="sk-maniglia" aria-hidden="true"><i></i></div><button type="button" class="chiudi" data-k="chiudi" aria-label="Chiudi la scheda">✕</button>'+
    '<div class="sk-testa"><h3 id="skNome">'+esc(m.nome)+'</h3>'+
    '<p class="stato"><span class="st '+st+'">'+nomeStato(m,st,anno)+'</span> '+nelAnno(anno)+'</p>'+
    (ce?'<p class="sk-cert"><i class="c'+ce[0]+'" aria-hidden="true"></i>'+NOMI_CERTEZZA[ce[0]]+'</p>':'')+
    (spa?'<p class="spaccato"><button type="button" class="spaccato-btn" data-k="spaccato" aria-pressed="'+RM.spaccato.aperto()+'">'+(RM.spaccato.aperto()?'Richiudi la basilica':'Guarda dentro la basilica')+'</button></p>':'')+
    (aperta&&parti.length>1?'<div class="sk-parti" role="group" aria-label="Parti della scheda">'+parti.map(function(p){ return '<button type="button" class="sk-parte" data-parte="'+p[0]+'" data-k="p-'+p[0]+'" aria-expanded="'+(p[0]===parte)+'" aria-controls="skP-'+p[0]+'">'+p[1]+'</button>'; }).join('')+'</div>':'')+
    '</div><div class="sk-corpo" id="skCorpo">';
  if(!aperta) h+=(breve?'<p class="cosa sk-breve">'+esc(breve)+'</p>':'');
  else h+=(cosa?'<div class="sk-pane" id="skP-racconto"'+(parte==='racconto'?'':' hidden')+'><p class="cosa">'+esc(cosa)+'</p></div>':'')+
    (ce?'<div class="sk-pane" id="skP-sapere"'+(parte==='sapere'?'':' hidden')+'><p class="certezza"><i class="c'+ce[0]+'" aria-hidden="true"></i><span><b>'+NOMI_CERTEZZA[ce[0]].charAt(0).toUpperCase()+NOMI_CERTEZZA[ce[0]].slice(1)+'.</b> '+(ce[1]?esc(ce[1]):'')+'</span></p></div>':'')+
    (righe?'<div class="sk-pane" id="skP-date"'+(parte==='date'?'':' hidden')+'><ul>'+righe+'</ul></div>':'');
  h+='</div>'+(altro?'<div class="sk-piede"><button type="button" class="sk-leggi" data-k="leggi" aria-expanded="'+aperta+'" aria-controls="skCorpo">'+(aperta?'Riduci':'Leggi tutto')+'</button></div>':'');
  el.innerHTML=h; el.setAttribute('data-id',m.id); el.classList.toggle('sk-aperta',aperta); el.setAttribute('aria-labelledby','skNome');
  if(sy){ var c2=el.querySelector('.sk-corpo'); if(c2) c2.scrollTop=sy; }
  if(fk){ var f=el.querySelector('[data-k="'+fk+'"]'); if(f) f.focus({preventScroll:true}); }
}
/* la scena si sposta di metà di quanto è coperta: dal foglio in basso (telefono), dal riquadro a sinistra (schermi larghi), dalla linea del tempo (schermo intero).
   Si misura all'apertura, alla chiusura, al ridimensionamento e quando la scheda cambia grandezza (ResizeObserver qui sotto: aperta, raccolta, un'altra parte, tirata col dito);
   RM.sposta (js/base.js) porta la scena alla posizione nuova senza scatti. */
function scostaScena(){
  if(!RM.sposta) return;
  var rq=document.querySelector('.riquadro.roma').getBoundingClientRect(), sc=$('scheda'), su=0, dx=0;
  if(document.body.classList.contains('roma-grande')){ var tp=document.querySelector('.tempo'); if(tp) su=Math.max(0,rq.bottom-tp.getBoundingClientRect().top); }
  if(schedaDi && !sc.hidden){
    var r=sc.getBoundingClientRect();
    if(r.width>rq.width*.7) su=Math.max(su,Math.min(rq.height*.8,rq.bottom-r.top));
    else if(r.right>rq.left && r.left<rq.right && r.left-rq.left<rq.width*.4) dx=Math.min(rq.width*.6,r.right-rq.left);
  }
  RM.sposta(dx/2,Math.max(0,su)/2);
}
if(window.ResizeObserver) new ResizeObserver(function(){ if(schedaDi) scostaScena(); }).observe($('scheda'));
function apriScheda(m){
  schedaDi=m; schedaChiave=''; skCima=true; scriviScheda(); $('scheda').hidden=false; document.querySelector('.riquadro.roma').classList.add('con-scheda');
  voci.forEach(function(v){ v.li.classList.toggle('scelto',v.m===m); }); mostraVoce(m);
  if($('scene').getAttribute('data-vista')!=='roma'){ var b=document.querySelector('.schede button[data-vista="roma"]'); if(b) b.click(); }
  var r=document.querySelector('.riquadro.roma').getBoundingClientRect(); if(r.top<0||r.bottom>window.innerHeight+40) document.querySelector('.riquadro.roma').scrollIntoView({behavior:'smooth',block:'start'});
  if(RM.vola&&m.x!=null) RM.vola(m.x,m.z,Math.max(46,(m.raggio||6)*6));
  if(RM.spaccato){ if(m.id==='colossocostantino'&&RM.spaccato.puo(anno,m.id)){ RM.spaccato.apri(true,anno); schedaChiave=''; scriviScheda(); }      // la scheda del colosso apre lo spaccato da sé
    else if(m.id!=='massenzio') RM.spaccato.apri(false,anno); }
  scostaScena();
}
function chiudiScheda(){ if(!schedaDi) return; if(RM.spaccato) RM.spaccato.apri(false,anno); schedaDi=null; $('scheda').hidden=true; document.querySelector('.riquadro.roma').classList.remove('con-scheda'); scostaScena(); voci.forEach(function(v){ v.li.classList.remove('scelto'); }); if(RM.vistaInsieme) RM.vistaInsieme(); }
var skTirata=0;      // l'ora dell'ultimo tiro col dito: il clic che lo segue non conta
function skCambia(aperta){ if(aperta===skAperta) return; skAperta=aperta; schedaChiave=''; skCima=true; scriviScheda(); }
$('scheda').addEventListener('click',function(ev){ var t=ev.target.closest?ev.target.closest('button,.sk-maniglia'):ev.target; if(!t) return;
  if(t.classList.contains('chiudi')) chiudiScheda();
  else if(t.classList.contains('spaccato-btn')&&RM.spaccato&&schedaDi){ var si=!RM.spaccato.aperto(); RM.spaccato.apri(si,anno); if(!si&&RM.vola&&schedaDi.x!=null) RM.vola(schedaDi.x,schedaDi.z,Math.max(46,(schedaDi.raggio||6)*6)); schedaChiave=''; scriviScheda(); var b=document.querySelector('#scheda .spaccato-btn'); if(b) b.focus(); }      // lo spaccato: apre e porta la camera dentro; richiudendo torna sulla basilica
  else if(t.classList.contains('sk-leggi')) skCambia(!skAperta);
  else if(t.classList.contains('sk-maniglia')){ if(performance.now()-skTirata>350) skCambia(!skAperta); }
  else if(t.classList.contains('sk-parte')){ var p=t.getAttribute('data-parte'); if(p!==skParte){ skParte=p; schedaChiave=''; skCima=true; scriviScheda(); } } });
/* il foglio del telefono si tira col dito dalla maniglia o dalla testa: su apre, giù riduce, giù dalla scheda raccolta (o fin quasi in fondo) chiude */
(function(){
  var el=$('scheda'), g=null;
  el.addEventListener('pointerdown',function(ev){
    if(ev.button||!skFoglio()||!ev.target.closest) return;
    if(!ev.target.closest('.sk-maniglia,.sk-testa')||ev.target.closest('button')) return;
    g={y:ev.clientY,h:el.getBoundingClientRect().height,id:ev.pointerId,mosso:false};
  });
  el.addEventListener('pointermove',function(ev){
    if(!g||ev.pointerId!==g.id) return; var dy=ev.clientY-g.y;
    if(!g.mosso){ if(Math.abs(dy)<6) return; g.mosso=true; try{ el.setPointerCapture(g.id); }catch(e){} el.classList.add('sk-tiro'); }
    el.style.height=Math.max(56,Math.min(window.innerHeight*.86,g.h-dy))+'px';
  });
  function lascia(ev){
    if(!g||ev.pointerId!==g.id) return; var gg=g; g=null; if(!gg.mosso) return;
    skTirata=performance.now(); el.classList.remove('sk-tiro'); el.style.height='';
    var dy=ev.type==='pointercancel'?0:ev.clientY-gg.y, resta=gg.h-dy;
    if(dy>60&&(!skAperta||resta<window.innerHeight*.16)) chiudiScheda();
    else if(dy<-40) skCambia(true);
    else if(dy>50) skCambia(false);
  }
  el.addEventListener('pointerup',lascia); el.addEventListener('pointercancel',lascia);
})();
voci.forEach(function(v){
  v.li.tabIndex=0; v.li.setAttribute('role','button');
  v.li.addEventListener('click',function(){ apriScheda(v.m); });
  v.li.addEventListener('keydown',function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); apriScheda(v.m); } });
});
RM.apriScheda=function(id){ var c=false; voci.forEach(function(v){ if(v.m.id===id){ c=true; apriScheda(v.m); } }); if(!c && RM.porteVoci && RM.porteVoci[id]) apriScheda(RM.porteVoci[id]); else if(!c && RM.chieseVoci && RM.chieseVoci[id]) apriScheda(RM.chieseVoci[id]); };      // e le chiese minori (js/nuclei.js)      // le porte delle mura (js/mura.js) hanno la scheda ma non stanno nell'elenco dei monumenti
/* Nell'elenco stanno solo i monumenti che in quell'anno ci sono, anche in disuso o in rovina: quelli non ancora costruiti e quelli scomparsi non compaiono. La legenda mostra solo gli stati presenti. */
var legendaStati=[].slice.call(document.querySelectorAll('.stato-roma .legenda .st'));
function scriviMonumenti(){
  var cambiato=false, anno=annoDetto();
  voci.forEach(function(v){
    var q=RM.statoMonumento(v.m.id,anno), st=q.t>.5?q.s1:q.s0; if(st===v.st) return;
    v.st=st; v.li.className=st+(v.m===schedaDi?' scelto':''); v.li.title=nomeStato(v.m,st); v.li.hidden=st==='assente'; cambiato=true;
    v.s.textContent=v.m.nome+(v.m.note&&v.m.note[st]?' · '+v.m.note[st]:'');
  });
  if(!cambiato) return;
  var ci={}, n=0; voci.forEach(function(v){ if(v.st!=='assente'){ ci[v.st]=1; n++; } if(n>20&&v.st!=='assente') v.li.setAttribute('data-oltre',''); else v.li.removeAttribute('data-oltre'); });      // oltre la ventesima: nascosta nell'elenco corto dei telefoni (css/stile.css)
  legendaStati.forEach(function(e){ var k=e.className.replace('st ',''); e.hidden=!ci[k]; });
  contaMonumenti(n);
}

/* L'ultima voce, «Che cosa resta», è un intermezzo nei dati ma si presenta come la fine (24 novembre 2026, l'utente: «Invece che intermezzo nella tappa finale metti (Fine: che cosa resta)») */
function eFine(t){ return !!t.intermezzo && t===T[T.length-1]; }
function nomeInter(t){ return eFine(t)?'Fine':'Intermezzo'; }
/* Intermezzi già letti (24 novembre 2026, l'utente: «una volta che l'hai letto e torni sopra si tolga sia Intermezzo che FINE»): letto = il testo è salito fino a metà dello schermo
   e ci è rimasto almeno due secondi e mezzo (uno sfioramento non conta). Da lì, per tutta la visita, sulle scene niente avviso né velo e il bottone «Leggi» torna normale. */
var letti={}, quandoLetto=[]; try{ letti=JSON.parse(sessionStorage.getItem('rm-letti')||'{}')||{}; }catch(e){ letti={}; }
function letto(t){ return !!t.intermezzo && !!letti[chiaveTappa(t)]; }
function segnaLetto(t){ if(!t.intermezzo || letto(t)) return; letti[chiaveTappa(t)]=1; try{ sessionStorage.setItem('rm-letti',JSON.stringify(letti)); }catch(e){} quandoLetto.forEach(function(f){ f(); }); }
/* ---------- linea del tempo ---------- */
var bottoni=[], gruppi=D.ATTI.map(function(a,k){
  var g=document.createElement('div'), p=document.createElement('p'), riga=document.createElement('div');
  g.className='atto-gruppo'; p.innerHTML='<b>'+(k?D.TAPPE.filter(function(t){ return !t.intermezzo&&t.anno>a.da; })[0].anno:a.da)+'</b><span>'+a.nome+'</span>'+(k===D.ATTI.length-1?'<b class="fine">'+a.a+'</b>':''); g.appendChild(p); g.appendChild(riga); $('linea').appendChild(g); return {g:g,riga:riga,n:0};
});
T.forEach(function(t,i){
  var b=document.createElement('button'); b.type='button'; if(t.intermezzo) b.className='intermezzo';
  b.setAttribute('aria-label',(t.intermezzo?nomeInter(t)+': ':t.anno+' · ')+t.titolo+(t.intermezzo?' (carta e città non cambiano, il testo è sotto)':''));
  b.addEventListener('click',function(){ ferma(); vai(i); });
  var g=gruppi[Math.min(t.atto,gruppi.length-1)]; g.riga.appendChild(b); g.n++; bottoni.push(b);
});
gruppi.forEach(function(g){ g.g.style.setProperty('--n',g.n); });
/* Inizio e fine (24 novembre 2026, l'utente: «un modo chiaro per poter andare alla fine o tornare all'inizio … velocemente»): i due anni ai capi della linea, 235 e 852,
   diventano bottoni con il segno ⏮ / ⏭ (disegnato, non il carattere: su iPhone diventerebbe un'emoji). Stanno al posto dell'anno che c'era, fuori dal nome dell'atto
   (che apre la sua scheda, js/atti.js); sul telefono il bersaglio si allarga verso il bordo e verso le prime (o ultime) tacche, che portano comunque lì. Si spengono
   quando ci si è già. La fine è l'ultima voce della linea, «Che cosa resta» (852), come per ›. Da tastiera: Inizio e Fine col fuoco nella linea del tempo. Stili .capo in fondo a css/stile.css. */
var SEGNO_CAPO=['<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 2h1.6v8H2zM10.5 2v8L4.4 6z" fill="currentColor"/></svg>','<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M10 2h-1.6v8H10zM1.5 2v8L7.6 6z" fill="currentColor"/></svg>'];
var capi=[0,T.length-1].map(function(k,j){
  var g=gruppi[j?gruppi.length-1:0].g, b=document.createElement('button'), a=T[k];
  b.type='button'; b.className='capo '+(j?'capo-fine':'capo-inizio');      // sul PC due righe, «⏮ Inizio» sopra e l'anno sotto; sul telefono la parola è nascosta e resta «⏮235» in riga (css/stile.css)
  b.innerHTML=j?'<span class="capo-anno">'+a.anno+'</span><span class="capo-riga"><small>Fine</small>'+SEGNO_CAPO[1]+'</span>':'<span class="capo-riga">'+SEGNO_CAPO[0]+'<small>Inizio</small></span><span class="capo-anno">'+a.anno+'</span>';
  b.setAttribute('aria-label',j?(eFine(a)?'Vai alla fine: '+a.titolo+' ('+a.anno+')':'Vai all’ultima tappa, '+a.anno+': '+a.titolo):'Vai alla prima tappa, '+a.anno+': '+a.titolo); b.title=j?(eFine(a)?'Vai alla fine':'Vai all’ultima tappa'):'Vai alla prima tappa';
  b.addEventListener('click',function(){ ferma(); vai(k); });
  g.appendChild(b); g.classList.add(j?'ha-fine':'ha-inizio'); return b;
});
document.querySelector('.tempo').addEventListener('keydown',function(ev){      // Inizio e Fine solo col fuoco dentro la linea del tempo: altrove (testo, campi, pagina che scorre) i tasti restano loro
  if(ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey) return;
  if(ev.key==='Home'||ev.key==='End'){ ev.preventDefault(); ferma(); vai(ev.key==='Home'?0:T.length-1); var c=capi[ev.key==='Home'?1:0]; if(c && document.activeElement && document.activeElement.disabled) c.focus(); }
});
/* Righello regolare (25 novembre 2026). Prima il primo atto aveva le tacche larghe il doppio (l'utente: «la parte iniziale ha barre più grandi?»), poi, con le tacche uguali
   ma ogni atto largo almeno quanto la pastiglia «235», tacche sottili e sparse (l'utente: «È brutto così eh»). Ora la riga è un righello: stessa larghezza e stesso spazio
   fra tutte le tacche, anche fra un atto e l'altro; gli atti si distinguono per l'intermezzo che li chiude, per la lineetta sopra le loro tacche e per l'anno. Il passo viene
   dalla larghezza della riga e dal numero delle tacche. Gli anni stanno sopra l'inizio del loro gruppo; uno che urterebbe la scritta di prima (sul telefono la pastiglia «235»
   è più larga del primo atto) si sposta a destra quanto basta, con 6 punti d'aria, e la lineetta resta lunga quanto il suo atto (anniAtti). Le scritte si misurano con un
   margine del 10%: sull'iPhone sono più larghe che in Edge. Stili .linea.tacche-uguali in fondo a css/stile.css. */
function tacche(){
  var linea=$('linea'), W=linea.clientWidth; if(!W) return;
  var gi=parseFloat(getComputedStyle(gruppi[0].riga).columnGap)||0, G=gruppi.length, N=0;
  gruppi.forEach(function(g){ N+=g.n; });
  linea.style.columnGap=gi+'px';      // fra un atto e l'altro lo stesso spazio che fra due tacche
  var w=Math.max(2,(W-(N-1)*gi)/N);
  gruppi.forEach(function(g){ g.g.style.flex='0 0 '+(g.n*w+(g.n-1)*gi).toFixed(3)+'px'; g.g.style.minWidth='0'; });
  linea.style.setProperty('--tacca',w.toFixed(3)+'px'); linea.classList.add('tacche-uguali');
  /* il nome dell'ultimo atto si ferma prima della pastiglia «852», qualunque sia la sua larghezza (con le scritte dell'iPhone era più larga dei 52 punti fissati) */
  var pf=gruppi[G-1].g.querySelector('p'); if(pf && capi[1]){ pf.style.paddingRight=''; var pr=parseFloat(getComputedStyle(pf).paddingRight)||0, cw1=capi[1].getBoundingClientRect().width; if(pr && cw1+8>pr) pf.style.paddingRight=Math.ceil(cw1+8)+'px'; }
  anniAtti();
  centri=null;      // le posizioni delle tacche per il dito si rifanno
}
/* gli anni degli atti, da sinistra: ognuno parte dall'inizio del suo gruppo o, se lì toccherebbe la scritta di prima (pastiglia «235», anno o nome dell'atto di prima), 6 punti dopo.
   Il nome dell'atto (sul PC) si accorcia con i puntini; se gli restano meno di 28 punti sparisce, per non lasciare un «L…» */
function anniAtti(){
  var A=1.1, ARIA=6, prima=-1e9;
  if(capi[0] && capi[0].offsetParent){ var c=capi[0].getBoundingClientRect(); if(c.width) prima=c.left+c.width*A; }
  gruppi.forEach(function(g){
    var p=g.g.querySelector('p'); if(!p) return;
    var sp=p.querySelector('span'); p.style.paddingLeft=''; if(sp) sp.style.display='';
    if(getComputedStyle(p).display==='none') return;
    var b=p.querySelector('b:not(.fine)'); if(!b || getComputedStyle(b).display==='none') return;
    var rb=b.getBoundingClientRect(), sposta=prima+ARIA-rb.left;
    if(sposta>0) p.style.paddingLeft=((parseFloat(getComputedStyle(p).paddingLeft)||0)+sposta).toFixed(1)+'px';
    var destra=rb.left+Math.max(0,sposta)+rb.width*A;
    if(sp && getComputedStyle(sp).display!=='none'){ var rs=sp.getBoundingClientRect(); if(rs.width<28) sp.style.display='none'; else destra=Math.max(destra,rs.right); }
    prima=destra;
  });
}
if(window.ResizeObserver){ new ResizeObserver(function(){ tacche(); }).observe($('linea')); }
window.addEventListener('resize',function(){ tacche(); });
if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ tacche(); });
/* Il dito (o il mouse) scorre sulla linea: un fumetto dice anno e titolo della tappa che ha sotto, e al rilascio ci si va.
   Sui telefoni le tappe sono larghe pochi punti e non si toccano una per una; i tasti di ogni tappa restano per la tastiera. */
var fumetto=document.createElement('p'), barra=$('linea'), cassa=barra.parentNode, mira=-1, premuto=false, centri=null;
fumetto.className='fumetto'; fumetto.hidden=true; fumetto.setAttribute('aria-hidden','true'); cassa.appendChild(fumetto);
function punta(x){
  if(!centri) centri=bottoni.map(function(b){ var r=b.getBoundingClientRect(); return r.left+r.width/2; });
  var k=0, d=1e9; centri.forEach(function(c,i){ var e=Math.abs(c-x); if(e<d){ d=e; k=i; } });
  if(k!==mira){
    if(mira>=0) bottoni[mira].classList.remove('mira'); mira=k; bottoni[k].classList.add('mira');
    var t=T[k], b=document.createElement('b'); b.textContent=t.intermezzo?nomeInter(t):t.anno; fumetto.textContent=''; fumetto.appendChild(b); fumetto.appendChild(document.createTextNode(t.titolo));
    if(t.intermezzo){ var n=document.createElement('i'); n.textContent=' · si legge sotto'; fumetto.appendChild(n); }      // l'intermezzo non cambia carta e città: il fumetto lo dice prima del rilascio
    fumetto.classList.toggle('intermezzo',!!t.intermezzo);
  }
  fumetto.hidden=false; var r=cassa.getBoundingClientRect(), m=fumetto.offsetWidth/2+4; fumetto.style.left=Math.max(m,Math.min(r.width-m,centri[k]-r.left))+'px';
}
function smetti(){ if(mira>=0) bottoni[mira].classList.remove('mira'); mira=-1; fumetto.hidden=true; premuto=false; centri=null; }
barra.addEventListener('pointerdown',function(e){ if(e.button) return; if(e.target.closest && e.target.closest('.atto-gruppo>p,.capo')) return;      // anche i bottoni di inizio e fine      // il nome dell'atto apre la sua scheda (js/atti.js), non sposta la tappa
  centri=null; premuto=true; punta(e.clientX); });
barra.addEventListener('pointermove',function(e){ if(!premuto && e.pointerType==='mouse') punta(e.clientX); });
barra.addEventListener('pointerleave',function(){ if(!premuto) smetti(); });
window.addEventListener('pointermove',function(e){ if(premuto) punta(e.clientX); });
window.addEventListener('pointerup',function(){ if(!premuto) return; var k=mira; smetti(); if(k>=0 && k!==idx){ ferma(); vai(k); } });
window.addEventListener('pointercancel',function(){ if(premuto) smetti(); });      // il dito è andato in verticale: la pagina scorre e non si cambia tappa

/* ---------- tappa ---------- */
/* Telefono (24 novembre 2026, l'utente: «Ricorda sempre di tornare su Impero ogni volta che cambi tappa»): a ogni tappa nuova la scheda torna all'Impero, che è ciò che cambia a ogni tappa.
   Resta su Roma quando chi guarda sta usando la città: a tutto schermo, con una scheda di monumento aperta, con «Prima e dopo» o con il percorso del pellegrino.
   Se la scena è già uscita di sopra (si sta leggendo la tappa) il testo resta dov'era. Per andare a Roma c'è la riga «A Roma, in quest'anno… Guarda la città». */
function tornaImpero(){
  var sc=$('scene'), b=document.querySelector('.schede button[data-vista="impero"]'), B=document.body.classList, pel=$('btnPellegrino');
  if(!sc || !b || sc.getAttribute('data-vista')!=='roma') return;
  if(getComputedStyle(b.parentNode).display==='none') return;      // sul PC le due scene stanno insieme
  if(B.contains('roma-grande') || schedaDi || document.querySelector('.riquadro.roma.confronto-attivo') || (pel&&pel.getAttribute('aria-pressed')==='true')) return;
  var tit=$('tAtto'), y0=tit?tit.getBoundingClientRect().top:0, sopra=sc.getBoundingClientRect().bottom<0;
  b.click();
  if(sopra && tit) window.scrollBy(0,tit.getBoundingClientRect().top-y0);
}
function vai(i,subito){
  riavvolgimento=false;
  var cambia=Math.max(0,Math.min(T.length-1,i))!==idx;
  idx=Math.max(0,Math.min(T.length-1,i));
  var t=T[idx], a=D.ATTI[Math.min(t.atto,D.ATTI.length-1)];
  if(cambia) tornaImpero();      // prima di ridisegnare la carta: così si ridisegna già visibile, alla misura giusta
  meta=t.anno; vel=Math.max(8,Math.abs(meta-anno))/1.7; if(subito) anno=meta;
  $('tAtto').innerHTML=(t.intermezzo?'':'<b>'+t.anno+'</b>')+(t.intermezzo?nomeInter(t):t.epilogo?'Epilogo':'Atto '+a.n+' · '+a.nome)+'<button type="button" class="as-apri" aria-controls="attoScheda">L’atto in breve</button>';
  $('tTitolo').textContent=t.titolo; $('tTesto').textContent=t.testo;
  $('tStorici').hidden=!t.storici; $('tStoriciTesto').textContent=t.storici||'';
  $('tLeggenda').hidden=!t.leggenda; $('tLeggendaTesto').textContent=t.leggenda||''; figuraLeggenda(t);      // dove una leggenda nasce da questa tappa: che cosa dicono le fonti e che cosa viene dopo
  var chi=t.protagonisti||[], bc=$('tChiElenco'); $('tChi').hidden=!chi.length; bc.textContent='';      // chi c'è in questa tappa: [nome, date, una riga]
  if(window.RM_protagonisti) RM_protagonisti.elenco(bc,chi,t.anno);      // con i ritratti (js/protagonisti.js); senza, l'elenco di solo testo qui sotto
  else chi.forEach(function(p){ var li=document.createElement('li'), b=document.createElement('b'); b.textContent=p[0]; li.appendChild(b); var d=document.createElement('span'); d.className='date'; d.textContent=p[1]||''; li.appendChild(d);      /* anche senza date: lo span porta lo stacco e il punto fra nome e riga (prima «Cniva» restava attaccato al testo) */ li.appendChild(document.createTextNode(p[2])); bc.appendChild(li); });
  var voci=t.voci||[], bv=$('tVoci'); $('tVoce').hidden=!voci.length; bv.textContent=''; $('tVoceTitolo').textContent=voci.length>1?'Voci di allora':'Una voce di allora';      // parole dei contemporanei, tradotte dalla fonte
  voci.forEach(function(v){ var q=document.createElement('blockquote'), c=document.createElement('p'); q.textContent=v.testo; c.className='chi'; c.textContent=v.chi; bv.appendChild(q); bv.appendChild(c); });
  daLeggere(t); inCitta(t);
  if(MAPPA) MAPPA.mostra(t.regioni,t.anno,t.luoghi,t.scena,t.passi);
  bottoni.forEach(function(b,k){ b.setAttribute('aria-current',k===idx?'true':'false'); b.classList.toggle('passata',k<idx); });
  gruppi.forEach(function(g,k){ g.g.classList.toggle('attivo',k===Math.min(t.atto,gruppi.length-1)); });
  $('btnPrima').disabled=idx===0; $('btnDopo').disabled=idx===T.length-1;
  capi[0].disabled=idx===0; capi[1].disabled=idx===T.length-1;
  try{ if(!avvio || !location.hash || /^#(tappa-\d+|\d{3}(-[a-z]+)?)$/.test(location.hash)) history.replaceState(null,'','#'+chiaveTappa(t)); }catch(e){}      // all'apertura un'ancora d'altro tipo (#fonti, #licenze) resta: la apre il piede      // l'indirizzo dice l'anno della tappa (#552; un intermezzo: #476-citta), non il suo numero, che cambia quando se ne aggiunge una
  RM.inTappa=true; try{ ascolto.forEach(function(f){ f(idx,t); }); } finally { RM.inTappa=false; }      // inTappa: chi muove la camera dentro il cambio di tappa non sposta chi cammina a piedi (js/cammina.js)
  if(subito) applica();
}
var ultimaLista=-1e9;
/* La città coperta (27 novembre 2026, notte; l'utente: «rendere più fluido tutto dal cell»). Sul telefono, con la scheda «L'Impero» aperta, la città non si vede e non si disegna,
   ma a ogni cambio di tappa i suoi moduli rifacevano case, verde, strade e gente per tutto il viaggio: sul banco da telefono (processore rallentato quattro volte) era la voce
   più cara dei cambi di tappa, con compiti da 100-200 millesimi mentre la carta faceva la sua regia. Ora, finché la città è coperta, i moduli aspettano (cittaDopo) e si applicano
   una volta sola, all'anno di quel momento, quando la scheda «Roma» si apre (vistaCitta). La prima applicazione, all'apertura, si fa sempre (la città si prepara sotto il velo);
   RM_pagina.anno(y) (infografiche, «Prima e dopo») applica sempre. Sul PC le due scene stanno insieme e nulla cambia. */
var cittaCoperta=false, cittaDopo=false, primaApplica=true;
function vistaCitta(){ var sc=$('scene'), s=document.querySelector('.schede');
  cittaCoperta=!!(sc && s && sc.getAttribute('data-vista')!=='roma' && !document.body.classList.contains('roma-grande') && getComputedStyle(s).display!=='none');
  if(!cittaCoperta && cittaDopo){ cittaDopo=false; applica(true); } }
/* L'ARRIVO A PEZZI (28 novembre 2026, terzo giro della fluidità sul telefono; l'utente: «rendere più fluido tutto dal cell… trova una soluzione asincrona»). Sul banco da
   telefono (processore rallentato quattro volte) il viaggio fra due tappe con la città visibile dava da 5 a 12 fotogrammi oltre i 100 millesimi: a ogni passo d'anno tutti i
   moduli insieme (case 30-130 ms, vita 10-16, monumenti 14-20, mura 10-20, verde 5-12). Ora, sui dispositivi al tocco:
   - nel viaggio i moduli segnati «arrivo» non lavorano (case, vita, mura, verde e macerie dei monumenti), o lavorano al più ogni «arrivo» millesimi; i monumenti fanno un sesto della lista a ogni fotogramma (js/monumenti.js), la mappa delle ombre aspetta l'arrivo (js/base.js);
   - all'arrivo tutti i moduli, nello stesso ordine di sempre, si chiamano con l'anno della tappa uno dopo l'altro, al più RM.PEZZO_MS millesimi per fotogramma (avanzaArrivo);
     un modulo che risponde false va richiamato (ha ancora lavoro); le case finiscono la loro scrittura a pezzi dopo (js/citta.js, lavoro).
   Il risultato all'arrivo è lo stesso della chiamata di tutti i moduli in una volta: ognuno riceve l'anno della tappa, nello stesso ordine. Sul PC, all'apertura,
   per RM_pagina.anno (infografiche, «Prima e dopo») e all'apertura della scheda «Roma» tutto resta in una volta. ?pezzi=0 spegne i pezzi (per le prove). */
var PEZZI=!!RM.tocco && !/[?&]pezzi=0/.test(location.search), arrivo=null;
if(RM.PEZZO_MS==null) RM.PEZZO_MS=6;
/* un modulo che va in errore non ferma più quelli dopo (26 dicembre 2026): l'errore resta visibile in console e nei collaudi, perché si rilancia fuori dal giro */
function chiama(f,y){ try{ return f(y); } catch(e){ setTimeout(function(){ throw e; },0); return true; } }
function avanzaArrivo(){ var a=arrivo; if(!a) return; var scad=performance.now()+RM.PEZZO_MS;
  RM.aPezzi=true; RM.scadenza=scad;
  try{ do { if(chiama(RM.moduli[a.i],a.anno)!==false) a.i++; } while(a.i<RM.moduli.length && performance.now()<scad); }
  finally{ RM.aPezzi=false; }
  if(a.i>=RM.moduli.length && arrivo===a){ if(a.ancora){ a.ancora=false; a.i=0; } else { arrivo=null; if(listaDopo){ listaDopo=false; if(voci.length){ ultimaLista=performance.now(); scriviMonumenti(); scriviScheda(); } } } } }      // ancora: chi ha chiesto di nuovo lo stesso anno mentre si lavorava (la notte che sfuma) lo riavrà da capo; poi l'elenco dei monumenti (si veda applica)
RM.arrivoInCorso=function(){ return !!arrivo; };
function applica(forza){
  var viaggio=anno!==meta, ora=performance.now(), i, f;
  if(cittaCoperta && !forza && !primaApplica) cittaDopo=true;
  else { var tutto=forza||primaApplica||!PEZZI; primaApplica=false; cittaDopo=false;
  if(tutto){ arrivo=null;
    RM.inViaggio=viaggio;      // nel viaggio fra due tappe i moduli pesanti possono saltare un passo (RM.saltaPasso in js/base.js); all'arrivo mai
    try{ for(i=0;i<RM.moduli.length;i++) chiama(RM.moduli[i],anno); } finally{ RM.inViaggio=false; } }
  else if(viaggio){ arrivo=null; RM.inViaggio=true;
    try{ for(i=0;i<RM.moduli.length;i++){ f=RM.moduli[i]; if(f.arrivo!=null){ if(!(f.arrivo>0) || ora-(f.tViaggio||-1e9)<f.arrivo) continue; f.tViaggio=ora; } chiama(f,anno); } } finally{ RM.inViaggio=false; } }
  else if(arrivo && arrivo.anno===anno){ arrivo.ancora=true; avanzaArrivo(); }
  else { arrivo={anno:anno, i:0}; avanzaArrivo(); } }
  scriviSpie();
  if(arrivo && !viaggio){ listaDopo=true; return; }      // all'arrivo a pezzi l'elenco dei monumenti si scrive quando i moduli hanno finito (avanzaArrivo): non nello stesso fotogramma del primo pezzo
  if(voci.length && !(viaggio && ora-ultimaLista<125)){ ultimaLista=ora; scriviMonumenti(); scriviScheda(); }      // l'elenco dei monumenti rimisura la pagina (circa 6 millesimi): nel viaggio al più otto volte al secondo, all'arrivo sempre
}
var listaDopo=false;

/* ---------- comandi ---------- */
var fermati=[];      // chi vuole sapere quando «Riproduci» si ferma (il richiamo di «Leggi»)
function ferma(){ var era=!!coda; if(coda){ clearInterval(coda); coda=null; } $('btnPlay').textContent='▶ Riproduci'; if(era) fermati.forEach(function(f){ f(); }); }
$('btnPlay').addEventListener('click',function(){
  if(coda){ ferma(); return; }
  if(idx===T.length-1) vai(0);
  $('btnPlay').textContent='■ Ferma';
  coda=setInterval(function(){ if(idx>=T.length-1){ ferma(); return; } vai(idx+1); },6500);
});
$('btnPrima').addEventListener('click',function(){ ferma(); vai(idx-1); });
$('btnDopo').addEventListener('click',function(){ ferma(); vai(idx+1); });
window.addEventListener('keydown',function(ev){
  if(ev.altKey||ev.ctrlKey||ev.metaKey) return;
  if(ev.key==='ArrowRight'){ ferma(); vai(idx+1); } else if(ev.key==='ArrowLeft'){ ferma(); vai(idx-1); }
});
/* «Che cosa sappiamo davvero»: la scena prende i colori della certezza e compare la legenda */
var sapere=0, metaSapere=0;
if(!D.CERTEZZA || D.CERTEZZA.provvisorio) $('btnSapere').hidden=true;
$('btnSapere').addEventListener('click',function(){
  metaSapere=metaSapere?0:1; this.setAttribute('aria-pressed',metaSapere?'true':'false'); $('legendaSapere').hidden=!metaSapere;
});
/* «Acqua negli acquedotti» (21 dicembre 2026, js/mura.js): uno schema, detto nella nota. Le due note stanno nello stesso posto: una alla volta */
var metaAcqua=0;
function notaAcqua(anno){ if(!metaAcqua) return; var n=$('notaAcqua');
  var t=anno<537?'L’acqua si vede solo qui, come schema: il canale vero era coperto.':anno<776?'Acquedotti asciutti nel modello. Dopo la guerra alcuni tornarono in funzione, ma non sappiamo quali tratti.':'L’acqua torna su Claudia, Marcia e Vergine, restaurate da papa Adriano I. È uno schema: il canale vero era coperto.';
  if(n.textContent!==t) n.textContent=t; }
RM.moduli.push(notaAcqua);
$('btnAcqua').addEventListener('click',function(){
  metaAcqua=metaAcqua?0:1; this.setAttribute('aria-pressed',metaAcqua?'true':'false'); $('notaAcqua').hidden=!metaAcqua;
  if(metaAcqua&&metaSapere) $('btnSapere').click();
  if(RM.acquaAcquedotti) RM.acquaAcquedotti(!!metaAcqua);
  notaAcqua(anno);
});
$('btnSapere').addEventListener('click',function(){ if(metaSapere&&metaAcqua) $('btnAcqua').click(); });
$('btnNotte').addEventListener('click',function(){
  metaNotte=metaNotte?0:1; this.setAttribute('aria-pressed',metaNotte?'true':'false'); this.textContent=metaNotte?'Giorno':'Notte';
});
/* Dispositivi al tocco: fuori dallo schermo intero la scena non risponde al dito, così la pagina scorre; un tocco la apre a tutto schermo, dove si esplora. */
var tocco=!!(window.matchMedia && window.matchMedia('(hover:none) and (pointer:coarse)').matches);
if(tocco){ document.body.classList.add('tocco'); if(RM.controlli) RM.controlli.enabled=false; }
/* IL PIZZICO SU ROMA (25 dicembre 2026; l'utente: «deve ingrandirmi quella non lo schermo. Ogni volta che ingrandisce lo schermo la pagina crasha»): fuori dallo schermo intero un dito scorre la pagina, due dita avvicinano,
   allontanano e girano la città dov'è. Conta il punto fra le due dita: un dito può stare anche fuori dal riquadro. Lo zoom della pagina è spento sui dispositivi al tocco: css/stile.css (touch-action) e «gesturestart» qui per Safari */
var pizzico=0, pizzicoSi=null;
if(tocco){
  var scenaDue=$('scene'), dueDita=function(e){ var a=e.touches[0], b=e.touches[1]; return {d:Math.max(20,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)),x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}; };
  var giu=function(e){ if(e.pizzicoVisto) return; e.pizzicoVisto=true; var tela=$('scena').querySelector('canvas'), b=document.body.classList; if(!tela || !RM.controlli || e.touches.length!==2 || b.contains('roma-grande') || b.contains('a-piedi') || b.contains('impero-grande')) return;
    var r=tela.getBoundingClientRect(), g=dueDita(e); if(!r.width || g.x<r.left || g.x>r.right || g.y<r.top || g.y>r.bottom) return; if(e.cancelable && e.currentTarget===scenaDue) e.preventDefault();
    if(RM.fermaVolo) RM.fermaVolo(); var o=RM.controlli.object.position.clone().sub(RM.controlli.target), L=o.length(); pizzicoSi={d:g.d,x:g.x,y:g.y,h:r.height,L:L,az:Math.atan2(o.x,o.z),po:Math.acos(Math.max(-1,Math.min(1,o.y/L)))}; pizzico=performance.now(); if(RM.vincoloCamera) RM.vincoloCamera.mano(true); };
  var muove=function(e){ if(e.pizzicoVisto) return; e.pizzicoVisto=true; var p=pizzicoSi, c=RM.controlli; if(!p || e.touches.length!==2) return; if(e.cancelable && e.currentTarget===scenaDue) e.preventDefault(); var g=dueDita(e), L=Math.max(c.minDistance*1.3,Math.min(c.maxDistance,p.L*p.d/g.d)), az=p.az-(g.x-p.x)/p.h*Math.PI, po=Math.max(.12,Math.min(c.maxPolarAngle,p.po-(g.y-p.y)/p.h*Math.PI*.5));
    c.object.position.set(c.target.x+L*Math.sin(po)*Math.sin(az),c.target.y+L*Math.cos(po),c.target.z+L*Math.sin(po)*Math.cos(az)); c.dispatchEvent({type:'start'}); document.body.classList.add('roma-vicina'); };
  scenaDue.addEventListener('touchstart',giu,{passive:false}); scenaDue.addEventListener('touchmove',muove,{passive:false});
  document.addEventListener('touchstart',giu,{passive:true}); document.addEventListener('touchmove',muove,{passive:true});      // un dito può cadere sulla barra del tempo o sulle linguette: lì si ascolta senza fermare lo scorrimento della pagina
  var staccate=function(e){ if(!pizzicoSi || e.touches.length>1) return; pizzicoSi=null; pizzico=performance.now(); };
  window.addEventListener('touchend',staccate); window.addEventListener('touchcancel',staccate);
  ['gesturestart','gesturechange'].forEach(function(n){ document.addEventListener(n,function(e){ e.preventDefault(); },{passive:false}); });
}
RM.toccoApre=function(){ if(pizzicoSi || (pizzico && performance.now()-pizzico<450)) return true; if(tocco && !document.body.classList.contains('roma-grande')){ grande(true); return true; } return false; };
function grande(si){ if(window.RM_SOLO) si=true;      // in roma.html la città è sempre a pagina piena (js/solo-roma.js)
  document.body.classList.toggle('roma-grande',si); $('btnGrande').setAttribute('aria-pressed',si?'true':'false'); $('btnGrande').textContent=si?'✕':'⤢';
  $('btnGrande').setAttribute('aria-label',si?'Esci dallo schermo intero':'Scena a tutto schermo'); $('btnGrande').title=si?'Chiudi':'Tutto schermo';
  if(si){ var tp=document.querySelector('.tempo'); document.body.style.setProperty('--tempo',(tp?tp.offsetHeight:92)+'px'); }      // i comandi stanno sopra la linea del tempo, quanto è alta
  if(tocco && RM.controlli) RM.controlli.enabled=si;
  if(tocco && !si && !schedaDi && RM.vistaInsieme) RM.vistaInsieme();      // sul telefono, chiuso lo schermo intero, la scena non si può più muovere: torna alla vista d'insieme invece di restare ingrandita
  chiudiStrumenti();
  window.dispatchEvent(new Event('resize'));
  setTimeout(scostaScena,0);
}
/* menu degli strumenti: chiuso di norma, perché non copra la scena; dopo una scelta si richiude */
function compatto(){ return window.getComputedStyle($('btnStrumenti')).display!=='none'; }
function chiudiStrumenti(){ $('strumenti').classList.remove('aperto'); $('btnStrumenti').setAttribute('aria-expanded','false'); }
function segnaStrumenti(){ var n=$('vociStrumenti').querySelectorAll('[aria-pressed="true"]').length; $('btnStrumenti').classList.toggle('attivo',n>0); $('btnStrumenti').textContent=n?'Strumenti · '+n:'Strumenti'; }
RM.segnaStrumenti=segnaStrumenti;      // js/regioni.js lo chiama quando uno strumento torna acceso dalla visita
$('btnStrumenti').addEventListener('click',function(){ var a=!$('strumenti').classList.contains('aperto'); $('strumenti').classList.toggle('aperto',a); this.setAttribute('aria-expanded',a?'true':'false'); });
$('vociStrumenti').addEventListener('click',function(){ setTimeout(function(){ segnaStrumenti(); if(compatto()) chiudiStrumenti(); },0); });
(function(){ var s=$('strumenti'); function mis(){ var w=Math.round(s.getBoundingClientRect().width); if(w) document.body.style.setProperty('--str-w',w+'px'); } mis(); if(window.ResizeObserver) new ResizeObserver(mis).observe(s); })();      // la larghezza del menu: a tutto schermo la legenda «Che cosa sappiamo» gli sta a sinistra (css/stile.css)
$('btnPiu').addEventListener('click',function(){ if(RM.zoom) RM.zoom(.62); });
$('btnMeno').addEventListener('click',function(){ if(RM.zoom) RM.zoom(1.6); });
$('btnInsieme').addEventListener('click',function(){ document.body.classList.remove('roma-vicina'); if(schedaDi) chiudiScheda(); else if(RM.vistaInsieme) RM.vistaInsieme(); });
$('btnEsplora').addEventListener('click',function(){ grande(true); });
window.addEventListener('resize',function(){ if(document.body.classList.contains('roma-grande')){ var tp=document.querySelector('.tempo'); if(tp) document.body.style.setProperty('--tempo',tp.offsetHeight+'px'); } setTimeout(scostaScena,0); });
$('btnGrande').addEventListener('click',function(){ grande(!document.body.classList.contains('roma-grande')); });
window.addEventListener('keydown',function(ev){ if(ev.key==='Escape'){ if(schedaDi) chiudiScheda(); else grande(false); } });
[].forEach.call(document.querySelectorAll('.schede button'),function(b){
  b.addEventListener('click',function(){
    $('scene').setAttribute('data-vista',b.getAttribute('data-vista'));
    window.dispatchEvent(new Event('resize'));          // il riquadro appena mostrato va rimisurato, anche dove manca ResizeObserver
    [].forEach.call(document.querySelectorAll('.schede button'),function(o){ o.setAttribute('aria-selected',o===b?'true':'false'); });
    vistaCitta();      // aperta la scheda «Roma»: i moduli rimasti in attesa si applicano adesso
  });
});
window.addEventListener('resize',function(){ vistaCitta(); });      // telefono girato o finestra allargata: le due scene possono tornare insieme
vistaCitta();

/* ---------- ciclo ---------- */
var ultimo=performance.now(), contaGiri=0, riavvolgimento=false;
(function ciclo(ora){
  requestAnimationFrame(ciclo);
  var dt=Math.min(((ora||performance.now())-ultimo)/1000,.25), mosso=false; ultimo=ora||performance.now();
  if(anno!==meta && !(riavvolgimento && RM.preparaAlVelo)){ var p=vel*dt; anno=Math.abs(meta-anno)<=p?meta:anno+Math.sign(meta-anno)*p; mosso=true; }
  if(notte!==metaNotte){ var pn=dt/1.6; notte=Math.abs(metaNotte-notte)<=pn?metaNotte:notte+Math.sign(metaNotte-notte)*pn; if(RM.applicaLuce) RM.applicaLuce(notte); mosso=true; }
  if(sapere!==metaSapere && RM.sapere){ var ps=dt/.5; sapere=Math.abs(metaSapere-sapere)<=ps?metaSapere:sapere+Math.sign(metaSapere-sapere)*ps; RM.sapere.q.value=sapere*sapere*(3-2*sapere); }
  if(RM.inVistaInsieme && (contaGiri=(contaGiri+1)%12)===0){ var via=!RM.inVistaInsieme(); if($('btnInsieme').hidden===via) $('btnInsieme').hidden=!via; }      // il pulsante per tornare alla vista d'insieme c'è solo quando serve
  if(mosso) applica();
  else if(arrivo) avanzaArrivo();      // l'arrivo a pezzi continua (si veda avanzaArrivo)
})();

/* ---------- avvio ---------- */
/* Gli indirizzi delle tappe (chiaveTappa, tappaDaIndirizzo, con i vecchi #tappa-N) stanno in index.html (RM_indirizzi) dal 26 novembre 2026: lì si disegna la carta d'apertura, prima della città.
   Qui MAPPA.mostra trova quella carta già disegnata per la stessa tappa e non la rifà (js/mappa.js, anticipo). */
var daIndirizzo=tappaDaIndirizzo(location.hash);
if(!RM.preparaAlVelo) setTimeout(function(){ if(RM.preparaTutto) RM.preparaTutto(); },2500);      // i programmi della scheda grafica di tutta la città, a pagina ferma (js/base.js, 28 novembre 2026): sul telefono mentre la città sta sotto il velo, così la prima apertura di «Roma» e le scene delle tappe non li compilano tutti insieme
if(daIndirizzo>=0){ vai(daIndirizzo,true); }
else{                                   // apertura dalla fine: la città del 550, poi il riavvolgimento; nella pagina leggera (RM.spenta) si parte subito dal 235
  if(RM.spenta) vai(0,true); else { anno=550; vai(0); riavvolgimento=true; vel=(550-T[0].anno)/4.5; applica(); }      // il riavvolgimento non si consuma dietro il velo dei programmi; una tappa scelta sulla carta ha subito la precedenza
}
avvio=false;
window.addEventListener('hashchange',function(){ var i=tappaDaIndirizzo(location.hash); if(i>=0 && i!==idx) vai(i,true); });      // un indirizzo scritto a mano, o un link interno
/* Prova: ?guarda=<id>&anno=<anno>&dist=<distanza>&da=<n|s|e|o|ne|no|se|so> apre la città a tutto schermo, già puntata su un monumento in un certo anno
   (oppure ?guarda=punto&x=..&z=..). Serve alle catture di controllo fatte con il browser senza finestra; nella pagina normale non fa nulla. */
(function(){
  var cerca=function(k){ var r=new RegExp('[?&]'+k+'=([^&#]+)').exec(location.search); return r?decodeURIComponent(r[1]):null; }, id=cerca('guarda'); if(!id||!RM.volaA) return;
  var mo=(RM.MONUMENTI||[]).filter(function(x){ return x.id===id; })[0], x=mo?mo.x:parseFloat(cerca('x')), z=mo?mo.z:parseFloat(cerca('z')); if(isNaN(x)||isNaN(z)) return;
  var d=parseFloat(cerca('dist'))||40, dir={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0],so:[-.6,.8],se:[.6,.8],no:[-.6,-.8],ne:[.6,-.8]}[cerca('da')||'so']||[-.6,.8], a=parseFloat(cerca('anno'));
  setTimeout(function(){ grande(true); if(!isNaN(a)){ anno=meta=a; applica(true); } var tp=document.querySelector('.tempo'); if(tp) tp.style.display='none';
    RM.renderer.domElement.dispatchEvent(new Event('pointerdown')); window.dispatchEvent(new Event('pointerup'));      // ferma il volo d'apertura: qui la camera va messa subito al suo posto; il «pointerup» (ascoltato su window in js/base.js, come in js/prova-qualita.js) spegne il segnale «dito giù», se no il dondolio non riparte
    var q=RM.h(x,z)+1; RM.controlli.target.set(x,q,z); RM.camera.position.set(x+dir[0]*d*.82,q+d*.56,z+dir[1]*d*.82); RM.controlli.update(); },400);
})();
[].forEach.call(document.querySelectorAll('.menu a'),function(a){ a.addEventListener('click',function(e){ var el=document.getElementById(a.getAttribute('href').slice(1)); if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); } }); });
/* Un bottone che porta dalla scena al racconto della tappa e ritorno (richiesta dell'utente, 23 novembre 2026; dallo stesso giorno anche sul PC; a tutto schermo no).
   24 novembre 2026, l'utente dall'iPhone: il bottone «traballava» e copriva la legenda, il titolo e «L'atto in breve». Causa: stava fisso sulla finestra e la sua quota
   si ricalcolava a ogni scorrimento dalla posizione della linea del tempo (sopra di lei quando era incollata, a 14 punti dal fondo quando si staccava, su e giù attorno alla soglia),
   mentre l'invito dell'atto spostava il contenuto. Ora «Leggi la tappa ↓» è un comando della linea del tempo, accanto a ‹ ▶ ›: si muove con lei, non copre nulla e non fa calcoli.
   Resta fluttuante solo «↑ Torna alla carta e alla città», quando la scena è uscita di sopra (lì la linea del tempo non c'è più): sempre alla stessa quota, acceso e spento
   da un IntersectionObserver, non a ogni scorrimento; sparisce su «Perché cadde» e sul piede. Stili in fondo a css/stile.css (.leggi-tappa, .salta-giu). */
(function(){
  var tit=$('tAtto')||$('tTitolo'), co=document.querySelector('.tempo .comandi'); if(!tit||!co) return;
  var l=document.createElement('button'); l.type='button'; l.className='leggi-tappa'; l.innerHTML='<span class="lt-lungo">Leggi la tappa</span><span class="lt-corto">Leggi</span> <span class="lt-freccia" aria-hidden="true">↓</span>'; co.appendChild(l);
  function scrivi(){ var inter=!!T[idx].intermezzo, fine=eFine(T[idx]); l.querySelector('.lt-lungo').textContent=fine?'Leggi la fine':inter?'Leggi l’intermezzo':'Leggi la tappa'; l.classList.toggle('acceso',inter && !letto(T[idx])); l.setAttribute('aria-label',(fine?'Leggi la fine, «'+T[idx].titolo+'»':inter?'Leggi l’intermezzo':'Leggi il testo della tappa')+', sotto la linea del tempo'); }
  /* Richiamo (24 novembre 2026, l'utente: «quando c'è qualcosa da vedere sotto fai lampeggiante (in maniera professionale non pacchiana) il bottone leggi»): un alone che respira
     e la freccia che scende di poco, finché il testo della tappa non è entrato nello schermo (IntersectionObserver) o finché non si tocca il bottone; riparte alla tappa seguente.
     Non parte se il testo è già sullo schermo, né durante «Riproduci» (la pagina va avanti da sola ogni sei secondi e mezzo: lì chi guarda segue le scene, non deve leggere). */
  /* Prima (fino al 25 novembre 2026) il richiamo si fidava degli scatti di un IntersectionObserver con un margine fisso del 22%: a 1280 e a 812x375 «non sempre» partiva o si fermava,
     perché dopo un cambio di tappa il contenuto si sposta (carta, ritratti, invito dell'atto) e l'osservatore restava convinto di uno stato vecchio; e a 812x375 la linea del tempo
     incollata è alta più del margine. Ora una sola misura (guarda) decide tutto, con la cima vera della linea del tempo: la chiamano lo scorrimento (una volta per fotogramma),
     l'osservatore (per gli spostamenti senza scorrimento), il cambio di tappa (a 0,45 e a 1,3 secondi) e la fine di «Riproduci». Nel primo secondo dopo un cambio di tappa il testo
     visibile spegne il richiamo ma non lo salda: se un ridisegno lo spinge fuori, il richiamo riparte. */
  var visti={}, debito=true, ultimaT=idx, dal=Date.now(), t1=0, t2=0, metaT=0, metaDi=null, raf=0, te=$('tTesto')||tit, tp=document.querySelector('.tempo'), ca=$('cause'), pi=document.querySelector('.piede');
  function richiama(si){ if(l.classList.contains('richiama')!==!!si) l.classList.toggle('richiama',!!si); }
  function misura(){      // dove sta il testo rispetto alla parte libera dello schermo: sopra la linea del tempo, quando è incollata in fondo
    var q=te.getBoundingClientRect(), H=window.innerHeight, giu=H;
    if(tp){ var r=tp.getBoundingClientRect(); if(r.top>q.top && r.top<H && r.bottom>=H-4) giu=r.top; }
    var oltre=(ca && ca.getBoundingClientRect().top<H*.9) || (pi && pi.getBoundingClientRect().top<H);      // su «Perché cadde» e sul piede non si richiama
    return {vede:q.top<giu-24 && q.bottom>40, meta:q.top<H*.5 && q.bottom>H*.15, oltre:oltre};
  }
  function guarda(){ raf=0; var t=T[idx], m=misura(), B=document.body.classList;
    if(m.vede && Date.now()-dal>1200){ debito=false; visti[idx]=1; }      // il testo è entrato nello schermo ed è rimasto lì: il richiamo è finito per questa tappa, e per questa visita
    richiama(debito && !m.vede && !m.oltre && !coda && !B.contains('roma-grande') && !B.contains('impero-grande'));
    /* letto (solo intermezzi): il testo sale fino a metà dello schermo e ci resta due secondi e mezzo (uno sfioramento non conta; sul telefono la pagina scende da sola al testo di un intermezzo, e chi torna subito su non l'ha letto) */
    if(t.intermezzo && !letto(t) && m.meta){ if(metaDi!==t){ clearTimeout(metaT); metaDi=t; metaT=setTimeout(function(){ metaDi=null; if(T[idx]===t && misura().meta) segnaLetto(t); },2500); } }
    else if(metaDi){ clearTimeout(metaT); metaDi=null; }
  }
  function presto(){ if(raf) return; var t=T[idx]; if(!debito && !(t.intermezzo && !letto(t))){ richiama(false); return; } raf=requestAnimationFrame(guarda); }      // niente da fare: nessuna misura
  window.addEventListener('scroll',presto,{passive:true}); window.addEventListener('resize',presto);
  if(window.IntersectionObserver) new IntersectionObserver(presto,{threshold:[0,.02,.25,.5,.75,1]}).observe(te);
  if(window.MutationObserver) new MutationObserver(presto).observe(document.body,{attributes:true,attributeFilter:['class']});      // uscendo dallo schermo intero
  fermati.push(function(){ setTimeout(presto,60); });      // finito «Riproduci»: la tappa dove si è fermato non è stata letta
  l.addEventListener('click',function(){ debito=false; visti[idx]=1; richiama(false); var ridotto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches; tit.scrollIntoView({behavior:ridotto?'auto':'smooth',block:'start'}); });
  ascolto.push(function(i){ scrivi(); if(i===ultimaT) return; ultimaT=i; debito=!visti[i] && !letto(T[i]); dal=Date.now();      /* una tappa già vista in questa visita non richiama più */
    richiama(false); clearTimeout(metaT); metaDi=null;
    clearTimeout(t1); clearTimeout(t2); t1=setTimeout(guarda,450); t2=setTimeout(guarda,1300); });
  quandoLetto.push(scrivi);
  scrivi(); t1=setTimeout(guarda,450); t2=setTimeout(guarda,1300);
})();
(function(){
  var b=document.createElement('button'), sc=$('scene'), ca=$('cause'), pi=document.querySelector('.piede'), sopra=false, fine={}; if(!sc||!window.IntersectionObserver) return;
  b.type='button'; b.className='salta-giu'; b.hidden=true; b.textContent='↑ Torna alla carta e alla città'; document.body.appendChild(b);
  function metti(){ b.hidden=!(sopra && !fine.cause && !fine.piede); }
  new IntersectionObserver(function(v){ var e=v[v.length-1]; sopra=!e.isIntersecting && e.boundingClientRect.bottom<=0; metti(); }).observe(sc);      // la scena è uscita di sopra
  if(ca) new IntersectionObserver(function(v){ fine.cause=v[v.length-1].isIntersecting; metti(); },{rootMargin:'0px 0px -60px 0px'}).observe(ca);
  if(pi) new IntersectionObserver(function(v){ fine.piede=v[v.length-1].isIntersecting; metti(); }).observe(pi);
  b.addEventListener('click',function(){ var ridotto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches; sc.scrollIntoView({behavior:ridotto?'auto':'smooth',block:'start'}); });
})();
/* Intermezzi (24 novembre 2026, l'utente: «fare in modo che quando ci si muove su una voce di intermezzo sia ben chiaro che bisogna leggere sotto perché le mappe sopra non cambiano»).
   Un intermezzo non ha un anno suo: carta e città restano com'erano. Per tutta la sua durata ciascuna delle due scene ha un velo chiaro e, al centro, un avviso
   («Intermezzo · La moneta. La carta e la città restano al 284…») che al tocco porta al testo; a tutto schermo, dove il testo non si vede, prima chiude lo schermo intero.
   La × riduce l'avviso a una pastiglia in alto e toglie il velo, per guardare la scena; alla tappa seguente si rimette. Sul telefono, scegliendo un intermezzo, la pagina
   scende da sola al testo (non durante «Riproduci» né a tutto schermo); sul PC no, per scelta: un salto non chiesto dà fastidio, basta l'avviso. Stili in fondo a css/stile.css. */
(function(){
  var tit=$('tAtto'), rq=[document.querySelector('.riquadro.impero'),document.querySelector('.riquadro.roma')].filter(Boolean), avvisi=[], piccolo=false, ultima=idx, scritto='';
  if(!tit||!rq.length) return;
  function ridotto(){ return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function al(a){ return (/^(8|11)/.test(String(a))?'all’':'al ')+a; }      // «al 284», «all'852»
  var voce=document.createElement('p'); voce.className='sr'; voce.setAttribute('aria-live','polite'); document.body.appendChild(voce);      // per i lettori di schermo, una frase sola
  function aTesto(){
    var B=document.body.classList; if(B.contains('roma-grande')) grande(false); if(B.contains('impero-grande') && MAPPA && MAPPA.grande) MAPPA.grande(false);
    setTimeout(function(){ tit.scrollIntoView({behavior:ridotto()?'auto':'smooth',block:'start'}); try{ tit.setAttribute('tabindex','-1'); tit.focus({preventScroll:true}); }catch(e){} },60);      // anche il fuoco va al testo, per chi usa la tastiera
  }
  rq.forEach(function(r){
    var v=document.createElement('div'), box=document.createElement('div'), carta=document.createElement('div'), leggi=document.createElement('button'), chiudi=document.createElement('button');
    v.className='ia-velo'; v.setAttribute('aria-hidden','true'); v.hidden=true; box.className='ia-avviso'; box.hidden=true; carta.className='ia-carta';
    leggi.type='button'; leggi.className='ia-leggi'; leggi.innerHTML='<span class="ia-occhio"></span><span class="ia-frase"></span><span class="ia-vai"></span>';
    chiudi.type='button'; chiudi.className='ia-chiudi'; chiudi.setAttribute('aria-label','Riduci l’avviso e guarda la scena'); chiudi.title='Riduci'; chiudi.textContent='×';
    carta.appendChild(leggi); carta.appendChild(chiudi); box.appendChild(carta); r.appendChild(v); r.appendChild(box);
    leggi.addEventListener('click',aTesto); chiudi.addEventListener('click',function(){ piccolo=true; scrivi(); leggi.focus(); });
    avvisi.push({v:v,box:box,occhio:leggi.children[0],frase:leggi.children[1],vai:leggi.children[2]});
  });
  function scrivi(){
    var t=T[idx], si=!!t.intermezzo && !letto(t), B=document.body.classList, tutto=B.contains('roma-grande')||B.contains('impero-grande'), k=si?idx+'|'+piccolo+'|'+tutto:'';
    if(k===scritto) return; scritto=k; B.toggle('in-intermezzo',si);
    avvisi.forEach(function(a){
      a.box.hidden=!si; a.v.hidden=!si||piccolo; a.box.classList.toggle('piccolo',piccolo); if(!si) return;
      var fine=eFine(t);
      a.occhio.textContent=nomeInter(t)+' · '+t.titolo;
      a.frase.textContent='La carta e la città restano '+al(t.anno)+'. '+(fine?'Si legge sotto.':'L’intermezzo si legge sotto.');
      a.vai.textContent=tutto?'Esci e leggi ↓':piccolo?'Leggi ↓':fine?'Leggi la fine ↓':'Leggi l’intermezzo ↓';
    });
  }
  ascolto.push(function(i,t){
    var nuova=i!==ultima; ultima=i; if(nuova) piccolo=false; scrivi(); if(!nuova) return;
    voce.textContent=t.intermezzo?nomeInter(t)+': '+t.titolo+'. La carta e la città restano '+al(t.anno)+'; il testo è sotto.':'';
    var B=document.body.classList;
    if(t.intermezzo && !coda && !B.contains('roma-grande') && !B.contains('impero-grande') && window.matchMedia && matchMedia('(max-width:1000px)').matches)
      setTimeout(function(){ var y=tit.getBoundingClientRect().top; if(y>window.innerHeight*.35 || y<0) tit.scrollIntoView({behavior:ridotto()?'auto':'smooth',block:'start'}); },320);      // dopo tornaImpero e il ridisegno della carta
  });
  if(window.MutationObserver) new MutationObserver(scrivi).observe(document.body,{attributes:true,attributeFilter:['class']});      // aperto o chiuso lo schermo intero: cambia la scritta del bottone
  quandoLetto.push(scrivi);      // letto: via avviso e velo
  scrivi();
})();
window.RM_pagina={vai:vai, ferma:ferma, spie:SPIE, quando:function(f){ ascolto.push(f); }, tappa:function(){ return idx; }, annoOra:function(){ return anno; }, anno:function(y){ anno=meta=y; applica(true); }, grande:grande, schedaAperta:function(){ return schedaDi?schedaDi.id:''; }};      // anno(y): porta la scena a un anno qualsiasi senza cambiare tappa (js/confronto.js)
})();

/* il piede a voci che si aprono: un collegamento a #fonti, #come o #licenze (il menu in testa, un indirizzo con l'ancora) apre la voce e ci porta */
(function(){
  function apri(){ var id=location.hash.slice(1), d=id&&document.getElementById(id); if(d && d.tagName==='DETAILS'){ d.open=true; setTimeout(function(){ d.scrollIntoView({block:'start'}); },30); } }
  document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return; var d=document.getElementById(a.getAttribute('href').slice(1)); if(d && d.tagName==='DETAILS') d.open=true; });
  window.addEventListener('hashchange',apri); apri();
})();
/* il numero delle tappe nella testata si conta dai dati: non va più corretto a mano quando se ne aggiunge una (intermezzi compresi, come si è sempre contato) */
(function(){ var n=document.getElementById('numTappe'), T=(window.RM_DATI||{}).TAPPE; if(n&&T) n.textContent=T.length; })();

/* «Da leggere in questa tappa» (23 novembre 2026, l'utente: «quando per ogni tappa ci sono citazioni o aneddoti indicamelo chiaramente così da invogliarmi a leggerle»):
   sotto il testo della tappa, un invito per ogni riquadro che c'è: le voci di allora (con l'autore), la storia fra storia e leggenda, la domanda degli storici.
   Toccato, porta al riquadro e lo fa risaltare per un momento. Gli inviti si scrivono dai dati: nessuna parola nuova sui fatti. */
function daLeggere(t){
  var $=function(id){ return document.getElementById(id); }, nav=$('tDaLeggere'); if(!nav) return; nav.textContent='';      // fuori dalla funzione principale del file: $ va ridefinito
  function breve(s,n){ s=String(s||'').replace(/\s+/g,' ').trim(); var f=s.match(/^[^.?!]*[?]/); if(f && f[0].length<=n+30) return f[0]; var w=s.split(' '), o=''; for(var i=0;i<w.length && (o+' '+w[i]).length<=n;i++) o+=(o?' ':'')+w[i]; return o.length>=s.length?s:o.replace(/[,;:.]$/,'')+'…'; }
  function autore(c){ return String(c||'').split(/[,.]/)[0]; }
  var voci=t.voci||[], inviti=[]; daLeggere.ultima=t;
  if(window.RM_pagina && RM_pagina.haScena && RM_pagina.haScena(t)) inviti.push({scena:true, cl:'scena', segno:'▶', titolo:'Guarda la scena', sotto:'Nella Roma in 3D: parte con un tocco'});      // 18 dicembre 2026 (l'utente, davanti al 274: «Visto che c'è una scena dovresti mettere il reminder della scena anche qui»): vale per ogni tappa con una scena; js/scene-tappe.js arriva dopo e fa ridisegnare
  if(voci.length) inviti.push({id:'tVoce', cl:'voce', segno:'«»', titolo:voci.length>1?voci.length+' voci di allora':'Una voce di allora', sotto:voci.map(function(v){ return autore(v.chi); }).filter(function(x,i,a){ return a.indexOf(x)===i; }).join(' · ')});
  if(t.leggenda) inviti.push({id:'tLeggenda', cl:'leggenda', segno:'✦', titolo:'Fra storia e leggenda', sotto:breve(t.leggenda,70)});
  if(t.storici) inviti.push({id:'tStorici', cl:'storici', segno:'?', titolo:'Gli storici discutono', sotto:breve(t.storici,70)});
  nav.hidden=!inviti.length; if(!inviti.length) return;
  var et=document.createElement('p'); et.className='dl-etichetta'; et.textContent=inviti.length===1&&inviti[0].scena?'In questa tappa':'Letture di questa tappa'; nav.appendChild(et);
  var ul=document.createElement('ul'); nav.appendChild(ul);
  inviti.forEach(function(x){
    var li=document.createElement('li'), b=document.createElement('button'), s=document.createElement('span'), tt=document.createElement('b'), so=document.createElement('span');
    b.type='button'; b.className='dl-invito dl-'+x.cl; s.className='dl-segno'; s.setAttribute('aria-hidden','true'); s.textContent=x.segno; tt.textContent=x.titolo; so.className='dl-sotto'; so.textContent=x.sotto;
    b.appendChild(s); var c=document.createElement('span'); c.className='dl-testi'; c.appendChild(tt); c.appendChild(so); b.appendChild(c); li.appendChild(b); ul.appendChild(li);
    b.addEventListener('click',function(){
      if(x.scena){ var rr=document.querySelector('.riquadro.roma'), sc=$('scene'), bv=document.querySelector('.schede button[data-vista="roma"]'); if(sc && sc.getAttribute('data-vista')!=='roma' && bv) bv.click();
        if(rr) rr.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); if(RM_pagina.chiediScena) RM_pagina.chiediScena(); return; }
      var r=$(x.id); if(!r) return; var basso=matchMedia('(prefers-reduced-motion: reduce)').matches; r.scrollIntoView({behavior:basso?'auto':'smooth',block:'center'});
      r.classList.remove('risalta'); void r.offsetWidth; r.classList.add('risalta'); });
  });
}

/* Un'immagine nel riquadro «Fra storia e leggenda» (24 novembre 2026, pronta per il rilievo delle spoglie dell'arco di Tito nella tappa del 534). Campo della tappa in js/dati.js:
   leggendaImmagine:{src, w, h, alt, did, autore, licenza, pagina}. La figura entra in pagina solo quando l'immagine si è caricata: senza il campo, o se il file manca, non resta nessun buco. */
function figuraLeggenda(t){
  var box=document.getElementById('tLeggenda'), f=t.leggendaImmagine; if(!box) return;
  var vecchia=box.querySelector('.lg-figura'); if(vecchia) box.removeChild(vecchia); if(!f||!f.src) return;
  var fig=document.createElement('figure'), img=new Image(), cap=document.createElement('figcaption');
  fig.className='lg-figura'; fig.hidden=true; img.alt=f.alt||''; img.decoding='async'; if(f.w&&f.h){ img.width=f.w; img.height=f.h; }
  cap.textContent=(f.did?f.did+' ':'');
  if(f.autore||f.licenza){ var cr=document.createElement(f.pagina?'a':'span'); if(f.pagina){ cr.href=f.pagina; cr.target='_blank'; cr.rel='noopener'; } cr.className='lg-credito'; cr.textContent='Foto: '+[f.autore,f.licenza].filter(Boolean).join(', '); cap.appendChild(cr); }
  img.onload=function(){ fig.hidden=false; }; img.onerror=function(){ if(fig.parentNode) fig.parentNode.removeChild(fig); };
  var apri=document.createElement('button'); apri.type='button'; apri.className='lg-apri'; apri.setAttribute('aria-haspopup','dialog'); apri.setAttribute('aria-label','Ingrandisci l’immagine e vedi fonte e licenza'); apri.appendChild(img);
  apri.addEventListener('click',function(){ vistaLeggenda(f,apri); });      // come i ritratti dei protagonisti: un tocco apre la vista grande
  fig.appendChild(apri); fig.appendChild(cap); box.appendChild(fig); img.src=f.src;
}
/* la vista grande dell'immagine: lo stesso <dialog> dei ritratti (classi rit-* di css/ritratti.css, più lg-vista per un'immagine larga); si chiude con la ×, con Esc, toccando fuori e col tasto indietro */
var lgVista=null, lgDa=null, lgStoria=false;
function vistaLeggenda(f,da){
  if(!lgVista){
    lgVista=document.createElement('dialog'); lgVista.className='rit-vista lg-vista'; lgVista.setAttribute('aria-label','Immagine ingrandita');
    lgVista.innerHTML='<button type="button" class="rit-chiudi" aria-label="Chiudi">✕</button><figure><div class="rit-grande"><img alt=""></div><figcaption><p class="rit-cosa"></p><p class="rit-credito"></p><p class="rit-link"></p></figcaption></figure>';
    document.body.appendChild(lgVista);
    lgVista.querySelector('.rit-chiudi').addEventListener('click',function(){ chiudiLg(); });
    lgVista.addEventListener('click',function(e){ if(e.target===lgVista) chiudiLg(); });
    lgVista.addEventListener('cancel',function(e){ e.preventDefault(); chiudiLg(); });
    lgVista.addEventListener('keydown',function(e){ e.stopPropagation(); if(e.key==='Escape'){ e.preventDefault(); chiudiLg(); } });      // le frecce non cambiano tappa mentre la vista è aperta
    window.addEventListener('popstate',function(){ if(lgStoria){ lgStoria=false; if(lgVista.open) chiudiLg(true); } });
  }
  if(typeof lgVista.showModal!=='function'){ if(f.pagina) window.open(f.pagina,'_blank','noopener'); return; }
  lgDa=da; var im=lgVista.querySelector('img'); im.src=f.src; im.alt=f.alt||''; if(f.w&&f.h){ im.width=f.w; im.height=f.h; }
  lgVista.querySelector('.rit-cosa').textContent=f.did||'';
  lgVista.querySelector('.rit-credito').textContent='Foto: '+[f.autore,f.licenza].filter(Boolean).join(', ');
  var l=lgVista.querySelector('.rit-link'); l.textContent=''; if(f.pagina){ var a=document.createElement('a'); a.href=f.pagina; a.target='_blank'; a.rel='noopener'; a.textContent='Il file su Wikimedia Commons'; l.appendChild(a); }
  lgVista.showModal(); lgVista.querySelector('.rit-chiudi').focus();
  try{ history.pushState({ritratto:1},''); lgStoria=true; }catch(e){}
}
function chiudiLg(daStoria){
  if(!lgVista || !lgVista.open) return; lgVista.close();
  if(!daStoria && lgStoria){ lgStoria=false; try{ if(history.state && history.state.ritratto) history.back(); }catch(e){} }
  if(lgDa && document.contains(lgDa)) lgDa.focus(); lgDa=null;
}

/* «A Roma, in quest'anno» (23 novembre 2026): sul telefono la città non si apre da sola, e chi legge non sa che c'è qualcosa da vedere. Sotto il testo della tappa, se nell'anno
   della tappa c'è un evento di Roma (EVENTI in js/dati.js), una riga con la sua didascalia accorciata e il bottone «Guarda la città»: apre la scheda «Roma», porta su la scena
   e la fa volare sul luogo (RM.regiaTappa in js/scene-tappe.js). Sul PC le due scene stanno insieme e la regia parte da sola: la riga lì non si mostra (css/stile.css). */
function inCitta(t){
  var box=document.getElementById('tCitta'); if(!box) return; box.textContent='';
  var ev=null; if(!t.intermezzo) ((window.RM_DATI||{}).EVENTI||[]).forEach(function(e){ if(!ev && Math.floor(e.da)===t.anno && e.testo) ev=e; });
  box.hidden=!ev; if(!ev) return;
  var s=String(ev.testo).replace(/\s+/g,' ').trim(), k=s.indexOf(' · '); if(k>=0 && k<40) s=s.slice(k+3);      // via la data in testa («Luglio 472 · …»): l'anno c'è già
  var fr=s.match(/[^.!?]+[.!?]+(\s|$)/g)||[s], o1='';      // le frasi intere che stanno in 130 caratteri (almeno la prima)
  for(var j=0;j<fr.length && (!o1 || (o1+fr[j]).trim().length<=130);j++) o1+=fr[j]; s=o1.trim();
  if(s.length>130){ var w=s.split(' '), o=''; for(var i=0;i<w.length && (o+' '+w[i]).length<=125;i++) o+=(o?' ':'')+w[i]; s=o.replace(/[,;:.]$/,'')+'…'; }
  var b=document.createElement('button'), ic=document.createElement('span'), tx=document.createElement('span'), tt=document.createElement('b'), so=document.createElement('span'), va=document.createElement('span');
  b.type='button'; b.className='ic-bottone'; ic.className='ic-segno'; ic.setAttribute('aria-hidden','true');
  ic.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 20h18M5 20V11l7-5 7 5v9M9 20v-5h6v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  tx.className='ic-testi'; tt.textContent='A Roma, in quest\'anno'; so.className='ic-sotto'; so.textContent=s; va.className='ic-vai'; va.textContent='Guarda la città →';
  tx.appendChild(tt); tx.appendChild(so); tx.appendChild(va); b.appendChild(ic); b.appendChild(tx); box.appendChild(b);
  b.addEventListener('click',function(){
    var sc=document.getElementById('scene'), br=document.querySelector('.schede button[data-vista="roma"]');
    if(sc && sc.getAttribute('data-vista')!=='roma' && br) br.click();
    var rq=document.querySelector('.riquadro.roma'), basso=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(rq) rq.scrollIntoView({behavior:basso?'auto':'smooth',block:'start'});
    setTimeout(function(){ if(RM.regiaTappa) RM.regiaTappa(t); },60);      // dopo il ridimensionamento della scena appena mostrata
  });
}

/* La linea del tempo all'apertura (23 novembre 2026, l'utente: «È brutto che parta così il Riproduci all'inizio. Io lo terrei nascosto finché non scendi»): finché la pagina è in cima
   (meno di 40 punti di scorrimento) la linea del tempo incollata in fondo e il bottone «Leggi la tappa» non si vedono; al primo scorrimento la linea entra dal basso.
   Non vale a tutto schermo, dove la linea del tempo è sempre lì, né se la linea sta già al suo posto nella pagina (finestra molto alta). */
(function(){
  var tp=document.querySelector('.tempo'), raf=0; if(!tp) return;
  function aggiorna(){ raf=0; var B=document.body.classList, H=window.innerHeight;
    var cima=(window.scrollY||document.documentElement.scrollTop||0)<40 && !B.contains('roma-grande') && !B.contains('impero-grande') && tp.parentNode.getBoundingClientRect().bottom>H+tp.offsetHeight;      // si nasconde solo se è davvero incollata sopra il contenuto (il suo posto nella pagina è più in basso)
    var prima=B.contains('tempo-attesa'); B.toggle('tempo-attesa',cima); if(prima!==cima) window.dispatchEvent(new Event('scroll-tempo')); }
  function presto(){ if(!raf) raf=requestAnimationFrame(aggiorna); }
  window.addEventListener('scroll',presto,{passive:true}); window.addEventListener('resize',presto); aggiorna(); setTimeout(aggiorna,400);
})();

/* Le due pastiglie dell'apertura («L'Impero», «Roma»): portano alle scene; dove le scene stanno a schede (telefono) aprono quella toccata. */
(function(){
  [].forEach.call(document.querySelectorAll('.ds-voce'),function(a){
    a.addEventListener('click',function(e){
      var v=a.getAttribute('data-vista'), b=document.querySelector('.schede button[data-vista="'+v+'"]'), sc=document.getElementById('scene');
      if(b && getComputedStyle(b.parentNode).display!=='none' && sc && sc.getAttribute('data-vista')!==v) b.click();
      if(!sc) return; e.preventDefault();
      var basso=matchMedia('(prefers-reduced-motion: reduce)').matches; sc.scrollIntoView({behavior:basso?'auto':'smooth',block:'start'});
    });
  });
})();
