/* Infografiche animate (23 novembre 2026; l'utente: «per le infografiche animate inizia dalla 1 e segui fino alla 6»; proposta in src/proposte/infografiche-animate.md).
   Rifatte lo stesso giorno («alza nettamente la qualità... voglio che dici WOW»): ognuna è una breve regia a fasi, non più una sola linea che avanza.
   Si apre da un bottone nelle tappe a cui appartiene, in una finestra (<dialog>): copertina, apertura d'effetto, soste sugli eventi con note accanto ai punti,
   numeri che contano verso il valore, un finale che riassume. Pausa, momento precedente e successivo, cursore, rivedi, chiudi (anche con Esc).
   Il disegno si fa in pixel veri: il viewBox è grande quanto il riquadro, così le scritte non rimpiccioliscono sul telefono; sotto i 600 punti e sui telefoni coricati
   l'impaginazione cambia (verticale o con la colonna di testo a destra). Con «Riduci movimento» il grafico è già completo e le frasi stanno in elenco; ?moto=1 forza l'animazione, ?fermo=1 la versione ferma.
   I dati vengono da js/dati.js (CURVE, TAPPE, CAMBI) e dalla carta (RM_mappa, RM_MAPPA, RM_TOPO): nessun numero nuovo. Le etichette brevi delle note (terzo elemento dei momenti)
   riassumono la frase accanto, senza aggiungere fatti.
   Lo stesso giorno se ne aggiungono tre: «Ponte Milvio» (tappa del 312), «Il Pantheon nel tempo» (609) e «La Curia nel tempo» (630); le ultime due prendono i loro fotogrammi
   dalla città in 3D della pagina (scatta e fotogrammi, più sotto), che torna poi com'era. */
(function(){
'use strict';
var D=window.RM_DATI||{}, NS='http://www.w3.org/2000/svg', XL='http://www.w3.org/1999/xlink';
var MOTO=/[?&]moto=1/.test(location.search);
var POCO=/[?&]fermo=1/.test(location.search) || !MOTO && !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches);      // ?fermo=1: la versione ferma, per le prove

/* ---------- piccoli aiuti ---------- */
function el(t,a,p){ var e=document.createElementNS(NS,t); if(a) for(var k in a) e.setAttribute(k,a[k]); if(p) p.appendChild(e); return e; }
function tx(p,x,y,c,s,an){ var t=el('text',{x:r1(x),y:r1(y),'class':c},p); if(an) t.setAttribute('text-anchor',an); if(s!=null) t.textContent=s; return t; }
function h(t,c,s,p){ var e=document.createElement(t); if(c) e.className=c; if(s!=null) e.textContent=s; if(p) p.appendChild(e); return e; }
function r1(v){ return Math.round(v*10)/10; }
function num(n){ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
function virgola(v){ return v<10&&Math.round(v)!==v?v.toFixed(1).replace('.',','):String(Math.round(v)); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function fase(t,a,b){ return b<=a?(t>=b?1:0):clamp((t-a)/(b-a),0,1); }
function lerp(a,b,k){ return a+(b-a)*k; }
var E={ io:function(k){ return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; }, out:function(k){ return 1-Math.pow(1-k,3); },
  back:function(k){ var c=1.70158; return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2); } };
function valore(P,a){ if(a<=P[0][0]) return P[0][1]; for(var i=1;i<P.length;i++) if(a<=P[i][0]){ var f=(a-P[i-1][0])/(P[i][0]-P[i-1][0]||1); return P[i-1][1]+(P[i][1]-P[i-1][1])*f; } return P[P.length-1][1]; }
function caso(s){ return function(){ s=s+0x6D2B79F5|0; var t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function xy(p){ return r1(p[0])+','+r1(p[1]); }
/* scritture solo quando cambia qualcosa: a ogni fotogramma si toccano pochi attributi */
function cls(e,c,on){ on=!!on; if(e.classList.contains(c)!==on) e.classList.toggle(c,on); if(e._ombra) cls(e._ombra,c,on); }      // _ombra: il pezzo dello stesso quadro che sta su un altro strato (tela o carta ferma)
function fissa(e,k,v){ if(e['_'+k]!==v){ e['_'+k]=v; e.setAttribute(k,v); } }
function scrivi(e,s){ if(e._s!==s){ e._s=s; e.textContent=s; } }
/* Larghezza di una scritta. Sull'iPhone (WebKit) getComputedTextLength non basta per le scritte con letter-spacing o text-transform:
   per quelle si misura anche col canvas (maiuscole vere, spaziatura aggiunta a mano) e si tiene la misura più larga. */
var MISURA=null;
function largo(t){ var w; try{ w=t.getComputedTextLength(); }catch(e){ w=(t.textContent||'').length*7; }
  try{ var cs=getComputedStyle(t), up=cs.textTransform==='uppercase', ls=parseFloat(cs.letterSpacing)||0;
    if(up||ls>0){ var s=t.textContent||''; MISURA=MISURA||document.createElement('canvas').getContext('2d'); MISURA.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
      w=Math.max(w,MISURA.measureText(up?s.toUpperCase():s).width+ls*s.length); } }catch(e){}
  return w; }
/* testo a capo dentro maxW (tspan); restituisce il numero di righe */
function avvolgi(t,s,maxW,lh){
  var x=t.getAttribute('x')||0, parole=String(s).split(' '), riga=[], ts=el('tspan',{x:x},t), n=1;
  parole.forEach(function(p){ riga.push(p); ts.textContent=riga.join(' ');
    if(riga.length>1 && largo(ts)>maxW){ riga.pop(); ts.textContent=riga.join(' '); riga=[p]; ts=el('tspan',{x:x,dy:lh},t); ts.textContent=p; n++; } });
  return n;
}
/* La regola comune delle scritte (25 novembre 2026; l'utente: «a seconda delle risoluzioni dei vari cell si eviti qualsiasi "overflow" delle scritte nelle infografiche
   animate»). Una scritta si adatta al posto che ha, in quest'ordine: si misura il testo vero (largo, che tiene conto della spaziatura dell'iPhone); se non ci sta va a capo dentro
   la sua colonna (al più o.righe righe); solo come ultima scelta si rimpicciolisce, mezzo punto alla volta, mai sotto MINIMO punti sullo schermo. Nessuna parola si toglie.
   adatta(t,testo,larghezza,{lh,righe,min}) restituisce il numero di righe; la distanza fra le righe segue il corpo. */
var MINIMO=11, TEL=false;      // TEL: la finestra è su un telefono (in piedi o coricato); lo decide costruisci
function corpo(t){ var v=parseFloat(t.style.fontSize); if(!v){ try{ v=parseFloat(getComputedStyle(t).fontSize); }catch(e){} } return v||12; }
function stringi(t,maxW){ var fs=corpo(t); while(largo(t)>maxW&&fs>11){ fs-=.5; t.style.fontSize=fs+'px'; } }      // una riga sola che non esce dalla sua colonna (telefono coricato)
function adatta(t,s,maxW,o){ o=o||{}; var fs=corpo(t), lh0=o.lh||fs*1.25, k=lh0/fs, mn=Math.max(MINIMO,o.min||(TEL?12:MINIMO)), righe=o.righe||99, n;
  for(;;){ t.textContent=''; n=avvolgi(t,s,maxW,r1(fs*k)); var troppo=n>righe; if(!troppo){ var w=0; [].forEach.call(t.childNodes,function(c){ w=Math.max(w,largo(c)); }); troppo=w>maxW+.5; }
    if(!troppo||fs<=mn) break; fs=Math.max(mn,fs-.5); t.style.fontSize=fs+'px'; }
  t._adatta=mn; if(n>righe&&righe===1){ t.textContent=s; n=1; }      // chi vuole una riga sola non riceve due righe che finirebbero sulla scritta sotto
  t._lh=fs*k; return n; }
/* I corpi minimi (25 novembre 2026, l'utente: «sul cell» le infografiche devono «leggersi bene»): ogni scritta sotto 11 punti sale a 11, e sui telefoni (classe ig-tel della
   finestra) ogni scritta sotto 12 sale a 12. Le regole si ricavano una volta da css/infografiche.css e valgono PRIMA del disegno: chi misura le scritte (largo, adatta, avvolgi)
   le misura già col corpo giusto e impagina di conseguenza. I corpi scritti nel codice (style.fontSize) si alzano dopo il disegno, in alzaCorpi. */
var MIN_TEL=12;
function regoleMinime(){
  if(regoleMinime.fatto) return; regoleMinime.fatto=1; var testo='';
  function giro(regole,media){ [].forEach.call(regole,function(r){ if(r.cssRules&&r.media){ giro(r.cssRules,r.media.mediaText); return; }
    if(!r.selectorText||!r.style||r.selectorText.indexOf('ig-')<0) return; var v=/^([\d.]+)px$/.exec(r.style.fontSize||''); if(!v) return; var px=+v[1];
    [[MINIMO,'.ig-finestra *'],[MIN_TEL,'.ig-tel *']].forEach(function(m){ if(px>=m[0]) return;
      var sel=r.selectorText.split(',').map(function(s){ s=s.trim(); return /::/.test(s)?'':s+':is('+m[1]+')'; }).filter(Boolean).join(','); if(!sel) return;
      var regola=sel+'{font-size:'+m[0]+'px}'; testo+=media?'@media '+media+'{'+regola+'}\n':regola+'\n'; }); }); }
  [].forEach.call(document.styleSheets,function(s){ if(!/infografiche\.css/.test(s.href||'')) return; try{ giro(s.cssRules,null); }catch(e){} });
  var st=document.createElement('style'); st.id='ig-corpi-minimi'; st.textContent=testo; document.head.appendChild(st); }
function alzaCorpi(p,tel){ var mn=tel?MIN_TEL:MINIMO; [].forEach.call(p.querySelectorAll('text,tspan'),function(t){ var v=parseFloat(t.style.fontSize); if(t._adatta&&v>=t._adatta) return; if(v&&v<mn) t.style.fontSize=mn+'px'; }); }      // le scritte già adattate (adatta) restano col corpo scelto, mai sotto 11
/* Scritte libere: ogni scritta dell'elenco si sposta di poco (al più 30 punti, provando prima i posti più vicini) finché non tocca più le linee, i punti e le altre scritte
   indicate e resta dentro il riquadro b=[x,y,w,h] (in punti del disegno). Si sposta con un transform sulla scritta stessa, così chi la riscrive (scrivi) non la rimette dov'era.
   Le linee si campionano una volta sola. Restituisce il numero di scritte che non hanno trovato un posto libero (restano nel posto meno affollato). */
function liberaScritte(svg,scritte,ostacoli,b,o){
  o=o||{}; var R0=svg.getBoundingClientRect(), pts=[], rett=[];
  function loc(r){ return [r.left-R0.left,r.top-R0.top,r.right-R0.left,r.bottom-R0.top]; }
  ostacoli.forEach(function(e){ if(!e||!e.getBoundingClientRect) return; var tag=e.tagName.toLowerCase();
    if(tag==='text'||tag==='g'||tag==='rect'&&!o.rettiComeLinee){ var r=e.getBoundingClientRect(); if(r.width||r.height) rett.push(loc(r)); return; }
    if(tag==='circle'){ var c=e.getBoundingClientRect(); if(c.width) rett.push(loc(c)); return; }
    var M=e.getScreenCTM&&e.getScreenCTM(); if(!M||!e.getTotalLength) return; var L=0; try{ L=e.getTotalLength(); }catch(er){ return; } var n=Math.min(400,Math.max(2,Math.ceil(L*M.a/3)));
    for(var i=0;i<=n;i++){ var q=e.getPointAtLength(L*i/n); pts.push([M.a*q.x+M.c*q.y+M.e-R0.left, M.b*q.x+M.d*q.y+M.f-R0.top]); } });
  var PROVE=[[0,0],[0,-8],[0,8],[8,0],[-8,0],[0,-15],[0,15],[14,-8],[-14,-8],[14,8],[-14,8],[22,0],[-22,0],[0,-22],[0,22],[20,-16],[-20,-16],[20,16],[-20,16],[30,0],[-30,0],[0,-30],[0,30],[28,-24],[-28,-24],[28,24],[-28,24],[42,0],[-42,0],[0,-40],[0,40]], persi=0;
  scritte.forEach(function(t){ if(!t||!t.getBoundingClientRect) return; t.removeAttribute('transform'); var r=loc(t.getBoundingClientRect()); if(r[2]-r[0]<=0) return;
    var k=(t.getScreenCTM()||{a:1}).a||1, h=r[3]-r[1], ink=[r[0]+1,r[1]+h*.15,r[2]-1,r[3]-h*.2], best=null;
    PROVE.forEach(function(d){ if(best&&best.m===0) return; var a=[ink[0]+d[0],ink[1]+d[1],ink[2]+d[0],ink[3]+d[1]], m=0;
      if(b) m+=1000*(Math.max(0,b[0]+3-a[0])+Math.max(0,a[2]-(b[0]+b[2]-3))+Math.max(0,b[1]+3-a[1])+Math.max(0,a[3]-(b[1]+b[3]-3)));
      pts.forEach(function(p){ if(p[0]>a[0]-1&&p[0]<a[2]+1&&p[1]>a[1]-1&&p[1]<a[3]+1) m+=1; });
      rett.forEach(function(q){ var ox=Math.min(a[2],q[2])-Math.max(a[0],q[0]), oy=Math.min(a[3],q[3])-Math.max(a[1],q[1]); if(ox>0&&oy>0) m+=1+Math.min(ox,oy); });
      m+=Math.hypot(d[0],d[1])*.01; if(!best||m<best.m) best={m:m,d:d}; });
    if(best.m>=1) persi++;
    if(best.d[0]||best.d[1]) t.setAttribute('transform','translate('+r1(best.d[0]/k)+','+r1(best.d[1]/k)+')');
    if(!o.soli) rett.push([ink[0]+best.d[0],ink[1]+best.d[1],ink[2]+best.d[0],ink[3]+best.d[1]]); });      // la scritta sistemata diventa un ostacolo per le seguenti (non con o.soli: scritte che non si vedono mai insieme)
  return persi; }
/* i nomi delle città sulle finestre della carta (luogo) non toccano i punti delle altre città, le rotte, i segni né gli altri nomi, e restano nella cornice: vale per tutte le
   infografiche con la carta (25 novembre 2026: a 360 punti «Torino» toccava «Brescia», «Pirenei» «Cerdagna»). Si fa una volta, dopo il disegno */
function liberaLuoghi(svg){ var vb=(svg.getAttribute('viewBox')||'0 0 0 0').split(' ').map(Number), conti=[];
  [].forEach.call(svg.querySelectorAll('.ig-v-luogo'),function(l){ var c=l.closest('.ig-fin')||l.parentNode; if(conti.indexOf(c)<0) conti.push(c); });      // le finestre della carta e gli altri gruppi di città (ponte Milvio)
  conti.forEach(function(f){ var cor=f.querySelector('.ig-m-cornice'), b=[4,4,vb[2]-8,vb[3]-8]; try{ var q=cor&&cor.getBBox(); if(q) b=[q.x,q.y,q.width,q.height]; }catch(e){}
  var nomi=[].slice.call(f.querySelectorAll('.ig-v-luogo text')).concat([].slice.call(f.querySelectorAll('text.ig-ad-mare,text.ig-ad-zona-t,text.ig-ad-fiume'))); if(!nomi.length) return;      // prima le città, poi mari, fiumi e zone, che le scansano
  liberaScritte(svg,nomi,[].slice.call(f.querySelectorAll('.ig-v-punto,.ig-rt-l,.ig-sg,.ig-v-freccia,.ig-v-anello,.ig-m-tratto')),b); }); }
/* gli anni di un asse che si toccherebbero (asse stretto, telefono): resta il primo e l'ultimo, gli altri solo se c'è posto (sono date anche altrove nel disegno) */
function diradaAsse(ts){ var bb=ts.map(function(t){ try{ var b=t.getBBox(); return [b.x-4,b.x+b.width+4]; }catch(e){ return null; } }), tenuti=[0,ts.length-1];
  for(var i=1;i<ts.length-1;i++){ var ok=bb[i]&&tenuti.every(function(j){ return !bb[j]||bb[i][1]<=bb[j][0]||bb[i][0]>=bb[j][1]; }); if(ok) tenuti.push(i); else ts[i].remove(); } }
/* la larghezza di una colonna di nomi: la più larga delle scritte vere, fra un minimo e un massimo (mai una larghezza fissa in pixel) */
function colonna(scritte,min,max){ var w=min||0; scritte.forEach(function(t){ w=Math.max(w,largo(t)); }); return Math.min(max||1e9,Math.ceil(w)); }
/* Il tempo della regia: l'anno corre fra le soste con un'accelerazione morbida e si ferma su ogni evento (fermate: [{anno, sosta}]) */
function Tempo(a0,fermate,o){
  var t=o.inizio, cur=a0, seg=[], arrivi=[];
  fermate.forEach(function(f){ if(f.anno>cur){ var d=Math.max(o.min,(f.anno-cur)*o.vel); seg.push([t,t+d,cur,f.anno]); t+=d; cur=f.anno; } arrivi.push(t); t+=f.sosta||0; });
  return {fine:t, arrivi:arrivi, anno:function(tt){ if(!seg.length||tt<=seg[0][0]) return a0;
    for(var i=0;i<seg.length;i++){ var s=seg[i]; if(tt<s[0]) return s[2]; if(tt<=s[1]) return lerp(s[2],s[3],E.io((tt-s[0])/(s[1]-s[0]))); } return cur; }};
}
/* assi alla maniera dei giornali: le cifre stanno sopra le righe della griglia, a sinistra, senza margine */
function grafico(p,b,o){
  var g=el('g',{'class':'ig-assi'},p), et=el('g',{'class':'ig-assi ig-etichette'}), L=b[0], T=b[1]+(o.sopra||0), R=b[0]+b[2], B=b[1]+b[3]-20;
  var x=function(a){ return L+(a-o.x0)/(o.x1-o.x0)*(R-L); }, y=function(v){ return B-(v-o.y0)/(o.y1-o.y0)*(B-T); };
  o.ty.forEach(function(v){ el('line',{x1:L,x2:R,y1:r1(y(v)),y2:r1(y(v)),'class':v===o.y0?'ig-base':'ig-griglia'},g); var s=o.fy(v); if(s) tx(et,L,y(v)-5,'ig-asse',s); });
  o.tx.forEach(function(a,i){ var an=i===0?'start':i===o.tx.length-1?'end':'middle'; tx(et,x(a),B+15,'ig-asse ig-asse-x',String(a),an); el('line',{x1:r1(x(a)),x2:r1(x(a)),y1:B,y2:B+4,'class':'ig-base'},g); });
  /* le cifre vanno sopra i dati: chi disegna chiama sopra() quando ha finito */
  return {g:g,x:x,y:y,L:L,T:T,R:R,B:B,sopra:function(){ p.appendChild(et); },vis:function(on){ cls(g,'vis',on); cls(et,'vis',on); }};
}
/* Nota accanto a un punto, con la sua linea guida. Si prova in più posti (prima a destra, dove la curva non è ancora disegnata) e si sceglie quello che copre
   meno la parte di linea già tracciata (o.linea, in pixel) e resta dentro il riquadro. */
function nota(p,o){
  var g=el('g',{'class':'ig-nota'+(o.classe?' '+o.classe:'')},p), ln=el('path',{'class':'ig-nota-linea'},g), bx=el('g',{'class':'ig-nota-box'},g);
  var fondo=el('rect',{rx:5,'class':'ig-nota-fondo'},bx), ta=tx(bx,10,18,'ig-nota-anno',String(o.anno)), tt=el('text',{x:10,y:35,'class':'ig-nota-testo'},bx);
  var b=o.box, maxW=Math.max(110,Math.min(o.maxW||220,b[2]-b[0]-24)), n=avvolgi(tt,o.testo,maxW-20,16);
  var wt=0; [].forEach.call(tt.childNodes,function(s){ wt=Math.max(wt,largo(s)); });
  var bw=Math.ceil(Math.max(largo(ta),wt)+20), bh=26+n*16, d=o.dist||16, pts=[];
  (o.linea||[]).forEach(function(q,i,L){ if(!i||L[i-1][0]>o.x+1) return; var a=L[i-1], e=q[0]>o.x?[o.x,a[1]+(q[1]-a[1])*(o.x-a[0])/((q[0]-a[0])||1)]:q, l=Math.hypot(e[0]-a[0],e[1]-a[1]), m=Math.max(1,Math.ceil(l/5));
    for(var k=0;k<=m;k++) pts.push([lerp(a[0],e[0],k/m),lerp(a[1],e[1],k/m)]); });
  var cand=[[o.x+d,o.y-bh/2],[o.x+d,o.y-bh-6],[o.x+d,o.y+6],[o.x-bw/2,o.y+18],[o.x-bw/2,o.y-bh-18],[o.x-d-bw,o.y+8],[o.x-d-bw,o.y-bh-8]], best=null;
  cand.forEach(function(c,i){ var X=clamp(c[0],b[0],b[2]-bw), Y=clamp(c[1],b[1],b[3]-bh), sc=i*0.4+(Math.abs(X-c[0])+Math.abs(Y-c[1]))/6;
    pts.forEach(function(q){ if(q[0]>X-5&&q[0]<X+bw+5&&q[1]>Y-5&&q[1]<Y+bh+5) sc+=4; });
    if(o.x>X-8&&o.x<X+bw+8&&o.y>Y-8&&o.y<Y+bh+8) sc+=500;
    if(!best||sc<best.s) best={s:sc,X:X,Y:Y}; });
  if(best.s>=4 && !o.stretta){ var spazio=Math.max(b[2]-o.x-d,o.x-d-b[0])-4; if(spazio>=96 && spazio<bw){ g.remove(); var o2={}; for(var kk in o) o2[kk]=o[kk]; o2.stretta=true; o2.maxW=spazio; return nota(p,o2); } }      // nei grafici stretti si riprova andando più a capo
  var X=best.X, Y=best.Y;
  fondo.setAttribute('width',bw); fondo.setAttribute('height',bh); el('rect',{x:0,y:0,width:3,height:bh,rx:1.5,'class':'ig-nota-filo'},bx);
  bx.setAttribute('transform','translate('+r1(X)+','+r1(Y)+')');
  var ax=clamp(o.x,X,X+bw), ay=clamp(o.y,Y,Y+bh); if(ax>X&&ax<X+bw&&ay>Y&&ay<Y+bh) ay=Y;
  ln.setAttribute('d','M'+r1(o.x)+' '+r1(o.y)+' L'+r1(ax)+' '+r1(ay));
  return g;
}
function dentro(p,poly){ var c=false; for(var i=0,j=poly.length-1;i<poly.length;j=i++){ var a=poly[i], b=poly[j]; if((a[1]>p[1])!==(b[1]>p[1]) && p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; }
function distSeg(p,a,b){ var dx=b[0]-a[0], dy=b[1]-a[1], l=dx*dx+dy*dy, k=l?clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l,0,1):0, x=a[0]+k*dx-p[0], y=a[1]+k*dy-p[1]; return Math.sqrt(x*x+y*y); }
/* punti sparsi dentro un poligono, lontani fra loro e dal fiume (ordine di uscita: casuale, ma sempre lo stesso) */
function semina(poly,fiume,n,seme){
  var R=caso(seme), mn=[1e9,1e9], mx=[-1e9,-1e9], A=0, pts=[];
  poly.forEach(function(p,i){ var q=poly[(i+1)%poly.length]; mn[0]=Math.min(mn[0],p[0]); mn[1]=Math.min(mn[1],p[1]); mx[0]=Math.max(mx[0],p[0]); mx[1]=Math.max(mx[1],p[1]); A+=p[0]*q[1]-q[0]*p[1]; });
  var d=Math.sqrt(Math.abs(A)/2/n)*0.98, dUsato=d;
  for(var giro=0; giro<14 && pts.length<n; giro++){
    for(var k=0; k<3000 && pts.length<n; k++){
      var p=[lerp(mn[0],mx[0],R()),lerp(mn[1],mx[1],R())], ok=dentro(p,poly), j;
      for(j=0; ok && j<pts.length; j++){ var dx=pts[j][0]-p[0], dy=pts[j][1]-p[1]; if(dx*dx+dy*dy<d*d) ok=false; }
      for(j=1; ok && j<fiume.length; j++) if(distSeg(p,fiume[j-1],fiume[j])<d*0.5) ok=false;
      if(ok){ pts.push(p); dUsato=d; }
    }
    d*=0.93;
  }
  return {p:pts,d:dUsato};
}
/* treemap «squarified»: assegna a ogni voce (campo v) un rettangolo r=[x,y,w,h] */
function squarify(voci,x,y,w,hh){
  var tot=0; voci.forEach(function(v){ tot+=v.v; }); if(!tot||w<=0||hh<=0) return;
  var k=w*hh/tot, lista=voci.map(function(v){ return {v:v,a:v.v*k}; });
  function peggio(r,c){ var s=0,mx=0,mn=Infinity; r.forEach(function(q){ s+=q.a; mx=Math.max(mx,q.a); mn=Math.min(mn,q.a); }); return Math.max(c*c*mx/(s*s),(s*s)/(c*c*mn)); }
  while(lista.length){
    var c=Math.min(w,hh), riga=[], pg=Infinity, i=0;
    while(i<lista.length){ var prova=riga.concat([lista[i]]), q=peggio(prova,c); if(riga.length && q>pg) break; riga=prova; pg=q; i++; }
    var s=0; riga.forEach(function(q){ s+=q.a; }); var sp=s/c, o=0;
    riga.forEach(function(q){ var l=q.a/sp; q.v.r=w>=hh?[x,y+o,sp,l]:[x+o,y,l,sp]; o+=l; });
    if(w>=hh){ x+=sp; w-=sp; } else { y+=sp; hh-=sp; }
    lista=lista.slice(riga.length);
  }
}

/* ======================================================================
   1. Roma si svuota
   La città di punti: ogni punto pieno vale 10.000 abitanti secondo la linea centrale delle stime (CURVE.popolazione), i cerchi vuoti arrivano fino alla stima più alta
   (la «banda»). I punti stanno dentro il tracciato delle mura di Aureliano del modello (RM_TOPO, da OpenStreetMap), che si disegnano nel 271; sono isolati della città
   in 3D e si spengono con il criterio di js/citta.js (vedi doveAbitanti, più sotto). Accanto, la curva con la forchetta delle stime e le note sugli eventi delle tappe. */
var ROMA={ titolo:'Roma si svuota', sotto:'Gli abitanti di Roma dal 235 all\'852, secondo le stime',
  momenti:[[271,"Aureliano fa costruire le nuove mura: diciannove chilometri.","Le mura di Aureliano"],[410,"I Goti di Alarico saccheggiano Roma per tre giorni.","Il sacco dei Goti"],
    [419,"Gli studiosi stimano una popolazione fra 250.000 e 500.000 abitanti sulla base delle razioni distribuite di carne di maiale.","Le razioni di carne"],
    [455,"I Vandali saccheggiano Roma per quattordici giorni.","Il sacco dei Vandali"],[476,"Dopo la deposizione di Romolo Augustolo, il Senato continua a riunirsi a Roma.","Deposto Romolo Augustolo"],
    [537,"I Goti tagliano tutti gli acquedotti: le terme non possono più funzionare.","Tagliati gli acquedotti"],
    [546,"Totila conquista Roma e ordina agli abitanti di lasciare la città.","Totila fa evacuare Roma"],[590,"Peste e piena del Tevere: Gregorio Magno diventa papa.","Peste e piena del Tevere"],
    [663,"Costante II porta via il bronzo dei monumenti.","Via il bronzo dei monumenti"],
    [780,"Papa Adriano I fa riparare quattro acquedotti.","Riparati quattro acquedotti"],[846,"I Saraceni saccheggiano San Pietro, fuori dalle mura.","I Saraceni a San Pietro"]],
  fonte:"Stime: Krautheimer, Durliat, Dey, il Companion to Rome del 2026 e gli altri studi citati in fondo alla pagina. La linea centrale è una media fra le stime; la fascia chiara comprende i valori dalla stima più bassa a quella più alta. Prima del VI secolo le cifre si basano soprattutto sulle razioni di cibo distribuite; dopo, quasi esclusivamente sui dati archeologici. Nella pianta della città ogni punto pieno rappresenta 10.000 abitanti della linea centrale, mentre i cerchi vuoti rappresentano gli abitanti aggiuntivi fino alla stima più alta. "+(window.RM&&RM.isolati&&RM.isolati.length
    ? "I punti compaiono nelle zone in cui, secondo la ricostruzione di Roma in 3D, le case risultano ancora abitate in quell'anno. Non sono localizzazioni accertate dagli scavi archeologici."
    : window.RM&&RM.NUCLEI
    ? "I punti seguono lo stesso criterio del modello di Roma in 3D (fino al VII secolo distribuiti in varie zone della città, poi soprattutto lungo il Tevere e attorno alle chiese), senza utilizzare il modello 3D. La distribuzione è indicativa, non deriva da una mappa degli scavi."
    : "La posizione esatta dei singoli punti non ha valore storico.")+" Dove andò chi partì, secondo le fonti: «Dove finirono i Romani», nell'intermezzo «La città»." };      /* il richiamo reciproco con «Dove finirono i Romani» (16 dicembre 2026) */

/* Dove restano gli abitanti (24 novembre 2026, l'utente: «dove effettivamente sono rimasti, non a caso»). I punti sono 120 isolati della città in 3D
   (RM.isolati, js/citta.js), dentro le mura e lontani fra loro; a ogni anno si accendono per primi quelli che la città lascia per ultimi, con lo stesso rango
   di js/citta.js: abitato sparso fino al VII secolo, poi nuclei sul Tevere e attorno alle chiese (fra il 640 e il 790). Così un punto pieno sta sempre su un
   isolato che nella città, in quell'anno, è abitato (provato anno per anno dal 235 all'852). Restano fuori il Borgo (fuori dalle mura, nel modello non si svuota mai),
   le case abbattute per un monumento e gli incendi dei sacchi. Senza la città in 3D: lo stesso calcolo sui nuclei di RM.NUCLEI, senza le quote dei colli;
   senza nemmeno quelli, a caso come prima. La geografia dei due ranghi è un'ipotesi del modello: lo dice la fonte dell'infografica. */
function doveAbitanti(muraP,fiume,n,seme,Q,Qi){
  var X=window.RM||{}, I=X.isolati, sf=X.sfuma||function(a,b,t){ t=clamp((t-a)/(b-a),0,1); return t*t*(3-2*t); };
  var R=caso(seme), pts=[], d, modo, A=0, i, j, m;
  muraP.forEach(function(p,i){ var q=muraP[(i+1)%muraP.length]; A+=p[0]*q[1]-q[0]*p[1]; });
  if(I && I.length && I[0].p1!=null){
    modo='citta';
    var cand=I.filter(function(b){ return b.dentro && !b.nasce && !b.via; }).map(function(b){ return {p:Q([b.x,b.z]),p1:b.p1,p2:b.p2}; });
    for(i=cand.length-1;i>0;i--){ j=Math.floor(R()*(i+1)); m=cand[i]; cand[i]=cand[j]; cand[j]=m; }
    d=Math.sqrt(Math.abs(A)/2/n)*0.98; var dUsato=d;
    for(var giro=0; giro<14 && pts.length<n; giro++){
      for(i=0;i<cand.length && pts.length<n;i++){ var c=cand[i]; if(c.preso) continue; var ok=true;
        for(m=0;ok&&m<pts.length;m++){ var dx=pts[m].p[0]-c.p[0], dy=pts[m].p[1]-c.p[1]; if(dx*dx+dy*dy<d*d) ok=false; }
        if(ok){ c.preso=true; pts.push(c); dUsato=d; } }
      d*=0.93; }
    d=dUsato;
  } else {
    var sem=semina(muraP,fiume,n,seme), NU=X.NUCLEI; d=sem.d;
    if(NU && NU.length){
      modo='nuclei';
      var F=(window.RM_TOPO||{}).fiume||[];
      var grezzi=sem.p.map(function(p){ var s=Qi(p), t2=0, t1=0, dF=1e9, k;
        for(k=1;k<F.length;k++) dF=Math.min(dF,distSeg(s,F[k-1],F[k]));
        NU.forEach(function(q){ var dd=Math.hypot(s[0]-q[0],s[1]-q[1]); t2=Math.max(t2,q[2]*Math.exp(-dd*dd/(q[3]*q[3]))); t1=Math.max(t1,(q[3]>15?.22:.4)*q[2]*Math.exp(-dd*dd/(q[3]>15?4900:169))); });
        return {p:p,k:t2+.25*Math.exp(-dF/45)+(R()-.5)*.08,k1:t1+.2*Math.exp(-dF/45)-.22*sf(140,300,Math.hypot(s[0]-5,s[1]-5))+(R()-.5)*.8}; });
      grezzi.slice().sort(function(a,b){ return a.k-b.k; }).forEach(function(o,i,tt){ o.p2=i/(tt.length-1); });
      grezzi.slice().sort(function(a,b){ return a.k1-b.k1; }).forEach(function(o,i,tt){ o.p1=i/(tt.length-1); });
      pts=grezzi;
    } else { modo='caso'; pts=sem.p.map(function(p,i){ return {p:p,p1:1-i/n,p2:1-i/n}; }); }
  }
  /* ordine(anno): gli indici dei punti dal più tenace al meno, con il rango di js/citta.js in quell'anno: i primi sono le case che la città lascia per ultime */
  return {p:pts.map(function(q){ return q.p; }), d:d, modo:modo,
    ordine:function(anno){ var f=sf(640,790,anno);
      return pts.map(function(q,i){ return {i:i,s:q.p1+(q.p2-q.p1)*f}; }).sort(function(a,b){ return b.s-a.s; }).map(function(x){ return x.i; }); }};
}

/* Il rilievo delle carte (23 dicembre 2026). La fusione «hard-light» di un grigio dà gli stessi colori di una velatura bianca (dove il grigio è chiaro) o nera (dove è scuro) con la sua
   trasparenza: si calcola una volta sola, a strisce, dopo la prima apertura, e da lì in poi il browser non deve più fondere tutta la carta a ogni fotogramma. Se non riesce resta la fusione */
var LUCE={url:'',attesa:[],corre:false};
function rilievoPiano(im){ if(LUCE.url){ im.setAttribute('class','ig-m-rilievo piano'); href(im,LUCE.url); return; } href(im,'img/carta-luce.webp'); LUCE.attesa.push(im); if(LUCE.corre) return; LUCE.corre=true;
  var q=new Image(); q.onload=function(){ setTimeout(function(){ try{ var w=q.naturalWidth, h=q.naturalHeight, c=document.createElement('canvas'), x, y=0, PASSO=88; c.width=w; c.height=h; x=c.getContext('2d',{willReadFrequently:true}); x.drawImage(q,0,0);
    (function striscia(){ var n=Math.min(PASSO,h-y), d, p, i, s; try{ d=x.getImageData(0,y,w,n); }catch(e){ return; } p=d.data; for(i=0;i<p.length;i+=4){ s=p[i]*2-255; p[i]=p[i+1]=p[i+2]=s<0?0:255; p[i+3]=s<0?-s:s; } x.putImageData(d,0,y); y+=n;
      if(y<h){ setTimeout(striscia,8); return; }
      c.toBlob(function(b){ c.width=c.height=1; if(!b) return; var u=URL.createObjectURL(b), pr=new Image(); pr.onload=function(){ LUCE.url=u; LUCE.attesa.forEach(function(m){ m.setAttribute('class','ig-m-rilievo piano'); href(m,u); }); LUCE.attesa=[]; }; pr.src=u; }); })(); }catch(e){} },400); }; q.src='img/carta-luce.webp'; }
function disegnaRoma(svg,S,W,H){
  var C=(D.CURVE||{}).popolazione, TP=window.RM_TOPO; if(!C||!TP) return;
  var P=C.punti, ALTO=C.banda.map(function(b){ return [b[0],b[2]]; }), BASSO=C.banda.map(function(b){ return [b[0],b[1]]; });
  var oriz=W/H>=1.15, pad=16, cb, kb, gb, s;
  var pieno=oriz&&W>=700&&H>=420;      // 22 dicembre 2026: la città vista dall'alto prende tutta la sinistra del palco
  if(pieno){ s=H; cb=[0,0,s,Math.round(W*.57)]; var xp=cb[3]+22; kb=[xp,pad,W-xp-pad]; gb=[xp,pad+132,W-xp-pad,H-132-2*pad+4]; }
  else if(oriz){ s=Math.min(H-2*pad,W*0.42); cb=[pad,(H-s)/2,s]; var x0=pad+s+Math.max(26,W*0.035); kb=[x0,pad,W-x0-pad]; var top=pad+(H>420?132:112); gb=[x0,top,W-x0-pad,H-top-pad+4]; }
  else { s=Math.min(W-2*pad-120,(H-92)*0.56); kb=[pad,8,W-2*pad]; cb=[pad,72,s,W-2*pad]; var top2=72+s+10; gb=[pad,top2,W-2*pad,H-top2-2]; }
  var cw=cb[3]||s;      // in verticale il riquadro della città è largo quanto il palco: la legenda sta a destra delle mura
  var defs=el('defs',null,svg);
  var gs=el('linearGradient',{id:'ig-sotto',x1:0,y1:0,x2:0,y2:1},defs); el('stop',{offset:0,'stop-color':'#7A1F2B','stop-opacity':.2},gs); el('stop',{offset:1,'stop-color':'#7A1F2B','stop-opacity':0},gs);
  var gf=el('radialGradient',{id:'ig-suolo',cx:'50%',cy:'46%',r:'62%'},defs); el('stop',{offset:0,'stop-color':'#FFFDF8'},gf); el('stop',{offset:1,'stop-color':'#EFE7D8'},gf);
  var cp=el('clipPath',{id:'ig-cc'},defs); el('rect',{x:cb[0],y:cb[1],width:cw,height:s,rx:pieno?0:14},cp);
  var rv=el('clipPath',{id:'ig-rv'},defs), rvR=el('rect',{x:0,y:0,width:0,height:H},rv);

  /* la città */
  var gc=el('g',{'class':'ig-citta'},svg);
  el('rect',{x:cb[0],y:cb[1],width:cw,height:s,rx:pieno?0:14,'class':'ig-citta-fondo'},gc);
  var mn=[1e9,1e9], mx=[-1e9,-1e9]; TP.mura.forEach(function(p){ mn[0]=Math.min(mn[0],p[0]); mn[1]=Math.min(mn[1],p[1]); mx[0]=Math.max(mx[0],p[0]); mx[1]=Math.max(mx[1],p[1]); });
  var basso=oriz&&s<330, bw=mx[0]-mn[0], bh=mx[1]-mn[1], k=pieno?Math.min(cw*.93/bw,s*.86/bh):s*(basso?0.7:0.84)/Math.max(bw,bh), ox=cb[0]+(pieno?cw:s)/2-(mn[0]+bw/2)*k, oy=cb[1]+s*(basso?0.42:0.47)-(mn[1]+bh/2)*k;
  function Q(p){ return [ox+p[0]*k, oy+p[1]*k]; }
  /* le quattro vedute della città (300, 410, 550, 800) una sopra l'altra: con gli anni la città si dirada davvero */
  var gv=el('g',{'clip-path':'url(#ig-cc)'},gc), VED=[[300,0,1],[410,345,410],[550,455,552],[800,610,790]].map(function(q){ var g=romaAlto(gv,Q,q[0],'carta'); return {g:g,a:q[1],b:q[2]}; });
  var fiume=TP.fiume.map(Q);
  el('polyline',{points:fiume.map(xy).join(' '),'class':'ig-tevere-alone','clip-path':'url(#ig-cc)'},gc);
  el('polyline',{points:fiume.map(xy).join(' '),'class':'ig-tevere','clip-path':'url(#ig-cc)'},gc);
  var muraP=TP.mura.map(Q), dM='M'+muraP.map(xy).join('L')+'Z';
  var muraF=el('path',{d:dM,'class':'ig-mura-fondo'},gc), mura=el('path',{d:dM,'class':'ig-mura-citta'},gc), lm=mura.getTotalLength?mura.getTotalLength():2000;
  mura.style.strokeDasharray=lm+' '+lm; mura.setAttribute('stroke-dashoffset',lm);
  var nord=muraP.reduce(function(a,b){ return b[1]<a[1]?b:a; }), lMura=tx(gc,nord[0],nord[1]-7<cb[1]+22?nord[1]+19:nord[1]-7,'ig-leg-mura','mura di Aureliano','middle');      // se sopra le mura non c'è posto, il nome sta appena dentro (a 393 toccava il bordo del riquadro: 7 dicembre 2026)
  var tv=fiume.filter(function(p){ return p[1]>cb[1]+s*0.2 && p[1]<cb[1]+s*0.34 && p[0]>cb[0]+20; })[0]; if(tv){
    var lTevere=tx(gc,tv[0]-7,tv[1],'ig-leg-tevere','Tevere','end');
    /* Sulla pianta piccola lasciamo i posti ai punti. Le scritte stanno
       sopra il tratto nord e lungo il margine sinistro, su righe diverse. */
    if(s<285){
      lMura.setAttribute('text-anchor','end');
      lMura.setAttribute('x',r1(cb[0]+s-8)); lMura.setAttribute('y',r1(cb[1]+15));
      lTevere.setAttribute('x',r1(Math.max(cb[0]+largo(lTevere)+5,tv[0]-7)));
      lTevere.setAttribute('y',r1(Math.max(cb[1]+36,tv[1])));
    }
  }
  var dove=doveAbitanti(muraP,fiume,120,11,Q,function(p){ return [(p[0]-ox)/k,(p[1]-oy)/k]; }), rr=Math.max(2.4,Math.min(5.5,dove.d*0.31)), annoP=null;
  var punti=dove.p.map(function(p){ return el('circle',{cx:r1(p[0]),cy:r1(p[1]),r:r1(rr),'class':'ig-ab'},gc); }), statoP=[], posto=[];
  var lg=el('g',{'class':'ig-citta-leg'},gc), lx=oriz?cb[0]+12:cb[0]+s+6, ly=oriz?cb[1]+s-30:cb[1]+s-58;
  el('circle',{cx:lx+rr,cy:ly-4,r:rr,'class':'ig-ab pieno fisso'},lg); tx(lg,lx+rr*2+7,ly,'ig-leg','10.000 abitanti');
  el('circle',{cx:lx+rr,cy:ly+16,r:rr,'class':'ig-ab vuoto fisso'},lg);
  if(oriz) tx(lg,lx+rr*2+7,ly+20,'ig-leg','fino alla stima più alta'); else { tx(lg,lx+rr*2+7,ly+20,'ig-leg','fino alla stima'); tx(lg,lx+rr*2+7,ly+35,'ig-leg','più alta'); }
  /* i posti dei punti sono una ricostruzione del modello: lo dice una riga della legenda (in orizzontale in alto a destra, perché in basso toccherebbe le mura) */
  if(dove.modo!=='caso'){ if(oriz&&basso&&cb[1]>=24) tx(lg,cb[0]+12,cb[1]+s+17,'ig-leg ig-leg-dove','dove: come nella Roma in 3D'); else if(oriz) tx(lg,cb[0]+(pieno?cw:s)-12,cb[1]+20,'ig-leg ig-leg-dove','dove: come nella Roma in 3D','end'); else {      /* nel riquadro basso (telefono coricato) la riga sta sotto il riquadro: in alto copriva «mura di Aureliano» (16 dicembre 2026) */ tx(lg,lx,ly-40,'ig-leg ig-leg-dove','dove: come nella'); tx(lg,lx,ly-25,'ig-leg ig-leg-dove','Roma in 3D'); } }

  /* il contatore */
  var gk=el('g',{'class':'ig-conta'},svg), fsN, tA, tN, tL, tL2=null;
  if(oriz){ fsN=Math.min(66,kb[2]/5.2); tA=tx(gk,kb[0],kb[1]+14,'ig-k-anno',''); tN=tx(gk,kb[0],kb[1]+18+fsN*.84,'ig-k-num',''); tL=tx(gk,kb[0],kb[1]+18+fsN*.84+24,'ig-k-lab','abitanti, secondo le stime'); tL2=tx(gk,kb[0],kb[1]+18+fsN*.84+43,'ig-k-lab2',''); }
  else { fsN=Math.min(42,kb[2]/7.6); tA=tx(gk,kb[0],kb[1]+13,'ig-k-anno',''); tL=tx(gk,kb[0]+kb[2],kb[1]+13,'ig-k-lab','abitanti, secondo le stime','end'); tN=tx(gk,kb[0],kb[1]+16+fsN*.9,'ig-k-num',''); }
  tN.style.fontSize=fsN+'px';

  /* la curva */
  var tkx=gb[2]>520?[235,300,400,476,600,700,852]:gb[2]>300?[235,476,600,852]:[235,476,852];
  var c=grafico(svg,gb,{x0:235,x1:852,y0:0,y1:1250000,tx:tkx,ty:gb[3]>230?[0,250000,500000,750000,1000000]:[0,500000,1000000],sopra:4,
    fy:function(v){ return v>=1e6?'1 milione':v?num(v/1000)+' mila':''; }});
  var gd=el('g',{'clip-path':'url(#ig-rv)'},svg);
  var su=C.banda.map(function(b){ return xy([c.x(b[0]),c.y(b[2])]); }), giu=C.banda.slice().reverse().map(function(b){ return xy([c.x(b[0]),c.y(b[1])]); });
  el('polygon',{points:su.concat(giu).join(' '),'class':'ig-fascia'},gd);
  var dl=P.map(function(p,i){ return (i?'L':'M')+xy([c.x(p[0]),c.y(p[1])]); }).join('');
  el('path',{d:dl+'L'+xy([c.x(852),c.B])+'L'+xy([c.x(235),c.B])+'Z',fill:'url(#ig-sotto)'},gd);
  el('path',{d:dl,'class':'ig-linea'},gd);
  var fN=gb[3]>150&&gb[2]>420?tx(svg,c.x(300)+4,c.y(1080000),'ig-fascia-nome','intervallo delle stime'):null;
  rvR.setAttribute('x',c.L-6); c.sopra();
  var T0=1250, fer=ROMA.momenti.map(function(m){ return {anno:m[0],sosta:2200}; }); fer.push({anno:852,sosta:0});
  var tm=Tempo(235,fer,{inizio:2700,vel:8,min:650});
  var segni=ROMA.momenti.map(function(m,i){ return {t:tm.arrivi[i],fine:tm.arrivi[i+1],g:el('circle',{cx:r1(c.x(m[0])),cy:r1(c.y(valore(P,m[0]))),r:4,'class':'ig-segno'},svg)}; });
  var cur=el('g',{'class':'ig-cursore'},svg), cl=el('line',{x1:0,x2:0,y1:6,y2:0,'class':'ig-cur-linea'},cur); el('circle',{r:9,'class':'ig-cur-alone'},cur); el('circle',{r:5,'class':'ig-cur-punto'},cur);
  var lineaPx=P.map(function(p){ return [c.x(p[0]),c.y(p[1])]; });
  segni.forEach(function(sg,i){ var m=ROMA.momenti[i]; sg.fine=sg.t+2100; sg.n=nota(svg,{x:c.x(m[0]),y:c.y(valore(P,m[0])),anno:m[0],testo:m[2],box:[c.L,c.T-2,c.R,c.B],maxW:oriz?230:170,linea:lineaPx}); });
  /* il finale */
  var tFin=tm.arrivi[ROMA.momenti.length]+700, fin=el('g',{'class':'ig-sintesi'},svg), fx=c.R, fy=c.T+(oriz?30:22);
  var sF1=tx(fin,fx,fy,'ig-sint-1','Da circa '+num(P[0][1]),'end'), sF2=tx(fin,fx,fy+(oriz?32:24),'ig-sint-2','a circa '+num(P[P.length-1][1])+' abitanti','end');
  /* nel grafico stretto (telefono coricato) le due righe coprivano la curva degli anni alti: stanno a destra del 476, su tre righe e più piccole (16 dicembre 2026) */
  var wF=c.R-c.x(476)-6;
  if(oriz&&largo(sF2)>wF){ scrivi(sF2,'a circa '+num(P[P.length-1][1])); var sF3=tx(fin,fx,fy+56,'ig-sint-2','abitanti','end'), f1=22, f2=27;
    while((largo(sF1)>wF||largo(sF2)>wF)&&f2>15){ f1=Math.max(13,f1-1); f2--; sF1.style.fontSize=f1+'px'; sF2.style.fontSize=sF3.style.fontSize=f2+'px'; }
    sF2.setAttribute('y',r1(fy+f2*1.15)); sF3.setAttribute('y',r1(fy+f2*2.2)); }

  S.passo=function(t){
    var a=tm.anno(t), v=valore(P,a), ap=E.out(fase(t,T0+100,T0+1500));
    cls(gk,'vis',t>=T0); scrivi(tA,'ROMA · '+Math.round(a)); scrivi(tN,num(Math.round(v*ap/1000)*1000));
    if(tL2) scrivi(tL2,'le stime vanno da '+num(Math.round(valore(BASSO,a)/1e4)*1e4)+' a '+num(Math.round(valore(ALTO,a)/1e4)*1e4));
    var nC=Math.round(v/1e4), nH=Math.round(valore(ALTO,a)/1e4);
    /* il posto di ogni punto nella fila dei più tenaci, ricalcolato quando cambia l'anno */
    var ay=Math.round(a); if(ay!==annoP){ annoP=ay; dove.ordine(ay).forEach(function(i,j){ posto[i]=j; }); }
    for(var i=0;i<punti.length;i++){ var j=posto[i], st=t<T0+150+i*9?'':j<nC?'pieno':j<nH?'vuoto':''; if(statoP[i]!==st){ statoP[i]=st; punti[i].setAttribute('class','ig-ab '+st); } }
    var fm=E.io(fase(t,tm.arrivi[0]-500,tm.arrivi[0]+1300)); fissa(mura,'stroke-dashoffset',r1(lm*(1-fm))); cls(mura,'vis',fm>0); cls(muraF,'vis',fm>=1); cls(lMura,'vis',fm>=1);
    for(var iv=0,copre=false,ops=[];iv<VED.length;iv++) ops.push(clamp((a-VED[iv].a)/(VED[iv].b-VED[iv].a),0,1));
    for(iv=VED.length-1;iv>=0;iv--){ fissa(VED[iv].g,'opacity',ops[iv].toFixed(2)); fissa(VED[iv].g,'display',copre||ops[iv]<=0?'none':'inline'); if(ops[iv]>=1) copre=true; }      // ciò che è coperto del tutto non si disegna
    c.vis(t>=T0+500); cls(lg,'vis',t>=T0+900); if(fN) cls(fN,'vis',a>=330);
    var xr=c.x(a), yr=c.y(v); fissa(rvR,'width',r1(Math.max(0,xr-c.L+6)));
    fissa(cur,'transform','translate('+r1(xr)+','+r1(yr)+')'); fissa(cl,'y2',r1(c.B-yr)); cls(cur,'vis',t>=T0+900&&t<tFin);
    segni.forEach(function(sg){ cls(sg.g,'vis',t>=sg.t); cls(sg.n,'vis',t>=sg.t&&t<sg.fine); });
    cls(fin,'vis',t>=tFin);
  };
  S.dura=tFin+4400;
  S.battute=ROMA.momenti.map(function(m,i){ return {t:tm.arrivi[i],anno:m[0],testo:m[1]}; });
}

/* ======================================================================
   2. Senza soldi non c'è esercito
   Rifatta il 24 novembre 2026 (l'utente, per la seconda volta: «non è ancora ben chiaro il collegamento tra i soldi e l'esercito che perde controllo del terreno»;
   il 23: «legenda cliccabile e interattiva»). Non mostra più solo il territorio che cala: mostra il giro che la tesi afferma, terra → tasse → paga → soldati → altra terra,
   e lo fa ripartire a ogni perdita. Nessun numero nuovo: l'unica cifra è la quota dell'Occidente governata da Roma, misurata sulla carta (RM_mappa.territorio, federati
   e contese a metà fino al 480). Le parole degli anelli vengono dalla pagina:
   - tesi di Wickham in js/cause.js («Come pagava Roma i soldati e la corte? Soprattutto con le imposte sulle terre», «la principale singola struttura» dello Stato; «per molti
     storici la perdita di entrate più grave risale al 439»); tesi di Heather (2005, p. 435: chi si insedia nelle province toglie al governo d'Occidente le tasse dei loro
     abitanti); obiezione a Bury in js/cause.js («Heather e Ward-Perkins sottolineano che perdere una provincia significava perdere anche le imposte dei suoi abitanti. Con meno
     entrate diventava più difficile pagare i soldati necessari a difendere le province rimaste»);
   - intermezzo «L'esercito» in js/dati.js (la spesa maggiore dello Stato è l'esercito; le province danno reclute o l'equivalente in oro; nel V secolo combattono sempre più
     gruppi alleati per trattato; Procopio V 1: nel 476 chiedono un terzo delle terre d'Italia, Oreste rifiuta ed è ucciso, Odoacre accetta);
   - tappe del 406, 409, 418 (federati in Aquitania: terre o una parte delle imposte, gli storici discutono), 439 (Cartagine, le province più ricche, il grano), 468 (l'ultima
     flotta: Costantinopoli sostiene quasi tutta la spesa);
   - le due cautele del finale: Bury (una serie di eventi contingenti) e Jones (gli stessi mali nell'Oriente, che sopravvisse), in js/cause.js.
   Non letto, quindi non usato: le Novelle di Valentiniano III sulla cassa vuota (si cercavano il 24 novembre 2026, il testo non si è trovato in rete). Il giro è uno schema:
   quanto calassero tasse, paga e soldati, giro per giro, le fonti non lo dicono, e il disegno non lo misura. */
var TERRE={ titolo:"Senza soldi non c'è esercito", sotto:"Meno terre, meno tasse, meno soldati: il circolo vizioso che, secondo molti storici, indebolisce l'Occidente fra il 395 e il 476",
  fasi:[["Il circolo vizioso","Lo Stato romano paga i soldati soprattutto con le imposte sulle terre. Se perde territori, incassa meno tasse e può pagare meno soldati. Con un esercito più debole rischia di perdere altre terre. È la tesi di Wickham, Heather e Ward-Perkins."],
    ["406-409","Vandali, Alani e Svevi attraversano il Reno. Le truppe della Britannia seguono in Gallia Costantino III, che si è proclamato imperatore, lasciando l'isola a se stessa. Le terre perdute non versano più le imposte al governo romano."],
    ["418","I Visigoti si stabiliscono in Aquitania come federati: alleati tenuti a combattere per Roma. Gli storici discutono se in cambio abbiano ricevuto terre o una parte delle imposte della regione."],
    ["439","I Vandali conquistano Cartagine. Per molti storici è la perdita economica più grave: l'impero perde le sue province più ricche, il loro grano e le entrate fiscali."],
    ["468","L'ultima flotta tenta di riconquistare l'Africa. Costantinopoli finanzia quasi tutta la spedizione, che fallisce davanti a Capo Bon."],
    ["476","Secondo Procopio, i soldati alleati in Italia chiedono un terzo delle terre. Oreste rifiuta e viene ucciso; Odoacre accetta. La terra prende il posto della paga."],
    ["Una tesi storica","Non tutti gli storici condividono questa interpretazione. Per Bury la fine dell'impero fu il risultato di una serie di eventi che avrebbero potuto avere esiti diversi. Per Jones, gli stessi problemi esistevano anche in Oriente, dove l'impero sopravvisse."]],
  fonte:"Tesi di Wickham, Heather e Ward-Perkins come le riassume «Perché cadde l'Occidente?» in questa pagina; intermezzo «L'esercito» (con Procopio, Guerre V 1) e tappe del 406, 409, 418, 439, 468 e 476. L'unico numero è la quota dell'Occidente governata da Roma, misurata sulla carta di questa pagina: le regioni dei federati e quelle contese contano per metà. Nel 418 la quota risale, perché gli imperatori rivali della Gallia sono stati vinti; dal 439 scende sempre. Il circolo vizioso è rappresentato in modo schematico: di quanto diminuissero, a ogni passaggio, le entrate fiscali, le risorse per le paghe e il numero dei soldati, le fonti non lo dicono e il diagramma non lo quantifica. Le quattro scene in 3D, la cassa che si svuota e la fila di dieci soldati sono schemi disegnati per questa pagina: la cassa e i soldati seguono la quota di territorio e non indicano quantità." };
var GRUPPI=[['Britannia',['britannia','galles']],['Gallie',['gallia','bretagna','belgica','soissons','aquitania','alvernia','provenza','settimania','burgundia','sapaudia']],
  ['Hispania',['hispania','baleari','gallaecia','asturie','marca','spania']],
  ['Italia e isole|Italia',['italia_nord','liguria','venezia','ravenna','bolognese','spoleto','pentapoli','roma','campania','napoli','benevento','salento','otranto','calabria','bruzio','sicilia','sardegna','corsica']],
  ['Alpi e Danubio|Danubio',['rezia','carantania','pannonia','dalmazia','decumati']],['Africa',['africa','numidia','mauri','mauretania']]];
/* i quattro anelli del giro: nome, sottotitolo, la frase che porta all'anello seguente, la spiegazione (con la sua fonte) che si legge toccandolo */
var ANELLI=[{k:'terra',n:'TERRA',s:'le province',freccia:'meno terre, meno imposte',
    sp:"Le terre dell'Occidente sotto il governo romano. La percentuale è calcolata sulla carta di questa pagina: fino al 480, le regioni dei federati e quelle contese sono conteggiate per metà.",f:'misura della carta di questa pagina'},
  {k:'tasse',n:'TASSE',s:'sulla terra',freccia:'meno imposte, meno paga',
    sp:"Roma pagava soldati e corte soprattutto con le imposte sulle terre: per Wickham «la principale singola struttura» dello Stato. Chi perde una provincia perde le imposte dei suoi abitanti.",f:'Wickham 2005; Heather 2005, p. 435'},
  {k:'paga',n:'PAGA',s:'dei soldati',freccia:'meno paga, meno soldati',
    sp:"La spesa maggiore dello Stato romano è l'esercito. Ogni anno le province devono dare reclute o versare l'equivalente in oro.",f:"intermezzo «L'esercito»"},
  {k:'soldati',n:'SOLDATI',s:'e federati',freccia:'meno soldati, altre terre perse',
    sp:"Con minori entrate diventa più difficile pagare i soldati che difendono le province rimaste. Nel V secolo assumono un ruolo crescente gli alleati legati a Roma da trattati, ricompensati anche con terre.",f:"Heather e Ward-Perkins; intermezzo «L'esercito»"}];
var GIRI=[{anno:409,nodo:0,tit:'Il Reno e la Britannia',riga:'le terre perse non pagano più le imposte a Roma',f:'tappe del 406 e del 409'},
  {anno:418,nodo:3,tit:'I Visigoti federati',riga:'alleati in Aquitania: in cambio terre o imposte, si discute',f:'tappa del 418'},
  {anno:439,nodo:1,tit:'Cartagine',riga:'per molti storici la perdita di entrate più grave',f:'tappa del 439; Wickham'},
  {anno:468,nodo:2,tit:"L'ultima flotta",riga:'Costantinopoli ne paga quasi tutta la spesa',f:'tappa del 468'},
  {anno:476,nodo:3,tit:'Un terzo delle terre',riga:'i soldati alleati chiedono terre, Odoacre accetta',f:'Procopio V 1'}];
var SOLD_URL={};
function terraSoldato(par,dir,x,y,alt){
  var g=el('g',{'class':'ig-te-s'},par), r=RIGHE_S.fermo, w=alt*r[1]/r[2];
  el('ellipse',{cx:r1(x+alt*.06),cy:r1(y+1),rx:r1(alt*.3),ry:r1(alt*.085),'class':'ig-te-ombra'},g);
  var im=el('image',{x:r1(x-w/2),y:r1(y-alt*r[3]/r[2]),width:r1(w),height:r1(alt)},g), u=SOLD_URL[dir];
  if(u&&u.url) href(im,u.url);
  else { if(!u){ u=SOLD_URL[dir]={poi:[]}; conTavola('romani',function(q){ var c=document.createElement('canvas'); c.width=r[1]; c.height=r[2]; c.getContext('2d').drawImage(q.im,dir*r[1],r[0],r[1],r[2],0,0,r[1],r[2]); u.url=c.toDataURL('image/png'); u.poi.splice(0).forEach(function(f){ f(u.url); }); }); }
    u.poi.push(function(url){ href(im,url); }); }
  return g; }
function terraCassa(par,defs,id,x,y,s){
  if(!defs.querySelector('#'+id+'-l')){
    grad(defs,id+'-l',[[0,'#9C6B3A'],[1,'#6A4220']]); grad(defs,id+'-i',[[0,'#4B2F18'],[1,'#6B4524']]); grad(defs,id+'-o',[[0,'#FBE08A'],[.55,'#EDB93C'],[1,'#B9861C']],{cx:'40%',cy:'35%',r:'70%'}); 
  }
  var g=el('g',{transform:'translate('+r1(x)+','+r1(y)+') scale('+Math.round(s*1000)/1000+')','class':'ig-te-cassa'},par), R=caso(77), strati=[], i, j;
  el('ellipse',{cx:60,cy:95,rx:56,ry:6,'class':'ig-te-ombra'},g);
  el('path',{d:'M9 52Q7 6 60 5Q113 6 111 52Z',fill:'url(#'+id+'-i)',stroke:'#3A2412','stroke-width':2,'stroke-linejoin':'round'},g);      // il coperchio, visto da dentro
  el('path',{d:'M15 48Q15 13 60 12Q105 13 105 48',fill:'none',stroke:'rgba(255,255,255,.14)','stroke-width':3},g);
  var righe=[[46,8,[10,26,43,60,77,94,109]],[40,6.5,[17,34,51,68,85,102]],[34,5.6,[24,42,60,78,96]],[28.5,4.8,[33,52,71,90]],[23.5,4.1,[42,62,80]],[19,3.6,[52,68]]];
  righe.forEach(function(rg){ var sg=el('g',{'class':'ig-te-strato'},g); rg[2].forEach(function(cx){ var X=cx+(R()-.5)*3, Y=rg[0]+(R()-.5)*1.6;
      el('ellipse',{cx:r1(X),cy:r1(Y+2.3),rx:rg[1],ry:r1(rg[1]*.42),fill:'#9A6D12'},sg); el('ellipse',{cx:r1(X),cy:r1(Y),rx:rg[1],ry:r1(rg[1]*.42),fill:'url(#'+id+'-o)',stroke:'#8A5E10','stroke-width':.8},sg);
      el('ellipse',{cx:r1(X-rg[1]*.1),cy:r1(Y-rg[1]*.07),rx:r1(rg[1]*.6),ry:r1(rg[1]*.2),fill:'none',stroke:'#FFF3BE','stroke-width':.9,opacity:.8},sg); });
    strati.push(sg); });
  el('rect',{x:4,y:50,width:112,height:44,rx:6,fill:'url(#'+id+'-l)',stroke:'#3A2412','stroke-width':2},g);      // il fronte
  el('path',{d:'M4 63H116M4 76H116',stroke:'#4E3018','stroke-width':1.3,opacity:.7},g);
  el('rect',{x:4,y:48,width:112,height:7,rx:3,fill:'#7B4F28',stroke:'#3A2412','stroke-width':1.6},g);
  [20,91].forEach(function(bx){ el('rect',{x:bx,y:48,width:10,height:46,fill:'#575C63',stroke:'#2C2F34','stroke-width':1.2},g); el('rect',{x:bx+1.5,y:48,width:2.6,height:46,fill:'#8D939B'},g);
    [55,70,85].forEach(function(by){ el('circle',{cx:bx+5,cy:by,r:1.9,fill:'#2C2F34'},g); el('circle',{cx:bx+4.6,cy:by-.4,r:.8,fill:'#B9BEC5'},g); }); });
  el('rect',{x:52,y:52,width:16,height:19,rx:3,fill:'#F0C54D',stroke:'#7B5A12','stroke-width':1.4},g); el('circle',{cx:60,cy:60,r:2.4,fill:'#6B4A12'},g); el('path',{d:'M60 61V66',stroke:'#6B4A12','stroke-width':2,'stroke-linecap':'round'},g);
  return {g:g,strati:strati}; }
function terraSacco(par,x,y,s){
  var g=el('g',{transform:'translate('+r1(x)+','+r1(y)+') scale('+s+')'},par);
  el('ellipse',{cx:0,cy:25,rx:25,ry:4.6,'class':'ig-te-ombra'},g);
  el('path',{d:'M-9 -14Q-22 2 -21 14Q-20 25 0 25Q20 25 21 14Q22 2 9 -14Z',fill:'#B98A4E',stroke:'#5E4021','stroke-width':1.8,'stroke-linejoin':'round'},g);
  el('path',{d:'M-10 -14Q0 -9 10 -14L7 -20Q0 -16 -7 -20Z',fill:'#D9AE6E',stroke:'#5E4021','stroke-width':1.5,'stroke-linejoin':'round'},g);
  el('path',{d:'M-9 -13Q0 -9 9 -13',fill:'none',stroke:'#6B2F1F','stroke-width':3,'stroke-linecap':'round'},g);
  el('circle',{cx:0,cy:6,r:7.5,fill:'#F3CB5B',stroke:'#8A5E10','stroke-width':1.3},g); el('circle',{cx:0,cy:6,r:4.6,fill:'none',stroke:'#FFF0B0','stroke-width':1},g);
  [[-19,22],[15,24],[24,19]].forEach(function(c){ el('ellipse',{cx:c[0],cy:c[1],rx:7,ry:3,fill:'#F0C54D',stroke:'#8A5E10','stroke-width':1},g); });
  return g; }
/* Rifatta il 23 dicembre 2026 (l'utente: «Un po' confusionaria questa infografica. Riesci a rifarla?»): prima il circolo in quattro scene del plastico a tutto palco (src/plastico/cassa.js), poi la carta grande e, sotto, UNA fascia
   sola che si legge da sinistra a destra: terre, tasse, soldati. I fatti e i numeri sono quelli di prima: l'unica cifra è la quota dell'Occidente misurata sulla carta. Monete e soldati sono schema */
function disegnaTerre(svg,S,W,H){
  var M=window.RM_mappa, G=window.RM_MAPPA; if(!M||!M.territorio||!G) return;
  var TP=(D.TAPPE||[]).filter(function(t){ return t.regioni && !t.intermezzo && t.anno>=395 && t.anno<=476; }), i, j; if(!TP.length) return;
  function tappaA(a){ var s=TP[0]; TP.forEach(function(t){ if(t.anno<=a) s=t; }); return s; }
  var P=[395].concat(GIRI.map(function(g){ return g.anno; })).map(function(a){ var t=tappaA(a); return {anno:a,stati:t.regioni,v:M.territorio(t.regioni,t.anno)}; });
  var oriz=W/H>=1.15, tel=!oriz, basso=oriz&&H<420, sm=tel||basso, defs=el('defs',null,svg), FASI=TERRE.fasi;
  var T0=700, PC=3300, TR=T0+5*PC, DR=6600, TT=TR+5*DR, TF=TT+8600;
  function a0(k){ return TR+(k-1)*DR+500; } function a1(k){ return TR+(k-1)*DR+3000; }
  var fh=basso?74:oriz?132:118, SB=[0,0,W,H-fh], cp=el('clipPath',{id:'ig-tr-c'},defs); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),rx:5},cp);
  el('rect',{x:0,y:r1(SB[3]),width:W,height:r1(fh),'class':'ig-m-fascia'},svg);
  /* ---------- la carta: una sola, grande; per ultima si allarga all'Oriente ---------- */
  var gM=el('g',{'class':'ig-atto'},svg), ar=SB[2]/SB[3], vh=basso?430:oriz?520:500, vw=vh*ar, VX=oriz?Math.max(0,385-vw/2-(vw>640?40:0)):385-vw/2, V=[VX,basso?120:62,vw,vh];
  if(tel){ vw=Math.max(vw,520); V=[Math.max(95,370-vw/2),75,vw,vw/ar]; }
  var ids=Object.keys(G.regioni).filter(function(id){ return !G.regioni[id].oltre; }), statoR=function(id,k){ return P[k].stati[id]||'fuori'; }, colore=function(s){ return COLORE_STATO[s]||COLORE_STATO.perso; };
  var F=finestra(gM,defs,'ig-tr-m',V,SB,{stati:P[0].stati}); var so=F.sopra; staccaCarta(F,gM);
  var R0=caso(395), ev={}; ids.forEach(function(id){ var l=[[-1,statoR(id,0)]], q=R0(); for(j=1;j<P.length;j++) if(statoR(id,j)!==statoR(id,j-1)) l.push([lerp(a0(j),a1(j)-500,q),statoR(id,j)]); ev[id]=l; });
  var rp=F.C('roma'), ca=F.C('cartagine'); if(rp) cls(luogo(so,rp,'Roma',9,4,'start','grande roma'),'vis',true); if(ca) cls(luogo(so,ca,'Cartagine',-8,oriz?-8:-7,'end'),'vis',true);
  /* chi governa, scritto sulla sua terra: testo, posto, regione di prova, stato che deve avere */
  var NM=[[1,'COSTANTINO III',330,292,'aquitania','usurpatore'],[1,'TERRE CONTESE',235,370,'hispania','conteso'],[1,basso?'BRITANNIA':'BRITANNIA|ABBANDONATA',tel?268:318,basso?140:tel?110:118,'britannia','perso'],[2,'VISIGOTI|ALLEATI',312,300,'aquitania','federati'],[2,'TERRE CONTESE',235,370,'hispania','conteso'],[3,'VANDALI',425,492,'africa','regno:vandali'],[3,'VISIGOTI|ALLEATI',312,300,'aquitania','federati'],
    [4,'VANDALI',400,482,'africa','regno:vandali'],[4,'SOISSONS',345,215,'soissons','usurpatore'],[4,'VISIGOTI',300,300,'aquitania','federati'],[5,'VISIGOTI',285,335,'aquitania','regno:visigoti'],[5,'VANDALI',400,482,'africa','regno:vandali'],[5,'ODOACRE',452,287,'italia_nord','regno:italia'],[5,'FRANCHI',395,192,'belgica','regno:franchi'],[5,'BURGUNDI',398,262,'burgundia','regno:burgundi']];
  function scura(h){ var n=parseInt(h.slice(1),16); return 'rgb('+[n>>16,(n>>8)&255,n&255].map(function(c){ return Math.round(c*.45); }).join(',')+')'; }
  var ETI=P.map(function(p,k){ var g=el('g',{'class':'ig-f'},so); NM.forEach(function(q){ if(q[0]!==k||p.stati[q[4]]!==q[5]) return; if(tel&&(q[1]==='SOISSONS'||q[1]==='BURGUNDI')) return; var c=colore(q[5]), t=poteri({M:F.M,sopra:g,b:SB},[[q[1],q[2],q[3],c]],basso?10.5:oriz?15:11.5)[0]; t.style.fill=scura(c); }); return g; });
  /* ---------- le quattro scene del circolo ---------- */
  var sc=el('g',{'clip-path':'url(#ig-tr-c)'},svg), QU=[['terra',tel?.32:.5,.45],['tasse',tel?.46:.5,.5],['paga',tel?.42:.5,.55],['soldati',tel?.58:.5,.55]].map(function(q){ return quadroPl(sc,'soldi/'+q[0]+'.webp',SB,q[1],q[2],.05); });
  var DID=['Le terre pagano le imposte','Le imposte riempiono la cassa','La cassa paga i soldati','I soldati difendono le terre'], ROTTO='Se una terra si perde, il giro si stringe: meno tasse, meno soldati, altre terre a rischio.';
  function didascalia(s,forte){ var g=el('g',{'class':'ig-f'},svg), fs=basso?16:oriz?27:18, mw=W-(sm?20:60)-(sm?24:44), r=el('rect',{rx:10,'class':'ig-v-targa'},g), t=el('text',{'class':'ig-tr-did','text-anchor':'middle'},g); t.style.fontSize=fs+'px'; t.setAttribute('x',r1(W/2)); t.setAttribute('y',0); var n=avvolgi(t,s,mw,fs*1.2), l=largo(t)+(sm?24:44), h=fs*1.2*n+(sm?12:20), y=SB[3]-h-(sm?10:20); r.setAttribute('x',r1(W/2-l/2)); r.setAttribute('y',r1(y)); r.setAttribute('width',r1(l)); r.setAttribute('height',r1(h)); t.setAttribute('transform','translate(0,'+r1(y+(sm?6:10)+fs*.95)+')'); return g; }
  var DD=DID.concat([ROTTO]).map(function(s){ return didascalia(s); });
  /* sotto, nel circolo: quattro passi e il ritorno */
  var gP=el('g',{'class':'ig-f'},svg), pw=(W-(sm?16:32)-3*(sm?16:34))/4, py=SB[3]+(basso?14:tel?34:36), ph=basso?34:tel?42:54, PA=['Terre','Tasse','Paga','Soldati'].map(function(n,k){ var x=(sm?8:16)+k*(pw+(sm?16:34)), g=el('g',{'class':'ig-tr-p'},gP); el('rect',{x:r1(x),y:r1(py),width:r1(pw),height:ph,rx:ph/2,'class':'ig-tr-p-f'},g); var t=tx(g,x+pw/2,py+ph*.64,'ig-tr-p-t',n,'middle'); t.style.fontSize=(basso?14:oriz?20:14.5)+'px'; if(k<3) freccina(g,x+pw+(sm?3:8),py+ph/2,sm?10:18); return g; });
  function freccina(par,x,y,l,cl){ var h=l*.55; return el('path',{d:'M'+r1(x)+' '+r1(y-h*.34)+'H'+r1(x+l*.45)+'V'+r1(y-h)+'L'+r1(x+l)+' '+r1(y)+'L'+r1(x+l*.45)+' '+r1(y+h)+'V'+r1(y+h*.34)+'H'+r1(x)+'Z','class':'ig-tr-fr'+(cl?' '+cl:'')},par); }
  var xa=(sm?8:16)+pw/2, xb=W-xa, yr=py+ph+(basso?13:tel?22:26), rit=el('g',{'class':'ig-f'},gP); el('path',{d:'M'+r1(xb)+' '+r1(py+ph+3)+'V'+r1(yr-6)+'Q'+r1(xb)+' '+r1(yr)+' '+r1(xb-6)+' '+r1(yr)+'H'+r1(xa+6)+'Q'+r1(xa)+' '+r1(yr)+' '+r1(xa)+' '+r1(yr-6)+'V'+r1(py+ph+(sm?7:10)),'class':'ig-tr-rit','stroke-width':sm?3:4.5},rit); var pn=sm?6:10; el('path',{d:'M'+r1(xa-pn)+' '+r1(py+ph+pn+2)+'L'+r1(xa)+' '+r1(py+ph+2)+'L'+r1(xa+pn)+' '+r1(py+ph+pn+2)+'Z','class':'ig-tr-fr'},rit);
  /* ---------- la fascia: terre, tasse, soldati ---------- */
  var gF=el('g',{'class':'ig-f'},svg), y0=SB[3]+(basso?4:8), hh=fh-(basso?8:16), pad=sm?6:14, fr=sm?16:34, w1=(W-2*pad-2*fr)*(tel?.27:.27), w2=(W-2*pad-2*fr)*(tel?.25:.2), w3=W-2*pad-2*fr-w1-w2, x1=pad, x2=x1+w1+fr, x3=x2+w2+fr;
  function casella(x,w,n){ el('rect',{x:r1(x),y:r1(y0),width:r1(w),height:r1(hh),rx:9,'class':'ig-tr-cas'},gF); var t=tx(gF,x+(sm?8:14),y0+(basso?14:oriz?23:19),'ig-cu-titolo',n); t.style.fontSize=(basso?11.5:oriz?16:12.5)+'px'; while(largo(t)>w-(sm?12:22)) t.style.fontSize=(parseFloat(t.style.fontSize)-.5)+'px'; return t; }
  casella(x1,w1,oriz&&!basso?'Terre governate da Roma':'Terre'); casella(x2,w2,'Tasse'); casella(x3,w3,'Soldati pagati'); freccina(gF,x1+w1+(sm?3:8),y0+hh/2,sm?10:18); freccina(gF,x2+w2+(sm?3:8),y0+hh/2,sm?10:18);
  var fn=basso?27:oriz?48:34, tN=tx(gF,x1+(sm?8:14),y0+(basso?40:oriz?71:59),'ig-v-targa-a',''); tN.style.fontSize=fn+'px'; var bx=x1+(sm?8:14), bw=w1-(sm?16:28), by=y0+hh-(basso?14:oriz?25:22), bh=basso?7:oriz?12:9; el('rect',{x:r1(bx),y:r1(by),width:r1(bw),height:bh,rx:bh/2,'class':'ig-sk-letto'},gF); var bar=el('rect',{x:r1(bx),y:r1(by),width:r1(bw),height:bh,rx:bh/2,fill:COLORE_STATO.roma},gF);
  /* la cassa in cinque livelli: si vede la bocca, dove stanno le monete */
  var ch=hh-(basso?20:oriz?34:28), cw=Math.min(w2-(sm?8:20),ch*1.25), cx=x2+w2/2-cw/2, cy=y0+hh-ch-(basso?3:6), cc=el('clipPath',{id:'ig-tr-ca'},defs); el('rect',{x:r1(cx),y:r1(cy),width:r1(cw),height:r1(ch),rx:5},cc); var iwc=cw*1.42, ih=iwc*604/582, CA=['c0','c1','c2','c3','c4'].map(function(n){ var im=el('image',{x:r1(cx+cw/2-iwc*.395),y:r1(cy+ch*.5-ih*.5),width:r1(iwc),height:r1(ih),'clip-path':'url(#ig-tr-ca)','class':'ig-f'},gF); href(im,'img/infografiche/soldi/'+n+'.webp'); return im; });
  /* dieci soldati: ogni dieci punti di terra perduti ne resta uno senza paga */
  var ns=10, sx=x3+(sm?6:14), sw=w3-(sm?12:28), alto=Math.min(hh-(basso?17:oriz?32:28),sw/ns*2.5), righe=tel?2:1, cols=ns/righe; if(tel) alto=Math.min((hh-24)*.62,sw/cols*2); var SO=[]; for(i=0;i<ns;i++){ var rr=Math.floor(i/cols), px=sx+(i%cols+.5)*sw/cols, yb=y0+hh-(basso?4:8)-(righe-1-rr)*alto*.62; var gs=el('g',{'class':'ig-tr-so'},gF); cls(terraSoldato(gs,2,px,yb,alto),'via',true); SO.push(gs); }
  function vAt(t){ for(var k=1;k<=5;k++){ if(t<a0(k)) return P[k-1].v; if(t<a1(k)) return lerp(P[k-1].v,P[k].v,E.io((t-a0(k))/(a1(k)-a0(k)))); } return P[5].v; }
  /* la targa: anno e che cosa succede */
  var gT=el('g',{'class':'ig-f'},svg), rT=el('rect',{x:10,y:10,rx:9,'class':'ig-v-targa'},gT), fA=basso?21:oriz?34:24, fS=basso?12.5:oriz?16.5:13.5, tA=tx(gT,22,10+fA*1.05,'ig-v-targa-a',''), tS=tx(gT,22,10+fA*1.05+fS*1.45,'ig-cu-titolo',''); tA.style.fontSize=fA+'px'; tS.style.fontSize=fS+'px'; rT.setAttribute('height',r1(fA*1.05+fS*1.45+10));
  var TIT=['Il Reno e la Britannia','I Visigoti, alleati in Aquitania','I Vandali prendono Cartagine',"L'ultima flotta fallisce",'La terra al posto della paga'];
  /* la tesi e i dubbi: due cartelli sulla carta, l'Oriente in piedi */
  var gD=el('g',{'class':'ig-f'},svg), VE=el('rect',{x:0,y:0,width:W,height:r1(SB[3]),'class':'ig-tr-velo'},gD), fq=basso?13:oriz?19:14.5, larg=oriz?(W-60)/2:W-24, yy=basso?16:oriz?SB[3]*.2:14; [['La tesi','Wickham, Heather, Ward-Perkins',"Senza le tasse delle province perdute, l'Occidente non poté più pagare il suo esercito."],['I dubbi','Bury e Jones',"Per Bury fu una serie di eventi che potevano andare diversamente. Per Jones l'Oriente aveva gli stessi problemi, e sopravvisse."]].forEach(function(q,k){ var x=oriz?20+k*(larg+20):12, r=el('rect',{x:r1(x),y:r1(yy),width:r1(larg),rx:12,'class':'ig-v-targa'},gD), a=tx(gD,x+(sm?12:22),yy+(basso?21:oriz?38:25),'ig-v-targa-a',q[0]), y=yy+(basso?21:oriz?38:25); a.style.fontSize=(basso?17:oriz?29:20)+'px'; var b=tx(gD,x+(sm?12:22),y+(basso?16:oriz?26:18),'ig-cu-titolo',q[1]); b.style.fontSize=(basso?11.5:oriz?15.5:12.5)+'px';
      var c=el('text',{x:r1(x+(sm?12:22)),y:r1(y+(basso?34:oriz?58:39)),'class':'ig-cu-nota'},gD); c.style.fontSize=fq+'px'; var n=avvolgi(c,q[2],larg-(sm?24:44),fq*1.28), h=y+(basso?34:oriz?58:39)+(n-1)*fq*1.28+(sm?13:22)-yy; r.setAttribute('height',r1(oriz?Math.max(h,basso?122:232):h)); if(tel) yy+=h+10; });
  var visto=-9, liv=-1;
  S.passo=function(t){
    var q=t<TR-200?0:t>=TT-200?6:1+Math.floor((t-(TR-200))/DR), k, z=clamp(Math.floor((t-T0)/PC),0,4), circ=q===0;
    cls(gM,'vis',!circ); cls(gF,'vis',!circ); cls(gT,'vis',q>=1&&q<6); cls(gP,'vis',circ); cls(gD,'vis',q===6);
    QU.forEach(function(u,n){ var on=circ&&(n===z||(z===4&&n===0)); cls(u.g,'vis',on); if(on) u.zoom(E.io(fase(t,T0+z*PC,T0+(z+1)*PC))); }); DD.forEach(function(u,n){ cls(u,'vis',circ&&n===z&&t>=T0+z*PC+250); }); PA.forEach(function(g,n){ cls(g,'ora',circ&&(n===z||z===4)); cls(g,'fatto',circ&&n<z); }); cls(rit,'vis',circ&&z>=3);
    if(circ) return;
    var vv=vAt(t), jj=Math.min(5,q); if(visto!==q){ visto=q; if(q<6){ scrivi(tA,String(P[q].anno)); scrivi(tS,TIT[q-1]); var lw=Math.max(largo(tA),largo(tS))+24; rT.setAttribute('width',r1(lw)); fissa(gT,'transform','translate('+r1(W-20-lw)+',0)'); } }
    ETI.forEach(function(g,n){ cls(g,'vis',n===jj&&q<6&&t>=a1(jj)-900); });
    scrivi(tN,Math.round(vv)+'%'); fissa(bar,'width',r1(Math.max(bh,bw*vv/100)));
    ids.forEach(function(id){ var l=ev[id], c=l[0][1], ora=false; for(k=1;k<l.length;k++) if(t>=l[k][0]){ c=l[k][1]; ora=t<l[k][0]+1100; } var r=F.reg[id]; if(!r) return; var cc=colore(c); fissa(r,'style','fill:'+cc); if(r._orlo) fissa(r._orlo,'style','stroke:'+cc); cls(r,'ig-te-ora',ora); });
    var lv=vv>=85?0:vv>=55?1:vv>=35?2:vv>=15?3:4; if(lv!==liv){ liv=lv; CA.forEach(function(im,n){ cls(im,'vis',n===lv); }); }
    var ps=Math.max(vAt(t-900)>0?1:0,Math.round(vAt(t-900)/10)); SO.forEach(function(g,n){ cls(g,'via',n>=ps); });
  };
  S.dura=TF; S.battute=FASI.map(function(f,k){ return {t:k===0?T0:k>=6?TT:a0(k),anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   3. La moneta perde l'argento
   Per ogni momento la moneta vera di quegli anni (7 dicembre 2026, notte;fascicolo src/testi/dossier/infografiche-disegni.md, sezione 1, monete guardate in fotografia con la
   scheda): nel 235 il denario laureato, dal 260 l'antoniniano radiato, nel 294 e nel 301 il nummo laureato, solo la testa, più grande; legende vere lettera per lettera.
   Il colore segue CURVE.argento (Walker in Katsari 2002, RIC online, Burnett, Estiot; valori indicativi), tranne il 274: velo d'argento (ric.mom.fr). Nel finale il solido
   d'oro (309-312) con la corona d'alloro: il diadema arriva sui solidi verso il 324-325 (KHM, Woods 2018). I momenti vengono dai testi del 274 e dell'intermezzo (284). */
var MONETA={ titolo:"La moneta perde l'argento", sotto:"Come cambia il contenuto d'argento delle monete romane, dal 235 al 308",
  momenti:[[235,"Il denario, una moneta romana, contiene ancora quasi metà d'argento.","Quasi metà d'argento"],[260,"Sotto Gallieno la percentuale d'argento scende a meno di un quinto (cifra indicativa).","Gallieno: meno di un quinto"],
    [268,"Sotto Claudio II la moneta è ormai quasi tutta di rame: contiene meno del 3% d'argento (cifra indicativa).","Claudio II: meno del 3%"],
    [274,"Aureliano stabilisce che la moneta contenga almeno il 5% d'argento e la fa rivestire con un sottile strato dello stesso metallo.","Aureliano: almeno il 5%"],[294,"Diocleziano introduce una nuova moneta, più grande, chiamata nummo, che contiene circa il 4% d'argento.","Diocleziano: il nummo"],
    [301,"Diocleziano raddoppia per legge il valore delle monete e stabilisce oltre 1.200 prezzi massimi.","L'editto dei prezzi"]],
  solido:"Tra il 309 e il 312 compare il solido, una moneta d'oro che rimarrà stabile per secoli.",
  fonte:"Percentuali indicative: le analisi della superficie delle monete sovrastimano l'argento (Butcher e Ponting). Dati di Walker (in Katsari 2002), RIC online, Burnett ed Estiot; l'editto dei prezzi del 301 nell'edizione di Kropff (2016). Tra il 309 e il 312 compare il solido d'oro, stabile per secoli. Le monete sono fotografie di esemplari autentici, ritagliate e in proporzione fra loro (Classical Numismatic Group, cngcoins.com, licenza CC BY-SA 2.5, e American Numismatic Society, CC0, da Wikimedia Commons): il denario di Massimino (Roma, 236), gli antoniniani di Gallieno (Roma, 260-262), di Claudio II (Roma, 268) e di Aureliano (Ticino, ottobre 274), il nummo di Diocleziano (Aquileia, 303: non è stato trovato un esemplare del 294 o del 301 corredato di scheda) e il solido di Costantino (Treviri, 310-313). I numeri di catalogo (RIC IV 7a, V 150, V 13, V 151, VI 37a) sono quelli delle schede di vendita (CNG); il solido è all'American Numismatic Society (1944.100.6007). Il disco accanto alla moneta è uno schema: la parte chiara occupa la percentuale d'argento. La moneta del 274, appena coniata, era coperta da un velo d'argento (ric.mom.fr): l'aspetto lucido è una nostra ricostruzione sulla stessa fotografia. Il diametro della moneta di Gallieno non è indicato nella scheda." };
/* Rifatta il 23 dicembre 2026 (l'utente: «rivedi proprio le monete e migliorale. Sono sicuro che puoi fare meglio»): non più disegni ma le fotografie delle monete vere che facevano da modello, dritto e rovescio, ritagliate
   (img/infografiche/monete/, da src/prove/notte/ritaglia-monete.py; Classical Numismatic Group, CC BY-SA 2.5, e American Numismatic Society, CC0; schede nel fascicolo infografiche-disegni.md, sezione 1). In proporzione fra loro
   secondo i diametri delle schede (quello di Gallieno non è dato: 21 mm, come gli altri antoniniani). Accanto, un disco di metallo grande quanto la moneta: la parte d'argento occupa la sua percentuale dell'area.
   Il 274 «appena coniato» è la stessa fotografia schiarita: il velo d'argento lo dice ric.mom.fr, l'aspetto è una ricostruzione, e la tavola lo scrive */
var MONETE=[
  {k:'den',mm:20,nome:'Denario di Massimino',dato:'Roma, 236 · 20 mm · 3,17 g',rov:'La Fedeltà dei soldati'},
  {k:'gal',mm:21,nome:'Antoniniano di Gallieno',dato:'Roma, 260-262 · 3,70 g',rov:'Quattro cavalli e un carro'},
  {k:'cla',mm:21,nome:'Antoniniano di Claudio II',dato:'Roma, 268 · 21 mm · 3,17 g',rov:"L'arrivo dell'imperatore"},
  {k:'aur',mm:22,nome:'Antoniniano di Aureliano',dato:'Pavia, 274 · 22 mm · 3,44 g',rov:'Il Sole fra due prigionieri'},
  {k:'num',mm:27,nome:'Nummo di Diocleziano',dato:'Aquileia, 303 · 27 mm · 9,04 g',rov:'La dea Moneta con la bilancia'}];
function disegnaMoneta(svg,S,W,H){
  var C=(D.CURVE||{}).argento; if(!C) return; var P=C.punti, i;
  var oriz=W/H>=1.15, basso=oriz&&H<400, sm=!oriz||basso, defs=el('defs',null,svg);
  function sfuma(id,o,l){ var g=el(o.x1==null?'radialGradient':'linearGradient',{id:id},defs); for(var q in o) g.setAttribute(q,o[q]); l.forEach(function(s){ el('stop',{offset:s[0],'stop-color':s[1],'stop-opacity':s[2]==null?1:s[2]},g); }); return 'url(#'+id+')'; }
  /* ---------- le misure ---------- */
  var ph=Math.round(H*(basso?.64:oriz?.585:.545)), Dm=Math.min(ph-(basso?66:oriz?110:98),W*(oriz?.36:.44)), cy=(basso?12:oriz?24:14)+Dm/2, xa=oriz?W*.25:W*.255, xb=oriz?W*.75:W*.745, r27=Dm/2, yb=cy+Dm/2;
  function rm(mm){ return r27*mm/27; }
  /* ---------- il ripiano ---------- */
  el('rect',{x:0,y:0,width:W,height:ph,rx:14,fill:sfuma('ig-mn-tav',{cx:.5,cy:.32,r:.85},[[0,'#FBF3E2'],[.55,'#EDDDBF'],[1,'#D3BA90']])},svg);
  /* ---------- la moneta ---------- */
  var om=el('ellipse',{cx:r1(xa),cy:r1(cy+r27*.1),rx:10,ry:10,'class':'ig-mn-om'},svg), gM=el('g',{'class':'ig-f'},svg);
  function foto(k,par){ var im=el('image',{x:-100,y:-100,width:200,height:200,preserveAspectRatio:'none','class':'ig-mn-foto'},par||gM); href(im,'img/infografiche/monete/'+k+'.webp'); fissa(im,'display','none'); return im; }
  var FO=MONETE.map(function(m){ return [foto(m.k+'0'),foto(m.k+'1')]; }), nuova=foto('aurn'), oro=foto('sol0');
  var lc=el('clipPath',{id:'ig-mn-cl'},defs); el('circle',{r:95},lc); var gL=el('g',{'clip-path':'url(#ig-mn-cl)'},gM), lu=el('rect',{x:-60,y:-130,width:70,height:260,fill:sfuma('ig-mn-lu',{x1:0,x2:1,y1:0,y2:0},[[0,'#fff',0],[.5,'#fff',.5],[1,'#fff',0]])},gL);
  /* ---------- il disco dei metalli ---------- */
  var gD=el('g',{'class':'ig-f'},svg); el('ellipse',{cx:r1(xb),cy:r1(cy+r27*.1),rx:r1(r27*.76),ry:r1(r27*.76),'class':'ig-mn-om vis'},gD);
  var gd=el('g',null,gD), gm=el('g',null,gd); el('circle',{r:100,cy:4,fill:'#6E3516'},gm); el('circle',{r:100,fill:sfuma('ig-mn-ra',{x1:.1,y1:0,x2:.9,y2:1},[[0,'#F4C29B'],[.35,'#CB7D4B'],[.62,'#A85B2E'],[1,'#7C3E1B']])},gm); el('circle',{r:95,fill:'none',stroke:'#F7D3B4','stroke-opacity':.55,'stroke-width':1.6},gm);
  var ag=el('circle',{r:1,fill:sfuma('ig-mn-ag',{x1:.1,y1:0,x2:.9,y2:1},[[0,'#FFFFFF'],[.35,'#DCE0E6'],[.65,'#AEB5BF'],[1,'#7F8893']]),stroke:'#5D2C12','stroke-opacity':.5,'stroke-width':1.5},gm);
  /* ---------- le scritte sotto ---------- */
  function riga(x,y,cl,fs){ var t=tx(svg,x,y,'ig-mn-s '+cl,'','middle'); t.style.fontSize=fs+'px'; return t; }
  var y1=yb+(basso?18:oriz?34:27), tN=riga(xa,y1,'ig-mn-nome',basso?13:oriz?21:14.5), tD=riga(xa,y1+(basso?14:oriz?20:17),'ig-mn-dato',basso?10.5:oriz?13:11), tR=riga(xa,y1+(basso?27:oriz?39:33),'ig-mn-rov',basso?11:oriz?14.5:12.5);
  var tP=riga(xb,y1+(basso?7:oriz?16:12),'ig-mn-num',basso?25:oriz?46:31), tL=riga(xb,y1+(basso?23:oriz?38:31),'ig-mn-dato',basso?11:oriz?13.5:12);
  function giusta(t,max,fs){ t.style.fontSize=fs+'px'; var l=largo(t); if(l>max) t.style.fontSize=r1(fs*max/l)+'px'; }
  /* il doppio valore del 301 */
  var gX=el('g',{'class':'ig-mn-due'},svg); el('circle',{cx:r1(xa+r27*.8),cy:r1(cy-r27*.72),r:basso?15:oriz?27:18},gX); var tX=tx(gX,xa+r27*.8,cy-r27*.72+(basso?5:oriz?9:6),'ig-mn-due-t','×2','middle'); tX.style.fontSize=(basso?15:oriz?25:17)+'px';
  /* ---------- la curva ---------- */
  var gb=[8,ph+(basso?8:14),W-16,H-ph-(basso?8:14)-2], c=grafico(svg,gb,{x0:oriz?230:226,x1:310,y0:0,y1:50,tx:oriz?[235,250,260,268,274,284,294,301,308]:[235,250,260,274,294,308],ty:gb[3]>150?[0,10,20,30,40,50]:[0,25,50],sopra:4,fy:function(v){ return v?v+'%':''; }});
  var rv=el('clipPath',{id:'ig-mn-rv'},defs), rR=el('rect',{x:0,y:0,width:0,height:H},rv), gd2=el('g',{'clip-path':'url(#ig-mn-rv)'},svg), dl=P.map(function(p,j){ return (j?'L':'M')+xy([c.x(p[0]),c.y(p[1])]); }).join('');
  el('path',{d:dl+'L'+xy([c.x(308),c.B])+'L'+xy([c.x(235),c.B])+'Z',fill:sfuma('ig-mn-ar',{x1:0,y1:0,x2:0,y2:1},[[0,'#C3C9D1',.95],[1,'#DDE1E6',.35]])},gd2); el('path',{d:dl,'class':'ig-linea ig-mn-linea'},gd2); c.sopra();
  var rs=basso?11:oriz?19:12.5, TT=MONETA.momenti, seg=TT.map(function(m,j){ if(j===5) return null; var x=c.x(m[0]), y=c.y(valore(P,m[0])), g=el('g',{'class':'ig-mn-seg'},svg), s=rs*MONETE[j].mm/21, yy=Math.max(c.T+s,y-s-(basso?5:9)); if(j===0) x+=s*.9; var k=el('image',{x:r1(x-s),y:r1(yy-s),width:r1(2*s),height:r1(2*s)},g); href(k,'img/infografiche/monete/'+(j===3?'aurn':MONETE[j].k+'0')+'.webp'); el('circle',{cx:r1(c.x(m[0])),cy:r1(y),r:3.6,'class':'ig-mn-punto'},g); return g; });
  var cur=el('g',{'class':'ig-f'},svg); el('line',{x1:0,x2:0,y1:0,y2:0},cur); el('circle',{r:oriz?6:5,'class':'ig-mn-cur'},cur);
  /* ---------- il solido ---------- */
  var gS=el('g',{'class':'ig-f'},svg), sx=xb, s1=testoM('ig-mn-sol',"Il solido d'oro",cy-(basso?14:oriz?26:20),basso?20:oriz?36:19), s2=testoM('ig-mn-num','309-312',cy+(basso?12:oriz?18:10),basso?20:oriz?34:23), s3=testoM('ig-mn-dato vis','stabile per secoli',cy+(basso?30:oriz?46:33),basso?12:oriz?16:13);
  function testoM(cl,s,y,fs){ var t=tx(gS,sx,y,cl,s,'middle'); t.style.fontSize=fs+'px'; if(cl==='ig-mn-num') t.style.opacity=1; return t; }
  var raggi=el('circle',{cx:r1(xa),cy:r1(cy),r:r1(r27*1.5),fill:sfuma('ig-mn-gl',{cx:.5,cy:.5,r:.5},[[0,'#FFE39A',.95],[.55,'#FFDB85',.5],[1,'#FFDB85',0]]),'class':'ig-f'},svg); svg.insertBefore(raggi,om);
  /* ---------- il tempo ---------- */
  var T0=500, SO=5000, tm=Tempo(235,TT.map(function(m){ return {anno:m[0],sosta:SO}; }).concat([{anno:308,sosta:0}]),{inizio:1700,vel:34,min:800}), n=TT.length, A=tm.arrivi, tS=A[n-1]+SO+500, visto='';
  A[0]=1700;
  S.passo=function(t){
    var a=tm.anno(t), v=valore(P,a), q=0, j; for(j=1;j<n;j++) if(t>=A[j]-260) q=j;
    var im=Math.min(q,4), m=MONETE[im], sol=t>=tS, tq=t-A[q], giro=1, faccia=0, sc, F;
    /* la moneta gira: al cambio di momento, e a metà della sosta per mostrare il rovescio */
    if(q<5&&q>0&&t<A[q]+260&&t>A[q]-520) giro=Math.min(1,Math.abs(t-(A[q]-260))/260);
    if(q!==5){ var g0=SO*.56, g1=SO*.94; if(tq>g0&&tq<g1+600&&!sol){ F=clamp((tq-g0)/520,0,1); giro=Math.min(giro,Math.abs(Math.cos(F*Math.PI))); faccia=F>.5?1:0; if(q===4&&tq>g1){ F=clamp((tq-g1)/520,0,1); giro=Math.min(giro,Math.abs(Math.cos(F*Math.PI))); faccia=F>.5?0:1; } } else if(tq>=g1+600) faccia=q===4?0:1; }
    var ingr=E.out(fase(t,T0,T0+1100)), lancio=(1-ingr); if(lancio>0) giro=Math.abs(Math.cos(lancio*Math.PI*4));
    if(sol){ F=fase(t,tS,tS+900); giro=Math.abs(Math.cos((1-E.out(F))*Math.PI*2.5)); faccia=0; }
    var R=sol?r27*(.74+.26*E.out(fase(t,tS,tS+1200))):rm(m.mm); sc=R/100;
    var gx=Math.max(.04,giro); fissa(gM,'transform','translate('+r1(xa)+','+r1(cy-lancio*r27*.5)+') scale('+(sc*gx).toFixed(4)+','+sc.toFixed(4)+')'); cls(gM,'vis',t>=T0); cls(om,'vis',t>=T0);
    fissa(om,'rx',r1(R*1.04*Math.max(.2,gx))); fissa(om,'ry',r1(R*1.02));
    var fresca=im===3&&!sol&&!faccia&&tq<SO*.4, velo=im===3&&tq>SO*.3&&tq<=SO*.4?1-(tq-SO*.3)/(SO*.1):fresca?1:0;
    FO.forEach(function(f,z){ fissa(f[0],'display',!sol&&z===im&&!faccia?'inline':'none'); fissa(f[1],'display',!sol&&z===im&&faccia?'inline':'none'); });
    fissa(nuova,'display',velo>0?'inline':'none'); fissa(nuova,'opacity',velo.toFixed(2)); fissa(oro,'display',sol?'inline':'none');
    var lp=-1; [sol?tS+500:A[q]+250,q!==5&&!sol?A[q]+SO*.56+560:-9999].forEach(function(z){ if(t>z&&t<z+1100) lp=(t-z)/1100; }); fissa(gL,'display',lp>=0?'inline':'none'); if(lp>=0) fissa(lu,'transform','translate('+r1(lerp(-90,170,E.io(lp)))+',0) rotate(18)');
    /* i metalli */
    var Rv=lerp(rm(MONETE[Math.max(0,im-1)].mm),rm(m.mm),im?fase(t,A[im]-500,A[im]+100):1)/100, vv=v*E.out(fase(t,T0+500,T0+1600)); fissa(gd,'transform','translate('+r1(xb)+','+r1(cy)+') scale('+Rv.toFixed(4)+')'); fissa(ag,'r',r1(100*Math.sqrt(vv/100))); cls(gD,'vis',t>=T0+300&&!sol);
    /* le scritte */
    var st=sol?'sol':q+(faccia?'r':fresca?'n':'d'); if(st!==visto){ visto=st; var mx=oriz?W*.44:W*.49; tN.textContent=sol?'Solido di Costantino':m.nome; giusta(tN,mx,basso?13:oriz?21:14.5); tD.textContent=sol?'Treviri, 310-313':m.dato; giusta(tD,mx,basso?10.5:oriz?13:11);
      tR.textContent=sol?'':q===5?'stessa moneta, valore doppio':faccia?m.rov:fresca?"appena coniata: velo d'argento":im===3?"come appare oggi":''; giusta(tR,mx,basso?11:oriz?14.5:12.5); }
    var vs=t>=T0+500; [tN,tD,tR].forEach(function(e){ cls(e,'vis',vs); }); cls(tP,'vis',vs&&!sol); cls(tL,'vis',vs&&!sol); var sp=q===2&&!sol&&vv<3.5?'meno del 3%':Math.round(vv)+'%'; if(tP.textContent!==sp){ var cr=tP.textContent.length>3!==sp.length>3; scrivi(tP,sp); if(cr) giusta(tP,W*.4,(basso?25:oriz?46:31)*(sp.length>3?.72:1)); } scrivi(tL,"d'argento, il resto altri metalli");
    cls(gX,'vis',q===5&&tq>500&&!sol); cls(gS,'vis',t>=tS+500); cls(raggi,'vis',sol);
    /* la curva */
    c.vis(t>=T0+200); var x=c.x(a), y=c.y(v); fissa(rR,'width',r1(Math.max(0,x+.5))); fissa(cur,'transform','translate('+r1(x)+','+r1(y)+')'); cls(cur,'vis',t>=T0+800&&!sol);
    seg.forEach(function(s,z){ if(s){ cls(s,'vis',t>=A[z]); cls(s,'ora',!sol&&z===im); } });
  };
  S.dura=tS+5600;
  S.battute=TT.map(function(m,j){ return {t:A[j],anno:m[0],testo:m[1]}; }).concat([{t:tS,anno:'309–312',testo:MONETA.solido}]);
}

/* ======================================================================
   4. Il sacco del 410, in pochi giorni
   Pianta notturna con le mura, il Tevere e le strade del modello (RM_TOPO, da OpenStreetMap). La vista si avvicina alla porta, ai fuochi, al Foro e si riapre sulle basiliche.
   Le fasi e i luoghi sono quelli della didascalia della città (EVENTI sacco410: Procopio III 2, Orosio VII 39, Marcellino Comes); la basilica Emilia è detta «probabilmente»
   come lì e ha un cerchio tratteggiato. Il campo è segnato fuori dalla porta senza un luogo preciso (Procopio dice solo che Alarico era accampato lì); dove i Goti siano passati
   dopo la porta non è scritto: nessuna freccia dentro la città. L'orologio dei giorni non assegna i fatti a un giorno: dice solo quanto dura il saccheggio per Orosio e per Marcellino. */
var SACCO={ titolo:"Il sacco del 410", sotto:"Il saccheggio di Roma secondo le testimonianze antiche", notte:true,
  fasi:["24 agosto 410: i Goti di Alarico entrano da porta Salaria, dove erano accampati dall'inizio dell'assedio.","Bruciano le case vicino alla porta e l'abitazione dello storico Sallustio.",
    "Anche l'incendio della basilica Emilia, nel Foro romano, risale probabilmente a quei giorni.","Chi cerca rifugio nelle basiliche di San Pietro e di San Paolo viene risparmiato.",
    "Il saccheggio dura tre giorni, secondo Orosio.","Sei giorni, secondo Marcellino Comes: le fonti non concordano."],
  quadro:"Il quadro più famoso sul sacco è del 1890: lo dipinse Joseph-Noël Sylvestre. Mostra come l'Ottocento immaginava quei giorni, non come andarono.",
  fonte:"Procopio, Guerre III 2 (porta Salaria, il campo di Alarico, la casa di Sallustio); Orosio VII 39 (tre giorni, il rispetto delle basiliche); Marcellino Comes (sei giorni). La pianta usa le mura, il Tevere e le strade del modello; i luoghi degli incendi sono quelli della scena della città. Il campo dei Goti è segnato fuori dalla porta senza un luogo preciso. Il quadro finale: Joseph-Noël Sylvestre, «Le sac de Rome par les barbares en 410», 1890, museo Paul Valéry di Sète; riproduzione da Wikimedia Commons, pubblico dominio." };
function disegnaSacco(svg,S,W,H){
  var TP=window.RM_TOPO; if(!TP||!TP.porte) return;
  var G=TP.porte['Porta Salaria'], CAMPO=[G[0]+14,G[1]-46], SP=[-259,-108], SPA=[-70,376], CASE=[100,-192], SALL=[78,-165], EMI=[7.2,-1];
  var oriz=W/H>=1.15, pad=oriz?26:16, mn=[1e9,1e9], mx=[-1e9,-1e9];
  TP.mura.concat([SP,SPA,CAMPO]).forEach(function(p){ mn[0]=Math.min(mn[0],p[0]); mn[1]=Math.min(mn[1],p[1]); mx[0]=Math.max(mx[0],p[0]); mx[1]=Math.max(mx[1],p[1]); });
  var riserva=oriz?0:112, bw=mx[0]-mn[0], bh=mx[1]-mn[1], top=oriz?pad+10:58, k=Math.min((W-2*pad-(oriz?0:60))/bw,(H-top-pad-riserva)/bh), ox=W/2-(mn[0]+bw/2)*k, oy=top+(H-top-pad-riserva)/2-(mn[1]+bh/2)*k;
  if(oriz){ ox-=Math.min(60,W*0.06); }
  function B(p){ return [ox+p[0]*k, oy+p[1]*k]; }
  var defs=el('defs',null,svg);
  var gfu=el('radialGradient',{id:'ig-fuoco'},defs); [[0,'#FFF3D0',1],[.22,'#FFC85A',.95],[.55,'#E8622C',.5],[1,'#B8321A',0]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]},gfu); });
  var gri=el('radialGradient',{id:'ig-rifugio'},defs); [[0,'#FFF4CF',.9],[.35,'#F1D99A',.45],[1,'#D4AE55',0]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]},gri); });
  var gpo=el('radialGradient',{id:'ig-porta'},defs); [[0,'#F4E9D8',.7],[1,'#F4E9D8',0]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]},gpo); });
  /* il mondo, che la «macchina da presa» sposta */
  var mondo=el('g',{'class':'ig-mondo'},svg), ns={'vector-effect':'non-scaling-stroke'};
  function at(o){ for(var q in ns) o[q]=ns[q]; return o; }
  romaAlto(mondo,B,410,'notte');
  var fiu=TP.fiume.map(B).map(xy).join(' ');
  el('polyline',at({points:fiu,'class':'ig-n-fiume-alone'}),mondo); el('polyline',at({points:fiu,'class':'ig-n-fiume'}),mondo);
  var dS=(TP.strade||[]).map(function(l){ return 'M'+l.map(B).map(xy).join('L'); }).join('');
  if(dS) el('path',at({d:dS,'class':'ig-n-strade'}),mondo);
  var dM='M'+TP.mura.map(B).map(xy).join('L')+'Z';
  el('path',at({d:dM,'class':'ig-n-mura-alone'}),mondo); el('path',at({d:dM,'class':'ig-n-mura'}),mondo);
  /* la macchina da presa: [tempo, punto del disegno al centro, ingrandimento] */
  var Wc=[ox+(mn[0]+bw/2)*k, oy+(mn[1]+bh/2)*k], centro=[W/2+(oriz?-Math.min(60,W*0.06):0), top+(H-top-pad-riserva)/2];
  var zG=oriz?2.3:2.1, zF=oriz?2.7:2.5, zE=oriz?2.0:1.9;
  var t1=2000, t2=6900, t3=11700, t4=16500, t5=21300, t6=25900, tF=29600, T0=1250;
  var P1=B(G), P2=B([(CASE[0]+SALL[0])/2,(CASE[1]+SALL[1])/2]), P3=B([(EMI[0]*3+SALL[0])/4,(EMI[1]*3+SALL[1])/4]);
  var CAM=[[0,Wc,1],[t1-900,Wc,1],[t1+700,P1,zG],[t2-700,P1,zG],[t2+700,P2,zF],[t3-900,P2,zF],[t3+700,P3,zE],[t4-1000,P3,zE],[t4+1000,Wc,1]];
  function camera(t){ var a=CAM[0], b=null; for(var i=1;i<CAM.length;i++){ if(t<CAM[i][0]){ b=CAM[i]; break; } a=CAM[i]; } if(!b) return {c:a[1],z:a[2]};
    var f=E.io(fase(t,a[0],b[0])), z=Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),f)); return {c:[lerp(a[1][0],b[1][0],f),lerp(a[1][1],b[1][1],f)],z:z}; }
  var cam={c:Wc,z:1};
  function scr(p){ var q=B(p); return [centro[0]+(q[0]-cam.c[0])*cam.z, centro[1]+(q[1]-cam.c[1])*cam.z]; }
  /* i segni sopra la pianta, in pixel dello schermo: si spostano con la vista ma non ingrandiscono */
  var sopra=el('g',{'class':'ig-sopra'},svg), luoghi=[];
  function luogo(p,cl,nome,dx,dy,an,sotto){
    var g=el('g',{'class':'ig-luogo '+cl},sopra), ic=el('g',{'class':'ig-icona'},g), lab=el('g',{'class':'ig-luogo-lab'},g);
    el('line',{x1:0,y1:0,x2:r1(dx*0.86),y2:r1(dy*0.86-4),'class':'ig-n-guida'},lab);
    var t=tx(lab,dx+(an==='end'?-3:an==='middle'?0:3),dy,'ig-n-nome',nome,an||'start'), t2=sotto?tx(lab,dx+(an==='end'?-3:3),dy+15,'ig-n-sotto',sotto,an||'start'):null;
    var L={p:p,g:g,ic:ic,lab:lab,t:t,t2:t2,dx:dx,dy:dy,an:an||'start',w:Math.max(largo(t),t2?largo(t2):0),lato:0}; luoghi.push(L); return L;
  }
  /* Un nome che con la vista ingrandita uscirebbe dal palco o finirebbe sulla data o sull'orologio passa dall'altra parte del suo punto (25 novembre 2026: a 393 punti
     «case presso la porta» usciva a destra e «campo dei Goti» copriva la data). Le misure sono quelle del disegno, una volta sola; ogni fotogramma solo qualche somma */
  var ostacoli=[], messi=[];
  function lato(L,q){ if(L.an==='middle'||!L.w) return; var hh=L.t2?32:18, dyF=L.dy<0?Math.abs(L.dy)+10:-(L.dy+4-(L.t2?-15:0));      // lato: 0 com'era, 1 dall'altra parte, 2 sopra/sotto, 3 entrambi
    function dyDi(c){ return c&2?dyF:L.dy; }
    function box(c){ var s=c&1?-1:1, x0=s>0?(L.an==='start'?q[0]+L.dx+3:q[0]+L.dx-3-L.w):(L.an==='start'?q[0]-L.dx-3-L.w:q[0]-L.dx+3), y0=q[1]+dyDi(c)-13; return [x0,y0,x0+L.w,y0+hh]; }
    function male(b){ var m=Math.max(0,6-b[0])+Math.max(0,b[2]-(W-6))+Math.max(0,6-b[1])+Math.max(0,b[3]-(H-6)); ostacoli.concat(messi).forEach(function(o){ var ox=Math.min(b[2],o[2])-Math.max(b[0],o[0]), oy=Math.min(b[3],o[3])-Math.max(b[1],o[1]); if(ox>0&&oy>0) m+=Math.min(ox,oy)+4; }); return m; }
    var c0=L.lato, m0=male(box(c0)), c=c0; if(m0>0) [0,1,2,3].forEach(function(k){ var mk=male(box(k))+(k===c0?0:.5); if(mk<male(box(c))) c=k; });
    var fu=male(box(c))>0; cls(L.g,'fuori',fu);      // un nome che non ci sta da nessun lato si spegne, invece di uscire dal palco o coprire un altro nome (7 dicembre 2026: «Tevere», «campo dei Goti», «porta Salaria»)
    if(!fu&&L.g.classList.contains('vis')&&!L.lab.classList.contains('via')) messi.push(box(c));      // i nomi già messi in questo fotogramma sono ostacoli per i seguenti
    if(c===c0) return; L.lato=c;
    var s=c&1?-1:1, an=s>0?L.an:(L.an==='start'?'end':'start'), x=s>0?L.dx:-L.dx, xt=x+(an==='end'?-3:3), y=dyDi(c);
    [L.t,L.t2].forEach(function(e,j){ if(e){ e.setAttribute('x',r1(xt)); e.setAttribute('y',r1(y+j*15)); e.setAttribute('text-anchor',an); } }); var gl=L.lab.querySelector('.ig-n-guida'); if(gl){ gl.setAttribute('x2',r1(x*.86)); gl.setAttribute('y2',r1(y*.86-4)); } }
  var campo=luogo(CAMPO,'campo','campo dei Goti',-26,-18,'end');
  [[-12,4],[0,-3],[12,3],[-3,10],[9,12]].forEach(function(q){ el('path',{d:'M'+(q[0]-6)+' '+(q[1]+5)+' L'+q[0]+' '+(q[1]-6)+' L'+(q[0]+6)+' '+(q[1]+5)+' Z','class':'ig-tenda'},campo.ic); });
  var porta=luogo(G,'porta','porta Salaria',22,-22,'start'); el('circle',{r:16,fill:'url(#ig-porta)','class':'ig-porta-alone'},porta.ic); el('circle',{r:5.5,'class':'ig-porta-punto'},porta.ic); el('circle',{r:9,'class':'ig-porta-onda'},porta.ic);
  function fuoco(L,incerto){ el('circle',{r:26,fill:'url(#ig-fuoco)','class':'ig-fiamma'},L.ic); el('circle',{r:3.2,'class':'ig-brace'},L.ic); if(incerto) el('circle',{r:17,'class':'ig-incerto'},L.ic); }
  var fC=luogo(CASE,'fuoco','case presso la porta',26,22,'start'); fuoco(fC);
  var fS=luogo(SALL,'fuoco','casa di Sallustio',-24,20,'end'); fuoco(fS);
  var fE=luogo(EMI,'fuoco incerto','basilica Emilia',24,22,'start','probabilmente'); fuoco(fE,true);
  function rifugio(L){ el('circle',{r:30,fill:'url(#ig-rifugio)','class':'ig-alone'},L.ic); el('path',{d:'M0 -8 V8 M-5.5 -2.5 H5.5','class':'ig-croce'},L.ic); }
  var rP=oriz?luogo(SP,'rifugio','San Pietro',-20,-20,'end','rifugio rispettato'):luogo(SP,'rifugio','San Pietro',16,-26,'start','rifugio rispettato'); rifugio(rP);
  var rA=luogo(SPA,'rifugio','San Paolo',22,-12,'start','rifugio rispettato'); rifugio(rA);
  var freccia=el('g',{'class':'ig-ingresso'},sopra), fl=el('path',{'class':'ig-freccia-linea'},freccia), fp=el('path',{'class':'ig-freccia-punta',d:'M0 0 L-11 -6 L-8 0 L-11 6 Z'},freccia);
  /* nome del fiume, fisso nella pianta */
  var tvP=TP.fiume.filter(function(p){ return p[1]>60&&p[1]<200; })[0], tevere=tvP?luogo(tvP,'tevere','Tevere',-10,0,'end'):null; if(tevere) tevere.lab.firstChild.remove();
  /* la data e l'orologio dei giorni, sullo schermo */
  var gd=el('g',{'class':'ig-data'},svg), d1=tx(gd,pad-6,oriz?pad+16:24,'ig-data-1','24 AGOSTO 410'), d2=tx(gd,pad-6,(oriz?pad+16:24)+18,'ig-data-2','Roma, da porta Salaria');
  ostacoli.push([pad-10,(oriz?pad+16:24)-20,pad-6+Math.max(largo(d1),largo(d2))+6,(oriz?pad+16:24)+24]);
  var rk=oriz?40:36, ckx=W-pad-rk-4, cky=H-pad-rk-(oriz?16:12), gc=el('g',{'class':'ig-orologio'},svg);      // in piedi l'anello è più largo: dentro ci stanno il numero e «giorni» a 12 punti
  var lw=oriz?184:Math.min(196,W-2*pad-rk*2-28); el('rect',{x:r1(ckx-rk-lw-14),y:r1(cky-rk-14),width:r1(rk*2+lw+28),height:r1(rk*2+28+(oriz?12:8)),rx:12,'class':'ig-orologio-fondo'},gc);
  ostacoli.push([ckx-rk-lw-14,cky-rk-14,ckx+rk+14,cky+rk+22]);
  var archi=[]; for(var i=0;i<6;i++){ var a0=(-90+i*60+3)*Math.PI/180, a1=(-90+(i+1)*60-3)*Math.PI/180, dA='M'+xy([ckx+Math.cos(a0)*rk,cky+Math.sin(a0)*rk])+' A'+rk+' '+rk+' 0 0 1 '+xy([ckx+Math.cos(a1)*rk,cky+Math.sin(a1)*rk]);
    el('path',{d:dA,'class':'ig-arco-vuoto'},gc); var pa=el('path',{d:dA,'class':'ig-arco '+(i<3?'orosio':'marcellino')},gc); var la=pa.getTotalLength?pa.getTotalLength():rk; pa.style.strokeDasharray=la+' '+la; pa.setAttribute('stroke-dashoffset',la); archi.push({p:pa,l:la}); }
  var cN=tx(gc,ckx,cky+(oriz?7:4),'ig-oro-num','0','middle'), cG=tx(gc,ckx,cky+(oriz?22:19),'ig-oro-lab','giorni','middle'); adatta(cG,'giorni',rk*1.5,{righe:1});
  var lx=ckx-rk-14, l1=el('g',{'class':'ig-oro-voce'},gc), l2=el('g',{'class':'ig-oro-voce'},gc);
  el('rect',{x:lx-lw+2,y:cky-rk+2,width:14,height:5,rx:2.5,'class':'ig-sw orosio'},l1); adatta(tx(l1,lx-lw+22,cky-rk+9,'ig-oro-t',''),'Orosio: tre giorni',lw-22,{righe:1});
  el('rect',{x:lx-lw+2,y:cky-rk+24,width:14,height:5,rx:2.5,'class':'ig-sw marcellino'},l2); adatta(tx(l2,lx-lw+22,cky-rk+31,'ig-oro-t',''),'Marcellino Comes: sei in tutto',lw-22,{righe:1});
  var l3=tx(gc,lx-lw+2,cky-rk+56,'ig-oro-nota',''); adatta(l3,'le fonti non concordano',lw,{righe:1});
  S.passo=function(t){
    cam=camera(t); fissa(mondo,'transform','translate('+r1(centro[0])+','+r1(centro[1])+') scale('+Math.round(cam.z*1000)/1000+') translate('+r1(-cam.c[0])+','+r1(-cam.c[1])+')');
    cls(mondo,'vis',t>=T0-400);
    luoghi.forEach(function(L){ var q=scr(L.p); L.q=q; fissa(L.g,'transform','translate('+r1(q[0])+','+r1(q[1])+')'); });
    cls(campo.g,'vis',t>=t1-1200); cls(porta.g,'vis',t>=t1); cls(gd,'vis',t>=t1-600);
    var fa=E.io(fase(t,t1+100,t1+1500)), a=scr(CAMPO), b=scr(G), dx=b[0]-a[0], dy=b[1]-a[1], L=Math.sqrt(dx*dx+dy*dy)||1, ux=dx/L, uy=dy/L, a2=[a[0]+ux*14,a[1]+uy*14], b2=[b[0]-ux*9,b[1]-uy*9];
    var pe=[lerp(a2[0],b2[0],fa),lerp(a2[1],b2[1],fa)]; fissa(fl,'d','M'+xy(a2)+' L'+xy(pe)); fissa(fp,'transform','translate('+xy(pe)+') rotate('+r1(Math.atan2(uy,ux)*180/Math.PI)+')'); cls(freccia,'vis',fa>0);
    cls(fC.g,'vis',t>=t2); cls(fS.g,'vis',t>=t2+700); cls(fE.g,'vis',t>=t3+300); cls(rP.g,'vis',t>=t4+500); cls(rA.g,'vis',t>=t4+1000);
    var vicino=cam.z>1.45; [fC,fS].forEach(function(L){ cls(L.lab,'via',!vicino); }); cls(porta.lab,'via',t>t4+600 && !oriz && false); if(tevere) cls(tevere.g,'vis',t>=T0);
    cls(campo.lab,'via',!vicino && t>t4);
    var gg=0; for(var i=0;i<6;i++){ var w0=i<3?t5+i*520:t6+(i-3)*520, f=E.io(fase(t,w0,w0+480)); fissa(archi[i].p,'stroke-dashoffset',r1(archi[i].l*(1-f))); if(f>=1) gg=i+1; }
    cls(gc,'vis',t>=t5-500); scrivi(cN,String(gg)); cls(l1,'vis',t>=t5+1500); cls(l2,'vis',t>=t6+1500); cls(l3,'vis',t>=tF-1500);
    messi=[]; luoghi.slice().reverse().forEach(function(L){ lato(L,L.q); });      // dopo le classi di questo fotogramma (con un salto i nomi si scansavano secondo quelle di prima); i nomi comparsi per ultimi scelgono per primi: quelli di prima, se non ci stanno, si spengono
  };
  /* il quadro di Sylvestre (1890), chiesto dall'utente il 23 dicembre 2026: entra alla fine, dalla corda sul collo della statua alla tela intera */
  var tQ=tF+3600, velo=el('rect',{x:0,y:0,width:W,height:H,'class':'ig-sq-velo'},svg), gQ=el('g',{'class':'ig-sq'},svg), qa=841/1498, qh=oriz?H-(H<460?20:56):Math.min(H-176,(W-48)/qa), qw=qh*qa, qx=oriz?W*(H<460?.30:.33)-qw/2:(W-qw)/2, qy=oriz?(H-qh)/2:22;
  var idq='ig-sq-'+Math.round(W)+'-'+Math.round(H), cp=el('clipPath',{id:idq},defs); el('rect',{x:r1(qx),y:r1(qy),width:r1(qw),height:r1(qh)},cp);
  el('rect',{x:r1(qx-7),y:r1(qy-7),width:r1(qw+14),height:r1(qh+14),rx:3,'class':'ig-sq-cornice'},gQ);
  var gI=el('g',{'clip-path':'url(#'+idq+')'},gQ), iQ=el('image',{x:r1(qx),y:r1(qy),width:r1(qw),height:r1(qh),preserveAspectRatio:'xMidYMid slice'},gI); iQ.setAttribute('href','img/infografiche/sacco/sylvestre-1890.webp');
  var gT=el('g',{'class':'ig-sq-testo'},svg), tx0=oriz?qx+qw+(H<460?22:44):W/2, tw=oriz?W-tx0-(H<460?16:44):W-40, ty0=oriz?H/2-(H<460?54:80):qy+qh+34, an0=oriz?'start':'middle', pic=H<460||!oriz;
  tx(gT,tx0,ty0,'ig-sq-anno'+(pic?' pic':''),'1890',an0); var tt1=tx(gT,tx0,ty0+(pic?25:44),'ig-sq-tit'+(pic?' pic':''),'',an0); adatta(tt1,'Il sacco di Roma, come lo immaginò l’Ottocento',tw,{righe:2,passo:pic?18:27}); var n1=tt1.childNodes.length>1?2:1, tt2=tx(gT,tx0,ty0+(pic?25:44)+n1*(pic?18:27)+(pic?2:8),'ig-sq-nota'+(pic?' pic':''),'',an0); adatta(tt2,'Joseph-Noël Sylvestre, olio su tela, museo Paul Valéry di Sète. È un’opera di fantasia, dipinta quasi quindici secoli dopo.',tw,{righe:pic?4:5,passo:pic?14.5:20});
  var passo0=S.passo; S.passo=function(t){ passo0(t); var v=t>=tQ, f=E.io(fase(t,tQ+300,tQ+5200)), z=lerp(2.5,1,f), fx=qx+qw*lerp(.6,.5,f), fy=qy+qh*lerp(.13,.5,f); cls(velo,'vis',v); cls(gQ,'vis',v); cls(gT,'vis',t>=tQ+2600);
    if(v) fissa(iQ,'transform','translate('+r1(qx+qw/2-fx*z+(0))+','+r1(qy+qh*lerp(.4,.5,f)-fy*z)+') scale('+z.toFixed(4)+')'); };
  S.dura=tQ+8600;
  S.battute=[t1,t2,t3,t4,t5,t6].map(function(tt,i){ return {t:tt,anno:i?'410':'',testo:SACCO.fasi[i]}; }).concat([{t:tQ,anno:'1890',testo:SACCO.quadro}]);
}

/* ======================================================================
   5. Le navi scompaiono
   Una flotta di cento navi da carico sul mare: restano quante ne dicono i relitti datati nel Mediterraneo, con il I secolo uguale a 100 (CURVE.commerci: banca dati
   di Oxford, 2017; Robinson e Wilson 2011). La nave è la nave da carico del rilievo Torlonia di Porto coi colori dell'affresco della Isis Giminiana (vedi naviDefs),
   in tre grandezze per la profondità; le navi che mancano restano tratteggiate. L'ordine in cui si spengono è casuale.
   Rifatta il 24 novembre 2026 (l'utente: «migliorare qualità grafica e navi»): file prospettiche che non si toccano, cento navi esatte, mare in profondità.
   La nave che manca svanisce in un cerchio d'acqua e non diventa un relitto: il dato conta proprio i relitti trovati, e un relitto disegnato farebbe leggere il contrario.
   I momenti vengono dalle tappe (439, 534, la conquista araba nei passi del 711). */
var NAVI={ titolo:"Le navi scompaiono", sotto:"Relitti di navi datati nel Mediterraneo: il numero per epoca, rispetto ai 100 del I secolo",
  momenti:[[235,"Nel III secolo il numero dei relitti datati è già meno della metà di quello del I secolo."],[439,"I Vandali conquistano Cartagine, grande porto da cui arriva il grano destinato a Roma."],[534,"Belisario riconquista l'Africa: il mare torna sotto il controllo dell'impero, ma il numero dei relitti rimane basso."],
    [642,"Gli Arabi conquistano Alessandria; nel 698 prendono anche Cartagine."],[725,"Nell'VIII secolo i relitti datati sono pochissimi."]],
  fonte:"Banca dati dei relitti di Strauss, Wilson e Flohr (Oxford Roman Economy Project, 2017) e Robinson e Wilson (2011). Il grafico conta i relitti ritrovati e datati, non la quantità di merci trasportate: navi più grandi o una minore frequenza dei naufragi cambierebbero il quadro. Ogni nave disegnata vale un relitto su cento; rotte, posizioni e ordine in cui le navi scompaiono sono uno schema: il dato dice quanti relitti, non dove viaggiavano le navi. I colori delle coste mostrano chi le governa nell'anno indicato. La nave disegnata è quella da carico del rilievo Torlonia di Porto (fine del II o inizio del III secolo): poppa alta col collo d'oca, casotto, remo-timone sul fianco, vela quadra con le file d'anelli degli imbrogli e la vela triangolare sopra, artemone a prua; i colori vengono dall'affresco della nave Isis Giminiana (Ostia, 200-250, Musei Vaticani). Misure e proporzioni sono indicative: nessuna fonte consultata le precisa. Le navi più tarde erano diverse: nel mosaico di Classe (VI secolo) gli scafi sono a mezzaluna, senza collo d'oca. La vela latina, a triangolo, forse c'era già verso il 500 (mosaico di Kelenderis, secondo Pomey), ma altri studiosi leggono lo stesso mosaico come una vela quadra: per questo non è disegnata." };

/* Rifatta da capo il 23 dicembre 2026 (l'utente: «va rifatta daccapo. Voglio qualcosa di più wow»): prima una nave da carico vista da vicino, poi il Mediterraneo intero con cento navi in viaggio,
   e la carta di chi governa le coste che cambia mentre le navi scompaiono. Le navi vengono dal plastico (src/plastico/navi.js, `oneraria`). Le rotte (ROTTE_MARE, unità della carta) sono uno schema fra porti
   veri: quali navi scompaiono e dove il dato non lo dice, e la tavola lo scrive */
var ROTTE_MARE=[
  [[437,455],[447,446],[456,424],[461,398],[464,372],[468,357]],
  [[793,546],[762,528],[708,496],[655,484],[600,466],[560,452],[533,441],[524,431],[518,420],[503,402],[484,380],[470,358]],
  [[793,546],[784,516],[772,476],[756,452],[738,440],[716,422],[697,404],[689,386],[695,375],[705,364],[722,354],[735,348]],
  [[357,316],[376,321],[400,314],[420,313],[436,322],[448,336],[458,348],[467,356]],
  [[163,442],[200,440],[240,430],[290,424],[345,424],[392,428],[418,442],[433,455]],
  [[284,342],[318,346],[360,352],[398,359],[418,361],[440,360],[466,357]],
  [[872,416],[850,424],[815,424],[782,434],[757,450]],
  [[440,454],[450,452],[466,462],[496,474],[555,466],[618,476],[652,484],[666,474],[682,446],[688,424],[690,402],[689,386],[695,375],[705,364],[722,354],[735,348]],
  [[486,541],[500,512],[520,485],[528,464],[532,444]],
  [[475,299],[490,304],[514,326],[545,350],[566,372],[572,396],[576,430],[572,455]],
  [[674,549],[668,520],[655,492],[645,484]],
  [[793,547],[830,544],[858,528],[872,500],[882,462],[874,424]]];
/* i nomi dei poteri sulla carta, per periodo: [dal, al, [[nome, x, y, colore]]] */
var POTERI_MARE=[[235,395,[['IMPERO ROMANO',470,520,'#8E2A24']]],[395,439,[['OCCIDENTE',360,250,'#8E2A24'],["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],
  [439,476,[['OCCIDENTE',360,250,'#8E2A24'],['VANDALI',372,488,'#6E5200'],["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],[476,534,[["REGNO|D'ITALIA",478,268,'#2F5F28'],['VANDALI',372,488,'#6E5200'],["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],
  [534,568,[["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],[568,642,[['LONGOBARDI',455,262,'#5A4204'],["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],
  [642,711,[['LONGOBARDI',455,262,'#5A4204'],["IMPERO|D'ORIENTE",800,368,'#6E2A5E'],['CALIFFATO',820,590,'#14604E']]],[711,853,[["IMPERO|D'ORIENTE",800,368,'#6E2A5E'],['CALIFFATO',620,585,'#14604E'],['CALIFFATO',222,372,'#14604E']]]];
function disegnaNavi(svg,S,W,H){
  var C=(D.CURVE||{}).commerci, G=window.RM_MAPPA; if(!C||!G) return; var P=C.punti, oriz=W/H>=1.15, basso=oriz&&H<360, i, j;
  var defs=el('defs',null,svg), bh=oriz?clamp(H*.27,86,150):clamp(H*.37,132,182), mh=Math.round(H-bh);
  /* ---------- la carta: il Mediterraneo; sul telefono in piedi il mare di mezzo, da Cartagine ad Alessandria ---------- */
  var gA=el('g',{'class':'ig-atto'},svg), lx=oriz?[152,752]:[352,470], alt=lx[1]*mh/W, cyv=oriz?430:440, V=[lx[0],cyv-alt/2,lx[1],alt];
  var F=finestra(gA,defs,'ig-nv-clip',V,[0,0,W,mh],{stati:statiDi(235)}), M=F.M; staccaCarta(F,gA);
  /* ---------- le navi, su una tela fra la carta e le scritte ---------- */
  var d=S.strato('ig-atto ig-campo',true), cv=document.createElement('canvas'), dp=Math.min(2,window.devicePixelRatio||1), cx=cv.getContext('2d'), Q={}, T0q=null;
  d.style.left='0px'; d.style.top='0px'; d.style.width=W+'px'; d.style.height=mh+'px'; cv.width=Math.round(W*dp); cv.height=Math.round(mh*dp); cv.setAttribute('aria-hidden','true'); d.appendChild(cv);
  conTavola('navi/onerarie',function(q){ Q.q=q; if(T0q!=null) S.passo(T0q); });
  var Lu=clamp(W*(oriz?.05:.072),oriz?28:25,48), rotte=ROTTE_MARE.map(function(r){ var pt=[], L=0, a, k; r=r.map(M); for(i=0;i<r.length-1;i++){ var p0=r[Math.max(0,i-1)], p1=r[i], p2=r[i+1], p3=r[Math.min(r.length-1,i+2)]; for(k=0;k<8;k++){ a=k/8; pt.push([0,1].map(function(c){ return .5*(2*p1[c]+(p2[c]-p0[c])*a+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*a*a+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*a*a*a); })); } } pt.push(r[r.length-1]);
    var l=[0]; for(i=1;i<pt.length;i++) l.push(L+=Math.hypot(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1])); return {p:pt,l:l,L:L}; });
  /* 23 dicembre 2026, sera (l'utente: «occhio che le navi non vadano sulla terraferma»): per ogni punto della rotta si misura quanto mare c'è ai due lati; la rotta si sposta in mezzo e lo scarto delle navi resta dentro */
  var inv=function(p){ return [V[0]+p[0]*V[2]/W,V[1]+p[1]*V[3]/mh]; }, masch=null, terra=function(x,y){ if(!masch||x<0||y<0||x>=W||y>=mh) return !masch&&F.inTerra(inv([x,y])); return masch[(Math.floor(y)*Math.ceil(W)+Math.floor(x))*4+3]>90; };
  try{ var cm=document.createElement('canvas'), xm; cm.width=Math.ceil(W); cm.height=Math.ceil(mh); xm=cm.getContext('2d'); xm.setTransform(W/V[2],0,0,mh/V[3],-V[0]*W/V[2],-V[1]*mh/V[3]); xm.fill(new Path2D(F.terra.getAttribute('d'))); masch=xm.getImageData(0,0,cm.width,cm.height).data; }catch(e){}
  rotte.forEach(function(r){ var giro, pm=Lu*1.5, ps=Math.max(1.5,Lu/14), n=r.p.length, sp;
    function lati(a){ var p=r.p[a], p0=r.p[Math.max(0,a-1)], p1=r.p[Math.min(n-1,a+1)], d=Math.hypot(p1[0]-p0[0],p1[1]-p0[1])||1, u=[-(p1[1]-p0[1])/d,(p1[0]-p0[0])/d], o=[0,0], k; if(terra(p[0],p[1])){ for(k=ps;k<pm*2;k+=ps){ if(!terra(p[0]+u[0]*k,p[1]+u[1]*k)){ o=[k+ps*2,k+ps*2]; break; } if(!terra(p[0]-u[0]*k,p[1]-u[1]*k)){ o=[-k-ps*2,-k-ps*2]; break; } } return {u:u,a:o[0],b:o[1],t:1}; }
      [1,-1].forEach(function(l,ii){ for(k=ps;k<pm;k+=ps) if(terra(p[0]+u[0]*k*l,p[1]+u[1]*k*l)) break; o[ii]=k*l; }); return {u:u,a:o[1],b:o[0]}; }
    for(giro=0;giro<5;giro++){ sp=r.p.map(function(p,a){ if(a===0||a===n-1) return 0; var q=lati(a), m=(q.a+q.b)/2; return q.t?q.a:Math.min(-q.a,q.b)>Lu*.75?0:m*.8; }); r.p=r.p.map(function(p,a){ var q=lati(a), s1=(sp[Math.max(0,a-1)]+2*sp[a]+sp[Math.min(n-1,a+1)])/4; if(q.t) s1=sp[a]; return [p[0]+q.u[0]*s1,p[1]+q.u[1]*s1]; }); }
  });
  /* di ogni rotta restano i tratti dove una nave intera sta in acqua: si misura la distanza dalla terra ogni quattro pixel, tutt'attorno; ogni tratto è una rotta a sé e le navi non ne escono */
  function largoMare(p){ var k,h; for(k=Lu*.12;k<Lu*1.1;k+=Math.max(1.5,Lu*.06)) for(h=0;h<16;h++) if(terra(p[0]+Math.cos(h*Math.PI/8)*k,p[1]+Math.sin(h*Math.PI/8)*k)) return k; return Lu*1.1; }
  rotte=rotte.reduce(function(tutte,r){ var fitti=[], t=null, a, k; for(a=0;a<r.p.length-1;a++){ var p=r.p[a], q=r.p[a+1], d=Math.hypot(q[0]-p[0],q[1]-p[1]), n=Math.max(1,Math.ceil(d/4)); for(k=0;k<n;k++) fitti.push([lerp(p[0],q[0],k/n),lerp(p[1],q[1],k/n)]); }
    fitti.forEach(function(p){ var m=terra(p[0],p[1])?0:largoMare(p); if(m<Lu*.44){ t=null; return; } if(!t){ t={p:[],m:[],l:[0],L:0}; tutte.push(t); } if(t.p.length){ var u=t.p[t.p.length-1]; t.l.push(t.L+=Math.hypot(p[0]-u[0],p[1]-u[1])); } t.p.push(p); t.m.push(m); }); return tutte; },[]).filter(function(r){ return r.L>Lu*1.3; });
  function su(r,x){ x=clamp(x,0,r.L-.01); var a=0,b=r.l.length-1,m; while(b-a>1){ m=(a+b)>>1; if(r.l[m]<=x) a=m; else b=m; } var f=(x-r.l[a])/((r.l[b]-r.l[a])||1), p=r.p[a], q=r.p[b]; return [lerp(p[0],q[0],f),lerp(p[1],q[1],f),Math.atan2(q[1]-p[1],q[0]-p[0]),lerp(r.m[a],r.m[b],f)]; }
  /* cento navi divise fra le rotte secondo la lunghezza; l'ordine in cui spariscono è a caso (caso(29), come prima) */
  function dentro(r){ var n=0; r.p.forEach(function(p){ if(p[0]>-10&&p[0]<W+10&&p[1]>0&&p[1]<mh) n++; }); return n/r.p.length*r.L; }
  var tot=0, pesi=rotte.map(function(r){ var x=dentro(r); tot+=x; return x; }), navi=[], R=caso(468), resto=100, buone=rotte.map(function(r,ii){ return ii; }).filter(function(ii){ return pesi[ii]>0; });
  buone.forEach(function(ii,k){ var n=k===buone.length-1?resto:Math.min(resto,Math.round(100*pesi[ii]/tot)); resto-=n; for(var q=0;q<n;q++) navi.push({r:rotte[ii],x0:(q+.5*R())/n,lato:(R()-.5)*Lu*.85,ver:q%2?1:-1,v:.75+R()*.5,ph:R()}); });
  var ordine=[]; for(i=0;i<100;i++) ordine.push(i); var R2=caso(29); for(i=99;i>0;i--){ j=Math.floor(R2()*(i+1)); var tmp=ordine[i]; ordine[i]=ordine[j]; ordine[j]=tmp; } navi.forEach(function(n,ii){ n.rank=ordine[ii]; });
  /* ---------- luoghi e poteri ---------- */
  var luo={}; [['roma','Roma',8,-7,'start'],['cartagine','Cartagine',-8,15,'end'],['costantinopoli','Costantinopoli',0,-10,'middle'],['alessandria','Alessandria',0,19,'middle']].forEach(function(q){ var c=F.C(q[0]); if(!c||c[0]<6||c[0]>W-6||c[1]<6||c[1]>mh-4) return; var g=luogo(F.sopra,c,q[1],q[2],q[3],q[4],'grande'); g.setAttribute('class','ig-v-luogo vis grande'); var t=g.querySelector('text'); if(t){ var w=largo(t), x=+t.getAttribute('x')||0, a0=q[4]==='middle'?w/2:w; if(c[0]+x+(q[4]==='end'?0:a0)>W-6) { t.setAttribute('text-anchor','end'); t.setAttribute('x',r1(W-6-c[0])); } } luo[q[0]]=c; });
  var pot=POTERI_MARE.map(function(q){ var g=el('g',{'class':'ig-f'},F.sopra), l=q[2].filter(function(z){ var p=M([z[1],z[2]]); return p[0]>20&&p[0]<W-20&&p[1]>16&&p[1]<mh-24; }), F2=Object.assign({},F,{sopra:g}); poteri(F2,l,W<430?10:W<700?11:14); return {g:g,a:q[0],b:q[1]}; });
  var anelli=[[439,'cartagine'],[534,'cartagine'],[642,'alessandria']].map(function(q){ var c=luo[q[1]]; if(!c) return null; var g=el('g',{'class':'ig-f'},F.sopra); el('circle',{cx:r1(c[0]),cy:r1(c[1]),r:12,'class':'ig-nv-anello'},g); return {g:g,a:q[0]}; }).filter(Boolean);
  var nota=el('text',{x:W-10,y:mh-9,'text-anchor':'end','class':'ig-m-avverte su-carta'},svg); nota.textContent='rotte e posizioni: uno schema'; var gN=nota;
  /* ---------- la fascia di sotto: il numero e la curva ---------- */
  var pad=oriz?20:12, fsN=oriz?clamp(bh*.44,34,62):38, lw=oriz?(basso?150:clamp(W*.27,190,250)):W-2*pad;
  var gk=el('g',{'class':'ig-conta'},svg), y0=mh+(oriz?(bh-fsN*.86-34)/2+10:16), tA=tx(gk,pad,y0,'ig-k-anno',''), tN=tx(gk,pad,y0+fsN*.92,'ig-k-num',''), tS=el('text',{x:pad,y:r1(y0+fsN*.92),'class':'ig-k-su ig-nv-su'},gk); tN.style.fontSize=r1(fsN)+'px';
  var tL=el('text',{x:oriz?pad:W*.42,y:r1(oriz?y0+fsN*.92+17:y0+13),'class':'ig-k-lab'},gk); avvolgi(tL,'relitti datati, per ogni 100 del I secolo',oriz?lw+10:W*.58-pad,14);
  var sb=oriz?[pad+lw+24,mh+22,W-pad*2-lw-24,bh-30]:[pad,y0+fsN*.92+26,W-2*pad,H-(y0+fsN*.92+26)-4];
  var c=grafico(svg,sb,{x0:235,x1:852,y0:0,y1:50,tx:sb[2]>470?[235,400,500,600,700,852]:[235,534,852],ty:[0,25,50],sopra:2,fy:function(v){ return v===50?'50 (I secolo = 100)':v?String(v):''; }});
  var ga=el('linearGradient',{id:'ig-sotto',x1:0,y1:0,x2:0,y2:1},defs); el('stop',{offset:0,'stop-color':'#3B6570','stop-opacity':.38},ga); el('stop',{offset:1,'stop-color':'#3B6570','stop-opacity':.04},ga);
  var rv=el('clipPath',{id:'ig-rv'},defs), rvR=el('rect',{x:c.L-6,y:0,width:0,height:H},rv), gdd=el('g',{'clip-path':'url(#ig-rv)'},svg), dl=P.map(function(p,ii){ return (ii?'L':'M')+xy([c.x(p[0]),c.y(p[1])]); }).join('');
  el('path',{d:dl+'L'+xy([c.x(852),c.B])+'L'+xy([c.x(235),c.B])+'Z',fill:'url(#ig-sotto)'},gdd); el('path',{d:dl,'class':'ig-linea mare'},gdd); c.sopra();
  /* ---------- la nave da vicino, all'inizio ---------- */
  var gH=el('g',{'class':'ig-atto'},svg), kh=Math.max(W/1800,H/1200), hw=1800*kh, hh=1200*kh, zH=el('g',null,gH), im=el('image',{x:r1((W-hw)*.5),y:r1((H-hh)*.5),width:r1(hw),height:r1(hh),preserveAspectRatio:'none'},zH); href(im,'img/infografiche/navi/nave.webp');
  var fT=oriz?clamp(W*.033,17,30):19, tH=el('text',{x:pad+4,y:r1(H-(oriz?34:58)),'class':'ig-nv-titolo'},gH); tH.style.fontSize=fT+'px'; var nH=avvolgi(tH,'Una nave da carico del III secolo. Qui vale un relitto su cento.',W-2*pad-8,fT*1.2); tH.setAttribute('y',r1(H-16-(nH-1)*fT*1.2)); [].forEach.call(tH.querySelectorAll('tspan'),function(){ });
  /* ---------- i tempi ---------- */
  var TA=3700, t0=TA+4300, fer=NAVI.momenti.slice(1).map(function(m){ return {anno:m[0],sosta:2700}; }); fer.push({anno:852,sosta:0});
  var tm=Tempo(235,fer,{inizio:t0+2700,vel:9,min:800}), nM=NAVI.momenti.length, tFin=tm.arrivi[nM-1]+600, arr=[t0].concat(tm.arrivi.slice(0,nM-1));
  function quante(t){ var v=t<t0?100:t<t0+1300?lerp(100,valore(P,235),E.io(fase(t,t0,t0+1300))):valore(P,tm.anno(t)); return Math.round(v); }
  var via=[]; for(i=0;i<100;i++) via.push(1e12); for(var tt=t0, pr=100;tt<tFin+3000;tt+=40){ var q0=quante(tt); while(pr>q0){ pr--; if(via[pr]>1e11) via[pr]=tt; } }
  navi.forEach(function(n){ n.via=via[n.rank]; n.su=TA-300+n.rank*17; });
  var segni=NAVI.momenti.map(function(m,ii){ return {t:arr[ii],g:el('circle',{cx:r1(c.x(m[0])),cy:r1(c.y(valore(P,m[0]))),r:4,'class':'ig-segno'},svg)}; }), cur=el('circle',{r:5,'class':'ig-cur-punto mare'},svg);
  /* gli stati delle coste: quelli dell'ultima tappa già passata; dal 642 quelli del 663, perché la tappa prima dell'arrivo ad Alessandria è del 630 */
  var anni=[]; (D.TAPPE||[]).forEach(function(q){ if(!q.intermezzo&&q.regioni&&q.anno>=235&&anni.indexOf(q.anno)<0) anni.push(q.anno); }); anni.sort(function(a,b){ return a-b; }); var ora=235;
  function colora(a){ var y=235; anni.forEach(function(q){ if(q<=a) y=q; }); if(a>=642&&y<663) y=663; if(y===ora) return; ora=y; var st=statiDi(y); Object.keys(F.reg).forEach(function(r){ var co=COLORE_STATO[st[r]]||COLORE_STATO.fuori; if(F.reg[r]._c===co) return; F.reg[r]._c=co; F.reg[r].style.fill=co; if(F.reg[r]._orlo) F.reg[r]._orlo.style.stroke=co; }); }
  Object.keys(F.reg).forEach(function(r){ F.reg[r].style.transition='fill .8s'; });
  var vis=[];
  function mare(t){ T0q=t; cx.setTransform(dp,0,0,dp,0,0); cx.clearRect(0,0,W,mh); if(!Q.q||t<TA-400) return; vis.length=0;
    navi.forEach(function(n){ if(t<n.su||t>n.via+1500) return; var giro=n.r.L*2, x=((n.x0*n.r.L+t/1000*(oriz?9:7)*n.v*(W/800+.45))*1)%giro, av=x<n.r.L, u=av?x:giro-x; if(n.ver<0){ u=n.r.L-u; av=!av; } var p=su(n.r,u), ca=Math.cos(p[2]), sa=Math.sin(p[2]), bordo=Math.min(1,u/(Lu*.5),(n.r.L-u)/(Lu*.5)), lat=clamp(n.lato*Math.min(1,u/(Lu*1.6),(n.r.L-u)/(Lu*1.6)),-Math.max(0,p[3]-Lu*.46),Math.max(0,p[3]-Lu*.46));
      n.px=p[0]-sa*lat; n.py=p[1]+ca*lat+Math.sin(t/700+n.ph*6.3)*.7; n.an=(p[2]+(av?0:Math.PI))*180/Math.PI; n.al=clamp((t-n.su)/500,0,1)*bordo; vis.push(n); });
    vis.sort(function(a,b){ return a.py-b.py; });
    cx.lineCap='round'; cx.strokeStyle='#F2FAF9'; cx.lineWidth=1.1; vis.forEach(function(n){ var a=n.an*Math.PI/180, c1=Math.cos(a), s1=Math.sin(a), f=t>n.via?1-clamp((t-n.via)/500,0,1):1; cx.globalAlpha=.55*n.al*f; cx.beginPath(); [-1,1].forEach(function(l){ cx.moveTo(n.px+c1*Lu*.34,n.py+s1*Lu*.34); cx.lineTo(n.px-c1*Lu*.62-s1*l*Lu*.2,n.py-s1*Lu*.62+c1*l*Lu*.2); }); cx.stroke(); });
    vis.forEach(function(n){ var w=t>n.via?clamp((t-n.via)/1500,0,1):0; if(w>0){ cx.globalAlpha=(1-w)*.9; cx.lineWidth=1.5; cx.beginPath(); cx.ellipse(n.px,n.py,Lu*(.15+w*.6),Lu*(.09+w*.36),0,0,7); cx.stroke(); cx.globalAlpha=1; } dipingiNave(cx,Q.q,n.an,n.px,n.py+w*3,Lu*(1-w*.25),n.al*(1-w)*(1-w),dp); }); cx.globalAlpha=1; }
  S.passo=function(t){
    var a=tm.anno(t), prima=t<t0, nn=quante(t), fh=E.io(fase(t,TA-500,TA+500));
    cls(gH,'vis',t<TA+500); fissa(gH,'style',fh>0?'opacity:'+(1-fh).toFixed(3):''); fissa(zH,'transform','translate('+r1(W/2)+','+r1(H/2)+') scale('+(1.1-.08*fase(t,0,TA)-.35*fh).toFixed(4)+') translate('+r1(-W/2)+','+r1(-H/2)+')');
    cls(gA,'vis',t>=TA-600); cls(d,'vis',t>=TA-600); colora(prima?235:a); mare(t);
    pot.forEach(function(q){ cls(q.g,'vis',t>=TA+300&&(prima?q.a===235:a>=q.a&&a<q.b)); }); anelli.forEach(function(q){ cls(q.g,'vis',!prima&&Math.abs(a-q.a)<4); }); cls(gN,'vis',t>=TA+300);
    cls(gk,'vis',t>=TA+200); scrivi(tA,prima?'I SECOLO':'ANNO '+Math.round(a)); scrivi(tN,String(nn)); scrivi(tS,' su 100'); fissa(tS,'x',r1(pad+largo(tN)+6));
    c.vis(t>=TA+200); fissa(rvR,'width',prima?'0':r1(Math.max(0,c.x(a)-c.L+6))); fissa(cur,'cx',r1(c.x(a))); fissa(cur,'cy',r1(c.y(valore(P,a)))); cls(cur,'vis',!prima&&t<tFin+2000);
    segni.forEach(function(sg){ cls(sg.g,'vis',t>=sg.t); });
  };
  S.dura=tFin+4600;
  S.battute=NAVI.momenti.map(function(m,ii){ return {t:arr[ii],anno:m[0],testo:m[1]}; });
  if(/[?&]rotte=1/.test(location.search)) window.RM_ROTTE=function(){ return vis.filter(function(n){ return n.al>.25&&[0,.25,-.25].some(function(q){ var a=n.an*Math.PI/180; return terra(n.px+Math.cos(a)*Lu*q,n.py+Math.sin(a)*Lu*q); }); }).length+' su '+vis.length; };
}

/* ======================================================================
   6. Chi governa l'Occidente
   La carta piccola (RM_mappa.miniatura) con gli stati delle regioni delle tappe del 395, 476, 568 e 800 (CAMBI in js/dati.js). Il cambio passa da ovest a est come un'onda;
   le regioni che cambiano mano si accendono; i nomi dei regni si posano sulla regione più grande di ciascuno, coi nomi della legenda della carta. Nel finale i quattro momenti
   uno accanto all'altro. Le frasi riassumono quelle tappe. */
var GOVERNO={ titolo:"Chi governa l'Occidente", sotto:"La carta in quattro momenti: 395, 476, 568, 800",
  fasi:[[395,"Nel 395 l'Impero romano d'Occidente è ancora governato da un imperatore che risiede a Milano."],[476,"Nel 476 Odoacre governa l'Italia; Visigoti, Franchi, Burgundi, Vandali e Svevi hanno i loro regni."],
    [568,"Nel 568 l'Italia e l'Africa sono sotto il controllo dell'Impero romano d'Oriente, dopo le guerre di Giustiniano. I Longobardi entrano in Italia."],[800,"Nell'800 Carlo Magno, re dei Franchi, viene incoronato imperatore a Roma. Gran parte della Spagna e l'Africa sono sotto il dominio arabo."]],
  fonte:"I colori sono quelli della carta di questa pagina nelle tappe del 395, 476, 568 e 800: confini e attribuzioni delle regioni sono approssimativi, come spiegato in fondo alla pagina. Il nome di ciascuno Stato compare sulla parte più estesa del suo territorio visibile nella carta. Gli Stati appena visibili nel riquadro, come la Persia, non hanno né nome né voce nella legenda." };
var VB=[95,55,810,518];
function disegnaGoverno(svg,S,W,H){
  var M=window.RM_mappa, G=window.RM_MAPPA; if(!M||!M.miniatura||!G) return;
  function tappa(a){ return (D.TAPPE||[]).filter(function(t){ return t.regioni && !t.intermezzo && t.anno===a; })[0]||{regioni:{},titolo:''}; }
  var FR=GOVERNO.fasi.map(function(f){ var tp=tappa(f[0]); return {anno:f[0],stati:tp.regioni,titolo:tp.titolo}; }), ids=Object.keys(G.regioni);
  var q=VB[2]/VB[3], pad=14, oriz=W/H>=1.15, largo2=oriz&&W>=700, ma, col=null;
  var sottoG=largo2&&H-W/q>=128; if(sottoG){ ma=[0,0,W,W/q]; col=[pad+4,W/q+8,W-2*pad-8,H-W/q-14]; }      // palco grande (22 dicembre 2026): la carta prende tutta la larghezza, anno e legenda stanno sotto
  else if(largo2){ var mw=Math.min(W*0.7-pad,(H-2*pad)*q); ma=[pad,(H-mw/q)/2,mw,mw/q]; col=[pad+mw+24,pad,W-(pad+mw+24)-pad,H-2*pad]; }
  else if(oriz){ var mw2=Math.min(W-2*pad,(H-2*pad)*q); ma=[(W-mw2)/2,(H-mw2/q)/2,mw2,mw2/q]; }
  else { var mw3=W-2*pad; ma=[pad,pad,mw3,mw3/q]; col=[pad,pad+ma[3]+10,W-2*pad,H-(pad+ma[3]+10)-6]; }
  var kk=ma[2]/VB[2];
  /* la carta, in HTML sotto il disegno */
  var strato=S.strato('ig-carta',true); strato.style.left=ma[0]+'px'; strato.style.top=ma[1]+'px'; strato.style.width=ma[2]+'px'; strato.style.height=ma[3]+'px';
  var m=M.miniatura(); m.svg.setAttribute('preserveAspectRatio','xMidYMid meet'); m.svg.setAttribute('class','m-mini ig-mini'); strato.appendChild(m.svg);
  var paths=[].slice.call(m.svg.querySelectorAll('.m-regione')); paths.forEach(function(p,i){ var id=ids[i]; p.style.transitionDelay=Math.round((G.regioni[id].c[0]-VB[0])/VB[2]*650)+'ms'; });
  var luce=el('path',{'class':'ig-mini-luce',d:''},m.svg), gn=el('g',{'class':'ig-regni'},m.svg), fs=(largo2?13:12.5)/kk;
  /* dove stanno i nomi delle città della carta piccola (js/mappa.js, miniatura: corpo 25, Roma 28, in unità della carta) */
  var CITTA_MINI=[].slice.call(m.svg.querySelectorAll('.m-mini-citta-nome')).map(function(t){ var fc=Math.max(/roma/.test(t.getAttribute('class'))?28:25,(TEL?MIN_TEL:MINIMO)/kk); t.style.fontSize=r1(fc)+'px'; var x=+t.getAttribute('x'), y=+t.getAttribute('y'), w=largo(t)+6/kk, fine=t.getAttribute('text-anchor')==='end';
    if(largo2&&G.citta.costantinopoli&&x===G.citta.costantinopoli.x-9){
      t.setAttribute('text-anchor','middle'); t.setAttribute('x',x+9);
    }
    var bb=t.getBBox();
    return {fermo:true,x:bb.x+bb.width/2+(fine?8:-8),y:bb.y+bb.height/2,w:Math.max(w,bb.width)+22,h:bb.height+4/kk}; });      // il riquadro comprende anche il punto della città
  /* che cosa si vede davvero nel riquadro: una griglia di punti (passo 9 unità) sopra le regioni; per ogni stato il pezzo visibile più grande e, dentro, il punto più lontano dai bordi.
     Uno stato che nel riquadro non c'è, o è una scheggia, non ha nome sulla carta né voce in legenda (24 novembre 2026, cattura dell'utente: il nome della Persia, che sta fuori
     dal riquadro, era tirato dentro e finiva sull'Anatolia; quello dell'Oriente sull'Egitto, al bordo) */
  var PS=9, NX=Math.floor(VB[2]/PS), NY=Math.floor(VB[3]/PS), cella=[], prof=[], pt=m.svg.createSVGPoint(), bb=paths.map(function(p){ try{ return p.getBBox(); }catch(e){ return null; } }), xx, yy, ri;
  for(yy=0;yy<NY;yy++) for(xx=0;xx<NX;xx++){ pt.x=VB[0]+(xx+.5)*PS; pt.y=VB[1]+(yy+.5)*PS; var dove=-1;
    for(ri=paths.length-1;ri>=0;ri--){ var bq=bb[ri]; if(!bq||pt.x<bq.x||pt.x>bq.x+bq.width||pt.y<bq.y||pt.y>bq.y+bq.height) continue; try{ if(paths[ri].isPointInFill(pt)){ dove=ri; break; } }catch(e){} }
    cella.push(dove); }
  var SOGLIA=14;      // celle: sotto questa misura (circa 1.100 unità quadrate, un riquadro di 100 km di lato) uno stato è una scheggia
  function profondita(st){      // per ogni cella dello stesso stato, quante celle mancano al bordo del pezzo (passate avanti e indietro, distanza a scacchiera)
    var P=cella.map(function(r){ return r>=0&&st[r]?1e4:0; }), i, x, y;
    for(y=0;y<NY;y++) for(x=0;x<NX;x++){ i=y*NX+x; if(!P[i]) continue; P[i]=Math.min(P[i],(x?P[i-1]:0)+1,(y?P[i-NX]:0)+1,(x&&y?P[i-NX-1]:0)+1,(y&&x<NX-1?P[i-NX+1]:0)+1); }
    for(y=NY-1;y>=0;y--) for(x=NX-1;x>=0;x--){ i=y*NX+x; if(!P[i]) continue; P[i]=Math.min(P[i],(x<NX-1?P[i+1]:0)+1,(y<NY-1?P[i+NX]:0)+1,(x<NX-1&&y<NY-1?P[i+NX+1]:0)+1,(y<NY-1&&x?P[i+NX-1]:0)+1); }
    return P; }
  var visti=FR.map(function(f){ var c={}; cella.forEach(function(r){ if(r<0) return; var st=f.stati[ids[r]]||'perso'; c[st]=(c[st]||0)+1; }); return c; });
  /* i nomi dei regni: sul pezzo visibile più grande del loro stato, spostati se si toccano */
  var sullaCarta=[], nomiF=FR.map(function(f,fi){
    var voci={}; (M.vociPresenti([f.stati],f.anno)||[]).forEach(function(v){ voci[v[2]]=v[1]; });
    /* dal più grande al più piccolo, ogni nome prova i punti del suo stato dal più interno in giù (prima quelli della regione che si vede di più) e prende, fra quelli che non toccano
       un nome già messo né le città, quello che sta di più sul suo colore (e poi il più interno). Se nessun punto va, resta sul più interno */
    var L=Object.keys(visti[fi]).filter(function(st){ return !/^(perso|fuori|conteso|federati|usurpatore)$/.test(st)&&visti[fi][st]>=SOGLIA; })
      .map(function(st){ return {st:st,nome:voci[st]||st,tot:visti[fi][st]}; }).sort(function(a,b){ return b.tot-a.tot; }).slice(0,largo2?8:6), messi=CITTA_MINI.slice();
    /* Larghezze reali, una volta per carta. Gli aloni e lo spazio
       di rispetto sono in pixel, riportati alle unità della miniatura. */
    var g=el('g',{'class':'ig-regni-f'},gn);
    L.forEach(function(l,i){
      var t=tx(g,0,0,'ig-regno',l.nome,'middle');
      t.style.fontSize=r1(fs)+'px'; t.style.strokeWidth=r1(3.2/kk)+'px';
      t.style.transitionDelay=(250+i*90)+'ms'; l.et=t;
    });
    function tocca(a,b){ return Math.abs(a.x-b.x)<(a.w+b.w)/2+3/kk && Math.abs(a.y-b.y)<(a.h+b.h)/2+3/kk; }
    L.forEach(function(l){ l.w=largo(l.et)+5/kk; l.h=fs*1.3;
      var mio=ids.map(function(id){ return (f.stati[id]||'perso')===l.st; }), P=profondita(mio), conta={};
      cella.forEach(function(r){ if(r>=0&&mio[r]) conta[r]=(conta[r]||0)+1; }); var rMax=+Object.keys(conta).sort(function(a,b){ return conta[b]-conta[a]; })[0];      // la regione dello stato che si vede di più
      var cand=[]; cella.forEach(function(r,i){ if(r>=0&&mio[r]) cand.push(i); }); cand.sort(function(a,b){ return (cella[b]===rMax)-(cella[a]===rMax) || P[b]-P[a]; });
      function quota(x,y){ var n=0, k=0; for(var dx=-2;dx<=2;dx++) for(var dy=-1;dy<=1;dy++){ var cx=Math.floor((x+dx*l.w/4-VB[0])/PS), cy=Math.floor((y+dy*l.h/2.4-VB[1])/PS); k++; if(cx>=0&&cy>=0&&cx<NX&&cy<NY&&cella[cy*NX+cx]>=0&&mio[cella[cy*NX+cx]]) n++; } return n/k; }
      var scelto=null, meglio=-1;
      for(var c=0;c<cand.length;c++){ var i=cand[c], x=clamp(VB[0]+(i%NX+.5)*PS,VB[0]+l.w/2+4,VB[0]+VB[2]-l.w/2-4), y=clamp(VB[1]+(Math.floor(i/NX)+.5)*PS,VB[1]+l.h,VB[1]+VB[3]-l.h*0.75), q={x:x,y:y,w:l.w,h:l.h};
        if(messi.some(function(m2){ return tocca(q,m2); })) continue; var v=Math.min(quota(x,y),.75)*100+P[i]+(cella[i]===rMax?3:0); if(v>meglio){ meglio=v; scelto=q; } }      // quanto sta sul suo colore conta più di quanto è interno
      if(!scelto){ var i0=cand[0]; scelto={x:clamp(VB[0]+(i0%NX+.5)*PS,VB[0]+l.w/2+4,VB[0]+VB[2]-l.w/2-4),y:clamp(VB[1]+(Math.floor(i0/NX)+.5)*PS,VB[1]+l.h,VB[1]+VB[3]-l.h*0.75)}; }
      l.x=scelto.x; l.y=scelto.y; messi.push(l); });
    sullaCarta[fi]=L.map(function(l){ return l.nome; });
    L.forEach(function(l){ l.et.setAttribute('x',r1(l.x)); l.et.setAttribute('y',r1(l.y+fs*.35)); });
    return g; });
  /* l'anno, il titolo della tappa e la legenda */
  var pan=col?S.strato('ig-pannello'+(largo2&&!sottoG?'':' sotto')):S.strato('ig-pannello sopra'); if(col){ pan.style.left=col[0]+'px'; pan.style.top=col[1]+'px'; pan.style.width=col[2]+'px'; pan.style.height=col[3]+'px'; }
  else { pan.style.right=(W-ma[0]-ma[2]+8)+'px'; pan.style.top=(ma[1]+6)+'px'; }      // in alto a destra, sulle steppe: lascia libere Britannia e Gallia
  var pAnno=h('div','ig-p-anno','395',pan), pTit=h('div','ig-p-titolo','',pan), pLeg=h('div','ig-legenda dentro',null,col?pan:S.fuori('ig-legenda-fuori'));      // sul telefono coricato la legenda sta nella colonna del testo
  if(!col) pTit.hidden=true;
  if(!col && !oriz){ }
  /* il finale: i quattro momenti affiancati */
  var cw2=(W-2*pad-14)/2, riga=W/H>=1.6 || 2*(cw2/q+40)+10>H-2*pad, quattro=S.strato('ig-quattro'+(riga?' riga':'')+(riga&&(W-2*pad-42)/4<170?' stretta':'')); quattro.style.left=pad+'px'; quattro.style.top=pad+'px'; quattro.style.width=(W-2*pad)+'px'; quattro.style.height=(H-2*pad)+'px';
  FR.forEach(function(f,i){ var c=h('figure','ig-q',null,quattro); c.style.transitionDelay=(i*220)+'ms'; var mm=M.miniatura(); mm.svg.setAttribute('preserveAspectRatio','xMidYMid meet'); mm.svg.setAttribute('class','m-mini ig-mini');
    c.appendChild(mm.svg); mm.mostra(f.stati,f.anno); var fc=h('figcaption',null,null,c); h('b',null,String(f.anno),fc); h('span',null,f.titolo,fc); });
  var T0=1250, tf=[1700,7900,14100,20300], tFin=26500, visto=-2;
  function legenda(i){ pLeg.textContent=''; (M.vociPresenti([FR[i].stati],FR[i].anno)||[]).forEach(function(v){ if(v[2]==='perso'||(visti[i][v[2]]||0)<SOGLIA) return; if(col&&!largo2&&sullaCarta[i].indexOf(v[1])>=0) return;      /* sul telefono in piedi: i regni col nome sulla carta non si ripetono */ var c=h('span','ig-chip',null,pLeg); h('i',null,null,c).style.background=v[0]; h('span',null,v[1],c); });
    if(col&&!largo2){ pLeg.classList.remove('fitta'); if(pan.scrollHeight>pan.clientHeight+1) pLeg.classList.add('fitta'); } }      /* sul telefono in piedi, se la legenda non ci sta: due colonne, corpo più piccolo */
  m.mostra({},null);
  S.passo=function(t){
    var i=-1; tf.forEach(function(x,j){ if(t>=x) i=j; });
    if(i!==visto){ if(i>=0){ m.mostra(FR[i].stati,FR[i].anno); legenda(i); pTit.textContent=FR[i].titolo;
        var d=''; if(i>0) ids.forEach(function(id,j){ if((FR[i].stati[id]||'perso')!==(FR[i-1].stati[id]||'perso')) d+=G.regioni[id].d; }); luce.setAttribute('d',d); }
      else { m.mostra({},null); pLeg.textContent=''; pTit.textContent=''; } visto=i; }
    var nx=tf[i+1], a=i<0?FR[0].anno:FR[i].anno; if(nx!=null && t>nx-900) a=Math.round(lerp(FR[i<0?0:i].anno,FR[i+1].anno,E.io(fase(t,nx-900,nx))));
    if(i<0) a=FR[0].anno; scrivi(pAnno,String(a));
    cls(luce,'vis',i>0 && t<tf[i]+1500);
    nomiF.forEach(function(g,j){ cls(g,'vis',j===i && t<tFin); });
    cls(strato,'vis',t>=T0-200); cls(strato,'via',t>=tFin); cls(pan,'vis',t>=T0+200); cls(pan,'via',t>=tFin); cls(quattro,'vis',t>=tFin+300); if(!col) cls(pLeg,'via',t>=tFin);
    cls(pLeg,'cambia',i>=0 && t<tf[i]+500);
  };
  S.dura=tFin+4600;
  S.battute=FR.map(function(f,i){ return {t:tf[i],anno:f.anno,testo:GOVERNO.fasi[i][1]}; });
  /* con meno movimento: la legenda di tutte e quattro le carte, sotto l'elenco */
  S.fermo=function(lato){ var l=h('div','ig-legenda fermo',null,lato); (M.vociPresenti(FR.map(function(f){ return f.stati; }),800)||[]).forEach(function(v){ if(v[2]==='perso'||!visti.some(function(c){ return (c[v[2]]||0)>=SOGLIA; })) return; var c=h('span','ig-chip',null,l); h('i',null,null,c).style.background=v[0]; h('span',null,v[1],c); }); return l; };
}

/* ======================================================================
   7. La cattura di Valeriano (260)
   Aggiunta il 23 novembre 2026 (l'utente: «tra le infografiche animate anche la cattura di Valeriano?»). La carta è quella della pagina (RM_MAPPA: coste, fiumi, regioni),
   inquadrata sulla Mesopotamia; i luoghi sono quelli della tappa. Fonti lette: Shapur I, iscrizione della Ka'ba-ye Zardosht (nell'inglese di Sprengling, già nelle voci della tappa:
   l'assedio di Carre ed Edessa, i settantamila, la battaglia «al di là di Carre e di Edessa», la cattura di Valeriano, del prefetto del pretorio, di senatori e generali, portati in Persia);
   Eutropio IX 7 («mox etiam captus apud Parthos ignobili servitute consenuit»); Lattanzio, Sulla morte dei persecutori 5, 2-6 (lo sgabello: «inclinare sibi Romanum iubebat ac terga
   praebere et imposito pede super dorsum eius»; la pelle «infecta rubro colore» nel tempio): Lattanzio scrive verso il 315, è cristiano e Valeriano aveva perseguitato i cristiani;
   il rilievo di Naqsh-e Rostam e le identificazioni discusse dalla voce «Naqsh-e Rostam» della Wikipedia inglese. Le frecce sono uno schema: il cammino vero non è noto. */
var VALERIANO={ titolo:"La cattura di Valeriano", sotto:"260: per la prima volta un imperatore romano è fatto prigioniero",
  fasi:["Shapur I, re dei Persiani, assedia Carre ed Edessa, in Mesopotamia. L'imperatore Valeriano parte da Antiochia per affrontarlo.",
    "Secondo Shapur l'esercito romano conta settantamila uomini. La cifra è riportata dal vincitore.",
    "«Al di là di Carre e di Edessa» i Romani sono sconfitti. Valeriano viene fatto prigioniero insieme al prefetto del pretorio, un alto funzionario imperiale, a senatori e generali.",
    "Shapur conduce i prigionieri in Persia. Secondo Eutropio, Valeriano vi invecchiò in una schiavitù umiliante.",
    "Lattanzio, autore cristiano che scrive mezzo secolo dopo, è ostile a Valeriano per le persecuzioni contro i cristiani. Racconta che Shapur lo usava come sgabello per salire a cavallo. L'attendibilità del racconto è discussa.",
    "A Naqsh-e Rostam, in Persia, un rilievo scolpito nella roccia raffigura Shapur a cavallo davanti a imperatori romani sottomessi. Di solito vi si riconoscono Valeriano e Filippo l'Arabo, ma l'identità delle figure è discussa."],
  fonte:"Shapur I, iscrizione della Ka'ba-ye Zardosht (traduzione inglese di Sprengling, 1953); Eutropio, Breviario IX 7; Lattanzio, Sulla morte dei persecutori 5 (fonte cristiana e ostile, verso il 315); per il rilievo di Naqsh-e Rostam la voce della Wikipedia inglese. La carta riprende quella della pagina; le frecce indicano percorsi ipotetici, perché il tragitto degli eserciti non è noto. Le scene in miniatura sono uno schema: il re e l'imperatore prendono corona, capelli, vesti e il gesto del polso dal rilievo di Naqsh-e Rostam; luoghi, numero e pose degli altri, mura di Edessa e colori sono di fantasia. I Romani sono in rosso, i Persiani in giallo." };
/* un nastro che cresce lungo il cammino con la punta sempre in testa (23 dicembre 2026, l'utente su Valeriano: «verifica come si crea la freccia dei persiani»: prima la punta compariva solo alla fine) */
function nastroVivo(par,pts,col,lar){ var g=el('g',{'class':'ig-nastro'},par), d=pts.length>2?curvaPezzi(pts).join(' '):'M'+xy(pts[0])+' L'+xy(pts[1]), b=el('path',{d:d,'class':'ig-nastro-b','stroke-width':r1(lar+4)},g), p=el('path',{d:d,'class':'ig-nastro-l','stroke-width':r1(lar)},g), L=lungo(p), u=el('path',{d:'M'+r1(lar*1.5)+' 0 L'+r1(-lar*1.15)+' '+r1(-lar*1.35)+' L'+r1(-lar*.6)+' 0 L'+r1(-lar*1.15)+' '+r1(lar*1.35)+' Z','class':'ig-nastro-p'},g); p.style.stroke=col; u.style.fill=col;
  [b,p].forEach(function(q){ q.style.strokeDasharray=L+' '+L; }); return {g:g,p:p,L:L,a:function(f){ cls(g,'vis',f>.01); if(f<=.01) return null; var l=Math.max(.5,L*f-lar*.8), q=puntoA(p,L*f), z=puntoA(p,Math.max(0,L*f-6)), an=Math.atan2(q[1]-z[1],q[0]-z[0])*180/Math.PI; fissa(b,'stroke-dashoffset',r1(L-l)); fissa(p,'stroke-dashoffset',r1(L-l)); fissa(u,'transform','translate('+xy(q)+') rotate('+r1(an)+')'); return [q[0],q[1],an]; }}; }
/* un drappello di statuine sulla carta: due passi alternati, ferme quando non camminano. post: scarti in stature */
function drappello(par,nome,alt,post,cav){ var g=el('g',{'class':'ig-f'},par), F={}, ora=-1; return {g:g,a:function(t,x,y,ang,moto){ var d=((Math.round(ang/45)%8)+8)%8, r=cav?(moto?(Math.floor(t/170)&1?'c1':'c2'):'c0'):(moto?(Math.floor(t/210)&1?'passo1':'passo2'):'fermo'), k=r+d; if(!F[k]){ F[k]=el('g',null,g); F[k].style.display='none'; post.slice().sort(function(a,b){ return a[1]-b[1]; }).forEach(function(q){ figurina(F[k],nome,r,d,q[0]*alt,q[1]*alt,cav?alt*1.39:alt); }); } if(ora!==k){ if(F[ora]) F[ora].style.display='none'; F[k].style.display=''; ora=k; } fissa(g,'transform','translate('+r1(x)+','+r1(y)+')'); }}; }
/* Rifatta il 23 dicembre 2026 (l'utente: «inserire qualcosa sotto nello spazio vuoto nei vari step… Valeriano usato da sgabello… con la scritta ipotesi»): sopra la carta con gli eserciti in cammino, sotto una scena
   per ogni passo, dal plastico (src/plastico/valeriano.js), fino alla fotografia del rilievo. Luoghi delle scene, numero e gesti sono schemi, detto in «Fonti e avvertenze» */
function disegnaValeriano(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G) return; var Lg=function(k){ var q=(G.luoghi||{})[k]||G.citta[k]; return q?[q.x,q.y]:null; }, AN=Lg('antiochia'), ED=Lg('edessa'), CA=Lg('carre'), NI=Lg('nisibi'); if(!AN||!ED||!CA) return;
  var oriz=W/H>=1.15, basso=oriz&&H<420, defs=el('defs',null,svg), gp=5, b=basso?[0,0,Math.round(W*.4),H]:[0,0,W,Math.round(H*(oriz?.42:.41))], sb=basso?[b[2]+gp,0,W-b[2]-gp,H]:[0,b[3]+gp,W,H-b[3]-gp];
  var gA=el('g',{'class':'ig-atto'},svg), as=b[2]/b[3], vw=as>2.2?182:as<.9?118:158, vh=vw/as, vx=as<.9?870:999-vw, V=[vx,(as<.9?410:398)-vh/2,vw,vh], F=finestra(gA,defs,'ig-v-clip',V,b,{stati:statiDi(260)}), M=F.M; staccaCarta(F,gA);
  var sp=F.sopra, g1=el('g',null,sp), alt=clamp(b[3]*.13,20,34), lar=clamp(W*.009,5,8), ROSSO='#B5312A', ORO='#C97A12';
  var SC=[(ED[0]+CA[0])/2+2,(ED[1]+CA[1])/2+(as<.9?17:13)], est=[993,CA[1]+(as<.9?34:12)];
  var nR=nastroVivo(g1,[AN,[(AN[0]+ED[0])/2-2,AN[1]-15],[ED[0]-4.5,ED[1]+3.5]].map(M),ROSSO,lar), nP=nastroVivo(g1,[[1004,CA[1]-3],NI?[NI[0]+2,NI[1]+5]:[960,CA[1]-4],[CA[0]+24,CA[1]+1],[CA[0]+6,CA[1]-.5]].map(M),ORO,lar), nV=nastroVivo(g1,[SC,[CA[0]+32,SC[1]+(as<.9?6:2)],est].map(M),'#6D2358',lar);
  poteri(F,(as>2.2?[["IMPERO|ROMANO",856,392,'#8E2A24'],['PERSIA',988,417,'#8A5A08']]:as<.9?[["IMPERO|ROMANO",905,352,'#8E2A24'],['PERSIA',985,452,'#8A5A08']]:[["IMPERO|ROMANO",872,376,'#8E2A24'],['PERSIA',984,428,'#8A5A08']]),basso?10:W<700?11:14);
  function anello(p){ var q=M(p), g=el('g',{'class':'ig-v-assedio',transform:'translate('+xy(q)+')'},sp); el('circle',{r:basso?9:12,'class':'ig-v-anello'},g); return g; }
  var aE=anello(ED), aC=anello(CA), sc=M(SC), scontro=el('g',{'class':'ig-v-scontro',transform:'translate('+xy(sc)+')'},sp); el('circle',{r:15,'class':'ig-v-lampo'},scontro); spade(scontro,15);
  var dR=drappello(sp,'romani',alt,[[-.5,-.12],[0,.12],[.45,-.1]]), dP=drappello(sp,'arancio',alt,[[-.62,-.1],[.5,.14]],true), dV=drappello(sp,'romani',alt*.9,[[-.95,-.05],[-.45,.12]]), dG=drappello(sp,'arancio',alt*.9,[[.55,0]],true);
  luogo(sp,M(AN),'Antiochia',as<.9?8:-9,as<.9?16:5,as<.9?'start':'end','vis'); luogo(sp,M(ED),'Edessa',-8,-12,'end','vis'); luogo(sp,M(CA),'Carre',9,-13,'start','vis'); if(NI&&M(NI)[0]<b[2]-20) luogo(sp,M(NI),'Nisibi',0,-11,'middle','vis');
  /* ---------- le scene ---------- */
  var cp=el('clipPath',{id:'ig-v-sc-clip'},defs); el('rect',{x:r1(sb[0]),y:r1(sb[1]),width:r1(sb[2]),height:r1(sb[3]),rx:8},cp); var gS=el('g',{'clip-path':'url(#ig-v-sc-clip)'},svg), as2=sb[2]/sb[3];
  function scena(n,fx,fy,zu,su){ var g=el('g',{'class':'ig-f'},su||gS), z=el('g',null,g), k=Math.max(sb[2]/1350,sb[3]/900), h=900*k, w=1350*k, x0=clamp(sb[0]+sb[2]/2-fx*w,sb[0]+sb[2]-w,sb[0]), y0=clamp(sb[1]+sb[3]/2-fy*h,sb[1]+sb[3]-h,sb[1]), im=el('image',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(h),preserveAspectRatio:'none'},z); href(im,'img/infografiche/'+n);
    return {g:g,z:z,p:function(a,c){ return [x0+a*w,y0+c*h]; },zoom:function(f){ var s=1+zu*f, cx=x0+fx*w, cy=y0+fy*h; fissa(z,'transform','translate('+r1(cx*(1-s))+','+r1(cy*(1-s))+') scale('+s.toFixed(4)+')'); }}; }
  var A=[scena('valeriano/assedio.webp',.5,as2>1.6?.66:.52,.05),scena('valeriano/esercito.webp',as2<1.1?.68:.55,.5,.07),scena('valeriano/battaglia.webp',.49,.5,.08),scena('valeriano/cattura.webp',.5,.55,.06),scena('valeriano/marcia.webp',as2<1.1?.62:.55,.52,.05),scena('valeriano/sgab0.webp',.5,.5,.03),scena('valeriano/sgab1.webp',.5,.5,.03),scena('valeriano/sgab2.webp',.5,.5,.03)], fo=scena('shapur-naqsh-e-rostam.jpg',.47,.52,.04);
  /* la fotografia non ha la stessa forma delle scene: riempie il riquadro dal suo taglio */
  (function(){ var im=fo.z.firstChild; im.setAttribute('x',r1(sb[0])); im.setAttribute('y',r1(sb[1])); im.setAttribute('width',r1(sb[2])); im.setAttribute('height',r1(sb[3])); im.setAttribute('preserveAspectRatio','xMidYMid slice'); })();
  function et(q,a,c,t){ var p=q.p(a,c), e=tx(q.z,p[0],p[1],'ig-cb-et scuro vis',t,'middle'), w=largo(e)/2+6; e.setAttribute('x',r1(clamp(p[0],sb[0]+w,sb[0]+sb[2]-w))); return e; }
  et(A[0],.515,.775,'Shapur'); et(A[1],.885,.505,'Valeriano'); et(A[2],.497,.43,'Valeriano'); et(A[3],.43,.285,'Valeriano'); et(A[3],.65,.255,'Shapur'); et(A[4],.64,.45,'Valeriano'); [[5,.265,.29],[6,.43,.275],[7,.585,.145]].forEach(function(q){ et(A[q[0]],q[1],q[2],'Shapur'); et(A[q[0]],.535,.835,'Valeriano'); });
  function targa(t1,t2,forte){ var g=el('g',{'class':'ig-f'},svg), r=el('rect',{rx:7,'class':'ig-v-targa'+(forte?' forte':'')},g), a=tx(g,sb[0]+20,sb[1]+10,forte?'ig-v-targa-f':'ig-v-targa-a',t1), c=tx(g,sb[0]+20,sb[1]+10,'ig-v-targa-b',''), fa=forte?20:0; var mw=sb[2]-44, n=t2?avvolgi(c,t2,mw,15):0, h1=t1?(forte?22:30):6; if(!t1) a.textContent=''; a.setAttribute('y',r1(sb[1]+10+h1)); c.setAttribute('y',r1(sb[1]+10+h1+(t1?17:12)));
    var w=Math.max(largo(a),largo(c))+22; r.setAttribute('x',r1(sb[0]+10)); r.setAttribute('y',r1(sb[1]+10)); r.setAttribute('width',r1(Math.min(w,sb[2]-20))); r.setAttribute('height',r1(h1+(t1?6:2)+n*15+6)); return {g:g,a:a}; }
  var T2=targa('70.000','soldati romani, secondo Shapur. Qui ogni statuina ne vale cento.'), T5=targa('IPOTESI','Il racconto è del solo Lattanzio, ostile a Valeriano.',true), T6=targa('','Il trionfo di Shapur a Naqsh-e Rostam. Foto Carole Raddato, CC BY-SA 2.0, Wikimedia Commons');
  var t1=1400, t2=7400, t3=12800, t4=19400, t5=25400, t6=33400, tF=38600, tab=[0,t2,t3,t3+2700,t4,t5,t5+2500,t5+4900,t6];
  S.passo=function(t){
    var fR=E.io(fase(t,t1+200,t1+3000)), fP=E.io(fase(t,500,t1+2300)), fV=E.io(fase(t,t4,t4+4600)), qP=nP.a(fP), qR=nR.a(fR), qV=nV.a(fV), pre=t<t3;
    cls(gA,'vis',true); cls(dP.g,'vis',fP>.03&&t<t3+2500); cls(dR.g,'vis',fR>.03&&t<t3+2500); if(qP){ var uP=puntoA(nP.p,nP.L*fP*(1-.17*fP)); dP.a(t,uP[0],uP[1]+lar*.3,qP[2],fP<1); } if(qR){ var uR=puntoA(nR.p,nR.L*fR*(1-.42*fR)); dR.a(t,uR[0],uR[1]+lar*.3,qR[2],fR<1); }
    cls(aE,'vis',t>=t1+1700); cls(aC,'vis',t>=t1+1300); cls(aE,'spento',t>=t3+600); cls(aC,'spento',t>=t3+600); cls(scontro,'vis',t>=t3&&t<t4+600); cls(nP.g,'velato',t>=t4); cls(nR.g,'velato',t>=t4);
    cls(dV.g,'vis',fV>.04); cls(dG.g,'vis',fV>.04); if(qV){ var vx2=Math.min(qV[0],b[2]-alt*.7); dV.a(t,vx2,qV[1]-lar*.4,0,fV<1); dG.a(t,vx2,qV[1]-lar*.4,0,fV<1); }
    A.concat([fo]).forEach(function(q,i){ var d=tab[i], f=i<8?tab[i+1]:1e12; cls(q.g,'vis',t>=d&&t<f+450); if(t>=d-100&&t<f+900) q.zoom(clamp((t-d)/(i<8?f-d:6000),0,1.15)); });
    var fn=E.out(fase(t,t2+200,t2+2400)); scrivi(T2.a,num(Math.round(70000*fn/1000)*1000)); cls(T2.g,'vis',t>=t2+200&&t<t3); cls(T5.g,'vis',t>=t5+200&&t<t6); cls(T6.g,'vis',t>=t6+500);
  };
  S.dura=tF+2000;
  S.battute=[t1-1200,t2,t3,t4,t5,t6].map(function(tt,i){ return {t:tt,anno:'260',testo:VALERIANO.fasi[i]}; });
}

/* ---------- aiuti per le infografiche 8-10 ---------- */
/* curva morbida (Catmull-Rom) per una fila di punti: un pezzo per ogni tratto, così ogni tratto si traccia da solo */
function curvaPezzi(P){ return P.slice(0,-1).map(function(p1,i){ var p0=P[i-1]||p1, p2=P[i+1], p3=P[i+2]||p2;
  return 'M'+xy(p1)+' C'+xy([p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6])+' '+xy([p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6])+' '+xy(p2); }); }
function lungo(p){ try{ return p.getTotalLength()||1; }catch(e){ return 100; } }
function puntoA(p,l){ try{ var q=p.getPointAtLength(l); return [q.x,q.y]; }catch(e){ return [0,0]; } }
function scopri(p){ var L=lungo(p); p.style.strokeDasharray=L+' '+L; p.setAttribute('stroke-dashoffset',L); p._L=L; return p; }      // da tracciare con traccia()
function traccia(p,f){ fissa(p,'stroke-dashoffset',r1(p._L*(1-clamp(f,0,1)))); cls(p,'vis',f>0); }
function href(e,u){ e.setAttribute('href',u); e.setAttributeNS(XL,'xlink:href',u); return e; }
function grad(defs,id,stops,o){ var g=el(o&&o.r?'radialGradient':'linearGradient',o||{x1:0,y1:0,x2:0,y2:1},defs); g.setAttribute('id',id);
  stops.forEach(function(s){ el('stop',{offset:s[0],'stop-color':s[1],'stop-opacity':s[2]==null?1:s[2]},g); }); return g; }
/* un uomo piccolissimo, visto di lato (h = altezza in pixel) */
function omino(p,h,cl){ var g=el('g',{'class':'ig-omino'+(cl?' '+cl:'')},p); function q(d){ return d.replace(/-?\d*\.\d+/g,function(n){ return r1(n*h); }); }
  el('path',{d:q('M-.11 -.44 L.11 -.44 L.21 -.01 L.12 .001 L.0 -.34 L-.10 .001 L-.19 .001 Z M-.11 -.74 Q.0 -.79 .11 -.74 L.17 -.38 L-.17 -.38 Z M.05 -.74 L.11 -.73 L.27 -.50 L.22 -.46 L.04 -.64 Z M-.05 -.74 L-.04 -.62 L-.20 -.47 L-.25 -.51 L-.12 -.73 Z'),'stroke-width':r1(Math.max(.3,h*.02))},g);
  el('circle',{cx:r1(h*.015),cy:r1(-h*.875),r:r1(h*.115),'class':'ig-om-t','stroke-width':r1(Math.max(.3,h*.02))},g); return g; }

/* PROPOSTA (non applicata): funzioni nuove per js/infografiche.js, da mettere dopo omino() (riga ~734) e prima delle infografiche 11-13.
   Nessun fatto nuovo: sono solo disegni. */

/* ---------- una sagoma d'uomo, alta h pixel, piedi in (0,0), rivolta a destra (o.verso=-1: a sinistra) ----------
   o.mantello, o.elmo (di serie sì), o.scudo, o.lancia, o.arco, o.braccio:'avanti' (gesto); o.cl: classi in più (notte, porpora, oro) */
function guerriero(p,h,o){ o=o||{}; var g=el('g',{'class':'ig-gu'+(o.cl?' '+o.cl:'')},p), k=h/100, s=el('g',{transform:'scale('+r1(k*(o.verso||1)*1000)/1000+','+r1(k*1000)/1000+')'},g);
  if(o.mantello) el('path',{d:'M-6 -79 Q-23 -62 -22 -29 Q-16 -25 -9 -29 Q-13 -55 -1 -76 Z','class':'ig-gu-mant'},s);
  if(o.lancia) el('path',{d:'M-17 -3 L-6 -118 M-6 -120 l-3.6 10 l6.4 .7 Z','class':'ig-gu-asta'},s);
  el('path',{d:'M-7 -31 L-11 0 L-3 0 L0 -21 L3 0 L11 0 L7 -31 Z','class':'ig-gu-c'},s); el('path',{d:'M-8 -79 Q0 -82 8 -79 L12 -57 L11 -37 L15 -28 Q0 -24 -15 -28 L-11 -37 L-12 -57 Z','class':'ig-gu-c'},s);      // gambe e tunica: due tracciati (in uno solo l'incrocio resterebbe vuoto)
  el('circle',{cx:0,cy:-87,r:7.5,'class':'ig-gu-c'},s);
  if(o.elmo!==false) el('path',{d:'M-8.6 -87 Q-8.6 -98.5 0 -98.5 Q8.6 -98.5 8.6 -87 L10.6 -85.6 L-10.6 -85.6 Z','class':'ig-gu-c'},s);
  if(o.arco){ el('path',{d:'M5 -73 L19 -63','class':'ig-gu-braccio'},s); el('path',{d:'M19 -87 Q36 -63 19 -39','class':'ig-gu-arco'},s); el('path',{d:'M19 -87 L9 -65 L19 -39','class':'ig-gu-corda'},s); }
  else if(o.braccio==='avanti') el('path',{d:'M5 -73 Q18 -80 31 -90','class':'ig-gu-braccio'},s);
  if(o.scudo){ el('circle',{cx:7,cy:-55,r:15,'class':'ig-gu-scudo'},s); el('circle',{cx:7,cy:-55,r:3.4,'class':'ig-gu-umbone'},s); }
  /* opzioni del 7 dicembre 2026, notte, per i soldati del IV secolo (fascicolo infografiche-disegni.md, sezione 4, immagini guardate): lo scudo ovale grande dalle spalle alle
     ginocchia e il collare delle guardie del missorio di Teodosio; l'elmo a cresta con i paraguance (elmi di Berkasovo e del Wertach); il fascio di paglia o di legna sulla spalla */
  if(o.cresta) el('path',{d:'M-1.4 -98 L0 -103 L1.4 -98 Z M6.5 -88 L8.5 -79 L4.5 -80 Z','class':'ig-gu-c'},s);
  if(o.torque) el('path',{d:'M-5.5 -79.5 Q0 -75.5 5.5 -79.5','class':'ig-gu-torque'},s);
  if(o.fascio) el('path',{d:'M-17 -87 L14 -97 L17 -89 L-14 -79 Z M-13 -85 L14 -94 M-11 -81 L15 -90','class':'ig-gu-fascio'},s);
  if(o.ovale){ el('ellipse',{cx:10,cy:-50,rx:12.5,ry:29,'class':'ig-gu-scudo'},s); el('circle',{cx:10,cy:-50,r:3.6,'class':'ig-gu-umbone'},s); }
  return g; }

/* ---------- una nave da guerra vista di lato (lunga ~250 unità a s=1), linea di galleggiamento in y; prua verso +x (o.verso=-1: verso sinistra) ----------
   remi, timone, albero con sartie, vela quadra gonfia con l'ombra e le cuciture, pennone, fiamma in cima, scafo con la cinta, i fori dei remi, il parapetto, l'aplustre a poppa.
   Il rostro a prua è uno schema (Procopio dice che i Vandali «speronavano»). Restituisce {g, ponte(lx)}: il punto del ponte a lx unità dal centro. */
var SCAFO_GL='M-114 -34 Q-104 -22 -84 -21 L84 -21 Q104 -22 114 -30 L118 -10 L133 -3 L116 4 L-98 4 Q-112 -4 -114 -34 Z', NGL=0;
function galea(p,x,y,s,o){ o=o||{}; var v=o.verso||1, g=el('g',{'class':'ig-gl '+(o.cl||'roma'),transform:'translate('+r1(x)+','+r1(y)+') scale('+r1(s*v*1000)/1000+','+r1(s*1000)/1000+')'},p), k, d='';
  g.id='ig-gl-'+(++NGL);
  for(k=0;k<11;k++){ var rx=-78+k*15.5; d+='M'+r1(rx)+' -9 L'+r1(rx-13)+' 17 '; } el('path',{d:d,'class':'ig-gl-remo'},g);
  el('path',{d:'M-96 -22 L-118 15','class':'ig-gl-timone'},g); el('path',{d:'M-118 15 l-5 9 l8 2 Z','class':'ig-gl-pala'},g);
  el('path',{d:'M0 -158 L-100 -25 M0 -158 L106 -25','class':'ig-gl-sartia'},g);
  el('path',{d:'M0 -21 V-163','class':'ig-gl-albero'},g);
  if(o.vela!==false){ el('path',{d:'M-60 -144 Q0 -152 60 -144 C71 -116 67 -86 56 -66 Q0 -55 -56 -66 C-67 -86 -71 -116 -60 -144 Z','class':'ig-gl-vela'},g);
    el('path',{d:'M6 -150 Q34 -149 60 -144 C71 -116 67 -86 56 -66 Q32 -60 6 -57 Z','class':'ig-gl-vela-ombra'},g);
    el('path',{d:'M-30 -149 C-35 -112 -33 -82 -28 -59 M30 -149 C35 -112 33 -82 28 -59 M-62 -114 Q0 -122 66 -114 M-63 -86 Q0 -94 64 -86','class':'ig-gl-cucitura'},g); }
  el('path',{d:'M-67 -146 Q0 -155 67 -146','class':'ig-gl-pennone'},g); el('path',{d:'M0 -163 L21 -158.5 L0 -154 Z','class':'ig-gl-fiamma'},g);
  el('path',{d:SCAFO_GL,'class':'ig-gl-scafo'},g);
  el('path',{d:'M-108 -12 Q0 -5 117 -13','class':'ig-gl-cinta'},g);
  d=''; for(k=0;k<11;k++) d+='M'+r1(-79.8+k*15.5)+' -9 a1.8 1.8 0 1 0 3.6 0 a1.8 1.8 0 1 0 -3.6 0 '; el('path',{d:d,'class':'ig-gl-foro'},g);
  d='M-94 -27 H100'; for(k=-90;k<=96;k+=12) d+=' M'+k+' -21 V-27'; el('path',{d:d,'class':'ig-gl-parapetto'},g);
  el('path',{d:'M-114 -34 Q-127 -50 -117 -63 Q-108 -69 -104 -60 M114 -30 Q121 -40 116 -47','class':'ig-gl-orn'},g);
  return {g:g,v:v,ponte:function(lx){ return [x+lx*s*v,y-21*s]; }}; }
/* il riflesso di una nave (o di qualunque gruppo con id): la copia rovesciata sulla linea dell'acqua yA, schiacciata (k) e chiara */
function riflesso(p,src,yA,kk){ kk=kk||.5; var u=el('use',{'class':'ig-gl-rifl',transform:'translate(0,'+r1(yA*(1+kk))+') scale(1,'+(-kk)+')'},p); return href(u,'#'+src.id); }
/* una colonna di fumo che sale da (x,yb), alta hh, che piega col vento verso destra */
function colonnaFumo(p,x,yb,hh,w,seme){ var g=el('g',{'class':'ig-cb-fumo-col'},p), R=caso(seme);
  for(var i=0;i<7;i++){ var f=i/6, cx=x+f*f*hh*.45+(R()-.5)*w*.2, cy=yb-f*hh, rr=w*(.35+f*.75); el('path',{d:macchia(cx,cy,rr,rr*.62,seme+i,9),style:'opacity:'+r1((.5-f*.32)*100)/100},g); }
  return g; }

/* ---------- la nave vista dall'alto (lunghezza L pixel, prua verso +x): scafo affusolato, remi sotto i 16 pixel spariscono, ponte, vela di traverso ---------- */
function naveAlto(p,L,cl){ var g=el('g',{'class':'ig-cb-nave'+(cl?' '+cl:'')},p), w=L*.26, d='';
  if(L>=16){ for(var k=0;k<7;k++){ var x=-L*.3+k*L*.09; d+='M'+r1(x)+' '+r1(-w*.42)+' l'+r1(-L*.05)+' '+r1(-w*.6)+' M'+r1(x)+' '+r1(w*.42)+' l'+r1(-L*.05)+' '+r1(w*.6)+' '; } el('path',{d:d,'class':'ig-cb-remi'},g); }
  el('path',{d:'M'+r1(L*.5)+' 0 C'+r1(L*.32)+' '+r1(-w*.56)+' '+r1(-L*.3)+' '+r1(-w*.6)+' '+r1(-L*.45)+' '+r1(-w*.32)+' Q'+r1(-L*.53)+' 0 '+r1(-L*.45)+' '+r1(w*.32)+' C'+r1(-L*.3)+' '+r1(w*.6)+' '+r1(L*.32)+' '+r1(w*.56)+' '+r1(L*.5)+' 0 Z','class':'ig-cb-scafo'},g);
  if(L>=16) el('path',{d:'M'+r1(-L*.36)+' 0 H'+r1(L*.34),'class':'ig-cb-ponte'},g);
  el('path',{d:'M'+r1(-L*.03)+' '+r1(-w*1.05)+' Q'+r1(L*.13)+' 0 '+r1(-L*.03)+' '+r1(w*1.05)+' Q'+r1(L*.04)+' 0 '+r1(-L*.03)+' '+r1(-w*1.05)+' Z','class':'ig-cb-vela'},g);
  return g; }

/* ---------- Capo Bon, D1: la scena di Giovanni (sostituisce le righe 2293-2308 di js/infografiche.js; ib, aff, sc come prima) ---------- */
function scenaGiovanni(gD,defs,ib){
  /* 23 dicembre 2026 (l'utente: «La morte sulla barca è troppo schematica»): sette momenti ripresi dal plastico (src/plastico/navi.js, scenaG). Navi, armi e gesti sono di fantasia; i fatti sono in Procopio, Guerre III 6, 22-24 */
  var cpD=el('clipPath',{id:'ig-cb-clipD'},defs); el('rect',{x:r1(ib[0]),y:r1(ib[1]),width:r1(ib[2]),height:r1(ib[3]),rx:14},cpD);
  var g=el('g',{'clip-path':'url(#ig-cb-clipD)'},gD), z=el('g',null,g), k=Math.max(ib[2]/1300,ib[3]/1040), w=1300*k, h=1040*k, x0=ib[0]-(w-ib[2])*.3, y0=ib[1]-(h-ib[3])*.72, im=[];
  for(var i=0;i<7;i++){ var m=el('image',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(h),preserveAspectRatio:'none'},z); href(m,'img/infografiche/navi/giovanni'+i+'.webp'); im.push(m); }
  function p(a,b){ return [x0+a*w,y0+b*h]; }
  var a=p(.27,.4), b=p(.86,.34);
  return {im:im,z:z,centro:p(.3,.62),tGio:tx(g,a[0],a[1],'ig-cb-et scuro','Giovanni','middle'),tGen:tx(g,Math.min(b[0],ib[0]+ib[2]-34),b[1],'ig-cb-et scuro','Genzone','middle')};
}

/* ---------- Campi Catalaunici, C: il recinto dei carri, gli arcieri, Attila e il rogo di selle (sostituisce le righe 2059-2082) ---------- */
function carroLato(par,q,s,dietro){ var g=el('g',{'class':'ig-ca-carro'+(dietro?' dietro':''),transform:'translate('+xy(q)+') scale('+r1(s*100)/100+')'},par);
  el('path',{d:'M15 -6 L25 -2','class':'ig-ca-timone'},g);
  el('path',{d:'M-15 -3 L15 -3 L13 -12 L-13 -12 Z','class':'ig-ca-cassa'},g); el('path',{d:'M-12.5 -12 Q-12 -25.5 0 -26.5 Q12 -25.5 12.5 -12 Z','class':'ig-ca-telo'},g);
  el('path',{d:'M-6 -12 Q-6.5 -21 -4 -25.4 M6 -12 Q6.5 -21 4 -25.4','class':'ig-ca-centina'},g);
  [-8,8].forEach(function(x){ el('circle',{cx:x,cy:0,r:4.6,'class':'ig-ca-ruota'},g); el('path',{d:'M'+(x-4.2)+' 0 H'+(x+4.2)+' M'+x+' -4.2 V4.2','class':'ig-ca-raggi'},g); el('circle',{cx:x,cy:0,r:1.2,'class':'ig-ca-mozzo'},g); }); return g; }
/* il rogo di selle (Giordane 213: «si racconta»): una catasta di legna e selle di cavallo ammucchiate. Non brucia: Attila lo aveva preparato. */
function rogoSelle(p,x,y,s){ var g=el('g',{transform:'translate('+r1(x)+','+r1(y)+') scale('+r1(s*100)/100+')'},p), sel=[], R=caso(213), k;
  for(k=0;k<3;k++) el('rect',{x:-50+k*4,y:-6-k*6,width:100-k*8,height:6,rx:3,'class':'ig-ca-legno'},g);
  for(k=0;k<7;k++) el('circle',{cx:-45+k*15,cy:-3,r:3,'class':'ig-ca-legno-t'},g);
  [7,6,5,4,3,2].forEach(function(n,ri){ for(var q=0;q<n;q++){ var sx=(q-(n-1)/2)*(15-ri*.4)+(R()-.5)*4, sy=-20-ri*9.5+(R()-.5)*2.5, rot=(R()-.5)*26, sg=el('g',{transform:'translate('+r1(sx)+','+r1(sy)+') rotate('+r1(rot)+')'},g), c=el('g',{'class':'ig-ca-sella'+(ri<2?' sotto':'')},sg);
    el('path',{d:'M-12 -1 Q-14.5 -9 -9.5 -11.5 Q-7 -7.2 -3 -6.2 Q0 -5.6 3 -6.2 Q7.5 -7.2 9 -12.5 Q14.5 -10.5 12 -1 Q6 2 0 1.6 Q-6 2 -12 -1 Z','class':'ig-ca-sella-c'},c);
    el('path',{d:'M-8.5 -6.8 Q0 -3.6 8 -7.6','class':'ig-ca-sella-l'},c); el('path',{d:'M-4 1.2 q-1.2 4.6 1 7.6 M5 1.2 q1 4 -1 6.6','class':'ig-ca-sella-cinghia'},c); sel.push(c); } });
  return {g:g,sel:sel,alto:20+6*9.5+12}; }
function scenaRecinto(tav,defs,tv,oz,oriz2,ST){
  var cx=tv[0]+tv[2]*(oriz2?.6:.5), cy=oz+(tv[1]+tv[3]-oz)*(oriz2?.5:.42), rx=Math.min(tv[2]*(oriz2?.3:.44),(tv[1]+tv[3]-oz)*1.5), ry=rx*(oriz2?.3:.5), i;
  /* la luce: un chiarore sul terreno del campo (il rogo non è acceso) */
  var brace=el('ellipse',{cx:r1(cx),cy:r1(cy+ry*.05),rx:r1(rx*.78),ry:r1(ry*.95),fill:'url(#ig-ca-brace)','class':'ig-ca-brace',opacity:ST?.85:0},tav);
  var NC=24, cDietro=[], cDavanti=[]; for(i=0;i<NC;i++){ var a=i/NC*Math.PI*2, p=[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry], d=Math.sin(a)<0; (d?cDietro:cDavanti).push({p:p,s:(.72+.28*(Math.sin(a)+1)/2)*Math.max(.7,rx/220),y:p[1]}); }
  cDietro.sort(function(a,b){ return a.y-b.y; }).forEach(function(c){ carroLato(tav,c.p,c.s,true); });
  var sS=Math.max(.7,rx/(oriz2?260:170)), sR=sS*(oriz2?1.9:1.7), yR=cy+(oriz2?14:12)*sS;      // il rogo grande, al centro del recinto (24 novembre 2026, l'utente: «il rogo delle selle deve essere visibile»; 7 dicembre 2026 ancora più grande, da 1,55 e 1,4)
  el('ellipse',{cx:r1(cx),cy:r1(yR+2*sR),rx:r1(62*sR),ry:r1(9*sR),'class':'ig-ca-rogo-ombra'},tav);
  var R=rogoSelle(tav,cx,yR,sR);
  /* Attila, a sinistra del rogo; il nome sopra la testa, dove nessuno lo copre */
  var hA=Math.max(36,56*sS), xA=oriz2?cx-52*sR-20*sS:cx-40*sR, yA=oriz2?yR:yR+22*sS, attila=el('g',{'class':'ig-ca-attila'+(ST?' vis':''),transform:'translate('+r1(xA)+','+r1(yA)+')'},tav);      // sul telefono in piedi, davanti al rogo: a sinistra toccava un carro e un arciere
  guerriero(attila,hA,{cl:'notte oro',mantello:true,elmo:false}); tx(attila,0,-hA-8,'ig-ca-et-n vis','Attila','middle');
  /* gli arcieri, lungo i carri e lontani dal centro: tirano verso fuori */
  var arcieri=[]; [[-.8,-.18],[.78,-.22],[-.66,.42],[.62,.46],[.9,.16],[.12,.7]].forEach(function(q,ii){ var p=[cx+q[0]*rx,cy+q[1]*ry], v=q[0]<0?-1:1, g=el('g',{transform:'translate('+xy(p)+')'},tav);
    guerriero(g,Math.max(22,30*sS),{verso:v,cl:'notte',arco:true});
    var fr=el('line',{x1:r1(v*6*sS),y1:r1(-17*sS),x2:r1(v*24*sS),y2:r1(-23*sS),'class':'ig-ca-dardo'},g); fr.style.animationDelay=(-ii*.31).toFixed(2)+'s'; arcieri.push(g); });
  cDavanti.sort(function(a,b){ return a.y-b.y; }).forEach(function(c){ carroLato(tav,c.p,c.s,false); });
  /* il cartellino del rogo, a destra in alto, con il suo filo: «pronto, non acceso» (Giordane 213: construxisse pyram; nessuno lo accende) */
  var tRogo=el('g',{'class':'ig-ca-et-rogo'+(ST?' vis':'')},tav), ya=yR-R.alto*sR, lato=oriz2, xe=cx+44*sR, ye=ya-10*sS;
  var tR1=tx(tRogo,xe+5,ye,'ig-ca-et-n vis grande','il rogo di selle','start'), tR2=tx(tRogo,xe+5,ye+16,'ig-ca-et-sotto','pronto, non acceso · «si racconta»','start');
  if(lato&&xe+5+Math.max(largo(tR1),largo(tR2))>tv[0]+tv[2]-12) lato=false;      // se a destra non c'è posto (telefono in piedi o coricato), sopra il rogo, centrato
  if(!lato){ ye=ya-34; [tR1,tR2].forEach(function(t,j){ t.setAttribute('x',r1(cx)); t.setAttribute('y',r1(ye+j*16)); t.setAttribute('text-anchor','middle'); }); }
  tRogo.insertBefore(el('path',{d:lato?'M'+r1(cx+24*sR)+' '+r1(ya+12*sR)+' L'+r1(xe)+' '+r1(ye+8):'M'+r1(cx)+' '+r1(ye+22)+' L'+r1(cx)+' '+r1(ya+6*sR),'class':'ig-ca-filo'},null),tR1);
  /* il corteo di Teodorico, in primo piano: sei uomini col mantello e la bara, due fiaccole */
  var corteo=el('g',{'class':'ig-ca-corteo'+(ST?' vis':'')},tav), ycort=tv[1]+tv[3]-(oriz2?22:18), hcort=Math.max(22,Math.min(34,tv[3]*.08)), xc0=tv[0]+tv[2]*(oriz2?.36:.6);
  el('path',{d:'M'+r1(xc0+hcort*.3)+' '+r1(ycort-hcort*.74)+' h'+r1(hcort*3.6)+' l'+r1(-hcort*.2)+' '+r1(hcort*.14)+' h'+r1(-hcort*3.2)+' Z','class':'ig-ca-bara'},corteo);
  el('path',{d:'M'+r1(xc0+hcort*.6)+' '+r1(ycort-hcort*.74)+' q'+r1(hcort*1.4)+' '+r1(-hcort*.34)+' '+r1(hcort*3)+' 0 l'+r1(hcort*.1)+' '+r1(hcort*.3)+' h'+r1(-hcort*3.2)+' Z','class':'ig-ca-drappo'},corteo);
  for(i=0;i<6;i++){ var gg=el('g',{transform:'translate('+r1(xc0+i*hcort*.78)+','+r1(ycort)+')'},corteo); guerriero(gg,hcort,{verso:-1,cl:'notte oro',mantello:true,elmo:false}); }
  [0,5].forEach(function(k){ var t0=xc0+k*hcort*.78-hcort*.12; el('line',{x1:r1(t0),y1:r1(ycort-hcort*.62),x2:r1(t0-3),y2:r1(ycort-hcort*1.28),'class':'ig-ca-torcia'},corteo); el('circle',{cx:r1(t0-3),cy:r1(ycort-hcort*1.36),r:3,'class':'ig-ca-fiammella'},corteo); });
  var tCort=tx(corteo,xc0-hcort*.4,ycort-hcort*.3,'ig-ca-et-n','verso Tolosa','end');
  return {brace:brace,sel:R.sel,attila:attila,arcieri:arcieri,tRogo:tRogo,corteo:corteo,cx:cx,cy:cy,rx:rx,ry:ry};
}

/* ======================================================================
   8. Ponte Milvio (312)
   Aggiunta il 23 novembre 2026. Quattro quadri: la marcia sulla carta della pagina (RM_MAPPA, col rilievo), lo schieramento e la rotta sulla pianta del modello
   (RM_TOPO: Tevere, mura, via Flaminia), i due racconti del segno, le tre versioni del ponte e l'iscrizione dell'arco. Fatti e citazioni vengono solo da ciò che la pagina
   già annota: le città della marcia accanto a SCENE_CARTA[312] in js/dati.js (Panegirico del 313, Pan. Lat. XII: «a Rheno ad Alpes» 5, 4, una città «sub ipsis Alpium iugis» presa
   d'assalto 5, 4-6, «Taurinatibus campis» 6, 4, Milano 7, 5, l'assedio di Verona 8-10, la resa di Aquileia 11, 1; Nazario, Pan. Lat. IV del 321: Susa 17, 3 e 21, 1, Torino 22, 1,
   Brescia 25, 1, Verona 25-26, «te, Aquileia, te, Mutina» 27, 1; Aurelio Vittore 40, 23: Saxa Rubra, nove miglia da Roma); lo schieramento «a tergo Tiberi amne» e la rotta
   «angustiis Mulvii pontis» (Panegirico del 313, 16, 3 e 17, 1) e la fuga di Massenzio (Lattanzio 44, 9) dal commento della messa in scena milvio in js/scene-tappe.js; il sogno, la croce
   luminosa e i tre ponti dal riquadro degli storici e dalle voci della tappa 312 (Lattanzio 44, 5 e 9; Eusebio, Vita di Costantino I 28 e Storia ecclesiastica IX 9) e dal commento
   della passerella in js/mura.js (Zosimo II 15-16); l'iscrizione dell'arco (CIL VI 1139, «instinctu divinitatis mentis magnitudine») e il Cronografo del 354 dalle note in testa a js/dati.js.
   Schemi, detti nel disegno e nelle avvertenze: la partenza da Treviri (ipotesi: era la residenza di Costantino), le linee fra le città (la strada esatta non è scritta), il tracciato
   da Modena a Roma, lo schieramento e la rotta, il segno sugli scudi (disegnato dalla descrizione di Lattanzio), la forma dei tre ponti e dell'arco. */
var MILVIO={ titolo:"Ponte Milvio", sotto:"312: la marcia di Costantino, la battaglia, il segno divino e il ponte secondo le fonti",
  fasi:[["312","Costantino scende «dal Reno alle Alpi». Si ipotizza che sia partito da Treviri, dove risiedeva."],
    ["312","Ai piedi delle Alpi prende d'assalto Susa, poi passa per Torino, Milano e Brescia. Sono le città citate nei panegirici, discorsi celebrativi, del 313 e del 321."],
    ["312","Verona è assediata. Aquileia si arrende. Nazario nomina anche Modena."],
    ["312","Le fonti non precisano quale strada percorra da Modena a Roma: il tracciato sulla carta è indicativo."],
    ["28 ottobre","Secondo il panegirico del 313, l'esercito di Massenzio si schiera con il Tevere alle spalle. Aurelio Vittore colloca la battaglia a Saxa Rubra, circa nove miglia da Roma."],
    ["28 ottobre","Sconfitto, Massenzio fugge verso il ponte. Spinto dalla folla dei soldati in fuga, precipita nel Tevere e annega."],
    ["Lattanzio","Lattanzio, che scrive verso il 315, racconta di un sogno avuto da Costantino la notte prima della battaglia. L'imperatore fa tracciare il segno di Cristo sugli scudi dei soldati."],
    ["Eusebio","Eusebio, che scrive dopo il 337, racconta che durante la marcia, verso mezzogiorno, Costantino vede una croce luminosa sopra il sole con la scritta «Con questo vinci». Poi, in sogno, apprende come usare quel segno."],
    ["Lattanzio","Le fonti descrivono il ponte in modi diversi. Secondo Lattanzio, quello alle spalle di Massenzio viene tagliato: durante la fuga lo trova «interrotto»."],
    ["Eusebio","Secondo Eusebio, nella Storia ecclesiastica, si tratta di un ponte di barche. Si spezza e affonda: prima Massenzio e poi le sue guardie finiscono in acqua."],
    ["Zosimo","Secondo Zosimo, il ponte è formato da due metà di legno, unite al centro da elementi di ferro che dovevano essere rimossi quando l'esercito di Costantino fosse arrivato a metà del ponte. Vi passano invece i soldati in fuga. Le travi cedono sotto il loro peso e la corrente trascina via Massenzio e gli altri."],
    ["L'arco","Sull'arco che il Senato dedica a Costantino, la vittoria è attribuita all'«ispirazione della divinità», senza nominarla."]],
  fonte:"Panegirico del 313 e panegirico di Nazario del 321 (Panegirici latini XII e IV) per le città della marcia; Aurelio Vittore 40, 23 per Saxa Rubra; Lattanzio, La morte dei persecutori 44 (verso il 315); Eusebio, Vita di Costantino I 28 (dopo il 337) e Storia ecclesiastica IX 9, 5-7; Zosimo II 15-16; l'iscrizione dell'arco di Costantino (CIL VI 1139); il Cronografo del 354 per la data. La partenza da Treviri è un'ipotesi; le linee uniscono le città nominate, ma il percorso esatto non è noto, e da Modena a Roma il tracciato è uno schema. I confini fra i quattro imperatori seguono le province della carta e sono approssimativi; a chi andasse la Rezia, a nord delle Alpi, è incerto. Il colore delle terre prese durante la marcia segue le città nominate. Lo schieramento, la rotta, le vesti, il segno sugli scudi e i tre ponti sono ricostruzioni schematiche: le fonti non precisano quantità, posizioni o forme. Le truppe di Costantino sono in rosso, quelle di Massenzio in viola solo per distinguerle. Ogni scena dei ponti segue il racconto della relativa fonte." };
/* una tavola del plastico in un riquadro: riempie bx tenendo al centro il punto (fx,fy) dell'immagine (1350 x 900); p(a,c) porta un punto dell'immagine in pixel, zoom(f) la avvicina piano */
function quadroPl(par,src,bx,fx,fy,zu){ var g=el('g',{'class':'ig-f'},par), z=el('g',null,g), k=Math.max(bx[2]/1350,bx[3]/900), w=1350*k, h=900*k, x0=clamp(bx[0]+bx[2]/2-fx*w,bx[0]+bx[2]-w,bx[0]), y0=clamp(bx[1]+bx[3]/2-fy*h,bx[1]+bx[3]-h,bx[1]), im=el('image',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(h),preserveAspectRatio:'none'},z); href(im,'img/infografiche/'+src);
  return {g:g,z:z,p:function(a,c){ return [x0+a*w,y0+c*h]; },zoom:function(f,dx){ var s=1+(zu||0)*f, cx=x0+fx*w, cy=y0+fy*h; fissa(z,'transform','translate('+r1(cx*(1-s)+(dx||0))+','+r1(cy*(1-s))+') scale('+s.toFixed(4)+')'); },
    et:function(a,c,t,cl){ var q=[x0+a*w,y0+c*h], e=tx(z,q[0],q[1],'ig-cb-et scuro '+(cl==null?'vis':cl),t,'middle'), m=largo(e)/2+6; e.setAttribute('x',r1(clamp(q[0],bx[0]+m,bx[0]+bx[2]-m))); return e; }}; }
/* le linguette in alto: chi racconta, con quella accesa */
function linguette(par,x,y,w,nomi,h){ var gp=6, lw=(w-gp*(nomi.length-1))/nomi.length; h=h||34; var l=nomi.map(function(n,i){ var g=el('g',{'class':'ig-ling'},par), X=x+i*(lw+gp); el('rect',{x:r1(X),y:r1(y),width:r1(lw),height:h,rx:8},g); tx(g,X+lw/2,y+(n[1]?h*.44:h*.62),'ig-ling-a',n[0],'middle'); if(n[1]){ var b=tx(g,X+lw/2,y+h*.82,'ig-ling-b',n[1],'middle'); if(largo(b)>lw-6) b.style.fontSize='10px'; } return g; }); return function(k){ l.forEach(function(g,i){ cls(g,'ora',i===k); }); }; }
/* come nastroVivo, ma a trattini: il cammino che le fonti non dicono */
function nastroTratti(par,pts,col,lar){ var g=el('g',{'class':'ig-nastro'},par), p=el('path',{d:pts.length>2?curvaPezzi(pts).join(' '):'M'+xy(pts[0])+' L'+xy(pts[1]),fill:'none',stroke:'none'},g), L=lungo(p), n=Math.max(2,Math.round(L/(lar*2.5))), D=[], u, i;
  for(i=0;i<n;i++){ var a=puntoA(p,L*(i+.18)/n), b=puntoA(p,L*(i+.72)/n), d='M'+xy(a)+' L'+xy(b), q=el('g',{'class':'ig-f'},g); el('path',{d:d,'class':'ig-nastro-b','stroke-width':r1(lar+3)},q); el('path',{d:d,'class':'ig-nastro-l','stroke-width':r1(lar*.85),style:'stroke:'+col},q); D.push(q); }
  u=el('path',{d:'M'+r1(lar*1.5)+' 0 L'+r1(-lar*1.15)+' '+r1(-lar*1.35)+' L'+r1(-lar*.6)+' 0 L'+r1(-lar*1.15)+' '+r1(lar*1.35)+' Z','class':'ig-nastro-p'},g); u.style.fill=col;
  return {g:g,p:p,L:L,a:function(f){ cls(g,'vis',f>.01); if(f<=.01) return null; var q=puntoA(p,L*f), z=puntoA(p,Math.max(0,L*f-6)), an=Math.atan2(q[1]-z[1],q[0]-z[0])*180/Math.PI; D.forEach(function(e,i){ cls(e,'vis',(i+.8)/n<=f-lar/L); }); fissa(u,'transform','translate('+xy(q)+') rotate('+r1(an)+')'); return [q[0],q[1],an]; }}; }
/* Rifatta il 23 dicembre 2026 (l'utente: «fai vedere i confini dell'impero. Migliora la battaglia e la legenda»): prima l'Impero diviso fra quattro imperatori, poi la marcia con le terre che cambiano padrone, la battaglia a
   statuine attorno al ponte (campoVivo, Tevere e Flaminia dalla topografia della pagina), il segno e i tre ponti dal plastico (src/plastico/milvio.js).
   La divisione del 312, letta nelle voci «Maxentius», «Constantine the Great», «Licinius», «Maximinus Daza» della Wikipedia inglese: Costantino Britannia, Gallia e Spagna; Massenzio Italia, isole e Africa; Licinio i Balcani;
   Massimino Daia l'Asia Minore, l'Oriente e l'Egitto (l'Asia Minore dal 311). La Rezia è incerta: Zosimo (II 14) dice che Massenzio la voleva, quindi non era sua; qui sta con Licinio */
var IMP312={}; [['costantino','britannia galles gallia bretagna belgica soissons aquitania alvernia provenza settimania burgundia sapaudia hispania gallaecia asturie marca spania baleari'],['massenzio','italia_nord liguria venezia ravenna bolognese spoleto pentapoli roma campania napoli benevento salento otranto calabria bruzio sicilia sardegna corsica africa numidia mauri mauretania'],
  ['licinio','rezia carantania pannonia dalmazia balcani tracia mesia_inf mesia_sup creta'],['massimino','anatolia levante nisibi egitto']].forEach(function(q){ q[1].split(' ').forEach(function(r){ IMP312[r]='imp:'+q[0]; }); });
function disegnaMilvio(svg,S,W,H){
  var G=window.RM_MAPPA, TP=window.RM_TOPO; if(!G||!G.citta||!TP||!TP.fiume) return;
  var oriz=W/H>=1.15, basso=oriz&&H<420, pad=oriz?20:12, defs=el('defs',null,svg), i, j;
  var CI=function(c){ var q=G.citta[c]||(G.luoghi||{})[c]; return q?[q.x,q.y]:null; };
  var T={a1:1400,z:6600,a2:10600,a3:15600,a4:20600,b1:26400,b2:33800,s1:41800,s2:48800,c1:56800,c2:63200,c3:69400,d1:76000}; T.fin=T.d1+8400;
  var ROSSO='#B5312A', VIOLA='#7A3C9E';
  grad(defs,'ig-m-marmo',[[0,'#F7F2E7'],[1,'#E2D8C4']]);
  grad(defs,'ig-m-alba',[[0,'#6FA3CC'],[.5,'#BFD6DC'],[.78,'#F6E4B4',.92],[1,'#F6E4B4',0]]);
  grad(defs,'ig-m-sole',[[0,'#FFFDF4'],[.42,'#FFE9AE',.95],[1,'#FFD987',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-m-luce',[[0,'#FFFFFF',.98],[.4,'#FFF6DC',.6],[1,'#FFE9B8',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-m-lume',[[0,'#FFC870',.55],[.5,'#FFB04E',.2],[1,'#FFA040',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-m-buiog',[[0,'#0B1226',.55],[.4,'#0B1226',.1],[1,'#0B1226',.35]]);

  /* ---------- A0. l'Impero dei quattro ---------- */
  var gZ=el('g',{'class':'ig-atto'},svg), h0=oriz?Math.min(W/1.526,H-(basso?96:122)):W/1.526, vh0=870*h0/W, V0=[122,50+(570-vh0)*.42,870,vh0], stat=Object.assign({},statiDi(312),IMP312), F0=finestra(gZ,defs,'ig-m-clip0',V0,[0,0,W,h0],{stati:stat}); staccaCarta(F0,gZ);
  var PO=poteri(F0,[['COSTANTINO',272,262,'#7E1F18'],['MASSENZIO',452,408,'#55237A'],['LICINIO',622,300,'#3D6126'],['MASSIMINO|DAIA',812,392,'#1F4F7E']],W<420?10.5:basso?12.5:17); PO.forEach(function(t){ t.classList.add('ig-f'); t.style.opacity=''; });
  luogo(F0.sopra,F0.C('roma'),'Roma',8,4,'start','vis roma');
  var CHI=[['romani','Costantino','Britannia, Gallia, Spagna','#B5312A'],['viola','Massenzio','Roma, Italia, isole, Africa','#7A3C9E'],['verdi','Licinio','Balcani','#4F7A34'],['goti','Massimino Daia','Asia Minore, Oriente, Egitto','#2F6DA6']], rCHI=CHI.map(function(q,k){ var g=el('g',{'class':'ig-f'},gZ), cw=oriz?W/4:W, x=oriz?k*cw:0, y=oriz?h0+(H-h0)/2:h0+(H-h0)*(k+.5)/4, a=oriz?basso?38:62:40, tX=x+(oriz?basso?32:58:52);
    if(k&&oriz) el('line',{x1:r1(x),x2:r1(x),y1:r1(h0+14),y2:r1(H-14),'class':'ig-m-filo'},g); if(!oriz&&k) el('line',{x1:12,x2:W-12,y1:r1(y-(H-h0)/8),y2:r1(y-(H-h0)/8),'class':'ig-m-filo'},g);
    figurina(g,q[0],'fermo',1,x+(oriz?basso?17:32:28),y+a*.42,a); var n=tx(g,tX,y-(oriz?basso?14:16:5),'ig-m-chi',basso?q[1].split(' ')[0]:q[1]); n.style.fill=q[3]; if(basso||!oriz) n.style.fontSize='14px'; while(largo(n)>cw-(tX-x)-4&&parseFloat(n.style.fontSize||17)>9.5) n.style.fontSize=(parseFloat(n.style.fontSize||17)-1)+'px'; var s=el('text',{x:r1(tX),y:r1(y+(oriz?basso?1:3:12)),'class':'ig-m-chi-t'},g); avvolgi(s,q[2],cw-(tX-x)-6,basso?13:15); return g; });

  /* ---------- A. la marcia ---------- */
  var gA=el('g',{'class':'ig-atto'},svg), vh=oriz?200:208, vw=vh*W/H, V=[oriz?446-vw/2:532-vw,165,vw,vh], F=finestra(gA,defs,'ig-m-clip',V,[0,0,W,H],{stati:stat}), M=F.M, sA=F.sopra; staccaCarta(F,gA);
  poteri(F,[['COSTANTINO',oriz?352:398,oriz?214:248,'#7E1F18'],['MASSENZIO',oriz?526:516,oriz?343:347,'#55237A'],['LICINIO',oriz?540:512,oriz?240:224,'#3D6126']],basso?11:W<420?11:16);
  var R=['treviri','susa','torino','milano','brescia','verona','modena','rimini','narni','roma'].map(CI); if(R.some(function(p){ return !p; })) return;
  var lar=clamp(W*.01,5,8), alt=basso?26:oriz?38:28, gN=el('g',null,sA), n1=nastroTratti(gN,[R[0],[(R[0][0]+R[1][0])/2-7,(R[0][1]+R[1][1])/2],R[1]].map(M),ROSSO,lar), n2=nastroVivo(gN,R.slice(1,7).map(M),ROSSO,lar), n3=nastroTratti(gN,R.slice(6).map(M),ROSSO,lar), dr=drappello(sA,'romani',alt,[[-.5,-.14],[0,.1],[.46,-.12]]);
  /* a che punto del nastro sta ogni città */
  function quota(p,L,c){ var m=1e9, b=0; for(var k=0;k<=160;k++){ var q=puntoA(p,L*k/160), d=Math.hypot(q[0]-c[0],q[1]-c[1]); if(d<m){ m=d; b=k/160; } } return b; }
  var KM=[1,2,3,4,5,6].map(function(k){ return quota(n2.p,n2.L,M(R[k])); }), orari=[T.a2,T.a2+900,T.a2+2100,T.a2+3300,T.a3+900,T.a3+3600];
  var NOMI=[['treviri','Treviri',10,-6,'start',T.z],['susa','Susa',-9,12,'end',T.a2],['torino','Torino',-2,19,'middle',orari[1]],['milano','Milano',-4,-11,'middle',orari[2]],['brescia','Brescia',2,18,'middle',orari[3]],['verona','Verona',4,-12,'middle',orari[4]],['aquileia','Aquileia',9,-6,'start',T.a3+2300],['modena','Modena',-10,9,'end',orari[5]],['roma','Roma',11,6,'start',T.z]], citta=NOMI.map(function(n){ return {g:luogo(sA,M(CI(n[0])),n[1],n[2],n[3],n[4],n[0]==='roma'?'roma grande':''),t:n[5]}; });
  var assV=el('g',{'class':'ig-v-assedio',transform:'translate('+xy(M(CI('verona')))+')'},sA); el('circle',{r:basso?9:12,'class':'ig-v-anello'},assV);
  var REG=[['Treviri',"la partenza: un'ipotesi",'era la residenza di Costantino',T.z],['Le Alpi','«dal Reno alle Alpi»','Panegirico del 313, 5',T.z+2300],['Susa',"presa d'assalto",'Panegirico del 313, 5; Nazario 17 e 21',T.a2],['Torino','«nei campi di Torino»','Panegirico del 313, 6; Nazario 22',orari[1]],['Milano','','Panegirico del 313, 7',orari[2]],['Brescia','','Nazario 25',orari[3]],
    ['Verona','assediata','Panegirico del 313, 8-10; Nazario 25-26',orari[4]],['Aquileia','si arrende','Panegirico del 313, 11',T.a3+2300],['Modena','','Nazario 27',orari[5]],['Verso Roma','percorso ignoto','schema',T.a4+200],['Roma','28 ottobre 312','Cronografo del 354',T.a4+3900]];
  var cw=basso?192:oriz?262:186, ch=basso?62:oriz?76:74, cx0=10, cy0=H-ch-10, gCa=el('g',{'class':'ig-f'},gA); el('rect',{x:cx0,y:r1(cy0),width:cw,height:ch,rx:8,'class':'ig-v-targa'},gCa); var cN=tx(gCa,cx0+12,cy0+(oriz&&!basso?27:21),'ig-m-chi',''), cO=tx(gCa,cx0+12,cy0+(oriz&&!basso?46:37),'ig-m-nota',''), cF=el('text',{x:cx0+12,y:r1(cy0+(oriz&&!basso?64:52)),'class':'ig-m-chi-t'},gCa), ultimo=-1; if(!oriz||basso){ cN.style.fontSize='16px'; cF.style.fontSize='10.5px'; }
  var avvA=tx(gA,W-10,19,'ig-m-avverte su-carta','a trattini, il percorso ignoto','end');
  var PRESE=[[['liguria','italia_nord'],orari[2]],[['venezia'],T.a3+2300],[['bolognese','ravenna'],orari[5]]];

  /* ---------- B. la battaglia attorno al ponte ---------- */
  var gB=el('g',{'class':'ig-atto'},svg), sh=basso?72:oriz?126:122, fb=[0,0,W,H-sh], kp=W/(W<420?108:170), B0=[-152,-480], U=[-67,10], lu=Math.hypot(U[0],U[1]); U=[U[0]/lu,U[1]/lu]; var N=[U[1],-U[0]]; if(N[1]>0) N=[-N[0],-N[1]];      // U lungo il fiume, N verso nord
  var PV=[B0[0]-W/kp/2+(oriz?4:8),B0[1]-fb[3]/kp*.73]; function Pp(p){ return [(p[0]-PV[0])*kp,(p[1]-PV[1])*kp]; } function piu(p,a,b){ return [p[0]+U[0]*a+N[0]*b,p[1]+U[1]*a+N[1]*b]; } function Q(a,b){ return Pp(piu(B0,a,b)); }
  var hS=basso?19:oriz?31:23, hu=hS/kp, bw=4*.56*hu+1.3, hw=W/kp/2, nB=Math.max(2,Math.floor((hw-bw*.35)/bw)), aN=Math.atan2(N[1],N[0])*180/Math.PI, aS=aN+180, Ln=fb[3]/kp;
  var fiu=TP.fiume.map(Pp), arco=[0]; for(i=1;i<fiu.length;i++) arco.push(arco[i-1]+Math.hypot(fiu[i][0]-fiu[i-1][0],fiu[i][1]-fiu[i-1][1]));
  var s0=0, mB=1e9, b0=Pp(B0); for(i=1;i<fiu.length;i++){ var a=fiu[i-1], b=fiu[i], dx=b[0]-a[0], dy=b[1]-a[1], l2=dx*dx+dy*dy||1, kk=clamp(((b0[0]-a[0])*dx+(b0[1]-a[1])*dy)/l2,0,1), d0=Math.hypot(a[0]+dx*kk-b0[0],a[1]+dy*kk-b0[1]); if(d0<mB){ mB=d0; s0=arco[i-1]+kk*Math.sqrt(l2); } }
  function sulFiume(s){ for(var i=1;i<arco.length;i++) if(arco[i]>=s){ var f=(s-arco[i-1])/((arco[i]-arco[i-1])||1); return [lerp(fiu[i-1][0],fiu[i][0],f),lerp(fiu[i-1][1],fiu[i][1],f)]; } return fiu[fiu.length-1]; }
  function dF(q){ var m=1e9; for(var i=1;i<fiu.length;i++) m=Math.min(m,distSeg(q,fiu[i-1],fiu[i])); return m; }
  var FL=[]; for(var ss=s0-W*.8;ss<=s0+W*.9;ss+=W/60) FL.push(sulFiume(ss)); FL=FL.map(function(p,k){ var a=FL[Math.max(0,k-1)], b=FL[Math.min(FL.length-1,k+1)], c=FL[Math.max(0,k-2)], d=FL[Math.min(FL.length-1,k+2)]; return [(p[0]*2+a[0]+b[0]+c[0]+d[0])/6,(p[1]*2+a[1]+b[1]+c[1]+d[1])/6]; });
  var via=(TP.strade[0]||[]).map(Pp), acque=[];
  function linea(x,L,c,w,dx,dy){ x.strokeStyle=c; x.lineWidth=w; x.beginPath(); L.forEach(function(p,k){ if(k) x.lineTo(p[0]+(dx||0),p[1]+(dy||0)); else x.moveTo(p[0]+(dx||0),p[1]+(dy||0)); }); x.stroke(); }
  var VV=campoVivo(S,svg,gB,fb,{alto:hS,parti:['romani','viola'],finche:[T.b1-900,T.s1+700],terra:{seme:312,a:'#E3D9A2',b:'#BDB673',s:.9,colli:[[.12,.16,.16,.1],[.9,.2,.13,.09],[.2,.93,.14,.07],[.82,.92,.15,.08]].map(function(q){ return [q[0]*W,q[1]*fb[3],q[2]*W,q[3]*fb[3],kp*2.2]; })},
    dipingi:function(x,C){ x.lineCap=x.lineJoin='round'; linea(x,via,'#A48C58',Math.max(4,2.1*kp)); linea(x,via,'#F0E4C2',Math.max(2.6,1.45*kp));
      linea(x,FL,'rgba(70,56,24,.30)',13.6*kp,0,kp*.5); linea(x,FL,'#94814F',12.6*kp); linea(x,FL,'#C2AC74',11.6*kp,0,-kp*.25); linea(x,FL,'#1F6675',10*kp); linea(x,FL,'#2F8391',8.8*kp,0,kp*.4); linea(x,FL,'#48A0A8',5.6*kp,0,kp*.9); linea(x,FL,'rgba(160,220,215,.35)',1.6*kp,0,kp*2);
      /* il ponte di pietra, dall'alto: pile coi rostri, piano, parapetti */
      var A=Q(0,10.5), B=Q(0,-10.5), w=2.1*kp, i; x.lineCap='butt'; linea(x,[A,B],'rgba(12,40,50,.42)',w*2.1,kp*1.5,kp*1.1); for(i=-2;i<=2;i++){ var p=Q(0,i*3.6); x.fillStyle='#8C7F66'; x.beginPath(); x.ellipse(p[0],p[1],w*1.75,kp*.62,Math.atan2(U[1],U[0]),0,7); x.fill(); }
      linea(x,[A,B],'#7A6D55',w*2.05); linea(x,[A,B],'#E0D5BB',w*1.72); linea(x,[A,B],'#C9BC9D',w*1.18); x.strokeStyle='rgba(110,96,70,.45)'; x.lineWidth=.8; for(i=-10;i<=10;i+=1.05){ var c=Q(0,i), l=[U[0]*w*.58,U[1]*w*.58]; x.beginPath(); x.moveTo(c[0]-l[0],c[1]-l[1]); x.lineTo(c[0]+l[0],c[1]+l[1]); x.stroke(); }
      var Rn=caso(28), mt=hS*.5; for(i=0;i<130;i++){ var q=[Rn()*W,Rn()*fb[3]], cella=i%3?12+i%2:8+Math.floor(Rn()*4); if(dF(q)<(cella<12?9.5:7.6)*kp) continue; if(via.some(function(v,k){ return k&&distSeg(q,via[k-1],v)<3.4*kp; })) continue; var un=[(q[0]/kp+PV[0]-B0[0]),(q[1]/kp+PV[1]-B0[1])], nn=un[0]*N[0]+un[1]*N[1]; if(nn>6&&cella<12) continue; if(cella<12) C.ombra(x,q[0],q[1],mt*1.1,mt*.36); C.cosa(x,cella,q[0],q[1],cella<12?mt:mt*.75); } },
    sotto:function(x,t){ x.lineCap='round'; x.strokeStyle='rgba(225,246,240,.5)'; x.lineWidth=Math.max(1,kp*.28); x.beginPath(); for(var i=0;i<46;i++){ var f=((i*.618+t/52000)%1), s=s0-W*.75+f*W*1.55, o=((i*7)%9-4)*.95*kp, p=sulFiume(s), q=sulFiume(s+kp*(1.4+(i%4)*.5)); if(p[0]<-20||p[0]>W+20) continue; x.moveTo(p[0],p[1]+o); x.lineTo(q[0],q[1]+o); } x.stroke(); },
    sopra:function(x,t){ acque.forEach(function(a){ var f=(t-a.t)/1500; if(f<0) return; if(f<1){ x.strokeStyle='rgba(255,255,255,'+((1-f)*.9).toFixed(2)+')'; x.lineWidth=1.6; [.3,.75].forEach(function(o){ var r=(o+f)*hS*.42*a.k; x.beginPath(); x.ellipse(a.p[0],a.p[1],r,r*.5,0,0,7); x.stroke(); }); x.fillStyle='rgba(255,255,255,'+(1-f).toFixed(2)+')'; for(var i=0;i<6;i++){ var an=i*1.05+a.t, d=f*hS*.55*a.k; x.beginPath(); x.arc(a.p[0]+Math.cos(an)*d,a.p[1]+Math.sin(an)*d*.4-Math.sin(f*3.14)*hS*.5*a.k,1.5*a.k,0,7); x.fill(); } }
      var g=(t-a.t)/3600; if(g<1){ var q=sulFiume(a.s+g*hS*2.2), al=1-g*g; x.globalAlpha=al; x.fillStyle='rgba(235,250,246,.8)'; x.beginPath(); x.ellipse(q[0],q[1]+a.o,hS*.24,hS*.1,0,0,7); x.fill(); x.fillStyle=a.k>1?'#7E1F6A':'#6C3A92'; x.beginPath(); x.ellipse(q[0],q[1]+a.o-hS*.03,hS*.14,hS*.09,0,0,7); x.fill(); x.fillStyle=a.k>1?'#E8C04A':'#C9CCD2'; x.beginPath(); x.arc(q[0],q[1]+a.o-hS*.12,hS*.085,0,7); x.fill(); x.globalAlpha=1; } }); }});
  /* le schiere: numeri e posti sono uno schema */
  var t1=T.b1+4600;
  for(i=-nB;i<=nB;i++) for(j=0;j<2;j++) (function(i,j){ var a=i*bw+(j?bw*.32:0), b0=[34,21][j]-(oriz?0:1), dentro=Math.abs(i)<=1, tr=T.b2+(j?0:500)+Math.abs(i)*120, sp=Q(a,b0);
      var u=VV.schiera({p:'viola',t:'f',n:[3,4],passo:[.62,.56],seme:500+i*7+j,guarda:aN,assetto:aN,dal:T.b1+300+(i+nB)*70,al:T.s1+600,dove:function(t){ if(!dentro||t<tr) return sp; var e=E.io(fase(t,tr,tr+3000)); return Q(lerp(a,i*3.4+(j?1.6:-1.2),e),lerp(b0,j?12.4:17.4,e)); },verso:function(t){ return t<tr?aN:t<tr+3000&&dentro?null:aS; },stretta:function(t){ return dentro?1-.42*E.io(fase(t,tr,tr+3000)):1; },lotta:function(t){ return !j&&t>t1&&t<tr; },
        morti:{q:j?.06:.2,t0:t1+500,t1:T.b2+1200},fuga:dentro?null:{t0:tr,t1:tr+1900,d:[2200,3400],dove:function(R){ var s=s0-Math.sign(a)*0+(-a*.55)*-kp*Math.sign(U[0])*Math.sign(1)+(R()-.5)*22*kp, o=(R()-.5)*5*kp, q=sulFiume(s); return [q[0],q[1]+o,s,o]; }}});
      if(!dentro) u.s.forEach(function(s){ if(s.tf<1e12&&s.td>=s.tf+300&&s.td>1e11) acque.push({p:s.fin,s:s.fin[2],o:s.fin[3],t:s.tf+s.fd,k:1}); }); })(i,j);
  for(i=-nB;i<=nB;i++) for(j=0;j<2;j++) (function(i,j){ var ala=Math.abs(i)===nB; if(ala&&j) return; var a=i*bw+(j?bw*.32:0), b0=[34+bw*.93,34+bw*.93+13][j]; VV.schiera({p:'romani',t:ala?'c':'f',n:ala?[2,3]:[3,4],passo:ala?[1.5,.72]:[.62,.56],seme:700+i*7+j,guarda:aS,assetto:aS,dal:T.b1+100,al:T.s1+600,dove:function(t){ var e=E.io(fase(t,T.b1+500,t1-(ala?700:0))), f=E.io(fase(t,T.b2+900,T.b2+4200)); return Q(a*(1-.12*f*(ala?1:.5)),b0+46*(1-e)-(ala?14:11)*f); },verso:function(){ return aS; },lotta:function(t){ return !j&&t>t1&&t<T.b2+4600; },morti:{q:j?0:.09,t0:t1+500,t1:T.b2+600}}); })(i,j);
  /* i due imperatori: un cerchio d'oro e uno di porpora ai piedi */
  var doveC=function(t){ var e=E.io(fase(t,T.b1+500,t1)), f=E.io(fase(t,T.b2+900,T.b2+4200)); return Q(bw*.55,34+bw*.93+8+46*(1-e)-10*f); }, xF=sulFiume(s0+7*kp), kM=[[T.b2+300].concat(Q(-2,27.5)),[T.b2+2700].concat(Q(.4,11.5)),[T.b2+4300].concat(Q(.2,1.5)),[T.b2+5000,xF[0],xF[1]]], doveM=function(t){ return pista(kM,t); }, tM=T.b2+5000;
  function cerchio(x,p,c){ x.strokeStyle='rgba(255,255,255,.85)'; x.lineWidth=5; x.beginPath(); x.ellipse(p[0],p[1],hS*.8,hS*.34,0,0,7); x.stroke(); x.strokeStyle=c; x.lineWidth=2.6; x.stroke(); }
  VV.schiera({p:'romani',t:'c',n:[1,1],seme:901,guarda:aS,dal:T.b1+100,al:T.s1+600,dove:doveC,verso:function(){ return aS; }}); VV.schiera({p:'viola',t:'c',n:[1,1],seme:902,guarda:aN,dal:T.b1+600,al:tM,dove:doveM});
  VV.oggetto({y:-1e3,dal:T.b1+100,al:T.s1+600,disegna:function(x,t){ cerchio(x,doveC(t),'#D29A1E'); }}); VV.oggetto({y:-1e3,dal:T.b1+600,al:tM,disegna:function(x,t){ cerchio(x,doveM(t),'#8C1F78'); }}); acque.push({p:xF,s:s0+7*kp,o:0,t:tM,k:1.9});
  VV.polvere([[0,40,15],[-2,40,13],[2,40,13],[1,33,11],[-1,33,11]].map(function(p){ var q=Q(p[0]*bw*.8,p[1]); return [q[0],q[1],p[2]*kp*.62]; }),function(t){ return .42*fase(t,t1-300,t1+900)*(1-fase(t,T.b2+2600,T.b2+4600)); });
  /* le scritte del campo */
  var gE=el('g',null,gB); function sc(q,s,an,cl){ var t=tx(gE,q[0],q[1],'ig-cb-et scuro'+(cl?' '+cl:''),s,an||'middle'); if(basso||!oriz) t.style.fontSize='11px'; return nelRiquadro(t,fb)||t; }
  var ePo=Q(oriz?-5:-4.6,-5), eP=sc([ePo[0],ePo[1]+10],'ponte Milvio','start','vis'), sT=sulFiume(s0+hw*.62*kp), eT=sc([sT[0],sT[1]+4],'Tevere','middle','vis ig-m-acq'), vR=null; for(i=1;i<via.length;i++) if((via[i-1][1]-(fb[3]-14))*(via[i][1]-(fb[3]-14))<=0) vR=[via[i][0]+(via[i-1][0]-via[i][0])*((fb[3]-14)-via[i][1])/((via[i-1][1]-via[i][1])||1),fb[3]-14];
  if(!vR) vR=[Q(0,-20)[0],fb[3]-14]; el('path',{d:'M0 8 L-7 -5 L7 -5 Z','class':'ig-m-sx-punta',transform:'translate('+xy([vR[0]-1,vR[1]-2])+')'},gE); sc([vR[0]+13,vR[1]+3],'verso Roma, via Flaminia','start','vis');
  var gX=el('g',{'class':'ig-f'},gE), xS=W-14; el('path',{d:'M0 -8 L-6 4 L6 4 Z','class':'ig-m-sx-punta',transform:'translate('+r1(xS-2)+',18)'},gX); [['Saxa Rubra, circa nove miglia',18],['la battaglia, per Aurelio Vittore',32]].forEach(function(q,k){ var t=tx(gX,xS-13,q[1],'ig-cb-et scuro vis',q[0],'end'); t.style.fontSize=(basso||!oriz?10.5:12)+'px'; if(k) t.style.fontWeight=500; });
  var eC=sc([0,0],'Costantino','middle','ig-m-e-c'), eM=sc([0,0],'Massenzio','middle','ig-m-e-m'), gros=[eC,eM].forEach(function(e){ e.style.fontSize=(basso?12:oriz?15:12.5)+'px'; }), alS=Q(oriz?nB*bw*.55:0,oriz?11:10.2), eS=sc([alS[0],alS[1]+4],'il Tevere alle spalle');
  /* la fascia: data, legenda, parole delle fonti */
  el('rect',{x:0,y:r1(fb[3]),width:W,height:r1(sh),'class':'ig-m-fascia'},gB); var y0=fb[3], cM=oriz?W*(basso?.52:.46):W, dD=tx(gB,14,y0+(basso?18:oriz?32:20),'ig-m-data','28 OTTOBRE 312'); dD.style.fontSize=(basso?14:oriz?24:15)+'px';
  [['romani','Costantino','arriva da nord','#B5312A'],['viola','Massenzio',basso?'spalle al Tevere':'il Tevere alle spalle','#7A3C9E']].forEach(function(q,k){ var lw=(cM-14)/2, x=14+k*lw, y=y0+(basso?60:oriz?94:63), a=basso?36:oriz?60:36; figurina(gB,q[0],'fermo',1,x+a*.42,y,a); var n=tx(gB,x+a*.95,y-a*.52,'ig-m-chi',q[1]); n.style.fill=q[3]; n.style.fontSize=(basso?13:oriz?17:14)+'px'; var s=tx(gB,x+a*.95,y-a*.52+(oriz&&!basso?17:14),'ig-m-chi-t',q[2]); if(basso||!oriz) s.style.fontSize='10.5px'; });
  if(oriz) el('line',{x1:r1(cM+4),x2:r1(cM+4),y1:r1(y0+12),y2:r1(H-12),'class':'ig-m-filo'},gB);
  var CIT=[['«con il Tevere alle spalle»','Panegirico del 313, 16',T.b1+900],['«nelle strettezze del ponte Milvio»','Panegirico del 313, 17',T.b2+500],['«spinto dalla folla dei fuggiaschi, precipita nel Tevere»','Lattanzio, La morte dei persecutori 44, 9',T.b2+3600]].map(function(q){ var g=el('g',{'class':'ig-f'},gB), x=oriz?cM+22:14, fs=basso?14:oriz?19:15, t=el('text',{x:r1(x),y:0,'class':'ig-m-cita-t'},g); t.style.fontSize=fs+'px'; var n=avvolgi(t,q[0],W-x-12,fs*1.2), y=oriz?y0+sh/2-(n*fs*1.2+14)/2+fs*.8:y0+85; t.setAttribute('y',r1(y)); tx(g,x,y+(n-1)*fs*1.2+(basso||!oriz?14:18),'ig-m-cita-chi',q[1]).style.fontSize=(basso?10:11.5)+'px'; return {g:g,t:q[2]}; });
  var tSch=tx(gE,10,fb[3]-9,'ig-cb-et scuro vis ig-m-lieve','numeri e posizioni: uno schema','start'); if(!oriz||basso) tSch.textContent='schema';

  /* ---------- il segno e i tre ponti: le tavole del plastico, con le linguette e la fascia ---------- */
  var fh=basso?82:oriz?108:122, SB=[0,0,W,H-fh], cp=el('clipPath',{id:'ig-m-sc-clip'},defs); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),rx:5},cp);
  function atto(){ var g=el('g',{'class':'ig-atto'},svg), q=el('g',{'clip-path':'url(#ig-m-sc-clip)'},g); el('rect',{x:0,y:r1(SB[3]),width:W,height:fh,'class':'ig-m-fascia'},g); return {g:g,s:q}; }
  function fascia(par,chi,rif,testo,passi){ var g=el('g',{'class':'ig-f'},par), y=SB[3], sm=basso||!oriz, a=tx(g,16,y+(sm?20:28),'ig-m-chi',chi), n, t; a.style.fontSize=(sm?15:19)+'px'; tx(g,16+largo(a)+10,y+(sm?20:28),'ig-m-chi-t',rif);
    if(passi) passi.forEach(function(s,i){ var x=16+(oriz?i*Math.min(W/2-10,270):0), yy=y+(sm?41:56)+(oriz?0:i*22); el('circle',{cx:x+9,cy:yy-4,r:9,'class':'ig-m-passo-n'},g); tx(g,x+9,yy,'ig-m-passo-c',String(i+1),'middle'); tx(g,x+25,yy,'ig-m-fa-t',s); });
    t=el('text',{x:16,y:r1(y+(sm?passi?oriz?63:86:39:passi?84:54)),'class':passi?'ig-m-chi-t':'ig-m-fa-t'},g); if(!passi&&!sm) t.style.fontSize='15.5px'; n=avvolgi(t,testo,W-32,sm?16:20); return g; }
  var S1=atto(), kL=quadroPl(S1.s,'milvio/scudi.webp',SB,.5,basso?.5:.56,.07), lume=el('ellipse',{cx:r1(W/2),cy:r1(SB[3]*.66),rx:r1(W*.52),ry:r1(SB[3]*.5),fill:'url(#ig-m-lume)'},kL.g), buio=el('rect',{x:0,y:0,width:W,height:r1(SB[3]),fill:'url(#ig-m-buiog)'},kL.g); kL.et(.535,.315,'Costantino');
  var kE=quadroPl(S1.s,'milvio/marcia.webp',SB,W/SB[3]<1.2?.7:.5,.62,.05), cie=el('g',null,kE.z), Hs=SB[3], pic=basso||!oriz; el('rect',{x:0,y:0,width:W,height:r1(Hs*.6),fill:'url(#ig-m-alba)'},cie);
  var cX=W/SB[3]<1.2?W*.5:W*.54, sR=Hs*.055, sole=el('g',{transform:'translate('+r1(cX)+','+r1(Hs*(pic?.45:.425))+')'},cie), raggi=el('g',{'class':'ig-m-raggi'},sole); el('circle',{r:r1(sR*4.2),fill:'url(#ig-m-sole)'},sole); for(i=0;i<16;i++){ var an=i/16*Math.PI*2, r2=i%2?2.05:2.6; el('line',{x1:r1(Math.cos(an)*sR*1.35),y1:r1(Math.sin(an)*sR*1.35),x2:r1(Math.cos(an)*sR*r2),y2:r1(Math.sin(an)*sR*r2)},raggi); } el('circle',{r:r1(sR),'class':'ig-m-sole'},sole);
  var crG=el('g',{transform:'translate('+r1(cX)+','+r1(Hs*(pic?.31:.255))+')','class':'ig-m-croce'},cie), cl=Hs*(pic?.062:.075); el('circle',{r:r1(cl*1.9),fill:'url(#ig-m-luce)'},crG); el('path',{d:'M0 '+r1(-cl)+' V'+r1(cl)+' M'+r1(-cl*.62)+' '+r1(-cl*.34)+' H'+r1(cl*.62),'class':'ig-m-croce-l',style:'stroke-width:'+r1(cl*.24)},crG);
  var vin=tx(cie,cX,pic?basso?58:66:Hs*.165,'ig-m-vinci','CON QUESTO VINCI','middle'); vin.style.fontSize=(basso?13:oriz?21:15)+'px'; vin.style.fill='#5A3A08'; kE.et(.742,.52,'Costantino');
  var fL=fascia(S1.g,'Lattanzio','La morte dei persecutori 44, verso il 315','Il segno: schema dalla descrizione di Lattanzio.',['il sogno, la notte prima','il segno sugli scudi']), fE=fascia(S1.g,'Eusebio','Vita di Costantino I 28, dopo il 337','Nella Storia ecclesiastica (IX 9) nessuna visione.',['la croce nel cielo, in marcia','poi il sogno']);
  var lgw=Math.min(W-20,oriz?480:W-20), lgS=linguette(S1.g,(W-lgw)/2,10,lgw,[['LATTANZIO','il sogno'],['EUSEBIO','la croce nel cielo']],basso?30:36);
  var S2=atto(), PN=[['LATTANZIO','La morte dei persecutori 44, 9','Il ponte alle spalle di Massenzio viene tagliato. Nella fuga è «interrotto»: spinto dalla folla, Massenzio cade nel Tevere.','L',.5,[.421,.31],[.526,.545]],['EUSEBIO','Storia ecclesiastica IX 9','Un ponte di barche. Si spezza e affonda: prima Massenzio, poi le sue guardie.','E',.5,[.584,.425],[.555,.57]],['ZOSIMO','libro II, 15-16','Travi in due metà, unite al centro da ferri da togliere. Sotto il peso dei fuggiaschi le travi cedono: Massenzio e gli altri finiscono nel fiume.','Z',.53,[.66,.30],[.62,.545]]].map(function(d){
    var a=quadroPl(S2.s,'milvio/'+d[3]+'0.webp',SB,d[4],.52,.05), b=quadroPl(S2.s,'milvio/'+d[3]+'1.webp',SB,d[4],.52,.05); a.et(d[5][0],d[5][1],'Massenzio'); b.et(d[6][0],d[6][1],'Massenzio'); if(d[3]==='Z'){ var f=a.et(.516,.565,'i ferri da togliere'), q=a.p(.516,.475); el('ellipse',{cx:r1(q[0]),cy:r1(q[1]),rx:r1(SB[3]*.085),ry:r1(SB[3]*.035),'class':'ig-m-ferri-a'},a.z); }
    return {a:a,b:b,f:fascia(S2.g,d[0].charAt(0)+d[0].slice(1).toLowerCase(),d[1],d[2])}; }), lgP=linguette(S2.g,10,10,Math.min(W-20,oriz?620:W-20),[['LATTANZIO','il ponte tagliato'],['EUSEBIO','le barche'],['ZOSIMO','le travi cedono']],basso?30:36), rompe=[T.c1+2900,T.c2+2700,T.c3+3000];

  /* ---------- D. l'arco del Senato ---------- */
  var gD=el('g',{'class':'ig-atto'},svg), ab, tb;
  if(oriz){ var aw=Math.min(W*(W<700?0.46:0.54),(H-2*pad-30)*1.25); ab=[pad+10,(H-30-aw/1.25)/2+4,aw,aw/1.25]; tb=[ab[0]+aw+34,pad,W-(ab[0]+aw+34)-pad,H-2*pad]; }
  else { var aw2=W-2*pad-10, ah2=Math.min(aw2/1.25,H*0.5); aw2=ah2*1.25; ab=[(W-aw2)/2,pad+6,aw2,ah2]; tb=[pad,ab[1]+ah2+40,W-2*pad,H-(ab[1]+ah2+40)-4]; }
  var arcoG=el('g',{'class':'ig-m-arco'},gD), az=el('g',null,arcoG), A=function(px,py){ return [ab[0]+px/100*ab[2], ab[1]+py/80*ab[3]]; }, p0=function(px){ return A(px,0)[0]; };
  grad(defs,'ig-m-buio',[[0,'#2A221D'],[.75,'#3B322B'],[1,'#6B5A49']]);
  el('ellipse',{cx:r1(ab[0]+ab[2]/2),cy:r1(ab[1]+ab[3]+2),rx:r1(ab[2]*0.56),ry:r1(ab[3]*0.03),'class':'ig-m-a-ombra'},arcoG);
  function rA(x,y,w,h,cl){ var p=A(x,y), q=A(x+w,y+h); return el('rect',{x:r1(p[0]),y:r1(p[1]),width:r1(q[0]-p[0]),height:r1(q[1]-p[1]),'class':cl},az); }
  function fornice(cx,w,yTop,yBase){ var p=A(cx-w/2,yBase), q=A(cx+w/2,yTop+w/2), rr=(q[0]-p[0])/2, t=A(cx,yTop);
    el('path',{d:'M'+r1(p[0]-3)+' '+r1(q[1])+' A'+r1(rr+3)+' '+r1(rr+3)+' 0 0 1 '+r1(q[0]+3)+' '+r1(q[1]),'class':'ig-m-a-ghiera'},az);
    el('path',{d:'M'+xy(p)+' L'+r1(p[0])+' '+r1(q[1])+' A'+r1(rr)+' '+r1(rr)+' 0 0 1 '+r1(q[0])+' '+r1(q[1])+' L'+r1(q[0])+' '+r1(p[1])+' Z',fill:'url(#ig-m-buio)','class':'ig-m-fornice'},az);
    el('rect',{x:r1(t[0]-rr*0.09),y:r1(t[1]-2),width:r1(rr*0.18),height:r1(rr*0.22),'class':'ig-m-a-chiave'},az); }
  rA(0,76,100,4,'ig-m-a-base'); rA(2,22,96,54,'ig-m-a-corpo'); rA(0,18,100,5,'ig-m-a-cornice'); rA(3,1,94,17,'ig-m-a-attico'); rA(1,0,98,1.6,'ig-m-a-cornice');
  fornice(50,25,30,76); fornice(18.5,12,47,76); fornice(81.5,12,47,76);
  [[18.5,37],[81.5,37]].forEach(function(c){ [-3.6,3.6].forEach(function(dx){ var p=A(c[0]+dx,c[1]); el('circle',{cx:r1(p[0]),cy:r1(p[1]),r:r1(ab[2]*0.028),'class':'ig-m-tondo'},az); }); });
  [7.5,31.5,68.5,92.5].forEach(function(cx){ rA(cx-3.2,64,6.4,12,'ig-m-a-plinto'); rA(cx-2.1,27,4.2,37,'ig-m-a-colonna'); rA(cx-2.8,24.5,5.6,2.6,'ig-m-a-capitello'); rA(cx-3.4,18,6.8,6.5,'ig-m-a-risalto');
    var s=A(cx,18), sh=ab[3]*0.19, X=function(v){ return r1(s[0]+v*sh); }, Y=function(v){ return r1(s[1]-v*sh); };      // un Dace in piedi, le mani incrociate davanti: sagoma schematica
    el('path',{d:'M'+X(-.15)+' '+Y(0)+' L'+X(-.13)+' '+Y(.42)+' L'+X(-.16)+' '+Y(.66)+' Q'+X(-.15)+' '+Y(.76)+' '+X(-.06)+' '+Y(.78)+' L'+X(.06)+' '+Y(.78)+' Q'+X(.15)+' '+Y(.76)+' '+X(.16)+' '+Y(.66)+' L'+X(.13)+' '+Y(.42)+' L'+X(.15)+' '+Y(0)+' Z','class':'ig-m-a-statua'},az);
    el('path',{d:'M'+X(-.13)+' '+Y(.5)+' Q'+X(0)+' '+Y(.44)+' '+X(.13)+' '+Y(.5),'class':'ig-m-a-braccia'},az);
    el('path',{d:'M'+X(-.075)+' '+Y(.8)+' Q'+X(-.08)+' '+Y(.98)+' '+X(.02)+' '+Y(1)+' Q'+X(.1)+' '+Y(.97)+' '+X(.075)+' '+Y(.8)+' Z','class':'ig-m-a-statua'},az);
    for(var fl=-1;fl<=1;fl++) el('line',{x1:r1(p0(cx)+fl*ab[2]*0.008),x2:r1(p0(cx)+fl*ab[2]*0.008),y1:r1(A(0,28)[1]),y2:r1(A(0,63)[1]),'class':'ig-m-a-scanal'},az); });
  [[11,4,15,12],[74,4,15,12]].forEach(function(q){ rA(q[0],q[1],q[2],q[3],'ig-m-a-rilievo'); });
  var isc=rA(37,3,26,13,'ig-m-a-isc'), righeI=[];
  var Rw=caso(1139); for(i=0;i<6;i++){ var w0=[20,24,22,24,21,16][i], gr=el('g',{'class':'ig-m-a-riga'+(i===3?' chiave':'')},az), xx=50-w0/2; while(xx<50+w0/2-1){ var lw=Math.min(50+w0/2-xx,2+Rw()*4.5); var q1=A(xx,4.6+i*1.85), q2=A(xx+lw,4.6+i*1.85+.9); el('rect',{x:r1(q1[0]),y:r1(q1[1]),width:r1(q2[0]-q1[0]),height:r1(q2[1]-q1[1])},gr); xx+=lw+.8; } righeI.push(gr); }
  var pI=A(50,4.6+3*1.85+.45), tI=tx(az,pI[0],pI[1]+ab[3]*0.006,'ig-m-a-lettere','INSTINCTV DIVINITATIS','middle'); tI.style.fontSize=r1(ab[3]*0.016)+'px';
  var lente=A(50,9.5);
  /* il testo accanto */
  var gT=el('g',{'class':'ig-m-arco-testo'},gD), tq=el('text',{x:r1(tb[0]),y:r1(tb[1]+(oriz?tb[3]*0.3:30)),'class':'ig-m-arco-q'},gT), fq=oriz?Math.min(34,tb[2]/9):Math.min(26,W/13);
  tq.style.fontSize=r1(fq)+'px'; var nq=avvolgi(tq,'«ispirazione della divinità»',tb[2],fq*1.15);
  var yq=+tq.getAttribute('y')+(nq-1)*fq*1.15;
  var tl=tx(gT,tb[0],yq+fq*0.9,'ig-m-arco-lat','INSTINCTV DIVINITATIS'), fl=15; while(largo(tl)>tb[2]&&fl>10){ fl-=.5; tl.style.fontSize=fl+'px'; } var tn=el('text',{x:r1(tb[0]),y:r1(yq+fq*0.9+28),'class':'ig-m-arco-n'},gT); avvolgi(tn,'Con queste parole l\'iscrizione attribuisce la vittoria a una divinità, senza nominarla.',tb[2],19);
  var ts=tx(gT,tb[0],yq+fq*0.9+28+tn.childNodes.length*19+10,'ig-m-arco-f','Arco di Costantino, dedicato dal Senato · CIL VI 1139');
  if(largo(ts)>tb[2]) ts.textContent='Arco di Costantino · CIL VI 1139';
  var tsc=tx(gD,ab[0]+ab[2],ab[1]+ab[3]+14,'ig-m-schema','arco: disegno schematico','end');
  /* Le due foto vere (23 novembre 2026, richiesta dall'utente), da Wikimedia Commons: l'arco intero, lato sud (Paris Orlando, CC BY-SA 4.0) e l'iscrizione da vicino
     (Carole Raddato, CC BY-SA 2.0). Tutto si disegna nelle coordinate della foto dell'arco (1200 x 1013); la foto ravvicinata (1200 x 900) vi è posata nel riquadro RI, che copre
     la stessa porzione dell'attico (misurato sui due file: lo specchio dell'iscrizione va da x 478 a 772 nell'arco e da x 190 a 1000 nella foto ravvicinata). Una «camera» passa
     dall'arco intero all'attico, la foto ravvicinata entra in dissolvenza, un velo scurisce il resto e una banda dorata segna «INSTINCTV DIVINITATIS» (misurata sul file: x 292-842,
     y 313-345), poi la camera si avvicina alla riga. Se manca una foto si usa l'altra; se mancano tutte e due resta il disegno. Con «Riduci movimento» le due foto stanno ferme,
     una sopra l'altra, con la riga già segnata. Le didascalie seguono la foto che si vede. */
  var cpF=el('clipPath',{id:'ig-m-arco-clip'},defs); el('rect',{x:r1(ab[0]),y:r1(ab[1]),width:r1(ab[2]),height:r1(ab[3]),rx:10},cpF);
  var AW=1200, AH=1013, RI=[409,177,435,326.25], ks=RI[2]/1200, BAND=[292,313,550,32], BR=[RI[0]+BAND[0]*ks,RI[1]+BAND[1]*ks,BAND[2]*ks,BAND[3]*ks];
  var fotoG=el('g',{'class':'ig-m-arco ig-m-arco-foto'},gD), fotoA=null, ok={a:false,i:false}, capOra='';
  fotoG.style.display='none';
  function pannelloFoto(box,id){ var cp=el('clipPath',{id:id},defs); el('rect',{x:r1(box[0]),y:r1(box[1]),width:r1(box[2]),height:r1(box[3]),rx:10},cp);
    var o={box:box,g:el('g',{'clip-path':'url(#'+id+')'},fotoG)}; el('rect',{x:r1(box[0]),y:r1(box[1]),width:r1(box[2]),height:r1(box[3]),'class':'ig-m-foto-fondo'},o.g); o.cam=el('g',null,o.g);
    o.imA=el('image',{x:0,y:0,width:AW,height:AH,preserveAspectRatio:'none'},o.cam);
    o.vic=el('g',{transform:'translate('+RI[0]+','+RI[1]+') scale('+Math.round(ks*100000)/100000+')'},o.cam); o.imI=el('image',{x:0,y:0,width:1200,height:900,preserveAspectRatio:'none'},o.vic);
    o.velo=el('path',{d:'M-20 -20 H1220 V920 H-20 Z M'+BAND[0]+' '+BAND[1]+' V'+(BAND[1]+BAND[3])+' H'+(BAND[0]+BAND[2])+' V'+BAND[1]+' Z','fill-rule':'evenodd','class':'ig-m-velo',opacity:0},o.vic);
    o.banda=el('rect',{x:BAND[0],y:BAND[1],width:BAND[2],height:BAND[3],rx:3,'class':'ig-m-banda',opacity:0},o.vic);
    o.bandaL=el('rect',{x:BAND[0],y:BAND[1],width:BAND[2],height:BAND[3],rx:3,'class':'ig-m-banda-l','vector-effect':'non-scaling-stroke'},o.vic);
    o.bandaL._L=2*(BAND[2]+BAND[3]); o.bandaL.style.strokeDasharray=o.bandaL._L+' '+o.bandaL._L; o.bandaL.setAttribute('stroke-dashoffset',o.bandaL._L);
    o.K=function(R,cover){ var s=cover?Math.max(box[2]/R[2],box[3]/R[3]):Math.min(box[2]*.92/R[2],box[3]*.9/R[3]); return {s:s,c:[R[0]+R[2]/2,R[1]+R[3]/2]}; };
    o.metti=function(K){ fissa(o.cam,'transform','translate('+r1(box[0]+box[2]/2)+','+r1(box[1]+box[3]/2)+') scale('+Math.round(K.s*100000)/100000+') translate('+r1(-K.c[0])+','+r1(-K.c[1])+')'); };
    return o; }
  function mezzo(a,b,e){ return {s:a.s*Math.pow(b.s/a.s,e),c:[lerp(a.c[0],b.c[0],e),lerp(a.c[1],b.c[1],e)]}; }
  var PF=[], vicinoR=[BR[0]-BR[2]*.05,BR[1]-BR[3]*1.4,BR[2]*1.1,BR[3]*3.8];
  if(POCO){ var hh=(ab[3]-8)/2; PF.push(pannelloFoto([ab[0],ab[1],ab[2],hh],'ig-m-fa')); PF.push(pannelloFoto([ab[0],ab[1]+hh+8,ab[2],hh],'ig-m-fb')); }
  else PF.push(pannelloFoto(ab,'ig-m-fa'));
  PF.forEach(function(P){ P.K0=P.K([0,0,AW,AH],true); P.K1=P.K(RI,true); P.K2=P.K(vicinoR,false); });
  function didascalia(s){ if(capOra===s) return; capOra=s; tsc.textContent=''; tsc.setAttribute('text-anchor','start'); tsc.setAttribute('x',r1(ab[0])); tsc.setAttribute('class','ig-v-ril-lab'); var nC=avvolgi(tsc,s,ab[2],14);
    if(!oriz){ var sp=Math.max(0,14*nC-30); [].forEach.call(gT.childNodes,function(c){ fissa(c,'transform',sp?'translate(0,'+r1(sp)+')':''); }); } }      // le scritte una per una: il gruppo ha già il transform dell'entrata (CSS)      // in piedi, la didascalia lunga (le due foto, con «Riduci movimento») spinge giù il testo accanto: prima ci finiva sopra (26 novembre 2026)
  var CAP={a:"L'arco di Costantino, lato sud · foto Paris Orlando (NikonZ7II), CC BY-SA 4.0, Wikimedia Commons",i:"L'iscrizione sul lato sud dell'arco · foto Carole Raddato, CC BY-SA 2.0, Wikimedia Commons",
    due:"Sopra l'arco, lato sud: foto Paris Orlando (NikonZ7II), CC BY-SA 4.0. Sotto l'iscrizione: foto Carole Raddato, CC BY-SA 2.0. Wikimedia Commons"};
  function pronta(){ fotoA=fotoG; fotoG.style.display=''; arcoG.style.display='none'; if(S._t!=null) S.passo(S._t); }      // ridisegna il fotogramma in corso (anche fermo, con «Riduci movimento»)
  PF.forEach(function(P,ii){
    P.imA.addEventListener('load',function(){ ok.a=true; pronta(); }); P.imA.addEventListener('error',function(){ P.imA.remove(); });
    P.imI.addEventListener('load',function(){ ok.i=true; pronta(); }); P.imI.addEventListener('error',function(){ P.vic.remove(); });
    href(P.imA,'img/infografiche/arco-costantino.jpg'); href(P.imI,'img/infografiche/arco-costantino-iscrizione.jpg'); });

  /* ---------- la regia ---------- */
  S.passo=function(t){ S._t=t;
    cls(gZ,'vis',t<T.z-100); PO.forEach(function(p,k){ cls(p,'vis',t>=700+k*750); }); rCHI.forEach(function(g,k){ cls(g,'vis',t>=700+k*750); });
    /* la marcia */
    var vA=t>=T.z-600&&t<T.b1-250; cls(gA,'vis',vA);
    if(vA||t<T.z){ var f1=E.io(fase(t,T.z+500,T.a2-100)), f2=pista([[T.a2,0,0]].concat(orari.slice(1).map(function(o,k){ return [o,KM[k+1],0]; })),t)[0], f3=E.io(fase(t,T.a4+200,T.a4+3900)), q1=n1.a(f1), q2=n2.a(t>=T.a2?f2:0), q3=n3.a(f3), q=q3||q2||q1, nn=q3?n3:q2?n2:n1, ff=q3?f3:q2?f2:f1;
      fissa(n1.g.lastChild,'opacity',f2>.02?0:1); fissa(n2.g.lastChild,'opacity',f3>.02?0:1); if(q){ var l=Math.max(0,nn.L*ff-alt*.75), pq=q3||q2?puntoA(nn.p,l):puntoA(nn.p,l); if(q2&&!q3&&l<=0) pq=[q[0],q[1]]; var mo=q3?f3<1:q2?!(t>orari[4]&&t<orari[4]+1200):f1<1; dr.a(t,pq[0],pq[1]-lar*.2,q[2],mo&&ff<1); } cls(dr.g,'vis',!!q);
      citta.forEach(function(c){ cls(c.g,'vis',t>=c.t-100); }); cls(assV,'vis',t>=orari[4]+100); cls(assV,'spento',t>=orari[5]-600); cls(avvA,'vis',t>=T.z+800);
      PRESE.forEach(function(p){ p[0].forEach(function(r){ var e=F.reg[r]; if(!e) return; var c=COLORE_STATO[t>=p[1]?'imp:costantino':'imp:massenzio']; if(e._c!==c){ e._c=c; e.style.fill=c; if(e._orlo) e._orlo.style.stroke=c; } }); });
      var ri=-1; REG.forEach(function(r,k){ if(t>=r[3]) ri=k; }); cls(gCa,'vis',ri>=0); if(ri!==ultimo&&ri>=0){ ultimo=ri; var r=REG[ri], y1=cy0+(oriz&&!basso?27:21); scrivi(cN,r[0]); scrivi(cO,r[1]); cF.textContent=''; cF.setAttribute('y',r1(r[1]?cy0+(oriz&&!basso?64:52):cy0+(oriz&&!basso?48:38))); avvolgi(cF,r[2],cw-20,12); } }
    /* la battaglia */
    var vB=t>=T.b1-500&&t<T.s1-200; cls(gB,'vis',vB); VV.passo(t); if(vB){ cls(gX,'vis',t>=T.b1+1500); cls(eS,'vis',t>=T.b1+1200&&t<T.b2+200); cls(eC,'vis',t>=T.b1+900); cls(eM,'vis',t>=T.b1+900&&t<T.s1); var pc=doveC(t), pm=t<tM?doveM(t):[xF[0],xF[1]], hh=t<tM?hS*1.55:hS*.75; fissa(eC,'x',r1(basso||!oriz?Math.min(pc[0],W-245):pc[0])); fissa(eC,'y',r1(pc[1]-hS*1.55)); fissa(eM,'x',r1(pm[0])); fissa(eM,'y',r1(pm[1]-hh)); scrivi(eM,t>=tM?'Massenzio annega':'Massenzio');
      CIT.forEach(function(c,k){ cls(c.g,'vis',t>=c.t&&(k===CIT.length-1||t<CIT[k+1].t-300)); }); }
    /* il segno */
    cls(S1.g,'vis',t>=T.s1-300&&t<T.c1-300); var due=t>=T.s2; cls(kL.g,'vis',!due); cls(kE.g,'vis',due); cls(fL,'vis',!due); cls(fE,'vis',due); lgS(due?1:0); if(!due) { kL.zoom(clamp((t-T.s1)/(T.s2-T.s1),0,1.1)); fissa(lume,'opacity',r1((.72+.1*Math.sin(t/260)+.07*Math.sin(t/97))*100)/100); } else { kE.zoom(clamp((t-T.s2)/(T.c1-T.s2),0,1.1)); fissa(raggi,'transform','rotate('+r1((t-T.s2)/160)+')'); }
    cls(crG,'vis',t>=T.s2+1200); cls(vin,'vis',t>=T.s2+2300);
    /* i tre ponti */
    var vC=t>=T.c1-300&&t<T.d1-300; cls(S2.g,'vis',vC); if(vC){ var kq=t<T.c2?0:t<T.c3?1:2, da=[T.c1,T.c2,T.c3][kq], a=[T.c2,T.c3,T.d1][kq]; lgP(kq); PN.forEach(function(p,k){ var rt=rompe[k], on=k===kq, sc=on&&t>rt-350&&t<rt+300?Math.sin(t/22)*2.6:0; cls(p.a.g,'vis',on&&t<rt+350); cls(p.b.g,'vis',on&&t>=rt); cls(p.f,'vis',on); if(on){ var z=clamp((t-da)/(a-da),0,1.1); p.a.zoom(z,sc); p.b.zoom(z,sc); } }); }
    /* D */
    cls(gD,'vis',t>=T.d1-300);
    var zi=E.io(fase(t,T.d1+1700,T.d1+2900))*(1-E.io(fase(t,T.d1+4800,T.d1+6000))), zs=1+zi*(oriz?1.9:1.6);
    fissa(az,'transform',zi>0.001?'translate('+xy(lente)+') scale('+Math.round(zs*1000)/1000+') translate('+r1(-lente[0])+','+r1(-lente[1])+')':'');
    if(fotoA){ cls(fotoG,'vis',t>=T.d1);
      var z1=E.io(fase(t,T.d1+1600,T.d1+3200)), xf=E.io(fase(t,T.d1+3000,T.d1+3900)), fv=E.io(fase(t,T.d1+3900,T.d1+4600)), fl2=E.io(fase(t,T.d1+4200,T.d1+5200)), z2=E.io(fase(t,T.d1+5400,T.d1+6900));
      if(!ok.a){ z1=1; xf=1; } if(!ok.i){ xf=0; fv=0; fl2=0; z2=0; }
      PF.forEach(function(P,ii){ var K, x=xf, v=fv, f=fl2;
        if(PF.length>1){ K=ii?P.K1:P.K0; x=ii?(ok.i?1:0):0; v=x; f=x; if(!ok.a&&!ii) K=P.K1; } else K=z2>0?mezzo(P.K1,P.K2,z2):mezzo(P.K0,P.K1,z1);
        P.metti(K); fissa(P.vic,'opacity',r1(x*100)/100); fissa(P.velo,'opacity',r1(v*100)/100); fissa(P.banda,'opacity',r1(f*100)/100); traccia(P.bandaL,f); cls(P.bandaL,'luce',f>=1); });
      didascalia(PF.length>1&&ok.a&&ok.i?CAP.due:(xf>=.5?CAP.i:CAP.a)); }
    cls(arcoG,'vis',t>=T.d1); cls(tI,'vis',t>=T.d1+2600); cls(isc,'luce',t>=T.d1+2600); righeI.forEach(function(r,ii){ cls(r,'vis',t>=T.d1+1400+ii*120); });
    cls(gT,'vis',t>=T.d1+5200); cls(tsc,'vis',t>=T.d1+800);
  };
  S.dura=T.fin;
  var bt=[T.a1,T.a2,T.a3,T.a4,T.b1,T.b2,T.s1,T.s2,T.c1,T.c2,T.c3,T.d1];
  S.battute=MILVIO.fasi.map(function(f,ii){ return {t:bt[ii],anno:f[0],testo:f[1]}; });
}

/* ---------- fotogrammi dalla città in 3D (infografiche 9 e 10) ----------
   La scena di Roma (js/base.js) viene portata a un anno con RM_pagina.anno(), inquadrata da una posa fissa e disegnata una volta su una tela delle misure del riquadro;
   il fotogramma si prende con toDataURL subito dopo il disegno. Poi anno, camera, misure della tela e della passata degli effetti tornano come erano. Un fotogramma per volta,
   con una pausa fra l'uno e l'altro, perché la pagina non si blocchi; si conservano in CACHE3D (chiave, anno, misure). Senza 3D, o se qualcosa non va, resta il disegno vettoriale. */
var CACHE3D={}, scattiTok=0;
function citta3D(){ var R=window.RM; return R&&!R.guasto&&R.renderer&&R.scene&&R.camera&&R.controlli&&window.THREE&&window.RM_pagina&&RM_pagina.anno&&RM_pagina.annoOra?R:null; }
function scatta(anno,posa,w,h,punti){
  var R=citta3D(); if(!R) return null;
  var Rd=R.renderer, C=R.camera, K=R.controlli, P=R.post, sz=new THREE.Vector2(), pr=Rd.getPixelRatio(), a0=RM_pagina.annoOra(), cp=C.position.clone(), cq=C.quaternion.clone(), ct=K.target.clone(), asp=C.aspect;
  var vw=C.view&&C.view.enabled?[C.view.fullWidth,C.view.fullHeight,C.view.offsetX,C.view.offsetY,C.view.width,C.view.height]:null, sf=P?P.mat.uniforms.sfoca.value:null, url=null, out={};
  Rd.getSize(sz);
  try{
    RM_pagina.anno(anno);
    Rd.setPixelRatio(1); Rd.setSize(w,h,false); C.aspect=w/h; C.clearViewOffset(); C.position.set(posa.c[0],posa.c[1],posa.c[2]); C.lookAt(posa.t[0],posa.t[1],posa.t[2]); C.updateProjectionMatrix(); C.updateMatrixWorld(true);
    try{ if(RM.dettagliVicini) RM.dettagliVicini.tutti(); if(RM.vicinaliTutti) RM.vicinaliTutti(); if(RM.erbaSubito) RM.erbaSubito(); }catch(e){}      /* dettagli minuti, case piene ed erba da questa posa: altrimenti la foto è quella di chi guarda da lontano (23 dicembre 2026) */
    Rd.shadowMap.needsUpdate=true;
    if(P&&P.attivo){ P.misura(w,h); P.mat.uniforms.sfoca.value=0; P.disegna(R.scene,C); }
    else Rd.render(R.scene,C);
    url=Rd.domElement.toDataURL('image/jpeg',.92);
    (punti||[]).forEach(function(q){ var v=new THREE.Vector3(q[1],q[2],q[3]).project(C); out[q[0]]=[(v.x+1)/2,(1-v.y)/2]; });
  }catch(e){ url=null; }
  try{ RM_pagina.anno(a0); }catch(e){}
  Rd.setPixelRatio(pr); Rd.setSize(sz.x,sz.y,false); C.aspect=asp; C.position.copy(cp); C.quaternion.copy(cq); K.target.copy(ct); if(vw) C.setViewOffset.apply(C,vw); C.updateProjectionMatrix();
  if(P){ var W2=Math.max(2,Math.floor(sz.x*pr)), H2=Math.max(2,Math.floor(sz.y*pr)); P.misura(W2,H2); if(sf!=null) P.mat.uniforms.sfoca.value=sf; }
  Rd.shadowMap.needsUpdate=true;
  return url&&url.length>2000?{url:url,p:out}:null;
}
/* scatta in sequenza gli anni di «anni» (un numero, o {a: anno, posa: posa propria}); pronto(i, fotogramma) per ognuno riuscito. Un nuovo giro (o la chiusura della finestra) ferma quello vecchio. */
function fotogrammi(chiave,anni,posa,w,h,punti,pronto){
  var tok=++scattiTok, i=0, dpr=Math.min(2,window.devicePixelRatio||1), tel=window.RM&&(RM.tocco||RM.telDef), f=Math.min(tel?dpr:Math.max(2,dpr),Math.sqrt((tel?1800000:3400000)/Math.max(1,w*h))), pw=Math.max(64,Math.round(w*f)), ph=Math.max(64,Math.round(h*f));
  if(!citta3D()) return false;
  (function uno(){ if(tok!==scattiTok||!dlg||i>=anni.length) return; var q=anni[i], a=q.a!=null?q.a:q, po=q.posa||posa, k=chiave+'|'+a+'|'+po.c.join(',')+'|'+pw+'x'+ph, r=CACHE3D[k]||(CACHE3D[k]=scatta(a,po,pw,ph,q.punti||punti)), j=i++;
    if(r) pronto(j,r); setTimeout(uno,70); })();
  return true;
}
/* un fumetto su una foto: punto, linea e cartellino; dove = frazioni [x,y] del riquadro b */
function fumetto(p,b,testo,lato){
  var g=el('g',{'class':'ig-fum'},p), ln=el('path',{'class':'ig-fum-linea'},g), pt=el('circle',{r:3.6,'class':'ig-fum-punto'},g), bx=el('g',null,g), fo=el('rect',{rx:6,'class':'ig-fum-fondo'},bx), t=tx(bx,9,15,'ig-fum-t',testo);
  var w=largo(t)+18, h=22; fo.setAttribute('width',r1(w)); fo.setAttribute('height',h);
  g.metti=function(q){ var x=b[0]+q[0]*b[2], y=b[1]+q[1]*b[3], dx=lato==='sx'?-1:1, X=x+dx*34-(dx<0?w:0), Y=y-38; X=clamp(X,b[0]+6,b[0]+b[2]-w-6); Y=clamp(Y,b[1]+6,b[1]+b[3]-h-6);
    pt.setAttribute('cx',r1(x)); pt.setAttribute('cy',r1(y)); bx.setAttribute('transform','translate('+r1(X)+','+r1(Y)+')'); var ax=clamp(x,X,X+w), ay=Y+h; if(Math.abs(ax-x)<2&&ay>y) ay=Y; ln.setAttribute('d','M'+r1(x)+' '+r1(y)+' L'+r1(ax)+' '+r1(ay)); };
  return g;
}

/* ======================================================================
   9. Il Pantheon nel tempo
   Aggiunta il 23 novembre 2026. I fotogrammi sono la città in 3D di questa pagina, presa da una posa fissa a nord-ovest negli anni 130, 370, 400, 609, 663, 740 e 852;
   finché non sono pronti (o senza 3D) c'è l'alzato vettoriale. Fatti: scheda pantheon in js/dati.js (Adriano, il 126, l'ingresso a nord, le sedici colonne, le leggi lette nel 368 o 370,
   il silenzio delle fonti fino al 609, la chiusura scelta nel modello per il 392, il dono di Foca e la consacrazione del 13 maggio 609, Costante II nel 663, il piombo di Gregorio III
   tra il 731 e il 741), CERTEZZA (si conserva per intero), le voci delle tappe 609 e 663 (Liber Pontificalis, vite di Bonifacio IV e di Vitaliano); misure e coperture dai commenti
   del monumento pantheon in js/monumenti.js (Platner e Ashby: tamburo di 56 m, 43,2 dentro, alto circa 31; occhio di 9 m; pronao di 34 x 13,6 m; otto colonne grigie in fronte e quattro rosa
   in ciascuna delle due file dietro; colonne di 14,15 m secondo Ziolkowski; tegole di bronzo, «tegulis aereis», dorate secondo Cinti: un'ipotesi; «chartis plumbeis», LP XCII 12).
   Schemi: la pianta (le file interne dietro la prima, la terza, la sesta e l'ottava colonna sono indicative, come nel modello), l'alzato, la croce sul frontone (indicativa nel modello). */
/* un cursore «prima e dopo» vero, sopra due fotogrammi affiancati: si trascina col dito e col mouse (pointer events con cattura; sul telefono un gesto in verticale
   fa ancora scorrere la finestra, la maniglia no), si muove con le frecce, Inizio e Fine; chi lo prende mette in pausa l'animazione, che da lì non lo muove più
   (24 novembre 2026, l'utente: «rendi interattiva questa parte»). fb è il riquadro delle foto in pixel del palco; cambia(f) ridisegna con la lama a f (da 0 a 1) */
function cursorePD(S,fb,etichetta,testo,cambia){
  var d=S.strato('ig-pd'); d.style.left=fb[0]+'px'; d.style.top=fb[1]+'px'; d.style.width=fb[2]+'px'; d.style.height=fb[3]+'px';
  var m=h('div','ig-pd-maniglia',null,d); m.tabIndex=0; m.setAttribute('role','slider'); m.setAttribute('aria-label',etichetta); m.setAttribute('aria-valuemin','0'); m.setAttribute('aria-valuemax','100'); m.setAttribute('aria-orientation','horizontal');
  var o={f:.5,mano:false,vivo:false}, preso=null, x0=0, attivo=false;
  function metti(f,daMano){ f=clamp(f,0,1); o.f=f; m.style.left=(f*100).toFixed(2)+'%'; var v=Math.round(f*100); if(m._v!==v){ m._v=v; m.setAttribute('aria-valuenow',v); m.setAttribute('aria-valuetext',testo(f)); }
    if(daMano){ if(!o.mano){ o.mano=true; if(S.ferma) S.ferma(); } cambia(f); } }
  function qui(e){ var r=d.getBoundingClientRect(); return (e.clientX-r.left)/(r.width||1); }
  d.addEventListener('pointerdown',function(e){ if(!o.vivo||preso!=null) return; preso=e.pointerId; x0=e.clientX; attivo=e.pointerType==='mouse'||e.target===m; try{ d.setPointerCapture(e.pointerId); }catch(x){}
    if(attivo){ metti(qui(e),true); e.preventDefault(); } });
  d.addEventListener('pointermove',function(e){ if(preso!==e.pointerId) return; if(!attivo&&Math.abs(e.clientX-x0)>6) attivo=true; if(attivo){ metti(qui(e),true); e.preventDefault(); } });
  function lascia(e,tocco){ if(preso!==e.pointerId) return; if(tocco&&!attivo) metti(qui(e),true); preso=null; attivo=false; try{ d.releasePointerCapture(e.pointerId); }catch(x){} if(tocco) try{ m.focus({preventScroll:true}); }catch(x){} }
  d.addEventListener('pointerup',function(e){ lascia(e,true); }); d.addEventListener('pointercancel',function(e){ lascia(e,false); });      // un tocco senza trascinare porta lì la lama
  m.addEventListener('keydown',function(e){ var k=e.key, p=k==='ArrowLeft'||k==='ArrowDown'?-.05:k==='ArrowRight'||k==='ArrowUp'?.05:k==='PageDown'?-.2:k==='PageUp'?.2:k==='Home'?-1:k==='End'?1:0;
    if(!p) return; e.preventDefault(); e.stopPropagation(); metti(o.f+p,true); });      // le frecce non arrivano alla finestra (che cambierebbe momento) né alla pagina
  o.metti=function(f){ metti(f,false); }; o.mostra=function(v){ v=!!v; if(o.vivo===v) return; o.vivo=v; cls(d,'vis',v); if(!v&&document.activeElement===m) try{ m.blur(); }catch(x){} }; o.libera=function(){ o.mano=false; };
  return o; }
var PANTHEON={ titolo:"Il Pantheon nel tempo", sotto:"Da tempio a chiesa, dalle tegole di bronzo al piombo: la storia di un edificio giunto intero fino a noi",
  fasi:[["126","Ricostruito da Adriano e dedicato a tutti gli dèi, il Pantheon è completato nel 126. L'ingresso è a nord."],
    ["126","Il corpo rotondo misura 56 metri di diametro; la sala all'interno ne misura 43. Al centro della cupola si trova un'apertura circolare (oculo) di circa 9 metri. Davanti all'edificio sorge un portico di sedici colonne di granito: otto grigie in facciata, otto rosa dietro."],
    ["126","La cupola è coperta di tegole di bronzo. Che fossero dorate è un'ipotesi."],
    ["368 o 370","Nel Pantheon si leggono ancora in pubblico le leggi imperiali. Le fonti consultate non lo menzionano più fino al 609."],
    ["392","Non sappiamo quando cessò il culto pagano. Nella ricostruzione della città, il tempio viene chiuso nel 392, l'anno dei divieti imperiali."],
    ["609","Il 13 maggio papa Bonifacio IV consacra il tempio, ricevuto in dono dall'imperatore Foca, come chiesa di Santa Maria ad Martyres. La trasformazione in chiesa ha permesso all'edificio di arrivare intero fino a noi."],
    ["663","Durante una permanenza di dodici giorni a Roma, in luglio, l'imperatore Costante II fa rimuovere le tegole di bronzo e le spedisce verso Costantinopoli."],
    ["731-741","Papa Gregorio III fa ricoprire il tetto con lastre di piombo."],
    ["Oggi","L'edificio si conserva per intero."]],
  fonte:"Scheda del Pantheon, tappe del 609 e del 663 e voci del Liber Pontificalis (vite di Bonifacio IV, Vitaliano e Gregorio III: «tegulis aereis», «chartis plumbeis») in questa pagina; le misure e l'iscrizione di Agrippa sul fregio del portico (CIL VI 896), da Platner e Ashby; l'altezza delle colonne da Ziolkowski. Le immagini sono fotogrammi della città in 3D di questa pagina negli anni indicati: una ricostruzione con le sue ipotesi (la chiusura nel 392 è una scelta del modello, la croce sul frontone è indicativa, le tegole sono di bronzo e non dorate, perché le fonti consultate dicono solo «di bronzo»). La pianta e la vista frontale sono rappresentazioni schematiche; la posizione delle file interne di colonne è indicativa." };
var TETTI={ bronzo:['#E3C27A','#B58A3C','#7C5A22'], senza:['#DCD3C3','#C3B8A4','#9E927C'], piombo:['#B9C0C6','#8E979F','#5F6870'] };
/* l'alzato da nord, in metri (dal modello e da Platner): tamburo di 56 m alto 30,5, sette gradoni, calotta fino a circa 45,6; avancorpo; pronao con otto colonne alte 14,15 su un podio di 1,3 */
function alzato(p,b,id,defs){
  var s=Math.min(b[2]/64,b[3]/49), x0=b[0]+b[2]/2, y0=b[1]+b[3]-(b[3]-46.5*s)/2, g=el('g',{'class':'ig-alz'},p), M=function(x,y){ return [x0+x*s,y0-y*s]; };
  function R(x1,y1,x2,y2,cl,f){ var a=M(x1,y2), c=M(x2,y1); var r=el('rect',{x:r1(a[0]),y:r1(a[1]),width:r1(c[0]-a[0]),height:r1(c[1]-a[1]),'class':cl},g); if(f) r.setAttribute('fill',f); return r; }
  var gt=el('linearGradient',{id:id,x1:0,y1:0,x2:1,y2:0},defs), st=[el('stop',{offset:0},gt),el('stop',{offset:.45},gt),el('stop',{offset:1},gt)], o={g:g,tetto:[]};
  o.colora=function(k){ var c=TETTI[k]; st.forEach(function(q,i){ fissa(q,'stop-color',c[i]); }); };
  el('line',{x1:r1(b[0]),x2:r1(b[0]+b[2]),y1:r1(y0),y2:r1(y0),'class':'ig-alz-suolo'},g);
  R(-28,0,28,30.5,'ig-alz-muro'); [12.2,22,30.2].forEach(function(y){ R(-28.7,y,28.7,y+.9,'ig-alz-cornice'); });
  for(var q=0;q<7;q++){ var hw=27.4-q*.75; o.tetto.push(R(-hw,30.5+q*.8,hw,31.4+q*.8,q?'ig-alz-tetto':'ig-alz-marmo',q?'url(#'+id+')':null)); }
  var a=M(-22.4,36), c=M(22.4,36), top=M(0,45.6); o.tetto.push(el('path',{d:'M'+xy(a)+' Q'+r1(a[0]+(c[0]-a[0])*.06)+' '+r1(top[1])+' '+r1(top[0])+' '+r1(top[1])+' Q'+r1(c[0]-(c[0]-a[0])*.06)+' '+r1(top[1])+' '+xy(c)+' Z',fill:'url(#'+id+')','class':'ig-alz-cupola'},g));
  R(-17.2,0,17.2,24.5,'ig-alz-muro'); R(-17.6,23.6,17.6,24.5,'ig-alz-cornice');
  var p1=M(-17.6,24.5), p2=M(17.6,24.5), p3=M(0,30); el('path',{d:'M'+xy(p1)+' L'+xy(p3)+' L'+xy(p2)+' Z','class':'ig-alz-frontone'},g);
  R(-3.1,1.3,3.1,12.8,'ig-alz-porta'); R(-17,0,17,1.3,'ig-alz-podio');
  for(var k=0;k<8;k++){ var cx=-16.4+k*4.686; R(cx-.74,1.3,cx+.74,15.45,'ig-alz-colonna'); R(cx-1.05,14.6,cx+1.05,15.45,'ig-alz-capitello'); R(cx-1.05,1.3,cx+1.05,1.9,'ig-alz-capitello'); }
  R(-17.3,15.45,17.3,17.45,'ig-alz-trabeazione'); R(-8.5,16.1,8.5,16.8,'ig-alz-iscr');
  var f1=M(-17.6,17.45), f2=M(17.6,17.45), f3=M(0,24.25); el('path',{d:'M'+xy(f1)+' L'+xy(f3)+' L'+xy(f2)+' Z','class':'ig-alz-frontone'},g);
  var cr=M(0,24.25); o.croce=el('path',{d:'M'+r1(cr[0])+' '+r1(cr[1])+' v'+r1(-5*s)+' M'+r1(cr[0]-1.4*s)+' '+r1(cr[1]-3.6*s)+' h'+r1(2.8*s),'class':'ig-alz-croce'},g);
  o.velo=R(-30,0,30,46,'ig-alz-velo');
  o.punti={cupola:[(top[0]-b[0])/b[2],(top[1]+3*s-b[1])/b[3]],croce:[(cr[0]-b[0])/b[2],(cr[1]-4*s-b[1])/b[3]],portico:[(M(-9,8)[0]-b[0])/b[2],(M(-9,8)[1]-b[1])/b[3]],rotonda:[(M(-24,20)[0]-b[0])/b[2],(M(-24,20)[1]-b[1])/b[3]]};
  o.colora('bronzo'); return o;
}
function disegnaPantheon(svg,S,W,H){
  var oriz=W/H>=1.15, pad=oriz?18:12, defs=el('defs',null,svg), fasi=PANTHEON.fasi;
  var T=[1400,4600,8600,18200,22600,27000,32600,37600,42000], tFin=T[8]+5200, tIs=[T[2]+4200,T[3]-500];      // tIs: da quando a quando si vede da vicino l'iscrizione sul fregio
  /* le misure */
  var fb, rb, cb, rib=oriz?58:62;
  if(oriz){ var fw=Math.round(W*(W<700?0.62:0.64)); fb=[pad,pad,fw,H-2*pad-rib-10]; rb=[pad,H-pad-rib,fw,rib]; cb=[pad+fw+24,pad+4,W-(pad+fw+24)-pad,H-2*pad-4]; }
  else { var fh=Math.round(Math.min(H*0.44,(W-2*pad)*0.66)); fb=[pad,pad,W-2*pad,fh]; rb=[pad,H-rib-2,W-2*pad,rib]; cb=[pad,fb[1]+fh+12,W-2*pad,rb[1]-(fb[1]+fh+12)-6]; }
  var clip=el('clipPath',{id:'ig-p-clip'},defs); el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],rx:12},clip);
  var foto=el('g',{'class':'ig-p-foto'},svg); el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],rx:12,'class':'ig-p-foto-fondo'},foto);
  var dentro=el('g',{'clip-path':'url(#ig-p-clip)'},foto);
  /* l'alzato vettoriale: c'è sempre sotto le fotografie (si vede finché non sono pronte, o se non ci sono) */
  var alz=alzato(dentro,[fb[0]+fb[2]*0.08,fb[1]+fb[3]*0.1,fb[2]*0.84,fb[3]*0.84],'ig-p-tetto',defs), alzEt=tx(dentro,fb[0]+fb[2]-12,fb[1]+fb[3]-12,'ig-p-dida','vista da nord: schema','end');
  /* le fotografie */
  var ANNI=[130,370,400,609.5,663,740,852], ETI=['130','370','400','609','663','740','852'], quale=[0,0,0,1,2,3,4,5,6];
  var imm=ANNI.map(function(){ var im=el('image',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],preserveAspectRatio:'xMidYMid slice','class':'ig-p-img'},dentro); return {im:im,ok:false}; });
  var punti={}, haFoto=false, didaF=el('g',{'class':'ig-p-dida-f'},foto), didaR=el('rect',{x:fb[0]+10,y:fb[1]+fb[3]-30,height:20,rx:10,'class':'ig-p-dida-fondo'},didaF), didaT=tx(didaF,fb[0]+20,fb[1]+fb[3]-16,'ig-p-dida-t','');
  var posa={t:[-69.6,4.1,-69.4],c:[-76.6,8.4,-82.2]}, pdUrl=[null,null], pdIm=null;      // le due foto del «prima e dopo» finale (le immagini si fanno più sotto)
  /* il fregio da vicino (23 dicembre 2026, l'utente: «non c'era una scritta sul timpano?»): la scritta c'era, ma nella foto d'insieme non si leggeva */
  var gIs=el('g',{'class':'ig-p-iscr-f'},dentro), imIs=el('image',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],preserveAspectRatio:'xMidYMid slice'},gIs), okIs=false;
  var alI=oriz?74:64, yI=fb[1]+fb[3]-alI; el('rect',{x:fb[0],y:yI,width:fb[2],height:alI,'class':'ig-p-iscr-b'},gIs);
  var tI1=tx(gIs,fb[0]+fb[2]/2,yI+(oriz?31:26),'ig-p-iscr-l','M · AGRIPPA · L · F · COS · TERTIVM · FECIT','middle'), fzI=oriz?23:17; tI1.style.fontSize=fzI+'px';
  var tI2=tx(gIs,fb[0]+fb[2]/2,yI+(oriz?55:47),'ig-p-iscr-t','«Marco Agrippa, figlio di Lucio, console per la terza volta, fece.» Sta sul fregio, sotto il timpano.','middle'); if(largo(tI2)>fb[2]-20) tI2.textContent='«Marco Agrippa, figlio di Lucio, console tre volte, fece.»';
  while((largo(tI1)>fb[2]-24)&&fzI>9){ fzI-=1; tI1.style.fontSize=fzI+'px'; }
  fotogrammi('pantheon',ANNI.concat([{a:130,posa:{t:[-70.05,3.55,-73.2],c:[-70.5,2.75,-77.6]},punti:[]}]),posa,Math.round(fb[2]),Math.round(fb[3]),[['cupola',-70,6.2,-68],['croce',-70,4.8,-73.2],['portico',-71.2,3,-73.3],['rotonda',-72.6,3.6,-67]],function(i,r){ if(i===ANNI.length){ href(imIs,r.url); okIs=true; if(ultimoT!=null) S.passo(ultimoT); return; }
    href(imm[i].im,r.url); imm[i].ok=true; haFoto=true; if(r.p) punti=r.p; if(i===0||i===ANNI.length-1){ var j2=i?1:0; pdUrl[j2]=r.url; if(pdIm){ href(pdIm[j2],r.url); pdOk[j2]=true; } } if(ultimoT!=null) S.passo(ultimoT); });      // anche a animazione ferma (pausa, «Riduci movimento») la foto pronta si vede subito
  /* la pianta: il primo quadro */
  var gP=el('g',{'class':'ig-p-pianta'},svg), pk=Math.min(fb[2]/(oriz?132:112),(fb[3]-26)/100), pc=[fb[0]+fb[2]*(oriz?0.34:0.5),fb[1]+14+60*pk];
  function PP(x,y){ return [pc[0]+x*pk,pc[1]+y*pk]; }
  el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],rx:12,'class':'ig-p-carta'},gP);
  var pr=PP(-22.5,27.5), pr2=PP(22.5,46.5); el('rect',{x:r1(pr[0]),y:r1(pr[1]),width:r1(pr2[0]-pr[0]),height:r1(pr2[1]-pr[1]),'class':'ig-p-nettuno'},gP);
  var lin=[];
  function linea(d,cl){ var p=el('path',{d:d,'class':cl||'ig-p-tratto'},gP); scopri(p); lin.push(p); return p; }
  var c0=PP(0,0);
  linea('M'+r1(c0[0])+' '+r1(c0[1]-28*pk)+' a'+r1(28*pk)+' '+r1(28*pk)+' 0 1 1 -0.01 0 Z');
  linea('M'+r1(c0[0])+' '+r1(c0[1]-21.6*pk)+' a'+r1(21.6*pk)+' '+r1(21.6*pk)+' 0 1 1 -0.01 0 Z','ig-p-tratto sottile');
  var av1=PP(-17.2,-36.25), av2=PP(17.2,-23.75); linea('M'+xy(av1)+' H'+r1(av2[0])+' V'+r1(av2[1])+' H'+r1(av1[0])+' Z');
  var pn1=PP(-17,-49.85), pn2=PP(17,-36.25); linea('M'+xy([pn1[0],pn2[1]])+' V'+r1(pn1[1])+' H'+r1(pn2[0])+' V'+r1(pn2[1]),'ig-p-tratto sottile');
  var occ=el('circle',{cx:r1(c0[0]),cy:r1(c0[1]),r:r1(4.5*pk),'class':'ig-p-occhio'},gP);
  var colonne=[]; for(var k=0;k<8;k++){ var q=PP(-16.4+k*4.686,-49); colonne.push(el('circle',{cx:r1(q[0]),cy:r1(q[1]),r:r1(Math.max(2,.9*pk)),'class':'ig-p-col grigia'},gP)); }
  [-44.2,-39.4].forEach(function(y){ [-16.4,-7,7,16.4].forEach(function(x){ var q=PP(x,y); colonne.push(el('circle',{cx:r1(q[0]),cy:r1(q[1]),r:r1(Math.max(2,.9*pk)),'class':'ig-p-col rosa'},gP)); }); });
  /* le quote */
  function quota(x1,y1,x2,y2,testo,sotto){ var g=el('g',{'class':'ig-p-quota'},gP), a=PP(x1,y1), b=PP(x2,y2); el('path',{d:'M'+xy(a)+' L'+xy(b)+' M'+r1(a[0])+' '+r1(a[1]-4)+' v8 M'+r1(b[0])+' '+r1(b[1]-4)+' v8'},g);
    tx(g,(a[0]+b[0])/2,(a[1]+b[1])/2+(sotto?15:-6),'ig-p-quota-t',testo,'middle'); return g; }
  var q56=quota(-28,36,28,36,'56 m',true), q34=quota(-17,-55,17,-55,'34 m');
  var qOcc=el('g',{'class':'ig-p-quota'},gP), qo=PP(4.5,0); el('path',{d:'M'+xy(qo)+' l'+r1(26)+' '+r1(-14)},qOcc); tx(qOcc,qo[0]+30,qo[1]-16,'ig-p-quota-t',"occhio di 9 m",'start');
  var nord=el('g',{'class':'ig-p-quota',transform:'translate('+r1(PP(23,-44)[0])+','+r1(PP(23,-44)[1])+')'},gP); el('path',{d:'M0 -7 L5 4 L0 1 L-5 4 Z','class':'ig-p-nord'},nord); tx(nord,9,3,'ig-p-quota-t','ingresso a nord','start');
  var lN=tx(gP,pr[0]+(pr2[0]-pr[0])/2,pr2[1]-7,'ig-p-nettuno-t','basilica di Nettuno','middle'); if(pr2[1]>fb[1]+fb[3]-4) lN.remove();
  /* la legenda della pianta, accanto */
  var lx=oriz?fb[0]+fb[2]*0.68:fb[0]+12, ly=oriz?fb[1]+fb[3]*0.3:fb[1]+fb[3]-50, gLeg=el('g',{'class':'ig-p-pleg'},gP);
  if(oriz){ tx(gLeg,lx,ly,'ig-p-pleg-tit','PIANTA'); tx(gLeg,lx,ly+18,'ig-p-pleg-sot','schema, misure di Platner e Ashby');
    [['grigia','8 colonne di granito grigio'],['rosa','8 di granito rosa']].forEach(function(v,i){ el('circle',{cx:lx+5,cy:ly+44+i*20,r:4.5,'class':'ig-p-col '+v[0]},gLeg); tx(gLeg,lx+16,ly+48+i*20,'ig-p-pleg-t',v[1]); });
    var ln2=tx(gLeg,lx,ly+96,'ig-p-pleg-sot','le file interne: indicative'); }
  else { [['grigia','8 grigie'],['rosa','8 rosa']].forEach(function(v,i){ el('circle',{cx:lx+5,cy:ly+i*18,r:4,'class':'ig-p-col '+v[0]},gLeg); tx(gLeg,lx+14,ly+4+i*18,'ig-p-pleg-t',v[1]); }); tx(gLeg,lx,ly+38,'ig-p-pleg-sot','pianta: schema'); }
  /* i fumetti sulle fotografie */
  var fum={cupola:fumetto(svg,fb,'tegole di bronzo','dx'),croce:fumetto(svg,fb,'una croce (indicativa)','dx'),portico:fumetto(svg,fb,'sedici colonne','sx'),rotonda:fumetto(svg,fb,'56 m di diametro','sx'),
    chiuso:fumetto(svg,fb,'chiuso: data scelta dal modello','sx'),via:fumetto(svg,fb,'via le tegole','dx'),piombo:fumetto(svg,fb,'lastre di piombo','dx')};
  /* il nastro del tempo: uso e copertura */
  /* la colonna dei nomi è larga quanto «COPERTURA» vera e le fasce alte quanto le loro scritte (25 novembre 2026: sul telefono «COPERTURA» finiva sotto la fascia) */
  var gR=el('g',{'class':'ig-p-nastro'},svg), eU=tx(gR,rb[0],0,'ig-p-n-et','USO'), eC=tx(gR,rb[0],0,'ig-p-n-et','COPERTURA'), pB=tx(gR,0,0,'ig-p-b-t','tempio'), rh=Math.max(13,Math.ceil(corpo(pB)+4)); pB.remove();
  var rx0=rb[0]+Math.max(oriz?78:66,colonna([eU,eC])+10), rx1=rb[0]+rb[2]-6, A0=100, A1=800, X=function(a){ return rx0+(a-A0)/(A1-A0)*(rx1-rx0); };
  var y1=rb[1]+8, y2=y1+rh+6; eU.setAttribute('y',r1(y1+rh-2.5-(rh-13)/2)); eC.setAttribute('y',r1(y2+rh-2.5-(rh-13)/2));
  var pt=el('pattern',{id:'ig-p-trat',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs); el('rect',{width:6,height:6,fill:'#F2ECE0'},pt); el('rect',{width:2.2,height:6,fill:'#CDBFA6'},pt);
  var bande=[[y1,126,392,'tempio','ig-p-b tempio'],[y1,392,609,'chiuso','ig-p-b chiuso'],[y1,609,800,'chiesa','ig-p-b chiesa'],[y2,126,663,'bronzo','ig-p-b bronzo'],[y2,663,736,'senza','ig-p-b senza'],[y2,736,800,'piombo','ig-p-b piombo']].map(function(q){
    var g=el('g',{'class':q[4]},gR); el('rect',{x:r1(X(q[1])),y:r1(q[0]),width:r1(X(q[2])-X(q[1])-1),height:rh,rx:2},g); var t=tx(g,X(q[1])+5,q[0]+rh-3,'ig-p-b-t',q[3]); if(largo(t)>X(q[2])-X(q[1])-8) t.remove(); return g; });
  var cpR=el('clipPath',{id:'ig-p-cn'},defs), cpRr=el('rect',{x:r1(rx0-2),y:r1(y1-8),width:0,height:r1(rh*2+20)},cpR); bande.forEach(function(g){ g.setAttribute('clip-path','url(#ig-p-cn)'); });
  var silenzio=el('g',{'class':'ig-p-silenzio','clip-path':'url(#ig-p-cn)'},gR); el('rect',{x:r1(X(370)),y:r1(y1-3),width:r1(X(609)-X(370)),height:rh+6,fill:'url(#ig-p-trat)',rx:2},silenzio); var tS=tx(silenzio,X(489),y1+rh-3,'ig-p-sil-t','le fonti tacciono','middle'); if(largo(tS)>X(609)-X(370)-6) tS.textContent='silenzio';
  var tCh=bande[1].querySelector('text'); if(tCh&&X(392)+5+largo(tCh)>X(489)-largo(tS)/2-4) tCh.remove();      // «chiuso» finiva sotto «le fonti tacciono»: resta la scritta del silenzio (lo stato chiuso lo dice la colonna)
  var tick=[126,392,609,663,736], tl=['126','392','609','663','731-741'];
  tick.forEach(function(a,i){ var an=i===2?'end':i===3?'start':i===4?'end':'middle', t=tx(gR,X(a)+(i===2?3:i===3?-3:0),y2+rh+14,'ig-p-n-anno',tl[i],an); if(i===4){ t.setAttribute('x',r1(Math.min(X(a)+24,rx1))); if(rx1-rx0<380){ t.setAttribute('y',r1(y1-9)); t.setAttribute('x',r1(rx1)); } } });
  var cur=el('g',{'class':'ig-p-cur'},gR); el('line',{x1:0,x2:0,y1:r1(y1-6),y2:r1(y2+rh+3),'class':'ig-p-cur-l'},cur); el('circle',{cx:0,cy:r1(y1-6),r:4,'class':'ig-p-cur-p'},cur);
  /* la colonna di destra (o sotto): l'anno, lo stato, le parole della fonte */
  var gC=el('g',{'class':'ig-p-col-d'},svg), stretta=cb[2]<230, fsA=oriz?Math.min(64,cb[2]/4.2):Math.min(36,W/10);
  var tA=tx(gC,cb[0],cb[1]+fsA*.82,'ig-p-anno',''); tA.style.fontSize=r1(fsA)+'px';
  var tStato=el('text',{x:r1(cb[0]),y:r1(cb[1]+fsA*.82+24),'class':'ig-p-stato'},gC);
  var STATI=['IL TEMPIO DI TUTTI GLI DÈI','IL TEMPIO DI TUTTI GLI DÈI','TEGOLE DI BRONZO','LE FONTI TACCIONO','TEMPIO CHIUSO','SANTA MARIA AD MARTYRES','VIA IL BRONZO','IL TETTO DI PIOMBO','INTERO FINO A NOI'];
  var CIT=[null,null,null,null,null,["«Chiese all'imperatore Foca il tempio chiamato Pantheon, e ne fece la chiesa della beata Maria sempre vergine e di tutti i martiri.»","Liber Pontificalis, vita di Bonifacio IV"],
    ["«Scoperchiò anche la chiesa di Santa Maria ad Martyres, che aveva le tegole di bronzo, e le mandò alla città imperiale.»","Liber Pontificalis, vita di Vitaliano"],["«chartis plumbeis»: con lastre di piombo","Liber Pontificalis, vita di Gregorio III"],null];
  var yCit=cb[1]+fsA*.82+(oriz?64:42), hCit=(oriz?cb[1]+cb[3]:cb[1]+cb[3])-yCit, gCit=el('g',{'class':'ig-p-cita'},gC), citVista=-1;
  var SCH=[[['costruito da','Adriano'],['completato','nel 126'],['ingresso','a nord'],['sul fregio','M·AGRIPPA·L·F·COS·TERTIVM·FECIT']],      /* l'iscrizione di Agrippa sta sul fregio, non nel timpano (CIL VI 896; commento del Pantheon in js/monumenti.js, da Platner e Ashby, 24 novembre 2026) */[['rotonda','56 m, 43,2 dentro'],['occhio','9 m'],['portico','34 × 13,6 m'],['colonne','16, alte 14,15 m']],
    [['copertura','tegole di bronzo'],['dorate?',"un'ipotesi"]],[['ultima notizia','368 o 370'],['poi','nessuna fino al 609']],[['fine del culto','non si sa'],['nel modello','392']],null,null,null,[['oggi','si conserva per intero']]];
  function scriviCit(i){ gCit.textContent=''; var c=CIT[i]; if(stretta) return;
    if(!c && SCH[i]){ var rr=SCH[i], rh2=oriz?28:24, wl0=oriz&&!stretta?112:96;      /* la chiave lunga («ULTIMA NOTIZIA») spinge il valore a destra (24 novembre 2026) */ if(rr.length*rh2+4>hCit) rr=rr.slice(0,Math.max(0,Math.floor((hCit-4)/rh2)));
      rr.forEach(function(r,j){ var y=yCit+j*rh2; el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(y),y2:r1(y),'class':'ig-p-sch-filo'},gCit); var kq=tx(gCit,cb[0],y+rh2*.66,'ig-p-sch-k',r[0].toUpperCase()), wl=Math.max(wl0,largo(kq)*1.1+12); var v=tx(gCit,cb[0]+wl,y+rh2*.68,'ig-p-sch-v'+(/·/.test(r[1])?' iscr':''),r[1]); if(largo(v)>cb[2]-wl){ v.style.fontSize='14px'; } if(largo(v)>cb[2]-wl){ v.setAttribute('x',r1(cb[0])); v.setAttribute('y',r1(y+rh2*.68+17)); var fz=14; while(largo(v)>cb[2]&&fz>9){ fz-=1; v.style.fontSize=fz+'px'; } } });      // l'iscrizione, se non entra accanto, va a capo sotto la sua voce
      return; }
    if(!c||hCit<60) return; var fq=oriz&&!stretta?18:15.5, t=el('text',{x:r1(cb[0]+14),y:r1(yCit+fq),'class':'ig-p-cita-t'},gCit); t.style.fontSize=fq+'px';
    var n=avvolgi(t,c[0],cb[2]-16,fq*1.22), hh=n*fq*1.22; if(hh+24>hCit){ gCit.textContent=''; return; } el('rect',{x:r1(cb[0]),y:r1(yCit),width:3,height:r1(hh+20),rx:1.5,'class':'ig-m-cita-filo'},gCit); tx(gCit,cb[0]+14,yCit+hh+fq*.4+12,'ig-m-cita-chi',c[1]); }
  /* il finale: tre coperture una accanto all'altra */
  var gF=el('g',{'class':'ig-p-tre'},svg); el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],rx:12,'class':'ig-p-carta'},gF);
  var tre=[['bronzo','126-663','tegole di bronzo'],['senza','663-731/741','senza tegole'],['piombo','dal 731-741','lastre di piombo']].map(function(v,i){
    var w3=(fb[2]-24)/3, bx=[fb[0]+12+i*w3,fb[1]+10,w3,fb[3]-46], g=el('g',{'class':'ig-p-tre-i'},gF); g.style.transitionDelay=(i*260)+'ms';
    var a=alzato(g,[bx[0]+6,bx[1],bx[2]-12,bx[3]],'ig-p-t3'+i,defs); a.colora(v[0]); cls(a.croce,'vis',i>0); cls(a.velo,'vis',false);
    tx(g,bx[0]+bx[2]/2,fb[1]+fb[3]-24,'ig-p-tre-a',v[1],'middle'); tx(g,bx[0]+bx[2]/2,fb[1]+fb[3]-9,'ig-p-tre-t',v[2],'middle'); return g; });
  /* in fondo, dopo le tre coperture, il «prima e dopo» come nella Curia (24 novembre 2026, l'utente: «mettendo alla fine l'immagine a slide che mostra il Pantheon iniziale
     con quello finale»): il primo fotogramma (130, tempio con le tegole di bronzo) a sinistra della lama, l'ultimo (852, chiesa col tetto di piombo) a destra; stessa posa,
     stessa inquadratura. Solo se ci sono le due fotografie: senza la città in 3D il finale restano le tre coperture */
  var gPD=el('g',{'class':'ig-p-pd'},svg), dPD=el('g',{'clip-path':'url(#ig-p-clip)'},gPD), pdOk=[false,false];
  pdIm=[0,1].map(function(j){ var im=el('image',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],preserveAspectRatio:'xMidYMid slice'},dPD); if(pdUrl[j]){ href(im,pdUrl[j]); pdOk[j]=true; } return im; });
  var cpW=el('clipPath',{id:'ig-p-wipe'},defs), cpWr=el('rect',{x:fb[0],y:fb[1],width:fb[2]/2,height:fb[3]},cpW); pdIm[0].setAttribute('clip-path','url(#ig-p-wipe)'); dPD.insertBefore(pdIm[1],pdIm[0]);      // il 130 sta sopra l'852 e si vede a sinistra della lama
  var lamaP=el('g',{'class':'ig-c-lama'},dPD); el('line',{x1:0,x2:0,y1:fb[1],y2:fb[1]+fb[3]},lamaP); el('circle',{cx:0,cy:r1(fb[1]+fb[3]/2),r:13},lamaP); el('path',{d:'M-4 '+r1(fb[1]+fb[3]/2-5)+' l-5 5 l5 5 M4 '+r1(fb[1]+fb[3]/2-5)+' l5 5 l-5 5','class':'ig-c-lama-f'},lamaP);
  var pW1=tx(dPD,fb[0]+12,fb[1]+fb[3]-14,'ig-c-wipe-t','130 · il tempio','start'), pW2=tx(dPD,fb[0]+fb[2]-12,fb[1]+fb[3]-14,'ig-c-wipe-t','852 · la chiesa','end');
  if(largo(pW1)+largo(pW2)+60>fb[2]){ pW1.textContent='130'; pW2.textContent='852'; }
  var pdP=cursorePD(S,fb,'Prima e dopo: il Pantheon nel 130 e nell\'852',function(f){ return f<.15?'quasi tutto l\'852, la chiesa col tetto di piombo':f>.85?'quasi tutto il 130, il tempio con le tegole di bronzo':'a sinistra il 130, a destra l\'852'; },function(){ if(ultimoT!=null) S.passo(ultimoT); });
  var tPD=T[8]+6200; tFin=tPD+7000;
  var visto=-1, ultimoT=null;
  S.passo=function(t){
    ultimoT=t; var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; }); var ii=Math.max(0,i);
    /* la pianta nei primi due momenti, poi le fotografie */
    var inPianta=t<T[2]-200; cls(gP,'vis',t>=T[0]-300&&inPianta);
    lin.forEach(function(p,j){ traccia(p,E.io(fase(t,T[0]+j*380,T[0]+900+j*380))); });
    colonne.forEach(function(c,j){ cls(c,'vis',t>=T[1]+200+j*70); }); cls(occ,'vis',t>=T[0]+1600);
    cls(q56,'vis',t>=T[1]+400); cls(q34,'vis',t>=T[1]+800); cls(qOcc,'vis',t>=T[1]+1200); cls(nord,'vis',t>=T[0]+1800); cls(gLeg,'vis',t>=T[1]+1600);
    var fin=t>=T[8]+1400, vPD=t>=tPD&&pdOk[0]&&pdOk[1]; cls(foto,'vis',t>=T[2]-700); cls(gF,'vis',fin&&!vPD); tre.forEach(function(g){ cls(g,'vis',fin&&!vPD); });
    /* il prima e dopo finale: la lama va e viene finché nessuno la prende */
    var wp=fase(t,tPD+800,tPD+4600), fw=.5+0.22*Math.sin(wp*Math.PI*2)*(1-wp*0.4); if(t<tPD) pdP.libera(); if(pdP.mano) fw=pdP.f; else pdP.metti(fw); pdP.mostra(vPD);
    var wx=fb[0]+fb[2]*fw; cls(gPD,'vis',vPD); fissa(cpWr,'width',r1(wx-fb[0])); fissa(lamaP,'transform','translate('+r1(wx)+',0)'); cls(lamaP,'vis',vPD); cls(pW1,'vis',vPD); cls(pW2,'vis',vPD);
    var fq=quale[ii]; imm.forEach(function(m,j){ cls(m.im,'vis',m.ok&&j===fq&&t>=T[2]-700); var t0=T[Math.max(2,quale.indexOf(j))]-700, kb=1+0.05*E.io(fase(t,t0,t0+5200)); fissa(m.im,'transform','translate('+r1(fb[0]+fb[2]/2)+','+r1(fb[1]+fb[3]/2)+') scale('+Math.round(kb*1000)/1000+') translate('+r1(-fb[0]-fb[2]/2)+','+r1(-fb[1]-fb[3]/2)+')'); });
    var conFoto=imm[fq]&&imm[fq].ok; cls(alz.g,'vis',!conFoto); cls(alzEt,'vis',!conFoto);
    alz.colora(i>=7?'piombo':i>=6?'senza':'bronzo'); cls(alz.croce,'vis',i>=5); cls(alz.velo,'vis',i===4);
    scrivi(didaT,conFoto?'La città di questa pagina, anno '+ETI[fq]:''); if(conFoto) fissa(didaR,'width',r1(largo(didaT)+20)); cls(didaF,'vis',conFoto&&t>=T[2]-200&&!vPD&&!(okIs&&t>=tIs[0]&&t<tIs[1]));      // nel prima e dopo le due foto hanno già i loro anni: la didascalia li copriva (25 novembre 2026)
    var P2=conFoto?punti:alz.punti; function F(nome,chiave,da,a){ var f=fum[nome], q=P2[chiave]; cls(f,'vis',!!q&&t>=da&&t<a&&!fin); if(q) f.metti(q); }
    F('rotonda','rotonda',T[2]+300,T[2]+2600); F('portico','portico',T[2]+900,T[2]+3600); F('cupola','cupola',T[2]+1400,okIs?tIs[0]-300:T[3]-200); cls(gIs,'vis',okIs&&t>=tIs[0]&&t<tIs[1]);
    F('chiuso','portico',T[4]+600,T[5]-200); F('croce','croce',T[5]+800,T[6]-200); F('via','cupola',T[6]+800,T[7]-200); F('piombo','cupola',T[7]+800,T[8]+1200);
    /* il nastro */
    var anni=[126,126,126,369,392,609,663,736,800], a=i<1?126:i>=8?800:lerp(anni[ii],anni[Math.min(8,ii+1)],E.io(fase(t,T[ii+1]-900,T[ii+1])));
    if(i>=8) a=lerp(736,800,E.io(fase(t,T[8],T[8]+1200)));
    cls(gR,'vis',t>=T[0]+400); fissa(cur,'transform','translate('+r1(X(a))+',0)'); fissa(cpRr,'width',r1(Math.max(0,X(a)-rx0+2)));
    bande.forEach(function(g,j){ var q=[[126,392],[392,609],[609,800],[126,663],[663,736],[736,800]][j]; cls(g,'vis',a>=q[0]-1); cls(g,'ora',a>=q[0]&&a<q[1]+(j===2||j===5?1:0)); });
    cls(silenzio,'vis',i>=3);
    /* la colonna */
    cls(gC,'vis',t>=T[0]-200); if(i!==visto){ visto=i; scrivi(tA,i<0?'':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>20){ fa-=2; tA.style.fontSize=fa+'px'; } tStato.textContent=''; if(i>=0){ avvolgi(tStato,STATI[ii],cb[2],17); } scriviCit(ii); }
    cls(gC,'cambia',i>=0&&t<T[ii]+120);
  };
  S.dura=tFin;
  S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   10. La Curia nel tempo
   Aggiunta il 23 novembre 2026; rivista da capo il 29 novembre 2026 sulla voce «Curia Iulia» di Platner e Ashby (frasi e tabella in coda a src/testi/topografia-fonti.md, «La Curia
   nel tempo: controllo dell'infografica del 29 novembre»): misure 25,20 x 17,61, contrafforti, porta di 5,90 m, scala, niente portichetto, incendio «di Carino», abside di Onorio I,
   porte portate al Laterano da Borromini. Quello che segue è il commento del 23 novembre, superato dove dice altro.
   La tavola è la facciata della Curia vista di fronte, disegnata con le misure del modello (js/monumenti.js, curiaAula e curia: aula di 27 x 18 m,
   zoccolo di lastre di marmo, stucco a finti blocchi, cornice, frontone, tre finestre, porta con i battenti di bronzo; il portichetto «discusso»; le statue di bronzo sul frontone
   come sulle monete della Curia di Augusto, «qui indicative»; la chiesa: stesse mura, niente portico né statue, croce indicativa). Fatti: l'incendio del 283 e la ricostruzione
   di Diocleziano (EVENTI tetrarchia293 e scheda dei Fori in js/dati.js), l'altare della Vittoria tolto nel 357, rimesso «probabilmente sotto Giuliano: le fonti non dicono quando»,
   tolto di nuovo verso il 382 (tappa 384, con le voci di Simmaco e di Ambrogio), il Senato «attestato fino al 603» (scheda dei Fori), «Dov'è il Senato?» di Gregorio Magno nel 593,
   Onorio I e la chiesa del beato Adriano «ai Tre Fati» (tappa 630 e scheda santadriano, Liber Pontificalis), le porte di bronzo in San Giovanni in Laterano dal 1660 (commento
   del monumento curia), «ancora in piedi» (CERTEZZA), chiesa «per più di mille anni» (dal 625-638 al restauro del 1654, Platner e Ashby). Schemi: l'incendio (della Curia di prima non si disegna la forma: resta un contorno), la facciata,
   l'altare (un altare qualsiasi: dove stesse nell'aula e com'era non è detto qui), il cantiere. Le fotografie sono fotogrammi della città in 3D di questa pagina nel 300, nel 384 e nel 700.
   Dal 26 novembre 2026 la Curia assorbe «L'altare della Vittoria» (l'utente: «Ha senso ancora l'infografica dell'altare della vittoria visto che ne parliamo anche in quella
   della Curia?», poi «Sì»; quella infografica, con la pianta dell'aula, resta nella storia di git). Ne vengono due quadri, con i testi già verificati e corretti dall'utente:
   - 357, il secondo: tappa del 357 (testo e voce di Simmaco, Relazione III 8: «Non tolse nulla ai privilegi delle vergini sacre… non negò le spese ai riti romani») e il commento
     delle fonti in testa a js/dati.js, 357: Ambrogio, Lettera 18, 32 («Constantius […] Jussit auferri, non jussit reponi»: chi rimise l'altare non si sa; traduzione nostra);
   - 392-394: tappa del 394 (testo e storici): Eugenio cristiano che fa doni ai senatori dei culti tradizionali, con l'appoggio di Arbogaste; Paolino di Milano che «menziona anche
     l'altare della Vittoria e i fondi per i riti», «le fonti divergono»; protagonisti: Eugenio 392-394. Sul nastro, 392-394 è segnato incerto.
   Dalla tappa del 384 si apre sul primo quadro del 357 (campo da di INFO). */
var CURIA={ titolo:"La Curia nel tempo", sotto:"L'aula del Senato, dall'incendio del 283 alla chiesa di Sant'Adriano",
  fasi:[["Prima del 283","Nel Foro romano sorge la Curia, l'edificio in cui si riunisce il Senato. È quella di Augusto, con un portico davanti: qui è disegnata secondo l'ipotesi dell'archeologo Fatucci (2009)."],
    ["283","Al tempo dell'imperatore Carino (283-285) un incendio colpisce il Foro. La Curia brucia."],
    ["284-305","Diocleziano la fa ricostruire: un'aula di 25 metri per 18. È quella che si vede ancora oggi."],
    ["284-305","L'edificio è in calcestruzzo rivestito di mattoni, con un robusto sostegno (contrafforte) a ogni angolo. La parte inferiore della facciata è rivestita di lastre di marmo, quella superiore di stucco che imita blocchi di marmo bianco. Una scala conduce alla porta, alta quasi sei metri, sopra la quale si aprono tre grandi finestre. Le statue sul frontone, la parte superiore triangolare della facciata, non sono disegnate: le mostra solo un disegno del Cinquecento."],
    ["357","Durante la sua visita, l'imperatore Costanzo II fa togliere dalla Curia l'altare della dea Vittoria."],
    ["357","Secondo Simmaco, però, Costanzo rispetta i privilegi delle Vestali, le sacerdotesse di Vesta, e continua a finanziare i riti tradizionali. Ambrogio osserva che l'imperatore ordinò di rimuovere l'altare, non di ripristinarlo."],
    ["dopo il 357","L'altare torna al suo posto, probabilmente sotto Giuliano: le fonti non dicono quando."],
    ["verso il 382","L'imperatore Graziano lo fa togliere di nuovo."],
    ["384","Simmaco, prefetto di Roma, chiede che l'altare torni nella Curia. Ambrogio, vescovo di Milano, si oppone. Valentiniano II respinge la richiesta."],
    ["392-394","Con l'appoggio del generale Arbogaste, Eugenio diventa imperatore d'Occidente. È cristiano, ma fa doni ai senatori che difendono i culti tradizionali. Paolino di Milano cita anche l'altare della Vittoria: le fonti non concordano."],
    ["593","Dopo la guerra contro i Goti, la Curia viene abbandonata, ma resta in piedi. «Dov'è il Senato?», chiede Gregorio Magno. Le fonti attestano ancora l'esistenza del Senato fino al 603."],
    ["625-638","Papa Onorio I trasforma la Curia nella chiesa del beato Adriano «ai Tre Fati» e aggiunge un'abside, uno spazio a pianta semicircolare. La facciata resta com'era: secondo Hülsen, molti frammenti dello stucco erano ancora visibili nel Cinquecento. La croce sul frontone è indicativa."],
    ["verso il 1660","Le porte di bronzo rimangono nella Curia per più di mille anni. Verso il 1660 l'architetto Borromini le trasferisce nella basilica di San Giovanni in Laterano, dove si trovano ancora oggi."],
    ["Oggi","La Curia è ancora in piedi: è stata una chiesa per più di mille anni. Così è arrivata fino a noi."]],      // 7 dicembre 2026: «fino al Novecento» non aveva una fonte letta (riserva 336); chiesa dal 625-638 (Liber Pontificalis) e ancora nel restauro del 1654 (Platner e Ashby, «Curia Iulia», p. 145)
  fonte:"Le scene in tre dimensioni sono ricostruzioni: le misure della facciata vengono dal modello della città, mentre persone, volti, edifici vicini, impalcature e forma delle fiamme sono indicativi. Del portico davanti alla Curia di Augusto si segue l'ipotesi di Fatucci (2009). L'interno: tre file di gradini per lato, altare in fondo alla sala, pavimento a rosette e cornucopie, marmo sulle pareti (voci «Curia Julia», che cita Claridge, e «Altar of Victory» della Wikipedia inglese); la statua d'oro della Vittoria su un globo e i senatori che, entrando, vi bruciano incenso e versano vino sono in Erodiano (V 5, 7). Dopo la rimozione dell'altare le fonti non dicono che cosa accadde alla statua: qui resta al suo posto. Tappe del 293, del 357, del 384, del 394 e del 630, schede del Foro e di Sant'Adriano e voci di Simmaco (Relazione III 8 e 10), di Ambrogio (Lettera 18, 8 e 32, nel latino annotato fra le fonti della pagina: traduzione nostra) e del Liber Pontificalis (vita di Onorio I) in questa pagina; per Eugenio e Paolino di Milano la tappa del 394 e il suo riquadro degli storici, che dice che le fonti divergono. L'incendio «di Carino», la ricostruzione di Diocleziano, le misure (25,20 per 17,61 metri), i contrafforti, il marmo e lo stucco della facciata, la scala, la porta di 5,90 metri, le tre finestre, l'abside di Onorio I e il trasferimento delle porte al Laterano a opera di Borromini vengono dalla voce «Curia Iulia» di Platner e Ashby (1929). L'altare fu rimesso «probabilmente» sotto Giuliano: le fonti non precisano quando. Dopo i Goti la Curia «rimase abbandonata» per Hülsen (Il Foro Romano, 1905) ed era ancora «sostanzialmente intatta» nel VI secolo per Augenti (1999). La facciata è uno schema: l'altezza dell'aula, la forma dei contrafforti, il numero dei gradini e la grandezza delle finestre sono scelte ricostruttive, come nel modello della città in 3D; le statue sul frontone non sono disegnate (le mostra solo un disegno del Cinquecento; sulle monete la Curia di Augusto ha in cima una Vittoria) e la croce è indicativa; l'incendio e il cantiere sono disegni; la Curia di prima del 283 è un contorno, con davanti il portico ricostruito da Fatucci (2009), che è un'ipotesi. L'altare raffigurato è generico. Le immagini sono fotogrammi della città in 3D di questa pagina negli anni indicati." };
/* La Curia nel tempo, rifatta il 23 dicembre 2026 con tavole del plastico (src/plastico/curia.js): si parte dalla Curia di Augusto col suo portico (ipotesi di Fatucci 2009), poi
   l'incendio, il cantiere, l'aula con l'altare della Vittoria che va e viene, l'abbandono, la chiesa, le porte. La fine è quella di prima: le fotografie della città del 384 e del 700 */
function disegnaCuria(svg,S,W,H){
  var oriz=W/H>=1.15, basso=oriz&&H<420, sm=basso||!oriz, defs=el('defs',null,svg), fasi=CURIA.fasi, i, j;
  var T=[900,7000,11800,16800,23400,30600,37400,42600,47600,57600,65200,71200,78200,84200], tFin=T[13]+6400;
  var rh=basso?9:oriz?15:12, gp=basso?4:oriz?6:5, nh=basso?25:oriz?36:30, fh=nh+3*(rh+gp)+(basso?17:oriz?27:22), SB=[0,0,W,H-fh], yF=SB[3];
  var STATI=['Il Senato nel Foro','L\'incendio','Si ricostruisce','La nuova Curia','Via l\'altare','Ma i riti restano','L\'altare torna','Via di nuovo','Due lettere','Eugenio e i senatori','Il Senato scompare','Sant\'Adriano','Le porte di bronzo','Ancora in piedi'];
  var NOTE=['Il portico è l\'ipotesi di Fatucci (2009)','Al tempo dell\'imperatore Carino','L\'aula: 25,2 × 17,6 metri','Mattoni sotto, marmo e stucco in vista','L\'altare della Vittoria: tolto da Costanzo II','L\'altare manca, i riti tradizionali continuano','L\'altare: rimesso, probabilmente sotto Giuliano','L\'altare: tolto da Graziano','L\'altare: Simmaco lo rivuole, Ambrogio no','L\'altare sotto Eugenio: le fonti divergono','Il Senato è attestato fino al 603','Un\'abside in più; la croce è indicativa','Dal Foro a San Giovanni in Laterano','Chiesa per più di mille anni'];
  var cp=el('clipPath',{id:'ig-cu-clip'},defs); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),rx:5},cp); grad(defs,'ig-cu-bag',[[0,'#FFC060',.55],[.5,'#FF8A34',.22],[1,'#FF7A2A',0]],{cx:'50%',cy:'50%',r:'50%'});
  var sc=el('g',{'clip-path':'url(#ig-cu-clip)'},svg), gB=svg, D='curia/';
  /* una tavola che deve vedersi tutta anche in un riquadro alto: sta in basso, e sopra si continua il suo muro */
  function intera(src,cs){ var hh=W/1.5; if(hh>=SB[3]-2) return quadroPl(sc,D+src,SB,.5,cs[2]||.62,0); var g=el('g',{'class':'ig-f'},sc), y=SB[3]-hh; el('rect',{x:0,y:0,width:r1(W/2+1),height:r1(y+2),fill:cs[0]},g); el('rect',{x:r1(W/2),y:0,width:r1(W/2+1),height:r1(y+2),fill:cs[1]},g); var q=quadroPl(g,D+src,[0,y,W,hh],.5,.5,0); cls(q.g,'vis',true); return {g:g,z:q.z,p:q.p,zoom:q.zoom,et:q.et}; }
  var ex=oriz?.45:.42, ey=basso?.44:.5, L=[
    [0,quadroPl(sc,D+'prima.webp',SB,ex,ey,.05)], [T[1],quadroPl(sc,D+'incendio.webp',SB,ex,basso?.36:.5,.05)], [T[2],quadroPl(sc,D+'cantiere0.webp',SB,oriz?.45:.4,basso?.6:.5,0)], [T[2]+2300,quadroPl(sc,D+'cantiere1.webp',SB,oriz?.45:.4,basso?.5:.5,0)],
    [T[3],quadroPl(sc,D+'nuova.webp',SB,.42,basso?.52:.5,0)], [T[4],quadroPl(sc,D+'altare.webp',SB,.52,.52,.03)], [T[4]+2700,quadroPl(sc,D+'via.webp',SB,.52,.52,.03)], [T[5],quadroPl(sc,D+'ara0.webp',SB,.5,basso?.42:.5,.03)],
    [T[6],quadroPl(sc,D+'ara1.webp',SB,.5,basso?.42:.5,.03)], [T[7]+500,quadroPl(sc,D+'ara0.webp',SB,.5,basso?.42:.5,.03)], [T[8],SB[2]/SB[3]<1.2?quadroPl2(sc,D+'lettere_v.webp',SB,.5,.6,0,1000,1000):quadroPl(sc,D+'lettere.webp',SB,.5,.75,0)], [T[9],quadroPl(sc,D+'eugenio.webp',SB,.47,basso?.68:.5,.03)],
    [T[10],quadroPl(sc,D+'abbandono.webp',SB,.42,basso?.52:.5,.05)], [T[11],quadroPl(sc,D+'chiesa.webp',SB,.42,basso?.44:.5,0)], [T[12],intera('porte.webp',['#DCD0B6','#DCD0B6',.72])]];
  var bag=el('ellipse',{'class':'ig-cu-bag',fill:'url(#ig-cu-bag)'},L[1][1].g), pB=L[1][1].p(.42,.42); [['cx',pB[0]],['cy',pB[1]],['rx',W*.5],['ry',SB[3]*.6]].forEach(function(q){ bag.setAttribute(q[0],r1(q[1])); });
  /* le fotografie della città alla fine: 384 e 700, prima e dopo */
  var X0=.805, Z0=-5.13, ry=-.867, fx2=Math.sin(ry), fz2=Math.cos(ry), hC=.8, posaV={t:[X0,hC+1.2,Z0],c:[X0+fx2*7.5+fz2*2.2,hC+2.9,Z0+fz2*7.5-fx2*2.2]};      // la Curia girata sul contorno dei resti: 75 m davanti alla facciata, un poco a destra, a 29 m d'altezza
  var foto=[0,1].map(function(){ return el('image',{x:0,y:0,width:W,height:r1(SB[3]),preserveAspectRatio:'xMidYMid slice','class':'ig-p-img'},sc); }), fOk=[false,false], cW=.5, ultimoT=null;
  var cpW=el('clipPath',{id:'ig-c-wipe'},defs), cpWr=el('rect',{x:0,y:0,width:r1(W/2),height:r1(SB[3])},cpW); foto[0].setAttribute('clip-path','url(#ig-c-wipe)'); sc.insertBefore(foto[1],foto[0]);      // il 384 sta sopra il 700 e si vede a sinistra della lama
  var lama=el('g',{'class':'ig-c-lama'},sc), ym=SB[3]/2; el('line',{x1:0,x2:0,y1:0,y2:r1(SB[3])},lama); el('circle',{cx:0,cy:r1(ym),r:13},lama); el('path',{d:'M-4 '+r1(ym-5)+' l-5 5 l5 5 M4 '+r1(ym-5)+' l5 5 l-5 5','class':'ig-c-lama-f'},lama);
  var dW1=tx(sc,12,SB[3]-14,'ig-c-wipe-t','384 · la Curia','start'), dW2=tx(sc,W-12,SB[3]-14,'ig-c-wipe-t','700 · Sant\'Adriano','end');
  var pd=cursorePD(S,SB,'Prima e dopo: la Curia nel 384 e Sant\'Adriano nel 700',function(f){ return f<.15?'quasi tutto il 700, Sant\'Adriano':f>.85?'quasi tutto il 384, la Curia':'a sinistra il 384, a destra il 700'; },function(){ if(ultimoT!=null) S.passo(ultimoT); });
  fotogrammi('curia',[{a:384,posa:posaV,punti:[['curia',X0,hC+1.3,Z0]]},{a:700,posa:posaV}],null,Math.round(W),Math.round(SB[3]),[],function(k,r){ href(foto[k],r.url); fOk[k]=true; if(k===0&&r.p&&r.p.curia) cW=clamp(r.p.curia[0],.3,.7); if(ultimoT!=null) S.passo(ultimoT); });
  /* la targa in alto a sinistra: l'anno e che cosa succede */
  var gT=el('g',{'class':'ig-f vis'},svg), rT=el('rect',{x:10,y:10,rx:9,'class':'ig-v-targa'},gT), fA=basso?21:oriz?31:23, fS=basso?13:oriz?16:13.5, tA=tx(gT,22,10+fA*1.08,'ig-v-targa-a',''), tS=tx(gT,22,10+fA*1.08+fS*1.45,'ig-cu-titolo',''), hT=fA*1.08+fS*1.45+10; tA.style.fontSize=fA+'px'; tS.style.fontSize=fS+'px'; rT.setAttribute('height',r1(hT));
  /* cartellini con le voci */
  function carta(x,y,w,q,chi,fq){ var g=el('g',{'class':'ig-f'},svg), r=el('rect',{x:r1(x),y:r1(y),width:r1(w),rx:9,'class':'ig-v-targa'},g), t=el('text',{x:r1(x+12),y:r1(y+fq+9),'class':'ig-m-cita-t'},g); t.style.fontSize=fq+'px'; var n=avvolgi(t,q,w-24,fq*1.2), hh=(n-1)*fq*1.2+fq+9; var c=tx(g,x+12,y+hh+17,'ig-m-cita-chi',chi); if(largo(c)>w-20) c.style.fontSize='10.5px'; g._h=hh+28; r.setAttribute('height',r1(g._h)); return g; }
  var fq=basso?13.5:oriz?18:14.5, y2=10+hT+10, w2=oriz?Math.min(W/2-26,330):W/2-15;
  var simm=basso?carta(W*.23,10,W*.38-6,'«Non si può arrivare per una sola strada a un mistero così grande.»','Simmaco, Relazione III, 10',12.5):carta(oriz?W*.25-w2/2:10,y2,w2,'«Non si può arrivare per una sola strada a un mistero così grande.»','Simmaco, Relazione III, 10',fq);
  var ambr=basso?carta(W*.61,10,W*.38-6,'«Ciò che voi ignorate, noi l\'abbiamo conosciuto dalla voce di Dio.»','Ambrogio, Lettera 18, 8',12.5):carta(oriz?W*.75-w2/2:W/2+5,y2,w2,'«Ciò che voi ignorate, noi l\'abbiamo conosciuto dalla voce di Dio.»','Ambrogio, Lettera 18, 8',fq);
  var wc=basso?W*.4:oriz?300:W*.5, gOrd=carta(oriz?W-wc-10:10,oriz?10:y2,oriz?wc:W*.41,'«Ordinò di toglierlo, non ordinò di rimetterlo.»','Ambrogio, Lettera 18, 32',fq), gDov=carta(W-wc-10,10,wc,'«Dov\'è il Senato?»','Gregorio Magno, 593',basso?18:oriz?26:19), gTre=carta(W-wc-10,10,wc,'«Fece la chiesa del beato Adriano ai Tre Fati.»',sm?'Liber Pontificalis':'Liber Pontificalis, vita di Onorio I',fq);
  /* il responso del 384 */
  var gRe=el('g',{'class':'ig-f'},svg), rR=el('rect',{rx:8,'class':'ig-v-targa forte'},gRe), tR=tx(gRe,W/2,0,'ig-cu-resp','Valentiniano II: richiesta respinta','middle'), wR; tR.style.fontSize=(sm?13:17)+'px'; wR=Math.min(W-20,largo(tR)+(sm?26:40)); var yR=SB[3]-(sm?38:54); [['x',W/2-wR/2],['y',yR],['width',wR],['height',sm?28:40]].forEach(function(q){ rR.setAttribute(q[0],r1(q[1])); }); tR.setAttribute('y',r1(yR+(sm?18.5:26)));
  /* i cartellini sulla facciata, uno per parte */
  function fr(k,a,c){ var p=L[k][1].p(a,c); return [p[0]/W,p[1]/SB[3]]; }
  var F=[['stucco a finti blocchi','sx',.40,.40],['lastre di marmo','sx',.34,.78],['contrafforte','dx',.11,.55],['tre finestre','dx',.545,.55],['porta di bronzo','dx',.485,.78],['scala','dx',.655,.85]].map(function(q){ return [fumetto(svg,SB,q[0],q[1]),fr(4,q[2],q[3])]; });
  /* la misura della fronte, sul cantiere finito; la direzione delle porte */
  var gM=el('g',{'class':'ig-f ig-cu-misura'},L[3][1].z), m1=L[3][1].p(.312,.985), m2=L[3][1].p(.665,.945), yM=Math.min(m1[1],SB[3]-12)-4; el('path',{d:'M'+r1(m1[0])+' '+r1(yM)+' L'+r1(m2[0])+' '+r1(yM)+' M'+r1(m1[0])+' '+r1(yM-6)+' v12 M'+r1(m2[0])+' '+r1(yM-6)+' v12'},gM); tx(gM,(m1[0]+m2[0])/2,yM-7,'ig-cb-et scuro vis','fronte: 24,4 m','middle');
  var q1=L[14][1], pv=q1.p(.74,.24), gV=el('g',{'class':'ig-f'},svg), rV=el('rect',{rx:8,'class':'ig-v-targa'},gV), tV=tx(gV,0,0,'ig-cu-titolo','verso San Giovanni in Laterano','middle'); tV.style.fontSize=(sm?13:16)+'px'; var wV=largo(tV)+(sm?46:58), xV=basso?W-wV-10:clamp(pv[0]-wV/2,10,W-wV-10), yV=basso?10:Math.max(y2,pv[1]-16), hV=sm?28:36; [['x',xV],['y',yV],['width',wV],['height',hV]].forEach(function(q){ rV.setAttribute(q[0],r1(q[1])); }); tV.setAttribute('x',r1(xV+wV/2-(sm?11:14))); tV.setAttribute('y',r1(yV+hV*.66)); el('path',{d:'M'+r1(xV+wV-(sm?30:38))+' '+r1(yV+hV/2)+' h'+(sm?16:22)+' m-6 -5 l6 5 l-6 5','class':'ig-cu-fr'},gV);
  /* l'abside di Onorio I in una piccola pianta: Platner e Ashby, «Curia Iulia», p. 145: «who added the apse»; aula di 25,20 x 17,61 m. Dove stesse e quanto fosse grande la voce non lo dice: è uno schema, e la pianta lo scrive */
  var aw=basso?86:oriz?122:98, ak=(aw-36)/17.61, ax=W-aw-10, ay=SB[3]-(52+30.2*ak)-(basso?6:26), gAb=el('g',{'class':'ig-c-pianta'},svg), apx=ax+18, apy=ay+24+5*ak, amx=apx+17.61*ak/2;
  el('rect',{x:r1(ax),y:r1(ay),width:r1(aw),height:r1(24+30.2*ak+28),rx:8,'class':'ig-c-pianta-f'},gAb); tx(gAb,ax+aw/2,ay+15,'ig-c-pianta-t','pianta','middle');
  el('path',{d:'M'+r1(amx-5*ak)+' '+r1(apy)+' A'+r1(5*ak)+' '+r1(5*ak)+' 0 0 1 '+r1(amx+5*ak)+' '+r1(apy),'class':'ig-c-pianta-ab'},gAb);
  el('rect',{x:r1(apx),y:r1(apy),width:r1(17.61*ak),height:r1(25.2*ak),'class':'ig-c-pianta-m'},gAb); el('path',{d:'M'+r1(amx-1.6*ak)+' '+r1(apy+25.2*ak)+' h'+r1(3.2*ak),'class':'ig-c-pianta-p'},gAb);
  tx(gAb,ax+aw/2,apy+25.2*ak+18,'ig-c-pianta-t','abside: schema','middle').style.fontSize=basso?'10.5px':'12px';
  /* la fascia: che cosa si vede, e il nastro di Senato, altare e chiesa (con un salto fra il 700 e il 1660) */
  el('rect',{x:0,y:r1(yF),width:W,height:fh,'class':'ig-m-fascia'},svg); var tN=tx(svg,oriz?14:10,yF+nh*.66,'ig-cu-nota',''); tN.style.fontSize=(basso?13:oriz?17:13.5)+'px'; var tSc=tx(svg,W-(oriz?14:10),yF+nh*.66,'ig-cu-schema',oriz?'scena: ricostruzione':'','end');
  var rx0=oriz&&!basso?84:66, rxB=W-(oriz&&!basso?96:70), rx1=W-(oriz?14:8), A0=250, A1=700, X=function(a){ return a<=A1?rx0+(a-A0)/(A1-A0)*(rxB-rx0):a<2000?rxB+(sm?18:26):rx1; }, gR=el('g',null,svg), ys=[0,1,2].map(function(k){ return yF+nh+k*(rh+gp); });
  ['SENATO','ALTARE','CHIESA'].forEach(function(n,k){ var e=tx(gR,oriz?14:10,ys[k]+rh*.5+4,'ig-cu-riga',n); e.style.fontSize=(oriz&&!basso?12.5:11)+'px'; });
  ys.forEach(function(y){ el('rect',{x:r1(rx0),y:r1(y),width:r1(rxB-rx0+2),height:rh,rx:3,'class':'ig-cu-letto'},gR); el('rect',{x:r1(rxB+9),y:r1(y),width:r1(rx1-rxB-9),height:rh,rx:3,'class':'ig-cu-letto'},gR); });
  var cpN=el('clipPath',{id:'ig-c-cn'},defs), cpNr=el('rect',{x:r1(rx0-2),y:r1(ys[0]-6),width:0,height:r1(3*(rh+gp)+10)},cpN), gBa=el('g',{'clip-path':'url(#ig-c-cn)'},gR);
  function banda(k,a,b,cl){ return el('rect',{x:r1(X(a)),y:r1(ys[k]),width:r1(Math.max(2,X(b)-X(a)-1)),height:rh,rx:3,'class':'ig-c-b '+cl},gBa); }
  var ptC=el('pattern',{id:'ig-c-trat',width:5,height:5,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs); el('rect',{width:5,height:5,fill:'#EFE6D4'},ptC); el('rect',{width:2,height:5,fill:'#B8A98E'},ptC);
  banda(0,250,283,'senato'); banda(0,283,305,'cantiere'); banda(0,305,603,'senato'); banda(1,305,357,'altare'); banda(1,357,382,'forse'); banda(1,392,394,'forse'); banda(2,625,638,'cantiere'); banda(2,638,700,'chiesa'); el('rect',{x:r1(rxB+9),y:r1(ys[2]),width:r1(rx1-rxB-9),height:rh,rx:3,'class':'ig-c-b chiesa'},gBa);      /* il tratto incerto dell'altare (357-382 e 392-394) è a trattini */
  el('path',{d:'M'+r1(rxB+3)+' '+r1(ys[0]-2)+' l3 '+r1(3*(rh+gp))+' M'+r1(rxB+7)+' '+r1(ys[0]-2)+' l3 '+r1(3*(rh+gp)),'class':'ig-c-salto'},gR);
  [[283,'283','middle'],[357,'357','end'],[384,'384','start'],[603,'603','end'],[638,'630','start'],[1660,sm?'':'1660','middle'],[3000,'oggi','end']].forEach(function(q){ tx(gR,q[0]===638?X(625):X(q[0]),ys[2]+rh+(basso?12:oriz?17:14),'ig-cu-anno',q[1],q[2]); });
  var cur=el('g',{'class':'ig-p-cur'},gR); el('line',{x1:0,x2:0,y1:r1(ys[0]-4),y2:r1(ys[2]+rh+2),'class':'ig-p-cur-l'},cur); el('circle',{cx:0,cy:r1(ys[0]-4),r:sm?4:5,'class':'ig-p-cur-p'},cur);
  var visto=-1, anni=[250,283,284,303,357,357,370,382,384,393,593,630,1660,3000];
  S.passo=function(t){
    ultimoT=t; var i=0, k=0; T.forEach(function(x,q){ if(t>=x) i=q; }); L.forEach(function(q,h){ if(t>=q[0]) k=h; }); var fin=t>=T[13], vF=fin&&fOk[0]&&fOk[1];
    if(fin) k=13;      // finché le fotografie della città non sono pronte resta la chiesa
    L.forEach(function(q,h){ cls(q[1].g,'vis',h===k||h===k-1&&k!==13||k===13&&h===(fin?14:12)); if(h===k||h===k-1) q[1].zoom(E.io(fase(t,q[0],(L[h+1]||[tFin])[0]))); });
    if(fin) cls(L[14][1].g,'vis',false);
    cls(gM,'vis',i===2&&t>=T[2]+3300); cls(simm,'vis',i===8&&t>=T[8]+900); cls(ambr,'vis',i===8&&t>=T[8]+3600); cls(gRe,'vis',i===8&&t>=T[8]+6600); cls(gOrd,'vis',i===5&&t>=T[5]+900); cls(gDov,'vis',i===10&&t>=T[10]+900); cls(gTre,'vis',i===11&&t>=T[11]+900); cls(gV,'vis',i===12&&t>=T[12]+1000); cls(gAb,'vis',i===11&&t>=T[11]+1600);
    F.forEach(function(f,j){ var da=T[3]+500+j*(sm?980:520); cls(f[0],'vis',i===3&&t>=da&&(!sm||t<da+960)); f[0].metti(f[1]); });
    cls(foto[0],'vis',vF); cls(foto[1],'vis',vF); var wp=fase(t,T[13]+1400,T[13]+5400), fw=cW+.2*Math.sin(wp*Math.PI*2)*(1-wp*.4); if(!fin) pd.libera(); if(pd.mano) fw=pd.f; else pd.metti(fw); pd.mostra(vF); var wx=W*fw;      // presa in mano, la lama sta dove la lascia chi guarda
    fissa(cpWr,'width',r1(wx)); fissa(lama,'transform','translate('+r1(wx)+',0)'); cls(lama,'vis',vF); if(dW1._w==null){ dW1._w=largo(dW1); dW2._w=largo(dW2); } cls(dW1,'vis',vF&&wx>28+dW1._w); cls(dW2,'vis',vF&&wx<W-28-dW2._w);
    var a=i<13?lerp(anni[i],anni[i+1],E.io(fase(t,T[i+1]-900,T[i+1]))):3000; if(i===12) a=t<T[13]-500?1660:3000; if(i===11&&t>=T[12]-500) a=1660; else if(i===11) a=630;
    fissa(cur,'transform','translate('+r1(X(a))+',0)'); fissa(cpNr,'width',r1(Math.max(0,X(a)-rx0+2)));
    if(i!==visto){ visto=i; scrivi(tA,fasi[i][0]); scrivi(tS,STATI[i]); rT.setAttribute('width',r1(Math.max(largo(tA),largo(tS))+24)); scrivi(tN,NOTE[i]); tN.style.fontSize=(basso?13:oriz?17:13.5)+'px'; if(largo(tN)>W-20) tN.style.fontSize='12px'; cls(tSc,'vis',i<13); }
  };
  S.dura=tFin; S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
}

/* ---------- aiuti per le infografiche 11-13 (Adrianopoli, Campi Catalaunici, Capo Bon) ---------- */
/* i colori degli stati della carta della pagina (css/stile.css e REGNI in js/mappa.js) */
var COLORE_STATO={roma:'#9A2F2A',oriente:'#B89ABF',federati:'#94AC84',usurpatore:'#F2C85A',conteso:'#C89A8E',regno:'#4D6B7C',
  'imp:costantino':'#C2453A','imp:massenzio':'#9560BE','imp:licinio':'#7DA562','imp:massimino':'#5C93C6','regno:vandali':'#E4B622','regno:visigoti':'#8054C3','regno:burgundi':'#C16BBC','regno:franchi':'#405D83','regno:svevi':'#AD6B0A','regno:persia':'#C79931',
  /* 23 dicembre 2026 (l'utente: «i colori mancanti o che scompaiono di chi governa l'Occidente»): mancavano tredici poteri, e dove governavano restava la terra nuda (l'Italia dal 476 al 537, i Longobardi, i Carolingi…) */
  'regno:italia':'#6F9A63','regno:longobardi':'#725302','regno:anglosassoni':'#7488B8','regno:asturie':'#BF7A1E','regno:britanni':'#7FA6E8','regno:turingi':'#684856','regno:gepidi':'#5F9088','regno:unni':'#67664E','regno:avari':'#67664E',
  'regno:bulgari':'#886B7E','regno:moravi':'#767C5F',califfato:'#48A48C',carolingio:'#5A3F78',chiesa:'#E6C55A',fuori:'#C9BFA6',perso:'#C9BFA6'};
function statiDi(anno){ var t=(D.TAPPE||[]).filter(function(q){ return q.anno===anno&&!q.intermezzo; })[0]; return t&&t.regioni||{}; }
/* una finestra sulla carta della pagina (RM_MAPPA, col rilievo): V in unità della carta, b in pixel; M() porta un punto della carta in pixel, C() un luogo per nome */
/* ---------- i pezzi comuni delle battaglie viste dall'alto (23 dicembre 2026, l'utente: «Anche i disegni vanno migliorati delle infografiche»): terreno, reparti, carri, borgo.
   Sono schemi: quanti uomini, come schierati e come fosse il terreno le fonti non lo dicono, e la tavola lo scrive ---------- */
/* il terreno: un rilievo finto calcolato una volta sola su una tela (rumore dolce più i colli chiesti), con la luce da nord-ovest. o: {seme, colli:[[x,y,rx,ry,alt]] in pixel, a, b: i due colori, s: quanto è mosso} */
function terreno(par,b,o){ var cv=terrenoTela(b,o); if(!cv) return el('rect',{x:r1(b[0]),y:r1(b[1]),width:r1(b[2]),height:r1(b[3]),fill:o.a},par);
  return href(el('image',{x:r1(b[0]),y:r1(b[1]),width:r1(b[2]),height:r1(b[3]),preserveAspectRatio:'none','class':'ig-terreno'},par),cv.toDataURL('image/jpeg',.88)); }
function terrenoTela(b,o){ var pass=o.pass||(b[2]>600?1.6:1.25), w=Math.max(2,Math.round(b[2]/pass)), h=Math.max(2,Math.round(b[3]/pass)), cv=document.createElement('canvas'); cv.width=w; cv.height=h;
  var cx=cv.getContext&&cv.getContext('2d'); if(!cx) return null;
  var Rn=caso(o.seme||1), N=64, G=new Float32Array(N*N), i, x, y; for(i=0;i<N*N;i++) G[i]=Rn();
  function rum(u,v){ var a=Math.floor(u), q=Math.floor(v), f=u-a, g=v-q; f=f*f*(3-2*f); g=g*g*(3-2*g); a&=63; q&=63; var a2=(a+1)&63, q2=(q+1)&63; return (G[q*N+a]*(1-f)+G[q*N+a2]*f)*(1-g)+(G[q2*N+a]*(1-f)+G[q2*N+a2]*f)*g; }
  var Z=new Float32Array((w+1)*(h+1)), s=o.s==null?1:o.s, col=(o.colli||[]).map(function(q){ return [(q[0]-b[0])/pass,(q[1]-b[1])/pass,q[2]/pass,q[3]/pass,q[4]/pass]; });
  for(y=0;y<=h;y++) for(x=0;x<=w;x++){ var z=(rum(x/70,y/52)*15+rum(x/27+9,y/21+4)*5+rum(x/9+3,y/8+7)*1.3)*s; for(i=0;i<col.length;i++){ var C=col[i], dx=(x-C[0])/C[2], dy=(y-C[1])/C[3], d=dx*dx+dy*dy; if(d<6) z+=C[4]*Math.exp(-d*1.5)*(1+.25*(rum(x/11,y/11)-.5)); } Z[y*(w+1)+x]=z; }
  function esa(t){ return [parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)]; }
  var A=esa(o.a), B=esa(o.b), im=cx.createImageData(w,h), D=im.data;
  for(y=0;y<h;y++) for(x=0;x<w;x++){ var k=y*(w+1)+x, gx=Z[k+1]-Z[k], gy=Z[k+w+1]-Z[k], L=1+(gx+gy)*.15; L=L<.74?.74:L>1.16?1.16:L; var v=rum(x/58+41,y/44+17); v=v<.45?0:v>.75?1:(v-.45)/.3; v*=.55; var m=rum(x/34+20,y/26+11)*.75+rum(x/6,y/5)*.25, gr=(Rn()-.5)*7, j=(y*w+x)*4;
    D[j]=((A[0]+(B[0]-A[0])*m)*(1-v)+166*v)*L+gr; D[j+1]=((A[1]+(B[1]-A[1])*m)*(1-v)+172*v)*L+gr; D[j+2]=((A[2]+(B[2]-A[2])*m)*(1-v)+112*v)*L+gr*.8; D[j+3]=255; }
  cx.putImageData(im,0,0);
  for(i=Math.round(w*h/1500);i--;){ var ax=Rn()*w, ay=Rn()*h, ar=(1.1+Rn()*1.5)*(b[2]>600?1.15:1); if(rum(ax/58+41,ay/44+17)<.5&&Rn()<.8) continue; cx.fillStyle='rgba(52,46,20,.26)'; cx.beginPath(); cx.ellipse(ax+ar*.7,ay+ar*.6,ar*1.1,ar*.7,0,0,7); cx.fill(); cx.fillStyle=Rn()<.5?'#7F8A52':'#8E9560'; cx.beginPath(); cx.arc(ax,ay,ar,0,7); cx.fill(); cx.fillStyle='rgba(214,218,160,.5)'; cx.beginPath(); cx.arc(ax-ar*.3,ay-ar*.35,ar*.45,0,7); cx.fill(); }      // cespugli sparsi, a gruppi (schema)
  return cv; }
/* un reparto visto dall'alto, rivolto a +x, dentro w per h pixel: ombre, corpi (prendono il colore del gruppo), scudi, elmi, lance. Pochi tracciati, non un nodo per uomo */
function truppa(g,tipo,w,h){ var om='', co='', sc='', te='', la='', ca='', i, j;
  function cer(x,y,a,b){ b=b||a; return 'M'+r1(x-a)+' '+r1(y)+'a'+r1(a)+' '+r1(b)+' 0 1 0 '+r1(2*a)+' 0a'+r1(a)+' '+r1(b)+' 0 1 0 '+r1(-2*a)+' 0'; }
  if(tipo==='f'){ var pa=Math.max(3.6,Math.min(6.4,h/3)), nx=Math.max(2,Math.round(w/(pa*1.08))), ny=Math.max(2,Math.round(h/pa)), px=w/nx, py=h/ny, s=Math.min(px,py);
    for(i=0;i<nx;i++) for(j=0;j<ny;j++){ var x=-w/2+px*(i+.5)+((i*7+j*13)%5-2)*s*.035, y=-h/2+py*(j+.5)+((i*11+j*5)%5-2)*s*.04; om+=cer(x+s*.2,y+s*.24,s*.42,s*.36); co+=cer(x,y,s*.38,s*.4); sc+=cer(x+s*.3,y,s*.13,s*.4); te+=cer(x-s*.03,y,s*.17); if(i===nx-1) la+='M'+r1(x)+' '+r1(y+s*.34)+'h'+r1(s*1.15); } }
  else { var q=h/3.1; [[.31,0],[.02,-.29],[.02,.29],[-.31,-.36],[-.33,.02],[-.31,.37]].forEach(function(p,ii){ var x=p[0]*w, y=p[1]*h; om+=cer(x+q*.16,y+q*.22,q*.62,q*.22); ca+=cer(x,y,q*.6,q*.2)+cer(x+q*.68,y,q*.22,q*.11); co+=cer(x-q*.06,y,q*.25,q*.29); te+=cer(x-q*.04,y,q*.13); la+='M'+r1(x)+' '+r1(y+q*.26)+'h'+r1(q*.95); }); }
  el('path',{d:om,'class':'ig-tr-om'},g); if(ca) el('path',{d:ca,'class':'ig-tr-ca'},g); el('path',{d:la,'class':'ig-tr-la'},g); el('path',{d:co,'class':'ig-tr-co'},g); if(sc) el('path',{d:sc,'class':'ig-tr-sc'},g); el('path',{d:te,'class':'ig-tr-te'},g); return g; }
/* un carro dall'alto, lungo L, con le sponde, le assi, le ruote ai lati e il timone verso +x */
function carroAlto(g,L){ var w=L*.46, d='', k; el('rect',{x:r1(-L/2+1),y:r1(-w/2+1.4),width:r1(L*1.02),height:r1(w*1.12),rx:1,'class':'ig-tr-om'},g);
  el('path',{d:'M'+r1(L*.45)+' 0h'+r1(L*.24),'class':'ig-ad-timone'},g); [-.3,.3].forEach(function(s){ [-1,1].forEach(function(u){ el('rect',{x:r1(s*L-L*.13),y:r1(u*w*.58-w*.09),width:r1(L*.26),height:r1(w*.18),rx:r1(w*.08),'class':'ig-ad-ruota'},g); }); });
  el('rect',{x:r1(-L/2),y:r1(-w/2),width:r1(L*.94),height:r1(w),rx:r1(w*.08),'class':'ig-ad-cassa'},g); for(k=1;k<4;k++) d+='M'+r1(-L/2+1)+' '+r1(-w/2+w*k/4)+'h'+r1(L*.94-2); el('path',{d:d,'class':'ig-ad-assi'},g); el('path',{d:'M'+r1(-L/2+.6)+' '+r1(-w/2+.6)+'h'+r1(L*.94-1.2),'class':'ig-ad-sponda'},g); return g; }
/* ---------- la battaglia viva (23 dicembre 2026, l'utente su Adrianopoli: «va a scatti… non sono chiari i colori delle due parti»): i soldati non sono piu' disegni SVG ma statuine riprese
   dal plastico (src/plastico/schiere.js, tavole in img/infografiche/schiere/) e dipinte su una tela sola, sotto le scritte. Ogni uomo ha un posto deciso dal tempo t: si puo' andare avanti e indietro.
   Quanti uomini, come schierati e le armi sono uno schema; i colori dicono la parte ---------- */
var TAVOLE={}, RIGHE_S={fermo:[0,96,92,79],passo1:[92,96,92,79],passo2:[184,96,92,79],colpisce:[276,96,92,79],c0:[368,144,128,110],c1:[496,144,128,110],c2:[624,144,128,110],giu:[752,144,64,38]};      // riga: y nella tavola, larghezza e altezza della casella, quota dei piedi
function conTavola(nome,f){ var q=TAVOLE[nome]; if(!q){ q=TAVOLE[nome]={im:new Image(),ok:false,poi:[],k:{}}; q.im.onload=function(){ q.ok=true; q.poi.splice(0).forEach(function(g){ g(q); }); }; q.im.src='img/infografiche/'+(nome.indexOf('navi/')===0?nome:'schiere/'+nome)+'.webp'; } if(q.ok) f(q); else q.poi.push(f); return q; }
/* la tavola rimpicciolita una volta sola alla grandezza che serve: cosi' ogni uomo costa una copia di pochi punti */
function rimpicciolita(q,k){ var c=Math.round(k*1000); if(q.k[c]) return q.k[c]; var w=q.im.naturalWidth, h=q.im.naturalHeight, src=q.im, sw=w, sh=h, cv, x; while(sw*.5>w*k){ cv=document.createElement('canvas'); cv.width=Math.ceil(sw*.5); cv.height=Math.ceil(sh*.5); cv.getContext('2d').drawImage(src,0,0,sw*.5,sh*.5); src=cv; sw*=.5; sh*=.5; }
  cv=document.createElement('canvas'); cv.width=Math.ceil(w*k); cv.height=Math.ceil(h*k); x=cv.getContext('2d'); x.imageSmoothingQuality='high'; x.drawImage(src,0,0,src.width||w,src.height||h,0,0,w*k*(src.width||w)/sw,h*k*(src.height||h)/sh); return q.k[c]=cv; }
/* una figurina sola come immagine SVG (legende): riga e direzione della tavola */
function figurina(par,nome,riga,dir,x,y,alt){ var r=RIGHE_S[riga], w=alt*r[1]/r[2], im=el('image',{x:r1(x-w/2),y:r1(y-alt*r[3]/r[2]),width:r1(w),height:r1(alt),'class':'ig-figurina'},par);
  conTavola(nome,function(q){ var c=document.createElement('canvas'); c.width=r[1]; c.height=r[2]; c.getContext('2d').drawImage(q.im,dir*r[1],r[0],r[1],r[2],0,0,r[1],r[2]); href(im,c.toDataURL('image/png')); }); return im; }
var FIGC={};
function figCr(par,nome,riga,dir,alt){ var r=RIGHE_S[riga], w=alt*r[1]/r[2], im=el('image',{x:r1(-w/2),y:r1(-alt*r[3]/r[2]),width:r1(w),height:r1(alt),'class':'ig-figurina ig-sc-a1-f'},par), kk=nome+riga+dir;
  conTavola(nome,function(q){ var u=FIGC[kk]; if(!u){ var c=document.createElement('canvas'); c.width=r[1]; c.height=r[2]; c.getContext('2d').drawImage(q.im,dir*r[1],r[0],r[1],r[2],0,0,r[1],r[2]); u=FIGC[kk]=c.toDataURL('image/png'); } href(im,u); }); return im; }
function sfumo(col,n){ var c=document.createElement('canvas'), x, g; c.width=c.height=n; x=c.getContext('2d'); g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); col.forEach(function(q){ g.addColorStop(q[0],q[1]); }); x.fillStyle=g; x.fillRect(0,0,n,n); return c; }
/* il mare del plastico (src/plastico/navi.js) steso sul riquadro; k = quanti pixel per metro */
/* i soli riflessi del mare, senza bordi quando si ripete: si sovrappone al mare fermo e scorre (Capo Bon) */
function ondeVento(base,dp){ if(!base) return null; var c=document.createElement('canvas'), L=Math.min(base.width,Math.round(520)), A=Math.min(base.height,Math.round(360)), x, i, d, p, q, s=0; c.width=L*2; c.height=A*2; x=c.getContext('2d'); [[0,0,1,1],[1,0,-1,1],[0,1,1,-1],[1,1,-1,-1]].forEach(function(z){ x.save(); x.translate(z[0]*L*2,z[1]*A*2); x.scale(z[2],z[3]); x.drawImage(base,0,0,L,A,0,0,L+.5,A+.5); x.restore(); });
  p=x.getImageData(0,0,c.width,c.height); d=p.data; for(i=0;i<d.length;i+=4) s+=d[i]+d[i+1]+d[i+2]; s/=d.length*.75; for(i=0;i<d.length;i+=4){ q=clamp(128+((d[i]+d[i+1]+d[i+2])/3-s)*3.4,0,255); d[i]=d[i+1]=d[i+2]=q; } x.putImageData(p,0,0); return c; }
function mareTela(L,A,o,f){ conTavola('navi/mare',function(q){ var c=document.createElement('canvas'), x, k=(o.k||12)*210/1600, w=1600*k, h=1066*k, i, j; c.width=Math.round(L); c.height=Math.round(A); x=c.getContext('2d'); x.imageSmoothingQuality='high'; if(w<L||h<A){ var gr=Math.max(L/w,A/h); w*=gr; h*=gr; }
  for(j=0;j*h<A;j++) for(i=0;i*w<L;i++){ x.save(); x.translate(i%2?(i+1)*w:i*w,j%2?(j+1)*h:j*h); x.scale(i%2?-1:1,j%2?-1:1); x.drawImage(q.im,0,0,w+.6,h+.6); x.restore(); }
  if(o.velo){ x.fillStyle=o.velo; x.fillRect(0,0,L,A); } f(c); }); }
/* una nave dalla tavola a sedici direzioni (ang in gradi, 0 = prua a destra, 90 = prua in basso); Lu = lunghezza in pixel; (px,py) = il mezzo dello scafo sull'acqua */
function dipingiNave(x,q,ang,px,py,Lu,al,dp){ if(!q||al<=0) return; var c=q.im.naturalWidth/8, h=q.im.naturalHeight/2, k=Lu*1.15/c, z=rimpicciolita(q,Math.min(1,k*dp)), sw=z.width/8, sh=z.height/2, d=((Math.round(ang/22.5)%16)+16)%16, w=c*k, a=h*k; if(al<1) x.globalAlpha=al; x.drawImage(z,(d%8)*sw,(d>>3)*sh,sw,sh,px-w/2,py-a*.62,w,a); if(al<1) x.globalAlpha=1; }
/* la stessa nave ferma, come immagine dentro l'SVG (carte, legende) */
function naveImg(par,n,ang,x,y,Lu,cl){ var im=el('image',{'class':cl||'ig-figurina',width:r1(Lu*1.15),height:r1(Lu*1.15*22/26),x:r1(x-Lu*.575),y:r1(y-Lu*1.15*22/26*.62)},par), d=((Math.round(ang/22.5)%16)+16)%16;
  conTavola('navi/'+n,function(q){ var u=q.url||(q.url={}); if(!u[d]){ var c=document.createElement('canvas'), w=q.im.naturalWidth/8, h=q.im.naturalHeight/2; c.width=Math.round(w); c.height=Math.round(h); c.getContext('2d').drawImage(q.im,(d%8)*w,(d>>3)*h,w,h,0,0,c.width,c.height); u[d]=c.toDataURL('image/png'); } href(im,u[d]); }); return im; }
function gbNave(par,Lu){ var g=el('g',{'class':'ig-gb-fig'},par), w=Lu*1.15, h=w*203/240, sv=el('svg',{overflow:'hidden',x:r1(-w/2),y:r1(-h*.62),width:r1(w),height:r1(h),viewBox:'0 0 240 203'},g), im=el('image',{width:1920,height:406,preserveAspectRatio:'none'},sv), f={g:g,_d:-1}; href(im,'img/infografiche/navi/onerarie.webp');
  f.set=function(ang){ var d=((Math.round(ang/22.5)%16)+16)%16; if(d===f._d) return; f._d=d; sv.setAttribute('viewBox',((d%8)*240)+' '+((d>>3)*203)+' 240 203'); }; f.pos=function(x,y){ fissa(g,'transform','translate('+r1(x)+','+r1(y)+')'); }; return f; }
/* i nomi dei poteri sulla carta: l:[[nome, x, y della carta, colore]] */
function poteri(F,l,mis){ return l.map(function(q){ var p=F.M([q[1],q[2]]), t=tx(F.sopra,p[0],p[1],'ig-potere',q[0].split('|')[0],'middle'); t.style.fill=q[3]; if(mis) t.style.fontSize=mis+'px'; var t2=null; if(q[0].indexOf('|')>0){ t2=el('tspan',{x:r1(p[0]),dy:'1.1em'},t); t2.textContent=q[0].split('|')[1]; } var bx=F.b, w2=largo(t)/2+7; if(bx){ var nx=clamp(p[0],bx[0]+w2,bx[0]+bx[2]-w2); t.setAttribute('x',r1(nx)); if(t2) t2.setAttribute('x',r1(nx)); } return t; }); }
/* o: {alto: statura in pixel, terra:{...} come terreno(), dipingi:function(x,campo) sul fondo fermo, finche:[t0,t1]} */
function campoVivo(S,svg,gB,fb,o){
  var d=S.strato('ig-atto ig-campo',true), cv=document.createElement('canvas'), dp=Math.min(2,window.devicePixelRatio||1), L=Math.round(fb[2]*dp), A=Math.round(fb[3]*dp), cx, C={}, T0=null, hS=o.alto, kS=hS/52*dp, uomini=[], cose=[], polv=[], fuo=[], frec=null, coda=[], fondo=document.createElement('canvas');
  d.style.left=fb[0]+'px'; d.style.top=fb[1]+'px'; d.style.width=fb[2]+'px'; d.style.height=fb[3]+'px'; cv.width=L; cv.height=A; cv.setAttribute('aria-hidden','true'); d.appendChild(cv); gB._ombra=d; cx=cv.getContext('2d'); C.d=d; C.dp=dp; C.hS=hS;
  fondo.width=L; fondo.height=A; var fx=fondo.getContext('2d'), base=null; function rifondo(){ if(!base) return; fx.setTransform(1,0,0,1,0,0); fx.drawImage(base,0,0,L,A); fx.setTransform(dp,0,0,dp,0,0); if(o.dipingi) o.dipingi(fx,C); if(T0!=null) C.passo(T0); }
  if(o.mare) mareTela(fb[2],fb[3],o.mare,function(m){ base=m; rifondo(); }); else base=terrenoTela([0,0,fb[2],fb[3]],Object.assign({pass:fb[2]>600?1.15:.8},o.terra)); 
  C.fondo=function(){ return base; }; C.pronte={}; /* le tavole si chiedono in fondo: se sono già in memoria rispondono subito, e qui sotto C.cosa e C.ombra non ci sono ancora (23 dicembre 2026: la seconda battaglia aperta non partiva) */
  /* le cose ferme: casella della tavola «oggetti» (160 x 136-160 punti a 32 per metro): carri 0-7, alberi 8-11, cespugli 12-13, legna 14, tenda 15 */
  C.cosa=function(x,cella,px,py,mt){ var q=C.pronte.oggetti; if(!q) return; var k=(mt||hS/1.75/.74*1)/32, r=cella>7, sy=r?128:0, sh=r?158:128, ay=r?138:99; x.drawImage(q.im,(cella%8)*160,sy,160,sh,px-80*k,py-ay*k,160*k,sh*k); };
  C.ombra=function(x,px,py,rx,ry,a){ x.fillStyle='rgba(46,30,12,'+(a||.26)+')'; x.beginPath(); x.ellipse(px+rx*.35,py+ry*.1,rx,ry,0,0,7); x.fill(); };
  /* una schiera: {p parte, t 'f' fanti o 'c' cavalieri, n:[righe,uomini per riga], passo:[davanti,fianco] in stature, dove(t)->[x,y] in pixel, verso(t) gradi o null (segue il moto), dal, al, lotta(t), stretta(t),
     morti:{q quota,t0,t1}, fuga:{t0,t1,d:[min,max],dove(R)->[x,y]}, seme} */
  C.schiera=function(q){ var R=caso(q.seme||uomini.length+7), i,j, u={q:q,s:[],p:[0,0],pp:[0,0],a:q.guarda||0}, n=q.n, w=q.passo||(q.t==='c'?[1.5,.95]:[.62,.56]);
    for(i=0;i<n[0];i++) for(j=0;j<n[1];j++){ var s={f:(i-(n[0]-1)/2)*w[0]*hS+(R()-.5)*.16*hS, l:(j-(n[1]-1)/2)*w[1]*hS+(R()-.5)*.14*hS, ph:R(), td:1e12, tf:1e12, x:0,y:0, g:Math.floor(R()*5)};
      if(q.morti&&R()<q.morti.q) s.td=lerp(q.morti.t0,q.morti.t1,R()); if(q.fuga&&s.td>q.fuga.t0){ s.tf=lerp(q.fuga.t0,q.fuga.t1,R()); s.td=s.td<1e12?Math.max(s.td,s.tf+300):s.td; s.fd=lerp(q.fuga.d[0],q.fuga.d[1],R()); s.fin=q.fuga.dove(R); } u.s.push(s); }
    uomini.push(u); return u; };
  C.oggetto=function(c){ cose.push(c); return c; };      // {x,y,cella,dal,al,mt} oppure {y,disegna(x,t)}
  C.polvere=function(l,f){ l.forEach(function(q,i){ polv.push({x:q[0],y:q[1],r:q[2],i:i,f:f}); }); }; C.fuoco=function(x,y,k,dal,al){ fuo.push({x:x,y:y,k:k,dal:dal,al:al,ph:fuo.length*.37}); }; C.frecce=function(q){ frec=q; };
  var sPolv=sfumo([[0,'rgba(196,172,128,.9)'],[.5,'rgba(196,172,128,.5)'],[1,'rgba(196,172,128,0)']],96), sFumo=sfumo([[0,'rgba(92,82,74,.55)'],[.6,'rgba(110,98,88,.25)'],[1,'rgba(120,108,98,0)']],64), sLuce=sfumo([[0,'rgba(255,190,90,.75)'],[.5,'rgba(250,140,50,.28)'],[1,'rgba(240,120,40,0)']],64);
  function fiamma(x,px,py,s,t,ph){ for(var i=0;i<3;i++){ var o2=t/170+ph*9+i*2.1, h=s*(1.05+.28*Math.sin(o2))*(i===1?1:.72), w=s*.3*(i===1?1:.75), bx=px+(i-1)*s*.27, sw=Math.sin(o2*.8)*s*.12; x.fillStyle=i===1?'#F6A030':'#E4601C'; x.beginPath(); x.moveTo(bx-w,py); x.quadraticCurveTo(bx-w*1.1,py-h*.5,bx+sw,py-h); x.quadraticCurveTo(bx+w*1.1,py-h*.5,bx+w,py); x.fill(); } x.fillStyle='#FFE3A0'; x.beginPath(); x.ellipse(px,py-s*.2,s*.16,s*.3,0,0,7); x.fill(); }
  C.nave=function(x,n,ang,px,py,Lu,al){ dipingiNave(x,C.pronte['navi/'+n],ang,px,py,Lu,al,dp); };
  C.fiamma=fiamma; C.luce=sLuce; C.fumo=sFumo;
  function posto(u,s,t,out){ var q=u.q, T1=t<s.td?t:s.td, tb=T1<s.tf?T1:s.tf, p=q.dove(tb), a=u.av*Math.PI/180, st=q.stretta?q.stretta(tb):1, c=Math.cos(a), n=Math.sin(a), x=p[0]+(s.f*c-s.l*n)*st, y=p[1]+(s.f*n+s.l*c)*st*.8; if(T1>s.tf){ var f=clamp((T1-s.tf)/s.fd,0,1); x=lerp(x,s.fin[0],f); y=lerp(y,s.fin[1],f)+Math.sin(f*9+s.ph*6)*hS*.18; } out[0]=x; out[1]=y; return out; }
  var P0=[0,0], P1=[0,0], pool=[];
  C.passo=function(t){ T0=t; if(o.finche&&(t<o.finche[0]||t>o.finche[1])) return; if(!base) return; cx.setTransform(1,0,0,1,0,0); cx.drawImage(fondo,0,0); if(o.sotto){ cx.setTransform(dp,0,0,dp,0,0); o.sotto(cx,t,C); cx.globalAlpha=1; } var n=0, i, m, it;
    function metti(){ return pool[n]||(pool[n]={}); }
    uomini.forEach(function(u){ var q=u.q; if(t<q.dal||t>=q.al) return; var img=C.pronte[q.p+'_']; if(!img) return; var a=q.dove(t), x0=a[0], y0=a[1], b=q.dove(t-110), dx=x0-b[0], dy=y0-b[1], va=Math.hypot(dx,dy)>hS*.018, av=q.verso?q.verso(t):null; if(av==null) av=va?Math.atan2(dy,dx)*180/Math.PI:u.a; if(va||q.verso) u.a=av; u.av=q.assetto!=null?q.assetto:av; var alfa=Math.min(1,(t-q.dal)/350,(q.al-t)/600), lot=q.lotta&&q.lotta(t);
      for(i=0;i<u.s.length;i++){ var s=u.s[i]; posto(u,s,t,P0); it=metti(); it.x=P0[0]; it.y=P0[1]; it.im=img; it.al=alfa; it.o=null; var dir=av, riga, morto=t>=s.td, corre=t>s.tf&&t<s.tf+s.fd;
        if(morto){ riga=RIGHE_S.giu; it.c=q.t==='c'&&s.ph<.45?7:s.g; it.y0=-1e4+it.y; it.r=riga; n++; if(q.svanisce) it.al=Math.min(it.al,1-clamp((t-s.td-q.svanisce)/1500,0,1)); continue; }
        if(corre){ posto(u,s,t+60,P1); dir=Math.atan2(P1[1]-P0[1],P1[0]-P0[0])*180/Math.PI; } else if(t>=s.tf+s.fd){ it.al=0; continue; }
        var moto=va||corre, fr=Math.floor(t/(q.t==='c'?150:190)+s.ph*2)&1; if(q.t==='c') riga=moto?RIGHE_S[fr?'c1':'c2']:RIGHE_S.c0; else riga=moto?RIGHE_S[fr?'passo1':'passo2']:lot&&((t/420+s.ph*3)%2)<1?RIGHE_S.colpisce:RIGHE_S.fermo;
        if(moto) it.y-=fr*hS*.035; it.y0=P0[1]; it.r=riga; it.c=((Math.round(dir/45)%8)+8)%8; n++; } });
    cose.forEach(function(c){ if(t<c.dal||t>=(c.al||1e12)) return; it=metti(); it.o=c; it.x=c.x; it.y=it.y0=c.y; it.al=Math.min(1,(t-c.dal)/300); n++; });
    var l=pool.slice(0,n).sort(function(a,b){ return a.y0-b.y0; }); cx.setTransform(dp,0,0,dp,0,0); cx.fillStyle='rgba(46,30,12,.27)'; cx.beginPath(); for(m=0;m<n;m++){ it=l[m]; if(it.o||it.y0<-5e3||it.al<.6) continue; var gr=it.r[1]>100?hS*.62:hS*.26; cx.moveTo(it.x+gr*1.3,it.y0+1); cx.ellipse(it.x+gr*.3,it.y0+1,gr,hS*.12,0,0,7); } cx.fill();
    cx.setTransform(1,0,0,1,0,0); for(m=0;m<n;m++){ it=l[m]; if(it.al<=0) continue; if(it.al<1) cx.globalAlpha=it.al; if(it.o){ cx.setTransform(dp,0,0,dp,0,0); if(it.o.disegna) it.o.disegna(cx,t); else C.cosa(cx,it.o.cella,it.x,it.y,it.o.mt); cx.setTransform(1,0,0,1,0,0); } else { var r=it.r, w=r[1]*kS, h=r[2]*kS; cx.drawImage(it.im,Math.round(it.c*r[1]*kS),Math.round(r[0]*kS),Math.floor(w),Math.floor(h),Math.round(it.x*dp-w/2),Math.round(it.y*dp-r[3]*kS),Math.floor(w),Math.floor(h)); } if(it.al<1) cx.globalAlpha=1; }
    cx.setTransform(dp,0,0,dp,0,0);
    fuo.forEach(function(f){ if(t<f.dal||t>f.al) return; var a=Math.min(1,(t-f.dal)/500,(f.al-t)/500), s=f.k; cx.globalAlpha=a; cx.drawImage(sLuce,f.x-s*2,f.y-s*2.1,s*4,s*3); for(var j=0;j<4;j++){ var g=((t/2600+j/4+f.ph)%1); cx.globalAlpha=a*(1-g)*.8*Math.min(1,g*6); var rr=s*(.5+g*1.9); cx.drawImage(sFumo,f.x+g*s*1.1+Math.sin(g*7+j)*s*.2-rr,f.y-s*.8-g*s*4-rr,rr*2,rr*2); } cx.globalAlpha=a; fiamma(cx,f.x,f.y,s,t,f.ph); }); cx.globalAlpha=1;
    if(frec){ var fa=frec.f(t); if(fa>0){ cx.strokeStyle='rgba(52,34,16,.85)'; cx.lineWidth=Math.max(1,hS*.055); cx.lineCap='round'; cx.beginPath(); for(i=0;i<frec.n*fa;i++){ var R2=caso(900+i), a0=frec.da(R2), b0=frec.a(R2), g2=((t/900+R2()*7)%1), xq=function(g){ return [lerp(a0[0],b0[0],g),lerp(a0[1],b0[1],g)-Math.sin(g*Math.PI)*hS*3]; }, v1=xq(g2), v0=xq(Math.max(0,g2-.045)); cx.moveTo(v0[0],v0[1]); cx.lineTo(v1[0],v1[1]); } cx.stroke(); } }
    polv.forEach(function(q){ var f=q.f(t); if(f<=0) return; var g=t/5200+q.i*.37, rr=q.r*(1+.08*Math.sin(g*5)); cx.globalAlpha=f*(.75+.25*Math.sin(g*6.3+q.i)); cx.drawImage(sPolv,q.x+Math.sin(g*2+q.i)*q.r*.22-rr,q.y+Math.cos(g*1.6+q.i*2)*q.r*.07-rr*.62,rr*2,rr*1.24); }); cx.globalAlpha=1;
    if(o.sopra) o.sopra(cx,t,C); };
  (o.mare?[]:['oggetti','borgo']).concat(o.parti).forEach(function(n){ conTavola(n,function(q){ C.pronte[n]=q; if(!o.mare&&o.parti.indexOf(n)>=0) C.pronte[n+'_']=rimpicciolita(q,kS); if(d.isConnected!==false) rifondo(); }); });
  return C; }
/* un borgo murato dall'alto: mura con torri e ombra, tetti a due falde. Forma e case sono uno schema */
function borgoAlto(par,c,r,seme){ var g=el('g',{'class':'ig-borgo'},par), Rn=caso(seme), P=[], n=9, i, d1='', d2='', d3='', to='', t2='';
  for(i=0;i<n;i++){ var a=i/n*Math.PI*2+.3, q=r*(i%2?.92:1.04); P.push([c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q*.88]); }
  var pol='M'+P.map(xy).join('L')+'Z'; el('path',{d:pol,transform:'translate('+r1(r*.09)+','+r1(r*.12)+')','class':'ig-tr-om'},g); el('path',{d:pol,'class':'ig-borgo-suolo'},g);
  for(var y=-3;y<=3;y++) for(var x=-3;x<=3;x++){ if(!x&&!y) continue; var X=x*r*.245+(Rn()-.5)*r*.05, Y=y*r*.21+(Rn()-.5)*r*.05; if((X*X)/(r*r*.60)+(Y*Y)/(r*r*.45)>1) continue; var w=r*(.13+Rn()*.05), h=r*(.10+Rn()*.05), px=c[0]+X-w/2, py=c[1]+Y-h/2;
    d3+='M'+r1(px+r*.03)+' '+r1(py+r*.04)+'h'+r1(w)+'v'+r1(h)+'h'+r1(-w)+'Z'; d1+='M'+r1(px)+' '+r1(py)+'h'+r1(w)+'v'+r1(h/2)+'h'+r1(-w)+'Z'; d2+='M'+r1(px)+' '+r1(py+h/2)+'h'+r1(w)+'v'+r1(h/2)+'h'+r1(-w)+'Z'; }
  el('path',{d:d3,'class':'ig-tr-om'},g); el('path',{d:d1,'class':'ig-borgo-t1'},g); el('path',{d:d2,'class':'ig-borgo-t2'},g);
  el('path',{d:pol,'class':'ig-borgo-muro','stroke-width':r1(Math.max(2.4,r*.13))},g); el('path',{d:pol,'class':'ig-borgo-merlo','stroke-width':r1(Math.max(1,r*.045))},g);
  P.forEach(function(q){ var s=r*.12; to+='M'+r1(q[0]-s)+' '+r1(q[1]-s)+'h'+r1(2*s)+'v'+r1(2*s)+'h'+r1(-2*s)+'Z'; t2+='M'+r1(q[0]-s*.5)+' '+r1(q[1]-s*.5)+'h'+r1(s)+'v'+r1(s)+'h'+r1(-s)+'Z'; }); el('path',{d:to,'class':'ig-borgo-torre'},g); el('path',{d:t2,'class':'ig-borgo-torre2'},g); return g; }
/* un velo di pergamena a destra, sotto i testi (come veloTesti a sinistra) */
function veloDestra(par,defs,id,x,P){ grad(defs,id,[[0,'#FBF6EB',0],[.2,'#FBF6EB',.55],[.42,'#FBF6EB',.93],[1,'#FBF6EB',.97]],{x1:0,y1:0,x2:1,y2:0}); return el('rect',{x:r1(x),y:0,width:r1(P[0]-x),height:P[1],fill:'url(#'+id+')'},par); }
/* un gruppo di gente a piedi, di fronte (uomini, donne, bambini): simbolo da ripetere con «use»; w e h in pixel */
function simboloGente(defs,id,w,h,seme){ var g=el('g',{id:id},defs), Rn=caso(seme), om='', a='', b='', t='', i, r, n;
  for(r=0;r<3;r++){ n=r===1?5:4; for(i=0;i<n;i++){ var bimbo=Rn()<.22, H=h*(bimbo?.36:.52+Rn()*.05), x=w*((i+.5+(r===1?0:.12))/(n+.24)-.5)+(Rn()-.5)*w*.05, y=-h*.42+r*h*.2+(Rn()-.5)*h*.03, L=H*.2, gonna=Rn()<.45, d='M'+r1(x-L*.62)+' '+r1(y-H*.74)+'Q'+r1(x)+' '+r1(y-H*.84)+' '+r1(x+L*.62)+' '+r1(y-H*.74)+'L'+r1(x+L*(gonna?1.05:.8))+' '+r1(y)+'H'+r1(x-L*(gonna?1.05:.8))+'Z';
    om+='M'+r1(x-L)+' '+r1(y)+'a'+r1(L*1.2)+' '+r1(L*.4)+' 0 1 0 '+r1(L*2.4)+' 0a'+r1(L*1.2)+' '+r1(L*.4)+' 0 1 0 '+r1(-L*2.4)+' 0'; if((i+r)%2) a+=d; else b+=d; var q=H*.105; t+='M'+r1(x-q)+' '+r1(y-H*.9)+'a'+r1(q)+' '+r1(q)+' 0 1 0 '+r1(2*q)+' 0a'+r1(q)+' '+r1(q)+' 0 1 0 '+r1(-2*q)+' 0'; } }
  el('path',{d:om,'class':'ig-tr-om'},g); el('path',{d:a,'class':'ig-ge-a'},g); el('path',{d:b,'class':'ig-ge-b'},g); el('path',{d:t,'class':'ig-ge-t'},g); return g; }
/* campi coltivati dall'alto: strisce di solchi in tre tinte (schema) */
function campiAlto(par,x,y,w,h,seme){ var Rn=caso(seme), T=['#C9B163','#A9A45C','#B98F55','#D6C27C'], g=el('g',null,par), i=0, X=x; while(X<x+w-6){ var L=Math.min(x+w-X,w*(.16+Rn()*.14)), d=''; el('rect',{x:r1(X),y:r1(y),width:r1(L-2),height:r1(h),fill:T[(i+seme)%4],stroke:'rgba(70,50,20,.4)','stroke-width':.7},g);
    for(var k=3;k<(i%2?h:L)-3;k+=3.4) d+=i%2?'M'+r1(X+1)+' '+r1(y+k)+'h'+r1(L-4):'M'+r1(X+k)+' '+r1(y+1)+'v'+r1(h-2); el('path',{d:d,stroke:'rgba(80,56,24,.34)','stroke-width':.8,fill:'none'},g); X+=L; i++; } return g; }
/* le vignette dei patti: che cosa dava e che cosa riceveva chi si legava a Roma. Schemi: b=[x,y,w,h] */
function vignettaPatto(par,defs,tipo,b,ii){ var id='ig-bb-vg'+ii, cp=el('clipPath',{id:id},defs), g=el('g',{'class':'ig-bb-vig','clip-path':'url(#'+id+')'},par), x=b[0], y=b[1], w=b[2], h=b[3], k; el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:5},cp);
  terreno(g,b,{seme:429+ii,a:'#E4D3A2',b:'#C2B078',s:.6});
  function rep(cl,X,Y,W,H,tipo2,fl){ return truppa(el('g',{'class':'ig-ad-u vis '+cl,transform:'translate('+r1(X)+','+r1(Y)+')'+(fl?' scale(-1,1)':'')},g),tipo2||'f',W,H); }
  function capanna(X,Y,s){ el('path',{d:'M'+r1(X-s)+' '+r1(Y+s*.6)+'h'+r1(2*s)+'l'+r1(s*.3)+' '+r1(s*.3)+'h'+r1(-2*s)+'Z','class':'ig-tr-om'},g); el('path',{d:'M'+r1(X-s)+' '+r1(Y-s*.6)+'h'+r1(2*s)+'v'+r1(s*.6)+'h'+r1(-2*s)+'Z',fill:'#D2B36C',stroke:'#6B4E26','stroke-width':.8},g); el('path',{d:'M'+r1(X-s)+' '+r1(Y)+'h'+r1(2*s)+'v'+r1(s*.6)+'h'+r1(-2*s)+'Z',fill:'#A9853F',stroke:'#6B4E26','stroke-width':.8},g); }
  if(tipo==='federati'){ rep('roma',x+w*.27,y+h*.5,w*.34,h*.62); rep('goti',x+w*.7,y+h*.32,w*.34,h*.4); rep('goti',x+w*.7,y+h*.74,w*.36,h*.34,'c'); }
  else if(tipo==='laeti'){ campiAlto(g,x+w*.06,y+h*.1,w*.54,h*.34,1); campiAlto(g,x+w*.02,y+h*.56,w*.5,h*.34,2); [[.68,.24],[.8,.4],[.7,.62]].forEach(function(q){ capanna(x+w*q[0],y+h*q[1],Math.min(w*.05,h*.1)); }); rep('goti',x+w*.86,y+h*.78,w*.16,h*.24); }
  else if(tipo==="nell'esercito"){ for(k=0;k<6;k++) rep(k===1||k===5?'goti':'roma',x+w*(.2+.3*(k%3)),y+h*(k<3?.3:.72),w*.25,h*.34); }
  else if(tipo==='terre'){ campiAlto(g,x+w*.03,y+h*.08,w*.62,h*.38,3); campiAlto(g,x+w*.12,y+h*.54,w*.5,h*.38,5); [[.76,.3],[.87,.46],[.77,.7]].forEach(function(q){ capanna(x+w*q[0],y+h*q[1],Math.min(w*.04,h*.1)); }); }
  else { var R0=h*.105, cl=[[.2,3],[.31,5],[.42,4],[.55,6],[.66,3],[.78,5]]; cl.forEach(function(q){ for(k=0;k<q[1];k++){ var X=x+w*q[0]+(k%2-.5)*1.6, Y=y+h*.82-k*R0*.62; el('ellipse',{cx:r1(X),cy:r1(Y+R0*.34),rx:r1(R0*1.25),ry:r1(R0*.62),fill:'#7A5418'},g); el('ellipse',{cx:r1(X),cy:r1(Y),rx:r1(R0*1.25),ry:r1(R0*.62),fill:'#E3B64C',stroke:'#8A611C','stroke-width':.9},g); el('ellipse',{cx:r1(X),cy:r1(Y),rx:r1(R0*.86),ry:r1(R0*.4),fill:'none',stroke:'#FBE7A6','stroke-width':.8},g); } }); }
  el('rect',{x:r1(x+.5),y:r1(y+.5),width:r1(w-1),height:r1(h-1),rx:5,'class':'ig-bb-vig-b'},g); return g; }
/* il campo di battaglia nel palco grande: tutta la larghezza sopra, sotto una fascia con due colonne (data, ora, legenda a sinistra; le parole della fonte a destra). null dove la fascia non ci sta */
function campoLargo(oriz,W,H,FW,FH){ var P=tuttoPalco(oriz,W,H), h=W*FH/FW; if(!P||H-h<150) return null; var y=h+10; return {fb:[0,0,W,h],sb:[18,y,W*.5-18,H-y-8],sq:[W*.5+26,y+4,W*.5-44,H-y-10]}; }

/* il mare coi fondali della carta grande (src/mappa/fondale.py) e gli aloni chiari lungo le coste, sotto la terra delle finestre di carta (22 dicembre 2026) */
function mareVero(par){ var G=window.RM_MAPPA; href(el('image',{x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none','class':'ig-v-fondali'},par),'img/carta-mare-m.webp'); [[9,.12],[4.5,.18],[2,.3]].forEach(function(q){ el('path',{d:G.terra,'class':'ig-v-riva',style:'stroke-width:'+q[0]+';stroke-opacity:'+q[1]},par); }); }
/* 22 dicembre 2026, notte: nel palco grande la carta prende tutto il palco. La scala e i punti restano quelli del riquadro b (M non cambia: frecce, nomi e segni stanno dov'erano), si allarga
   solo il disegno sotto; a sinistra un velo di pergamena regge i testi. Vuole {pieno:tuttoPalco(oriz,W,H)} */
function tuttoPalco(oriz,W,H){ return oriz&&W>=700&&H>=520?[W,H]:null; }
function allarga(V,b,P){ var k=b[2]/V[2]; return [[V[0]-b[0]/k,V[1]-b[1]/k,P[0]/k,P[1]/k],[0,0,P[0],P[1]]]; }
function veloTesti(par,defs,id,b,P){ var gv=grad(defs,id,[[0,'#FBF6EB',.97],[.4,'#FBF6EB',.93],[.55,'#FBF6EB',.82],[.7,'#FBF6EB',.58],[.82,'#FBF6EB',.32],[.92,'#FBF6EB',.1],[1,'#FBF6EB',0]],{x1:0,y1:0,x2:1,y2:0}); el('rect',{x:0,y:0,width:r1(b[0]+110),height:P[1],fill:'url(#'+id+')'},par); return gv; }
/* la carta ferma di una finestra passa in un SVG suo, sotto quello animato: le frecce si ridisegnano senza rifare rilievo, mare e regioni (23 dicembre 2026). Vuole un quadro (.ig-atto) figlio diretto dell'SVG e la carta come primo disegno */
function staccaCarta(F,atto){ var svg=atto.ownerSVGElement; if(!svg||atto.parentNode!==svg) return F; var s2=el('svg',{'class':'ig-grafico ig-sotto','viewBox':svg.getAttribute('viewBox'),'aria-hidden':'true'}); svg.parentNode.insertBefore(s2,svg); var g=el('g',{'class':'ig-atto'},s2), c=el('g',{'clip-path':F.zoom.parentNode.getAttribute('clip-path')},g); c.appendChild(F.carta); atto._ombra=s2; s2._g=g; s2.classList.add('ig-atto-carta'); g.removeAttribute('class'); return F; }
function finestra(par,defs,id,V,b,o){
  var G=window.RM_MAPPA; o=o||{}; var k=b[2]/V[2], g=el('g',{'class':'ig-fin'},par), V0=V, b0=b, qp=o.pieno?allarga(V,b,o.pieno):null; if(qp){ V=qp[0]; b=qp[1]; }
  if(V[3]<=G.h){ var fuo=V[1]<0?-V[1]:Math.min(0,G.h-V[1]-V[3]); if(fuo){ V=[V[0],V[1]+fuo,V[2],V[3]]; V0=[V0[0],V0[1]+fuo,V0[2],V0[3]]; } }      // l'inquadratura non esce sopra o sotto la carta: niente fasce vuote
  var cp=el('clipPath',{id:id},defs); el('rect',{x:r1(b[0]),y:r1(b[1]),width:r1(b[2]),height:r1(b[3]),rx:o.pieno?5:12},cp);
  var zoom=el('g',null,el('g',{'clip-path':'url(#'+id+')'},g));
  var carta=el('g',{transform:'translate('+r1(b[0]-V[0]*k)+','+r1(b[1]-V[1]*k)+') scale('+Math.round(k*1000)/1000+')'},zoom);
  el('rect',{x:V[0]-V[2],y:V[1]-V[3],width:V[2]*3,height:V[3]*3,'class':'ig-v-mare'},carta); mareVero(carta); var terra=el('path',{d:G.terra,'class':'ig-v-terra'},carta);
  /* le regioni dell'atlante (province del DARE) non hanno lo stesso bordo della costa di Natural Earth: ingrandite, lasciavano strisce di terra chiara lungo la riva e sporgevano
     sul mare (24 novembre 2026, cattura dell'utente su Capo Bon). Rimedio nel solo disegno, i dati restano come sono: le regioni si ritagliano sulla terra, e sotto di loro un bordo
     largo dello stesso colore, mascherato dove la regione c'è già, riempie lo scarto fra regione e costa (fino a 3 unità della carta, circa 15 km) */
  var reg={}; if(o.stati){ var nid=id.replace(/\W/g,''), cT=el('clipPath',{id:nid+'-terra'},defs); el('path',{d:G.terra},cT);
    var mk=el('mask',{id:nid+'-fuori',maskUnits:'userSpaceOnUse',x:V[0]-V[2],y:V[1]-V[3],width:V[2]*3,height:V[3]*3},defs); el('rect',{x:V[0]-V[2],y:V[1]-V[3],width:V[2]*3,height:V[3]*3,fill:'#fff'},mk);
    var gOrlo=el('g',{'clip-path':'url(#'+nid+'-terra)'},carta), orlo=el('g',{mask:'url(#'+nid+'-fuori)','class':'ig-fin-orli'},gOrlo), gReg=el('g',{'clip-path':'url(#'+nid+'-terra)'},carta);
    Object.keys(G.regioni).forEach(function(r){ var c=COLORE_STATO[o.stati[r]]; if(!c) return; el('path',{d:G.regioni[r].d,fill:'#000'},mk);
      reg[r]=el('path',{d:G.regioni[r].d,'class':'ig-fin-reg',style:'fill:'+c},gReg); reg[r]._orlo=el('path',{d:G.regioni[r].d,'class':'ig-fin-orlo',style:'stroke:'+c},orlo); }); }
  if(o.rilievo!==false) rilievoPiano(el('image',{x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none','class':'ig-m-rilievo'},carta));
  (G.fiumi||[]).forEach(function(f){ if(f.d) el('path',{d:f.d,'class':'ig-v-fiume'+(f.forte?' forte':''),'vector-effect':'non-scaling-stroke'},carta); });
  el('path',{d:G.terra,'class':'ig-v-costa','vector-effect':'non-scaling-stroke'},carta);
  var sopra=el('g',null,zoom); if(qp){ V=V0; b=b0; veloTesti(g,defs,id+'-velo',b,o.pieno); }
  el('rect',{x:r1(b[0]),y:r1(b[1]),width:r1(b[2]),height:r1(b[3]),rx:12,'class':'ig-m-cornice'+(qp?' aperta':'')},g);
  function M(p){ return [b[0]+(p[0]-V[0])*k, b[1]+(p[1]-V[1])*k]; }
  return {g:g,zoom:zoom,carta:carta,sopra:sopra,reg:reg,k:k,b:b,M:M,terra:terra,inTerra:function(p){ try{ var q=(window.DOMPoint?new DOMPoint(p[0],p[1]):{x:p[0],y:p[1]}); return terra.isPointInFill(q); }catch(e){ return false; } },C:function(n){ var q=(G.luoghi||{})[n]||G.citta[n]; return q?M([q.x,q.y]):null; }};
}
/* un luogo sulla finestra: punto e nome */
function luogo(par,q,nome,dx,dy,an,cl){ var g=el('g',{'class':'ig-v-luogo'+(cl?' '+cl:''),transform:'translate('+xy(q)+')'},par); el('circle',{r:cl&&/grande/.test(cl)?5:3.8,'class':'ig-v-punto'+(cl&&/roma/.test(cl)?' roma':'')},g);
  tx(g,dx,dy,'ig-v-nome'+(cl&&/roma/.test(cl)?' roma':''),nome,an||'start'); return g; }
/* i nomi dei luoghi stanno sopra frecce, anelli e segni: ogni luogo (punto e nome, con l'alone del fondo) torna in cima al suo strato, dopo il disegno
   (24 novembre 2026, l'utente: «i nomi delle città siano sempre visibili»; i segni fermi sono comunque spostati perché non tocchino i nomi) */
function nomiInCima(p){ var gs=[].slice.call(p.querySelectorAll('.ig-v-luogo,.ig-sc-nome,.ig-nome-cima')); gs.forEach(function(g){ g.parentNode.appendChild(g); });
  /* e i nomi anche sopra i punti delle altre città: il nome passa in un gruppo gemello in fondo allo strato, che copia classe, posizione e stile del luogo */
  gs.forEach(function(g){ if(g.tagName!=='g') return; var ts=[].filter.call(g.childNodes,function(c){ return c.tagName==='text'; }); if(!ts.length) return;
    var g2=g.cloneNode(false); ts.forEach(function(t){ g2.appendChild(t); }); g.parentNode.appendChild(g2);
    function copia(){ ['class','transform','style','opacity'].forEach(function(a){ var v=g.getAttribute(a); if(v==null){ if(g2.hasAttribute(a)) g2.removeAttribute(a); } else if(g2.getAttribute(a)!==v) g2.setAttribute(a,v); }); }
    if(window.MutationObserver) new MutationObserver(copia).observe(g,{attributes:true}); }); }
/* il nome di una rotta (Abd al-Rahman, Carlo…) che tocca il nome o il punto di una città, o esce dalla carta, si sposta lungo la sua linea, a destra o a sinistra,
   finché trova un posto libero; se non lo trova resta dov'era (24 novembre 2026: sul telefono «Carlo» copriva Metz e «Abd al-Rahman» Tolosa) */
function scansaNomi(svg){
  function R(e){ var r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; }
  function urta(a,b,m){ return a[0]<b[2]+m&&a[2]>b[0]-m&&a[1]<b[3]+m&&a[3]>b[1]-m; }
  [].forEach.call(svg.querySelectorAll('.ig-rt-nome'),function(t){ var g=t.parentNode, p=g.querySelector('.ig-rt-l'), box=t.closest('.ig-fin')||t.closest('.ig-atto')||svg; if(!p) return;
    var cor=box.querySelector('.ig-m-cornice'), B=cor?R(cor):R(svg), L=lungo(p);
    var ost=[].slice.call(box.querySelectorAll('.ig-v-luogo text,.ig-v-luogo circle,.ig-rt-nome')).filter(function(e){ return e!==t; }).map(R).filter(function(r){ return r[2]-r[0]>0; });
    function libero(){ var r=R(t); return r[0]>=B[0]+4&&r[2]<=B[2]-4&&r[1]>=B[1]+4&&r[3]<=B[3]-4&&!ost.some(function(o){ return urta(r,o,2); }); }
    if(libero()) return;
    var x0=t.getAttribute('x'), y0=t.getAttribute('y'), a0=t.getAttribute('text-anchor'), prove=[];
    [.5,.62,.38,.74,.26,.86,.14,.94].forEach(function(f){ [[9,4,'start'],[-9,4,'end'],[0,-9,'middle'],[0,16,'middle']].forEach(function(s){ prove.push([f,s]); }); });
    for(var i=0;i<prove.length;i++){ var q=puntoA(p,L*prove[i][0]), s=prove[i][1]; t.setAttribute('x',r1(q[0]+s[0])); t.setAttribute('y',r1(q[1]+s[1])); t.setAttribute('text-anchor',s[2]); if(libero()) return; }
    t.setAttribute('x',x0); t.setAttribute('y',y0); t.setAttribute('text-anchor',a0||'middle'); }); }
/* una rotta che si traccia, con la punta che segue la linea; o.schema la fa a trattini (si scopre con una maschera), o.c ne dà il colore */
var NRT=0;
function rotta(par,defs,pts,o){
  o=o||{}; var g=el('g',{'class':'ig-rt'+(o.cl?' '+o.cl:'')},par); if(o.c) g.style.setProperty('--c',o.c); if(o.cn) g.style.setProperty('--cn',o.cn);      // cn: un colore più scuro per il solo nome, se quello della linea non si legge
  var d=pts.length>2?curvaPezzi(pts).join(' '):'M'+xy(pts[0])+' L'+xy(pts[1]);
  var p=el('path',{d:d,'class':'ig-rt-l'+(o.schema?' schema':'')},g), L=lungo(p), r={g:g,p:p,L:L,f:-1};
  if(o.schema){ var id='ig-rtm'+(++NRT), m=el('mask',{id:id,maskUnits:'userSpaceOnUse',x:-3000,y:-3000,width:9000,height:9000},defs);
    r.m=el('path',{d:d,'class':'ig-rt-maschera'},m); r.m.style.strokeDasharray=L+' '+L; r.m.setAttribute('stroke-dashoffset',L); p.setAttribute('mask','url(#'+id+')'); }
  else { p.style.strokeDasharray=L+' '+L; p.setAttribute('stroke-dashoffset',L); }
  r.pu=el('path',{d:'M3 0 L-8 -5.5 L-5.5 0 L-8 5.5 Z','class':'ig-rt-p'},g);
  if(o.nome){ var q=puntoA(p,L*(o.dove==null?.5:o.dove)); r.et=tx(g,q[0]+(o.dx||0),q[1]+(o.dy||0),'ig-rt-nome',o.nome,o.an||'middle'); }
  return r;
}
function segui(r,f){ f=clamp(f,0,1); if(r.f===f) return; r.f=f; cls(r.g,'vis',f>0); fissa(r.m||r.p,'stroke-dashoffset',r1(r.L*(1-f)));
  var a=puntoA(r.p,Math.max(0,r.L*f-4)), b=puntoA(r.p,Math.max(4,r.L*f)); fissa(r.pu,'transform','translate('+xy(b)+') rotate('+r1(Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI)+')');
  cls(r.pu,'vis',f>.04); if(r.et) cls(r.et,'vis',f>=.97); }
/* i segni della carta: scontro, assedio, fuoco */
var FIAMMA='M0 -12c1.2 4.8 7 7 7 13.5a7 7 0 0 1-14 0c0-3.5 1.9-5.4 3.5-7 .4 2.3 1.4 3.5 2.6 3.7C-1.6 -5 -1.1 -8.5 0 -12z';
/* Il segno di battaglia: due spade incrociate, con le else in basso (24 novembre 2026, l'utente: «le due spade che si scontrano invece della X? Su tutte le battaglie»).
   Una spada sola, punta in su: lama affusolata, guardia appena curva, impugnatura, pomo; ruotata di 45 gradi nei due sensi. Disegno pieno con un alone del colore del disco
   (paint-order: stroke), così la seconda spada stacca dalla prima dove si incrociano. Non è un carattere (⚔ su iPhone diventa un'emoji). Lo stesso disegno è in js/mappa.js.
   La croce resta solo per le morti (Teodorico ai Campi Catalaunici, Marcelliano a Capo Bon) e la X per gli acquedotti tagliati. */
var SPADA='M-1 2.1V-8L0-10.6L1-8V2.1ZM-3.4 2Q0 1.35 3.4 2V3.35Q0 2.75 -3.4 3.35ZM-.7 3.2H.7V5.9H-.7ZM0 5.65A1.4 1.4 0 1 1 0 8.45A1.4 1.4 0 1 1 0 5.65Z';
function spade(par,R){ var g=el('g',{'class':'ig-spade',transform:'scale('+Math.round(R*73)/1000+') translate(0,.6)'},par);      // R: raggio del disco su cui stanno
  el('path',{d:SPADA,transform:'rotate(-45)'},g); el('path',{d:SPADA,transform:'rotate(45)'},g); return g; }
function segnoCarta(par,tipo,q,s){ s=s||1; var g=el('g',{'class':'ig-sg '+tipo,transform:'translate('+xy(q)+')'},par);
  if(tipo==='scontro'){ el('circle',{r:r1(12*s),'class':'ig-v-lampo'},g); spade(g,12*s); }
  else if(tipo==='assedio') el('circle',{r:r1(12*s),'class':'ig-v-anello'},g);
  else { el('circle',{r:r1(11*s),'class':'ig-sg-alone'},g); el('path',{d:FIAMMA,'class':'ig-sg-fiamma',transform:'scale('+s+')'},g); }
  return g; }
/* posizione lungo una fila di tappe [t, x, y]: fra una e l'altra con accelerazione morbida */
/* una macchia chiusa e morbida (colli, nuvole di polvere): raggi un po' irregolari, sempre gli stessi per lo stesso seme */
function macchia(cx,cy,rx,ry,seme,n){ var R=caso(seme), P=[]; n=n||11; for(var i=0;i<n;i++){ var a=i/n*Math.PI*2, f=1+(R()-.5)*.38; P.push([cx+Math.cos(a)*rx*f,cy+Math.sin(a)*ry*f]); }
  var d='M'+xy(P[0]); for(i=0;i<n;i++){ var p0=P[(i-1+n)%n], p1=P[i], p2=P[(i+1)%n], p3=P[(i+2)%n]; d+=' C'+xy([p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6])+' '+xy([p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6])+' '+xy(p2); } return d+'Z'; }
function pista(K,t){ if(t<=K[0][0]) return [K[0][1],K[0][2]]; for(var i=1;i<K.length;i++) if(t<K[i][0]){ var e=E.io((t-K[i-1][0])/((K[i][0]-K[i-1][0])||1)); return [lerp(K[i-1][1],K[i][1],e),lerp(K[i-1][2],K[i][2],e)]; }
  var z=K[K.length-1]; return [z[1],z[2]]; }
/* una citazione con il filo d'oro a sinistra: testo, chi; restituisce l'altezza */
function citazione(p,x,y,w,q,chi,fs){ fs=fs||18; x-=11; w+=8;      // senza il filo a sinistra (23 dicembre 2026, l'utente non vuole strisce laterali)
  var g=el('g',{'class':'ig-ad-cita'},p), fi=el('rect',{x:r1(x),y:r1(y),width:3,height:10,rx:1.5,'class':'ig-m-cita-filo'},g);
  var t=el('text',{x:r1(x+13),y:r1(y+fs*.95),'class':'ig-m-cita-t'},g); t.style.fontSize=fs+'px'; var n=avvolgi(t,q,w-16,fs*1.18);
  var c=tx(g,x+13,y+fs*.95+(n-1)*fs*1.18+fs*.95,'ig-m-cita-chi',chi); if(largo(c)>w-16){ c.textContent=''; avvolgi(c,chi,w-16,14); }
  var hh=fs*.95+(n-1)*fs*1.18+fs*.95+(c.childNodes.length>1?(c.childNodes.length-1)*14:0)+6; fi.setAttribute('height',r1(hh)); g._h=hh; return g; }
/* tiene una scritta di una riga dentro il riquadro b=[x,y,w,h] (margine m): se esce, la sposta e la allinea a sinistra */
function nelRiquadro(t,b,m){ m=m==null?6:m; var w=largo(t), an=t.getAttribute('text-anchor')||'start', x=+t.getAttribute('x'), x0=an==='middle'?x-w/2:an==='end'?x-w:x;
  var x1=clamp(x0,b[0]+m,b[0]+b[2]-m-w); if(Math.abs(x1-x0)>.5){ t.setAttribute('x',r1(x1)); t.setAttribute('text-anchor','start'); } return t; }
/* passi numerati sotto un disegno (come nei due racconti del segno di ponte Milvio) */
function passi(p,x,y,w,voci,chiaro,cap){ var impila=cap||w/voci.length<150, out=[];
  voci.forEach(function(s,i){ var g=el('g',{'class':'ig-m-passo'+(chiaro?' chiaro':'')},p), xx=impila?x:x+i*w/voci.length, yy=impila?y+i*20:y;
    el('circle',{cx:r1(xx+8),cy:r1(yy-4),r:8,'class':'ig-m-passo-n'},g); tx(g,xx+8,yy,'ig-m-passo-c',String(i+1),'middle'); var t=tx(g,xx+21,yy,'ig-m-passo-t',s);
    if(!impila&&largo(t)>w/voci.length-26){ t.textContent=''; avvolgi(t,s,w/voci.length-26,14); t.setAttribute('y',r1(yy-6)); [].forEach.call(t.childNodes,function(c){ c.setAttribute('x',r1(xx+21)); }); }
    out.push(g); }); return out; }

/* ======================================================================
   11. Adrianopoli (378)
   Aggiunta il 23 novembre 2026. Quattro quadri: dal Danubio ad Adrianopoli sulla carta della pagina; la battaglia del 9 agosto su un campo schematico, ora per ora; le due morti
   di Valente; il conto. Fonte letta: Ammiano Marcellino, Storie XXXI, nella traduzione inglese di Rolfe (LacusCurtius), e il latino dei due passi già annotati in js/dati.js.
   XXXI 4-5 e 7-8 (il passaggio dei Tervingi col permesso di Valente, i Greutungi «on rafts», la rivolta presso Marcianopoli, la Tracia saccheggiata) sono quelli già usati per i passi
   della tappa (PASSI_CARTA[378] in js/dati.js); XXXI 11, 6: Graziano scende il Danubio per venire in aiuto; 12, 3: i Goti a quindici miglia dalla città, «making for the station of Nice»,
   e gli esploratori che «through some mistake or other» li dicono «only ten thousand men»; 12, 7: Valente non aspetta Graziano; 12, 10: all'alba del «fifth before the Ides of August»
   l'esercito parte e lascia «all its baggage and packs near the walls of Hadrianopolis», tesoro e insegne dentro le mura; 12, 11: «after hastening a long distance over rough ground…
   at the eighth hour they saw the wagons of the enemy… arranged in the form of a perfect circle»; la cavalleria dell'ala destra spinta avanti per prima, «the greater part of the infantry
   waited in reserve»; 12, 12: l'ala sinistra che arriva di corsa, «very many of them were still scattered along the roads», e i Goti che chiedono la pace perché Alateo e Safrace sono lontani;
   12, 13: «the broad plains gleamed with fires», la sete, la fame; 12, 15-16: Ricomere che va come ostaggio, gli arcieri di Bacurio e Cassione che attaccano «too eagerly» e si ritirano;
   12, 17: la cavalleria gota di Alateo e Safrace, con gli Alani, «dashed out as a thunderbolt»; 13, 2: «the left wing, which had made its way as far as the very wagons… being deserted by
   the rest of the cavalry… was crushed» e i fanti «ita concatervatis manipulis ut vix mucronem exerere aut manus reducere quisquam posset. nec iam obiectu pulveris caelum patere potuit»;
   13, 7: la fuga; 13, 11: «a night without the bright light of the moon put an end» alla strage; 13, 12: Valente colpito da una freccia «amid the common soldiers as was supposed (for no one
   asserted that he had seen him…)», mai ritrovato; 13, 14-16: «Others say» la casa di contadini «well fortified in its second storey», bruciata, e il soldato della guardia che salta dalla
   finestra e poi racconta; 13, 18-19: Traiano e Sebastiano, trentacinque tribuni, «constatque vix tertiam evasisse exercitus partem. nec ulla annalibus praeter Cannensem pugnam ita ad
   internecionem res legitur gesta». Ammiano non dà numeri dei Romani, distanze né l'orientamento del campo: tutto il campo è uno schema, ed è detto nel disegno. */
var ADRIANOPOLI={ titolo:"Adrianopoli", sotto:"9 agosto 378: l'esercito d'Oriente distrutto e l'imperatore ucciso, secondo Ammiano Marcellino",
  fasi:[["376","I Tervingi, un gruppo di Goti, attraversano il Danubio con il permesso di Valente. Poco dopo attraversano il fiume anche i Greutungi, un altro gruppo di Goti, su zattere e senza permesso. Le fonti non precisano il punto del passaggio."],
    ["377","Affamati e maltrattati dai funzionari romani, i Goti si ribellano vicino a Marcianopoli e saccheggiano la Tracia."],
    ["378","Valente marcia verso Adrianopoli. I Goti si spostano da Cabile verso la stazione di Nice. Graziano, nipote di Valente, scende lungo il Danubio per aiutarlo."],
    ["378","Gli esploratori dicono a Valente che i Goti sono soltanto diecimila. Secondo Ammiano era un errore. Valente decide di attaccare senza aspettare Graziano."],
    ["9 agosto","All'alba l'esercito parte in gran fretta. Bagagli, tesoro e insegne militari restano ad Adrianopoli. Dopo una lunga marcia su un terreno accidentato, all'ottava ora del giorno appaiono i carri dei Goti, disposti in un cerchio perfetto."],
    ["9 agosto","La cavalleria dell'ala destra si schiera per prima; gran parte della fanteria attende alle sue spalle. L'ala sinistra arriva di corsa: molti cavalieri sono ancora sparsi lungo le strade."],
    ["9 agosto","I Goti chiedono la pace e prendono tempo. Accendono fuochi nella pianura. I Romani, affamati, soffrono il caldo e la sete."],
    ["9 agosto","Ricomere sta per raggiungere i Goti come ostaggio, quando gli arcieri di Bacurio e Cassione attaccano prematuramente e poi si ritirano. La cavalleria gota di Alateo e Safrace torna insieme agli Alani e piomba sui Romani «come un fulmine»."],
    ["9 agosto","L'ala sinistra raggiunge i carri, ma il resto della cavalleria la lascia isolata: l'ala sinistra viene travolta. I fanti rimangono senza protezione, così ammassati che a stento riescono a sguainare la spada o a ritirare il braccio."],
    ["9 agosto","Per la polvere non si vede più il cielo; le frecce arrivano da ogni parte. Alla fine la linea romana si spezza e i soldati fuggono come possono. Una notte senza luna mette fine alla strage."],
    ["Ammiano","Come morì Valente? Secondo una versione, al calare del buio, fra i soldati semplici, fu colpito da una freccia. Ma nessuno disse di averlo visto, e il corpo non fu mai trovato."],
    ["Altri dicono","Secondo un'altra versione, Valente, ferito, viene portato in una casa di campagna con il secondo piano fortificato, insieme ad alcuni candidati (guardie del corpo) ed eunuchi. Gli inseguitori trovano le porte sprangate e vengono bersagliati dalle frecce. Ammucchiano paglia e legna e incendiano la casa con gli uomini dentro, senza sapere chi vi si trovi. Una giovane guardia salta da una finestra: catturata, racconta l'accaduto, poi fugge e torna dai Romani."],
    ["Le perdite","Muoiono anche i generali Traiano e Sebastiano e trentacinque tribuni, ufficiali dell'esercito. Secondo Ammiano si salva appena un terzo dei soldati: per Ammiano, negli annali di Roma solo la battaglia di Canne è paragonabile a una simile disfatta."]],
  fonte:"Ammiano Marcellino, Storie XXXI 4-13, nella traduzione inglese di Rolfe (LacusCurtius); i passi sui fanti ammassati e sul terzo dell'esercito sono stati consultati anche in latino. Ammiano scrive a Roma verso il 390 e non fu testimone della battaglia. La carta è quella della pagina: il punto in cui i Goti passarono il Danubio non è noto e le linee sono uno schema. Il campo di battaglia è un disegno schematico: Ammiano non dà distanze, numeri dei Romani né l'orientamento dello schieramento, e non dice da dove arrivasse la cavalleria di Alateo e Safrace. Le due versioni della morte di Valente sono quelle che riferisce Ammiano (XXXI 13, 12 e 13, 14-16). I soldati sono disegnati sulla base di immagini del IV secolo: le guardie del missorio di Teodosio, a capo scoperto, col collare, lo scudo ovale grande e la lancia, e gli elmi a cresta di Berkasovo e del Wertach. La casa, il tetto, il numero delle persone e il modo in cui Valente fu trasportato sono rappresentati in modo schematico: Ammiano non precisa questi dettagli." };
function disegnaAdrianopoli(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.citta) return;
  var oriz=W/H>=1.15, stretto=oriz&&W<700, pad=oriz?20:12, defs=el('defs',null,svg), i, j;
  var T={a1:1400,a2:7000,a3:12200,a4:17600,b1:23400,b2:29400,b3:35000,b4:40600,b5:47400,b6:54400,c1:61400,c2:67400,d1:74400}; T.fin=T.d1+9000;
  grad(defs,'ig-ad-suolo',[[0,'#F4E7C6'],[1,'#E3CC98']]);
  grad(defs,'ig-ad-colle',[[0,'#D9BE86',.9],[1,'#D9BE86',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-ad-caldo',[[0,'#F08A2E',.55],[1,'#F08A2E',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-ad-polvere',[[0,'#A8936F',.95],[.55,'#B9A27C',.7],[1,'#C4AD86',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-ad-notte',[[0,'#0E1424'],[1,'#25304A']]);
  grad(defs,'ig-ad-fiamme',[[0,'#2A1710'],[.55,'#4A2416'],[1,'#8A3A16']]);
  grad(defs,'ig-ad-vampa',[[0,'#FFD27A',.9],[.5,'#F08A2E',.45],[1,'#F08A2E',0]],{cx:'50%',cy:'50%',r:'50%'});

  /* ---------- A. dal Danubio ad Adrianopoli ---------- */
  var gA=el('g',{'class':'ig-atto'},svg), V=[600,197,182,161], mb;
  if(oriz){ var mh=H-2*pad, mw=mh*V[2]/V[3]; if(mw>W*(stretto?.58:.56)){ mw=W*(stretto?.58:.56); mh=mw*V[3]/V[2]; } mb=[W-pad-mw,(H-mh)/2,mw,mh]; }
  else { var mw2=W-2*pad, mh2=Math.min(mw2*V[3]/V[2],H*.6); mw2=mh2*V[2]/V[3]; mb=[(W-mw2)/2,pad,mw2,mh2]; }
  var F=finestra(gA,defs,'ig-ad-clipA',V,mb,{stati:statiDi(378),pieno:tuttoPalco(oriz,W,H)}), sA=staccaCarta(F,gA).sopra, MP=F.M;
  var DN=F.C('dnestr'), DU=F.C('durostoro'), MA=F.C('marcianopoli'), CB=F.C('cabile'), AD=F.C('adrianopoli'), CO=F.C('costantinopoli'); if(!DN||!DU||!MA||!CB||!AD||!CO) return;
  var tDa=tx(sA,MP([643,281])[0],MP([643,281])[1],'ig-ad-fiume','Danubio','middle'), tPE=tx(sA,MP([760,300])[0],MP([760,300])[1],'ig-ad-mare','Ponto Eusino','middle');
  var zona=el('g',{'class':'ig-f'},sA); el('ellipse',{cx:r1(DU[0]),cy:r1(DU[1]),rx:r1(16*F.k),ry:r1(5.5*F.k),'class':'ig-ad-zona'},zona);
  var tZ=tx(zona,DU[0]+16*F.k+5,DU[1]+16,'ig-ad-zona-t','punto di passaggio ignoto','start'); if(DU[0]+16*F.k+5+largo(tZ)>mb[0]+mb[2]-6) tZ.textContent='passaggio ignoto';      // carta stretta: la versione corta, se no la scritta va su «Durostoro»
  var rT=rotta(sA,defs,[MP([723.4,221.6]),MP([716,252]),MP([703,280])],{c:'#3B2F26',nome:'Tervingi',dove:.45,dx:-8,an:'end'});
  var rGr=rotta(sA,defs,[MP([741,228]),MP([731,258]),MP([712,284])],{c:'#3B2F26',schema:true,nome:'Greutungi',dove:.4,dx:8,an:'start'});
  var rR=rotta(sA,defs,[MP([701,288]),MA,MP([700,312]),MP([693,316])],{c:'#3B2F26',nome:'i Goti in rivolta',dove:.62,dx:-9,an:'end'});
  var rV=rotta(sA,defs,[MP([735,344]),MP([716,349]),MP([700,341])],{c:'#9A2F2A',nome:'Valente',dove:.5,dy:-9});
  var rN=rotta(sA,defs,[MP([692.5,321]),MP([695,333])],{c:'#3B2F26',schema:true,nome:'verso Nice',dove:.75,dx:8,an:'start'});
  var rGz=rotta(sA,defs,[MP([601,262]),MP([618,264]),MP([630,262])],{c:'#9A2F2A',schema:true,nome:'Graziano',dove:.4,dy:-9});
  var sMA=segnoCarta(sA,'scontro',MA,.85), onda=el('circle',{cx:r1(AD[0]),cy:r1(AD[1]),r:9,'class':'ig-m-onda'},sA);
  var pDU=luogo(sA,DU,'Durostoro',8,-7,'start','tenue'), pMA=luogo(sA,MA,'Marcianopoli',13,4,'start'), pCB=luogo(sA,CB,'Cabile',-8,4,'end'), pAD=luogo(sA,AD,'Adrianopoli',-9,15,'end','grande roma'), pCO=luogo(sA,CO,'Costantinopoli',-6,17,'end');
  var avvA=el('text',{x:r1(mb[0]+10),y:r1(mb[1]+18),'class':'ig-m-avverte su-carta'},gA); avvA.textContent='linee indicative: percorsi ignoti'; if(largo(avvA)>mb[2]-20) avvA.textContent='le linee sono uno schema';
  /* il registro accanto: tre anni e il numero degli esploratori */
  var lb=oriz?[pad+4,pad,mb[0]-pad-34,H-2*pad]:[pad,mb[1]+mb[3]+14,W-2*pad,H-(mb[1]+mb[3]+14)-4];
  var REG=[{a:'376',n:'Il Danubio',s:'i Tervingi passano con il permesso; i Greutungi senza',t:T.a1},{a:'377',n:'La rivolta',s:'presso Marcianopoli; la Tracia è saccheggiata',t:T.a2},{a:'378',n:'Adrianopoli',s:'Valente non aspetta Graziano',t:T.a3}];
  var gR=el('g',{'class':'ig-ad-reg'},gA), righe=[], modo=lb[2]>=300&&lb[3]>=300?'righe':'scheda', sch=null, gNum, cNum;
  if(modo==='righe'){
    var y0=lb[1]+Math.max(0,(lb[3]-330)/2);
    tx(gR,lb[0],y0+12,'ig-m-testata','DAL DANUBIO AD ADRIANOPOLI'); tx(gR,lb[0],y0+31,'ig-m-sotto','Ammiano Marcellino, Storie XXXI 4-12');
    REG.forEach(function(r,ii){ var y=y0+58+ii*58, g=el('g',{'class':'ig-ad-riga'},el('g',{transform:'translate(0,'+r1(y)+')'},gR));
      tx(g,lb[0],24,'ig-ad-anno',r.a); tx(g,lb[0]+78,13,'ig-ad-rn',r.n); var s=el('text',{x:r1(lb[0]+78),y:32,'class':'ig-ad-rs'},g); avvolgi(s,r.s,lb[2]-80,16);
      el('line',{x1:r1(lb[0]),x2:r1(lb[0]+lb[2]),y1:50,y2:50,'class':'ig-m-filo'},g); righe.push(g); });
    gNum=el('g',{'class':'ig-ad-num'},el('g',{transform:'translate(0,'+r1(y0+242)+')'},gR)); cNum=tx(gNum,lb[0],34,'ig-ad-num-n','0');
    var nl=el('text',{x:r1(lb[0]+150),y:12,'class':'ig-ad-num-t'},gNum); avvolgi(nl,'i Goti visti dagli esploratori. «Per qualche errore», scrive Ammiano: erano molti di più.',lb[2]-150,16);
  } else {
    sch={g:el('g',{'class':'ig-ad-scheda'},gR)}; var sx=lb[0], sy=lb[1]+(oriz?6:0);
    sch.a=tx(sch.g,sx,sy+26,'ig-ad-anno',''); sch.n=tx(sch.g,sx+(oriz?0:74),sy+(oriz?50:12),'ig-ad-rn',''); sch.s=el('text',{x:r1(sx+(oriz?0:74)),y:r1(sy+(oriz?70:31)),'class':'ig-ad-rs'},sch.g); sch.w=lb[2]-(oriz?0:76);
    gNum=el('g',{'class':'ig-ad-num'},el('g',{transform:'translate(0,'+r1(oriz?sy+lb[3]-92:sy+Math.min(lb[3]-46,72))+')'},gR)); cNum=tx(gNum,sx,34,'ig-ad-num-n','0');
    var nl2=el('text',{x:r1(sx+(oriz?0:136)),y:r1(oriz?56:12),'class':'ig-ad-num-t'},gNum); avvolgi(nl2,'i Goti secondo gli esploratori: «per qualche errore»',oriz?lb[2]:lb[2]-136,15);
  }

  /* ---------- B. il 9 agosto, sul campo (schema) ---------- */
  var gB=el('g',{'class':'ig-atto'},svg), FW=100, FH=62, fb, sb=null;
  var larg=campoLargo(oriz&&!stretto,W,H,FW,FH), sq=null; if(larg){ fb=larg.fb; sb=larg.sb; sq=larg.sq; }
  else if(oriz&&!stretto){ var fh=H-2*pad, fw=fh*FW/FH; if(fw>W*.64){ fw=W*.64; fh=fw*FH/FW; } fb=[pad,(H-fh)/2,fw,fh]; sb=[pad+fw+28,pad+4,W-(pad+fw+28)-pad,H-2*pad-4]; }
  else if(stretto){ var fw2=Math.min(W-2*pad,(H-2*pad)*FW/FH); fb=[(W-fw2)/2,(H-fw2*FH/FW)/2,fw2,fw2*FH/FW]; }
  else { var fw3=W-2*pad; fb=[pad,pad,fw3,fw3*FH/FW]; sb=[pad,fb[1]+fb[3]+14,W-2*pad,H-(fb[1]+fb[3]+14)-6]; }
  var ku=fb[2]/FW; function Fp(x,y){ return [fb[0]+x*ku, fb[1]+y*ku]; }
  var cpB=el('clipPath',{id:'ig-ad-clipB'},defs); el('rect',{x:r1(fb[0]),y:r1(fb[1]),width:r1(fb[2]),height:r1(fb[3]),rx:12},cpB);
  var campo=el('g',{'clip-path':'url(#ig-ad-clipB)'},gB);
  /* il campo vivo: soldati, carri, fuochi e polvere su una tela sotto le scritte (campoVivo). Coordinate del campo: 100 x 62, come prima */
  function Fc(x,y){ return [x*ku,y*ku]; }
  var hS=clamp(ku*3.5,14,34), KV=ku*3.5/hS;      // statura; sul telefono i soldati non scendono sotto 14 punti
  var STR=[[12,39],[19,35.5],[27,37],[35,33.5],[43,31.5],[50,31]].map(function(p){ return Fc(p[0],p[1]); }), STRp=[]; (function(){ var pp=el('path',{d:curvaPezzi(STR).join(' '),fill:'none'},defs), n=70, L=lungo(pp); for(var k=0;k<=n;k++) STRp.push(puntoA(pp,L*k/n)); pp.remove(); })();
  function suStrada(f){ f=clamp(f,0,1)*70; var a=Math.floor(f), b=Math.min(70,a+1), k=f-a; return [lerp(STRp[a][0],STRp[b][0],k),lerp(STRp[a][1],STRp[b][1],k)]; }
  var cA=Fc(8.5,41), VV=campoVivo(S,svg,gB,fb,{alto:hS,parti:['romani','goti'],finche:[T.b1-900,T.c1+700],
    terra:{seme:378,a:'#E8D49C',b:'#C7B074',s:1.15,colli:[[24,16,14,7.5,2.6],[34,51,13,6,2.2],[14,55,10,5,1.8],[44,8,11,5,2],[91,55,13,6.5,2.3],[93,8,10,5.5,2],[30,30,6,3,1.2]].map(function(q){ var u=Fc(q[0],q[1]); return [u[0],u[1],q[2]*ku*.8,q[3]*ku*.8,q[4]*ku]; })},
    dipingi:function(x,C){ x.lineCap=x.lineJoin='round'; [['#BFA46C',1.5],['#F3E6C4',.95]].forEach(function(q){ x.strokeStyle=q[0]; x.lineWidth=Math.max(2,q[1]*ku); x.beginPath(); STRp.forEach(function(p,k){ if(k) x.lineTo(p[0],p[1]); else x.moveTo(p[0],p[1]); }); x.stroke(); });
      var R=caso(91); [[20,10],[26,13],[22,19],[33,49],[38,53],[29,55],[43,6],[40,11],[88,52],[93,57],[95,50],[90,6],[96,11],[5,18],[9,14],[3,27],[17,56],[23,60],[52,3],[78,59]].forEach(function(q,k){ var p=Fc(q[0]+R()*3,q[1]+R()*2); C.ombra(x,p[0],p[1],hS*.5,hS*.17); C.cosa(x,k%5===4?11:8+k%3,p[0],p[1],hS*.42); });
      for(var k=0;k<26;k++){ var p=Fc(R()*100,R()*62); if(p[0]>46*ku&&p[0]<92*ku&&p[1]>14*ku&&p[1]<52*ku) continue; C.cosa(x,12+k%2,p[0],p[1],hS*.34); }
      if(C.pronte.borgo){ var w=15.5*ku*Math.max(1,KV>1?1:1/KV*.9), h=w*470/620; x.drawImage(C.pronte.borgo.im,cA[0]-w/2,cA[1]-h*.56,w,h); } },
    sopra:function(x,t){ var c=fase(t,T.b3+800,T.b3+2800)*(1-fase(t,T.b6+600,T.b6+3000)); if(c>0){ x.fillStyle='rgba(240,140,40,'+(c*.13).toFixed(3)+')'; x.fillRect(0,0,fb[2],fb[3]); } var n=E.io(fase(t,T.b6+3600,T.b6+6200)); if(n>0){ x.fillStyle='rgba(14,20,40,'+(n*.62).toFixed(3)+')'; x.fillRect(0,0,fb[2],fb[3]); } }});
  /* bagagli sotto le mura */
  [[13.5,46],[16.2,47.4],[13.2,49]].forEach(function(p,k){ var q=Fc(p[0],p[1]); VV.oggetto({x:q[0],y:q[1],cella:[0,1,7][k],dal:T.b1+600+k*200,mt:hS*.42}); });
  var tAd=tx(campo,Fp(1.2,0)[0],fb[1]+cA[1]-7.4*ku,'ig-ad-et forte','Adrianopoli','start');
  var gBag=el('g',{'class':'ig-f'},campo), tBag=tx(gBag,fb[0]+cA[0]+1*ku,Fp(0,55)[1],'ig-ad-et','','start'); adatta(tBag,'bagagli, tesoro, insegne',34*ku,{righe:2});
  /* la marcia: chi apre a cavallo, poi i fanti in colonna */
  for(i=0;i<13;i++) (function(k){ var cav=k<3; VV.schiera({p:'romani',t:cav?'c':'f',n:cav?[1,2]:[2,2],passo:cav?[1,.6]:[.6,.5],seme:40+k,dal:T.b1+300+k*150,al:T.b2+200+k*60,dove:function(t){ var f=E.io(fase(t,T.b1+300,T.b1+6000)); return suStrada(f*1.02-k*.062*Math.min(1,f*3)); }}); })(i);
  /* il cerchio dei carri, coi Goti dentro */
  var C0=[80,31], RC=11.5;
  for(i=0;i<20;i++){ var a2=i/20*Math.PI*2, q2=Fc(C0[0]+Math.cos(a2)*RC,C0[1]+Math.sin(a2)*RC*.86), gr=((a2*180/Math.PI+90)%180+180)%180; VV.oggetto({x:q2[0],y:q2[1]+hS*.2,cella:Math.round(gr/22.5)%8,dal:T.b1+4200+i*60,mt:hS*.6}); }
  var Rg=caso(378); for(i=0;i<34;i++) (function(k){ var aa=Rg()*Math.PI*2, dd=Math.sqrt(Rg())*RC*.72, p=Fc(C0[0]+Math.cos(aa)*dd,C0[1]+Math.sin(aa)*dd*.8), g=Rg()*360; VV.schiera({p:'goti',t:'f',n:[1,1],seme:100+k,dal:T.b1+4800,al:T.b6+5200,guarda:g,dove:function(){ return p; }}); })(i);
  var tCarri=tx(campo,Fp(C0[0],0)[0],Fp(0,C0[1]-RC*.86)[1]-hS*1.25,'ig-ad-et ig-ad-tag','i carri dei Goti, in cerchio','middle'); if(fb[2]<480){ tCarri.setAttribute('text-anchor','end'); tCarri.setAttribute('x',r1(fb[0]+fb[2]-6)); }
  /* i fuochi della pianura */
  [[63,23],[67,37.5],[59,8],[69,48],[72,12],[56,53],[61,58],[75,52],[52,13],[88,50]].forEach(function(p,ii){ var q=Fc(p[0],p[1]); VV.fuoco(q[0],q[1],hS*.62,T.b3+500+ii*160,T.b6+800); });
  var tFuochi=tx(campo,Fp(74,5)[0],Fp(74,5)[1]+4,'ig-ad-et ig-ad-tag','fuochi nella pianura','start');
  /* i reparti */
  function via(R){ return Fc(2+R()*40,4+R()*54); }
  for(i=0;i<2;i++) for(j=0;j<5;j++) (function(b,ii){ VV.schiera({p:'romani',t:'f',n:[2,3],seme:200+ii,guarda:0,assetto:0,dal:T.b2-800+ii*60,al:T.c1+600,dove:function(t){ var dep=E.io(fase(t,T.b2-600,T.b2+1800)), sq=E.io(fase(t,T.b5+1800,T.b5+4400)), x=lerp(50,b[0],dep), y=lerp(31,b[1],dep); return Fc(lerp(x,54+(b[0]-51.6)*.5,sq),lerp(y,31+(b[1]-31.2)*.45,sq)); },
      verso:function(t){ if(t<T.b5+1800) return t<T.b2+1800&&Math.abs(b[1]-31)>3?(b[1]>31?60:-60):0; return Math.atan2((b[1]-31.2)*1.2,b[0]-51.4)*180/Math.PI; }, stretta:function(t){ return 1-.25*E.io(fase(t,T.b5+1800,T.b5+4400)); }, lotta:function(t){ return t>T.b5+2600; },
      morti:{q:.42,t0:T.b5+3200,t1:T.b6+3000}, fuga:{t0:T.b6+2300,t1:T.b6+4200,d:[2600,4200],dove:via}}); })([49.5+i*4.4,22.6+j*4.3],i*5+j);
  [[62,44.5],[66,46.6],[62,49],[66,51.2]].forEach(function(p,ii){ VV.schiera({p:'romani',t:'c',n:[1,3],passo:[1.5,.62],seme:300+ii,guarda:-20,assetto:0,dal:T.b2-1900,al:T.c1+600,dove:function(t){ var e=E.io(fase(t,T.b2-1800,T.b2+600)); return Fc(lerp(50,p[0],e),lerp(31,p[1],e)); },verso:function(t){ return t<T.b2+600?45:-30; },fuga:{t0:T.b5+3400,t1:T.b6+600,d:[2600,3800],dove:function(R){ return Fc(6+R()*34,50+R()*11); }}}); });
  [[24,34.5],[30,36.3],[36,33],[41,31.4],[45.5,31.2]].forEach(function(p,ii){ var b=[[60.5,14],[64.5,16.4],[61,19],[65.5,21.5],[57,16.6]][ii], k0=T.b2+900+ii*500; VV.schiera({p:'romani',t:'c',n:[1,3],passo:[1.5,.62],seme:320+ii,guarda:20,assetto:0,dal:T.b2+400+ii*500,al:T.b6+5600,
      dove:function(t){ var q=pista([[k0,p[0],p[1]],[k0+2600,b[0],b[1]],[T.b5+200,b[0],b[1]],[T.b5+1600,b[0]+4,b[1]+2.4]],t); return Fc(q[0],q[1]); },lotta:function(t){ return t>T.b5+1300; },morti:{q:.8,t0:T.b5+1500,t1:T.b5+3300},fuga:{t0:T.b5+2400,t1:T.b5+3400,d:[2400,3400],dove:function(R){ return Fc(10+R()*30,3+R()*12); }}}); });
  /* Alateo e Safrace con gli Alani: arrivano al galoppo, travolgono l'ala sinistra, girano attorno ai fanti */
  for(i=0;i<9;i++) (function(k){ var a=[106+k*1.7,-8+k*1.6], m=[88-k*.8,4+k*.9], b=[70.5+(k%3)*3,10.5+Math.floor(k/3)*3.4], c2=[[60,20],[64,24],[56,18.5],[66,29],[52,17.5],[65.5,34],[48,18.5],[63,39],[44.5,20.5]][k], c3=[[58,20.5],[61.5,24.5],[54.5,19.5],[62.5,29],[50.5,19.4],[62,34],[46.5,21.5],[60,39],[43.6,26]][k];
      VV.schiera({p:'goti',t:'c',n:[1,3],passo:[1.6,.62],seme:340+k,dal:T.b4+2300,al:T.b6+5400,guarda:150,dove:function(t){ var q=pista([[T.b4+2300,a[0],a[1]],[T.b4+3600,m[0],m[1]],[T.b4+4900,b[0],b[1]],[T.b5+900,b[0],b[1]],[T.b5+3300,c2[0],c2[1]],[T.b6+400,c3[0],c3[1]]],t); return Fc(q[0],q[1]); },
        verso:function(t){ if(t>T.b5+3300||t>T.b4+4900&&t<T.b5+900) return Math.atan2(31-c2[1],52-c2[0])*180/Math.PI; return null; },lotta:function(t){ return t>T.b5+3300; }}); })(i);
  [[61.5,22.5],[63.6,26.4],[64.4,30.6],[64.2,35],[62.6,39.2],[59.4,42.8],[55,44.4],[50,44.6]].forEach(function(p,ii){ VV.schiera({p:'goti',t:'f',n:[2,3],seme:360+ii,guarda:180,dal:T.b5+600+ii*120,al:T.b6+5400,dove:function(t){ var e=E.io(fase(t,T.b5+600+ii*120,T.b5+3800+ii*120)), e2=E.io(fase(t,T.b5+3800,T.b6+500)); return Fc(lerp(lerp(72,p[0],e),lerp(p[0],54,.13),e2),lerp(lerp(24+ii*1.9,p[1],e),lerp(p[1],31,.13),e2)); },
      verso:function(t){ return t<T.b5+3800+ii*120?null:Math.atan2(31-p[1],52-p[0])*180/Math.PI; },lotta:function(t){ return t>T.b5+3600; },morti:{q:.14,t0:T.b5+3800,t1:T.b6+3000}}); });
  /* gli inviati, Ricomere, gli arcieri di Bacurio e Cassione */
  function segno(x,p,c){ x.strokeStyle=c; x.lineWidth=2; x.beginPath(); x.ellipse(p[0],p[1],hS*.55,hS*.24,0,0,7); x.stroke(); }
  var doveInv=function(t){ var q=pista([[T.b3+2400,69,30],[T.b3+3800,59.5,30],[T.b3+4300,59.5,30],[T.b3+5400,69,30]],t); return Fc(q[0],q[1]); }, doveRic=function(t){ var q=pista([[T.b4,57.2,27.4],[T.b4+1800,64,27.4]],t); return Fc(q[0],q[1]); };
  VV.schiera({p:'goti',t:'f',n:[1,2],seme:380,guarda:180,dal:T.b3+2300,al:T.b3+5500,dove:doveInv}); VV.schiera({p:'romani',t:'c',n:[1,1],seme:381,guarda:0,dal:T.b4,al:T.b5,dove:doveRic});
  VV.oggetto({y:-1e3,dal:T.b3+2300,al:T.b3+5500,disegna:function(x,t){ segno(x,doveInv(t),'#1F4D7C'); }}); VV.oggetto({y:-1e3,dal:T.b4,al:T.b5,disegna:function(x,t){ segno(x,doveRic(t),'#C9962C'); }});
  VV.schiera({p:'romani',t:'f',n:[2,4],seme:382,guarda:0,dal:T.b4+500,al:T.b5,dove:function(t){ var q=pista([[T.b4+600,57,36.4],[T.b4+1600,66,35.8],[T.b4+1900,66,35.8],[T.b4+2900,58.5,36.8]],t); return Fc(q[0],q[1]); }});
  VV.frecce({n:46,f:function(t){ return fase(t,T.b6-400,T.b6+400)*(1-fase(t,T.b6+3200,T.b6+3900)); },da:function(R){ var a=-1.9+R()*3.6; return Fc(54+Math.cos(a)*(16+R()*5),31+Math.sin(a)*(13+R()*4)); },a:function(R){ return Fc(48+R()*11,25+R()*12); }});
  VV.polvere([[55,31,15],[46,22,11],[62,41,12],[50,39,10],[66,25,11],[41,32,9],[58,22,10],[52,46,9]].map(function(p){ var q=Fc(p[0],p[1]); return [q[0],q[1],p[2]*ku]; }),function(t){ return .46*fase(t,T.b6-900,T.b6+1200)*(1-fase(t,T.b6+4200,T.b6+6000)); });
  VV.polvere([[84,7,9],[74,13,9],[66,17,8]].map(function(p){ var q=Fc(p[0],p[1]); return [q[0],q[1],p[2]*ku]; }),function(t){ return .5*fase(t,T.b4+2700,T.b4+3700)*(1-fase(t,T.b5+1600,T.b5+3200)); });
  /* le etichette del campo, ciascuna nel suo momento */
  function etichetta(x,y,s,an,cl){ var q=Fp(x,y); return tx(campo,q[0],q[1],'ig-ad-et ig-ad-tag'+(cl?' '+cl:''),s,an||'middle'); }
  var E1=etichetta(66.5,55.6,'ala destra','middle'), E2=etichetta(61,10,'ala sinistra','middle'), E3=etichetta(48,47.5,'fanti','middle'), E4=etichetta(64,28.2,'inviati: chiedono la pace','middle','piccola'),
    E5=etichetta(64.5,26,'Ricomere, ostaggio','start','piccola'), E6=etichetta(68,39.6,'arcieri di Bacurio e Cassione','start','piccola'), E7=etichetta(84,3.6,'Alateo e Safrace, con gli Alani','end','scuro'),
    E8=etichetta(71,15.8,'fino ai carri','start','scuro'), E9=etichetta(54,25,'ammassati','middle','scuro'), E10=etichetta(50,58.5,'notte senza luna','middle','notte');
  [tAd,tBag,tFuochi,E1,E2,E3,E4,E5,E6,E7,E8,E9,E10].concat(fb[2]<480?[]:[tCarri]).forEach(function(t){ nelRiquadro(t,fb); });      // prima «fuochi nella pianura» usciva a destra
  /* la lente: i fanti stretti (schema) */
  var LC=Fp(29,14.5), LR=Math.max(40,13*ku), gLe=el('g',{'class':'ig-ad-lente'},gB), cpL=el('clipPath',{id:'ig-ad-clipL'},defs); el('circle',{cx:r1(LC[0]),cy:r1(LC[1]),r:r1(LR)},cpL);
  el('circle',{cx:r1(LC[0]),cy:r1(LC[1]),r:r1(LR+3),'class':'ig-ad-lente-bordo'},gLe); var dentroL=el('g',{'clip-path':'url(#ig-ad-clipL)'},gLe);
  el('circle',{cx:r1(LC[0]),cy:r1(LC[1]),r:r1(LR),'class':'ig-ad-lente-fondo'},dentroL); var omL=[];
  for(i=0;i<6;i++) for(j=0;j<9;j++) { var gl=el('g',null,dentroL); figurina(gl,'romani','fermo',(i+j)%3===0?1:0,0,LR*.05,LR*.5); omL.push({o:gl,i:j-4,j:i-2.5}); }
  var tLe=tx(gLe,LC[0]+LR*.8,LC[1]-LR*.72,'ig-ad-et','schema','start');      // in alto a destra della lente: in basso toccava «ammassati» (7 dicembre 2026)
  el('rect',{x:r1(fb[0]),y:r1(fb[1]),width:r1(fb[2]),height:r1(fb[3]),rx:12,'class':'ig-m-cornice'},gB);
  var tSch=tx(gB,fb[0]+fb[2]-10,fb[1]+fb[3]-9,'ig-m-schema','schema: posizioni e distanze non sono nelle fonti','end'); if(largo(tSch)>fb[2]-20) tSch.textContent='schema';
  /* il pannello: la data, l'ora, la legenda, le parole di Ammiano */
  var gP=el('g',{'class':'ig-ad-pann'},gB), ora=null, quote=[], legY;
  function voce(x,y,cl,tipo,s){ var g=el('g',{'class':'ig-ad-leg'},gP); figurina(g,cl,tipo==='f'?'fermo':'c1',tipo==='f'?1:0,x+(tipo==='f'?11:20),y+5,tipo==='f'?30:36); tx(g,x+(tipo==='f'?24:42),y,'ig-m-leg-t ig-ad-leg-'+cl,s); return g; }
  if(sb){
    var dD=tx(gP,sb[0],sb[1]+(oriz?24:20),'ig-m-data','9 AGOSTO 378'); dD.style.fontSize=(sq?25:oriz?30:22)+'px'; while(largo(dD)>sb[2]&&parseFloat(dD.style.fontSize)>15) dD.style.fontSize=(parseFloat(dD.style.fontSize)-1)+'px';
    var oy=sb[1]+(sq?37:oriz?46:34), ow=Math.min(sb[2],oriz?sb[2]:sb[2]);
    ora={g:el('g',{'class':'ig-ad-ora'},gP)}; el('line',{x1:r1(sb[0]+6),x2:r1(sb[0]+ow-6),y1:r1(oy+12),y2:r1(oy+12),'class':'ig-ad-ora-l'},ora.g);
    ora.tac=[['alba',0],['mezzogiorno',.42],['ottava ora',.66],['notte',1]].map(function(q){ var x=sb[0]+6+q[1]*(ow-12); el('line',{x1:r1(x),x2:r1(x),y1:r1(oy+8),y2:r1(oy+16),'class':'ig-ad-ora-l'},ora.g);
      return tx(ora.g,x,oy+31,'ig-ad-ora-t',q[0],q[1]===0?'start':q[1]===1?'end':'middle'); });
    ora.sole=el('g',{'class':'ig-ad-sole'},ora.g); for(i=0;i<8;i++){ var ar=i/8*Math.PI*2; el('line',{x1:r1(Math.cos(ar)*9),y1:r1(Math.sin(ar)*9),x2:r1(Math.cos(ar)*13),y2:r1(Math.sin(ar)*13)},ora.sole); } el('circle',{r:6.5},ora.sole);
    ora.x0=sb[0]+6; ora.w=ow-12; ora.y=oy+12;
    legY=oy+(sq?49:oriz?62:52); var lw=Math.min(170,sb[2]*.47);
    legY+=oriz?10:7; voce(sb[0],legY,'romani','f','fanti romani'); voce(sb[0]+lw,legY,'romani','c','cavalieri romani'); var rl=sq?25:28; voce(sb[0],legY+rl,'goti','f','Goti'); voce(sb[0]+lw,legY+rl,'goti','c','cavalieri goti');
    var qx=sq?sq[0]:sb[0], qy=sq?sq[1]:legY+(oriz?56:44), qw=sq?sq[2]:sb[2], qh=sq?sq[3]:sb[1]+sb[3]-qy, fsq=oriz?(qw>=320?22:18):16;
    [["«i carri… disposti in un cerchio perfetto»","Ammiano XXXI 12, 11",T.b1+5200],["«la pianura brillava di fuochi»","Ammiano XXXI 12, 13",T.b3+800],["«come un fulmine»","Ammiano XXXI 12, 17: la cavalleria gota",T.b4+2600],
     ["«così ammassati che a stento qualcuno poteva sguainare la spada o ritirare il braccio»","Ammiano XXXI 13, 2 · ita concatervatis manipulis ut vix mucronem exerere aut manus reducere quisquam posset",T.b5+2600],
     ["«per la polvere non si riusciva più a vedere il cielo»","Ammiano XXXI 13, 2",T.b6],["«una notte senza luna mise fine alla strage»","Ammiano XXXI 13, 11",T.b6+4200]].forEach(function(d){
      var c=citazione(gP,qx,qy,qw,d[0],d[1],fsq); if(c._h>qh){ c.remove(); c=citazione(gP,qx,qy,qw,d[0],d[1].split(' · ')[0],fsq-2); } if(c._h>qh+4){ c.remove(); return; } quote.push({g:c,t:d[2]}); });
  } else {
    var box=el('g',{'class':'ig-ad-sovr'},gP), dS=tx(box,fb[0]+12,fb[1]+22,'ig-m-data','9 AGOSTO 378'); dS.style.fontSize='17px'; var bw2=largo(dS)+24;
    ora={g:box,solo:tx(box,fb[0]+12,fb[1]+40,'ig-ad-ora-t','alba')}; el('rect',{x:r1(fb[0]+4),y:r1(fb[1]+5),width:r1(Math.max(bw2,120)),height:44,rx:8,'class':'ig-m-sovr'},box).parentNode.insertBefore(box.lastChild,box.firstChild);
  }

  /* ---------- C. le due morti di Valente: scene riprese dal plastico (src/plastico/valente.js), una dopo l'altra; al PC restano affiancate ---------- */
  var gCm=el('g',{'class':'ig-atto'},svg), rS=[pad,pad,W-2*pad,H-2*pad], aff=rS[2]>=rS[3]*1.02, cw=aff?(rS[2]-16)/2:rS[2], ch=rS[3];
  function scheda(x,y,w,h,primo){
    var gs=el('g',null,gCm), g=el('g',{'class':'ig-m-carta ig-ad-carta'+(aff?'':' sola')},gs), id='ig-ad-cc'+(primo?1:2), o={g:g,gs:gs}, voci=primo?['fra i soldati semplici','una freccia, al buio','il corpo non si trovò']:['ferito, con poche guardie ed eunuchi','porte sprangate: paglia, legna, fuoco','un giovane salta giù: racconterà'];
    var foot=voci.length*22+16, ah=h-foot, cp=el('clipPath',{id:id},defs); el('path',{d:'M'+r1(x)+' '+r1(y+ah)+' V'+r1(y+14)+' q0 -14 14 -14 H'+r1(x+w-14)+' q14 0 14 14 V'+r1(y+ah)+' Z'},cp);
    el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:14,'class':'ig-m-carta-fondo ig-ad-c-carta'},g); var art=el('g',{'clip-path':'url(#'+id+')'},g), k=Math.max(w/1200,ah/1100), ix=x+(w-1200*k)/2, iy=y+(ah-1100*k)*(primo?.5:.62);
    o.k=k; o.P=function(px,py){ return [ix+px*k,iy+py*k]; }; o.im=(primo?['campo1','campo2','campo3']:['casa1','casa2','casa3','brace']).map(function(n){ return href(el('image',{x:r1(ix),y:r1(iy),width:r1(1200*k),height:r1(1100*k),preserveAspectRatio:'none','class':'ig-ad-tav'},art),'img/infografiche/valente/'+n+'.webp'); });
    o.art=art; if(primo) el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(ah),fill:'url(#ig-ad-buio)'},art); o.fuoco=el('g',{'class':'ig-f'},art);
    el('rect',{x:r1(x),y:r1(y),width:r1(w),height:78,fill:'url(#ig-ad-testa)'},art); tx(g,x+16,y+27,'ig-m-c-tit',primo?'UNA VERSIONE':'ALTRI DICONO'); tx(g,x+16,y+44,'ig-m-c-sot ig-ad-c-sot',primo?'Ammiano XXXI 13, 12':'Ammiano XXXI 13, 14-16');
    o.passi=passi(g,x+16,y+ah+23,w-32,voci,false,true); o.passi.forEach(function(pp){ var te=pp.lastChild, fz=13.5; while(largo(te)>w-46&&fz>10) te.style.fontSize=(fz-=.5)+'px'; }); o.nota=el('g',{'class':'ig-f'},art); var tn=el('text',{x:r1(x+w-14),y:0,'class':'ig-ad-et ig-ad-c-nt','text-anchor':'end'},o.nota), n=avvolgi(tn,primo?'«nessuno disse di averlo visto»':'catturato, poi fuggito tra i Romani',Math.min(w*.62,230),17); [].forEach.call(tn.childNodes,function(c){ c.setAttribute('x',r1(x+w-14)); }); tn.setAttribute('y',r1(y+ah-14-(n-1)*17));
    return o; }
  grad(defs,'ig-ad-testa',[[0,'#140E0C',.78],[1,'#140E0C',0]],{x1:0,y1:0,x2:0,y2:1}); grad(defs,'ig-ad-buio',[[0,'#0B1430',0],[.35,'#0B1430',.12],[1,'#070C1E',.78]],{cx:'50%',cy:'56%',r:'62%'});
  var K1=scheda(rS[0],rS[1],cw,ch,true), K2=scheda(aff?rS[0]+cw+16:rS[0],rS[1],cw,ch,false);
  var vP=K1.P(604,470), vT=tx(K1.art,vP[0],vP[1],'ig-ad-et ig-ad-tag','Valente?','middle'), wP=K2.P(700,790), wT=tx(K2.art,wP[0],wP[1],'ig-ad-et ig-ad-tag','Valente, ferito','middle');
  /* la freccia che arriva: asta, punta e penne, la stessa inclinazione di quella ripresa nel petto */
  var fF=el('g',{'class':'ig-f'},K1.art), fK=K1.k/1.0; el('path',{d:'M0 0 L-118 -70',stroke:'#F0E2BD','stroke-width':4.5,'stroke-linecap':'round',fill:'none'},fF); el('path',{d:'M-90 -53 L-130 -91 L-118 -70 L-141 -71 Z',fill:'#FFFAF0'},fF);
  /* le fiamme sopra la tavola: punti della casa nella ripresa */
  var luogoF=[], fiaV=[];      // 23 dicembre 2026: le fiamme sono nella tavola (lingue di fuoco del plastico); in pagina resta il bagliore che pulsa
  K2.vampa=el('ellipse',{cx:r1(K2.P(600,520)[0]),cy:r1(K2.P(600,520)[1]),rx:r1(620*K2.k),ry:r1(430*K2.k),fill:'url(#ig-ad-vampa)',opacity:0},K2.fuoco);
  luogoF.forEach(function(p){ var q=K2.P(p[0],p[1]), g1=el('g',{transform:'translate('+xy(q)+')'},K2.fuoco), g2=el('g',{transform:'scale(0)'},g1); el('path',{d:FIAMMA,fill:'#E4601C'},g2); el('path',{d:FIAMMA,fill:'#F9A435',transform:'translate(0,1) scale(.7)'},g2); el('path',{d:FIAMMA,fill:'#FFE9AE',transform:'translate(0,1) scale(.36)'},g2); fiaV.push({g:g2,s:p[2]*K2.k*6.2}); });
  var gio=href(el('image',{width:r1(200*K2.k),height:r1(200*K2.k),'class':'ig-ad-tav'},K2.art),'img/infografiche/valente/giovane.webp'), gA0=K2.P(900,385), gA1=K2.P(985,820);

  /* ---------- D. il conto ---------- */
  var gD=el('g',{'class':'ig-atto'},svg), tb, gb;
  if(oriz){ tb=[pad+6,pad,stretto?W*.5:Math.min(W*.42,420),H-2*pad]; gb=[tb[0]+tb[2]+(stretto?18:30),pad+10,W-(tb[0]+tb[2]+(stretto?18:30))-pad,H-2*pad-20]; }
  else { tb=[pad,pad,W-2*pad,Math.min(H*.46,230)]; gb=[pad,tb[1]+tb[3]+10,W-2*pad,H-(tb[1]+tb[3]+10)-pad]; }
  var gT=el('g',{'class':'ig-ad-conto'},gD), yT=tb[1]+(oriz?Math.max(20,tb[3]*.12):18);
  var tT1=tx(gT,tb[0],yT,'ig-m-testata','SI SALVÒ APPENA'), tT2=tx(gT,tb[0],yT+(oriz&&!stretto?58:46),'ig-ad-terzo','un terzo'); tT2.style.fontSize=(oriz&&!stretto?60:44)+'px'; while(largo(tT2)>tb[2]&&parseFloat(tT2.style.fontSize)>28) tT2.style.fontSize=(parseFloat(tT2.style.fontSize)-2)+'px';
  var gr3=oriz&&!stretto, tT3=el('text',{x:r1(tb[0]),y:r1(yT+(gr3?88:70)),'class':'ig-ad-conto-t'},gT); if(stretto) tT3.style.fontSize='16px'; var n3=avvolgi(tT3,"dell'esercito, scrive Ammiano. Quanti fossero i soldati, non lo dice.",tb[2],stretto?18:20);
  var yN=yT+(gr3?88:70)+n3*(stretto?18:20)+(gr3?16:8), gNomi=el('g',{'class':'ig-f'},gT), tN=el('text',{x:r1(tb[0]),y:r1(yN),'class':'ig-ad-conto-n'},gNomi), n4=avvolgi(tN,'Morti anche i generali Traiano e Sebastiano e trentacinque tribuni.',tb[2],stretto?16:18); if(stretto) tN.style.fontSize='12.5px';
  var gCa=el('g',{'class':'ig-ad-canne'},gD), yC=oriz?yN+n4*(stretto?16:18)+(stretto?24:30):null, fC=oriz&&!stretto?24:stretto?17:19;
  /* la fila degli uomini: uno su tre resta */
  var cols, rows, N=60; if(gb[2]/gb[3]>2.2){ rows=3; cols=20; } else if(gb[2]/gb[3]>1.1){ rows=5; cols=12; } else { rows=6; cols=10; }
  var cq=el('text',{x:r1(oriz?tb[0]:pad),y:0,'class':'ig-ad-canne-q'},gCa); cq.style.fontSize=fC+'px';      // prima il carattere, poi si va a capo
  var nc=avvolgi(cq,'«Negli annali non si legge di un\'altra disfatta così, tranne Canne.»',oriz?tb[2]:W-2*pad,fC*1.1), bassoQ=oriz?0:18+12+fC*.85+(nc-1)*fC*1.1+fC+4;      // sul telefono, sotto le figure: nota, citazione, fonte
  var cel=Math.min(gb[2]/cols,(gb[3]-bassoQ)/rows), hu3=cel*.8, gx=gb[0]+(gb[2]-cols*cel)/2, gy=gb[1]+(oriz?(gb[3]-rows*cel)/2:0), uomini=[];
  for(i=0;i<rows;i++) for(j=0;j<cols;j++){ var om2=el('g',{'class':'ig-ad-u2'},gD), fd=el('g',{'class':'su'},om2), gd=el('g',{'class':'giu'},om2); figurina(fd,'romani','fermo',1,0,hu3*.06,hu3*1.12); figurina(gd,'romani','giu',(i*3+j)%5,0,0,hu3*.95); om2.setAttribute('transform','translate('+r1(gx+(j+.5)*cel)+','+r1(gy+(i+.92)*cel)+')'); uomini.push({o:om2,j:j}); }
  var sopr=Math.round(cols/3), filo=el('line',{x1:r1(gx+sopr*cel),x2:r1(gx+sopr*cel),y1:r1(gy-4),y2:r1(gy+rows*cel+4),'class':'ig-ad-filo'},gD);
  var tF=tx(gD,gx,gy+rows*cel+18,'ig-m-schema','le figure illustrano la proporzione di Ammiano, non il numero dei soldati','start'); if(largo(tF)>gb[2]) tF.textContent='schema: proporzione, non numero'; if(largo(tF)>gb[2]) tF.textContent='schema';
  if(!oriz) yC=gy+rows*cel+18+12+fC*.85;      // la nota «schema» sta a +18: 12 punti d'aria e l'altezza delle maiuscole
  cq.setAttribute('y',r1(yC));
  tx(gCa,oriz?tb[0]:pad,yC+(nc-1)*fC*1.1+fC,'ig-m-cita-chi','Ammiano XXXI 13, 19 · praeter Cannensem pugnam');

  /* ---------- la regia ---------- */
  S.passo=function(t){
    /* A */
    cls(gA,'vis',t>=300&&t<T.b1-300);
    segui(rT,E.io(fase(t,T.a1+300,T.a1+2600))); segui(rGr,E.io(fase(t,T.a1+2600,T.a1+4400))); cls(zona,'vis',t>=T.a1+1800); cls(pDU,'vis',t>=T.a1+1800);
    segui(rR,E.io(fase(t,T.a2+200,T.a2+2600))); cls(sMA,'vis',t>=T.a2+1300); cls(pMA,'in-segno',t>=T.a2+1300); cls(pMA,'vis',t>=400);      /* sotto le spade il punto della città si spegne: copriva l'incrocio (24 novembre 2026) */ cls(pCB,'vis',t>=400); cls(pAD,'vis',t>=400); cls(pCO,'vis',t>=400);
    if(F.reg.tracia) cls(F.reg.tracia,'acceso',t>=T.a2+1800&&t<T.a3); if(F.reg.mesia_inf) cls(F.reg.mesia_inf,'acceso',t>=T.a2+800&&t<T.a3);
    segui(rV,E.io(fase(t,T.a3+300,T.a3+2600))); segui(rN,E.io(fase(t,T.a3+1200,T.a3+2600))); segui(rGz,E.io(fase(t,T.a3+2400,T.a3+4000))); cls(onda,'vis',t>=T.a4); cls(avvA,'vis',t>=T.a1+800);
    var ri=-1; REG.forEach(function(r,ii){ if(t>=r.t) ri=ii; });
    if(modo==='righe') righe.forEach(function(r,ii){ cls(r,'vis',ii<=ri); cls(r,'ora',ii===ri); });
    else if(sch){ cls(sch.g,'vis',ri>=0&&!(t>=T.a4&&!oriz&&lb[3]<120)); if(sch.ri!==ri&&ri>=0){ sch.ri=ri; scrivi(sch.a,REG[ri].a); scrivi(sch.n,REG[ri].n); sch.s.textContent=''; avvolgi(sch.s,REG[ri].s,sch.w,15); } }
    var fn=E.out(fase(t,T.a4+200,T.a4+2400)); cls(gNum,'vis',t>=T.a4); scrivi(cNum,num(Math.round(10000*fn/100)*100));
    /* B */
    cls(gB,'vis',t>=T.b1-400&&t<T.c1-300);
    VV.passo(t); cls(tCarri,'vis',t>=T.b1+5400&&t<T.b4);
    var sole=t<T.b1+5200?lerp(0,.66,E.io(fase(t,T.b1,T.b1+5200))):t<T.b6+2600?.66:lerp(.66,1,E.io(fase(t,T.b6+2600,T.b6+5600)));
    if(ora){ if(ora.sole){ fissa(ora.sole,'transform','translate('+r1(ora.x0+sole*ora.w)+','+r1(ora.y)+')'); cls(ora.sole,'notte',sole>=.97); ora.tac.forEach(function(q,ii){ cls(q,'ora',[0,.42,.66,1][ii]<=sole+.01&&(ii===3||[0,.42,.66,1][ii+1]>sole+.01)); }); }
      else scrivi(ora.solo,sole<.3?'alba':sole<.6?'verso mezzogiorno':sole<.97?'ottava ora':'notte senza luna'); }
    cls(tFuochi,'vis',t>=T.b3+900&&t<T.b4);
    cls(E1,'vis',t>=T.b2&&t<T.b4); cls(E2,'vis',t>=T.b2+2600&&t<T.b4+2400); cls(E3,'vis',t>=T.b2+1400&&t<T.b3); cls(E4,'vis',t>=T.b3+2600&&t<T.b3+5400); cls(E5,'vis',t>=T.b4+400&&t<T.b4+3000);
    cls(E6,'vis',t>=T.b4+1000&&t<T.b4+3200); cls(E7,'vis',t>=T.b4+3000&&t<T.b5+1200); cls(E8,'vis',t>=T.b5+400&&t<T.b5+2400); cls(E9,'vis',t>=T.b5+3600&&t<T.b6+1800); cls(E10,'vis',t>=T.b6+5000);
    cls(gLe,'vis',t>=T.b5+2400&&t<T.b6+1600); var ls=E.io(fase(t,T.b5+2600,T.b5+4600)), sxL=LR*lerp(.3,.2,ls), syL=LR*lerp(.36,.29,ls);
    omL.forEach(function(o){ fissa(o.o,'transform','translate('+r1(LC[0]+o.i*sxL+(o.j%2?sxL*.5:0))+','+r1(LC[1]+o.j*syL+LR*.2)+')'); });
    quote.forEach(function(q,ii){ cls(q.g,'vis',t>=q.t&&(ii===quote.length-1||t<quote[ii+1].t)); });
    /* C */
    cls(gCm,'vis',t>=T.c1-300&&t<T.d1-300); if(aff) fissa(K1.gs,'transform','translate('+r1((cw+16)/2*(1-E.io(fase(t,T.c2-700,T.c2+500))))+',0)'); cls(K1.g,'vis',t>=T.c1-300&&(aff||t<T.c2-300)); cls(K2.g,'vis',t>=T.c2-300); cls(K1.g,'pieno',t<T.c2-300); cls(K2.g,'pieno',true);
    K1.passi.forEach(function(p,ii){ cls(p,'vis',t>=T.c1+300+ii*1900); }); K2.passi.forEach(function(p,ii){ cls(p,'vis',t>=T.c2+400+ii*1900); });
    var c1=t-T.c1, c2=t-T.c2; cls(K1.im[0],'vis',true); cls(K1.im[1],'vis',c1>=2350); cls(K1.im[2],'vis',c1>=4200); cls(vT,'vis',c1>=500&&c1<3900); cls(K1.nota,'vis',c1>=4500);
    var vf=fase(t,T.c1+1950,T.c1+2380), pF=K1.P(596-(1-vf)*620,508-(1-vf)*370); fissa(fF,'transform','translate('+xy(pF)+') scale('+r1(K1.k*100)/100+')'); cls(fF,'vis',vf>0&&vf<1);
    cls(K2.im[0],'vis',true); cls(K2.im[1],'vis',c2>=1900); cls(K2.im[2],'vis',c2>=3300); cls(K2.im[3],'vis',c2>=5200); cls(wT,'vis',c2>=300&&c2<1700); cls(K2.fuoco,'vis',c2>=2700); cls(K2.nota,'vis',c2>=5500);
    if(c2>=2600&&t<T.d1){ var fu=E.out(fase(c2,2800,4300)); fiaV.forEach(function(f,ii){ var k2=ii<4?1:E.out(fase(c2,3300+ii*110,4500+ii*110)), s=f.s*fu*k2; fissa(f.g,'transform','translate('+r1(Math.sin(t/210+ii*2)*s*.6)+',0) skewX('+r1(Math.sin(t/170+ii*1.9)*7)+') scale('+(s*(1+.08*Math.sin(t/120+ii*1.7))).toFixed(2)+','+(s*(1+.2*Math.sin(t/95+ii*2.3))).toFixed(2)+')'); }); fissa(K2.vampa,'opacity',r1(fu*(.62+.14*Math.sin(t/160))*100)/100); }
    var sa=fase(c2,4300,5200); cls(gio,'vis',sa>0); var gx2=lerp(gA0[0],gA1[0],sa), gy2=lerp(gA0[1],gA1[1],sa*sa)-Math.sin(sa*Math.PI)*46*K2.k; fissa(gio,'x',r1(gx2-100*K2.k)); fissa(gio,'y',r1(gy2-165*K2.k));
    /* D */
    cls(gD,'vis',t>=T.d1-300); cls(gNomi,'vis',t>=T.d1+3400); cls(gCa,'vis',t>=T.d1+5600);
    uomini.forEach(function(u){ cls(u.o,'perso',u.j>=sopr&&t>=T.d1+900+(cols-1-u.j)*90); }); cls(filo,'vis',t>=T.d1+900+(cols-sopr)*90+300);
  };
  S.dura=T.fin;
  var bt=[T.a1,T.a2,T.a3,T.a4,T.b1,T.b2,T.b3,T.b4,T.b5,T.b6,T.c1,T.c2,T.d1];
  S.battute=ADRIANOPOLI.fasi.map(function(f,ii){ return {t:bt[ii],anno:f[0],testo:f[1]}; });
}

/* l'ora del giorno su una linea: tacche [nome, posizione 0..1]; set(f) sposta il sole (oltre .97 diventa notte) e accende la tacca giusta */
function orologio(par,x,y,w,tacche){ var g=el('g',{'class':'ig-ad-ora'},par), o={g:g};
  el('line',{x1:r1(x+6),x2:r1(x+w-6),y1:r1(y+12),y2:r1(y+12),'class':'ig-ad-ora-l'},g);
  o.t=tacche.map(function(q){ var xx=x+6+q[1]*(w-12); el('line',{x1:r1(xx),x2:r1(xx),y1:r1(y+8),y2:r1(y+16),'class':'ig-ad-ora-l'},g); return {t:tx(g,xx,y+31,'ig-ad-ora-t',q[0],q[1]===0?'start':q[1]===1?'end':'middle'),f:q[1]}; });
  o.sole=el('g',{'class':'ig-ad-sole'},g); for(var i=0;i<8;i++){ var a=i/8*Math.PI*2; el('line',{x1:r1(Math.cos(a)*9),y1:r1(Math.sin(a)*9),x2:r1(Math.cos(a)*13),y2:r1(Math.sin(a)*13)},o.sole); } el('circle',{r:6.5},o.sole);
  o.set=function(f,notte){ fissa(o.sole,'transform','translate('+r1(x+6+f*(w-12))+','+r1(y+12)+')'); cls(o.sole,'notte',!!notte);
    var k=-1; o.t.forEach(function(q,i){ if(q.f<=f+.01) k=i; }); o.t.forEach(function(q,i){ cls(q.t,'ora',i===k); }); };
  return o; }

/* ======================================================================
   12. Campi Catalaunici (451)
   Aggiunta il 23 novembre 2026. Quattro quadri: dalla Pannonia ai Campi Catalaunici sulla carta della pagina; la battaglia su un campo schematico; il recinto dei carri e il rogo di
   selle; i morti di Giordane. Fonti lette: Giordane, Getica (The Latin Library). 192: «Convenitur itaque in campos Catalaunicos, qui et Mauriaci nominantur, centum leuvas… in longum
   tenentes et septuaginta in latum»; 194-195: Sangibano, re degli Alani, promette di consegnare Orléans ad Attila, Teodorico ed Ezio fortificano la città e lo mettono «inter suos
   auxiliares medium»; 195-196: gli aruspici annunciano «Hunnis infausta», ma che «summus hostium ductor de parte adversa occumberet», e Attila attacca «circa nonam diei horam… ut, si
   secus cederet, nox imminens subveniret»; 197: «Erat autem positio loci declivi tumore in editum collis excrescens»; «Dextrum itaque cornum cum Vesegothis Theoderidus tenebat,
   sinistrum Aetius cum Romanis, conlocantes in medio Sanguibanum… ut eum, de cuius animo minus praesumebant, fidelium turba concluderent»; 198-200: «in medio Attila cum suis
   fortissimis», alle ali gli Ostrogoti di Valamiro, Teodemiro e Videmiro e i Gepidi di Ardarico, su cui Attila contava «contra parentes Vesegothas» (quale ala tenessero non è detto);
   201: Attila manda i suoi a prendere la cima, «sed a Thorismundo et Aetio praevenitur»; 208: «si senioribus credere fas est» il ruscello del campo divenne un torrente di sangue;
   209: Teodorico «equo depulsus pedibusque suorum conculcatus», o, per altri, «interfectum telo Andagis»; 210: i Visigoti «dividentes se ab Alanis» quasi uccidono Attila, che si chiude
   «intra septa castrorum, quam plaustris vallatum habebat»; 211-212: Torismondo «ad hostium carpenta ignarus incurrit», ferito alla testa; Ezio «relicuum noctis scutorum defensione
   transegit»; Attila chiuso «velut leo venabulis praessus speluncae aditus obambulans», con le trombe; 213: Goti e Romani decidono «eum obsidione fatigari», e i suoi arcieri «intra
   septa castrorum locatis» tengono lontani i nemici; «Fertur autem… equinis sellis construxisse pyram seseque, si adversarii inrumperent, flammis inicere voluisse»; 214-216: il corpo
   di Teodorico ritrovato «inter densissima cadavera» e portato via «cantibus»; Ezio consiglia a Torismondo di tornare, «metuens, ne Hunnis funditus interemptis a Gothis Romanum
   praemeretur imperium»; 217: «ab utrisque partibus clxv milia caesa referuntur, exceptis quindecim milibus Gepidarum et Francorum». Gregorio di Tours II 7 (letto): Orléans liberata
   da «Aetius et Theudor Gothorum rex ac Thorismodus», Attila «Mauriacum campum adiens»; Metz bruciata la vigilia di Pasqua e la partenza dalla Pannonia «ut quidam ferunt» vengono dai
   passi della tappa (PASSI_CARTA[451] in js/dati.js), come la voce di Prospero («stragi incalcolabili», «chiude l'opera nel 455») e la data di Giordane (verso il 551).
   Schemi, detti nel disegno: il luogo del campo, le linee della marcia, l'orientamento dello schieramento, le ali di Ostrogoti e Gepidi, distanze e numeri dei reparti, la forma del
   recinto e del rogo. */
var CATALAUNICI={ titolo:"Campi Catalaunici", sotto:"451: la battaglia tra gli eserciti di Ezio e Teodorico e quelli di Attila, secondo Giordane",
  fasi:[["451","In primavera gli Unni di Attila lasciano la Pannonia e passano il Reno: le fonti non precisano dove. Alla vigilia di Pasqua Metz viene incendiata."],
    ["451","Attila assedia Orléans. Ezio e Teodorico, re dei Visigoti, accorrono e liberano la città. All'interno si trovano gli Alani di Sangibano: secondo Giordane, volevano consegnare la città ad Attila."],
    ["451","Attila si ritira verso est. Gli eserciti si incontrano nei Campi Catalaunici, «detti anche Mauriaci». Il luogo esatto della battaglia non è noto."],
    ["Giordane","Secondo Giordane, prima della battaglia gli indovini di Attila predicono una sconfitta per gli Unni, ma anche la morte del comandante nemico. Attila attacca verso la nona ora del giorno, contando sul buio imminente in caso di sconfitta."],
    ["Lo schieramento","Sull'ala destra si schiera Teodorico con i Visigoti, su quella sinistra Ezio con i Romani. Al centro si trovano Sangibano e gli Alani, circondati dagli alleati perché non ci si fida di lui."],
    ["Lo schieramento","Sul fronte opposto, Attila occupa il centro con i suoi guerrieri unni più forti. Ai lati si schierano i popoli sottomessi: gli Ostrogoti di Valamiro, Teodemiro e Videmiro e i Gepidi del re Ardarico."],
    ["La collina","Il terreno sale verso una collina. Attila manda i suoi uomini a occuparne la cima, ma Torismondo, figlio di Teodorico, ed Ezio arrivano prima e respingono gli Unni dall'alto."],
    ["Teodorico","Mentre incita i suoi soldati, il re Teodorico cade da cavallo e muore calpestato. Secondo un'altra versione, viene ucciso da una lancia di Andagis, un Ostrogoto. Giordane riferisce anche un racconto dei vecchi, secondo cui il ruscello del campo si gonfiò di sangue."],
    ["La notte","I Visigoti si staccano dagli Alani e caricano gli Unni. Quasi uccidono Attila, che si chiude nel recinto dei suoi carri. Nel buio Torismondo finisce fra i carri nemici ed è ferito; Ezio passa la notte al riparo degli scudi."],
    ["Il giorno dopo","Attila resta al riparo nel cerchio dei carri, fra squilli di tromba, «come un leone» stretto dalle lance. Goti e Romani decidono di costringerlo alla resa con la fame; gli arcieri di Attila tengono lontano chi si avvicina."],
    ["Si racconta","Si racconta che Attila preparò un rogo di selle di cavallo per gettarsi tra le fiamme se i nemici fossero entrati nel campo: non voleva essere preso vivo. Il rogo resta spento: Goti e Romani decidono di logorare il nemico con l'assedio."],
    ["Torismondo","I Visigoti trovano il corpo del re fra i cadaveri e lo portano via intonando canti. Ezio consiglia a Torismondo di tornare a Tolosa per assicurarsi il trono: secondo Giordane, teme che i Goti, una volta distrutti gli Unni, possano diventare un pericolo per l'impero."],
    ["Come si salva Attila","Partiti i Visigoti, l'assedio si scioglie. Attila teme un tranello e resta ancora chiuso nel campo. Poi il lungo silenzio lo convince che i nemici non ci sono più, e riprende coraggio. L'anno dopo sarà in Italia, sotto Aquileia."],
    ["I morti","Giordane scrive di 165.000 morti, oltre a 15.000 Franchi e Gepidi uccisi la notte precedente. Queste cifre, riportate un secolo dopo la battaglia, non sono attendibili come bilancio delle perdite. Prospero, che scriveva in quegli anni, parla solo di «stragi incalcolabili»."]],
  fonte:"Giordane, Storia dei Goti 192-217, nel latino (The Latin Library); Gregorio di Tours, Storie II 7; Prospero d'Aquitania, Cronaca, anno 451, citato nella tappa. Giordane scrive verso il 551, un secolo dopo; Prospero chiude la sua cronaca nel 455. Il luogo della battaglia non è noto: la carta indica la posizione tradizionalmente attribuita allo scontro, e le linee della marcia sono uno schema. Lo schieramento segue Giordane; l'orientamento del campo, le distanze e i reparti sono disegnati a schema, e su quale ala stessero Ostrogoti e Gepidi Giordane non è esplicito. Il ruscello di sangue è un racconto «dei vecchi», il rogo di selle un «si racconta»; la salvezza di Attila è in Giordane 218-219; la forma del campo, i carri e i colori delle parti sono uno schema; i 165.000 morti sono la cifra di Giordane, non un bilancio attendibile." };
function disegnaCatalaunici(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.citta) return;
  var oriz=W/H>=1.15, stretto=oriz&&W<700, pad=oriz?20:12, defs=el('defs',null,svg), i, j;
  var T={a1:1400,a2:7000,a3:12600,b1:19000,b2:24400,b3:29400,b4:34600,b5:40400,b6:46400,c1:53400,c2:59000,c3:64600,c4:71600,d1:78600}; T.fin=T.d1+9500;
  var CO={roma:'#C22F24',romani:'#C22F24',visigoti:'#1F62A3',alani:'#2F7A4A',unni:'#6A2F8A',ostrogoti:'#E08316',gepidi:'#8C8676'}, TAV={romani:'romani',visigoti:'goti',alani:'verdi',unni:'viola',ostrogoti:'arancio',gepidi:'bianchi'};
  grad(defs,'ig-ca-suolo',[[0,'#EEE6C9'],[1,'#DCCFA5']]); grad(defs,'ig-ca-colle',[[0,'#CDBB86',.95],[1,'#CDBB86',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-ca-cielo',[[0,'#0B1020'],[.6,'#1C2540'],[1,'#3A3550']]); grad(defs,'ig-ca-terra',[[0,'#1B1712'],[1,'#0C0A08']]);
  grad(defs,'ig-ca-brace',[[0,'#FFB45A',.75],[.5,'#E06A1E',.3],[1,'#E06A1E',0]],{cx:'50%',cy:'50%',r:'50%'});

  /* ---------- A. dalla Pannonia ai Campi Catalaunici ---------- */
  var gA=el('g',{'class':'ig-atto'},svg), V=[282,150,196,168], mb;
  if(oriz){ var mh=H-2*pad, mw=mh*V[2]/V[3]; if(mw>W*(stretto?.6:.58)){ mw=W*(stretto?.6:.58); mh=mw*V[3]/V[2]; } mb=[W-pad-mw,(H-mh)/2,mw,mh]; }
  else { var mw2=W-2*pad, mh2=Math.min(mw2*V[3]/V[2],H*.66); mw2=mh2*V[2]/V[3]; mb=[(W-mw2)/2,pad,mw2,mh2]; }
  var F=finestra(gA,defs,'ig-ca-clipA',V,mb,{stati:statiDi(451),pieno:tuttoPalco(oriz,W,H)}), sA=staccaCarta(F,gA).sopra, MP=F.M, Cq=F.C;
  var TB=Cq('tibisco'), MZ=Cq('magonza'), ME=Cq('metz'), OR=Cq('orleans'), AR=Cq('arles'), TO=Cq('tolosa'), CC=Cq('catalaunici'); if(!TB||!MZ||!ME||!OR||!AR||!TO||!CC) return;
  var reno=el('g',{'class':'ig-f'},sA); el('ellipse',{cx:r1(MZ[0]),cy:r1(MZ[1]),rx:r1(9*F.k),ry:r1(6*F.k),'class':'ig-ad-zona'},reno); if(F.k>=2) nelRiquadro(tx(reno,MZ[0]-6*F.k,MZ[1]+6*F.k+14,'ig-ad-zona-t','il Reno: dove, non è detto','start'),mb);      // verso destra: centrata copriva «Metz» (7 dicembre 2026)
  var r1a=rotta(sA,defs,[MP([480,196]),MP([452,184]),MP([420,178])],{c:CO.unni,schema:true,nome:'dalla Pannonia',dove:.3,dy:-10});
  var r1b=rotta(sA,defs,[MP([416,176]),MP([402,183]),MP([388,192])],{c:CO.unni});
  var sME=segnoCarta(sA,'fuoco',ME,.9);
  var r2a=rotta(sA,defs,[MP([385,194]),MP([355,198]),MP([324,211])],{c:CO.unni,nome:'Attila',dove:.45,dy:-9});
  var r2e=rotta(sA,defs,[MP([352,305]),MP([340,262]),MP([325,216])],{c:CO.roma,nome:'Ezio',dove:.55,dx:8,an:'start'});
  var r2t=rotta(sA,defs,[MP([303,302]),MP([308,260]),MP([320,216])],{c:CO.visigoti,nome:'Teodorico',dove:.3,dx:7,an:'start'});
  var sOR=segnoCarta(sA,'assedio',OR,.9);
  var r3=rotta(sA,defs,[MP([324,213]),MP([348,214]),MP([372,200]),MP([360,201])],{c:CO.unni,nome:F.k>=2?'si ritira':null,dove:.22,dy:15});
  var zonaC=el('g',{'class':'ig-f'},sA); el('ellipse',{cx:r1(CC[0]),cy:r1(CC[1]),rx:r1(17*F.k),ry:r1(9*F.k),'class':'ig-ca-zona'},zonaC);
  var dZ=F.k>=2?24:0, tZ1=tx(zonaC,CC[0]+6,CC[1]+9*F.k+16+dZ,'ig-ca-zona-n','Campi Catalaunici','middle'), tZ2=tx(zonaC,CC[0]+6,CC[1]+9*F.k+38+dZ,'ig-ad-zona-t','il luogo esatto non è noto','middle');      // più sotto quando c'è «si ritira», e la seconda riga più staccata (7 dicembre 2026)
  var sCC=segnoCarta(sA,'scontro',CC,.85);
  var pME=luogo(sA,ME,'Metz',9,4,'start'), pOR=luogo(sA,OR,'Orléans',-8,-7,'end'), pAR=luogo(sA,AR,'Arles',8,4,'start','tenue'), pTO=luogo(sA,TO,'Tolosa',F.k>=2?-8:7,F.k>=2?4:-6,F.k>=2?'end':'start','tenue'), pMZ=luogo(sA,MZ,'Magonza',8,-6,'start','tenue');
  var avvA=el('text',{x:r1(mb[0]+10),y:r1(mb[1]+18),'class':'ig-m-avverte su-carta'},gA); avvA.textContent='linee indicative: percorsi ignoti'; if(largo(avvA)>mb[2]-20||F.k<2) avvA.textContent='le linee sono uno schema';
  var lb=oriz?[pad+4,pad,mb[0]-pad-30,H-2*pad]:[pad,mb[1]+mb[3]+14,W-2*pad,H-(mb[1]+mb[3]+14)-4];
  var REG=[{n:'Metz',s:'incendiata alla vigilia di Pasqua',f:'passi della tappa',t:T.a1+2600,ic:'fuoco'},{n:'Orléans',s:'assediata, poi liberata da Ezio e Teodorico',f:'Gregorio di Tours II 7; Giordane 194-195',t:T.a2+1800,ic:'assedio'},
    {n:'Campi Catalaunici',s:'«detti anche Mauriaci»: dove, non si sa',f:'Giordane 192; Gregorio II 7',t:T.a3+2200,ic:'scontro'}];
  var gR=el('g',null,gA), righe=[], modo=lb[2]>=300&&lb[3]>=280?'righe':'scheda', sch=null, gChi=null;
  if(modo==='righe'){
    var y0=lb[1]+Math.max(0,(lb[3]-330)/2);
    tx(gR,lb[0],y0+12,'ig-m-testata','DALLA PANNONIA ALLA GALLIA'); tx(gR,lb[0],y0+31,'ig-m-sotto','tre luoghi, tre fonti');
    REG.forEach(function(r,ii){ var y=y0+52+ii*64, g=el('g',{'class':'ig-ad-riga'},el('g',{transform:'translate(0,'+r1(y)+')'},gR));
      segnoCarta(g,r.ic,[lb[0]+13,26],.85).setAttribute('class','ig-sg vis '+r.ic); tx(g,lb[0]+36,16,'ig-ad-rn',r.n); var s=el('text',{x:r1(lb[0]+36),y:34,'class':'ig-ad-rs'},g); var ns=avvolgi(s,r.s,lb[2]-38,16);
      tx(g,lb[0]+36,34+ns*16+1,'ig-m-cita-chi',r.f); el('line',{x1:r1(lb[0]),x2:r1(lb[0]+lb[2]),y1:58,y2:58,'class':'ig-m-filo'},g); righe.push(g); });
    gChi=el('g',{'class':'ig-ad-num'},el('g',{transform:'translate(0,'+r1(y0+52+3*64+14)+')'},gR));
    tx(gChi,lb[0],10,'ig-m-testata','CHI LO RACCONTA'); var ax0=lb[0]+6, ax1=lb[0]+lb[2]-6, X=function(a){ return ax0+(a-451)/(551-451)*(ax1-ax0); };
    el('line',{x1:r1(ax0),x2:r1(ax1),y1:34,y2:34,'class':'ig-ad-ora-l'},gChi);
    [[451,'451','',-6,22,'start'],[455,'Prospero','entro il 455',-4,58,'start'],[551,'Giordane','verso il 551',6,22,'end']].forEach(function(q,ii){ var x=X(q[0]); el('circle',{cx:r1(x),cy:34,r:ii?5:6.5,'class':ii?'ig-ca-chi-p':'ig-ca-chi-b'},gChi);
      tx(gChi,x+q[3],q[4],'ig-ca-chi-n',q[1],q[5]); if(q[2]) tx(gChi,x+q[3],ii===1?q[4]+15:q[4]+36,'ig-ca-chi-t',q[2],q[5]); });
  } else {
    sch={g:el('g',{'class':'ig-ad-scheda'},gR)}; var sx=lb[0], sy=lb[1]+(oriz?8:2);
    sch.n=tx(sch.g,sx,sy+18,'ig-ad-rn',''); sch.s=el('text',{x:r1(sx),y:r1(sy+40),'class':'ig-ad-rs'},sch.g); sch.f=tx(sch.g,sx,sy+40,'ig-m-cita-chi','');
  }

  /* ---------- B. la battaglia (schema) ---------- */
  var gB=el('g',{'class':'ig-atto'},svg), FW=100, FH=62, fb, sb=null;
  var larg=campoLargo(oriz&&!stretto,W,H,FW,FH), sq=null; if(larg){ fb=larg.fb; sb=larg.sb; sq=larg.sq; }
  else if(oriz&&!stretto){ var fh=H-2*pad, fw=fh*FW/FH; if(fw>W*.64){ fw=W*.64; fh=fw*FH/FW; } fb=[pad,(H-fh)/2,fw,fh]; sb=[pad+fw+28,pad+4,W-(pad+fw+28)-pad,H-2*pad-4]; }
  else if(stretto){ var fw2=Math.min(W-2*pad,(H-2*pad)*FW/FH); fb=[(W-fw2)/2,(H-fw2*FH/FW)/2,fw2,fw2*FH/FW]; }
  else { var fw3=W-2*pad; fb=[pad,pad,fw3,fw3*FH/FW]; sb=[pad,fb[1]+fb[3]+14,W-2*pad,H-(fb[1]+fb[3]+14)-6]; }
  var ku=fb[2]/FW; function Fp(x,y){ return [fb[0]+x*ku, fb[1]+y*ku]; }
  var cpB=el('clipPath',{id:'ig-ca-clipB'},defs); el('rect',{x:r1(fb[0]),y:r1(fb[1]),width:r1(fb[2]),height:r1(fb[3]),rx:12},cpB);
  var campo=el('g',{'clip-path':'url(#ig-ca-clipB)'},gB);
  function Fc(x,y){ return [x*ku,y*ku]; }
  var hS=clamp(ku*3.5,13,34), CR=[88.5,31], RCr=8.2;
  var VV=campoVivo(S,svg,gB,fb,{alto:hS,parti:['romani','goti','verdi','viola','arancio','bianchi'],finche:[T.b1-900,T.c1+700],
    terra:{seme:451,a:'#D9D6A2',b:'#AFB273',s:.8,colli:[[50,9,25,7.5,6.2],[44,11,12,5,1.6],[57,10,13,5,1.8]].map(function(q){ var u=Fc(q[0],q[1]); return [u[0],u[1],q[2]*ku,q[3]*ku,q[4]*ku]; })},
    dipingi:function(x,C){ var R=caso(17), P=[[2,58],[18,54],[34,56.5],[50,53.5],[66,56],[82,52.5],[99,55]].map(function(p){ return Fc(p[0],p[1]); }); x.lineCap='round'; [['rgba(240,236,205,.75)',2.1],['#7FA9B8',1.25],['#A9CBD3',.45]].forEach(function(q){ x.strokeStyle=q[0]; x.lineWidth=q[1]*ku; x.stroke(new Path2D(curvaPezzi(P).join(' '))); });
      [[4,6],[9,10],[14,5],[86,6],[92,10],[96,5],[5,47],[11,51],[93,47],[97,43],[88,59],[30,60],[60,60],[73,59],[8,59],[33,4],[70,5]].forEach(function(q,k){ var p=Fc(q[0]+R()*2,q[1]+R()*1.5); C.ombra(x,p[0],p[1],hS*.5,hS*.17); C.cosa(x,k%5===4?11:8+k%3,p[0],p[1],hS*.42); });
      for(var k=0;k<20;k++){ var p2=Fc(R()*100,R()*62); if(p2[1]>13*ku&&p2[1]<52*ku) continue; C.cosa(x,12+k%2,p2[0],p2[1],hS*.34); } },
    sopra:function(x,t){ var n=E.io(fase(t,T.b6+1800,T.b6+4400))*(1-.75*E.io(fase(t,T.b6+5400,T.b6+6900))); if(n>0){ x.fillStyle='rgba(16,24,52,'+(n*.58).toFixed(3)+')'; x.fillRect(0,0,fb[2],fb[3]); } }});
  /* la collina: «declivi tumore in editum collis excrescens» */
  var HC=Fp(50,10), tCol=tx(campo,HC[0],HC[1]+2*ku,'ig-ad-et ig-ad-tag','la collina','middle');
  /* il ruscello del campo */
  var RU=[[2,58],[18,54],[34,56.5],[50,53.5],[66,56],[82,52.5],[99,55]].map(function(p){ return Fp(p[0],p[1]); }), ruD=curvaPezzi(RU).join(' ');
  var rivo=el('path',{d:ruD,'class':'ig-ca-rivo solo','stroke-width':r1(Math.max(2,.6*ku))},campo);
  var tRivo=tx(campo,Fp(50,50.5)[0],Fp(50,50.5)[1],'ig-ad-et ig-ad-tag scuro','«se si deve credere ai vecchi»: un torrente di sangue','middle'); if(largo(tRivo)>fb[2]-20) tRivo.textContent='il ruscello di sangue, «secondo i vecchi»';
  /* il recinto dei carri di Attila */
  var nC=Math.round(2*Math.PI*RCr*ku/(hS*1.3)); for(i=0;i<nC;i++){ var a2=i/nC*Math.PI*2, q2=Fc(CR[0]+Math.cos(a2)*RCr,CR[1]+Math.sin(a2)*RCr*.86), gr=((a2*180/Math.PI+90)%180+180)%180; VV.oggetto({x:q2[0],y:q2[1]+hS*.2,cella:Math.round(gr/22.5)%8,dal:T.b1-400,mt:hS*.52}); }
  var tRec=tx(campo,Fp(CR[0]-1,CR[1]-RCr-2.2)[0],Fp(CR[0]-1,CR[1]-RCr-2.2)[1],'ig-ad-et ig-ad-tag','i carri di Attila','middle');
  /* i reparti: colore di parte, quante file quante ne stanno (statuine di campoVivo) */
  function reparto(nome,x0,y0,prof,larg,o){ return VV.schiera(Object.assign({p:TAV[nome],t:'f',n:[Math.max(2,Math.round(prof*ku/(.62*hS))),Math.max(2,Math.round(larg*ku/(.56*hS)))],seme:x0*7+y0,al:T.c1+600},o)); }
  function linea(nome,x,y,prof,larg,lato){ var dal=(lato<0?T.b2:T.b3), av=lato<0?22:-21; reparto(nome,x,y,prof,larg,{guarda:lato<0?0:180,assetto:lato<0?0:180,dal:dal,
    dove:function(t){ var e=E.out(fase(t,dal,dal+1600)), a=E.io(fase(t,T.b5+(lato<0?0:200),T.b5+2400)), v6=E.io(fase(t,T.b6,T.b6+2600)), r6=E.io(fase(t,T.b6+500,T.b6+3400)), X=x+lato*(1-e)*14+a*av, Y=y;
      if(nome==='visigoti'){ X+=v6*15; Y-=v6*5; } if(nome==='unni'){ X=lerp(X,CR[0],r6); Y=lerp(Y,CR[1],r6); } else if(lato>0){ X+=r6*(nome==='ostrogoti'?13:7); Y+=r6*(nome==='ostrogoti'?3:-2); } return Fc(X,Y); },
    stretta:nome==='unni'?function(t){ return 1-.3*E.io(fase(t,T.b6+500,T.b6+3400)); }:null, lotta:function(t){ return t>T.b5+2000&&t<T.b6+3000; }, morti:{q:nome==='unni'?.26:.2,t0:T.b5+2300,t1:T.b6+2600} }); }
  linea('romani',21,19.5,7.4,12,-1); linea('alani',22.5,31.6,7.4,8,-1); linea('visigoti',21,43.4,9.6,12.4,-1); linea('gepidi',76,19.5,7.4,12,1); linea('unni',74.5,31.6,7.4,8,1); linea('ostrogoti',76,43.4,9.6,12.4,1);
  /* la corsa alla collina (201): Unni a cavallo da una parte, Torismondo ed Ezio dall'altra */
  function corsa(nome,K,n,seme){ VV.schiera({p:TAV[nome],t:'c',n:n,passo:[1.5,.62],seme:seme,dal:K[0][0],al:K[K.length-1][0]+400,dove:function(t){ var q=pista(K,t); return Fc(q[0],q[1]); }}); }
  corsa('unni',[[T.b4+200,70,26],[T.b4+2500,57.5,17],[T.b4+2900,57.5,17],[T.b4+4600,71,27]],[2,3],61);
  corsa('visigoti',[[T.b4,27,38],[T.b4+1900,45.5,18.6],[T.b4+2900,48.6,17.8],[T.b5,47.6,17.8],[T.b5+1600,42,30]],[2,2],62); corsa('romani',[[T.b4+100,25,24],[T.b4+1900,42,13.6],[T.b4+2900,45.6,13],[T.b5,45,13],[T.b5+1600,42,18]],[2,2],63);
  /* nella notte Torismondo finisce fra i carri (211), Ezio vaga e poi ripara fra gli scudi (212) */
  corsa('visigoti',[[T.b6+2200,55,38],[T.b6+4400,78.6,37],[T.b6+5400,78.6,37],[T.b6+6800,66,43]],[1,3],64); corsa('romani',[[T.b6+2200,54,22],[T.b6+3600,62,25],[T.b6+4800,46,24],[T.b6+6800,45,22]],[1,3],65);
  var recAl=el('rect',{x:r1(Fp(17,0)[0]),y:r1(Fp(0,26.4)[1]),width:r1(11.4*ku),height:r1(9.4*ku),rx:r1(1*ku),'class':'ig-ca-chiuso'},campo);
  /* i nomi: Alani e Unni accanto ai loro blocchi, verso il centro (fra le file non c'è posto); il testo in una tinta più scura del colore del blocco, per leggerlo sul campo chiaro */
  var CO_T={romani:'#A32A20',alani:'#26683D',visigoti:'#1F5790',unni:'#5E2A7C',ostrogoti:'#B35F06',gepidi:'#5A554A'};
  var NOMI=[['romani','Ezio e i Romani',28,20,'start'],['alani','Alani di Sangibano',30.4,32.6,'start'],['visigoti','Visigoti di Teodorico',22,54,'middle'],['gepidi','Gepidi di Ardarico',69,20,'end'],['unni','Attila e gli Unni',67.4,32.6,'end'],['ostrogoti','Ostrogoti',76,54,'middle']], etG={};
  NOMI.forEach(function(n){ var q=Fp(n[2],n[3]); etG[n[0]]=tx(campo,q[0],q[1],'ig-ca-et ig-ad-tag',n[1],n[4]); etG[n[0]].style.fill=CO_T[n[0]]; });
  if(largo(etG.alani)+largo(etG.unni)>(67.4-30.4)*ku-10){ scrivi(etG.alani,'Alani'); scrivi(etG.unni,'Unni'); scrivi(etG.gepidi,'Gepidi'); }      // sul telefono i nomi corti (Sangibano resta nella citazione)
  [tCol,tRivo,tRec].concat(NOMI.map(function(n){ return etG[n[0]]; })).forEach(function(t){ nelRiquadro(t,fb); });
  function capo(c,nome,an,dy){ var g=el('g',{'class':'ig-ca-capo'},campo); g.style.setProperty('--c',c); el('circle',{r:r1(Math.max(4,1.25*ku))},g); var t=tx(g,an==='end'?-9:9,dy==null?4:dy,'ig-ca-capo-t',nome,an||'start'); return {g:g,t:t}; }
  var kAt=capo(CO.unni,'Attila','start'), kTe=capo(CO.visigoti,'Teodorico','end'), kTo=capo(CO.visigoti,'Torismondo','end',4), kEz=capo(CO.roma,'Ezio','end',4);
  var croce=el('g',{'class':'ig-ca-croce'},campo); var rcr=Math.max(7,1.7*ku); el('circle',{r:r1(rcr),'class':'ig-ca-croce-f'},croce); el('path',{d:'M0 '+r1(-rcr*.66)+' V'+r1(rcr*.66)+' M'+r1(-rcr*.42)+' '+r1(-rcr*.2)+' H'+r1(rcr*.42),'class':'ig-ca-croce-l'},croce); tx(croce,-rcr-5,4,'ig-ca-capo-t viola','Teodorico muore','end');
  var mischia=[[49.5,17],[49.5,31.5],[49.5,43]].map(function(p){ return segnoCarta(campo,'scontro',Fp(p[0],p[1]),Math.max(.6,ku*.11)); });
  /* le frecce dei movimenti, una alla volta: colore della parte, alone chiaro (le linee sono uno schema, come tutto il campo) */
  var NAS=[[CO.unni,[[70,26],[64,21],[58,17.6]],T.b4+200,T.b4+2800],[CO.visigoti,[[27,38],[37,28],[45,19]],T.b4+200,T.b4+2800],[CO.roma,[[25,24],[34,18],[42,13.8]],T.b4+200,T.b4+2800],
    [CO.roma,[[26,19.5],[34,19.5],[43,20]],T.b5,T.b5+2300],[CO.visigoti,[[27,43.4],[35,41],[44,38.5]],T.b5,T.b5+2300],[CO.unni,[[70,31.6],[63,31.4],[57,31.2]],T.b5+200,T.b5+2400],[CO.ostrogoti,[[72,43],[65,41],[58,38]],T.b5+200,T.b5+2400],
    [CO.unni,[[74,31],[81,31.8],[87,31]],T.b6+300,T.b6+3200],[CO.visigoti,[[40,41],[49,38],[58,35]],T.b6+300,T.b6+3200]].map(function(q){ return {v:nastroVivo(campo,q[1].map(function(z){ return Fp(z[0],z[1]); }),q[0],Math.max(6,1.5*ku)),t0:q[2],t1:q[3]}; });
  /* le due parti, scritte in alto ai due lati */
  function parte(x,an,s,col){ var g=el('g',{'class':'ig-ca-parte'},gB), t=tx(g,0,0,'ig-ca-parte-t',s,'middle'), w=largo(t)+22; g.insertBefore(el('rect',{x:r1(-w/2),y:-16,width:r1(w),height:23,rx:11.5,fill:col},g),t); g.setAttribute('transform','translate('+r1(an<0?x+w/2:x-w/2)+','+r1(fb[1]+24)+')'); return g; }
  var pEzio=parte(fb[0]+(sb?9:130),-1,'con Ezio','#A32A20'), pAtt=parte(fb[0]+fb[2]-9,1,'con Attila','#5E2A7C');
  el('rect',{x:r1(fb[0]),y:r1(fb[1]),width:r1(fb[2]),height:r1(fb[3]),rx:12,'class':'ig-m-cornice'},gB);
  var tSch=tx(gB,fb[0]+fb[2]-10,fb[1]+fb[3]-9,'ig-m-schema','schema: orientamento e distanze non sono nelle fonti','end'); if(largo(tSch)>fb[2]-20) tSch.textContent='schema';
  var gP=el('g',null,gB), ora=null, quote=[];
  if(sb){
    var dD=tx(gP,sb[0],sb[1]+(oriz?24:20),'ig-m-data','451 · CAMPI CATALAUNICI'); dD.style.fontSize=(oriz?24:19)+'px'; while(largo(dD)>sb[2]&&parseFloat(dD.style.fontSize)>13) dD.style.fontSize=(parseFloat(dD.style.fontSize)-1)+'px';
    var oy=sb[1]+(sq?34:oriz?42:32); ora=orologio(gP,sb[0],oy,sb[2],[['nona ora',0],['notte',.5],['il giorno dopo',1]]);
    var legY=oy+(sq?56:oriz?64:56), LEG=[['con Ezio','#A32A20',[['romani','Romani'],['visigoti','Visigoti'],['alani','Alani']]],['con Attila','#5E2A7C',[['unni','Unni'],['ostrogoti','Ostrogoti'],['gepidi','Gepidi']]]], lh=sq?29:33;
    LEG.forEach(function(L2,ii){ var y=legY+ii*lh, x=sb[0], wt=Math.min(74,sb[2]*.22), t0=tx(gP,x,y,'ig-ca-leg-p',L2[0]); t0.style.fill=L2[1]; L2[2].forEach(function(q,k){ var xx=x+wt+k*(sb[2]-wt)/3; figurina(gP,TAV[q[0]],'fermo',1,xx+8,y+7,31); var t1=tx(gP,xx+19,y,'ig-m-leg-t',q[1]); t1.style.fill=CO_T[q[0]]; t1.style.fontWeight=700; if(largo(t1)>(sb[2]-wt)/3-20) t1.style.fontSize='11.5px'; }); });
    var qx=sq?sq[0]:sb[0], qw=sq?sq[2]:sb[2], qy=sq?sq[1]:legY+lh+(oriz?28:24), qh=sq?sq[3]:sb[1]+sb[3]-qy, fsq=oriz?(qw>=320?21:17):15.5;
    [["«verso la nona ora del giorno»","Giordane 196",T.b1+800],["«perché lo chiudesse in mezzo gente fidata»","Giordane 197: Sangibano e gli Alani",T.b2+1600],["«Attila al centro, con i più forti dei suoi»","Giordane 198",T.b3+600],
     ["«saliti per primi, respinsero facilmente gli Unni che arrivavano»","Giordane 201",T.b4+2400],["«se si deve credere ai vecchi», il ruscello del campo divenne un torrente di sangue","Giordane 208",T.b5+2600],
     ["«si chiuse dentro il recinto del campo, che aveva cinto di carri»","Giordane 210",T.b6+1200]].forEach(function(d){
      var c=citazione(gP,qx,qy,qw,d[0],d[1],fsq); if(c._h>qh+4){ c.remove(); return; } quote.push({g:c,t:d[2]}); });
  } else {
    var box=el('g',{'class':'ig-ad-sovr'},gP), rb=el('rect',{x:r1(fb[0]+4),y:r1(fb[1]+5),height:44,rx:8,'class':'ig-m-sovr'},box), dS=tx(box,fb[0]+12,fb[1]+22,'ig-m-data','451'); dS.style.fontSize='17px';
    ora={solo:tx(box,fb[0]+12,fb[1]+40,'ig-ad-ora-t','nona ora')}; rb.setAttribute('width','118');
  }

  /* ---------- C. il giorno dopo: il campo di Attila assediato, il rogo di selle, i Visigoti che partono, il silenzio (tavole del plastico, src/plastico/recinto.js) ---------- */
  var gC=el('g',{'class':'ig-atto'},svg), tv=tuttoPalco(oriz,W,H)?[0,0,W,H]:[pad,pad,W-2*pad,H-2*pad], cpC=el('clipPath',{id:'ig-ca-clipC'},defs); el('rect',{x:r1(tv[0]),y:r1(tv[1]),width:r1(tv[2]),height:r1(tv[3]),rx:14},cpC);
  var tav=el('g',{'clip-path':'url(#ig-ca-clipC)'},gC), kC=Math.max(tv[2]/1200,tv[3]/1100), cX=tv[0]+(tv[2]-1200*kC)/2, cY=tv[1]+(tv[3]-1100*kC)*.5, IM={};
  ['assedio','rogo','assedio2','partenza','vuoto'].forEach(function(n){ IM[n]=href(el('image',{x:r1(cX),y:r1(cY),width:r1(1200*kC),height:r1(1100*kC),preserveAspectRatio:'none','class':'ig-ad-tav'},tav),'img/infografiche/attila/'+n+'.webp'); });
  function PC(x,z,y){ var q=1200/42; return [cX+(600+x*q)*kC,cY+(550+((z+1.6)*.5878-(y||0)*.809)*q)*kC]; }      // dalla scena in metri (vista larga) al palco
  grad(defs,'ig-ca-testa',[[0,'#1A120E',.82],[.6,'#1A120E',.5],[1,'#1A120E',0]]); el('rect',{x:r1(tv[0]),y:r1(tv[1]),width:r1(tv[2]),height:118,fill:'url(#ig-ca-testa)'},tav);
  /* le frecce degli arcieri: dal cerchio verso chi si avvicina («crebris ictibus arceretur accessus», 213) */
  var voloO=el('path',{fill:'none',stroke:'rgba(40,28,14,.34)','stroke-width':r1(3.2*kC+.6),'stroke-linecap':'round',d:''},tav), volo=el('path',{'class':'ig-ca-volo',d:'',fill:'none',stroke:'#F6EFD9','stroke-linecap':'round','stroke-width':r1(1.6*kC+.5)},tav), voloT=el('path',{d:'',fill:'#F6EFD9',stroke:'#4A3A24','stroke-width':.5},tav), Rv=caso(213), FV=[]; for(i=0;i<34;i++){ var av=Rv()*6.283; FV.push({a:av,r:23+Rv()*5,p:Rv(),v:1700+Rv()*700,ap:4.5+Rv()*3}); }      // 23 dicembre 2026: frecce ad arco, con l'ombra a terra e la punta (non righe)
  function tagC(x,z,y,s,an,cl){ var p=PC(x,z,y), t=tx(tav,clamp(p[0],tv[0]+10,tv[0]+tv[2]-10),p[1],'ig-ad-et ig-ad-tag'+(cl?' '+cl:''),s,an||'middle'); nelRiquadro(t,tv); return t; }
  var tg={arc:tagC(0,13.6,0,'le frecce tengono lontano chi si avvicina'),tro:tagC(0,-11,4.6,'trombe di Attila'),rom:tagC(-15.5,17.4,0,'Romani'),vis:tagC(15.5,17.4,0,'Visigoti'),att:tagC(0,.6,3.9,'Attila'),cor:tagC(5.4,15.6,4.9,'il corpo di Teodorico'),via:tagC(4,20.4,0,'i Visigoti tornano a Tolosa'),usc:tagC(0,21,0,'nessuno assedia più il campo')}; tg.rom.style.fill=CO_T.romani; tg.vis.style.fill=tg.via.style.fill=tg.cor.style.fill=CO_T.visigoti; tg.att.style.fill=CO_T.unni;
  var pRo=[cX+780*kC,cY+470*kC], tRo2=[tx(tav,cX+862*kC,cY+585*kC,'ig-ad-et ig-ad-tag','Attila','middle'),tx(tav,cX+600*kC,cY+470*kC,'ig-ad-et ig-ad-tag','selle di cavallo','middle')]; tRo2[0].style.fill=CO_T.unni;
  /* i Visigoti che se ne vanno: due colonne di statuine che escono a destra */
  var esodo=el('g',{'class':'ig-f'},tav), ES=[]; for(i=0;i<14;i++){ var ge=el('g',null,esodo), sf=el('g',null,ge), sp=el('g',null,ge), hh=46*kC*1.9; figurina(sf,'goti','passo1',0,0,0,hh); figurina(sp,'goti','passo2',0,0,0,hh); ES.push({g:ge,a:sf,b:sp,x:-5+(i%7)*2.1,z:13.6+Math.floor(i/7)*2.6+(i%2)*.4}); }
  var gQ=el('g',null,gC), qx=tv[0]+18, qw=Math.min(tv[2]-36,430), fq=Math.max(15.5,Math.min(21,qw/17));
  function scritta(y,q,chi,t){ var g=el('g',{'class':'ig-ca-scritta'},gQ), te=el('text',{x:r1(qx),y:r1(y),'class':'ig-ca-q'},g); te.style.fontSize=fq+'px'; var n=avvolgi(te,q,qw,fq*1.2); tx(g,qx,y+(n-1)*fq*1.2+fq*.95,'ig-ca-q-chi',chi); return {g:g,t:t}; }
  var SQ=[scritta(tv[1]+30,'«come un leone stretto dalle lance dei cacciatori, che si aggira davanti alla tana»','Giordane 212',T.c1+500), scritta(tv[1]+30,'«si racconta che avesse costruito un rogo di selle di cavallo»','Giordane 213 · equinis sellis construxisse pyram',T.c2+400),
    scritta(tv[1]+30,'«lo portarono via con i canti, sotto gli occhi dei nemici»','Giordane 214',T.c3+300), scritta(tv[1]+30,'«seguirono lunghi silenzi, per l\'assenza dei nemici»','Giordane 218 · longa silentia',T.c4+400)];

  /* ---------- D. i morti di Giordane ---------- */
  var gD=el('g',{'class':'ig-atto'},svg), nb, ab2;
  if(oriz&&!stretto){ nb=[pad+6,pad,Math.min(W*.46,460),H-2*pad]; ab2=[nb[0]+nb[2]+30,pad,W-(nb[0]+nb[2]+30)-pad,H-2*pad]; }
  else { nb=[pad+(stretto?6:0),pad,W-2*pad-(stretto?12:0),stretto?186:Math.min(H*.5,240)]; ab2=[pad,nb[1]+nb[3]+8,W-2*pad,H-(nb[1]+nb[3]+8)-pad]; }
  var yN=nb[1]+(oriz&&!stretto?Math.max(24,nb[3]*.16):22), fN=oriz&&!stretto?64:46;
  var tN0=tx(gD,nb[0],yN,'ig-m-testata','I MORTI, SECONDO GIORDANE'), cN=tx(gD,nb[0],yN+fN+4,'ig-ca-num','0'); cN.style.fontSize=fN+'px';
  var tN1=el('text',{x:r1(nb[0]),y:r1(yN+fN+30),'class':'ig-ad-conto-t ig-f'},gD); if(stretto) tN1.style.fontSize='15.5px'; var n1=avvolgi(tN1,'più 15.000 Franchi e Gepidi uccisi la notte prima',nb[2],stretto?17:20);
  var bollo=el('g',{'class':'ig-ca-bollo'},gD), yb=yN+fN+30+n1*(stretto?17:20)+(stretto?10:18), bt=tx(bollo,nb[0]+10,yb+17,'ig-ca-bollo-t','CIFRA DELLA FONTE · NON ATTENDIBILE');
  if(largo(bt)>nb[2]-20){ bt.textContent='CIFRA DELLA FONTE'; } var bw3=largo(bt)+20; el('rect',{x:r1(nb[0]),y:r1(yb),width:r1(bw3),height:26,rx:4,'class':'ig-ca-bollo-r'},bollo).parentNode.insertBefore(bollo.lastChild,bollo.firstChild);
  var tN2=el('text',{x:r1(nb[0]),y:r1(yb+50),'class':'ig-ad-conto-n ig-f'},gD); avvolgi(tN2,'«clxv milia caesa referuntur»: «si dice» che ne siano caduti 165.000. Giordane scrive verso il 551, un secolo dopo.',nb[2],stretto?16:18); if(stretto) tN2.style.fontSize='12.5px';
  /* la linea del tempo: chi scrive, e quando */
  var gL=el('g',{'class':'ig-ca-linea'},gD), lx0=ab2[0]+10, lx1=ab2[0]+ab2[2]-10, ly=ab2[1]+ab2[3]*(oriz&&!stretto?.56:.5), XL=function(a){ return lx0+(a-445)/(560-445)*(lx1-lx0); };
  el('line',{x1:r1(lx0),x2:r1(lx1),y1:r1(ly),y2:r1(ly),'class':'ig-ca-asse'},gL); [450,500,550].forEach(function(a){ el('line',{x1:r1(XL(a)),x2:r1(XL(a)),y1:r1(ly-4),y2:r1(ly+4),'class':'ig-ca-asse'},gL); tx(gL,XL(a),ly+20,'ig-asse',String(a),'middle'); });
  var arcoT=el('path',{d:'M'+r1(XL(455))+' '+r1(ly-8)+' Q'+r1((XL(455)+XL(551))/2)+' '+r1(ly-ab2[3]*.22)+' '+r1(XL(551))+' '+r1(ly-8),'class':'ig-ca-arco'},gL); scopri(arcoT);
  var tSec=tx(gL,(XL(455)+XL(551))/2,ly+44,'ig-ca-sec','un secolo','middle');
  function evento(a,nome,sotto,cl,su){ var g=el('g',{'class':'ig-ca-ev '+cl},gL), x=XL(a); el('circle',{cx:r1(x),cy:r1(ly),r:cl==='batt'?8:6},g);
    var an=a>520?'end':a<460?'start':'middle', xt=x+(an==='start'?-8:an==='end'?8:0), t2=el('text',{x:r1(xt),y:0,'class':'ig-ca-ev-t','text-anchor':an},g), n=avvolgi(t2,sotto,Math.min(220,ab2[2]*.62),15);
    var cima=ly-8-(ab2[3]*.22-8)/2, y1=su?Math.min(ly-22-(n-1)*15-20,cima-10-18-(n-1)*15):ly+42; t2.setAttribute('y',r1(y1+18)); [].forEach.call(t2.childNodes,function(c){ c.setAttribute('x',r1(xt)); }); tx(g,xt,y1,'ig-ca-ev-n',nome,an); return g; }      // Prospero sopra l'arco del secolo: prima l'arco tagliava «in quegli anni: nessun numero» (25 novembre 2026)
  var eB=evento(451,'451','la battaglia','batt',false), eP=evento(455,'Prospero','in quegli anni: nessun numero','pros',true), eG=evento(551,'Giordane','un secolo dopo: 165.000','gior',false);

  /* ---------- la regia ---------- */
  S.passo=function(t){
    NAS.forEach(function(n){ var f=t>=n.t0&&t<n.t1+600?E.io(fase(t,n.t0,n.t0+1500)):0; n.v.a(f); });
    /* A */
    cls(gA,'vis',t>=300&&t<T.b1-300);
    segui(r1a,E.io(fase(t,T.a1+200,T.a1+2000))); cls(reno,'vis',t>=T.a1+1600); segui(r1b,E.io(fase(t,T.a1+2000,T.a1+2700))); cls(sME,'vis',t>=T.a1+2700);
    segui(r2a,E.io(fase(t,T.a2,T.a2+1700))); segui(r2e,E.io(fase(t,T.a2+1500,T.a2+3300))); segui(r2t,E.io(fase(t,T.a2+1700,T.a2+3500))); cls(sOR,'vis',t>=T.a2+1500&&t<T.a3+600);
    segui(r3,E.io(fase(t,T.a3+200,T.a3+2000))); cls(zonaC,'vis',t>=T.a3+1800); cls(sCC,'vis',t>=T.a3+2400);
    [pME,pOR,pAR,pTO,pMZ].forEach(function(p){ cls(p,'vis',t>=400); }); cls(avvA,'vis',t>=T.a1+800);
    var ri=-1; REG.forEach(function(r,ii){ if(t>=r.t) ri=ii; });
    if(modo==='righe'){ righe.forEach(function(r,ii){ cls(r,'vis',ii<=ri); cls(r,'ora',ii===ri); }); cls(gChi,'vis',t>=T.a3+3200); }
    else if(sch){ cls(sch.g,'vis',ri>=0); if(sch.ri!==ri&&ri>=0){ sch.ri=ri; var r=REG[ri]; scrivi(sch.n,r.n); sch.s.textContent=''; var ns=avvolgi(sch.s,r.s,lb[2],16); sch.f.setAttribute('y',r1(+sch.s.getAttribute('y')+ns*16+2)); scrivi(sch.f,r.f); } }
    /* B */
    cls(gB,'vis',t>=T.b1-400&&t<T.c1-300);
    VV.passo(t); var avR=E.io(fase(t,T.b5,T.b5+2200)), avU=E.io(fase(t,T.b5+200,T.b5+2400)); cls(pEzio,'vis',t>=T.b2+300); cls(pAtt,'vis',t>=T.b3+300);
    cls(recAl,'vis',t>=T.b2+1500&&t<T.b5); fissa(recAl,'transform','');
    ['romani','alani','visigoti'].forEach(function(n){ cls(etG[n],'vis',t>=T.b2+600&&t<T.b4); }); ['gepidi','unni','ostrogoti'].forEach(function(n){ cls(etG[n],'vis',t>=T.b3+600&&t<T.b4); });
    cls(tCol,'vis',t>=T.b1+400&&t<T.b2); cls(tRec,'vis',t>=T.b1+800&&t<T.b2||t>=T.b6+1600&&t<T.c1);
    var pA=t<T.b6+600?[80-avU*20,31.5]:pista([[T.b6+600,60,31.5],[T.b6+2800,CR[0],CR[1]]],t); var qA=Fp(pA[0],pA[1]); fissa(kAt.g,'transform','translate('+xy(qA)+')'); cls(kAt.g,'vis',t>=T.b3+800);
    if(kAt.w==null) kAt.w=largo(kAt.t); var aSx=qA[0]+9+kAt.w>fb[0]+fb[2]-6; fissa(kAt.t,'x',aSx?-9:9); fissa(kAt.t,'text-anchor',aSx?'end':'start');      // dentro il recinto, sul telefono, il nome passa a sinistra del punto invece di uscire dal riquadro (7 dicembre 2026)
    var pT=[21+avR*22,43.4]; fissa(kTe.g,'transform','translate('+xy(Fp(pT[0],pT[1]))+')'); cls(kTe.g,'vis',t>=T.b2+900&&t<T.b5+2200); fissa(croce,'transform','translate('+xy(Fp(pT[0],pT[1]))+')'); cls(croce,'vis',t>=T.b5+2200&&t<T.b6+3000); mischia.forEach(function(m,ii){ cls(m,'vis',t>=T.b5+1700+ii*200&&t<T.b6+1600); });
    var pTo=pista([[T.b4,27,36],[T.b4+1900,44,18],[T.b4+2900,46.6,17.2],[T.b5,45.6,17.2],[T.b5+1600,41,38],[T.b6+2200,55,36],[T.b6+4400,78.6,35],[T.b6+5400,78.6,35],[T.b6+6800,66,41]],t); fissa(kTo.g,'transform','translate('+xy(Fp(pTo[0],pTo[1]))+')'); cls(kTo.g,'vis',t>=T.b4); scrivi(kTo.t,t>=T.b6+4200?'Torismondo, ferito':'Torismondo');
    var pEz=pista([[T.b4+100,25,22],[T.b4+1900,40.6,11.6],[T.b4+2900,43.6,11],[T.b5,43,11],[T.b5+1600,41,14],[T.b6+2200,54,20],[T.b6+3600,62,23],[T.b6+4800,46,22],[T.b6+6800,45,20]],t); fissa(kEz.g,'transform','translate('+xy(Fp(pEz[0],pEz[1]))+')'); cls(kEz.g,'vis',t>=T.b4); scrivi(kEz.t,t>=T.b6+4600?'Ezio, fra gli scudi':'Ezio');
    cls(rivo,'sangue',t>=T.b5+2600); cls(tRivo,'vis',t>=T.b5+2800&&t<T.b6+600);
    var fo=t<T.b6+1800?0:t<T.b6+4400?lerp(0,.5,E.io(fase(t,T.b6+1800,T.b6+4400))):lerp(.5,1,E.io(fase(t,T.b6+5000,T.b6+6800)));
    if(ora.set) ora.set(fo,fo>.3&&fo<.8); else scrivi(ora.solo,fo<.3?'nona ora':fo<.8?'notte':'il giorno dopo');
    quote.forEach(function(q,ii){ cls(q.g,'vis',t>=q.t&&(ii===quote.length-1||t<quote[ii+1].t)); });
    /* C */
    cls(gC,'vis',t>=T.c1-300&&t<T.d1-300);
    if(t>=T.c1-600&&t<T.d1){ var c1=t<T.c2, c2=t>=T.c2&&t<T.c3, c3=t>=T.c3&&t<T.c4, c4=t>=T.c4, p3=t>=T.c3+3300; cls(IM.assedio,'vis',c1); cls(IM.rogo,'vis',c2); cls(IM.assedio2,'vis',c3&&!p3); cls(IM.partenza,'vis',c3&&p3); cls(IM.vuoto,'vis',c4);
      cls(tg.arc,'vis',c1&&t>=T.c1+2200); cls(tg.tro,'vis',c1&&t>=T.c1+900); cls(tg.rom,'vis',c1&&t>=T.c1+400); cls(tg.vis,'vis',c1&&t>=T.c1+400); cls(tg.att,'vis',c1&&t>=T.c1+900); tRo2.forEach(function(q,ii){ cls(q,'vis',c2&&t>=T.c2+600+ii*900); });
      cls(tg.cor,'vis',c3&&!p3&&t>=T.c3+700); cls(tg.via,'vis',c3&&p3); cls(tg.usc,'vis',c4&&t>=T.c4+900); cls(esodo,'vis',c3&&p3||c4&&t<T.c4+900);
      if(c3&&p3||c4&&t<T.c4+1800){ var ue=(t-T.c3-3300)/1000; ES.forEach(function(q,ii){ var p=PC(q.x+ue*2.1,q.z+ue*.35); fissa(q.g,'transform','translate('+xy(p)+')'); var w=(Math.floor(t/210)+ii)&1; fissa(q.a,'opacity',w?1:0); fissa(q.b,'opacity',w?0:1); }); }
      var dv='', dh='', ds=''; if(c1&&t>=T.c1+1500||c3&&!p3){ FV.forEach(function(q){ var g2=(t/q.v+q.p)%1, rr=function(h){ return lerp(9.6,q.r,h); }, X=function(h){ return Math.cos(q.a)*rr(h)*1.08; }, Z=function(h){ return Math.sin(q.a)*rr(h)*.9; }, Yy=function(h){ return 1.8+Math.sin(h*Math.PI)*q.ap-h*1.6; }, pt=function(h){ return PC(X(h),Z(h),Yy(h)); }, gr=function(h){ return PC(X(h),Z(h),0); };
        var hh=Math.min(1,g2), tl=Math.max(0,hh-.07), A=pt(tl), Bq=pt(hh), dx=Bq[0]-A[0], dy=Bq[1]-A[1], L2=Math.hypot(dx,dy)||1, ux=dx/L2, uy=dy/L2, hs=3.4*kC+1.4; dv+='M'+xy(A)+' L'+xy(Bq); dh+='M'+xy(Bq)+' L'+r1(Bq[0]-ux*hs*2.2+uy*hs*.8)+' '+r1(Bq[1]-uy*hs*2.2-ux*hs*.8)+' L'+r1(Bq[0]-ux*hs*2.2-uy*hs*.8)+' '+r1(Bq[1]-uy*hs*2.2+ux*hs*.8)+' Z'; dv+=' M'+r1(A[0]+uy*hs*.5)+' '+r1(A[1]-ux*hs*.5)+' L'+r1(A[0]+ux*hs*1.2)+' '+r1(A[1]+uy*hs*1.2)+' M'+r1(A[0]-uy*hs*.5)+' '+r1(A[1]+ux*hs*.5)+' L'+r1(A[0]+ux*hs*1.2)+' '+r1(A[1]+uy*hs*1.2);
        var G0=gr(hh), G1=gr(tl); ds+='M'+xy(G1)+' L'+xy(G0); }); } fissa(volo,'d',dv||'M0 0'); fissa(voloT,'d',dh||'M0 0'); fissa(voloO,'d',ds||'M0 0'); }
    SQ.forEach(function(q,ii){ cls(q.g,'vis',t>=q.t&&(ii===SQ.length-1||t<SQ[ii+1].t)); });
    /* D */
    cls(gD,'vis',t>=T.d1-300); var fn=E.out(fase(t,T.d1+400,T.d1+2600)); scrivi(cN,num(Math.round(165000*fn/1000)*1000));
    cls(tN1,'vis',t>=T.d1+2400); cls(bollo,'vis',t>=T.d1+3000); cls(tN2,'vis',t>=T.d1+3800);
    cls(eB,'vis',t>=T.d1+4400); cls(eP,'vis',t>=T.d1+5200); cls(eG,'vis',t>=T.d1+6000); traccia(arcoT,E.io(fase(t,T.d1+5400,T.d1+6800))); cls(tSec,'vis',t>=T.d1+6800); cls(gL,'vis',t>=T.d1+4000);
  };
  S.dura=T.fin;
  var bt=[T.a1,T.a2,T.a3,T.b1,T.b2,T.b3,T.b4,T.b5,T.b6,T.c1,T.c2,T.c3,T.c4,T.d1];
  S.battute=CATALAUNICI.fasi.map(function(f,ii){ return {t:bt[ii],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   13. Capo Bon (468)
   Aggiunta il 23 novembre 2026. Quadri: la flotta e i tre fronti sulla carta della pagina; Mercurio e i cinque giorni; i brulotti; Giovanni; l'esito. Fonte letta: Procopio, Guerre III 6
   nella traduzione inglese di Dewing (LacusCurtius, pagina 3B). 6, 1: Leone raccoglie un esercito «they say… about one hundred thousand men» e una flotta «from the whole of the eastern
   Mediterranean»; 6, 2: «thirteen hundred centenaria were expended by him to no purpose» (nota 10 di Dewing: «130,000 Roman pounds»), comandante Basilisco, fratello della moglie Berina;
   6, 8: Marcelliano «bade him go to the island of Sardinia… he drove out the Vandals»; 6, 9: Eraclio «sent from Byzantium to Tripolis… leaving his ships there, led his army on foot toward
   Carthage»; 6, 10: Basilisco «put in at a town distant from Carthage no less than two hundred and eighty stades», Mercurio, dal tempio di Ermes; 6, 10-11: preso subito Cartagine, se non avesse
   esitato, «whether caused by cowardice or treachery»; 6, 11: la flotta «such as the Romans were said never to have had before»; 6, 12: Genserico riempie le navi, «but not all, for some he kept in
   readiness empty, and they were the ships which sailed most swiftly»; 6, 13-15: la tregua di cinque giorni, l'oro mandato di nascosto, il vento favorevole atteso; 6, 17-18: «taking in tow the boats…
   they set fire to the boats… when their sails were bellied by the wind, and let them go against the Roman fleet»; 6, 19-21: il fuoco che passa da una nave all'altra, «a great din that rivalled
   the noise caused by the wind and the roaring of the flames», le pertiche, i Vandali che speronano e affondano; 6, 22-24: Giovanni, Genzone, «that John would never come under the hands of dogs»;
   6, 25-26: Eraclio torna a casa, Marcelliano ucciso a tradimento, Basilisco supplice in Santa Sofia. Procopio non dà il numero delle navi. Schemi: le rotte (Procopio non le dice), la posizione
   delle navi, la direzione del vento, l'ordine in cui il fuoco passa da una nave all'altra. Che Mercurio sia presso Capo Bon è l'identificazione della carta della pagina (SCENE_CARTA[468]). */
var CAPOBON={ titolo:"Capo Bon", sotto:"468: la grande flotta romana contro i Vandali e le navi incendiarie di Genserico, secondo Procopio",
  fasi:[["468","Per punire i Vandali, l'imperatore d'Oriente Leone raccoglie navi da tutto il Mediterraneo orientale. Secondo Procopio, si diceva che l'esercito contasse circa centomila uomini."],
    ["468","Si diceva anche che Leone avesse speso invano milletrecento «centenari», equivalenti a 130.000 libbre romane, secondo la nota alla traduzione di Dewing. Procopio riferisce queste cifre circa ottant'anni dopo i fatti, ma non precisa il numero delle navi."],
    ["468","La guerra si combatte su tre fronti. Marcelliano riconquista la Sardegna. Eraclio, partito da Costantinopoli, sbarca a Tripoli, sconfigge i Vandali e marcia via terra verso Cartagine. Basilisco, cognato di Leone, guida la flotta."],
    ["Mercurio","Basilisco ancora tutta la flotta a Mercurio, località che prende il nome da un antico tempio di Ermes, a non meno di 280 stadi (un'antica unità di lunghezza) da Cartagine."],
    ["Mercurio","Secondo Procopio, se Basilisco avesse attaccato subito Cartagine, l'avrebbe conquistata al primo assalto: Genserico aveva paura. Basilisco invece esita, per viltà o per tradimento secondo il racconto dello storico."],
    ["Cinque giorni","Genserico arma i suoi uomini e li imbarca sulle navi, ma lascia vuote alcune delle più veloci. Chiede a Basilisco cinque giorni di tregua. Si raccontava che gli avesse anche inviato di nascosto molto oro."],
    ["Cinque giorni","Basilisco accetta e resta fermo. Genserico aspetta il vento favorevole, e il vento arriva."],
    ["Il fuoco","I Vandali spiegano le vele e rimorchiano le barche vuote. Arrivati vicino, le incendiano e le lasciano andare, con le vele gonfie di vento, contro la flotta romana."],
    ["Il fuoco","Le navi romane sono numerose e ravvicinate: il fuoco si propaga dall'una all'altra. Soldati e marinai gridano e cercano di allontanare con lunghe aste le navi incendiarie (i brulotti) e le proprie imbarcazioni."],
    ["Il fuoco","Intanto arrivano i Vandali: speronano, affondano, catturano chi tenta di fuggire e ne prendono le armi."],
    ["Giovanni","Giovanni, un generale di Basilisco estraneo al presunto tradimento, combatte sul ponte della sua nave. Quando questa sta per essere catturata, si getta in mare con tutte le armi. Genzone, figlio di Genserico, gli promette di risparmiargli la vita: Giovanni risponde che non cadrà mai «nelle mani dei cani»."],
    ["Dopo","Basilisco torna a Costantinopoli e cerca rifugio nella basilica di Santa Sofia. Eraclio torna a casa; Marcelliano viene ucciso a tradimento da un altro ufficiale. L'Occidente perde l'ultima occasione di riconquistare l'Africa."]],
  fonte:"Procopio, Guerre III 6, nella traduzione inglese di Dewing (LacusCurtius), con la sua nota sui centenari («130.000 libbre romane»). Procopio scrive a Costantinopoli verso il 550, circa ottant'anni dopo; l'esercito di centomila uomini e la spesa di milletrecento centenari sono cifre che riferisce come voci («si dice»), e non indica il numero delle navi. Non ci è giunto un racconto contemporaneo della sconfitta: Idazio registra soltanto la partenza della flotta. Le rotte sono indicative: Procopio non descrive i percorsi della flotta, di Eraclio e di Marcelliano. Che Mercurio sia presso Capo Bon è l'identificazione della carta di questa pagina. La disposizione delle navi, la direzione del vento e l'ordine in cui il fuoco passa da una nave all'altra sono disegni schematici." };
function disegnaCapobon(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.citta) return;
  var oriz=W/H>=1.15, stretto=oriz&&W<700, pad=oriz?20:12, defs=el('defs',null,svg), i, j;
  var T={a1:1400,a2:6800,a3:12000,b1:18400,b2:24000,b3:29600,b4:35600,c1:41000,c2:47000,c3:53000,d1:59000,d2:66000}; T.fin=T.d2+8000;
  var CO={roma:'#9A2F2A',vandali:'#9A7400',era:'#8A5A9E',marc:'#2F6E7A'};
  grad(defs,'ig-cb-mare',[[0,'#2C4F5E'],[1,'#1B3542']]); grad(defs,'ig-cb-alba',[[0,'#F3E2C4'],[.55,'#E9C99A'],[1,'#9DB8BE']]);
  grad(defs,'ig-cb-vampa',[[0,'#FFD27A',.85],[.45,'#F08A2E',.4],[1,'#F08A2E',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-cb-onda',[[0,'#7FA6B3'],[1,'#4D7684']]);
  grad(defs,'ig-cb-cielo2',[[0,'#CBB89A'],[.6,'#E6D3B0'],[1,'#EFE2C6']]); grad(defs,'ig-cb-acqua',[[0,'#7E9EA6'],[.35,'#587B86'],[1,'#2F4F5A']]);      // la scena di Giovanni

  /* ---------- A. la flotta e i tre fronti ---------- */
  var gA=el('g',{'class':'ig-atto'},svg), V=[392,282,362,282], mb;
  if(oriz){ var mh=H-2*pad, mw=mh*V[2]/V[3]; if(mw>W*(stretto?.6:.58)){ mw=W*(stretto?.6:.58); mh=mw*V[3]/V[2]; } mb=[W-pad-mw,(H-mh)/2,mw,mh]; }
  else { var mw2=W-2*pad, mh2=Math.min(mw2*V[3]/V[2],H*.6); mw2=mh2*V[2]/V[3]; mb=[(W-mw2)/2,pad,mw2,mh2]; }
  var F=finestra(gA,defs,'ig-cb-clipA',V,mb,{stati:statiDi(468),pieno:tuttoPalco(oriz,W,H)}), sA=F.sopra, MP=F.M, Cq=F.C;
  var CP=Cq('costantinopoli'), CT=Cq('cartagine'), CB=Cq('capobon'), TR=Cq('tripoli'); if(!CP||!CT||!CB||!TR) return;
  var giro=['costantinopoli','marmara','propontide','gallipoli','lampsaco','ellesponto','abido','dardanelli','egeo','cicladi','cicladisud','malea','matapan','ionio','canale','capobon'].map(Cq).filter(function(q){ return q; });
  var rF=rotta(sA,defs,giro,{c:CO.roma,schema:true,nome:'Basilisco',dove:.62,dy:-10});
  var rM=rotta(sA,defs,[[537,318],[552,338],[572,365],[580,392],[562,425],[522,463],[498,473],[470,452],[452,432],[436,414],[428,406]].map(MP),{c:CO.marc,schema:true,nome:'Marcelliano',dove:.12,dx:9,an:'start'});
  var rE=rotta(sA,defs,[[697.9,448.9],[662,492],[610,512],[545,528],[500,540],[486,544]].map(MP),{c:CO.era,schema:true,nome:'Eraclio',dove:.5,dy:16});
  var rE2=rotta(sA,defs,[[484,545],[462,545],[440,535],[425,515],[430,490],[432,474]].map(MP),{c:CO.era,nome:'a piedi',dove:.5,dx:8,an:'start'});
  var pCP=luogo(sA,CP,'Costantinopoli',-6,17,'end'), pCT=luogo(sA,CT,'Cartagine',2,-10,'middle','grande'), pTR=luogo(sA,TR,'Tripoli',9,13,'start'), pSA=luogo(sA,MP([416.7,388.5]),'Sardegna',9,4,'start','tenue');
  poteri(F,[["IMPERO|D'ORIENTE",696,398,'#6E2A5E'],['REGNO DEI|VANDALI',424,482,'#6E5200'],['OCCIDENTE',478,330,'#8E2A24']],mb[2]<420?10:mb[2]<700?12:15);
  var mCB=el('g',{'class':'ig-f'},sA); el('circle',{cx:r1(CB[0]),cy:r1(CB[1]),r:9,'class':'ig-m-onda vis'},mCB);
  var avvA=el('text',{x:r1(mb[0]+10),y:r1(mb[1]+18),'class':'ig-m-avverte su-carta'},gA); avvA.textContent='rotte indicative: Procopio non le descrive'; if(largo(avvA)>mb[2]-20) avvA.textContent='rotte: uno schema';
  var lb=oriz?[pad+4,pad,mb[0]-pad-30,H-2*pad]:[pad,mb[1]+mb[3]+14,W-2*pad,H-(mb[1]+mb[3]+14)-4];
  var gR=el('g',null,gA), largoR=lb[2]>=300&&lb[3]>=280, blocchi=[];
  function blocco(y,num,et,nota,t){ var g=el('g',{'class':'ig-ad-num'},el('g',{transform:'translate(0,'+r1(y)+')'},gR)), c=tx(g,lb[0],largoR?40:30,'ig-cb-num','0'); c.style.fontSize=(largoR?44:30)+'px';
    var sotto=lb[2]<260, dx=sotto?0:largoR?(num>9999?190:150):(num>9999?124:90), e=el('text',{x:r1(lb[0]+dx),y:sotto?52:largoR?20:12,'class':'ig-cb-num-t'},g), ne=avvolgi(e,et,lb[2]-dx,16); if(sotto) nota=null;
    if(nota){ var n=el('text',{x:r1(lb[0]+dx),y:r1((largoR?20:12)+ne*16+2),'class':'ig-cb-num-n'},g); avvolgi(n,nota,lb[2]-dx,14); } return {g:g,c:c,t:t}; }
  if(largoR){ var y0=lb[1]+Math.max(0,(lb[3]-330)/2); tx(gR,lb[0],y0+12,'ig-m-testata','LA FLOTTA DELLE DUE CORTI'); tx(gR,lb[0],y0+31,'ig-m-sotto','Procopio, Guerre III 6, verso il 550');
    blocchi.push(blocco(y0+52,100000,'uomini, «si diceva»','la cifra è una voce che Procopio riferisce',T.a1+400)); blocchi.push(blocco(y0+132,1300,'«centenari» spesi, e «invano»','130.000 libbre romane, secondo la nota di Dewing',T.a2+300));
    var gTre=el('g',{'class':'ig-ad-num'},el('g',{transform:'translate(0,'+r1(y0+222)+')'},gR)); tx(gTre,lb[0],12,'ig-m-testata','TRE FRONTI');
    [['Basilisco','la flotta, verso Cartagine',CO.roma],['Marcelliano','la Sardegna',CO.marc],['Eraclio','da Tripoli, a piedi',CO.era]].forEach(function(q,ii){ var y=34+ii*22; el('circle',{cx:r1(lb[0]+6),cy:r1(y-4),r:5,style:'fill:'+q[2]},gTre); tx(gTre,lb[0]+18,y,'ig-cb-fr-n',q[0]); tx(gTre,lb[0]+128,y,'ig-cb-fr-t',q[1]); });
    blocchi.push({g:gTre,t:T.a3}); }
  else { blocchi.push(blocco(lb[1]+(oriz?4:0),100000,'uomini, «si diceva»',null,T.a1+400)); blocchi.push(blocco(lb[1]+(oriz?4:0)+(oriz?Math.min(lb[2]<260?96:110,lb[3]/2.6):54),1300,'«centenari» spesi, «invano»',oriz?'130.000 libbre romane (nota di Dewing)':null,T.a2+300)); }
  var navNota=tx(gR,lb[0],lb[1]+lb[3]-6,'ig-m-avverte','Quante fossero le navi, Procopio non lo dice.'); if(largo(navNota)>lb[2]) navNota.textContent='Le navi: Procopio non dice quante.';

  /* ---------- B. Mercurio e i cinque giorni ---------- */
  var gB=el('g',{'class':'ig-atto'},svg), VB=[420,434,46,34], bb;
  if(oriz){ var bh=H-2*pad, bw=bh*VB[2]/VB[3]; if(bw>W*(stretto?.5:.6)){ bw=W*(stretto?.5:.6); bh=bw*VB[3]/VB[2]; } bb=[W-pad-bw,(H-bh)/2,bw,bh]; }
  else { var bw2=W-2*pad, bh2=Math.min(bw2*VB[3]/VB[2],H*.56); bw2=bh2*VB[2]/VB[3]; bb=[(W-bw2)/2,pad,bw2,bh2]; }
  var FB=finestra(gB,defs,'ig-cb-clipB',VB,bb,{stati:statiDi(468),pieno:tuttoPalco(oriz,W,H)}), sB=FB.sopra, MB=FB.M, kB=FB.k;
  var CTb=FB.C('cartagine'), CBb=FB.C('capobon');
  var pCTb=luogo(sB,CTb,'Cartagine',-9,-7,'end','grande'), tem=el('g',{'class':'ig-v-luogo vis',transform:'translate('+xy(MB([446.2,456.2]))+')'},sB);
  el('path',{d:'M-7 -1 L0 -7 L7 -1 Z M-6 0 H6 V7 H-6 Z','class':'ig-cb-tempio'},tem); var tMe=tx(tem,-10,-4,'ig-v-nome','Mercurio','end'), tTe=tx(tem,-10,10,'ig-cb-tempio-t','il tempio di Ermes','end');
  /* se i nomi del tempio arrivano su «Cartagine» (sul telefono), passano a destra del tempio */
  var TE=MB([446.2,456.2]), xCT=CTb[0]-9, yCT=CTb[1]-7; function tocca(t,y){ return TE[0]-10-largo(t)<xCT+4 && Math.abs(y-yCT)<18; }
  if(tocca(tMe,TE[1]-4)||tocca(tTe,TE[1]+10)) [tMe,tTe].forEach(function(t){ t.setAttribute('x',10); t.setAttribute('text-anchor','start'); });
  var dist=el('g',{'class':'ig-f'},sB), dA=MB([436,457.4]), dB=MB([445.6,456.8]); el('path',{d:'M'+xy(dA)+' Q'+xy([(dA[0]+dB[0])/2,(dA[1]+dB[1])/2+26])+' '+xy(dB),'class':'ig-cb-dist'},dist);
  var tDist=tx(dist,(dA[0]+dB[0])/2,(dA[1]+dB[1])/2+30,'ig-cb-dist-t','non meno di 280 stadi','middle');
  /* le navi romane all'ancora e quelle dei Vandali nel porto: solo dove la carta è mare */
  function inMare(c,rx,ry,n,seme,dist){ var R=caso(seme), out=[], prove=0; while(out.length<n&&prove<4000){ prove++; var a=R()*Math.PI*2, d=Math.sqrt(R()), p=[c[0]+Math.cos(a)*rx*d,c[1]+Math.sin(a)*ry*d];
      if(FB.inTerra(p)||FB.inTerra([p[0]+.6,p[1]])||FB.inTerra([p[0]-.6,p[1]])) continue; var ok=true; for(var q=0;q<out.length;q++) if(Math.abs(out[q][0]-p[0])<dist*.92&&Math.abs(out[q][1]-p[1])<dist*.4) ok=false; if(ok) out.push(p); } return out; }
  var Lb=Math.max(26,kB*2.5), flottaB=inMare([453.5,446.5],7.4,6,34,468,Lb/kB).sort(function(a,b){ return MB(a)[1]-MB(b)[1]; }).map(function(p,ii){ var q=MB(p), g=el('g',{'class':'ig-cb-bordo'},sB); naveImg(g,'romane',195+(ii*37%3-1)*22,q[0],q[1],Lb); return {g:g,p:p}; });
  var vandB=inMare([437.8,449.4],4,3,9,439,Lb/kB*.9).sort(function(a,b){ return MB(a)[1]-MB(b)[1]; }).map(function(p,ii){ var q=MB(p), g=el('g',{'class':'ig-cb-bordo'},sB); naveImg(g,ii%3===1?'vuote':'vandale',ii*41%2?0:22,q[0],q[1],Lb*(ii%3===1?.95:1)); return g; });
  var vento=el('g',{'class':'ig-cb-vento'},sB); for(i=0;i<9;i++){ var v0=MB([424+(i%3)*4,441+i*2.6]), lv=kB*11; var vl=el('path',{d:'M'+xy(v0)+' q'+r1(lv*.35)+' '+r1(-kB*1.2)+' '+r1(lv*.7)+' 0 t'+r1(lv*.3)+' 0','class':'ig-cb-vento-l scuro'},vento); vl.style.animationDelay=(-i*.37).toFixed(2)+'s'; }
  var tVento=tx(sB,MB([428,439])[0],MB([428,439])[1],'ig-cb-et','il vento, favorevole ai Vandali (direzione: schema)','start'); if(largo(tVento)>bb[2]*.8) tVento.textContent='il vento (schema)';
  var tFlB=tx(sB,MB([453.5,438.5])[0],MB([453.5,438.5])[1],'ig-cb-et','la flotta di Basilisco','middle'), tVaB=tx(sB,MB([436,447])[0],MB([436,447])[1],'ig-cb-et','i Vandali','middle');
  var sbB=oriz?[pad+4,pad,bb[0]-pad-30,H-2*pad]:[pad,bb[1]+bb[3]+12,W-2*pad,H-(bb[1]+bb[3]+12)-4];
  var gPB=el('g',null,gB), cal=[], gOro;
  var tM1=tx(gPB,sbB[0],sbB[1]+(oriz?26:20),'ig-m-data','MERCURIO'); tM1.style.fontSize=(oriz?26:19)+'px';
  var tM2=el('text',{x:r1(sbB[0]),y:r1(sbB[1]+(oriz?48:38)),'class':'ig-m-sotto'},gPB); var nm2=avvolgi(tM2,'«non meno di 280 stadi» da Cartagine',sbB[2],17);
  var yc=sbB[1]+(oriz?48:38)+nm2*17+(oriz?26:16), gCal=el('g',{'class':'ig-ad-num'},gPB), cw=Math.min(52,(sbB[2]-4*8)/5);
  var tTr=tx(gCal,sbB[0],yc,'ig-m-testata','LA TREGUA: CINQUE GIORNI'); if(largo(tTr)>sbB[2]) tTr.textContent='CINQUE GIORNI';
  for(i=0;i<5;i++){ var gx=sbB[0]+i*(cw+8), gq=el('g',{'class':'ig-cb-giorno'},gCal); el('rect',{x:r1(gx),y:r1(yc+10),width:r1(cw),height:r1(cw*.8),rx:6,'class':'ig-cb-giorno-r'},gq); tx(gq,gx+cw/2,yc+10+cw*.52,'ig-cb-giorno-n',['I','II','III','IV','V'][i],'middle'); cal.push(gq); }
  var yo=yc+10+cw*.8+(oriz?28:18); gOro=el('g',{'class':'ig-ad-num'},gPB); for(i=0;i<3;i++) el('ellipse',{cx:r1(sbB[0]+9+i*5),cy:r1(yo-4-i*3),rx:9,ry:3.4,'class':'ig-cb-moneta'},gOro);
  var tOro=el('text',{x:r1(sbB[0]+34),y:r1(yo-4),'class':'ig-cb-num-t'},gOro), nOro=avvolgi(tOro,'oro mandato di nascosto, «si diceva»',sbB[2]-34,15);
  var gVen=el('g',{'class':'ig-ad-num'},gPB), yv=yo+(oriz?32:24)+(nOro-1)*15; for(i=0;i<3;i++){ var wl=el('path',{d:'M'+r1(sbB[0])+' '+r1(yv-8+i*6)+' q8 -4 16 0 t16 0','class':'ig-cb-vento-l fermo'},gVen); }
  tx(gVen,sbB[0]+40,yv,'ig-cb-num-t','e il vento arriva');

  /* ---------- C. i brulotti (schema dall'alto) ---------- */
  var gC=el('g',{'class':'ig-atto'},svg), tv=tuttoPalco(oriz,W,H)?[0,0,W,H]:[pad,pad,W-2*pad,H-2*pad], oc=tv[2]/tv[3]>1.1;
  var Ln=clamp(oc?tv[2]/10.5:tv[2]/5.6,50,118), flotta=[], fx0=tv[2]*(oc?.47:.34), fx1=tv[2]*.985, fy0=tv[3]*(oc?.13:.4), fy1=tv[3]*.95;      // le quote sono della tela, non del palco
  var Rf=caso(4680), colsF=Math.max(3,Math.floor((fx1-fx0)/(Ln*1.16))), rowsF=Math.max(4,Math.floor((fy1-fy0)/(Ln*.66)));
  var VC=campoVivo(S,svg,gC,tv,{alto:Ln*.36,mare:{k:Ln/23,velo:'rgba(14,38,56,.16)'},parti:['navi/romane','navi/vandale','navi/vuote','navi/arse','navi/giu','navi/giuarse'],finche:[T.c1-500,T.d1+300],
    sotto:function(x,t,C){ var i2, g, R=caso(9);
      /* 23 dicembre 2026, sera (l'utente: «le onde con il vento»): lo stesso mare, schiarito, scorre sopra quello fermo a due velocità; poi le creste che nascono, corrono sottovento e si rompono in schiuma */
      if(!onde) onde=ondeVento(C.fondo(),C.dp); if(onde){ x.globalCompositeOperation='soft-light'; [[.030,.007,.8],[.017,-.004,.6]].forEach(function(q,k){ var w=onde.width/C.dp, h=onde.height/C.dp, ox=(t*q[0]*(Ln/80)+k*w*.37)%w, oy=(((t*q[1]*(Ln/80)+k*h*.41)%h)+h)%h; x.globalAlpha=q[2]; for(var a=-1;a*w+ox<tv[2];a++) for(var b=-1;b*h+oy<tv[3];b++) x.drawImage(onde,a*w+ox,b*h+oy,w,h); }); x.globalCompositeOperation='source-over'; }
      x.fillStyle='#F2FAF8'; for(i2=0;i2<(oc?64:34);i2++){ var a=R(), b=R(), c=R(), e=R(); g=(t/(3000+c*2300)+a)%1; var q=Math.sin(g*Math.PI), l=Ln*(.16+c*.3)*(.5+.5*q), px=((b*1.2-.12)+g*.09)*tv[2], py=((e*1.02-.01)+g*.012)*tv[3], sp=Ln*(.018+.03*q)*(.6+c); x.globalAlpha=q*q*.72; x.beginPath(); x.moveTo(px,py+l*.5); x.quadraticCurveTo(px+sp*2.4+l*.16,py,px,py-l*.5); x.quadraticCurveTo(px+l*.16,py,px,py+l*.5); x.fill();
        x.globalAlpha=q*.34; for(var k2=0;k2<3;k2++) x.fillRect(px-l*(.1+.16*k2)*(1+g),py-l*(.28-.24*k2),l*(.14+.05*k2),1.1); }
      if(t<T.c3+2600){ x.strokeStyle='#F6F1E2'; x.lineWidth=1.6; for(i2=0;i2<9;i2++){ g=(t/3400+i2*.381)%1; x.globalAlpha=Math.sin(g*Math.PI)*.5; var wx=(g*.7-.12+(i2%3)*.09)*tv[2], wy=(.1+i2*.1)*tv[3], lw=tv[2]*.13; x.beginPath(); x.moveTo(wx,wy); x.quadraticCurveTo(wx+lw*.4,wy-9,wx+lw*.7,wy); x.quadraticCurveTo(wx+lw*.85,wy+6,wx+lw,wy); x.stroke(); } } } });
  var onde=null;
  /* un incendio a bordo: fiamme lungo lo scafo, luce sull'acqua, fumo portato dal vento; q = forza 0-1 */
  function brucia(x,px,py,Lu,t,ph,q,giri){ if(q<=0) return; var i2, s2=Lu*.2*(.6+.4*q); x.globalAlpha=q; x.drawImage(VC.luce,px-Lu*.75,py-Lu*.5,Lu*1.5,Lu*1.05);
    for(i2=0;i2<giri;i2++){ var g=(t/2900+i2/giri+ph)%1, rr=Lu*(.13+g*.42); x.globalAlpha=q*(1-g)*.72*Math.min(1,g*7); x.drawImage(VC.fumo,px+Lu*(.05+g*.95)+Math.sin(g*6+ph*9)*Lu*.06-rr,py-Lu*.3-g*Lu*1.15-rr,rr*2,rr*2); }
    x.globalAlpha=q; for(i2=0;i2<3;i2++) VC.fiamma(x,px+(i2-1)*Lu*.24,py-Lu*.05-(i2===1?Lu*.03:0),s2*(i2===1?1.25:.9),t,ph+i2*.31); x.globalAlpha=1; }
  function scia(x,px,py,Lu,ang,f){ if(f<=0) return; var a=ang*Math.PI/180, c=Math.cos(a), n=Math.sin(a)*.74; x.strokeStyle='#EAF4F3'; x.lineCap='round'; [-1,1].forEach(function(l){ for(var k=0;k<3;k++){ x.globalAlpha=f*(.42-.12*k); x.lineWidth=2-.4*k; x.beginPath(); x.moveTo(px+c*Lu*.42-n*l*Lu*.03,py+n*Lu*.42+c*l*Lu*.03); x.lineTo(px-c*Lu*(.35+k*.14)-n*l*Lu*(.2+k*.08),py-n*Lu*(.35+k*.14)+c*l*Lu*(.17+k*.07)); x.stroke(); } }); x.globalAlpha=1; }
  for(i=0;i<colsF;i++) for(j=0;j<rowsF;j++){ var px=fx0+(i+.5)*(fx1-fx0)/colsF+(Rf()-.5)*Ln*.42+(j%2?Ln*.28:-Ln*.14), py=fy0+(j+.5)*(fy1-fy0)/rowsF+Math.sin(i*1.7+.4)*Ln*.13+(Rf()-.5)*Ln*.2; flotta.push({p:[px,py],ang:180+(Rf()<.5?0:22.5),ph:Rf(),t:Infinity,sink:0}); }
  /* i brulotti: barche vuote rimorchiate dalle navi vandale, poi lasciate andare in fiamme */
  var nB=oc?4:3, brul=[], davanti=flotta.slice().sort(function(a,b){ return a.p[0]-b.p[0]; }).slice(0,Math.max(nB*2,rowsF));
  for(i=0;i<nB;i++){ var yy=fy0+(i+.5)*(fy1-fy0)/nB, tgt=davanti.reduce(function(b,f){ return Math.abs(f.p[1]-yy)<Math.abs(b.p[1]-yy)?f:b; },davanti[0]); tgt.t=Math.min(tgt.t,T.c1+4600+i*180); brul.push({y:tgt.p[1]+Ln*.1,x1:tgt.p[0]-Ln*.72,tgt:tgt,v:i<nB/2?-1:1,ph:i*.23}); }
  /* il fuoco passa da una nave all'altra: chi e' vicino prende fuoco dopo un poco (schema) */
  var cambiato=true; while(cambiato){ cambiato=false; flotta.forEach(function(a){ if(a.t===Infinity) return; flotta.forEach(function(b){ var d=Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1]); if(d<Ln*1.35){ var tb=a.t+700+d/Ln*520+((a.p[0]*7+b.p[1]*3)%5)*150; if(tb<b.t){ b.t=tb; cambiato=true; } } }); }); }
  var ord=flotta.slice().sort(function(a,b){ return b.t-a.t; }), nAss=oc?4:3; flotta.forEach(function(f){ if(f.t>T.c3+600) f.t=Infinity; });
  var rami=ord.slice(0,Math.max(nAss,Math.round(flotta.length*.22))); rami.forEach(function(f){ f.t=Infinity; }); rami.sort(function(a,b){ return a.p[1]-b.p[1]; });      // le ultime navi intere, quelle speronate
  var assalti=[]; for(i=0;i<nAss;i++){ var bers=rami[Math.floor((i+.5)*rami.length/nAss)]; bers.sink=T.c3+2500+i*500; assalti.push({b:bers,da:[bers.p[0]+(i%2?-1:1)*Ln*(oc?1.2:.6)-Ln*(oc?2.6:1.5),bers.p[1]+(i%2?-1:1)*tv[3]*.5],t0:T.c3+300+i*500}); }
  /* chi cola a picco: otto momenti del plastico (tavole giu e giuarse), sfumati uno nell'altro; poi restano assi e naufraghi. Affondano le navi speronate e, dopo, quelle bruciate fino all'acqua (schema) */
  function cola(x,n,f,w,py){ var q=C8(w), a=q[0], b=q[1]; tassello(x,n,f.ang===180?a:8+a,f.p[0],py,Ln,1); if(b>.02&&a<7) tassello(x,n,f.ang===180?a+1:9+a,f.p[0],py,Ln,b); }
  function C8(w){ var v=clamp(w,0,1)*7, a=Math.floor(v), b=v-a; return [a,b*b*(3-2*b)]; }
  function tassello(x,n,k,px,py,Lu,al){ dipingiNave(x,VC.pronte['navi/'+n],k*22.5,px,py,Lu,al,VC.dp); }
  function gorgo(x,px,py,w,t,ph){ if(w<=0||w>=1) return; x.strokeStyle='#F2FAF8'; for(var k=0;k<4;k++){ var g=(t/1500+k/4+ph)%1; x.globalAlpha=(1-g)*.6*Math.min(1,w*8)*Math.min(1,(1-w)*5); x.lineWidth=1.8; x.beginPath(); x.ellipse(px,py+Ln*.03,Ln*(.2+g*.42),Ln*(.08+g*.17),0,0,7); x.stroke(); } x.globalAlpha=1; }
  flotta.forEach(function(f,ii){ if(f.t<Infinity&&ii%3!==1) f.giu=f.t+4300+f.ph*2600; });
  flotta.forEach(function(f){ VC.oggetto({x:f.p[0],y:f.p[1],dal:T.c1-600,disegna:function(x,t){ var bob=Math.sin(t/900+f.ph*6.3)*Ln*.02, px=f.p[0], py=f.p[1]+bob, a=clamp((t-f.t-2600)/1400,0,1), w=f.sink?clamp((t-f.sink)/4600,0,1):0, w2=f.giu?clamp((t-f.giu)/5200,0,1):0;
      if(w>0){ gorgo(x,px,f.p[1],w,t,f.ph); cola(x,'giu',f,w,f.p[1]); return; }
      if(w2>0){ gorgo(x,px,f.p[1],w2,t,f.ph); cola(x,'giuarse',f,w2,f.p[1]); if(w2<.75) brucia(x,px+Ln*.1*w2,py-Ln*(.03+.1*w2),Ln*(1-.35*w2),t,f.ph,.75*(1-w2/.75),3); return; }
      if(a<1) VC.nave(x,'romane',f.ang,px,py,Ln,1); if(a>0) VC.nave(x,'arse',f.ang,px,py+a*Ln*.03,Ln,a);
      if(t>f.t) brucia(x,px,py-Ln*.03,Ln,t,f.ph,clamp((t-f.t)/900,0,1)*(1-.5*clamp((t-f.t-5200)/5000,0,1)),oc?5:4); }}); });
  function bez(p,f){ var u=1-f; return [u*u*u*p[0][0]+3*u*u*f*p[1][0]+3*u*f*f*p[2][0]+f*f*f*p[3][0],u*u*u*p[0][1]+3*u*u*f*p[1][1]+3*u*f*f*p[2][1]+f*f*f*p[3][1]]; }
  brul.forEach(function(b){ var nv=VC.oggetto({x:0,y:b.y,dal:T.c1-600,al:T.c1+7400,disegna:function(){} }), bt=VC.oggetto({x:0,y:b.y,dal:T.c1-600,disegna:function(){} });
    function st(t){ var v=E.io(fase(t,T.c1-200,T.c1+2700)), lib=E.io(fase(t,T.c1+2700,T.c1+4700)), rit=E.io(fase(t,T.c1+2700,T.c1+7000)), xf=b.x1-Ln*1.15, x0=lerp(-Ln*2.6,xf,v); return {v:v,lib:lib,rit:rit,xb:lerp(x0-Ln*1.35,b.x1,lib),xn:x0}; }
    nv.disegna=function(x,t){ var q=st(t), p=[q.xn,b.y], ang=0; if(q.rit>0){ var P=[[q.xn,b.y],[q.xn+Ln*.5,b.y+b.v*Ln*.05],[q.xn+Ln*.3,b.y+b.v*Ln*1.3],[-Ln*1.6,b.y+b.v*Ln*1.2]], p2=bez(P,Math.min(1,q.rit+.02)); p=bez(P,q.rit); ang=Math.atan2((p2[1]-p[1])/.74,p2[0]-p[0])*180/Math.PI; }
      scia(x,p[0],p[1],Ln,ang,q.v<1||q.rit>0&&q.rit<1?.9:0); if(q.lib<=0){ x.strokeStyle='#D9C08C'; x.lineWidth=1.6; x.beginPath(); x.moveTo(p[0]-Ln*.42,p[1]-2); x.quadraticCurveTo(p[0]-Ln*.7,p[1]+Ln*.07,q.xb+Ln*.36,b.y-2); x.stroke(); } VC.nave(x,'vandale',ang,p[0],p[1],Ln*1.04,1); };
    bt.disegna=function(x,t){ var q=st(t), a=clamp((t-T.c1-6200)/1500,0,1); scia(x,q.xb,b.y,Ln*.8,0,q.v>0&&q.lib<1?.7:0); if(a<1) VC.nave(x,'vuote',0,q.xb,b.y,Ln*.95,1); if(a>0) VC.nave(x,'arse',0,q.xb,b.y,Ln*.8,a); brucia(x,q.xb,b.y-Ln*.04,Ln*.9,t,b.ph,clamp((t-T.c1-2500)/700,0,1)*(1-.7*clamp((t-T.c1-12000)/5000,0,1)),5);
      if(t>T.c2&&t<T.c3+1200){ var f=b.tgt, k, o2=Math.sin(t/330+b.ph*9)*Ln*.05; x.strokeStyle='#E6CB92'; x.lineWidth=Math.max(1.4,Ln*.024); x.lineCap='round'; for(k=0;k<3;k++){ x.beginPath(); x.moveTo(f.p[0]-Ln*(.02+k*.12),f.p[1]-Ln*.1); x.lineTo(f.p[0]-Ln*(.42+k*.08)-o2,b.y-Ln*(.02-.03*k)); x.stroke(); } } }; });
  assalti.forEach(function(a){ var o2=VC.oggetto({x:0,y:a.b.p[1]+Ln*.02,dal:T.c3+100,disegna:function(){} }); o2.disegna=function(x,t){ var e=E.io(fase(t,a.t0,a.t0+2300)), dx=a.b.p[0]-a.da[0], dy=a.b.p[1]-a.da[1], ang=Math.atan2(dy/.74,dx)*180/Math.PI, l=Math.hypot(dx,dy), fx=a.b.p[0]-dx/l*Ln*.55, fy=a.b.p[1]-dy/l*Ln*.42, in1=fase(t,a.t0-200,a.t0+500), px=lerp(a.da[0],fx,e), py=lerp(a.da[1],fy,e); scia(x,px,py,Ln,ang,in1*(1-e)); VC.nave(x,'vandale',ang,px,py,Ln*1.04,in1); }; });
  var schC=tx(gC,tv[0]+tv[2]-12,tv[1]+tv[3]-10,'ig-m-schema chiaro','schema: navi e incendi indicativi','end'); if(largo(schC)>tv[2]-24) schC.textContent='schema';
  var gQ=el('g',null,gC), qx=tv[0]+(tv[0]?16:26), qw=oc?Math.min(tv[2]*.38,360):tv[2]-32, fqc=Math.max(15,Math.min(oc?21:18,qw/14));
  function scrittaC(q,chi,t){ var g=el('g',{'class':'ig-ca-scritta'},gQ), y=tv[1]+28, te=el('text',{x:r1(qx),y:r1(y),'class':'ig-ca-q'},g); te.style.fontSize=fqc+'px'; var n=avvolgi(te,q,qw,fqc*1.2);
    var bgh=(n-1)*fqc*1.2+fqc*.95+22; var bg=el('rect',{x:r1(qx-10),y:r1(y-fqc-6),width:r1(qw+20),height:r1(bgh+12),rx:10,'class':'ig-cb-q-fondo'},g); g.insertBefore(bg,te);
    tx(g,qx,y+(n-1)*fqc*1.2+fqc*.95,'ig-ca-q-chi',chi); return {g:g,t:t}; }
  var SQ=[scrittaC('«con le vele gonfie di vento, le lasciarono andare contro la flotta romana»','Procopio III 6, 18',T.c1+2600),scrittaC('«un grande frastuono, che gareggiava con il vento e il ruggito delle fiamme»','Procopio III 6, 20',T.c2+500),
    scrittaC('«i Vandali speronavano e affondavano le navi»','Procopio III 6, 21',T.c3+400)];

  /* ---------- D1. Giovanni ---------- */
  var gD=el('g',{'class':'ig-atto'},svg), dv=[pad,pad,W-2*pad,H-2*pad], aff=dv[2]/dv[3]>1.25, ib=tuttoPalco(oriz,W,H)?[0,0,W,H-112]:aff?[dv[0],dv[1],dv[2]*.56,dv[3]]:[dv[0],dv[1],dv[2],dv[3]*.66];
  var D1=scenaGiovanni(gD,defs,ib), tGio=D1.tGio, tGen=D1.tGen;      // le navi, Giovanni e Genzone (scenaGiovanni, piu' su)
  var tbx=tuttoPalco(oriz,W,H)?[26,H-98,W-52,96]:aff?[ib[0]+ib[2]+28,dv[1],dv[2]-ib[2]-28,dv[3]]:[dv[0],ib[1]+ib[3]+16,dv[2],dv[3]-ib[3]-16], gTq=el('g',{'class':'ig-ca-scritta'},gD), fqd=aff&&!tuttoPalco(oriz,W,H)?Math.min(30,tbx[2]/11):Math.min(22,W/16);
  var tqd=el('text',{x:r1(tbx[0]),y:r1(tbx[1]+(aff&&!tuttoPalco(oriz,W,H)?tbx[3]*.3:fqd)),'class':'ig-cb-giov'},gTq); tqd.style.fontSize=r1(fqd)+'px'; var nqd=avvolgi(tqd,'«Giovanni non cadrà mai nelle mani dei cani»',tbx[2],fqd*1.15);
  var ytq=+tqd.getAttribute('y')+(nqd-1)*fqd*1.15; tx(gTq,tbx[0],ytq+fqd*.9,'ig-m-cita-chi','Procopio, Guerre III 6, 24');
  var tqn=el('text',{x:r1(tbx[0]),y:r1(ytq+fqd*.9+24),'class':'ig-cb-giov-n'},gTq); if(aff||tbx[3]>92) avvolgi(tqn,'Genzone, figlio di Genserico, gli aveva promesso di risparmiargli la vita.',tbx[2],18);

  /* ---------- D2. come finisce ---------- */
  var gE=el('g',{'class':'ig-atto'},svg), eb=[pad+(oriz?10:0),pad,oriz?W*(stretto?.58:.46):W-2*pad,H-2*pad];
  var yE=eb[1]+(oriz&&!stretto?Math.max(26,eb[3]*.12):18), fE=oriz&&!stretto?24:stretto?16:19;
  tx(gE,eb[0],yE,'ig-m-testata','COME FINISCE');
  var ESITO=[['sofia','Basilisco','torna a Costantinopoli e si rifugia supplice in Santa Sofia'],['casa','Eraclio','torna a casa'],['croce','Marcelliano','è ucciso a tradimento da un altro ufficiale']], righeE=[], ye=yE+(oriz?20:14);
  ESITO.forEach(function(q){ var g=el('g',{'class':'ig-ad-num'},el('g',{transform:'translate(0,'+r1(ye)+')'},gE)), ic=el('g',{transform:'translate('+r1(eb[0]+14)+',20)','class':'ig-cb-ic'},g);
    if(q[0]==='sofia') el('path',{d:'M-11 8 V0 A11 9 0 0 1 11 0 V8 Z M-13 8 H13'},ic); else if(q[0]==='casa') el('path',{d:'M-10 8 V-1 L0 -9 L10 -1 V8 Z'},ic); else el('path',{d:'M0 -10 V10 M-6 -4 H6',fill:'none','stroke-width':2.6},ic);
    tx(g,eb[0]+38,16,'ig-cb-es-n',q[1]); var t=el('text',{x:r1(eb[0]+38),y:36,'class':'ig-cb-es-t'},g), n=avvolgi(t,q[2],eb[2]-40,17); righeE.push(g); ye+=36+n*17+(oriz&&!stretto?10:2); });
  var fin=el('g',{'class':'ig-ca-scritta'},gE), tF=el('text',{x:r1(eb[0]),y:r1(ye+fE+6),'class':'ig-cb-fine'},fin); tF.style.fontSize=fE+'px'; var nF=avvolgi(tF,"L'Occidente perde l'ultima occasione di riprendere l'Africa.",eb[2],fE*1.2);
  tx(fin,eb[0],ye+fE+6+(nF-1)*fE*1.2+22,'ig-m-cita-chi','dalla tappa del 468 di questa pagina');
  /* accanto (o sotto), la carta: l'Africa resta ai Vandali */
  var yFin=ye+fE+6+(nF-1)*fE*1.2+40, VE=[388,412,190,160], eb2=null;
  if(oriz){ var ew=W-pad-(eb[0]+eb[2]+24), eh=Math.min(H-2*pad,ew*VE[3]/VE[2]); ew=eh*VE[2]/VE[3]; eb2=[W-pad-ew,(H-eh)/2,ew,eh]; if(tuttoPalco(oriz,W,H)) eb2=[W*.5,H*.5-W*.235,W*.5,W*.47]; }
  else if(H-pad-yFin>120){ var eh2=H-pad-yFin, ew2=W-2*pad; VE=[388,446-95*eh2/ew2,190,190*eh2/ew2]; eb2=[(W-ew2)/2,H-pad-eh2,ew2,eh2]; }
  var gMap=null; if(eb2){ gMap=el('g',{'class':'ig-ca-scritta'},gE); var FE=finestra(gMap,defs,'ig-cb-clipE',VE,eb2,{stati:statiDi(468),pieno:tuttoPalco(oriz,W,H)}), cE=FE.C('cartagine');
    if(FE.reg.africa) cls(FE.reg.africa,'acceso',true); if(cE) luogo(FE.sopra,cE,'Cartagine',0,-9,'middle','grande').setAttribute('class','ig-v-luogo vis grande');
    gE.insertBefore(gMap,gE.firstChild);
    var tAf=tx(FE.sopra,eb2[0]+eb2[2]/2,eb2[1]+eb2[3]-14,'ig-cb-et vis scuro',"l'Africa resta ai Vandali",'middle'); if(largo(tAf)>eb2[2]-10) tAf.textContent='Africa: ai Vandali'; }

  /* ---------- la regia ---------- */
  S.passo=function(t){
    /* A */
    cls(gA,'vis',t>=300&&t<T.b1-300);
    segui(rF,E.io(fase(t,T.a1+300,T.a1+4400))); segui(rM,E.io(fase(t,T.a3+200,T.a3+2600))); segui(rE,E.io(fase(t,T.a3+800,T.a3+3000))); segui(rE2,E.io(fase(t,T.a3+3000,T.a3+4400)));
    if(F.reg.sardegna){ cls(F.reg.sardegna,'acceso',t>=T.a3+2600); fissa(F.reg.sardegna,'style','fill:'+(t>=T.a3+2600?COLORE_STATO.roma:COLORE_STATO['regno:vandali'])); }
    [pCP,pCT,pTR,pSA].forEach(function(p){ cls(p,'vis',t>=400); }); cls(mCB,'vis',t>=T.a1+4200); cls(avvA,'vis',t>=T.a1+800);
    blocchi.forEach(function(b,ii){ cls(b.g,'vis',t>=b.t); if(b.c){ var f=E.out(fase(t,b.t+200,b.t+2200)); scrivi(b.c,num(Math.round((ii?1300:100000)*f/(ii?10:1000))*(ii?10:1000))); } });
    cls(navNota,'vis',t>=T.a2+1600); if(!largoR) cls(navNota,'vis',t>=T.a2+1600&&lb[3]>110);
    /* B */
    cls(gB,'vis',t>=T.b1-400&&t<T.c1-300); cls(pCTb,'vis',true);
    flottaB.forEach(function(f,ii){ cls(f.g,'vis',t>=T.b1+300+ii*28); cls(f.g,'ferma',t>=T.b2); }); vandB.forEach(function(v,ii){ cls(v,'vis',t>=T.b3+400+ii*120); });
    cls(dist,'vis',t>=T.b1+1600); cls(tFlB,'vis',t>=T.b1+1400&&t<T.b4); cls(tVaB,'vis',t>=T.b3+800); cls(vento,'vis',t>=T.b4+1200); cls(tVento,'vis',t>=T.b4+1600);
    cls(gCal,'vis',t>=T.b3+200); cal.forEach(function(c,ii){ cls(c,'pieno',t>=T.b3+1200+ii*900); }); cls(gOro,'vis',t>=T.b3+3200); cls(gVen,'vis',t>=T.b4+1400);
    /* C */
    cls(gC,'vis',t>=T.c1-300&&t<T.d1-300);
    VC.passo(t);
    SQ.forEach(function(q,ii){ cls(q.g,'vis',t>=q.t&&(ii===SQ.length-1||t<SQ[ii+1].t)); });
    /* D1 */
    cls(gD,'vis',t>=T.d1-300&&t<T.d2-300);
    var u=t-T.d1, qm=u<2300?(Math.floor(Math.max(0,u)/430)&1):u<4000?2:u<4330?3:u<4640?4:u<5500?5:6; D1.im.forEach(function(m,ii){ fissa(m,'opacity',ii===qm?1:0); });      // combatte, si volge a Genzone, si getta, lo spruzzo, resta lo scudo
    fissa(D1.z,'transform','translate('+xy(D1.centro)+') scale('+(1+.1*E.io(fase(t,T.d1,T.d1+5200))).toFixed(4)+') translate('+xy([-D1.centro[0],-D1.centro[1]])+')');
    cls(tGio,'vis',u>=300&&u<4000); cls(tGen,'vis',u>=1000); cls(gTq,'vis',u>=3000);
    /* D2 */
    cls(gE,'vis',t>=T.d2-300); righeE.forEach(function(r,ii){ cls(r,'vis',t>=T.d2+400+ii*900); }); cls(fin,'vis',t>=T.d2+3400); if(gMap) cls(gMap,'vis',t>=T.d2+4200);
  };
  S.dura=T.fin;
  var bt=[T.a1,T.a2,T.a3,T.b1,T.b2,T.b3,T.b4,T.c1,T.c2,T.c3,T.d1,T.d2];
  S.battute=CAPOBON.fasi.map(function(f,ii){ return {t:bt[ii],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   15. I sacchi di Roma a confronto (410, 455, 546)
   Aggiunta il 23 novembre 2026 (gruppo 3). Tre schede affiancate (sul telefono in piedi, una sotto l'altra) con le stesse domande: chi e da dove, quanto durò, che cosa fu preso
   o distrutto; poi una linea del tempo delle fonti (dal sacco all'anno in cui la fonte scrive) e il finale. Fatti, tutti dalla pagina:
   - 410: tappa (terzo assedio in tre anni, Alarico, Orosio tre giorni, Marcellino Comes sei), EVENTI sacco410 (24 agosto, porta Salaria, casa di Sallustio e case vicino alla porta,
     la basilica Emilia «probabilmente», rifugio rispettato a San Pietro e San Paolo, con il commento su Procopio, Guerre III 2), «Il sacco del 410» (SACCO), voci di Girolamo
     (da Betlemme, fra il 410 e il 414, dove arrivano i profughi) e Agostino, riquadro della leggenda (Procopio scrive verso il 550, circa 140 anni dopo); tappa 394 (Orosio scrive
     intorno al 417); leggenda del 451 (Marcellino, cronista del VI secolo);
   - 455: tappa e EVENTI sacco455 (2-16 giugno, quattordici giorni, metà del tetto di bronzo dorato del tempio di Giove), voce e leggenda (Prospero scrive in quei mesi: le ultime righe
     della sua cronaca; papa Leone ottiene di evitare incendi, stragi e torture; migliaia di prigionieri scelti per età o mestiere; il bronzo del palazzo imperiale, secondo Procopio;
     «un saccheggio organizzato»), il commento delle fonti in testa a js/dati.js (Prospero 1375: «cum regina et filiabus eius Cartaginem abducta sunt»), EVENTI africa534 (i tesori
     del Tempio di Gerusalemme presi nel 455, secondo Procopio), il commento di vandali455 in js/scene-tappe.js (la strada verso Porto è uno schema);
   - 546: tappa, voce (Procopio VII 22: un terzo delle mura abbattuto, forse esagerato; la lettera di Belisario, rielaborata; la città «del tutto deserta») e storici («quaranta giorni
     o più», secondo chi proseguì la cronaca di Marcellino Comes; «È difficile che ogni abitante se ne fosse andato»), EVENTI totila546 (17 dicembre, di notte, porta Asinaria,
     incendi in Trastevere), il commento di totila546 in js/scene-tappe.js (Procopio VII 20: quattro Isauri della guardia aprono la porta).
   Schemi, detti nel disegno: le piante (mura, Tevere e porte del modello), la strada dal mare del 455, il campo dei Goti del 410 senza un luogo preciso; i quadratini dei giorni contano
   giorni, non danni; la linea delle fonti mette ogni fonte all'anno in cui scrive secondo la pagina («verso», «intorno», «VI secolo»: le date sono approssimate).
   Lasciato fuori perché la pagina non lo dice: l'anno in cui scrive il continuatore di Marcellino Comes (è sulla linea senza data), quanto durò il saccheggio del 546, i numeri dei morti. */
var SACCHI={ titolo:"I sacchi di Roma a confronto", sotto:"410, 455, 546: quanto durarono, che cosa fu preso, che cosa dicono le fonti",
  fasi:[["Tre sacchi","Roma viene conquistata e saccheggiata nel 410, nel 455 e nel 546. Qui i tre saccheggi sono messi a confronto attraverso le stesse domande."],
    ["410","24 agosto 410: dopo due assedi falliti, i Goti di Alarico entrano da porta Salaria."],
    ["455","Giugno 455: dopo l'assassinio di Valentiniano III, Genserico arriva dal mare con i Vandali. Papa Leone gli va incontro fuori dalle mura."],
    ["546","17 dicembre 546: di notte il re goto Totila entra da porta Asinaria. Secondo Procopio, quattro soldati isauri di guardia gli aprono la porta."],
    ["Quanto durò?","Per il 410 le fonti non concordano: tre giorni secondo Orosio, sei secondo Marcellino Comes."],
    ["Quanto durò?","Nel 455 i Vandali saccheggiano la città per quattordici giorni, dal 2 al 16 giugno."],
    ["Quanto durò?","Per il 546 abbiamo un dato diverso: secondo il cronista che proseguì l'opera di Marcellino Comes, Roma rimane deserta per quaranta giorni o più."],
    ["Che cosa accadde?","410: bruciano le case vicino alla porta e l'abitazione dello storico Sallustio, forse anche la basilica Emilia. Chi si rifugia a San Pietro e a San Paolo viene risparmiato."],
    ["Che cosa accadde?","455: papa Leone ottiene che non ci siano incendi, stragi o torture. Ma i Vandali sottraggono enormi ricchezze: il bronzo del palazzo, metà del tetto dorato del tempio di Giove. Deportano inoltre migliaia di prigionieri."],
    ["Che cosa accadde?","546: Totila abbatte tratti delle mura, incendia una parte di Trastevere e fa allontanare gli abitanti. Vorrebbe distruggere anche i monumenti, ma una lettera di Belisario lo convince a rinunciare."],
    ["Le fonti","Chi lo racconta? Ogni linea collega l'anno del saccheggio all'epoca in cui scrive il suo narratore: alcuni autori scrivono negli stessi mesi, altri più di un secolo dopo."],
    ["Le fonti","Prospero scrive nei mesi del saccheggio del 455. Procopio, consigliere di Belisario, conosce da vicino gli eventi del 546, ma rielabora il testo della lettera che riporta e forse esagera."],
    ["Tre sacchi","Per il 410 le fonti non concordano sulla durata. Nel 455 il saccheggio è organizzato. Dopo il 546 la città si spopola: è improbabile, però, che tutti gli abitanti se ne siano andati."]],
  fonte:"Le scene in tre dimensioni sono ricostruzioni: porte, case, vesti, volti e numero delle persone sono di fantasia, e i colori servono solo a distinguere i tre sacchi. Tappe del 410, del 455 e del 546 di questa pagina, con le voci, i riquadri degli storici e della leggenda e le didascalie della città: Orosio VII 39, Marcellino Comes e il suo continuatore, Procopio (Guerre III 2, III 5, IV 9, VII 20 e 22, nella traduzione inglese di Dewing), Prospero d'Aquitania (Cronaca, 1375), Girolamo. Le piante usano mura, Tevere e porte del modello della città: il campo dei Goti del 410 non ha un luogo preciso, la strada dal mare del 455 e i tratti di mura abbattuti nel 546 sono schemi. Le durate non sono direttamente confrontabili: per il 546 il numero è quello dei giorni in cui la città sarebbe rimasta deserta, non la durata del saccheggio. Nella cronologia delle fonti, gli anni di composizione delle opere sono approssimativi e riprendono quelli della pagina. Per il continuatore di Marcellino non è indicata una data." };
/* Rifatta il 23 dicembre 2026 (l'utente: «i colori delle frecce non si vedono bene con le nuove mini mappe e il grafico dopo ha poco spessore, lo rifarei più chiaro ed un altro formato»): ogni sacco è una scena del plastico a tutto
   palco (src/plastico/sacchi.js), con la pianta di Roma in un angolo e UNA freccia grande nel colore del sacco; la durata è un calendario; le fonti sono barre lunghe quanto gli anni di distanza; sotto, sempre, la tabella dei tre sacchi
   che si riempie. I fatti sono quelli di SACCHI.fasi. Schemi dichiarati: scene, direzione d'arrivo, strada dal mare del 455 */
function disegnaSacchi(svg,S,W,H){
  var TP=window.RM_TOPO; if(!TP||!TP.porte||!TP.mura) return;
  var oriz=W/H>=1.15, basso=oriz&&H<420, tel=!oriz, sm=basso||tel, defs=el('defs',null,svg), fasi=SACCHI.fasi, i;
  var T=[900,6600,12400,18800,25400,31000,36600,43200,51400,60200,68200,75600,82600], tFin=T[12]+7600, C3=['#C25A00','#0E6FC4','#8A2BB8'];
  var SC=[{a:'410',chi:'Alarico e i Goti',giorno:'24 agosto',num:'3 o 6 giorni',det:'Orosio 3, Marcellino Comes 6'},{a:'455',chi:'Genserico e i Vandali',giorno:'2-16 giugno',num:'14 giorni',det:'dal 2 al 16 giugno'},{a:'546',chi:'Totila e i Goti',giorno:'17 dicembre',num:'40 giorni o più',det:'di città deserta, non di saccheggio'}];
  var fh=basso?62:oriz?112:92, SB=[0,0,W,H-fh], yF=SB[3], cp=el('clipPath',{id:'ig-sk-c'},defs); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),rx:5},cp);
  el('rect',{x:0,y:0,width:W,height:H,rx:5,'class':'ig-m-fascia'},svg); var sc=el('g',{'clip-path':'url(#ig-sk-c)'},svg), D='sacchi/', iw=Math.max(W,SB[3]*1.5), ecc=iw-W;      // ecc: quanto la tavola avanza ai lati (telefono in piedi)
  /* tre scene accanto (in fila sul telefono in piedi), per l'inizio e per la fine */
  function trittico(src,foc,sotto,id){ var g=el('g',{'class':'ig-f'},sc), gp=4; src.forEach(function(s,k){ var b=oriz?[k*(W+gp)/3,0,(W+gp)/3-gp,SB[3]]:[0,k*(SB[3]+gp)/3,W,(SB[3]+gp)/3-gp], c=el('clipPath',{id:id+k},defs), q; el('rect',{x:r1(b[0]),y:r1(b[1]),width:r1(b[2]),height:r1(b[3])},c);
      var gg=el('g',{'clip-path':'url(#'+id+k+')'},g); q=quadroPl(gg,D+s,b,foc[k][0],oriz?.5:foc[k][1],0); cls(q.g,'vis',true); var fa=basso?21:oriz?32:22, r=el('rect',{x:r1(b[0]+8),y:r1(b[1]+8),rx:8,'class':'ig-v-targa'},g), ta=tx(g,b[0]+18,b[1]+8+fa*1.05,'ig-v-targa-a',SC[k].a); ta.style.fontSize=fa+'px'; ta.style.fill=C3[k];
      var fs=basso?11.5:oriz?15:13, mw=b[2]-36, te=el('text',{x:r1(b[0]+18),y:r1(b[1]+8+fa*1.05+fs*1.45),'class':'ig-cu-titolo'},g); te.style.fontSize=fs+'px'; var n=avvolgi(te,sotto[k],mw,fs*1.22); r.setAttribute('width',r1(Math.min(b[2]-16,Math.max(largo(ta),largo(te))+20))); r.setAttribute('height',r1(fa*1.05+fs*1.45+(n-1)*fs*1.22+9)); }); return {g:g,zoom:function(){}}; }
  var TRI=[[.42,.7],[.56,.62],[.5,.72]], TR0=trittico(['e410.webp','e455.webp','e546.webp'],TRI,SC.map(function(q){ return q.chi; }),'ig-sk-a'), TR1=trittico(['f410.webp','f455.webp','vuota.webp'],[[.14,.4],[.52,.72],[.42,.72]],['Le fonti divergono sulla durata','Un saccheggio organizzato','Una città spopolata'],'ig-sk-b');
  var E0=quadroPl(sc,D+'e410.webp',SB,tel?.42:.5,.55,.05), E1=quadroPl(sc,D+'e455.webp',SB,tel?.53:.5,.6,.05), E2=quadroPl(sc,D+'e546.webp',SB,tel?.47:.5,.55,.05), F0=quadroPl(sc,D+'f410.webp',SB,tel?0:.5,.5,0), F1=quadroPl(sc,D+'f455.webp',SB,tel?0:.5,.5,0), F2=quadroPl(sc,D+'f546.webp',SB,tel?0:.5,.6,0), VU=quadroPl(sc,D+'vuota.webp',SB,.45,.6,.05);
  var L=[[0,TR0],[T[1],E0],[T[2],E1],[T[3],E2],[T[4],F0],[T[5],F1],[T[6],VU],[T[7],F0],[T[8],F1],[T[9],F2],[T[10],null],[T[12],TR1]], VELO=el('rect',{x:0,y:0,width:W,height:r1(SB[3]),'class':'ig-f ig-sk-velo'},sc);
  /* la targa: anno e che cosa succede */
  var gT=el('g',{'class':'ig-f'},svg), rT=el('rect',{x:10,y:10,rx:9,'class':'ig-v-targa'},gT), fA=basso?21:oriz?32:24, fS=basso?12.5:oriz?16:13, tA=tx(gT,22,10+fA*1.08,'ig-v-targa-a',''), tS=tx(gT,22,10+fA*1.08+fS*1.45,'ig-cu-titolo',''), hT=fA*1.08+fS*1.45+10; tA.style.fontSize=fA+'px'; tS.style.fontSize=fS+'px'; rT.setAttribute('height',r1(hT));
  var TIT=['','Da porta Salaria','Dal mare','Da porta Asinaria, di notte','Quanto durò?','Quanto durò?','Quanto durò?','Che cosa accadde?','Che cosa accadde?','Che cosa accadde?','','',''];
  /* la pianta di Roma con una freccia sola */
  var EX=[-315,-285,335,262], pw=basso?118:oriz?214:134, pk=(pw-10)/(EX[2]-EX[0]), ph=(EX[3]-EX[1])*pk+10, px=W-pw-10, py=10, B=function(p){ return [px+5+(p[0]-EX[0])*pk,py+5+(p[1]-EX[1])*pk]; }, gP=el('g',{'class':'ig-f'},svg);
  el('rect',{x:r1(px),y:py,width:r1(pw),height:r1(ph+(basso?17:oriz?24:19)),rx:9,'class':'ig-v-targa'},gP); var cM=el('clipPath',{id:'ig-sk-m'},defs), cR=el('clipPath',{id:'ig-sk-r'},defs), dm='M'+TP.mura.map(B).map(xy).join('L')+'Z'; el('path',{d:dm},cM); el('rect',{x:r1(px+3),y:py+3,width:r1(pw-6),height:r1(ph-4),rx:6},cR);
  var gm=el('g',{'clip-path':'url(#ig-sk-r)'},gP), gi=el('g',{'clip-path':'url(#ig-sk-m)'},gm); romaAlto(gi,B,410,'carta'); el('path',{d:dm,'class':'ig-sk-chiaro'},gi); el('polyline',{points:TP.fiume.filter(function(p){ return p[1]>EX[1]-60&&p[1]<EX[3]+60; }).map(B).map(xy).join(' '),'class':'ig-sk-fiume','stroke-width':basso||tel?2.4:3.6},gm); el('path',{d:dm,'class':'ig-sk-mura','stroke-width':sm?1.6:2.4},gm);
  var FR=[[TP.porte['Porta Salaria'],[-.62,.78],'porta Salaria'],[TP.porte['Porta Portese'],[.82,-.57],'dal mare: schema'],[TP.porte['Porta Asinaria'],[-.93,-.37],'porta Asinaria']].map(function(q,k){ var b=B(q[0]), u=q[1], n=[-u[1],u[0]], l=basso?30:oriz?56:36, h=l*.24, a=[b[0]-u[0]*l,b[1]-u[1]*l], g=el('g',{'class':'ig-f'},gm);
    while(l>18&&(a[0]<px+8||a[0]>px+pw-8||a[1]<py+8||a[1]>py+ph-6)){ l-=2; a=[b[0]-u[0]*l,b[1]-u[1]*l]; } var P=function(s,w){ return [a[0]+u[0]*l*s+n[0]*w,a[1]+u[1]*l*s+n[1]*w]; }, pf=el('path',{'class':'ig-sk-fr',fill:C3[k]},g); el('circle',{cx:r1(b[0]),cy:r1(b[1]),r:sm?3:4.6,'class':'ig-sk-porta'},g);
    var tl=tx(gP,px+pw/2,py+ph+(basso?8:oriz?13:10),'ig-sk-et ig-f',q[2],'middle'); tl.style.fill=C3[k]; tl.style.fontSize=(basso?11:oriz?14.5:12)+'px';
    return {g:g,t:tl,a:function(f){ var e=Math.max(.3,f), m=e-.36; pf.setAttribute('d','M'+[P(0,-h*.42),P(Math.max(0,m),-h*.5),P(Math.max(0,m),-h*1.15),P(e,0),P(Math.max(0,m),h*1.15),P(Math.max(0,m),h*.5),P(0,h*.42)].map(xy).join('L')+'Z'); }}; });
  /* cartellini sulle scene: testo, lato, punto della tavola, quando, quanto sotto il punto */
  function cartello(testo,lato,giu){ var fs=sm?12.5:16, h=sm?23:30, g=el('g',{'class':'ig-fum'},svg), ln=el('path',{'class':'ig-fum-linea'},g), pt=el('circle',{r:sm?3.6:4.6,'class':'ig-fum-punto'},g), bx=el('g',null,g), fo=el('rect',{rx:7,height:h,'class':'ig-fum-fondo'},bx), t=tx(bx,sm?9:12,h*.68,'ig-fum-t',testo), w; t.style.fontSize=fs+'px'; w=largo(t)+(sm?18:24); fo.setAttribute('width',r1(w));
    g.metti=function(x,y){ var dx=lato==='sx'?-1:1, d=sm?30:44, X=clamp(x+dx*d-(dx<0?w:0),6,W-w-6), Y=clamp(giu?y+giu*(sm?1:1.35):y-h-(sm?16:24),6,SB[3]-h-6), ax=clamp(x,X,X+w), ay=giu?Y:Y+h; pt.setAttribute('cx',r1(x)); pt.setAttribute('cy',r1(y)); fissa(bx,'transform','translate('+r1(X)+','+r1(Y)+')'); ln.setAttribute('d','M'+r1(x)+' '+r1(y)+' L'+r1(ax)+' '+r1(ay)); }; return g; }
  var FU=[[1,E0,'I Goti di Alarico','dx',.62,.7],[2,E1,'Papa Leone','sx',.44,.62],[2,E1,'Genserico','dx',.6,.6],[3,E2,'Quattro guardie isauriche','sx',.445,.57],[3,E2,'I Goti di Totila','sx',.3,.78],
    [7,F0,'Le case vicino alla porta','dx',.17,.42,0],[7,F0,'E la casa di Sallustio','dx',.17,.12,0,24],[7,F0,'In chiesa si è al sicuro','sx',.72,.6,1],[8,F1,'Metà del tetto dorato','dx',.12,.06,0,24],[8,F1,'Il bronzo del palazzo','sx',.77,.68,.75,38],[8,F1,'Migliaia di prigionieri','sx',.6,.585,1],[9,F2,'Mura abbattute a tratti','dx',.3,.37,0],[9,F2,'Gli abitanti devono andarsene','sx',.83,.62,1]].map(function(q,j,A){ var o=A.slice(0,j).filter(function(z){ return z[0]===q[0]; }).length, tot=A.filter(function(z){ return z[0]===q[0]; }).length; return {i:q[0],q:q[1],a:q[4],c:q[5],pan:q[6],n:o,tot:tot,f:cartello(q[2],q[3],q[7])}; });
  /* la lettera di Belisario e l'incendio di Trastevere: a parole, non nella scena */
  function carta(x,y,w,s,fq){ var g=el('g',{'class':'ig-f'},svg), r=el('rect',{x:r1(x),y:r1(y),width:r1(w),rx:9,'class':'ig-v-targa'},g), t=el('text',{x:r1(x+12),y:r1(y+fq+8),'class':'ig-cu-nota'},g); t.style.fontSize=fq+'px'; var n=avvolgi(t,s,w-24,fq*1.22); r.setAttribute('height',r1((n-1)*fq*1.22+fq+18)); return g; }
  var fq=basso?12.5:oriz?16:13.5, wk=basso?200:oriz?290:W*.47, LET=carta(W-wk-10,10,wk,'I monumenti restano: una lettera di Belisario convince Totila a fermarsi.',fq), PAX=carta(W-wk-10,10+hT+8,wk,'Niente incendi, stragi o torture: lo ottiene papa Leone.',fq), EMI=carta(W-wk-10,10,wk,'Forse brucia anche la basilica Emilia, nel Foro.',fq);
  /* il calendario */
  function calendario(k,righe,nota){ var g=el('g',{'class':'ig-f'},svg), cw=basso?W-24:oriz?Math.min(W-60,640):W-20, x=(W-cw)/2, mx=Math.max.apply(null,righe.map(function(r){ return r.cols; })), testa=righe[0].n?(basso?96:oriz?170:0):0, q=Math.min((cw-32-testa)/mx-5,basso?34:oriz?58:44), R=[], y=basso?10+hT+6:oriz?SB[3]*.24:10+hT+14, y0=y; y+=basso?10:18;
    var rr=el('rect',{x:r1(x),y:r1(y0),width:r1(cw),rx:12,'class':'ig-v-targa'},g); righe.forEach(function(r){ var tit=null, nr=Math.ceil(r.g/r.cols), xx=x+16+testa; if(r.n){ if(testa){ var tt=el('text',{x:r1(x+16),y:r1(y+q*.5+(basso?-1:1)),'class':'ig-cu-titolo'},g); tt.style.fontSize=(basso?12.5:16)+'px'; avvolgi(tt,r.n,testa-10,basso?14:19); } else { tit=tx(g,x+16,y+12,'ig-cu-titolo',r.n); tit.style.fontSize='14px'; y+=21; } } else xx=x+(cw-(r.cols*(q+5)-5))/2;
      for(var j=0;j<r.g;j++){ var a=xx+(j%r.cols)*(q+5), b=y+Math.floor(j/r.cols)*(q+5), c=el('g',{'class':'ig-sk-g'+(k===2?' vuoto':'')},g); c.style.setProperty('--c',C3[k]); el('rect',{x:r1(a),y:r1(b),width:r1(q),height:r1(q),rx:r1(q*.14),'class':'ig-sk-g-f'},c); if(q>20) el('path',{d:'M'+r1(a)+' '+r1(b+q*.24)+' V'+r1(b+q*.14)+' a'+r1(q*.14)+' '+r1(q*.14)+' 0 0 1 '+r1(q*.14)+' '+r1(-q*.14)+' H'+r1(a+q*.86)+' a'+r1(q*.14)+' '+r1(q*.14)+' 0 0 1 '+r1(q*.14)+' '+r1(q*.14)+' V'+r1(b+q*.24)+' Z','class':'ig-sk-g-t'},c); var tn=tx(c,a+q/2,b+q*(q>20?.8:.72),'ig-sk-g-n',String(j+1),'middle'); tn.style.fontSize=r1(q*(q>20?.48:.54))+'px'; R.push(c); } y+=nr*(q+5)+(basso?5:11); });
    var tn=el('text',{x:r1(W/2),y:r1(y+(basso?9:14)),'text-anchor':'middle','class':'ig-cu-nota'},g); tn.style.fontSize=(basso?13:oriz?18:14.5)+'px'; var nn=avvolgi(tn,nota,cw-30,basso?15:oriz?22:17.5); rr.setAttribute('height',r1(y+(basso?9:14)+(nn-1)*(basso?15:oriz?22:17.5)+(basso?9:15)-y0)); return {g:g,R:R}; }
  var CAL=[calendario(0,[{n:'Orosio: tre giorni',g:3,cols:tel?7:6},{n:'Marcellino Comes: sei giorni',g:6,cols:tel?7:6}],'Le due fonti non concordano.'),calendario(1,[{g:14,cols:basso?14:7}],'Quattordici giorni di saccheggio, dal 2 al 16 giugno.'),calendario(2,[{g:40,cols:basso?20:10}],'Quaranta giorni o più di città deserta: non è la durata del saccheggio.')];
  /* le fonti: una riga per autore, la barra è lunga quanto gli anni fra il sacco e chi scrive (anni e giudizi della pagina) */
  var gF=el('g',{'class':'ig-f'},svg), AUT=[[0,'Girolamo','da Betlemme',0,4,'entro 4 anni'],[0,'Orosio','tre giorni',7,7,'7 anni dopo'],[0,'Marcellino Comes','sei giorni',108,124,'circa 110-125 anni dopo'],[0,'Procopio','la casa di Sallustio',140,140,'circa 140 anni dopo'],[1,'Prospero','la cronaca',0,0,'in quei mesi'],[1,'Procopio','il tetto, il bronzo',95,95,'circa 95 anni dopo'],[2,'Procopio','consigliere di Belisario',4,4,'circa 4 anni dopo'],[2,'Continuatore di Marcellino','la città deserta',null,null,'non si sa quando']];
  var ft=basso?22:oriz?46:38, gapG=basso?5:oriz?14:9, rhF=(SB[3]-ft-(basso?4:12)-2*gapG)/8, xN=basso?12:oriz?76:12, wN=basso?172:oriz?250:0, xB=oriz?xN+wN:14, wB=W-xB-(basso?134:oriz?182:14), RF=[], yy=ft; var tF=tx(gF,oriz&&!basso?20:12,basso?16:oriz?31:25,'ig-cu-titolo','Quanti anni dopo scrive chi racconta?'); tF.style.fontSize=(basso?13.5:oriz?21:16)+'px'; tF.style.fill='#7E1F2D';
  AUT.forEach(function(q,j){ if(j&&AUT[j-1][0]!==q[0]) yy+=gapG; var g=el('g',{'class':'ig-sk-au'},gF), c=C3[q[0]], primo=!j||AUT[j-1][0]!==q[0], ng=AUT.filter(function(z){ return z[0]===q[0]; }).length; if(primo){ var fo=el('rect',{x:oriz&&!basso?12:6,y:r1(yy),width:r1(W-(oriz&&!basso?24:12)),height:r1(rhF*ng),rx:8,'class':'ig-sk-gruppo'},gF); gF.insertBefore(fo,gF.firstChild); fo.style.stroke=c; if(oriz&&!basso){ var ty=tx(gF,22,yy+rhF*ng/2+8,'ig-v-targa-a',SC[q[0]].a); ty.style.fontSize='23px'; ty.style.fill=c; } }
    var cy=yy+rhF/2, hb=basso?10:oriz?Math.min(20,rhF*.36):9, by=oriz?cy-hb/2:cy+rhF*.12, tn=tx(g,xN+(oriz?0:6),oriz?(basso?cy+4:cy-1):cy-rhF*.06,'ig-cu-titolo',(sm?SC[q[0]].a+' · ':'')+(basso&&j===7?'Contin. di Marcellino':q[1])); tn.style.fontSize=(basso?12:oriz?16:13)+'px'; if(sm) tn.style.fill=c; if(basso&&largo(tn)>wN-8) tn.style.fontSize='10.5px'; if(!basso&&oriz){ var td=tx(g,xN,cy+17,'ig-cu-nota',q[2]); td.style.fontSize='14.5px'; }
    var k=(wB-(tel?6:0))/190, x0=xB+(tel?4:0), w0=q[3]==null?0:Math.max(hb*.7,q[4]*k), b=null; el('rect',{x:r1(x0),y:r1(by),width:r1(190*k),height:hb,rx:hb/2,'class':'ig-sk-letto'},g); if(q[3]!=null){ b=el('rect',{x:r1(x0),y:r1(by),width:1,height:hb,rx:hb/2,fill:c},g); if(q[4]>q[3]+20) el('rect',{x:r1(x0+q[3]*k),y:r1(by),width:r1((q[4]-q[3])*k),height:hb,rx:hb/2,'class':'ig-sk-incerta'},g); }
    var tr=tx(g,oriz?x0+190*k+10:W-20,oriz?cy+5:cy-rhF*.06,'ig-sk-dopo',q[5],oriz?'start':'end'); tr.style.fontSize=(basso?11.5:oriz?15:12)+'px'; RF.push({g:g,b:b,w:w0}); yy+=rhF; });
  /* la tabella dei tre sacchi, sotto */
  var pad=basso?6:oriz?12:6, gp=basso?6:oriz?10:5, cw=(W-2*pad-2*gp)/3, TB=SC.map(function(q,k){ var x=pad+k*(cw+gp), y=yF+(basso?5:8), h=fh-(basso?9:15), g=el('g',{'class':'ig-sk-tab'},svg); g.style.setProperty('--c',C3[k]); el('rect',{x:r1(x),y:r1(y),width:r1(cw),height:r1(h),rx:8,'class':'ig-sk-tab-f'},g); var fa=basso?17:oriz?27:19, ta=tx(g,x+9,y+fa*1.02+(oriz&&!basso?4:3),'ig-v-targa-a',q.a), la=largo(ta); ta.style.fontSize=fa+'px'; ta.style.fill=C3[k]; la=largo(ta);
    if(oriz){ var tc=tx(g,x+9+la+9,y+fa*1.02+(basso?1:2),'ig-m-chi-t',q.chi); tc.style.fontSize=(basso?11:14)+'px'; if(largo(tc)>cw-la-26){ tc.textContent=q.chi.split(' ')[0]; } }
    else { var t2=tx(g,x+9,y+fa+17,'ig-m-chi-t',q.chi.split(' ')[0]); t2.style.fontSize='12px'; }
    var gn=el('g',{'class':'ig-f'},g), fn=basso?14:oriz?20:13, tn=tx(gn,x+9,y+(basso?36:oriz?60:54),'ig-sk-num',q.num); tn.style.fontSize=fn+'px'; tn.style.fill=C3[k]; while(largo(tn)>cw-14&&fn>9.5){ fn-=.5; tn.style.fontSize=fn+'px'; } var td=el('text',{x:r1(x+9),y:r1(y+(basso?48:oriz?79:67)),'class':'ig-m-chi-t'},gn); if(tel) avvolgi(td,['fonti discordi','2-16 giugno','di città deserta'][k],cw-12,10.5); else td.textContent=basso?['Orosio 3, M. Comes 6','dal 2 al 16 giugno','di città deserta'][k]:q.det; td.style.fontSize=(basso?10.5:oriz?13:10.5)+'px'; var fd=basso?10.5:oriz?13:10.5; while(!tel&&largo(td)>cw-14&&fd>9.5){ fd-=.5; td.style.fontSize=fd+'px'; }
    var gg=el('g',{'class':'ig-f'},g), t1=tx(gg,x+9,y+(basso?39:oriz?62:55),'ig-m-chi-t',basso||tel?q.giorno:'entrano: '+q.giorno); if(k===1&&oriz&&!basso) t1.textContent=q.giorno; t1.style.fontSize=(basso?11.5:oriz?15:11.5)+'px';
    return {g:g,n:gn,gi:gg}; });
  var visto=-1;
  S.passo=function(t){ var i=0, k=0; T.forEach(function(x,q){ if(t>=x) i=q; }); L.forEach(function(q,h){ if(t>=q[0]) k=h; }); var cur=L[k][1], prev=k?L[k-1][1]:null, qi=i>=1&&i<=9?(i-1)%3:-1, f=E.io(fase(t,L[k][0],(L[k+1]||[tFin])[0]-400));
    [TR0,TR1,E0,E1,E2,F0,F1,F2,VU].forEach(function(q){ cls(q.g,'vis',q===cur||(q===prev&&t<L[k][0]+900)); }); if(cur&&cur.p&&i<10) cur.zoom(f,tel&&i>=7?-ecc*E.io(fase(t,T[i]+2600,T[i]+5200)):0);
    cls(VELO,'vis',i>=4&&i<=6); cls(gT,'vis',i>=1&&i<=9); cls(gF,'vis',i===10||i===11); cls(gP,'vis',i>=1&&i<=3);
    FR.forEach(function(q,j){ var v=i===j+1; cls(q.g,'vis',v); cls(q.t,'vis',v); if(v) q.a(E.out(fase(t,T[i]+900,T[i]+2600))); });
    FU.forEach(function(q){ var v=false, dx=0; if(q.i===i){ var da=T[i]+(i<=3?2400:900)+q.n*(tel?2200:1400); if(tel&&i>=7){ var p=E.io(fase(t,T[i]+2600,T[i]+5200)); dx=-ecc*p; var z=q.pan||0; v=z===0?(t>=T[i]+500&&t<T[i]+3000):t>=T[i]+4700+(z===1?900:0); if(z===0&&i===7) v=v&&(q.n===0?t<T[i]+1700:t>=T[i]+1750); if(i===8&&z===.75) v=t>=T[i]+4300&&t<T[i]+6200; if(i===8&&z===1) v=t>=T[i]+6250; } else v=t>=da&&(!tel||q.n===q.tot-1||t<da+2150); if(v){ var P=q.q.p(q.a,q.c); q.f.metti(P[0]+dx,P[1]); } } cls(q.f,'vis',v); });
    cls(EMI,'vis',i===7&&t>=T[7]+4600); cls(PAX,'vis',i===8&&t>=T[8]+(tel?5400:3600)); cls(LET,'vis',i===9&&t>=T[9]+4200);
    CAL.forEach(function(q,j){ var v=i===4+j; cls(q.g,'vis',v); if(v){ var n=q.R.length, u=fase(t,T[i]+800,T[i]+(j===2?3600:3200))*n; q.R.forEach(function(c,h){ cls(c,'acceso',h<u); }); } });
    RF.forEach(function(q,j){ var u=E.out(fase(t,T[10]+500+j*420,T[10]+1500+j*420)); if(q.b) fissa(q.b,'width',r1(Math.max(1,q.w*u))); cls(q.g,'spento',i===11&&j!==4&&j!==6); });
    TB.forEach(function(q,j){ cls(q.g,'ora',qi===j||i===11&&j>0); cls(q.g,'spento',qi>=0&&qi!==j); cls(q.n,'vis',t>=T[4+j]+2600); cls(q.gi,'vis',t<T[4+j]+2400); });
    if(i!==visto){ visto=i; if(qi>=0){ scrivi(tA,SC[qi].a+(i<=3&&!basso?'':'')); tA.style.fill=C3[qi]; scrivi(tS,i<=3?TIT[i]:TIT[i]); var lw=Math.max(largo(tA),largo(tS))+24; rT.setAttribute('width',r1(lw)); fissa(gT,'transform',i===8?'translate('+r1(W-20-lw)+',0)':'translate(0,0)'); } }      // nel 455 la targa va a destra: a sinistra c'è il tetto dorato
  };
  S.dura=tFin; S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   16. Gli acquedotti tagliati (537)
   Aggiunta il 23 novembre 2026 (gruppo 3). La pianta di Roma è quella del modello: mura, Tevere e quote del terreno da RM_TOPO (il rilievo si ombreggia qui da RM_TOPO.quote), i cinque
   acquedotti con i punti di LINEE in js/mura.js (Claudia con gli archi neroniani, Marcia-Tepula-Giulia, Vergine, Traiana, Antoniniano: tracciati e quote sono una ricostruzione, come dice
   il commento là), i sette campi del 537 da CAMPI in js/eventi.js (davanti alle porte Flaminia, Pinciana, Salaria, Nomentana, Tiburtina, Prenestina e nel campo di Nerone: posizioni
   del modello), le terme, la Meta Sudans, i mulini e San Pietro dalle posizioni di js/monumenti.js. Fatti, tutti dalla pagina:
   - tappa del 537 (i Goti tagliano tutti gli acquedotti; senz'acqua le grandi terme non possono più funzionare; alcuni acquedotti tornano, le terme restano chiuse); EVENTI assedio537
     (marzo 537 - marzo 538, Vitige, un anno e nove giorni, sette accampamenti); intermezzo «La città» del 590 (i quattordici acquedotti, i mulini galleggianti di Belisario, le
     sepolture nelle terme abbandonate nel VI e VII secolo); commento delle fonti (Procopio V 19, 13: i quattordici acquedotti);
   - schede: acquedotti («Undici condotti rifornivano d'acqua le terme, le fontane e i mulini»; Prammatica Sanzione del 554, che «da sola non documenta» i lavori; Gregorio Magno,
     gennaio 602; Adriano I e i quattro acquedotti: la Sabbatina, l'antica Traiana, interrotta da vent'anni con cento arcate crollate, che riporta l'acqua a San Pietro e ai mulini
     del Gianicolo; la Iovia, «forse un ramo della Marcia»; la Claudia al Laterano; la Vergine per quasi tutta la città; il 776 circa è una stima), mulini (Procopio: coppie di barche
     subito a valle di un ponte, la ruota fra le due barche; probabilmente ponte Sisto; mulini di questo tipo fino al 1870), terme di Traiano, Caracalla («non riapriranno»), Diocleziano,
     Tito e Costantino (nel modello chiudono nel 537), metasudans (la fontana dipendeva dagli acquedotti; la data è dedotta), CERTEZZA dei mulini (numero, posizione e aspetto: ipotesi);
   - tappa del 493 (Teodorico vieta di deviare l'acqua degli acquedotti); voce del 780 (Liber Pontificalis, vita di Adriano I).
   Schemi, detti nel disegno: i tracciati degli acquedotti, i punti dei tagli (le fonti non dicono dove), le posizioni dei campi, i mulini galleggianti (numero e forma), l'acqua che si
   svuota e torna. Che la Iovia sia la Marcia è l'ipotesi del modello (dal 27 novembre 2026, come js/mura.js; prima era l'Antoniniano): è detto. Lasciato fuori perché la pagina non lo dice: che cosa fecero i Romani agli
   sbocchi degli acquedotti, quali acquedotti funzionassero fra il 538 e il 776, i nomi degli altri condotti. Le cifre (undici, quattordici per Procopio, diciannove coi rami) vengono dalla scheda degli acquedotti, messa d'accordo il 23 novembre 2026. */
var ACQUEDOTTI={ titolo:"Gli acquedotti, tagliati e riparati", sotto:"537: i Goti fermano l'acqua di Roma. Verso il 776 papa Adriano I ne fa riparare quattro",      // titolo per le due tappe, 537 e 780 (24 novembre 2026)
  fasi:[["Prima","Gli acquedotti portano a Roma l'acqua per le terme, le fontane e i mulini. I grandi acquedotti sono undici; un catalogo del IV secolo ne elenca diciannove contando anche le diramazioni. Procopio ne conta quattordici."],
    ["493","Il re goto Teodorico, che governa l'Italia, vieta di deviare l'acqua degli acquedotti."],
    ["Marzo 537","Il re goto Vitige assedia Roma, difesa da Belisario. I Goti allestiscono sette accampamenti: sei davanti alle porte fra il nord e l'est, uno oltre il Tevere."],
    ["537","I Goti tagliano tutti gli acquedotti che riforniscono la città."],
    ["537","Senz'acqua, le grandi terme non possono più funzionare. Anche le fontane dipendono dagli acquedotti."],
    ["537","Si fermano i mulini del Gianicolo: l'acqua dell'acquedotto forniva la forza necessaria a far girare le macine del grano."],
    ["Belisario","Per continuare a macinare il grano, Belisario fa ormeggiare sul Tevere coppie di barche, subito dopo un ponte nel senso della corrente. Tra le due barche, la corrente aziona una ruota collegata alla macina."],
    ["Marzo 538","L'assedio dura un anno e nove giorni."],
    ["554","Con la Prammatica Sanzione, un provvedimento imperiale, Giustiniano conferma i fondi per riparare gli acquedotti. La legge non dice però se i lavori siano stati eseguiti."],
    ["602","Nel gennaio 602 papa Gregorio Magno scrive che gli acquedotti sono così trascurati da rischiare di andare in rovina del tutto."],
    ["verso il 776","Papa Adriano I fa riparare quattro acquedotti. L'anno è stimato dagli studiosi: la fonte non indica una data precisa."],
    ["verso il 776","La Sabbatina, l'antico acquedotto Traiano, era interrotta da vent'anni e aveva cento arcate crollate. Dopo la riparazione, l'acqua torna a San Pietro e ai mulini del Gianicolo."],
    ["verso il 776","L'acquedotto Claudio torna a rifornire il Laterano. L'acqua Vergine serve di nuovo quasi tutta la città. Viene ripristinata anche la Iovia: alcuni studiosi la identificano con l'acquedotto Marcio, altri con una sua diramazione."],
    ["Dopo","Le grandi terme, invece, restano chiuse: nel VI e nel VII secolo alcune vengono usate anche per seppellire i morti. I mulini sulle barche resteranno sul Tevere fino al 1870."]],
  fonte:"Tappe del 493, del 537 e del 780 e intermezzo «La città» di questa pagina; schede degli acquedotti, dei mulini, della Meta Sudans e delle terme; Procopio, Guerre V 19 (i quattordici acquedotti, i mulini sulle barche); Prammatica Sanzione, capitolo 25; Gregorio Magno, Registro XII, 6; Liber Pontificalis, vita di Adriano I. Il numero degli acquedotti varia secondo il criterio di conteggio: undici grandi acquedotti, diciannove includendo le diramazioni in un catalogo del IV secolo, quattordici secondo Procopio nel 537. Le fonti consultate non spiegano il dato di Procopio. La pianta è quella del modello della città: i percorsi degli acquedotti e le loro altezze sono una ricostruzione, i punti in cui i Goti li tagliarono non sono noti (i tagli sono segnati fuori dalle mura come schema), come non sono note le posizioni esatte dei sette accampamenti. Che la Iovia sia la Marcia è l'ipotesi seguita dal modello, come nella città in 3D; altri studiosi la riconoscono nel ramo costruito da Caracalla per le sue terme. I mulini sulle barche sono disegnati come li descrive Procopio: numero, forma e posizione precisa sono ipotesi. Gli anni dei restauri di Adriano I sono una stima." };
function disegnaAcquedotti(svg,S,W,H){
  var TP=window.RM_TOPO; if(!TP||!TP.mura||!TP.quote) return;
  var oriz=W/H>=1.15, piccolo=oriz&&W<700, pieno=true, pad=oriz?14:8, defs=el('defs',null,svg), fasi=ACQUEDOTTI.fasi, i;
  var T=[1300,6600,10400,15400,20400,25000,29800,37600,41600,46200,51000,55600,61400,67600], tFin=T[13]+6800;
  /* 23 dicembre 2026, secondo giro: la pianta occupa tutto il suo lato del palco (a sinistra, o in alto sul telefono) e la scena in 3D tutto l'altro; i dati stanno in un cartiglio sopra la pianta */
  /* terzo giro: immagine e pianta in alto, FASCIA chiara in basso con anno, stato, gocce e le quattro voci */
  var oz=oriz&&H>=420, fh=oz?78:oriz?42:60, Ht=H-fh, mb, sb, ew=580, EXT, SUF=oz?'':'-v';
  if(oriz){ mb=[0,0,Math.round(W*.5),Ht]; sb=[mb[2]+pad,pad,W-mb[2]-2*pad,Ht-2*pad]; }
  else { var hm=Math.round(Ht*.48); mb=[0,0,W,hm]; sb=[pad,hm+pad,W-2*pad,Ht-hm-2*pad]; }
  var zh=ew*mb[3]/mb[2], zc=44, x0=-310; if(!oriz){ zh=460; ew=zh*mb[2]/mb[3]; x0=-40-ew/2; } EXT=[x0,zc-zh/2,x0+ew,zc+zh/2]; var eh=zh;
  var k=mb[2]/ew, B=function(p){ return [mb[0]+(p[0]-EXT[0])*k, mb[1]+(p[1]-EXT[1])*k]; };
  var cp=el('clipPath',{id:'ig-aq-clip'},defs); el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:0},cp);
  var tav=el('g',{'class':'ig-aq-tavola'},svg), carta=el('g',{'clip-path':'url(#ig-aq-clip)'},tav);
  el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),'class':'ig-aq-fondo'},carta);
  /* il rilievo, ombreggiato dalle quote del modello (luce da nord-ovest) */
  if(false) try{ var Q=TP.quote, cw=Math.round(Math.min(560,mb[2])), ch=Math.round(cw*eh/ew), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; var cx=cv.getContext('2d'), im=cx.createImageData(cw,ch);
    var quota=function(x,z){ var c=(x-Q.x0)/Q.dx, r=(Q.z0-z)/Q.dz; c=clamp(c,0,Q.colonne-1.001); r=clamp(r,0,Q.righe-1.001); var c0=Math.floor(c), r0=Math.floor(r), fc=c-c0, fr=r-r0, n=r0*Q.colonne+c0;
      return ((Q.q[n]*(1-fc)+Q.q[n+1]*fc)*(1-fr)+(Q.q[n+Q.colonne]*(1-fc)+Q.q[n+Q.colonne+1]*fc)*fr)/10; };
    var px=ew/cw;
    for(var yy=0;yy<ch;yy++) for(var xx=0;xx<cw;xx++){ var X0=EXT[0]+xx*px, Z0=EXT[1]+yy*px, e=quota(X0,Z0), gx=(quota(X0+px*2,Z0)-quota(X0-px*2,Z0))/(px*40), gz=(quota(X0,Z0+px*2)-quota(X0,Z0-px*2))/(px*40);
      var sh=clamp(.5-(gx*-1+gz*-1)*3.2,0,1), alto=clamp(e/45,0,1), o=(yy*cw+xx)*4;
      im.data[o]=Math.round(238+alto*10-(1-sh)*52); im.data[o+1]=Math.round(229+alto*6-(1-sh)*56); im.data[o+2]=Math.round(208-alto*10-(1-sh)*60); im.data[o+3]=255; }
    cx.putImageData(im,0,0); href(el('image',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),preserveAspectRatio:'none','class':'ig-aq-rilievo'},carta),cv.toDataURL('image/png')); }catch(err){}
  var VEDA=[300,410,550,800].map(function(a){ return romaAlto(carta,B,a,'carta'); }); VEDA.forEach(function(g){ g.setAttribute('class','ig-roma-alto ig-aq-anno'); });      // la città del modello cambia con gli anni (23 dicembre 2026)
  el('polyline',{points:TP.fiume.map(B).map(xy).join(' '),'class':'ig-aq-tevere-a'},carta); el('polyline',{points:TP.fiume.map(B).map(xy).join(' '),'class':'ig-aq-tevere'},carta);
  el('path',{d:'M'+TP.mura.map(B).map(xy).join('L')+'Z','class':'ig-aq-mura'},carta);
  /* gli acquedotti del modello (js/mura.js, LINEE): Claudia, Marcia, Vergine, Traiana, Antoniniano */
  /* i tracciati sono quelli della città in 3D (LINEE in js/mura.js, rifatti il 24 novembre 2026 su OpenStreetMap): la Claudia arriva a porta Maggiore e prosegue con gli archi
     neroniani sul Celio; la Marcia segue le mura fino a porta Tiburtina; la Vergine finisce al suo castello nel Campo Marzio */
  /* 27 novembre 2026, notte: ricopiati da LINEE di js/mura.js dopo la verifica linea per linea (solo i tratti in vista: i sotterranei non si disegnano nemmeno là). La Claudia ha il
     ramo fino alla piscina dietro gli Horti Pallantiani (prima finiva sopra porta Maggiore) e torna fino al Patriarchio; verso i trofei di Mario va un ramo,
     che non torna (fino al 30 novembre 2026 era della Marcia e della Giulia; dal 1° dicembre dell'Aniene Nuovo, che corre sulle arcate della Claudia: Ashby 1935, p. 297); la Vergine segue le arcate nuove dall'arco del Nazareno a quello di Claudio. La Iovia è la Marcia, come nella città in 3D (Platner e Ashby): torna lei, non l'Antoniniano */
  var LINEE=[{n:'Claudia',p:[[436,228.2],[423.5,210.9],[412.2,177.7],[397.1,139.7],[389.3,127.2],[376.9,101.4],[350.6,75],[336,70.6],[318,63.4],[302.1,56.8],[275.9,40.7],[264.9,29.7],[244.9,17.4],[241,16.6],[234.6,18.1],[226,22],[220,27],[208,36.3],[204.5,39.3],[196.2,45.7],[186,51.3],[176.9,54.4],[156.7,57.1],[120,70],[110,73.6],[101,77.6],[94,80.4],[87.1,81.7],[82.16,76.83],[76.1,71.7],[70,66.7],[37,60.4],[32,59.4],[26,54]],r:23,taglio:[302.1,56.8],
      ramo:{p:[[244.9,17.4],[248.12,11.04],[249.48,8.36],[246.6,4.4],[242.5,-4.5],[238.3,-14.4]],torna:true},
      ramo2:{p:[[237.65,-14.66],[181.5,-36.9],[153.34,-30.7]],torna:false}},      // 4 dicembre 2026: dalla faccia della piscina alla faccia dei trofei, come in js/mura.js. 1° dicembre 2026: il ramo dei trofei di Mario è dell'Aniene Nuovo (Ashby 1935, p. 297), non della Giulia: parte dalla piscina della Claudia e non torna, come in js/mura.js
    {n:'Marcia',p:[[436,224],[423,207],[413.5,176.5],[398.5,138.5],[390.5,126],[378,100.2],[351.6,73.8],[337,69.4],[319,62.2],[303,55.6],[277,39.5],[262,21],[253.5,6.5],[247.55,2.85],[241.1,-12.3],[209.8,-50.8],[205.75,-59.46]],r:17,taglio:[351.6,73.8]},
    {n:'Vergine',p:[[-5.5,-126],[-12.65,-113.2],[-13.7,-111.55],[-13.5,-106.5],[-11.4,-99],[-10.6,-94],[-11.5,-88.5],[-17,-83.5],[-24,-79.5],[-32.7,-76.41],[-34.138,-75.987],[-35.482,-75.593],[-36.92,-75.17],[-48.6,-73.9]],r:14,taglio:[-9.1,-119.6]},
    /* 4 dicembre 2026: nella città in 3D la Traiana corre tutta sotto terra e non si vede (js/mura.js); qui resta il suo percorso, perché la storia del 537 passa per i mulini */
    {n:'Traiana',p:[[-382,40.2],[-356.4,40.6],[-348.3,38.3],[-327.1,38.4],[-305.4,39.4],[-288.4,40.1],[-266.4,38.4],[-251,44.2],[-242.7,50.7],[-236.7,56],[-229.9,57.6],[-222,55.1],[-206,51.5],[-195.3,48.7],[-183,38],[-160,33]],r:7,taglio:pieno?[-305.4,39.4]:[-356.4,40.6]},
    {n:'Antoniniano',p:[[175.4,200.9],[134.3,207.9],[133.1,208.15],[62.53,174.83],[55.41,167.23]],r:0,taglio:[154.5,204.5]}];      // gli ultimi due punti dell'Antoniniano come in js/mura.js (11 dicembre 2026: prima (68; 175) e (53,5; 165,7), spostati con le terme di Caracalla; passo 2.1 bis (a): (62,53; 174,83) e (55,41; 167,23), dietro il recinto fino alle cisterne)
  var gL=el('g',null,carta);
  LINEE.forEach(function(l,j){ var tr=function(r){ return r?' M'+r.p.map(B).map(xy).join(' L'):''; }, dR=tr(l.ramo), pts=l.p.map(B), d='M'+pts.map(xy).join(' L')+dR+tr(l.ramo2);      // il ramo è un secondo tratto dello stesso disegno; ramo2 un terzo, che non torna (1° dicembre 2026)
    l.g=el('g',{'class':'ig-aq-linea'},gL); el('path',{d:d,'class':'ig-aq-bordo'},l.g); el('path',{d:d,'class':'ig-aq-condotto'},l.g);
    l.acqua=el('path',{d:d,'class':'ig-aq-acqua'},l.g); l.L=lungo(l.acqua); l.acqua.style.strokeDasharray=l.L+' '+l.L;
    l.luce=el('path',{d:d,'class':'ig-aq-scorre'},l.g);
    if(l.r){ var d2='M'+pts.slice(0,l.r).map(xy).join(' L')+(l.ramo&&l.ramo.torna?dR:''); l.torna=el('path',{d:d2,'class':'ig-aq-acqua torna'},l.g); scopri(l.torna); l.lt=el('path',{d:d2,'class':'ig-aq-scorre torna'},l.g); }
    var tq=B(l.taglio); l.x=el('g',{'class':'ig-aq-taglio',transform:'translate('+xy(tq)+')'},gL); el('circle',{r:8,'class':'ig-aq-taglio-c'},l.x); el('path',{d:'M-4 -4 L4 4 M4 -4 L-4 4','class':'ig-aq-taglio-x'},l.x); });
  /* i nomi degli acquedotti */
  var NOMI=[[0,[250,112],'Claudia','end'],[1,[166,-58],'Marcia','end'],[2,[-28,-150],'Vergine','end'],[3,[-296,10],'Traiana','start'],[4,[180,222],'Antoniniano','middle']];
  var gN=el('g',{'class':'ig-aq-nomi ig-nome-cima'},carta); NOMI.forEach(function(n){ var q=B(n[1]); var t=tx(gN,q[0],q[1],'ig-aq-nome',n[2],n[3]); LINEE[n[0]].nome=t; });
  /* le terme, la fontana, i mulini, San Pietro e il Laterano */
  function terme(p,nome){ var q=B(p), g=el('g',{'class':'ig-aq-terme',transform:'translate('+xy(q)+')'},carta); el('rect',{x:-6,y:-4,width:12,height:8,rx:1.5,'class':'ig-aq-terme-r'},g);
    var vap=el('g',{'class':'ig-aq-vapore'},g); [-3,1,5].forEach(function(x,j){ var v=el('path',{d:'M'+x+' -6 q-2 -3 0 -6 t0 -6','class':'ig-aq-vap'},vap); v.style.animationDelay=(-j*.5)+'s'; }); g.nome=nome; return g; }
  var TERME=[terme([97.4,3.7],'Traiano'),terme([68,10],'Tito'),terme([61.1,149.75],'Caracalla'),terme([99.5,-120.9],'Diocleziano'),terme([18.21,-64.6],'Costantino')];      // Costantino al posto nuovo dall'11 dicembre 2026 (terme, passo 3.2): prima stava a 21,5 e -65,9
  var meta=el('g',{'class':'ig-aq-fontana',transform:'translate('+xy(B([45.6,27.8]))+')'},carta); el('circle',{r:4.4,'class':'ig-aq-fontana-c'},meta); var zam=el('g',{'class':'ig-aq-zampillo'},meta); [-1,0,1].forEach(function(a){ el('path',{d:'M0 -3 Q'+(a*4)+' -10 '+(a*6)+' -3'},zam); });
  var mulG=el('g',{'class':'ig-aq-mulino',transform:'translate('+xy(B([-160,33]))+')'},carta), ruota=el('g',{'class':'ig-aq-ruota'},mulG); el('circle',{r:6,'class':'ig-aq-ruota-c'},ruota); for(i=0;i<4;i++) el('path',{d:'M0 0 L'+r1(Math.cos(i*Math.PI/4)*6)+' '+r1(Math.sin(i*Math.PI/4)*6)+' M0 0 L'+r1(-Math.cos(i*Math.PI/4)*6)+' '+r1(-Math.sin(i*Math.PI/4)*6),'class':'ig-aq-ruota-r'},ruota);
  var etMul=tx(carta,B([-160,33])[0],B([-160,33])[1]+18,'ig-aq-et','mulini del Gianicolo','middle');
  var pietro=el('g',{'class':'ig-aq-luogo',transform:'translate('+xy(B([-259,-108]))+')'},carta); el('path',{d:'M0 -5 V5 M-3.5 -1.5 H3.5','class':'ig-aq-croce'},pietro); tx(pietro,0,-9,'ig-aq-et','San Pietro','middle');
  var later=el('g',{'class':'ig-aq-luogo',transform:'translate('+xy(B([169,73]))+')'},carta); el('path',{d:'M0 -5 V5 M-3.5 -1.5 H3.5','class':'ig-aq-croce'},later); tx(later,-7,12,'ig-aq-et','Laterano','end');
  var barche=el('g',{'class':'ig-aq-barche',transform:'translate('+xy(B([-111.7,4.6]))+')'},carta); el('circle',{r:9,'class':'ig-m-onda vis acqua'},barche); el('circle',{r:3.5,'class':'ig-aq-barche-p'},barche);
  /* i sette campi dei Goti (posizioni del modello) */
  var CAMPI=[[-80,-252],[30,-226],[116,-242],[180,-215],[250,-72],[292,18],[-215,-170]], gCa=el('g',{'class':'ig-aq-campi'},carta);
  CAMPI.forEach(function(c){ var q=B([c[0],c[1]-(c[1]<-235?-8:0)]), g=el('g',{transform:'translate('+xy(q)+')'},gCa); [[-5,1],[0,-3],[5,1]].forEach(function(t){ el('path',{d:'M'+(t[0]-4)+' '+(t[1]+3)+' L'+t[0]+' '+(t[1]-4)+' L'+(t[0]+4)+' '+(t[1]+3)+' Z','class':'ig-aq-tenda'},g); }); });
  var schC=tx(carta,pieno?mb[2]-12:mb[0]+10,mb[1]+(pieno?22:18),'ig-m-schema ig-f su-carta','campi e tagli: posizioni indicative',pieno?'end':'start'); if(largo(schC)>mb[2]-20) schC.textContent='posizioni indicative'; if(!oz){ schC.setAttribute('x',r1(mb[0]+8)); schC.setAttribute('y',r1(mb[1]+mb[3]-8)); schC.setAttribute('text-anchor','start'); schC.textContent='posizioni indicative'; }
  var schA=tx(carta,pieno?mb[2]-12:mb[0]+10,mb[1]+(pieno?22:18),'ig-m-schema ig-f su-carta','tracciati: ricostruzione del modello',pieno?'end':'start'); if(largo(schA)>mb[2]*.7) schA.textContent='tracciati: ricostruzione'; if(!oz){ schA.setAttribute('x',r1(mb[0]+8)); schA.setAttribute('y',r1(mb[1]+mb[3]-8)); schA.setAttribute('text-anchor','start'); }      // sul telefono in basso a sinistra: in alto copriva la Vergine
  var tVed=tx(carta,mb[0]+10,mb[1]+mb[3]-10,'ig-aq-vedu','','start');
  el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:pieno?0:12,'class':'ig-m-cornice'+(pieno?' piena':'')},tav);
  /* la scena in 3D (src/plastico/acque.js): una per quadro, sfumano l'una nell'altra */
  var IMG=['a','a493','campo','taglio','terme','gianicolo','barche','partenza','rovina554','rovina602','ponteggi','ponteggi','fine776','tombe'], NOMEI=['a','a493','campo','taglio','terme','rovina602','barche','partenza','rovina554','ponteggi','fine776','tombe'];
  var gS=el('g',{'class':'ig-aq-vign'},svg), cpS=el('clipPath',{id:'ig-aq-cs'},defs); el('rect',{x:r1(sb[0]),y:r1(sb[1]),width:r1(sb[2]),height:r1(sb[3]),rx:12},cpS);
  el('rect',{x:r1(sb[0]),y:r1(sb[1]),width:r1(sb[2]),height:r1(sb[3]),rx:12,'class':'ig-aq-sc-fondo'},gS);
  var gI=el('g',{'clip-path':'url(#ig-aq-cs)'},gS), SC={}; 
  function immagine(nome){ if(SC[nome]) return SC[nome]; var im=el('image',{x:r1(sb[0]),y:r1(sb[1]),width:r1(sb[2]),height:r1(sb[3]),preserveAspectRatio:'xMidYMid slice','class':'ig-aq-sc'},gI); href(im,'img/infografiche/acque/'+nome+SUF+'.webp'); return SC[nome]=im; }
  el('rect',{x:r1(sb[0]),y:r1(sb[1]),width:r1(sb[2]),height:r1(sb[3]),rx:12,'class':'ig-aq-v-cornice'},gS);
  var tSc=tx(gS,sb[0]+sb[2]-10,sb[1]+sb[3]-10,'ig-aq-sc-n',oz?'scena in 3D: numero di campate, macchine e gesti sono uno schema':'scena: schema','end'); if(largo(tSc)>sb[2]-20) tSc.textContent='scena in 3D: schema'; if(largo(tSc)>sb[2]-20) tSc.textContent='schema';
  immagine(IMG[0]); immagine(IMG[1]); var sottoV=NOMI.map(function(){ return false; });
  var OST=[]; LINEE.forEach(function(l){ OST.push(l.g.firstChild); OST.push(l.x); }); TERME.concat([meta,mulG,barche]).forEach(function(g){ OST.push(g); }); [].forEach.call(gCa.childNodes,function(g){ OST.push(g); }); [pietro,later].forEach(function(g){ OST.push(g.firstChild); });
  function liberaNomi(){ liberaScritte(svg,[0,1,2,3,4].map(function(j){ return LINEE[j].nome; }).concat([etMul,pietro.lastChild,later.lastChild]),OST,mb); }
  liberaNomi(); var nomiOra='';
  /* la fascia in basso: riga 1, anno e stato a sinistra, gocce e «n su 5» a destra; riga 2 (schermo grande), le quattro voci in fila */
  var gC=el('g',{'class':'ig-p-col-d'},svg), fy=H-fh;
  el('rect',{x:0,y:r1(fy),width:r1(W),height:r1(fh),'class':'ig-aq-fascia'},gC); el('line',{x1:0,x2:r1(W),y1:r1(fy),y2:r1(fy),'class':'ig-aq-fascia-l'},gC);
  var fsA=oz?34:oriz?22:24, yA=fy+(oz?fsA+2:fsA+(oriz?8:6)), tA=tx(gC,pad+4,yA,'ig-p-anno',''), tSt=el('text',{x:r1(pad+4),y:r1(yA),'class':'ig-p-stato'},gC); tSt.style.fontSize=(oz?14:12)+'px';
  var gQ=el('g',{'class':'ig-aq-q vis'},gC), GOCCE=[], gw=oz?5*22+62:oriz?62:5*20+54, xG=W-pad-gw, yG=fy+(oz?24:oriz?fh/2:fh*.5);
  if(!(oriz&&!oz)) for(i=0;i<5;i++){ var dg=el('path',{d:'M0 -10C6 -3 8.5 1.5 8.5 5.5A8.5 8.5 0 0 1 -8.5 5.5C-8.5 1.5 -6 -3 0 -10Z','class':'ig-aq-goccia',transform:'translate('+r1(xG+9+i*(oz?22:20))+','+r1(yG)+')'},gQ); GOCCE.push(dg); }
  var tQn=tx(gQ,oriz&&!oz?W-pad:xG+5*(oz?22:20)+6,yG+7,'ig-aq-conto','',oriz&&!oz?'end':'start'); tQn.style.fontSize=(oz?20:17)+'px';
  var RIG=[['terme','Terme'],['citta','Città'],['gianicolo','Mulini del Gianicolo'],['barche','Mulini sulle barche']], quadro=[];
  if(oz){ var cwr=(W-2*pad)/4; RIG.forEach(function(r,j){ var x=pad+4+j*cwr, y=fy+fh-13, g=el('g',{'class':'ig-aq-q'},gC); el('circle',{cx:r1(x+5),cy:r1(y-4),r:5,'class':'ig-aq-q-luce'},g); var tk=tx(g,x+16,y,'ig-p-sch-k',r[1].toUpperCase()); tk.style.fontSize='11.5px'; quadro.push({g:g,k:r[0]}); }); }
  function stato(ii,t){ var c=ii>=3&&!(ii===3&&t<T[3]+2400);
    return {terme:ii<4&&!(ii===3&&t>=T[3]+2400)?['su','']:ii>=13?['mai','']:['giu',''],
      citta:!c?['su','']:ii>=12?['su','']:['giu',''],
      gianicolo:ii<5&&!c?['su','']:ii<5?['giu','']:ii>=11?['su','']:['giu',''],
      barche:ii<6?['no','']:ii>=13?['su','']:ii<8?['su','']:['no','']}; }
  var STATI=['L\'ACQUA DI ROMA','UN DIVIETO','L\'ASSEDIO','I TAGLI','LE TERME A SECCO','I MULINI FERMI','I MULINI SULLE BARCHE','FINE DELL\'ASSEDIO','UNA LEGGE','L\'INCURIA','I RESTAURI','LA SABBATINA','TRE CONDOTTI','CIÒ CHE RESTA'];
  var visto=-1, scenaOra='';
  S.passo=function(t){
    var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; }); var ii=Math.max(0,i);
    cls(tav,'vis',t>=T[0]-500); cls(schA,'vis',t>=T[0]+600&&i<2); cls(schC,'vis',i>=2&&i<6);
    var tg=T[3]+500, dr=E.io(fase(t,tg+900,tg+5200)), torna=[E.io(fase(t,T[11]+300,T[11]+3000))], tornaJ=[0,1,2].map(function(q){ return E.io(fase(t,T[12]+300+q*1500,T[12]+300+q*1500+1500)); });
    LINEE.forEach(function(l,j){ var tj=tg+j*220; cls(l.x,'vis',t>=tj&&i<10); cls(l.x,'taglia',t>=tj&&t<tj+800);
      var d=E.io(fase(t,tj+400,tj+4200)); fissa(l.acqua,'stroke-dashoffset',r1(-l.L*d)); cls(l.luce,'via',t>=tj); cls(l.g,'secca',t>=tj);
      if(l.torna){ var f=j===3?torna[0]:tornaJ[j]; traccia(l.torna,f); cls(l.lt,'vis',f>=1);  } });
    cls(gN,'vis',t>=T[0]+500); [0,1,2,3,4].forEach(function(j){ var n=LINEE[j].nome; cls(n,'acceso',(i===11&&j===3)||(i===12&&(j===0||j===1||j===2))); });
    if(i>=12) scrivi(LINEE[1].nome,'Marcia (Iovia?)'); else scrivi(LINEE[1].nome,'Marcia');
    if(i===11) scrivi(LINEE[3].nome,'Sabbatina (Traiana)'); else if(i<11) scrivi(LINEE[3].nome,'Traiana');
    var nn=LINEE[3].nome.textContent+LINEE[1].nome.textContent; if(nn!==nomiOra){ nomiOra=nn; liberaNomi(); }
    var asciutte=t>=T[3]+2400;
    TERME.forEach(function(g,j){ cls(g,'vis',t>=T[0]+300); cls(g,'spente',asciutte); cls(g,'mai',i>=13); cls(g,'ora',i===4&&t<T[5]); });
    cls(meta,'vis',t>=T[0]+300); cls(meta,'spente',asciutte&&!(i>=12&&false)); cls(mulG,'vis',t>=T[0]+300); cls(mulG,'fermo',i>=5&&i<11||(i===3||i===4)&&asciutte); cls(etMul,'vis',i===0||i===5||i===11);
    cls(pietro,'vis',i===11||i===0); cls(later,'vis',i===12);
    var ve=i<=0?0:i===1?1:i<=9?2:3; VEDA.forEach(function(g,k){ cls(g,'vis',k===ve); }); scrivi(tVed,oz?'la città del modello nel '+[300,410,550,800][ve]:i<6?'':'la città nel '+[300,410,550,800][ve]);
    var corre=LINEE.map(function(l,j){ var dj=E.io(fase(t,tg+j*220+400,tg+j*220+4200)); return dj<.5||(j===3?torna[0]>=.95:j<3?tornaJ[j]>=.95:false); }), nAcq=corre.filter(Boolean).length;
    GOCCE.forEach(function(g,j){ cls(g,'su',corre[j]); }); scrivi(tQn,nAcq+' su 5'+(oz?' disegnati':''));
    cls(gCa,'vis',i>=2&&i<8);
    cls(barche,'vis',i>=6&&i<8||i>=13); cls(gS,'vis',true); if(i===8) NOMI.forEach(function(n){ cls(LINEE[n[0]].nome,'acceso',true); }); if(i===9) TERME.forEach(function(g){ cls(g,'ora',true); });
    var im=IMG[ii]; if(im!==scenaOra){ scenaOra=im; var nx=IMG[Math.min(13,ii+1)]; immagine(im); immagine(nx); Object.keys(SC).forEach(function(k){ cls(SC[k],'vis',k===im); }); }
    /* la colonna */
    cls(gC,'vis',t>=T[0]-300);
    if(i!==visto){ visto=i; scrivi(tA,i<0?'':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>(W-2*pad)*.4&&fa>14){ fa-=2; tA.style.fontSize=fa+'px'; } tSt.setAttribute('x',r1(oriz?pad+4+largo(tA)+14:pad+4)); tSt.setAttribute('y',r1(oriz?yA:yA+19)); tSt.textContent=''; if(i>=0){ tSt.textContent=STATI[ii]; var wmax=oz?W*.6:oriz?xG-(pad+4+largo(tA)+14):W-2*pad; if(!oz&&largo(tSt)>wmax){ adatta(tSt,STATI[ii],wmax,{righe:1,min:9}); } } }
    var st=stato(ii,t); quadro.forEach(function(q){ var v=st[q.k]; ['su','giu','mai','no'].forEach(function(c){ cls(q.g,c,v[0]===c); }); cls(q.g,'vis',t>=T[0]+200); });
  };
  S.dura=tFin;
  S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   17. I barbari (intermezzo del 439)
   Aggiunta il 23 novembre 2026 (gruppo 3). Quadri: da dove vengono (la carta della pagina nel 235, con i popoli di POPOLI al loro posto «fuori»); il Danubio del 376; il Reno del 406,
   al centro; perché passarono; la strada dei Vandali fino a Cartagine e a Roma; i destini dei regni (una riga per popolo); quanti erano; che patti avevano con Roma.
   Carta, stati e posizioni: RM_MAPPA (popoli, luoghi, città) e TAPPE[].regioni (statiDi) di questa pagina; le posizioni dei popoli sono quelle della carta, indicative. Fatti:
   - intermezzo «I barbari» del 439 (Vittore di Vita: 80.000; Procopio: ottanta compagnie, ogni capo «di mille»; Heather: 15.000-20.000 combattenti più le famiglie; altri, cifre
     inferiori; federati, laeti, chi entrava nell'esercito; terre ai Vandali in Africa; per i federati, secondo Goffart, una parte delle imposte); tappa 429 (80.000 «con le famiglie
     al seguito», cifra discussa; Gibilterra; Ippona); tappa 439 (Cartagine);
   - tappa 406 (31 dicembre 406, o un anno prima; Vandali, Alani e Svevi), voce di Girolamo (lettera 123, dal 409: l'elenco dei popoli, Magonza presa e distrutta; l'elenco «serve anche
     a rendere più drammatica la descrizione»), storici (nessun testimone dice che fuggissero dagli Unni; Ammiano: gli Unni «il seme e l'origine»; Heather: gli Unni spingono Radagaiso
     e poi Vandali, Alani e Svevi; Halsall, Goffart e Kulikowski: la debolezza delle difese sul Reno, molte truppe richiamate in Italia; sulla carta il grigio scuro degli Unni,
     ancora lontani dal Reno nel 406); tappa 409 (Vandali, Alani e Svevi passano i Pirenei); tappa 378 (376: il Danubio con il permesso di Valente);
   - i destini: tappa 418 (Visigoti in Aquitania, «federati»), 507 (Clodoveo, Soissons «di solito datato al 486», Vouillé), 711 (gli eserciti del califfato sconfiggono i Visigoti), 534
     (Gelimero si arrende), il commento ai CAMBI in js/dati.js (la Gallaecia sveva ai Visigoti nel 585), leggenda del 451 (Burgundi: 435-436, Sapaudia nel 443, con Ezio nel 451; Attila
     muore nel 453), tappa 451 (Franchi con Ezio), protagonisti del 493 (Teodorico in Italia dal 489), tappa 552 (la fine del regno dei Goti in Italia), tappa 409 e storici (Angli e
     Sassoni: la Cronaca gallica al 441 circa, anno discusso; Beda al 449), tappa 568 (i Longobardi), tappa 780 (Carlo Magno conquista il regno longobardo nel 774), tappe 800 e 843.
   Schemi, detti nel disegno: le posizioni dei popoli (della carta della pagina), le rotte (la strada dei Vandali è quella della carta: le fonti danno le tappe, non il percorso), i nomi
   dell'elenco di Girolamo sparsi sulla Gallia (Girolamo non dice dove), la freccia delle truppe richiamate in Italia, l'inizio incerto dei regni. Lasciato fuori perché la pagina non lo
   dice: la fine del regno dei Burgundi (la riga sfuma con un punto di domanda), i numeri degli altri popoli, i luoghi precisi dei passaggi del Reno e del Danubio. */
var BARBARI={ titolo:"I barbari", sotto:"Chi erano, da dove venivano e quali regni fondarono: il passaggio del Reno nel 406",
  fasi:[["Fuori dall'impero","Nel 235, sulla carta di questa pagina, Goti, Vandali, Franchi, Alamanni, Sassoni e altri popoli vivono fuori dai confini, oltre il Reno e il Danubio. Le posizioni sono indicative."],
    ["376","Con il permesso dell'imperatore Valente, un gruppo di Goti passa il Danubio. Da est arrivano gli Unni: per Ammiano sono «il seme e l'origine» della rovina."],
    ["31 dicembre 406","La notte del 31 dicembre 406 Vandali, Alani e Svevi passano il Reno. Alcuni studiosi collocano il passaggio un anno prima."],
    ["406","Girolamo, da Betlemme, elenca i popoli che devastano le province della Gallia e racconta che Magonza è stata conquistata e distrutta. Il lungo elenco serve anche a rendere più drammatico il racconto."],
    ["Perché?","Nessuna testimonianza dell'epoca afferma che questi popoli fuggissero dagli Unni, ancora lontani dal Reno nel 406. Lo storico Peter Heather ritiene però che sia stata proprio l'avanzata degli Unni a spingerli verso l'impero."],
    ["Perché?","Guy Halsall, Walter Goffart e Michael Kulikowski danno più peso alla debolezza delle difese sul Reno: molte truppe di frontiera erano state richiamate in Italia."],
    ["376-418 · I Visigoti","Nel 376 i Goti passano il Danubio con il permesso di Valente; due anni dopo lo sconfiggono ad Adrianopoli. Alarico li porta in Italia e nel 410 saccheggia Roma. Nel 418, per accordo con l'impero, si stabiliscono in Aquitania: sono i Visigoti."],
    ["406-455 · Vandali, Alani e Svevi","Nel 409 Vandali, Alani e Svevi passano i Pirenei. Nel 429 i Vandali di Genserico attraversano lo stretto di Gibilterra; nel 439 prendono Cartagine, e nel 455 saccheggiano Roma."],
    ["V secolo · Sul Reno e in Britannia","Altri si spostano di poco. Gli Alamanni si allargano in Alsazia; i Burgundi, sconfitti da Ezio, ricevono nel 443 la Sapaudia; i Franchi scendono in Gallia e nel 486 vincono a Soissons. Angli e Sassoni passano il mare fino in Britannia, in una data discussa."],
    ["375-493 · Gli Ostrogoti","Gli Ostrogoti finiscono sotto gli Unni. Dopo la morte di Attila vivono in Pannonia, poi in Mesia, come alleati dell'impero d'Oriente. Nel 488 Teodorico li guida verso l'Italia con le famiglie e i carri; nel 493 prende Ravenna."],
    ["568 · I Longobardi","Nel 568 Alboino guida i Longobardi dalla Pannonia all'Italia. Con loro, scrive Paolo Diacono, ci sono uomini di altri popoli. Pavia si arrende nel 572, dopo più di tre anni d'assedio."],
    ["I regni","Molti di questi popoli fondano regni nei territori dell'antico impero romano: alcuni durano pochi decenni, altri secoli."],
    ["I regni","Il regno dei Vandali cade nel 534, sconfitto da Belisario; quello dei Goti d'Italia nel 552. I Visigoti vengono sconfitti dagli eserciti del califfato nel 711; il regno longobardo passa a Carlo Magno nel 774."],
    ["Quanti?","Quanti Vandali attraversarono il mare nel 429? Vittore di Vita parla di 80.000 persone, con le famiglie al seguito. La cifra è discussa."],
    ["Quanti?","Procopio offre una spiegazione: Genserico aveva diviso il suo popolo in ottanta compagnie e attribuito a ogni capo il titolo di comandante «di mille», per far apparire l'esercito più numeroso."],
    ["Quanti?","Procopio aggiunge che prima Vandali e Alani non superavano i 50.000 uomini. Lo storico Peter Heather stima 15.000-20.000 combattenti, più le famiglie. Altri storici propongono cifre più basse."],
    ["I patti","Gli accordi con Roma variavano da un gruppo all'altro: i federati erano alleati legati da un trattato; i laeti potevano insediarsi nell'impero in cambio dell'obbligo di prestare servizio militare; altri entravano direttamente nell'esercito romano."],
    ["I patti","Che cosa ricevevano in cambio? In Africa i Vandali ottennero terre. Per i federati, invece, Walter Goffart ipotizza che ricevessero una parte delle imposte riscosse nelle province: le fonti si prestano a più interpretazioni."]],
  fonte:"Intermezzo «I barbari» e tappe del 376-378, 406, 409, 418, 429, 439, 451, 455, 493, 507, 534, 552, 568, 711, 780 e 843 di questa pagina, con la voce di Girolamo (lettera 123) e i riquadri degli storici. La carta è quella della pagina: le posizioni dei popoli e le loro rotte sono indicative, i punti di attraversamento del Reno e del Danubio non sono noti, e il percorso dei Vandali collega i luoghi citati dalle fonti. I nomi dell'elenco di Girolamo sono distribuiti sulla Gallia senza indicare posizioni precise, perché l'autore non le specifica. La freccia delle truppe richiamate in Italia è uno schema. Nelle righe dei regni gli anni d'inizio sono spesso incerti (per gli Angli e i Sassoni la data è discussa); della fine del regno dei Burgundi questa pagina non parla. Le cifre dei Vandali non sono direttamente confrontabili: Vittore di Vita conta tutte le persone, Procopio gli uomini (il suo 80.000 è la somma delle ottanta compagnie, un'esagerazione secondo lui), Heather i soli combattenti. Carovane, imbarco, città, il re e il funzionario sono scene ricostruite al computer: i carri a quattro ruote piene seguono il rilievo di Adamclisi (Nefedkin), la volta di tela Plinio, Claudiano e Ammiano per gli Alani; colori, vesti, pose e proporzioni fra guerrieri e famiglie sono uno schema (la proporzione è discussa: Halsall 2016). Le frecce seguono i luoghi detti dalle fonti, non le strade. Le capitali (Tolosa, Cartagine, Soissons, Ravenna, Pavia) sono quelle dei regni di questa pagina." };
/* BB-FOTO. Solo all'apertura. La copia del rilievo è quella di Bucarest. */
function disegnaBarbari(svg,S,W,H){
  disegnaCarteBarbari(svg,S,W,H);
  var foto={src:'img/infografiche/colonna-traiana-daci.jpg',w:1400,h:1050,
    alt:"A sinistra i Daci attaccano i soldati di Traiano. Al centro si incrociano i grandi scudi dei combattenti.",
    did:"Colonna Traiana (113), nel calco in gesso di Bucarest: a sinistra i Daci attaccano i soldati di Traiano.",
    autore:"Joe Mabel",licenza:"CC BY-SA 3.0",pagina:"https://commons.wikimedia.org/wiki/File:Traj_col_battle_5.jpg"};
  var passo=S.passo, intervallo=14000;
  S.battute.forEach(function(b){ b.t+=intervallo; });
  S.battute.unshift({t:7300,anno:'Chi si muoveva',testo:"«Con mogli, figli e tutte le masserizie»: così Paolo Diacono racconta la partenza dei Longobardi dalla Pannonia, nel 568. Quanti fossero i guerrieri e quanti gli altri è discusso (Halsall, 2016)."});
  S.battute.unshift({t:1300,anno:'Come li vedeva Roma',testo:"Così Roma scolpiva i barbari. Questi però sono Daci, in guerra con Traiano tre secoli prima del 406: non Goti, né Vandali, né Svevi."});
  S.dura+=intervallo;
  function figura(){
    var g=h('figure','lg-figura ig-bb-foto'), img=h('img',null,null,g);
    img.width=foto.w; img.height=foto.h; img.alt=foto.alt;
    var c=h('figcaption',null,foto.did,g);
    var cred=h('span','lg-credito',null,c);
    function rimando(t,u){ var a=h('a',null,t,cred); a.href=u; a.target='_blank'; a.rel='noopener noreferrer'; }
    rimando(foto.autore,foto.pagina);
    cred.appendChild(document.createTextNode(' · '));
    rimando(foto.licenza,'https://creativecommons.org/licenses/by-sa/3.0/');
    img.onerror=function(){ img.remove(); g.classList.add('senza'); };
    img.src=foto.src;
    return g;
  }
  if(POCO){ S.fermo=function(lato){ var li=lato.querySelector('.ig-elenco>li'), f=figura(), c=figuraCarovana(); if(!li){ var fr=document.createDocumentFragment(); fr.appendChild(f); fr.appendChild(c); return fr; } li.appendChild(f); li.appendChild(c); return document.createDocumentFragment(); }; return; }      // nell'elenco la fotografia sta con la prima voce, «Come li vedeva Roma»
  var strato=S.strato('ig-bb-apertura'), fA=figura(), fB=figuraCarovana(); strato.appendChild(fA); strato.appendChild(fB); fB.hidden=true;
  S.passo=function(t){
    var mostra=t<intervallo+1300, due=t>=7300;
    if(strato.hidden===mostra) strato.hidden=!mostra;
    if(fA.hidden!==due) fA.hidden=due; if(fB.hidden===due) fB.hidden=!due;
    passo(Math.max(0,t-intervallo));
  };
}
var GB_STATO={roma:'#9A2F2A',oriente:'#B89ABF',federati:'#94AC84',usurpatore:'#F2C85A',conteso:'#C89A8E',regno:'#4D6B7C'};      // gli stati della carta della pagina (come COLORE_STATO)
var GB_REGNI={persia:'#C79931',svevi:'#AD6B0A',vandali:'#E4B622',visigoti:'#8054C3',burgundi:'#C16BBC',franchi:'#405D83',italia:'#90A889',longobardi:'#725302',anglosassoni:'#7488B8',britanni:'#ACC6FD',turingi:'#684856',gepidi:'#5F9088',unni:'#67664E',avari:'#67664E',bulgari:'#886B7E',asturie:'#BF7A1E',moravi:'#767C5F'};      // i colori di REGNI in js/mappa.js
function gbAnnoTappa(y,lista){ var a=lista[0]; lista.forEach(function(q){ if(q<=y) a=q; }); return a; }
function gbCarta(g,defs,id,V,mb,tinta){
  var G=window.RM_MAPPA, tutti={}; Object.keys(G.regioni).forEach(function(r){ tutti[r]='roma'; });
  var F=finestra(g,defs,id,V,mb,{stati:tutti}); staccaCarta(F,g); F.tinta=tinta;
  F.ricolora=function(stati,fn){ Object.keys(F.reg).forEach(function(r){ var c=fn(stati[r],r), p=F.reg[r], o=p._orlo; if(!c){ if(p._c!==''){ p._c=''; p.style.fillOpacity=0; if(o) o.style.strokeOpacity=0; } return; }
      if(p._c!==c){ p._c=c; p.style.fill=c; p.style.fillOpacity=''; if(o){ o.style.stroke=c; o.style.strokeOpacity=''; } } }); };
  return F;
}
function gbCurva(p){ var d='M'+r1(p[0][0])+' '+r1(p[0][1]), i; for(i=0;i<p.length-1;i++){ var a=p[Math.max(0,i-1)], b=p[i], c=p[i+1], e=p[Math.min(p.length-1,i+2)]; d+=' C'+r1(b[0]+(c[0]-a[0])/6)+' '+r1(b[1]+(c[1]-a[1])/6)+' '+r1(c[0]-(e[0]-b[0])/6)+' '+r1(c[1]-(e[1]-b[1])/6)+' '+r1(c[0])+' '+r1(c[1]); } return d; }
function gbNastro(par,pts,o){ o=o||{}; var g=el('g',{'class':'ig-gb-nastro'+(o.schema?' schema':'')},par), d=pts.length>2?gbCurva(pts):'M'+xy(pts[0])+' L'+xy(pts[1]);
  var b=el('path',{d:d,'class':'ig-gb-n-b'},g), p=el('path',{d:d,'class':'ig-gb-n-c'},g), L=lungo(p); p.style.stroke=o.c||'#333'; b.style.strokeWidth=(o.w||6)+4.4; p.style.strokeWidth=o.w||6;
  if(o.schema){ p.style.strokeDasharray='1 '+(o.w||6)*1.8; b.style.display='none'; }
  else { p.style.strokeDasharray=b.style.strokeDasharray=L+' '+(L+20); p.setAttribute('stroke-dashoffset',L); b.setAttribute('stroke-dashoffset',L); }
  return {g:g,p:p,b:b,L:L,f:-1,w:o.w||6,schema:!!o.schema}; }
function gbSegui(n,f){ f=clamp(f,0,1); if(n.f===f) return; n.f=f; cls(n.g,'vis',f>.001); if(n.schema) return;      // il nastro a trattini (schema) compare intero
  var off=r1(n.L*(1-f)); fissa(n.p,'stroke-dashoffset',off); fissa(n.b,'stroke-dashoffset',off); }
function gbPunto(n,f){ var l=n.L*clamp(f,0,1), a=puntoA(n.p,Math.max(0,l-3)), b=puntoA(n.p,Math.min(n.L,l+.01)); if(l<3){ a=puntoA(n.p,0); b=puntoA(n.p,Math.min(n.L,3)); } return [b[0],b[1],Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI]; }
function gbGettone(par,col,sigla,r){ var g=el('g',{'class':'ig-gb-tok'},par), s=el('g',{'class':'ig-gb-tok-s'},g), bk=el('path',{d:'M'+r1(r*.55)+' '+r1(-r*.62)+' L'+r1(r*1.75)+' 0 L'+r1(r*.55)+' '+r1(r*.62)+' Z','class':'ig-gb-becco-p'},el('g',{'class':'ig-gb-becco'},s)); bk.style.fill=col;
  var c=el('circle',{r:r,'class':'ig-gb-tok-c'},s); c.style.fill=col; var k=r/15;
  el('path',{d:'M'+r1(-9*k)+' '+r1(-8.5*k)+' H'+r1(9*k)+' V'+r1(2*k)+' Q'+r1(9*k)+' '+r1(8*k)+' 0 '+r1(11.5*k)+' Q'+r1(-9*k)+' '+r1(8*k)+' '+r1(-9*k)+' '+r1(2*k)+' Z','class':'ig-gb-scudo'},s);
  var t=tx(s,0,r1(3.6*k),'ig-gb-sigla',sigla,'middle'); t.style.fill=col; t.style.fontSize=r1(Math.max(9,10.5*k))+'px';
  return {g:g,s:s,becco:bk.parentNode,r:r}; }
function gbCampiona(path){ var L=lungo(path), n=Math.max(2,Math.ceil(L/3)), a=[], i; for(i=0;i<=n;i++) a.push(puntoA(path,L*i/n)); return {a:a,L:L,n:n}; }
function gbSu(c,l){ l=clamp(l,0,c.L); var x=l/c.L*c.n, i=Math.min(c.n-1,Math.floor(x)), u=x-i, p=c.a[i], q=c.a[i+1]; return [p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,Math.atan2(q[1]-p[1],q[0]-p[0])]; }
function gbColonna(par,sheet,ncol,nrank,alto,cav,ord){ var g=el('g',{'class':'ig-gb-col'},par), figs=[], r, c;
  var CH={unni:'unni',viola:'goti',arancio:'vandali',svevi:'svevi'}[sheet]; if(CH){ ncol=Math.min(ncol,2); nrank=Math.ceil(nrank/2); }      // una colonna di carovane: non file di guerrieri
  for(r=0;r<nrank;r++) for(c=0;c<ncol;c++){ var f=CH?gbCarovana(g,CH,alto*1.05,(r+c)%2===1):gbFig(g,sheet,alto*(cav?1.05:1),cav?'c1':'passo1',4); f.r=r; f.c=c; f.g.classList.add('vis'); figs.push(f); }
  figs.sort(function(a,b){ return ord==='rank'?(b.r-a.r||a.c-b.c):(b.c-a.c||b.r-a.r); }); figs.forEach(function(f){ g.appendChild(f.g); });
  return {g:g,figs:figs,cav:!!cav,alto:alto,gap:alto*(CH?2.7:cav?.78:.62),lat:alto*(CH?1.05:cav?.78:.64),nc:ncol,
    upd:function(cam,testa,fr){ var me=this; figs.forEach(function(f){ var l=testa-f.r*me.gap; if(l<0){ if(f._v!==0){ f._v=0; f.g.style.display='none'; } return; } if(f._v!==1){ f._v=1; f.g.style.display=''; }
      var q=gbSu(cam,l), ca=Math.cos(q[2]), sa=Math.sin(q[2]), o=(f.c-(me.nc-1)/2)*me.lat, deg=((q[2]*180/Math.PI)%360+360)%360, dr=Math.round(deg/45)%8;
      f.pos(q[0]-sa*o,q[1]+ca*o); f.set(me.cav?'c'+(1+(Math.floor(l/(me.alto*.5))+f.r)%2):'passo'+(1+(Math.floor(l/(me.alto*.4))+f.r+f.c)%2),dr); }); }}; }

var GB_RIGA={fermo:[0,96,92,79],passo1:[92,96,92,79],passo2:[184,96,92,79],colpisce:[276,96,92,79],c0:[368,144,128,110],c1:[496,144,128,110],c2:[624,144,128,110]};
var GB_TAV={civili:[768,2208],oggetti:[1280,294]};
function gbTavola(n){ return GB_TAV[n]||[1152,816]; }
function gbFig(par,nome,alto,riga,dir){ var g=el('g',{'class':'ig-gb-fig'},par), tv=gbTavola(nome), sv=el('svg',{overflow:'hidden'},g), im=el('image',{width:tv[0],height:tv[1],preserveAspectRatio:'none'},sv); href(im,'img/infografiche/schiere/'+nome+'.webp'); var f={g:g,_r:null,_d:-1,nome:nome,alto:alto};
  f.set=function(r,d){ d=((d%8)+8)%8; if(f._r===r&&f._d===d) return; f._r=r; f._d=d; var q=typeof r==='number'?[r*92,96,92,79]:GB_RIGA[r], k=alto/q[2]; sv.setAttribute('x',r1(-q[1]*k/2)); sv.setAttribute('y',r1(-q[3]*k)); sv.setAttribute('width',r1(q[1]*k)); sv.setAttribute('height',r1(q[2]*k)); sv.setAttribute('viewBox',(d*q[1])+' '+q[0]+' '+q[1]+' '+q[2]); };
  f.pos=function(x,y){ fissa(g,'transform','translate('+r1(x)+','+r1(y)+')'); }; f.set(riga||'fermo',dir||0); return f; }
function gbCosa(par,cella,alto){ var g=el('g',{'class':'ig-gb-fig'},par), k=alto/92*1.25, sv=el('svg',{overflow:'hidden',x:r1(-80*k),y:r1(-99*k),width:r1(160*k),height:r1(128*k),viewBox:(cella*160)+' 0 160 128'},g), im=el('image',{width:1280,height:294,preserveAspectRatio:'none'},sv); href(im,'img/infografiche/schiere/oggetti.webp'); return {g:g,pos:function(x,y){ fissa(g,'transform','translate('+r1(x)+','+r1(y)+')'); }}; }
/* ====== POPOLI IN MOTO E PARTENZE (23 dicembre 2026) ======
   Carovane (sprite 3D con trasparenza da src/plastico/popoli.js), capitali dei regni, il re e il funzionario, l'imbarco dei Vandali, i senatori in toga, la strada di Roma.
   Sono schemi: i carri a quattro ruote piene e i buoi seguono Nefedkin (da Adamclisi), la volta di tela Plinio, Claudiano e Ammiano (per gli Alani); le famiglie a piedi Procopio e Paolo Diacono II 7. */
function gbCarovana(par,chiave,alto,v2){
  var g=el('g',{'class':'ig-gb-fig ig-bn-car'},par), W=alto*2.55, H=W*290/760, im=el('image',{x:r1(-W/2),y:r1(-H*.7),width:r1(W),height:r1(H),preserveAspectRatio:'none'},g);
  href(im,'img/infografiche/plastico/popoli/'+(v2?'car2_':'car_')+chiave+'.webp');
  var f={g:g,x:0,y:0,fl:1,b:0,of:[0,0],_t:0};
  function ap(){ fissa(g,'transform','translate('+r1(f.x)+','+r1(f.y+f.b)+') scale('+f.fl+',1)'); }
  f.pos=function(x,y){ f.x=x; f.y=y; ap(); };
  f.set=function(r,d){ d=((d%8)+8)%8; if(d===3||d===4||d===5) f.fl=-1; else if(d===7||d===0||d===1) f.fl=1; f.b=(r==='passo1'||r==='c1')?-1.4:0; ap(); };
  return f; }
/* come gbFig, ma un gruppo di senatori in toga con la famiglia e i servi; due fotogrammi che si alternano */
function gbTogati(par,alto){
  var g=el('g',{'class':'ig-gb-fig ig-bn-car'},par), W=alto*2.2, H=W*300/420, ims=['a','b'].map(function(k){ var im=el('image',{x:r1(-W*.5),y:r1(-H*.86),width:r1(W),height:r1(H),preserveAspectRatio:'none'},g); href(im,'img/infografiche/plastico/popoli/togati_'+k+'.webp'); return im; });
  var f={g:g,x:0,y:0,fl:1,_t:0};
  function ap(){ fissa(g,'transform','translate('+r1(f.x)+','+r1(f.y)+') scale('+f.fl+',1)'); }
  f.pos=function(x,y){ f.x=x; f.y=y; ap(); };
  f.set=function(r,d){ d=((d%8)+8)%8; if(d===3||d===4||d===5) f.fl=-1; else if(d===7||d===0||d===1) f.fl=1; var k=(Math.round(r)%2)?0:1; ims[0].style.display=k?'none':''; ims[1].style.display=k?'':'none'; ap(); };
  f.set(1,0); return f; }
/* la capitale di un regno: la carovana arrivata si ferma e, al suo posto, nasce la città col nome; pt in coordinate dello schermo */
function gbCapitale(par,k,nome,pt,col,ce){
  var g=el('g',{'class':'ig-bn-cap'},par), Wc=ce*1.0, Hc=Wc*330/440, cit=el('g',{'class':'ig-bn-cap-c'},g), im=el('image',{x:r1(pt[0]-Wc/2),y:r1(pt[1]-Hc*.64),width:r1(Wc),height:r1(Hc),preserveAspectRatio:'none'},cit);
  href(im,'img/infografiche/plastico/popoli/citta_'+k+'.webp');
  var cv=el('g',{'class':'ig-bn-cap-v'},g), car=gbCarovana(cv,k,ce*.78,false); car.pos(pt[0]-Wc*.7,pt[1]+Hc*.35); car.set('passo2',0);
  return {g:g,cit:cit,car:cv}; }
/* il quadro finale delle carte: il re e il funzionario allo stesso tavolo (scena 3D); si ingrandisce piano */
function regnoQuadro(svg,defs,W,H,pad){
  var g=el('g',{'class':'ig-atto'},svg), bx=[pad+2,pad,W-2*pad-4,H-2*pad], vert=bx[2]<bx[3]*1.05, cp=el('clipPath',{id:'ig-rq-c'},defs); el('rect',{x:r1(bx[0]),y:r1(bx[1]),width:r1(bx[2]),height:r1(bx[3]),rx:12},cp);
  var gi=el('g',{'clip-path':'url(#ig-rq-c)'},g), qq=['regno','terra'].map(function(n){ return quadroPl2(gi,'plastico/popoli/'+n+(vert?'_v':'')+'.webp',bx,.5,vert?.5:.55,.12,vert?900:1500,vert?1200:1000); });
  el('rect',{x:r1(bx[0]),y:r1(bx[1]),width:r1(bx[2]),height:r1(bx[3]),rx:12,'class':'ig-m-cornice'},g);
  var av=tx(g,bx[0]+bx[2]-10,bx[1]+bx[3]-10,'ig-m-avverte su-carta vis','scena ricostruita: schema','end'); av.style.fill='#fff'; av.style.paintOrder='stroke'; av.style.stroke='rgba(40,30,20,.7)'; av.style.strokeWidth='3px';
  return {g:g,passo:function(t,T){ var due=t>=T[13]-300; cls(qq[0].g,'vis',true); cls(qq[1].g,'vis',due); qq[0].zoom(E.io(fase(t,T[12],T[13]+600))); qq[1].zoom(E.io(fase(t,T[13]-300,T[13]+7000))); }}; }
/* «Chi si muoveva»: la carovana vista da vicino, nella apertura delle carte dei barbari */
function figuraCarovana(){
  var g=h('figure','lg-figura ig-bb-foto'), img=h('img',null,null,g), vert=window.innerHeight>window.innerWidth*1.1;
  img.width=vert?810:1350; img.height=vert?1080:900; img.alt="Un carro coperto a quattro ruote tirato da due buoi; accanto camminano una donna, un bambino e un uomo armato.";
  h('figcaption',null,"Una carovana, ricostruita al computer: carro a quattro ruote, buoi, famiglia a piedi e un uomo armato. Colori, vesti e pose sono uno schema.",g);
  img.onerror=function(){ img.remove(); g.classList.add('senza'); }; img.src='img/infografiche/plastico/popoli/'+(vert?'chi_v.webp':'chi.webp'); return g; }
function quantiVandali(g,defs,qb,W,H,tel,grande,col){
  var lat=W/H>=1.15&&H<500, x0=qb[0], y0=qb[1], w=qb[2], h=qb[3], fN=lat?34:tel?42:grande?62:46;
  tx(g,x0,y0+14,'ig-m-testata','QUANTI VANDALI NEL 429?');
  var nV=tx(g,x0,y0+22+fN*.9,'ig-bb-num','0'); nV.style.fontSize=fN+'px';
  var yC=y0+22+fN*.9+(lat?16:20), tV=el('text',{x:r1(x0),y:r1(yC),'class':'ig-bb-num-t ig-bn-cap vis'},g); tV.style.fontSize=(tel?12.5:14)+'px';
  var capT=['persone, con le famiglie, secondo Vittore di Vita: la cifra è discussa','ottanta compagnie, ogni capo «comandante di mille»: la spiegazione di Procopio','secondo Heather, 15.000-20.000 combattenti, più le famiglie: in luce i combattenti'];
  var capN=avvolgi(tV,capT[0],w-8,tel?15:17), lhC=tel?15:17;
  /* il campo: l'imbarco allo Stretto (scena 3D: spiaggia, navi, carri, famiglie in fila sulla passerella, cavalli); è uno schema, non un conto */
  var barH=lat?88:tel?96:grande?106:96, areaTop=yC+(lat?1.5:2.2)*lhC+(lat?4:10), areaH=Math.max(60,y0+h-barH-areaTop-8), aw=w+4, ah=areaH+6;
  var vert=aw<ah*1.05, PW=vert?810:1350, PH=vert?1080:900, kk=Math.max(aw/PW,ah/PH), iw=PW*kk, ih=PH*kk, fx=vert?.5:.45, fy=.5, ix=clamp(x0-2+aw/2-fx*iw,x0-2+aw-iw,x0-2), iy=clamp(areaTop+ah/2-fy*ih,areaTop+ah-ih,areaTop);
  var cl=el('clipPath',{id:'ig-bn-cq'},defs); el('rect',{x:r1(x0-2),y:r1(areaTop),width:r1(aw),height:r1(ah),rx:10},cl);
  var campo=el('g',{'clip-path':'url(#ig-bn-cq)'},g), sc=el('g',null,campo), im=el('image',{x:r1(ix),y:r1(iy),width:r1(iw),height:r1(ih),preserveAspectRatio:'none'},sc); href(im,'img/infografiche/plastico/popoli/'+(vert?'imbarco_v.webp':'imbarco.webp'));
  el('rect',{x:r1(x0-2),y:r1(areaTop),width:r1(aw),height:r1(ah),rx:10,'class':'ig-m-cornice'},g);
  var av=tx(g,x0+aw-8,areaTop+ah-8,'ig-m-avverte su-carta vis','imbarco ricostruito: uno schema, non un conto','end'); av.style.fill='#fff'; av.style.paintOrder='stroke'; av.style.stroke='rgba(40,30,20,.7)'; av.style.strokeWidth='3px';
  /* le tre barre: Vittore di Vita (80.000 persone), Procopio (50.000 uomini, prima) e Heather (15.000-20.000 combattenti, più le famiglie) */
  var by=y0+h-barH+4, bw=w-4, SX=function(v){ return x0+2+v/80000*bw; }, fs=tel?11:12.5, bh=tel?10:12, rg=Math.round((barH-8)/3);
  var bV=el('g',{'class':'ig-bn-b1'},g), rV=el('rect',{x:r1(SX(0)),y:r1(by+13),width:r1(bw),height:bh,rx:4},bV); rV.style.fill=col;
  var tvb=tx(bV,SX(0),by+9,'ig-bb-s-t','80.000 persone (Vittore di Vita)','start'); tvb.style.fontSize=fs+'px';
  var bP=el('g',{'class':'ig-bn-b1'},g), yP=by+rg+13; var rP=el('rect',{x:r1(SX(0)),y:r1(yP),width:r1(SX(50000)-SX(0)),height:bh,rx:4},bP); rP.style.fill='#8FA5B8';
  var tpb=tx(bP,SX(0),yP-4,'ig-bb-s-t','50.000 «uomini» in tutto, prima che crescessero (Procopio)','start'); tpb.style.fontSize=fs+'px';
  var bH=el('g',{'class':'ig-bn-b2'},g), yH=by+rg*2+13;
  el('rect',{x:r1(SX(0)),y:r1(yH),width:r1(SX(15000)-SX(0)),height:bh,rx:4,'class':'ig-bn-hea'},bH); el('rect',{x:r1(SX(15000)),y:r1(yH),width:r1(SX(20000)-SX(15000)),height:bh,rx:4,'class':'ig-bn-hea2'},bH);
  el('path',{d:'M'+r1(SX(20000)+3)+' '+r1(yH+bh/2)+' H'+r1(SX(80000)-2),'class':'ig-bb-s-fam'},bH);
  var thb=tx(bH,SX(0),yH-4,'ig-bb-s-t','15.000-20.000 combattenti (Heather), più le famiglie','start'); thb.style.fontSize=fs+'px';
  var tAl=tx(bH,SX(80000)-2,yH+bh+(tel?11:13),'ig-bb-s-n','altri storici: cifre più basse','end'); tAl.style.fontSize=(tel?11:12.5)+'px';
  return {passo:function(t,ii,T){
    var a=T[9], v=E.out(fase(t,a+400,a+3200)); scrivi(nV,ii>=11?'15.000-20.000':ii===10?'80 × 1.000':num(Math.round(80000*(ii>=9?v:0)/1000)*1000));
    var cap=ii<=9?0:ii===10?1:2; if(g._cap!==cap){ g._cap=cap; tV.textContent=''; avvolgi(tV,capT[cap],w-8,lhC); }
    var z=1+.1*E.io(fase(t,a,T[11]+6000)); fissa(sc,'transform','translate('+r1((ix+iw*fx)*(1-z))+','+r1((iy+ih*fy)*(1-z))+') scale('+z.toFixed(4)+')');
    cls(bV,'vis',t>=a+2600); cls(bP,'vis',ii>=10&&t>=T[10]+800); cls(bH,'vis',ii>=11&&t>=T[11]+700); }};
}
function gbSchedaLato(g,defs,x,y,w,h,k,t,img,tel,id,tratt){ var ampio=w>600, fs=tel?12.5:ampio?18:13, lh=Math.round(fs*1.2), tw=Math.round(ampio?Math.max(w*.4,w-h*2.667):tel?w*.46:w*.4), cp=el('clipPath',{id:'ig-sc'+id},defs); el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:10},cp);
  var rr=el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:10,'class':'ig-bb-card-r'},g); if(tratt){ rr.style.strokeDasharray='6 5'; rr.style.stroke='#8C7A55'; rr.style.strokeWidth=1.6; }
  var im=el('image',{x:r1(x+tw),y:r1(y),width:r1(w-tw),height:r1(h),preserveAspectRatio:'xMidYMid slice','clip-path':'url(#ig-sc'+id+')'},g); href(im,'img/infografiche/patti/'+img+'.webp'); if(tratt) im.style.opacity=.6;
  var gt=el('g',null,g), tk=tx(gt,x+(ampio?18:10),0,'ig-bb-card-k',k.toUpperCase()), tt=el('text',{x:r1(x+(ampio?18:10)),y:r1(lh*1.2),'class':'ig-bb-card-t'},gt); if(ampio) tk.style.fontSize='14px'; tt.style.fontSize=fs+'px'; var nL=avvolgi(tt,t,tw-(ampio?34:16),lh);
  while(lh*(nL+1.4)>h-6&&fs>10.5){ fs-=.5; lh=Math.round(fs*1.2); tt.style.fontSize=fs+'px'; tt.textContent=''; nL=avvolgi(tt,t,tw-16,lh); }
  gt.setAttribute('transform','translate(0,'+r1(y+(h-lh*(nL+1.2))/2+lh*.85)+')'); }
function patti(svg,defs,W,H,pad,pienoQ){
  var gP=el('g',{'class':'ig-atto'},svg), pb=[pad+2,pad,W-2*pad-4,H-2*pad], tel=W<500, AR=1200/450;
  tx(gP,pb[0]+2,pb[1]+14,'ig-m-testata','CHE PATTI AVEVANO CON ROMA?');
  var PATTI=[['federati','alleati legati a Roma da un trattato','federati'],['laeti','potevano stabilirsi nell\'impero e dovevano servire nell\'esercito','laeti'],['nell\'esercito','altri entravano direttamente nell\'esercito romano','esercito']];
  var RIC=[['ricevevano terre','In Africa i Vandali ottennero terre.','terre'],['ricevevano imposte','Per i federati, secondo l\'ipotesi di Walter Goffart, una parte delle imposte delle province.','imposte']];
  var cards=[], nc=0;
  function card(x,y,w,h,k,t,img,cl,grande2){ var g=el('g',{'class':'ig-bb-card '+(cl||'')},gP); if(W/H>=1.15&&H<500&&!cl) gbSchedaLato(g,defs,x,y,w,h,k,t,img,tel,'b'+(nc++)); else gbScheda(g,defs,x,y,w,h,k,t,img,false,tel,'b'+(nc++)); cards.push(g); return g; }
  var y1=pb[1]+26, fondo=pb[1]+pb[3]-20, hh=fondo-y1, gap=8;
  var h3=(hh-2*gap)/3, h2=(hh-gap)/2;
  PATTI.forEach(function(p,j){ card(pb[0],y1+j*(h3+gap),pb[2],h3,p[0],p[1],p[2],'',false); });
  RIC.forEach(function(p,j){ card(pb[0],y1+j*(h2+gap),pb[2],h2,p[0],p[1],p[2],'ric',true); });
  var tP=tx(gP,pb[0]+2,pb[1]+pb[3]-4,'ig-m-avverte','Le fonti dell\'epoca sono brevi e si prestano a più letture. Le scene sono schemi.'); if(largo(tP)>pb[2]) tP.textContent='Le fonti si prestano a più letture; scene di schema.';
  return {g:gP,passo:function(t,T){ cards.forEach(function(c,j){ cls(c,'vis',j<3?(t>=T[12]+500+j*700&&t<T[13]):t>=T[13]+400+(j-3)*900); }); cls(tP,'vis',t>=T[12]+500); }};
}

/* I viaggi dei popoli, uno alla volta (23 dicembre 2026, l'utente: «sono veri e propri popoli che si muovono con carri, famiglie… mancano le frecce e i movimenti di molti popoli barbarici»): la carta si avvicina al
   cammino di un popolo, la strada si disegna con le sue date, la carovana la percorre (sul mare diventa una nave) e dove il popolo si ferma nasce la città. I luoghi e gli anni sono quelli della tabella POPOLI della pagina
   e di src/testi/dossier/popoli-in-moto.md; il percorso fra un luogo e l'altro è uno schema. Un tratto: [anno d'arrivo, luogo, punti sulla carta, per mare]. */
var VIAGGI=[
  {pop:[{k:'goti',nome:'Visigoti',via:[[376,'Danubio',[[700,222.7],[700,250],[699.5,285.4]]],[378,'Adrianopoli',[[699.5,285.4],[697,338.6]]],[410,'Roma',[[697,338.6],[636.2,370.2],[595.7,363.4],[584.5,342.9],[564.7,306.8],[532.1,273.5],[503.8,262.1],[487,268.3],[472.8,273.2],[474.9,304.9],[483.8,316.9],[481.5,340.4],[473.5,351.1]]],[418,'Tolosa',[[473.5,351.1],[454.5,310.8],[440.5,288.4],[414.8,285.2],[386.9,283.5],[359,280.5],[326,314.6],[303.1,302.6]]]],citta:'goti'}],dura:10500,anni:[376,378,410,418]},
  {pop:[{k:'vandali',nome:'Vandali e Alani',via:[[406,'Reno',[[579.2,182.1],[516.9,200.6],[468.8,198.5],[438.8,181.2],[415.9,175.6]]],[409,'Pirenei',[[415.9,175.6],[355.6,187],[333.2,170.3],[322.1,212.3],[292.1,288.1],[258.7,308.6],[252.9,312.2]]],[429,'Gibilterra',[[252.9,312.2],[219.4,315.7],[191.7,304.5],[176.9,303.3],[168,356.1],[162.2,378.5],[169.3,411.2],[160.8,441.9]]],[439,'Cartagine',[[160.8,441.9],[157.6,443.8],[156.9,459.1],[180.4,485],[229.7,480.3],[265.1,472.4],[295.6,459.2],[349.9,467.5],[391.4,455.7],[435.5,458.4]]],[455,'Roma',[[435.5,458.4],[452,420],[464,382],[470.5,355]],1]],citta:'vandali',cittaA:3},
    {k:'svevi',nome:'Svevi',via:[[406,'',[[501,172],[468,166],[411.7,184]]],[411,'Galizia',[[411.7,184],[366,200],[334,216],[303,286],[258.7,318],[205,324],[153.4,299.8]]]]}],dura:13500,anni:[406,409,429,439,455]},
  {pop:[{k:'franchi',nome:'Franchi',via:[[486,'Soissons',[[407,127.4],[376.2,142.4],[351.8,166],[346,183.1]]]],citta:'franchi'},
    {k:'alamanni',nome:'Alamanni',via:[[406,'Alsazia',[[446.6,185.6],[427.4,208.5],[412.4,220.7]]]]},
    {k:'burgundi',nome:'Burgundi',via:[[443,'Sapaudia',[[501.7,144.8],[440,177],[417.3,184.3],[379.3,255]]]]},
    {k:'sassoni',nome:'Angli e Sassoni',via:[[449,'Britannia',[[432.7,89.5],[414,97],[370,100],[322,113.5]],1]]}],dura:9500,anni:[406,443,449,486],insieme:1},
  {pop:[{k:'ostrogoti',nome:'Ostrogoti',via:[[375,'sotto gli Unni',[[788,214],[765,222],[742,232]]],[455,'Pannonia',[[742,232],[672.6,238.1],[612.9,235],[555.2,250.5]]],[476,'Mesia',[[555.2,250.5],[594.6,283.7],[633.1,297.6],[672.8,300.8]]],[493,'Ravenna',[[672.8,300.8],[636,309],[600,297],[577,287],[560,277],[503.8,262.1],[490.4,266.6],[469.3,297.2]]]],citta:'ostrogoti'}],dura:10500,anni:[375,455,476,493]},
  {pop:[{k:'longobardi',nome:'Longobardi',via:[[546,'Pannonia',[[527.2,211],[545,226],[554.7,242]]],[568,'Friuli',[[554.7,242],[523.9,253.7],[503.8,262.1],[494,262.5]]],[572,'Pavia',[[494,262.5],[470,271],[446,277],[423.6,279.4]]]],citta:'longobardi'}],dura:8500,anni:[546,568,572]}];
function viaggiPopoli(o){
  var defs=o.defs, mb=o.mb, tel=o.tel, grande=o.grande, lat=o.lat, F=o.F, asp=mb[3]/mb[2], RV=[1000,560], j;
  var g=el('g',{'class':'ig-atto ig-vg'},o.par), cp=el('clipPath',{id:'ig-vg-c'},defs); el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:12},cp); var so=el('g',{'clip-path':'url(#ig-vg-c)'},g);
  var ALT=tel?50:grande?84:lat?52:66, WN=tel?5.5:grande?8:6.5, fs=tel?12:grande?15.5:13;
  var tw=tel?104:grande?170:134, th=tel?52:grande?78:62, targa=[mb[0]+8,mb[1]+8,mb[0]+8+tw,mb[1]+8+th];
  function urta(a,b,p){ return a[0]<b[2]+p&&b[0]<a[2]+p&&a[1]<b[3]+p&&b[1]<a[3]+p; }
  var Q=VIAGGI.map(function(v,vi){
    /* l'inquadratura: il cammino intero, con l'aria per i cartellini e la targa */
    var xs=[], ys=[]; v.pop.forEach(function(p){ p.via.forEach(function(l){ l[2].forEach(function(q){ xs.push(q[0]); ys.push(q[1]); }); }); });
    var x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys), w=(x1-x0)*(tel?1.36:1.3)+24, h=(y1-y0)*(tel?1.5:1.42)+40; if(w*asp<h) w=h/asp; else h=w*asp;
    w=Math.max(w,tel?190:250); h=w*asp; var c=[(x0+x1)/2,(y0+y1)/2-h*.035], V=[c[0]-w/2,c[1]-h/2,w,h]; if(V[1]<0) V[1]=0; if(V[1]+V[3]>o.G.h) V[1]=Math.max(0,o.G.h-V[3]); var k=mb[2]/V[2], M=function(p){ return [mb[0]+(p[0]-V[0])*k,mb[1]+(p[1]-V[1])*k]; };
    var gv=el('g',{'class':'ig-atto'},so), gN=el('g',null,gv), gC=el('g',null,gv), gS=el('g',null,gv), gF=el('g',null,gv), gP=el('g',null,gv), duri=[targa], morbidi=[], pop=[];
    var alt=v.insieme?ALT*.72:ALT;
    v.pop.forEach(function(p,pi){ var col=o.col[p.k], tratti=[], tot=0;
      p.via.forEach(function(l){ var n=gbNastro(gN,l[2].map(M),{c:col,w:v.insieme?WN*.85:WN}); tratti.push({n:n,anno:l[0],luogo:l[1],mare:!!l[3],f:Math.sqrt(n.L)+4}); tot+=Math.sqrt(n.L)+4; });
      var a=0; tratti.forEach(function(q){ q.a=a/tot; a+=q.f; q.b=a/tot; for(var s=0;s<=q.n.L;s+=9){ var z=puntoA(q.n.p,s); morbidi.push([z[0]-7,z[1]-7,z[0]+7,z[1]+7]); } q.fine=puntoA(q.n.p,q.n.L); });
      var wl=WN*(v.insieme?.85:1), punta=el('path',{d:'M'+r1(wl*2.1)+' 0 L'+r1(-wl*.8)+' '+r1(-wl*1.7)+' L'+r1(-wl*.1)+' 0 L'+r1(-wl*.8)+' '+r1(wl*1.7)+' Z','class':'ig-bn-punta'},gF); punta.style.fill=col;
      var car=gbCarovana(gF,p.k,alt,false), nave=(p.via.some(function(l){ return l[3]; })||p.k==='vandali')?gbNave(gF,alt*.8):null;
      pop.push({p:p,col:col,tratti:tratti,punta:punta,car:car,nave:nave,staz:[]}); });
    /* le città dove si fermano, poi i cartellini: ognuno nel posto libero più vicino */
    pop.forEach(function(P){ if(!P.p.citta) return; var q=P.tratti[P.p.cittaA!=null?P.p.cittaA:P.tratti.length-1], Wc=alt*1.45, Hc=Wc*330/440, e=el('g',{'class':'ig-bn-cap ig-vg-citta'},gC), e2=el('g',{'class':'ig-bn-cap-c vis'},e), im=el('image',{x:r1(q.fine[0]-Wc/2),y:r1(q.fine[1]-Hc*.7),width:r1(Wc),height:r1(Hc),preserveAspectRatio:'none'},e2);
      href(im,'img/infografiche/plastico/popoli/citta_'+P.p.citta+'.webp'); P.citta=e; P.cq=q; q.cit=[q.fine[0]-Wc*.4,q.fine[1]-Hc*.5,q.fine[0]+Wc*.4,q.fine[1]+Hc*.22]; duri.push(q.cit); });
    pop.forEach(function(P){ P.tratti.forEach(function(q){ duri.push([q.fine[0]-8,q.fine[1]-8,q.fine[0]+8,q.fine[1]+8]); }); });
    pop.forEach(function(P){ P.tratti.forEach(function(q,qi){ if(!q.luogo) return;
      var gs=el('g',{'class':'ig-vg-st'},gS), dot=el('circle',{cx:r1(q.fine[0]),cy:r1(q.fine[1]),r:tel?4.2:5.4,'class':'ig-vg-dot'},gs); dot.style.stroke=P.col;
      var ga=el('g',{'class':'ig-vg-st'},gP), linea=el('path',{'class':'ig-vg-filo'},ga), gi=el('g',null,ga), t=tx(gi,0,0,'ig-vg-t','','start'), a=el('tspan',{'class':'ig-vg-a'},t), b=el('tspan',{'class':'ig-vg-l'},t); linea.style.stroke=P.col;
      var piu=v.insieme||P.p.k==='svevi'; a.textContent=(piu?P.p.nome:String(q.anno))+' '; b.textContent=piu?q.luogo+(P.p.k==='sassoni'?', data incerta':', '+q.anno):q.luogo; a.style.fill=o.scuro(P.col); t.style.fontSize=fs+'px'; var pw=largo(t)+16, ph=Math.round(fs*1.62), re=el('rect',{x:0,y:0,width:r1(pw),height:ph,rx:7,'class':'ig-vg-r'},gi); gi.insertBefore(re,t); re.style.stroke=P.col; t.setAttribute('x',8); t.setAttribute('y',r1(ph*.7));
      var best=null, B0=q.cit||[q.fine[0]-8,q.fine[1]-8,q.fine[0]+8,q.fine[1]+8];
      for(var gir=0;gir<3&&!best;gir++) for(var rr=6;rr<=(tel?70:110)&&!best;rr+=8){ var cs=[[(B0[0]+B0[2])/2,B0[3]+rr+ph/2],[B0[2]+rr+pw/2,q.fine[1]],[B0[0]-rr-pw/2,q.fine[1]],[(B0[0]+B0[2])/2,B0[1]-rr-ph/2],[B0[2]+rr+pw/2,B0[3]+rr*.6],[B0[0]-rr-pw/2,B0[3]+rr*.6],[B0[2]+rr+pw/2,B0[1]-rr*.6],[B0[0]-rr-pw/2,B0[1]-rr*.6]];
        for(var ci=0;ci<cs.length&&!best;ci++){ var bx=[cs[ci][0]-pw/2,cs[ci][1]-ph/2,cs[ci][0]+pw/2,cs[ci][1]+ph/2]; if(bx[0]<mb[0]+5||bx[2]>mb[0]+mb[2]-5||bx[1]<mb[1]+5||bx[3]>mb[1]+mb[3]-5) continue;
          if(duri.some(function(d){ return d!==q.cit&&!(d[0]===q.fine[0]-8&&d[1]===q.fine[1]-8)&&urta(bx,d,3); })||(q.cit&&urta(bx,q.cit,0))) continue; if(gir===0&&morbidi.some(function(d){ return urta(bx,d,0); })) continue; best=bx; } }
      if(!best){ var xx=clamp(q.fine[0]-pw/2,mb[0]+5,mb[0]+mb[2]-pw-5), yy=clamp(q.fine[1]+10,mb[1]+5,mb[1]+mb[3]-ph-5); best=[xx,yy,xx+pw,yy+ph]; }
      duri.push(best); gi.setAttribute('transform','translate('+r1(best[0])+','+r1(best[1])+')'); var px=clamp(q.fine[0],best[0]+6,best[2]-6), py=clamp(q.fine[1],best[1],best[3]); if(Math.abs(px-q.fine[0])+Math.abs(py-q.fine[1])>14) linea.setAttribute('d','M'+r1(q.fine[0])+' '+r1(q.fine[1])+' L'+r1(px)+' '+r1(py));
      P.staz.push({q:q,qi:qi,a:gs,b:ga}); }); });
    return {v:v,V:V,g:gv,pop:pop}; });
  /* la targa: l'anno che scorre e il nome del popolo */
  var gT=el('g',{'class':'ig-vg-targa'},so); el('rect',{x:r1(targa[0]),y:r1(targa[1]),width:tw,height:th,rx:10,'class':'ig-bn-yp'},gT);
  var tA=tx(gT,targa[0]+tw/2,targa[1]+th*.56,'ig-bn-y','','middle'); tA.style.fontSize=(tel?27:grande?42:33)+'px'; var tN=tx(gT,targa[0]+tw/2,targa[1]+th*.86,'ig-vg-nome','','middle');
  var av=tx(so,mb[0]+mb[2]-9,mb[1]+mb[3]-9,'ig-m-avverte su-carta vis','fra un luogo e l\'altro la strada è uno schema','end'); if(tel) av.textContent='strade: schemi';
  var vista=-1, tinto=-1;
  return {g:g,dure:VIAGGI.map(function(v){ return v.dura; }),
    pop:function(i){ return VIAGGI[i].pop.map(function(p){ return p.k; }); },
    /* i: il viaggio; tl: millisecondi dal suo inizio; Vp: l'inquadratura di partenza */
    passo:function(i,tl){ var q=Q[i], v=q.v, D=v.dura, da=i?Q[i-1].V:o.VW, kz=E.io(fase(tl,0,1100)), Vc=kz>=1?q.V:o.mix(da,q.V,kz); o.camera(Vc);
      Q.forEach(function(z,h){ cls(z.g,'vis',h===i&&kz>.93); });
      if(vista!==i){ vista=i; tN.textContent=v.insieme?(tel?'quattro popoli':'quattro popoli in moto'):v.pop[0].nome.toUpperCase(); var f0=tel?11:grande?15:12.5; tN.style.fontSize=f0+'px'; while(largo(tN)>tw-12&&f0>8){ f0-=.5; tN.style.fontSize=f0+'px'; } tN.style.fill=v.insieme?'#5A4A3A':o.scuro(o.col[v.pop[0].k]); }
      var u=fase(tl,1200,D-1700), annoOra=null, passati=[];
      q.pop.forEach(function(P){ var fine=false, dove=null, n=P.tratti.length;
        P.tratti.forEach(function(r,ri){ var gap=.18*(r.b-r.a), f=E.io(fase(u,r.a,r.b-(ri<n-1?gap:0))); gbSegui(r.n,f); if(f>0){ dove={r:r,f:f,ri:ri}; } r._f=f; if(f>=1) passati.push(r.anno); });
        P.staz.forEach(function(s){ var on=s.q._f>=.985; cls(s.a,'vis',on); cls(s.b,'vis',on); });
        fine=u>=1; if(P.citta) cls(P.citta,'vis',P.cq._f>=1);
        var su=!!dove&&!fine; cls(P.punta,'vis',!!dove&&dove.f>.02);
        if(dove){ var pt=gbPunto(dove.r.n,dove.f); fissa(P.punta,'transform','translate('+xy(pt)+') rotate('+r1(pt[2])+')');
          var bm=dove.r.mare||(P.p.k==='vandali'&&dove.ri===3&&dove.f<.075), dr=Math.round((((pt[2]%360)+360)%360)/45)%8;
          if(P.nave){ cls(P.nave.g,'vis',su&&bm); if(bm){ P.nave.pos(pt[0],pt[1]); P.nave.set(pt[2]); } }
          cls(P.car.g,'vis',su&&!bm); P.car.pos(pt[0],pt[1]+4); P.car.set(Math.floor(dove.r.n.L*dove.f/7)%2?'passo1':'passo2',dr);
          var a0=dove.ri?P.tratti[dove.ri-1].anno:dove.r.anno-(P.tratti.length>1?6:20); if(!annoOra||P===q.pop[0]) annoOra=lerp(a0,dove.r.anno,dove.f); }
        else { cls(P.car.g,'vis',false); if(P.nave) cls(P.nave.g,'vis',false); } });
      var fA=v.insieme?(tel?17:grande?26:21):(tel?27:grande?42:33); if(tA._f!==fA){ tA._f=fA; tA.style.fontSize=fA+'px'; } if(v.insieme) scrivi(tA,'V secolo'); else scrivi(tA,String(Math.round(annoOra==null?v.anni[0]:annoOra)));
      var ac=v.anni[0], uu=v.insieme?v.anni[Math.min(v.anni.length-1,Math.floor(u*v.anni.length))]:(annoOra==null?v.anni[0]:annoOra+.01); v.anni.forEach(function(x){ if(x<=uu) ac=x; }); if(tinto!==ac){ tinto=ac; o.tingi(ac); } },
    esci:function(){ vista=-1; tinto=-1; } }; }
function disegnaCarteBarbari(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.popoli||!G.citta) return;
  var lat=W/H>=1.15&&H<500, grande=W>=700&&H>=520, tel=W<500, defs=el('defs',null,svg), fasi=BARBARI.fasi, pad=tel?6:10, i, j;
  var T=[1300,6600,15000,23500,29500,35000,40500,53100,63000,70000,76500,82500,88500,94500], tFin=T[13]+7500;
  /* i colori dei popoli: pieni e ben diversi fra loro (e dalle tinte dello stato) */
  var POP=[
    {k:'goti',nome:'Goti',n2:'Visigoti',sg:'Vi',c:'#7B3FBF',
     st:[[235,'fuori'],[376,'Danubio, 376','il Danubio nel 376'],[378,'Adrianopoli, 378','Adrianopoli nel 378'],[410,'Roma, 410','Roma nel 410'],[418,'Aquitania, 418','Aquitania nel 418'],[507,'Spagna fino al 711','poi la Spagna, fino al 711']],
     leg:[[374,376,'376 Danubio',[[700,222.7],[700,250],[699.5,285.4]],[-9,-4,'end']],[377,378,'378 Adrianopoli',[[699.5,285.4],[697,338.6]],[-9,12,'end']],
       [407.5,410,'410 Roma',[[697,338.6],[636.2,370.2],[595.7,363.4],[584.5,342.9],[564.7,306.8],[532.1,273.5],[503.8,262.1],[487,268.3],[472.8,273.2],[474.9,304.9],[483.8,316.9],[481.5,340.4],[473.5,351.1]],[11,12,'start']],
       [411,418,'418 Aquitania',[[473.5,351.1],[454.5,310.8],[440.5,288.4],[414.8,285.2],[386.9,283.5],[359,280.5],[326,314.6],[303.1,302.6],[290.3,279.2]],[-10,-8,'end']]]},
    {k:'ostrogoti',nome:'Ostrogoti',sg:'Os',c:'#0F8A6C',
     st:[[235,'fuori'],[375,'sotto gli Unni, 375','sottomessi dagli Unni'],[455,'Pannonia, 455','Pannonia nel 455'],[476,'Mesia, 476','Mesia nel 476'],[493,'Italia fino al 552','Ravenna nel 493, fino al 552']],
     leg:[[375,378,'375 sotto gli Unni',[[788,214],[742,232]],[8,14,'start']],[453.5,455,'455 Pannonia',[[742,232],[672.6,238.1],[612.9,235],[555.2,250.5]],[0,22,'middle']],
       [473,476,'476 Mesia',[[555.2,250.5],[594.6,283.7],[633.1,297.6],[672.8,300.8]],[10,16,'start']],[488,493,'493 Ravenna',[[672.8,300.8],[633.1,297.6],[605.9,284.6],[581.5,281.6],[571.7,275.2],[503.8,262.1],[490.4,266.6],[469.3,297.2]],[-10,-10,'end']]]},
    {k:'vandali',nome:'Vandali e Alani',sg:'Va',c:'#E4B622',
     st:[[235,'fuori'],[406,'Reno, 406','il Reno nel 406'],[409,'Spagna, 409','la Spagna nel 409'],[429,'Africa, 429','l\'Africa nel 429'],[439,'Cartagine, 439','Cartagine nel 439'],[455,'Roma, 455','Roma nel 455'],[534,'cadono nel 534','il regno cade nel 534']],
     leg:[[400,406,'406 Reno',[[579.2,182.1],[516.9,200.6],[468.8,198.5],[438.8,181.2],[415.9,175.6]],[-10,22,'end']],
       [406.4,409,'409 Pirenei',[[415.9,175.6],[355.6,187],[333.2,170.3],[322.1,212.3],[292.1,288.1],[258.7,308.6],[252.9,312.2]],[12,14,'start']],
       [411,429,'429 Gibilterra',[[252.9,312.2],[219.4,315.7],[191.7,304.5],[176.9,303.3],[168,356.1],[162.2,378.5],[169.3,411.2],[160.8,441.9]],[-12,-3,'end']],
       [429.2,439,'439 Cartagine',[[160.8,441.9],[157.6,443.8],[156.9,459.1],[180.4,485],[229.7,480.3],[265.1,472.4],[295.6,459.2],[349.9,467.5],[391.4,455.7],[435.5,458.4]],[-10,26,'end']],
       [439.2,455,'455 Roma',[[435.5,458.4],[452,420],[466,382],[473.2,351.3]],[14,12,'start']]]},
    {k:'svevi',nome:'Svevi',sg:'Sv',c:'#B4540F',
     st:[[235,'fuori'],[409,'Spagna, 409','la Spagna nel 409'],[411,'Galizia fino al 585','la Galizia, fino al 585']],
     leg:[[404,406,'',[[468,166],[411.7,184]],[-8,-12,'end']],[409.2,411,'411 Galizia',[[411.7,184],[355.6,187],[322.1,212.3],[292.1,288.1],[258.7,308.6],[220.8,317.1],[191.7,304.5],[153.4,299.8]],[-10,-10,'end']]]},
    {k:'burgundi',nome:'Burgundi',sg:'Bu',c:'#D6336C',
     st:[[235,'fuori'],[472,'Sapaudia, regno','Sapaudia: un regno']],
     leg:[[457,472,'443 Sapaudia',[[501.7,144.8],[440,177],[417.3,184.3],[379.3,255],[360.8,261.9]],[-10,-8,'end']]]},
    {k:'franchi',nome:'Franchi',sg:'Fr',c:'#1F5FBF',
     st:[[235,'fuori'],[476,'Gallia, 476','la Gallia nel 476'],[486,'Soissons, 486','Soissons nel 486']],
     leg:[[470,476,'476',[[407,127.4],[376.2,142.4],[351.8,166]],[-8,-8,'end']],[484,486,'486 Soissons',[[351.8,166],[346,183.1]],[-10,14,'end']]]},
    {k:'alamanni',nome:'Alamanni',sg:'Al',c:'#6B7F1F',
     st:[[235,'fuori'],[536,'ai Franchi, 536','ceduti ai Franchi nel 536-537']],leg:[[404,406,'406 Alsazia',[[446.6,185.6],[427.4,208.5],[412.4,220.7]],[-10,16,'end']]]},
    {k:'sassoni',nome:'Angli e Sassoni',sg:'An',c:'#0E8FA8',
     st:[[235,'fuori'],[449,'Britannia (data incerta)','la Britannia (data discussa)']],
     leg:[[441,449,'Britannia',[[432.7,89.5],[423.5,93.4],[370,100],[317.6,113.5]],[0,-14,'middle']]]},
    {k:'longobardi',nome:'Longobardi',sg:'Lo',c:'#7A4A21',
     st:[[235,'fuori'],[546,'Pannonia, 546','Pannonia nel 546'],[568,'Italia, 568','Italia nel 568'],[572,'Pavia fino al 774','Pavia, fino al 774']],
     leg:[[480,493,'',[[450.2,105.4],[527.2,211]],[0,0,'middle']],[540,546,'546 Pannonia',[[527.2,211],[554.7,242]],[10,-6,'start']],
       [567,568,'568 Italia',[[554.7,242],[523.9,253.7],[503.8,262.1],[497.4,265.4],[487.4,261.2]],[10,-10,'start']],[569,572,'572 Pavia',[[487.4,261.2],[423.6,279.4]],[-10,-12,'end']]]},
    {k:'unni',nome:'Unni',sg:'Un',c:'#3A4558',
     st:[[370,'dalle steppe'],[376,'sul Dnestr, 376'],[425,'Pannonia, 425'],[451,'Gallia, 451'],[452,'Italia, 452'],[453,'finiscono dopo il 453']],
     leg:[[370,376,'376',[[846.3,183],[822,192],[802,200]],[0,-14,'middle']],[399,400,'',[[802,200],[721.4,218.7],[678.7,278.3]],[0,0,'middle']],[419,425,'425',[[678.7,278.3],[639.3,257.9],[586.7,237.5]],[0,-14,'middle']],
       [449,451,'451 Campi Catalaunici',[[586.7,237.5],[533.6,228],[500.1,213.9],[460.3,201],[415.9,175.6],[385.5,192.6],[360,195]],[-6,-12,'end']],
       [451.3,452,'452 Italia',[[360,195],[392,235],[424.3,273.7],[447.6,279]],[12,4,'start']],[452.3,453,'453',[[447.6,279],[487,268.3],[503.8,262.1],[553.7,250.6],[586.7,237.5]],[0,-14,'middle']]]}
  ];
  var CP={}, CT={}; POP.forEach(function(p){ CP[p.k]=p.c; });
  /* chi si accende in ogni momento (gli altri si spengono un poco): al più tre popoli in moto insieme */
  var FUOCO=[['goti','vandali','franchi','alamanni','sassoni'],['unni','ostrogoti','goti'],['vandali','svevi','unni'],['vandali','sassoni','burgundi','alamanni'],['unni'],['vandali','svevi','alamanni','burgundi'],['vandali','svevi','goti'],['burgundi','ostrogoti','franchi','longobardi','unni'],POP.map(function(p){ return p.k; })];
  var ANNI_MAPPA=[235,378,406,409,418,429,439,451,455,476,493,507,526,534,552,568];
  /* l'orologio degli anni: tempo (ms) → anno. Mai più di tre popoli in moto insieme: lo garantiscono le date di partenza e di arrivo di ogni tratto */
  var K=[[0,235],[T[1]+200,235],[T[1]+1100,368],[T[1]+3200,375],[T[1]+3900,376],[T[2]+200,376],[T[2]+1500,406],[T[6]+300,406],[T[6]+2400,409],[T[6]+2600,409],[T[6]+4400,411],[T[6]+4600,411],[T[6]+7200,429],[T[6]+7400,429],[T[6]+9400,439],[T[6]+9600,439],[T[6]+11900,455],
    [T[7]+300,455],[T[7]+2300,472],[T[7]+3900,476],[T[7]+5200,486],[T[7]+6600,493],[T[7]+8500,526],[T[8]+300,526],[T[8]+2400,534],[T[8]+3800,552],[T[8]+5200,568],[T[8]+6600,572]];
  function annoDi(t){ if(t<=K[0][0]) return K[0][1]; for(var q=1;q<K.length;q++) if(t<K[q][0]){ return lerp(K[q-1][1],K[q][1],E.io(fase(t,K[q-1][0],K[q][0]))*.5+fase(t,K[q-1][0],K[q][0])*.5); } return K[K.length-1][1]; }
  /* impaginazione: la carta, poi la legenda sotto (sul telefono coricato, sopra la carta in basso a destra) */
  var mb, lb;
  if(lat){ mb=[pad,pad,W-2*pad,H-2*pad]; lb=null; }
  else { var hMin=tel?72:grande?38:36, mh=Math.min(tel?(W-2*pad)*1.04:W-2*pad,H-3*pad-hMin), hLeg=H-3*pad-mh; var oy=0; mb=[pad,pad+oy,W-2*pad,mh]; lb=[pad,2*pad+mh+oy,W-2*pad,hLeg-oy]; }
  function vista(c,w,h){ var r=mb[2]/mb[3]; if(w/h<r) w=h*r; else h=w/r; return [c[0]-w/2,Math.max(0,c[1]-h/2),w,h]; }
  var V=tel&&!lat?vista([430,300],588,420):vista([502,262],grande?790:tel?650:720,grande?480:tel?540:430);
  var gA=el('g',{'class':'ig-atto'},svg), F=gbCarta(gA,defs,'ig-bn-c',V,mb), MP=F.M, sopra=F.sopra, kpx=F.k;
  /* la camera: la carta si ingrandisce con la trasformazione dello strato fermo; i disegni dei due ingrandimenti (376 sul basso Danubio, 406 sul Reno) stanno in gruppi che seguono la camera, così durante lo zoom restano incollati alla carta */
  var m0=F.carta.getAttribute('transform').match(/translate\(([-\d.]+),([-\d.]+)\) scale\(([\d.]+)\)/), kW=+m0[3], VW=[(mb[0]-(+m0[1]))/kW,(mb[1]-(+m0[2]))/kW,mb[2]/kW,mb[3]/kW], asp=mb[3]/mb[2];
  function vz(c,w){ return [c[0]-w/2,c[1]-w*asp/2,w,w*asp]; }
  function MZ(Vz){ var k=mb[2]/Vz[2]; return function(p){ return [mb[0]+(p[0]-Vz[0])*k,mb[1]+(p[1]-Vz[1])*k]; }; }
  function mixV(a,b,s){ var u=(1/b[2]-1/a[2])?(1/Math.exp(Math.log(a[2])+(Math.log(b[2])-Math.log(a[2]))*s)-1/a[2])/(1/b[2]-1/a[2]):s, w=Math.exp(Math.log(a[2])+(Math.log(b[2])-Math.log(a[2]))*s), ca=[a[0]+a[2]/2,a[1]+a[3]/2], cb=[b[0]+b[2]/2,b[1]+b[3]/2], c=[ca[0]+(cb[0]-ca[0])*u,ca[1]+(cb[1]-ca[1])*u]; return [c[0]-w/2,c[1]-w*asp/2,w,w*asp]; }
  var VZ1=vz(tel?[748,226]:[752,226],tel?250:270), VZ2=vz([452,178],tel?190:200), camKey='';
  function camera(t){ var s;
    if(t<T[1]+300) return VW; if(t<T[1]+1700) return mixV(VW,VZ1,E.io(fase(t,T[1]+300,T[1]+1700))); if(t<T[2]-1500) return VZ1; if(t<T[2]-300) return mixV(VZ1,VW,E.io(fase(t,T[2]-1500,T[2]-300)));
    if(t<T[2]+100) return VW; if(t<T[2]+1500) return mixV(VW,VZ2,E.io(fase(t,T[2]+100,T[2]+1500))); if(t<T[3]-1500) return VZ2; if(t<T[3]-100) return mixV(VZ2,VW,E.io(fase(t,T[3]-1500,T[3]-100))); return VW; }
  function zonaCam(Vc,gr,Vz){ var kc=mb[2]/Vc[2], m=Vz[2]/Vc[2]; fissa(gr,'transform','translate('+r1(mb[0]*(1-m)+(Vz[0]-Vc[0])*kc)+','+r1(mb[1]*(1-m)+(Vz[1]-Vc[1])*kc)+') scale('+m.toFixed(4)+')'); fissa(gr,'opacity',String(Math.round(clamp((m-.5)/.4,0,1)*100)/100)); }
  function tinta(s,rid){ if(rid==='britannia'&&annoMappa>=449) return CP.sassoni; if(!s) return null; if(s.indexOf('regno:')===0){ var q=s.slice(6), m={visigoti:'goti',vandali:'vandali',svevi:'svevi',burgundi:'burgundi',franchi:'franchi',italia:'ostrogoti',longobardi:'longobardi',anglosassoni:'sassoni',unni:'unni'}; if(q==='unni'||q==='avari') return null; return m[q]?CP[m[q]]:GB_REGNI[q]||null; } return GB_STATO[s]||null; }
  F.carta.classList.add('ig-bn-carta');
  /* il quadro delle regioni cambia solo quando cambia l'anno di tappa; la dissolvenza la fa il CSS */
  var annoMappa=-1;
  /* l'anno grande in alto a sinistra */
  var gY=el('g',{'class':'ig-bn-anno'},sopra), ypw=tel?82:grande?116:96, yph=tel?36:grande?54:44; el('rect',{x:r1(mb[0]+8),y:r1(mb[1]+8),width:ypw,height:yph,rx:9,'class':'ig-bn-yp'},gY);
  var tY=tx(gY,mb[0]+8+ypw/2,mb[1]+8+yph*.74,'ig-bn-y','235','middle'); tY.style.fontSize=(tel?28:grande?42:34)+'px';
  /* la macchia degli Unni */
  grad(defs,'ig-bn-unni',[[0,CP.unni,.5],[.45,CP.unni,.3],[.8,CP.unni,.08],[1,CP.unni,0]],{cx:'50%',cy:'50%',r:'50%'});
  var cU=MP([690,242]), blobG=el('g',{'class':'ig-bn-blob'},sopra), blobE=[[0,0,1,.8],[-.42,-.12,.7,.55],[.34,.22,.78,.6],[.08,-.4,.55,.5]].map(function(o){ return {o:o,e:el('ellipse',{fill:'url(#ig-bn-unni)'},blobG)}; });
  /* nastri, gettoni, cartellini */
  var rT=tel?13:grande?18:16, NOMEPOS={sassoni:[-(rT+4),4,'end'],longobardi:[rT+4,4,'start'],franchi:[-(rT+4),4,'end'],burgundi:[rT+4,4,'start'],alamanni:[-(rT+4),4,'end'],svevi:[rT+4,5,'start']}, ce=tel?68:grande?98:76, kd=tel?.72:1;
  var DISP={franchi:[-52,-16],sassoni:[50,8],longobardi:[30,-46],burgundi:[56,-4],alamanni:[-50,26],svevi:[-8,50]}; if(tel){ DISP.franchi=[-66,20]; NOMEPOS.sassoni=[rT+4,4,'start']; }
  var SHEET={goti:'viola',ostrogoti:'verdi',vandali:'arancio',svevi:'svevi',burgundi:'burgundi',franchi:'goti',alamanni:'alamanni',sassoni:'sassoni',longobardi:'longobardi',unni:'unni'}, OFFD=[[0,0],[-1,1],[-1,-1],[-2,0]];
  POP.forEach(function(p){
    p.g=el('g',{'class':'ig-bn-pop'},sopra); p.g.style.setProperty('--c',p.c);
    p.legs=p.leg.map(function(l,q){ var pts=l[3].map(MP), n=gbNastro(p.g,pts,{c:p.c,w:tel?5:grande?7:6}); var leg={da:l[0],y:l[1],lab:l[2],n:n,pts:pts,off:l[4]}, wl=tel?5:grande?7:6; leg.punta=el('path',{d:'M'+r1(wl*1.9)+' 0 L'+r1(-wl*.8)+' '+r1(-wl*1.6)+' L'+r1(-wl*.15)+' 0 L'+r1(-wl*.8)+' '+r1(wl*1.6)+' Z','class':'ig-bn-punta'},p.g); leg.punta.style.fill=p.c;
      if(l[2]){ var pg=el('g',{'class':'ig-bn-pill'},p.g), tt=tx(pg,0,4,'ig-bn-pill-t',tel?l[2].split(' ')[0]:l[2],'middle'), w=largo(tt)+12, rr=el('rect',{x:r1(-w/2),y:-9,width:r1(w),height:18,rx:9},pg); rr.style.fill=p.c; pg.insertBefore(rr,tt); leg.pill=pg; leg.pw=w; leg.ph=18; }
      return leg; });
    var p0=MP(p.leg.length?p.leg[0][3][0]:[0,0]); if(!p.leg.length){ var q0=G.popoli[p.k].t[0]; p0=MP(p.k==='alamanni'?[438,194]:[q0[1],q0[2]]); } p.p0=p0;
    p.disp=DISP[p.k]?[DISP[p.k][0]*kd,DISP[p.k][1]*kd]:null;
    if(p.disp){ p.guida=el('g',{'class':'ig-bn-guida'},p.g); el('line',{x1:r1(p0[0]),y1:r1(p0[1]),x2:r1(p0[0]+p.disp[0]),y2:r1(p0[1]+p.disp[1])},p.guida); el('circle',{cx:r1(p0[0]),cy:r1(p0[1]),r:3.2,fill:p.c},p.guida); }
    p.tok=gbGettone(p.g,p.c,p.sg,rT); p.tok.g.setAttribute('transform','translate('+xy(p0)+')');
    p.dr=el('g',{'class':'ig-bn-dr off'},p.g); p.legs.forEach(function(l){ if(l.pill) p.g.appendChild(l.pill); });      // i cartellini sopra le statuine
    p.drf=[]; if(!tel){ var f2=gbCarovana(p.dr,p.k,ce*.8,true); f2.of=[-3.5,.9]; p.drf.push(f2); } var f1=gbCarovana(p.dr,p.k,ce*(p.k==='unni'?1.08:1),false); f1.of=[0,0]; p.drf.push(f1);
    p.tn=tx(p.g,0,0,'ig-bn-nome',p.nome.split(' e ')[0]==='Vandali'?'Vandali':p.nome,'middle'); p.tn.style.fill=p.c; p.no=NOMEPOS[p.k]||[0,rT+(tel?11:14),'middle']; p.tn.setAttribute('text-anchor',p.no[2]);
    p.f=0; p.pos=null;
  });
  /* le etichette dei tratti: ognuna in un posto libero dentro la carta, senza toccare le altre; i tratti passati restano come punto con l'anno */
  var scatole=[], CANDS=[[10,-ce*.55,'start'],[-10,-ce*.55,'end'],[0,-ce*.8-6,'middle'],[ce*.5,2,'start'],[-ce*.5,2,'end'],[10,ce*.4+22,'start'],[-10,ce*.4+22,'end'],[0,ce*.4+30,'middle'],[ce*.6,-ce*.9,'start'],[-ce*.6,-ce*.9,'end']];
  POP.forEach(function(p){ p.legs.forEach(function(leg){ if(!leg.pill) return; var a=leg.pts[leg.pts.length-1], cand=CANDS.slice(), best=null;
      for(var c=0;c<cand.length&&!best;c++){ var d=cand[c], x=a[0]+d[0], y=a[1]+d[1]; if(d[2]==='start') x+=leg.pw/2-2; else if(d[2]==='end') x-=leg.pw/2-2; var b=[x-leg.pw/2-3,y-11,x+leg.pw/2+3,y+11];
        if(b[0]<mb[0]+4||b[2]>mb[0]+mb[2]-4||b[1]<mb[1]+4||b[3]>mb[1]+mb[3]-4) continue; if(scatole.some(function(o){ return b[0]<o[2]&&o[0]<b[2]&&b[1]<o[3]&&o[1]<b[3]; })) continue; best=[x,y,b]; }
      if(!best){ var d0=leg.off||CANDS[0], x0=clamp(a[0]+d0[0],mb[0]+leg.pw/2+4,mb[0]+mb[2]-leg.pw/2-4), y0=clamp(a[1]+d0[1],mb[1]+12,mb[1]+mb[3]-12); best=[x0,y0,[x0-leg.pw/2,y0-11,x0+leg.pw/2,y0+11]]; }
      scatole.push(best[2]); leg.pill.setAttribute('transform','translate('+xy([best[0],best[1]])+')');
      leg.dot=el('g',{'class':'ig-bn-dot'},p.g); var dc=el('circle',{cx:r1(a[0]),cy:r1(a[1]),r:3.6},leg.dot); dc.style.fill=p.c; var yt=tx(leg.dot,a[0]+(best[0]<a[0]?-6:6),a[1]-5,'ig-bn-yy',(leg.lab.match(/\d+/)||[''])[0],best[0]<a[0]?'end':'start'); yt.style.fill=p.c; });
  });
  /* il Girolamo: i nove popoli del suo elenco, una striscia in basso a destra (i luoghi non sono detti) */
  var gG=el('g',{'class':'ig-bn-gir'},sopra);
  var LISTA=['Quadi','Vandali','Sarmati','Alani','Gepidi','Eruli','Sassoni','Burgundi','Alamanni'];
  var gw=Math.min(mb[2]-24,grande?330:tel?mb[2]-20:290), gx=mb[0]+mb[2]-gw-10, gy0=mb[1]+mb[3]-10;
  var chips=[], cx0=0, cy0=0, ch=tel?19:22, fch=tel?11:12.5;
  LISTA.forEach(function(n){ var g=el('g',null,gG), t=tx(g,0,ch*.7,'ig-bn-chip-t',n,'start'); t.style.fontSize=fch+'px'; var w=largo(t)+14; if(cx0+w>gw){ cx0=0; cy0+=ch+5; }
    var r=el('rect',{x:0,y:0,width:r1(w),height:ch,rx:ch/2,'class':'ig-bn-chip'},g); g.insertBefore(r,t); t.setAttribute('x',7); g.setAttribute('transform','translate('+r1(cx0)+','+r1(cy0)+')'); cx0+=w+5; chips.push(g); });
  var hG=cy0+ch, tG=tx(gG,0,-6,'ig-bn-gir-t','L\'elenco di Girolamo, senza dire dove','start'); tG.style.fontSize=(tel?11:12.5)+'px';
  gG.setAttribute('transform','translate('+r1(gx)+','+r1(gy0-hG)+')');
  var fMag=segnoCarta(sopra,'fuoco',F.C('magonza'),tel?.9:1.2), nMag=luogo(sopra,F.C('magonza'),'Magonza',-10,tel?-12:-14,'end','grande');
  /* «perché?»: gli Unni ancora lontani dal Reno; le truppe richiamate in Italia (schemi) */
  var rP=gbNastro(sopra,[[690,262],[600,226],[520,208],[444,188]].map(MP),{c:CP.unni,w:tel?4:5,schema:true}), tP=tx(sopra,MP([560,205])[0],MP([560,205])[1]-(tel?9:14),'ig-bn-sch',tel?'lontani dal Reno':'ancora lontani dal Reno','middle');
  tP.style.fill=CP.unni;
  var rR=gbNastro(sopra,[[422,186],[434,218],[446,254]].map(MP),{c:'#9A2F2A',w:tel?4:5,schema:true}), tR=tx(sopra,MP([440,222])[0]+(tel?10:12),MP([440,tel?246:222])[1],'ig-bn-sch',tel?'truppe in Italia':'truppe richiamate in Italia','start'); tR.style.fill='#9A2F2A';
  /* ===== ingrandimento 1, il 376 sul basso Danubio: gli Unni arrivano da est, gli Ostrogoti cambiano posto e restano accanto a loro, i Goti passano il fiume verso sud (schema: i punti sono nostri, le date e i popoli quelli del testo) ===== */
  var wN=tel?6:grande?9:8, rZ=tel?15:grande?24:20, aZ=tel?42:grande?78:60, zf=tel?12:grande?15.5:14, LC='#2F5F7A';
  function lab(par,txt,col,anc){ var t=tx(par,0,0,'ig-bn-zlab',txt,anc||'middle'); t.style.fill=col; t.style.fontSize=zf+'px'; return t; }
  function ponTok(par,col,sg){ var tk=gbGettone(par,col,sg,rZ); tk.g.classList.add('ig-bn-zt'); return tk; }
  var Z1=el('g',{'class':'ig-bn-z'},sopra), z1=MZ(VZ1), uA=z1([788,214]), uB=z1([742,232]), uU=z1([802,200]), uG0=z1([700,216]), uG1=z1([699.5,284]);
  var nUn=gbNastro(Z1,[[930,160],[880,176],[838,190],[802,200]].map(z1),{c:CP.unni,w:wN}), pUn=gbCampiona(nUn.p), cUn=gbColonna(Z1,'unni',2,3,aZ,true);
  var nOs=gbNastro(Z1,[uA,uB],{c:CP.ostrogoti,w:wN-1}), gh=el('circle',{cx:r1(uA[0]),cy:r1(uA[1]),r:rZ,'class':'ig-bn-ghost'},Z1); gh.style.stroke=CP.ostrogoti;
  var nGo=gbNastro(Z1,[uG0,[699*0+(uG0[0]+uG1[0])/2,(uG0[1]+uG1[1])/2],uG1],{c:CP.goti,w:wN}), pGo=gbCampiona(nGo.p), cGo=gbColonna(Z1,'viola',3,3,aZ,false,'rank');
  var tkUn=ponTok(Z1,CP.unni,'Un'), tkOs=ponTok(Z1,CP.ostrogoti,'Os'), tkGo=ponTok(Z1,CP.goti,'Go'), lUn=lab(Z1,'Unni','#2E3646'), lOs=lab(Z1,'Ostrogoti','#0B6B53'), lGo=lab(Z1,'Goti','#5E2E96'), lDa=lab(Z1,'Danubio',LC);
  tkUn.g.setAttribute('transform','translate('+xy(uU)+')');
  var posDa=z1([642,262]); lDa.setAttribute('x',r1(posDa[0])); lDa.setAttribute('y',r1(posDa[1]));
  function upZ1(t){ var r=t-T[1], fU=E.io(fase(r,1500,3200)), fO=E.io(fase(r,3300,4500)), fG=E.io(fase(r,4600,6200)), po=[lerp(uA[0],uB[0],fO),lerp(uA[1],uB[1],fO)], hG=gbSu(pGo,pGo.L*fG);
    gbSegui(nUn,fU); cUn.upd(pUn,pUn.L*fU); cls(cUn.g,'vis',fU>0&&fU<.995); cls(tkUn.g,'vis',fU>=.995); cls(lUn,'vis',fU>=.995&&r>0); fissa(lUn,'x',r1(uU[0])); fissa(lUn,'y',r1(uU[1]-rZ-8));
    gbSegui(nOs,fO); cls(gh,'vis',fO>0); tkOs.g.setAttribute('transform','translate('+xy(po)+')'); cls(tkOs.g,'vis',r>=500); cls(lOs,'vis',r>=800); fissa(lOs,'x',r1(po[0])); fissa(lOs,'y',r1(po[1]+rZ+zf+5));
    gbSegui(nGo,fG); cGo.upd(pGo,pGo.L*fG); cls(cGo.g,'vis',fG>0&&fG<.995); tkGo.g.setAttribute('transform','translate('+xy(fG>=.995?uG1:uG0)+')'); cls(tkGo.g,'vis',r>=500&&(fG<=0||fG>=.995)); cls(lGo,'vis',r>=800);
    var lg=(fG>0&&fG<.995)?hG:(fG>=.995?uG1:uG0); fissa(lGo,'x',r1(lg[0])); fissa(lGo,'y',r1(lg[1]-rZ-8-(fG>0&&fG<.995?aZ*1.05:0))); cls(lDa,'vis',r>=900); }
  /* ===== ingrandimento 2, il Reno nel 406: colonne ordinate rivolte a ovest, Vandali e Alani (arancio), Svevi (ocra); il percorso si disegna dietro di loro, con la punta in testa alla colonna ===== */
  var aR=tel?34:grande?60:46, Z2=el('g',{'class':'ig-bn-z'},sopra), z2=MZ(VZ2);
  var nVa=gbNastro(Z2,[[620,214],[555,212],[500,206],[452,200],[418,196],[358,194]].map(z2),{c:CP.vandali,w:wN}), pVa=gbCampiona(nVa.p), cVa=gbColonna(Z2,'arancio',3,6,aR,false,'lane');
  var nSv=gbNastro(Z2,[[620,162],[555,160],[500,156],[452,152],[418,154],[358,156]].map(z2),{c:CP.svevi,w:wN}), pSv=gbCampiona(nSv.p), cSv=gbColonna(Z2,'svevi',2,5,aR,false,'lane');
  var lVa=lab(Z2,'Vandali e Alani','#A8560C'), lSv=lab(Z2,'Svevi','#7A5A00'), lRe=lab(Z2,'Reno',LC), pRe=z2([383,176]); lRe.setAttribute('x',r1(pRe[0])); lRe.setAttribute('y',r1(pRe[1]));
  function upZ2(t){ var r=t-T[2], fV=fase(r,1000,6200), fS=fase(r,1300,6500), hV=gbSu(pVa,pVa.L*fV), hS=gbSu(pSv,pSv.L*fS);
    gbSegui(nVa,fV); cVa.upd(pVa,pVa.L*fV); gbSegui(nSv,fS); cSv.upd(pSv,pSv.L*fS);
    cls(cVa.g,'vis',fV>0); cls(cSv.g,'vis',fS>0); cls(lVa,'vis',r>=1500); cls(lSv,'vis',r>=1500); cls(lRe,'vis',r>=1500);
    var xv=clamp(hV[0],mb[0]+largo(lVa)/2+8,mb[0]+mb[2]-largo(lVa)/2-8), xs=clamp(hS[0],mb[0]+largo(lSv)/2+8,mb[0]+mb[2]-largo(lSv)/2-8); if(hS[1]-aR*1.5<mb[1]+yph+14&&xs-largo(lSv)/2<mb[0]+ypw+16) xs=mb[0]+ypw+largo(lSv)/2+18;
    fissa(lVa,'x',r1(xv)); fissa(lVa,'y',r1(Math.min(hV[1]+aR*.64*1.5+aR*.22,mb[1]+mb[3]-8))); fissa(lSv,'x',r1(xs)); fissa(lSv,'y',r1(Math.max(hS[1]-aR*1.18-aR*.3,mb[1]+zf+8))); }
  /* i nomi dei regni (dalla tappa 7): sotto il gettone, nel colore del popolo */
  var KING={goti:'Visigoti',vandali:'Vandali',svevi:'Svevi',burgundi:'Burgundi',franchi:'Franchi',ostrogoti:'Ostrogoti',sassoni:'Angli e Sassoni',longobardi:'Longobardi'};
  /* posizioni scritte a mano: [x,y,ancora,punto da indicare con una lineetta]; dove la terra è troppo piccola per il nome (Galizia, Britannia, Italia del nord) il nome sta accanto, nel mare, con la lineetta; i Visigoti prima del 507 stanno in Aquitania, poi in Spagna */
  function kpos(k,y){ if(k==='goti') return y<507?[[300,284],'middle',null,'a']:[[212,366],'middle',null,'b'];
    return {vandali:[[335,486],'middle',null,'c'],svevi:[[166,255],'middle',[166,292],'d'],burgundi:[[380,264],'middle',null,'e'],franchi:[[352,208],'middle',null,'f'],ostrogoti:[[500,302],'middle',null,'g'],sassoni:[[346,tel?122:98],'start',[324,tel?126:102],'h'],longobardi:[[470,322],'end',[470,286],'i']}[k]; }
  var RG={goti:[418,9999],vandali:[429,534],svevi:[411,568],burgundi:[443,534],franchi:[481,9999],ostrogoti:[493,552],sassoni:[449,9999],longobardi:[568,9999]}, RGL={goti:[418,9999],vandali:[429,9999],svevi:[411,568],burgundi:[443,534],franchi:[481,9999],ostrogoti:[493,9999],sassoni:[449,9999],longobardi:[568,9999]}, ANNO_FINE={vandali:[534,'534'],ostrogoti:[552,'552'],goti:[568,'711'],longobardi:[568,'774']}, nomiKey='';
  var fsK=tel?12.5:grande?21:17;
  POP.forEach(function(p){ if(!KING[p.k]) return; p.re=tx(sopra,0,0,'ig-bn-regno',KING[p.k],'middle'); p.re.style.fontSize=fsK+'px'; p.re.style.fill=p.c; p.re.style.setProperty('--ct',p.c);
    p.rey=tx(sopra,0,0,'ig-bn-regno ig-bn-regno-y',ANNO_FINE[p.k]?ANNO_FINE[p.k][1]:'','middle'); p.rey.style.fontSize=(fsK*.8)+'px'; p.rl=el('g',{'class':'ig-bn-lead'},sopra); el('line',{'class':'ig-bn-lead-b'},p.rl); el('line',{'class':'ig-bn-lead-c'},p.rl); el('circle',{r:3.2,'class':'ig-bn-lead-p'},p.rl); });
  function posNomi(y,ii){ POP.forEach(function(p){ if(p.rl) cls(p.rl,'vis',!!(p.rl._on&&p.re._ex)); }); var vis=POP.filter(function(p){ return p.re&&p.re._ex; }), key=vis.map(function(p){ return p.k+kpos(p.k,y)[3]+(p.rey._t?1:0); }).join(); if(key===nomiKey) return; nomiKey=key; var box=[];
    vis.forEach(function(p){ var kp=kpos(p.k,y), w=(p.re._w||(p.re._w=largo(p.re)))+8, h=fsK+6, q=MP(kp[0]), x=kp[1]==='middle'?q[0]:kp[1]==='start'?q[0]+w/2:q[0]-w/2, yy=q[1], hy=p.rey._t?fsK*.85:0, ok=false, ds=[0,1,-1,2,-2,3,-3], d;
      x=clamp(x,mb[0]+w/2+4,mb[0]+mb[2]-w/2-4);
      for(d=0;d<ds.length&&!ok;d++){ var y2=clamp(q[1]+ds[d]*(h+hy),mb[1]+h,mb[1]+mb[3]-h-hy), b=[x-w/2,y2-h,x+w/2,y2+4+hy]; if(!box.some(function(o){ return b[0]<o[2]&&o[0]<b[2]&&b[1]<o[3]&&o[1]<b[3]; })){ ok=true; yy=y2; box.push(b); } } if(!ok) box.push([x-w/2,yy-h,x+w/2,yy+4+hy]);
      p.re.setAttribute('x',r1(x)); p.re.setAttribute('y',r1(yy)); p.rey.setAttribute('x',r1(x)); p.rey.setAttribute('y',r1(yy+fsK*.9));
      if(kp[2]){ var t=MP(kp[2]), a=[x,yy+(t[1]>yy?4+hy:-fsK*.5)], ls=p.rl.querySelectorAll('line'); [].forEach.call(ls,function(l){ l.setAttribute('x1',r1(a[0])); l.setAttribute('y1',r1(a[1])); l.setAttribute('x2',r1(t[0])); l.setAttribute('y2',r1(t[1])); }); var cc=p.rl.querySelector('circle'); cc.setAttribute('cx',r1(t[0])); cc.setAttribute('cy',r1(t[1])); p.rl._on=true; } else p.rl._on=false; cls(p.rl,'vis',p.rl._on&&p.re._ex); }); }
  var avvPar=null;
  /* la legenda dei popoli: gettone, nome, e dove sono arrivati (si riempie man mano) */
  var gL=el('g',{'class':'ig-bn-leg'},svg), righeL=[];
  function riga(p,x,y,w,h,solo){ var g=el('g',{'class':'ig-bn-riga',transform:'translate('+r1(x)+','+r1(y)+')'},gL), r=tel?8:10;
    var tk=gbGettone(g,p.c,'',r); tk.g.setAttribute('transform','translate('+r1(r+2)+','+r1(h/2-(solo?0:2))+')'); [].forEach.call(tk.s.querySelectorAll('.ig-gb-scudo,.ig-gb-sigla,.ig-gb-becco'),function(e){ e.remove(); });
    var tn=tx(g,2*r+9,(solo?h/2+4:15),'ig-bn-l-n',p.nome,'start'), ts=solo?null:el('text',{x:2*r+9,y:30,'class':'ig-bn-l-s'},g);
    return {g:g,tn:tn,ts:ts,w:w-(2*r+12),h:h,p:p}; }
  var avv=lb?tx(gL,lb[0]+lb[2]/2,lb[1]+lb[3]-3,'ig-m-avverte vis','strade e posizioni: schemi','middle'):tx(sopra,mb[0]+10,mb[1]+mb[3]-8,'ig-m-avverte su-carta vis','strade e posizioni: schemi','start');
  var fondoL=null, wl=Math.min(170,mb[2]*.4), xl=mb[0]+mb[2]-wl-6;
  if(!lb) fondoL=el('rect',{x:r1(xl),rx:8,width:r1(wl),'class':'ig-bn-leg-fondo'},gL);
  POP.forEach(function(p){ righeL.push(riga(p,0,0,200,20,true)); });
  righeL.forEach(function(r){ r.tn.style.fontSize=(tel?12:13.5)+'px'; r.nw=2*(tel?8:10)+9+largo(r.tn)+16; });
  /* la legenda: solo i popoli in scena nel passo, su una o due righe (a fianco, in colonna, sul telefono coricato) */
  var legKey='';
  function legenda(lit){ var key=lit.map(function(p){ return p.k; }).join(); if(key===legKey) return; legKey=key; var x=0, y=0, rh=tel?21:24, rowsW=[[]], tot=0;
    righeL.forEach(function(r){ var on=lit.indexOf(r.p)>=0; cls(r.g,'nasc',!on); });
    if(lb){ var cur=rowsW[0], curW=0; righeL.forEach(function(r){ if(lit.indexOf(r.p)<0) return; if(curW+r.nw>lb[2]&&cur.length){ cur=[]; rowsW.push(cur); curW=0; } cur.push(r); curW+=r.nw; });
      rowsW.forEach(function(row,q){ var w=row.reduce(function(a,r){ return a+r.nw; },0), x0=lb[0]+(lb[2]-w)/2; row.forEach(function(r){ fissa(r.g,'transform','translate('+r1(x0)+','+r1(lb[1]+q*rh+(tel?4:(lb[3]-16-rowsW.length*rh)/2))+')'); x0+=r.nw; }); }); }
    else { var n=0; righeL.forEach(function(r){ if(lit.indexOf(r.p)<0) return; fissa(r.g,'transform','translate('+r1(xl+8)+','+r1(mb[1]+mb[3]-8-lit.length*20+n*20-4)+')'); n++; }); fondoL.setAttribute('y',r1(mb[1]+mb[3]-14-lit.length*20)); fondoL.setAttribute('height',r1(lit.length*20+10)); cls(fondoL,'nasc',!lit.length); } }
  function stadio(p,y){ var s=p.st[0]; p.st.forEach(function(q){ if(q[0]<=y) s=q; }); return s; }
  /* le capitali: la carovana arrivata si ferma e al suo posto nasce la città (Tolosa 418, Cartagine 439, Soissons 486, Ravenna 493, Pavia 572) */
  var CAPI=[{k:'goti',nome:'Tolosa',a:418,b:9999,pt:[303.1,302.6]},{k:'vandali',nome:'Cartagine',a:439,b:534,pt:[435.5,458.4]},{k:'franchi',nome:'Soissons',a:486,b:9999,pt:[346,183.1]},{k:'ostrogoti',nome:'Ravenna',a:493,b:552,pt:[469.3,297.2]},{k:'longobardi',nome:'Pavia',a:572,b:9999,pt:[423.6,279.4]}];
  CAPI.forEach(function(c){ var pp=POP.filter(function(p){ return p.k===c.k; })[0]; c.o=gbCapitale(sopra,c.k,c.nome,MP(c.pt),pp.c,ce); });
  /* G. quanti erano: la folla */
  var gQ=el('g',{'class':'ig-atto'},svg), qb=[pad+4,pad,W-2*pad-8,H-2*pad], folla=quantiVandali(gQ,defs,qb,W,H,tel,grande,POP[2].c);
  /* H. i patti (schede, come prima) */
  var gP=regnoQuadro(svg,defs,W,H,pad);
  var noteVis=-1, ultimoI=-1, vistoA=-1;
  S.passo=function(t){
    var y=annoDi(t), ii=-1; T.forEach(function(x,q){ if(t>=x) ii=q; }); var mappa=ii<9, fi=FUOCO[Math.min(Math.max(ii,0),8)], zph=false;
    if(mappa){ var Vc=camera(t), kc=Vc[0].toFixed(2)+','+Vc[1].toFixed(2)+','+Vc[2].toFixed(2); if(kc!==camKey){ camKey=kc; var kk=mb[2]/Vc[2]; F.carta.setAttribute('transform','translate('+r1(mb[0]-Vc[0]*kk)+','+r1(mb[1]-Vc[1]*kk)+') scale('+kk.toFixed(4)+')'); zonaCam(Vc,Z1,VZ1); zonaCam(Vc,Z2,VZ2); }
      zph=ii===1||(ii===2&&t<T[3]-150); if(ii===1) upZ1(t); if(ii===2) upZ2(t); cls(Z1,'on',ii===1||(ii===2&&t<T[2]+400)); cls(Z2,'on',ii===2&&t>=T[2]+100); }
    cls(gA,'vis',mappa&&t>=T[0]-400); cls(gQ,'vis',ii>=9&&ii<=11); cls(gP.g,'vis',ii>=12);
    if(mappa){
      var am=gbAnnoTappa(Math.floor(y),ANNI_MAPPA); if(am!==annoMappa){ annoMappa=am; F.ricolora(statiDi(am===568?589:am),tinta); }
      scrivi(tY,String(y>=402&&y<407?406:Math.floor(y+.04)));
      var yInt=Math.floor(y);
      /* la macchia degli Unni cresce dal 370 e si dissolve dopo il 453 */
      var rU=y<370?0:y<376?lerp(0,62,(y-370)/6):y<400?lerp(62,84,(y-376)/24):y<425?lerp(84,96,(y-400)/25):y<449?96:lerp(96,118,fase(y,449,453)), vU=y<370?0:1-fase(y,453.5,455);
      blobE.forEach(function(b){ var o=b.o, rr=Math.max(1,rU)*kpx*o[2]; fissa(b.e,'cx',r1(cU[0]+o[0]*Math.max(1,rU)*kpx*1.1)); fissa(b.e,'cy',r1(cU[1]+o[1]*Math.max(1,rU)*kpx)); fissa(b.e,'rx',r1(rr*1.15)); fissa(b.e,'ry',r1(rr*.8)); }); fissa(blobG,'opacity',zph?'0':(vU*(fi.indexOf('unni')>=0||ii<2?1:.7)).toFixed(2));
      POP.forEach(function(p){
        var mov=false, ult=-1, lastLab=-1, dist=0;
        p.legs.forEach(function(l,q){ var f=E.io(fase(y,l.da,l.y)); gbSegui(l.n,f); if(f>0){ ult=q; if(l.pill) lastLab=q; } if(f>0&&f<1) mov=true; if(l.punta){ if(f>.02){ var qp=gbPunto(l.n,f); fissa(l.punta,'transform','translate('+xy(qp)+') rotate('+r1(qp[2])+')'); } cls(l.punta,'vis',f>.02); } });
        var fin=ii>=7, pos=p.p0, ang=0, f=0, pl=0;
        if(ult>=0){ var l=p.legs[ult]; f=E.io(fase(y,l.da,l.y)); var q=gbPunto(l.n,f); pos=[q[0],q[1]]; ang=q[2]; pl=ult*1000+l.n.L*f; }
        var vis=p.k==='unni'?y>=369.5&&vU>0:true, acc=fi.indexOf(p.k)>=0||mov, tpos=(ult<0&&p.disp)?[pos[0]+p.disp[0],pos[1]+p.disp[1]]:pos;
        var sei=ii===6, att=sei&&(p.k==='svevi'?(y>=409&&y<411.4):(p.k==='vandali'&&!(y>=409&&y<411.4))), sott=sei&&(p.k==='goti'||p.k==='ostrogoti'||p.k==='unni'), spento6=sei&&!sott&&p.k!=='vandali'&&p.k!=='svevi';
        cls(p.g,'nasc',!vis||zph||spento6); cls(p.g,'fi6',sott); cls(p.g,'rep',sei&&!sott&&!att); cls(p.g,'sp',!acc&&!sott); cls(p.g,'mov',mov); cls(p.g,'fin',fin);
        /* in marcia: un drappello di statuine; fermo: il gettone (spostato con una linea sottile dove si accavallano) */
        cls(p.dr,'off',!mov); cls(p.tok.g,'off',mov); if(p.guida) cls(p.guida,'vis',ult<0&&vis&&acc&&ii<7&&ii!==3&&!zph&&!sei);
        fissa(p.tok.g,'transform','translate('+xy(tpos)+')');
        if(mov){ var ca=Math.cos(ang*Math.PI/180), sa=Math.sin(ang*Math.PI/180), dr=Math.round((((ang%360)+360)%360)/45)%8, st=(Math.floor(pl/7)%2)?1:2, cav=p.k==='unni', u=ce*(tel?.42:.55); function mettiG(L,sc,sub){ L.forEach(function(fg){ var o=fg.of, px=pos[0]+(o[0]*ca-o[1]*sa)*u, py=pos[1]+(o[0]*sa+o[1]*ca)*u*.9+ce*.18; fg.pos(px,py); fg.set(cav?'c'+st:'passo'+st,dr); }); }
          mettiG(p.drf); if(p.drA){ var alt=y<411; cls(p.alN,'vis',alt); p.drA.forEach(function(fg){ cls(fg.g,'vis',alt); }); if(alt){ mettiG(p.drA); var o2=[-1,3.1+1.7]; p.alN.setAttribute('x',r1(pos[0]+(o2[0]*ca-o2[1]*sa)*u)); p.alN.setAttribute('y',r1(pos[1]+(o2[0]*sa+o2[1]*ca)*u*.9+ce*.18+14)); } } }
        var nm=(p.n2&&y>=418)?p.n2:(p.tn._base||(p.tn._base=p.tn.textContent)); scrivi(p.tn,nm);
        if(mov){ fissa(p.tn,'x',r1(pos[0])); fissa(p.tn,'y',r1(pos[1]+ce*.18+13)); p.tn.setAttribute('text-anchor','middle'); }
        else { fissa(p.tn,'x',r1(tpos[0]+p.no[0])); fissa(p.tn,'y',r1(tpos[1]+p.no[1])); p.tn.setAttribute('text-anchor',p.no[2]); }
        var tw=p.tn._w||(p.tn._w=largo(p.tn)+2), anc=p.tn.getAttribute('text-anchor'), nx=+p.tn.getAttribute('x'); if(anc==='end') nx=Math.max(nx,mb[0]+tw+4); else if(anc==='start') nx=Math.min(nx,mb[0]+mb[2]-tw-4); else nx=clamp(nx,mb[0]+tw/2+4,mb[0]+mb[2]-tw/2-4); fissa(p.tn,'x',r1(nx));
        cls(p.tn,'vis',acc&&!fin&&ii!==3&&vis&&!sott&&!(tel&&(ii===6&&mov||ii===5&&(p.k==='vandali'||p.k==='svevi'))));      // sul telefono i nomi non stanno sopra gli anni e le frecce: c'è la legenda
        p.legs.forEach(function(l,q){ if(l.pill) cls(l.pill,'vis',q===lastLab&&acc&&ii<7&&ii!==3&&!(tel&&ii===5)&&!sott); if(l.dot) cls(l.dot,'vis',q<lastLab&&acc&&ii<7&&ii!==3&&!sott&&E.io(fase(y,l.da,l.y))>=1); cls(l.n.g,'prec',sei&&q<ult&&!sott); if(l.punta) cls(l.punta,'prec',sei&&q<ult&&!sott); });
        if(p.re){ var rg=RGL[p.k], ex=fin&&y>=rg[0]&&y<rg[1], af=ANNO_FINE[p.k], tg=ex&&ii===8&&af&&y>=af[0]-(af[0]>550?0:0); cls(p.re,'vis',ex); p.re._ex=ex; cls(p.rey,'vis',!!tg); p.rey._t=!!tg; }
      });
      var mv=POP.filter(function(p){ return p.g.classList.contains('mov')&&p.tn.classList.contains('vis'); }).sort(function(a,b){ return +a.tn.getAttribute('y')-+b.tn.getAttribute('y'); }), pr=null;
      mv.forEach(function(p){ var yy=+p.tn.getAttribute('y'), xx=+p.tn.getAttribute('x'), w=p.tn._w||0; if(pr&&Math.abs(xx-pr.x)<(w+pr.w)/2+4&&yy-pr.y<15){ yy=pr.y+15; fissa(p.tn,'y',r1(yy)); } pr={x:xx,y:yy,w:w}; });
      cls(F.carta,'regni',ii>=7); CAPI.forEach(function(c){ var ya=Math.max(c.a,456), on=ii>=7&&y>=ya; cls(c.o.g,'vis',false); cls(c.o.cit,'vis',on&&y>=ya+2); cls(c.o.car,'vis',on&&y<ya+3); cls(c.o.g,'cad',y>=c.b); }); posNomi(y,ii); cls(blobG,'off',ii>=7); cls(rP.g,'off',ii>=7); cls(rR.g,'off',ii>=7);
      cls(fMag,'vis',y>=405.9&&ii>=3&&ii<=5); cls(nMag,'vis',!tel&&ii>=3&&ii<=5);
      cls(gG,'vis',ii===3); chips.forEach(function(g,q){ cls(g,'vis',ii===3&&t>=T[3]+500+q*260); });
      gbSegui(rP,ii===4?1:0); cls(tP,'vis',ii===4); gbSegui(rR,ii===5?1:0); cls(tR,'vis',ii===5);
      cls(avv,'vis',ii>=0);
    }
    /* la legenda: dove sono arrivati */
    cls(gL,'vis',mappa&&t>=T[0]&&!(lat&&ii===3));
    var lit; if(ii>=7){ lit=POP.filter(function(p){ var g=RG[p.k]; return g&&y>=g[0]&&y<g[1]; }); } else lit=POP.filter(function(p){ return fi.indexOf(p.k)>=0; }); legenda(lit);
    if(folla) folla.passo(t,ii,T); if(ii>=12) gP.passo(t,T);
  };
  /* i viaggi: il passo vecchio della carta (409-455, T[6]) lascia il posto a cinque viaggi */
  var gVg=el('g',null,gA), VG=viaggiPopoli({par:gVg,defs:defs,mb:mb,tel:tel,grande:grande,lat:lat,F:F,G:G,col:CP,VW:VW,mix:mixV,
    camera:function(Vc){ var kk=mb[2]/Vc[2]; F.carta.setAttribute('transform','translate('+r1(mb[0]-Vc[0]*kk)+','+r1(mb[1]-Vc[1]*kk)+') scale('+kk.toFixed(4)+')'); camKey=''; },
    tingi:function(a){ var am=gbAnnoTappa(a,ANNI_MAPPA); annoMappa=am; F.ricolora(statiDi(am===568?589:am),tinta); },
    scuro:function(c){ var h=function(q){ var v=Math.round(parseInt(c.slice(q,q+2),16)*.72); return (v<16?'0':'')+v.toString(16); }; return '#'+h(1)+h(3)+h(5); }});
  var inizi=[], xx=T[6]; VG.dure.forEach(function(d){ inizi.push(xx); xx+=d; }); var dopo=xx-T[7], passoCarte=S.passo, inVg=false;
  S.passo=function(t){ var q=-1; if(t>=T[6]&&t<xx) inizi.forEach(function(a,n){ if(t>=a) q=n; }); var on=q>=0;
    if(on!==inVg){ inVg=on; cls(sopra,'ig-via',on); cls(VG.g,'vis',on); if(!on){ VG.esci(); annoMappa=-1; camKey=''; } }
    if(!on){ passoCarte(t<T[6]?t:t-dopo); return; }
    cls(gA,'vis',true); cls(gQ,'vis',false); cls(gP.g,'vis',false); cls(gL,'vis',true); cls(F.carta,'regni',false); var ks=VG.pop(q); legenda(POP.filter(function(p){ return ks.indexOf(p.k)>=0; })); if(lat) cls(gL,'vis',false); VG.passo(q,t-inizi[q]); };
  S.dura=tFin+dopo;
  var TT=T.slice(0,6).concat(inizi,T.slice(7).map(function(q){ return q+dopo; }));
  S.battute=fasi.map(function(f,q){ return {t:TT[q],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   Poitiers (732 o 733)
   Aggiunta il 24 novembre 2026, nella tappa del 711, accanto a «Le navi». Quattro quadri: la spedizione sulla carta della pagina; il campo, dai sette giorni all'alba delle
   tende vuote; ciò che non sappiamo; le due letture. Fonti lette il 24 novembre 2026:
   - Cronaca del 754, edizione Mommsen, Chronica minora II (MGH, Auctores antiquissimi XI), pp. 361-362, testo di archive.org «chronicaminorasa11momm», e la traduzione
     inglese pubblicata su aymennjawad.org/23270. Munnuza «ex Maurorum gente» fa pace con i Franchi e si ribella agli Arabi di Spagna; Eudo gli aveva dato la figlia «causa federis …
     ob persecutionem Arabum differendam»; Abd al-Rahman lo assedia «in Cerritanensem [oppidum]» (in margine «Cerritanie»); Munnuza si getta «ab alto pinnaculo»; la testa e la figlia
     di Eudo sono portate al re, che la manda «maria transvectans» al califfo. Poi «montana Vacceorum dissecans»; Eudo, «ultra fluvio nomine Garonna vel Dornoniam», fugge: «solus deus
     numerum morientium vel pereuntium recognoscat»; «Turniensem eclesiam … depredare desiderat»; «consulem Francie interioris Austrie nomine Carrulum, virum ab ineunte etate belligerum
     et rei militaris expertum ab Eudone premonitum»; «dum pene per septem dies utrique de pugne conflictu excruciant, sese postremo in aciem parant»; «gentes septentrionales in ictu oculi
     ut paries immobiles permanentes sicut et zona rigoris glacialiter manent adstricti. Arabes gladio enecant»; «gens Austrie mole membrorum prevalida et ferrea manu per ardua
     pectorabiliter ferientes regem inventum exanimant»; «statim nocte prelio dirimente … videntes castra Arabum innumerabilia ad pugnam sese reservant»; all'alba «prospiciunt Europenses
     Arabum temtoria ordinata … nescientes cuncta esse pervacua»; gli esploratori trovano che «omnes tacite pernoctando cuneo stricto diffugiunt repatriando»; i Franchi temono agguati
     «per semitas», non inseguono e «spolias tantum et manubias decenter divisas in suas se leti recipiunt patrias». La cronaca non dà l'anno della battaglia, il luogo né numeri.
   - Continuazione di Fredegario, Recueil des historiens des Gaules II (nuova edizione 1869), pp. 454-455, capitolo CVIII (nell'edizione di Krusch è il capitolo 13: non verificato
     sull'edizione), testo di archive.org: «Eudone Duce a jure foederis recedente», Carlo passa la Loira e lo mette in fuga; Eudo «cernens se superatum atque derisum, gentem perfidam
     Sarracenorum ad auxilium contra Carlum Principem et gentem Francorum excitavit»; «cum Rege suo, Abdirama nomine, Garonnam transeunt, Burdegalensem urbem pervenerunt, ecclesiis igne
     concrematis … usque Pictavis progressi sunt, ubi basilica sancti Hilarii igne concremata … ad domum beatissimi Martini evertendam destinant. Contra quos Carlus Princeps audacter aciem
     instruit … Christo auxiliante, tentoria eorum subvertit … interfectoque Rege eorum, Abdirama nomine». Nota (k) del Recueil: già il Pagi riteneva inventato l'invito di Eudo, scritto
     «in gratiam Caroli» dall'anonimo che aggiunse questa parte «jussu Childebrandi Comitis».
   - Cronaca di Moissac (arriva all'818), stesso volume: «per Pampelonam et montes Pireneos», l'assedio di Bordeaux, Eudo battuto «super Garonna fluvio», la battaglia «in suburbio
     Pictavensi», «Rex Abderaman cecidit». Il numero dell'anno, nella scansione, non si legge con sicurezza.
   - Un rifacimento più tardo delle storie dei re dei Franchi, dal manoscritto edito da Labbe (stesso volume, p. 574): «non longe a Pictavis» e «extunc omnes coeperunt eum cognominare
     Martellum; quia sicut martellus cunctum ferrum subigit, sic ipse, Domino adjuvante, cuncta praelia frangebat».
   - Edward Gibbon, Decline and Fall, capitolo 52 (edizione Bury, volume VI, archive.org «historyofdecl06gibb»): «Perhaps the interpretation of the Koran would now be taught in the
     schools of Oxford»; «From such calamities was Christendom delivered by the genius and fortune of one man»; i 375.000 morti contro 1.500 Franchi sono «this incredible tale», che
     secondo la sua nota riferiscono Paolo Diacono e il Liber Pontificalis (questi due testi non sono stati letti).
   Dalla pagina: gli stati della carta nel 732 (passo del 732 in PASSI_CARTA[711], js/dati.js) e la Settimania araba fino al 759 (revisione dei confini in testa a js/dati.js).
   Schemi, detti nel disegno e nelle avvertenze: le linee della marcia, il luogo e l'orientamento del campo, le distanze, le figure e i loro colori (quelli della carta), le tende, le
   frecce delle ondate. Fredegario dice che Carlo «rovesciò le tende»; la Cronaca del 754 le fa trovare in piedi e vuote all'alba: il campo segue la Cronaca. Narbona e la Cerdagna non
   sono fra i luoghi della carta: sono proiettate qui con la stessa proiezione (cono conforme di src/mappa/genera.mjs) e andrebbero aggiunte a CITTA. */
var POITIERS={ titolo:"Poitiers", sotto:"732 o 733: i Franchi di Carlo Martello fermano Abd al-Rahman fra Tours e Poitiers, secondo la Cronaca del 754 e la fonte franca",
  fasi:[["Verso il 731","Eudo, duca d'Aquitania, ha dato la figlia in sposa a Munnuza, un capo berbero in rivolta, per tenere lontani gli Arabi. Abd al-Rahman, governatore arabo della Spagna, assedia Munnuza in Cerdagna. Munnuza si getta da una rupe; la figlia di Eudo viene mandata al califfo, oltre il mare."],
    ["732 o 733","Abd al-Rahman attraversa i monti dei Vasconi, cioè i Pirenei, ed entra nei territori dei Franchi. Una cronaca più tarda riferisce che passò per Pamplona."],
    ["732 o 733","Dopo aver superato la Garonna e la Dordogna, sconfigge Eudo, che fugge. «Solo Dio conosce il numero dei morti», scrive la Cronaca del 754. Secondo la fonte franca, a Bordeaux vengono incendiate le chiese."],
    ["732 o 733","Secondo la fonte franca, gli Arabi raggiungono Poitiers e bruciano la basilica di Sant'Ilario. La loro meta è Tours, dove intendono saccheggiare la chiesa di san Martino."],
    ["732 o 733","A fermarlo è Carlo, capo dei Franchi dell'Austrasia, «guerriero fin da giovane». Secondo la Cronaca del 754, Eudo lo aveva avvertito. La fonte franca, favorevole a Carlo, sostiene invece che Eudo avrebbe chiamato gli Arabi contro di lui."],
    ["Sette giorni","Per quasi sette giorni i due eserciti si logorano a vicenda, senza schierarsi per la battaglia. Le fonti non indicano il luogo esatto."],
    ["Il muro","Poi gli eserciti si schierano e combattono duramente. I popoli del nord, scrive la Cronaca, restano fermi «come un muro», stretti «come il ghiaccio». Gli Arabi cadono sotto le loro spade."],
    ["La morte del comandante","Gli uomini dell'Austrasia, «forti di membra e con la mano di ferro», raggiungono il re e lo uccidono. La fonte franca lo chiama Abdirama e attribuisce la vittoria all'aiuto di Cristo."],
    ["La notte","La notte interrompe lo scontro. I Franchi vedono l'immenso accampamento nemico e si preparano a combattere il giorno seguente. Ma nella notte gli Arabi si ritirano in silenzio, in file compatte."],
    ["L'alba","All'alba le tende sono in fila, come prima. I Franchi pensano che dentro ci siano gli Arabi, pronti a combattere. Gli esploratori le trovano vuote. Temendo un'imboscata, i Franchi non inseguono: si dividono il bottino e tornano a casa."],
    ["Quel che non sappiamo","Le fonti più vicine ai fatti non precisano l'anno: 732 o 733. La Cronaca del 754 non nomina Poitiers. Nessuna fonte dell'epoca indica il numero dei caduti: i 375.000 morti riportati più tardi non sono una cifra credibile."],
    ["Due letture","Per Edward Gibbon, alla fine del Settecento, Carlo salvò la cristianità: senza di lui, forse a Oxford si insegnerebbe il Corano. Altri storici interpretano la battaglia come il fallimento di una grande spedizione di saccheggio: gli Arabi si ritirano in ordine e mantengono il controllo di Narbona fino al 759."]],
  fonte:"Cronaca del 754, nel latino dell'edizione Mommsen (Chronica minora II, pp. 361-362) e in una traduzione inglese: l'autore è un cristiano della Spagna araba e scrive poco più di vent'anni dopo. Continuazione di Fredegario, nel Recueil des historiens des Gaules II, pp. 454-455: fu scritta per il conte Childebrando, dalla parte di Carlo. Cronaca di Moissac e un rifacimento più tardo delle storie dei re dei Franchi, nello stesso volume. Gibbon, capitolo 52, nell'edizione Bury. Le fonti più vicine non danno l'anno, il luogo esatto né i numeri. Le linee sulla carta sono uno schema; le posizioni di Narbona e della Cerdagna sono state inserite manualmente. Il campo di battaglia è un disegno schematico: luogo, orientamento, distanze, figure e colori non sono nelle fonti. La Continuazione di Fredegario racconta che Carlo rovesciò le tende; secondo la Cronaca del 754, invece, le tende furono trovate ancora in piedi ma vuote. Il disegno segue quest'ultima versione. Le scene in 3D sono uno schema: vesti, armi, cavalli, stendardo e forma delle tende non vengono dalle fonti. L'Aquitania del duca Eudo ha i confini approssimativi della regione sulla carta. La lettura della «razzia respinta» non viene da un'opera letta per questa infografica." };
/* Rifatta il 23 dicembre 2026 (l'utente: «Poitiers, rivedi un po' e proponimi cosa potrebbe essere migliorato. Tipo la scena della morte del re?»): carta a tutto palco con le terre di chi governa, i sette giorni e l'assalto a statuine
   (campoVivo), il muro, la morte di Abd al-Rahman, la notte e l'alba dalle tavole del plastico (src/plastico/poitiers.js), i 375.000 mostrati in scala (una statuina = 1.500 uomini). I testi sono quelli di prima */
COLORE_STATO['duca:eudo']='#93B4DE';
function disegnaPoitiers(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.citta) return;
  var oriz=W/H>=1.15, basso=oriz&&H<420, sm=basso||!oriz, defs=el('defs',null,svg), i, j, k;
  var T={a1:1400,a2:7400,a3:12800,a4:18600,a5:25000,b1:34000,b2:43000,b3:54000,b4:63600,b5:72000,c1:84000,d1:94000}; T.fin=T.d1+10600;
  var VERDE='#1F6B5A', BLU='#2B5488', EUDO='#4E77B0', fh=basso?82:oriz?112:126, SB=[0,0,W,H-fh], cp=el('clipPath',{id:'ig-po-sc-clip'},defs); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),rx:5},cp);
  grad(defs,'ig-po-gelo',[[0,'#E9F7FF',.62],[.6,'#BFE2F6',.34],[1,'#BFE2F6',0]],{cx:'50%',cy:'50%',r:'50%'});
  function atto(){ var g=el('g',{'class':'ig-atto'},svg), q=el('g',{'clip-path':'url(#ig-po-sc-clip)'},g); el('rect',{x:0,y:r1(SB[3]),width:W,height:fh,'class':'ig-m-fascia'},g); return {g:g,s:q}; }
  function testo(par,x,y,s,cl,fs,w,lh,an){ var t=el('text',{x:r1(x),y:r1(y),'class':cl},par); t.style.fontSize=fs+'px'; if(an) t.setAttribute('text-anchor',an); return {t:t,n:avvolgi(t,s,w,fs*(lh||1.2))}; }

  /* ---------- A. dai Pirenei a Tours ---------- */
  var st={}, s7=statiDi(711); for(k in s7) st[k]=s7[k]; if(!COLORE_STATO.califfato) COLORE_STATO.califfato='#48A48C'; if(!COLORE_STATO['regno:asturie']) COLORE_STATO['regno:asturie']='#BF7A1E';
  [['hispania','califfato'],['spania','califfato'],['gallaecia','califfato'],['settimania','califfato'],['asturie','regno:asturie'],['aquitania','duca:eudo'],['alvernia','duca:eudo']].forEach(function(q){ st[q[0]]=q[1]; });      /* come il passo del 732 della carta; l'Aquitania ha il colore del suo duca, coi confini approssimativi della regione */
  var A=atto(), gA=A.g, vh=oriz?166:186, vw=vh*W/SB[3]; if(vw<150){ vw=150; vh=vw*SB[3]/W; } var V=[(oriz?306:305)-vw/2,oriz?183:172,vw,vh], F=finestra(A.s,defs,'ig-po-clipA',V,SB,{stati:st}), M=F.M, sA=F.sopra, Cq=F.C; staccaCarta(F,gA);
  var PT={}; ['pamplona','bordeaux','poitiers','tours','metz','orleans','tolosa'].forEach(function(c){ PT[c]=G.citta[c]||(G.luoghi||{})[c]; if(PT[c]) PT[c]=[PT[c].x,PT[c].y]; }); if(!PT.pamplona||!PT.bordeaux||!PT.poitiers||!PT.tours||!PT.metz||!PT.orleans||!PT.tolosa) return;
  var NA=[326,314.6], CE=[308.2,328.5], GA=[290,264];      /* Narbona e la Cerdagna, proiettate come la carta; oltre la Garonna e la Dordogna */
  poteri(F,[['FRANCHI',oriz?358:350,oriz?212:206,'#24426B'],['AQUITANIA',306,oriz?277:279,'#1F4274'],['CALIFFATO',oriz?272:262,oriz?338:339,'#17594A']],basso?11:W<420?11:16);
  var lar=clamp(W*.0105,5,8.5), alt=basso?25:oriz?38:28, gN=el('g',null,sA);
  var nFi=nastroTratti(gN,[CE,[322,330],[341,337]].map(M),VERDE,lar*.6), n1=nastroVivo(gN,[[246,334],PT.pamplona,[262,303],PT.bordeaux].map(M),VERDE,lar), n2=nastroVivo(gN,[PT.bordeaux,[281,268],GA,[294,250],PT.poitiers].map(M),VERDE,lar), n3=nastroTratti(gN,[PT.poitiers,[(PT.poitiers[0]+PT.tours[0])/2-2,(PT.poitiers[1]+PT.tours[1])/2],PT.tours].map(M),VERDE,lar),
    nEu=nastroTratti(gN,[GA,[307,255],[322,244]].map(M),EUDO,lar*.85), nCa=nastroTratti(gN,[PT.metz,[352,204],PT.orleans,[309,223]].map(M),BLU,lar), nAv=nastroVivo(gN,[[322,244],[332,226],[338,212]].map(M),EUDO,lar*.9), nCh=nastroVivo(gN,[[318,248],[298,280],[274,303]].map(M),EUDO,lar*.9);
  var dA=drappello(sA,'verdi',alt,[[-.5,-.14],[0,.1],[.46,-.12]]), dC=drappello(sA,'goti',alt,[[-.5,-.14],[0,.1],[.46,-.12]]);
  /* i luoghi che bruciano, secondo la fonte franca */
  function rogo(p,a){ var q=M(p), g=el('g',{'class':'ig-f ig-po-rogo',transform:'translate('+r1(q[0]+a*.1)+','+r1(q[1]-a*.12)+') scale('+r1(a*10)/1000+')'},sA); el('ellipse',{cx:0,cy:8,rx:62,ry:22,'class':'ig-po-brace'},g); [[-26,.62,.2],[24,.7,.5],[0,1,0]].forEach(function(f){ var u=el('g',{transform:'translate('+f[0]+',0) scale('+f[1]+')'},g), w=el('g',{'class':'ig-po-fiam',style:'animation-delay:-'+f[2]+'s'},u); el('path',{d:'M-24 6 C-38 -26 -12 -42 -8 -78 C8 -58 6 -46 14 -36 C18 -44 18 -50 17 -58 C38 -34 36 -6 24 6 Q0 18 -24 6 Z',fill:'#E4571B'},w); el('path',{d:'M-14 6 C-22 -14 -6 -24 -3 -46 C10 -30 20 -18 14 6 Q0 13 -14 6 Z',fill:'#FFC247'},w); }); return g; }
  var fBO=rogo(PT.bordeaux,basso?20:oriz?34:26), fPO=rogo(PT.poitiers,basso?20:oriz?34:26), sGa=segnoCarta(sA,'scontro',M(GA),.95), sCE=segnoCarta(sA,'assedio',M(CE),.95);
  var bt=[(PT.poitiers[0]+PT.tours[0])/2+1,(PT.poitiers[1]+PT.tours[1])/2], zBT=el('g',{'class':'ig-f'},sA), qB=M(bt); el('ellipse',{cx:r1(qB[0]),cy:r1(qB[1]),rx:r1(5.5*F.k),ry:r1(12*F.k),transform:'rotate(28 '+xy(qB)+')','class':'ig-ca-zona'},zBT);
  function eti(p,s,dx,dy,an,cl){ var q=M(p), t=tx(sA,q[0]+dx,q[1]+dy,'ig-cb-et scuro '+(cl||''),s,an); if(sm) t.style.fontSize='11px'; return nelRiquadro(t,SB)||t; }
  var eEu=eti([322,244],'Eudo fugge',10,-4,'start'), eFi=eti([341,337],sm?'al califfo':'al califfo, oltre il mare',-4,17,'middle'), eCa=eti([352,204],'Carlo',4,-13,'middle'), eAv=eti([335,226],'avverte Carlo',9,6,'start'), eCh=eti([297,282],'chiama gli Arabi',10,24,'start'), eBt=tx(zBT,qB[0]+7*F.k+4,qB[1]+4*F.k,'ig-cb-et scuro vis','luogo esatto ignoto','start'); if(sm) eBt.style.fontSize='11px'; nelRiquadro(eBt,SB);
  var CT=[['pamplona','Pamplona',-9,4,'end',T.a2],['bordeaux','Bordeaux',-10,5,'end',300],['poitiers','Poitiers',-10,8,'end',300],['tours','Tours',-9,-6,'end',300,'grande'],['tolosa','Tolosa',9,4,'start',300,'tenue'],['orleans','Orléans',6,-9,'start',T.a5],['metz','Metz',-6,-10,'end',T.a5]].map(function(n){ return {g:luogo(sA,M(PT[n[0]]),n[1],n[2],n[3],n[4],n[6]||''),t:n[5]}; });
  CT.push({g:luogo(sA,M(NA),'Narbona',9,4,'start','tenue'),t:300},{g:luogo(sA,M(CE),'Cerdagna',sm?0:-10,sm?17:14,sm?'middle':'end',''),t:T.a1+300});
  var avv=tx(gA,W-10,19,'ig-m-avverte su-carta',basso||!oriz?'percorsi indicativi':'percorsi indicativi: le fonti non li danno','end');
  var REG=[['Cerdagna','Munnuza è assediato. La figlia di Eudo è mandata al califfo.','Cronaca del 754',T.a1+500],['I monti dei Vasconi','I Pirenei. «Per Pamplona», aggiunge una cronaca più tarda.','Cronaca del 754; Cronaca di Moissac',T.a2+300],['Garonna e Dordogna','Eudo è sconfitto: «solo Dio conosce il numero dei morti».','Cronaca del 754',T.a3+400],['Bordeaux','Le chiese sono incendiate.','Continuazione di Fredegario',T.a3+3300],['Poitiers',"Bruciata la basilica di Sant'Ilario.",'Continuazione di Fredegario',T.a4+1500],['Tours','La meta: la chiesa di san Martino.','Cronaca del 754; Continuazione di Fredegario',T.a4+3300],
    ['Cronaca del 754','Eudo, sconfitto, avverte Carlo.',"un cristiano della Spagna araba, poco più di vent'anni dopo",T.a5+300],['Fonte franca','Eudo, battuto da Carlo, chiama gli Arabi contro di lui.','Continuazione di Fredegario, dalla parte di Carlo',T.a5+4600]].map(function(r){ var g=el('g',{'class':'ig-f'},gA), y=SB[3], n=tx(g,16,y+(sm?21:30),'ig-m-chi',r[0]); n.style.fontSize=(sm?15:20)+'px'; var q=testo(g,16,y+(sm?40:58),r[1],'ig-m-cita-t',sm?14.5:19,oriz&&r[3]>=T.a5?W-(basso?290:400)-40:W-32); tx(g,16,y+(sm?40:58)+(q.n-1)*(sm?14.5:19)*1.2+(sm?16:22),'ig-m-cita-chi',r[2]); return {g:g,t:r[3]}; });
  var lgw=Math.min(W-20,oriz?520:W-20), gLA=el('g',{'class':'ig-f'},gA), lgA=linguette(gLA,oriz?W-(basso?290:400)-12:12,SB[3]+(oriz?fh/2-(basso?15:18):fh-42),oriz?basso?290:400:W-24,[['CRONACA DEL 754','Eudo avverte Carlo'],['FONTE FRANCA','Eudo chiama gli Arabi']],basso?30:36);

  /* ---------- B. sette giorni e l'assalto: statuine ---------- */
  var B=atto(), gB=B.g, hS=basso?19:oriz?31:23, fb=SB, mu=T.b2+5600, xF=function(t){ return W*lerp(oriz?.2:.17,oriz?.36:.34,E.io(fase(t,T.b2-200,T.b2+1200))); }, xc=W*(oriz?.36:.34)+hS*1.95, fl=.56*hS*.8, nf=Math.max(5,Math.floor((fb[3]-hS*2)/3/fl)), pas=nf*fl+hS*.12, y0=fb[3]/2+hS*.55, TA=16, sg=function(y){ return -y*.36; };      // le schiere stanno di sbieco: TA gradi, sg lo scarto lungo la riga
  var giorno=function(t){ return clamp((t-T.b1-500)/((T.b2-T.b1-900)/7),0,6.999); }, buio=function(t){ if(t>T.b2-300) return .4*(1-fase(t,T.b2-300,T.b2+500))*0; var g=giorno(t)%1; return .42*Math.max(0,Math.sin((g-.5)*Math.PI*2)); };
  /* una tenda a capanna, come quelle delle tavole */
  function tendina(x,px,py,s){ function f(c,l){ x.fillStyle=c; x.beginPath(); l.forEach(function(q,n){ if(n) x.lineTo(px+q[0]*s,py+q[1]*s); else x.moveTo(px+q[0]*s,py+q[1]*s); }); x.closePath(); x.fill(); } f('#C9B588',[[-.12,-.82],[.52,-1.02],[.88,-.22],[.26,.06]]); f('#D6C497',[[.06,-.88],[.2,-.92],[.56,-.08],[.42,-.02]]); f('#2F8468',[[.2,-.08],[.82,-.36],[.88,-.22],[.26,.06]]); f('#F0E2BC',[[-.12,-.82],[.26,.06],[-.56,.06]]); f('#7A6242',[[-.12,-.72],[-.02,.06],[-.16,.06]]); }
  var VV=campoVivo(S,svg,gB,fb,{alto:hS,parti:['goti','verdi'],finche:[T.b1-900,mu+900],terra:{seme:732,a:'#D9D79A',b:'#A9B26A',s:.9,colli:[[.1,.1,.2,.1],[.6,.05,.2,.08],[.95,.95,.14,.08]].map(function(q){ return [q[0]*W,q[1]*fb[3],q[2]*W,q[3]*fb[3],hS*.5]; })},
    dipingi:function(x,C){ var R=caso(41), mt=hS*.55, n; for(n=0;n<60;n++){ var px=R()*W, py=R()*fb[3], c=n%4?12+n%2:8+n%3; if(c<12&&py>fb[3]*.1&&py<fb[3]*.93) continue; if(c<12) C.ombra(x,px,py,mt,mt*.34); C.cosa(x,c,px,py,c<12?mt:mt*.7); }
      for(n=0;n<(oriz?3:2)*7;n++){ var cc=n%(oriz?3:2), rr=Math.floor(n/(oriz?3:2)); C.ombra(x,W*(oriz?.83:.85)+cc*hS*1.75,hS*1.5+rr*(fb[3]-hS*2)/6.4,hS*.7,hS*.26); tendina(x,W*(oriz?.83:.85)+cc*hS*1.75,hS*1.5+rr*(fb[3]-hS*2)/6.4,hS*.92); } },
    sopra:function(x,t){ var b=buio(t); if(b>.01){ x.fillStyle='rgba(16,26,62,'+b.toFixed(3)+')'; x.fillRect(0,0,W,fb[3]); } }});
  for(j=-1;j<2;j++) (function(j){ VV.schiera({p:'goti',t:'f',n:[3,nf],passo:[.6,.56],seme:740+j,guarda:TA,assetto:TA,dal:T.b1-300,al:mu+800,dove:function(t){ return [xF(t)+sg(j*pas),y0+j*pas]; },verso:function(){ return 0; },stretta:function(t){ return 1-.1*E.io(fase(t,T.b2,T.b2+1400)); },lotta:function(t){ return t>T.b2+2200; },morti:{q:.05,t0:T.b2+2400,t1:mu}});
    [0,1].forEach(function(o){ var onda=function(t){ var p=(t-T.b2-900-o*1500-Math.abs(j)*180)/3000; if(p<=0) return 0; if(o||p<1) return E.io(clamp(p<.5?p/.42:1-(p-.62)/.38,0,1)); return 0; }; VV.schiera({p:'verdi',t:'f',n:[3,nf-1],passo:[.7,.62],seme:760+j*3+o,guarda:180+TA,assetto:180+TA,dal:T.b1-300,al:mu+800,dove:function(t){ return [lerp(W*(oriz?.62:.63)+o*hS*2.6,xc+hS*.4,onda(t))+sg(j*pas),y0+j*pas]; },verso:function(){ return 180; },lotta:function(t){ return onda(t)>.9; },morti:{q:.34,t0:T.b2+2300+o*1500,t1:T.b2+3700+o*1400}}); }); })(j);
  /* le pattuglie dei sette giorni: si avvicinano e tornano indietro */
  [-1,1].forEach(function(j){ [['goti',0],['verdi',180]].forEach(function(q){ var su=function(t){ var g=giorno(t)+(j>0?.45:0); return t<T.b1+500||t>T.b2-500?0:.5-.5*Math.cos(clamp(g,0,7)*Math.PI*2/1); }; VV.schiera({p:q[0],t:'c',n:[1,3],passo:[1.4,1],seme:780+j+q[1],guarda:q[1],dal:T.b1-100,al:T.b2+600,dove:function(t){ var f=su(t); return q[1]?[lerp(W*.58,W*.47,f)+sg(j*pas*.8),y0+j*pas*.8]:[lerp(W*(oriz?.27:.28),W*.4,f)+sg(j*pas*.8),y0+j*pas*.8]; },verso:function(){ return q[1]; }}); }); });
  VV.polvere([-1,0,1].map(function(j){ return [xc+sg(j*pas),y0+j*pas,hS*2.6]; }),function(t){ return .4*fase(t,T.b2+1900,T.b2+2600); });
  var gE=el('g',null,gB), eF=tx(gE,W*(oriz?.2:.18),fb[3]*.5,'ig-cb-et scuro vis','Franchi','middle'), eA=tx(gE,W*(oriz?.68:.7),fb[3]*.5,'ig-cb-et scuro vis','Arabi','middle'), eS=tx(gE,10,fb[3]-9,'ig-cb-et scuro vis ig-m-lieve',oriz&&!basso?'numeri, posizioni e colori: uno schema':'schema','start');
  var gG=el('g',{'class':'ig-f'},gE), gw=sm?132:176, gh=sm?46:58, gx=W*.475-gw/2, gy=sm?26:16; el('rect',{x:r1(gx),y:gy,width:gw,height:gh,rx:9,'class':'ig-v-targa'},gG); var gT=tx(gG,gx+gw/2,gy+gh*.45,'ig-m-chi','GIORNO 1','middle'); gT.style.fontSize=(sm?15:20)+'px'; var PAL=[]; for(i=0;i<7;i++) PAL.push(el('circle',{cx:r1(gx+gw/2+(i-3)*(sm?15:20)),cy:r1(gy+gh*.74),r:sm?4.4:6,'class':'ig-po-palla'},gG));

  /* ---------- le scene del plastico ---------- */
  var P=atto(), gP=P.g, QD=[['muro',mu,T.b3,.46,.52,.05],['re0',T.b3,T.b3+4700,.5,.5,.05],['re1',T.b3+4700,T.b4,.5,.62,.05],['notte0',T.b4,T.b4+3100,.5,.6,0],['notte1',T.b4+3100,T.b5,.5,.6,0],['alba0',T.b5,T.b5+3000,.5,.6,0],['alba1',T.b5+3000,T.b5+7000,.5,.6,0],['alba2',T.b5+7000,T.c1,.5,.6,0]].map(function(q){ var a=quadroPl(P.s,'poitiers/'+q[0]+'.webp',SB,q[3],q[4],q[5]); return {a:a,n:q[0],da:q[1],al:q[2]}; }), Q={}; QD.forEach(function(q){ Q[q.n]=q.a; });
  Q.muro.et(oriz?.2:.32,.07,'i Franchi'); Q.muro.et(oriz?.8:.74,oriz?.27:.2,'gli Arabi'); Q.re0.et(.536,.2,'Abd al-Rahman'); Q.re1.et(.5,.765,'Abd al-Rahman, ucciso'); Q.notte0.et(.5,.115,"l'accampamento degli Arabi"); Q.notte1.et(.5,.93,'gli Arabi si ritirano'); Q.alba0.et(.4,.93,'i Franchi, pronti a combattere'); Q.alba1.et(.55,.115,'le tende sono vuote'); Q.alba2.et(.5,.93,'il bottino, diviso');
  var qg=Q.muro.p(.3,.55), gelo=el('ellipse',{cx:r1(qg[0]),cy:r1(qg[1]),rx:r1(SB[3]*.62),ry:r1(SB[3]*.5),fill:'url(#ig-po-gelo)','class':'ig-f'},Q.muro.z), gLP=el('g',{'class':'ig-f'},gP), lgP=linguette(gLP,(W-lgw)/2,10,lgw,[['CRONACA DEL 754','«il re»'],['FONTE FRANCA','«di nome Abdirama»']],basso?30:36), eSc=tx(gP,10,SB[3]-9,'ig-cb-et scuro vis ig-m-lieve',oriz&&!basso?'scena in 3D: vesti, armi e tende sono uno schema':'schema','start');
  /* la fascia dei cinque tempi: chi sono, e le parole delle fonti */
  var cM=oriz?W*(basso?.36:.33):0; [gB,gP].forEach(function(g){ [['goti','Franchi','li guida Carlo',BLU],['verdi','Arabi','li guida Abd al-Rahman',VERDE]].forEach(function(q,k){ var a=basso?32:oriz?44:30, x=oriz?16:16+k*(W-20)/2, y=SB[3]+(oriz?fh*(k?.92:.46):34); figurina(g,q[0],'fermo',1,x+a*.36,y,a); var n=tx(g,x+a*.85,y-a*.45,'ig-m-chi',q[1]); n.style.fill=q[3]; n.style.fontSize=(basso?13:oriz?17:14)+'px'; var s=tx(g,x+a*.85,y-a*.45+(oriz&&!basso?17:13),'ig-m-chi-t',q[2]); if(sm) s.style.fontSize='10.5px'; }); if(oriz) el('line',{x1:r1(cM),x2:r1(cM),y1:r1(SB[3]+12),y2:r1(H-12),'class':'ig-m-filo'},g); });
  var gCi=el('g',{'class':'ig-atto'},svg), CIT=[['«per quasi sette giorni si logorano a vicenda; alla fine si schierano»','Cronaca del 754 · pene per septem dies',T.b1+300],['«i popoli del nord restano immobili come un muro, stretti come il ghiaccio»','Cronaca del 754 · ut paries immobiles… glacialiter',T.b2+900],["«la gente dell'Austrasia, forte di membra e con la mano di ferro, trova il re e lo uccide»",'Cronaca del 754 · regem inventum exanimant',T.b3+300],["«con l'aiuto di Cristo… ucciso il loro re, di nome Abdirama»",'Continuazione di Fredegario · Christo auxiliante',T.b3+4900],['«la notte divide i combattenti»','Cronaca del 754 · nocte prelio dirimente',T.b4+200],['«nella notte se ne vanno tutti in silenzio, in file strette, verso casa»','Cronaca del 754 · tacite pernoctando cuneo stricto',T.b4+3100],['«vedono le tende degli Arabi in fila… non sanno che sono tutte vuote»','Cronaca del 754 · nescientes cuncta esse pervacua',T.b5+400],['«si dividono il bottino e tornano, contenti, nelle loro terre»','Cronaca del 754 · in suas se leti recipiunt patrias',T.b5+7000]].map(function(q){ var g=el('g',{'class':'ig-f'},gCi), fs=basso?14.5:oriz?21:15.5, x=oriz?cM+20:16, w=W-x-14, r=testo(g,x,0,q[0],'ig-m-cita-t',fs,w), y=oriz?SB[3]+fh/2-((r.n-1)*fs*1.2+(basso?16:22))/2+fs*.25:SB[3]+60; r.t.setAttribute('y',r1(y)); r.t.querySelectorAll('tspan').forEach(function(s,ii){ if(s.hasAttribute('y')) s.setAttribute('y',r1(y+ii*fs*1.2)); }); tx(g,x,y+(r.n-1)*fs*1.2+(basso?16:oriz?22:17),'ig-m-cita-chi',q[1]); return {g:g,t:q[2]}; });

  /* ---------- C. quel che non sappiamo: il numero, in scala ---------- */
  var gC=el('g',{'class':'ig-atto'},svg), pd=sm?8:16, sx=oriz?W*.35:W-2*pd, hs=oriz?(H-3*pd)/2:basso?0:92; el('rect',{x:0,y:0,width:W,height:H,'class':'ig-m-fascia'},gC);
  [["L'ANNO",'732 o 733',"Le fonti più vicine ai fatti non precisano l'anno."],['IL LUOGO','fra Tours e Poitiers','La Cronaca del 754 non nomina Poitiers. Il punto esatto non è noto.']].forEach(function(q,k){ var w=oriz?sx:(W-3*pd)/2, x=pd+(oriz?0:k*(w+pd)), y=pd+(oriz?k*(hs+pd):0), h=oriz?hs:112, y9=oriz&&!basso?34:0, g=el('g',{'class':'ig-f'},gC), fs=basso?18:oriz?33:17, r; el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:10,'class':'ig-po-foglio'},g); tx(g,x+12,y+y9+(sm?18:30),'ig-m-testata',q[0]); r=testo(g,x+12,y+y9+(sm?40:66),q[1],'ig-m-chi',fs,w-20,1.12); r=testo(g,x+12,y+y9+(sm?40:66)+(r.n-1)*fs*1.12+(sm?17:30),q[2],'ig-m-chi-t',sm?11:17,w-30,1.3); q.g=g; (gC._s=gC._s||[]).push(g); });
  var cx=oriz?2*pd+sx:pd, cy=oriz?pd:pd*2+112, cw=W-pd-cx, ch=H-pd-cy, gK=el('g',{'class':'ig-f'},gC); el('rect',{x:r1(cx),y:r1(cy),width:r1(cw),height:r1(ch),rx:10,'class':'ig-po-foglio'},gK); tx(gK,cx+14,cy+(sm?19:30),'ig-m-testata','I NUMERI SCRITTI PIÙ TARDI');
  var nT=tx(gK,cx+14,cy+(sm?44:72),'ig-m-chi','375.000 Arabi'); nT.style.fontSize=(basso?20:oriz?34:20)+'px'; nT.style.fill=VERDE; var nF=tx(gK,cx+cw-14,cy+(sm?44:72),'ig-m-chi','1.500 Franchi','end'); nF.style.fontSize=(basso?16:oriz?24:14)+'px'; nF.style.fill=BLU;
  var tH=basso?56:oriz?86:80, ar=[cx+14,cy+(sm?52:88),cw-(sm?66:110)-14,ch-(sm?52:88)-tH], best=null, col, rig; for(col=12;col<=36;col++){ rig=Math.ceil(250/col); var a0=Math.min(ar[2]/col/.5,ar[3]/rig/.74); if(!best||a0>best[0]) best=[a0,col,rig]; } var af=best[0], dx=ar[2]/best[1], dy=ar[3]/best[2], mod=el('g',{id:'ig-po-uomo'},defs), FILE=[]; figurina(mod,'verdi','fermo',2,0,0,af);
  for(i=0;i<best[2];i++){ var gr=el('g',{'class':'ig-po-fila'},gK); gr.style.transitionDelay=(i*70)+'ms'; for(j=0;j<best[1]&&i*best[1]+j<250;j++) href(el('use',{x:r1(ar[0]+(j+.5)*dx),y:r1(ar[1]+(i+.92)*dy)},gr),'#ig-po-uomo'); FILE.push(gr); }
  var uF=el('g',{'class':'ig-f'},gK); figurina(uF,'goti','fermo',2,cx+cw-(sm?34:56),ar[1]+ar[3]*.5+af*.5,af); var u1=tx(uF,cx+cw-(sm?34:56),ar[1]+ar[3]*.5+af*.5+16,'ig-m-chi-t','1.500','middle');
  var gn=el('g',{'class':'ig-f'},gK), n1t=tx(gn,cx+14,cy+ch-tH+(sm?14:24),'ig-m-chi-t','ogni statuina: 1.500 uomini'), n2t=testo(gn,cx+14,cy+ch-tH+(sm?30:46),"Le fonti del tempo non danno numeri. Già Gibbon chiamava questi «una storia incredibile».",'ig-m-cita-t',sm?13:18,cw-28);
  var bo=el('g',{'class':'ig-ca-bollo'},el('g',{transform:'translate('+r1(ar[0]+ar[2]/2)+','+r1(ar[1]+ar[3]/2)+')'},gK)), bs=sm?1.15:1.75, bT=tx(el('g',{transform:'scale('+bs+')'},bo),0,6,'ig-ca-bollo-t','NON CREDIBILE','middle'), bw=largo(bT)+26; (function(){ var r=el('rect',{x:r1(-bw/2),y:-13,width:r1(bw),height:27,rx:4,'class':'ig-ca-bollo-r'},bT.parentNode); bT.parentNode.insertBefore(r,bT); })();

  /* ---------- D. due letture, ognuna con la sua immagine ---------- */
  var gD=el('g',{'class':'ig-atto'},svg), mh=basso?52:oriz?86:78, LT=[]; el('rect',{x:0,y:0,width:W,height:H,'class':'ig-m-fascia'},gD);
  [['muro',.4,.5,'PER GIBBON, UNA SVOLTA',[['«Forse oggi nelle scuole di Oxford si insegnerebbe a interpretare il Corano.»','ig-m-cita-t',1],["Edward Gibbon, Storia della decadenza e caduta dell'Impero romano, capitolo 52, fine Settecento",'ig-m-chi-t',.62]]],['notte1',.55,.62,'PER ALTRI, UNA RAZZIA RESPINTA',[['Più che un tentativo di conquista fermato, una grande spedizione respinta.','ig-m-cita-t',1],['Gli Arabi si ritirano in ordine, racconta la Cronaca del 754. La Settimania, con Narbona, resta loro fino al 759.','ig-m-chi-t',.66]]]].forEach(function(q,k){
    var w=oriz?(W-3*pd)/2:W-2*pd, hh=oriz?H-mh-3*pd:(H-mh-4*pd)/2, x=pd+(oriz?k*(w+pd):0), y=pd+(oriz?0:k*(hh+pd)), g=el('g',{'class':'ig-f'},gD), im=oriz?[x,y,w,hh*(basso?.4:.5)]:[x,y,w*.36,hh], id='ig-po-cl'+k, c=el('clipPath',{id:id},defs), tq=oriz?[x+14,y+im[3],w-36,hh-im[3]]:[x+im[2]+10,y,w-im[2]-36,hh]; el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(hh),rx:10},c); el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(hh),rx:10,'class':'ig-po-foglio'},g); var gi=el('g',{'clip-path':'url(#'+id+')'},g), sc=el('svg',{x:r1(im[0]),y:r1(im[1]),width:r1(im[2]),height:r1(im[3]),viewBox:'0 0 '+r1(im[2])+' '+r1(im[3])},gi); quadroPl(sc,'poitiers/'+q[0]+'.webp',[0,0,im[2],im[3]],q[1],q[2],0).g.classList.add('vis');
    var fs=basso?16:oriz?24:17, gt; for(;fs>=11;fs-=.5){ if(gt) gt.remove(); gt=el('g',null,g); var yy=tq[1]+(sm?20:30), tt=testo(gt,tq[0],yy,q[3],'ig-m-testata',sm?11:13,tq[2],1.2); yy+=(tt.n-1)*(sm?13.2:15.6)+(sm?4:10); q[4].forEach(function(p){ var f=Math.max(sm?10.5:12.5,fs*p[2]); yy+=f; var r=testo(gt,tq[0],yy,p[0],p[1],f,tq[2],1.2); yy+=(r.n-1)*f*1.2+(sm?5:9); }); if(yy<tq[1]+tq[3]-6) break; } LT.push(g); });
  var gM=el('g',{'class':'ig-f'},gD), yM=H-mh-pd, fm=basso?12.5:oriz?18:14; el('rect',{x:pd,y:r1(yM),width:r1(W-2*pd),height:mh,rx:10,'class':'ig-po-foglio'},gM); tx(gM,pd+14,yM+(sm?16:25),'ig-m-testata','IL SOPRANNOME'); testo(gM,pd+14,yM+(sm?32:49),"«Martello»: «come il martello doma ogni ferro, così lui, con l'aiuto del Signore, spezzava ogni battaglia». Lo spiega un racconto franco più tardo.",'ig-m-cita-t',fm,W-2*pd-28,1.18);

  /* ---------- la regia ---------- */
  S.passo=function(t){ S._t=t; var vA=t>=300&&t<T.b1-400; cls(gA,'vis',vA);
    if(t<T.b1){ CT.forEach(function(c){ cls(c.g,'vis',t>=c.t); }); cls(avv,'vis',t>=T.a1+800&&t<T.a5); cls(sCE,'vis',t>=T.a1+700&&t<T.a3); var fm1=t<T.a3-300?E.io(fase(t,T.a1+2200,T.a1+4200)):0; nFi.a(fm1); cls(eFi,'vis',fm1>.7);
      var f1=E.io(fase(t,T.a2+300,T.a2+4200)), f2=E.io(fase(t,T.a3+200,T.a4+1500)), g2=t<T.a3+1500?lerp(0,.45,E.io(fase(t,T.a3+200,T.a3+1500))):lerp(.45,1,E.io(fase(t,T.a4,T.a4+1500))), f3=E.io(fase(t,T.a4+2200,T.a4+4200))*.72; f2=t>=T.a3+200?g2:0; var q1=n1.a(f1), q2=n2.a(f2), q3=n3.a(f3), nn=q3?n3:q2?n2:n1, ff=q3?f3:q2?f2:f1, q=q3||q2||q1; fissa(n1.g.lastChild,'opacity',f2>.02?0:1); fissa(n2.g.lastChild,'opacity',f3>.02?0:1);
      cls(dA.g,'vis',!!q); if(q){ var pq=puntoA(nn.p,Math.max(0,nn.L*ff-alt*.55)); dA.a(t,pq[0],pq[1]-lar*.2,q[2],(t<T.a2+4200)||(t>T.a3+200&&t<T.a3+1500)||(t>T.a4&&t<T.a4+1500)||(t>T.a4+2200&&t<T.a4+4200)); }
      cls(sGa,'vis',t>=T.a3+1400); var fe=t<T.a5?E.io(fase(t,T.a3+1900,T.a3+3400)):0; nEu.a(fe); cls(eEu,'vis',fe>.7); cls(fBO,'vis',t>=T.a3+3300); cls(fPO,'vis',t>=T.a4+1500);
      var fc=E.io(fase(t,T.a5+1700,T.a5+4000)), qc=nCa.a(fc); cls(eCa,'vis',fc>.3); cls(dC.g,'vis',!!qc); if(qc){ pq=puntoA(nCa.p,Math.max(0,nCa.L*fc-alt*.55)); dC.a(t,pq[0],pq[1],qc[2],fc<1); }
      var due=t>=T.a5+4600; cls(gLA,'vis',t>=T.a5); lgA(due?1:0); var fa=due?0:E.io(fase(t,T.a5+500,T.a5+1700)), fh2=due?E.io(fase(t,T.a5+4800,T.a5+6300)):0; nAv.a(fa); nCh.a(fh2); cls(eAv,'vis',fa>.6); cls(eCh,'vis',fh2>.6); cls(zBT,'vis',t>=T.a5+4000);
      var ri=-1; REG.forEach(function(r,k){ if(t>=r.t) ri=k; }); REG.forEach(function(r,k){ cls(r.g,'vis',k===ri); }); }
    var vB=t>=T.b1-400&&t<mu; cls(gB,'vis',vB); if(t>=T.b1-900&&t<mu+900){ VV.passo(t); cls(gG,'vis',t>=T.b1+300&&t<T.b2-200); var gg=Math.floor(giorno(t)); scrivi(gT,'GIORNO '+(gg+1)); PAL.forEach(function(p,k){ cls(p,'on',k<=gg); }); fissa(eF,'x',r1(Math.max(34,xF(t)-hS*(sm?1.2:2.2)))); }
    var vP=t>=mu&&t<T.c1-200; cls(gP,'vis',vP); if(t>=mu-600&&t<T.c1+600){ QD.forEach(function(q){ var on=t>=q.da&&t<q.al||(q.n==='alba2'&&t>=q.da); cls(q.a.g,'vis',on); if(on) q.a.zoom(clamp((t-q.da)/(q.al-q.da),0,1.1)); }); cls(gelo,'vis',t>=mu+1500); cls(gLP,'vis',t>=T.b3&&t<T.b4-200); lgP(t<T.b3+4700?0:1); }
    cls(gCi,'vis',t>=T.b1-400&&t<T.c1-200); CIT.forEach(function(c,k){ cls(c.g,'vis',t>=c.t&&(k===CIT.length-1||t<CIT[k+1].t-250)); });
    cls(gC,'vis',t>=T.c1-200&&t<T.d1-300); gC._s.forEach(function(g,k){ cls(g,'vis',t>=T.c1+200+k*1500); }); cls(gK,'vis',t>=T.c1+3200); cls(gn,'vis',t>=T.c1+4000); FILE.forEach(function(g){ cls(g,'vis',t>=T.c1+3500); cls(g,'ig-po-giu',t>=T.c1+7200); }); cls(uF,'vis',t>=T.c1+4600); cls(bo,'vis',t>=T.c1+7600);
    cls(gD,'vis',t>=T.d1-300); LT.forEach(function(g,k){ cls(g,'vis',t>=T.d1+200+k*3000); }); cls(gM,'vis',t>=T.d1+6200); };
  S.dura=T.fin; var bt2=[T.a1,T.a2,T.a3,T.a4,T.a5,T.b1,T.b2,T.b3,T.b4,T.b5,T.c1,T.d1];
  S.battute=POITIERS.fasi.map(function(f,ii){ return {t:bt2[ii],anno:f[0],testo:f[1]}; });
}

/* ======================================================================
   Il trionfo del Cristianesimo a Roma: da perseguitati a padroni di casa (303-852). Il titolo era «Il Cristianesimo a Roma» fino al 26 novembre 2026 (l'utente: «Rinomina…»)
   Aggiunta il 24 novembre 2026 (l'utente: «Procedi come proposto»; «Manteniamo la fedeltà con i veri racconti»). Una pianta di Roma che si riempie di chiese mentre i templi
   chiudono, e un nastro del potere che cambia forma: culto perseguitato, culto libero, religione dell'Impero, il papa che governa. Tutto viene dalla pagina:
   - tappe del 312 (la persecuzione del 303: distruggere le chiese e bruciare i libri; Galerio nel 311; Milano nel 313, libertà «ai cristiani e a tutti»; il segno in Lattanzio e
     in Eusebio, con le loro voci; l'arco: «ispirazione della divinità»), 330 (le prime grandi basiliche), 384 (l'altare, Simmaco e Ambrogio), 394 (l'editto del 380, i divieti
     del 391 e del 392), 593 (Gregorio: il grano, le trattative, «Dov'è il Senato?»), 609 (il Pantheon), 630 (la Curia e le tegole del tempio di Roma), 756 (lo Stato della Chiesa,
     la lettera di Stefano II), 800 (l'incoronazione, gli Annali del regno dei Franchi), 852 (la città leonina, la vita di Leone IV);
   - schede del Laterano («voluta da Costantino»; l'anno dei lavori «resta incerto») e di San Pietro («sulla tomba dell'apostolo, fuori le mura»);
   - le chiese: anni e luoghi di CHIESE (js/dati.js) e di MONUMENTI, posizioni dei monumenti da js/monumenti.js, mura leonine da LEO in js/monumenti.js, mura e Tevere da RM_TOPO.
   Letto ora (24 novembre 2026), una sola fonte in più: Codice Teodosiano XVI 1, 2 (Tessalonica, 27 febbraio 380, «ad populum urbis Constantinopolitanae»), nel latino di
   droitromain.univ-grenoble-alpes.fr/Constitutiones/CTh16.html: «Cunctos populos, quos clementiae nostrae regit temperamentum, in tali volumus religione versari, quam divinum
   petrum apostolum tradidisse Romanis». Traduzione nostra.
   Schemi, detti nelle avvertenze in pagina: la pianta è quella del modello; i segni stanno sugli edifici attuali; per molte chiese minori l'anno è una scelta del modello dentro
   un secolo o una prima attestazione; i templi segnati sono quelli che il modello chiude nel 392, ma la fine del culto non ha una data; il nastro del potere è un riassunto
   delle tappe, non una periodizzazione delle fonti; il segno sullo scudo è disegnato dalla descrizione di Lattanzio. Nessun numero di cristiani: le fonti non lo danno. */
var CRISTIANESIMO={ titolo:"Il trionfo del Cristianesimo a\u00a0Roma",      /* «a Roma» non si divide: sul telefono il titolo va a capo prima di «a» */ sotto:"Da culto perseguitato a religione dell'Impero, fino al governo dei papi a Roma: 303-852",
  fasi:[["303","Sotto Diocleziano comincia la grande persecuzione dei cristiani. Le autorità ordinano di distruggere le chiese e bruciare i libri sacri."],
    ["312","Due racconti della battaglia di Ponte Milvio. Secondo Lattanzio, che scrive verso il 315, Costantino ha un sogno e fa tracciare sugli scudi il segno di Cristo. Secondo Eusebio, che scrive dopo il 337, vede prima una croce luminosa in cielo, poi apprende in sogno come usare quel segno. L'iscrizione dell'arco dedicato dal Senato parla solo di «ispirazione della divinità»."],
    ["313","Nel 311 Galerio aveva riconosciuto ai cristiani il diritto di praticare la loro religione. Nel 313, a Milano, Costantino e Licinio garantiscono la libertà di culto «ai cristiani e a tutti»."],
    ["Verso il 330","Sorgono le prime grandi basiliche cristiane. Il Laterano, la cattedrale voluta da Costantino sul Celio, è già stato consacrato nel 318 o nel 324. La basilica di San Pietro, fuori dalle mura sulla tomba dell'apostolo, è ancora in costruzione: gli studiosi non concordano sulla data di completamento."],
    ["380","Un editto di Teodosio stabilisce che tutti seguano la fede del vescovo di Roma, Damaso, e di quello di Alessandria. Chi la rifiuta è considerato eretico."],
    ["384","Graziano ha fatto rimuovere dalla sede del Senato l'altare della Vittoria e ha tagliato i finanziamenti ai culti tradizionali. Simmaco chiede di ripristinare l'altare, Ambrogio si oppone. Valentiniano II respinge la richiesta."],
    ["391-392","Teodosio vieta i sacrifici e l'ingresso nei templi per celebrarvi riti. Non sappiamo quando sia cessato davvero il culto degli dèi: nella ricostruzione della città, i templi vengono chiusi nel 392 per convenzione."],
    ["593","I Longobardi marciano su Roma. È papa Gregorio Magno a organizzare la distribuzione del grano e a trattare con gli assedianti."],
    ["609","L'imperatore Foca dona il Pantheon a papa Bonifacio IV. Il 13 maggio il papa lo consacra come chiesa di Santa Maria ad Martyres. La trasformazione in chiesa contribuisce a preservare l'edificio."],
    ["630","Papa Onorio I trasforma la Curia, la sede del Senato, nella chiesa di Sant'Adriano. Con il permesso dell'imperatore Eraclio fa rimuovere le tegole di bronzo dal «tempio di Roma» per coprire San Pietro. Qui il tempio è identificato con la basilica di Massenzio, seguendo Platner e Ashby."],
    ["756","Pipino, re dei Franchi, consegna al papa i territori tolti ai Longobardi. Nasce lo Stato della Chiesa: i papi esercitano anche il potere politico."],
    ["800","Nella basilica di San Pietro papa Leone III incorona Carlo Magno imperatore. Roma è la sede dei papi e la meta dei pellegrini."],
    ["852","Leone IV fa costruire nuove mura attorno a San Pietro: nasce la «città leonina», il nuovo centro di Roma."]],
  fonte:"Tappe del 312, 330, 384, 394, 593, 609, 630, 756, 800 e 852 di questa pagina, con i relativi testi delle fonti (Lattanzio, Eusebio, Simmaco, Ambrogio, Gregorio Magno, Liber Pontificalis, Stefano II, Annali del regno dei Franchi); schede del Laterano e di San Pietro; Codice Teodosiano XVI 1, 2, del 27 febbraio 380 (traduzione nostra). Schema: la pianta è quella del modello della città, con le chiese nei luoghi degli edifici di oggi; per molte chiese minori l'anno in cui compaiono è una scelta del modello, nell'ambito del secolo indicato o in corrispondenza della prima testimonianza; i templi segnati sono quelli che il modello chiude nel 392, ma quando finì il culto degli dèi non si sa; la fascia che illustra l'evoluzione del potere riassume le tappe e non riproduce una periodizzazione delle fonti; il segno sullo scudo è disegnato dalla descrizione di Lattanzio. Le fonti non indicano il numero dei cristiani." };
/* le quote del modello (RM_TOPO.quote) come ombra leggera dei colli, luce da nord-ovest: lo stesso calcolo degli acquedotti */
/* la città vista a piombo (22 dicembre 2026): vedute della Roma in 3D di questa pagina nel 300, 410, 550 e 800, preparate prima (src/mappa/roma-alto.py) e colorate in due modi,
   «carta» e «notte». Coprono x da -460 a 420 e z da -400 a 400 (unità di 10 m); ai bordi sfumano nel fondo. B porta un punto della città sul disegno */
function romaAlto(par,B,anno,tono){ var a=B([-460,-400]), b=B([420,400]);
  var g=el('image',{x:r1(a[0]),y:r1(a[1]),width:r1(b[0]-a[0]),height:r1(b[1]-a[1]),preserveAspectRatio:'none','class':'ig-roma-alto'},par); href(g,'img/roma-'+anno+'-'+(tono||'carta')+'.webp'); return g; }
function ombraColli(par,TP,EXT,mb,lettura){
  try{ var Q=TP.quote, ew=EXT[2]-EXT[0], eh=EXT[3]-EXT[1], cw=Math.round(Math.min(520,mb[2])), ch=Math.round(cw*eh/ew), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; var cx=lettura?cv.getContext('2d',{willReadFrequently:true}):cv.getContext('2d'), im=cx.createImageData(cw,ch);
    var quota=function(x,z){ var c=(x-Q.x0)/Q.dx, r=(Q.z0-z)/Q.dz; c=clamp(c,0,Q.colonne-1.001); r=clamp(r,0,Q.righe-1.001); var c0=Math.floor(c), r0=Math.floor(r), fc=c-c0, fr=r-r0, n=r0*Q.colonne+c0;
      return ((Q.q[n]*(1-fc)+Q.q[n+1]*fc)*(1-fr)+(Q.q[n+Q.colonne]*(1-fc)+Q.q[n+Q.colonne+1]*fc)*fr)/10; }, px=ew/cw;
    for(var yy=0;yy<ch;yy++) for(var xx=0;xx<cw;xx++){ var X0=EXT[0]+xx*px, Z0=EXT[1]+yy*px, e=quota(X0,Z0), gx=(quota(X0+px*2,Z0)-quota(X0-px*2,Z0))/(px*40), gz=(quota(X0,Z0+px*2)-quota(X0,Z0-px*2))/(px*40);
      var sh=clamp(.5-(gx*-1+gz*-1)*3.2,0,1), alto=clamp(e/45,0,1), o=(yy*cw+xx)*4;
      im.data[o]=Math.round(238+alto*10-(1-sh)*52); im.data[o+1]=Math.round(229+alto*6-(1-sh)*56); im.data[o+2]=Math.round(208-alto*10-(1-sh)*60); im.data[o+3]=255; }
    cx.putImageData(im,0,0); href(el('image',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),preserveAspectRatio:'none','class':'ig-aq-rilievo'},par),cv.toDataURL('image/png')); }catch(err){} }
/* i segni della pianta: il tempio col frontone (chiuso: grigio e incrinato), la chiesa (le maggiori come piccole basiliche) */
function segnoTempio(par,p,s,p0){ var g=el('g',{'class':'ig-cr-tempio',transform:'translate('+xy(p)+')'},par), sz=r1(clamp(s*2.2,18,42));      // i segni sono tavole del plastico (src/plastico/segni.js, img/infografiche/segni/), schemi e non edifici veri
  guidaCr(g,p,p0); ['tempio','tempioChiuso'].forEach(function(n,j){ href(el('image',{x:r1(-sz/2),y:r1(-sz*.56),width:sz,height:sz,'class':'ig-cr-sg '+(j?'sg-chiuso':'sg-aperto')},g),'img/infografiche/segni/'+n+'.webp'); }); return g; }
function segnoChiesa(par,p,s,grande,p0){ var g=el('g',{'class':'ig-cr-chiesa '+(grande?'grande':'minore'),transform:'translate('+xy(p)+')'},par), q=el('g',{'class':'ig-cr-c-in'},g), sz=r1(grande?clamp(s*2.2,18,42):12);
  guidaCr(g,p,p0); href(el('image',{x:r1(-sz/2),y:r1(-sz*.56),width:sz,height:sz,'class':'ig-cr-sg'},q),'img/infografiche/segni/'+(grande?'basilica':'chiesa')+'.webp'); return g; }
function guidaCr(g,p,p0){ if(!p0||Math.hypot(p0[0]-p[0],p0[1]-p[1])<4) return; el('line',{x1:0,y1:0,x2:r1(p0[0]-p[0]),y2:r1(p0[1]-p[1]),'class':'ig-cr-guida'},g); el('circle',{cx:r1(p0[0]-p[0]),cy:r1(p0[1]-p[1]),r:1.8,'class':'ig-cr-guida-p'},g); }
function scostaCr(L,lim){ L.forEach(function(q){ q.p=q.p0.slice(); }); for(var it=0;it<80;it++){ var m=false; for(var i=0;i<L.length;i++) for(var j=i+1;j<L.length;j++){ var a=L[i],b=L[j]; if(Math.hypot(a.p0[0]-b.p0[0],a.p0[1]-b.p0[1])<1.5) continue; var dx=b.p[0]-a.p[0], dy=b.p[1]-a.p[1], d=Math.hypot(dx,dy)||.01, need=(a.r+b.r)*.9; if(d<need){ m=true; var f=(need-d)/d, wa=b.w/(a.w+b.w), wb=1-wa; a.p[0]-=dx*f*wa; a.p[1]-=dy*f*wa; b.p[0]+=dx*f*wb; b.p[1]+=dy*f*wb; } }
    L.forEach(function(q){ q.p[0]=clamp(q.p[0],lim[0]+q.r,lim[0]+lim[2]-q.r); q.p[1]=clamp(q.p[1],lim[1]+q.r,lim[1]+lim[3]-q.r); }); if(!m) break; } }
/* i piccoli disegni dei quadri, dalle descrizioni della pagina (schemi) */
function vignettaCr(par,tipo,x,y,s){ var g=el('g',{'class':'ig-cr-vign',transform:'translate('+r1(x)+','+r1(y)+') scale('+r1(s/60*100)/100+')'},par), F={libri:'vLibri',scudo:'vScudo',croce:'cCroce',basilica:'basilica',altare:'vAltare',grano:'vGrano',corona:'vCorona',mura:'cMura'};      // piccole tavole del plastico (src/plastico/segni.js), schemi
  el('rect',{x:0,y:0,width:60,height:60,rx:10,'class':'ig-cr-v-fondo'},g); href(el('image',{x:-2,y:-4,width:64,height:64},g),'img/infografiche/segni/'+(F[tipo]||'cCroce')+'.webp'); return g; }
function disegnaCristianesimo(svg,S,W,H){
  var TP=window.RM_TOPO; if(!TP||!TP.mura||!TP.fiume) return;
  var oriz=W/H>=1.15, pad=oriz?16:10, defs=el('defs',null,svg), fasi=CRISTIANESIMO.fasi, i;
  var pieno=oriz&&W>=700&&H>=420, EXT=[-305,-236,320,236], pb, cb; if(pieno){ var zM=(640/2)*H/(W*.6); EXT=[-312,14-zM,328,14+zM]; }      // 23 dicembre 2026: la città riempie la sinistra del palco, e San Paolo e Sant'Agnese ci stanno al loro posto
  var ew=EXT[2]-EXT[0], eh=EXT[3]-EXT[1];      /* Sant'Agnese e San Paolo, più lontane, stanno sul bordo, con il nome che lo dice */
  if(oriz){ var ph=H-2*pad, pw=Math.min(ph*ew/eh,W*.58); ph=pw*eh/ew; pb=[pad,(H-ph)/2,pw,ph]; cb=[pad+pw+24,pad,W-(pad+pw+24)-pad,H-2*pad]; if(pieno){ var cbw=Math.min(340,W*.4); pb=[0,0,W,H]; cb=[W-cbw+6,pad+14,cbw-34,H-2*pad-28]; EXT=[EXT[0],EXT[1],EXT[0]+W/(.6*W/640),EXT[3]]; ew=EXT[2]-EXT[0]; } }
  else { var pw2=W-2*pad, ph2=Math.min(pw2*eh/ew,H*.5); pw2=ph2*ew/eh; pb=[(W-pw2)/2,pad,pw2,ph2]; cb=[pad,pb[1]+ph2+12,W-2*pad,H-(pb[1]+ph2+12)-6]; }
  var k=pb[2]/ew, MB=clamp(k*38,16,26), B=function(p){ return [pb[0]+(clamp(p[0],EXT[0]+MB/k,EXT[2]-MB/k)-EXT[0])*k, pb[1]+(clamp(p[1],EXT[1]+MB/k,EXT[3]-MB/k)-EXT[1])*k]; }, Bl=function(p){ return [pb[0]+(p[0]-EXT[0])*k, pb[1]+(p[1]-EXT[1])*k]; },
    LL=function(lat,lon){ return B([(lon-12.4853)*8287,-(lat-41.8925)*11113.2]); };      // come RM.ll in js/base.js
  /* la pianta, protagonista: rilievo dei colli, Tevere, mura */
  var tav=el('g',{'class':'ig-cr-tavola'},svg), cp=el('clipPath',{id:'ig-cr-clip'},defs); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:pieno?0:14},cp);
  var carta=el('g',{'clip-path':'url(#ig-cr-clip)'},tav); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),'class':'ig-aq-fondo'},carta); if(!pieno) ombraColli(carta,TP,EXT,pb);
  /* la città cambia con gli anni: 300, 410, 550, 800, una veduta sopra l'altra */
  var VED=[[300,0,1],[410,390,410],[550,470,552],[800,610,756]].map(function(q){ return {g:romaAlto(carta,Bl,q[0],'carta'),a:q[1],b:q[2]}; });
  el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),fill:'rgba(246,241,230,.26)','class':'ig-cr-schiarita'},carta);      // la città sotto è schiarita e meno colorata, perché i segni si vedano (23 dicembre 2026)
  function veduta(a){ var ops=VED.map(function(v){ return clamp((a-v.a)/(v.b-v.a),0,1); }), copre=false; for(var iv=VED.length-1;iv>=0;iv--){ fissa(VED[iv].g,'opacity',ops[iv].toFixed(2)); fissa(VED[iv].g,'display',copre||ops[iv]<=0?'none':'inline'); if(ops[iv]>=1) copre=true; } }
 
  el('polyline',{points:TP.fiume.map(Bl).map(xy).join(' '),'class':'ig-aq-tevere-a'},carta); el('polyline',{points:TP.fiume.map(Bl).map(xy).join(' '),'class':'ig-aq-tevere'},carta);
  el('path',{d:'M'+TP.mura.map(Bl).map(xy).join('L')+'Z','class':'ig-aq-mura'},carta);
  var LEO=[[-163,-120],[-233.3,-121],[-250,-124],[-272,-127],[-294,-124.5],[-300,-119],[-307,-111],[-313,-100.5],[-304,-96.5],[-285,-89],[-262,-87],[-240.2,-87.7],[-212,-86.5],[-196.5,-86.7],[-187,-84]];      // LEO in js/monumenti.js
  var leo=el('path',{d:'M'+LEO.map(Bl).map(xy).join(' L'),'class':'ig-cr-leonine'},carta); scopri(leo);
  var sT=clamp(k*30,11,19), cs=clamp(k*16,6.5,10);
  /* i templi che il modello chiude nel 392 (MONUMENTI) e la Curia */
  var TEMPLI=[{id:'giove',p:[-29,0]},{id:'pantheon',p:[-70,-68],chiesa:609},{id:'venere',p:[36.3,17.8]},{id:'apollo',p:[-47.8,.8],s:.7},{id:'bellona',p:[-44.8,1.15],s:.7},{id:'sole',p:[-30,-106],dal:274}];
  var szT=clamp(sT*2.2,18,42);      // i segni grandi 30-40 px sul PC, 22-26 sul telefono, le chiese minori 14-18
  var gT=el('g',null,carta); TEMPLI.forEach(function(t){ t.p0=B(t.p); t.r=szT*(t.s||1)*.5; t.w=3; });
  var curia=el('g',{'class':'ig-cr-curia',transform:'translate('+xy(B([.8,-5.1]))+')'},gT); href(el('image',{x:r1(-sT*.95),y:r1(-sT*1.2),width:r1(sT*1.9),height:r1(sT*1.9)},curia),'img/infografiche/segni/curia.webp');
  /* le chiese: le grandi (MONUMENTI, posizioni di js/monumenti.js) e le minori (CHIESE) */
  var GRANDI=[['San Giovanni in Laterano',[169,73],318],['San Paolo',[-63.4,376.8],324],['Santa Croce',[253.3,47.6],330],['San Pietro',[-259,-108],333],['San Lorenzo',[296,-104.4],335],["Sant'Agnese",[265.6,-340.3],350],
    ['Santa Sabina',[-46,89],432],['Santa Maria Maggiore',[109,-57],434],['Santo Stefano Rotondo',[94.5,88],475],['Santi Cosma e Damiano',[16.5,4],527],['Santa Maria ad Martyres',[-70,-68],609,'pantheon'],["Sant'Adriano",[.8,-5.1],630,'curia']];
  var gC=el('g',null,carta), chiese=[], MIN=((D.CHIESE)||[]).map(function(c){ var q=LL(c[1],c[2]); return {c:c,p0:q,r:clamp(cs*2.4,14,18)*.42,w:1}; });
  GRANDI.forEach(function(c){ c.p0=B(c[1]); c.r=szT*.5; c.w=3; });
  var TUTTI=TEMPLI.concat(GRANDI.filter(function(c){ return !c[3]; }),MIN); TEMPLI.forEach(function(t){ t.pm=t.p; }); scostaCr(TUTTI,pieno?[0,0,cb[0]-26,H]:pb);      // i segni che si toccano si scostano, con una linea sottile verso il punto vero
  TEMPLI.forEach(function(t){ t.g=segnoTempio(gT,t.p,szT/2.2*(t.s||1),t.p0); });
  gT.appendChild(curia);      // 23 dicembre 2026, l'utente: «la Curia è semi nascosta all'inizio?»: il segno della Curia sta sopra i templi vicini
  MIN.forEach(function(m){ var c=m.c; chiese.push({g:segnoChiesa(gC,m.p,cs,false,m.p0),a:c[3],f:c[5]||1e4}); });
  GRANDI.forEach(function(c){ var g=segnoChiesa(gC,c[3]?c.p0:c.p,szT/2.2,true,c.p0); chiese.push({g:g,a:c[2],f:1e4,muta:c[3],grande:true}); if(c[3]){ var p=B(c[1]); c.alone=el('circle',{cx:r1(p[0]),cy:r1(p[1]),r:r1(sT*1.3),'class':'ig-cr-muta'},gC); } });
  var aloni=GRANDI.filter(function(c){ return c.alone; });
  /* l'arco delle tegole: dal tempio di Roma a San Pietro (630). Dal 29 novembre 2026 parte dalla basilica di Massenzio (25, 7), come nella città: il «templum Romae» del Liber
     Pontificalis inteso come per Platner e Ashby, Basilica Constantini (prima dal tempio di Venere e Roma, 36,3, 17,8) */
  var pV=B([25,7]), pP=B([-259,-108]), teg=el('path',{d:'M'+xy(pV)+' Q'+r1((pV[0]+pP[0])/2)+' '+r1(Math.min(pV[1],pP[1])-pb[3]*.14)+' '+xy(pP),'class':'ig-cr-tegole'},carta); scopri(teg);
  /* i nomi: sopra i segni (nomiInCima); uno solo per quadro, dove serve */
  function nome(p,s,dx,dy,an){ var g=el('g',{'class':'ig-v-luogo ig-cr-luogo',transform:'translate('+xy(p)+')'},carta), t=tx(g,dx,dy,'ig-v-nome ig-cr-nome',s,an||'start'), b;
    try{ b=t.getBBox(); }catch(e){ b=null; }      // il nome sta tutto dentro la pianta: se esce da un lato, passa dall'altro (24 novembre 2026)
    if(b){ if(p[0]+b.x+b.width>pb[0]+pb[2]-5){ t.setAttribute('x',r1(-Math.abs(dx))); t.setAttribute('text-anchor','end'); } else if(p[0]+b.x<pb[0]+5){ t.setAttribute('x',r1(Math.abs(dx))); t.setAttribute('text-anchor','start'); } }
    return g; }
  var N={pietro:nome(pP,'San Pietro',-sT*.6,-sT-4,'start'),laterano:nome(B([169,73]),'Laterano',sT*.8,4,'start'),paolo:nome(B([-63.4,376.8]),'San Paolo, più a sud',sT*.8,-2,'start'),lorenzo:nome(B([296,-104.4]),'San Lorenzo',-sT*.8,-sT*.6,'end'),
    agnese:nome(B([265.6,-340.3]),"Sant'Agnese, più a nord",-sT*.8,sT*.5,'end'),maggiore:nome(B([109,-57]),'Santa Maria Maggiore',sT*.8,-sT*.5,'start'),pantheon:nome(B([-70,-68]),pb[2]<420?'Pantheon → chiesa':'Pantheon → Santa Maria ad Martyres',sT*.9,-sT*.7,'start'),
    giove:nome(B([-29,0]),'Giove Capitolino',-sT*.9,sT*.9,'end'),curia:nome(B([.8,-5.1]),"Curia → Sant'Adriano",sT*.8,-sT*.8,'start'),venere:nome(pV,'tempio di Roma',sT*.8,sT*.9,'start'),sole:nome(B([-30,-106]),'tempio del Sole',sT*.8,-sT*.4,'start'),
    leonine:nome(pP,'San Pietro e la città leonina',-sT*.6,-sT-5,'start')};
  /* i nomi non stanno sopra le croci, i templi, le mura leonine o l'arco delle tegole (25 novembre 2026: «Santa Maria Maggiore» copriva le chiese vicine) */
  var NT={}; Object.keys(N).forEach(function(q){ NT[q]=N[q].querySelector('text'); });      // le scritte, prima che nomiInCima le sposti in un gruppo gemello
  var ostN=[].slice.call(gC.childNodes).concat([].slice.call(gT.childNodes),[leo,teg]);
  liberaScritte(svg,Object.keys(N).map(function(q){ return N[q].querySelector('text'); }),ostN,pb,{soli:true});
  tx(tav,pb[0]+12,pb[1]+pb[3]-12,'ig-m-schema ig-f','schema: pianta del modello','start');
  el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:pieno?0:14,'class':'ig-m-cornice'+(pieno?' piena':'')},tav);
  /* la colonna: l'anno, la fase (il nastro del potere), il contatore, il disegno, la voce */
  var FASCE=[[303,311,'perseguitati','pers'],[311,380,'culto libero','libero'],[380,756,"religione dell'Impero",'impero'],[756,853,'il papa governa','papa']];
  var gK=el('g',{'class':'ig-p-col-d'},svg); var pann=null; if(pieno) pann=el('rect',{x:r1(cb[0]-20),y:r1(cb[1]-14),width:r1(cb[2]+34),height:r1(cb[3]+28),rx:14,'class':'ig-cr-pann'},gK); var fsA=oriz?Math.min(64,cb[2]/4.2,H*.16):Math.min(36,W/10), tA=tx(gK,cb[0],cb[1]+fsA*.82,'ig-p-anno',''); tA.style.fontSize=fsA+'px';
  /* il nastro delle fasi: a 12 punti (sul telefono era 10,5 e scendeva fino a 8); se una fase non ci sta su una riga va su due, il nastro si alza */
  var yN0=cb[1]+fsA*.82+14, fsF=12, prova=tx(gK,0,0,'ig-cr-fase-t',''), perR=pieno?1:(cb[2]-9)/4<70?2:4, cwN=(cb[2]-3*(perR-1))/perR, due=false; prova.style.fontSize=fsF+'px';      // una colonna stretta (telefono coricato): le fasi su due file
  FASCE.forEach(function(f){ prova.textContent=f[2]; if(largo(prova)>cwN-10) due=true; }); prova.remove();
  var hN=due?32:(oriz?30:26), gN=el('g',{'class':'ig-cr-fasce'+(pieno?' unica':'')},gK), chip=FASCE.map(function(f,j){ var g=el('g',{'class':'ig-cr-fase '+f[3]},gN), x=cb[0]+(j%perR)*(cwN+3), yN=yN0+(pieno?0:Math.floor(j/perR)*(hN+3));
    el('rect',{x:r1(x),y:r1(yN),width:r1(cwN),height:hN,rx:Math.min(hN/2,13),'class':'ig-cr-fase-r'},g); var t=tx(g,x+cwN/2,yN+hN*.5+fsF*.35,'ig-cr-fase-t','','middle'); t.style.fontSize=fsF+'px';
    var n=adatta(t,f[2],cwN-8,{righe:2,lh:fsF*1.08}); if(n>1){ t.setAttribute('y',r1(yN+hN*.5+fsF*.35-fsF*.54)); }
    return g; }), yN=yN0+(pieno?0:(4/perR-1)*(hN+3));
  var yL=yN+hN+8, X=function(a){ return cb[0]+(a-303)/(852-303)*cb[2]; }, gL=el('g',{'class':'ig-cr-linea'},gK);
  el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(yL),y2:r1(yL),'class':'ig-cr-asse'},gL); diradaAsse([303,380,593,756,852].map(function(a,j){ return tx(gL,X(a),yL+16,'ig-cr-anno-p',String(a),j?j===4?'end':'middle':'start'); }));      // sotto il punto del cursore, non a contatto
  var curL=el('circle',{cx:r1(cb[0]),cy:r1(yL),r:4.5,'class':'ig-p-cur-p'},gL);
  /* il contatore: una croce per ogni chiesa nella pianta, un frontone per ogni tempio aperto (nessuna cifra) */
  /* i segni del contatore cominciano dopo la scritta più lunga, misurata (26 novembre 2026: con le scritte larghe dell'iPhone «TEMPLI APERTI» finiva sui frontoni) */
  /* la legenda (23 dicembre 2026, l'utente: «manca una legenda»): le stesse icone della pianta, grandi, col conteggio che cambia con gli anni */
  var yC=yL+(oriz?26:22), gCo=el('g',{'class':'ig-cr-conta'},gK), cc=[], tt=TEMPLI.map(function(){ return el('g',null,null); }), LG=[];
  var tCur=null, vocL=[['aperto','templi aperti','aperti'],['chiuso','templi chiusi','chiusi'],['chiesa','chiese','chiese'],['curia',"Curia, poi Sant'Adriano",'Curia']], colL=(cb[2]<380&&oriz)?2:4, cwL=cb[2]/colL, LI=pieno?46:oriz?32:30, rhL=LI+(pieno?12:4);
  vocL.forEach(function(v,j){ var x=cb[0]+(j%colL)*cwL, y=yC+Math.floor(j/colL)*rhL+rhL*.5, g=el('g',{'class':'ig-cr-leg'},gCo), ic;
    if(v[0]==='aperto'||v[0]==='chiuso'){ ic=segnoTempio(g,[x+LI/2,y+LI*.08],LI/2.2); ic.setAttribute('class','ig-cr-tempio vis'+(v[0]==='chiuso'?' chiuso':'')); }
    else if(v[0]==='chiesa'){ ic=segnoChiesa(g,[x+LI/2,y+LI*.08],LI/2.2,true); ic.setAttribute('class','ig-cr-chiesa grande vis'); }
    else { ic=el('g',{'class':'ig-cr-curia vis',transform:'translate('+r1(x+LI/2)+','+r1(y)+')'},g); href(el('image',{x:r1(-LI*.55),y:r1(-LI*.62),width:r1(LI*1.1),height:r1(LI*1.1)},ic),'img/infografiche/segni/curia.webp'); }
    var tn=v[0]==='curia'?null:tx(g,x+LI+8,y-1,'ig-cr-leg-n','0'), tl=tx(g,x+LI+8,tn?y+14:y+5,'ig-cr-leg-t',''); if(tn) tn.style.fontSize=(pieno?30:22)+'px'; adatta(tl,v[2],cwL-LI-10,{righe:1,min:11}); LG.push(tn); if(v[0]==='curia') tCur=tl; });
  var yT=yC+Math.ceil(vocL.length/colL)*rhL;
  var yQ=yT+(oriz?14:10), hQ=cb[1]+cb[3]-yQ, gQ=el('g',{'class':'ig-cr-voce'},gK);
  var VOCI={1:[["Lattanzio, verso il 315","«Fu avvertito in sogno di segnare sugli scudi il segno celeste di Dio»"],["Eusebio, dopo il 337","«Un segno di vittoria a forma di croce luminosa, con la scritta “Con questo vinci”»"]],
    2:[["l'accordo di Milano, 313","la libertà di culto «ai cristiani e a tutti»"]],
    3:[["la scheda di San Pietro","«Basilica costantiniana sulla tomba dell'apostolo, fuori le mura»"]],
    4:[["Codice Teodosiano XVI 1, 2 · 27 febbraio 380","«Vogliamo che tutti i popoli governati dalla nostra clemenza vivano nella religione che il divino apostolo Pietro trasmise ai Romani»"]],
    5:[["Simmaco, Relazione III, 10","«Non si può arrivare per una sola strada a un mistero così grande»"],["Ambrogio, Lettera 18, 8","«Ciò che voi ignorate, noi l'abbiamo conosciuto dalla voce di Dio»"]],
    7:[["Gregorio Magno, Omelie su Ezechiele II, 6, 22","«Dov'è il Senato? Dov'è ormai il popolo?»"]],
    8:[["Liber Pontificalis, vita di Bonifacio IV","«Chiese all'imperatore Foca il tempio chiamato Pantheon, e ne fece la chiesa della beata Maria sempre vergine e di tutti i martiri»"]],
    9:[["Liber Pontificalis, vita di Onorio I","«Coprì tutta la chiesa con tegole di bronzo, che tolse dal tempio chiamato di Roma»"]],
    10:[["Stefano II ai Franchi, 756","«Io, Pietro apostolo […] correte e soccorrete»"]],
    11:[["Annali del regno dei Franchi","«A Carlo augusto, coronato da Dio, grande e pacifico imperatore dei Romani, vita e vittoria!»"]],
    12:[["Liber Pontificalis, vita di Leone IV","«Questa città, che da poco, con il tuo aiuto, abbiamo fondato, fa' che resti per sempre al sicuro dalla tua ira»"]]};
  var DIS={0:[['libri','i libri sacri bruciati']],1:[['scudo','Lattanzio: sugli scudi'],['croce','Eusebio: in cielo']],3:[['basilica','le prime basiliche']],5:[['altare','l\'altare tolto']],7:[['grano','il grano del papa']],8:[['basilica','il tempio diventa chiesa']],11:[['corona','la corona a San Pietro']],12:[['mura','le mura di Leone']]};
  function scriviVoci(j){ scriviVoci0(j); if(pann){ var bb=null; try{ bb=gQ.getBBox(); }catch(e){} var fondo=Math.max(yQ,bb&&bb.height?bb.y+bb.height:yQ)+16; pann.setAttribute('height',r1(Math.min(cb[3]+28,fondo-cb[1]+28))); } }
  function scriviVoci0(j){ gQ.textContent=''; var y=yQ, w=cb[2], fin=j>=fasi.length;
    if(fin){ /* il finale: la Roma del 303 in piccolo, accanto alla grande dell'852 */
      var EM=[-235,-190,265,225], em=EM[2]-EM[0], en=EM[3]-EM[1], mh=Math.min(hQ-30,(w*(pieno?1:.62))*en/em), mw=mh*em/en; if(mh<60) return; var mb=[cb[0],y+16,mw,mh], kk=mw/em, Bm=function(p){ return [mb[0]+(p[0]-EM[0])*kk, mb[1]+(p[1]-EM[1])*kk]; };      // solo la città dentro le mura, più grande (23 dicembre 2026)
      var g=el('g',{'class':'ig-cr-mini'},gQ), cpm=el('clipPath',{id:'ig-cr-cm'},defs); el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mw),height:r1(mh),rx:8},cpm); var gi=el('g',{'clip-path':'url(#ig-cr-cm)'},g);
      el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mw),height:r1(mh),'class':'ig-aq-fondo'},gi); romaAlto(gi,Bm,300,'carta'); el('polyline',{points:TP.fiume.map(Bm).map(xy).join(' '),'class':'ig-aq-tevere'},gi); el('path',{d:'M'+TP.mura.map(Bm).map(xy).join('L')+'Z','class':'ig-aq-mura'},gi);
      TEMPLI.forEach(function(t){ segnoTempio(gi,Bm(t.pm),Math.max(6,mw*.03)*(t.s||1)).setAttribute('class','ig-cr-tempio vis'); });
      el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mw),height:r1(mh),rx:8,'class':'ig-m-cornice'},g);
      tx(g,mb[0],y+10,'ig-cr-mini-t','303: i templi, nessuna basilica','start'); var t2=tx(g,mb[0]+mw+14,mb[1]+mh/2,'ig-cr-mini-t',oriz?'← 852: la pianta grande':'852: la pianta sopra','start'); if(w-mw<60) t2.remove(); else if(largo(t2)>w-mw-16){ t2.textContent=oriz?'← 852':'852 ↑'; } return; }
    var d=DIS[j], x0=cb[0]; if(d&&hQ>110){ var sv=Math.min(64,hQ*.36); d.forEach(function(q,ii){ var due=d.length>1, x=cb[0]+ii*Math.max(sv+70,w/2); vignettaCr(gQ,q[0],x,y,sv); if(due){ var et=el('text',{x:r1(x+sv+8),y:r1(y+sv*.5-3),'class':'ig-cr-segni-t'},gQ); avvolgi(et,q[1],Math.max(50,w/2-sv-12),15); } else tx(gQ,x+sv+8,y+sv*.5+4,'ig-cr-segni-t',q[1]); }); tx(gQ,cb[0]+w,y+sv+14,'ig-m-schema ig-f','disegno: schema','end'); y+=sv+24; }
    else if(d&&hQ>56){ var sv2=Math.min(50,hQ-8); vignettaCr(gQ,d[0][0],cb[0],y,sv2); tx(gQ,cb[0]+sv2/2,y+sv2+11,'ig-m-schema ig-f','schema','middle'); x0=cb[0]+sv2+12; w-=sv2+12; }      // sul telefono il disegno sta a sinistra della voce (24 novembre 2026: la corona dell'800 non si vedeva)
    var vv=VOCI[j]; if(!vv) return; var fs=oriz&&cb[2]>300?17:14.5;
    vv.forEach(function(v){ if(y>cb[1]+cb[3]-40) return; var g=citazione(gQ,x0,y,w,v[1],v[0],fs); if(y+g._h>cb[1]+cb[3]){ g.remove(); y=1e9; return; } g.classList.add('vis'); y+=g._h+12; }); }
  /* la regia: il tempo scorre fra le tappe, le chiese compaiono nel loro anno; alla fine, prima e dopo */
  var ANNI=[303,312,313,330,380,384,392,593,609,630,756,800,852];
  var tm=Tempo(303,ANNI.map(function(a){ return {anno:a,sosta:4700}; }),{inizio:1500,vel:7,min:700}), tFine=tm.fine+300, tFin=tFine+6200, visto=-2;
  function faseDi(a){ for(var j=FASCE.length-1;j>=0;j--) if(a>=FASCE[j][0]) return j; return 0; }
  /* I nomi si piazzano al primo passo, a disegno finito (dopo alzaCorpi e liberaLuoghi, che li spostava evitando anche i nomi degli altri quadri) e con le scritte
     della misura vera: ogni nome scansa solo i segni che si vedono nei suoi quadri, cioè le chiese e i templi dall'anno del quadro all'anno del seguente (mentre il tempo
     scorre verso il quadro dopo il nome resta acceso), le mura leonine, l'arco delle tegole, gli aloni, e gli altri nomi dello stesso quadro (26 novembre 2026: «Santa
     Maria Maggiore» finiva sui templi del Campo Marzio, «tempio di Roma» e «Curia → Sant'Adriano» sulle croci) */
  var QN={pietro:[9,11],laterano:[3,4],paolo:[3],lorenzo:[3],agnese:[3],maggiore:[7],giove:[0,1,6],pantheon:[8],curia:[0,9,10,11,12,13],venere:[9],sole:[6],leonine:[12,13]}, piazzati=false;
  function piazzaNomi(){ piazzati=true; var messi={};
    Object.keys(QN).forEach(function(k2){ var tN=NT[k2]; if(!tN) return; var ob=[];
      QN[k2].forEach(function(j){ var Y0=ANNI[Math.min(j,ANNI.length-1)], Y1=j+1<ANNI.length?ANNI[j+1]:852;
        chiese.forEach(function(c){ if(c.a<=Y1&&c.f>Y0) ob.push(c.g); }); TEMPLI.forEach(function(tt0){ if((tt0.dal||0)<=Y1&&!(tt0.chiesa&&tt0.chiesa<=Y0)) ob.push(tt0.g); });
        if(Y0<630) ob.push(curia); aloni.forEach(function(c){ if(c[2]>=Y0&&c[2]<=Y1) ob.push(c.alone); }); if(j>=12) ob.push(leo); if(j===9) ob.push(teg);
        Object.keys(messi).forEach(function(m){ if(QN[m].indexOf(j)>=0) ob.push(messi[m]); }); });
      /* senza un posto libero vicino si prova dall'altro lato del segno, poi più in alto e più in basso (nel centro le croci sono fitte); se nessuno va, resta il primo */
      var x0=tN.getAttribute('x'), y0=tN.getAttribute('y'), a0=tN.getAttribute('text-anchor')||'start', ok=liberaScritte(svg,[tN],ob,pb,{soli:true})===0, tr0=tN.getAttribute('transform');
      [[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]].some(function(v){ if(ok) return true; tN.setAttribute('x',r1(v[0]*(+x0||0))); tN.setAttribute('text-anchor',v[0]<0?(a0==='end'?'start':'end'):a0); tN.setAttribute('y',r1((+y0||0)+v[1]*sT*2.6));
        ok=liberaScritte(svg,[tN],ob,pb,{soli:true})===0; return ok; });
      if(!ok){ tN.setAttribute('x',x0); tN.setAttribute('y',y0); tN.setAttribute('text-anchor',a0); if(tr0) tN.setAttribute('transform',tr0); else tN.removeAttribute('transform'); }
      /* un nome finito lontano dal suo segno gli resta legato con un filo sottile */
      try{ var bb=tN.getBBox(), mt=/translate\(([-\d.]+),([-\d.]+)\)/.exec(tN.getAttribute('transform')||''), ox=mt?+mt[1]:0, oy=mt?+mt[2]:0, bx=[bb.x+ox-2,bb.y+oy+bb.height*.15,bb.width+4,bb.height*.7],
        qx=clamp(0,bx[0],bx[0]+bx[2]), qy=clamp(0,bx[1],bx[1]+bx[3]), dd=Math.hypot(qx,qy);
        if(dd>sT*1.6){ var u0=sT*.75/dd; tN.parentNode.insertBefore(el('line',{x1:r1(qx*u0),y1:r1(qy*u0),x2:r1(qx),y2:r1(qy),'class':'ig-cr-filo'},null),tN); } }catch(e){}
      messi[k2]=tN; }); }
  S.passo=function(t){
    if(!piazzati) piazzaNomi();
    var a=tm.anno(t); veduta(a); var i2=-1; tm.arrivi.forEach(function(x,j){ if(t>=x) i2=j; }); var fin=t>=tFine, q=fin?fasi.length:i2;
    cls(tav,'vis',t>=200); cls(gK,'vis',t>=500);
    var aperti=0, chiusi=0; TEMPLI.forEach(function(tt,j){ var aperto=a<392&&a>=(tt.dal||0), chiesa=tt.chiesa&&a>=tt.chiesa, vis=a>=(tt.dal||0)&&!chiesa; cls(tt.g,'vis',vis); cls(tt.g,'chiuso',!aperto); if(aperto) aperti++; else if(vis) chiusi++; cls(tTT(j),'on',aperto); });
    cls(curia,'vis',a<630);
    var n=0; chiese.forEach(function(c){ var v=a>=c.a&&a<c.f; if(v) n++; if(c.v!==v){ c.v=v; cls(c.g,'vis',v); if(v&&t>700&&!POCO){ c.g.classList.remove('nasce'); void c.g.getBoundingClientRect(); c.g.classList.add('nasce'); } } });
    scrivi(LG[0],String(aperti)); scrivi(LG[1],String(chiusi)); scrivi(LG[2],String(n)); [0,1,2].forEach(function(j){ cls(LG[j].parentNode,'zero',!+LG[j].textContent); });
    aloni.forEach(function(c){ var tA0=tm.arrivi[ANNI.indexOf(c[2])], f=fase(t,tA0-200,tA0+2600); cls(c.alone,'vis',f>0&&f<1); });
    var ii=Math.max(0,i2);
    function mostra(k2,s){ cls(N[k2],'vis',!!s); }
    mostra('pietro',i2===9||i2===11); mostra('laterano',a>=318&&(i2===3||i2===4)); mostra('paolo',i2===3); mostra('lorenzo',i2===3); mostra('agnese',i2===3); mostra('maggiore',i2===7);
    mostra('giove',i2>=0&&i2<=1||i2===6); mostra('pantheon',i2===8); mostra('curia',i2===0||i2>=9||fin); if(tCur){ var qC=i2>=9||fin; if(tCur._q!==qC){ tCur._q=qC; adatta(tCur,qC?(cwL<95?"Sant' Adriano":"Sant'Adriano"):'Curia',cwL-LI-10,{righe:2,min:10}); } } scrivi(NT.curia,i2===9?"Curia → Sant'Adriano":i2>9||fin?"Sant'Adriano":'Curia'); mostra('venere',i2===9); mostra('sole',i2===6); mostra('leonine',i2===12||fin);
    traccia(teg,i2===9?E.io(fase(t,tm.arrivi[9]+900,tm.arrivi[9]+2600)):0); cls(teg,'vis',i2===9);
    traccia(leo,E.io(fase(t,tm.arrivi[12]+300,tm.arrivi[12]+2600)));
    var fz=faseDi(a); chip.forEach(function(g,j){ cls(g,'ora',j===fz&&t>=1200); cls(g,'passata',j<fz); });
    fissa(curL,'cx',r1(X(a)));
    if(q!==visto){ visto=q; setTimeout(sottoNomi,0); scrivi(tA,q<0?'':fin?'303 · 852':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>18){ fa-=2; tA.style.fontSize=fa+'px'; } scriviVoci(q); }
    cls(gK,'cambia',i2>=0&&t<tm.arrivi[ii]+140);
  };
  function tTT(j){ return tt[j]; }
  /* le croci minori che stanno sotto un nome acceso si velano, perché il nome si legga (le croci restano nella pianta) */
  function sottoNomi(){ var R=[]; for(var k2 in N){ if(!N[k2].classList.contains('vis')) continue; [].forEach.call(carta.querySelectorAll('.ig-cr-nome'),function(t){ if(t.closest('.ig-v-luogo')&&t.closest('.ig-v-luogo').classList.contains('vis')){ var r=t.getBoundingClientRect(); R.push(r); } }); break; }
    chiese.forEach(function(c){ var r=c.g.getBoundingClientRect(), sotto=R.some(function(q){ return r.left<q.right+2&&r.right>q.left-2&&r.top<q.bottom+2&&r.bottom>q.top-2; }); cls(c.g,'velata',sotto&&!c.grande); }); }      // le basiliche maggiori non si velano
  S.dura=tFin;
  S.battute=fasi.map(function(f,j){ return {t:tm.arrivi[j],anno:f[0],testo:f[1]}; }).concat([{t:tFine,anno:'303 e 852',testo:"La pianta grande mostra Roma nell'852; nel 303 i templi erano aperti e non c'erano basiliche cristiane. Le posizioni degli edifici seguono il modello della città."}]);
}

/* ======================================================================
   Il cielo, il fiume, la malattia (251-847)
   Aggiunta il 24 novembre 2026 (l'utente: «Procedi come proposto»; «Manteniamo la fedeltà con i veri racconti»). Quattro fili su una linea del tempo, la malattia, il fiume,
   la terra e il cielo, con la stima degli abitanti di Roma in chiaro come sfondo, e la pianta di Roma con i luoghi toccati. Nessuna fonte nuova: tutto viene dalla pagina.
   - tappa del 251 (l'epidemia «dura più di dieci anni»; Cipriano, La mortalità 14; Harper e gli altri studiosi);
   - scheda del Colosseo (443: un terremoto, «nel 442, secondo Paolo Diacono», poi i restauri; «484 o 508»: un altro terremoto, il restauro pagato da Decio Mario Venanzio Basilio;
     847: il crollo del lato sud attribuito al terremoto dal Parco archeologico, ma il Liber Pontificalis «non descrive danni: il legame con il Colosseo resta un'ipotesi»);
   - EVENTI velo536 e la voce di Cassiodoro, Variae XII 25 (tappa del 537); la causa del velo non è nella pagina: si dice solo che le ricostruzioni moderne la cercano altrove;
   - tappa del 542 (dall'Egitto nel 541, Costantinopoli nel 542, l'Italia nel 543, «a ondate per due secoli»; Harper contro Mordechai ed Eisenberg; il DNA delle tombe; la voce
     di Procopio II 23, di cui non si riportano le cifre);
   - tappa del 589 (la piena, i granai, la peste, Pelagio II e Gregorio; il 716 o 717; il 791), la voce di Gregorio di Tours X 1 e il riquadro «Fra storia e leggenda» (i sette cortei,
     gli ottanta morti in un'ora, nessun angelo nelle fonti antiche, la Legenda aurea verso il 1260, Liutprando nel X secolo);
   - EVENTI piena589 e piena791 (porta Flaminia, la via Lata, il muro presso ponte Sisto); tappa e EVENTI del 801 (il tetto di San Paolo, gli Annali del regno dei Franchi);
   - la piena del 22 novembre 844 (25 novembre 2026, l'utente: «in modo leggero»): Liber Pontificalis, vita di Sergio II, c. XXII, letto sulle immagini di Duchesne II, pp. 91-92
     (src/testi/vita-roma-fonti.md, «Dopo le piene»); nessun morto nominato; i tre luoghi non hanno un segno sulla pianta, si accende solo il nome «via Lata».
   Schemi, detti in pagina nelle avvertenze: l'estensione delle piene è quella indicativa del modello della città (js/eventi.js: le zone più basse e vicine al fiume, non una
   ricostruzione idraulica), uguale per le tre piene; le posizioni dei segni; la curva degli abitanti è la stima della pagina, con la sua fascia, e non dice le cause; i segni dei fili. */
var CIELO={ titolo:"Il cielo, il fiume, la malattia", sotto:"Epidemie, piene del Tevere, terremoti e il sole velato: che cosa raccontano le fonti, dal 251 all'847",
  fasi:[["251","Un'epidemia si diffonde nell'impero e dura più di dieci anni. Il vescovo Cipriano la descrive ai fedeli di Cartagine. Gli storici discutono del suo peso nella crisi: per Kyle Harper fu una delle cause, mentre per altri le testimonianze sono troppo scarse per valutarne l'impatto."],
    ["443","Un terremoto danneggia il Colosseo: secondo Paolo Diacono avviene nel 442. In seguito l'edificio viene restaurato."],
    ["484 o 508","Dopo un altro terremoto il senatore Decio Mario Venanzio Basilio paga il restauro del Colosseo."],
    ["536","Per circa un anno il sole appare velato e la sua luce scalda poco. Le fonti descrivono il fenomeno senza spiegarne le cause, che vengono studiate in epoca moderna."],
    ["542-543","La peste bubbonica arriva dall'Egitto: raggiunge Costantinopoli nel 542 e l'Italia nel 543. Tornerà a ondate per due secoli. Gli storici discutono della sua gravità: per Harper uccise una parte consistente della popolazione, mentre per Mordechai ed Eisenberg le fonti ne esagerano l'impatto."],
    ["589","Nel nono mese, probabilmente a novembre, il Tevere supera le mura e inonda i quartieri più bassi. Crollano edifici antichi, vengono distrutti i granai della Chiesa e si perdono alcune migliaia di moggi di grano (il moggio era un'unità di misura per i cereali)."],
    ["590","Segue subito l'epidemia «che chiamano inguinale». Muore papa Pelagio II; al suo posto è eletto Gregorio."],
    ["590","Gregorio organizza una processione di tre giorni. Sette cortei partono dalle chiese dei Santi Cosma e Damiano, dei Santi Protasio e Gervasio, dei Santi Marcellino e Pietro, dei Santi Giovanni e Paolo, di Santo Stefano, di Sant'Eufemia e di San Clemente, tutti diretti alla basilica di Santa Maria. Gregorio di Tours scrive solo «la basilica di Maria»: secondo la studiosa Margaret Andrews si tratta di Santa Maria Maggiore. Un diacono presente alla processione racconta a Gregorio di Tours che in una sola ora muoiono ottanta persone."],
    ["Leggenda","Nessuna fonte antica parla di un angelo. Verso il 1260 la Legenda aurea racconta di un angelo sul mausoleo di Adriano, che ripone la spada: da qui il nome di Castel Sant'Angelo."],
    ["716 o 717","L'acqua resta in città per sette giorni; sulla via Lata raggiunge una volta e mezzo l'altezza di un uomo."],
    ["791","In dicembre il Tevere entra in città da porta Flaminia. Secondo il Liber Pontificalis, la raccolta delle biografie dei papi, strappa la porta e la trascina lungo la via Lata. Il testo è qui interpretato come un riferimento ai battenti della porta, non alla struttura in muratura: le torri rimasero infatti in piedi. Ritirandosi verso il letto del fiume, la corrente abbatte un tratto delle mura vicino all'attuale ponte Sisto."],
    ["801","La sera del 30 aprile un terremoto fa crollare gran parte del tetto di San Paolo fuori le mura, con le sue travi. Papa Leone III lo fa ricostruire."],
    ["844","Il 22 novembre, alla prima ora del giorno, il Tevere entra in città dalla posterula di Sant'Agata, una piccola porta nelle mura, e in alcuni punti le supera. Raggiunge San Lorenzo in Lucina, Santa Maria in via Lata e San Marco, devasta i campi e sradica gli alberi. Nella notte si ritira. Il Liber Pontificalis non riferisce di vittime."],
    ["847","La scossa è avvertita con forza in città, ma il Liber Pontificalis non descrive danni. A questo terremoto viene attribuito il crollo del lato sud del Colosseo, già smontato in gran parte: il collegamento resta un'ipotesi."]],
  copertina:function(cop){ var sv=document.createElementNS(NS,'svg'); sv.setAttribute('viewBox','0 0 220 52'); sv.setAttribute('class','ig-ci-cop'); sv.setAttribute('aria-hidden','true');
    ['cielo','fiume','terra','malattia'].forEach(function(f,j){ var g=el('g',{transform:'translate('+(26+j*56)+',26)'},sv); el('circle',{r:21,'class':'ig-ci-ev-c '+f},g); glifo(g,f,13,true); }); cop.insertBefore(sv,cop.firstChild); },      // la copertina: i quattro segni
  fonte:"Le scene in tre dimensioni (strada con i malati e Cipriano, Colosseo, mezzogiorno del 536, strade della peste, piene, angelo, San Paolo, lato sud del Colosseo) sono ricostruzioni immaginate: i fatti sono quelli dei testi di questa pagina, mentre edifici, persone, volti, vesti, colori e l'estensione dell'acqua sono schemi; le acque non seguono una ricostruzione idraulica; l'angelo è la figura della leggenda, che nessuna fonte antica conosce. Tappe del 251, 537, 542, 589 e 801 di questa pagina, con i relativi testi delle fonti (Cipriano, Cassiodoro, Procopio, Gregorio di Tours, Annali del regno dei Franchi) e il riquadro «Fra storia e leggenda» del 589; per la piena dell'844, il Liber Pontificalis, vita di Sergio II, 22; scheda del Colosseo; didascalie della città per il 536, il 589 e il 791. Il peso delle epidemie è discusso, e qui non si danno numeri di morti. Il simbolo della malattia è sempre lo stesso: indica il contagio, non uno specifico agente patogeno. Solo per il 542 la causa è accertata: un batterio, Yersinia pestis, riconosciuto nel DNA antico (Wagner e altri, 2014). Sono schematiche le rappresentazioni del 251 e del 542 (il simbolo della malattia) e quella del mezzogiorno del 536: il profilo di Roma (solo edifici in piedi allora: Pantheon, colonna di Traiano, Colosseo, case), le figure, la posizione del sole e il «prima», un mezzogiorno in condizioni normali; Cassiodoro scrive dell'Italia, non solo di Roma, e le fonti descrivono il sole, non una causa; i sette cortei del 590 partono dalle sette chiese che nomina Gregorio di Tours (Storie X 1); Gregorio fornisce solo i nomi; le posizioni seguono la pianta di Margaret M. Andrews (2024, figura 10.3; il suo studio sui cortei è del 2015): i Santi Protasio e Gervasio sono San Vitale, i Santi Marcellino e Pietro la chiesa di via Merulana, Santo Stefano è Santo Stefano Rotondo; Sant'Eufemia non esiste più: stava nel vicus Patricius, accanto a Santa Pudenziana (Hülsen), e qui è una zona in corsivo, senza un punto; la meta, che Gregorio chiama solo «la basilica di Maria», è Santa Maria Maggiore secondo Andrews; per quali vie passassero i cortei non si sa: Andrews ne propone di ipotetici, qui le linee uniscono solo partenza e meta; nessuna fonte indica dove e per quali vie si diffuse la malattia in città: per questo la diffusione non è rappresentata; l'avanzare della piena da monte è una rappresentazione indicativa, come nella città in 3D; l'estensione delle piene è quella indicativa del modello della città (le zone più basse e vicine al fiume, non una ricostruzione idraulica) ed è la stessa per tutte le piene; le posizioni dei segni sono indicative; la curva chiara è la stima degli abitanti di Roma di questa pagina, con la sua fascia di incertezza, e non indica le cause del calo." };
/* Il cielo, il fiume, la malattia, rifatta il 23 dicembre 2026 (l'utente: «non è allo stesso livello delle altre. Va alzato il livello qualitativo. Inoltre ad un certo punto la mappa interna scatta leggermente»):
   ogni evento è una scena del plastico a tutto palco (src/plastico/cielo.js: strada con i malati, Colosseo che si crepa e si restaura, mezzogiorno limpido e velato, strade chiuse, le piene, il mausoleo
   con l'angelo della leggenda, San Paolo, il lato sud del Colosseo); il filo dei quattro mali e la curva degli abitanti stanno in una fascia sotto la scena e, grandi, nell'ultimo quadro.
   La carta dei sette cortei è ferma (nessun filtro, nessuna trasformazione animata: lo zoom è già dentro le coordinate) e le piene non sono più un'acqua disegnata con un filtro. */
function disegnaCielo(svg,S,W,H){
  var TP=window.RM_TOPO, C=(D.CURVE||{}).popolazione; if(!TP||!TP.mura||!TP.fiume||!C) return;
  var oriz=W/H>=1.15, basso=oriz&&H<420, sm=basso||!oriz, defs=el('defs',null,svg), fasi=CIELO.fasi, i, j, D1='cielo/';
  var nh=basso?22:oriz?30:26, rh=basso?8:oriz?13:11, gp=basso?2.5:oriz?4:3.5, ax=basso?13:oriz?18:15, fh=nh+4*(rh+gp)+ax+6, SBh=H-fh, SB=[0,0,W,SBh], yF=SBh;
  var ANNI=[251,443,484,536,542,589,590,590.3,590.6,716.5,791,801,844,847], SOSTE=[8200,5200,5200,12800,8200,7000,5600,6400,5600,5600,6400,5200,5600,5400], N=14;
  var tm=Tempo(235,ANNI.map(function(a,j){ return {anno:a,sosta:SOSTE[j]}; }),{inizio:1500,vel:3,min:600}), tFine=tm.fine+300, tFin=tFine+7500;
  var STATI=['La malattia','Il terremoto','Il restauro','Il sole velato','La peste','La piena','L\'epidemia inguinale','Sette cortei','La leggenda','Sette giorni d\'acqua','La porta e le mura','Il tetto di San Paolo','La piena dell\'844','Il lato sud','Tutti insieme'];
  var NOTE=['Cartagine: il vescovo Cipriano parla ai fedeli','Il Colosseo','Il Colosseo','Roma a mezzogiorno: prima e dopo','La peste arriva dall\'Egitto: Costantinopoli, poi l\'Italia','Il Tevere supera le mura e inonda i quartieri bassi','L\'epidemia «inguinale»: muore Pelagio II, è eletto Gregorio','Sette cortei verso Santa Maria · i percorsi sono ignoti','Il mausoleo di Adriano: la leggenda','L\'acqua resta in città per sette giorni','Porta Flaminia e le mura presso ponte Sisto','San Paolo fuori le mura','La posterula di Sant\'Agata: nella notte l\'acqua si ritira','Il Colosseo: un\'ipotesi','Tutti gli eventi insieme sopra la stima degli abitanti'];
  var FILO=['malattia','terra','terra','cielo','malattia','fiume','malattia','malattia','leggenda','fiume','fiume','terra','fiume','terra'];
  /* ---------- la scena ---------- */
  var cp=el('clipPath',{id:'ig-ci-clip'},defs); el('rect',{x:0,y:0,width:W,height:r1(SBh)},cp);
  var sc=el('g',{'clip-path':'url(#ig-ci-clip)'},svg), IM={};
  [['s251',.46,.62,.04],['c443',.5,.52,.04],['c484',.5,.52,.04],['v536a',.55,.55,.03],['v536b',.55,.55,.03],['p542',.5,.6,.04],['p590',.42,.6,.04],['f589a',.5,.58,.03],['f589b',.5,.58,.03],['angelo',.5,.34,.04],['f716',.5,.6,.04],['f791',.5,.55,.03],['f791b',.5,.55,.03],['f801',.5,.55,.03],['f844',.5,.58,.03],['c847',.5,.52,.04]].forEach(function(q){ IM[q[0]]=quadroPl(sc,D1+q[0]+'.webp',SB,q[1],q[2],q[3]); });
  /* il sole del 536: un disco pieno e netto, poi un disco pallido, azzurrognolo, con un alone (Cassiodoro: «come azzurrognolo») */
  grad(defs,'ig-ci-sL',[[0,'#FFFBE8',1],[.3,'#FFE9A8',.75],[1,'#FFE08A',0]],{cx:'50%',cy:'50%',r:'50%'}); grad(defs,'ig-ci-sV',[[0,'#EEF4F6',.95],[.34,'#D9E6EA',.55],[1,'#D0DDE2',0]],{cx:'50%',cy:'50%',r:'50%'});
  var ps=IM.v536a.p(.84,.1), rs=Math.max(24,W*.1), solL=el('circle',{cx:r1(ps[0]),cy:r1(ps[1]),r:r1(rs*1.5),fill:'url(#ig-ci-sL)','class':'ig-f'},sc), solV=el('circle',{cx:r1(ps[0]),cy:r1(ps[1]),r:r1(rs*1.2),fill:'url(#ig-ci-sV)','class':'ig-f'},sc);
  /* ---------- la carta dei sette cortei (590), ferma: lo zoom è già nelle coordinate ---------- */
  var mapG=el('g',{'class':'ig-f'},sc), CORTEI=[['Santi Cosma e Damiano','Cosma e Damiano',[16.5,4]],['Santi Protasio e Gervasio','Protasio e Gervasio',LLr(41.8997,12.4907)],['Santi Marcellino e Pietro','Marcellino e Pietro',LLr(41.889047,12.503128)],['Santi Giovanni e Paolo','Giovanni e Paolo',LLr(41.88655,12.49209)],['Santo Stefano','Santo Stefano',[94.5,88]],["Sant'Eufemia","Sant'Eufemia",LLr(41.8985,12.4955),1],['San Clemente','San Clemente',LLr(41.8893,12.4976)]], PMM=[109,-57];
  function LLr(lat,lon){ return [(lon-12.4853)*8287,-(lat-41.8925)*11113.2]; }
  var bq=[PMM].concat(CORTEI.map(function(c){ return c[2]; })), qx0=Math.min.apply(null,bq.map(function(p){ return p[0]; })), qx1=Math.max.apply(null,bq.map(function(p){ return p[0]; })), qy0=Math.min.apply(null,bq.map(function(p){ return p[1]; })), qy1=Math.max.apply(null,bq.map(function(p){ return p[1]; }));
  var mx=clamp(W*.21,44,140), my=clamp(SBh*.2,30,80), ks=Math.min((W-2*mx)/(qx1-qx0),(SBh-2*my)/(qy1-qy0)), qcx=(qx0+qx1)/2, qcy=(qy0+qy1)/2, M=function(p){ return [W/2+(p[0]-qcx)*ks,SBh/2+(p[1]-qcy)*ks]; };
  el('rect',{x:0,y:0,width:W,height:r1(SBh),'class':'ig-aq-fondo'},mapG); romaAlto(mapG,M,550,'carta');
  el('polyline',{points:TP.fiume.map(M).map(xy).join(' '),'class':'ig-aq-tevere-a'},mapG); el('polyline',{points:TP.fiume.map(M).map(xy).join(' '),'class':'ig-aq-tevere'},mapG); el('path',{d:'M'+TP.mura.map(M).map(xy).join('L')+'Z','class':'ig-aq-mura ig-ci-mura'},mapG);
  var sS=clamp(W*.035,11,16), pZ=M(PMM), gC=el('g',null,mapG);
  var meta=el('g',{'class':'ig-ci-s malattia vis',transform:'translate('+xy(pZ)+')'},gC); el('circle',{r:r1(sS*.9),'class':'ig-ci-s-fondo'},meta); glifo(meta,'malattia',sS*.65);
  var lim=[8,8,W-8,SBh-8], rz=Math.max(8,ks*16), occ=[[pZ[0]-sS,pZ[1]-sS,pZ[0]+sS,pZ[1]+sS,40],[8,8,W<420?150:190,10+(basso?50:oriz?78:62),60]];
  function urta(r){ return (r[0]<lim[0]||r[1]<lim[1]||r[2]>lim[2]||r[3]>lim[3]?100:0)+occ.reduce(function(s,q){ return s+(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]?q[4]||10:0); },0); }
  function posa(t,p,r,g){ var D=[[1,0],[-1,0],[0,-1],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]], vx=p[0]-pZ[0], vy=p[1]-pZ[1], m=null; if(Math.hypot(vx,vy)>1) D.sort(function(a,b){ return (b[0]*vx+b[1]*vy)/Math.hypot(b[0],b[1])-(a[0]*vx+a[1]*vy)/Math.hypot(a[0],a[1]); });
    for(var d=0;d<4&&!(m&&m.v===m.d*3);d++) for(var k=0;k<8;k++){ var u=D[k], s=r+3+d*10, x=p[0]+u[0]*s, y=p[1]+u[1]*s, b, v; t.setAttribute('x',r1(x+u[0]*2)); t.setAttribute('y',r1(y+(u[1]>0?10:u[1]<0?-2:4))); t.setAttribute('text-anchor',u[0]>0?'start':u[0]<0?'end':'middle');
      try{ b=t.getBBox(); }catch(e){ return; } var lw=Math.max(b.width,largo(t)), lx=u[0]>0?b.x:u[0]<0?b.x+b.width-lw:b.x+(b.width-lw)/2; b=[lx-2,b.y-1,lx+lw+2,b.y+b.height+1]; v=urta(b)+d*3;
      if(!m||v<m.v) m={v:v,x:t.getAttribute('x'),y:t.getAttribute('y'),a:t.getAttribute('text-anchor'),b:b,d:d,l:[p[0]+u[0]*r,p[1]+u[1]*r,x,y]}; if(v===d*3) break; }
    t.setAttribute('x',m.x); t.setAttribute('y',m.y); t.setAttribute('text-anchor',m.a); m.b.push(30); occ.push(m.b); if(m.d) el('line',{x1:r1(m.l[0]),y1:r1(m.l[1]),x2:r1(m.l[2]),y2:r1(m.l[3]),'class':'ig-ci-guida'},g); }
  var cortei=CORTEI.map(function(c){ var p0=M(c[2]), z=!!c[3], g=el('g',{'class':'ig-ci-corteo'},gC), dx=p0[0]-pZ[0], dy=p0[1]-pZ[1], ln=Math.hypot(dx,dy)||1;
    if(z) el('circle',{cx:r1(p0[0]),cy:r1(p0[1]),r:r1(rz),'class':'ig-ci-zona'},g);
    var kx=(p0[0]+pZ[0])/2-dy/ln*Math.min(14,ln*.3), ky=(p0[1]+pZ[1])/2+dx/ln*Math.min(14,ln*.3), pth=el('path',{d:'M'+xy(p0)+' Q'+r1(kx)+' '+r1(ky)+' '+xy(pZ)},g); scopri(pth);
    for(var s=.1;s<.9;s+=.08){ var fx=(1-s)*(1-s)*p0[0]+2*(1-s)*s*kx+s*s*pZ[0], fy=(1-s)*(1-s)*p0[1]+2*(1-s)*s*ky+s*s*pZ[1]; occ.push([fx-1.5,fy-1.5,fx+1.5,fy+1.5,5]); }
    if(!z) el('circle',{cx:r1(p0[0]),cy:r1(p0[1]),r:3.5,'class':'ig-ci-corteo-p'},g); var r=z?rz:3.5; occ.push([p0[0]-r,p0[1]-r,p0[0]+r,p0[1]+r]);
    return {g:g,p:pth,t:tx(g,0,0,'ig-v-nome ig-ci-nome ig-ci-chiesa'+(z?' ind':''),W<420?c[1]:c[0]),q:p0,r:r}; });
  var gMeta=el('g',{'class':'ig-ci-corteo vis'},gC), tMeta=tx(gMeta,0,0,'ig-v-nome ig-ci-nome',W<420?'Santa Maria':'basilica di Santa Maria'), piazzati=false;
  function piazza(){ piazzati=true; posa(tMeta,pZ,sS,gMeta); cortei.slice().sort(function(a,b){ return Math.hypot(a.q[0]-pZ[0],a.q[1]-pZ[1])-Math.hypot(b.q[0]-pZ[0],b.q[1]-pZ[1]); }).forEach(function(c){ posa(c.t,c.q,c.r,c.g); }); }
  /* ---------- la targa, le voci, il segno dell'altezza dell'acqua ---------- */
  var fA=basso?21:oriz?30:23, fS=basso?13:oriz?16:13.5, gT=el('g',{'class':'ig-f vis'},svg), rT=el('rect',{x:10,y:10,rx:9,'class':'ig-v-targa'},gT), tA=tx(gT,22,10+fA*1.08,'ig-v-targa-a',''), tS=tx(gT,22,10+fA*1.08+fS*1.45,'ig-cu-titolo',''), hT=fA*1.08+fS*1.45+10; tA.style.fontSize=fA+'px'; tS.style.fontSize=fS+'px'; rT.setAttribute('height',r1(hT));
  var fq=basso?12.5:oriz?17:13.5, wc=basso?W*.46:oriz?Math.min(W*.54,420):W-20, xc=basso?W-wc-10:oriz?W-wc-10:10, yc=basso?10:oriz?10:10+hT+8;
  var CARTE=[], fc=basso?11.5:oriz?13:12;
  function carta(q,chi,corsivo,giu){ var g=el('g',{'class':'ig-f'},svg), r=el('rect',{x:r1(xc),y:r1(yc),width:r1(wc),rx:9,'class':'ig-v-targa'},g), t=el('text',{x:r1(xc+12),y:r1(yc+fq+9),'class':corsivo===false?'ig-cu-nota':'ig-m-cita-t'},g), c=chi?el('text',{x:r1(xc+12),y:0,'class':'ig-m-cita-chi'},g):null;
    function lay(){ t.textContent=''; if(c) c.textContent=''; t.style.fontSize=fq+'px'; var lh=fq*1.24, n=avvolgi(t,q,(wc-24)*.93,lh), hh=(n-1)*lh+fq+9; if(c){ c.setAttribute('y',r1(yc+hh+fc+5)); c.style.fontSize=fc+'px'; var nc=avvolgi(c,chi,(wc-24)*.93,fc*1.25); r.setAttribute('height',r1(hh+fc+5+(nc-1)*fc*1.25+11)); } else r.setAttribute('height',r1(hh+14)); }
    function posa(){ lay(); if(giu) g.setAttribute('transform','translate(0,'+r1(SBh-24-(+r.getAttribute('y'))-(+r.getAttribute('height')))+')'); } posa(); CARTE.push(posa); return g; }
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ CARTE.forEach(function(f){ f(); }); });      // le righe si rifanno quando i caratteri veri sono caricati: misurate prima, con quelli di riserva, potevano uscire dal riquadro
  var VO={0:[[0,"«Che ora il ventre, sciolto in un flusso, svuoti le forze del corpo […]: tutto questo giova a dare prova della fede.»","Cipriano, La mortalità, 14 · Cartagine, verso il 252 · il simbolo rappresenta il contagio, non quale malattia fosse"],[4300,"Per Kyle Harper fu una delle cause della crisi; per altri le testimonianze sono troppo scarse per dire quanto incise.","Le interpretazioni degli storici",0]],
    1:[[600,"Un terremoto lo danneggia, nel 442 secondo Paolo Diacono; seguono restauri.","scheda del Colosseo",0]],
    3:[[0,"Prima: un mezzogiorno normale, sole pieno e ombre nette",null,0],[3600,"Procopio paragona la luce del sole a quella della luna","Procopio, Guerre IV, 14",0],[6400,"«Tutti vediamo ancora il sole come azzurrognolo»","Cassiodoro, Variae XII, 25"],[9000,"«Ci stupiamo che a mezzogiorno i corpi non facciano ombra»","Cassiodoro, Variae XII, 25"]],
    4:[[0,"«In quel tempo non era facile vedere qualcuno per le strade di Bisanzio: chi aveva la fortuna di essere sano stava in casa, a curare i malati o a piangere i morti.»","Procopio, Guerre II, 23 · Costantinopoli, 542 · la causa: un batterio, Yersinia pestis, riconosciuto nel DNA antico"],[4800,"Per Harper la peste uccise una parte consistente della popolazione; per Mordechai ed Eisenberg le fonti ne esagerano la gravità.","Le interpretazioni degli storici",0]],
    5:[[600,"«Il Tevere aveva coperto Roma con una piena tale che gli edifici antichi crollavano.»","Gregorio di Tours, Storie X, 1"]], 6:[[600,"«Seguì subito l'epidemia che chiamano inguinale.»","Gregorio di Tours, Storie X, 1"]],
    8:[[600,"L'angelo compare solo nella Legenda aurea, verso il 1260; il legame del luogo con san Michele è già nel X secolo, in Liutprando.","Fra storia e leggenda",0]],
    11:[[600,"«Il tetto della basilica del beato Paolo apostolo cadde in gran parte, con le sue travi.»","Annali del regno dei Franchi, 801"]], 12:[[600,"«Si stese per le piazze, devastò i campi, sradicando gli alberi.»","Liber Pontificalis, vita di Sergio II, 22"]],
    13:[[600,"Il legame fra il terremoto e il crollo del lato sud «resta un'ipotesi».","scheda del Colosseo",0]]};
  var VC={}; for(var vk in VO) VC[vk]=VO[vk].map(function(v){ return {da:v[0],g:carta(v[1],v[2],v[3]===0?false:true,vk==='5'||vk==='8')}; });
  VC[3][0].g.querySelector('text').setAttribute('class','ig-cu-nota');
  /* l'acqua alla via Lata: il segno dell'altezza, in confronto con un uomo (il testo dice «una volta e mezzo l'altezza di un uomo», senza metri) */
  var gG=el('g',{'class':'ig-f'},svg), gw=basso?112:oriz?160:140, gh=basso?92:oriz?132:116, gx=10, gy=SBh-gh-10, uu=gh*.42; el('rect',{x:gx,y:r1(gy),width:gw,height:gh,rx:9,'class':'ig-v-targa'},gG);
  var bx0=gx+gw*.2, by0=gy+gh-(basso?22:28); el('rect',{x:r1(bx0+gw*.3),y:r1(by0-uu*1.5),width:r1(gw*.26),height:r1(uu*1.5),'class':'ig-ci-gauge-acqua'},gG);
  el('circle',{cx:r1(bx0-2),cy:r1(by0-uu+4),r:r1(uu*.09),'class':'ig-ci-gauge-uomo'},gG); el('path',{d:'M'+r1(bx0-2)+' '+r1(by0-uu+4+uu*.09)+' v'+r1(uu*.5)+' M'+r1(bx0-2-uu*.15)+' '+r1(by0-uu*.62)+' h'+r1(uu*.3)+' M'+r1(bx0-2)+' '+r1(by0-uu*.42)+' l'+r1(-uu*.12)+' '+r1(uu*.42)+' M'+r1(bx0-2)+' '+r1(by0-uu*.42)+' l'+r1(uu*.12)+' '+r1(uu*.42),'class':'ig-ci-gauge-uomo-l'},gG);
  el('path',{d:'M'+r1(bx0+gw*.12)+' '+r1(by0)+' v'+r1(-uu)+' M'+r1(bx0+gw*.07)+' '+r1(by0-uu)+' h'+r1(gw*.1),'class':'ig-ci-gauge-l'},gG);
  var tG1=tx(gG,gx+gw/2,gy+gh-(basso?10:14),'ig-cu-titolo','una volta e mezzo','middle'); tG1.style.fontSize=(basso?10.5:oriz?12.5:11.5)+'px'; var tG2=tx(gG,gx+gw/2,gy+gh-(basso?10:14)+(basso?0:0),'ig-cu-titolo',''); tG2.remove();
  var tG0=tx(gG,gx+gw/2,gy+16,'ig-cu-titolo','l\'altezza di un uomo','middle'); tG0.style.fontSize=(basso?10:oriz?12:11)+'px'; for(var fz=11;fz>7&&largo(tG0)>gw-10;fz-=.5) tG0.style.fontSize=fz+'px'; for(fz=11;fz>7&&largo(tG1)>gw-10;fz-=.5) tG1.style.fontSize=fz+'px';
  var tSc=tx(svg,W-10,SBh-8,'ig-cu-schema','scena: ricostruzione','end'); tSc.style.fontSize=(basso?10:11.5)+'px';
  /* ---------- la fascia: che cosa si vede, e i quattro fili ---------- */
  el('rect',{x:0,y:r1(yF),width:W,height:fh,'class':'ig-m-fascia'},svg); var tN=tx(svg,oriz?14:10,yF+nh*.68,'ig-cu-nota',''); tN.style.fontSize=(basso?12.5:oriz?16:13)+'px';
  var FILI=[['malattia','la malattia'],['fiume','il fiume'],['terra','la terra'],['cielo','il cielo']], A0=235, A1=852;
  function fili(par,lb,grande){ var gF=el('g',null,par), fs=grande?(oriz?15:13):(basso?8.5:oriz?11:10), rowH=(lb[3]-(grande?44:ax))/4, top=lb[1]+(grande?18:0), bot=top+rowH*4;
    var mis=FILI.map(function(f){ var t=tx(svg,0,0,'ig-ci-filo-t '+f[0],f[1]); t.style.fontSize=fs+'px'; return t; }), lw=(basso&&!grande)?24:Math.max(54,colonna(mis)+(grande?30:30)), pad=grande?12:(basso?9:11); mis.forEach(function(t){ t.remove(); });
    var X=function(a){ return lb[0]+lw+8+pad+(a-A0)/(A1-A0)*(lb[2]-lw-16-2*pad); }, Y=function(v){ return bot-v/1200000*(bot-top); };
    FILI.forEach(function(f,j){ var y=top+rowH*j; el('rect',{x:r1(lb[0]+lw),y:r1(y+1),width:r1(lb[2]-lw),height:r1(rowH-2),rx:grande?8:5,'class':'ig-ci-banda '+f[0]},gF); var g=el('g',{transform:'translate('+r1(lb[0]+8)+','+r1(y+rowH/2)+')'},gF); glifo(g,f[0],grande?6:Math.min(5,rowH*.4)); if(!(basso&&!grande)) tx(gF,lb[0]+(grande?19:16),y+rowH/2+fs*.36,'ig-ci-filo-t '+f[0],f[1]).style.fontSize=fs+'px'; });
    var fascia=C.banda.map(function(b){ return xy([X(b[0]),Y(b[2])]); }).join(' L')+' L'+C.banda.slice().reverse().map(function(b){ return xy([X(b[0]),Y(b[1])]); }).join(' L');
    el('path',{d:'M'+fascia+' Z','class':'ig-ci-pop-f'},gF); el('path',{d:'M'+C.punti.map(function(p){ return xy([X(p[0]),Y(p[1])]); }).join(' L'),'class':'ig-ci-pop'},gF);
    var assi=[251,400,542,700,852].map(function(a,j){ var t=tx(gF,X(a),bot+(grande?16:ax-3),'ig-ci-anno-p',String(a),j?j===4?'end':'middle':'start'); t.style.fontSize=(grande?13:basso?9.5:10.5)+'px'; return t; });
    var EV=[[251,0,'malattia','251',1],[443,2,'terra','443',-1],[484,2,'terra','484 o 508',1],[536,3,'cielo','536',1],[542,0,'malattia','542',-1],[589,1,'fiume','589',1],[590,0,'malattia','590',1],[716.5,1,'fiume','716',-1],[791,1,'fiume','791',1],[801,2,'terra','801',-1],[844,1,'fiume','844',1],[847,2,'terra','847',1]];
    var cur=el('line',{y1:r1(top),y2:r1(bot),'class':'ig-ci-cur'},gF), rS=clamp(rowH*(grande?.2:.34),grande?7:4,grande?11:7);
    var punti=EV.map(function(e){ var y=top+rowH*(e[1]+(grande?(e[4]>0?.62:.4):.5)), g=el('g',{'class':'ig-ci-ev',transform:'translate('+r1(X(e[0]))+','+r1(y)+')'},gF);
      if(e[0]===484&&grande) el('rect',{x:0,y:-2,width:r1(X(508)-X(484)),height:4,rx:2,'class':'ig-ci-oppure'},g);
      el('circle',{r:r1(rS),'class':'ig-ci-ev-c '+e[2]},g); glifo(g,e[2],rS*.62,true); var t=tx(g,0,e[4]>0?-rS-3:rS+(grande?11:9),'ig-ci-ev-a',e[3],'middle'); t.style.fontSize=(grande?13:9)+'px'; return {g:g,a:e[0],t:t,x:X(e[0]),y:y}; });
    function annota(){ var tenuti=assi.map(function(e){ var q=null; try{ q=e.getBBox(); }catch(er){} return q&&q.width?[q.x-3,q.y-2,q.x+q.width+3,q.y+q.height+2]:null; }).filter(Boolean), segni=punti.filter(function(p){ return p.g.classList.contains('vis'); }).map(function(p){ return [p.x-rS-1,p.y-rS-1,p.x+rS+1,p.y+rS+1,p]; });
      punti.slice().sort(function(a,b){ return (b.g.classList.contains('ora')-a.g.classList.contains('ora'))||(a.x-b.x); }).forEach(function(p){ cls(p.t,'nascosto',false); if(!p.g.classList.contains('vis')) return; var b; try{ b=p.t.getBBox(); }catch(e){ return; } var r=[p.x+b.x-3,p.y+b.y-2,p.x+b.x+b.width+3,p.y+b.y+b.height+2];
        function tocca(q){ return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]; } function urtaA(){ return tenuti.some(tocca)||segni.some(function(q){ return q[4]!==p&&tocca(q); })||r[0]<lb[0]+lw||r[2]>lb[0]+lb[2]; }
        if(p.y0==null) p.y0=+p.t.getAttribute('y'); function posaA(x,y,an){ p.t.setAttribute('x',x); p.t.setAttribute('y',y); p.t.setAttribute('text-anchor',an); try{ b=p.t.getBBox(); }catch(e){} r=[p.x+b.x-3,p.y+b.y-2,p.x+b.x+b.width+3,p.y+b.y+b.height+2]; }
        var p0=grande?[0,p.y0,'middle']:[rS+3,3.2,'start']; posaA(p0[0],p0[1],p0[2]); if(urtaA()&&(grande||p.g.classList.contains('ora'))){ var alt=grande?[[0,p.y0<0?rS+13:-rS-4,'middle'],[-rS-4,5,'end'],[rS+4,5,'start'],[0,p.y0<0?-rS-4:rS+13,'middle']]:[[-rS-3,3.2,'end']]; for(var ka=0;ka<alt.length&&urtaA();ka++) posaA(alt[ka][0],alt[ka][1],alt[ka][2]); }
        if(urtaA()){ posaA(p0[0],p0[1],p0[2]); cls(p.t,'nascosto',true); } else tenuti.push(r); }); }
    return {g:gF,X:X,punti:punti,cur:cur,annota:annota,rS:rS}; }
  var FM=fili(svg,[8,yF+nh-2,W-16,4*(rh+gp)+ax+2],false);
  /* la stima degli abitanti: una voce nella riga della nota */
  var sw=el('rect',{y:r1(yF+nh*.68-8),width:14,height:8,rx:2,'class':'ig-ci-pop-f'},svg), tPop=tx(svg,W-12,yF+nh*.68,'ig-ci-pop-t','popolazione stimata di Roma','end'); tPop.style.fontSize=(basso?9.5:11)+'px'; var wPop=largo(tPop); sw.setAttribute('x',r1(W-12-wPop-20));
  var gFin=el('g',{'class':'ig-f'},svg), fondoFin=el('rect',{x:0,y:0,width:W,height:H,'class':'ig-m-fascia'},gFin), FG=fili(gFin,[10,10,W-20,H-30],true);
  var fT=tx(gFin,W/2,H-10,'ig-ci-pop-t','fascia chiara: stima degli abitanti di Roma, con la sua incertezza','middle'); fT.style.fontSize=(basso?9.5:oriz?13:11.5)+'px'; if(largo(fT)>W-12) fT.textContent='fascia chiara: stima degli abitanti';
  /* ---------- la regia ---------- */
  var visto=-2, PRE={}, KEYS=[['s251'],['c443'],['c484'],['v536a','v536b'],['p542'],['f589a','f589b'],['p590'],[],['angelo'],['f716'],['f791','f791b'],['f801'],['f844'],['c847']];
  function prepara(k){ if(PRE[k]) return; var im=new Image(); PRE[k]=im; im.src='img/infografiche/'+D1+k+'.webp'; if(im.decode) im.decode().catch(function(){}); }      // l'immagine del quadro dopo si decodifica prima: decodificata alla prima visione dava uno scatto
  KEYS[0].forEach(prepara);
  S.passo=function(t){
    var a=tm.anno(t), i2=-1; tm.arrivi.forEach(function(x,j){ if(t>=x) i2=j; }); var ii=Math.max(0,i2), fin=t>=tFine, t0=i2>=0?tm.arrivi[ii]:0, tl=t-t0, q=fin?14:ii, dur=(tm.arrivi[ii+1]||tFine)-t0;
    if(!piazzati&&i2===7) piazza(); (KEYS[ii]||[]).concat(KEYS[ii+1]||[]).concat(KEYS[ii+2]||[]).forEach(prepara);
    var S0={0:'s251',1:'c443',2:'c484',3:'v536a',4:'p542',5:'f589a',6:'p590',8:'angelo',9:'f716',10:'f791',11:'f801',12:'f844',13:'c847'};
    Object.keys(IM).forEach(function(k){ var on=!fin&&i2>=0&&(S0[ii]===k||(ii===3&&k==='v536b'&&tl>=3000)||(ii===5&&k==='f589b'&&tl>=3200)||(ii===10&&k==='f791b'&&tl>=3000)); cls(IM[k].g,'vis',on); if(on&&S0[ii]===k) IM[k].zoom(E.io(fase(tl,0,dur+600))); });
    cls(mapG,'vis',!fin&&i2===7); cls(solL,'vis',!fin&&ii===3&&i2>=0&&tl<3000); cls(solV,'vis',!fin&&ii===3&&tl>=3000);
    cortei.forEach(function(c,j){ var f=i2===7&&!fin?E.io(fase(tl,500+j*150,2700+j*150)):0; traccia(c.p,f); cls(c.g,'vis',i2===7&&!fin); }); cls(gMeta,'vis',i2===7&&!fin);
    cls(gG,'vis',!fin&&i2===9&&tl>=800); cls(tSc,'vis',!fin&&i2>=0&&i2!==7); cls(gFin,'vis',fin);  cls(gT,'vis',i2>=0);
    for(var vk2 in VC) VC[vk2].forEach(function(v,k2){ var nx=VC[vk2][k2+1], on=!fin&&+vk2===i2&&tl>=v.da&&(!nx||tl<nx.da); if(+vk2===3) on=!fin&&i2===3&&tl>=v.da&&(!nx||tl<nx.da); cls(v.g,'vis',on); });
    var aa=fin?A1:a, aN=fin?A1:a; fissa(FM.cur,'x1',r1(FM.X(aN))); fissa(FM.cur,'x2',r1(FM.X(aN))); cls(FM.cur,'via',fin||i2>=0&&Math.abs(a-ANNI[ii])<.01);
    var EVQ=[0,1,2,3,4,5,6,6,6,7,8,9,10,11]; [FM,FG].forEach(function(F,kf){ F.punti.forEach(function(p,jp){ var ora=kf===0&&!fin&&i2>=0&&EVQ[ii]===jp; cls(p.g,'vis',kf===1?fin:(fin||a>=p.a-.5)); cls(p.g,'ora',ora); }); });
    cls(FM.g,'vis',true); cls(FG.cur,'via',true);
    var key=fin?99:i2; if(key!==visto){ visto=key; scrivi(tA,i2<0?'':fin?'251 · 847':fasi[ii][0]); scrivi(tS,i2<0?'':STATI[q]); rT.setAttribute('width',r1(Math.max(largo(tA),largo(tS))+24)); scrivi(tN,i2<0?'':NOTE[q]); tN.style.fontSize=(basso?12.5:oriz?16:13)+'px'; if(largo(tN)>W-(oriz?24:20)) tN.style.fontSize=(basso?10.5:11.5)+'px'; var pop=oriz&&!basso&&largo(tN)+wPop+56<W; sw.style.display=tPop.style.display=pop?'':'none'; FM.annota(); FG.annota(); }
  };
  S.dura=tFin;
  S.fermo=function(lato){ var d=h('div','ig-c5-fermo'), im=h('img','ig-ci-fermo-img',null,d); im.setAttribute('src','img/infografiche/'+D1+'v536b.webp'); im.setAttribute('alt','Roma a mezzogiorno nel 536, con il sole velato e senza ombre. Ricostruzione immaginata.'); im.style.cssText='width:100%;border-radius:12px;display:block';
    h('p','ig-c5-did',"536: mezzogiorno con il sole velato, senza ombre. La scena è una ricostruzione immaginata: gli edifici, le figure e la luce sono rappresentati in modo schematico.",d);
    h('p','ig-c5-cit',"«Tutti vediamo ancora il sole come azzurrognolo; ci stupiamo che a mezzogiorno i corpi non facciano ombra.» Cassiodoro, Variae XII, 25",d); h('p','ig-c5-cit',"Procopio paragona la luce del sole a quella della luna (Guerre IV, 14).",d); return d; };
  S.battute=fasi.map(function(f,j){ return {t:tm.arrivi[j],anno:f[0],testo:f[1]}; }).concat([{t:tFine,anno:'Tutti insieme',testo:"Tutti gli eventi sono mostrati insieme, sopra il grafico della popolazione stimata di Roma. Non sappiamo in quale misura ciascuno abbia contribuito al calo degli abitanti."}]);
}
/* i segni dei quattro fili */
/* La malattia (24 novembre 2026, l'utente: «migliora la forma del virus»): non più un tondo con i pallini attorno, che sembrava un virus da telegiornale (la peste è un batterio,
   e nel VI secolo nessuno sapeva che cosa fosse). Un punto da cui il male si allarga in due cerchi spezzati: dice il contagio senza disegnare un germe.
   L'altra forma provata, «a catena» (un punto che passa il male ad altri, più piccoli, legati da fili), resta qui per il confronto: ?malattia=catena */
var FORMA_MAL=/[?&]malattia=catena/.test(location.search)?'catena':'onde';
function glifo(g,tipo,s,chiaro){ var c='ig-ci-g'+(chiaro?' chiaro':'')+' '+tipo;
  if(tipo==='malattia'&&FORMA_MAL==='catena'){ var P=[[-.42,.26,.33,1],[.3,-.42,.2,1],[.5,.5,.2,1],[.94,-.12,.12,.6],[-.02,-.94,.12,.6]], F=[[0,1],[0,2],[1,3],[1,4]];
    F.forEach(function(f){ var a=P[f[0]], b=P[f[1]]; el('path',{d:'M'+r1(a[0]*s)+' '+r1(a[1]*s)+' L'+r1(b[0]*s)+' '+r1(b[1]*s),'class':c+' onda',style:'stroke-width:'+r1(Math.max(.8,s*.09))+'px;opacity:'+b[3]},g); });
    P.forEach(function(p){ el('circle',{cx:r1(p[0]*s),cy:r1(p[1]*s),r:r1(p[2]*s),'class':c,style:'opacity:'+p[3]},g); }); }
  else if(tipo==='malattia'){ el('circle',{r:r1(s*.34),'class':c},g);      // il punto, e attorno due cerchi spezzati: sei tratti vicino, nove più radi e più tenui lontano
    [[.66,6,.62,.15,1],[.97,9,.42,.11,.6]].forEach(function(o){ var C=2*Math.PI*o[0]*s, u=C/o[1];
      el('circle',{r:r1(o[0]*s),'class':c+' onda',transform:'rotate(-90)',style:'stroke-width:'+r1(Math.max(.8,s*o[3]))+'px;stroke-dasharray:'+r1(u*o[2])+' '+r1(u*(1-o[2]))+';opacity:'+o[4]},g); }); }
  else if(tipo==='fiume') el('path',{d:'M'+r1(-s)+' '+r1(-s*.25)+' q'+r1(s*.5)+' '+r1(-s*.45)+' '+r1(s)+' 0 t'+r1(s)+' 0 M'+r1(-s)+' '+r1(s*.4)+' q'+r1(s*.5)+' '+r1(-s*.45)+' '+r1(s)+' 0 t'+r1(s)+' 0','class':c+' linea'},g);
  else if(tipo==='terra') el('path',{d:'M'+r1(-s)+' '+r1(s*.2)+' L'+r1(-s*.4)+' '+r1(-s*.5)+' L'+r1(0)+' '+r1(s*.5)+' L'+r1(s*.4)+' '+r1(-s*.5)+' L'+r1(s)+' '+r1(s*.2),'class':c+' linea'},g);
  else if(tipo==='cielo'){ el('circle',{r:r1(s*.7),'class':c},g); el('path',{d:'M'+r1(-s)+' '+r1(-s*.1)+' H'+r1(s)+' M'+r1(-s)+' '+r1(s*.3)+' H'+r1(s),'class':'ig-ci-velo'},g); }
  else { el('path',{d:'M0 '+r1(-s)+' C'+r1(s*.9)+' '+r1(-s*.6)+' '+r1(s*.9)+' '+r1(s*.6)+' 0 '+r1(s)+' C'+r1(-s*.9)+' '+r1(s*.6)+' '+r1(-s*.9)+' '+r1(-s*.6)+' 0 '+r1(-s),'class':c+' linea tratteggio'},g); }
}
/* Il mezzogiorno del 536 (24 novembre 2026, l'utente: «migliora anche la parte con il cielo oscurato»): lo stesso mezzogiorno su Roma, limpido e poi velato.
   Solo dalle frasi della pagina: Cassiodoro, Variae XII 25 (voce della tappa del 537: «Tutti vediamo ancora il sole come azzurrognolo; ci stupiamo che a mezzogiorno
   i corpi non facciano ombra […] per quasi un anno intero»); EVENTI velo536 (il sole velato per circa un anno, la luce che scalda poco) e assedio537 («Procopio paragona
   la sua luce a quella della luna»; Procopio, Guerre IV 14, nel commento). Nessuna causa disegnata: niente vulcani né cenere, le fonti descrivono il sole senza forza.
   Schema, detto in pagina: il profilo di Roma (solo edifici in piedi nel 536: il Pantheon con le tegole di bronzo, tolte solo nel 663; la colonna di Traiano, senza la statua,
   di cui la pagina non dice; il Colosseo; case), le figure, il posto del sole, il «prima» (un mezzogiorno qualunque). Cassiodoro scrive dell'Italia, non solo di Roma.
   b=[x,y,w,h]; restituisce {alti:[[xa,xb,cima]], sole:[x,y,r], metti(v,fantasmi,braccio)}: v da 0 (limpido) a 1 (velato) */
function persona(p,x,y,s,c,tipo){ var g=el('g',{transform:'translate('+r1(x)+','+r1(y)+') scale('+(Math.round(s*1000)/1000)+')'},p), br=null;
  el('path',{d:'M-2.2 0 L-1.6 -10 M2.2 0 L1.4 -10','class':'ig-c5-gambe'},g);
  el('path',{d:'M-5.6 -8.5 L-3.9 -22.5 Q0 -25 3.9 -22.5 L5.6 -8.5 Q0 -7.4 -5.6 -8.5 Z',fill:c},g);
  el('path',{d:'M-3.6 -21.5 L-5.4 -12.5','class':'ig-c5-braccio'},g);
  if(tipo==='indica') br=el('path',{d:'M3.6 -21.5 L5.4 -12.5','class':'ig-c5-braccio'},g);      // il braccio che si alza verso il sole
  else if(tipo==='anfora'){ el('path',{d:'M3.6 -21.5 L4.6 -27 L3.2 -32','class':'ig-c5-braccio'},g); el('path',{d:'M-1.2 -31.2 Q-4.4 -33.6 -2.6 -36.8 L-1 -37.6 L-1 -39.2 L1 -39.2 L1 -37.6 L2.6 -36.8 Q4.4 -33.6 1.2 -31.2 Z','class':'ig-c5-anfora'},g); }      // la brocca sulla testa, tenuta con una mano
  else if(tipo==='bastone'){ el('path',{d:'M3.6 -21.5 L7 -15','class':'ig-c5-braccio'},g); el('path',{d:'M7.6 0 L7 -29','class':'ig-c5-bastone'},g); }
  else el('path',{d:'M3.6 -21.5 L5.4 -12.5','class':'ig-c5-braccio'},g);
  el('circle',{cx:0,cy:-27.6,r:3.4,'class':'ig-c5-testa'},g); return br; }
function scena536(p,defs,b,id){
  /* nei riquadri alti e stretti (telefono coricato, colonna del PC) la scena non rimpicciolisce: si allarga oltre i bordi e se ne vede il centro (Wv); il sole scende a metà cielo */
  var x0=b[0], y0=b[1], w=b[2], hh=b[3], alto=hh>w*.9, u=Math.min(Math.max(w/330,hh/(alto?270:330)),hh/190), Wv=Math.max(w,330*u), oz=y0+hh-Math.max(hh*.24,52*u), g=el('g',{'class':'ig-c5'},p), alti=[], sil='', omb='', props=[], i, j;
  function X(f){ return x0+w/2+(f-.5)*Wv; } function U(v){ return r1(v*u); }
  function ret(xa,ya,ww,hg,c,pp){ return el('rect',{x:r1(xa),y:r1(ya),width:r1(ww),height:r1(hg),'class':c},pp||gC); }
  function blocco(xa,xb,cima){ alti.push([xa,xb,cima]); omb+='M'+r1(xa)+' '+r1(oz)+'H'+r1(xb)+'L'+r1(xb-7*u)+' '+r1(oz+5*u)+'H'+r1(xa-7*u)+'Z'; }      // l'ombra portata, corta: è mezzogiorno
  function rsil(xa,ya,ww,hg){ sil+='M'+r1(xa)+' '+r1(ya)+'h'+r1(ww)+'v'+r1(hg)+'h'+r1(-ww)+'Z'; }
  grad(defs,'ig-c5-cl'+id,[[0,'#3D7DB4'],[.55,'#8FBFDC'],[1,'#F2E4BF']]); grad(defs,'ig-c5-ve'+id,[[0,'#8D979B'],[.55,'#B2B8B5'],[1,'#CBC5B4']]);
  grad(defs,'ig-c5-te'+id,[[0,'#D8BD86'],[1,'#C3A169']]); grad(defs,'ig-c5-hz'+id,[[0,'#CDD1CD',0],[.5,'#CDD1CD',.5],[1,'#CDD1CD',0]]);
  grad(defs,'ig-c5-gl'+id,[[0,'#FFF8DD',1],[.28,'#FFF0B8',.7],[1,'#FFE9A6',0]],{cx:.5,cy:.5,r:.5});
  grad(defs,'ig-c5-co'+id,[[0,'#B08A55'],[.38,'#EAD3A4'],[.72,'#E6CD9C'],[1,'#AC8650']],{x1:0,y1:0,x2:1,y2:0});
  grad(defs,'ig-c5-br'+id,[[0,'#8C7244'],[.45,'#D9BE7E'],[1,'#9C8150']],{x1:0,y1:0,x2:1,y2:0});
  /* il cielo, limpido e velato */
  el('rect',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(hh),fill:'url(#ig-c5-cl'+id+')'},g);
  var cieloV=el('rect',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(hh),fill:'url(#ig-c5-ve'+id+')',opacity:0},g);
  /* il sole pieno di mezzogiorno, alto */
  var sx=x0+w*.78, sy=alto?y0+(oz-y0)*.52:y0+Math.max(40*u,hh*.13), sr=clamp(12*u,8,30), soleL=el('g',null,g), dr='';
  alti.push([sx-sr*2.6,sx+sr*2.6,sy-sr*2.6]);      // il sole con i raggi: il biglietto delle parole non ci scende sopra
  el('circle',{cx:r1(sx),cy:r1(sy),r:r1(sr*4.2),fill:'url(#ig-c5-gl'+id+')'},soleL);
  for(i=0;i<16;i++){ var a=i*Math.PI/8+.1, ra=sr*1.45, rb=sr*(i%2?1.95:2.45); dr+='M'+r1(sx+Math.cos(a)*ra)+' '+r1(sy+Math.sin(a)*ra)+'L'+r1(sx+Math.cos(a)*rb)+' '+r1(sy+Math.sin(a)*rb); }
  el('path',{d:dr,'class':'ig-c5-raggi','stroke-width':r1(Math.max(1.1,1.5*u))},soleL); el('circle',{cx:r1(sx),cy:r1(sy),r:r1(sr),'class':'ig-c5-sole'},soleL);
  /* i tetti lontani e il suolo */
  var R=caso(5361), d='M'+r1(x0)+' '+r1(oz); for(var xx=x0;xx<x0+w;xx+=14*u){ var hz=(8+R()*12)*u; d+='V'+r1(oz-hz)+'L'+r1(xx+7*u)+' '+r1(oz-hz-3*u)+'L'+r1(Math.min(x0+w,xx+14*u))+' '+r1(oz-hz); } d+='V'+r1(oz)+'Z';
  el('path',{d:d,'class':'ig-c5-lontano'},g); el('rect',{x:r1(x0),y:r1(oz),width:r1(w),height:r1(y0+hh-oz),fill:'url(#ig-c5-te'+id+')'},g);
  var gC=el('g',null,g), cx, k;
  /* le case basse */
  [[-.02,.075,20],[.31,.37,16],[.37,.45,22],[.6,.67,19],[.925,1.02,21]].forEach(function(c){ var xa=X(c[0]), xb=X(c[1]), cima=oz-c[2]*u; ret(xa,cima,xb-xa,oz-cima,'ig-c5-muro');
    el('path',{d:'M'+r1(xa-1.5*u)+' '+r1(cima)+'L'+r1((xa+xb)/2)+' '+r1(cima-5*u)+'L'+r1(xb+1.5*u)+' '+r1(cima)+'Z','class':'ig-c5-tetto'},gC);
    for(var wx=xa+4*u;wx<xb-5*u;wx+=7*u) ret(wx,cima+5*u,2.6*u,3.6*u,'ig-c5-buio');
    props.push(ret(xa,cima,(xb-xa)*.28,oz-cima,'ig-c5-propria')); rsil(xa,cima,xb-xa,oz-cima); blocco(xa,xb,cima-5*u); });
  /* il Pantheon: il tamburo, la cupola di tegole di bronzo, il portico con otto colonne e il timpano */
  cx=X(.19); ret(cx-30*u,oz-26*u,60*u,26*u,'ig-c5-muro'); el('path',{d:'M'+r1(cx-28*u)+' '+r1(oz-26*u)+'A'+U(28)+' '+U(20)+' 0 0 1 '+r1(cx+28*u)+' '+r1(oz-26*u)+'Z',fill:'url(#ig-c5-br'+id+')'},gC);
  ret(cx-29*u,oz-27.4*u,58*u,1.6*u,'ig-c5-cornice'); props.push(ret(cx-30*u,oz-26*u,16*u,26*u,'ig-c5-propria'));
  ret(cx-21*u,oz-20*u,42*u,20*u,'ig-c5-buio'); for(j=0;j<8;j++) ret(cx-20.5*u+j*5.6*u,oz-20*u,2.6*u,20*u,'ig-c5-colonna');
  ret(cx-23*u,oz-23.5*u,46*u,3.5*u,'ig-c5-muro'); el('path',{d:'M'+r1(cx-23.5*u)+' '+r1(oz-23.5*u)+'L'+r1(cx)+' '+r1(oz-31*u)+'L'+r1(cx+23.5*u)+' '+r1(oz-23.5*u)+'Z','class':'ig-c5-muro'},gC);
  rsil(cx-30*u,oz-26*u,60*u,26*u); sil+='M'+r1(cx-28*u)+' '+r1(oz-26*u)+'A'+U(28)+' '+U(20)+' 0 0 1 '+r1(cx+28*u)+' '+r1(oz-26*u)+'Z'; blocco(cx-30*u,cx+30*u,oz-46*u);
  /* la colonna di Traiano, senza statua */
  cx=X(.54); ret(cx-6*u,oz-9*u,12*u,9*u,'ig-c5-muro'); ret(cx-2.9*u,oz-62*u,5.8*u,53*u,'ig-c5-colonna');
  var sp=''; for(var yy=oz-12*u;yy>oz-60*u;yy-=5*u) sp+='M'+r1(cx-2.9*u)+' '+r1(yy)+'L'+r1(cx+2.9*u)+' '+r1(yy-2.6*u); el('path',{d:sp,'class':'ig-c5-spirale','stroke-width':r1(Math.max(.6,.8*u))},gC);
  ret(cx-4.4*u,oz-64.5*u,8.8*u,2.5*u,'ig-c5-muro'); ret(cx-2*u,oz-68*u,4*u,3.5*u,'ig-c5-muro'); props.push(ret(cx-2.9*u,oz-62*u,2.2*u,53*u,'ig-c5-propria'));
  rsil(cx-6*u,oz-9*u,12*u,9*u); rsil(cx-2.9*u,oz-62*u,5.8*u,53*u); rsil(cx-4.4*u,oz-68*u,8.8*u,6*u); blocco(cx-6*u,cx+6*u,oz-68*u);
  /* il Colosseo: tre ordini di arcate e l'attico, visti in curva */
  cx=X(.785); var hw=56*u, buchi='', fin='', cor='';
  el('rect',{x:r1(cx-hw),y:r1(oz-48*u),width:r1(2*hw),height:U(48),fill:'url(#ig-c5-co'+id+')'},gC);
  for(k=0;k<3;k++){ var yb=oz-k*12*u-1.2*u, ah=8.6*u; for(j=0;j<13;j++){ var th=-1.3+j*2.6/12, ax=cx+hw*.96*Math.sin(th), aw=6.2*u*Math.cos(th);
      buchi+='M'+r1(ax-aw/2)+' '+r1(yb)+'V'+r1(yb-ah+aw/2)+'A'+r1(aw/2)+' '+r1(aw/2)+' 0 0 1 '+r1(ax+aw/2)+' '+r1(yb-ah+aw/2)+'V'+r1(yb)+'Z';
      if(k===0&&j%2) fin+='M'+r1(ax-aw*.18)+' '+r1(oz-43*u)+'h'+r1(aw*.36)+'v'+U(3.4)+'h'+r1(-aw*.36)+'Z'; } }
  el('path',{d:buchi+fin,'class':'ig-c5-buio'},gC);
  [12,24,36,47.4].forEach(function(q){ cor+='M'+r1(cx-hw)+' '+r1(oz-q*u)+'H'+r1(cx+hw); }); el('path',{d:cor,'class':'ig-c5-cornici','stroke-width':r1(Math.max(.7,u))},gC);
  rsil(cx-hw,oz-48*u,2*hw,48*u); blocco(cx-hw,cx+hw,oz-48*u);
  /* le ombre portate e le figure: tre persone e un bambino; dove c'era l'ombra, alla fine, un tratteggio */
  var fy=Math.min(y0+hh-7*u,oz+40*u), gente=(alto?[.4,.52,.58,.76]:[.1,.45,.5,.7]).map(function(f,j){ return [alto?.5+(f-.5)*w/Wv:f,['#8C3B2A','#4F6475','#B58A3C','#6E5A7A'][j],['anfora','indica','','bastone'][j],j===2?.72:1]; }), fant='', br=null;
  gente.forEach(function(q){ var fx=X(q[0]), s=u*q[3], e='M'+r1(fx-4*s-7.5*s)+' '+r1(fy+.6*s)+'a'+r1(7.5*s)+' '+r1(1.9*s)+' 0 1 0 '+r1(15*s)+' 0a'+r1(7.5*s)+' '+r1(1.9*s)+' 0 1 0 '+r1(-15*s)+' 0Z'; omb+=e; fant+=e; });
  var ombre=el('path',{d:omb,'class':'ig-c5-ombra'},g), gF=el('g',null,g);
  gente.forEach(function(q){ var b2=persona(gF,X(q[0]),fy,u*q[3],q[1],q[2]); if(b2) br=b2; });
  var fantG=el('path',{d:fant,'class':'ig-c5-fant',opacity:0,'stroke-width':r1(Math.max(.9,1.2*u))},g);
  /* il velo: i colori si appiattiscono e si raffreddano, il sole si fa pallido e azzurrognolo, le fasce di foschia scendono dall'alto */
  var piatto=el('path',{d:sil,'class':'ig-c5-piatto',opacity:0},g), foschia=el('rect',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(hh),'class':'ig-c5-foschia',opacity:0},g);
  var soleV=el('g',{opacity:0},g); el('circle',{cx:r1(sx),cy:r1(sy),r:r1(sr*1.9),'class':'ig-c5-alonev'},soleV); el('circle',{cx:r1(sx),cy:r1(sy),r:r1(sr),'class':'ig-c5-solev','stroke-width':r1(Math.max(.8,1.2*u))},soleV);
  var veli=el('g',{opacity:0},g), cie=oz-y0; [[-.05,.4],[.22,.42],[.52,.5]].forEach(function(f){ el('rect',{x:r1(x0),y:r1(y0+cie*f[0]),width:r1(w),height:r1(cie*f[1]),fill:'url(#ig-c5-hz'+id+')'},veli); });
  function o(e,v){ fissa(e,'opacity',String(Math.round(v*100)/100)); }
  return {alti:alti, sole:[sx,sy,sr], alto:alto, u:u, gente:gente.map(function(q){ return X(q[0]); }), metti:function(v,fa,al){ o(cieloV,v); o(soleL,1-v); o(soleV,v); o(veli,v); fissa(veli,'transform','translate(0,'+r1(-(1-v)*cie*.45)+')');
    o(ombre,1-v); props.forEach(function(e){ o(e,1-v*.85); }); o(piatto,.5*v); o(foschia,.3*v); o(fantG,fa||0); if(br) fissa(br,'transform','rotate('+r1(-150*(al||0))+' 3.6 -21.5)'); }};
}

/* ======================================================================
   20. Dove finirono i Romani (408-552)
   Aggiunta il 16 dicembre 2026 (consegna src/prove/consegne/consegna-popolazione-2-infografica.md) nell'intermezzo del 590 «La città», accanto a «Roma si svuota», che resta.
   Fonte unica: il fascicolo src/testi/dossier/popolazione-dove-finita.md (tabelle 3, 4 e 5, decisione al 10 bis, Dey 2024 al 10 ter). Un fatto, una freccia:
   - 408-414: profughi del sacco a Cartagine (Agostino, La città di Dio I 32); a Betlemme «every day», e «the shores of the whole East, of Egypt, of Africa» piene dei loro servi
     (Girolamo, prefazioni ai libri III e VII del Commento a Ezechiele, nella traduzione inglese; lettera 130, 4 e 7). Nessun numero.
   - 455: «multaque milia captivorum … Cartaginem abducta sunt» (Prospero 1375, già nel commento di js/dati.js); Vittore di Vita I 24-27: il vescovo Deogratias li ospita in due basiliche.
   - 537: Procopio V 25, 2-10: donne, bambini e servi a Napoli; poi «the great majority» in Campania, in Sicilia e altrove; chi in barca, chi a piedi sulla via Appia. Nessun numero.
   - 545-546: Procopio VII 17, 23-25: chi paga i comandanti esce; i più muoiono appena in cammino, per acqua o per terra; molti presi per strada. Nessuna meta.
   - 546-547: Procopio VII 22, 19 e VII 23, 18: tutti gli altri, con mogli e figli, in Campania; i senatori tenuti con sé, poi lasciati in Campania sotto guardia.
   - 547: Procopio VII 24, 7: i Romani dei dintorni si raccolgono in città, con i viveri portati da Belisario in barca sul Tevere. Il primo ritorno raccontato.
   - 552: Procopio VIII 34, 5-6: i senatori stavano nelle città della Campania; i Goti cercano in tutto il paese e uccidono i patrizi. Dey 2024, p. 509 (studioso di oggi, non una fonte
     antica): molti senatori fuggiti a Costantinopoli, spesso senza tornare (il capitolo di Oppedisano a cui rimanda non è letto).
   - quadro finale: morti per fame e assedi nel 408-410 (Zosimo V 39-40), nel 538 (Procopio VI 3) e nel 546 (Procopio VII 17); pesti del 590 (Gregorio di Tours X 1) e del 680
     (Paolo Diacono VI 5); delle nascite mancate nessuna fonte letta parla (il modello della «tomba urbana» non è letto: non si scrive); la campagna vicina: Volpe 2014 e Tiber Valley
     Project 2020 (sezione 6 del fascicolo).
   Schemi, detti nelle avvertenze: la strada di ogni freccia (per mare o per terra, scelta da noi), il punto dei morti per strada, quello dei dintorni del 547 e il punto in Campania.
   Nessuna quantità: tutte le frecce hanno lo stesso spessore. Betlemme non è fra i luoghi della carta: proiettata qui con la proiezione di src/mappa/genera.mjs (35,20 E; 31,71 N). */
var PARTITI={ titolo:"Dove finirono i Romani", sotto:"Fughe, deportazioni e ritorni raccontati dalle fonti, 408-552",
  fasi:[["408-414","Dopo gli assedi di Alarico e il saccheggio del 410, molti lasciano Roma. Agostino racconta di profughi a Cartagine che vanno ogni giorno a teatro; Girolamo ne accoglie a Betlemme e scrive che le coste dell'Egitto e dell'Africa sono piene dei loro servi."],
    ["455","Dopo il sacco del 455 i Vandali portano a Cartagine «molte migliaia» di prigionieri, scelti per età o per mestiere, scrive Prospero. Lì, racconta Vittore di Vita, il vescovo li ospita in due basiliche."],
    ["537","Durante l'assedio dei Goti, Belisario fa partire donne, bambini e servi per Napoli. Poi, racconta Procopio, molti altri lasciano Roma per la Campania, la Sicilia o altre destinazioni, per mare o lungo la via Appia."],
    ["545-546","Durante l'assedio di Totila, chi può permetterselo paga i comandanti per uscire dalla città. Ma molti, sfiniti dalla fame, muoiono poco dopo la partenza o vengono catturati dai nemici, scrive Procopio."],
    ["546-547","Dopo aver conquistato Roma, Totila manda in Campania tutti gli abitanti, con mogli e figli, e trattiene i senatori come prigionieri. Secondo Procopio la città resta deserta."],
    ["547","In primavera Belisario rientra a Roma e fa arrivare viveri in barca lungo il Tevere. Secondo Procopio, i Romani che si erano rifugiati nei dintorni tornano in città. È il primo ritorno documentato dalle testimonianze qui citate."],
    ["552","Dopo la sconfitta di Totila, i Goti uccidono i patrizi, membri dell'aristocrazia romana, che trovano in Campania, scrive Procopio. Molti senatori erano già fuggiti a Costantinopoli e spesso non tornarono, secondo lo storico di oggi H. Dey."],
    ["Tre cause del calo","Chi partì, chi morì, chi non nacque. Le fonti raccontano le partenze e le morti, ma non ne precisano il numero; quelle consultate non parlano del calo delle nascite. Anche le campagne intorno a Roma si spopolavano."]],
  fonte:"Fonti lette: Agostino, La città di Dio I 32; Girolamo, prefazioni ai libri III e VII del Commento a Ezechiele e lettera 130 (in traduzione inglese); Prospero d'Aquitania, Cronaca 1375; Vittore di Vita, Storia della persecuzione I 24-27; Procopio, Guerre V 25, VII 17, 22, 23, 24 e VIII 34 (traduzione di Dewing). Per le morti: Zosimo V 39-40, Procopio VI 3 e VII 17, Gregorio di Tours X 1, Paolo Diacono VI 5. La fuga dei senatori a Costantinopoli è riportata da uno storico di oggi, H. Dey (2024, p. 509), non da una fonte antica. Campagna: Volpe (2014) e Tiber Valley Project (2020). Le fonti indicano i luoghi di partenza e di arrivo, non i tragitti. I percorsi delle frecce e i punti che rappresentano le regioni, i morti lungo il cammino e i dintorni di Roma sono schematici. Le frecce hanno tutte lo stesso spessore: nessuna fonte dice quanti partirono." };
function gbScheda(g,defs,x,y,w,h,k,t,img,tratt,tel,id){ if(w/Math.max(1,h-44)>3.1) return gbSchedaLato(g,defs,x,y,w,h,k,t,img,tel,id,tratt);      // striscia lunga e bassa: l'immagine intera di fianco al testo, senza teste tagliate
  var fs=tel?12.5:W_PC(w), lh=Math.round(fs*1.2), AR=1200/450;
  var cp=el('clipPath',{id:'ig-sc'+id},defs); el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:10},cp);
  var rr=el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:10,'class':'ig-bb-card-r'},g); if(tratt){ rr.style.strokeDasharray='6 5'; rr.style.stroke='#8C7A55'; rr.style.strokeWidth=1.6; }
  var gt=el('g',null,g), tk=tx(gt,x+10,0,'ig-bb-card-k',k.toUpperCase()), tt=el('text',{x:r1(x+10),y:r1(lh),'class':'ig-bb-card-t'},gt); tt.style.fontSize=fs+'px'; var nL=avvolgi(tt,t,w-20,lh), th=lh*(nL+1)+10, ih=Math.max(30,h-th), iw=w;
  var im=el('image',{x:r1(x),y:r1(y),width:r1(iw),height:r1(ih),preserveAspectRatio:'xMidYMax slice','clip-path':'url(#ig-sc'+id+')'},g); href(im,'img/infografiche/patti/'+img+'.webp'); if(tratt) im.style.opacity=.6;
  gt.setAttribute('transform','translate(0,'+r1(y+ih+lh*.9)+')'); }
function W_PC(w){ return w>600?15:w>420?14.5:13; }
function disegnaPartiti(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.terra||!G.citta) return;
  var oriz=W/H>=1.15, lat=oriz&&H<500, grande=W>=700&&H>=520, pieno=oriz&&grande, tel=W<500, pad=pieno?0:tel?6:10, defs=el('defs',null,svg), fasi=PARTITI.fasi, i;
  var T=[1300,9800,16000,23000,28800,34600,40000,48000], tFin=T[7]+11000;
  var R=[473.2,351.3], OST=[469.5,354.7], BET=[887,517.1], CAMP=[507.3,369], COST=[737.7,346];
  var CF={prof:'#E08A00',depo:'#7A1F2B',asse:'#1F8A70',fuga:'#1F5FBF',tot:'#7B3FBF',rit:'#0E8FA8',sen:'#D6336C'};
  /* i fatti: m la fase; a e b inizio e fine del tratto (ms dopo T[m]); I anche sulla carta dell'Italia; mare: barche; chi: il cartellino; arr: la città d'arrivo [chiave, nome, punto] */
  var FATTI=[
    {m:0,a:500,b:2700,c:'prof',mare:1,chi:'profughi, 408-414',pts:[OST,[462,380],[457,410],[447,440],[435.5,458.4]],arr:['cartagine','Cartagine']},
    {m:0,a:2900,b:5200,c:'prof',mare:1,chi:'i loro servi',pts:[OST,[455,386],[452,430],[480,470],[552,478],[605,482],[692,505],[760,532],[800,550]],arr:['egitto','Egitto',[800,550]]},
    {m:0,a:5400,b:7700,c:'prof',mare:1,chi:'profughi',pts:[OST,[456,386],[455,430],[480,470],[560,482],[612,472],[655,470],[690,468],[717,467],[770,482],[830,507],[864,521],BET],arr:['betlemme','Betlemme',BET]},
    {m:1,a:500,b:2800,c:'depo',mare:1,chi:'prigionieri, 455',pts:[OST,[478,385],[474,420],[458,446],[435.5,458.4]],arr:['cartagine','Cartagine']},
    {m:2,a:400,b:2200,c:'asse',I:1,chi:tel?'donne e servi, 537':'donne, bambini e servi, 537',pts:[R,OST,[472,362],[480,368],[490,371],[501.7,373.4]],arr:['napoli','Napoli']},
    {m:2,a:2400,b:4400,c:'asse',I:1,mare:1,chi:'poi la Sicilia',pts:[OST,[462,376],[470,402],[486,424],[496.5,434]],arr:['sicilia','Sicilia',[496.5,434]]},
    {m:3,a:500,b:2000,c:'fuga',I:1,chi:'',pts:[R,[481,349.6],[488,347.6]],morte:[488,347.6],nota:'morti per strada'},
    {m:4,a:500,b:2500,c:'tot',I:1,chi:'abitanti, 546-547',pts:[R,[484,353],[494,358],[502,363.5],CAMP],arr:['campania','Campania',CAMP]},
    {m:5,a:500,b:2300,c:'rit',I:1,schema:1,ritorno:1,chi:'ritorno, 547',pts:[[468,326],[470,336],[472.6,347]],nota:'dai dintorni'},
    {m:6,a:3300,b:6200,c:'sen',chi:'senatori, 552',pts:[R,[480,338],[489,320],[515,324],[550,340],[584.9,359.6],[607,362.4],[627.7,366.8],[642.4,368.6],[662.9,358.1],[700,352],[721.7,349.6],COST],arr:['costantinopoli','Costantinopoli',COST]}];
  var CROCI=[{m:6,a:500,p:[513,362],nota:'patrizi uccisi, 552'}];
  /* città nominate in più, senza nastro: nella carta dell'Italia del 552 la Campania, dove Procopio mette i patrizi uccisi */
  var EXTRA=[{m:6,I:1,c:['campania','Campania',CAMP]}];
  var STATI=['CARTAGINE, EGITTO, BETLEMME','CARTAGINE: PRIGIONIERI','NAPOLI, CAMPANIA, SICILIA','FUGA DALL\'ASSEDIO','IN CAMPANIA','IL RITORNO','CAMPANIA E COSTANTINOPOLI'];
  var DOVE=['Da Roma a Cartagine, in Egitto e a Betlemme','Da Roma a Cartagine','Da Roma a Napoli e in Sicilia','Sulla strada fuori dalle mura','Da Roma in Campania','Dai dintorni verso Roma','In Campania e a Costantinopoli'];
  var NO='la fonte non lo dice', KR=[[['quanti',NO],['fonti','Agostino; Girolamo']],[['quanti','«molte migliaia»'],['fonti','Prospero; Vittore di Vita']],[['quanti',NO],['fonte','Procopio']],
    [['meta','la fonte non la dice'],['quanti',NO],['fonte','Procopio']],[['quanti',NO],['fonte','Procopio']],[['quanti',NO],['fonte','Procopio']],[['quanti',NO],['fonti','Procopio; per Costantinopoli H. Dey, studioso di oggi']]];
  var ANNO_V=[410,455,537,546,546,546,552], ANNI_MAPPA=[410,455,537,546,552];
  /* chi governa, scritto sulla sua terra: [nome (| va a capo), x, y della carta, stato]; a mano, per vista (L larga, I Italia) e per anno della carta; i colori sono quelli degli stati della carta, scuriti per il testo */
  var OCC="IMPERO|D'OCCIDENTE", ORI="IMPERO|D'ORIENTE";
  var OX=tel?[598,262]:[545,272];
  var POT={L:{410:[[OCC,OX[0],OX[1],'roma'],[ORI,790,386,'oriente']],
      455:[[OCC,OX[0],OX[1],'roma'],['REGNO DEI|VANDALI',392,500,'regno:vandali'],[ORI,790,386,'oriente']],
      552:[[ORI,790,386,'oriente'],['FRANCHI',432,265,'regno:franchi']]},
    I:{537:[['REGNO|DEI GOTI',456,325,'regno:italia'],[ORI,540,376,'oriente']],
      546:[['ITALIA|CONTESA',508,324,'conteso'],[ORI,540,376,'oriente']],
      552:[[ORI,540,376,'oriente']]}};
  function colTesto(s){ var c=COLORE_STATO[s]||'#666', r=parseInt(c.slice(1,3),16), g=parseInt(c.slice(3,5),16), b=parseInt(c.slice(5,7),16), k=.5, h=function(v){ v=Math.round(v*k); return (v<16?'0':'')+v.toString(16); }; return '#'+h(r)+h(g)+h(b); }
  function tinta(s){ if(!s) return null; if(s.indexOf('regno:')===0) return GB_REGNI[s.slice(6)]||null; return GB_STATO[s]||null; }
  /* impaginazione: la carta in alto (a tutto palco sul computer), sotto una fascia col titolo del passo, i luoghi e le fonti */
  var sh=lat?0:grande?122:tel?100:96, mb=lat?[pad,pad,W-2*pad,H-2*pad]:pieno?[0,0,W,H-sh+10]:[pad,pad,W-2*pad,H-sh-2*pad-6], sb=lat?null:pieno?[0,mb[1]+mb[3]-10,W,sh]:[pad,mb[1]+mb[3]+8,W-2*pad,sh];
  function vista(c,w,h){ var r=mb[2]/mb[3]; if(w/h<r) w=h*r; else h=w/r; var v=[c[0]-w/2,c[1]-h/2,w,h]; if(v[1]+v[3]>G.h) v[1]=Math.max(0,G.h-v[3]); if(v[1]<0) v[1]=0; return v; }
  var VL=vista([grande?640:tel?660:650,grande?428:440],grande?580:tel?490:540,grande?390:tel?490:360), VI=vista([490,381],tel?90:grande?136:110,tel?126:grande?134:114);
  var vistaI=[VL,VI], viste=[];
  var AF=tel?58:grande?96:lat?60:77, NV=tel?56:grande?85:lat?55:69, wN=tel?5.5:grande?7:lat?5:6;      // statuine un terzo più grandi (altezza), barche
  function vistaDi(id,V,ita){
    var g=el('g',{'class':'ig-atto'},svg), F=gbCarta(g,defs,'ig-pv-c'+id,V,mb), MP=F.M, so=F.sopra, v={g:g,F:F,ita:ita,anno:-1,nastri:[],segni:[],stato:[],pass:[]};
    F.carta.classList.add('ig-bn-carta');
    var af=ita?AF*1.1:AF, wn=ita?wN*1.5:wN, dist=8+wn*1.3;
    v.gPo=el('g',null,so); v.gNa=el('g',null,so); v.gPu=el('g',null,so); v.gGe=el('g',null,so); v.gSe=el('g',null,so); v.gNm=el('g',null,so); v.gCa=el('g',null,so);
    /* i nastri e la gente */
    FATTI.forEach(function(f){ if(ita&&!f.I) return; var pts=f.pts.map(MP), n=gbNastro(v.gNa,pts,{c:CF[f.c],w:wn,schema:!!f.schema}); n.f0=f; n.fmax=1;
      n.fmax=Math.max(.5,1-(f.arr?dist/n.L:0));
      n.punta=el('path',{d:'M'+(wn*1.3)+' 0 L'+(-wn*.9)+' '+(-wn*1.15)+' L'+(-wn*.4)+' 0 L'+(-wn*.9)+' '+(wn*1.15)+' Z','class':'ig-pv-punta'},v.gPu); n.punta.style.fill=CF[f.c];
      n.gente=[]; n.nave=[]; n.alto=0; if(!f.morte&&!f.schema){ if(f.mare){ n.alto=(ita?NV*1.1:NV); for(var q=0;q<(tel?1:2);q++) n.nave.push(gbNave(v.gGe,n.alto)); } else { n.alto=af; for(var q=0;q<(tel?1:2);q++){ var fg=gbTogati(v.gGe,af*1.05); fg._t=q; n.gente.push(fg); } } }
      n.gap=f.mare?n.alto*.95:af*1.7; v.nastri.push(n); });
    /* gli ostacoli di ogni passo: la targa dell'anno, i nomi dei poteri, le città e Roma, poi i nastri e la zona delle statuine; ogni nome sceglie il suo posto dal lato opposto all'arrivo */
    var ypw=tel?112:grande?150:128, yph=tel?36:grande?54:44, targa=[mb[0]+8-4,mb[1]+8-4,mb[0]+8+ypw+4,mb[1]+8+yph+4];
    var annoKey=function(m){ return gbAnnoTappa(ANNO_V[m],ANNI_MAPPA); };
    function box(c,w,h){ return [c[0]-w/2,c[1]-h/2,c[0]+w/2,c[1]+h/2]; }
    function urta(a,b,p){ p=p||0; return a[0]<b[2]+p&&b[0]<a[2]+p&&a[1]<b[3]+p&&b[1]<a[3]+p; }
    function dentro(b){ return b[0]>=mb[0]+4&&b[2]<=mb[0]+mb[2]-4&&b[1]>=mb[1]+4&&b[3]<=mb[1]+mb[3]-4; }
    /* scegli: il posto più vicino a un angolo preferito (dir, in radianti: la direzione in cui il nome vorrebbe stare) che non tocchi niente; ostacoli a tre livelli (duri, nastri, statuine) */
    function scegli(q,w,h,dir,liv,raggi){ var best=null, ang=[], a, r, k;
      for(a=0;a<12;a++) ang.push(a*Math.PI/6);
      for(k=0;k<3&&!best;k++){ var cand=[];
        ang.forEach(function(an){ raggi.forEach(function(rr){ var c=[q[0]+Math.cos(an)*(w/2+rr),q[1]+Math.sin(an)*(h/2+rr)], b=box(c,w,h); if(!dentro(b)) return;
            var ok=liv.duri.every(function(o){ return !urta(b,o,2); })&&(k>=2||liv.nastri.every(function(o){ return !urta(b,o,1); }))&&(k>=1||liv.figure.every(function(o){ return !urta(b,o,0); }));
            if(!ok) return; var d=Math.abs(Math.atan2(Math.sin(an-dir),Math.cos(an-dir))); cand.push({c:c,b:b,s:d*7+rr*.35,k:k}); }); });
        cand.sort(function(x,y){ return x.s-y.s; }); if(cand.length) best=cand[0]; }
      return best; }
    function raggiDi(m){ return m||[6,12,20,30,42]; }
    function dirOpposta(n){ var e=puntoA(n.p,n.L*n.fmax), d=puntoA(n.p,Math.max(0,n.L*n.fmax-8)); return Math.atan2(d[1]-e[1],d[0]-e[0]); }      // dalla fine verso dietro: da questa parte non sta l'arrivo
    var potV={}; function potDi(a){ if(potV[a]) return potV[a]; var fs=tel?11.5:grande?16:lat?12.5:14; potV[a]=(POT[ita?'I':'L'][a]||[]).map(function(s){ var ln=s[0].split('|'), w=Math.max.apply(null,ln.map(function(x){ return x.length; }))*fs*.92+8, h=fs*1.2*ln.length+6, x=s[1], k=0, b;
        for(;k<30;k++){ b=box(MP([x,s[2]]),w,h); if(!urta(b,targa,3)&&dentro(b)) break; x+=5; } return [s[0],x,s[2],s[3],w,h]; }); return potV[a]; }
    var miei=[]; FATTI.forEach(function(f){ if(!(ita&&!f.I)) miei.push(f); });
    var pm=[]; for(var m=0;m<7;m++) (function(m){
      var P={m:m,g:el('g',null,v.gNm),nomi:[],cart:[],segni:[]}, duri=[], nastri=[], figure=[], cn=v.nastri.filter(function(n){ return n.f0.m===m; }), am=annoKey(m);
      duri.push(targa);
      potDi(am).forEach(function(s){ duri.push(box(MP([s[1],s[2]]),s[4],s[5])); });
      var cit=[['roma','Roma',R,'roma grande']]; cn.forEach(function(n){ var f=n.f0; if(f.arr&&!cit.some(function(c){ return c[0]===f.arr[0]; })) cit.push([f.arr[0],f.arr[1],f.arr[2]||null,'']); });
      EXTRA.forEach(function(e){ if(e.m===m&&(!e.I||ita)) cit.push([e.c[0],e.c[1],e.c[2],'']); });
      cit.forEach(function(c){ var q=c[2]?MP(c[2]):F.C(c[0]); if(!q) return; c.q=q; duri.push(box(q,16,16)); });
      CROCI.forEach(function(c){ if(ita&&c.m===m){ duri.push(box(MP(c.p),24,24)); } });
      FATTI.forEach(function(f){ if(f.m===m&&f.morte&&ita) duri.push(box(MP(f.morte),24,24)); });
      cn.forEach(function(n){ var L=n.L*n.fmax, s, hw=n.alto*.27, hu=n.f0.mare?n.alto*.5:n.alto; for(s=0;s<=L;s+=4){ var p=puntoA(n.p,s); nastri.push([p[0]-n.w/2-2,p[1]-n.w/2-2,p[0]+n.w/2+2,p[1]+n.w/2+2]); if(n.alto&&s>=10) figure.push([p[0]-hw,p[1]-hu-2,p[0]+hw,p[1]+6]); } });
      var liv={duri:duri,nastri:nastri,figure:figure};
      /* i nomi: la città d'arrivo dal lato opposto a dove arriva il nastro; Roma, dal lato opposto a dove parte */
      var dRoma=[0,0]; cn.forEach(function(n){ var a=puntoA(n.p,0), b=puntoA(n.p,Math.min(n.L,14)); dRoma[0]+=b[0]-a[0]; dRoma[1]+=b[1]-a[1]; });
      cit.forEach(function(c){ if(!c.q) return; var rom=c[0]==='roma', fs=tel?(rom?13:11.5):(rom?15.5:13), gl=el('g',{'class':'ig-v-luogo '+(c[3]||''),transform:'translate('+xy(c.q)+')'},P.g); el('circle',{r:rom?5.5:4,'class':'ig-v-punto'+(rom?' roma':'')},gl);
        var t=tx(gl,0,0,'ig-v-nome'+(rom?' roma':''),c[1],'middle'); t.style.fontSize=fs+'px'; var w=largo(t)+8, h=fs+6, dir=0;
        if(rom){ dir=(dRoma[0]||dRoma[1])?Math.atan2(-dRoma[1],-dRoma[0]):-Math.PI/2; } else { var n=cn.filter(function(n){ return n.f0.arr&&n.f0.arr[0]===c[0]; })[0]; dir=n?dirOpposta(n):-Math.PI/2; }
        var s2=scegli(c.q,w,h,dir,liv,raggiDi()); if(!s2){ s2={c:[c.q[0],c.q[1]-h/2-8],b:box([c.q[0],c.q[1]-h/2-8],w,h),k:9}; (window.__pvFall=window.__pvFall||[]).push([ita?'I':'L',m,c[1]]); }
        t.setAttribute('x',r1(s2.c[0]-c.q[0])); t.setAttribute('y',r1(s2.c[1]-c.q[1]+h/2-5)); liv.duri.push(s2.b); var it={g:gl,n:(cn.filter(function(n){ return n.f0.arr&&n.f0.arr[0]===c[0]; })[0]||null)}; P.nomi.push(it); });
      /* i cartellini accanto all'arrivo */
      cn.forEach(function(n){ var f=n.f0; if(!f.chi) return; var pend=puntoA(n.p,n.L*n.fmax), fs=tel?11:12, gc=el('g',{'class':'ig-pv-cart'},v.gCa), t=tx(gc,0,0,'ig-pv-cart-t',f.chi,'middle'); t.style.fontSize=fs+'px'; var w=largo(t)+16, h=tel?17:19;
        var s2=scegli(pend,w,h,dirOpposta(n),liv,raggiDi([10,18,28,40,56])); if(!s2){ s2={c:[pend[0],pend[1]-h-10],b:box([pend[0],pend[1]-h-10],w,h),k:9}; (window.__pvFall=window.__pvFall||[]).push([ita?'I':'L',m,f.chi]); }
        gc.setAttribute('transform','translate('+xy(s2.c)+')'); t.setAttribute('y',r1(h/2-5)); var rc=el('rect',{x:r1(-w/2),y:r1(-h/2),width:r1(w),height:r1(h),rx:h/2},gc); rc.style.fill=CF[f.c]; gc.insertBefore(rc,t); liv.duri.push(s2.b); P.cart.push({g:gc,n:n}); });
      /* le croci e le note */
      FATTI.forEach(function(f){ if(f.m!==m||(ita&&!f.I)) return;
        if(f.morte){ var q=MP(f.morte), gg=el('g',{'class':'ig-sg ig-pt-morte',transform:'translate('+xy(q)+')'},v.gSe); el('circle',{r:9,'class':'ig-pt-morte-c'},gg); el('path',{d:'M0 -5 V5 M-3.5 -1.6 H3.5','class':'ig-pt-croce'},gg);
          var nn=el('g',{'class':'ig-v-luogo nota'},v.gSe), t=tx(nn,0,0,'ig-v-nome',f.nota,'middle'); t.style.fontSize=(tel?11.5:12.5)+'px'; var w=largo(t)+8, h=18, s2=scegli(q,w,h,-Math.PI/2,liv,raggiDi([14,22,32])); if(!s2) s2={c:[q[0],q[1]-24],b:box([q[0],q[1]-24],w,h)}; nn.setAttribute('transform','translate('+xy(s2.c)+')'); t.setAttribute('y',r1(h/2-5)); liv.duri.push(s2.b); P.segni.push({g:gg,n:nn,m:m,morte:1}); }
        if(f.nota&&f.ritorno){ var q2=MP(f.pts[0]), nn2=el('g',{'class':'ig-v-luogo nota'},v.gSe), t2=tx(nn2,0,0,'ig-v-nome',f.nota,'middle'); t2.style.fontSize=(tel?11.5:12.5)+'px'; var w2=largo(t2)+8, h2=18, s3=scegli(q2,w2,h2,-Math.PI/2,liv,raggiDi([14,22,32])); if(!s3) s3={c:[q2[0],q2[1]-24],b:box([q2[0],q2[1]-24],w2,h2)}; nn2.setAttribute('transform','translate('+xy(s3.c)+')'); t2.setAttribute('y',r1(h2/2-5)); liv.duri.push(s3.b); P.segni.push({g:nn2,m:m}); } });
      if(ita) CROCI.forEach(function(c){ if(c.m!==m) return; var q=MP(c.p), gg=el('g',{'class':'ig-sg ig-pt-morte',transform:'translate('+xy(q)+')'},v.gSe); el('circle',{r:9,'class':'ig-pt-morte-c'},gg); el('path',{d:'M0 -5 V5 M-3.5 -1.6 H3.5','class':'ig-pt-croce'},gg);
        var nn=el('g',{'class':'ig-v-luogo nota'},v.gSe), t=tx(nn,0,0,'ig-v-nome',c.nota,'middle'); t.style.fontSize=(tel?11.5:12.5)+'px'; var w=largo(t)+8, h=18, s2=scegli(q,w,h,Math.PI/2,liv,raggiDi([14,22,32])); if(!s2) s2={c:[q[0],q[1]+24],b:box([q[0],q[1]+24],w,h)}; nn.setAttribute('transform','translate('+xy(s2.c)+')'); t.setAttribute('y',r1(h/2-5)); liv.duri.push(s2.b); P.segni.push({g:gg,n:nn,m:m,morte:1}); });
      v.pass.push(P); })(m);
    /* i nomi dei poteri, scritti sulla loro terra (uno per anno della carta) */
    var Fp=Object.assign({},F,{sopra:v.gPo}); [410,455,537,546,552].forEach(function(a){ potDi(a).forEach(function(s){ var fsP=tel?11.5:grande?16:lat?12.5:14; var t=poteri(Fp,[[s[0],s[1],s[2],colTesto(s[3])]],fsP)[0]; v.stato.push({t:t,a:a}); }); });
    tx(so,mb[0]+mb[2]-8,mb[1]+mb[3]-8,'ig-m-avverte su-carta vis','percorsi indicativi','end');
    v.yr=el('rect',{x:r1(mb[0]+8),y:r1(mb[1]+8),width:ypw,height:yph,rx:9,'class':'ig-bn-yp'},so); v.ypw=ypw; v.tY=tx(so,mb[0]+8+ypw/2,mb[1]+8+yph*.74,'ig-bn-y','','middle'); v.tY.style.fontSize=(tel?26:grande?38:30)+'px';
    return v; }
  var vL=vistaDi('L',VL,false), vI=vistaDi('I',VI,true); viste=[vL,vI];
  /* la fascia sotto la carta: il titolo del passo, dove, quanti e le fonti */
  var gS=el('g',{'class':'ig-pv-strip'},svg), tSt=null, gKq=null, tDo=null;
  if(sb){ el('rect',{x:r1(sb[0]),y:r1(sb[1]),width:r1(sb[2]),height:r1(sb[3]),rx:pieno?0:10,'class':'ig-pv-strip-r'+(pieno?' piena':'')},gS); tSt=el('text',{x:r1(sb[0]+16),y:r1(sb[1]+(pieno?34:28)),'class':'ig-pv-st'},gS); tDo=el('text',{x:r1(sb[0]+16),y:r1(sb[1]+(pieno?60:50)),'class':'ig-pv-do'},gS); gKq=el('g',null,gS); }
  function scriviStrip(ii){ if(!sb) return; var due=sb[2]>=560, cw=due?Math.round(sb[2]*.46):sb[2]-32, x0=sb[0]+16, fsT=tel?15:grande?19:16;
    tSt.textContent=''; tSt.style.fontSize=fsT+'px'; adatta(tSt,STATI[ii],(due?cw:sb[2]-32),{righe:1,min:12}); tSt.style.fontSize=fsT+'px';
    tDo.textContent=''; gKq.textContent='';
    if(due){ tDo.style.fontSize=(grande?15:14)+'px'; avvolgi(tDo,DOVE[ii],cw,18);
      var xr=sb[0]+cw+36, wr=sb[0]+sb[2]-16-xr, y=sb[1]+24;
      KR[ii].forEach(function(r){ var k=tx(gKq,xr,y,'ig-pv-kr-k',r[0].toUpperCase()); k.style.fontSize=(grande?12:11.5)+'px'; var t=el('text',{x:r1(xr+68),y:r1(y),'class':'ig-pv-kr'},gKq); t.style.fontSize=(grande?16:15)+'px'; var nL=avvolgi(t,r[1],wr-68,20); y+=nL*20+8; }); }
    else { tDo.style.display='none'; var y2=sb[1]+48, fs=tel?14:15, lh=fs+5;
      KR[ii].forEach(function(r){ var t=el('text',{x:r1(x0),y:r1(y2),'class':'ig-pv-kr'},gKq); t.style.fontSize=fs+'px'; var k=el('tspan',{'class':'ig-pv-kr-k'},t); k.textContent=r[0].toUpperCase()+'  '; var v2=el('tspan',null,t); v2.textContent=r[1]; if(largo(t)>sb[2]-32){ var f2=fs; while(largo(t)>sb[2]-32&&f2>10.5){ f2-=.5; t.style.fontSize=f2+'px'; } } y2+=lh; }); }
    if(due) tDo.style.display=''; }
  /* 552: i senatori che s'imbarcano, un riquadro sulla carta quando la vista si allarga fino a Costantinopoli */
  var mw=Math.min(mb[2]*(tel?.6:.44),mb[3]*.62*1.5), mh=mw/1.5, mbx=[mb[0]+10,mb[1]+mb[3]-mh-10,mw,mh], gM=el('g',{'class':'ig-atto ig-pt-molo'},svg), clM=el('clipPath',{id:'ig-pt-mc'},defs); el('rect',{x:r1(mbx[0]),y:r1(mbx[1]),width:r1(mw),height:r1(mh),rx:10},clM);
  var QM=quadroPl2(el('g',{'clip-path':'url(#ig-pt-mc)'},gM),'plastico/popoli/molo.webp',mbx,.5,.5,.1,1500,1000); el('rect',{x:r1(mbx[0]),y:r1(mbx[1]),width:r1(mw),height:r1(mh),rx:10,'class':'ig-m-cornice'},gM);
  var avM=tx(gM,mbx[0]+mw-8,mbx[1]+mh-8,'ig-m-avverte su-carta vis',tel?'schema':'scena ricostruita: schema','end'); avM.style.fill='#fff'; avM.style.paintOrder='stroke'; avM.style.stroke='rgba(40,30,20,.7)'; avM.style.strokeWidth='3px';
  /* il quadro finale: tre scene a tutto palco, una per causa: chi parte (senatori in toga, famiglia e servi), chi muore (il funerale), chi non nasce (la culla vuota) */
  var gF=el('g',{'class':'ig-atto ig-pt-fin'},svg), fb=[pad+2,pad,W-2*pad-4,H-2*pad], D3=3400;
  tx(gF,fb[0]+2,fb[1]+14,'ig-m-testata','TRE VIE PER SVUOTARE UNA CITTÀ');
  var ab=[fb[0],fb[1]+22,fb[2],fb[3]-22], vertF=ab[2]<ab[3]*1.05;
  var clF=el('clipPath',{id:'ig-pt-fc'},defs); el('rect',{x:r1(ab[0]),y:r1(ab[1]),width:r1(ab[2]),height:r1(ab[3]),rx:12},clF);
  var gs=el('g',{'clip-path':'url(#ig-pt-fc)'},gF), QF=['partiti','morti','nati'].map(function(n){ return quadroPl2(gs,'plastico/popoli/'+n+(vertF?'_v':'')+'.webp',ab,.5,vertF?.35:.45,.1,vertF?900:1500,vertF?1200:1000); });
  el('rect',{x:r1(ab[0]),y:r1(ab[1]),width:r1(ab[2]),height:r1(ab[3]),rx:12,'class':'ig-m-cornice'},gF);
  var avF=tx(gF,fb[0]+fb[2]-4,fb[1]+14,'ig-m-avverte su-carta vis',tel?'schema':'scena ricostruita: schema','end'); avF.style.fill='#6A5A48'; avF.style.fontSize='11px';
  var VIE=[['partiti','Le fonti ne parlano, ma non li contano. Le partenze di questa carta, dal 408 al 552.','prof'],['morti','Le fonti ne parlano, ma non li contano. Fame e assedi nel 408-410, nel 538 e nel 546; pestilenze nel 590 e nel 680.','fuga'],['nati meno','Le fonti che abbiamo letto non ne parlano. La culla vuota è uno schema: non c\'è una fonte.','senza']];
  var rows=[], cw=Math.min(ab[2]-20,tel?ab[2]-20:560), fsC=tel?13:14.5, lhC=Math.round(fsC*1.3);
  VIE.forEach(function(vv,q){ var senza=vv[2]==='senza', go=el('g',null,gF), g=el('g',{'class':'ig-pt-cas'+(senza?' senza':'')},go), tk=tx(g,0,0,'ig-pt-cas-k',vv[0].toUpperCase()), tt=el('text',{x:0,y:0,'class':'ig-pt-cas-t'},g); tt.style.fontSize=fsC+'px'; var nL=avvolgi(tt,vv[1],cw-26,lhC), chh=lhC*nL+34;
    var rr=el('rect',{x:0,y:0,width:r1(cw),height:r1(chh),rx:10,'class':'ig-pt-cas-r'},g); g.insertBefore(rr,tk); tk.setAttribute('x',13); tk.setAttribute('y',20); Array.prototype.forEach.call(tt.childNodes,function(n){ if(n.setAttribute){ n.setAttribute('x',13); } }); tt.setAttribute('x',13); tt.setAttribute('y',20+lhC);
    go.setAttribute('transform','translate('+r1(ab[0]+10)+','+r1(ab[1]+ab[3]-chh-10)+')'); rows.push({g:g}); });
  var CPp=D&&D.CURVE&&D.CURVE.popolazione, num=function(n){ return n>=1e6?(n/1e6===1?'1 milione':String(n/1e6).replace('.',',')+' milioni'):String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); },
    forca=function(a,b){ var lo=1e12,hi=0; ((CPp&&CPp.banda)||[]).forEach(function(q){ if(q[0]>=a&&q[0]<=b){ lo=Math.min(lo,q[1]); hi=Math.max(hi,q[2]); } }); return hi?[lo,hi]:null; },
    f410=forca(408,414), f550=forca(550,550), tPop=[f410?'408-414 · stime da '+num(f410[0])+' a '+num(f410[1]):'', f550?'550 · stime da '+num(f550[0])+' a '+num(f550[1]):''], pills=[];
  tPop.forEach(function(s2,q){ if(!s2) return; var gpo=el('g',null,gF), gp=el('g',{'class':'ig-pv-pop'},gpo), tp=tx(gp,0,0,'ig-pv-pop-t',s2,'start'); tp.style.fontSize=(tel?11.5:13.5)+'px'; var wp=largo(tp)+16, hp=tel?20:24; if(wp>ab[2]-20){ tp.textContent=s2.replace(' · stime da ',' · ').replace(' a ','-').replace(' milione',' mil.'); wp=largo(tp)+16; }
    el('rect',{x:0,y:0,width:r1(wp),height:hp,rx:hp/2},gp); gp.insertBefore(gp.lastChild,tp); tp.setAttribute('x',8); tp.setAttribute('y',r1(hp*.7)); gpo.setAttribute('transform','translate('+r1(ab[0]+10)+','+r1(ab[1]+10)+')'); pills.push(gp); });
  var annoPrec=[-1,-1], visto=-1;
  S.passo=function(t){
    var ii=-1; T.forEach(function(x,q){ if(t>=x) ii=q; }); var a=Math.max(0,ii), fin=ii>=7;
    var v=ii<2?0:ii<6?1:ii===6?(t<T[6]+2800?1:0):-1;
    cls(vL.g,'vis',v===0); cls(vI.g,'vis',v===1); cls(gF,'vis',fin); var mo=ii===6&&t>=T[6]+3600; cls(gM,'vis',mo); cls(QM.g,'vis',true); if(mo) QM.zoom(E.io(fase(t,T[6]+3600,T[7]))); cls(gS,'vis',!fin&&t>=T[0]-300);
    viste.forEach(function(w,wi){ if(wi!==v) return; var ya=ANNO_V[a], am=gbAnnoTappa(ya,ANNI_MAPPA); if(w.anno!==am){ w.anno=am; w.F.ricolora(statiDi(am),tinta); }
      scrivi(w.tY,ii<0?'':fasi[a][0]); if(w.tY._y!==w.tY.textContent){ w.tY._y=w.tY.textContent; var ww=largo(w.tY)+22; w.yr.setAttribute('width',r1(ww)); w.tY.setAttribute('x',r1(mb[0]+8+ww/2)); }
      w.nastri.forEach(function(n){ var f=n.f0, k=E.io(fase(t,T[f.m]+f.a,T[f.m]+f.b)), kf=k*n.fmax, mio=ii===f.m;
        cls(n.g,'vis',k>.001&&mio);
        if(!n.schema){ var off=r1(n.L*(1-kf)); fissa(n.p,'stroke-dashoffset',off); fissa(n.b,'stroke-dashoffset',off); }
        if(n.punta){ var q=gbPunto(n,kf); fissa(n.punta,'transform','translate('+xy(q)+') rotate('+r1(q[2])+')'); cls(n.punta,'vis',k>.04&&mio&&!n.schema); }
        var ls=n.L*kf, on=k>.02&&k<.97&&mio&&!n.schema, gap=n.gap;      // la gente arriva e svanisce, e il cartellino prende il suo posto
        n.gente.forEach(function(fg,j){ var l=ls-(j+.5)*gap, ok=on&&l>=24; cls(fg.g,'vis',ok); if(!ok) return; var p1=puntoA(n.p,l), p2=puntoA(n.p,Math.min(n.L,l+4)), ang=Math.atan2(p2[1]-p1[1],p2[0]-p1[0])*180/Math.PI, dr=Math.round((((ang%360)+360)%360)/45)%8; fg.pos(p1[0],p1[1]+4); fg.set(fg._t*3+1+(Math.floor(l/6)%2),dr); });
        n.nave.forEach(function(sn,j){ var l=ls-(j+.5)*gap, ok=on&&l>=20; cls(sn.g,'vis',ok); if(!ok) return; var p1=puntoA(n.p,l), p2=puntoA(n.p,Math.min(n.L,l+5)); sn.pos(p1[0],p1[1]); sn.set(Math.atan2(p2[1]-p1[1],p2[0]-p1[0])*180/Math.PI); }); });
      w.pass.forEach(function(P){ var mio=ii===P.m; P.nomi.forEach(function(it){ var f=it.n&&it.n.f0; cls(it.g,'vis',mio&&(!f||t>=T[P.m]+f.a-100)); }); P.cart.forEach(function(c){ var f=c.n.f0, k=fase(t,T[f.m]+f.a,T[f.m]+f.b); cls(c.g,'vis',mio&&k>=.97); });
        P.segni.forEach(function(s){ var on=mio&&t>=T[s.m]+(s.m===6?500:1400); cls(s.g,'vis',on); if(s.n) cls(s.n,'vis',on); }); });
      w.stato.forEach(function(s){ cls(s.t,'vis',s.a===w.anno); }); });
    if(i!==ii){ i=ii; if(ii>=0&&ii<7) scriviStrip(ii); }
    if(fin){ var r0=t-T[7], jj=Math.max(0,Math.min(2,Math.floor(r0/D3)));
      QF.forEach(function(q,j){ cls(q.g,'vis',j<=jj); q.zoom(E.io(fase(r0,j*D3-300,(j+1)*D3+900))); });
      rows.forEach(function(r,j){ cls(r.g,'vis',r0>=300+j*D3&&r0<300+(j+1)*D3-200); }); pills.forEach(function(g,q){ cls(g,'vis',q===0?r0<D3*1.5:r0>=D3*1.5); }); }
  };
  S.dura=tFin;
  S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
}

/* Le mura di Roma. Ogni voce raccoglie data, titolo, racconto, nota e durata in secondi. */
var CINTA={
  titolo:'Le mura di Roma',      // SCHEDE.mura
  invito:'Guarda i 13 quadri',      // CINTA.quadri
  sotto:'Come cambiano le difese di Roma dal 235 all’852',      // TAPPE 235, 271, 852
  fonte:'Per le mura e le porte, Platner e Ashby, Richmond (1930) e Todd (1978). Per la guerra gotica, Procopio. Per i papi, il Liber Pontificalis. Per le mura leonine, anche Lanciani. Il giro delle mura serviane segue la linea generale di Platner e Ashby e, strada per strada, la voce «Mura serviane» di Wikipedia. I tratti scomparsi, soprattutto lungo il Tevere, sono ricostruiti. Edifici, figure e particolari architettonici sono schematici. La data dell’849 per le due torri sul Tevere è una scelta del modello. La posizione esatta delle postierle e quella della torre nordoccidentale sono ipotetiche. Carta © OpenStreetMap contributors (ODbL). Rilievo SRTM (NASA).',      // SCHEDE.mura, portaappia, leonine, CERTEZZA.mura, SCHEDE.torrileone, RM_TOPO
  quadri:[
    ['235','Le vecchie difese','Da secoli Roma non ha più una cinta in uso. Le mura serviane, ricostruite nel IV secolo a.C., erano lunghe circa 11 chilometri. Il tratteggio segue il percorso ipotizzato dagli studiosi; i segni pieni indicano i resti ancora visibili o ritrovati.','Lungo il Tevere il percorso è discusso. Che i resti fossero in vista nel 235 è un’ipotesi.',14],      // SCHEDE.mura, MONUMENTI.servianetermini, servianeaventino, CERTEZZA.portaviminale
    ['271','Un muro attorno a Roma','Aureliano avvia la costruzione di una nuova cinta lunga circa diciannove chilometri. Per rivestire il calcestruzzo si riutilizzano anche mattoni vecchi.','Non conosciamo l’ordine dei lavori.',8],      // TAPPE 271, SCHEDE.mura 271
    ['271–275','Edifici che diventano mura','La piramide di Cestio entra nella cinta. Dell’anfiteatro Castrense si usa solo la metà sud. Le arcate vengono murate.','Le fonti divergono su quando furono chiuse le arcate.',9],      // SCHEDE.piramide, SCHEDE.castrense 271–275
    ['Sotto Probo','La cinta è completa','Secondo Zosimo i lavori si concludono sotto Probo. Le porte lasciano passare le strade che collegano Roma al resto dell’impero.','Zosimo non indica l’anno. Il percorso delle strade segue in parte le vie moderne che ne hanno preso il posto.',8],      // SCHEDE.mura 271, portaflaminia, portaappia, portaostiense, portatiburtina
    ['IV–V secolo','Chi rialzò le mura?','Richmond (1930) e Todd (1978) attribuiscono il rialzo a Massenzio, Colini (1944) e Dey (2011) a Onorio. Il modello segue la prima interpretazione.','Richmond ammette che manca una prova diretta. Non abbiamo letto le argomentazioni di Colini e Dey.',13],      // SCHEDE.mura 307, MURA_ALTE
    ['401–403','Da due varchi a uno','Le iscrizioni ricordano i lavori di Arcadio e Onorio alle mura, alle porte e alle torri. A porta Appia, oggi porta San Sebastiano, resta un solo passaggio.','Bastioni rivestiti di marmo racchiudono la base delle torri.',9],      // SCHEDE.mura 402, SCHEDE.portaappia 271, 402
    ['442','Dopo il terremoto','Secondo Richmond e Todd il muro si crepa tra porta Appia e porta Metronia. A porta Appia si aggiunge un piano e si riparano le lesioni con fasce di travertino.','A est di porta Appia e di porta Latina si costruiscono contrafforti.',10],      // SCHEDE.mura 442, SCHEDE.portaappia 442
    ['536–537','Roma sotto assedio','All’inizio del VI secolo Teodorico fa riparare le mura. Nel 536 Belisario aggiunge a ogni merlo un’ala sul lato sinistro, che ripara chi combatte. Secondo Procopio, l’anno dopo difende porta Pinciana durante l’assedio dei Goti.','I lavori di Teodorico sono attestati da Cassiodoro e dai bolli sui mattoni.',11],      // SCHEDE.mura inizio VI, 536, SCHEDE.portapinciana 537, EVENTI assedio537
    ['546','Totila entra a Roma','Totila entra da porta Asinaria. Secondo Procopio fa abbattere circa un terzo delle fortificazioni e distrugge i battenti di tutte le porte.','Richmond e Todd ritengono i danni meno estesi. Non sappiamo quali tratti furono colpiti.',11],      // EVENTI totila546, TAPPE 546, SCHEDE.mura 546, portaasinaria
    ['547','Senza calce','Secondo Procopio, in venticinque giorni Belisario richiude le brecce. Fa ammucchiare le pietre senza ordine, tenendo diritta la faccia esterna del muro.','All’esterno fa piantare pali.',9],      // SCHEDE.mura 547
    ['VIII secolo','I papi e le mura','Secondo il Liber Pontificalis, Gregorio II comincia dal portico di San Lorenzo, vicino a porta Tiburtina, ma deve fermarsi. Gregorio III fa rifare gran parte delle mura.','Dal 772 Adriano I fa riparare mura e torri tutt’intorno alla città. Spende cento libbre d’oro.',12],      // SCHEDE.mura 715, 731, 772
    ['846','Fuori dalle mura','San Pietro e San Paolo sorgono fuori dalla cinta. I Saraceni saccheggiano San Pietro e, secondo il Liber Pontificalis, anche San Paolo.','Le mura di Aureliano proteggono la città antica.',8],      // TAPPE 846, EVENTI saraceni846, SCHEDE.leonine 846
    ['848–852','Una cinta per San Pietro','Nell’848 Leone IV avvia i lavori attorno a San Pietro. Nell’849 restaura anche le mura di Aureliano, rinnova i battenti e ricostruisce quindici torri. Ne aggiunge due sul Tevere presso porta Portuense.','Il 27 giugno 852 Leone IV benedice la nuova cinta. Il Liber Pontificalis ne nomina tre aperture.',17]      // SCHEDE.mura 849, SCHEDE.leonine 848 e 852, TAPPE 852
  ]
};
/* Castel Sant'Angelo, la basilica e le mura leonine a volo d'uccello: gli stessi disegni servono a «Le mura di Roma» e a «San Pietro, storia di un luogo». Schema. */
function cittaLeonina(u){
  var gruppo=u.gruppo, linea=u.linea, pezzo=u.pezzo, rett=u.rett, tondo=u.tondo, mattoni=u.mattoni, marmo=u.marmo;
  function castello(p){
    var g=gruppo(p), i, bordo='#7c5a42';
    function anello(w,y,h,c){pezzo(g,'M'+(-w)+' '+y+'A'+w+' '+r1(w*.27)+' 0 0 0 '+w+' '+y+'v'+h+'A'+w+' '+r1(w*.27)+' 0 0 1 '+(-w)+' '+(y+h)+'Z',c);}
    function cilindro(w,y0,y1,c,cima){
      var h=r1(w*.27), d='M'+(-w)+' '+y0+'A'+w+' '+h+' 0 0 0 '+w+' '+y0+'V'+y1+'H'+(-w)+'Z';
      pezzo(g,d,c);pezzo(g,d,tondo);linea(g,'M'+(-w)+' '+y1+'V'+y0+'A'+w+' '+h+' 0 0 0 '+w+' '+y0+'V'+y1,bordo,.6);
      anello(w+.7,y1,1.6,'#e9dcc2');el('ellipse',{cx:0,cy:y1,rx:w+.7,ry:h+.2,fill:cima,stroke:bordo,'stroke-width':.6},g);
    }
    pezzo(g,'M-22 5L-17 -4H17L22 5Z','#ddcba9');linea(g,'M-22 5L-17 -4H17L22 5',bordo,.6);      /* il piano della base */
    el('ellipse',{cx:0,cy:2.4,rx:17.6,ry:4,fill:'#6b4a36','fill-opacity':.32},g);
    cilindro(16,1.6,-12,mattoni,'#cbb48e');
    for(i=-3;i<=3;i++){var a=i*.4,x=r1(16*Math.sin(a)),y=r1(1.6+4.3*Math.cos(a));linea(g,'M'+x+' '+y+'v-12.4','#5f4231',.5).setAttribute('stroke-opacity','.4');}      /* lesene appena accennate */
    [-.62,-.2,.2,.62].forEach(function(a){rett(g,r1(16*Math.sin(a)-.6),r1(-6.6+4.3*Math.cos(a)),1.2,2.8,'#3f2b20');});
    el('ellipse',{cx:0,cy:-12,rx:13.4,ry:3.2,fill:'#b99f78'},g);
    cilindro(8,-12,-20,marmo,'#d9c7a4');cilindro(3.6,-20,-24.5,marmo,'#efe4cd');
    rett(g,-22,5,44,11,marmo);rett(g,-22,5,44,11,'#c9a97a40');rett(g,-22.8,4.2,45.6,1.7,'#f3e9d5');rett(g,-22.6,14.6,45.2,1.7,'#cbb591');
    [-22,-12.6,9.8,19.2].forEach(function(x){rett(g,x,5.9,2.8,8.7,'#efe3cb');linea(g,'M'+(x+2.8)+' 5.9v8.7','#a58a67',.5);});      /* pilastri agli angoli e a metà */
    for(i=0;i<9;i++)rett(g,-22+i*5.2,1.9,2.6,2.5,'#e6d8bb');
    linea(g,'M-22 5H22V16.3H-22Z',bordo,.7);
    pezzo(g,'M-3.6 16V11.4a3.6 3.6 0 0 1 7.2 0V16Z','#efe3cb');pezzo(g,'M-2.3 16V11.6a2.3 2.3 0 0 1 4.6 0V16Z','#35231a');
    return g;
  }
  /* il ponte Elio verso il Tevere, coi parapetti e gli speroni delle pile */
  function ponte(p,x,y){
    var g=gruppo(p,'translate('+r1(x)+','+r1(y)+')'), n;
    for(n=0;n<3;n++)pezzo(g,'M-4.6 '+(27+n*7)+'l-3 1.8l3 1.8ZM4.6 '+(27+n*7)+'l3 1.8l-3 1.8Z','#bfa67f');
    rett(g,-4.6,16,9.2,30,'#eadcc1');rett(g,-4.6,16,1.5,30,'#c8b08a');rett(g,3.1,16,1.5,30,'#b79c74');
    linea(g,'M-4.6 16V46M4.6 16V46',"#8d6a4f",.7);
    return g;
  }
  /* l'antica San Pietro da sud, un poco dall'alto: abside e transetto a ovest, cinque navate su tre altezze, atrio con la fontana, scala a est. Schema sulla pianta di SCHEDE.pietro; tetti della chiesa di bronzo dal 630 */
  function basilicaViva(p){
    var g=gruppo(p), i, b='#7a4f3b', m='#f3e7cf', om='#dcc6a0', br='#cda552', bo='#a07c36', rb='#7c5f26', t='#c98661', to='#a9624a', f='#6b4a3a';
    el('ellipse',{cx:9,cy:9.5,rx:40,ry:4.2,fill:'#5f3a30','fill-opacity':.16},g);
    function arco(x,y,w,h){pezzo(g,'M'+x+' '+y+'v'+(-h+w/2)+'a'+w/2+' '+w/2+' 0 0 1 '+w+' 0v'+(h-w/2)+'Z',f);}
    function falda(d,c,x0,x1,y0,y1){linea(g,d,b,.5,c);for(var x=x0;x<x1;x+=1.9)linea(g,'M'+r1(x)+' '+y0+'V'+y1,rb,.28);}
    for(i=0;i<4;i++)linea(g,'M'+(40.6+i*1.5)+' '+(8.6-i*.1)+'l1.6 -7h1.5l-1.6 7Z','#8d6a4f',.35,i%2?'#d9c39c':'#e9d9ba');      /* la scala */
    linea(g,'M17 7.5L19.5 -4.5H39.5L41 7.5Z',b,.5,'#efe0c2');      /* il cortile */
    linea(g,'M19.2 -3.2L20 -6.4H38.6L39.8 -3.2Z',b,.5,t);rett(g,20,-3.2,19,2.6,om);for(i=0;i<8;i++)rett(g,20.6+i*2.4,-3.2,.8,2.7,m);
    linea(g,'M27 2.6a3 1.1 0 0 0 6 0a3 1.1 0 0 0 -6 0Z',b,.4,'#7fb0b4');rett(g,27.4,-1.6,.7,4,m);rett(g,31.9,-1.6,.7,4,m);linea(g,'M26.3 -1.5L30 -4.4L33.7 -1.5Z',b,.45,br);      /* la fontana col tetto di bronzo */
    linea(g,'M37.2 8.6V-1L39.2 -4.2L41.2 -1V8.6Z',b,.5,m);arco(38.4,8.4,1.6,4.4);
    linea(g,'M16.6 5L17.4 2.6H37.4V5Z',b,.5,t);linea(g,'M16.6 8.8V5H37.4V8.8Z',b,.5,m);for(i=0;i<7;i++)rett(g,18.6+i*2.7,6,1,1.5,f);
    linea(g,'M-16 9V3.6H14V9Z',b,.5,m);for(i=0;i<9;i++)arco(-14.4+i*3.2,7.6,1.1,2.6);      /* navata esterna */
    falda('M-16 3.6L-15 .8H14V3.6Z',br,-14,14,1,3.4);
    rett(g,-15,-.6,29,1.4,om);falda('M-15 -.6L-14.2 -3H14V-.6Z',bo,-13,14,-2.8,-.8);
    linea(g,'M-14.2 -3V-9H14V-3Z',b,.5,m);for(i=0;i<10;i++)arco(-12.8+i*2.75,-4.4,1.2,3.2);      /* finestre alte */
    falda('M-14.6 -9L-13.4 -14.6H14.8L16.2 -9Z',br,-12.6,14.6,-14.2,-9.3);linea(g,'M-13.4 -14.6H14.8','#f3dc9a',.8);
    linea(g,'M14 9V-9L15.6 -14.6L18 -9.6V7Z',b,.5,'#fbf3e2');rett(g,15.2,-7,.8,2.8,f);rett(g,16.6,-6.6,.7,2.6,f);rett(g,15.3,2.6,.8,4.4,f);rett(g,16.7,2.4,.7,4,f);      /* la facciata, di scorcio */
    linea(g,'M-25 7.4a4.4 5.6 0 0 1 -3.6 -5.6V-2.4H-23V7.4Z',b,.5,om);pezzo(g,'M-28.6 1.8V-2.4H-25V7.4Q-28.2 6 -28.6 1.8Z','#5f3a3022');linea(g,'M-29 -2.4Q-27.6 -6.6 -23 -7V-2.4Z',b,.5,bo);      /* l'abside */
    falda('M-20 -13.6L-16.6 -15.4H-11.6L-14.6 -8Z',bo,-13,-12,-14.6,-10);
    linea(g,'M-25 9.4V-7.6L-20 -13.6L-15 -7.6V9.4Z',b,.55,'#f8eeda');linea(g,'M-25.8 -6.9L-20 -13.9L-14.2 -6.9',b,1.5);linea(g,'M-25.8 -6.9L-20 -13.9L-14.2 -6.9',br,.8);      /* testata del transetto */
    arco(-23.4,-1,1.7,4.8);arco(-20.85,-1,1.7,4.8);arco(-18.3,-1,1.7,4.8);el('circle',{cx:-20,cy:-8.6,r:1.1,fill:f},g);
    return g;
  }
  function cortina(p,q,certa){
    var g=gruppo(p), H=12;
    for(var i=0;i<q.length-1;i++){
      var a=q[i],b=q[i+1],d='M'+r1(a[0])+' '+r1(a[1])+'L'+r1(b[0])+' '+r1(b[1])+'V'+r1(b[1]-H)+'L'+r1(a[0])+' '+r1(a[1]-H)+'Z';
      pezzo(g,d,certa?'#cba974':'#e7d3ac');pezzo(g,d,'#3a2417'+['12','22','0c'][i%3]);
    }
    var alto='M'+q.map(function(v){return r1(v[0])+' '+r1(v[1]-H);}).join('L'), giu='M'+q.map(function(v){return r1(v[0])+' '+r1(v[1]);}).join('L');
    var merli=linea(g,'M'+q.map(function(v){return r1(v[0])+' '+r1(v[1]-H-1);}).join('L'),certa?'#a67c42':'#c4a469',3.4);merli.setAttribute('stroke-dasharray','3.4 2.6');merli.setAttribute('stroke-linecap','butt');
    [alto,giu].forEach(function(d){var l=linea(g,d,'#7d5526',certa?1:1.1);if(!certa)l.setAttribute('stroke-dasharray','5 4');});
    return g;
  }
  function torre(p,v){var g=gruppo(p,'translate('+r1(v[0])+','+r1(v[1])+')'),d='M-7 1A7 2.6 0 0 0 7 1V-20H-7Z';
    pezzo(g,d,'#cba974');pezzo(g,d,tondo);el('ellipse',{cx:0,cy:-20,rx:7.6,ry:2.9,fill:'#ead3a4',stroke:'#7d5526','stroke-width':.9},g);
    var c=linea(g,'M-7.6 -20.5a7.6 2.9 0 0 0 15.2 0','#a67c42',3);c.setAttribute('stroke-dasharray','2.6 2');c.setAttribute('stroke-linecap','butt');}
  function arcate(g,da,fino){for(var x=da[0]+10;x<fino[0]-22;x+=8)pezzo(g,'M'+r1(x-2.5)+' '+r1(da[1]+(fino[1]-da[1])*(x-da[0])/(fino[0]-da[0]))+'v-4.4a2.5 2.5 0 0 1 5 0v4.4Z','#6b4a2c');}      // SCHEDE.leonine: la galleria bassa si apriva verso l'interno con arcate (Lanciani)
  /* la città leonina intera: una veduta sola per le due infografiche. xy porta le coordinate della città sul foglio */
  function veduta(p,leone,xy){
    var o={nord:gruppo(p),forte:gruppo(p),chiesa:gruppo(p)}, c=xy([-157,-118]), b=xy([-259,-108]), q=xy([-260.6,-101.4]), ro;      // SCHEDE.adriano, SCHEDE.pietro
    arcate(cortina(o.nord,leone.slice(0,8).map(xy),true),xy(leone[1]),xy(leone[0]));
    ponte(o.forte,c[0],c[1]);castello(gruppo(o.forte,'translate('+c+')'));
    basilicaViva(gruppo(o.chiesa,'translate('+b+') scale(1.05)'));
    ro=gruppo(o.chiesa,'translate('+r1(q[0])+','+r1(q[1]+7)+')');      // la rotonda di Sant'Andrea e l'obelisco, accanto alla basilica: SCHEDE.andreapietro, obeliscovaticano
    linea(ro,'M-6 0A6 2.2 0 0 0 6 0V-6H-6Z','#7a4f3b',.6,'#d9b594');linea(ro,'M-6.5 -6Q0 -14 6.5 -6A6.5 2 0 0 1 -6.5 -6Z','#7a4f3b',.6,'#b8684b');linea(ro,'M10.5 1L11.2 -12L12 -13.5L12.8 -12L13.5 1Z','#7a4f3b',.6,'#c98670');
    o.sud=cortina(p,leone.slice(7).map(xy),false);
    o.torri=gruppo(p);torre(o.torri,xy([-300,-119]));torre(o.torri,xy([-313,-100.5]));      // SCHEDE.leonine: le due torri tonde che restano
    return o;
  }
  return {veduta:veduta,castello:castello,ponte:ponte,basilica:basilicaViva,cortina:cortina,torre:torre,arcate:arcate};
}
function muraCosa(par,cella,x,y,alt){ var r=cella>7, sh=r?158:128, ay=r?138:99, k=alt/sh, im=el('image',{x:r1(x-80*k),y:r1(y-ay*k),width:r1(160*k),height:r1(sh*k),'class':'ig-figurina'},par);
  conTavola('oggetti',function(q){ var c=document.createElement('canvas'); c.width=160; c.height=sh; c.getContext('2d').drawImage(q.im,(cella%8)*160,r?128:0,160,sh,0,0,160,sh); href(im,c.toDataURL('image/png')); }); return im; }
function disegnaMura(svg,S,W,H){
  var topo=window.RM_TOPO, quadri=CINTA.quadri, tempo=1300, radice=el('g',{'class':'ig-mu'},svg);
  var vino='#792537', bruno='#4d352b', oro='#a46116', acqua='#245e6a', carta='#faf5e8';
  var scala=Math.min(W/360,H/318), gruppi=[], mosse=[], indice=-1;
  function gruppo(p,trasf){return el('g',trasf?{transform:trasf}:{},p);}
  function linea(p,d,c,s,r){return el('path',{d:d,fill:r||'none',stroke:c||'none','stroke-width':s||0,'stroke-linejoin':'round','stroke-linecap':'round'},p);}
  function pezzo(p,d,c){return linea(p,d,null,0,c);}
  function rett(p,x,y,w,h,c){return el('rect',{x:x,y:y,width:w,height:h,fill:c},p);}
  function punto(p,x,y,r,c){return el('circle',{cx:x,cy:y,r:r,fill:c,stroke:carta,'stroke-width':1.4},p);}
  function nome(p,x,y,s,c,anc,dim){
    var t=el('text',{x:x,y:y,'text-anchor':anc||'middle','class':'ig-mu-'+(c||'nome'),'font-size':dim||14},p);
    t.textContent=s; return t;
  }
  function nota(p,x,y,s){return nome(p,x,y,s,'nota',null,12.7);}
  function cambia(e,a,v){if(e.getAttribute(a)!==v)e.setAttribute(a,v);}
  function mostra(e,v){cambia(e,'opacity',String(Math.round(v*100)/100));}
  function sale(p,da,a){mosse[indice].push(function(t){mostra(p,fase(t,da,a));});}
  var defs=el('defs',{},svg), mattoni, marmo;
  function recinta(p,x,y,w,h,corpo){
    var id='ig-mu-taglio-'+corpo, c=el('clipPath',{id:id},defs), r=rett(c,x,y,w,h,'white');
    p.setAttribute('clip-path','url(#'+id+')');return r;
  }
  function figura(p,x,y,k){
    var g=gruppo(p,'translate('+x+','+y+') scale('+k+')');
    el('circle',{cx:0,cy:-16,r:1.55,fill:bruno},g);
    pezzo(g,'M-1 -14.6L-2.7 -13.1L-3.7 -7L-2.7 -7L-1.6 -11L-2.6 -5.8H2.6L1.7 -11L3 -7.4L4 -7.8L2.6 -13L1 -14.6Z',vino);
    linea(g,'M-1.3 -5.8L-1.8 -.6H-3M1 -5.8L1.7 -.6H3',bruno,1.3);
  }
  function richiamo(p,d){linea(p,d,'#795d42',.9);}
  function apertura(p,x,y){rett(p,x-4.5,y-4.5,9,9,acqua);rett(p,x-2.4,y-2.4,4.8,4.8,carta);}
  /* I disegni dei quadri 3 e 6-13 sono stati rifatti il 21 dicembre 2026, su richiesta dell'utente (sessione principale). Tutto a schema, detto in pagina. */
  function caso(seme){return function(){seme=(seme*16807)%2147483647;return seme/2147483647;};}
  function sfumoG(id,x2,y2,passi){
    var g=el('linearGradient',{id:id,x1:0,y1:0,x2:x2,y2:y2},defs);
    passi.forEach(function(q){el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]},g);});return 'url(#'+id+')';
  }
  function trama(id,w,h,file,colonne,malta,colori,seme,giunto){
    var p=el('pattern',{id:id,patternUnits:'userSpaceOnUse',width:w*colonne,height:h*file},defs), a=caso(seme);
    rett(p,0,0,w*colonne,h*file,malta);
    for(var i=0;i<file;i++){var riga=[];for(var j=0;j<colonne;j++)riga.push(colori[Math.floor(a()*colori.length)]);
      for(j=-1;j<colonne;j++)rett(p,(j+i%2*.5)*w,i*h,w-giunto,h-giunto,riga[(j+colonne)%colonne]);}
    return 'url(#'+id+')';
  }
  mattoni=trama('ig-mu-laterizi',6.6,2.2,14,11,'#bcab96',['#A88167','#A88167','#b08a70','#a47c62','#b7917a','#9d755c','#ad866c','#a88167','#c09c82','#94694f'],41,.36);
  marmo=trama('ig-mu-blocchi',13,6.4,8,6,'#b9a58a',['#e8dbc3','#dfd0b6','#eee3ce','#d9c9ae','#e4d6bc','#d0bfa3'],77,.42);
  var tondo3=sfumoG('ig-mu-tondo',1,0,[[0,'#2f1b12',.42],[.16,'#2f1b12',.14],[.4,'#fff1d2',.24],[.66,'#2f1b12',.06],[1,'#2f1b12',.5]]);
  var piano3=sfumoG('ig-mu-piano',1,0,[[0,'#fff6e0',.22],[.55,'#fff6e0',0],[1,'#3a2417',.26]]);
  var buio=sfumoG('ig-mu-buio',0,1,[[0,'#241813',1],[.7,'#3d2a21',1],[1,'#6a4d3a',1]]);
  (function(){      /* il nucleo di calcestruzzo: malta chiara con pezzi di pietra e di mattone */
    var p=el('pattern',{id:'ig-mu-nucleo',patternUnits:'userSpaceOnUse',width:44,height:36},defs), a=caso(9);
    rett(p,0,0,44,36,'#ab9983');
    for(var i=0;i<34;i++){var x=2+a()*36,y=2+a()*29,r=1.6+a()*2.6,d='';for(var j=0;j<5;j++){var t=j*1.257+a()*.7;d+=(j?'L':'M')+r1(x+3+r*Math.cos(t)*1.25)+' '+r1(y+2+r*Math.sin(t));}
      pezzo(p,d+'Z',['#cbbba2','#8b7763','#bca88e','#9c6d54','#d6c8b0'][Math.floor(a()*5)]);}
  })();
  function torreTonda(g,x,w,basso,alto,tessuto){
    var d='M'+(x-w/2)+' '+basso+'Q'+x+' '+(basso+3)+' '+(x+w/2)+' '+basso+'V'+alto+'Q'+x+' '+(alto-3)+' '+(x-w/2)+' '+alto+'Z';
    pezzo(g,d,tessuto||mattoni);pezzo(g,d,tondo3);
  }
  function fascia(g,x,w,y,h,c){
    var d='M'+(x-w/2)+' '+y+'Q'+x+' '+(y-3)+' '+(x+w/2)+' '+y+'v'+h+'Q'+x+' '+(y+h-3)+' '+(x-w/2)+' '+(y+h)+'Z';
    pezzo(g,d,c);pezzo(g,d,tondo3);
  }
  function finestra(g,x,y,w,h){pezzo(g,'M'+(x-w/2)+' '+y+'v-'+(h-w/2)+'a'+w/2+' '+w/2+' 0 0 1 '+w+' 0v'+(h-w/2)+'Z','#38251d');linea(g,'M'+(x-w/2-.5)+' '+(y-h+w/2)+'a'+(w/2+.5)+' '+(w/2+.5)+' 0 0 1 '+(w+1)+' 0','#d0ab8c',.8);}
  function merlatura(g,x0,x1,y,n){for(var i=0,l=(x1-x0)/(n*2-1);i<n;i++){rett(g,x0+i*2*l,y-6,l,6.4,mattoni);rett(g,x0+i*2*l-.3,y-6.8,l+.6,1.2,'#c9a88b');}}
  function fornice(g,x,r,h){
    pezzo(g,'M'+(x-r)+' 0v-'+h+'a'+r+' '+r+' 0 0 1 '+2*r+' 0v'+h+'Z',buio);
    linea(g,'M'+(x-r-2)+' 0v-'+h+'a'+(r+2)+' '+(r+2)+' 0 0 1 '+(2*r+4)+' 0v'+h,'#f0e3c9',4);
    for(var i=0;i<=8;i++){var t=Math.PI*i/8,c=Math.cos(t),s=Math.sin(t);linea(g,'M'+r1(x+r*c)+' '+r1(-h-r*s)+'L'+r1(x+(r+4)*c)+' '+r1(-h-(r+4)*s),'#b59f7f',.6);}
    [1,2,3].forEach(function(j){var y=-h*j/4;linea(g,'M'+(x-r-4)+' '+y+'h4M'+(x+r)+' '+y+'h4','#b59f7f',.6);});
  }

  /* La piramide è nelle proporzioni del modello (29,5 metri di lato, 36,4 di altezza), il muro è alto circa 6 metri e spesso 3,7: arriva contro una faccia e riparte da quella opposta (SCHEDE.piramide). */
  function edifici(p){
    var c=gruppo(p),a=gruppo(p),s=2.8;
    function P(x,d,h){return r1(90+s*(x+.42*d))+' '+r1(200-s*(h+.3*d));}
    function faccia(q,col){return pezzo(c,'M'+q.map(function(v){return P(v[0],v[1],v[2]);}).join('L')+'Z',col);}
    pezzo(c,'M'+P(-31,-17,0)+'L'+P(30,-17,0)+'L'+P(30,16,0)+'L'+P(-31,16,0)+'Z','#e2d4b8');
    function muro(x0,x1,xa){      /* xa: dove il muro, in cima, tocca la faccia inclinata */
      var L=x0<0, base=L?-15:15;
      faccia(L?[[x0,-1.85,0],[base,-1.85,0],[xa,-1.85,6],[x0,-1.85,6]]:[[base,-1.85,0],[x1,-1.85,0],[x1,-1.85,6],[xa,-1.85,6]],mattoni);
      faccia(L?[[x0,-1.85,6],[xa,-1.85,6],[xa,1.85,6],[x0,1.85,6]]:[[xa,-1.85,6],[x1,-1.85,6],[x1,1.85,6],[xa,1.85,6]],'#d9bb9c');
      for(var x=L?x0:14.6;x<(L?-13.5:x1-1);x+=3.4)faccia([[x,-1.85,6],[x+1.7,-1.85,6],[x+1.7,-1.85,7.5],[x,-1.85,7.5]],mattoni);
    }
    muro(-30.5,-15,-12.5);
    faccia([[-15,-15,0],[15,-15,0],[0,0,36.4]],'#f4ead6');faccia([[15,-15,0],[15,15,0],[0,0,36.4]],'#c9b493');
    for(var h=2.6;h<35;h+=2.6){var r=15*(1-h/36.4);linea(c,'M'+P(-r,-r,h)+'L'+P(r,-r,h),'#d9caae',.7);linea(c,'M'+P(r,-r,h)+'L'+P(r,r,h),'#b39c7a',.7);
      for(var j=0,n=Math.max(1,Math.round(r/2.6));j<n;j++){var u=-r+2*r*(j+(Math.round(h/2.6)%2?.35:.75))/n,q=15*(1-(h-2.6)/36.4);linea(c,'M'+P(u,-r,h)+'L'+P(u*q/r,-q,h-2.6),'#e2d5bb',.5);}}
    linea(c,'M'+P(-15,-15,0)+'L'+P(0,0,36.4)+'L'+P(15,15,0)+'L'+P(15,-15,0)+'Z','#97795c',.9);linea(c,'M'+P(15,-15,0)+'L'+P(0,0,36.4),'#a88b6b',.7);
    muro(15,31,12.5);
    pezzo(c,'M'+P(15,-1.85,0)+'L'+P(12.5,-1.85,6)+'L'+P(13.6,-1.85,6)+'L'+P(16.4,-1.85,0)+'Z','#4a2f2050');
    nome(c,158,166,'città','nota',null,12.5);nome(c,32,226,'campagna','nota',null,12.5);      // SCHEDE.piramide 271-275
    nome(c,90,244,'Piramide di Cestio','nome');      // SCHEDE.piramide
    nota(c,90,261,'Il muro la prende in mezzo');      // SCHEDE.piramide 271-275
    var u2=gruppo(a,'translate(268,138)');
    el('ellipse',{rx:54,ry:61,fill:'#dcc5ab',stroke:'#9d8064','stroke-width':12},u2);
    el('ellipse',{rx:36,ry:42,fill:carta,stroke:'#bca387','stroke-width':1},u2);
    for(var k=0;k<20;k++)linea(u2,'M0 -43v-11','#b6987c',1).setAttribute('transform','rotate('+(18*k)+')');
    var sud=gruppo(u2);
    linea(sud,'M-74 7H-54A54 61 0 0 0 54 7H74',vino,8);
    nome(a,268,135,'Metà sud','carta');      // SCHEDE.castrense
    richiamo(a,'M268 142V193');
    nome(a,268,244,'Anfiteatro Castrense','nome');      // SCHEDE.castrense
    nota(a,268,261,'Pianta schematica');      // CERTEZZA.castrense
    sale(a,1050,1740);sale(sud,1940,2750);
  }
  /* Porta Appia. stato 0: Aureliano, due fornici di travertino fra torri semicircolari; 1: Onorio, un fornice, bastioni quadrati di marmo coi tondi, due file di sette archetti; 2: dopo il 442, un piano in più e le fasce (SCHEDE.portaappia). */
  function portale(p,x,y,k,stato){
    var g=gruppo(p,'translate('+x+','+y+') scale('+k+')'), alta=stato?-103:-78, tetto=stato?-84:-62;
    rett(g,-38,tetto,76,-tetto,mattoni);merlatura(g,-34,34,tetto,6);
    rett(g,-38,stato?-47:-52,76,stato?47:52,marmo);rett(g,-38,stato?-49:-54,76,2.4,'#f1e6d0');
    if(stato){fornice(g,0,11,30);for(var fila=0;fila<2;fila++)for(var j=-3;j<=3;j++)finestra(g,j*7.9,-54-fila*14,4.8,9);}
    else{fornice(g,-15.5,9,28);fornice(g,15.5,9,28);}
    rett(g,-38,tetto,8,-tetto,'#2f1b1230');rett(g,30,tetto,8,-tetto,'#2f1b1218');
    var q=gruppo(g);
    [-52,52].forEach(function(a){
      merlatura(g,a-17,a+17,alta,4);
      torreTonda(g,a,36,stato?-48:0,alta);fascia(g,a,37.5,alta-.4,3,'#c39d80');
      if(stato){fascia(g,a,37,-76,2,'#c39d80');[-83,-57].forEach(function(b){[-10,0,10].forEach(function(u){finestra(g,a+u,b,4.4,11);});});
        rett(g,a-22,-49,44,49,marmo);rett(g,a-22,-49,44,49,piano3);rett(g,a-23.2,-51.4,46.4,3.4,'#f2e8d4');rett(g,a-23.2,-48,46.4,1,'#a88f6d');rett(g,a-23,-4,46,4,'#d7c6a8');
        [-11,11].forEach(function(u){punto(g,a+u,-32,3.9,'#d9c8ab');linea(g,'M'+(a+u-3.6)+' -31a3.7 3.7 0 0 0 7.2 0','#9f8764',.8);});}
      else{fascia(g,a,37,-46,2,'#c39d80');[-9,0,9].forEach(function(u){finestra(g,a+u,-54,4.2,11);});}
      if(stato===2){
        merlatura(q,a-17,a+17,-126,4);torreTonda(q,a,36,-102,-126);fascia(q,a,37.5,-126.4,3,'#c39d80');fascia(q,a,37,-103,2,'#c39d80');[-10,0,10].forEach(function(u){finestra(q,a+u,-108,4.4,11);});
        [-98,-70].forEach(function(b){fascia(q,a,37,b,4.4,'#f6ead0');});}
    });
    if(stato===2){g.appendChild(q);sale(q,800,1950);}
    linea(g,'M-82 0H82','#856249',1.4);
    figura(g,stato?24:0,0,.8);
    return g;
  }
  function porte(p,rotto){
    if(!rotto){
      portale(p,90,206,1,0);
      var nuova=portale(p,270,206,1,1);
      nome(p,90,231,'Con Aureliano','nome');      // SCHEDE.portaappia 271
      nome(p,270,231,'Con Onorio','nome');      // SCHEDE.portaappia 402
      nota(p,180,254,'Porta Appia, oggi porta San Sebastiano');      // SCHEDE.portaappia
      sale(nuova,1350,2160);
    }else{
      portale(p,129,247,1.5,2);
      richiamo(p,'M233 74L250 62H262');
      nome(p,300,61,'Un piano','carta');      // SCHEDE.portaappia 442
      nome(p,300,82,'in più','carta');      // SCHEDE.portaappia 442
      richiamo(p,'M234 144H258');
      nome(p,303,139,'Fasce di','carta');      // SCHEDE.portaappia 442
      nome(p,303,160,'travertino','carta');      // SCHEDE.portaappia 442
      nome(p,129,267,'Porta Appia','nome');      // SCHEDE.portaappia
    }
  }
  /* L'ala del merlo, vista dalla città: chi difende guarda fuori, l'ala gli copre il fianco sinistro (Procopio, Guerra gotica I 14, 15, e la nota di Dewing: src/testi/topografia-fonti.md). */
  function ala(p){
    var g=gruppo(p);
    function P(x,d,h){return r1(224+x+.5*d)+' '+r1(215-h-.38*d);}
    function lato(q,col){pezzo(g,'M'+q.map(function(v){return P(v[0],v[1],v[2]);}).join('L')+'Z',col);}
    function cassa(x,d,h,w,pr,a,ala){
      lato([[x,d,h],[x+w,d,h],[x+w,d,h+a],[x,d,h+a]],mattoni);
      lato([[x+w,d,h],[x+w,d+pr,h],[x+w,d+pr,h+a],[x+w,d,h+a]],mattoni);lato([[x+w,d,h],[x+w,d+pr,h],[x+w,d+pr,h+a],[x+w,d,h+a]],'#2f1b1266');
      lato([[x,d,h+a],[x+w,d,h+a],[x+w,d+pr,h+a],[x,d+pr,h+a]],'#dcbfa1');
      if(ala){lato([[x,d,h],[x+w,d,h],[x+w,d,h+a],[x,d,h+a]],'#79253770');lato([[x+w,d,h],[x+w,d+pr,h],[x+w,d+pr,h+a],[x+w,d,h+a]],'#79253760');lato([[x,d,h+a],[x+w,d,h+a],[x+w,d+pr,h+a],[x,d+pr,h+a]],'#79253770');}
      linea(g,'M'+P(x,d,h+a)+'L'+P(x+w,d,h+a)+'L'+P(x+w,d+pr,h+a),'#7f5e48',.6);
    }
    cassa(0,-36,-16,114,46,16);lato([[0,-36,0],[114,-36,0],[114,0,0],[0,0,0]],'#d8c3a3');
    cassa(0,0,0,114,10,24);cassa(20,0,24,36,10,36);cassa(82,0,24,32,10,36);
    var tiri=gruppo(g);
    [[54,0],[43,.35],[33,.15]].forEach(function(v){
      var f=gruppo(tiri), a=P(20,-4,v[0]).split(' ').map(Number);
      linea(f,'M'+(a[0]-37)+' '+(a[1]-19)+'L'+a[0]+' '+a[1],'#5a3a28',1.4);linea(f,'M'+(a[0]-37)+' '+(a[1]-19)+'l6 -1m-3 2.6l6 -1','#9a3040',1.3);
      mosse[indice].push(function(t){var e=E.io(fase(t,1900+900*v[1],2600+900*v[1]));cambia(f,'transform','translate('+r1(-34*(1-e))+','+r1(-17*(1-e))+')');mostra(f,Math.min(1,e*2));});
    });
    cassa(20,-28,0,8,28,60,true);
    var q=P(43,-13,0).split(' ');figurina(g,'romani','fermo',5,+q[0]+4,+q[1]+10,34);      // statuina del plastico, in scala con il muro (alto 60)
    cassa(82,-28,0,8,28,60,true);
    richiamo(g,'M250 104L236 155');
    nome(g,274,100,'Ala del merlo','nome',null,14);      // SCHEDE.mura 536
    nome(g,204,124,'Tiri','carta','start',13);      // Procopio, Guerra gotica I 14, 15
    nota(g,276,263,'Copre il fianco sinistro');      // Procopio, Guerra gotica I 14, 15
    sale(g,500,1300);
  }
  /* Lo stesso tratto di muro, prima squarciato (546) e poi rattoppato (547). Misure locali: 294 x 150. */
  var squarcio='M66 0L80 17 67 40 88 60 79 88 101 110 92 150H212L203 124 219 101 199 83 211 52 192 34 204 13 196 0Z';
  function muroFerito(p,id){
    rett(p,0,0,294,150,mattoni);
    for(var j=0;j<11;j++)if(j<2||j>7){rett(p,j*27.8,-15,16,15.4,mattoni);rett(p,j*27.8-.5,-16.4,17,2,'#c9a88b');}
    pezzo(p,'M55.6 0v-8l5 -2 4 4 5 6Z',mattoni);
    var c=el('clipPath',{id:'ig-mu-buco'+id},defs);pezzo(c,squarcio,'#fff');
    var d=gruppo(p);d.setAttribute('clip-path','url(#ig-mu-buco'+id+')');
    rett(d,40,-2,200,156,'#4b362a');pezzo(gruppo(d,'translate(5,-3)'),squarcio,'url(#ig-mu-nucleo)');
    linea(p,squarcio.replace('H212L','M212 150L').replace('Z',''),'#7a5642',1.6);
    linea(p,'M67 40L48 47 41 62 28 66M219 101L238 106 243 121 259 127M80 88L63 97 58 112','#5d4131',1.1);
    linea(p,'M-8 150H302','#856249',1.6);
    return d;
  }
  function danno(p){
    var g=gruppo(p,'translate(207,112) scale(.465)'), a=caso(23);
    muroFerito(g,'a');
    for(var i=0;i<46;i++){      /* i pezzi caduti ai piedi del muro */
      var t=a(),x=62+170*t,cima=30*Math.sin(Math.PI*t),y=153-cima*a(),r=4+a()*6,d='',n=4+(i%2);
      for(var j=0;j<n;j++){var w=j*6.283/n+a()*.5;d+=(j?'L':'M')+r1(x+r*1.3*Math.cos(w))+' '+r1(y+r*.75*Math.sin(w));}
      linea(g,d+'Z','#6b4d3b',.8,['#A88167','#c8b79c','#94694f','#bca88e','#b7917a'][i%5]);
    }
    figura(g,262,156,1.9);
    nome(p,276,90,'La faccia esterna','nome',null,14);      // SCHEDE.mura 546
    nota(p,276,205,'Danno schematico');      // SCHEDE.mura 546
    sale(g,1700,2550);
  }
  function rattoppo(p){
    var g=gruppo(p,'translate(33,80)'), dentro=muroFerito(g,'b'), sassi=gruppo(dentro), pali=gruppo(p), a=caso(5);
    var righe=[150], tinte=['#e3d6bd','#cdbb9d','#b39d82','#e4d8c0','#c1ad90','#a98d72','#d8c9ae','#9b8670'];
    while(righe[righe.length-1]>-4)righe.push(righe[righe.length-1]-(10+a()*9));
    function onda(j,x){return righe[j]+(j?3.6*Math.sin(x*.071+j*2.3)+2.2*Math.sin(x*.19+j*5.1):0);}      /* il letto fra due file, mosso: pietre «senza ordine» che però combaciano */
    for(var j=0;j<righe.length-1;j++){
      var x=50-a()*16, su=x+(a()-.5)*6;
      while(x<226){var w=13+a()*21, x2=x+w, su2=x2+(a()-.5)*9, m2=(x+x2)/2;
        linea(sassi,'M'+[[x,onda(j,x)],[m2,onda(j,m2)],[x2,onda(j,x2)],[su2,onda(j+1,su2)],[su,onda(j+1,su)]].map(function(v){return r1(v[0])+' '+r1(v[1]);}).join('L')+'Z','#6d5542',1.1,tinte[Math.floor(a()*tinte.length)]);
        linea(sassi,'M'+r1(x+2.4)+' '+r1(onda(j,x)-2.6)+'L'+r1(su+2.6)+' '+r1(onda(j+1,su)+2.2)+'L'+r1(su2-3)+' '+r1(onda(j+1,su2)+2.2),'#fff8e655',1);
        x=x2;su=su2;}
    }
    pezzo(pali,'M18 240Q90 232 180 236T344 240V252H18Z','#d9c7a4');
    for(j=0;j<11;j++){
      var u=30+30*j,v=242+(j%2)*5;
      el('ellipse',{cx:u+1,cy:v+1,rx:8,ry:2.6,fill:'#a98d68'},pali);
      pezzo(pali,'M'+(u-3)+' '+v+'l-7 -46l1 -12l6 10l7 48Z','#8a6442');pezzo(pali,'M'+(u+1)+' '+v+'l-7 -48l2 2l8 46Z','#5f4029');pezzo(pali,'M'+(u-10)+' '+(v-46)+'l1 -12l6 10Z','#c9a577');
    }
    figura(p,316,236,1.9);
    nome(p,180,54,'Pietre di recupero','nome');      // SCHEDE.mura 547
    nome(p,180,268,'Pali davanti al muro','nome');      // SCHEDE.mura 547
    var taglio=recinta(sassi,40,152,200,0,'pietre');
    mosse[indice].push(function(t){var h=r1(160*E.io(fase(t,750,3900)));cambia(taglio,'y',String(154-h));cambia(taglio,'height',String(h));});
    sale(pali,3900,4700);
  }
  /* Tre papi, tre carte: in ocra ciò che la fonte dice di ciascuno (Liber Pontificalis, Duchesne I pp. 396 e 513; SCHEDE.mura 715, 731, 772). */
  function papi(p){
    var j0=0,b=1e9;m.forEach(function(q,j){var d=Math.hypot(q[0]-207.7,q[1]+55.3);if(d<b){b=d;j0=j;}});
    function verso(di){var j=j0,s=0,v=[];while(s<32){var n=(j+di+m.length)%m.length,l=Math.hypot(m[n][0]-m[j][0],m[n][1]-m[j][1]);if(s+l>32){var f=(32-s)/l;v.push([m[j][0]+(m[n][0]-m[j][0])*f,m[j][1]+(m[n][1]-m[j][1])*f]);break;}v.push(m[n]);s+=l;j=n;}return v;}
    var parte=verso(-1).reverse().concat([m[j0]],verso(1));
    [['715','Gregorio II','Una parte, partendo','da porta Tiburtina'],['731','Gregorio III','«La maggior parte»,','non si sa quale'],['Dal 772','Adriano I','Mura e torri,','tutt’intorno']].forEach(function(v,i){      // SCHEDE.mura 715, 731, 772
      var g=gruppo(p), cx=62+118*i, vista=gruppo(g), z=gruppo(vista,'translate('+(cx-9)+',101) scale(.222)');recinta(vista,cx-58,40,116,114,'papa'+i);
      pezzo(z,tracciato(m)+'Z','#e7d5be');linea(z,fiume,'#8fb5b9',11);linea(z,cinta,'#a08a76',5);
      if(i===0){linea(z,tracciato(parte),carta,21);linea(z,tracciato(parte),oro,13);}
      else{var q=linea(z,cinta,oro,i===1?10:13);if(i===1){q.setAttribute('stroke-dasharray','30 17');q.setAttribute('stroke-linecap','butt');}
        else{var passo=0;m.forEach(function(t,j){var n=m[(j+1)%m.length],l=Math.hypot(n[0]-t[0],n[1]-t[1]);while(passo<l){el('circle',{cx:r1(t[0]+(n[0]-t[0])*passo/l),cy:r1(t[1]+(n[1]-t[1])*passo/l),r:10.5,fill:'#7c430c',stroke:carta,'stroke-width':3},z);passo+=52;}passo-=l;});}}
      if(i===0)punto(g,cx-9+.222*207.7,101-.222*55.3,3.6,vino);
      nome(g,cx,174,v[0],'nome',null,17);nome(g,cx,194,v[1],'nome',null,14.5);
      nome(g,cx,215,v[2],'leg',null,12.4);nome(g,cx,231,v[3],'leg',null,12.4);
      if(i)linea(g,'M'+(cx-59)+' 52V236','#d3c3a6',.8);
      sale(g,250+1500*i,1050+1500*i);
    });
  }
  /* Castel Sant'Angelo (il mausoleo di Adriano), San Pietro e le mura leonine a volo d'uccello, guardando verso nord. Schema. */
  var volo=cittaLeonina({gruppo:gruppo,linea:linea,pezzo:pezzo,rett:rett,tondo:tondo3,mattoni:mattoni,marmo:marmo}), castello=volo.castello, basilicaViva=volo.basilica;
  function varco(p,x,y){pezzo(p,'M'+(x-5)+' '+(y+1.5)+'v-7.5a5 5 0 0 1 10 0v7.5Z',acqua);pezzo(p,'M'+(x-2.8)+' '+(y+1.5)+'v-7a2.8 2.8 0 0 1 5.6 0v7Z','#f7efdd');}
  function pianta(p){
    var rit=gruppo(p), k=1.92, H=12, z=gruppo(rit,'translate(623,355) scale(1.92)');      // la stessa carta del quadro 10 di «San Pietro, storia di un luogo»
    rett(rit,12,42,336,228,'#f3e8d2');rit.insertBefore(rit.lastChild,z);recinta(rit,12,42,336,228,'leone');
    terreno(z);pezzo(z,tracciato(leone)+'L-166 -100Z','rgba(164,97,22,.13)');riva(z);
    function xy(q){return [623+k*q[0],355+k*q[1]];}
    volo.veduta(p,leone,xy);
    nome(p,177,146,'San Pietro','carta','start',15);      // SCHEDE.pietro, monumenti.js sanPietro
    nome(p,213,165,'Città leonina','fiume',null,14.5).setAttribute('style','fill:#7a4a12');      // SCHEDE.leonine 852
    nome(p,322,214,'Tevere','fiume');      // RM_TOPO.fiume
    function porta(a,b2,x,y){var q=xy([a,b2]);richiamo(p,'M'+r1(q[0])+' '+r1(q[1]-(y<q[1]?H+2:-3))+'L'+x+','+y);varco(p,q[0],q[1]);}
    porta(-233.3,-121,152,82);
    porta(-170,-120.1,286,85);
    porta(-196.5,-86.7,224,236);
    nome(p,100,75,'Porta verso San Pellegrino','carta',null,13.4);      // SCHEDE.leonine 852
    nome(p,276,59,'Postierla presso','carta',null,13.4);      // SCHEDE.leonine 852
    nome(p,276,79,'Castel Sant’Angelo','carta',null,13.4);      // SCHEDE.leonine 852, adriano
    nome(p,161,250,'Postierla verso la scuola dei Sassoni','carta');      // SCHEDE.leonine 852
    nome(p,52,220,'Torri tonde','carta');richiamo(p,'M44 207L27 168');      // SCHEDE.leonine
    nome(p,152,220,'Tratto ricostruito','carta');richiamo(p,'M142 208L137 192');      // CERTEZZA.leonine
  }
  /* Le carte usano gli assi della città. Nei due attraversamenti del Tevere manca il muro, come in js/mura.js. */
  var leone=[[-163,-120],[-233.3,-121],[-250,-124],[-272,-127],[-294,-124.5],[-300,-119],[-307,-111],[-313,-100.5],[-304,-96.5],[-285,-89],[-262,-87],[-240.2,-87.7],[-212,-86.5],[-196.5,-86.7],[-187,-84]];      // monumenti.js LEO, SCHEDE.leonine
  var m=topo.mura;
  /* Un solo rilievo comune alle carte, ricavato dalla stessa griglia degli acquedotti. */
  var colli=el('g',{id:'ig-mu-colli',transform:'translate(-460,-440) scale(3)'},defs);
  ombraColli(colli,topo,[-460,-440,440,460],[0,0,300,300],true);      // lettura dalla memoria del processore, senza attendere la coda della città
  function terreno(p){href(el('use',{opacity:.48},p),'#ig-mu-colli');}
  function tracciato(a){return 'M'+a.join('L');}
  var cinta=tracciato(m.slice(0,248))+tracciato(m.slice(248,268))+tracciato(m.slice(268).concat([m[0]]));
  var fiume=tracciato(topo.fiume);
  function riva(p){
    linea(p,fiume,'#77a3a9',14);
    linea(p,fiume,'#b4d4d4',10);
  }
  function vaticano(p){
    var nord=linea(p,tracciato(leone.slice(0,8)),oro,3.8*scala);
    var sud=linea(p,tracciato(leone.slice(7)),oro,3.5*scala);
    sud.setAttribute('stroke-dasharray',6*scala+' '+4*scala);
    [nord,sud].forEach(function(tratto){tratto.setAttribute('vector-effect','non-scaling-stroke');});
  }
  /* Nei due quadri in cui la carta è più stretta del foglio il fondo sfuma ai bordi, invece di finire con un taglio netto (21 dicembre 2026). */
  function sfuma(p,i){
    function sfumo(id,verticale,colore,passi){
      var g=el('linearGradient',{id:id,x1:0,y1:0,x2:verticale?0:1,y2:verticale?1:0},defs);
      passi.forEach(function(q){el('stop',{offset:q[0],'stop-color':colore,'stop-opacity':q[1]},g);});
      return 'url(#'+id+')';
    }
    var velata=el('mask',{id:'ig-mu-velo'+i,maskUnits:'userSpaceOnUse',x:0,y:30,width:360,height:250},defs);
    rett(velata,4,30,237,250,sfumo('ig-mu-lati'+i,false,'#fff',[[0,1],[.76,1],[.92,0],[1,0]]));
    var velo=gruppo(p.parentNode);velo.setAttribute('mask','url(#ig-mu-velo'+i+')');velo.appendChild(p);
  }
  /* Le dieci grandi vie di RM_TOPO.strade, coi loro tracciati: chiare dentro le mura, piene dalla porta in fuori. */
  var VIE_FUORI=[[0,-77.2,-211.3],[12,106.4,-203.3],[6,139.5,-178.5],[4,207.7,-55.3],[5,249,12],[9,142.4,177.6],[1,134.4,211.2],[2,-32.1,175.7],[10,-93.7,95.1],[3,-201,43]];      // via, porta; SCHEDE delle porte, RM_TOPO.porte
  function strade(z){
    var dentro=gruppo(z);dentro.setAttribute('opacity','.5');
    VIE_FUORI.forEach(function(v,n){
      var pt=topo.strade[v[0]], j0=0, b=1e9;pt.forEach(function(q,j){var d=Math.hypot(q[0]-v[1],q[1]-v[2]);if(d<b){b=d;j0=j;}});
      var fuori=pt.slice(j0+(Math.hypot(pt[j0][0],pt[j0][1])<Math.hypot(v[1],v[2])?1:0));
      linea(dentro,tracciato(pt.slice(0,j0+1)),'#b58a55',4);
      var d=tracciato([[v[1],v[2]]].concat(fuori)), sotto=linea(z,d,carta,13), via=linea(z,d,'#a8743a',7);
      [sotto,via].forEach(function(l){l.setAttribute('pathLength','1');l.setAttribute('stroke-dasharray','1 1');l.setAttribute('stroke-linecap','butt');});
      mosse[indice].push(function(t){var e=1-E.io(fase(t,700+170*n,2500+170*n));cambia(sotto,'stroke-dashoffset',e.toFixed(3));cambia(via,'stroke-dashoffset',e.toFixed(3));});
    });
  }
  /* Una freccia d'attacco grossa e piena, col bordo chiaro: cresce dalla coda verso la porta e poi spinge piano (23 dicembre 2026). Direzione sempre schematica. */
  var ROSSO_ATTACCO='#d9421c';
  function frecciaAttacco(p,a,b,w,da){
    var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ang=r1(Math.atan2(dy,dx)*180/Math.PI),ux=dx/L,uy=dy/L,hl=w*1.5,hw=w*2.3;
    var g=gruppo(p), f=linea(g,'M0 0',carta,2.8,ROSSO_ATTACCO);
    mosse[indice].push(function(t){
      var e=E.io(fase(t,da,da+650)), l=Math.max(.01,L*e), h=Math.min(hl,l*.7), off=e<1?0:-3.2*(1+Math.sin((t-da-650)/230))/2;
      mostra(g,Math.min(1,e*4)); cambia(g,'transform','translate('+r1(a[0]+ux*off)+','+r1(a[1]+uy*off)+') rotate('+ang+')');
      cambia(f,'d','M0 '+r1(-w/2)+'H'+r1(l-h)+'V'+r1(-hw/2)+'L'+r1(l)+' 0L'+r1(l-h)+' '+r1(hw/2)+'V'+r1(w/2)+'H0Z');
    });
    return g;
  }
  function tendaGota(p,x,y){var g=gruppo(p);muraCosa(g,15,x,y+9,27);return g;}      // la tenda della tavola «oggetti» (volume, luce e ombra)
  function gotiVicino(p,x,y,dir){ [[0,0,'passo1'],[12,6,'fermo'],[-10,9,'passo2']].forEach(function(v){ figurina(p,'goti',v[2],dir,x+v[0],y+v[1],30); }); }      // statuine dei Goti accanto alla freccia
  function cartina(p,i){
    var lontano=i>=11, k=lontano ? .366 : .457, x=lontano?195:168, y=lontano?121:156;
    if(i===7||i===8){k=.332;x=95;y=145;}
    if(i===7){k=.32;y=172;}      // più giù: sopra la porta resta il posto per la freccia d'attacco
    if(i===3){k=.4;x=170;y=157;}      // più piccola, per vedere le strade fuori dalle mura
    var cartaG=gruppo(p), zona=gruppo(cartaG,'translate('+x+','+y+') scale('+k+')');
    recinta(cartaG,i===3?16:4,36,i===3?322:352,239,'carta'+i);
    if(i===3)cartaG.insertBefore(rett(cartaG,16,36,322,239,'#e6dfcc'),zona);
    if(i===7||i===8)sfuma(cartaG,i);
    if(i) pezzo(zona,tracciato(m)+'Z','#e7d5be');
    terreno(zona);
    riva(zona);
    if(i===3)strade(zona);
    var circuito=gruppo(zona);
    if(i){
      linea(circuito,cinta,carta,10);
      linea(circuito,cinta,vino,6);
      if(i===1)sale(circuito,450,2350);
    }
    var et=gruppo(p);
    function luogo(a,b,n,dx,dy,lato){
      var u=x+k*a,v=y+k*b;
      richiamo(et,'M'+u+','+v+'l'+dx+','+dy);
      punto(et,u,v,3.8,vino);
      nome(et,u+dx+(lato==='end'?-4:4),v+dy+4,n,'carta',lato||'start',13.5);
    }
    if(i===0){
      /* Il giro delle mura del IV secolo a.C.: linea di Platner e Ashby (Murus Servii Tullii), porte e vie moderne attraversate dalla voce «Mura serviane» di Wikipedia, posizioni di OpenStreetMap. Aperto lungo il Tevere, dove il percorso è discusso */
      cambia(zona,'transform','translate('+(x=170)+','+(y=155)+') scale('+(k=.575)+')');
      var giro=[[-46,20],[-41,12],[-37,2],[-33,-9],[-22,-21],[-8,-19],[4,-31],[13,-44],[-2,-58],[-6,-83],[5,-101],[28,-110],[43,-116],[66,-137],[79,-155],[89,-166],[101,-167],[113,-164],[123,-121],[130.4,-113.3],[133.8,-107.4],[138,-98.9],[143,-76],[144,-58],[139,-45],[133,-36.4],[132,-16],[121,4],[119,22],[107,36],[111,48],[114,61],[101,73],[81.9,76.6],[60,83],[44,95],[38,114],[39,134],[36,150],[34,167],[16,174],[-2,167],[-10,152],[-14,138],[-21.4,136.2],[-26.9,134.1],[-36,130],[-50,130],[-61,118],[-61,104],[-54,90],[-44,76],[-42,66]];
      var ig=gruppo(zona), sotto=linea(ig,tracciato(giro),carta,10), tr=linea(ig,tracciato(giro),vino,4.4);tr.setAttribute('stroke-dasharray','11 9');tr.setAttribute('stroke-linecap','butt');
      sale(ig,300,1500);
      var re=gruppo(zona);      // i resti: Platner e Ashby; Magnanapoli, via Carducci, largo Leopardi e Santa Sabina dalla voce «Mura serviane»
      [[[137.96,-98.9],[133.8,-107.38],[130.41,-113.27]],[[-26.92,134.14],[-21.4,136.2],[-17.56,136.04]],[[11.5,-43],[14,-45]],[[77,-153],[82,-158]],[[143.5,-60],[144,-54]],[[132.6,-19],[132,-13]],[[-50,84],[-47,80]]].forEach(function(a){linea(re,tracciato(a),carta,15);linea(re,tracciato(a),vino,10);});
      sale(re,1700,2500);
      [[113,-164,'Collina',7,-7,'start'],[130.41,-113.27,'Viminale',11,-3,'start'],[133.07,-36.43,'Esquilina',11,4,'start'],[81.86,76.56,'Celimontana',9,11,'start'],[43.1,95.1,'Capena',4,19,'start'],[-42,66,'Trigemina',-9,4,'end'],[-41,12,'Carmentale',-9,-3,'end']].forEach(function(v){
        var u=x+k*v[0], w=y+k*v[1];el('circle',{cx:u,cy:w,r:3.7,fill:carta,stroke:'#23566b','stroke-width':2},et);nome(et,u+v[3],w+v[4],v[2],'carta',v[5],13);});
      richiamo(et,'M'+r1(x+k*138)+' '+r1(y-k*99)+'L268 113');nome(et,272,117,'Termini','nome','start',13);      // SCHEDE.servianetermini
      richiamo(et,'M'+r1(x-k*22)+' '+r1(y+k*137)+'L128 252');nome(et,124,257,'Aventino','nome','end',13);      // SCHEDE.servianeaventino
      nome(et,106,74,'Tevere','fiume','end');      // RM_TOPO.fiume
      sale(et,900,1900);
    }else{
      nome(et,x+18,y+9,'Roma','roma');      // TAPPE 271
      if(i===1){
        nome(et,184,121,'circa 19 km','numero');      // TAPPE 271
        nome(et,80,209,'Tevere','fiume','end');      // RM_TOPO.fiume
        sale(et,1700,2650);
      }
      if(i===3){
        VIE_FUORI.forEach(function(v){punto(et,x+k*v[1],y+k*v[2],3.6,vino);});
        [['Flaminia',121,55,'end'],['Salaria',204,53,'end'],['Nomentana',333,69,'end'],['Tiburtina',333,123,'end'],['Labicana e',305,180],['Prenestina',305,198],['Latina',290,240,'start'],['Appia',233,267,'start'],['Ostiense',158,267,'start'],['Portuense',91,257,'end'],['Aurelia',42,161]].forEach(function(v){nome(et,v[1],v[2],v[0],'carta',v[3],13);});      // RM_TOPO.strade, SCHEDE delle porte
        sale(et,1500,2600);
      }
      if(i===7){
        var campi=gruppo(et), pv=[x+k*25.5,y-k*188.6], ux=.45, uy=.89;      // posizioni: CAMPI di js/eventi.js, davanti alle porte; la direzione dell'attacco è schematica
        [[-80,-252],[30,-226],[116,-242],[180,-215],[250,-72],[292,18],[-215,-170]].forEach(function(c){tendaGota(campi,x+k*c[0],y+k*c[1]);});
        nome(et,x+k*180,y+k*-215-21,'Campi dei Goti','carta','middle',12.5);      // Procopio, Guerra gotica I 19: sette accampamenti
        frecciaAttacco(p,[pv[0]-ux*66,pv[1]-uy*66],[pv[0]-ux*8,pv[1]-uy*8],8,1300);
        gotiVicino(et,pv[0]-ux*66-26,pv[1]-uy*66+2,1);
        punto(et,pv[0],pv[1],4.6,vino);
        nome(et,pv[0]-2,pv[1]+22,'Porta Pinciana','carta','start',13.5);      // SCHEDE.portapinciana 537
        nome(p,pv[0]-ux*66+11,pv[1]-uy*66+5,'Goti di Vitige, 537','nome','start',14);      // EVENTI assedio537
        sale(et,1150,2100);
        ala(p);
      }
      if(i===8){
        var pa=[x+k*194.4,y+k*76.3], ax=.8, ay=.6;      // la direzione dell'attacco è schematica: Procopio dice solo che i Goti si fermano fuori e gli Isauri aprono la porta
        luogo(194.4,76.3,'Porta Asinaria',-15,62,'end');      // EVENTI totila546
        frecciaAttacco(p,[pa[0]+ax*70,pa[1]+ay*70],[pa[0]+ax*8,pa[1]+ay*8],8,1100);
        gotiVicino(p,pa[0]+ax*70-26,pa[1]+ay*70+2,3);
        nome(p,pa[0]+ax*70-4,pa[1]+ay*70+17,'Totila, 546','nome','start',14);      // EVENTI totila546
        sale(et,250,1200);
      }
      if(lontano){
        if(i===11)sale(et,320,1600);
        if(i===11)basilicaViva(gruppo(et,'translate('+(x-259*k)+','+(y-108*k)+') scale(.5)'));
        basilicaViva(gruppo(et,'translate('+(x-70.1*k)+','+(y+375.7*k)+') scale(-.5,.5)'));
        nome(et,85,66,'San Pietro','carta');      // TAPPE 846
        nome(et,186,263,'San Paolo','carta','start');      // TAPPE 846
        nome(et,292,223,'Mura aureliane','carta');      // SCHEDE.mura
        richiamo(et,'M246 198L269 210');
        if(i===12){
          vaticano(zona);
          nome(et,69,117,'Mura leonine','carta');      // SCHEDE.leonine 848
          richiamo(et,'M86 89L73 102');
          var chiesa=gruppo(zona), forte=gruppo(zona);
          basilicaViva(chiesa);castello(forte);
          var grande=gruppo(p);
          pianta(grande);
          mosse[i].push(function(t){
            var v=E.io(fase(t,6900,9100)), avvicina=k+v*(1.92-k);
            mostra(et,1-fase(t,6600,6900));mostra(cartaG,1-fase(t,9100,9370));
            cambia(chiesa,'transform','translate(-259,-108) scale('+((.5+.55*v)/avvicina).toFixed(4)+')');
            cambia(forte,'transform','translate(-157,-118) scale('+((.5+.5*v)/avvicina).toFixed(4)+')');
            cambia(zona,'transform','translate('+r1(x+(623-x)*v)+','+r1(y+(355-y)*v)+') scale('+avvicina.toFixed(4)+')');
            mostra(grande,fase(t,9100,9370));
          });
        }
      }
    }
  }
  /* Spaccato. Dieci unità per metro, anche sul fianco obliquo. Il nucleo basso non si muove. */
  function spaccato(p){
    var fondo=gruppo(p), alto=gruppo(p), tetto=gruppo(p), quote=gruppo(p);
    pezzo(fondo,'M35 242H215L260 216H83Z','#d4c2aa');
    rett(fondo,57,182,136,60,mattoni);
    pezzo(fondo,'M193 182l32 -18.5v60l-32 18.5Z','#785744');
    pezzo(fondo,'M57 182l32 -18.5H225L193 182Z','#d8b598');
    linea(fondo,'M57 182H193l32 -18.5','#785342',1.4);
    figura(fondo,42,242,1);
    function quota(x,y,h){linea(fondo,'M'+x+' '+y+'v'+h+'m-3 0h6M'+(x-3)+' '+y+'h6',vino,1);}
    quota(25,182,60);
    nota(fondo,26,155,'circa');      // SCHEDE.mura
    nome(fondo,26,177,'6 m','misura');      // SCHEDE.mura
    richiamo(fondo,'M197 248l32 -18.5m-4 -3l8 6M193 245l8 6');
    nome(fondo,247,252,'circa 3,7 m','misura');      // SCHEDE.mura
    function cammino(g){
      pezzo(g,'M57 182l32 -18.5H225L193 182Z','#d9b496');
      rett(g,89,158,136,6,mattoni);
      for(var i=0;i<8;i++){var x=89+18*i;rett(g,x,152,10,7,mattoni);rett(g,x,152,10,1.3,'#e1c4a4');}
      linea(g,'M57 182H193L225 163.5','#775642',1.5);
      figura(g,132,174,.96);
    }
    cammino(tetto);
    pezzo(alto,'M57 182V87H193V182Z',mattoni);
    for(var j=0;j<4;j++){
      var g=gruppo(alto,'translate('+(64+32*j)+',0)');
      linea(g,'M0 181V124a12 12 0 0 1 24 0V181Z','#704b3a',1.1,'#49362d');
      linea(g,'M-2 181V124a14 14 0 0 1 28 0V181','#c19979',3);
      pezzo(g,'M1 179L19 165H23V179Z','#896950');
      pezzo(g,'M15 130l3 -2v21l-3 2Z','#fae2ad');
    }
    /* La volta in sezione e il piano di calpestio dietro il taglio. */
    pezzo(alto,'M193 182V87l32 -18.5v95Z','#8b6550');
    pezzo(alto,'M198 179v-59c0-23 21-33 21-12v59Z','#392c27');
    linea(alto,'M198 178v-58c0-23 21-33 21-12v59','#dcb698',2);
    pezzo(alto,'M199 178l19 -11v-7l-19 10Z','#9c7a62');
    rett(alto,55,179,138,3,'#ebc48e');
    var clipR=el('clipPath',{id:'ig-mu-taglio-rialzo'},defs), taglio=el('path',{d:'M48 190V185H232V190Z'},clipR);alto.setAttribute('clip-path','url(#ig-mu-taglio-rialzo)');      /* il taglio segue la cima inclinata: fronte e fianco si scoprono insieme (23 dicembre 2026) */
    linea(quote,'M236 87v155m-3 0h6M233 87h6',vino,1);
    nome(quote,292,90,'circa 15,5 m','misura');      // SCHEDE.mura
    richiamo(quote,'M165 79L240 50H249');
    nome(quote,296,47,'Cammino','carta');      // SCHEDE.mura
    nome(quote,296,67,'di ronda','carta');      // SCHEDE.mura
    richiamo(quote,'M208 121H249');
    nome(quote,295,116,'Galleria','carta');      // SCHEDE.mura 307
    nome(quote,295,136,'coperta','carta');      // SCHEDE.mura 307
    richiamo(quote,'M177 140L202 159H250');
    nome(quote,298,157,'Feritoie','carta');      // SCHEDE.mura 307
    nome(quote,298,177,'verso fuori','carta');      // SCHEDE.mura 307
    richiamo(quote,'M191 207H249');
    nome(quote,298,202,'Muro di','carta');      // SCHEDE.mura
    nome(quote,298,222,'Aureliano','carta');      // SCHEDE.mura
    nome(p,122,263,'Lato della città','leg');      // SCHEDE.mura 307
    mosse[indice].push(function(t){
      var v=E.io(fase(t,1500,5100));
      var ya=r1(181.4-95*v),yb=r1(162.9-95*v);cambia(taglio,'d','M48 190V'+ya+'H193L225 '+yb+'L232 '+r1(yb-4.05)+'V190Z');
      cambia(tetto,'transform','translate(0,'+r1(-95*v)+')');
      mostra(quote,fase(t,5050,5700));
    });
  }
  var didascalie=[
    ['Le mura serviane: percorso ipotizzato e resti','Cerchi: alcune porte. Lo spessore è fuori scala.'],      // CERTEZZA.servianetermini, servianeaventino
    ['La cinta compare tutta insieme.'],      // SCHEDE.mura 271
    ['Le arcate vengono murate.','I due disegni non sono nella stessa scala.'],      // SCHEDE.castrense
    ['Le grandi strade escono dalle porte'],      // SCHEDE.mura 271
    ['Altezze secondo Richmond','Spaccato e figura umana a schema.'],      // SCHEDE.mura
    ['Prima due passaggi, poi uno','Schema delle porte, senza scala.'],      // SCHEDE.portaappia
    ['La porta dopo le riparazioni','Schema secondo Richmond e Todd.'],      // SCHEDE.portaappia 442
    ['La difesa del Pincio'],      // SCHEDE.portapinciana 537
    ['17 dicembre 546'],      // EVENTI totila546, SCHEDE.mura 546
    ['Rattoppo sulla faccia esterna','Schema secondo Procopio.'],      // SCHEDE.mura 547
    ['In ocra, dove lavorò ogni papa','La lunghezza del primo tratto è una scelta.'],      // SCHEDE.mura 772
    ['Le basiliche fuori dalla cinta'],      // TAPPE 846
    ['27 giugno 852  ·  La benedizione']      // SCHEDE.leonine 852, CERTEZZA.leonine
  ];
  var avviso='Tratti scomparsi ricostruiti, soprattutto sul Tevere.';      // CERTEZZA.mura
  quadri.forEach(function(q,i){
    indice=i;mosse[i]=[];
    S.battute.push({anno:q[0],testo:q[2],t:tempo});tempo+=1000*q[4];
    var g=gruppo(radice,'translate('+r1((W-360*scala)/2)+','+r1((H-318*scala)/2)+') scale('+scala+')');
    gruppi.push(g);g.style.display='none';g.setAttribute('data-quadro',i+1);
    var cartaRoma=[0,1,3,7,8,11,12].indexOf(i)>=0;
    if(cartaRoma)cartina(g,i);
    if(i===2)edifici(g);
    if(i===4)spaccato(g);
    if(i===5||i===6)porte(g,i===6);
    if(i===8)danno(g);
    if(i===9)rattoppo(g);
    if(i===10)papi(g);
    linea(g,'M12 35H348M12 276H348','#c9b799',.8);
    nome(g,180,25,q[1],'titolo',null,18);
    nome(g,180,291,didascalie[i][0],'nome',null,14);
    nota(g,180,312,cartaRoma&&i!==0?(i===7||i===8?'Direzione dell’attacco schematica. Tratti ricostruiti.':avviso):didascalie[i][1]);
  });
  var lato=S.fuori('ig-mu-postilla');
  if(!TEL&&W>600)lato.parentNode.insertBefore(lato,lato.parentNode.querySelector('.ig-comandi'));
  if(POCO)lato.hidden=true;
  indice=-1;S.dura=tempo;
  S.passo=function(t){
    var i=0;
    while(i+1<quadri.length&&t>=S.battute[i+1].t)i++;
    if(i!==indice){
      if(indice>=0)gruppi[indice].style.display='none';
      gruppi[i].style.display='';indice=i;
      lato.textContent=quadri[i][3];
    }
    var dt=t-S.battute[i].t;
    for(var j=0;j<mosse[i].length;j++)mosse[i][j](dt);
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    quadri.forEach(function(q,i){
      if(!voci[i])return;
      h('span','ig-mu-riserva',' '+q[3],voci[i]);
      if(i===4)h('span','ig-mu-riserva',' Il muro, spesso circa 3,7 metri, passa da circa 6 a circa 15,5 metri di altezza. Sopra la galleria coperta corre il cammino di ronda.',voci[i]);      // SCHEDE.mura
    });
    return document.createDocumentFragment();
  };
}

/* San Pietro, storia di un luogo (21 dicembre 2026). Ogni voce: data, titolo, racconto, nota, avvertenza, durata in secondi. Struttura di «Le mura di Roma».
   I quadri 11 e 12 escono dal periodo della pagina: le date vengono dal sito della Fabbrica di San Pietro (basilicasanpietro.va), letto il 21 dicembre 2026. */
var LUOGO={
  titolo:'San Pietro, storia di un luogo',      // SCHEDE.pietro
  invito:'Scopri la storia in 12 quadri',      // LUOGO.quadri
  sotto:'Dal circo di Nerone alla basilica di oggi',      // SCHEDE.circonerone, SCHEDE.pietro
  fonte:'Per la ricostruzione del circo, del mausoleo circolare e delle aree funerarie abbiamo usato gli studi di Liverani (2025), Vollmer (2019) e De Santis (2019), oltre ai materiali pubblicati da Turismo Roma e dai Musei Vaticani. Per l’antica basilica, le fonti principali sono il Liber Pontificalis, gli studi di Krautheimer e Frothingham e la pianta di Tiberio Alfarano del 1590. Per gli avvenimenti dell’800 e dell’846, gli Annali del regno dei Franchi, gli Annali di San Bertino e il Liber Pontificalis. Secondo Rodolfo Lanciani, il fianco meridionale dell’antica basilica poggiava sulle strutture murarie del circo. Gli scavi archeologici del Novecento hanno messo in discussione questa lettura. Non ne abbiamo consultato direttamente le pubblicazioni originali. Le posizioni e le dimensioni degli edifici nelle piante antiche sono indicative. Per rendere più leggibile l’evoluzione del complesso, alcuni edifici circostanti, fra cui il mausoleo di Onorio e i monasteri, non sono rappresentati. Per la basilica attuale abbiamo usato il sito ufficiale della Fabbrica di San Pietro. La scala della pianta attuale è calcolata sulla lunghezza di 218 metri, portico compreso (Italia.it); la forma della piazza viene da OpenStreetMap. Fotografia di Karelj (2011), pubblico dominio. Pianta attuale di Grikkorio, da Etienne (Li), adattata: ruotata, senza numeri, con altri colori e con il segno dell’altare maggiore. La pianta originale e il suo adattamento hanno licenza CC BY-SA 3.0. Base cartografica © OpenStreetMap contributors (ODbL). Dati altimetrici SRTM (NASA).',      // SCHEDE.circonerone, rotondavaticana, necropolivaticana, necropolitrionfale, pietro, leonine; Wikimedia Commons, pagine dei due file lette il 21 dicembre 2026
  quadri:[
    ['I secolo','Prima della basilica','L’imperatore Caligola fa costruire un circo nei giardini appartenuti a sua madre Agrippina. Al centro della pista, lungo la «spina» che separa i due rettilinei, viene innalzato un obelisco proveniente dall’Egitto. Anche Claudio e Nerone utilizzano il circo per i loro spettacoli.','La lunghezza del circo e la posizione delle porte da cui partivano i carri sono ancora oggetto di discussione.','Le estremità del circo sono sfumate perché non ne conosciamo con certezza la lunghezza né la posizione delle porte di partenza. Non sono stati trovati resti sicuri di un circo in muratura. Alcuni studiosi pensano che fosse costruito, almeno in parte, con materiali leggeri come il legno. Il disegno segue questa ipotesi.',18],      // SCHEDE.circonerone, CERTEZZA.circonerone
    ['II secolo – 235','Che cosa resta del circo?','Nella seconda metà del II secolo il circo, ormai abbandonato, viene utilizzato come area funeraria. Durante il regno di Caracalla, uno strato di terra ricopre le tombe sorte sulla pista. Nel 235 l’obelisco è ancora in piedi e accanto a esso sorge un mausoleo a pianta circolare.','Altre tombe occupano il pendio a nord del circo. Lungo la via Trionfale, i monumenti funerari sono distribuiti su più livelli del terreno.','La data di costruzione del mausoleo circolare è discussa. Il modello segue gli studi che lo attribuiscono all’età severiana (193–235). Non sappiamo a chi fosse destinato. È lo stesso edificio che nel quadro 5 diventa una chiesa.',18],      // SCHEDE.circonerone 150 e Caracalla, rotondavaticana, necropolivaticana, necropolitrionfale
    ['IV secolo','Quando nasce la prima basilica?','Il Liber Pontificalis, un’antica raccolta di biografie dei papi, attribuisce la costruzione della basilica all’imperatore Costantino, senza indicarne la data. Il modello adotta la cronologia più antica tra quelle proposte dagli studiosi: i lavori iniziano nel 320 e la chiesa è in uso dal 333.','Krautheimer colloca l’inizio dei lavori fra il 319 e il 322. Ruysschaert propone come data della consacrazione il 18 novembre 333, che altri studiosi ritengono invece frutto di una tradizione medievale. Secondo Bowersock e Logan, i lavori iniziano sotto l’imperatore Costante, figlio di Costantino, e la consacrazione avviene nel 357.','Per costruire la basilica, parte della necropoli viene interrata. L’edificio sorge attorno al luogo venerato dalla tradizione cristiana come sepoltura dell’apostolo Pietro.',18],      // SCHEDE.pietro 320, CERTEZZA.pietro, SCHEDE.necropolivaticana 320
    ['Dal 333 nel modello','Cinque porte, cinque navate','Attraversato l’atrio, i fedeli entrano nella basilica attraverso cinque porte. All’interno, quattro file di colonne dividono lo spazio in cinque navate. In fondo alla chiesa, davanti all’abside, si trova il luogo venerato come tomba dell’apostolo Pietro.','Secondo Krautheimer, in origine i lati lunghi dell’atrio sono privi di portici. Le dimensioni riportate nella pianta sono indicative.','La ricostruzione si basa sulla pianta di Tiberio Alfarano del 1590 e sulla descrizione di Frothingham, che indica un totale di ottantotto colonne. La pianta è di oltre dodici secoli più tarda: non tutto ciò che mostra risale per forza alla prima basilica. La data del 333 corrisponde alla cronologia adottata dal modello.',16],      // SCHEDE.pietro la pianta, 478 e 800
    ['Fra V e VI secolo','Un atrio al riparo dalla pioggia','Secondo Krautheimer, papa Simplicio avvia la costruzione dei portici lungo i lati maggiori dell’atrio. Papa Simmaco porta a termine i lavori. I fedeli possono ora attraversare il cortile camminando al riparo dalla pioggia.','Il modello colloca i lavori fra il 478 e il 500. Sono due anni scelti da noi: Simplicio è papa dal 468 al 483, Simmaco dal 498 al 514. Secondo il Liber Pontificalis, Simmaco trasforma inoltre l’antico mausoleo circolare nella chiesa di Sant’Andrea.','Prima di diventare una chiesa, il mausoleo viene rifatto in una forma nuova, ma la data di questo intervento è incerta. La maggior parte degli studiosi lo colloca intorno al 400, altri già in età costantiniana. Il modello adotta la data del 400.',16],      // SCHEDE.pietro 478 e 500, rotondavaticana 400 e 500, andreapietro
    ['625–638','Un tetto di bronzo','Con il permesso dell’imperatore Eraclio, papa Onorio I fa ricoprire il tetto della basilica con tegole di bronzo. Secondo il Liber Pontificalis, le tegole provengono da un edificio indicato come il «tempio chiamato di Roma».','L’identificazione di questo edificio è incerta: anche il tempio di Venere e Roma aveva un nome simile. Il modello segue l’interpretazione di Platner e Ashby, secondo cui si tratta della vicina basilica di Massenzio, presso il Foro Romano. Le nuove tegole compaiono nel modello nel 630.','L’aspetto della copertura in bronzo è frutto di una ricostruzione.',15],      // SCHEDE.pietro 630, CERTEZZA.tegolepietro
    ['VIII secolo','L’acqua torna nell’atrio','Secondo il Liber Pontificalis, la fontana dell’atrio è rimasta senz’acqua per vent’anni. Papa Adriano I fa riparare l’acquedotto della Sabbatina, identificato con l’antica Aqua Traiana. L’acqua torna così ad alimentare la fontana davanti alla basilica.','La fontana è protetta da una copertura di bronzo sostenuta da otto colonne di marmo. Le fonti danno il numero delle colonne, non la loro disposizione: la forma è schematica.','La presenza della grande Pigna di bronzo nell’atrio è documentata con certezza soltanto dal XII secolo. Il modello la colloca nella fontana dal 755: alcuni studiosi pensano che sia arrivata negli anni di papa Stefano II (752–757), che fece coprire la fontana. In questo disegno si è preferito non rappresentarla.',16],      // SCHEDE.pietro 761 e 780, SCHEDE.pigna 752-757 e 1159-1181, CERTEZZA.pigna
    ['25 dicembre 800','Carlo Magno incoronato imperatore','È il giorno di Natale dell’anno 800. Secondo gli Annali del regno dei Franchi, durante la messa Carlo Magno si rialza dopo aver pregato davanti alla tomba di Pietro. Papa Leone III gli pone sul capo una corona. Il popolo lo acclama imperatore dei Romani.','Gli Annali registrano la cerimonia sotto l’anno 801 perché, secondo il sistema di datazione adottato dal cronista, il nuovo anno comincia il giorno di Natale.','Il disegno segue l’ordine degli eventi raccontato dagli Annali. Posizioni, gesti, vesti, altare e forma della corona sono una ricostruzione schematica.',17],      // TAPPE 800 testo e voci, SCHEDE.pietro 800
    ['Agosto 846','Il saccheggio della basilica','San Pietro si trova ancora fuori dalle mura che proteggono Roma. Nell’agosto dell’846, gruppi di incursori musulmani, chiamati Saraceni nelle fonti medievali, saccheggiano la basilica. Secondo gli Annali di San Bertino, portano via persino l’altare posto sopra la tomba di Pietro.','La flotta parte forse dalla Sicilia o dall’Africa settentrionale. Gli studiosi discutono se l’altare sia stato effettivamente asportato.','Secondo il Liber Pontificalis, gli incursori sbarcano presso Ostia e avanzano verso Roma con le navi, a piedi e a cavallo. i Romani vanno incontro agli incursori in un’area chiamata Campo di Nerone. Il racconto della fonte si interrompe senza chiarire l’esito dello scontro.',22],      // TAPPE 846 testo e voci, EVENTI.saraceni846, SCHEDE.pietro 846
    ['848–852','San Pietro dentro le mura','Nell’848 papa Leone IV avvia la costruzione di una nuova cinta muraria per proteggere San Pietro e gli edifici circostanti. Il 27 giugno 852 le nuove mura vengono solennemente benedette. Nasce così la Città Leonina, che prende il nome dal pontefice.','Il percorso del tratto meridionale delle mura è in parte ipotetico.','Il tracciato meridionale è ricostruito collegando i punti di cui conosciamo la posizione. La storia completa delle fortificazioni è illustrata nell’infografica «Le mura di Roma».',17],      // SCHEDE.leonine 848 e 852, CERTEZZA.leonine, TAPPE 852
    ['1506–1667','Una nuova San Pietro','Il 18 aprile 1506 papa Giulio II posa la prima pietra della nuova basilica. Nel 1586 Sisto V decide di trasferire l’antico obelisco nello spazio davanti alla chiesa. L’impresa è diretta dall’architetto Domenico Fontana. Il 18 novembre 1626 viene consacrata la nuova basilica di San Pietro. Nel 1667 Gian Lorenzo Bernini completa la piazza, con l’obelisco al centro.','L’antica basilica viene progressivamente demolita fra il 1506 e il 1606, mentre procede la costruzione del nuovo edificio.','Le due chiese e la piazza hanno lo stesso orientamento e, con buona approssimazione, la stessa scala. Il tratteggio rosso indica l’ingombro della chiesa antica, con la tomba di Pietro nello stesso punto. Le fasi del cantiere e il percorso dell’obelisco sono schematici: la demolizione comincia dal lato dell’abside, mentre una parte della navata resta in uso ancora per decenni.',24],      // basilicasanpietro.va: «La Basilica», «Santa Messa per la Solennità della Dedicazione»; virtual.basilicasanpietro.va: iscrizione di piazza dei Protomartiri; CERTEZZA.pietro
    ['Oggi','Dov’è oggi l’obelisco del circo?','L’obelisco che un tempo sorgeva nel circo di Nerone si trova oggi al centro di piazza San Pietro. La basilica rinascimentale e barocca ha sostituito quella di età romana, ma sotto l’altare maggiore si conserva ancora il luogo venerato come tomba dell’apostolo Pietro.','La pianta della basilica attuale mantiene lo stesso orientamento di quella antica.','',17]      // basilicasanpietro.va: «La Piazza», «La Tomba di San Pietro»
  ]
};
/* La pianta attuale di San Pietro: i pieni e le linee sottili. Grikkorio, «San pietro in vaticano (con numeri).svg», da Etienne (Li), Wikimedia Commons, CC BY-SA 3.0; numeri tolti e coordinate arrotondate al decimo. */
var PIANTA_OGGI=['M363.1 68.2v.7c-.1 1.4-.6 2.5-1.5 3.4-1 .9-2 1.3-3.3 1.4h-.3c-1.4-.1-2.4-.5-3.4-1.4-.9-.9-1.4-2-1.5-3.4v-.7h-12.5v5h-29v-7l-30.1-30.1h-7.7l-8.5-8.6c-1 .8-2 1.2-3.2 1.1-.6 0-1.2-.1-1.8-.2-.8-.2-1.6-.6-2.3-1.3-1-1.1-1.5-2.2-1.5-3.6 0-1.3 .5-2.4 1.4-3.4-.1 0-.1 0-.1-.1-8.6-7.6-18.7-11.9-30.3-12.9 0 1.3-.5 2.4-1.4 3.4-1 .9-2.1 1.4-3.4 1.4h-.2c-1.4 0-2.5-.5-3.4-1.4-1-1-1.4-2.1-1.5-3.4-11.7 .9-22 5.2-30.6 12.9l-.1 .1c.6 .9 1 1.9 1.2 2.8v1c0 .9-.1 1.6-.5 2.3-.2 .4-.5 .8-.8 1.2l-.2 .2c-1 .8-2.1 1.3-3.4 1.3-1.2 0-2.3-.4-3.2-1.1-.1-.2-.2-.3-.4-.4l-8.8 9h-7l-30.1 30v7h-29v-5h-12.5v.8c-.1 1.3-.6 2.4-1.5 3.3-1 .9-2 1.4-3.4 1.4h-.3c-1.3 0-2.3-.5-3.3-1.4-.8-.9-1.3-2-1.5-3.3v-.8h-11.5v13.7c1.2 0 2.3 .5 3.2 1.4 .9 1 1.3 2.1 1.4 3.4v.3c-.1 1.3-.5 2.4-1.4 3.3s-2 1.4-3.2 1.5v12.4h4v28.1h-7l-29.9 30v9.5c-1.5 .8-2.8 1.6-4.2 2.5-1.8 1.3-3.5 2.5-5.1 4 .9 1 1.4 2.1 1.4 3.5-.1 1.3-.5 2.4-1.4 3.3-.5 .5-.9 .8-1.4 1-.6 .4-1.3 .5-2.1 .6-1.4-.1-2.5-.5-3.5-1.4-4.3 5-7.5 10.3-9.6 16.1-1.2 3-2 6.2-2.6 9.4-.3 1.8-.5 3.8-.6 5.8 1.3 0 2.4 .5 3.3 1.5 1 .9 1.4 2.1 1.5 3.6-.1 1.3-.5 2.4-1.5 3.4-.9 .8-2 1.3-3.3 1.4 .1 2 .5 3.9 .8 5.9 1.1 5.7 2.9 10.9 5.7 15.8 .2 .4 .4 .9 .7 1.2 1.6 2.7 3.4 5.4 5.6 7.9 .9-1 2.1-1.5 3.4-1.5 .8 0 1.6 .2 2.2 .5 .5 .3 .9 .6 1.4 1 .8 1 1.3 2.1 1.3 3.4s-.5 2.5-1.3 3.6c1.5 1.3 3.1 2.5 4.8 3.6 1.3 1 2.8 1.9 4.3 2.7v9.5l6.1 6.2h-31.5v.5l2.3 4.5h21.1v2h2.1v-2h10.9v2h2.3l7.3-7.3v-1.5l8.2-8.2 .3-6h17v5h4.5l6.5-3.8v-18.2h-41.9l-9.1-4.4-3 1.9c-.7 .2-1.4 .3-2.1 .3-1.3 0-2.5-.5-3.4-1.3-.1-.2-.2-.2-.2-.4-.9-1-1.3-2.1-1.4-3.2 .1-.9 .4-1.8 .8-2.6-2.4-3.4-4.2-7.2-5.3-11.2-.5-2.1-1-4.3-1.2-6.6h-.8c-1.2-.2-2.3-.7-3.2-1.4-1.1-1-1.7-2.1-1.8-3.6 .1-1.4 .7-2.5 1.8-3.4 .9-.8 2-1.2 3.2-1.3 .4-.1 .7-.1 1-.1 0-.7 .2-1.4 .3-2.1 .2-1.1 .4-2.1 .7-3.1 1-3.4 2.4-6.5 4.2-9.4 .5-.7 1-1.5 1.5-2.3-.2-.2-.2-.3-.4-.5-.5-.8-.8-1.6-.8-2.5v-.1l.5-1.7c.2-.6 .5-1.2 1.2-1.9 .9-.8 2-1.3 3.3-1.3 .5 0 1.1 0 1.6 .2 .1 .1 .3 .1 .5 .2l.1 .1 2.9 1.7 9.1-4.3h41.9v-18.1l-6.2-3.6h-4.9v5h-13.8v-7h-3.3c-.4 .8-.9 1.6-1.6 2.3-1.4 1.3-3.1 2-5.1 2-1.9 0-3.6-.7-5-2-1.3-1.4-2.1-3.1-2.1-5 0-.8 .1-1.6 .4-2.3 0-.1 0-.2 .1-.2v-.3c.4-.9 1-1.6 1.6-2.3 .2-.2 .4-.4 .7-.6 1.2-1 2.7-1.5 4.3-1.5 2 0 3.7 .7 5.1 2.1 .8 .8 1.3 1.8 1.7 2.8h3.2v-7h13.8v5h4.6l6.4-3.8 .1-18.4h-3v-10.9h-6v-21h6v-14h13v-7h21v7h12.9v3h17.5l3.5-7v-4h-5.1v-16h19.1v16h-5v4l3.5 7h18.5v-42l4.3-8.4-.7-.6c-1.1-1-1.6-2.3-1.6-3.9 0-1.5 .7-2.9 1.9-4.1 1-1 2.3-1.5 3.8-1.5h.1c1.2 0 2.4 .4 3.4 1 1.9-1.7 4.1-3.2 6.3-4.4 2.9-1.5 6.2-2.5 9.6-3v-.7c0-1.4 .4-2.5 1.4-3.5 .9-.9 2-1.4 3.4-1.4h.3c1.2 0 2.3 .5 3.3 1.4 .9 1 1.4 2.1 1.4 3.4v.7c3.5 .5 6.8 1.5 9.7 2.9 2.3 1.1 4.4 2.6 6.5 4.3 .1-.1 .2-.1 .3-.1v-.1l.5-.3 .3-.1c.7-.2 1.3-.4 2.1-.4h.1c1.5 0 2.8 .5 3.9 1.5l.1 .3c.8 .8 1.4 1.7 1.6 2.7l.1 1v.2l-.1 1.1c-.2 1-.7 2-1.5 2.8l-.3 .2s0 .1 .1 .2c.2 .5 .4 1 .6 1.4v.3l3.1 6.9v42h18.5l3.5-7v-4h-5v-16h19.2v16h-5.2v4l3.5 7h17.5v-3h13v-7h21v7h13v14h6v21h-6v10.9h-3l.1 18.4 6.4 3.7h4.6v-5h13.8v7h3.2c.4-1 .9-1.9 1.7-2.7 1.4-1.4 3.1-2.1 5.1-2.1 1.6 0 3.1 .5 4.3 1.5 .3 .1 .5 .4 .7 .6 .6 .6 1.2 1.4 1.6 2.2v.3c.1 .1 .1 .1 .1 .2 .3 .8 .4 1.5 .4 2.3 0 2-.8 3.6-2.1 5-1.4 1.4-3.1 2.1-5 2.1-2 0-3.7-.7-5.1-2.1-.7-.7-1.2-1.5-1.6-2.3h-3.3v7h-13.8v-5h-4.9l-6.2 3.6v18.2h41.9l9.1 4.3 2.9-1.7 .1-.1c.2-.1 .4-.2 .5-.2 .5-.2 1-.3 1.6-.3 1.3 0 2.4 .5 3.3 1.4 .6 .6 1.1 1.2 1.3 1.8l.3 1.8c0 1-.2 1.8-.7 2.5-.1 .2-.3 .4-.4 .6 .6 .9 1.1 1.7 1.7 2.5 1.8 2.9 3.1 5.9 3.9 9.1 .4 1.1 .6 2.1 .8 3.2 .2 .6 .2 1.4 .3 2.1h.9c1.3 .1 2.4 .6 3.3 1.3 1.2 1 1.7 2.2 1.7 3.7 0 1.3-.5 2.4-1.7 3.3-.9 .8-2 1.3-3.3 1.5h-.7c-.3 2.3-.6 4.6-1.3 6.8-1.1 3.9-2.8 7.6-5.2 11 .4 .7 .7 1.6 .7 2.5 0 1.4-.5 2.4-1.3 3.4 0 0-.1 .1-.2 .1-1 1-2.1 1.4-3.4 1.5-.7 0-1.4-.1-2.1-.4l-3-1.9-9.1 4.4h-41.9l.1 9.3 .1 9.1h.1l6.2 3.6h4.5l.2-4.7h13.8v7h3.2c.2-.4 .3-.7 .5-1 .3-.6 .7-1.2 1.3-1.8 1.4-1.4 3-2.1 5-2.1 1.7 0 3.1 .5 4.4 1.5 .2 .2 .5 .4 .6 .6 .7 .7 1.2 1.4 1.6 2.3 .1 0 .1 .1 .1 .3v.2c.3 .6 .4 1.4 .4 2.1v.2c0 1.9-.7 3.6-2.1 5-1.3 1.3-3 2-5 2s-3.6-.7-5-2c-.8-.7-1.3-1.5-1.6-2.3h-3.4v7h-13.8v-5h-4.8l-6.2 3.6v18.4h3v11h6v21h-6v14h-13v7h-21v-7h-12.7l-.3-2h-10v35h10v-14h5.5v-.2h.3v-4.8h36.2v5h5v26c1.5 0 2.7 .5 3.6 1.4 .2 .2 .5 .6 .7 .8 .5 .8 .7 1.7 .7 2.8 0 1-.2 1.7-.7 2.5-.2 .3-.5 .6-.7 .9-.9 .9-2.1 1.4-3.6 1.4v26.2h-5v4.9h-36.2v-4.8h-.3v-.2h-5.5v-14h-10v35h2v-5.3h23v12.4c1.5 .1 2.7 .6 3.7 1.6 1.1 1.1 1.6 2.5 1.6 4.1s-.5 2.9-1.6 4c-1 1-2.2 1.6-3.7 1.8v10.1h-23v-5h-2v16.3l6 .1c.5-1 1.1-1.9 1.8-2.6 1.9-1.8 4.2-2.8 6.9-2.8 2.6 0 4.9 1 6.8 2.8 1.8 1.9 2.8 4.2 2.8 6.8 0 2.7-1 5-2.8 6.9-1.9 1.9-4.2 2.8-6.8 2.8-2.7 0-5-.9-6.9-2.8-.6-.7-1.2-1.5-1.6-2.2h-6.2v16.2h2v-6.2h23v11.5c1.5 0 2.8 .6 3.9 1.7s1.6 2.5 1.6 4c0 1.1-.2 2.1-.7 3-.3 .4-.5 .7-.9 1.1-1.1 1-2.4 1.6-3.9 1.7v12h-23v-6.3h-2v14h-8v11.3h40.3v7h5v-5.3h12.7v-10.7h-7v-5h-6v-37h5v-12.7c-1.3 0-2.5-.5-3.5-1.5-1-.9-1.4-2-1.5-3.3v-.3c.1-1.3 .5-2.4 1.5-3.4 1-.9 2.2-1.4 3.5-1.4v-12.4h-5v-27h13c0-1.3 .5-2.6 1.5-3.5 1-.9 2.2-1.4 3.6-1.4 1.4 0 2.4 .5 3.4 1.4 1 .9 1.5 2.2 1.5 3.5h13v-12.8c-1.3 0-2.5-.5-3.5-1.4-1-1-1.4-2.1-1.5-3.4 .1-1.5 .5-2.7 1.5-3.6 1-1 2.2-1.5 3.5-1.5v-12.3h-5v-45.2h10v-12.8c-1.3 0-2.5-.5-3.5-1.4-1-1-1.4-2.2-1.5-3.7 .1-1.3 .5-2.4 1.5-3.3 1-1 2.2-1.5 3.5-1.5v-13h-4v-28h7l29.6-29.5 .2-.8 .2-4.7v-4.9c1.4-.8 2.8-1.8 4.3-2.7 1.6-1.1 3.2-2.4 4.7-3.7-.8-1.1-1.3-2.2-1.3-3.6 0-1.3 .5-2.5 1.5-3.5 .3-.3 .8-.6 1.1-.8 .7-.3 1.5-.5 2.3-.6 1.4 0 2.5 .5 3.4 1.5 2.1-2.4 4-4.9 5.5-7.6 .3-.5 .6-1 .8-1.5 2.7-4.8 4.7-10 5.7-15.5 .3-2 .7-4.1 .8-6.1-1.3-.1-2.4-.6-3.3-1.5-1-1-1.4-2-1.5-3.4 .1-1.5 .5-2.6 1.5-3.6s2-1.4 3.3-1.5c-.1-2-.3-3.9-.6-5.8-.6-3.2-1.4-6.2-2.4-9.1-2.3-5.8-5.5-11.3-9.8-16.3-1 .8-2.2 1.3-3.5 1.3-.7 0-1.5-.1-2.2-.5-.3-.2-.8-.6-1.3-1-.9-1-1.3-2.1-1.4-3.4 0-1.4 .5-2.5 1.4-3.4-1.6-1.5-3.3-2.8-5.1-4-1.4-.9-2.7-1.8-4.1-2.5v-9.6l-30-29.9h-7v-28.1h4v-12.4c-1.2-.2-2.3-.7-3.1-1.5-1-.9-1.4-2-1.5-3.4v-.2c.1-1.3 .5-2.4 1.5-3.4 .8-.9 1.9-1.4 3.1-1.4v-13.7zM172.7 136.6c-.1 1.9-1 3.5-2.3 4.9-1.6 1.6-3.5 2.4-5.8 2.4-2.2 0-4.2-.8-5.8-2.4-1.3-1.4-2.1-3-2.2-4.9-.1-.1-.1-.1-.1-.3h-17.5v18.6c1.7 .2 3.3 1 4.6 2.4 .5 .4 .9 .8 1.1 1.3 .9 1.2 1.3 2.7 1.3 4.4v.8c-.1 1.9-.9 3.5-2.4 5-1.3 1.3-2.9 2-4.6 2.2v18.3h26l6.9-6.8-.5-.5c-1.1-1.4-1.7-3-1.7-4.9 0-.6 0-1.2 .2-1.8 .3-1.5 1.1-2.8 2.2-4 .2-.2 .4-.3 .5-.5 1.5-1.3 3.3-1.8 5.4-1.9 1.8 .1 3.4 .6 4.7 1.7l.5 .5 7.8-7.8v-27h-18.3zM233.7 200.5h-22v21h22zM307.1 136.6v-.2h-17.5v.2c-.1 1.9-1 3.6-2.3 5-1.6 1.5-3.5 2.4-5.8 2.4-2.2 0-4.2-.9-5.7-2.4-1.5-1.4-2.2-3.1-2.4-5-.1 0-.1-.1-.1-.2h-18.2v27l7.8 7.7 .4-.5c1.4-1.1 3-1.6 4.8-1.6 2.1 0 3.9 .6 5.4 1.8 .1 .2 .3 .4 .5 .6 1.1 1.1 1.9 2.5 2.2 4 .1 .6 .2 1.1 .1 1.7 0 1.9-.5 3.5-1.5 4.9l-.5 .5 6.8 6.9h26v-18.3c-1.8-.2-3.3-1-4.6-2.3-1.4-1.4-2.2-3-2.4-5v-.8c0-1.6 .4-3.1 1.2-4.4 .3-.4 .7-.8 1.2-1.3 1.3-1.3 2.8-2.1 4.6-2.3zM164.7 253.5h-26v18.3c1.8 .2 3.4 .9 4.7 2.2 1.4 1.5 2.2 3.1 2.3 5v2c-.1 1.1-.6 2.3-1.2 3.2-.3 .4-.6 .9-1.1 1.3-1 1.1-2.2 1.8-3.4 2.1-.4 .2-.9 .2-1.3 .3v18.6h17.5c.2-2 .9-3.8 2.4-5.2 1.5-1.6 3.5-2.4 5.8-2.4 2.2 0 4.2 .8 5.7 2.4 1.5 1.4 2.3 3.2 2.4 5.2l18.2-.3v-26.7l-7.7-7.8-.5 .5c-1.4 1.1-2.9 1.6-4.8 1.7-2.1-.1-3.8-.6-5.3-1.9-.2-.2-.3-.4-.5-.5-1.2-1.2-1.9-2.5-2.3-4-.1-.6-.1-1.2-.1-1.8 0-1.9 .6-3.5 1.6-4.9l.5-.5zM276.1 265.6c0 .7 0 1.2-.1 1.8-.4 1.5-1.1 2.9-2.2 4-.2 .2-.5 .4-.6 .6-1.5 1.2-3.2 1.8-5.3 1.8-1.8 0-3.4-.5-4.8-1.7l-.5-.5-7.7 7.8v26.7l18.2 .3c.2-2 1-3.8 2.4-5.2 1.6-1.6 3.5-2.4 5.8-2.4 2.2 0 4.2 .8 5.8 2.4 1.4 1.4 2.2 3.2 2.2 5.2l17.5-.3v-18.3c-.3 0-.6 0-1-.2-1.3-.3-2.5-1.1-3.6-2.1-.4-.5-.8-.9-1.1-1.4-.8-1.2-1.3-2.7-1.3-4.3v-.8c.2-2 1-3.6 2.4-5s2.9-2.1 4.6-2.3v-18.3h-26l-6.8 6.9 .5 .5c1.1 1.3 1.6 3 1.6 4.8zM190.7 350.5h-17v35h17zM271.6 350.5h-17v35h17zM258.9 419.5v29.7h12.9v-29.7zM271.9 483.4h-12.9v29.7h12.9v-29.7zM186.7 449.2v-29.7h-13v29.7zM186.7 483.4h-13v29.7h13zM88.5 284.5h-4.8v5h-14.8l-3.1-3.2-11.1 11.2h-6.1v2h-10.9v-2h-2.1v2h-16.8l2 4 39.8-.2 7.1 7.2h7v28h-4v13c1.3 0 2.5 .5 3.5 1.5 1 .9 1.4 2 1.5 3.3-.1 1.5-.5 2.7-1.5 3.7-1 .9-2.2 1.4-3.5 1.4v12.8h-32.5l2.4 4.8h33.8v1.2h17.3v-8.7h5v-5h36.2v4.8h.3v.2h5.4v14h10v-35h-10l-.2 2h-12.7v7h-21v-7h-13v-14h-6v-21h6v-11h3v-18.4zM44.5 386.7l2.4 4.8h33.8v27.6l-5 .3v12.3c1.3 0 2.5 .5 3.5 1.5 1 .9 1.4 2 1.5 3.4-.1 1.5-.5 2.6-1.5 3.6-1 .9-2.2 1.4-3.5 1.4v12.8h13c0-1.3 .5-2.6 1.5-3.5 1-.9 2-1.4 3.4-1.4s2.6 .5 3.6 1.4c1 .9 1.5 2.2 1.5 3.5h13v27h-5v12.4c1.3 0 2.6 .5 3.5 1.4 1 1 1.4 2.1 1.5 3.4v.3c-.1 1.3-.5 2.4-1.5 3.3-.9 1-2.2 1.5-3.5 1.5v12.7h5v37h-6v5h-7v10.7h12.7v5.3h5v-7h40.2v-11.3h-8v-14h-2v6.3h-22.9v-12c-1.5-.1-2.8-.7-3.9-1.7-.3-.4-.6-.7-.8-1.1-.6-.9-.8-1.9-.8-3 0-1.5 .5-2.9 1.6-4s2.4-1.7 3.9-1.7v-11.5h22.9v6.2h2v-16.2h-6.1c-.4 .7-1 1.5-1.6 2.2-1.9 1.9-4.2 2.8-6.9 2.8-2.6 0-4.9-.9-6.8-2.8-1.8-1.9-2.8-4.2-2.8-6.9 0-2.6 1-4.9 2.8-6.8 1.9-1.8 4.2-2.8 6.8-2.8 2.7 0 5 1 6.9 2.8 .7 .7 1.4 1.6 1.8 2.6l5.9-.1v-16.3h-2v5h-22.9v-10.1c-1.4-.2-2.7-.8-3.7-1.8-1-1.1-1.6-2.4-1.6-4s.6-3 1.6-4.1c1-1 2.3-1.5 3.7-1.6v-12.4h22.9v5.3h2v-35h-10v14h-5.4v.2h-.3v4.8h-36.2v-4.9h-5v-26.2c-1.5 0-2.7-.5-3.6-1.4-.2-.3-.5-.6-.7-.9-.4-.8-.7-1.5-.7-2.5 0-1.1 .3-2 .7-2.8 .2-.2 .5-.6 .7-.8 .9-.9 2.1-1.4 3.6-1.4v-12h-17.3v1.2h-29.9zM186.7 548.4h-13v7.7h-8v11.3h26v-11.3h-5zM200.7 556.1v11.3h17v-11.3zM227.7 556.1v11.3h18v-11.3zM271.6 548.4h-13v7.7h-5v11.3h26v-11.3h-8zM34.4 564.1l1.1 6.2 1.4 8.8h32.8v-10h12.7v-10.7h-5v-5h-5.5l-10.7 10.7zM16.3 570.3l-1-6.2h-7.6l11.9 73h7.1l-8-48.3h-.4c-1 0-1.9-.4-2.7-1.2-.2-.2-.3-.4-.5-.7-.4-.5-.6-1.1-.6-1.9v-.1c.1-.9 .5-1.8 1.1-2.5 .8-.6 1.5-1 2.5-1zM82.4 600.1h-12.7v-9.7h-30.9l8.6 52.5h7.3l-6.1-37.8h11.1l11.2 11.3h6.5v-4.8h5v-6.2zM116.5 595.1h-5v5h-12.7v11.5h7v7.8h10.7v-5h25v7h12.2v-19h-37.2zM329.1 614.4v5h10.8v-7.8h7v-11.5h-12.8v-5h-5v7.3h-37.2v19h12.2v-7h25zM254.9 602.4v22.2h10.7v-1.5h10.3v-20.7zM244.2 602.4h-10.2v22.2h10.2zM211.7 624.6v-22.2h-10.2v22.2zM190.7 624.6v-22.2h-21v20.7h10.3v1.5h10.7zM408.6 550.6v-13.2l-10.8 4.2v22.5h-13.9l-10.8-10.7h-5.5v5h-5v10.7h12.8v10h32.7l2.2-12.6 .3-2.4h-2v-9.3zM369.1 600.1h-6.4v11.5h5v4.8h6.5l11.3-11.3h11.1l-6.2 37.8h7.3l8.7-52.5h-30.9v9.7zM434.4 542.4l-.7 4.2-1.3 8.2-.7 4.3-.9 5.1-.4 2.3-2.5 14.9c.8 .1 1.5 .5 2.2 1 .7 .8 1.1 1.6 1.1 2.6 0 1.1-.4 1.9-1.1 2.6-.8 .8-1.7 1.2-2.7 1.2h-.4l-8 48.3h7.1l16.2-99.2h-7.1z',
  'M91.7 385.5v-5.3M74.4 385.5v-5.3M44.5 386.7l-3.9-7.7M83.7 284.5v-9M48.6 297.5v-4M65.8 286.3l-4.3-4.3M182.4 272.2l-10.9-11.9M37.7 293.5v4M35.6 293.5v4M18.8 299.5l-4.3-8M88.2 284.5v-9M67.7 160.5v5M88 167.5v-9M83.6 167.5v-9M69.8 165.5v-5M200.7 556.1h-9M168.7 82.4h-9M200.7 567.4h-9M227.7 556.1h-10M227.7 567.4h-10M159.7 86.4h9M262.9 171.1l11.4 11.4M288.9 567.4h-9.2M288.9 556.1h-9.2M329.1 595.1v-20.7M253.7 556.1h-8M253.7 567.4h-8M183.2 171.1l-11.3 11.4M285.6 82.2h-9M15.3 564.1h19.1M35.5 570.3h-19.2M65.5 590.4v-11.3M69.7 590.4v-11.3M285.6 86.2h-9M375.6 282.5v-5M116.5 595.1v-20.7M111.5 574.4v20.7M165.7 567.4h-9M156.7 556.1h9M98.7 569.1h-16.3M82.4 600.1h16.3M82.4 564.1h16.3M98.7 605.4h-16.3M378.9 282.5v-5M357.6 284.5v-9M291.9 602.4h-16M275.9 621.4h16M361.6 284.5v-9.3M375.6 165.2v-5M233.9 602.4h-22.3M233.9 624.6h-22.3M377.6 160.2v5M201.4 602.4h-10.8M201.4 624.6h-10.8M254.9 624.6h-10.8M254.9 602.4h-10.8M169.7 602.4h-16M169.7 621.4h-16M361.8 167.2v-9M334.1 571.7v23.4M346.9 569.1h15.8M362.6 600.1h-15.7M346.9 564.1h15.8M357.4 167.2v-9M375.4 590.4v-11.3M379.8 590.4v-11.3M274.6 260.8l-11.9 10.8M432.6 550.6h-24M408.6 554.8h23.7M431.6 559.1h-23M410.4 566.5h20M430.8 564.2l-20.1-.1M408.6 546.5l25 .1M434.4 542.4l-25.7-.1M362.6 605.4h-15.7'];
function disegnaLuogo(svg,S,W,H){
  var topo=window.RM_TOPO, quadri=LUOGO.quadri, tempo=1300, radice=el('g',{'class':'ig-mu ig-sp'},svg), defs=el('defs',{},svg);
  var vino='#792537', bruno='#5f3a30', oro='#a46116', carta='#faf5e8', filo='#795d42';
  var scala=Math.min(W/360,H/318), gruppi=[], mosse=[], indice=-1;
  function gruppo(p,trasf){return el('g',trasf?{transform:trasf}:{},p);}
  function linea(p,d,c,s,r){return el('path',{d:d,fill:r||'none',stroke:c||'none','stroke-width':s||0,'stroke-linejoin':'round','stroke-linecap':'round'},p);}
  function pezzo(p,d,c){return el('path',{d:d,fill:c},p);}
  function rett(p,x,y,w,h,c){return el('rect',{x:x,y:y,width:w,height:h,fill:c},p);}
  function punto(p,x,y,r,c){return el('circle',{cx:x,cy:y,r:r,fill:c||vino,stroke:carta,'stroke-width':1.4},p);}
  function nome(p,x,y,s,anc,c,dim){
    var t=el('text',{x:x,y:y,'text-anchor':anc||'middle','class':'ig-mu-'+(c||'carta'),'font-size':dim||13.5},p);
    t.textContent=s; return t;
  }
  function richiamo(p,d){return linea(p,d,filo,.9);}
  function cambia(e,a,v){if(e.getAttribute(a)!==v)e.setAttribute(a,v);}
  function mostra(e,v){cambia(e,'opacity',String(Math.round(v*100)/100));}
  function muovi(f){mosse[indice].push(f);}
  function sale(p,da,a){muovi(function(t){mostra(p,fase(t,da,a));});}
  function posa(id,p,x,y,k,attr){var u=el('use',attr||{},p);href(u,'#'+id);if(k)u.setAttribute('transform','translate('+x+','+y+') scale('+k+')');return u;}
  function sfumatura(id,tipo,a,passi){
    var g=el(tipo,a,defs);g.id=id;
    passi.forEach(function(q){el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]==null?1:q[2]},g);});
    return 'url(#'+id+')';
  }
  function finestra(p,id,x,y,w,h){var c=el('clipPath',{id:id},defs), r=rett(c,x,y,w,h,'#fff');p.setAttribute('clip-path','url(#'+id+')');return r;}
  /* un disegno più largo del foglio svanisce ai bordi: lati = [x0,x1,quanto a sinistra,quanto a destra] */
  function sfuma(p,id,x0,x1,sin,des){
    var m=el('mask',{id:id,maskUnits:'userSpaceOnUse',x:0,y:30,width:360,height:248},defs);
    rett(m,x0,30,x1-x0,248,sfumatura(id+'-l','linearGradient',{},[[0,'#fff',sin?0:1],[sin||0,'#fff'],[1-(des||0),'#fff'],[1,'#fff',des?0:1]]));
    p.setAttribute('mask','url(#'+id+')');
  }
  function definito(id){return el('g',{id:id},defs);}
  var pietra=sfumatura('ig-sp-pietra','linearGradient',{},[[0,'#a98568'],[.2,'#e9d8bd'],[.42,'#fffaf0'],[.68,'#dccaae'],[1,'#94735c']]);
  var bronzo=sfumatura('ig-sp-bronzo','linearGradient',{},[[0,'#6b5526'],[.5,'#c49e50'],[1,'#7c6531']]);
  var sabbia=sfumatura('ig-sp-sabbia','radialGradient',{},[[0,'#dcbf8e',.95],[.55,'#dfc69b',.6],[1,'#e4cfa9',0]]);
  /* La pianta antica, in decametri, coi numeri di js/monumenti.js (sanPietro, atrioPietroPrimo, portaPietro): nord in alto, abside a ovest. Origine nel punto (-259; -108) della città. */
  (function(){
    var c=definito('ig-sp-chiesa'), x;
    rett(c,-5.75,-4.5,1.8,9,'#ead4aa');pezzo(c,'M-5.75 -.9A.9 .9 0 0 0 -5.75 .9Z','#ead4aa');
    rett(c,-3.95,-3.2,9.7,6.4,'#dabd8d');rett(c,-3.95,-2.2,9.7,4.4,'#ead3a8');rett(c,-3.95,-1.2,9.7,2.4,'#faeecf');
    rett(c,5.75,-3.1,5.28,6.2,'#f1e2c8');rett(c,5.75,-3.1,.65,6.2,'#d2b18b');rett(c,10.38,-3.1,.65,6.2,'#d2b18b');
    rett(c,11.03,-1.7,.67,3.4,'#ead4aa');
    [11.72,12.02,12.32].forEach(function(x){rett(c,x,-2.7,.26,5.4,'#b6946c');});
    var file='';
    [-2.2,-1.2,1.2,2.2].forEach(function(z){for(var i=0;i<22;i++)file+='M'+r1(-3.7+i*9.2/21)+' '+z+'h.001';});      // quattro file, ottantotto colonne in tutto (Frothingham, in SCHEDE.pietro)
    linea(c,file,'#7b5138',.24);
    file='';
    [6.4,10.38].forEach(function(x){for(var i=0;i<9;i++)file+='M'+x+' '+(-2.45+i*.6125).toFixed(3)+'h.001';});
    linea(c,file,'#7b5138',.17);
    el('circle',{cx:8.39,cy:0,r:.36,fill:'#a9c4c2',stroke:'#7b5138','stroke-width':.09},c);
    var muri=linea(c,'M-3.95 -3.2H5.75V-2.41M5.75 -1.99V-.99M5.75 -.61V-.27M5.75 .27V.61M5.75 .99V1.99M5.75 2.41V3.2H-3.95V4.5H-5.75V.9A.9 .9 0 0 1 -5.75 -.9V-4.5H-3.95V-3.2',bruno,.2);
    muri.setAttribute('stroke-linecap','butt');muri.setAttribute('stroke-linejoin','miter');
    muri=linea(c,'M5.75 -3.1H11.03V-1.27M11.03 -.73V-.27M11.03 .27V.73M11.03 1.27V3.1H5.75M11.03 -1.7H11.7V-1.27M11.7 -.73V-.27M11.7 .27V.73M11.7 1.27V1.7H11.03',bruno,.14);
    muri.setAttribute('stroke-linecap','butt');muri.setAttribute('stroke-linejoin','miter');
    var a=definito('ig-sp-colonnati'), f2='';
    [-2.45,2.45].forEach(function(z){for(var i=1;i<8;i++)f2+='M'+(6.4+i*.4975).toFixed(3)+' '+z+'h.001';});
    linea(a,f2,'#7b5138',.17);
    /* i tetti, visti dall'alto. Il colore viene da chi li richiama */
    function falde(g,chiaro,scuro,riga){
      var righe='',x;
      rett(g,-4.01,-3.25,9.76,1.05,scuro);rett(g,-4.01,-2.24,9.76,1.04,chiaro);
      rett(g,-4.01,1.2,9.76,1.04,scuro);rett(g,-4.01,2.2,9.76,1.05,chiaro);
      rett(g,-4.05,-1.3,9.9,1.3,chiaro);rett(g,-4.05,0,9.9,1.3,scuro);
      pezzo(g,'M-5.75 -1A1 1 0 0 0 -5.75 1Z',scuro);linea(g,'M-5.75 0L-6.75 0M-5.75 0L-6.46 -.71M-5.75 0L-6.46 .71',riga,.045);linea(g,'M-5.75 -1A1 1 0 0 0 -5.75 1','#5f3a30',.09);
      rett(g,-5.85,-4.6,1,9.2,chiaro);rett(g,-4.85,-4.6,1,9.2,scuro);
      for(x=-3.6;x<5.8;x+=.4)righe+='M'+x.toFixed(1)+' -3.25V-2.24M'+x.toFixed(1)+' -2.2V-1.34M'+x.toFixed(1)+' -1.25V1.25M'+x.toFixed(1)+' 1.34V2.2M'+x.toFixed(1)+' 2.24V3.25';
      for(x=-4.4;x<4.6;x+=.4)righe+='M-5.8 '+x.toFixed(1)+'H-3.9';
      linea(g,righe,riga,.045);
      linea(g,'M-3.85 0H5.85M-4.85 -4.6V4.6','#fbeccb',.1);
      linea(g,'M-3.95 -2.22H5.75M-3.95 -1.3H5.8M-3.95 1.3H5.8M-3.95 2.22H5.75M5.85 -1.3V1.3M-5.85 -4.6H-3.85V4.6H-5.85Z','#5f3a30',.07);
      linea(g,'M-3.95 -3.25H5.75V3.25H-3.95','#5f3a30',.09);
    }
    falde(definito('ig-sp-tegole'),'#c98661','#ab6748','#8d5038');
    falde(definito('ig-sp-lamine'),'#d2ac57','#a07c36','#7c5f26');
    var q=definito('ig-sp-quadriportico');
    [[5.75,-3.1,.65,6.2],[10.38,-3.1,.65,6.2],[5.75,-3.1,5.28,.65],[5.75,2.45,5.28,.65]].forEach(function(b){el('rect',{x:b[0],y:b[1],width:b[2],height:b[3],fill:'#c98661',stroke:'#5f3a30','stroke-width':.07},q);});
    var r='';
    for(x=0;x<13;x++){var u=(6+x*.4).toFixed(1);r+='M'+u+' -3.1V-2.45M'+u+' 2.45V3.1';}
    for(x=0;x<13;x++){u=(-2.3+x*.4).toFixed(1);r+='M5.75 '+u+'H6.4M10.38 '+u+'H11.03';}
    linea(q,r,'#8d5038',.045);
    el('rect',{x:11,y:-1.75,width:.8,height:3.5,fill:'#b87656',stroke:'#5f3a30','stroke-width':.07},q);
    [['prima',1.8,1.7,1.3],['seconda',1.485,1.45,1.14]].forEach(function(b){      // la rotonda nelle due fasi di js/monumenti.js: 34 metri su podio, poi 29,7
      var g=definito('ig-sp-rotonda-'+b[0]);
      el('circle',{r:b[1],fill:'#d9b98f'},g);
      el('circle',{r:(b[2]+b[3])/2,fill:'#f1e2c8',stroke:'#8b5139','stroke-width':r2(b[2]-b[3])},g);
      el('circle',{r:b[2],fill:'none',stroke:bruno,'stroke-width':.09},g);el('circle',{r:b[3],fill:'none',stroke:bruno,'stroke-width':.07},g);
    });
    var o=definito('ig-sp-obelisco');
    el('circle',{r:.46,fill:carta,stroke:oro,'stroke-width':.07},o);rett(o,-.24,-.24,.48,.48,vino);
    /* le tombe sotto la futura navata: due file ai lati della via, dalla voce necropolivaticana. Numero e misure a schema */
    var n=definito('ig-sp-tombe'), i, w;
    rett(n,-6.1,-.16,16.7,.42,'#e3d3b5');
    for(x=-5.6,i=0;x<10.1;i++){w=.62+.3*((i*7)%5)/4;el('rect',{x:r2(x),y:-1.03,width:r2(w),height:.7,fill:'#c08a68',stroke:bruno,'stroke-width':.07},n);x+=w+.16;}
    for(x=-5.5,i=0;x<10;i++){w=.5+.3*((i*5)%6)/5;el('rect',{x:r2(x),y:.48,width:r2(w),height:.48,fill:'#cfa27e',stroke:bruno,'stroke-width':.07},n);x+=w+.2;}
  })();
  /* piazza San Pietro, in decametri, con l'origine sulla tomba: contorni di OpenStreetMap (colonnato 149958437, 149407291, 998561075, 886719987; piazza 135747106; obelisco 799694267), girati di 1,6 gradi per avere l'asse in piano */
  (function(){
    var c=definito('ig-sp-piazza'), file='', R;
    pezzo(c,'M13.6 -5.4L25.2 -4.9A9 9 0 0 1 39.6 -5.200A17 17 0 0 1 39.6 5.200A9 9 0 0 1 25.2 4.9L13.6 6.1Z','#f1e4c8');
    linea(c,'M13.51 6.09L13.54 4.33L19.55 3.9L19.58 1.36L20.19 1.16L20.5 0.88L20.71 0.52L20.79 0.04L20.64 -0.52L20.38 -0.85L20.02 -1.09L19.6 -1.18L19.63 -3.67L14.21 -4.14L13.7 -4.08L13.72 -5.42L23.44 -4.98L25.55 -4.89L25.12 -3.71L24.82 -2.53L24.63 -1.28L24.56 0.07L24.61 1.23L24.77 2.5L25.4 4.76L13.51 6.09Z','#c9ae82',.14);
    ['M34.15 -9.44L32.83 -9.7L32.84 -9.46L31.48 -9.46L31.48 -9.7L30.39 -9.46L29.21 -8.99L28.18 -8.29L27.03 -7.12L26.37 -5.99L26.48 -5.93L25.98 -4.98L25.78 -5.05L25.67 -4.87L24.6 -4.95L24.62 -5.61L24.68 -5.71L24.58 -5.78L24.59 -5.92L23.89 -6L23.92 -6.24L24.06 -6.38L24.45 -6.34L24.65 -6.91L25.48 -8.32L26.12 -9.04L26.95 -9.79L28.25 -10.7L29.35 -11.16L30.33 -11.47L31.42 -11.67L32.33 -11.69L33.8 -11.53L35.47 -11.01L36.8 -10.37L37.66 -9.74L38.5 -8.98L39.26 -8.09L39.94 -6.75L40.15 -6.82L40.52 -5.89L40.34 -5.83L40.41 -5.64L38.56 -4.9L38.49 -5.08L38.3 -5L37.93 -5.93L38.13 -6.02L37.73 -6.8L37.27 -7.43L36.36 -8.29L35.67 -8.79L34.15 -9.44Z','M23.77 6.04L23.61 4.98L25.55 4.72L25.68 4.97L25.8 4.9L26.3 5.89L26.14 5.98L27.15 7.52L27.74 8.17L28.76 8.96L29.9 9.52L30.71 9.77L31.47 9.88L31.46 9.66L32.74 9.68L32.74 9.9L33.71 9.79L34.88 9.42L35.97 8.8L36.67 8.28L37.77 6.98L38.2 6.29L38.4 5.87L38.22 5.8L38.6 4.87L38.78 4.93L38.84 4.76L39.2 4.9L40.71 5.5L40.64 5.69L40.82 5.75L40.45 6.67L40.23 6.57L39.53 7.82L38.44 9.18L37.65 9.93L36.74 10.59L35.84 11.08L34.32 11.6L32.7 11.83L31.65 11.85L30.1 11.58L28.96 11.19L27.68 10.51L26.25 9.47L25.8 8.98L24.88 7.65L24.42 6.81L24.29 6.69L24.07 6.67L23.77 6.04Z'].forEach(function(d){linea(c,d,'#855c3f',.16,'#d9bd90');});
    [[-2.75,-1],[2.95,1]].forEach(function(v){for(R=7.35;R<8.9;R+=.47){var y=r2(v[0]+v[1]*R*.32),x=r2(R*.947);file+='M'+r2(32.15-x)+' '+y+'A'+r2(R)+' '+r2(R)+' 0 0 '+(v[1]<0?1:0)+' '+r2(32.15+x)+' '+y;}});
    linea(c,file,'#7b5138',.2).setAttribute('stroke-dasharray','.01 .44');      // le quattro file di colonne: numero a schema
    linea(c,'M13.7 -5.4L24 -5M13.5 6.1L23.7 4.98','#855c3f',.5);linea(c,'M13.7 -5.4L24 -5M13.5 6.1L23.7 4.98','#d9bd90',.22);      // i bracci chiusi
    [-5.98,5.98].forEach(function(y){el('circle',{cx:32.19,cy:y,r:.6,fill:'#a9c4c2',stroke:'#7b5138','stroke-width':.12},c);});
  })();
  function r2(v){return Math.round(v*100)/100;}
  function entro(v){return Math.max(0,Math.min(1,v));}
  function rosa(p,x,y){nome(p,x,y,'N','middle','nome',13);linea(p,'M'+x+' '+(y+20)+'V'+(y+5)+'m-3.4 4.6l3.4 -4.6l3.4 4.6',filo,1.1);}
  function monolite(p,x,y,h){      // l'obelisco in alzato, a schema. y: il piede
    var g=gruppo(p,'translate('+x+','+y+') scale('+h/100+')');
    pezzo(g,'M-9 0H9V-12H-9Z','#c7a988');rett(g,-9,-12,18,1.6,'#eedcc0');
    pezzo(g,'M-5.6 -12L-3.9 -93L0 -100L3.9 -93L5.6 -12Z','#bb8468');
    pezzo(g,'M-5.6 -12L-3.9 -93L0 -100L-.4 -93L-.6 -12Z','#dfae8d');
    linea(g,'M-3.9 -93L-.4 -92L3.9 -93M-9 0H9V-12H-9ZM-5.6 -12L-3.9 -93L0 -100L3.9 -93L5.6 -12',bruno,.7);
    return g;
  }
  /* il luogo nella città: Tevere e, dal quadro 9, mura di Aureliano. Stessa griglia del rilievo delle altre carte */
  var colli=el('g',{id:'ig-sp-colli',transform:'translate(-460,-440) scale(3)'},defs);
  ombraColli(colli,topo,[-460,-440,440,460],[0,0,300,300],true);
  function tracciato(a){return 'M'+a.join('L');}
  function acqua(z,k){
    linea(z,tracciato(topo.fiume),'#77a3a9',14);linea(z,tracciato(topo.fiume),'#b4d4d4',10);
  }
  function luogoInCitta(p,id,x,y,w,h,k,mura){      // riquadro: x,y,w,h nel foglio; il centro del Foro cade a 78% della larghezza
    var g=gruppo(p), z=gruppo(g,'translate('+(x+w*.8)+','+(y+h*.66)+') scale('+k+')');
    rett(g,x,y,w,h,'#f3e8d2');g.insertBefore(g.lastChild,z);
    finestra(g,id,x,y,w,h);
    posa('ig-sp-colli',z,0,0,0,{opacity:.48});acqua(z);
    if(mura)linea(z,tracciato(topo.mura)+'Z',vino,7);
    el('rect',{x:x,y:y,width:w,height:h,fill:'none',stroke:'#c9b799'},p);
    return function(a,b){return [x+w*.8+a*k,y+h*.66+b*k];};
  }
  function terra(p,x,y,k,seconda){      // rotonda e obelisco, ai loro posti nella città
    posa('ig-sp-rotonda-'+(seconda?'seconda':'prima'),p,r1(x-1.6*k),r1(y+6.6*k),k);
    posa('ig-sp-obelisco',p,r1(x+.7*k),r1(y+6.9*k),k);
  }
  var X=138,Y=136,K=15.5;      // l'inquadratura comune dei quadri 4, 5 e 6
  function nomiAttorno(p,seconda){
    richiamo(p,'M156.5 243H172');nome(p,176,247.5,'Obelisco','start');
    if(seconda){richiamo(p,'M91 246L82 254');nome(p,80,265,'Sant’Andrea','end');}
    else{richiamo(p,'M87 246L78 254');nome(p,76,265,'Mausoleo','end');}
    rosa(p,340,50);
  }
  function tomba(p,x,y,r){return punto(p,x,y,r||4.6,vino);}
  var disegni=[
    /* 1. Il circo a volo d'uccello, da sud. Le due estremità sfumano: lunghezza e posto dei carceres sono discussi (Liverani 2025, p. 55). Tribune di legno, ipotesi (SCHEDE.circonerone); spina a elementi separati (Castagnoli, in Liverani 2025, pp. 53-55); obelisco a metà della pista (p. 56) */
    function(p){
      var g=gruppo(p), et=gruppo(p), m=gruppo(p), i, tinte=['#8b4a3c','#c9b08a','#5f6f78','#a8793f','#e6d9bd'];
      sfuma(g,'ig-sp-circo',4,356,.17,.17);
      rett(g,4,158,352,110,'#dfcda6');
      function tribuna(y,h,file,sotto){      /* gradoni di legno coi posti: h in su dalla pista, o in giù se è quella davanti */
        for(var f=0;f<file;f++){
          var y0=y+f*h;rett(g,4,y0,352,h,f%2?'#b08a5c':'#bd976a');linea(g,'M4 '+y0+'H356','#7d5a38',.7);
          for(var c=0;c<tinte.length;c++){var l=linea(g,'M'+(6+c*7.3+f*3.1)+' '+r1(y0+h*.42)+'H356',tinte[c],2.7);l.setAttribute('stroke-dasharray','0 '+(36.5));}
        }
        if(sotto){rett(g,4,y+file*h,352,9,'#8c6840');for(var x=8;x<356;x+=11)linea(g,'M'+x+' '+(y+file*h)+'v9','#6a4c2d',1);}
      }
      for(i=0;i<33;i++)linea(g,'M'+(6+i*11)+' 141v14','#8a6841',1.6);
      linea(g,'M4 141H356','#8a6841',2);
      tribuna(148,6.5,4,false);
      rett(g,4,174,352,62,'#ead3a0');rett(g,4,174,352,3,'#7d5a38');
      [184,190,220,227].forEach(function(y,n){linea(g,'M4 '+y+'H356','#d6b87d',1).setAttribute('stroke-dasharray',n%2?'34 9 60 14':'52 12 25 8');});
      rett(g,4,234,352,2.5,'#7d5a38');tribuna(236.5,6.5,3,true);
      var spina=gruppo(g), carri=gruppo(g);
      [[62,40],[116,30],[214,30],[258,40]].forEach(function(q){pezzo(spina,'M'+q[0]+' 208l4 -7h'+q[1]+'l4 7v5h-'+(q[1]+8)+'Z','#e8dcc4');pezzo(spina,'M'+q[0]+' 208h'+(q[1]+8)+'v5h-'+(q[1]+8)+'Z','#bfa886');});
      /* quadrighe in 3D (src/plastico/circo.js): otto momenti del galoppo in una tavola di 4 x 2 caselle; la casella segue la strada fatta */
      function quadriga(verso,colore){
        var q=gruppo(carri), h=gruppo(q,'scale('+verso+',1)'), v=el('svg',{x:-29,y:-18.6,width:58,height:23.2,viewBox:'0 0 480 192',preserveAspectRatio:'none'},h), im=el('image',{x:0,y:0,width:1920,height:384,preserveAspectRatio:'none'},v);
        href(im,'img/infografiche/sanpietro/'+colore+'.webp');
        return {q:q,v:v,c:-1};
      }
      var nord=quadriga(-1,'rossi'), nord2=quadriga(-1,'verdi');
      var davanti=gruppo(p), o=gruppo(davanti);
      pezzo(o,'M180 211L226 219L233 216L190 205Z','rgba(95,58,48,.2)');monolite(o,180,212,142);
      var carri2=gruppo(p);sfuma(carri2,'ig-sp-circo2',4,356,.17,.17);carri=carri2;var sud2=quadriga(1,'rossi'), sud=quadriga(1,'verdi');
      muovi(function(t){
        function va(q,da,strada,verso,y){var g=da+strada, giro=((g%424)+424)%424, x=verso>0?giro-32:392-giro, c=Math.floor(g/5.6)%8; cambia(q.q,'transform','translate('+r1(x)+','+y+')'); if(c!==q.c){q.c=c;q.v.setAttribute('viewBox',(c%4*480)+' '+(c>3?192:0)+' 480 192');}}      /* un galoppo ogni 45 unità, cioè circa cinque metri e mezzo alla grandezza dei carri */
        var k=Math.max(0,t-300)/1000;va(nord,40,58*k,-1,191);va(nord2,118,60.5*k,-1,197);va(sud2,96,61*k,1,223.5);va(sud,30,63*k,1,230);      /* di fronte vanno verso destra, dietro verso sinistra */
        mostra(g,fase(t,150,1200));var v=E.out(fase(t,700,1900));mostra(o,fase(t,700,1400));cambia(o,'transform','translate(0,'+r1(10*(1-v))+')');mostra(carri2,fase(t,900,1500));
      });
      richiamo(et,'M174 96L158 89');nome(et,154,93,'Obelisco','end');
      nome(et,24,132,'Tribune','start','carta',13);richiamo(et,'M46 136L52 150');
      nome(et,96,132,'Spina','start','carta',13);richiamo(et,'M112 136L130 202');
      sale(et,1900,2600);
      var q=luogoInCitta(m,'ig-sp-c1',232,42,112,88,.29), v=q(-258.3,-101.1), f=q(0,0);
      punto(m,v[0],v[1],4);punto(m,f[0],f[1],3,'#795d42');
      nome(m,v[0]-6,v[1]-9,'Il circo','start','carta',12.7);nome(m,f[0]-1,f[1]-8,'Foro','middle','carta',12.7);nome(m,275,122,'Tevere','middle','fiume',12.7);
      sale(m,2800,3600);
    },
    /* 2. Il taglio da ovest a est e la pianta del 235 */
    function(p){
      var g=gruppo(p), z=gruppo(p), sopra=gruppo(p), et=gruppo(p);
      rett(g,8,134,344,16,'#b99a74');rett(g,8,131,344,3.4,'#dcbf8e');
      monolite(g,236,132,86);
      [[48,15,11],[72,18,14],[118,14,10],[164,20,15],[192,13,11],[276,18,13],[312,15,11]].forEach(function(b){
        rett(g,b[0],131-b[2],b[1],b[2],'#c79a7c');linea(g,'M'+b[0]+' 131v'+(-b[2])+'h'+b[1]+'v'+b[2]+'M'+(b[0]+b[1]/2-2)+' 131v-6h4v6',bruno,.8);
      });
      rett(z,8,109,344,22,'#c9a982');
      linea(z,'M8 109H352','#7e6a43',1.6);
      var tz=finestra(z,'ig-sp-interro',8,109,344,22);
      rett(sopra,96,102,84,7,'#d9c2a0');rett(sopra,101,76,74,26,'#b87e60');rett(sopra,98,72,80,4.5,'#e7d5b8');
      pezzo(sopra,'M104 72C110 54 166 54 172 72Z','#c98e6b');
      linea(sopra,'M96 109v-7H180v7M101 102V76M175 102V76M98 76.5V72H178V76.5M104 72C110 54 166 54 172 72M131 102V86h14v16',bruno,.9);
      var ombre=gruppo(p);
      [[48,15,11],[72,18,14],[118,14,10],[164,20,15],[192,13,11],[276,18,13],[312,15,11]].forEach(function(b){linea(ombre,'M'+b[0]+' 131v'+(-b[2])+'h'+b[1]+'v'+b[2],'#6d4a3a',.8).setAttribute('stroke-dasharray','2 2');});
      richiamo(et,'M330 108V94');nome(et,347,88,'Terra: circa 2,70 m','end','carta',13);      // SCHEDE.circonerone, età di Caracalla
      nome(et,72,96,'Tombe','middle','carta',13);richiamo(et,'M76 99L80 113');
      linea(p,'M20 157H340','#c9b799',.8);
      var x=126,y=184,k=9.2;
      var pianta=gruppo(p);
      posa('ig-sp-tombe',pianta,x,y,k);var dopo=gruppo(p);posa('ig-sp-rotonda-prima',dopo,r1(x-1.6*k),r1(y+6.6*k),k);posa('ig-sp-obelisco',pianta,r1(x+.7*k),r1(y+6.9*k),k);
      nome(pianta,236,188,'Necropoli','start');nome(pianta,236,208,'del Vaticano','start');
      richiamo(pianta,'M137.5 247.500H154');nome(pianta,158,252,'Obelisco','start');
      richiamo(dopo,'M94 246L82 246');nome(dopo,78,250,'Mausoleo','end');      // la rotonda e la data arrivano insieme al taglio: prima dell'interro non c'era
      nome(dopo,28,172,'235','middle','numero');
      nome(pianta,320,180,'N','middle','nome',13);linea(pianta,'M334 182V167m-3.4 4.6l3.4 -4.6l3.4 4.6',filo,1.1);
      nome(pianta,346,230,'Via Trionfale: più a nord,','end','nota',12.7);nome(pianta,346,250,'fuori campo','end','nota',12.7);
      muovi(function(t){var v=22*E.io(fase(t,1700,3700));cambia(tz,'y',String(r1(131-v)));cambia(tz,'height',String(r1(v)));mostra(ombre,fase(t,2300,3500)*.8);mostra(sopra,fase(t,3900,4900));});
      sale(et,3700,4400);sale(pianta,300,1100);sale(dopo,3900,4900);
    },
    /* 3. Il cantiere del modello e le date degli studiosi */
    function(p){
      var x=136,y=84,k=9.4, t0=posa('ig-sp-tombe',p,x,y,k), terreno=gruppo(p), c=gruppo(p), et=gruppo(p), d=gruppo(p);
      rett(terreno,x-6.5*k,y-3.6*k,18*k,7.2*k,'#e2cda6');
      var tz=finestra(terreno,'ig-sp-piano',x-6.5*k,40,0,90);
      var tr=linea(terreno,'M0 0',null,0);
      var sotto=posa('ig-sp-tombe',p,x,y,k), pali=linea(p,'M'+(x-3.95*k)+' '+(y-3.2*k)+'h'+9.7*k+'v'+6.4*k+'h'+(-9.7*k)+'v'+1.3*k+'h'+(-1.8*k)+'v'+(-9*k)+'h'+1.8*k+'Z',vino,1.2);
      pali.setAttribute('stroke-dasharray','4 3');
      posa('ig-sp-chiesa',c,x,y,k);
      richiamo(et,'M81 84L74 72');nome(et,70,70,'Tombe','end');
      rosa(p,340,50);
      function ax(a){return 132+(a-318)*5.1;}
      rett(d,ax(320),152,13*5.1,98,'rgba(164,97,22,.10)');
      linea(d,'M'+ax(318)+' 251H'+ax(360),filo,1);
      [320,333,357].forEach(function(a){linea(d,'M'+ax(a)+' 248v6',filo,1);nome(d,ax(a),267,String(a),'middle','nome',13);});
      function rombo(q,a,yy){pezzo(q,'M'+ax(a)+' '+(yy-6)+'l6 6l-6 6l-6 -6Z',vino);}
      function riga(j,s,vivo){var q=gruppo(d), yy=163+j*24;nome(q,8,yy+4.5,s,'start',vivo?'nome':'carta',13);q.y=yy;sale(q,5200+j*700,5900+j*700);return q;}
      var a=riga(0,'Il modello',true);rett(a,ax(320),a.y-4.5,13*5.1,9,vino);nome(a,ax(333)+7,a.y+4.5,'in uso dal 333','start','carta',13);
      a=riga(1,'Krautheimer');rett(a,ax(319),a.y-4.5,3*5.1,9,'#d9b98a');rett(a,ax(322),a.y-4.5,5*5.1,9,oro);rett(a,ax(327),a.y-4.5,6*5.1,9,'#d9b98a');
      a=riga(2,'Ruysschaert');rombo(a,333.88,a.y);nome(a,ax(334)+9,a.y+4.5,'data discussa','start','carta',13);
      a=riga(3,'Bowersock, Logan');rombo(a,357,a.y);nome(a,ax(353.5),a.y+4.5,'inizio sotto Costante','end','carta',13);linea(a,'M'+ax(354.4)+' '+a.y+'H'+ax(355.4),oro,2);
      muovi(function(t){
        cambia(tz,'width',String(r1(18*k*E.io(fase(t,900,2400)))));mostra(sotto,.34*fase(t,1500,2400));mostra(t0,1-fase(t,1700,2400));
        mostra(pali,fase(t,2300,2900)*(1-fase(t,3600,4600)));mostra(c,.12*fase(t,2300,2900)+.88*fase(t,3300,4700));mostra(et,1-fase(t,1300,2000));mostra(terreno,1-fase(t,3600,4700));
      });
    },
    /* 4. La pianta */
    function(p){
      posa('ig-sp-chiesa',p,X,Y,K);terra(p,X,Y,K);
      var et=gruppo(p), et2=gruppo(p);
      nome(et,84,54,'Transetto');richiamo(et,'M80 58L66 78');
      nome(et,44,106,'Abside','end');richiamo(et,'M36 110L42 130');
      nome(et,168,70,'Navata centrale');richiamo(et,'M164 74L156 128');
      nome(et,268,70,'Atrio');richiamo(et,'M268 74V122');
      nome(et,322,206,'Ingresso');richiamo(et,'M320 193L315 146');
      nomiAttorno(et);
      tomba(et2,49,136,5);richiamo(et2,'M52 140L98 199H116');nome(et2,120,204,'Tomba di Pietro','start','nome',14);
      sale(et,500,1500);sale(et2,3000,3900);
    },
    /* 5. I portici sui lati lunghi */
    function(p){
      posa('ig-sp-chiesa',p,X,Y,K);
      var col=posa('ig-sp-colonnati',p,X,Y,K), falde=gruppo(p);
      [-3.1,2.45].forEach(function(z){rett(falde,X+6.4*K,Y+z*K,3.98*K,.65*K,'#c98661');});
      var q='';for(var i=0;i<10;i++){var u=r1(X+(6.6+i*.4)*K);q+='M'+u+' '+r1(Y-3.1*K)+'v'+r1(.65*K)+'M'+u+' '+r1(Y+2.45*K)+'v'+r1(.65*K);}
      linea(falde,q,'#8d5038',.7);
      [-3.1,2.45].forEach(function(z){el('rect',{x:X+6.4*K,y:Y+z*K,width:3.98*K,height:.65*K,fill:'none',stroke:bruno,'stroke-width':1.2},falde);});
      var una=posa('ig-sp-rotonda-prima',p,r1(X-1.6*K),r1(Y+6.6*K),K), due=posa('ig-sp-rotonda-seconda',p,r1(X-1.6*K),r1(Y+6.6*K),K);
      posa('ig-sp-obelisco',p,r1(X+.7*K),r1(Y+6.9*K),K);
      tomba(p,49,136,5);
      var et=gruppo(p), et2=gruppo(p), fisse=gruppo(p);
      nome(et,268,66,'Portico nord');richiamo(et,'M268 70V91');nome(et,268,212,'Portico sud');richiamo(et,'M268 199V180');
      richiamo(et2,'M91 246L82 254');nome(et2,80,265,'Sant’Andrea','end');
      richiamo(fisse,'M156.5 243H172');nome(fisse,176,247.5,'Obelisco','start');rosa(fisse,340,50);
      sale(col,900,2200);sale(falde,3400,4900);sale(et,1500,2300);
      muovi(function(t){mostra(una,1-fase(t,5400,6300));mostra(due,fase(t,5400,6300));});sale(et2,6200,7000);
    },
    /* 6. I tetti dall'alto: dal cotto al bronzo */
    function(p){
      var sotto=gruppo(p);posa('ig-sp-chiesa',sotto,X,Y,K);
      var coppi=gruppo(p);posa('ig-sp-quadriportico',coppi,X,Y,K);posa('ig-sp-tegole',coppi,X,Y,K);
      var lam=gruppo(p);posa('ig-sp-lamine',lam,X,Y,K);
      var taglio=finestra(lam,'ig-sp-posa',28,60,0,152);
      terra(p,X,Y,K,true);
      var et=gruppo(p), et2=gruppo(p);nomiAttorno(et,true);
      nome(et2,176,66,'Tegole di bronzo');richiamo(et2,'M172 70L160 118');
      sale(coppi,200,1300);sale(et2,3600,4400);
      muovi(function(t){cambia(taglio,'width',String(r1(203*E.io(fase(t,2000,5200)))));});
    },
    /* 7. La fontana: cambia solo l'acqua */
    function(p){
      function pr(a,z,h){return [r1(126+(a*.86-z*.62)*40),r1(196+(a*.30+z*.36)*40-h*40)];}
      function giro(r,h){return {cx:126,cy:196-h*40,rx:r1(r*42.4),ry:r1(r*18.8)};}
      function disco(r,h,c,s){var a=giro(r,h);a.fill=c;a.stroke=bruno;a['stroke-width']=s||1;return el('ellipse',a,p);}
      el('ellipse',{cx:138,cy:213,rx:88,ry:24,fill:'rgba(95,58,48,.14)'},p);
      var b=giro(1.72,0);pezzo(p,'M'+r1(b.cx-b.rx)+' '+b.cy+'v14a'+b.rx+' '+b.ry+' 0 0 0 '+2*b.rx+' 0v-14Z',pietra);disco(1.72,0,'#eadbc0');
      function colonna(a,z){var q=pr(a,z,0),v=pr(a,z,2.35);
        rett(p,q[0]-6.4,q[1]-4,12.8,4.4,pietra);rett(p,q[0]-4.3,v[1]+4,8.6,r1(q[1]-v[1]-8),pietra);rett(p,q[0]-6,v[1],12,4.4,pietra);
        linea(p,'M'+(q[0]-4.3)+' '+(q[1]-4)+'V'+(v[1]+4.4)+'M'+(q[0]+4.3)+' '+(q[1]-4)+'V'+(v[1]+4.4)+'M'+(q[0]-6.4)+' '+(q[1]+.4)+'h12.8',bruno,.7);}
      var c=1.13;[[-c,-c],[0,-c],[-c,0],[c,-c]].forEach(function(q){colonna(q[0],q[1]);});
      b=giro(.98,.46);pezzo(p,'M'+r1(b.cx-b.rx)+' '+b.cy+'v18.400a'+b.rx+' '+b.ry+' 0 0 0 '+2*b.rx+' 0v-18.400Z',pietra);
      linea(p,'M'+r1(b.cx-b.rx)+' '+b.cy+'v18.400a'+b.rx+' '+b.ry+' 0 0 0 '+2*b.rx+' 0v-18.400',bruno,.9);disco(.98,.46,'#efe2ca',.9);
      disco(.84,.45,'#9aa08c',.8);
      var viva=gruppo(p), e=giro(.84,.45);el('ellipse',{cx:e.cx,cy:e.cy,rx:e.rx-.5,ry:e.ry-.5,fill:'#5d9aa3'},viva);
      var onde=[0,1,2].map(function(){return el('ellipse',{cx:e.cx,cy:e.cy,rx:5,ry:2.2,fill:'none',stroke:'#e4f2ee','stroke-width':1.1},viva);});
      [[0,c],[c,0],[-c,c],[c,c]].forEach(function(q){colonna(q[0],q[1]);});
      var L=1.42,h=2.35,A=pr(-L,L,h),B2=pr(L,L,h),C=pr(L,-L,h),D2=pr(-L,-L,h),T=pr(0,0,h+1.3);
      pezzo(p,'M'+A+'v8L'+B2[0]+' '+(B2[1]+8)+'V'+B2[1]+'Z',bronzo);pezzo(p,'M'+B2+'v8L'+C[0]+' '+(C[1]+8)+'V'+C[1]+'Z','#7a6028');
      pezzo(p,'M'+A+'L'+T+'L'+B2+'Z','#c4a052');pezzo(p,'M'+B2+'L'+T+'L'+C+'Z','#8b6c2f');pezzo(p,'M'+A+'L'+T+'L'+D2+'Z','#a98a42');
      var r='';for(var i=1;i<8;i++){r+='M'+T+'L'+r1(lerp(A[0],B2[0],i/8))+' '+r1(lerp(A[1],B2[1],i/8))+'M'+T+'L'+r1(lerp(B2[0],C[0],i/8))+' '+r1(lerp(B2[1],C[1],i/8));}
      linea(p,r,'rgba(70,50,18,.45)',.6);
      linea(p,'M'+A+'L'+B2+'L'+C+'M'+A+'v8L'+B2[0]+' '+(B2[1]+8)+'L'+C[0]+' '+(C[1]+8)+'V'+C[1]+'M'+B2+'v8M'+A+'L'+T+'L'+C+'M'+T+'L'+B2,'#574320',.9);
      var et=gruppo(p);
      nome(et,246,70,'Tetto di bronzo','start');richiamo(et,'M160 74L186 66H242');
      nome(et,246,118,'Otto colonne','start');nome(et,246,138,'di marmo','start');var ca=pr(c,-c,1.5),cb=pr(c,0,1.5);richiamo(et,'M'+r1(ca[0]+4)+' '+r1(ca[1])+'L228 122H242M'+r1(cb[0]+4)+' '+r1(cb[1]+4)+'L228 122');
      nome(et,246,182,'La vasca','start');richiamo(et,'M'+r1(e.cx+20)+' '+r1(e.cy+4)+'L228 178H242');
      sale(et,300,1100);
      var m=gruppo(p);posa('ig-sp-chiesa',m,256,246,4.5);posa('ig-sp-colonnati',m,256,246,4.5);punto(m,256+8.39*4.5,246,3.6);
      nome(m,210,250,'L’atrio','end');richiamo(m,'M214 246H224');
      sale(m,1200,2000);
      muovi(function(t){var v=fase(t,2600,4400);mostra(viva,v);onde.forEach(function(o,j){var f=((Math.max(0,t-2600)/2600+j/3)%1);cambia(o,'rx',r1(4+f*(e.rx-7)).toFixed(1));cambia(o,'ry',r1((4+f*(e.rx-7))*.443).toFixed(1));mostra(o,(1-f)*.95);});});
    },
    /* 8. Si apre il tetto, ci si avvicina alla tomba, e davanti all'altare Leone III incorona Carlo */
    function(p){incorona(p);},
    /* 9. Dal mare a Ostia, dal Tevere a San Pietro, poi dentro la basilica: l'altare non c'è più, la tomba resta */
    function(p){saccheggio(p);},
    /* 10. Dentro la cinta di Leone IV */
    function(p){
      var leone=[[-163,-120],[-233.3,-121],[-250,-124],[-272,-127],[-294,-124.5],[-300,-119],[-307,-111],[-313,-100.5],[-304,-96.5],[-285,-89],[-262,-87],[-240.2,-87.7],[-212,-86.5],[-196.5,-86.7],[-187,-84]];      // monumenti.js LEO, SCHEDE.leonine
      var k=1.92,x=623,y=355, g=gruppo(p), z=gruppo(g,'translate('+x+','+y+') scale('+k+')');
      rett(g,12,42,336,228,'#f3e8d2');g.insertBefore(g.lastChild,z);finestra(g,'ig-sp-c10',12,42,336,228);
      posa('ig-sp-colli',z,0,0,0,{opacity:.48});
      var dentro=pezzo(z,tracciato(leone)+'L-166 -100Z','rgba(164,97,22,.13)');acqua(z);
      function xy(q){return [x+k*q[0],y+k*q[1]];}
      var volo=cittaLeonina({gruppo:gruppo,linea:linea,pezzo:pezzo,rett:rett,mattoni:'#a77f65',marmo:'#e4d6bc',tondo:sfumatura('ig-sp-tondo','linearGradient',{},[[0,'#2f1b12',.42],[.16,'#2f1b12',.14],[.4,'#fff1d2',.24],[.66,'#2f1b12',.06],[1,'#2f1b12',.5]])});
      var V=volo.veduta(p,leone,xy), ng=V.nord, torri=V.torri, chiesa=V.chiesa, sud=V.sud;
      var et=gruppo(p), et2=gruppo(p);
      nome(et,177,150,'San Pietro','start');
      nome(et,343,92,'Castel Sant’Angelo','end','carta',13);
      nome(et2,140,84,'Mura leonine','middle','nome',14);
      nome(et2,190,221,'Tratto ricostruito');richiamo(et2,'M186 208L180 191');
      nome(et2,62,76,'Torri tonde');richiamo(et2,'M52 81L49 101');
      sale(chiesa,100,700);sale(et,300,1100);sale(sud,3300,4300);sale(torri,3000,3600);sale(et2,4300,5100);sale(dentro,5200,6400);
      var apre=finestra(ng,'ig-sp-n10',12,60,336,120);
      muovi(function(t){var w=r1(336*E.io(fase(t,1000,3300)));cambia(apre,'x',String(348-w));cambia(apre,'width',String(w));});
    },
    /* 11. Il cantiere in quattro tappe, tutto alla stessa scala: demolizione da ovest, obelisco, chiesa nuova, piazza. Fasi a schema */
    function(p){
      var k=6.1, px=66, py=121, x=px+5.75*k, s=k*.034283;      // la pianta di oggi: 636 unità per 218 metri, portico compreso (italia.it)
      var piazza=gruppo(p), rot=gruppo(p), una=gruppo(p), sagoma=gruppo(p,'translate('+r1(x)+','+py+') scale('+k+')'), altra=gruppo(p), via=gruppo(p), ob=gruppo(p);
      posa('ig-sp-piazza',piazza,px,py,k);var apre=finestra(piazza,'ig-sp-p11',px+13*k,40,0,170);
      posa('ig-sp-rotonda-seconda',rot,r1(x-1.6*k),r1(py+6.6*k),k);
      posa('ig-sp-chiesa',una,x,py,k);posa('ig-sp-colonnati',una,x,py,k);var resta=finestra(una,'ig-sp-u11',8,40,240,170);
      linea(sagoma,'M12.6 -2.7H11.7V-3.1H5.75V-3.2H-3.95V-4.5H-5.75V-.9A.9 .9 0 0 0 -5.75 .9V4.5H-3.95V3.2H5.75V3.1H11.7V2.7H12.6Z',vino,.16).setAttribute('stroke-dasharray','.6 .45');      // l'ingombro della chiesa antica
      posa('ig-sp-oggi',altra,px-211*s,py-227.35*s,s);var nuova=finestra(altra,'ig-sp-a11',8,40,0,170);
      var a=[x+.7*k,py+6.9*k], q=[px+25*k,py+6.9*k], z=[px+32.2*k,py];
      var orma=linea(via,'M'+r1(a[0])+' '+r1(a[1])+'L'+r1(q[0])+' '+r1(q[1])+'L'+r1(z[0])+' '+r1(z[1]),oro,1.3);orma.setAttribute('stroke-dasharray','3 3');
      posa('ig-sp-obelisco',ob,0,0,k*1.55);
      tomba(p,px,py,4.6);
      var n1=gruppo(p), n2=gruppo(p), n3=gruppo(p), n4=gruppo(p), n5=gruppo(p);
      nome(n1,82,58,'La basilica antica','middle','nome',14);nome(n2,82,58,'La nuova basilica','middle','nome',14);
      richiamo(p,'M'+(px-2)+' '+(py+5)+'L46 190');nome(p,12,204,'Tomba di Pietro','start','carta',13);
      nome(n3,r1(a[0]+11),r1(a[1]+4.5),'Obelisco','start','carta',13);
      nome(n5,r1(z[0]),206,'Obelisco','middle','carta',13);richiamo(n5,'M'+r1(z[0])+' '+(py+8)+'V194');
      nome(n4,218,58,'Il colonnato','end','carta',13);richiamo(n4,'M220 56L234 63');
      var asse=gruppo(p);linea(asse,'M52 230H312',filo,1);
      var date=[[52,'1506','Prima pietra'],[139,'1586','L’obelisco'],[225,'1626','Consacrazione'],[312,'1667','La piazza']].map(function(d){
        var g=gruppo(p);punto(g,d[0],230,4.6);nome(g,d[0],249,d[1],'middle','nome',15);nome(g,d[0],269,d[2],'middle','carta',13);return g;});
      sale(asse,300,900);[700,7500,14800,17600].forEach(function(t,j){sale(date[j],t,t+800);});
      sale(sagoma,2000,2800);sale(n2,14600,15400);sale(n4,20200,21000);sale(n5,11000,11800);muovi(function(t){mostra(via,fase(t,8000,8600)*(1-fase(t,11200,12000)));});
      muovi(function(t){
        var w=8+(px+4.6*k-8)*E.io(fase(t,2200,4600))+14*k*E.io(fase(t,11600,13200));cambia(resta,'x',r1(w).toFixed(1));mostra(una,1-fase(t,13000,13300));
        cambia(nuova,'width',r1((px+3.6*k-8)*E.io(fase(t,4600,7000))+11*k*E.io(fase(t,13000,14800))).toFixed(1));
        cambia(apre,'width',r1(29*k*E.io(fase(t,17800,20400))).toFixed(1));
        var f=E.io(fase(t,8300,10900)), l1=q[0]-a[0], l2=Math.hypot(z[0]-q[0],z[1]-q[1]), d=f*(l1+l2), c=d<l1?[a[0]+d,a[1]]:[lerp(q[0],z[0],(d-l1)/l2),lerp(q[1],z[1],(d-l1)/l2)];
        cambia(ob,'transform','translate('+r1(c[0])+','+r1(c[1])+')');mostra(n3,1-fase(t,8000,8500));mostra(n1,1-fase(t,11400,12200));
      });
    },
    /* 12. La fotografia occupa il foglio, poi lascia posto alla pianta attuale */
    function(p){
      var schema=gruppo(p);rett(schema,12,42,184,120,'#dfe6e2');rett(schema,12,140,184,22,'#d8c7aa');monolite(schema,104,150,98);      // si vede solo se la fotografia non arriva
      var et=gruppo(p), pianta=gruppo(p);      // sotto la fotografia: stringendosi li scopre, e il foglio non resta mai vuoto
      var f=gruppo(p), im=el('image',{x:0,y:0,width:352,height:230.27,preserveAspectRatio:'xMidYMid slice'},f);
      el('title',{},im).textContent='La facciata di San Pietro e l’obelisco visti dalla piazza';
      el('rect',{x:0,y:0,width:352,height:230.27,fill:'none',stroke:'#c9b799','stroke-width':1},f);
      f.style.display='none';
      foto.quando(function(){href(im,foto.src);f.style.display='';schema.style.display='none';});
      nome(et,278,84,'L’obelisco','middle','nome',14);nome(et,278,102,'del circo, oggi','middle','nome',14);nome(et,278,120,'davanti a San Pietro','middle','nome',14);
      var k=4.35, px=48, py=220, s=k*.034283;
      posa('ig-sp-piazza',pianta,px,py,k);posa('ig-sp-oggi',pianta,px-211*s,py-227.35*s,s);
      punto(pianta,px,py,4.2);posa('ig-sp-obelisco',pianta,r1(px+32.2*k),py,k*1.9);
      nome(pianta,290,192,'La pianta attuale','middle','nome',14);
      punto(pianta,248,213,4.2);nome(pianta,258,217.5,'Altare maggiore','start','carta',13);
      posa('ig-sp-obelisco',pianta,248,235,8.3);nome(pianta,258,239.5,'Obelisco','start','carta',13);
      muovi(function(t){var v=E.io(fase(t,4800,6300)), k=lerp(1,184/352,v);cambia(f,'transform','translate('+r1(lerp(4,12,v))+','+r1(lerp(40,42,v))+') scale('+k.toFixed(4)+')');});
      sale(et,4400,4800);sale(pianta,4400,4800);
    }
  ];
  /* quadro 8: la scena segue gli Annali del regno dei Franchi (Carlo si rialza dalla preghiera, il papa gli mette la corona, il popolo acclama). Vesti, gesti e ambiente a schema */
  function incorona(p){
    var pianta=gruppo(p), sc=gruppo(p), et=gruppo(p), i;
    interno(pianta,false);
    finestra(sc,'ig-sp-s8',12,42,336,228);
    rett(sc,12,42,336,176,'#ead8b4');rett(sc,12,216,336,56,'#d8bd8e');rett(sc,12,216,336,2,'#b99a6b');
    pezzo(sc,'M30 216V112A54 54 0 0 1 138 112V216Z','#d9bb80');pezzo(sc,'M38 216V112A46 46 0 0 1 130 112V216Z','#f0dfb6');pezzo(sc,'M38 112A46 46 0 0 1 130 112Z',sfumatura('ig-sp-conca','linearGradient',{x1:0,y1:0,x2:0,y2:1},[[0,'#c79a3e'],[1,'#e6c679']]));linea(sc,'M30 216V112A54 54 0 0 1 138 112V216M38 112H130','#9a7346',.9);
    rett(sc,146,76,202,9,'#d4b683');rett(sc,146,84,202,2,'#a98355');
    for(i=0;i<6;i++){var cx=164+i*35;rett(sc,cx-5,96,10,114,pietra);rett(sc,cx-8,86,16,5,'#e9d9ba');pezzo(sc,'M'+(cx-7)+' 91h14l-2 6h-10Z','#cdb083');rett(sc,cx-8,209,16,7,'#cdb083');rett(sc,cx-5.500,50,11,20,'#f8edd2');linea(sc,'M'+(cx-5.5)+' 70V55.5a5.5 5.5 0 0 1 11 0V70Z','#b08c5c',.8,'#fbf4df');}
    el('circle',{cx:84,cy:176,r:74,fill:sfumatura('ig-sp-lume','radialGradient',{},[[0,'#ffe08a',.85],[.5,'#ffe9ae',.4],[1,'#fff0c8',0]])},sc);
    pezzo(sc,'M46 232L52 222H116L122 232Z','#efe1c2');linea(sc,'M46 232L52 222H116L122 232Z','#a98355',.8);      /* il gradino */
    rett(sc,60,188,48,34,'#fbf5e6');rett(sc,56,184,56,5,'#e5d2a8');linea(sc,'M60 189V222H108V189M56 184H112V189H56Z','#8d6a4f',.9);rett(sc,60,189,48,5,vino);
    linea(sc,'M77 222V208a7 7 0 0 1 14 0V222Z','#8d6a4f',.9,'#4a2f24');punto(sc,84,214,4,vino);
    linea(sc,'M84 184V166M78 172H90','#a87a22',2.2);[66,102].forEach(function(c){rett(sc,c-1.2,174,2.4,10,'#fffaf0');pezzo(sc,'M'+c+' 174c-2 -2.5 -.6 -4 0 -6c.6 2 2 3.500 0 6Z','#e79a2f');});
    /* una figura in piedi, alta 57 unità, coi piedi in (0,0). v: verso dello sguardo */
    function figura(g,o){
      var v=o.v||1;
      el('ellipse',{cx:0,cy:0,rx:11,ry:2.6,fill:'#5f3a30','fill-opacity':.22},g);
      pezzo(g,'M-9.500 0C-9 -16 -8.500 -30 -6.500 -39Q0 -45 6.500 -39C8.500 -30 9 -16 9.500 0Z',o.veste);
      if(o.manto)pezzo(g,'M'+(-7*v)+' -39Q0 -45 '+(6*v)+' -40Q'+(1*v)+' -30 '+(1*v)+' -4L'+(-11*v)+' -2Q'+(-11*v)+' -24 '+(-7*v)+' -39Z',o.manto);
      linea(g,'M-3 -2C-3 -14 -2 -24 -1 -32M4 -2C4 -12 3.500 -20 3 -28','#3a2417',.7).setAttribute('stroke-opacity','.35');
      rett(g,-1.8,-45,3.6,4.5,'#d8a884');el('ellipse',{cx:0,cy:-49.5,rx:4.6,ry:5.4,fill:'#e3b793'},g);
      pezzo(g,'M'+(-4.9*v)+' -48.500C'+(-5.600*v)+' -56 '+(-1*v)+' -57 '+(2*v)+' -55.500Q'+(4.800*v)+' -54.500 '+(4.4*v)+' -51.500Q'+(1*v)+' -53.500 '+(-1.8*v)+' -51.500L'+(-2.400*v)+' -45.500Z',o.capelli);
      if(o.barba)pezzo(g,'M'+(-1.6*v)+' -47.500Q'+(2*v)+' -48.500 '+(4.5*v)+' -48.500Q'+(4*v)+' -43 '+(1*v)+' -43Q'+(-1.5*v)+' -44 '+(-1.6*v)+' -47.500Z',o.barba);
    }
    var gente=gruppo(sc), braccia=gruppo(sc), tinte=['#7d5a48','#5f7280','#93713e','#6f7a58','#8a5148','#6a5a74','#a0835a','#54666b'];
    [[238,226,1.12],[266,224,1.12],[294,226,1.12],[322,224,1.12],[252,242,1.26],[281,244,1.26],[310,242,1.26],[338,244,1.26]].forEach(function(q,n){
      var h=n<4?gente:gruppo(sc);figura(gruppo(h,'translate('+q[0]+','+q[1]+') scale('+q[2]+')'),{v:-1,veste:tinte[n],capelli:['#4a3026','#7a5a3a','#3a2a22','#8a7a6a'][n%4],barba:n%3?null:'#4a3026',manto:n%2?tinte[(n+3)%8]:null});
      var a=gruppo(n<4?gente:sc,'translate('+q[0]+','+q[1]+') scale('+q[2]+')');linea(a,'M-5 -37L-12 -48L-13 -57M5 -37L9 -48L7 -58',tinte[n],3.6);[[-13,-59],[7,-60]].forEach(function(m){el('circle',{cx:m[0],cy:m[1],r:1.9,fill:'#e3b793'},a);});
      sale(a,13200+n*130,13900+n*130);
    });
    var P=[136,240,1.42], C=[186,242,1.42];
    var giu=gruppo(sc,'translate('+C[0]+','+C[1]+') scale('+C[2]+')'), su=gruppo(sc,'translate('+C[0]+','+C[1]+') scale('+C[2]+')');
    el('ellipse',{cx:3,cy:0,rx:15,ry:3,fill:'#5f3a30','fill-opacity':.22},giu);      /* in ginocchio, verso l'altare */
    pezzo(giu,'M-7 0Q-9 -8 -6 -14Q-8 -22 -4 -27Q2 -31 6 -26Q9 -16 14 -8Q19 -5 19 0Z','#7a3440');pezzo(giu,'M-3 -27Q3 -31 7 -26Q10 -15 19 -4L18 0H8Q6 -14 -3 -27Z','#35566b');
    linea(giu,'M-3 -23L-11 -19L-14 -24','#7a3440',3.6);el('circle',{cx:-14.5,cy:-25.500,r:1.9,fill:'#e3b793'},giu);
    el('ellipse',{cx:-3,cy:-34.5,rx:4.6,ry:5.2,fill:'#e3b793',transform:'rotate(-16 -3 -34.5)'},giu);pezzo(giu,'M2 -33Q3 -41 -3 -40.500Q-7 -40 -7 -37.500Q-3 -38 -1 -36L0 -30.500Z','#8a6238');pezzo(giu,'M-7.500 -33Q-3 -33 -1 -32Q-2 -28 -5 -28.500Q-7.500 -30 -7.500 -33Z','#8a6238');
    figura(su,{v:-1,veste:'#7a3440',manto:'#35566b',capelli:'#8a6238',barba:'#8a6238'});linea(su,'M-5 -37L-8 -27L-3 -23','#7a3440',3.6);el('circle',{cx:-2,cy:-22.500,r:1.9,fill:'#e3b793'},su);
    var papa=gruppo(sc,'translate('+P[0]+','+P[1]+') scale('+P[2]+')');figura(papa,{v:1,veste:'#fbf6ea',manto:'#d9b45c',capelli:'#a39685'});
    linea(papa,'M-3 -41Q1 -36 5 -41M1.500 -38V-14','#fffdf6',2.2);[[1.5,-33],[1.5,-25],[1.5,-17]].forEach(function(q){linea(papa,'M'+(q[0]-1.2)+' '+q[1]+'h2.4M'+q[0]+' '+(q[1]-1.2)+'v2.4','#5f3a30',.7);});
    var cor=gruppo(sc), arti=[linea(sc,'M0 0','#d9b45c',6),linea(sc,'M0 0','#e8c97c',6)], mani=[0,1].map(function(){return el('circle',{r:2.8,fill:'#e3b793'},sc);});
    pezzo(cor,'M-9 0Q0 3.200 9 0L9.6 -5.5Q0 -2.500 -9.6 -5.5Z','#d3a637');linea(cor,'M-9 0Q0 3.200 9 0L9.6 -5.5Q0 -2.500 -9.6 -5.5Z','#7c5a1c',.8);[-7,-2.4,2.4,7].forEach(function(x){el('circle',{cx:x,cy:-1.6-.012*x*x+.2,r:1,fill:vino},cor);});[[-9.4,-6.5],[0,-5],[9.4,-6.5]].forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:1.7,fill:'#e6c25c',stroke:'#7c5a1c','stroke-width':.6},cor);});
    nome(et,116,148,'Leone III','middle','carta',13);nome(et,202,148,'Carlo Magno','middle','carta',13);nome(et,296,148,'Il popolo','middle','carta',13);
    nome(et,84,262,'Tomba di Pietro','middle','nome',14);richiamo(et,'M84 250V220');
    var testa=C[1]-55*C[2]+1;
    muovi(function(t){
      mostra(pianta,1-fase(t,3000,3900));mostra(sc,fase(t,2900,3900));mostra(et,fase(t,4100,4900));
      var a=fase(t,7300,8300);mostra(giu,1-a);mostra(su,a);
      var v=E.io(fase(t,8800,11000)), x=lerp(163,C[0]-1,v), y=lerp(196,testa,v)-10*Math.sin(Math.PI*v), via=E.io(fase(t,11800,12800));
      cambia(cor,'transform','translate('+r1(x)+','+r1(y)+')');
      var hx=lerp(x-9,160,via), hy=lerp(y+1,200,via), sx=P[0]+6, sy=P[1]-38*P[2];
      arti.forEach(function(l,j){var dx=j?0:3,dy=j?1.500:-1.5;cambia(l,'d','M'+(sx-j*4)+' '+r1(sy)+'Q'+r1((sx+hx)/2)+' '+r1(Math.max(sy,hy)+9)+' '+r1(hx+dx)+' '+r1(hy+dy));mani[j].setAttribute('cx',r1(hx+dx));mani[j].setAttribute('cy',r1(hy+dy));});
    });
  }
  /* quadri 8 e 9: la stessa pianta, più vicina alla tomba */
  function interno(p,dopo){
    var x1=178,y1=156,k1=25, corpo=gruppo(p), vista=gruppo(corpo);
    posa('ig-sp-chiesa',vista);posa('ig-sp-colonnati',vista);
    sfuma(corpo,'ig-sp-velo'+(dopo?9:8),0,360,0,.2);
    var tx=x1-5.75*k1, sx=x1-5.35*k1, et=gruppo(p);
    if(!dopo){
      var fuori=gruppo(vista);posa('ig-sp-rotonda-seconda',fuori,-1.6,6.6,1);posa('ig-sp-obelisco',fuori,.7,6.9,1);
      var tetti=gruppo(vista);posa('ig-sp-quadriportico',tetti);posa('ig-sp-lamine',tetti);
      var luce=el('circle',{cx:sx+18,cy:y1,r:62,fill:sfumatura('ig-sp-luce','radialGradient',{},[[0,'#ffd873',.95],[.45,'#ffe29a',.55],[1,'#fff0c8',0]])},p);
      p.insertBefore(luce,et);
      muovi(function(t){var v=E.io(fase(t,1100,2700));mostra(tetti,1-fase(t,200,1200));mostra(fuori,1-fase(t,700,1400));
        cambia(vista,'transform','translate('+r1(lerp(X,x1,v))+','+r1(lerp(Y,y1,v))+') scale('+r2(lerp(K,k1,v))+')');mostra(luce,fase(t,2800,4200));});
    }else vista.setAttribute('transform','translate('+x1+','+y1+') scale('+k1+')');
    var altare=gruppo(p), vuoto=gruppo(p), segno=gruppo(p);
    rett(altare,sx-6,y1-15,15,30,'#fffaf0');linea(altare,'M'+(sx-6)+' '+(y1-15)+'h15v30h-15ZM'+(sx-3)+' '+(y1-12)+'h9v24h-9Z',bruno,1.1);
    linea(vuoto,'M'+(sx-6)+' '+(y1-15)+'h15v30h-15Z',vino,1.3).setAttribute('stroke-dasharray','4 3');
    tomba(segno,sx+1.5,y1,5.2);
    if(!dopo){
      mostra(vuoto,0);sale(altare,2600,3300);sale(segno,2600,3300);
    }else{
      var S0=10800, et3=gruppo(p), banda=gruppo(p);p.insertBefore(banda,altare);
      nome(et,150,262,'La tomba resta','middle','nome',14);richiamo(et,'M110 249L'+(sx+4)+' '+(y1+7));
      nome(et3,90,60,'L’altare portato via','start','carta');richiamo(et3,'M108 65L'+(sx+5)+' '+(y1-17));
      [[-15,-19],[-15,20],[19,-19],[19,20],[34,-8],[46,10],[60,-14]].forEach(function(q,n){
        var o=omino(banda,n%2?'#39444c':'#4d3a30'), ax=sx+1.5+q[0], ay=y1+q[1]+6;
        muovi(function(t){t-=S0;var v=E.io(fase(t,300+n*160,3000+n*160)), w=E.io(fase(t,4300,8600));cambia(o,'transform','translate('+r1(lerp(350+q[0]*.3,ax,v)+w*310)+','+r1(lerp(y1+6+q[1]*.3,ay,v)-1.3*Math.abs(Math.sin(t/150))*((v>0&&v<1)||(w>0&&w<1)?1:0))+')');mostra(o,fase(t,200+n*160,600+n*160)*(1-fase(t,7200,8200)));});
      });
      muovi(function(t){t-=S0;var w=E.io(fase(t,4300,8600)), su=E.io(fase(t,3600,4300));cambia(altare,'transform','translate('+r1(w*310)+','+r1(-5*su)+')');mostra(altare,1-fase(t,7200,8200));mostra(vuoto,fase(t,4300,5000));});
      sale(et3,S0+4600,S0+5400);sale(et,S0+6600,S0+7400);
    }
  }
  function omino(p,c){var g=gruppo(p);pezzo(g,'M-3.600 0L-3 -8.500Q0 -11.500 3 -8.500L3.600 0Z',c);el('circle',{cx:0,cy:-12.6,r:2.5,fill:'#c99a78',stroke:c,'stroke-width':.9},g);return g;}
  function nave(p){var g=gruppo(p);pezzo(g,'M-11 -1Q0 3.500 11 -3L8 4.500Q0 7 -7.500 4.500Z','#6b4632');linea(g,'M0 1V-17','#4a3026',1.1);linea(g,'M-7.500 -11L7.500 -18','#4a3026',.9);pezzo(g,'M-7.500 -11L7.500 -18Q6 -7 1 -2Z','#f3e4c4');linea(g,'M-7.500 -11L7.500 -18Q6 -7 1 -2Z','#8a6a4a',.6);return g;}
  function saccheggio(p){
    var G=window.RM_MAPPA, mare=gruppo(p), citta=gruppo(p), dentro=gruppo(p), n;
    interno(dentro,true);
    /* (a) il mare: TAPPE 846, «forse partita dalla Sicilia o dall'Africa settentrionale». Le due rotte sono a schema */
    var k=1.7, ox=-611, oy=-519;
    function M(q){return [r1(ox+k*q[0]),r1(oy+k*q[1])];}
    rett(mare,12,42,336,228,'#bcd6d6');var tz=gruppo(mare,'translate('+ox+','+oy+') scale('+k+')');finestra(mare,'ig-sp-m9',12,42,336,228);
    if(G){pezzo(tz,G.terra,'#ead9b6');linea(tz,G.terra,'#8a7a5c',.6);}
    var os=M([470.5,354.5]), ro=M([474.5,350.6]);
    [[[487,434],[478,404],os,900],[[431,449],[446,404],os,900]].forEach(function(v){
      var a=M(v[0]), b=M(v[1]), c=v[2], l=linea(mare,'M'+a+'Q'+b+' '+c,vino,2);l.setAttribute('stroke-dasharray','5 4');sale(l,900,1700);
      [0,.13,.26].forEach(function(d){var g=nave(mare);muovi(function(t){var f=E.io(entro((t-1100)/3700-d*.5)),u=1-f;cambia(g,'transform','translate('+r1(u*u*a[0]+2*u*f*b[0]+f*f*c[0])+','+r1(u*u*a[1]+2*u*f*b[1]+f*f*c[1])+') scale(.8)');mostra(g,fase(t,700,1300));});});
    });
    punto(mare,ro[0],ro[1],4.6);nome(mare,ro[0]+8,ro[1]-6,'Roma','start','roma',14);punto(mare,os[0],os[1],3.2,filo);nome(mare,os[0]-8,os[1]+1,'Ostia','end','carta',13);
    var si=M([492,441]), af=M([420,461]);nome(mare,si[0]+4,si[1]+5,'Sicilia?','middle','carta',13.5);nome(mare,af[0],af[1],'Africa?','middle','carta',13.5);
    /* (b) il Tevere: Liber Pontificalis, vita di Sergio II, 47: per acqua, a piedi e a cavallo; all'alba, dalle navi, a San Pietro */
    var kc=.43, cx=205, cy=158, zc=gruppo(citta,'translate('+cx+','+cy+') scale('+kc+')');
    rett(citta,12,42,336,228,'#f3e8d2');citta.insertBefore(citta.lastChild,zc);finestra(citta,'ig-sp-t9',12,42,336,228);
    posa('ig-sp-colli',zc,0,0,0,{opacity:.48});acqua(zc);linea(zc,tracciato(topo.mura)+'Z',vino,7);
    var f=topo.fiume.slice();if(f[0][1]<f[f.length-1][1])f.reverse();
    var da=0, fin=0, b=1e9;f.forEach(function(q,j){if(q[1]>270)da=j;var d=Math.hypot(q[0]+172,q[1]+96);if(d<b){b=d;fin=j;}});
    var corso=f.slice(da,fin+1), terra2=[[-150,275],[-172,190],[-195,110],[-215,40],[-222,-30],[-236,-88]];
    function lungo(q){var l=[0];for(var j=1;j<q.length;j++)l.push(l[j-1]+Math.hypot(q[j][0]-q[j-1][0],q[j][1]-q[j-1][1]));return function(v){var d=entro(v)*l[l.length-1],j=1;while(j<l.length-1&&l[j]<d)j++;var u=(d-l[j-1])/(l[j]-l[j-1]);return [r1(cx+kc*lerp(q[j-1][0],q[j][0],u)),r1(cy+kc*lerp(q[j-1][1],q[j][1],u))];};}
    var w1=lungo(corso), w2=lungo(terra2), w3=lungo([corso[corso.length-1],[-215,-104],[-240,-108]]);
    [corso,terra2].forEach(function(q,j){var l=linea(zc,tracciato(q),j?'#5f3a30':'#23566b',5);l.setAttribute('stroke-dasharray','11 9');});
    for(n=0;n<4;n++)(function(n){var g=nave(citta);muovi(function(t){var q=w1(E.io(fase(t,5700+n*230,8900+n*230))*(1-n*.07));cambia(g,'transform','translate('+q+') scale(.72)');});})(n);
    for(n=0;n<7;n++)(function(n){var g=omino(citta,n%2?'#39444c':'#4d3a30');muovi(function(t){var q=w2(E.io(fase(t,5700+n*170,8900+n*170)));cambia(g,'transform','translate('+r1(q[0]+(n%2?3:-3))+','+q[1]+') scale(.8)');mostra(g,1-fase(t,9700,10200));});})(n);
    for(n=0;n<4;n++)(function(n){var g=omino(citta,'#4d3a30');muovi(function(t){var q=w3(E.io(fase(t,9200+n*130,10200+n*130)));cambia(g,'transform','translate('+q+') scale(.8)');mostra(g,fase(t,9100+n*130,9300+n*130));});})(n);
    var a=[cx-259*kc,cy-108*kc];punto(citta,a[0],a[1],5);nome(citta,a[0]-2,a[1]-12,'San Pietro','middle','nome',14);nome(citta,cx+20,cy+2,'Roma','middle','roma',14);
    nome(citta,102,180,'A piedi','end','carta',13);nome(citta,102,197,'e a cavallo','end','carta',13);nome(citta,cx-16,267,'Per il Tevere','start','carta',13);
    muovi(function(t){mostra(mare,1-fase(t,5200,5800));mostra(citta,fase(t,5000,5600)*(1-fase(t,10500,11200)));mostra(dentro,fase(t,10400,11100));});
  }
  /* la pianta di oggi: Grikkorio, da Etienne (Li), CC BY-SA 3.0, ruotata di 90 gradi e ricolorata */
  (function(){
    var g=definito('ig-sp-oggi'), r=gruppo(g,'translate(0 450) rotate(-90)');
    linea(r,PIANTA_OGGI[1],'#855c3f',1);
    linea(r,PIANTA_OGGI[0],'#613e2e',1,'#bb9970');
  })();
  /* La fotografia si chiede all'apertura e si decodifica prima del quadro 12. Se manca, resta il disegno */
  var foto=(function(){
    var o={src:'img/infografiche/san-pietro-oggi.jpg'}, i=new Image(), pronta=false, attesa=[];
    function fatta(){pronta=true;attesa.forEach(function(f){f();});attesa=[];}
    i.onload=function(){if(i.decode)i.decode().then(fatta,fatta);else fatta();};
    o.quando=function(f){if(pronta)f();else attesa.push(f);};
    i.src=o.src;return o;
  })();
  var didascalie=[
    ['L’obelisco al centro del circo','Disegno schematico. Le tribune di legno sono un’ipotesi.'],      // SCHEDE.circonerone
    ['La terra ricopre l’antica pista e le tombe','Sezione schematica, non in scala. In basso, la pianta.'],      // SCHEDE.circonerone, età di Caracalla
    ['Le diverse cronologie proposte dagli studiosi','Barra: lavori. Rombo: consacrazione. Pianta indicativa.'],      // SCHEDE.pietro 320
    ['L’antica basilica di San Pietro vista dall’alto','Pianta indicativa.'],      // CERTEZZA.pietro
    ['La costruzione dei portici, 478–500 nel modello','Prima le colonne, poi le coperture. Pianta indicativa.'],      // SCHEDE.pietro 478, 500
    ['Dalle tegole di terracotta a quelle di bronzo','Rappresentazione schematica dei tetti.'],      // SCHEDE.pietro 630
    ['La fontana al centro dell’atrio','Ricostruzione schematica.'],      // SCHEDE.pietro 761, 780
    ['L’incoronazione davanti alla tomba di Pietro','Vesti, gesti e ambiente sono uno schema.'],      // TAPPE 800
    ['Il saccheggio dell’agosto 846','Rotte e percorsi schematici. Pianta indicativa.'],      // EVENTI.saraceni846
    ['27 giugno 852 · La benedizione delle nuove mura','Le torri a pianta quadrata non sono rappresentate.'],      // SCHEDE.leonine 852
    ['Lo stesso luogo, una nuova basilica','Stessa scala, approssimata. Fasi del cantiere schematiche.'],      // CERTEZZA.pietro
    ['Dal circo di Nerone a piazza San Pietro','Foto di Karelj. Pianta di Grikkorio, da Etienne (Li), adattata.']      // Wikimedia Commons
  ];
  quadri.forEach(function(q,i){
    indice=i;mosse[i]=[];
    S.battute.push({anno:q[0],testo:q[2],t:tempo});tempo+=1000*q[5];
    var g=gruppo(radice,'translate('+r1((W-360*scala)/2)+','+r1((H-318*scala)/2)+') scale('+scala+')');
    gruppi.push(g);g.style.display='none';g.setAttribute('data-quadro',i+1);
    disegni[i](gruppo(g));
    linea(g,'M12 35H348M12 276H348','#c9b799',.8);
    nome(g,180,25,q[1],null,'titolo',18);
    nome(g,180,291,didascalie[i][0],null,'nome',14);
    nome(g,180,312,didascalie[i][1],null,'nota',12.7);
  });
  /* i crediti con i rimandi, come per la Colonna Traiana dei «barbari» */
  function crediti(p){
    var c=h('span','ig-sp-crediti',null,p);
    function rimando(t,u){var a=h('a',null,t,c);a.href=u;a.target='_blank';a.rel='noopener noreferrer';}
    function testo(s){c.appendChild(document.createTextNode(s));}
    testo('Foto: ');rimando('Karelj, 2011','https://commons.wikimedia.org/wiki/File:Sv_Petr_Vatik%C3%A1n_3.jpg');testo(', pubblico dominio. Pianta: ');
    rimando('Grikkorio','https://commons.wikimedia.org/wiki/File:San_pietro_in_vaticano_(con_numeri).svg');testo(', da ');
    rimando('Etienne (Li)','https://commons.wikimedia.org/wiki/File:Basilica_Vaticana_-_Planimetria_eseguita_da_Etienne_-Li-_per_Wikipedia.PNG');testo(', adattata, ');
    rimando('CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/');testo('.');
  }
  var lato=S.fuori('ig-mu-postilla ig-sp-postilla');
  if(POCO)lato.hidden=true;
  indice=-1;S.dura=tempo;
  S.passo=function(t){
    var i=0;
    while(i+1<quadri.length&&t>=S.battute[i+1].t)i++;
    if(i!==indice){
      if(indice>=0)gruppi[indice].style.display='none';
      gruppi[i].style.display='';indice=i;
      lato.textContent=quadri[i][3];
      if(quadri[i][4])h('span','ig-sp-avviso',quadri[i][4],lato);
      if(i===11)crediti(h('span','ig-sp-avviso',null,lato));
    }
    var dt=t-S.battute[i].t;
    for(var j=0;j<mosse[i].length;j++)mosse[i][j](dt);
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    quadri.forEach(function(q,i){if(voci[i]){h('span','ig-mu-riserva',' '+q[3]+(q[4]?' '+q[4]:''),voci[i]);if(i===11){voci[i].appendChild(document.createTextNode(' '));crediti(voci[i]);}}});
    return document.createDocumentFragment();
  };
}

/* I Goti e Roma. Ogni quadro raccoglie data, titolo, racconto, nota e durata in secondi. */
var GOTI={
  titolo:'I Goti e Roma',      // TAPPE 378, 410, 418, 493, 552
  sotto:'Dal Danubio alle chiavi di Roma, dal 378 al 552',      // TAPPE 378 e 552
  invito:'Guarda gli undici quadri',      // GOTI.quadri
  fonte:'Ammiano Marcellino, Orosio, Marcellino Comes, l’Anonimo Valesiano, la Vita di Fulgenzio e Procopio. Sull’accordo in Aquitania, Walter Goffart. Sul mosaico di Ravenna, il catalogo PatER della Regione Emilia-Romagna. I mosaici sono disegnati oggi: figure, edifici e oggetti sono simbolici. Solo l’aspetto di Teodorico segue un ritratto dell’epoca, il medaglione d’oro di Morro d’Alba: di fronte, senza barba, con la mano alzata nel gesto di chi parla (Monika Ożóg, 2017). I colori sono nostri. Barba e capelli lunghi servono a riconoscere i Goti, ma allora li portavano anche altri (Patrick Amory). Nel 526 le due sagome vuote stanno per Boezio e Simmaco.',      // TAPPE 378, 410, 418 storici, 476, 493 voci, 526, 546, 552
  schema:'Mosaico di oggi · Figure di fantasia',
  schemaRe:'Mosaico di oggi · Il re segue il suo medaglione d’oro',      // GOTI.quadri
  foto:{src:'img/infografiche/ravenna-giustiniano-teodorico.jpg',w:741,h:1000,sotto:'Mosaico vero · Ravenna, Sant’Apollinare Nuovo',
    alt:'Mosaico con un uomo dal diadema di perle e dal mantello viola, su fondo d’oro. In alto la scritta Iustinian.',
    autore:'Username.Ruge',licenza:'CC BY-SA 4.0',pagina:'https://commons.wikimedia.org/wiki/File:Ravenna_Basilica_of_Sant%27Apollinare_Nuovo_Justinian_or_Theoderic.jpg'},
  quadri:[
    ["378", "Chi li lasciò entrare?", "Nel 376 Valente permette a un gruppo di Goti di attraversare il Danubio e stabilirsi nell’impero. Ridotti alla fame, si ribellano. Nel 378 sconfiggono l’esercito di Valente ad Adrianopoli.", "Molti di questi Goti erano cristiani ariani, come lo stesso Valente.", 12],      // TAPPE 378
    ["410", "Un generale di Roma", "Alarico, re dei Goti, era stato un generale al servizio di Roma. Ora, dopo due assedi e il fallimento delle trattative, i suoi uomini entrano in città.", "Le fonti divergono sulla durata del saccheggio. Orosio parla di tre giorni, Marcellino Comes di sei.", 11],      // TAPPE 410, testo e storici
    ["418 o 419", "Che cosa promettono i Visigoti?", "Roma permette ai Visigoti di stabilirsi in Aquitania, nella Gallia sudoccidentale. In cambio devono prestare servizio militare. Sono i «federati», alleati per trattato.", "Le cronache divergono sull’anno. Gli storici discutono se i Visigoti ricevettero terre o una parte delle imposte.", 12],      // TAPPE 418, testo e storici
    ["476", "A Roma resta il Senato", "In Italia Odoacre depone Romolo Augustolo. Le insegne imperiali partono per Costantinopoli. A Roma il Senato continua a riunirsi.", "Odoacre era un ufficiale dell’esercito in Italia.", 9],      // TAPPE 476
    ["493", "Un re ostrogoto in Italia", "Teodorico governa l’Italia da Ravenna. Lo aiutano funzionari romani. A Roma fa restaurare le mura e il teatro di Pompeo.", "Vieta anche di deviare l’acqua degli acquedotti.", 10],      // TAPPE 493 · EVENTI.teodorico493
    ["493-526", "È il volto di Teodorico?", "Questo mosaico è a Ravenna, in Sant’Apollinare Nuovo, la chiesa fatta costruire da Teodorico. La scritta dice Giustiniano. Secondo lo studioso Deichmann, però, in origine ritraeva Teodorico e le insegne imperiali furono aggiunte dopo.", "Altri studiosi vi vedono Giustiniano fin dall’inizio, oppure Anastasio o Giustino, imperatori d’Oriente al tempo di Teodorico.", 13, 'foto'],      // chiesto dall'utente il 21 dicembre 2026; scheda PatER 176844 letta quel giorno (Deichmann 1974, Ricci 1933, Bovini 1957)
    ["500", "Il re parla ai Romani", "Teodorico viene a Roma. Entra in Senato e parla al popolo. Fra chi lo ascolta c’è Fulgenzio, un monaco venuto dall’Africa.", "Secondo l’Anonimo Valesiano il re dispone che ogni anno si distribuisca grano al popolo romano e ai poveri.", 11],      // TAPPE 493, voci, Vita di Fulgenzio 27 e Anonimo Valesiano 66–67
    ["526", "Il re e i senatori", "Negli ultimi anni di Teodorico i rapporti con le famiglie più influenti di Roma si guastano. Il re fa uccidere il filosofo Boezio e il senatore Simmaco, suo suocero.", "Teodorico muore a Ravenna il 30 agosto 526. Gli succede il nipote Atalarico.", 11],      // TAPPE 526
    ["537", "L’acqua non arriva più", "Giustiniano ha mandato Belisario in Italia per riconquistarla. A Roma i Goti tagliano gli acquedotti. Le grandi terme chiudono.", "Dopo la guerra alcuni acquedotti torneranno in funzione. Le grandi terme resteranno chiuse.", 10],      // TAPPE 537 · EVENTI.assedio537
    ["546", "Chi può lasciare Roma?", "Totila prende Roma. Secondo Procopio, il re goto trattiene i senatori e manda gli altri abitanti in Campania.", "Nel 550 Totila riprende la città e richiama i senatori che erano in Campania.", 10],      // TAPPE 546, testo e storici · TAPPE 552
    ["552", "Le chiavi di Roma", "Narsete riconquista Roma e manda a Giustiniano le chiavi delle porte. Secondo Procopio è la quinta volta che la città cambia mano dall’inizio del regno dell’imperatore.", "Con la morte di Teia, ultimo re dei Goti in Italia, finisce il regno. L’Italia torna sotto il governo imperiale.", 12]      // TAPPE 552 · EVENTI.narsete552
  ]
};
/* Rifatta il 23 dicembre 2026 (l'utente: «la mano è ancora un po' strana. Poi puoi raffinarlo un po' soprattutto vestiti e visi che sono troppo schematici»): ogni quadro è un mosaico di tessere preparato con
   src/mosaico (mosaico.js posa le tessere, goti.js disegna le figure). Il re del 493, 500 e 526 segue il medaglione d'oro di Teodorico. L'acqua del 537 si muove sopra il mosaico.
   sc = immagini del quadro (la seconda entra dopo), pan = da dove a dove guarda lo schermo stretto, zu = quanto si avvicina e dove */
var GOTI_SC=[{sc:['danubio'],pan:[.36,.64],zu:[.1,.46,.42]},{sc:['alarico0','alarico1'],pan:[.5,.5],zu:[.12,.5,.45]},{sc:['patto'],pan:[.5,.5],zu:[.12,.5,.5]},{sc:['insegne'],pan:[.36,.72],zu:[.08,.6,.5]},{sc:['teodorico'],pan:[.42,.56],zu:[.12,.42,.35],re:1},{foto:1},{sc:['parla'],pan:[.5,.5],zu:[.16,.5,.42],re:1},
  {sc:['senatori0','senatori1'],pan:[.42,.6],zu:[.08,.5,.4],re:1},{sc:['acqua0','acqua1'],pan:[.44,.5],zu:[.06,.4,.4],acqua:1},{sc:['lasciare'],pan:[.34,.68],zu:[.08,.55,.4]},{sc:['chiavi'],pan:[.46,.54],zu:[.14,.5,.55]}];
function disegnaGoti(svg,S,W,H){
  var quadri=GOTI.quadri, basso=H<400, stretto=W<430, indice=-1, tempo=1300, FO=GOTI.foto, dir='img/infografiche/goti/';
  var tiH=Math.round(basso?30:clamp(W*.085,34,58)), noH=Math.round(basso?22:clamp(W*.05,24,36)), frH=Math.round(clamp(W*.036,13,28));
  var defs=el('defs',{},svg), y0=tiH+frH, h0=H-tiH-noH-frH*2, cp=el('clipPath',{id:'ig-go-taglio'},defs); el('rect',{x:0,y:y0-1,width:W,height:h0+2},cp);
  var piano=el('g',{'clip-path':'url(#ig-go-taglio)'},svg), k=Math.max(W/1200,h0/820), LL=1200*k, AA=820*k, libero=LL-W, gruppi=[];
  function img(par,n,x,y,w,h){ var e=el('image',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),preserveAspectRatio:'none'},par); e._src=dir+n+'.webp'; return e; }
  function carica(i){ var g=gruppi[i]; if(!g||g.pronto) return; g.pronto=true; g.im.forEach(function(e){ href(e,e._src); }); }
  /* il fregio di rombi, a passo intero, sopra e sotto */
  [tiH,H-noH-frH].forEach(function(y){ var w=frH*1200/44, n=Math.ceil(W/w)+1, x=(W-n*w)/2, id='ig-go-fr'+y, c=el('clipPath',{id:id},defs), g; el('rect',{x:0,y:y,width:W,height:frH},c); g=el('g',{'clip-path':'url(#'+id+')'},svg); for(var j=0;j<n;j++) href(img(g,'fregio',x+j*w,y,w+.6,frH),dir+'fregio.webp'); });
  function filoOro(y){ el('rect',{x:0,y:r1(y-1),width:W,height:2,fill:'#6e4a1c','fill-opacity':.75},svg); } filoOro(y0); filoOro(y0+h0); filoOro(tiH); filoOro(H-noH);
  quadri.forEach(function(q,i){ var sc=GOTI_SC[i], g=el('g',{'class':'ig-f'},piano), z=el('g',null,g), Q={g:g,z:z,sc:sc,im:[],lati:[]};
    S.battute.push({anno:q[0],testo:q[2],t:tempo}); Q.t=tempo; tempo+=1000*q[4];
    var oy=y0+(h0-AA)*.55;
    (sc.foto?['fondo']:sc.sc).forEach(function(n,j){ var e=img(z,n,0,oy,LL,AA); if(j){ e.setAttribute('class','ig-go-dopo'); Q.dopo=e; } Q.im.push(e); });
    Q.oy=oy;
    if(sc.foto){ var a=h0*.94, l=Math.min(a*FO.w/FO.h,W-30); a=l*FO.h/FO.w; var x=(W-l)/2, y=y0+(h0-a)/2, c=el('g',null,g); el('rect',{x:r1(x-7),y:r1(y-7),width:r1(l+14),height:r1(a+14),rx:2,fill:'#5a3a22'},c); el('rect',{x:r1(x-4),y:r1(y-4),width:r1(l+8),height:r1(a+8),fill:'#ecc76b'},c); var f=el('image',{x:r1(x),y:r1(y),width:r1(l),height:r1(a),role:'img','aria-label':FO.alt},c); f._src=FO.src; Q.im.push(f); }
    if(sc.acqua){ var w=el('g',{transform:'translate(0,'+r1(oy)+') scale('+k.toFixed(4)+')','class':'ig-go-acqua'},z); Q.w=[[ 'M-20 212H1220',0],['M-20 224H1220',0],['M-20 212H428C476 212 492 246 494 304L500 706',1],['M-20 224H428C462 226 470 262 470 312L470 706',1],['M396 726C440 744 540 744 590 722',1]].map(function(v,j){ return {e:el('path',{d:v[0],fill:'none',stroke:j%2?'#bfe3e2':'#f0fbf4','stroke-width':7,'stroke-dasharray':'10 5 10 38 10 24'},w),r:v[1],v:j===4?.03:.085+.02*(j%2)}; }); }
    gruppi.push(Q); });
  S.dura=tempo;
  var titolo=el('text',{x:W/2,y:r1(tiH*.7),'text-anchor':'middle','class':'ig-go-titolo'},svg), nota=el('text',{x:W/2,y:r1(H-noH*.3),'text-anchor':'middle','class':'ig-go-nota','font-size':r1(clamp(W/27,12.5,19))},svg);
  var lato=S.fuori('ig-go-postilla'); if(!TEL&&W>600) lato.parentNode.insertBefore(lato,lato.parentNode.querySelector('.ig-comandi')); if(POCO) lato.hidden=true;
  function credito(p){ var s=h('span','ig-go-credito',null,p); s.appendChild(document.createTextNode('Foto: ')); [[FO.autore,FO.pagina],[FO.licenza,'https://creativecommons.org/licenses/by-sa/4.0/']].forEach(function(v,j){ if(j) s.appendChild(document.createTextNode(' · ')); var a=h('a',null,v[0],s); a.href=v[1]; a.target='_blank'; a.rel='noopener noreferrer'; }); s.appendChild(document.createTextNode(' · ritagliata')); }
  function scrivi1(e,t,f){ e.textContent=t; e.style.fontSize=r1(f)+'px'; var l=largo(e); if(l>W-16) e.style.fontSize=r1(f*(W-16)/l)+'px'; }
  S.passo=function(t){ var i=0; while(i+1<quadri.length&&t>=S.battute[i+1].t) i++;
    if(i!==indice){ indice=i; carica(i); carica(i+1); gruppi.forEach(function(g,j){ cls(g.g,'vis',j===i); }); scrivi1(titolo,quadri[i][1],basso?21:clamp(W/19,20,33)); scrivi1(nota,quadri[i][5]?FO.sotto:gruppi[i].sc.re?GOTI.schemaRe:GOTI.schema,clamp(W/27,12.5,19)); lato.textContent=quadri[i][3]; if(quadri[i][5]) credito(lato); }
    var g=gruppi[i], dt=t-g.t, dura=quadri[i][4]*1000, u=E.io(clamp(dt/(dura*.82),0,1)); if(g.sc.foto) return;
    var s=1+g.sc.zu[0]*(g.dopo?u:1-u), fx=g.sc.zu[1]*LL, fy=g.oy+g.sc.zu[2]*AA, c=lerp(g.sc.pan[0],g.sc.pan[1],u)*LL, x=clamp(W/2-(fx+(c-fx)*s),W-(fx+(LL-fx)*s),-(fx-fx*s));
    fissa(g.z,'transform','translate('+r1(x+fx*(1-s))+','+r1(fy*(1-s))+') scale('+s.toFixed(4)+')');
    if(g.dopo) cls(g.dopo,'vis',dt>dura*(g.w?.3:.42));
    if(g.w){ var rotto=dt>dura*.3; g.w.forEach(function(v){ cls(v.e,'via',v.r?!rotto:rotto); v.e.setAttribute('stroke-dashoffset',r1(-(dt*v.v)%97)); }); } };
  S.fermo=function(colonna){ var voci=colonna.querySelectorAll('.ig-elenco>li'); quadri.forEach(function(q,i){ if(!voci[i]) return; var nome=h('strong','ig-go-nome',q[1]); voci[i].insertBefore(nome,voci[i].querySelector('b').nextSibling); h('span','ig-go-riserva',' '+q[3],voci[i]); if(q[5]){ var im=h('img','ig-go-foto',null,voci[i]); im.width=FO.w; im.height=FO.h; im.alt=FO.alt; im.src=FO.src; credito(voci[i]); } }); return document.createDocumentFragment(); };
}

/* Il Colosseo, storia di un luogo. Rifatta il 23 dicembre 2026 (l'utente: «dopo il fulmine mostra i restauri. Poi sei sicuro che il Colosseo prenda praticamente tutta la valle? Per mostrare la fine dei combattimenti
   all'interno però mostra qualcosa che accade prima. Poi non c'è stata anche una battaglia navale all'inizio? Non è molto chiaro nella fase finale dei crolli. Devi arrivare alla versione attuale»): venti quadri, tavole del plastico
   (src/plastico/colosseo.js), tutti i crolli (12-19) dalla stessa inquadratura, con la piantina delle arcate dell'anello esterno. Le fonti sono quelle della Ricerca 7 (A e B) e del fascicolo colosseo-pubblico-palco */
var COLOSSEO={
  titolo:'Il Colosseo, storia di un luogo',      // SCHEDE.colosseo
  sotto:'La valle prima dei giochi e dopo l’ultima caccia',      // A 1–3, SCHEDE.colosseo
  invito:'Guarda i venti quadri',      // COLOSSEO.quadri
  schema:'Veduta schematica della valle · Da sud',      // MONUMENTI.colosseo
  fonte:'Svetonio (Tito 7, Domiziano 4), Marziale (Spettacoli 24), Cassio Dione (LXVI 25 e LXXVIII 25), Teodoreto (Storia ecclesiastica V 26) e Cassiodoro. Lanciani, Colagrossi, Alföldy, Platner e Ashby, Beste e Rea, G. Ville, Parco archeologico del Colosseo, Dizionario Biografico degli Italiani e Ministero della Cultura. Le tavole sono schemi in 3D: la forma del terreno, i colori, gli alberi, le persone, le navi, i ripari, le macerie e le strade sono indicativi; la forma dell’edificio segue le sue misure. Le misure del fondo della valle (circa 310 per 240 metri) sono approssimate. La data del crollo del lato sud è incerta (847, 1349 o un processo lungo), come quella dell’ultimo combattimento fra gladiatori.',      // A 1–4, B 5–11, SCHEDE.colosseo, dossier colosseo-pubblico-palco §§2–3
  foto:{src:'img/infografiche/colosseo-oggi.jpg',sotto:'Fotografia · Da sud',autore:'Aeroshot.it',licenza:'CC BY-SA 4.0',
    alt:'Il Colosseo dall’alto, da sud: davanti il lato più basso, in fondo l’anello esterno intero, a destra lo sperone di mattoni.',
    pagina:'https://commons.wikimedia.org/wiki/File:Foto_aerea_del_Colosseo.jpg'},
  /* [anno (etichetta in alto), titolo, testo, nota, secondi, tavole [chiave,fx,fy,zoom,frazione di cambio], piantina] */
  quadri:[
    ['Prima di Nerone','La valle prima dei giochi','Prima di Nerone qui c’è una valle umida, con strade e luoghi di culto.','L’incrocio e le zone umide sono indicativi.',9,[['valle',.5,.5,.05]]],      // A 1a, Asciutti 2015, p. 3 e 1c, Lanciani 1897, p. 369
    ['Dopo il 64','La reggia di Nerone','Dopo l’incendio del 64 Nerone costruisce la Domus Aurea, una reggia immensa. Nella valle fa scavare un lago, che Svetonio paragona a un mare.','Il palazzo era sul colle Oppio, il Colosso nel vestibolo sulla Velia. Attorno al lago c’erano altri edifici, campi, vigne e boschi. Forme e posizioni sono indicative.',13,[['lago',.5,.5,.05]]],      // Svetonio, Nerone 31; Platner e Ashby, voce Domus Aurea, pp. 166-170
    ['Vespasiano','Dove c’era il lago','Vespasiano fa costruire l’anfiteatro dove c’era il lago. Forse lo paga col bottino di guerra.','Del bottino parla un’iscrizione che Alföldy ha ricostruito dai fori dei chiodi. Il palazzo sull’Oppio resta: brucia nel 104 e Traiano vi costruisce sopra le sue terme.',12,[['fondazioni',.5,.5,.05]]],      // A 2–3, Marziale, Spettacoli 2, Svetonio, Vespasiano 9, Alföldy 1995, pp. 209 e 213
    ['80','L’inaugurazione','Tito inaugura l’Anfiteatro Flavio, il nostro Colosseo, accanto alle terme che fa costruire sul colle Oppio. Misura 188 per 156 metri.','Il fondo della valle misura circa 310 per 240 metri: il Colosseo non la riempie, e la piantina qui accanto lo mostra in scala. Le misure sono approssimate.',13,[['inaugurazione',.5,.55,.05]],'misure'],      // SCHEDE.colosseo e SCHEDE.tito, voci 80; misure del modello (dossier §§2–3), fondovalle dalla topografia del modello
    ['80 · l’acqua','Navi nell’arena?','Cassio Dione racconta che nell’80 Tito riempì d’acqua il teatro e vi fece combattere piccole navi: Corciresi contro Corinzi. Svetonio invece colloca la battaglia navale di Tito «nella vecchia naumachia».','Per Svetonio l’acqua nell’anfiteatro è di Domiziano. Colagrossi (1913) crede a tutte e due; per Coleman (1993) la questione è aperta. Navi e acqua sono uno schema.',14,[['acqua',.5,.55,.06]]],      // Cassio Dione LXVI 25; Svetonio, Tito 7, 3 e Domiziano 4, 1-2; Marziale, Spettacoli 24; Colagrossi, pp. 245-248; Coleman, JRS 83 (estratto)
    ['Il pubblico','Chi siede vicino all’arena?','I senatori siedono sul podio, a pochi passi dall’arena. La capienza stimata è di circa 45.000 persone sedute e altre 5.000 in piedi.','Il palco imperiale era a nord o a sud? Le fonti divergono. La folla è indicativa.',12,[['pubblico',.5,.5,.05]]],      // SCHEDE.colosseo, Hülsen in Platner e Ashby, Beste e Rea 2022, dossier §§2–3, SCHEDE.colosso 128
    ['217','Un fulmine sulla cima','Un fulmine colpisce il Colosseo e la parte alta prende fuoco. Per anni non si combatte più nell’edificio.','Il disegno indica la parte alta. Non conosciamo l’estensione esatta dei danni.',10,[['fulmine',.5,.5,.05]]],      // SCHEDE.colosseo, voce 217, dossier §§2.1 e 2.2, Cassio Dione LXXVIII 25
    ['222–223','I restauri','Elagabalo e poi Alessandro Severo restaurano l’edificio. I giochi tornano nel 222-223 e, secondo Platner, durano fino a Gordiano III.','Impalcature, gru e sedili nuovi in alto sono uno schema. Un altro fulmine nel 250 e un altro restauro, forse di Decio, sono ipotesi.',12,[['restauri',.5,.5,.05]]],      // dossier colosseo-pubblico-palco §2.1 (Beste e Rea, pp. 6-7; Platner e Ashby, Girolamo)
    ['Gladiatori','Si combatte nell’arena','Nell’arena si combatte con armi diverse. Qui un murmillone contro un reziario, sotto gli occhi di un arbitro.','Coppia, armi e colori sono uno schema, senza sangue, e le figure davanti sono più grandi del vero: le fonti non dicono quali coppie si vedessero in un giorno di giochi. Il pubblico, dietro, è appena accennato.',12,[['gladiatori',.5,.5,.03]]],      // Beste e Rea; dossier §2 (gladiatori fino al 434-438); scene-21.md §Colosseo
    ['V secolo','Il monaco e la fine dei giochi','Secondo Teodoreto, il monaco Telemaco scende nello stadio per separare due gladiatori e il pubblico lo lapida. Allora Onorio proibisce i combattimenti. Dopo i terremoti si riparano arena e podio.','Teodoreto non dà l’anno (il 404 è una data moderna) e dice «stadio», non Colosseo. Per G. Ville i gladiatori finiscono fra il 434 e il 438. Il gesto del monaco, a braccia aperte, è immaginato.',15,[['telemaco',.5,.5,.03],['silenzio',.5,.55,.04,.5]]],      // Teodoreto, Storia ecclesiastica V 26 (traduzione inglese del 1892); Ville 1960; Beste e Rea; iscrizione di Lampadio (terremoto del 443)
    ['523','Le ultime cacce documentate','Anche senza gladiatori, la gente torna al Colosseo per le cacce agli animali. L’ultima testimonianza risale al regno di Teodorico.','Non sappiamo quante persone assistessero ancora agli spettacoli.',11,[['cacce',.5,.5,.05]]],      // TAPPE 493, EVENTI.teodorico493, SCHEDE.colosseo 523, Cassiodoro, Variae V 42
    ['VI–IX secolo','Si abita al Colosseo','Dove sono state tolte le lastre di travertino sorgono ripari, stalle e recinti. Almeno dal IX secolo qui si abita stabilmente. L’anello esterno è ancora tutto in piedi: 80 arcate.','Terra, blocchi ed erba nell’arena sono uno schema. Anche i ripari e la loro posizione sono indicativi.',12,[['abitato',.5,.55,.04]],'arcate0'],      // SCHEDE.colosseo, voci fine del VI secolo e VI–IX secolo, scavi del Parco
    ['847 e 1349','Cade il lato sud','Il lato sud non cadde in un giorno: secondo il Parco archeologico i crolli iniziano già fra il VI e il VII secolo. Alla fine restano in piedi 33 arcate su 80, quelle a nord.','Beste e Rea pensano al terremoto dell’847; la data tradizionale è il 1349, ma la lettera di Petrarca non nomina il Colosseo. La data resta incerta.',14,[['abitato',.5,.55,.04],['crollo',.5,.55,.04,.3]],'arcate1'],      // B 6, 11, Colagrossi pp. 163–164, SCHEDE.colosseo, TAPPE 852, EVENTI.leonina852; Beste e Rea (33 arcate su 80)
    ['1130','La fortezza dei Frangipane','Dal 1130 circa il Colosseo è una fortezza dei Frangipane. L’anello esterno è sempre quello di prima: 33 arcate su 80.','Torri e case sono uno schema.',11,[['fortezza',.5,.55,.04]],'arcate'],      // B 5, Colagrossi pp. 149–150
    ['1362–1703','La cava','Per secoli il Colosseo è una cava: si portano via blocchi di travertino. Nel 1452 un solo appaltatore ne porta via 2.522 carri in nove mesi.','Gru e carri sono uno schema. Del crollo delle arcate non cambia nulla: restano le stesse 33.',12,[['cava',.5,.55,.04]],'arcate'],      // B 7, Colagrossi pp. 221–222, Lanciani p. 375
    ['1749','La croce','Nel 1749 al centro dell’arena si alza una croce, tolta nel 1874. Intorno crescono erbe, cespugli e alberi.','Le piante nell’arena sono uno schema.',10,[['croce',.5,.55,.04]],'arcate'],      // B 8
    ['1806–1852','Due speroni di mattoni','Nell’Ottocento due speroni di mattoni fermano i crolli: quello di Stern a est, nel 1806, e quello di Valadier a ovest. Le arcate in piedi restano 33, più i due speroni.','Le date degli speroni vengono dalle fonti del Parco e di Catini. Per l’anno di Valadier le fonti non concordano.',12,[['speroni',.5,.55,.04]],'speroni'],      // B 9, Catini, Dizionario Biografico, Parco e MiC
    ['1874–1936','Gli ipogei e la via dell’Impero','Dopo il 1874 si scavano gli ambienti sotto l’arena. Negli anni Trenta del Novecento si apre la via dell’Impero e spariscono la Meta Sudans e la base del Colosso.','Per le demolizioni le fonti danno il 1933 o il 1936. Strada e scavi sono schematici.',12,[['scavi',.5,.55,.04]],'speroni'],      // B 9–10, SCHEDE.colosso e SCHEDE.metasudans
    ['Oggi','Che cosa manca?','Dopo i restauri del 2013-2016 la facciata è pulita. L’anello esterno resta intero solo a nord: a sud mancano i due corridoi esterni, e restano le 33 arcate di sempre.','Il disegno mostra gli ambienti sotto l’arena in modo schematico.',12,[['oggi',.5,.55,.04]],'speroni'],      // B 9 e 11, Lanciani p. 377, Parco, Ambulacri meridionali, SCHEDE.colosseo 1349; restauri 2013-2016 (Parco e MiC)
    ['Dal vero','Il Colosseo di oggi','Quasi la stessa vista, dal vero. In fondo c’è l’anello esterno ancora intero, davanti il lato sud, più basso. A destra lo sperone di Stern.','Fotografia aerea del 2017.',11,null,'foto']      // chiesto dall'utente il 21 dicembre 2026; fotografia guardata
  ]
};
function quadroPl2(par,src,bx,fx,fy,zu,PW,PH){ var g=el('g',{'class':'ig-f'},par), z=el('g',null,g), k=Math.max(bx[2]/PW,bx[3]/PH), w=PW*k, h=PH*k, x0=clamp(bx[0]+bx[2]/2-fx*w,bx[0]+bx[2]-w,bx[0]), y0=clamp(bx[1]+bx[3]/2-fy*h,bx[1]+bx[3]-h,bx[1]), im=el('image',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(h),preserveAspectRatio:'none'},z); href(im,'img/infografiche/'+src);
  return {g:g,z:z,zoom:function(f){ var s=1+(zu||0)*f, cx=x0+fx*w, cy=y0+fy*h; fissa(z,'transform','translate('+r1(cx*(1-s))+','+r1(cy*(1-s))+') scale('+s.toFixed(4)+')'); }}; }
function disegnaColosseo(svg,S,W,H){
  var Q=COLOSSEO.quadri, FO=COLOSSEO.foto, defs=el('defs',null,svg), pi=Math.PI, i, k;
  var oriz=W/H>=1.15, basso=oriz&&H<420, porta=!oriz;
  /* la nota: corpo e righe (si misura la più lunga, così la fascia è alta quanto serve e non di più) */
  var fz=basso?12.5:porta?13.5:clamp(W*.02,16,18.5), tw0=basso?0:(porta?W-28:W-44), nMax=1;
  if(!basso){ var tm=el('text',{x:0,y:0,'class':'ig-cx-corpo'},svg); tm.style.fontSize=fz+'px'; tm.style.fontStyle='italic'; Q.forEach(function(q){ while(tm.firstChild) tm.removeChild(tm.firstChild); var n=avvolgi(tm,q[3],tw0,fz*1.3); if(n>nMax) nMax=n; }); svg.removeChild(tm); }
  var fh=basso?0:Math.round(clamp((porta?40:48)+nMax*fz*1.3+(porta?8:10),porta?96:84,H*(porta?.3:.27))), IB, TB;
  if(basso){ var wi=Math.round(Math.min(W*.64,H*1.5)); IB=[0,0,wi,H]; TB=[wi,0,W-wi,H]; }
  else { IB=[0,0,W,H-fh]; TB=[0,H-fh,W,fh]; }
  var vert=IB[2]/IB[3]<1.15, PW=vert?810:1350, PH=vert?1080:900;
  el('rect',{x:0,y:0,width:W,height:H,fill:'#F6EFDD'},svg);
  var cp=el('clipPath',{id:'ig-cx-clip'},defs); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],rx:basso?6:4},cp);
  var gI=el('g',{'clip-path':'url(#ig-cx-clip)'},svg); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'#EADFC4'},gI);
  el('rect',{x:TB[0],y:TB[1],width:TB[2],height:TB[3],'class':'ig-m-fascia'},svg);
  var gT=el('g',null,svg), gC=el('g',null,svg);      // gT: i testi di ogni quadro; gC: titolo e piantina sopra l'immagine
  var foto=null;
  /* ---- la piantina: l'anello esterno a 80 arcate, visto dall'alto, nord in alto (sul telefono in piedi sta nell'angolo alto a destra della scena) ---- */
  var pw=basso?Math.min(TB[2]-24,150):porta?124:clamp(IB[2]*.17,150,210), ph=pw*(porta?.98:.95), px, py;
  if(basso){ px=TB[0]+(TB[2]-pw)/2; py=H-ph-10; } else if(porta){ px=W-pw-8; py=8; } else { px=W-pw-12; py=12; }
  var gP=el('g',{'class':'ig-f ig-cx-pianta'},gC); el('rect',{x:r1(px),y:r1(py),width:r1(pw),height:r1(ph),rx:8,'class':'ig-cx-pcard'},gP);
  var pcx=px+pw/2, pcy=py+ph*(porta?.44:.4), prx=pw*(porta?.255:.27), pry=prx*156/188, gE=el('g',null,gP), arche=[], ang=2*pi/80;
  function ell(par,rx,ry,cl){ return el('ellipse',{cx:r1(pcx),cy:r1(pcy),rx:r1(rx),ry:r1(ry),'class':cl},par); }
  var vall=ell(gE,prx*310/188,pry*240/156,'ig-cx-valle'), piaz=ell(gE,prx*223/188,pry*191/156,'ig-cx-piazza');
  function pt(r,a){ return [pcx+r*prx*Math.cos(a),pcy+r*pry*Math.sin(a)]; }
  for(k=0;k<80;k++){ var a0=k*ang, a1=(k+1)*ang-.012, A=pt(1,a0), B=pt(1,a1), C=pt(.86,a1), D=pt(.86,a0); arche.push(el('path',{d:'M'+xy(A)+' A'+r1(prx)+' '+r1(pry)+' 0 0 1 '+xy(B)+' L'+xy(C)+' A'+r1(prx*.86)+' '+r1(pry*.86)+' 0 0 0 '+xy(D)+'Z','class':'ig-cx-arco'},gE)); }
  var arena=ell(gE,prx*86/188,pry*54/156,'ig-cx-arena');
  var sper=[el('rect',{x:r1(pcx+prx*1.0-3),y:r1(pcy-pry*.25-6),width:7,height:12,rx:1.5,'class':'ig-cx-sperone'},gE),el('rect',{x:r1(pcx-prx*1.0-4),y:r1(pcy+pry*.04-6),width:7,height:12,rx:1.5,'class':'ig-cx-sperone'},gE)];
  var pfs=basso?9.5:porta?10:11, pN=tx(gP,pcx,py+pfs+3,'ig-cx-pn','N','middle'), pS=tx(gP,pcx,py+ph-(porta?21:basso?22:26),'ig-cx-pn','','middle');
  var pT=tx(gP,px+pw/2,py+ph-(porta?8:basso?8:10),'ig-cx-pt','','middle');
  [pN,pS,pT].forEach(function(t){ t.style.fontSize=pfs+'px'; });
  function piantina(modo,f){      /* f: da 0 a 1 la caduta del lato sud (solo modo arcate1) */
    cls(gP,'vis',!!modo); if(!modo) return;
    var mis=modo==='misure'; cls(vall,'vis',mis); cls(piaz,'vis',mis); fissa(arena,'display',mis||modo!=='misure'?'':'none');
    pT.textContent=mis?(porta?'valle 310 × 240 m':'valle circa 310 × 240 m'):'';
    pS.textContent=mis?(porta?'188 × 156 m':'Colosseo 188 × 156 m'):'lato sud'; pN.textContent='N';
    var n=0;
    for(k=0;k<80;k++){ var nord=k>=44&&k<=76, st=1;      /* 1 in piedi, 2 abbassata, 0 caduta */
      if(!nord&&modo!=='misure'){ if(modo==='arcate0') st=(k>5&&k<35)?2:1; else if(modo==='arcate1'){ var dk=Math.abs(k-20), d=Math.min(dk,80-dk)/23; st=f>=Math.min(.98,d*.9+.02)?0:((k>5&&k<35)?2:1); } else st=0; }
      if(nord&&modo==='misure') st=1; if(k<44||k>76) if(modo==='misure') st=1;
      cls(arche[k],'giu',st===0); cls(arche[k],'basso',st===2); if(st) n++; }
    sper.forEach(function(s){ cls(s,'vis',modo==='speroni'); });
    if(!mis) pT.textContent=n+(porta?' su 80 in piedi':' arcate in piedi su 80');
  }
  /* ---- titolo e anno sull'immagine ---- */
  var tx0=basso?TB[0]+8:12, ty0=basso?10:12, tw=basso?TB[2]-16:porta?W-24-pw-8:Math.min(W*.5,420), tfs=basso?18:porta?17.5:clamp(IB[2]*.02,19,25);
  var gTit=el('g',{'class':'ig-f vis'},gC), tcard=el('rect',{x:tx0,y:ty0,width:r1(tw),height:10,rx:8,'class':'ig-cx-tcard'},gTit), tA=tx(gTit,tx0+14,ty0+(basso?17:20),'ig-m-testata','','start'), tTi=el('text',{x:tx0+14,y:0,'class':'ig-cx-titolo'},gTit);
  tTi.style.fontSize=tfs+'px'; tA.style.fontSize=(basso?10.5:12)+'px';
  /* ---- da dove si guarda: una riga in basso sulla scena, per i crolli ---- */
  var gV=el('g',{'class':'ig-f'},gC), vR=el('rect',{x:0,y:0,width:10,height:basso?20:24,rx:12,'class':'ig-cx-tcard'},gV), vT=tx(gV,0,0,'ig-cx-pt','','middle'); vT.style.fontSize=(basso?10:porta?11.5:13)+'px'; var vModo=null;
  var VISTE={arcate0:'Da sud: in primo piano l’anello esterno, ancora intero',arcate1:'Da sud: cade il lato sud, il nord resta in piedi',arcate:'Da sud: manca il lato sud, in fondo resta il nord',speroni:'Da sud: il lato sud manca, il nord e due speroni restano'};
  function vista(m){ if(m===vModo) return; vModo=m; cls(gV,'vis',!!(m&&VISTE[m])); if(!m||!VISTE[m]) return; vT.textContent=VISTE[m]; var lw=largo(vT)+26, cx=IB[0]+IB[2]/2, by=IB[1]+IB[3]-(basso?8:12)-(basso?20:24); vR.setAttribute('width',r1(lw)); vR.setAttribute('x',r1(cx-lw/2)); vR.setAttribute('y',r1(by)); vT.setAttribute('x',r1(cx)); vT.setAttribute('y',r1(by+(basso?14:16))); }
  /* ---- una tavola, creata solo alla prima visita ---- */
  var piani=Q.map(function(q){ return null; });
  function tavole(j){ if(piani[j]||!Q[j][5]) return piani[j]; piani[j]=Q[j][5].map(function(p){ var a=quadroPl2(gI,'plastico/colosseo/'+p[0]+(vert?'_v':'')+'.webp',IB,p[1],p[2],p[3],PW,PH); a.g.setAttribute('data-q',p[0]); return {a:a,da:p[4]||0}; }); return piani[j]; }
  /* ---- il testo di ogni quadro ---- */
  var gq=[];
  function foglio(q,j){
    var g=el('g',{'class':'ig-f'},gT), x=TB[0]+(basso?12:porta?14:22), w=basso?TB[2]-24:porta?W-28:W-2*x, y=TB[1]+(basso?132:porta?38:46), t, n;
    if(basso){ y=Math.max(y,TB[1]+120); }
    var lab=tx(g,x,y-(basso?16:porta?20:24),'ig-m-testata',q[6]==='foto'?'LA FOTOGRAFIA':'LIMITI E DIVERGENZE','start'); lab.style.fontSize=(basso?9.5:porta?10.5:12)+'px';
    t=el('text',{x:r1(x),y:r1(y),'class':'ig-cx-corpo'},g); t.style.fontSize=fz+'px'; t.style.fontStyle='italic'; avvolgi(t,q[3],w,fz*1.3);
    return g;
  }
  Q.forEach(function(q,j){ gq.push(foglio(q,j)); });
  /* ---- la fotografia di oggi (ultimo quadro) ---- */
  foto=href(el('image',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],preserveAspectRatio:'xMidYMid slice',role:'img','aria-label':FO.alt,'class':'ig-f'},gI),FO.src); foto.addEventListener('error',function(){ foto.remove(); });
  var fCr=tx(gI,IB[0]+12,IB[1]+IB[3]-10,'ig-cx-cred','Foto: '+FO.autore+' · '+FO.licenza+' · ritagliata','start'); fCr.style.fontSize=(basso?9.5:11.5)+'px'; fCr.setAttribute('class','ig-cx-cred ig-f');
  function credito(p){
    var s=h('span','ig-cl-credito','Foto: ',p);
    [[FO.autore,FO.pagina],[FO.licenza,'https://creativecommons.org/licenses/by-sa/4.0/']].forEach(function(v,kk){
      if(kk) s.appendChild(document.createTextNode(' · '));
      var a=h('a',null,v[0],s); a.href=v[1]; a.target='_blank'; a.rel='noopener noreferrer'; });
    s.appendChild(document.createTextNode(' · ritagliata'));
  }
  /* ---- il tempo ---- */
  var tempo=1300; S.battute=[]; Q.forEach(function(q){ S.battute.push({anno:q[0],testo:q[2],t:tempo}); tempo+=1000*q[4]; });
  S.dura=tempo;
  var lato=S.fuori('ig-cl-postilla'); if(!TEL&&W>600) lato.parentNode.insertBefore(lato,lato.parentNode.querySelector('.ig-comandi')); lato.hidden=true;
  var indice=-1, titolo='';
  function scrivi(j){
    var q=Q[j]; tA.textContent=q[0].toUpperCase(); while(tTi.firstChild) tTi.removeChild(tTi.firstChild); tTi.setAttribute('x',r1(tx0+14)); tTi.setAttribute('y',r1(ty0+(basso?34:porta?40:44)));
    var n=avvolgi(tTi,q[1],tw-28,tfs*1.15); tcard.setAttribute('height',r1((basso?34:porta?40:44)+(n-1)*tfs*1.15+(basso?8:12)));
  }
  S.passo=function(t){
    var j=0; while(j+1<Q.length&&t>=S.battute[j+1].t) j++;
    var q=Q[j], dt=t-S.battute[j].t, fq=clamp(dt/(q[4]*1000),0,1);
    if(j!==indice){
      indice=j; scrivi(j);
      gq.forEach(function(g,m){ cls(g,'vis',m===j); });
      var dalVero=q[6]==='foto'; cls(foto,'vis',dalVero); cls(fCr,'vis',dalVero); lato.hidden=!dalVero; if(dalVero&&!lato.firstChild) credito(lato);
      tavole(j); if(Q[j+1]) tavole(j+1);
      Object.keys(piani).forEach(function(m){ if(piani[m]) piani[m].forEach(function(p){ cls(p.a.g,'vis',+m===j&&dt>=0&&fq>=p.da); }); });
    }
    var pq=piani[j]; if(pq) pq.forEach(function(p){ var on=fq>=p.da&&!(pq[pq.indexOf(p)+1]&&fq>=pq[pq.indexOf(p)+1].da); cls(p.a.g,'vis',on); if(on) p.a.zoom(clamp((fq-p.da)/(1-p.da),0,1)); });
    var m=q[6]; vista(m); piantina(m==='foto'?null:m==='arcate'?'arcate':m||null,m==='arcate1'?E.io(fase(fq,.22,.78)):0);
    if(m==='arcate1'&&fq>=.78) piantina('arcate1',1);
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,j){
      if(!voci[j]) return;
      var nomeQuadro=h('strong','ig-cl-voce',q[1]);
      voci[j].insertBefore(nomeQuadro,voci[j].querySelector('b').nextSibling);
      h('span','ig-cl-riserva',' '+q[3],voci[j]);
      if(q[6]==='foto') credito(voci[j]);
    });
    return document.createDocumentFragment();
  };
}
/* Come si abitava a Roma. Righe del fascicolo A (abitare-a-roma-estratto), sezioni di B (botteghe-mestieri) e C (case-altomedievali).
   M = consegna dell’utente. D = SCHEDE e CERTEZZA. I disegni accostano esempi distinti. Le figure non contano gli abitanti. */
var ABITARE={
  titolo:'Come si abitava a Roma',      // 00.T1 · M titolo
  sotto:'Dove dormiva chi viveva a Roma?',      // 00.S1 · M idea
  invito:'Guarda le case in dieci quadri',      // 00.I1 · M idea e quadri 1–10
  schema:'Figure, arredi, colori e pavimenti schematici',      // 00.D1 · M avvertenze grafiche, quadri 2–9
  fonte:'Le scene in tre dimensioni sono schemi: le stanze seguono la pianta ricavata da Vitruvio e dalle case di Pompei, mentre colori, arredi e persone sono ipotesi. Notitia e Curiosum, totali finali. Sommando le regioni della Notitia si ottengono 44.300 insulae e 1.681 domus. Platner e Ashby, Storey (solo il riassunto).',      // 01.F1, 01.F2, 01.F3 · A48 / A33–50, somme verificate / A53 e A144
  quadri:[
    {durata:12,
        epoca:'IV secolo',      // 01.E1 · A27–29
        titolo:'Che cosa contavano i Romani?',      // 01.T1 · A27–53
        corpo:'I cataloghi di Roma contano le insulae e le domus regione per regione.',      // 01.C1 · A27–53, Notitia e Curiosum, abitazioni
        nota:'Un’insula era un palazzo intero o un singolo alloggio? Gli studiosi non sono d’accordo.',      // 01.N1, 01.N2 · A53, Platner e Ashby, Storey / A53 e A144
      nomi:[
          '46.602 insulae',      // 01.L1 · A48, riepilogo della Notitia e del Curiosum
          '1.790 domus'      // 01.L2 · A48, riepilogo della Notitia e del Curiosum
      ]},
    {durata:11,
        epoca:'La casa d’affitto',      // 02.E1 · D.insulaaracoeli e A66
        titolo:'Chi abita sopra la bottega?',      // 02.T1 · A72–73
        corpo:'Al pianterreno ci sono le botteghe. Chi ci lavora può dormire sul mezzanino, sotto gli appartamenti.',      // 02.C1, 02.C2 · A72–73, Aracoeli e Caseggiato di Diana / A73, Turismo Roma, M2
        nota:'Lo spaccato combina due esempi, l’insula dell’Aracoeli a Roma e il Caseggiato di Diana a Ostia.',      // 02.N1 · A72–73 e D.insulaaracoeli
        fonte:'Turismo Roma per l’Aracoeli, J. T. Bakker per Ostia. Le botteghe sono esempi.',      // 02.F1, 02.F2 · A23 e A72–73 / B §6 e §7 bis
      nomi:[
          'Alloggi',      // 02.L1 · A73
          'Mezzanino',      // 02.L2 · A72–73
          'Botteghe',      // 02.L3 · A72–73 e B §6
          'Scala',      // 02.L4 · A66 e A72
          'Cortile'      // 02.L5 · A72 e D.insulaaracoeli
      ]},
    {durata:11,
        epoca:'La casa d’affitto',      // 03.E1 · D.insulaaracoeli e A66
        titolo:'Chi vive sotto le tegole?',      // 03.T1 · A64, Giovenale III 197–202
        corpo:'Giovenale racconta di un inquilino che ha solo le tegole a ripararlo dalla pioggia. Lassù le colombe fanno il nido.',      // 03.C1, 03.C2 · A64, Giovenale III 197–202 / A64, Giovenale III 197–202 e M3
        nota:'Giovenale scrive satire più di un secolo prima del 235. La sua storia non ci dice chi abitasse a ogni piano.',      // 03.N1, 03.N2 · M3, Giovenale III / A64, distinzione fra testo e lettura di Smith
        fonte:'Giovenale, Satira III, 197–202. Secondo Smith, ai piani alti vivevano i più poveri.',      // 03.F1, 03.F2 · A64 / A64, Smith, Domus
      nomi:[
          'Sotto le tegole'      // 03.L1 · A64
      ]},
    {durata:12,
        epoca:'I limiti di legge',      // 04.E1 · A60–61
        titolo:'Quanto si poteva salire?',      // 04.T1 · A60–61
        corpo:'Augusto limita a 70 piedi l’altezza delle case sulle vie pubbliche. Per il rischio di crolli, Traiano abbassa il limite a 60 piedi.',      // 04.C1, 04.C2 · A60, Strabone V 3, 7 / A61, Epitome de Caesaribus 13, 13
        nota:'La notizia su Traiano ci arriva da un testo di quasi tre secoli dopo. Non sappiamo se nel 235 la regola valesse ancora.',      // 04.N1, 04.N2 · A61 / A61, M4
        fonte:'Strabone, V, 3, 7 ed Epitome de Caesaribus, 13, 13.',      // 04.F1 · A60–61
      nomi:[
          'Augusto · circa 21 metri',      // 04.L1 · A60, 20,7 m arrotondati
          'Traiano · circa 18 metri'      // 04.L2 · A61, 17,8 m arrotondati
      ]},
    {durata:13,
        epoca:'La casa d’affitto',      // 05.E1 · A66–68
        titolo:'Quanto costa abitarci?',      // 05.T1 · A67, Giovenale III 223–225
        corpo:'Un amico di Gellio dice che le case di Roma rendono molto, ma bruciano spesso. Con un anno d’affitto a Roma, scherza Giovenale, a Frosinone si compra una casa.',      // 05.C1, 05.C2 · A68, Gellio XV 1, 2–3 / A67, Giovenale III 223–225
        nota:'Giovenale scrive: «Il tuo terzo piano già fuma, e tu non lo sai».',      // 05.N1 · A135, traduzione del fascicolo, Giovenale III 199–200
        fonte:'Gellio, XV, 1, 2–3. Giovenale, Satira III, 193–202 e 223–225.',      // 05.F1, 05.F2 · A68 / A63–64 e A67
      nomi:[
          'Puntello',      // 05.L1 · A63
          'Crepa'      // 05.L2 · A63
      ]},
    {durata:11,
        epoca:'La domus',      // 06.E1 · A75–88
        titolo:'Dove cade la pioggia?',      // 06.T1 · A81–82, Smith
        corpo:'Nell’atrio di una casa ricca, la pioggia entra dal tetto e si raccoglie in una vasca. Più avanti si apre un cortile circondato da colonne.',      // 06.C1, 06.C2 · A79–82, Vitruvio e Smith / A81–83, Vitruvio e Smith
        nota:'La pianta è uno schema ricavato da Vitruvio e dalle case di Pompei.',      // 06.N1 · A79–85 e A112–113
        fonte:'Vitruvio, VI, 3 e 5, e Smith, voce «Domus».',      // 06.F1 · A79–85
      nomi:[
          'Vestibolo',      // 06.L1 · A79 e A84
          'Botteghe',      // 06.L2 · A84, esempio di Pompei
          'Atrio',      // 06.L3 · A79–82
          'Vasca',      // 06.L4 · A82
          'Tablino',      // 06.L5 · A81
          'Peristilio'      // 06.L6 · A81–83
      ]},
    {durata:10,
        epoca:'Inizio del V secolo',      // 07.E1 · M7 e A104
        titolo:'Una casa grande come una città?',      // 07.T1 · A104, Olimpiodoro in Fozio, codice 80
        corpo:'Per Olimpiodoro, le grandi case di Roma somigliano a città. Hanno persino fontane e terme.',      // 07.C1, 07.C2 · A104, Olimpiodoro in Fozio, codice 80 / A104, Olimpiodoro in Fozio, codice 80
        nota:'Il racconto ci è arrivato nel riassunto di Fozio.',      // 07.N1 · A104
        fonte:'Olimpiodoro, in Fozio, codice 80.',      // 07.F1 · A104
      nomi:[
          'Fontane',      // 07.L1 · A104
          'Terme'      // 07.L2 · A104
      ]},
    {durata:13,
        epoca:'V–VII secolo',      // 08.E1 · A178, Peresso, pp. 57–58
        titolo:'Che cosa resta della domus?',      // 08.T1 · A178, Peresso, pp. 57–58
        corpo:'Dove oggi c’è piazza dei Cinquecento, un tramezzo separa una parte della casa. La vecchia latrina diventa una stalla.',      // 08.C1, 08.C2 · A178, Peresso, pp. 57–58 / A178, Peresso, pp. 57–58
        nota:'Altrove si continua a rinnovare la casa. Sull’Aventino, all’inizio del VII secolo, si rifà il pavimento di una domus.',      // 08.N1, 08.N2 · A168, Augenti, p. 105 / A168, Augenti, p. 105
        fonte:'Giulia Peresso, pp. 57–58, e Andrea Augenti, p. 105.',      // 08.F1 · A168 e A178
      nomi:[
          'Tramezzo',      // 08.L1 · A178
          'Cortile',      // 08.L2 · A178
          'Da latrina a stalla'      // 08.L3 · A178
      ]},
    {durata:13,
        epoca:'IX secolo · Foro di Nerva',      // 09.E1 · C §2, pp. 164–166, D.casenerva
        titolo:'Dove dormiva la famiglia?',      // 09.T1 · A171–172, C §2
        corpo:'Fra gli orti sorgevano due case di famiglie agiate. Qui probabilmente si dormiva al piano di sopra.',      // 09.C1, 09.C2 · C §2 e §8, Meneghini p. 291, D.casenerva / A172, Peresso p. 138, C §2, uso ricostruito
        nota:'Il pianterreno era in grossi blocchi di recupero. Non sappiamo quanto fosse diffuso questo tipo di casa.',      // 09.N1, 09.N2 · C §2 e §8, A171, M9 / C §2, Ermini Pani p. 169
        fonte:'Santangeli Valenzani, Peresso e Meneghini. Per Peresso la capanna è del X secolo.',      // 09.F1, 09.F2 · C §2 e §8, A171–172 / A176, Peresso p. 148, identificazione probabile con C §2, p. 166
      nomi:[
          'Tetto ipotetico',      // 09.L1 · C §3, fig. 2 e §8, fig. 3
          'Alloggio',      // 09.L2 · A172 e C §2
          'Pozzo',      // 09.L3 · A171 e C §2
          'Scala',      // 09.L4 · C §2, D.casenerva
          'Focolare',      // 09.L5 · C §2, p. 164
          'Capanna'      // 09.L6 · C §2, p. 166
      ]},
    {durata:12,
        epoca:'Tre modi di abitare',      // 10.E1 · M10, A73, A79–85 e A171–172
        titolo:'Quando cambiano le case?',      // 10.T1 · A168 e A177
        corpo:'Nel VII secolo le nuove case più semplici convivono con le grandi domus. Nel centro le case nuove si diffondono soprattutto nel IX secolo.',      // 10.C1, 10.C2 · A167–168 e A177, Augenti e Peresso / A177, Peresso p. 149
        nota:'Per il VII e l’VIII secolo abbiamo pochi dati di scavo.',      // 10.N1 · A168 e A177
        fonte:'Andrea Augenti, p. 105, e Giulia Peresso, p. 149.',      // 10.F1 · A168 e A177
        schema:'Disegni non in scala fra loro',      // 10.D1 · M10, avvertenza grafica
      nomi:[
          'Caseggiato d’affitto',      // 10.L1 · D.insulaaracoeli e A66
          'Domus',      // 10.L2 · A79–85
          'Foro di Nerva · IX secolo'      // 10.L3 · D.casenerva e C §2
      ]}
  ]
};
/* Come si abitava a Roma, rifatta il 23 dicembre 2026 con tavole del plastico (src/plastico/case.js): la domus coi tetti e senza, il palazzo d'affitto in spaccato, i due palazzi del limite d'altezza,
   la casa grande con fontane e terme, la domus col tramezzo, le case del Foro di Nerva, il confronto. Restano disegnati la tabella dei conti (quadro 1) e la pianta della domus (inizio del quadro 6).
   Le tavole sono schemi: le stanze seguono la pianta (Vitruvio VI 3 e 5, Smith, case di Pompei); colori, arredi e persone sono ipotesi. VS sono le inquadrature di case.js: la camera e' ortogonale,
   quindi un punto del mondo (x,y,z) cade nel punto dell'immagine che pr() calcola, e i cartellini restano agganciati ai luoghi. */
function disegnaAbitare(svg,S,W,H){
  var Q=ABITARE.quadri, D=el('defs',{},svg), vino='#782236', oro='#b9813c', verde='#346661', avorio='#fff4d7', i, j;
  var oriz=W/H>=1.15, basso=oriz&&H<420, sm=basso||!oriz, strip=basso?22:oriz?30:25, SB=[0,0,W,H-strip], yF=SB[3];
  var VS={dom:{cx:1,cz:-1,w:62,el:50,y:2.2,a:.5}, ins:{cx:8,cz:0,w:41,el:13,y:9.2,a:.28}, tet:{cx:1.6,cz:0,w:25,el:14,y:14.9,a:.28}, fuo:{cx:4,cz:0,w:45,el:13,y:8.8,a:.28}, alt:{cx:0,cz:0,w:52,el:7,y:9.6,a:.32},
    gra:{cx:2,cz:-2,w:86,el:38,y:2,a:.3}, cnt:{cx:1,cz:-1,w:74,el:22,y:5.5,a:.2}, tra:{cx:5,cz:-5.5,w:40,el:46,y:2,a:.5}, ner:{cx:3,cz:-1,w:46,el:30,y:3.4,a:.38}, con:{cx:8,cz:-3,w:74,el:32,y:5,a:.28}};
  function pr(v,x,y,z){ var c=Math.cos(v.a), s=Math.sin(v.a), X=x*c+z*s, Z=-x*s+z*c, E=v.el*Math.PI/180; return [.5+(X-v.cx)/v.w,.5-((y-v.y)*Math.cos(E)-(Z-v.cz)*Math.sin(E))/(v.w*2/3)]; }
  var cp=el('clipPath',{id:'ig-ab-clip'},D); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),rx:5},cp);
  var sc=el('g',{'clip-path':'url(#ig-ab-clip)'},svg), IM='case/';
  function gruppo(p,tr){ return el('g',tr?{transform:tr}:{},p); }
  function forma(p,d,c,s,w,o){ var a={d:d,fill:c}; if(s){ a.stroke=s; a['stroke-width']=w||1; } if(o!=null) a.opacity=o; return el('path',a,p); }
  function figura(p,id,tr,c){ var a={transform:tr}; if(c) a.color=c; return href(el('use',a,p),'#ig-ab-'+id); }
  function scritta(p,x,y,t,n,ancora,stile){ var e=el('text',{x:x,y:y,'font-size':n,'text-anchor':ancora||'middle','class':'ig-ab-'+(stile||'nome')},p); e.textContent=t; return e; }
  var pezzo1;
  pezzo1=el('pattern',{id:'ig-ab-suolo',width:'74',height:'35',patternUnits:'userSpaceOnUse'},D);
    forma(pezzo1,'M2 4l4 -2h11l5 4 -8 3H3zM29 17l6 -3h21l-5 5 -19 2zM58 6l12 -3 -5 5h-9zM8 28l9 -3h8l-1 4 -12 2zM64 28h7l-6 3z','#ba9971','none',1,.35);
  pezzo1=el('g',{id:'ig-ab-pianta'},D);
    forma(pezzo1,'M0 0Q-3 -17 -16 -18Q-19 -3 0 0M0 0Q-10 -18 3 -27Q13 -10 0 0M0 0Q1 -17 18 -15Q16 -3 0 0','#757945');
    forma(pezzo1,'M0 0Q1 -10 11 -19Q18 -8 0 0M0 0Q-20 1 -21 -10Q-6 -10 0 0','#9e9a53');
    forma(pezzo1,'M0 0l-10 -11M0 0l7 -8','none','#535c39',2);
  var colonna=el('g',{id:'ig-ab-colonna'},D); forma(colonna,'M-11 -11H11V11H-11Z','#b49767'); el('circle',{cx:0,cy:-2,r:9,fill:avorio,stroke:'#916845','stroke-width':2},colonna);
  /* Un solo disegno in pianta. Le proporzioni e i dettagli sono esemplificativi, A79–85. */
  var pianta=el('g',{id:'ig-ab-domus'},D), muro='#8d4734', ombra='#673725';
  forma(pianta,'M202 53H706V619H202Z','#ac8863','none',1,.35);
  forma(pianta,'M193 43H695V607H193Z','#d4ad7e',ombra,9);
  forma(pianta,'M202 51H686V598H202Z','url(#ig-ab-suolo)');
  forma(pianta,'M209 58H679V247H209ZM281 338H608V496H281Z','#f1d8ae','#b4865e',4);
  forma(pianta,'M251 91H637V215H251Z','#a7a969','#65805b',4);
  forma(pianta,'M257 152H632M444 94V212','none','#e1bf8a',18);
  [284,341,398,490,547,604].forEach(function(x){
    [135,200].forEach(function(y){figura(pianta,'pianta','translate('+x+' '+y+') scale(1.33)');});
  });
  var colonna=el('g',{id:'ig-ab-colonna'},D);
  forma(colonna,'M-11 -11H11V11H-11Z','#b49767');
  el('circle',{cx:0,cy:-2,r:9,fill:avorio,stroke:'#916845','stroke-width':2},colonna);
  for(var x=234;x<=654;x+=60){
    figura(pianta,'colonna','translate('+x+' 75)');figura(pianta,'colonna','translate('+x+' 232)');
  }
  [126,181].forEach(function(y){
    figura(pianta,'colonna','translate(234 '+y+')');figura(pianta,'colonna','translate(654 '+y+')');
  });
  forma(pianta,'M385 255H503V332H385Z','#b36549');
  forma(pianta,'M397 264H491V323H397Z','none','#f8cb82',4);
  forma(pianta,'M376 379H512V456H376Z','#efe2c7','#997659',4);
  forma(pianta,'M388 390H500V445H388Z','#488186');
  forma(pianta,'M399 412q10 -8 20 0t20 0t20 0t20 0M415 427q10 -8 20 0t20 0t20 0','none','#b7d2c4',4);
  forma(pianta,'M403 497H485V606H403Z','#ead2a4');
  var trame='M193 251H414M474 251H695M382 251V334H420M468 334H506V251M193 333H257M284 333H344M545 333H604M631 333H695M279 333V379M279 408V461M279 489V603M610 333V379M610 408V461M610 489V603M193 425H279M610 425H695M193 501H416M472 501H695M401 501V607M487 501V607M191 606H219M258 606H321M369 606H403M485 606H520M568 606H631M670 606H697';
  forma(pianta,'M197 606V47H691V606'+trame,'none',ombra,13);
  forma(pianta,'M197 606V47H691V606'+trame,'none',muro,8);
  forma(pianta,'M203 605H401M487 605H687','none','#efcf95',6);
  forma(pianta,'M176 625H713M207 640H680','none','#bda181',3);
  /* il fondo di carta con i disegni a vettori: la tabella dei conti e la pianta */
  var topV=(basso?18:oriz?27:20)*1.08+(basso?13:oriz?17:14)*1.45+22, vet=el('g',{'class':'ig-f'},sc), s0=Math.min(W/900,(SB[3]-topV)/660), ox=(W-900*s0)/2, oy=topV+(SB[3]-topV-660*s0)/2;
  var rg=grad(D,'ig-ab-carta',[[0,'#FBF5E6'],[1,'#EADFC4']]); el('rect',{x:0,y:0,width:W,height:r1(SB[3]),fill:'url(#ig-ab-carta)'},vet);
  var campo=el('g',{transform:'translate('+r1(ox)+' '+r1(oy)+') scale('+r1(s0*1000)/1000+')','stroke-linejoin':'round'},vet), corpo=s0<.55?36:30;
  var cnt=gruppo(campo), pia=gruppo(campo); pia.style.display='none';
  figura(pia,'domus','translate(0 0)');
  /* i punti dei luoghi nella pianta, e (x,y,z) nel mondo delle tavole */
  var PPIA=[[445,554],[315,543],[330,377],[469,413],[447,292],[551,130]];
  var NO=Q[5].nomi;
  /* gli strati: ogni quadro ha le sue immagini e i suoi cartellini */
  var strati=[], tavole={}, tutte=[];
  function tav(chiave,fx,fy){ var q=quadroPl(sc,IM+chiave+'.webp',SB,fx,fy,0); tavole[chiave]=q; tutte.push(q); return q; }
  var T6=[3200,6800], R0=7600;
  tav('insula',.5,.5); tav('insulatetto',.5,.5); tav('insulafuoco',.5,.5); tav('altezze',.5,.55); tav('domustetti',.5,.5); tav('domusaperta',.5,.5); tav('grande',.5,.5); tav('tramezzo',.5,.5); tav('nerva',.5,.5); tav('confronto',.5,.5); tav('conteggio',.5,.5);
  var FS=oriz&&!basso?14:13.5;
  function fum(p,testo,lato){ var g=el('g',{'class':'ig-fum'},p), ln=el('path',{'class':'ig-fum-linea'},g), pt=el('circle',{r:3.6,'class':'ig-fum-punto'},g), bx=el('g',null,g), fo=el('rect',{rx:6,'class':'ig-fum-fondo'},bx), t=tx(bx,9,FS*1.12,'ig-fum-t',testo); t.style.fontSize=FS+'px';
    var w=largo(t)+18, h=Math.round(FS*1.75); fo.setAttribute('width',r1(w)); fo.setAttribute('height',h); var b=SB;
    g.metti=function(q,giu){ var x=b[0]+q[0]*b[2], y=b[1]+q[1]*b[3], dx=lato==='sx'?-1:1, X=x+dx*34-(dx<0?w:0), Y=giu?y+16:y-38; X=clamp(X,b[0]+6,b[0]+b[2]-w-6); Y=clamp(Y,b[1]+6,b[1]+b[3]-h-6);
      pt.setAttribute('cx',r1(x)); pt.setAttribute('cy',r1(y)); bx.setAttribute('transform','translate('+r1(X)+','+r1(Y)+')'); var ax=clamp(x,X,X+w), ay=Y+h; if(Y>y) ay=Y; ln.setAttribute('d','M'+r1(x)+' '+r1(y)+' L'+r1(ax)+' '+r1(ay)); };
    return g; }
  function etich(chiave,v,testo,lato,x,y,z,da){ var q=tavole[chiave], f=fum(svg,testo,lato), a=pr(VS[v],x,y,z), p=q.p(a[0],a[1]); f._q=[p[0]/SB[2],p[1]/SB[3]]; f.metti(f._q); f._da=da; return f; }
  function etichPia(testo,lato,k,da){ var f=fum(svg,testo,lato); f.metti([(ox+PPIA[k][0]*s0)/SB[2],(oy+PPIA[k][1]*s0)/SB[3]]); f._da=da; return f; }
  var HG=4.4, HP=3.1, TOP=HG+4*HP;
  var ET=[[],[],[],[],[],[],[],[],[],[]];
  ET[1]=[etich('insula','ins',Q[1].nomi[0],'sx',-5,HG+HP*2-.5,0,2200),etich('insula','ins',Q[1].nomi[1],'sx',-3,2.9,-3,3900),etich('insula','ins',Q[1].nomi[2],'sx',-3.4,1.1,1.7,5400),etich('insula','ins',Q[1].nomi[3],'dx',8,HG+HP*.5,0,6900),etich('insula','ins',Q[1].nomi[4],'dx',14.6,1,.4,8300)];
  ET[2]=[etich('insulatetto','tet',Q[2].nomi[0],'dx',0,TOP+1.2,-1,2600)];
  ET[3]=[etich('altezze','alt',Q[3].nomi[0],'dx',-11,16,4.5,2200),etich('altezze','alt',Q[3].nomi[1],'dx',11,5,4.5,5200)];
  ET[4]=[etich('insulafuoco','fuo',Q[4].nomi[0],'sx',-11.8,1.2,3.4,2600),etich('insulafuoco','fuo',Q[4].nomi[1],'sx',-8.3,8.2,3.2,5400)];
  ET[5]=[etichPia(NO[0],'dx',0,1300),etichPia(NO[1],'sx',1,2000),etichPia(NO[2],'sx',2,2700),
    etich('domusaperta','dom',NO[0],'dx',0,.5,12.5,7800),etich('domusaperta','dom',NO[1],'sx',-8,.5,12.5,8500),etich('domusaperta','dom',NO[2],'sx',-6.2,.5,6,9100),etich('domusaperta','dom',NO[3],'dx',0,.5,5,9700),etich('domusaperta','dom',NO[4],'sx',0,.5,-2,10300),etich('domusaperta','dom',NO[5],'dx',4,.5,-9,10900)];
  ET[5].forEach(function(f,k){ if(k<3) f._fino=T6[0]; });
  ET[5].splice(3,0,etichPia(NO[3],'dx',3,2800),etichPia(NO[4],'sx',4,3300),etichPia(NO[5],'dx',5,3800)); ET[5].slice(3,6).forEach(function(f){ f._fino=T6[0]; });
  ET[5].push(etich('domustetti','dom',NO[1],'sx',-8,4.8,13,3800),etich('domustetti','dom',NO[2],'sx',0,5.2,5,4500),etich('domustetti','dom',NO[5],'dx',4,4.8,-9.6,5200),etich('domustetti','dom',NO[0],'dx',0,3.4,15.3,5900)); ET[5].slice(-4).forEach(function(f){ f._fino=R0; });
  ET[6]=[etich('grande','gra',Q[6].nomi[0],'sx',-17,4.9,-1,2300),etich('grande','gra',Q[6].nomi[1],'dx',18,11,-5,4600)];
  ET[7]=[etich('tramezzo','tra',Q[7].nomi[0],'sx',-10.3,2.8,-9.6,2400),etich('tramezzo','tra',Q[7].nomi[1],'dx',0,.2,-9.5,5000),etich('tramezzo','tra',Q[7].nomi[2].replace(/ /,' '),'dx',8,1.2,-2,7800)];
  ET[8]=[etich('nerva','ner',Q[8].nomi[0],'dx',-3,5.8,0,1900),etich('nerva','ner',Q[8].nomi[1],'sx',-5,4.2,-1,3600),etich('nerva','ner',Q[8].nomi[2],'sx',-12.5,2,3.5,5300),etich('nerva','ner',Q[8].nomi[3],'sx',3.9,1.7,.7,6700),etich('nerva','ner',Q[8].nomi[4],'sx',-6.6,.6,-1,8300),etich('nerva','ner',Q[8].nomi[5],'dx',16,1.6,5.4,9900)];
  if(!oriz) ET[8][2].metti(ET[8][2]._q,true);      // sul telefono «Pozzo» sta sotto il suo punto, se no finisce sotto «Focolare»
  ET[9]=[etich('confronto','con',Q[9].nomi[0],'sx',-17,10,2.2,1700),etich('confronto','con',Q[9].nomi[1],'sx',6,1.2,4.4,3900),etich('confronto','con',Q[9].nomi[2],'dx',27,6.5,7,6100)];
  /* i due numeri in cartigli, sul terreno davanti a ciascun tipo di casa */
  var gN=el('g',{'class':'ig-f'},svg), cw=Math.min(W*(oriz?.3:.44),300), ch=cw*.46;
  Q[0].nomi.forEach(function(t,k){ var pp=t.split(' '), cx=W*(k?.76:.25), cy=SB[3]-ch/2-(basso?10:18), p=gruppo(gN,'translate('+r1(cx)+' '+r1(cy)+')');
    el('rect',{x:r1(-cw/2),y:r1(-ch/2),width:r1(cw),height:r1(ch),rx:10,fill:'#fbf3dc','fill-opacity':.95,stroke:oro,'stroke-width':2},p);
    scritta(p,0,ch*.12,pp[0],r1(ch*.46),'middle','numero'); scritta(p,0,ch*.38,pp[1],r1(ch*.24),'middle','latino'); });
  /* la pioggia nella vasca: gocce lungo la verticale del vano del tetto */
  var gP=el('g',{'class':'ig-f ig-ab-pioggia'},sc), gocce=[], dz=tavole.domusaperta, R=0, rnd=function(){ R=(R*1664525+1013904223)>>>0; return R/4294967296; }; R=7;
  if(!POCO) for(i=0;i<70;i++){ var gx=-5+rnd()*10, gz=2.2+rnd()*5.4, a=pr(VS.dom,gx,8.5,gz), b=pr(VS.dom,gx,.35,gz), pa=dz.p(a[0],a[1]), pb=dz.p(b[0],b[1]); gocce.push({l:el('line',{},gP),ax:pa[0],ay:pa[1],bx:pb[0],by:pb[1],ph:rnd(),v:.0011+rnd()*.0006}); }
  /* il bagliore del forno acceso nel quadro dell'incendio */
  var fg=grad(D,'ig-ab-bag',[[0,'#FFC060',.55],[.5,'#FF8A34',.22],[1,'#FF7A2A',0]],{cx:'50%',cy:'50%',r:'50%'}), bag=el('ellipse',{'class':'ig-cu-bag',fill:'url(#ig-ab-bag)'},tavole.insulafuoco.g), pB=tavole.insulafuoco.p.apply(null,pr(VS.fuo,-6.2,1.4,-3));
  [['cx',pB[0]],['cy',pB[1]],['rx',W*.06],['ry',SB[3]*.09]].forEach(function(q){ bag.setAttribute(q[0],r1(q[1])); });
  /* la targa in alto a sinistra e la fascia in basso */
  var gT=el('g',{'class':'ig-f vis'},svg), rT=el('rect',{x:10,y:10,rx:9,'class':'ig-v-targa'},gT), fA=basso?18:oriz?27:20, fS=basso?13:oriz?17:14, tA=tx(gT,22,10+fA*1.08,'ig-v-targa-a',''), tS=tx(gT,22,10+fA*1.08+fS*1.45,'ig-cu-titolo',''), hT=fA*1.08+fS*1.45+10; tA.style.fontSize=fA+'px'; tS.style.fontSize=fS+'px'; rT.setAttribute('height',r1(hT));
  el('rect',{x:0,y:r1(yF),width:W,height:strip,'class':'ig-m-fascia'},svg); var sotto=scritta(svg,W/2,yF+strip*.7,'',basso?13:oriz?17:13.5,'middle','nota');
  var tempo=0, attuale=-1, vis=[], batt=[];
  Q.forEach(function(q,k){ S.battute.push({t:tempo,anno:q.epoca,testo:q.corpo}); tempo+=q.durata*1000; });
  S.dura=tempo;
  var nota=S.fuori('ig-ab-postilla'), lato=nota.parentNode, fonte=lato.querySelector('.ig-fonte p');
  if(!TEL&&W>600) lato.insertBefore(nota,lato.querySelector('.ig-comandi'));
  if(POCO){ nota.hidden=true; fonte.parentNode.hidden=true; }
  var tutteEt=[]; ET.forEach(function(l){ l.forEach(function(f){ tutteEt.push(f); }); });
  function mostra(q,on){ cls(q.g,'vis',on); }
  S.passo=function(t){
    var k=0; while(k+1<Q.length&&t>=S.battute[k+1].t) k++; var q=Q[k], dt=t-S.battute[k].t;
    if(attuale!==k){ attuale=k; scrivi(tA,q.epoca); scrivi(tS,q.titolo); rT.setAttribute('width',r1(Math.max(largo(tA),largo(tS))+24)); scrivi(sotto,q.schema||(k===0?'':ABITARE.schema)); nota.textContent=q.nota; fonte.lastChild.nodeValue=q.fonte||ABITARE.fonte; svg.setAttribute('aria-label',[q.epoca,q.titolo,q.nomi.join(', '),q.nota].join('. ')); }
    var tc=k===0?'conteggio':k===1?'insula':k===2?'insulatetto':k===3?'altezze':k===4?'insulafuoco':k===5?(dt<T6[0]?null:dt<R0?'domustetti':'domusaperta'):k===6?'grande':k===7?'tramezzo':k===8?'nerva':'confronto';
    cls(vet,'vis',k===5&&dt<T6[0]); cls(gN,'vis',k===0&&dt>=1200); pia.style.display=k===5?'':'none';
    for(var c in tavole) mostra(tavole[c],c===tc);
    tutteEt.forEach(function(f){ var k2=ET[k].indexOf(f), on=k2>=0&&dt>=f._da&&(f._fino==null||dt<f._fino); cls(f,'vis',on); });
    cls(gP,'vis',k===5&&dt>=R0+500);
    if(gocce.length&&k===5&&dt>=R0){ gocce.forEach(function(g){ var f=(dt*g.v+g.ph)%1, f2=Math.min(1,f+.09); g.l.setAttribute('x1',r1(g.ax+(g.bx-g.ax)*f)); g.l.setAttribute('y1',r1(g.ay+(g.by-g.ay)*f)); g.l.setAttribute('x2',r1(g.ax+(g.bx-g.ax)*f2)); g.l.setAttribute('y2',r1(g.ay+(g.by-g.ay)*f2)); }); }
  };
  /* Nell'elenco fermo ogni titolo richiama lo stesso disegno senza avviare il tempo. */
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,i){
      var li=voci[i], b=h('button','ig-ab-voce',q.titolo);
      b.type='button'; li.insertBefore(b,li.querySelector('b').nextSibling);
      b.addEventListener('click',function(){ var tacca=colonna.querySelectorAll('.ig-tacca')[i]; if(tacca) tacca.click(); colonna.scrollTop+=li.getBoundingClientRect().top-colonna.getBoundingClientRect().top-6; });
      if(!i) h('span',null,' '+q.nomi.join(' · '),li);
      h('span','ig-ab-riserva',q.nota,li); h('span','ig-ab-fonte',q.fonte||ABITARE.fonte,li);
    });
    return document.createDocumentFragment();
  };
}

var INFO={ roma:{d:ROMA, disegna:disegnaRoma, tappe:function(t){ return t.anno===590 || t.anno===852&&t.intermezzo || t.anno===546&&!t.intermezzo; }},      // 18 dicembre 2026 (l'utente: «Non le vedo sinceramente»): non più solo in fondo all'intermezzo «La città», anche nelle tappe del 546 e del 590
  moneta:{d:MONETA, disegna:disegnaMoneta, tappe:function(t){ return t.anno===284&&t.intermezzo || t.anno===301&&!t.intermezzo; }},      // solo nell'intermezzo «La moneta» (23 novembre 2026, l'utente: «toglila dalla tappa del 274»)
  navi:{d:NAVI, disegna:disegnaNavi, tappe:function(t){ return t.anno===395&&t.intermezzo || t.anno===711&&!t.intermezzo; }},
  sacco:{d:SACCO, disegna:disegnaSacco, tappe:function(t){ return t.anno===410&&!t.intermezzo; }},
  governo:{d:GOVERNO, disegna:disegnaGoverno, tappe:function(t){ return !t.intermezzo && (t.anno===476||t.anno===568||t.anno===800); }},
  valeriano:{d:VALERIANO, disegna:disegnaValeriano, tappe:function(t){ return t.anno===260&&!t.intermezzo; }},
  curia:{d:CURIA, disegna:disegnaCuria, tappe:function(t){ return !t.intermezzo && (t.anno===384||t.anno===593||t.anno===630); }},      // dal 26 novembre 2026 anche nel 384, al posto di «L'altare della Vittoria» (l'utente: «Sì»): da lì parte dal 357
  pantheon:{d:PANTHEON, disegna:disegnaPantheon, tappe:function(t){ return !t.intermezzo && (t.anno===609||t.anno===663); }, da:function(t){ return t&&t.anno===663?'663':null; }},      // anche nella tappa di Costante II (24 novembre 2026, l'utente: «inserire»); aperta dal 663 parte dal suo quadro
  milvio:{d:MILVIO, disegna:disegnaMilvio, tappe:function(t){ return t.anno===312&&!t.intermezzo; }},
  adrianopoli:{d:ADRIANOPOLI, disegna:disegnaAdrianopoli, tappe:function(t){ return t.anno===378&&!t.intermezzo; }},
  catalaunici:{d:CATALAUNICI, disegna:disegnaCatalaunici, tappe:function(t){ return t.anno===451&&!t.intermezzo; }},
  capobon:{d:CAPOBON, disegna:disegnaCapobon, tappe:function(t){ return t.anno===468&&!t.intermezzo; }},
  barbari:{d:BARBARI, disegna:disegnaBarbari, tappe:function(t){ return t.anno===439&&t.intermezzo || !t.intermezzo&&(t.anno===406||t.anno===418||t.anno===429); }, da:function(t){ return t&&!t.intermezzo&&t.anno===418?'I patti':t&&!t.intermezzo&&t.anno===429?'409-455':null; }},      // anche nel 418 e nel 429 (26 novembre 2026, l'utente: «418: inserisci l'infografica animata sui Barbari», e così il 429): dal 418 parte dai patti (i Visigoti federati in Aquitania), dal 429 dalla strada dei Vandali
  acquedotti:{d:ACQUEDOTTI, disegna:disegnaAcquedotti, tappe:function(t){ return !t.intermezzo && (t.anno===537||t.anno===780); }, da:function(t){ return t&&t.anno===780?'verso il 776':null; }},      // anche nel 780 (24 novembre 2026, l'utente: «inserire», non spostare); aperta dal 780 parte dai restauri di Adriano I
  sacchi:{d:SACCHI, disegna:disegnaSacchi, tappe:function(t){ return !t.intermezzo && (t.anno===455||t.anno===546); }},
  cristianesimo:{d:CRISTIANESIMO, disegna:disegnaCristianesimo, tappe:function(t){ return !t.intermezzo && (t.anno===330||t.anno===394||t.anno===756||t.anno===852); }, da:function(t){ return t&&t.anno===394?'380':t&&t.anno===756?'756':null; }},      // 24 novembre 2026; dal 394 parte dall'editto del 380, dal 756 dallo Stato della Chiesa
  cielo:{d:CIELO, disegna:disegnaCielo, tappe:function(t){ return !t.intermezzo && (t.anno===251||t.anno===542||t.anno===589||t.anno===791||t.anno===801); }, da:function(t){ return t&&t.anno===589?'589':t&&t.anno===791?'791':t&&t.anno===801?'801':null; }},      // 24 novembre 2026
  terre:{d:TERRE, disegna:disegnaTerre, tappe:function(t){ return t.anno===476&&t.intermezzo&&/esercito/i.test(t.titolo); }} };      /* solo nell'intermezzo «L'esercito»: dalla tappa del 439 (Cartagine) l'utente l'ha fatta togliere il 24 novembre 2026 */
/* ---------- «Artù: dalla storia alla leggenda» (23 dicembre 2026). Chiave artu, tappe 410 e 597, dopo «sacco».
   Fonti LETTE (esito segnato in src/testi/dossier/britannia-artu.md, sezione 11): Gildas 13-14, 25-26 (Giles, Wikisource), Beda I 14-16 (Fordham), Historia Brittonum 56 (Latino, Giles), Cronaca gallica del 452 (Burgess),
   rescritto di Onorio (Zosimo VI 10, voce di Wikipedia riletta), Round Table / Excalibur / Chrétien de Troyes / Glastonbury Abbey / Le Morte d'Arthur (voci di Wikipedia rilette il 23 dicembre 2026).
   Le tavole sono schemi in 3D (src/plastico/artu*.js): forme, colori, armi e persone sono di fantasia; le armature della seconda metà sono quelle immaginate dal medioevo. ---------- */
var ARTU={
  titolo:'Artù: dalla storia alla leggenda',      // consegna artu-23
  sotto:'Un capo dei Britanni, o nessuno',      // quadro 15
  invito:'Guarda i quindici quadri',      // ARTU.quadri
  schema:'Scene in 3D · Schemi',
  fonte:'Gildas, De excidio Britanniae (capitoli 13, 14, 20, 23, 25 e 26, traduzione di Giles); Beda, Storia ecclesiastica I 14-16; Historia Brittonum 56 e 73; Cronaca gallica del 452 (traduzione di Burgess); Zosimo VI 2 e VI 10 (edizione Mendelssohn, p. 291); Orosio VII 40; T. Wilmott, Birdoswald, 1997, pp. 214 e 223-224; A. Lane 2014 su Wroxeter. Per la leggenda, nelle edizioni dei testi: Goffredo di Monmouth, Wace (versi 9994-9998), Chrétien de Troyes (Lancillotto, verso 34; Perceval, verso 4398), Merlin, Gerald del Galles, Ralph di Coggeshall, Camden 1607, Malory e il prologo di Caxton. Le scene sono schemi in 3D: navi, soldati, città, colli e vesti sono di fantasia. Le armature della seconda metà sono quelle che il medioevo immaginava, non quelle del V secolo. Le date divergono: 441, 449 per i Sassoni; 482, 493, 501 o 516 per Badon; 830 o 858 per la Historia Brittonum; 1136 o 1138 per Goffredo. Il giudizio degli storici (c’è chi esclude ogni prova, chi ammette che sia esistito ma non sa nulla di lui) è di seconda mano.',      // britannia-artu.md §§1-4, 8 e 11; Ricerca 16-8 (pagine originali fotografate)
  pezzi:[['1485','armatura'],['c. 1200','spada nella roccia'],['1191','la «tomba»'],['1170-90','Camelot, Graal'],['1155','Tavola Rotonda'],['c. 1136','corona, manto'],['c. 830','cotta e lancia']],
  /* [anno, titolo, testo, nota, secondi, tavola, tipo, libro [anno, autore, opera]] */
  quadri:[
    ['383–407','Le truppe se ne vanno','Nel 383 Magno Massimo passa in Gallia con i suoi soldati: Gildas dice che la Britannia ne restò priva. Nel 407 i soldati dell’isola fanno imperatore Costantino III, che passa anche lui in Gallia.','Né Zosimo né Orosio dicono quanti soldati portò Costantino III, né che l’isola restò vuota. Navi, soldati e famiglie sono uno schema.',11,'imbarco','st'],      // Gildas 14 («priva di soldati e di bande armate», Giles), HB 27; Costantino III: S, Wikipedia «End of Roman rule in Britain»
    ['410','Il Vallo non è vuoto','Lungo il Vallo di Adriano ci sono monete datate dopo il 383: i soldati non furono portati via tutti. Chi resta vive di quello che trova.','È un’inferenza degli archeologi (Frere). Il fortino, le persone e il bestiame sono uno schema.',11,'vallo','st'],      // dossier §4: monete dopo il 383 lungo il Vallo (S, Frere); rame «molto raro dopo il 402»
    ['410','«Difendetevi da soli»','Secondo Zosimo, nel 410 l’imperatore Onorio scrive alle comunità di pensare da sole alla propria difesa. Il manoscritto dice «Britannia»; qualche studioso moderno corregge in «Bruzio», in Italia.','Il 410 non è la «fine» della Britannia romana: il declino fu lento e diverso da regione a regione. Il capo che legge e la folla armata sono di fantasia.',12,'lettera','st'],      // Zosimo VI 10, rescritto di Onorio (S, riletto il 23 dicembre 2026: «look to their own defence»; Birley, Halsall, Higham contro Frere, Higham 1992)
    ['441–449','Arrivano i Sassoni','Gildas racconta che un tiranno li chiamò con tre navi lunghe. La Cronaca gallica li dice padroni della Britannia già nel 441 o 442; Beda mette l’arrivo nel 449.','Le date divergono: per Miller il «441» sarebbe nato nel 1892. Frecce, navi e guerrieri sono uno schema, non i veri luoghi di sbarco.',13,'sassoni','mappa'],      // Gildas 23 («in three cyuls», Giles); Cronaca gallica 452 (Burgess: 442); Beda I 15 (449); Miller 1967 («ghostdate»)
    ['V secolo','Una sala di legno sul Vallo','A Birdoswald, un forte del Vallo di Adriano, sulle rovine di un granaio romano sorge una grande sala di legno, lunga 23 metri e larga 8,6. Forse vi abita un capo con i suoi uomini.','Restano solo basi di pietra e solchi: travi curve, muri di zolle e tetto di paglia sono l’ipotesi degli scavatori. La data, verso il 470, è una stima. Per Wroxeter le sale di legno sono discusse.',11,'citta','st'],      // Barker e White, Wilmott 1997 e English Heritage (seconda mano), Lane contro
    ['Fine V–inizio VI','Il monte Badon','Gildas ricorda l’assedio del monte Badon e il capo dei Britanni, Ambrosio Aureliano. Non nomina Artù. Luogo e anno sono ignoti: gli studiosi propongono date dal 482 al 516.','Gildas dice che Badon cadde 44 anni dopo lo sbarco dei Sassoni, ma non è chiaro da quando contare. Colle, forte e battaglia sono uno schema.',12,'badon','st'],      // Gildas 25-26 («Ambrosius Aurelianus, a modest man»; «forty-four years»); Beda I 16; date 482, 493, 501, 516 (S, Wikipedia «Battle of Badon»)
    ['E Artù?','Tre secoli di silenzio','Gildas, che scrive verso il 540, non lo nomina. Neppure Beda, nel 731. Il suo nome compare solo intorno all’830.','La data di Gildas è discussa. La sagoma è un’immagine, non un ritratto: nessuno sa che aspetto avesse, se è esistito.',10,'sagoma','sagoma'],      // Gildas 25-26 e Beda I 14-16 non lo nominano (letti); HB 56 (circa 830)
    ['Circa 830','Un capo di guerra, non un re','La Historia Brittonum lo chiama «dux bellorum»: guidava le battaglie insieme ai re dei Britanni. Ne elenca dodici, e in tutte sarebbe vincitore.','Alcune copie dicono 858 e non 830. La cotta di maglia e la lancia sono quelle immaginate dal medioevo, non del V secolo.',10,'m1','leg',['circa 830','Historia Brittonum','«dux bellorum», dodici battaglie']],      // HB 56 Latino («sed ipse erat dux bellorum») e Giles («twelve times chosen their commander»); date 829-830, alcune copie 858
    ['Circa 1136','Goffredo di Monmouth: nasce il re','La Historia Regum Britanniae è la prima storia della sua vita: Uther, Merlino, la spada Caliburn, forgiata ad Avalon, e la ferita mortale a Camlann, nel 542. Si presenta come storia, ma è un’opera di fantasia.','La data oscilla fra il 1136 e il 1138. Non ci sono ancora né la Tavola Rotonda né Camelot, e la spada non esce da una roccia. Corona e manto sono immagini medievali.',10,'m2','leg',['circa 1136','Goffredo di Monmouth','Historia Regum Britanniae']],      // Excalibur (Wikipedia, riletta: Caliburnus, Historia Regum Britanniae, c. 1136); dossier §2
    ['1155','La Tavola Rotonda','Nel Roman de Brut, finito nel 1155, il normanno Wace fa comparire per la prima volta la Tavola Rotonda.','Il tavolo di Winchester è molto più tardo: del Duecento, non di Artù.',9,'m3','leg',['1155','Wace','Roman de Brut']],      // Round Table (Wikipedia, riletta: «first appeared in Wace's Roman de Brut», 1155); Winchester 1250-1280, dendrocronologia (S)
    ['1170–1190','Chrétien: Lancillotto, Camelot, il Graal','Nel Lancillotto di Chrétien de Troyes compaiono Lancillotto e Ginevra e, in un solo verso, Camelot. Nel Perceval compare «un graal».','Il verso su Camelot manca in una delle copie a mano. Il Perceval è incompiuto. Le date oscillano: circa 1177-1181 il Lancillotto, 1181-1190 il Perceval.',10,'m4','leg',['1170–1190','Chrétien de Troyes','Lancillotto · Perceval']],      // Chrétien de Troyes (Wikipedia, riletta: Lancelot c. 1177-1181, Camelot; Perceval c. 1181-1190, Graal)
    ['1191','La «tomba» di Glastonbury','Dopo l’incendio del 1184, a Glastonbury si «trova» la tomba di Artù: una croce di piombo dice «Hic jacet sepultus inclitus rex Arturius in insula Avalonia». Quasi tutti pensano a un falso.','Il testo è quello del disegno stampato da Camden nel 1607. Gerald del Galles, che dice di aver toccato la croce, vi legge anche il nome di Ginevra; Ralph di Coggeshall no. La tomba è uno schema.',10,'m5','leg',['1191','Glastonbury','la croce di piombo']],      // Glastonbury Abbey (Wikipedia, riletta: 1184, 1191, croce, falso)
    ['Circa 1200','La spada nella roccia','Nel Merlin di Robert de Boron, verso il 1200, compare per la prima volta la spada nella roccia: nel racconto è conficcata in un’incudine, sopra un blocco di pietra, davanti a una chiesa, la mattina di Natale.','L’opera più antica che la conosce, per quanto sappiamo. Il masso e l’incudine sono uno schema.',9,'m6','leg',['circa 1200','Robert de Boron','Merlin']],      // Excalibur (Wikipedia, riletta: Robert de Boron, Merlin, c. 1200, earliest known); incudine in un cimitero: dossier §2
    ['1485','Malory e Caxton: il re completo','Thomas Malory finisce Le Morte d’Arthur nel 1469-70; William Caxton lo stampa nel 1485. Ormai il re ha corona, Tavola, Camelot, Lancillotto, Graal e due spade.','Malory mette Camelot a Winchester, Caxton in Galles. L’armatura a piastre è un’immagine del Quattrocento, non del V secolo.',11,'m7','leg',['1485','Thomas Malory','Le Morte d’Arthur']],      // Le Morte d'Arthur (Wikipedia, riletta: 1469 o 1470, Caxton 1485, Excalibur e la spada della roccia separate, Camelot = Winchester)
    ['Il vuoto','Forse un capo dei Britanni, forse nessuno','Togliamo i pezzi uno per uno e resta la sagoma di Gildas: un capo dei Britanni fra V e VI secolo, forse. Non c’è nessuna prova storica che sia esistito: per alcuni studiosi non c’è altro da dire, per altri resta possibile.','Il giudizio degli storici è di seconda mano. Le date dei pezzi sono quelle della prima volta in cui li troviamo scritti.',20,'sagoma','fine']      // dossier §3, giudizi riportati da Wikipedia «King Arthur» (Dumville, Charles-Edwards, Halsall, Higham): da ricontrollare nei testi
  ]
};
function disegnaArtu(svg,S,W,H){
  var Q=ARTU.quadri, defs=el('defs',null,svg), i, k;
  var oriz=W/H>=1.15, basso=oriz&&H<420, porta=!oriz;
  /* la nota: corpo e righe */
  var fz=basso?12.5:porta?13.5:clamp(W*.02,16,18.5), tw0=basso?0:(porta?W-28:W-44), nMax=1;
  if(!basso){ var tm=el('text',{x:0,y:0,'class':'ig-ar-corpo'},svg); tm.style.fontSize=fz+'px'; tm.style.fontStyle='italic'; Q.forEach(function(q){ while(tm.firstChild) tm.removeChild(tm.firstChild); var n=avvolgi(tm,q[3],tw0,fz*1.3); if(n>nMax) nMax=n; }); svg.removeChild(tm); }
  var fh=basso?0:Math.round(clamp((porta?40:48)+nMax*fz*1.3+(porta?8:10),porta?96:84,H*(porta?.3:.27))), IB, TB;
  if(basso){ var wi=Math.round(Math.min(W*.64,H*1.5)); IB=[0,0,wi,H]; TB=[wi,0,W-wi,H]; }
  else { IB=[0,0,W,H-fh]; TB=[0,H-fh,W,fh]; }
  var vert=IB[2]/IB[3]<1.15, PW=vert?810:1350, PH=vert?1080:900;
  el('rect',{x:0,y:0,width:W,height:H,fill:'#F6EFDD'},svg);
  var cp=el('clipPath',{id:'ig-ar-clip'},defs); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],rx:basso?6:4},cp);
  var gI=el('g',{'clip-path':'url(#ig-ar-clip)'},svg);
  /* gli sfondi: nebbia fredda e miniatura d'oro */
  grad(defs,'ig-ar-fr',[[0,'#EEF2F4'],[.45,'#CBD6DC'],[1,'#9FB0BC']]);
  grad(defs,'ig-ar-ca',[[0,'#FBEFC8'],[.55,'#EBCB83'],[1,'#C9984A']],{x1:0,y1:0,x2:0,y2:1});
  var pat=el('pattern',{id:'ig-ar-rombi',width:46,height:46,patternUnits:'userSpaceOnUse'},defs);
  el('path',{d:'M23 3L43 23L23 43L3 23Z',fill:'none',stroke:'#8A5A1E','stroke-width':1.2,'stroke-opacity':.32},pat); el('path',{d:'M23 13L33 23L23 33L13 23Z',fill:'#7A1F2A','fill-opacity':.1},pat); el('circle',{cx:23,cy:23,r:2.2,fill:'#8A5A1E','fill-opacity':.35},pat); el('circle',{cx:0,cy:0,r:2,fill:'#2F5A96','fill-opacity':.3},pat); el('circle',{cx:46,cy:46,r:2,fill:'#2F5A96','fill-opacity':.3},pat); el('circle',{cx:46,cy:0,r:2,fill:'#2F5A96','fill-opacity':.3},pat); el('circle',{cx:0,cy:46,r:2,fill:'#2F5A96','fill-opacity':.3},pat);
  grad(defs,'ig-ar-aureola',[[0,'#FFF6D8',.9],[1,'#FFF6D8',0]],{r:'50%',cx:'50%',cy:'50%'});
  grad(defs,'ig-ar-nebbia',[[0,'#F4F7F8',.85],[1,'#F4F7F8',0]],{r:'50%',cx:'50%',cy:'50%'});
  var bgF=el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'url(#ig-ar-fr)','class':'ig-f vis'},gI);
  var bgC=el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'url(#ig-ar-ca)','class':'ig-f'},gI), bgR=el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'url(#ig-ar-rombi)','class':'ig-f'},gI);
  var aur=el('ellipse',{cx:r1(IB[0]+IB[2]*(vert?.5:.4)),cy:r1(IB[1]+IB[3]*.46),rx:r1(IB[2]*(vert?.62:.42)),ry:r1(IB[3]*.58),fill:'url(#ig-ar-aureola)','class':'ig-f'},gI);
  el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'none',stroke:'#B8892F','stroke-width':basso?3:5,'stroke-opacity':.55,'class':'ig-ar-bordo ig-f'},gI);
  var gImg=el('g',null,gI), IMG={}; var gCor=el('g',{'class':'ig-f'},gI), ci=basso?5:8; (function(){ var X=IB[0],Y=IB[1],Wd=IB[2],Hd=IB[3]; el('rect',{x:X+ci,y:Y+ci,width:Wd-2*ci,height:Hd-2*ci,fill:'none',stroke:'#C9A24A','stroke-width':basso?3:5,rx:2},gCor); el('rect',{x:X+ci+(basso?4:7),y:Y+ci+(basso?4:7),width:Wd-2*ci-(basso?8:14),height:Hd-2*ci-(basso?8:14),fill:'none',stroke:'#7A1F2A','stroke-width':1.2,rx:1},gCor); [[X+ci,Y+ci],[X+Wd-ci,Y+ci],[X+ci,Y+Hd-ci],[X+Wd-ci,Y+Hd-ci]].forEach(function(p){ var r=basso?7:11; el('path',{d:'M'+r1(p[0])+' '+r1(p[1]-r)+'L'+r1(p[0]+r)+' '+r1(p[1])+'L'+r1(p[0])+' '+r1(p[1]+r)+'L'+r1(p[0]-r)+' '+r1(p[1])+'Z',fill:'#C9A24A',stroke:'#7A1F2A','stroke-width':1},gCor); }); })();
  var FUOCO={fine:.36,sagoma:.47,badon:.56,vallo:.42,citta:.55,sassoni:.52,imbarco:.6,lettera:.46,m1:.42,m4:.62,m5:.66,m7:.58};      // che altezza della tavola verticale sta nel mezzo del riquadro: il cartellino del titolo non copre teste
  function immagine(nome){ if(!IMG[nome]){ var a=quadroPl2(gImg,'plastico/artu/'+nome+(vert?'_v':'')+'.webp',IB,.5,vert?(FUOCO[nome]||.5):.5,0,PW,PH); a.g.setAttribute('data-q',nome); IMG[nome]=a; } return IMG[nome]; }
  /* la nebbia sopra la sagoma: tre veli larghi */
  var gN=el('g',{'class':'ig-f'},gI), NB=[[.28,.72,.7,.2],[.7,.6,.6,.22],[.5,.9,.9,.18],[.2,.5,.5,.16]];
  var gN2=el('g',{opacity:.38},gN); NB.forEach(function(n){ el('ellipse',{cx:r1(IB[0]+IB[2]*n[0]),cy:r1(IB[1]+IB[3]*n[1]),rx:r1(IB[2]*n[2]/1.4),ry:r1(IB[3]*n[3]*1.5),fill:'url(#ig-ar-nebbia)','class':'ig-ar-velo'},gN2); });
  /* polvere d'oro: pochi punti che brillano, solo nella seconda metà */
  var gP=el('g',{'class':'ig-f'},gI); for(i=0;i<(basso?8:16);i++){ var sx=IB[0]+IB[2]*((i*.6180339)%1), sy=IB[1]+IB[3]*(((i*.7548776)%1)*.75+.05), pp=el('circle',{cx:r1(sx),cy:r1(sy),r:r1(1.6+(i%3)*.8),fill:'#FFF2B8','class':'ig-ar-brilla'},gP); pp.style.animationDelay=(i*.37)+'s'; }
  var fCr=null;
  el('rect',{x:TB[0],y:TB[1],width:TB[2],height:TB[3],'class':'ig-m-fascia'},svg);
  var gT=el('g',null,svg), gC=el('g',null,svg);
  /* ---- titolo e anno sull'immagine ---- */
  var tx0=basso?TB[0]+8:12, ty0=basso?10:12, tw=basso?TB[2]-16:porta?W-24:Math.min(W*.5,440), tfs=basso?18:porta?17.5:clamp(IB[2]*.02,19,25);
  var gTit=el('g',{'class':'ig-f vis'},gC), tcard=el('rect',{x:tx0,y:ty0,width:r1(tw),height:10,rx:8,'class':'ig-ar-tcard'},gTit), tA=tx(gTit,tx0+14,ty0+(basso?17:20),'ig-m-testata','','start'), tTi=el('text',{x:tx0+14,y:0,'class':'ig-ar-titolo'},gTit);
  tTi.style.fontSize=tfs+'px'; tA.style.fontSize=(basso?10.5:12)+'px';
  /* ---- la carta della Britannia (quadro dei Sassoni) ---- */
  var cartaG=el('g',{'class':'ig-f'},gC), carta=null;
  (function(){ var Gm=window.RM_MAPPA; if(!Gm||!Gm.regioni||!Gm.regioni.britannia) return;
    var bw=basso?Math.min(120,IB[2]*.5):porta?Math.min(138,IB[2]*.46):clamp(IB[2]*.24,170,280), bh=bw*108/136, bx=IB[0]+(basso?8:12), by=IB[1]+IB[3]-bh-(basso?20:porta?24:28);      // in basso a sinistra, sulla spiaggia vuota
    var F=finestra(cartaG,defs,'ig-ar-fin',[238,50,136,108],[bx,by,bw,bh],{stati:{britannia:'regno:britanni'},rilievo:true}); carta=F;
    var g2=el('g',null,F.sopra); [[358,90,333,100],[358,113,333,121],[358,134,331,135]].forEach(function(a){ var p0=F.M([a[0],a[1]]), p1=F.M([a[2],a[3]]), ang=Math.atan2(p1[1]-p0[1],p1[0]-p0[0])*180/Math.PI, gg=el('g',null,g2);
      el('line',{x1:r1(p0[0]),y1:r1(p0[1]),x2:r1(p1[0]-5*Math.cos(ang*Math.PI/180)),y2:r1(p1[1]-5*Math.sin(ang*Math.PI/180)),'class':'ig-ar-freccia'},gg); el('path',{d:'M0 0L-9 -5L-9 5Z',transform:'translate('+xy(p1)+') rotate('+r1(ang)+')','class':'ig-ar-punta'},gg); });
    var lm=F.C('londra'); if(lm) luogo(F.sopra,lm,'Londra',-5,-7,'end'); var ly=F.C('york'); if(ly) luogo(F.sopra,ly,'York',6,4,'start');
    var tm2=tx(F.sopra,F.M([369,152])[0],F.M([369,152])[1],'ig-ar-mare','Mare del Nord','end'); var ts=tx(F.sopra,F.M([371,84])[0],F.M([371,84])[1],'ig-ar-mare','Sassoni','end'); ts.style.fontSize=(basso?9.5:12)+'px'; tm2.style.fontSize=(basso?9:11)+'px';
    var cap=tx(cartaG,bx+bw/2,by+bh+(basso?10:13),'ig-ar-didascalia','Frecce: schema','middle'); cap.style.fontSize=(basso?9:11)+'px'; })();
  /* ---- il libro (seconda metà) e i pezzi che si tolgono (finale) ---- */
  var BA, bw0=oriz?clamp(IB[2]*.22,basso?150:190,300):IB[2]-24; if(basso) bw0=Math.min(bw0,IB[2]*.5);
  if(porta) bw0=Math.min(bw0,250); if(basso) bw0=Math.min(IB[2]*.7,176); var bh0=porta?72:basso?70:bw0*.6; BA=[oriz?IB[0]+IB[2]-bw0-14:IB[0]+(IB[2]-bw0)/2,IB[1]+IB[3]-bh0-(basso?10:14),bw0,bh0];
  var gL=el('g',{'class':'ig-f'},gC);
  el('rect',{x:r1(BA[0]-6),y:r1(BA[1]-4),width:r1(BA[2]+12),height:r1(BA[3]+10),rx:9,fill:'#5B2F22',stroke:'#C9A24A','stroke-width':1.5},gL);
  var hw=BA[2]/2; function pag(x0,verso){ var x1=x0+hw, c=BA[1]; return 'M'+r1(x0)+' '+r1(c+5)+' Q'+r1(x0+hw/2)+' '+r1(c-2)+' '+r1(x1)+' '+r1(c+4)+' L'+r1(x1)+' '+r1(c+BA[3]-2)+' Q'+r1(x0+hw/2)+' '+r1(c+BA[3]+3)+' '+r1(x0)+' '+r1(c+BA[3]-4)+'Z'; }
  el('path',{d:pag(BA[0]),fill:'#FBF3DC',stroke:'#D8C48A','stroke-width':1},gL); el('path',{d:pag(BA[0]+hw),fill:'#F8EDCD',stroke:'#D8C48A','stroke-width':1},gL);
  el('rect',{x:r1(BA[0]+hw-5),y:r1(BA[1]+4),width:10,height:r1(BA[3]-6),fill:'#B79F6A','fill-opacity':.28},gL);
  el('path',{d:'M'+r1(BA[0]+hw-hw*.14)+' '+r1(BA[1]+3)+'v'+r1(BA[3]*.34)+'l5 -7l5 7v-'+r1(BA[3]*.34)+'Z',fill:'#7A1F2A'},gL);
  var libri={};
  function pagine(j){ var q=Q[j], L=q[7], g=el('g',{'class':'ig-f'},gL), fa=Math.min(BA[3]*.2,hw*.2);
    var tl=tx(g,BA[0]+hw/2,BA[1]+BA[3]*.3,'ig-ar-lib-et','ANNO','middle'); tl.style.fontSize=Math.max(8.5,BA[3]*.06)+'px';
    var ty=tx(g,BA[0]+hw/2,BA[1]+BA[3]*.62,'ig-ar-lib-anno',L[0].replace('circa ','c. '),'middle'); ty.style.fontSize=fa+'px'; var lw=ty.textContent.length*fa*.55; if(lw>hw*.84) ty.style.fontSize=(fa*hw*.84/lw)+'px';
    el('path',{d:'M'+r1(BA[0]+hw*.2)+' '+r1(BA[1]+BA[3]*.72)+'h'+r1(hw*.6),stroke:'#B8892F','stroke-width':1.2},g);
    /* autore e opera: un blocco solo, centrato sulla pagina destra */
    var px=BA[0]+hw+hw/2+2, fA=basso||porta?11:clamp(hw*.115,12,17), fO=basso||porta?11:clamp(hw*.1,11,15), ta=el('text',{x:r1(px),y:0,'text-anchor':'middle','class':'ig-ar-lib-aut'},g), to=el('text',{x:r1(px),y:0,'text-anchor':'middle','class':'ig-ar-lib-op'},g); ta.style.fontSize=fA+'px'; to.style.fontSize=fO+'px';
    var nA=avvolgi(ta,L[1],hw*.84,fA*1.15), nO=avvolgi(to,L[2],hw*.84,fO*1.18), alt=nA*fA*1.15+fO*.35+nO*fO*1.18, yy=BA[1]+(BA[3]-alt)/2+fA*.85; ta.setAttribute('y',r1(yy)); to.setAttribute('y',r1(yy+nA*fA*1.15+fO*.3));
    [ta,to].forEach(function(t){ [].forEach.call(t.querySelectorAll('tspan'),function(s2){ s2.setAttribute('x',r1(px)); }); }); return g; }
  var gFin=el('g',{'class':'ig-f'},gC), chips=[];
  (function(){ var n=ARTU.pezzi.length, cols=(basso||porta)?2:1, rows=Math.ceil(n/cols), rh=basso?Math.min(22,IB[3]*.3/rows):porta?34:clamp(IB[3]*.075,32,46), cw=basso?(IB[2]-22)/2:porta?(IB[2]-24)/2:clamp(IB[2]*.36,270,440); var CA=[oriz?IB[0]+IB[2]-cw*cols-14:IB[0]+12,IB[1]+IB[3]-rows*rh-(basso?8:14),cw*cols,rows*rh];
    ARTU.pezzi.forEach(function(p,m){ var c=m%cols, r=Math.floor(m/cols), x=CA[0]+c*cw, y=CA[1]+r*rh, g=el('g',{'class':'ig-ar-chip'},gFin); el('rect',{x:r1(x),y:r1(y+1),width:r1(cw-6),height:r1(rh-3),rx:r1(rh/2-1.5),'class':'ig-ar-chip-f'},g); var t=tx(g,x+10,y+rh*.66,'ig-ar-chip-t',p[0]+' · '+p[1],'start'); t.style.fontSize=Math.min(rh*.52,porta?15:21)+'px'; var cwid=t.textContent.length*parseFloat(t.style.fontSize)*.55; if(cwid>cw-24) t.style.fontSize=(parseFloat(t.style.fontSize)*(cw-24)/cwid)+'px'; chips.push(g); }); })();
  /* ---- il testo di ogni quadro (fascia) ---- */
  var gq=[];
  function foglio(q,j){ var g=el('g',{'class':'ig-f'},gT), x=TB[0]+(basso?12:porta?14:22), w=basso?TB[2]-24:porta?W-28:W-2*x, y=TB[1]+(basso?132:porta?38:46), t;
    if(basso) y=Math.max(y,TB[1]+120);
    var lab=tx(g,x,y-(basso?16:porta?20:24),'ig-m-testata','LIMITI E DIVERGENZE','start'); lab.style.fontSize=(basso?9.5:porta?10.5:12)+'px';
    t=el('text',{x:r1(x),y:r1(y),'class':'ig-ar-corpo'},g); t.style.fontSize=fz+'px'; t.style.fontStyle='italic'; avvolgi(t,q[3],w,fz*1.3); return g; }
  Q.forEach(function(q,j){ gq.push(foglio(q,j)); });
  var lib=[]; Q.forEach(function(q,j){ if(q[6]==='leg') lib[j]=pagine(j); });
  var tempo=1300; S.battute=[]; Q.forEach(function(q){ S.battute.push({anno:q[0],testo:q[2],t:tempo}); tempo+=1000*q[4]; }); S.dura=tempo;
  var indice=-1;
  function scrivi(j){ var q=Q[j]; tA.textContent=q[0].toUpperCase(); while(tTi.firstChild) tTi.removeChild(tTi.firstChild); tTi.setAttribute('x',r1(tx0+14)); tTi.setAttribute('y',r1(ty0+(basso?34:porta?40:44)));
    var n=avvolgi(tTi,q[1],tw-28,tfs*1.15); tcard.setAttribute('height',r1((basso?34:porta?40:44)+(n-1)*tfs*1.15+(basso?8:12))); try{ tcard.setAttribute('width',r1(Math.min(tw,Math.max(tTi.getBBox().width,tA.getBBox().width)+28))); }catch(e){} }
  var mostrate={};
  function solo(nomi){ Object.keys(IMG).forEach(function(n){ cls(IMG[n].g,'vis',nomi.indexOf(n)>=0); }); }
  S.passo=function(t){
    var j=0; while(j+1<Q.length&&t>=S.battute[j+1].t) j++;
    var q=Q[j], dt=t-S.battute[j].t, fq=clamp(dt/(q[4]*1000),0,1), tipo=q[6];
    if(j!==indice){ indice=j; scrivi(j); gq.forEach(function(g,m){ cls(g,'vis',m===j); });
      for(k=Math.max(0,j-1);k<=Math.min(Q.length-1,j+2);k++){ var nm=Q[k][5]; if(Q[k][6]==='fine'){ immagine('fine'); for(var s=1;s<=7;s++) immagine('m'+s); } else immagine(nm); }
      cls(cartaG,'vis',tipo==='mappa'); cls(gN,'vis',tipo==='sagoma'||(tipo==='fine'&&fq>=.74)); }
    var leg=tipo==='leg', fin=tipo==='fine', caldo=leg||(fin&&fq<.7), nome=q[5], libroOn=leg;
    if(leg){ nome='m'+(j-6); solo([nome]); }
    else if(fin){ var st=7; if(fq<.06) st=7; else if(fq<.7) st=7-Math.min(7,Math.floor((fq-.06)/.09)+1); else st=-1; solo([st>=1?'m'+st:'fine']); var tolti=st<0?7:7-st;
      chips.forEach(function(c,m){ cls(c,'tolto',m<tolti); cls(c,'vis',fq>.02); }); libroOn=false; }
    else { solo([nome]); }
    if(!leg&&!fin){ var a=IMG[nome]; if(a) a.zoom(0); }
    cls(bgF,'vis',!caldo); cls(bgC,'vis',caldo); cls(bgR,'vis',caldo); cls(gCor,'vis',caldo); cls(aur,'vis',caldo); cls(gP,'vis',caldo); gI.querySelector('.ig-ar-bordo').classList.toggle('vis',caldo);
    lib.forEach(function(g,m){ if(g) cls(g,'vis',leg&&m===j&&fq>=.05); }); cls(gL,'vis',leg&&!porta); cls(gFin,'vis',fin&&fq<.7||fin&&fq>=.7);
    cls(gTit,'vis',true);
    if(fin){ var fe=fq>=.7; chips.forEach(function(c){ cls(c,'vis',!fe||fq<.74); }); }
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,j){ if(!voci[j]) return; var nq=h('strong','ig-cl-voce',q[1]); voci[j].insertBefore(nq,voci[j].querySelector('b').nextSibling); h('span','ig-cl-riserva',' '+q[3],voci[j]); });
    return document.createDocumentFragment();
  };
}

/* La vendetta di Cartagine? (23 dicembre 2026). Tredici quadri: la stessa città vista dallo stesso punto, prima del 146 a.C. e dopo, e due carte gemelle (146 a.C. e 455).
   Fonti lette (fascicolo src/testi/dossier/cartagine.md): Appiano (Libica 127-136), Orosio (IV 23), Prospero d’Aquitania (1321, 1339, 1375), Idazio, Procopio (Guerre vandaliche III 4-5, 21), Vittore di Vita (I 24-25), Salviano (De gubernatione Dei VI 12, VII 16), Sidonio Apollinare (Carmi 2, 5 e 7), Cronaca gallica del 452 (anno 425, via Prosser 2017), Teofane (anno 6190, via Prosser). */
var CARTAGINE={
  titolo:'La vendetta di Cartagine?',
  sotto:'La stessa città, prima e dopo il 146 a.C., e due frecce',
  invito:'Guarda i tredici quadri',
  schema:'Veduta schematica da est, dal mare · Distanze accorciate',
  fonte:'Appiano (Libica 127-136), Orosio (IV 23), Prospero d’Aquitania, Idazio, Procopio (Guerre III 4-5 e 21), Vittore di Vita (I 24-25), Salviano, Sidonio Apollinare (Carmi 2, 5 e 7), Cronaca gallica del 452 e Teofane, questi ultimi letti attraverso la tesi di Prosser (2017). Le tavole sono schemi in 3D: la pianta segue la carta archeologica «Karta Karthago» di Wikimedia Commons (pubblico dominio dichiarato, autore non indicato) con le distanze accorciate di circa tre volte; case, mura, navi e persone sono indicative. Non si conosce l’altezza delle mura del 425, né lo stato del porto rotondo nel 455. Il sale sui campi è un’invenzione moderna (New American Cyclopaedia, 1858). Il nome della colonia viene da due iscrizioni (AE 1949, 36; ILAlg II 3, 7937). La parola «vendetta» non è di nessun autore antico letto qui.',
  /* [epoca, titolo, testo, nota, secondi, tipo, argomento]; tipo 'p' = tavole [chiave,fx,fy,zoom,frazione di cambio] */
  quadri:[
    ['Prima del 149 a.C.','La città dei due porti','Cartagine è una delle maggiori città dell’Occidente dopo Roma. Ha un porto rotondo per le navi da guerra e uno rettangolare per i commerci, sotto la collina di Birsa.','Le stime degli abitanti sono molto discusse. La veduta è uno schema: le distanze sono accorciate di circa tre volte.',12,'p',[['punica2',.5,.5,.05,0,[[.30,.64,'Porto circolare',.30,.74],[.12,.66,'Porto dei commerci',.05,.52],[.59,.24,'Collina di Birsa',.67,.33]]]]],      // pianta Karta Karthago (Commons); popolazione: dossier cartagine, nessuna stima sicura
    ['149–146 a.C.','Si combatte casa per casa','Dopo tre anni di assedio Scipione Emiliano entra in città. Appiano racconta sei giorni e sei notti di combattimenti di strada, casa per casa.','Le fonti non dicono in quali vie si combatté: la scena è uno schema.',12,'p',[['assedio2',.5,.5,.05,0,[[.38,.08,'Trave fra i tetti',.55,.36],[.48,.78,'Legionari romani',.74,.83],[.76,.49,'Difensori sui balconi',.6,.5]]]]],      // Appiano, Libica 127-128
    ['146 a.C.','Scipione guarda e piange','Cartagine brucia. Secondo Appiano Scipione la guarda e piange, e ripete un verso dell’Iliade: «verrà il giorno». A Polibio dice di temere per la sua patria.','Orosio parla di diciassette giorni di incendio. Le cifre dei sopravvissuti nelle fonti non coincidono. Scipione e il suo seguito sono immaginati.',14,'p',[['fuoco2',.5,.55,.04,0,[[.46,.76,'Scipione',.58,.85],[.22,.73,'Polibio',.22,.86],[.66,.36,'Cartagine in fiamme',.5,.44]]]]],      // Appiano, Libica 130-132 (Iliade VI 448-449); Orosio IV 23
    ['146 a.C.','Qui nessuno deve abitare','Il Senato decide che nessuno viva dove sorgeva Cartagine e che Birsa e Megara non si ricostruiscano. Ma andarci non era vietato. Il sale sparso sui campi è un’invenzione moderna.','Nessuna fonte antica parla di sale: la storia si legge per la prima volta nell’Ottocento, almeno dal 1858. Il campo vuoto, con gli edifici in rovina, è uno schema.',12,'p',[['vuoto2',.5,.5,.05,0,[[.57,.24,'Birsa in rovina',.66,.33]]]]],      // Appiano, Libica 135 (decreto); il sale: nessuna fonte antica, dossier cartagine
    ['146 a.C.','Da Roma a Cartagine','Roma ha distrutto Cartagine, a circa 600 chilometri in linea d’aria. Ricorda questa freccia: seicento anni dopo tornerà indietro.','La carta mostra solo le due città: i confini del 146 a.C. non sono disegnati. La freccia è uno schema.',11,'m',{anno:146}],      // distanza misurata sulla carta del progetto
    ['Da Gracco ad Augusto','Rinasce romana','Caio Gracco porta seimila coloni, ma i lupi strappano i picchetti e il Senato annulla tutto. Poi Cesare sogna di rifondarla e Augusto la costruisce, molto vicina alla vecchia.','Le iscrizioni la chiamano Concordia Iulia o Iulia Concordia Karthago. La data di Augusto, il 29 a.C., è la più sicura fra quelle proposte.',16,'p',[['lupi2',.5,.5,.05,0,[[.13,.55,'Lupo',.36,.5],[.6,.56,'Picchetto strappato',.68,.58]]],['colonia2',.5,.5,.05,.5,[[.59,.23,'Tempio di Birsa',.66,.32]]]]],      // Appiano, Libica 136
    ['I–IV secolo','Una Roma d’Africa','Cartagine diventa una delle città più ricche dell’Occidente: terme sul mare, un circo, un acquedotto e navi cariche di grano per Roma. Per Salviano è «quasi una Roma» in terra d’Africa.','Gli abitanti erano fra 50.000 e 300.000, secondo gli studiosi. Terme, circo e acquedotto sono nei luoghi veri; la pianta e le distanze sono uno schema.',13,'p',[['africana2',.5,.5,.05,0,[[.2,.42,'Circo',.15,.44],[.73,.73,'Terme',.85,.65],[.1,.31,'Acquedotto',.06,.38]]]]],      // Salviano, De gubernatione Dei VII 16; monumenti: coordinate OpenStreetMap, dossier cartagine
    ['425–439','Le mura e la porta aperta','Nel 425 la città si circonda di nuove mura. Ma il 19 ottobre 439 Genserico la prende senza assedio: Prospero scrive che la conquistò con l’inganno di una pace.','L’altezza delle mura del 425 non si conosce. Il giorno è lo stesso in Prospero e in Idazio. La scena è uno schema.',13,'p',[['porta439',.5,.5,.05,0,[[.5,.67,'Genserico',.48,.69],[.29,.56,'Carro con le famiglie',.19,.56]]]]],      // Cronaca gallica a. 425 (Prosser); Prospero 1339 e Idazio
    ['455','La stessa freccia, al contrario','Sei secoli dopo la flotta vandala parte da Cartagine e arriva a Roma. Per quattordici giorni la città viene saccheggiata.','Che Eudossia abbia chiamato Genserico lo dice Procopio; Idazio è più cauto. La rotta è uno schema.',12,'m',{anno:455}],      // Procopio III 5; Prospero 1375 (quattordici giorni)
    ['455','Il carico torna a Cartagine','Le navi tornano con bottino e prigionieri. Vittore di Vita racconta che le famiglie vengono divise. Il vescovo Deogratias vende i vasi sacri per riscattarle e le ospita in due basiliche.','Lo sbarco e la basilica sono immaginati: Vittore dice solo che le famiglie furono divise e che Deogratias vendette i vasi sacri e curò i malati. I Vandali sono in giallo oro.',14,'p',[['molo',.5,.5,.05,0,[[.34,.36,'Nave da carico',.46,.42],[.44,.53,'Casse e candelabro',.12,.66],[.74,.53,'Famiglia divisa',.81,.54]]],['basilica',.5,.5,.05,.5,[[.51,.76,'Il vescovo Deogratias',.34,.69],[.15,.66,'Malati coricati',.86,.57],[.47,.585,'Vasi d’oro',.26,.53]]]]],      // Vittore di Vita I 24-25
    ['V secolo','I poeti la chiamano Birsa','Il poeta Sidonio Apollinare chiama «Birsa» il regno dei Vandali e parla di una «quarta fatica». Leggerla come una quarta guerra punica è un’interpretazione: la frase non è sua.','Le traduzioni dal latino sono nostre e letterali. Nel Carme 5 è l’Africa a chiedere a Roma un vendicatore contro Genserico.',13,'l',null],      // Sidonio, Carmi 7 vv. 441-444, 2 vv. 349-351, 5 vv. 346-349
    ['533–698','Belisario entra, poi la cava','Nel 533 Belisario entra a Cartagine e, scrive Procopio, i soldati non fanno violenza. Nel 698 la prendono gli Arabi; poi la città si svuota a poco a poco e le sue pietre vanno altrove.','Nessuna fonte dice che sia stata rasa al suolo: secondo Prosser i muri spariscono per abbandono e recupero di pietre. La cava è uno schema: nessuna fonte letta la descrive.',15,'p',[['porta533',.5,.5,.05,0,[[.47,.67,'Belisario',.43,.64],[.63,.44,'Soldati in ordine',.74,.5],[.1,.67,'Cittadini',.1,.67]]],['cava2',.5,.5,.05,.5,[[.57,.55,'Carro con un rocchio',.67,.43],[.3,.67,'Uomini con le leve',.3,.64]]]]],      // Procopio III 21; Teofane a. 6190 (via Prosser)
    ['Una vendetta?','Due frecce, una città diversa','I Vandali non erano cartaginesi, e la Cartagine del 455 era una città romana, rifondata da Roma. La vendetta è un’immagine dei poeti. Di uguale resta il porto.','Nel 455 nessuna fonte dice in che stato fosse il porto rotondo. Fra gli autori letti, nessuno parla di «vendetta» di Cartagine.',14,'g',null]
  ]
};
/* i colori delle due frecce: Roma e i Vandali come sulla carta della pagina */
var KT_ROMA='#9A2F2A', KT_VAND='#E4B622', KT_VANDS='#6E5200';
function ktMappa(par,defs,id,B,o){
  var a=B[2]/B[3], cx=454, cy=392, hh=a>=.7?228:B[3]/B[2]*150, ww=a>=.7?hh*a:150, V=[cx-ww/2,cy-hh/2,ww,hh];
  var F=finestra(par,defs,id,V,B,{stati:o.stati||{}}), s=F.sopra, R=F.C('roma'), K=F.C('cartagine'); if(!R||!K) return null;
  var dx=K[0]-R[0], dy=K[1]-R[1], L=Math.hypot(dx,dy), nx=-dy*.2, ny=dx*.2; if(nx<0){ nx=-nx; ny=-ny; }
  var pts=[R,[R[0]+dx*.33+nx,R[1]+dy*.33+ny],[R[0]+dx*.66+nx,R[1]+dy*.66+ny],K]; if(o.indietro) pts.reverse();
  var WN=B[2]<420?6:B[2]<700?7.5:9, col=o.c, n=gbNastro(s,pts,{c:col,w:WN}), pu=el('path',{d:'M'+r1(WN*2.1)+' 0 L'+r1(-WN*.8)+' '+r1(-WN*1.7)+' L'+r1(-WN*.1)+' 0 L'+r1(-WN*.8)+' '+r1(WN*1.7)+' Z','class':'ig-bn-punta'},s); pu.style.fill=col;
  var nave=gbNave(s,B[2]<420?70:B[2]<700?84:100), gl=el('g',{'class':'ig-rt'},s); gl.style.setProperty('--cn',o.cn);
  var pm=gbPunto(n,.5), et=tx(gl,pm[0]+(o.indietro?-12:12),pm[1]-(o.indietro?-8:10),'ig-rt-nome',o.nome,o.indietro?'end':'start');
  var rt={n:n,pu:pu,nave:nave,et:et};
  [[R,KT_ROMA],[K,o.indietro?KT_VAND:'#B8862E']].forEach(function(q){ var c=el('circle',{cx:r1(q[0][0]),cy:r1(q[0][1]),r:Math.max(12,F.k*2.6),'class':'ig-kt-alone'},s); c.style.fill=q[1]; });
  var gR=luogo(s,R,'Roma',12,-6,'start','grande roma'), gK=luogo(s,K,'Cartagine',-12,-6,'end','grande'), fsn=(B[2]<420?15:B[2]<700?17:20)+'px'; [gR,gK].forEach(function(g){ cls(g,'vis',true); var t=g.querySelector('text'); if(t){ t.style.fontSize=fsn; t.style.fontWeight='700'; } });
  if(o.potere) poteri(F,o.potere,B[2]<420?10:B[2]<700?12:14);
  return {F:F,rt:rt,g:F.g};
}
function ktSegui(m,f){ if(!m) return; var r=m.rt; f=clamp(f,0,1); gbSegui(r.n,f); cls(r.pu,'vis',f>.02); cls(r.nave.g,'vis',f>.02); cls(r.et,'vis',f>=.97);
  if(f>.02){ var pt=gbPunto(r.n,f), pn=gbPunto(r.n,Math.max(0,f-.09)); fissa(r.pu,'transform','translate('+xy(pt)+') rotate('+r1(pt[2])+')'); r.nave.pos(pn[0],pn[1]-4); r.nave.set(pn[2]); } }
function disegnaCartagine(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.citta) return;
  var Q=CARTAGINE.quadri, defs=el('defs',null,svg), pi=Math.PI, i, k;
  var oriz=W/H>=1.15, basso=oriz&&H<420, porta=!oriz;
  var fz=basso?12.5:porta?13.5:clamp(W*.02,16,18.5), tw0=basso?0:(porta?W-28:W-44), nMax=1;
  if(!basso){ var tm=el('text',{x:0,y:0,'class':'ig-kt-corpo'},svg); tm.style.fontSize=fz+'px'; tm.style.fontStyle='italic'; Q.forEach(function(q){ while(tm.firstChild) tm.removeChild(tm.firstChild); var n=avvolgi(tm,q[3],tw0,fz*1.3); if(n>nMax) nMax=n; }); svg.removeChild(tm); }
  var fh=basso?0:Math.round(clamp((porta?40:48)+nMax*fz*1.3+(porta?8:10),porta?96:84,H*(porta?.3:.27))), IB, TB;
  if(basso){ var wi=Math.round(Math.min(W*.64,H*1.5)); IB=[0,0,wi,H]; TB=[wi,0,W-wi,H]; }
  else { IB=[0,0,W,H-fh]; TB=[0,H-fh,W,fh]; }
  var vert=IB[2]/IB[3]<1.15, PW=vert?810:1350, PH=vert?1080:900;
  el('rect',{x:0,y:0,width:W,height:H,fill:'#F6EFDD'},svg);
  var cp=el('clipPath',{id:'ig-kt-clip'},defs); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],rx:basso?6:4},cp);
  var gI=el('g',{'clip-path':'url(#ig-kt-clip)'},svg); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'#E7DDC3'},gI);
  el('rect',{x:TB[0],y:TB[1],width:TB[2],height:TB[3],'class':'ig-m-fascia'},svg);
  var gT=el('g',null,svg), gC=el('g',null,svg);
  /* ---- titolo e anno sull'immagine ---- */
  var tx0=basso?TB[0]+8:12, ty0=basso?10:12, tw=basso?TB[2]-16:porta?W-24:Math.min(W*.5,440), tfs=basso?18:porta?17.5:clamp(IB[2]*.02,19,25);
  var gTit=el('g',{'class':'ig-f vis'},gC), tcard=el('rect',{x:tx0,y:ty0,width:r1(tw),height:10,rx:8,'class':'ig-kt-tcard'},gTit), tA=tx(gTit,tx0+14,ty0+(basso?17:20),'ig-m-testata','','start'), tTi=el('text',{x:tx0+14,y:0,'class':'ig-kt-titolo'},gTit);
  tTi.style.fontSize=tfs+'px'; tA.style.fontSize=(basso?10.5:12)+'px';
  /* ---- le tavole in 3D, create solo alla prima visita ---- */
  var piani=Q.map(function(){ return null; });
  /* le etichette stanno sulle cose: nel gruppo dell'immagine, con un puntino e un filo; p[5] = [[x,y,testo,xV,yV]] in frazioni della tavola (xV,yV: nella versione verticale) */
  function etichette(a,p){ var L=p[5]; if(!L) return; var k=Math.max(IB[2]/PW,IB[3]/PH), w=PW*k, h=PH*k, x0=clamp(IB[0]+IB[2]/2-p[1]*w,IB[0]+IB[2]-w,IB[0]), y0=clamp(IB[1]+IB[3]/2-p[2]*h,IB[1]+IB[3]-h,IB[1]), fs=basso?10:porta?11.5:13.5;
    L.forEach(function(e){ var fx=vert&&e[3]!=null?e[3]:e[0], fy=vert&&e[3]!=null?e[4]:e[1], X=x0+fx*w, Y=y0+fy*h, g=el('g',{'class':'ig-kt-eti'},a.z), t=tx(g,0,0,'ig-kt-et',e[2],'start'); t.style.fontSize=fs+'px'; var bw=Math.round(largo(t)+14), bh=Math.round(fs*1.75);
      var px=clamp(X+10,IB[0]+4,IB[0]+IB[2]-bw-4), py=clamp(Y-bh-12,IB[1]+4,IB[1]+IB[3]-bh-4), ln=el('path',{d:'M'+r1(X)+' '+r1(Y)+' L'+r1(clamp(X,px+8,px+bw-8))+' '+r1(py+bh),'class':'ig-kt-filo'},g); g.insertBefore(ln,t);
      var rc=el('rect',{x:r1(px),y:r1(py),width:bw,height:bh,rx:7,'class':'ig-kt-ec'},g); g.insertBefore(rc,t); el('circle',{cx:r1(X),cy:r1(Y),r:3.6,'class':'ig-kt-pt'},g); t.setAttribute('x',r1(px+7)); t.setAttribute('y',r1(py+bh*.68)); }); }
  function tavole(j){ var q=Q[j]; if(piani[j]||q[5]!=='p') return piani[j]; piani[j]=q[6].map(function(p){ var a=quadroPl2(gI,'plastico/cartagine/'+p[0]+(vert?'_v':'')+'.webp',IB,p[1],p[2],p[3],PW,PH); a.g.setAttribute('data-q',p[0]); etichette(a,p); return {a:a,da:p[4]||0}; }); return piani[j]; }
  /* ---- le carte: 146 a.C., 455 e le due gemelle (create alla prima visita) ---- */
  var carte={};
  function boxGemelle(n){ var gap=10, b=(IB[2]/IB[3]>=1.15)?[IB[0]+gap,IB[1]+gap,(IB[2]-3*gap)/2,IB[3]-2*gap]:[IB[0]+gap,IB[1]+70,IB[2]-2*gap,(IB[3]-70-2*gap)/2]; return n?(IB[2]/IB[3]>=1.15?[b[0]+b[2]+gap,b[1],b[2],b[3]]:[b[0],b[1]+b[3]+gap,b[2],b[3]]):b; }
  function creaCarta(j){ if(carte[j]) return carte[j]; var q=Q[j], g=el('g',{'class':'ig-f'},gI), c={g:g,passo:function(){}}, B=[IB[0]+6,IB[1]+6,IB[2]-12,IB[3]-12];
    var pV=[["REGNO DEI|VANDALI",412,479,KT_VANDS]], pV2=porta?[["REGNO DEI VANDALI",400,489,KT_VANDS]]:pV;
    if(q[5]==='m'){ var is455=q[6].anno===455, m=ktMappa(g,defs,'ig-kt-cm'+j,B,{stati:is455?statiDi(455):{},c:is455?KT_VAND:KT_ROMA,cn:is455?KT_VANDS:'#6E1F1B',nome:is455?'la flotta di Genserico':'Scipione',indietro:is455,potere:is455?pV:null});
      if(m){ var an=tx(g,B[0]+B[2]-16,B[1]+B[3]-16,'ig-kt-anno',is455?'455 d.C.':'146 a.C.','end'); an.style.fontSize=(basso?26:porta?34:46)+'px'; c.passo=function(fq){ ktSegui(m,E.io(fase(fq,.12,.82))); }; } }
    else if(q[5]==='g'){ var m1=ktMappa(g,defs,'ig-kt-cg1',boxGemelle(0),{stati:{},c:KT_ROMA,cn:'#6E1F1B',nome:'146 a.C.'}), m2=ktMappa(g,defs,'ig-kt-cg2',boxGemelle(1),{stati:statiDi(455),c:KT_VAND,cn:KT_VANDS,nome:'455 d.C.',indietro:true,potere:pV2});
      var b1=boxGemelle(0), b2=boxGemelle(1), a1=tx(g,b1[0]+b1[2]-12,b1[1]+b1[3]-12,'ig-kt-anno','146 a.C.','end'), a2=tx(g,b2[0]+b2[2]-12,b2[1]+b2[3]-12,'ig-kt-anno','455 d.C.','end'); [a1,a2].forEach(function(t){ t.style.fontSize=(basso?18:porta?24:34)+'px'; });
      c.passo=function(fq){ ktSegui(m1,E.io(fase(fq,.1,.5))); ktSegui(m2,E.io(fase(fq,.45,.85))); }; }
    else if(q[5]==='l'){ c=creaLibro(g,j); }
    carte[j]=c; return c; }
  /* ---- il libro aperto: due citazioni di Sidonio, in latino e tradotte ---- */
  var uno=porta||basso;      // sui telefoni una citazione per volta
  function creaLibro(g,j){
    el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'#D9C9A6'},g);
    var ph=Math.round(IB[3]*(porta?.5:basso?.45:.56)), sc=quadroPl2(g,'plastico/cartagine/sidonio'+(vert?'_v':'')+'.webp',[IB[0],IB[1],IB[2],ph],.5,.5,.05,PW,PH); cls(sc.g,'vis',true);
    var bw=uno?IB[2]-(basso?16:24):Math.min(IB[2]-24,IB[3]*1.75), top=ph+(basso?6:12), bh=IB[3]-top-(basso?22:porta?40:44), bx=IB[0]+(IB[2]-bw)/2, by=IB[1]+top, pw=uno?bw:bw/2-6;
    var gl=el('g',null,g), fz2=basso?11:porta?clamp(bw/27,11,13.5):clamp(bw/46,9.5,19), tl=fz2*1.35, pag=[];
    if(!uno) el('rect',{x:r1(bx-6),y:r1(by-6),width:r1(bw+12),height:r1(bh+12),rx:10,'class':'ig-kt-cuoio'},gl);
    function pagina(x,y,w,h2,rif,lat,tra){ var gp=el('g',{'class':'ig-f'+(uno?'':' vis')},gl); el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h2),rx:6,'class':'ig-kt-pagina'},gp);
      var r=tx(gp,x+14,y+fz2*1.9,'ig-kt-rif',rif,'start'); r.style.fontSize=(fz2*.8)+'px';
      var tl1=el('text',{x:r1(x+14),y:r1(y+fz2*3.8),'class':'ig-kt-latino'},gp); tl1.style.fontSize=(fz2*1.08)+'px'; var n1=avvolgi(tl1,lat,w-28,fz2*1.55);
      var ty=y+fz2*3.8+(n1-1)*fz2*1.55+fz2*2.4, t2=el('text',{x:r1(x+14),y:r1(ty),'class':'ig-kt-trad'},gp); t2.style.fontSize=fz2+'px'; avvolgi(t2,tra,w-28,tl); pag.push(gp); }
    pagina(bx,by,pw,bh,'Carme 7, vv. 441-444','in bella iterum quartosque labores perfida Elisseae crudescunt classica Byrsae','«di nuovo alla guerra e alla quarta fatica: la perfida Birsa di Elissa fa riesplodere le sue trombe di guerra»');
    pagina(uno?bx:bx+pw+12,by,pw,bh,'Carme 2, vv. 349-351','conversoque ordine fati torrida Caucaseos infert mihi Byrsa furores','«e, rovesciato l’ordine del destino, l’ardente Birsa mi porta furori del Caucaso»');
    var cap=tx(g,IB[0]+IB[2]/2,IB[1]+IB[3]-(basso?10:porta?14:22),'ig-kt-cap','Traduzione nostra. «Quarta guerra punica»: lettura moderna, non una frase di Sidonio.','middle'); cap.style.fontSize=(basso?10:porta?11.5:15)+'px'; if(largo(cap)>IB[2]-20){ cap.textContent='Traduzione nostra. «Quarta guerra punica»: una lettura.'; if(largo(cap)>IB[2]-20) cap.textContent='Traduzione nostra'; }
    return {g:g,passo:function(fq){ if(uno){ cls(pag[0],'vis',fq<.5); cls(pag[1],'vis',fq>=.5); } }}; }
  /* ---- il testo di ogni quadro ---- */
  var gq=[];
  function foglio(q,j){
    var g=el('g',{'class':'ig-f'},gT), x=TB[0]+(basso?12:porta?14:22), w=basso?TB[2]-24:porta?W-28:W-2*x, y=TB[1]+(basso?132:porta?38:46), t;
    if(basso){ y=Math.max(y,TB[1]+120); }
    var lab=tx(g,x,y-(basso?16:porta?20:24),'ig-m-testata','LIMITI E DIVERGENZE','start'); lab.style.fontSize=(basso?9.5:porta?10.5:12)+'px';
    t=el('text',{x:r1(x),y:r1(y),'class':'ig-kt-corpo'},g); t.style.fontSize=fz+'px'; t.style.fontStyle='italic'; avvolgi(t,q[3],w,fz*1.3);
    return g;
  }
  Q.forEach(function(q,j){ gq.push(foglio(q,j)); });
  /* ---- il tempo ---- */
  var tempo=1300; S.battute=[]; Q.forEach(function(q){ S.battute.push({anno:q[0],testo:q[2],t:tempo}); tempo+=1000*q[4]; });
  S.dura=tempo;
  var indice=-1;
  function scrivi(j){
    var q=Q[j]; tA.textContent=q[0].toUpperCase(); tA.style.fontSize=(basso?10.5:12)+'px'; if(largo(tA)>tw-28) tA.style.fontSize=(parseFloat(tA.style.fontSize)*(tw-28)/largo(tA))+'px'; while(tTi.firstChild) tTi.removeChild(tTi.firstChild); tTi.setAttribute('x',r1(tx0+14)); tTi.setAttribute('y',r1(ty0+(basso?34:porta?40:44)));
    var n=avvolgi(tTi,q[1],tw-28,tfs*1.15); tcard.setAttribute('height',r1((basso?34:porta?40:44)+(n-1)*tfs*1.15+(basso?8:12))); var bw2=Math.max(tTi.getBBox().width,tA.getBBox().width)+28; tcard.setAttribute('width',r1(Math.min(tw,bw2)));
  }
  S.passo=function(t){
    var j=0; while(j+1<Q.length&&t>=S.battute[j+1].t) j++;
    var q=Q[j], dt=t-S.battute[j].t, fq=clamp(dt/(q[4]*1000),0,1);
    if(j!==indice){
      indice=j; scrivi(j);
      gq.forEach(function(g,m){ cls(g,'vis',m===j); });
      tavole(j); if(Q[j+1]) tavole(j+1);
      Object.keys(carte).forEach(function(m){ cls(carte[m].g,'vis',+m===j); });
      if(q[5]!=='p') cls(creaCarta(j).g,'vis',true);
      Object.keys(piani).forEach(function(m){ if(piani[m]) piani[m].forEach(function(p){ cls(p.a.g,'vis',+m===j&&dt>=0&&fq>=p.da); }); });
    }
    var pq=piani[j]; if(pq) pq.forEach(function(p,pi2){ var on=fq>=p.da&&!(pq[pi2+1]&&fq>=pq[pi2+1].da); cls(p.a.g,'vis',on); if(on) p.a.zoom(clamp((fq-p.da)/(1-p.da),0,1)); });
    if(q[5]!=='p'&&carte[j]) carte[j].passo(fq);
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,j){
      if(!voci[j]) return;
      var nomeQuadro=h('strong','ig-cl-voce',q[1]);
      voci[j].insertBefore(nomeQuadro,voci[j].querySelector('b').nextSibling);
      h('span','ig-cl-riserva',' '+q[3],voci[j]);
    });
    return document.createDocumentFragment();
  };
}

INFO.cartagine={d:CARTAGINE, disegna:disegnaCartagine, tappe:function(t){ return !t.intermezzo&&(t.anno===439||t.anno===455||t.anno===534); }};      /* 439, 455 e 534; parte sempre dall'inizio */
/* Poitiers: accesa il 24 novembre 2026 sulla tappa del 711, dopo le prove a 393, 1280 e 812x375 e con ?fermo=1 (prima era scritta ma spenta) */
/* «Costantinopoli, la nuova Roma» (23 dicembre 2026). Una città vista SEMPRE dallo stesso punto (da sud-ovest e dall'alto: «il filo»), con scene da vicino.
   Le tavole sono schemi in 3D (src/plastico/costantinopoli.js): fonti nel fascicolo src/testi/dossier/costantinopoli.md (§ citati accanto a ogni quadro). */
var COSTANTINOPOLI={
  titolo:'Costantinopoli, la nuova Roma',      // TAPPE 330, 542, 630
  sotto:'La città che resta in piedi quando Roma cambia',      // dossier §10-12
  invito:'Guarda la città in tredici quadri',      // COSTANTINOPOLI.quadri
  schema:'Veduta schematica della città · Da sud-ovest',      // dossier §1
  fonte:'Consularia Constantinopolitana (Mommsen, 1892), Procopio (Guerre I 24 e II 22-23, Edifici I 1), iscrizioni del 447 (Heidelberg EDH HD065177), van Millingen 1899, Turnbull 2004, Mango 1980 e 1985 e Durliat 1990 (nella sintesi di Yunus Koç e di Ward-Perkins), Kislinger e Külzer sugli abitanti, Külzer sul porto, Teofane (nella sintesi delle voci sugli assedi), Wikipedia (Walls of Constantinople, Hagia Sophia, Siege of Constantinople 626, Second Arab siege). Coste e luoghi da OpenStreetMap (ODbL), controllati con le coordinate del fascicolo. Le tavole sono schemi in 3D: la costa è quella di oggi, senza i moli e il piazzale moderno di Yenikapı (scarto fino a 300-400 metri; il porto di Teodosio, oggi interrato, è ricostruito a mano; molte piante lo chiamano anche di Eleuterio, che per Külzer era un altro porto; anche l’estensione del sobborgo di Sycae è uno schema), il rilievo è accentuato, nelle vedute dall’alto le mura e Santa Sofia sono ingrandite di circa quattro volte, il muro di Costantino è un’ipotesi, e case, palazzo, cisterne, barche, accampamenti, navi, persone e colori sono indicativi. Le forchette degli abitanti sono stime moderne e discusse.',
  /* [anno (etichetta), titolo, testo, nota, secondi, tavole [chiave,fx,fy,fraz.], modo, anno numerico, etichette [u,v,testo]] */
  quadri:[
    ['324','Una città sul Bosforo','Bisanzio è una colonia greca. Dopo la vittoria su Licinio, nel 324 Costantino rifonda il sito: per ora è una piccola città sulla punta della penisola.','Case, mura e strade di questa Bisanzio non sono note: sono uno schema. La costa è quella di oggi, con scarti di centinaia di metri.',10,[['f324',.6,.4,0]],null,324,[[.16,.43,'Corno d’Oro'],[.86,.45,'Mar di Marmara'],[.84,.10,'Bosforo'],[.57,.33,'Bisanzio']]],      // dossier §5 (Cassio Dione via «Byzantium»), §12 q.1, §22; coste OSM
    ['11 maggio 330','La nuova Roma','Secondo i fasti di Costantinopoli, la città è dedicata l’11 maggio 330: 14 regioni e sette alture, come Roma. Al centro la Mese e un foro ovale.','Il muro di Costantino (tratteggio) è un’ipotesi: il tracciato non è noto. Case e strade sono uno schema; qualcuno dà il 30 maggio per la dedica.',13,[['f330',.6,.4,0]],null,330,[[.29,.80,'Muro di Costantino (ipotesi)'],[.16,.43,'Corno d’Oro'],[.86,.45,'Mar di Marmara']]],      // dossier §14 (Mommsen, MGH AA IX, p. 234), §2, §23
    ['330','Il foro e la colonna','Nel foro ovale si alza la colonna di porfido, con la statua dell’imperatore in cima. La gente passa, compra, parla.','I tamburi di porfido erano da 7 a 11, secondo gli studiosi: qui sette. Statua, portici, bancarelle e persone sono uno schema.',14,[['foro',.5,.5,0,[]],['mercato',.5,.5,.5]],null,330,[]],      // dossier §1.2, §9, §12 q.2; scheda sulla colonna
    ['413','Le mura di Teodosio','Il prefetto Antemio chiude la città dal lato di terra, per 5,7 km: un fossato, un muro basso e un muro grande con le torri.','Misure circa (van Millingen, Turnbull), disegnate in sezione. Per un’iscrizione del 1993 i lavori durarono nove anni, dal 404-405. Asciutto o allagato, il fossato? Se ne discute.',15,[['mura',.5,.5,0]],'contiene',413,[[.02,.07,'Fossato: oltre 20 m, fino a 10 di fondo',.17,.86,'Fossato >20 m'],[.33,.19,'Muro esterno: 2 m × 8,5-9 m',.64,.52,'Esterno 9 m'],[.58,.05,'Muro interno: 4,5-6 m × 12 m, torri di 15-20 m',.92,.46,'Interno 12 m'],[.22,.50,'Un uomo: 1,75 m',.485,.70,'Uomo 1,75 m']]],      // dossier §2, §15, §23; van Millingen 1899 (sintesi), Turnbull 2004
    ['447','Sessanta giorni','Il 6 novembre 447 un terremoto abbatte 57 torri. Il prefetto Costantino fa rifare le mura in meno di due mesi, con operai Blu e Verdi.','«Due mesi non compiuti» dice l’iscrizione latina, «sessanta giorni» le greche. I 16.000 operai sono di Turnbull. Macerie e cantiere sono uno schema.',14,[['crollo',.5,.5,0],['cantiere',.5,.5,.5]],null,447,[]],      // dossier §15 (van Millingen, EDH HD065177), §23
    ['V secolo','Una città piena','Dentro le mura la città è piena: forse 300.000-400.000 abitanti, secondo Mango. Nello stesso tempo Roma ne perde.','Sono forchette, non cifre sicure: per Külzer erano almeno 200.000, e nel secolo dopo Durliat arriva a 500.000 e oltre. Case e strade sono uno schema; le mura sono disegnate più alte del vero.',13,[['f450',.6,.45,0]],null,430,[[.16,.43,'Corno d’Oro'],[.86,.45,'Mar di Marmara'],[.28,.86,'Mura di Teodosio']]],      // dossier §16 (Koç su Mango 1980, 1985; Ward-Perkins su Durliat), CURVE.popolazione per Roma
    ['532','La rivolta Nika','Il 13-14 gennaio 532 Blu e Verdi si ribellano. Poi Belisario e Mundo entrano nell’ippodromo: secondo Procopio muoiono più di trentamila persone.','La cifra è di Procopio. Qui non c’è sangue: folla e soldati sono uno schema.',14,[['nika',.5,.5,0]],null,532,[]],      // dossier §18 (Procopio, Guerre I 24 nel testo Dewing), §23
    ['537','Santa Sofia','Il 27 dicembre 537 si inaugura Santa Sofia: la cupola, di circa 31 metri, poggia su 40 finestre. Per Procopio sembra «sospesa dal cielo».','Una fonte dà il 26 dicembre; il diametro va da 30,6 a 33,5 m. La cupola crollò nel 558 e fu rialzata nel 562. Esterno e interno sono uno schema sulle misure.',17,[['f537',.6,.4,0],['sofia',.5,.5,.25],['dentro',.5,.5,.62]],null,537,[]],      // dossier §3, §6, §18 (Edifici I 1 solo in estratto), §23
    ['542','La peste','Nel 542 la peste arriva a Costantinopoli: Procopio racconta fino a 5.000 morti al giorno, poi 10.000 e più. Per i corpi scoperchiano le torri di Sycae.','Quanti morirono è molto incerto: dal 20-40% degli abitanti a molto meno. Via, case e persone sono uno schema.',13,[['peste',.5,0,0]],null,542,[]],      // dossier §17 (Procopio, Guerre II 22-23, Dewing), §5
    ['626','L’assedio','Nel 626 Avari e Slavi attaccano le mura di terra; i Persiani aspettano a Calcedonia. Il 7 agosto la flotta slava è distrutta. Il patriarca Sergio porta un’icona sulle mura.','Le cifre (circa 80.000 contro 12.000-15.000) sono di parte. Accampamenti e navi sono ingranditi; assalto, scale e icona sono uno schema.',16,[['f626',.42,.5,0,[[.10,.655,'Corno d’Oro'],[.17,.885,'Avari e Slavi'],[.62,.095,'Persiani a Calcedonia',null,null,'Persiani'],[.41,.265,'Bosforo'],[.60,.56,'Mar di Marmara']]],['assedio',.5,.5,.5]],null,626,[]],      // dossier §5 (Wikipedia, Kaegi, Howard-Johnston), §19
    ['717–718','Neve e fuoco greco','Nel 717-718 gli Arabi assediano la città. Una catena chiude il Corno d’Oro, il fuoco greco brucia le navi, la neve resta oltre tre mesi.','Il fuoco greco è di Teofane (venti navi nel settembre 717). Numero di navi, tende, botti della catena e campo nella neve sono uno schema.',16,[['fuoco',.5,.5,0,[[.56,.30,'Fuoco greco'],[.06,.17,'La catena',.12,.265]]],['neve',.5,.5,.5]],null,718,[]],      // dossier §5 (Second Arab siege: Teofane, Stewart 2018)
    ['circa 750','Una città svuotata','Dopo secoli di peste e di assedi gli abitanti sono forse 30.000-40.000, meno di 50.000 per Mango. Dentro le mura ci sono orti e campi.','Stima molto discussa: per Kislinger è troppo bassa, e dopo le pesti ne restavano 60.000-80.000. Gli orti sono uno schema; i monumenti restano in piedi. L’acquedotto di Valente è riparato solo nel 766.',12,[['f750',.6,.45,0]],null,750,[[.16,.43,'Corno d’Oro'],[.86,.45,'Mar di Marmara'],[.52,.62,'Orti dentro le mura']]],      // dossier §16 (Koç su Mango 1980, p. 89), tabella §16 (766)
    ['800','Due Rome','Nell’800 le due città hanno poche decine di migliaia di abitanti. Una cambia padrone, l’altra resta capitale.','Forchette, non cifre sicure: Roma 20.000-60.000 (stime di questa pagina), Costantinopoli 30.000-40.000 a metà dell’VIII secolo (Mango). Le due vedute sono schemi.',13,[['due',.5,.5,0]],'due',800,[]]      // CURVE.popolazione (Roma 700-852); dossier §16
  ]
};
var KS_VERT={foro:[1000,1000],mercato:[1000,1000],crollo:[1000,1000],cantiere:[1000,1000],dentro:[1000,1000],peste:[1000,1000],assedio:[1000,1000],neve:[1000,1000],sofia:[810,1080],nika:[810,1080],fuoco:[810,1080]};      // tavole che hanno anche la versione per il telefono (_v), con le loro misure
var KS_ROMA=[[324,350000,1100000],[367,500000,1000000],[408,700000,1000000],[414,175000,500000],[419,250000,500000],[452,300000,580000],[476,150000,400000],[500,60000,200000],[535,50000,200000],[550,15000,100000],[600,20000,90000],[700,20000,60000],[820,20000,60000]];
var KS_COST=[[413,300000,400000],[540,400000,600000],[750,30000,40000]];      // dossier §16: Mango 413; Mango e Durliat sotto Giustiniano; Mango e Koç a metà dell'VIII secolo
function disegnaCostantinopoli(svg,S,W,H){
  var Q=COSTANTINOPOLI.quadri, defs=el('defs',null,svg), i, k;
  var oriz=W/H>=1.15, basso=oriz&&H<420, porta=!oriz;
  var fz=basso?12.5:porta?13.5:clamp(W*.02,16,18.5), tw0=basso?0:(porta?W-28:W-44), nMax=1;
  if(!basso){ var tm=el('text',{x:0,y:0,'class':'ig-cx-corpo'},svg); tm.style.fontSize=fz+'px'; tm.style.fontStyle='italic'; Q.forEach(function(q){ while(tm.firstChild) tm.removeChild(tm.firstChild); var n=avvolgi(tm,q[3],tw0,fz*1.3); if(n>nMax) nMax=n; }); svg.removeChild(tm); }
  var fh=basso?0:Math.round(clamp((porta?40:48)+nMax*fz*1.3+(porta?8:10),porta?96:84,H*(porta?.3:.27))), IB, TB;
  var sh=basso?100:porta?62:54;      // la fascia degli abitanti: sotto l'immagine (sul telefono coricato nella colonna del testo), così non copre mai la scena
  if(basso){ var wi=Math.round(Math.min(W*.64,H*1.5)); IB=[0,0,wi,H]; TB=[wi,0,W-wi,H]; }
  else { IB=[0,0,W,H-fh-sh]; TB=[0,H-fh-sh,W,fh+sh]; }
  var vert=IB[2]/IB[3]<1.15, PW=vert?810:1350, PH=vert?1080:900;
  el('rect',{x:0,y:0,width:W,height:H,fill:'#F6EFDD'},svg);
  var gr=el('linearGradient',{id:'ig-ks-cielo',x1:0,y1:0,x2:0,y2:1},defs); [[0,'#96B8D4'],[.45,'#D6E0E0'],[1,'#ECE2CE']].forEach(function(s){ el('stop',{offset:s[0],'stop-color':s[1]},gr); });
  var cp=el('clipPath',{id:'ig-ks-clip'},defs); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],rx:basso?6:4},cp);
  var gI=el('g',{'clip-path':'url(#ig-ks-clip)'},svg); el('rect',{x:IB[0],y:IB[1],width:IB[2],height:IB[3],fill:'url(#ig-ks-cielo)'},gI);
  el('rect',{x:TB[0],y:TB[1],width:TB[2],height:TB[3],'class':'ig-m-fascia'},svg);
  var gT=el('g',null,svg), gC=el('g',null,svg);
  /* ---- una tavola: 'cover' (ritaglio attorno a fx,fy) o 'contiene' (tutta, in alto) ---- */
  function piastra(par,src,fx,fy,modo,PWi,PHi){ var g=el('g',{'class':'ig-f'},par), k2=modo==='contiene'?IB[2]/PWi:Math.max(IB[2]/PWi,IB[3]/PHi), w=PWi*k2, h=PHi*k2, x0=clamp(IB[0]+IB[2]/2-fx*w,IB[0]+IB[2]-w,IB[0]), y0=modo==='contiene'?IB[1]+Math.max(0,IB[3]-h)*.7:clamp(IB[1]+IB[3]/2-fy*h,IB[1]+IB[3]-h,IB[1]);
    if(modo==='contiene'){ el('rect',{x:IB[0],y:IB[1],width:IB[2],height:r1(y0-IB[1]+2),fill:'#96B8D4'},g); el('rect',{x:IB[0],y:r1(y0+h-2),width:IB[2],height:r1(IB[1]+IB[3]-y0-h+4),fill:'#8B6840'},g); }
    var im=el('image',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(h),preserveAspectRatio:'none'},g); href(im,'img/infografiche/plastico/costantinopoli/'+src); return {g:g,x:x0,y:y0,w:w,h:h}; }
  /* un cartellino sul disegno, in coordinate della tavola (u,v da 0 a 1); fuori dallo schermo non si disegna; con guida (gu,gv) verso il punto */
  function etichetta(p,u,v,t0,gu,gv,tb){ var t=((porta||basso)&&tb)?tb:t0, X=p.x+u*p.w, Y=p.y+v*p.h, fs=basso?10:porta?11:12.5; if(X<IB[0]+4||Y<IB[1]+4||X>IB[0]+IB[2]-30||Y>IB[1]+IB[3]-20) return;
    var g=el('g',{'class':'ig-ks-et'},p.g), tt=tx(g,X+9,Y+fs+4,'ig-ks-ett',t,'start'); tt.style.fontSize=fs+'px'; var lw=largo(tt)+18; if(X+lw>IB[0]+IB[2]-4){ X=IB[0]+IB[2]-4-lw; tt.setAttribute('x',r1(X+9)); }
    if(gu!=null){ var GX=p.x+gu*p.w, GY=p.y+gv*p.h; if(GX>IB[0]&&GX<IB[0]+IB[2]) { el('line',{x1:r1(Math.max(X+10,Math.min(GX,X+lw-10))),y1:r1(Y+fs+9),x2:r1(GX),y2:r1(GY),'class':'ig-ks-guida'},g); el('circle',{cx:r1(GX),cy:r1(GY),r:3.2,'class':'ig-ks-punto'},g); } }
    var rc=el('rect',{x:r1(X),y:r1(Y),width:r1(lw),height:fs+10,rx:(fs+10)/2,'class':'ig-ks-ec'},g); g.insertBefore(rc,tt); }
  /* ---- le due Rome: due vedute affiancate (in colonna sul telefono) ---- */
  function dueRome(){ var g=el('g',{'class':'ig-f'},gI), pw=vert?IB[2]-16:(IB[2]-24)/2, ph=vert?(IB[3]-24)/2:IB[3]-16, i2;
    [['img/roma-800-carta.webp','Roma, 800 circa',.5,.5,true],['img/infografiche/plastico/costantinopoli/f750.webp','Costantinopoli, 750 circa',.6,.45,false]].forEach(function(p,n){
      var x=vert?IB[0]+8:IB[0]+8+n*(pw+8), y=vert?IB[1]+8+n*(ph+8):IB[1]+8, id='ig-ks-d'+n, c=el('clipPath',{id:id},defs); el('rect',{x:r1(x),y:r1(y),width:r1(pw),height:r1(ph),rx:6},c);
      var gg=el('g',{'clip-path':'url(#'+id+')'},g); el('rect',{x:r1(x),y:r1(y),width:r1(pw),height:r1(ph),fill:p[4]?'#E6DCC0':'url(#ig-ks-cielo)'},gg);
      var iw=p[4]?1760:1500, ih=p[4]?1600:1000, k3=Math.max(pw/iw,ph/ih), w=iw*k3, h2=ih*k3, x0=clamp(x+pw/2-p[2]*w,x+pw-w,x), y0=clamp(y+ph/2-p[3]*h2,y+ph-h2,y), im=el('image',{x:r1(x0),y:r1(y0),width:r1(w),height:r1(h2),preserveAspectRatio:'none'},gg); href(im,p[0]);
      var fs=basso?10.5:13, cy=y+ph-fs-24, t=tx(g,x+14,cy+fs+7,'ig-ks-ett',p[1],'start'); t.style.fontSize=fs+'px'; var lw=largo(t)+20; g.insertBefore(el('rect',{x:r1(x+6),y:r1(cy),width:r1(lw),height:fs+14,rx:(fs+14)/2,'class':'ig-ks-ec'},g),t); });
    return {g:g}; }
  /* ---- il filo sottile: gli abitanti di Roma e di Costantinopoli, sempre come fasce ---- */
  var sx=TB[0]+(basso?8:8), sw=TB[2]-16, sy=basso?TB[1]+84:TB[1]+6, gF=el('g',{'class':'ig-f vis'},gC), cw=basso?sw-16:(sw-30)/2, fs2=basso?10.5:porta?11.5:13.5, due2=basso||porta, bh=basso||porta?8:9, sh2=sh-(basso?4:10), LO=Math.log(10000), LH=Math.log(1500000), bars=[];
  el('rect',{x:r1(sx),y:r1(sy),width:r1(sw),height:sh2,rx:8,'class':'ig-cx-tcard'},gF);
  function fr(n){ return clamp((Math.log(n)-LO)/(LH-LO),0,1); }
  [['Roma','ig-ks-roma'],['Costantinopoli','ig-ks-cost']].forEach(function(c,n){ var x0=basso?sx+8:sx+10+n*(cw+10), dy=basso?n*45:0, tn=tx(gF,x0,sy+dy+fs2+7,n?'ig-ks-filc':'ig-ks-fil',c[0],'start'), tv=due2?tx(gF,x0,sy+dy+fs2*2+10,'ig-ks-fil ig-ks-val','','start'):tx(gF,x0+cw,sy+fs2+7,'ig-ks-fil ig-ks-val','','end'), yb=basso?sy+dy+36:sy+sh2-bh-6;
    tn.style.fontSize=tv.style.fontSize=fs2+'px'; el('rect',{x:r1(x0),y:r1(yb),width:r1(cw),height:bh,rx:bh/2,'class':'ig-ks-pista'},gF); var br=el('rect',{x:r1(x0),y:r1(yb),width:6,height:bh,rx:bh/2,'class':c[1]},gF); bars.push({x0:x0,cw:cw,br:br,tv:tv}); });
  function tondo(n){ var p=n>=100000?10000:5000; return Math.round(n/p)*p; }      // stime: niente cifre finte, si arrotonda a cinque o diecimila
  function fmt(n){ return String(tondo(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); }
  function banda(T,a){ var i, l; if(a<T[0][0]) return null; for(i=0;i<T.length-1;i++) if(a<=T[i+1][0]){ var f=(a-T[i][0])/(T[i+1][0]-T[i][0]); return [T[i][1]+(T[i+1][1]-T[i][1])*f, T[i][2]+(T[i+1][2]-T[i][2])*f]; } return [T[T.length-1][1],T[T.length-1][2]]; }
  function costVal(a){ if(a<413) return null; if(a<=500) return [300000,400000]; if(a<=600) return [400000,600000]; if(a<700) return null; return [30000,40000]; }
  function barre(a){ [banda(KS_ROMA,a),costVal(a)].forEach(function(v,n){ var B=bars[n]; if(!v){ B.br.setAttribute('width',0); B.tv.textContent='nessuna stima'; return; } var f0=fr(v[0]), f1=fr(v[1]), x=B.x0+f0*B.cw, w=Math.max(8,(f1-f0)*B.cw); B.br.setAttribute('x',r1(x)); B.br.setAttribute('width',r1(w)); B.tv.textContent=due2?tondo(v[0])/1000+'-'+tondo(v[1])/1000+' mila':'circa '+fmt(v[0])+' - '+fmt(v[1]); }); }
  /* ---- titolo ---- */
  var tx0=basso?TB[0]+8:12, ty0=basso?10:12, tw=basso?TB[2]-16:porta?W-24:Math.min(W*.5,420), tfs=basso?18:porta?17.5:clamp(IB[2]*.02,19,25);
  var gTit=el('g',{'class':'ig-f vis'},gC), tcard=el('rect',{x:tx0,y:ty0,width:r1(tw),height:10,rx:8,'class':'ig-cx-tcard'},gTit), tA=tx(gTit,tx0+14,ty0+(basso?17:20),'ig-m-testata','','start'), tTi=el('text',{x:tx0+14,y:0,'class':'ig-cx-titolo'},gTit);
  tTi.style.fontSize=tfs+'px'; tA.style.fontSize=(basso?10.5:12)+'px';
  /* ---- le tavole, create alla prima visita ---- */
  var piani=Q.map(function(){ return null; });
  function tavole(j){ if(piani[j]) return piani[j]; var q=Q[j]; piani[j]=q[5].map(function(p,n){
      var pp; if(p[0]==='due') pp=dueRome(); else { var vv=vert&&KS_VERT[p[0]]; pp=piastra(gI,p[0]+(vv?'_v':'')+'.webp',p[1],p[2],q[6],vv?vv[0]:1500,vv?vv[1]:(q[6]==='contiene'?760:1000)); (p[4]||(n===q[5].length-1&&q[8])||[]).forEach(function(e){ etichetta(pp,e[0],e[1],e[2],e[3],e[4],e[5]); }); }
      pp.g.setAttribute('data-q',p[0]); return {a:pp,da:p[3]||0}; }); return piani[j]; }
  /* ---- il testo di ogni quadro ---- */
  var gq=[];
  Q.forEach(function(q,j){
    var g=el('g',{'class':'ig-f'},gT), x=TB[0]+(basso?12:porta?14:22), w=basso?TB[2]-24:porta?W-28:W-2*x, y=TB[1]+(basso?84+sh+30:sh+(porta?34:40)), t;
    var lab=tx(g,x,y-(basso?16:porta?20:24),'ig-m-testata','LIMITI E DIVERGENZE','start'); lab.style.fontSize=(basso?9.5:porta?10.5:12)+'px';
    t=el('text',{x:r1(x),y:r1(y),'class':'ig-cx-corpo'},g); t.style.fontSize=fz+'px'; t.style.fontStyle='italic'; avvolgi(t,q[3],w,fz*1.3); gq.push(g); });
  var tempo=1300; S.battute=[]; Q.forEach(function(q){ S.battute.push({anno:q[0],testo:q[2],t:tempo}); tempo+=1000*q[4]; });
  S.dura=tempo;
  var lato=S.fuori('ig-cl-postilla'); if(!TEL&&W>600) lato.parentNode.insertBefore(lato,lato.parentNode.querySelector('.ig-comandi')); lato.hidden=true;
  var indice=-1;
  function scrivi(j){ var q=Q[j]; tA.textContent=q[0].toUpperCase(); while(tTi.firstChild) tTi.removeChild(tTi.firstChild); tTi.setAttribute('x',r1(tx0+14)); tTi.setAttribute('y',r1(ty0+(basso?34:porta?40:44)));
    var n=avvolgi(tTi,q[1],tw-28,tfs*1.15); tcard.setAttribute('width',r1(Math.min(tw,Math.max(largo(tTi),largo(tA))+30))); tcard.setAttribute('height',r1((basso?34:porta?40:44)+(n-1)*tfs*1.15+(basso?8:12)));
    barre(q[7]); }
  S.passo=function(t){
    var j=0; while(j+1<Q.length&&t>=S.battute[j+1].t) j++;
    var q=Q[j], dt=t-S.battute[j].t, fq=clamp(dt/(q[4]*1000),0,1);
    if(j!==indice){ indice=j; scrivi(j); gq.forEach(function(g,m){ cls(g,'vis',m===j); }); tavole(j); if(Q[j+1]) tavole(j+1);
      Object.keys(piani).forEach(function(m){ if(piani[m]) piani[m].forEach(function(p){ cls(p.a.g,'vis',+m===j&&fq>=p.da); }); }); }
    var pq=piani[j]; if(pq) pq.forEach(function(p,n){ var on=fq>=p.da&&!(pq[n+1]&&fq>=pq[n+1].da); cls(p.a.g,'vis',on); });
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,j){ if(!voci[j]) return; var nq=h('strong','ig-cl-voce',q[1]); voci[j].insertBefore(nq,voci[j].querySelector('b').nextSibling); h('span','ig-cl-riserva',' '+q[3],voci[j]); });
    return document.createDocumentFragment();
  };
}

INFO.poitiers={d:POITIERS, disegna:disegnaPoitiers, tappe:function(t){ return t.anno===711&&!t.intermezzo; }};
INFO.partiti={d:PARTITI, disegna:disegnaPartiti, tappe:function(t){ return t.anno===590 || t.anno===852&&t.intermezzo || !t.intermezzo&&(t.anno===410||t.anno===455||t.anno===537||t.anno===546); }};      // 16 dicembre 2026: nell'intermezzo «La città», accanto a «Roma si svuota» (il suo invito viene dopo, perché INFO.roma è scritta prima)
INFO.mura={d:CINTA,disegna:disegnaMura,tappe:function(t){return !t.intermezzo&&[271,537,546,846,852].indexOf(t.anno)>=0;},      // TAPPE 271, 537, 546, 846, 852
  da:function(t){return t&&!t.intermezzo?({271:'271',537:'536–537',546:'546',846:'846',852:'848–852'})[t.anno]||null:null;}};      // TAPPE 271, 537, 546, 846, 852
INFO.sanpietro={d:LUOGO,disegna:disegnaLuogo,tappe:function(t){return !t.intermezzo&&[235,330,630,800,846,852].indexOf(t.anno)>=0;},      // TAPPE 235, 330, 630, 800, 846, 852
  da:function(t){return t&&!t.intermezzo?({330:'IV secolo',630:'625–638',800:'25 dicembre 800',846:'Agosto 846',852:'848–852'})[t.anno]||null:null;}};      // dal 235 parte dall'inizio
INFO.goti={d:GOTI,disegna:disegnaGoti,tappe:function(t){return !t.intermezzo&&[378,418,493,526,552].indexOf(t.anno)>=0;},      // TAPPE 378, 418, 493, 526, 552
  da:function(t){return t&&!t.intermezzo?({418:'418 o 419',493:'493',526:'526',552:'552'})[t.anno]||null:null;}};      // TAPPE 418, 493, 526, 552
INFO.colosseo={d:COLOSSEO,disegna:disegnaColosseo,tappe:function(t){return !t.intermezzo&&[235,357,493].indexOf(t.anno)>=0;}};      // TAPPE 235, 357 e 493; parte sempre dall'inizio
INFO.costantinopoli={d:COSTANTINOPOLI,disegna:disegnaCostantinopoli,tappe:function(t){return !t.intermezzo&&[330,542,630].indexOf(t.anno)>=0;}};      // TAPPE 330, 542, 630; parte sempre dall'inizio
INFO.abitare={d:ABITARE,disegna:disegnaAbitare,tappe:function(t){return !t.intermezzo&&t.anno===235;}};      // TAPPE 235
INFO.artu={d:ARTU,disegna:disegnaArtu,tappe:function(t){return !t.intermezzo&&[410,597].indexOf(t.anno)>=0;}};      // TAPPE 410 e 597; parte sempre dall'inizio
var ORDINE=['sanpietro','colosseo','abitare','cielo','valeriano','mura','moneta','milvio','cristianesimo','costantinopoli','adrianopoli','goti','curia','navi','barbari','sacco','artu','cartagine','catalaunici','sacchi','capobon','governo','terre','acquedotti','partiti','pantheon','poitiers','roma'];      /* «San Pietro, storia di un luogo» (sanpietro) dal 21 dicembre 2026, al posto della sua prima tappa, il 235: 22 in tutto */      /* «Le mura di Roma» (mura) dal 21 dicembre 2026, al posto della sua prima tappa, il 271: 21 in tutto */      /* «Dove finirono i Romani» (partiti) dal 16 dicembre 2026, al posto della sua prima tappa, il 590: 20 in tutto */      // in ordine di storia, secondo la PRIMA tappa in cui il bottone compare (251, 260, 284, 312, 330, 378, 384, 395, 406, 410, 451, 455, 468, 476, 476 «L'esercito», 537, 609, 711; «Roma si svuota» resta in fondo, come chiesto); rimesse in fila il 29 novembre 2026 (l'utente: «perchè quella sulla malattia che è la prima che si trova è la n. 15?»: era in fila dal 542 ma si apre già dal 251; anche Curia, Adrianopoli, Barbari e «L'esercito» stavano al posto di una tappa più tarda); riordinate il 23 novembre 2026 su richiesta dell'utente, con le tre nuove (ponte Milvio, Pantheon, Curia) aggiunte lo stesso giorno; «L'altare della Vittoria» è entrata nella Curia il 26 novembre 2026: 19 in tutto
var ICO={ play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  pausa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z" fill="currentColor"/></svg>',
  prima:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6v12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M18 6.5v11l-8.5-5.5z" fill="currentColor"/></svg>',
  dopo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 6v12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 6.5v11l8.5-5.5z" fill="currentColor"/></svg>',
  rivedi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12a6.5 6.5 0 1 0 2-4.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6.6 3.6v4.6h4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chiudi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' };
ICO.indietro='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 6.5v11L8 12z" fill="currentColor"/></svg>';
ICO.avanti='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 6.5v11L16 12z" fill="currentColor"/></svg>';      /* un passo indietro o avanti; Inizio e Fine hanno la sbarra */
/* le icone degli inviti: una per infografica */
var GLIFI={ cartagine:'<path d="M6 10h13m-3.5-3.2L19 10l-3.5 3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M22 18H9m3.5-3.2L9 18l3.5 3.2" fill="none" stroke="currentColor" stroke-width="1.8"/>', costantinopoli:'<path d="M6 20.5h16M7.5 20.5V12h13v8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12a5.5 5.5 0 0 1 11 0z"/><path d="M14 3.2v3.2M12.6 4.8h2.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M10.5 20.5v-4.2a3.5 3.5 0 0 1 7 0v4.2" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  valeriano:'<path d="M7 12l2.2-5 2.6 3 2.2-4 2.2 4 2.6-3 2.2 5z"/><rect x="7" y="13" width="14" height="2.2" rx=".6"/><path d="M9 18.5h10" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/><circle cx="8" cy="18.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="20" cy="18.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  roma:'<circle cx="9" cy="10" r="2.2"/><circle cx="15" cy="8" r="2.2"/><circle cx="20" cy="13" r="2.2"/><circle cx="12" cy="16" r="2.2"/><circle cx="18" cy="19" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="20" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  terre:'<rect x="4" y="5" width="11" height="10" rx="1"/><rect x="16.5" y="5" width="7.5" height="5" rx="1" opacity=".55"/><rect x="16.5" y="11.5" width="7.5" height="3.5" rx="1"/><rect x="4" y="16.5" width="7" height="6.5" rx="1" opacity=".55"/><rect x="12.5" y="16.5" width="11.5" height="6.5" rx="1" opacity=".3"/>',
  moneta:'<circle cx="14" cy="14" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="14" cy="14" r="6.6" opacity=".55"/>',
  sacco:'<path d="M14 4c1 4 6 6 6 11.5a6 6 0 0 1-12 0c0-3 1.6-4.6 3-6 .3 2 1.2 3 2.2 3.2C12.6 10 13 7 14 4z"/>',
  navi:'<path d="M5 19q2 4 9 4t9-4z"/><path d="M13.5 5v13" stroke="currentColor" stroke-width="1.4"/><path d="M8 7h11q1 5 0 9H8q-1-4 0-9z" opacity=".8"/>',
  milvio:'<path d="M3 13.5h22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5.5 13.5v-2.2a3.8 3.8 0 0 1 7.6 0v2.2M14.9 13.5v-2.2a3.8 3.8 0 0 1 7.6 0v2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 18.5q2.5-1.6 5 0t5 0 5 0 5 0M6 22.5q2.5-1.6 5 0t5 0 5 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><path d="M14 2.5v7M11.2 5h5.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  pantheon:'<path d="M5 12.5a9 7 0 0 1 18 0z"/><rect x="4" y="13.5" width="20" height="2" rx=".5"/><path d="M6.5 16.5v6M10 16.5v6M13.5 16.5v6M17 16.5v6M20.5 16.5v6" stroke="currentColor" stroke-width="1.7"/><rect x="3.5" y="23" width="21" height="1.8" rx=".5"/><circle cx="14" cy="5.6" r="1.2" fill="none" stroke="currentColor" stroke-width="1"/>',
  curia:'<path d="M6 10.5L14 4l8 6.5z"/><rect x="6.5" y="11.5" width="15" height="12" rx=".6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.2 14.5v2.5M14 14.5v2.5M18.8 14.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="12" y="18.3" width="4" height="5.2" rx=".4"/><path d="M4.5 24.2h19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  adrianopoli:'<g fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="14" cy="14" r="8.5" stroke-dasharray="3.2 1.6"/></g><path d="M3 21l5.5-3.2v6.4z"/><path d="M14 9.5l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" opacity=".85"/>',
  catalaunici:'<path d="M3 24.5c4-5 8-7 11-7s7 2 11 7z" opacity=".45"/><g transform="translate(14 16.4) scale(.62)"><path d="'+SPADA+'" transform="rotate(-45)"/><path d="'+SPADA+'" transform="rotate(45)"/></g><path d="M14 2l1.3 2.7 2.8.4-2 1.9.5 2.8-2.6-1.4-2.6 1.4.5-2.8-2-1.9 2.8-.4z"/>',      /* le spade incrociate al posto delle due X (24 novembre 2026) */
  capobon:'<path d="M4 18.5h20l-3.2 4.5H7.2z"/><path d="M14 4v13" stroke="currentColor" stroke-width="1.5"/><path d="M14.8 5.5c4 2 5.5 5.5 5.5 9.5h-5.5z" opacity=".8"/><path d="M9.5 7c1 3 3.6 4 3.6 7.6a3.6 3.6 0 0 1-7.2 0c0-2 1-3 1.9-3.9.3 1.2.8 1.9 1.4 2 0-2.4.3-4.2.3-5.7z"/>',
  sacchi:'<rect x="3" y="6" width="6" height="16" rx="1.2"/><rect x="11" y="6" width="6" height="16" rx="1.2" opacity=".75"/><rect x="19" y="6" width="6" height="16" rx="1.2" opacity=".5"/><path d="M6 4.5c.5 1.6 2 2.2 2 4a2 2 0 0 1-4 0c0-1 .5-1.5 1-2 .1.6.4 1 .7 1.1 0-1.1.1-2.1.3-3.1z" fill="#F1D99A"/>',
  barbari:'<path d="M3 7c3 1 4 4 3 7s0 6 3 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"/><path d="M9 10h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M24 10l-5-3.4v6.8z"/><path d="M9 16h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M22 16l-5-3.4v6.8z"/><path d="M9 22h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M25 22l-5-3.4v6.8z"/>',
  acquedotti:'<path d="M2 9h24v3H2z"/><path d="M4 12v11h3v-5a3 3 0 0 1 6 0v5h2v-5a3 3 0 0 1 6 0v5h3V12z" opacity=".8"/><path d="M2 7.2h24" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 2"/>',
  governo:'<path d="M4 8l6-3 8 3 6-3v15l-6 3-8-3-6 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 5v15M18 8v15" stroke="currentColor" stroke-width="1.2" opacity=".6"/>' };
GLIFI.artu='<path d="M14 1.5l1.7 4.2v9.6h-3.4V5.7z"/><path d="M8.5 15.3h11v2.2h-11z"/><path d="M12.9 17.5h2.2V21h-2.2z"/><path d="M4 26q3-7 10-7t10 7z" opacity=".7"/>';      /* la spada nella roccia */
GLIFI.abitare='<path fill="none" stroke="currentColor" stroke-width="1.7" d="M1 10L14 3L27 10M4 9V25H24V9M4 16H24M9 10V13M14 10V13M19 10V13M9 25V20H14V25M19 19V22"/>';
GLIFI.colosseo='<path fill="none" stroke="currentColor" stroke-width="1.7" d="M2 21V10L26 4V21Q14 26 2 21ZM2 14L26 10M2 18L26 16M8 9V22M14 7V23M20 6V22"/>';
GLIFI.goti='<path d="M14 1l6 6-6 6-6-6zM7 8l6 6-6 6-6-6zM21 8l6 6-6 6-6-6zM14 15l6 6-6 6-6-6z"/>';
GLIFI.mura='<path fill="currentColor" fill-rule="evenodd" d="M2 5h4v3h3V5h4v3h3V5h4v3h3V5h3v19h-9v-7a3 3 0 0 0-6 0v7H2Z"/>';
GLIFI.sanpietro='<path d="M14 1.5v5M12 3.4h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 14.5a7 7.5 0 0 1 14 0z"/><rect x="5" y="15.3" width="18" height="2" rx=".5"/><path d="M7.5 18.3v4.6M11.8 18.3v4.6M16.2 18.3v4.6M20.5 18.3v4.6" stroke="currentColor" stroke-width="2"/><rect x="3.5" y="23.6" width="21" height="2" rx=".5"/>';
GLIFI.cristianesimo='<path d="M14 3v22M8.5 9.5h11" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M3 25h22" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="4" y="18" width="5" height="7" rx=".6" opacity=".45"/><rect x="19" y="16" width="5" height="9" rx=".6" opacity=".45"/>';      /* la croce che sale fra due edifici */
GLIFI.cielo='<circle cx="9" cy="8" r="4"/><path d="M3 10.5h12M3 13h12" stroke="currentColor" stroke-width="1.2" opacity=".6"/><path d="M3 19q3-3 6 0t6 0 6 0 6 0M3 24q3-3 6 0t6 0 6 0 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M17 4l3 5-3 2 3 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';      /* il sole velato, il fiume, la crepa */
GLIFI.partiti='<circle cx="5.5" cy="14" r="3.3"/><path d="M9.5 12.3Q14 6.8 19.8 5.7M9.8 14H20.5M9.5 15.7Q14 21.2 19.8 22.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M24.6 5.2l-5.2-2.7.6 5.7zM25.5 14l-5-2.9v5.8zM24.6 22.8l-4.6-3 -.6 5.7z"/>';      /* Roma e tre frecce che partono */
GLIFI.poitiers='<path d="M4.5 5v8M10 5v8M15.5 5v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="4.5" cy="15.5" r="3.4"/><circle cx="10" cy="15.5" r="3.4"/><circle cx="15.5" cy="15.5" r="3.4" opacity=".8"/><path d="M18.5 23.5l4.2-9 4.2 9z" opacity=".6"/><path d="M21.6 23.5l1.1-2.6 1.1 2.6z" fill="#fff" opacity=".7"/><path d="M2 23.8h24" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>';      /* il muro di scudi e una tenda vuota */

/* ---------- la finestra ---------- */
var dlg=null, raf=0, sgancia=null, ctl=null;
function bottone(c,ico,et,p){ var b=h('button',c,null,p); b.type='button'; b.innerHTML=ico; b.setAttribute('aria-label',et); b.title=et; return b; }
function apri(chi,tp){
  var I=INFO[chi]; if(!I) return; chiudi();
  if(!tp&&window.RM_pagina&&RM_pagina.tappa) tp=(D.TAPPE||[])[RM_pagina.tappa()];      // la tappa da cui si apre: alcune infografiche partono da un altro punto (I.da)
  var ritorno=document.activeElement, n=ORDINE.indexOf(chi)+1;
  var scalaFoglio=1;      // il palco si misura a scala piena: con .985 il disegno restava più piccolo e le soglie della base toglievano scritte
  dlg=h('dialog','ig-finestra ig-'+chi+(I.d.notte?' ig-notte':'')+(POCO?' ig-fermo':''),null,document.body); dlg.setAttribute('aria-labelledby','igTitolo');
  if(chi==='cielo'&&!POCO&&I.da(tp)) dlg.classList.add('ig-cielo-tappa');
  if(!/^(mura|sanpietro|goti|colosseo|abitare)$/.test(chi)) dlg.classList.add('ig-ampia');      // il palco grande con il testo a lato, nato per le ultime cinque, vale per tutte (css in fondo a css/infografiche.css; 22 dicembre 2026)
  var corpo=h('div','ig-corpo',null,dlg), testa=h('header','ig-testa',null,corpo), tt=h('div','ig-testa-t',null,testa);
  var sigillo=h('span','ig-sigillo',null,testa);
  sigillo.setAttribute('aria-hidden','true');
  sigillo.innerHTML='<svg viewBox="0 0 28 28" fill="currentColor">'+GLIFI[chi]+'</svg>';
  testa.insertBefore(sigillo,tt);
  h('p','ig-occhiello','Infografica animata · '+n+' di '+ORDINE.length,tt); var ti=h('h2','ig-titolo',I.d.titolo,tt); ti.id='igTitolo';
  var bx=bottone('ig-chiudi',ICO.chiudi,'Chiudi l\'infografica',testa);
  var palco=h('div','ig-palco',null,corpo), svg=el('svg',{'class':'ig-grafico',role:'img','aria-label':I.d.titolo+'. '+I.d.sotto},palco);
  var cop=h('div','ig-copertina gira',null,palco); cop.setAttribute('aria-hidden','true');
  h('span','ig-cop-occh','Infografica '+n+' di '+ORDINE.length,cop); h('span','ig-cop-tit',I.d.titolo,cop); h('span','ig-cop-filo',null,cop); h('span','ig-cop-sotto',I.d.sotto,cop);
  if(I.d.copertina) I.d.copertina(cop);      // una copertina con un suo disegno, se l'infografica ce l'ha
  var lato=h('div','ig-lato',null,corpo), frase=h('p','ig-frase',null,lato); frase.setAttribute('aria-live','polite');
  var fA=h('span','ig-frase-anno','',frase), fT=h('span','ig-frase-testo',I.d.sotto,frase);
  /* i comandi (24 novembre 2026, l'utente: «un modo chiaro per andare alla fine o tornare all'inizio»): riproduci, «Inizio», indietro, avanti, «Fine»; il cursore
     con le tacche dei quadri, che si toccano. «Inizio» fa anche ciò che faceva «Rivedi» */
  var daAvv=h('button','ig-da',null,lato); daAvv.type='button'; daAvv.hidden=true; lato.insertBefore(daAvv,frase);
  var comandi=h('div','ig-comandi',null,lato), bP=bottone('ig-b ig-b-play',ICO.pausa,'Pausa',comandi);
  var bInizio=bottone('ig-b ig-b-testo',ICO.prima+'<span>Inizio</span>','Torna all\'inizio',comandi), bI=bottone('ig-b',ICO.indietro,'Momento precedente',comandi);
  var sc=h('div','ig-scorri',null,comandi), rng=h('input',null,null,sc); rng.type='range'; rng.min=0; rng.max=1000; rng.step=1; rng.value=0; rng.setAttribute('aria-label','Posizione nell\'animazione');
  var tac=h('div','ig-tacche',null,sc);
  var bA=bottone('ig-b',ICO.avanti,'Momento successivo',comandi), bFine=bottone('ig-b ig-b-testo fine','<span>Fine</span>'+ICO.dopo,'Vai alla fine',comandi);
  /* chiuse, si aprono col «+» (23 dicembre 2026, l'utente su San Pietro: «fonti ed avvertenze chiudile con un +»): vale per tutte */
  var fonteD=h('details','ig-fonte',null,lato); h('summary',null,'Fonti e avvertenze',fonteD); var fonte=h('p',null,I.d.fonte,fonteD);
  if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
  if(window.RM) RM.sottoFinestra=true; document.documentElement.classList.add('ig-aperta');      // la città in 3D e la carta, coperte dalla finestra, si fermano (js/base.js, css/infografiche.css)
  var S=null, W=0, H=0, t=0, vivo=!POCO, prima=0, fraseOra=null, quadroOra=null;
  function costruisci(){
    svg.textContent=''; [].slice.call(dlg.querySelectorAll('.ig-strato,.ig-fuori,.ig-sotto')).forEach(function(x){ x.remove(); });
    regoleMinime(); TEL=Math.min(window.innerWidth||1e4,window.innerHeight||1e4)<=500; cls(dlg,'ig-tel',TEL);      // i corpi minimi valgono prima del disegno
    var r=palco.getBoundingClientRect(); W=Math.max(200,Math.round(r.width*scalaFoglio)); H=Math.max(200,Math.round(r.height*scalaFoglio)); svg.setAttribute('viewBox','0 0 '+W+' '+H);
    S={battute:[],dura:1000,passo:function(){},ferma:function(){ if(vivo) ferma(); },strato:function(c,sotto){ var d=h('div','ig-strato '+c); palco.insertBefore(d,sotto?svg:cop); return d; },
      fuori:function(c){ var d=h('div','ig-fuori '+c); lato.insertBefore(d,comandi.nextSibling); return d; }};      // fuori dal palco, nella colonna del testo
    I.disegna(svg,S,W,H); alzaCorpi(svg,TEL); liberaLuoghi(svg); nomiInCima(svg); scansaNomi(svg);
    if(!fonte._alto&&svg.querySelector('.ig-roma-alto')){ fonte._alto=true; fonte.appendChild(document.createTextNode(' Le vedute di Roma dall\'alto vengono dal modello in 3D di questa pagina, negli anni 300, 410, 550 e 800.')); }      // 23 dicembre 2026
    fraseOra=null; tac.textContent=''; S.battute.forEach(function(b,j){ var q=h('button','ig-tacca',null,tac); q.type='button'; q.tabIndex=-1; q.style.left=(b.t/S.dura*100).toFixed(2)+'%'; q.setAttribute('data-et',String(b.anno)); q.setAttribute('aria-label','Vai alla scena '+(j+1)+': '+b.anno);
      q.addEventListener('click',function(){ vaiA(b.t); }); });      // le tacche si toccano: si salta a quel quadro
  }
  function mostra(){
    S.passo(t); var dv=!(daT>0&&t<daT-200); if(daAvv.hidden!==dv) daAvv.hidden=dv; var cv=t>1150; if(cop._v!==cv){ if(!cv){ cop.classList.remove('gira'); void cop.offsetWidth; cop.classList.add('gira'); } cop._v=cv; } cls(cop,'via',cv);
    var b=null; S.battute.forEach(function(x){ if(t>=x.t) b=x; });
    var ch=b?b.anno+'|'+b.testo:'';
    if(ch!==fraseOra||b!==quadroOra){ quadroOra=b;
      var indice=S.battute.indexOf(b);
      [].forEach.call(tac.children,function(q,j){
        cls(q,'passata',j<indice);
        if(j===indice) q.setAttribute('aria-current','step'); else q.removeAttribute('aria-current');
      });
      fraseOra=ch; fA.textContent=b?b.anno:''; fT.textContent=b?b.testo:I.d.sotto; stringiFrase(); frase.classList.remove('entra'); void frase.offsetWidth; frase.classList.add('entra'); }
    var p=S.dura?t/S.dura:0; rng.value=Math.round(p*1000); rng.style.setProperty('--p',(p*100).toFixed(2)+'%'); rng.setAttribute('aria-valuetext',b?b.anno+': '+b.testo:I.d.sotto);
  }
  function stringiFrase(){ lato.classList.remove('ig-prima','ig-stretta'); frase.style.fontSize=''; if(!TEL||!window.matchMedia) return;      // sui telefoni una frase lunga che spinge i comandi fuori dallo schermo scende di corpo, mezzo punto per volta, fino a 14,5 in piedi e 14 coricato (16 dicembre 2026, testi riscritti dall'utente)
    var cor=matchMedia('(max-height:500px) and (min-width:601px)').matches, sc=cor?lato:dlg, f=parseFloat(getComputedStyle(frase).fontSize), mn=cor?14:14.5;
    function sotto(){ return comandi.getBoundingClientRect().bottom-sc.getBoundingClientRect().top+sc.scrollTop>sc.clientHeight+1; }
    while(f>mn&&sotto()){ f=Math.max(mn,f-.5); frase.style.fontSize=f+'px'; }
    if(!cor&&!POCO&&sotto()){ lato.classList.add('ig-stretta'); if(sotto()) lato.classList.add('ig-prima'); } }      // con caratteri ingranditi o poco spazio i comandi precedono il testo, che si legge scorrendo
  function segna(){ var fine=t>=S.dura; bP.innerHTML=vivo?ICO.pausa:fine?ICO.rivedi:ICO.play; var et=vivo?'Pausa':fine?'Rivedi dall\'inizio':'Riprendi'; bP.setAttribute('aria-label',et); bP.title=et; cls(dlg,'in-pausa',!vivo&&!fine); }
  function va(ora){ raf=0; if(!vivo||!dlg) return; var dt=prima?Math.min(64,ora-prima):16; prima=ora; t=Math.min(S.dura,t+dt); mostra(); if(t>=S.dura){ vivo=false; segna(); return; } raf=requestAnimationFrame(va); }
  function parti(){ if(t>=S.dura){ t=0; fraseOra=null; } vivo=true; prima=0; segna(); if(!raf) raf=requestAnimationFrame(va); }
  function ferma(){ vivo=false; segna(); }
  function subito(f){ palco.classList.add('subito'); f(); void palco.offsetWidth; palco.classList.remove('subito'); }
  function salta(d){ var bs=S.battute, i=-1; bs.forEach(function(x,j){ if(t>=x.t-1) i=j; }); var j=d>0?i+1:(i>=0&&t-bs[i].t>1500?i:i-1);
    t=j<0?0:j>=bs.length?S.dura:bs[j].t; if(t>=S.dura){ vivo=false; } mostra(); segna(); if(vivo&&!raf){ prima=0; raf=requestAnimationFrame(va); } }
  bP.addEventListener('click',function(){ if(vivo) ferma(); else parti(); });
  function inizio(){ t=0; fraseOra=null; subito(mostra); parti(); }
  function fineTutto(){ ferma(); t=S.dura; subito(mostra); segna(); }      // l'ultimo quadro, fermo e completo
  function vaiA(tt){ t=clamp(tt,0,S.dura); subito(mostra); if(t>=S.dura) vivo=false; segna(); if(vivo&&!raf){ prima=0; raf=requestAnimationFrame(va); } }
  var daT=-1;
  bInizio.addEventListener('click',inizio); bFine.addEventListener('click',fineTutto); daAvv.addEventListener('click',function(){ t=daT; fraseOra=null; subito(mostra); parti(); bP.focus(); });
  bI.addEventListener('click',function(){ salta(-1); }); bA.addEventListener('click',function(){ salta(1); });
  rng.addEventListener('input',function(){ t=rng.value/1000*S.dura; subito(mostra); if(t>=S.dura){ vivo=false; } segna(); });
  bx.addEventListener('click',chiudi); dlg.addEventListener('cancel',function(e){ e.preventDefault(); chiudi(); });
  dlg.addEventListener('click',function(e){ if(e.target===dlg) chiudi(); });
  dlg.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft') e.stopPropagation();      // le frecce non devono cambiare anche la tappa della pagina, dietro la finestra
    if(e.target===rng||e.altKey||e.ctrlKey||e.metaKey) return;
    if(e.key==='ArrowRight'){ e.preventDefault(); salta(1); } else if(e.key==='ArrowLeft'){ e.preventDefault(); salta(-1); }
    else if(e.key==='Home'&&!e.target.getAttribute('role')){ e.preventDefault(); inizio(); } else if(e.key==='End'&&!e.target.getAttribute('role')){ e.preventDefault(); fineTutto(); }      // Inizio e Fine da tastiera
    else if((e.key===' '||e.key==='k') && e.target.tagName!=='BUTTON'){ e.preventDefault(); if(vivo) ferma(); else parti(); } });
  var rt=0; function suMisura(){ clearTimeout(rt); rt=setTimeout(function(){ if(!dlg) return; var r=palco.getBoundingClientRect(); if(Math.abs(r.width*scalaFoglio-W)>6||Math.abs(r.height*scalaFoglio-H)>6) subito(function(){ costruisci(); mostra(); stringiFrase(); }); },160); }
  var ro=window.ResizeObserver?new ResizeObserver(suMisura):null; if(ro) ro.observe(palco); else window.addEventListener('resize',suMisura);      // anche quando cambia solo il palco (caratteri, barre del telefono)
  sgancia=function(){ if(ro) ro.disconnect(); else window.removeEventListener('resize',suMisura); clearTimeout(rt); try{ if(ritorno&&ritorno.focus) ritorno.focus(); }catch(e){} };
  ctl={vai:function(f){ ferma(); t=clamp(f,0,1)*S.dura; subito(mostra); segna(); },
    quadri:function(){ return S.battute.map(function(b){ return {f:S.dura?b.t/S.dura:0,anno:String(b.anno)}; }); }};      // per la prova delle scritte (src/prove/infografiche-scritte.js)
  costruisci();
  if(POCO){ t=S.dura; subito(mostra); comandi.hidden=true; var ul=h('ol','ig-elenco',null,lato); lato.insertBefore(ul,fonte);
    S.battute.forEach(function(b){ var li=h('li',null,null,ul); h('b',null,String(b.anno),li); li.appendChild(document.createTextNode(' '+b.testo)); });
    if(S.fermo) lato.insertBefore(S.fermo(lato),fonte); frase.hidden=true; fuoco(bx); }
  else { var da=I.da&&I.da(tp), bd=da&&S.battute.filter(function(x){ return x.anno===da; })[0]; if(bd&&bd.t-300>400){ daT=bd.t-300; daAvv.textContent='Vai al «'+da+'»'; }      // parte sempre dall'inizio (23 dicembre 2026); il bottone porta al punto della tappa da cui si è aperta, finché non lo si è usato o superato
    mostra(); fuoco(bP); raf=requestAnimationFrame(va); }
  /* il fuoco va al primo comando senza far scorrere la finestra: sui telefoni bassi (e sugli Android con le scritte ingrandite) il bottone sta sotto il bordo, e la finestra
     scorreva fino a lui, lasciando la × mezza coperta in alto (25 novembre 2026, segnalato dall'utente) */
  function fuoco(b){ try{ b.focus({preventScroll:true}); }catch(e){ b.focus(); } dlg.scrollTop=0; }
}
function chiudi(){ if(raf) cancelAnimationFrame(raf); raf=0; ctl=null; scattiTok++; if(window.RM) RM.sottoFinestra=false; document.documentElement.classList.remove('ig-aperta'); if(dlg){ var d=dlg; dlg=null; try{ d.close(); }catch(e){} d.remove(); if(sgancia){ var s=sgancia; sgancia=null; s(); } } }

/* il bottone sotto il testo della tappa */
var posto=document.getElementById('tDaLeggere'), box=null;
if(posto){ box=document.createElement('div'); box.className='ig-inviti'; box.hidden=true; posto.parentNode.insertBefore(box,posto); }
var MINI={abitare:1,acquedotti:1,adrianopoli:1,barbari:1,capobon:1,catalaunici:1,cielo:1,colosseo:1,costantinopoli:1,curia:1,goti:1,milvio:1,moneta:1,navi:1,partiti:1,poitiers:1,roma:1,sacchi:1,sacco:1,sanpietro:1,terre:1,valeriano:1,mura:1,governo:1,cristianesimo:1,pantheon:1,artu:1,cartagine:1};
var FR_SU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', FR_GIU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function schedaInfo(k,t,forma){
  var d=INFO[k].d, b=h('button','ig-k ig-k-'+forma+' ig-inv-'+k); b.type='button';
  var m=h('span','ig-k-mini',null,b);
  if(MINI[k]){ var im=h('img',null,null,m); im.src='img/infografiche/mini/'+k+'.webp'; im.alt=''; im.width=640; im.height=420; im.loading='lazy'; im.decoding='async'; }
  else { m.className+=' ig-k-glifo'; m.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true" fill="currentColor">'+(GLIFI[k]||'')+'</svg>'; }
  h('span','ig-k-play',null,m).innerHTML=ICO.play;
  var s=h('span','ig-k-testi',null,b); h('span','ig-k-occh','Infografica animata',s); h('b',null,d.titolo,s); h('span','ig-k-sotto',d.invito||'Guarda in un minuto',s);      // CINTA.invito
  b.addEventListener('click',function(){ apri(k,t); }); return b;
}
function inviti(i,t){
  if(!box) return; box.textContent=''; var ci=Object.keys(INFO).filter(function(k){ return INFO[k].tappe(t); }); box.hidden=!ci.length; if(!ci.length) return;
  if(ci.length===1){ box.appendChild(schedaInfo(ci[0],t,'grande')); return; }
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
if(window.RM_pagina && box){ RM_pagina.quando(inviti); var T0=(D.TAPPE||[])[RM_pagina.tappa()]; if(T0) inviti(RM_pagina.tappa(),T0); }      // anche la tappa aperta all'avvio
/* per le prove: vai(f) ferma l'animazione aperta e la porta alla frazione f (da 0 a 1); ?info=<roma|terre|moneta|sacco|navi|governo|valeriano|milvio|pantheon|curia|adrianopoli|catalaunici|capobon|sacchi|acquedotti|barbari|poitiers|cristianesimo|cielo|partiti|mura|sanpietro>&infop=<0..1> la apre da sola;
   ?info=altare, il nome di prima dell'infografica entrata nella Curia, apre la Curia dal quadro del 357, come dalla tappa del 384 */
window.RM_infografiche={apri:apri, chiudi:chiudi, vai:function(f){ if(ctl) ctl.vai(f); }, elenco:ORDINE.slice(), quadri:function(){ return ctl?ctl.quadri():[]; }};
(function(){ var q=/[?&]info=(\w+)/.exec(location.search), f=/[?&]infop=([\d.]+)/.exec(location.search); if(!q) return; var k=q[1], tp=null; if(k==='altare'){ k='curia'; tp={anno:384}; } if(!INFO[k]) return;
  setTimeout(function(){ apri(k,tp); if(f) setTimeout(function(){ RM_infografiche.vai(+f[1]); },300); },900); })();
})();
