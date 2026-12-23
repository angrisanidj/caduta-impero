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
  fonte:"Tesi di Wickham, Heather e Ward-Perkins come le riassume «Perché cadde l'Occidente?» in questa pagina; intermezzo «L'esercito» (con Procopio, Guerre V 1) e tappe del 406, 409, 418, 439, 468 e 476. L'unico numero è la quota dell'Occidente governata da Roma, misurata sulla carta di questa pagina: le regioni dei federati e quelle contese contano per metà. Il circolo vizioso è rappresentato in modo schematico: di quanto diminuissero, a ogni passaggio, le entrate fiscali, le risorse per le paghe e il numero dei soldati, le fonti non lo dicono e il diagramma non lo quantifica. Tocca un elemento del ciclo per leggerne la spiegazione, una voce della legenda per evidenziare le regioni corrispondenti." };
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
function disegnaTerre(svg,S,W,H){
  var M=window.RM_mappa, G=window.RM_MAPPA; if(!M||!M.territorio||!G) return;
  var TP=(D.TAPPE||[]).filter(function(t){ return t.regioni && !t.intermezzo && t.anno>=395 && t.anno<=476; }); if(!TP.length) return;
  function tappaA(a){ var s=TP[0]; TP.forEach(function(t){ if(t.anno<=a) s=t; }); return s; }
  var P=[{anno:395,stati:TP[0].regioni,v:M.territorio(TP[0].regioni,TP[0].anno)}].concat(GIRI.map(function(g){ var t=tappaA(g.anno); return {anno:g.anno,stati:t.regioni,v:M.territorio(t.regioni,t.anno)}; }));
  var ovest=Object.keys(G.regioni).filter(function(id){ return !G.regioni[id].est && !G.regioni[id].oltre; });
  var colori={}; (M.vociPresenti?M.vociPresenti(P.map(function(p){ return p.stati; }),476):[]).forEach(function(v){ colori[v[2]]=v[0]; });
  var largo=W>=630, fianco=largo || W>=448&&W>H*1.14, stretto=fianco&&!largo, basso=H<339;
  var tav=S.strato('ig-tr-tavola'+(fianco?' affiancata':'')+(largo?' ampia':'')+(stretto?' coricata':'')+(basso?' corta':''));
  var data=h('div','ig-tr-data',null,tav), anno=h('b','',null,data), titolo=h('strong','',null,data);
  var fonte=h('small','',null,data), riga=h('div','ig-tr-riga',null,data);
  var ciclo=h('div','ig-tr-ciclo',null,tav), nodi=[], nessi=[], defs=el('defs',null,svg);
  /* Pittogrammi di schema. La stessa figura, grande uguale in ogni anno, serve anche nella lettura senza moto. */
  var forme=[
    '<path fill="#bac39a" d="M1 22Q20 4 54 15L54 37 32 48 2 38Z"/><path fill="#a16b3f" d="M0 26L26 18 55 27 30 48 0 37Z"/><path stroke="#e9c07d" stroke-width="3" d="M6 38L29 21M14 41L37 24M22 44L45 26M30 46L51 29"/><path stroke="#594d2b" stroke-width="2" d="M13 29V4M18 28V9M8 30V13"/><path fill="#d79b31" d="M13 21Q1 8 13 0Q24 8 13 21M8 27Q1 20 7 11Q12 16 8 27M18 26Q14 15 21 7Q24 19 18 26"/>',
    '<path fill="#574033" d="M6 19L44 14 51 18V42L15 48 5 41Z"/><path fill="#ac7547" d="M16 28L49 23V39L16 45ZM5 20L13 28V44L5 39Z"/><path fill="#d6a64a" d="M6 19L39 14 50 21 15 26Z"/><path stroke="#42342d" stroke-width="2" d="M23 15L38 19 38 42M10 19L24 25V44"/><path fill="#56412f" d="M19 19L34 16 38 18 23 21Z"/><circle fill="#e0a13c" stroke="#794726" stroke-width="2" cx="30" cy="10" r="9"/><circle fill="none" stroke="#ffe7a9" cx="30" cy="10" r="6"/>',
    '<path fill="#bd8353" d="M2 32L14 25 29 27Q37 30 28 33L44 26Q53 21 53 28L35 40 14 44 2 47Z"/><path fill="#f3c791" d="M1 30L15 23 33 26Q37 30 30 31H18L33 33 48 24Q52 22 53 26L34 38 13 41 2 45Z"/><path fill="#7b3330" d="M2 28L11 25 16 45 4 49Z"/>',
    '<path fill="#23363d" d="M14 49L16 28 24 22 24 12 38 12 34 25 42 32 46 49Z"/><path fill="#ba774f" d="M25 14H39L42 20 39 21 38 25 29 25Z"/><path fill="#65737b" d="M19 21Q14 5 27 3Q40 0 42 15H29V23Z"/><path stroke="#e0b664" stroke-width="2" d="M18 16L44 14"/><path fill="#962e2b" stroke="#cda463" stroke-width="2" d="M10 39Q13 24 30 29Q39 34 32 49H12Z"/><circle cx="23" cy="40" r="4" fill="#e2bb74"/><path stroke="#644c3b" stroke-width="2" d="M49 10V49"/><path fill="#445663" d="M45 11L49 1 52 11Z"/>'
  ];
  forme.forEach(function(s,i){ el('g',{id:'ig-tr-fig'+i},defs).innerHTML=s; });
  function figura(p,i){
    var f=el('svg',{viewBox:'0 0 56 52','aria-hidden':'true',focusable:'false'},p);
    el('use',{href:'#ig-tr-fig'+i},f);
    if(i===2){
      el('circle',{'class':'ig-tr-moneta',cx:29,cy:12,r:10,fill:'none',stroke:'#997746','stroke-width':2.2,'stroke-dasharray':'3 2'},f);
      el('use',{'class':'ig-tr-campo',href:'#ig-tr-fig0',transform:'translate(13 0) scale(.52)'},f);
    }
    return f;
  }
  function nodo(p,i){
    var an=ANELLI[i], b=h('button','ig-tr-figura',null,p);
    b.type='button'; b.setAttribute('aria-label',an.n+' · '+an.s); b.setAttribute('aria-pressed','false');
    figura(b,i); h('b','',an.n,b); h('small','',an.s,b);
    nodi[i]=b; b.addEventListener('click',function(){ S.ferma(); scheda(i); });
  }
  function scena(i){
    var s=h('div','ig-tr-scena',null,ciclo);
    nodo(s,i);
    var n=h('div','ig-tr-nesso',null,s), a=ANELLI[i].freccia.split(', ');
    h('span','',a[0]+', ',n); h('strong','',a[1],n);
    var f=h('i','ig-tr-flusso',null,n); h('i','',null,f); nessi[i]=n;
    nodo(s,i+1);
  }
  scena(0);
  nessi[1]=h('div','ig-tr-ponte',null,ciclo);
  h('span','',ANELLI[1].freccia,nessi[1]);
  scena(2);
  nessi[3]=h('div','ig-tr-ritorno',null,ciclo);
  h('strong','',ANELLI[3].freccia,nessi[3]);
  /* Un solo tracciato per le regioni che hanno sempre lo stesso stato. Coordinate e colori restano quelli della carta. */
  var zona=h('div','ig-tr-zona',null,tav), quota=h('div','ig-tr-quota',null,zona);
  var nota=h('div','ig-tr-nota',null,tav);
  var periodo=h('b','',null,quota), numero=h('strong','',null,quota);
  h('span','','governato da Roma, misurato sulla carta',quota);
  var carta=el('svg',{viewBox:'97 43 512 624',role:'img','aria-label':'Occidente'},zona);
  var pt=el('pattern',{id:'ig-trama',width:23,height:23,patternUnits:'userSpaceOnUse',patternTransform:'rotate(40)'},defs);
  el('rect',{width:23,height:23,fill:'#DCD0B8'},pt); el('rect',{width:10,height:23,fill:'#9A2F2A'},pt);
  var aree=[], serie={};
  ovest.forEach(function(id){
    var stati=P.map(function(p){ return p.stati[id]||'perso'; }), chiave=stati.join('|');
    if(!serie[chiave]){ serie[chiave]={stati:stati,forme:[]}; aree.push(serie[chiave]); }
    serie[chiave].forme.push(G.regioni[id].d);
  });
  aree.forEach(function(a){ a.path=el('path',{d:a.forme.join(' ')},carta); });
  var leg=S.fuori('ig-legenda ig-tr-leg'), fuoco=null;
  leg.setAttribute('role','group'); leg.setAttribute('aria-label','Tocca un colore per evidenziare le regioni');
  function accendi(){
    aree.forEach(function(a){ cls(a.path,'spento',fuoco&&fuoco!==a.st); cls(a.path,'acceso',fuoco===a.st); });
    [].forEach.call(leg.children,function(b){ b.setAttribute('aria-pressed',String(b._st===fuoco)); });
  }
  function aggiornaCarta(j){
    var p=P[j], qui={};
    scrivi(periodo,'OCCIDENTE · '+p.anno); scrivi(numero,Math.round(p.v)+'%');
    aree.forEach(function(a){
      var s=a.stati[j]; qui[s]=true;
      if(s===a.st) return;
      a.st=s; var regno=s.indexOf('regno:')===0;
      a.path.setAttribute('class','ig-tes vis '+(regno?'regno':s));
      a.path.style.color=regno&&colori[s]?colori[s]:'';
    });
    if(!qui[fuoco]) fuoco=null;
    leg.textContent='';
    M.vociPresenti([p.stati],p.anno).forEach(function(v){
      if(!qui[v[2]]) return;
      var b=h('button','ig-chip ig-chip-b',null,leg); b.type='button'; b._st=v[2];
      h('i',null,null,b).style.background=v[0]; h('span',null,v[1],b);
      b.addEventListener('click',function(){ S.ferma(); fuoco=fuoco===v[2]?null:v[2]; accendi(); });
    });
    accendi();
  }
  /* La spiegazione si apre al posto del circuito, senza spingere in basso i comandi. */
  var sch=h('div','ig-tr-scheda',null,tav), scelto=-1;
  sch.hidden=true; sch.setAttribute('aria-live','polite');
  function chiudiScheda(){
    if(scelto<0) return;
    nodi[scelto].setAttribute('aria-pressed','false'); tav.classList.remove('spiega'); sch.hidden=true; scelto=-1;
  }
  function scheda(i){
    chiudiScheda(); scelto=i; var a=ANELLI[i];
    nodi[i].setAttribute('aria-pressed','true'); sch.textContent=''; sch.hidden=false; tav.classList.add('spiega');
    var fine=h('button','ig-tr-fine','×',sch); fine.type='button'; fine.setAttribute('aria-label','Chiudi');
    figura(sch,i); h('b','',a.n.charAt(0)+a.n.slice(1).toLowerCase()+' · '+a.s,sch);
    h('p','',a.sp,sch); h('span','ig-tr-scheda-f',a.f,sch);
    fine.addEventListener('click',function(){ chiudiScheda(); nodi[i].focus({preventScroll:true}); });
    fine.focus({preventScroll:true});
  }
  var T0=1400, TR=6700, DR=5400, TF=TR+GIRI.length*DR, visto=-2, passo=-1;
  var cicloFonte='il ciclo, secondo Wickham, Heather e Ward-Perkins';
  /* La catena è la tesi. I singoli casi restano distinti, compreso lo scambio discusso del 418. */
  var temi=['inizio','perdita','dubbio','perdita','flotta','scambio','tesi'];
  S.passo=function(t){
    var q=t<TR?0:Math.min(6,1+Math.floor((t-TR)/DR)), j=Math.min(q,5);
    var k=Math.min(3,Math.max(0,Math.floor((t-(q?TR+(q-1)*DR:T0))/1200)));
    if(scelto>=0) chiudiScheda();
    if(q===visto&&passo===k) return;
    if(q!==visto){
      var g=GIRI[q-1];
      tav.setAttribute('data-tema',temi[q]);
      scrivi(anno,String(P[j].anno)); scrivi(titolo,g?g.tit:q?'Una tesi':TERRE.fasi[0][0]);
      scrivi(riga,g?g.riga:q?'non tutti la leggono così':cicloFonte);
      scrivi(fonte,g?g.f:q?"«Perché cadde l'Occidente?»":'');
      scrivi(nota,q===6?cicloFonte:'Schema: le figure non indicano quantità');
      aggiornaCarta(j); visto=q;
    }
    passo=k;
    nodi.forEach(function(n,i){ cls(n,'attiva',q!==6&&i===k); });
    nessi.forEach(function(n,i){ cls(n,'in-luce',q!==6&&i===k); });
  };
  S.dura=TF+5200;
  S.battute=TERRE.fasi.map(function(f,i){ return {t:i===0?T0:TR+(i-1)*DR,anno:f[0],testo:f[1]}; });
  if(POCO) S.fermo=function(lato){
    var elenco=lato.querySelectorAll('.ig-elenco>li');
    [].forEach.call(elenco,function(li,i){
      var g=GIRI[i-1], ill=h('div','ig-tr-ferma');
      li.insertBefore(ill,li.firstChild);
      var simboli=i===2?[0,1]:i===5?[0,3]:g?[g.nodo]:[0,1,2,3];
      simboli.forEach(function(n,j){ if(j) h('span','',i===2?'?':'→',ill); figura(ill,n); });
      if(g){ h('strong','',g.tit,ill); h('span','',g.riga,ill); h('small','',g.f,ill); }
    });
    return h('div','ig-tr-nota','Schema: le figure non indicano quantità');
  };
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
  fonte:"Percentuali indicative: le analisi della superficie delle monete sovrastimano l'argento (Butcher e Ponting). Dati di Walker (in Katsari 2002), RIC online, Burnett ed Estiot; l'editto dei prezzi del 301 nell'edizione di Kropff (2016). Tra il 309 e il 312 compare il solido d'oro, stabile per secoli. Le monete sono disegni realizzati a partire da fotografie di monete autentiche e dalle relative schede: il denario di Massimino (Roma, 236), gli antoniniani di Gallieno (Roma, 260-262), di Claudio II (Roma, 268) e di Aureliano (Ticino, ottobre 274), il nummo di Diocleziano (Aquileia, 303: non è stato trovato un esemplare del 294 o del 301 corredato di scheda) e il solido di Costantino (Treviri, 310-313). Le iscrizioni lungo il bordo riproducono quelle originali, lettera per lettera. I numeri di catalogo (RIC IV 7a, V 150, V 13, V 151, VI 37a) sono quelli delle schede di vendita (CNG); il solido è all'American Numismatic Society (1944.100.6007). Il colore rappresenta la composizione metallica, non necessariamente l'aspetto originario: la moneta del 274, appena coniata, era coperta da un velo d'argento (ric.mom.fr), e così è disegnata." };
var METALLI={ argento:[[247,248,250],[201,205,211],[125,131,140]], rame:[[242,180,138],[184,105,58],[94,46,20]], oro:[[255,241,184],[217,169,58],[122,86,23]] };
/* Le monete vere da cui vengono i disegni (fascicolo infografiche-disegni.md, sezione 1; fotografie guardate in src/prove/ricinfo/dl/m235 … sol). leg: [scritta, da gradi, a gradi]
   in senso orario dal basso a sinistra (0 = destra, 90 = in basso), come sulle monete guardate; d: diametro in millimetri dalla scheda; rl, rw: raggi della corona */
var CONI={ den:{leg:[['IMP MAXIMINVS PIVS AVG',138,402]],cor:'alloro',barba:1,veste:'misto',k:.8},      // denario di Massimino I, Roma, 236, 20 mm (CNG, RIC IV 7a): laureato, drappeggiato e corazzato
  gal:{leg:[['GALLIENVS AVG',150,390]],ls:1.15,cor:'raggi',rl:11,rw:6,barba:.7,veste:'corazza',k:.84},      // antoniniano di Gallieno, Roma, 260-262 (CNG, RIC V 150 var.): raggi corti e larghi, corazzato
  cla:{leg:[['IMP C CLAVDIVS AVG',138,402]],cor:'raggi',rl:21,rw:3.6,barba:1,veste:'drappo',k:.84,storta:1},      // antoniniano di Claudio II, Roma, 268, 21 mm (CNG, RIC V 13): raggi lunghi, tondello storto e crepato, conio fuori centro
  aur:{leg:[['IMP C AVRELIANVS AVG',138,402]],cor:'raggi',rl:15,rw:4.6,barba:.35,veste:'corazza',k:.88},      // antoniniano riformato di Aureliano, Ticino, ottobre 274, 22 mm (CNG, RIC V 151): corazza a lamine
  num:{leg:[['IMP DIOCLETIANVS P F AVG',128,412]],cor:'alloro',barba:1,testa:1,k:1.08},      // nummo di Diocleziano, Aquileia, 303, 27 mm (CNG, RIC VI 37a): solo la testa, laureata, grande
  sol:{leg:[['CONSTAN',138,232],['TINVS P F AVG',302,402]],cor:'alloro',barba:0,veste:'drappo',k:1} };      // solido di Costantino, Treviri, 310-313 (ANS 1944.100.6007): laureato, senza barba, mantello con la fibula
/* le lettere delle legende a tratti, come sulle monete (alte 12, larghezza in testa; solo M, L, C, Z, perché giraD le possa girare punto per punto) */
var LETTERE={I:[0,'M0 0L0 -12'],M:[9.5,'M0 0L1 -12L4.8 -3L8.5 -12L9.5 0'],P:[6.5,'M0 0L0 -12L3.5 -12C7.5 -12 7.5 -5.5 3.5 -5.5L0 -5.5'],A:[8,'M0 0L4 -12L8 0M1.6 -4.5L6.4 -4.5'],
  X:[8,'M0 -12L8 0M8 -12L0 0'],N:[8,'M0 0L0 -12L8 0L8 -12'],V:[8,'M0 -12L4 0L8 -12'],S:[7,'M6.5 -10.5C5.5 -12.5 .5 -12.5 .5 -9C.5 -5.5 6.5 -6.5 6.5 -3C6.5 .5 1 .5 0 -1.5'],
  G:[8,'M7.5 -10.5C5.5 -12.8 0 -12.5 0 -6C0 .3 5.8 .6 7.5 -2L7.5 -5.5L4.5 -5.5'],L:[6.5,'M0 -12L0 0L6.5 0'],E:[6.5,'M6.5 -12L0 -12L0 0L6.5 0M0 -6L5 -6'],
  C:[7.5,'M7.5 -10.5C5.5 -12.8 0 -12.5 0 -6C0 .3 5.5 .8 7.5 -1.5'],D:[8,'M0 0L0 -12L3 -12C9.5 -12 9.5 0 3 0Z'],O:[8.5,'M4.3 -12C-1.2 -12 -1.2 0 4.3 0C9.7 0 9.7 -12 4.3 -12Z'],
  T:[8,'M0 -12L8 -12M4 -12L4 0'],F:[6.5,'M6.5 -12L0 -12L0 0M0 -6L5 -6'],R:[7,'M0 0L0 -12L3.5 -12C7.5 -12 7.5 -5.5 3.5 -5.5L1 -5.5L7 0'],' ':[4,'']};
/* sposta e gira un tracciato fatto solo di M, L, C, Z: il punto (x+dx, y) va in (ox + k((x+dx)c - y s), oy + k((x+dx)s + y c)) */
function giraD(d,ox,oy,c,s,k,dx){ var q=d.match(/[MLCZ]|-?\d*\.?\d+/g)||[], o='', i, x, y; k=k||1; dx=dx||0;
  for(i=0;i<q.length;i++){ if(/[MLCZ]/.test(q[i])){ o+=q[i]; continue; } x=+q[i]+dx; y=+q[++i]; o+=r1(ox+k*(x*c-y*s))+' '+r1(oy+k*(x*s+y*c))+' '; }
  return o; }
function bez(P,t){ var u=1-t; return [0,1].map(function(j){ return u*u*u*P[0][j]+3*u*u*t*P[1][j]+3*u*t*t*P[2][j]+t*t*t*P[3][j]; }); }
/* la moneta in un cerchio di raggio 100: tondello, perline, legenda, testa di profilo con la corona, busto. Rifatta il 7 dicembre 2026, notte, sulle monete guardate (CONI):
   le forme sono un disegno nostro tratto da quelle fotografie, le scritte sono le loro */
function moneta(p,id,k){
  var c=CONI[k], g=el('g',{'class':'ig-moneta',transform:'scale('+c.k+')'},p), R=caso(c.k*1000+k.length), i, sb=c.storta?1.6:k==='gal'?.5:0, alloro=c.cor==='alloro';
  var bordo=''; for(i=0;i<=144;i++){ var a0=i/144*Math.PI*2, rr=100+sb*(1.1*Math.sin(3*a0+1)+.7*Math.sin(5*a0+2)+.35*Math.sin(9*a0))-(c.storta?9*Math.exp(-Math.pow((a0-3.93)/.045,2)):0); bordo+=(i?'L':'M')+r1(Math.cos(a0)*rr)+' '+r1(Math.sin(a0)*rr); }
  bordo+='Z'; el('path',{d:bordo,transform:'translate(0,6)',fill:'url(#'+id+'-o)'},g); el('path',{d:bordo,fill:'url(#'+id+')'},g);      // lo spessore e la faccia
  el('path',{d:bordo,transform:'scale(.985)',fill:'none',stroke:'rgba(255,255,255,.35)','stroke-width':1.5},g);
  var f=g; if(c.storta){ el('path',{d:'M-66 -69L-60 -62L-61.5 -56',fill:'none',stroke:'rgba(0,0,0,.5)','stroke-width':1.8},g);      // la crepa del bordo in alto a sinistra
    var cp=el('clipPath',{id:id+'-tg'},g); el('path',{d:bordo},cp); f=el('g',{transform:'translate(7,-2)'},el('g',{'clip-path':'url(#'+id+'-tg)'},g)); }      // il conio uscito dal tondello verso destra, la scritta tagliata
  function rilievo(d,w,dove){ el('path',{d:d,transform:'translate(.8,.9)',fill:'none',stroke:'rgba(0,0,0,.34)','stroke-width':w+.6,'stroke-linecap':'round','stroke-linejoin':'round'},dove||f);
    el('path',{d:d,fill:'none',stroke:'rgba(255,255,255,.5)','stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},dove||f); }
  var pe=''; for(i=0;i<76;i++){ var a=i/76*Math.PI*2; pe+='M'+r1(Math.cos(a)*92.5)+' '+r1(Math.sin(a)*92.5)+'l.01 0'; } rilievo(pe,3.4);      // le perline
  var ls=c.ls||1, rb=88.5-12*ls, lg='';      // la legenda: lettere in piedi verso il bordo
  c.leg.forEach(function(sg){ var ch=sg[0].split(''), tot=0; ch.forEach(function(q){ tot+=LETTERE[q][0]*ls; });
    var L=rb*(sg[2]-sg[1])*Math.PI/180, gap=Math.min(7*ls,(L-tot)/(ch.length-1)), pos=(L-tot-gap*(ch.length-1))/2;
    ch.forEach(function(q){ var w=LETTERE[q][0]*ls, th=sg[1]*Math.PI/180+(pos+w/2)/rb, ca=Math.cos(th), sa=Math.sin(th); if(q!==' ') lg+=giraD(LETTERE[q][1],rb*ca,rb*sa,-sa,ca,ls,-LETTERE[q][0]/2); pos+=w+gap; }); });
  rilievo(lg,1.5);
  var h=el('g',{transform:c.testa?'translate(-4,7) scale(1.24)':'translate(-3,1) scale(1.14)'},f);      // la testa riempie il campo, come sulle monete guardate; il nummo ancora di più
  var BC=alloro?[[-29,-21],[-31,-46],[0,-63],[27,-44]]:[[-28,-19],[-30,-42],[-2,-58],[26,-42]];
  var nas='M-29 -21C-36 -13 -33 -5 -40 3M-29 -21C-31 -11 -26 -3 -29 6';      // i due nastri della corona dietro la nuca
  el('path',{d:nas,transform:'translate(.9,1)',fill:'none',stroke:'rgba(0,0,0,.35)','stroke-width':4,'stroke-linecap':'round'},h); el('path',{d:nas,fill:'none',stroke:'url(#'+id+')','stroke-width':3,'stroke-linecap':'round'},h);
  var men=c.barba?'C33 12 33.5 13 34.5 15C37 19 36 26 30 28.5C25 30.5 20 29.5 17 28C16 32 16 36 16 40':'C32.5 12 32 13 32.5 14.5C34 17 34 20 31 22.5C28 25 23 25 19 25.5C17 29 16 34 16 40';
  var testa='M-14 40C-16 30 -18 24 -24 14C-32 2 -36 -14 -34 -26C-31 -44 -14 -54 4 -54C18 -54 27 -47 30 -38C32 -32 31 -27 32 -23C33 -21 35 -20 34.5 -18C33.5 -17 32 -17 32.5 -15L42.5 -2.5C43.5 -1 42 1 39 1C37 1 35.5 1.5 35.5 2.5C36.5 4 36.5 5.5 35.5 6.5L34 7.5C35 8.5 35.3 10 34 11'+men+
    (c.testa?'C8 43 -6 43 -14 40Z':'C26 42 40 46 50 54.5A74 74 0 0 1 -50 54.5C-46 44 -32 40 -24 39C-19 39 -15 39 -14 40Z');      // profilo verso destra: fronte, naso, labbra, mento (con la barba se c'è), collo; il busto tagliato sul bordo
  el('path',{d:testa,transform:'translate(2,2.4)',fill:'rgba(0,0,0,.34)'},h); el('path',{d:testa,transform:'translate(-1.3,-1.5)',fill:'rgba(255,255,255,.5)'},h);
  el('path',{d:testa,fill:'url(#'+id+')'},h); el('path',{d:testa,fill:'url(#ig-rilievo)',stroke:'rgba(0,0,0,.53)','stroke-width':.8},h);
  var CAP=[[-33,-26],[-28,-42],[-14,-52],[4,-53],[20,-50],[28,-41],[24,-33],[14,-29],[4,-27],[-2,-25],[-13,-6],[-20,8],[-26,6],[-32,-10]], BAR=[[0,-13],[10,-9],[22,-3],[30,6],[35,16],[34,26],[28,29],[18,29],[10,24],[3,14],[-1,2]];
  var ric='', gx, gy, x, y, u; for(gy=-56;gy<32;gy+=4.6) for(gx=-36;gx<38;gx+=4.6){ x=gx+(R()-.5)*2.4+(Math.round(gy/4.6)%2)*2.3; y=gy+(R()-.5)*2.4;      // le ciocche a file attorno alla nuca, la barba fitta a riccioli
    if(dentro([x,y],CAP)&&!(x>-13&&x<-1&&y>-25&&y<-4)){ u=Math.atan2(y+22,x+4)+1.9+(R()-.5)*.6; ric+=giraD('M0 0C1.6 0 3.6 1.4 2.2 2.4',x,y,Math.cos(u),Math.sin(u)); }
    else if(c.barba&&R()<c.barba&&dentro([x,y],BAR)&&!(x>25&&y>1&&y<13)){ u=R()*6.28; ric+=giraD('M0 0C1.1 0 2.3 .9 1.3 1.5',x,y,Math.cos(u),Math.sin(u)); } }
  var vest=c.testa?'':{drappo:'M-50 50C-36 45 -20 46 -6 50M-46 58C-28 52 -6 54 12 60M-30 66C-12 60 8 62 26 68M20 44C30 48 38 54 42 62',      // le pieghe del mantello
    corazza:'M14 46C26 47 38 50 48 55M12 52C24 54 36 58 44 64M10 58C22 61 32 66 38 72M-44 50C-32 42 -14 42 -2 48C-12 54 -32 56 -44 50ZM-30 45L-27 53M-18 43L-16 52',      // le lamine della corazza e lo spallaccio
    misto:'M-52 52C-40 45 -26 44 -12 47M-48 60C-32 53 -16 53 -2 57M-40 68C-24 62 -8 62 6 66M14 46C26 47 38 50 48 55M12 52C24 54 36 58 44 64'}[c.veste];      // mantello sulla spalla, corazza sul petto
  var det='M-2 -24C-10 -26 -14 -15 -11 -7C-9 -2 -4 -2 -3 -6M-6 -18C-9 -16 -9 -11 -6 -10'+      // l'orecchio
    'M20 -18.5C23 -21 27 -20.5 29.5 -18.5C27 -16.5 23 -16.5 20 -18.5M18 -23.5C23 -26 28 -25 32 -21.5M36.5 -2.5C38 -1.5 38 0 36.5 1M31 7.5L34 7.5'+(c.barba?'':'M28 -6C29 -1 30 3 31.5 6M9 30C11 34 11 37 10 40');      // occhio, sopracciglio, narice, bocca
  el('path',{d:ric,fill:'none',stroke:'rgba(0,0,0,.36)','stroke-linecap':'round','stroke-width':3},h);
  rilievo(ric,1.1,h);
  el('path',{d:det,fill:'none',stroke:'rgba(0,0,0,.65)','stroke-linecap':'round','stroke-width':2.8},h);
  rilievo(det,1.25,h);
  if(vest){ var cpb=el('clipPath',{id:id+'-'+k+'-b'},h); el('path',{d:testa},cpb); rilievo(vest,1.3,el('g',{'clip-path':'url(#'+id+'-'+k+'-b)'},h)); }      // le vesti restano dentro il busto
  if(vest&&c.veste!=='corazza') rilievo('M-21 46a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0',1.4,h);      // la fibula del mantello
  var cor='', fascia='M'+xy(BC[0])+'C'+xy(BC[1])+' '+xy(BC[2])+' '+xy(BC[3]);
  for(i=0;i<=(alloro?7:8);i++){ var t=alloro?.03+i*.135:.12+i*.105, p0=bez(BC,t), p1=bez(BC,t+.01), tx0=p1[0]-p0[0], ty0=p1[1]-p0[1], tl=Math.hypot(tx0,ty0); tx0/=tl; ty0/=tl;
    if(alloro) [-1,1].forEach(function(sd){ var an=Math.atan2(ty0,tx0)+sd*.5; cor+=giraD('M0 0C3 -3 8 -3.2 12 0C8 3.2 3 3 0 0Z',p0[0]+ty0*sd*3,p0[1]-tx0*sd*3,Math.cos(an),Math.sin(an),1.5); });      // due file di foglie d'alloro rivolte in avanti
    else { var an2=Math.atan2(-tx0,ty0)-.32, tip=[p0[0]+Math.cos(an2)*c.rl,p0[1]+Math.sin(an2)*c.rl], rt=Math.hypot(tip[0],tip[1]+3)/62; if(rt>1) tip=[tip[0]/rt,(tip[1]+3)/rt-3];      // i raggi, piegati all'indietro
      cor+='M'+xy([p0[0]-tx0*c.rw/2,p0[1]-ty0*c.rw/2])+'L'+xy(tip)+'L'+xy([p0[0]+tx0*c.rw/2,p0[1]+ty0*c.rw/2])+'Z'; } }
  el('path',{d:fascia,fill:'none',stroke:'rgba(0,0,0,.3)','stroke-width':4.4,'stroke-linecap':'round'},h);
  el('path',{d:cor,transform:'translate(1.3,1.5)',fill:'rgba(0,0,0,.45)'},h); el('path',{d:cor,fill:'url(#'+id+')',stroke:'rgba(0,0,0,.3)','stroke-width':.9,'stroke-linejoin':'round'},h);
  el('path',{d:cor,transform:'translate(-.5,-.6)',fill:'none',stroke:'rgba(255,255,255,.6)','stroke-width':.8},h);      // foglie e raggi in rilievo: ombra, faccia, luce
  rilievo(fascia,1.2,h); rilievo('M-31.5 -21a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0',1.2,h);      // la fascia e il nodo
  el('circle',{cx:0,cy:0,r:100,fill:'url(#ig-luccica)','class':'ig-luccica'},g);
  return g;
}
function gradMetallo(defs,id){
  var g=el('radialGradient',{id:id,cx:'36%',cy:'30%',r:'78%'},defs), s=[el('stop',{offset:0},g),el('stop',{offset:.5},g),el('stop',{offset:1},g)];
  var o=el('linearGradient',{id:id+'-o',x1:0,y1:0,x2:0,y2:1},defs), so=[el('stop',{offset:0},o),el('stop',{offset:1},o)];
  return function(m){ [0,1,2].forEach(function(i){ fissa(s[i],'stop-color',m[i]); }); fissa(so[0],'stop-color',m[1]); fissa(so[1],'stop-color',m[2]); };
}
function disegnaMoneta(svg,S,W,H){
  var C=(D.CURVE||{}).argento; if(!C) return; var P=C.punti;
  var oriz=W/H>=1.15, pad=16, cx, cy, r, kb, cb, gb, fsN, zw=0;
  if(oriz){ zw=Math.min(W*0.36,H*0.95); r=Math.min(zw*0.36,H*0.25); cx=pad+zw/2; cy=pad+r+14; fsN=Math.min(62,zw/3.2); kb=[pad+zw/2,cy+r+22+fsN*.8,zw*0.78];
    gb=[pad+zw+26,pad+6,W-(pad+zw+26)-pad,H-2*pad-4]; }
  else { r=Math.min(W*0.17,H*0.14); cx=pad+r+2; cy=pad+r+8; fsN=Math.min(46,W/7.4); kb=[cx+r+22,pad+4,W-(cx+r+22)-pad]; gb=[pad,cy+r+26,W-2*pad,H-(cy+r+26)-2]; }
  var defs=el('defs',null,svg), met=gradMetallo(defs,'ig-met'), oro=gradMetallo(defs,'ig-oro'); oro(METALLI.oro.map(function(c){ return 'rgb('+c.join(',')+')'; }));
  /* Luce obliqua sul solo busto, comune ai conii. */
  var luce=el('linearGradient',{id:'ig-rilievo',gradientUnits:'userSpaceOnUse',x1:-29,y1:-38,x2:22,y2:32},defs);
  [[0,'#000',.44],[.39,'#000',.25],[.57,'#fff',.46],[.72,'#fff',.05],[1,'#000',.46]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]},luce); });
  var lu=el('linearGradient',{id:'ig-luccica',gradientUnits:'userSpaceOnUse',x1:-70,y1:-100,x2:70,y2:100},defs);
  [[0,0],[.42,0],[.5,.6],[.58,0],[1,0]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':'#fff','stop-opacity':q[1]},lu); });
  var ag=el('linearGradient',{id:'ig-ag',gradientUnits:'userSpaceOnUse',x1:0,x2:0,y1:0,y2:0},defs); el('stop',{offset:0,'stop-color':'#C9CDD3'},ag); el('stop',{offset:.55,'stop-color':'#C89A78'},ag); el('stop',{offset:1,'stop-color':'#B8693A'},ag);
  var al=el('linearGradient',{id:'ig-agl',gradientUnits:'userSpaceOnUse',x1:0,x2:0,y1:0,y2:0},defs); el('stop',{offset:0,'stop-color':'#6F7680'},al); el('stop',{offset:1,'stop-color':'#8A4A26'},al);
  var rv=el('clipPath',{id:'ig-rv'},defs), rvR=el('rect',{x:0,y:0,width:0,height:H},rv);
  /* la curva */
  var tkx=gb[2]>480?[235,250,260,268,274,284,294,301,308]:gb[2]>300?[235,260,274,294,308]:[235,268,308];
  var c=grafico(svg,gb,{x0:235,x1:308,y0:0,y1:50,tx:tkx,ty:gb[3]>220?[0,10,20,30,40,50]:[0,25,50],sopra:4,fy:function(v){ return v?v+'%':''; }});
  [ag,al].forEach(function(g){ g.setAttribute('y1',r1(c.y(45))); g.setAttribute('y2',r1(c.y(0))); });
  var gd=el('g',{'clip-path':'url(#ig-rv)'},svg), dl=P.map(function(p,i){ return (i?'L':'M')+xy([c.x(p[0]),c.y(p[1])]); }).join('');
  el('path',{d:dl+'L'+xy([c.x(308),c.B])+'L'+xy([c.x(235),c.B])+'Z',fill:'url(#ig-ag)','class':'ig-ag-area'},gd); el('path',{d:dl,'class':'ig-linea metallo'},gd);
  rvR.setAttribute('x',c.L-6); c.sopra();
  /* la moneta */
  var gm=el('g',{'class':'ig-mon-posto'},svg), ombra=el('ellipse',{cx:r1(cx),cy:r1(cy+r*1.06),rx:r1(r*0.86),ry:r1(r*0.12),'class':'ig-mon-ombra'},gm), mon=el('g',null,gm), luc=lu;
  var MON=['den','gal','cla','aur','num'].map(function(k){ return moneta(mon,'ig-met',k); });      // una moneta per momento: 235, 260, 268, 274, 294 e 301
  /* il contatore e la barra */
  var gk=el('g',{'class':'ig-conta'},svg), an=oriz?'middle':'start', tN, tL, tA, bw=oriz?kb[2]:Math.min(kb[2],190), bx=oriz?kb[0]-bw/2:kb[0], by;
  if(oriz){ tA=tx(gk,kb[0],Math.max(14,cy-r-16),'ig-k-anno','',an); tN=tx(gk,kb[0],kb[1],'ig-k-num','',an); tL=tx(gk,kb[0],kb[1]+22,'ig-k-lab',"d'argento nella moneta",an); by=kb[1]+40; }
  else { tA=tx(gk,kb[0],kb[1]+12,'ig-k-anno',''); tN=tx(gk,kb[0],kb[1]+14+fsN*.88,'ig-k-num',''); tL=tx(gk,kb[0],kb[1]+14+fsN*.88+18,'ig-k-lab',"d'argento nella moneta"); by=kb[1]+14+fsN*.88+30; }
  tN.style.fontSize=fsN+'px';
  var barra=el('g',{'class':'ig-barra-lega'},gk); el('rect',{x:r1(bx),y:r1(by),width:r1(bw),height:9,rx:4.5,'class':'ig-barra-rame'},barra);
  var bAg=el('rect',{x:r1(bx),y:r1(by),width:0,height:9,rx:4.5,'class':'ig-barra-ag'},barra), tBa=tx(barra,bx,by+24,'ig-leg','argento');
  /* note, cursore */
  var T0=1250, fer=MONETA.momenti.map(function(m){ return {anno:m[0],sosta:2600}; }); fer.push({anno:308,sosta:0});
  var tm=Tempo(235,fer,{inizio:3300,vel:38,min:800}), n=MONETA.momenti.length;
  var segni=MONETA.momenti.map(function(m,i){ return {t:tm.arrivi[i],fine:tm.arrivi[i+1],g:el('circle',{cx:r1(c.x(m[0])),cy:r1(c.y(valore(P,m[0]))),r:4,'class':'ig-segno'},svg)}; });
  var cur=el('g',{'class':'ig-cursore'},svg), cl=el('line',{x1:0,x2:0,y1:6,y2:0,'class':'ig-cur-linea'},cur); el('circle',{r:9,'class':'ig-cur-alone'},cur); el('circle',{r:5,'class':'ig-cur-punto metallo'},cur);
  var lineaPx=P.map(function(p){ return [c.x(p[0]),c.y(p[1])]; });
  segni.forEach(function(sg,i){ var m=MONETA.momenti[i]; sg.fine=sg.t+2450; sg.n=nota(svg,{x:c.x(m[0]),y:c.y(valore(P,m[0])),anno:m[0],testo:m[2],box:[c.L,c.T-2,c.R,c.B],maxW:oriz?230:170,linea:lineaPx}); });
  /* il finale: il solido d'oro, nell'angolo alto a destra della curva, dove la linea è ormai bassa */
  var tSol=tm.arrivi[n]+900, rs=Math.min(r*0.72,(c.B-c.T)*0.26,62), sxo=c.R-rs-8, syo=c.T+rs+6;
  var gso=el('g',{'class':'ig-solido'},svg), sol=el('g',{transform:'translate('+r1(sxo)+','+r1(syo)+') scale('+r1(rs/100*1000)/1000+')'},gso); moneta(sol,'ig-oro','sol');
  var ts1=tx(gso,sxo-rs-12,syo-4,'ig-sol-1',"il solido d'oro",'end'), ts2=tx(gso,sxo-rs-12,syo+15,'ig-sol-2','309–312','end');
  S.passo=function(t){
    var a=tm.anno(t), v=valore(P,a), ks=clamp(v/45,0,1), f=fase(t,T0,T0+1800), fe=E.out(f);
    var im=0, fl=1; for(var q=1;q<n;q++){ if(t>=tm.arrivi[q]) im=q; var dq=(t-tm.arrivi[q])/260; if(q<5&&dq>-1&&dq<1) fl=Math.min(fl,Math.abs(dq)); }      // a ogni momento la moneta gira e cambia
    im=Math.min(im,4); MON.forEach(function(m,q){ fissa(m,'display',q===im?'inline':'none'); });
    met([0,1,2].map(function(i){ var a=METALLI.rame[i], b=METALLI.argento[i], kk=im===3?.86:ks, s=im===2?.62:1; return 'rgb('+a.map(function(cc,j){ return Math.round((cc+(b[j]-cc)*kk)*s); }).join(',')+')'; }));      // il 274 col velo d'argento; il 268 scuro, come la moneta guardata
    var giro=(1-fe)*Math.PI*5, sx=Math.cos(giro)*Math.max(.03,fl), sc=r/100, dy=-46*(1-E.out(fase(t,T0,T0+1100)));
    fissa(mon,'transform','translate('+r1(cx)+','+r1(cy+dy)+') scale('+(Math.round(sx*sc*1000)/1000)+','+(Math.round(sc*1000)/1000)+')');
    cls(gm,'vis',t>=T0); fissa(ombra,'rx',r1(r*0.86*CONI[['den','gal','cla','aur','num'][im]].k*Math.max(.15,Math.abs(sx))));
    var lp=-1.4; [[T0+1500,T0+2700]].concat(segni.map(function(sg){ return [sg.t,sg.t+1200]; })).forEach(function(w){ if(t>=w[0]&&t<=w[1]) lp=lerp(-1.3,1.3,E.io(fase(t,w[0],w[1]))); });
    fissa(luc,'gradientTransform','translate('+r1(lp*170)+',0)');
    var mostra=t>=T0+700, vv=v*E.out(fase(t,T0+700,T0+2200))+(1-E.out(fase(t,T0+700,T0+2200)))*0;
    cls(gk,'vis',mostra); scrivi(tN,virgola(Math.round(vv*10)/10)+'%'); scrivi(tA,'ANNO '+Math.round(a));
    fissa(bAg,'width',r1(bw*clamp(vv/100,0,1)));
    c.vis(t>=T0+900);
    var xr=c.x(a), yr=c.y(v); fissa(rvR,'width',r1(Math.max(0,xr-c.L+6))); fissa(cur,'transform','translate('+r1(xr)+','+r1(yr)+')'); fissa(cl,'y2',r1(c.B-yr)); cls(cur,'vis',t>=T0+1200&&t<tSol);
    segni.forEach(function(sg){ cls(sg.g,'vis',t>=sg.t); cls(sg.n,'vis',t>=sg.t&&t<sg.fine); });
    var fs=fase(t,tSol,tSol+1300); cls(gso,'vis',fs>0); fissa(sol,'transform','translate('+r1(sxo+(1-E.out(fs))*60)+','+r1(syo)+') rotate('+r1((1-E.out(fs))*120)+') scale('+r1(rs/100*Math.max(.01,E.back(fs))*1000)/1000+')');
    cls(ts1,'vis',fs>=.6); cls(ts2,'vis',fs>=.6); var fin=t>=tSol; if(tL._fin!==fin){ tL._fin=fin; tL.textContent=''; var nr=avvolgi(tL,fin?"d'argento nel 308 · era il "+P[0][1]+'% nel 235':"d'argento nella moneta",oriz?zw*0.98:W-kb[0]-pad,16); fissa(barra,'transform','translate(0,'+(nr-1)*16+')'); }
  };
  S.dura=tSol+5200;
  S.battute=MONETA.momenti.map(function(m,i){ return {t:tm.arrivi[i],anno:m[0],testo:m[1]}; }).concat([{t:tSol,anno:'309–312',testo:MONETA.solido}]);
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
  fonte:"Procopio, Guerre III 2 (porta Salaria, il campo di Alarico, la casa di Sallustio); Orosio VII 39 (tre giorni, il rispetto delle basiliche); Marcellino Comes (sei giorni). La pianta usa le mura, il Tevere e le strade del modello; i luoghi degli incendi sono quelli della scena della città. Il campo dei Goti è segnato fuori dalla porta senza un luogo preciso." };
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
  S.dura=tF+3800;
  S.battute=[t1,t2,t3,t4,t5,t6].map(function(tt,i){ return {t:tt,anno:i?'410':'',testo:SACCO.fasi[i]}; });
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
  [439,476,[['OCCIDENTE',360,250,'#8E2A24'],['VANDALI',372,488,'#8A4410'],["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],[476,534,[["REGNO|D'ITALIA",478,268,'#2F5F28'],['VANDALI',372,488,'#8A4410'],["IMPERO|D'ORIENTE",818,372,'#6E2A5E']]],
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
  function su(r,x){ x=clamp(x,0,r.L-.01); var a=0,b=r.l.length-1,m; while(b-a>1){ m=(a+b)>>1; if(r.l[m]<=x) a=m; else b=m; } var f=(x-r.l[a])/((r.l[b]-r.l[a])||1), p=r.p[a], q=r.p[b]; return [lerp(p[0],q[0],f),lerp(p[1],q[1],f),Math.atan2(q[1]-p[1],q[0]-p[0])]; }
  /* cento navi divise fra le rotte secondo la lunghezza; l'ordine in cui spariscono è a caso (caso(29), come prima) */
  function dentro(r){ var n=0; r.p.forEach(function(p){ if(p[0]>-10&&p[0]<W+10&&p[1]>0&&p[1]<mh) n++; }); return n/r.p.length*r.L; }
  var tot=0, pesi=rotte.map(function(r){ var x=dentro(r); x=x<r.L*.35?0:x; tot+=x; return x; }), navi=[], R=caso(468), resto=100, buone=rotte.map(function(r,ii){ return ii; }).filter(function(ii){ return pesi[ii]>0; });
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
  var gH=el('g',{'class':'ig-atto'},svg), kh=Math.max(W/1500,H/1000), hw=1500*kh, hh=1000*kh, zH=el('g',null,gH), im=el('image',{x:r1((W-hw)*.5),y:r1((H-hh)*.5),width:r1(hw),height:r1(hh),preserveAspectRatio:'none'},zH); href(im,'img/infografiche/navi/nave.webp');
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
    navi.forEach(function(n){ if(t<n.su||t>n.via+1500) return; var giro=n.r.L*2, x=((n.x0*n.r.L+t/1000*(oriz?9:7)*n.v*(W/800+.45))*1)%giro, av=x<n.r.L, u=av?x:giro-x; if(n.ver<0){ u=n.r.L-u; av=!av; } var p=su(n.r,u), ca=Math.cos(p[2]), sa=Math.sin(p[2]), bordo=Math.min(1,u/(Lu*.5),(n.r.L-u)/(Lu*.5)), lat=n.lato*Math.min(1,u/(Lu*1.6),(n.r.L-u)/(Lu*1.6));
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
  if(/[?&]rotte=1/.test(location.search)){ window.RM_ROTTE=ROTTE_MARE.map(function(r,ri){ var bad=[]; for(var a=0;a<r.length-1;a++) for(var k=0;k<=10;k++){ var p=[lerp(r[a][0],r[a+1][0],k/10),lerp(r[a][1],r[a+1][1],k/10)]; if(F.inTerra(p)) bad.push(r1(p[0])+','+r1(p[1])); } return ri+': '+bad.join(' '); }); }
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
  fonte:"Shapur I, iscrizione della Ka'ba-ye Zardosht (traduzione inglese di Sprengling, 1953); Eutropio, Breviario IX 7; Lattanzio, Sulla morte dei persecutori 5 (fonte cristiana e ostile, verso il 315); per il rilievo di Naqsh-e Rostam la voce della Wikipedia inglese. La carta riprende quella della pagina; le frecce indicano percorsi ipotetici, perché il tragitto degli eserciti non è noto." };
function disegnaValeriano(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G) return;
  var L=function(k){ var q=(G.luoghi||{})[k]||G.citta[k]; return q?[q.x,q.y]:null; };
  var AN=L('antiochia'), ED=L('edessa'), CA=L('carre'), NI=L('nisibi'), TI=L('tigri'); if(!AN||!ED||!CA) return;
  var oriz=W/H>=1.15, pad=oriz?22:14, top=oriz?pad+34:70, riserva=oriz?0:Math.min(210,H*.36);
  var pieno=tuttoPalco(oriz,W,H), V=oriz?[834,330,166,132]:[834,347,166,98];      // la finestra sulla carta: da Antiochia al Tigri; sul telefono in piedi più bassa, così la carta prende tutta la larghezza e Edessa e Carre si staccano (24 novembre 2026)
  var k=Math.min((W-2*pad-(oriz?Math.min(420,W*.42):0))/V[2],(H-top-pad-riserva)/V[3]), ox=(oriz?W-(pieno?0:pad)-V[2]*k:(W-V[2]*k)/2)-V[0]*k, oy=top+(H-top-pad-riserva-V[3]*k)/2-V[1]*k;
  function B(p){ return [ox+p[0]*k, oy+p[1]*k]; }
  var defs=el('defs',null,svg), bV=[ox+V[0]*k,oy+V[1]*k,V[2]*k,V[3]*k], qV=pieno?allarga(V,bV,pieno):[V,bV], V9=qV[0], b9=qV[1], clip=el('clipPath',{id:'ig-v-clip'},defs); el('rect',{x:r1(b9[0]),y:r1(b9[1]),width:r1(b9[2]),height:r1(b9[3]),rx:pieno?5:10},clip);
  var carta=el('g',{'class':'ig-v-carta','clip-path':'url(#ig-v-clip)'},svg), mondo=el('g',{transform:'translate('+r1(ox)+','+r1(oy)+') scale('+Math.round(k*1000)/1000+')'},carta);
  el('rect',{x:V9[0]-5,y:V9[1]-5,width:V9[2]+10,height:V9[3]+10,'class':'ig-v-mare'},mondo); mareVero(mondo); el('path',{d:G.terra,'class':'ig-v-terra'},mondo);
  ['anatolia','levante','nisibi'].concat(pieno?['egitto','tracia']:[]).forEach(function(id){ if(G.regioni[id]) el('path',{d:G.regioni[id].d,'class':'ig-v-roma'},mondo); });
  rilievoPiano(el('image',{x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none','class':'ig-m-rilievo'},mondo));
  (G.fiumi||[]).forEach(function(f){ if(f.d) el('path',{d:f.d,'class':'ig-v-fiume','vector-effect':'non-scaling-stroke'},mondo); });
  el('path',{d:G.terra,'class':'ig-v-costa','vector-effect':'non-scaling-stroke'},mondo);
  if(pieno) veloTesti(svg,defs,'ig-v-velo',bV,pieno);
  var sopra=el('g',null,svg);
  function punto(p,nome,dx,dy,an,filo){ var q=B(p), g=el('g',{'class':'ig-v-luogo',transform:'translate('+xy(q)+')'},sopra);
    if(filo) el('path',{d:'M'+filo.join(' '),'class':'ig-v-filo'},g); el('circle',{r:4.2,'class':'ig-v-punto'},g);
    tx(g,dx,dy,'ig-v-nome',nome,an||'start'); return g; }
  /* i nomi stanno fuori dagli anelli dell'assedio; Edessa e Carre, vicine, hanno un filo sottile dal punto al nome (24 novembre 2026, l'utente sull'iPhone: «Carre» finiva accanto
     al punto di Nisibi e i due punti dentro l'anello stavano lontani dai loro nomi). Edessa in alto a sinistra, Carre in alto a destra, Nisibi proprio sopra il suo punto */
  var stretto=k<2;      // carta piccola (telefono coricato): Nisibi è troppo vicina, «Carre» in alto a destra le finirebbe accanto; allora Carre va sopra, con un filo dritto, e Nisibi a destra del suo punto
  var pA=punto(AN,'Antiochia',-8,18,'end'), pE=punto(ED,'Edessa',-19,-17,'end',[-3,-3,-16,-14]),
    pC=stretto?punto(CA,'Carre',3,-27,'middle',[0,-4.5,0,-21]):punto(CA,'Carre',14,-15,'start',[3,-3,12,-12]), pN=NI?(stretto?punto(NI,'Nisibi',8,-5,'start'):punto(NI,'Nisibi',0,-11,'middle')):null;
  var est=B([V[0]+V[2]-4,CA[1]+18]);
  /* frecce: si tracciano con stroke-dashoffset */
  function freccia(pts,cl,curva){ var g=el('g',{'class':'ig-v-freccia '+cl},sopra), q=pts.map(B), d=curva?curvaPezzi(q).join(' '):'M'+q.map(xy).join(' L'), p=el('path',{d:d,'class':'ig-v-linea'},g), l=p.getTotalLength?p.getTotalLength():300;
    p.style.strokeDasharray=l+' '+l; p.setAttribute('stroke-dashoffset',l); var a=q[q.length-2], b=q[q.length-1], ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    var pu=el('path',{d:'M0 0 L-11 -6 L-8 0 L-11 6 Z','class':'ig-v-punta',transform:'translate('+xy(b)+') rotate('+r1(ang)+')'},g); return {g:g,p:p,l:l,pu:pu}; }
  var fR=freccia([AN,[(AN[0]+ED[0])/2,AN[1]-14],[ED[0]-3,ED[1]+5]],'roma'), fP=freccia([[V[0]+V[2]-2,CA[1]-6],NI||CA,[CA[0]+50/k,CA[1]-2/k],[CA[0]+17/k,CA[1]+3/k]],'persia',true);      // da Nisibi una curva morbida scende a destra di Carre e arriva da est, sotto il nome (24 novembre 2026: prima la punta copriva «Carre», poi un gomito ad angolo retto)
  var SC=[(ED[0]+CA[0])/2-4,(ED[1]+CA[1])/2+14];      // la battaglia «al di là di Carre e di Edessa»: il punto è uno schema, sotto le due città perché non ne copra i nomi
  var fV=freccia([SC,[CA[0]+20,CA[1]+10],[V[0]+V[2]-3,CA[1]+18]],'prigionieri');
  function anello(p){ var q=B(p), g=el('g',{'class':'ig-v-assedio',transform:'translate('+xy(q)+')'},sopra); el('circle',{r:13,'class':'ig-v-anello'},g); return g; }
  var aE=anello(ED), aC=anello(CA);
  var sc=B(SC), scontro=el('g',{'class':'ig-v-scontro',transform:'translate('+xy(sc)+')'},sopra);
  el('circle',{r:17,'class':'ig-v-lampo'},scontro); spade(scontro,17);      // le spade: segnano la battaglia, che finisce con la cattura (la freccia dei prigionieri parte da qui)
  var tP=tx(sopra,est[0]-6,est[1]+20,'ig-v-verso','verso la Persia','end');
  /* la data e il numero dei settantamila */
  var gd=el('g',{'class':'ig-data'},svg); tx(gd,pad,pad+18,'ig-v-data1','260'); tx(gd,pad+56,pad+17,'ig-v-data2','Mesopotamia');
  var nx=oriz?pad:W-pad, an=oriz?'start':'end', ny=oriz?pad+78:pad+18, gn=el('g',{'class':'ig-v-numero'},svg), cN=tx(gn,nx,ny,'ig-v-num','0',an); tx(gn,nx,ny+17,'ig-v-num-lab','soldati romani, secondo Shapur',an);
  /* il rilievo di Naqsh-e Rostam: la foto (Carole Raddato, CC BY-SA 2.0, da Wikimedia Commons; scaricata a mano perché Commons rifiuta gli scarichi da questa rete) occupa lo spazio
     libero a sinistra, sul telefono sotto la carta; finché la foto manca resta uno schema (un cavaliere e due figure), non una copia (23 novembre 2026, l'utente: «troppo spazio vuoto sulla sinistra, mettici il bassorilievo famoso») */
  var mapL=ox+V[0]*k, mapB=oy+(V[1]+V[3])*k;
  var rx=pad, ry=oriz?pad+112:mapB+14, rw=oriz?Math.max(160,mapL-pad-20):W-2*pad, rh=H-ry-pad-38; if(!oriz) rh=Math.min(rh,rw*.62);      // sotto la foto due righe di didascalia (23 novembre 2026: sul telefono una riga sola usciva dalla tavola)
  var ril=el('g',{'class':'ig-v-rilievo',transform:'translate('+r1(rx)+','+r1(ry)+')'},svg);
  var cr=el('clipPath',{id:'ig-v-ril-clip'},el('defs',null,svg)); el('rect',{x:0,y:0,width:r1(rw),height:r1(rh),rx:8},cr);
  var schema=el('g',null,ril); el('rect',{x:0,y:0,width:r1(rw),height:r1(rh),rx:8,'class':'ig-v-roccia'},schema);
  var sw=Math.min(rw,rh*2), s0=(rw-sw)/2, sx=sw/220, sy=rh/110; function sp(d){ var i=0; return d.replace(/-?\d+(\.\d+)?/g,function(n){ i++; return r1(i%2?s0+n*sx:n*sy); }); }
  el('path',{d:sp('M70 100 L74 70 Q78 58 96 56 L128 54 Q140 50 146 38 L150 30 L156 34 L154 46 L146 60 L148 100 L142 100 L140 72 L104 74 L102 100 L96 100 L94 74 L82 76 L78 100 Z'),'class':'ig-v-fig'},schema);      // il cavallo
  el('path',{d:sp('M112 56 L110 34 Q112 26 120 26 Q128 26 128 34 L126 56 Z M114 24 L126 24 L124 12 L116 12 Z'),'class':'ig-v-fig'},schema);      // il re, con la corona
  el('path',{d:sp('M162 100 L164 66 Q166 58 172 58 Q178 58 180 66 L182 100 Z M166 56 Q166 46 172 46 Q178 46 178 56 Z'),'class':'ig-v-fig r'},schema);      // una figura in piedi
  el('path',{d:sp('M36 100 L40 84 Q42 76 50 76 L58 78 L56 100 Z M44 74 Q44 64 50 64 Q56 64 56 74 Z'),'class':'ig-v-fig r'},schema);      // una figura in ginocchio
  var lab=tx(ril,0,rh+15,'ig-v-ril-lab','Naqsh-e Rostam: schema del rilievo','start');
  var foto=el('image',{x:0,y:0,width:r1(rw),height:r1(rh),preserveAspectRatio:'xMidYMid slice','clip-path':'url(#ig-v-ril-clip)','class':'ig-v-foto'},ril);
  foto.addEventListener('load',function(){ schema.style.display='none'; lab.textContent='';
    var r1t=el('tspan',{x:0},lab), r2t=el('tspan',{x:0,dy:15},lab); r1t.textContent='Il trionfo di Shapur a Naqsh-e Rostam'; r2t.textContent='foto Carole Raddato, CC BY-SA 2.0, Wikimedia Commons';
    if(largo(r2t)>rw){ r2t.textContent=''; lab.removeChild(r2t); var resto=el('text',{x:0,y:r1(rh+30),'class':'ig-v-ril-lab'},ril); avvolgi(resto,'foto Carole Raddato, CC BY-SA 2.0, Wikimedia Commons',rw,13); } });
  foto.addEventListener('error',function(){ foto.style.display='none'; });
  foto.setAttribute('href','img/infografiche/shapur-naqsh-e-rostam.jpg'); foto.setAttributeNS(XL,'xlink:href','img/infografiche/shapur-naqsh-e-rostam.jpg');
  var t1=1400, t2=6200, t3=11000, t4=16000, t5=21400, t6=27400, tF=33600;
  S.passo=function(t){
    cls(carta,'vis',t>=200); cls(pA,'vis',t>=t1-300); cls(pE,'vis',t>=400); cls(pC,'vis',t>=400); if(pN) cls(pN,'vis',t>=400); cls(gd,'vis',t>=400);
    [[fR,t1,t1+2200],[fP,t1+900,t1+3200],[fV,t4,t4+3200]].forEach(function(q){ var f=E.io(fase(t,q[1],q[2])); fissa(q[0].p,'stroke-dashoffset',r1(q[0].l*(1-f))); cls(q[0].g,'vis',f>0); cls(q[0].pu,'vis',f>=.98); });
    cls(aE,'vis',t>=t1+2600); cls(aC,'vis',t>=t1+3000);
    var fn=E.out(fase(t,t2,t2+2600)); cls(gn,'vis',t>=t2); scrivi(cN,num(Math.round(70000*fn/1000)*1000));
    cls(scontro,'vis',t>=t3); cls(aE,'spento',t>=t3+600); cls(aC,'spento',t>=t3+600);
    cls(tP,'vis',t>=t4+2600); cls(ril,'vis',t>=t6);
  };
  S.dura=tF+3000;
  S.battute=[t1,t2,t3,t4,t5,t6].map(function(tt){ return {t:tt,anno:'260'}; }).map(function(b,i){ b.testo=VALERIANO.fasi[i]; return b; });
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
  fonte:"Panegirico del 313 e panegirico di Nazario del 321 (Panegirici latini XII e IV) per le città della marcia; Aurelio Vittore 40, 23 per Saxa Rubra; Lattanzio, La morte dei persecutori 44 (verso il 315); Eusebio, Vita di Costantino I 28 (dopo il 337) e Storia ecclesiastica IX 9, 5-7; Zosimo II 15-16; l'iscrizione dell'arco di Costantino (CIL VI 1139); il Cronografo del 354 per la data. La partenza da Treviri è un'ipotesi; le linee uniscono le città nominate, ma il percorso esatto non è noto, e da Modena a Roma il tracciato è uno schema. Lo schieramento, la rotta, il segno sugli scudi, i tre ponti e l'arco sono disegni schematici: le fonti non precisano quantità, posizioni o forme. Le figure sui tre ponti sono schematiche; Massenzio è riconoscibile dal colore porpora. Ogni animazione segue il racconto della relativa fonte; le figure che cadono nel fiume vi rimangono." };
function disegnaMilvio(svg,S,W,H){
  var G=window.RM_MAPPA, TP=window.RM_TOPO; if(!G||!G.citta||!TP||!TP.fiume) return;
  var oriz=W/H>=1.15, pad=oriz?20:12, defs=el('defs',null,svg);
  var CI=function(c){ var q=G.citta[c]||(G.luoghi||{})[c]; return q?[q.x,q.y]:null; };
  var T={a1:1400,a2:6000,a3:11000,a4:15800,b1:21200,b2:27400,s1:33800,s2:39800,c1:46800,c2:51600,c3:56200,d1:62200};
  T.fin=T.d1+8400;
  grad(defs,'ig-m-notte',[[0,'#141A2A'],[1,'#2C3754']]);
  grad(defs,'ig-m-giorno',[[0,'#FFF4DA'],[.6,'#F7DFAE'],[1,'#EBC27C']]);
  grad(defs,'ig-m-sole',[[0,'#FFFDF4'],[.45,'#FFE7A6'],[1,'#F2B94E',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-m-scudo',[[0,'#B5423A'],[1,'#7E241F']],{x1:0,y1:0,x2:1,y2:1});
  grad(defs,'ig-m-acqua',[[0,'#9CC0CC'],[1,'#5E8C9C']]);
  grad(defs,'ig-m-luce',[[0,'#FFFFFF',.95],[.4,'#FFF3CF',.55],[1,'#FFE3A0',0]],{cx:'50%',cy:'50%',r:'50%'});
  grad(defs,'ig-m-marmo',[[0,'#F7F2E7'],[1,'#E2D8C4']]);
  grad(defs,'ig-m-suolo',[[0,'#F6F0E2'],[1,'#E6DCC5']]);
  grad(defs,'ig-m-cielo',[[0,'#FBF6EC'],[1,'#EFE5D2']]);

  /* ---------- A. la marcia, sulla carta della pagina ---------- */
  var gA=el('g',{'class':'ig-atto'},svg), V=[336,158,190,212], mb;
  if(oriz){ var mh=H-2*pad, mw=mh*V[2]/V[3], lim=W<700?0.56:0.42; if(mw>W*lim){ mw=W*lim; mh=mw*V[3]/V[2]; } mb=[W-pad-mw,(H-mh)/2,mw,mh]; }
  else { var mw2=W-2*pad, mh2=Math.min(mw2*V[3]/V[2],H*0.64); mw2=mh2*V[2]/V[3]; mb=[(W-mw2)/2,pad,mw2,mh2]; }
  var k=mb[2]/V[2]; function M(p){ return [mb[0]+(p[0]-V[0])*k, mb[1]+(p[1]-V[1])*k]; }
  var pienoA=tuttoPalco(oriz,W,H), qA=pienoA?allarga(V,mb,pienoA):[V,mb], VA=qA[0], bA=qA[1];
  var cpA=el('clipPath',{id:'ig-m-clip'},defs); el('rect',{x:r1(bA[0]),y:r1(bA[1]),width:r1(bA[2]),height:r1(bA[3]),rx:pienoA?5:12},cpA);
  if(!pienoA) el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:12,'class':'ig-m-cornice'},gA);
  var zoom=el('g',null,el('g',{'clip-path':'url(#ig-m-clip)'},gA));
  var carta=el('g',{transform:'translate('+r1(mb[0]-V[0]*k)+','+r1(mb[1]-V[1]*k)+') scale('+Math.round(k*1000)/1000+')'},zoom);
  el('rect',{x:VA[0]-30,y:VA[1]-30,width:VA[2]+60,height:VA[3]+60,'class':'ig-v-mare'},carta); mareVero(carta); el('path',{d:G.terra,'class':'ig-v-terra'},carta);
  rilievoPiano(el('image',{x:0,y:0,width:G.w,height:G.h,preserveAspectRatio:'none','class':'ig-m-rilievo'},carta));
  (G.fiumi||[]).forEach(function(f){ if(f.d) el('path',{d:f.d,'class':'ig-v-fiume','vector-effect':'non-scaling-stroke'},carta); });
  el('path',{d:G.terra,'class':'ig-v-costa','vector-effect':'non-scaling-stroke'},carta);
  var sopraA=el('g',null,zoom); if(pienoA) veloTesti(gA,defs,'ig-m-velo',mb,pienoA);
  var R=['treviri','susa','torino','milano','brescia','verona','modena','rimini','narni','roma'].map(CI); if(R.some(function(p){ return !p; })) return;
  var orari=[[T.a1+400,T.a2-400],[T.a2,T.a2+800],[T.a2+800,T.a2+1700],[T.a2+1700,T.a2+2600],[T.a3,T.a3+900],[T.a3+2700,T.a3+3700],[T.a4+200,T.a4+1500],[T.a4+1500,T.a4+2500],[T.a4+2500,T.a4+3400]];
  var gl=el('g',{'class':'ig-m-rotta'},sopraA);
  var tratti=curvaPezzi(R.map(M)).map(function(d,i){ var schema=i===0||i>=6, p=el('path',{d:d,'class':schema?'ig-m-misura':'ig-m-tratto'},gl), o={p:p,schema:schema,t0:orari[i][0],t1:orari[i][1],pt:[]};
    o.L=lungo(p); if(schema){ var n=Math.max(2,Math.floor(o.L/6.5)); for(var j=0;j<=n;j++){ var q=puntoA(p,o.L*j/n); o.pt.push(el('circle',{cx:r1(q[0]),cy:r1(q[1]),r:1.9,'class':'ig-m-punto'},gl)); } } else scopri(p);
    return o; });
  var anello=el('g',{'class':'ig-f',transform:'translate('+xy(M(CI('verona')))+')'},sopraA); el('circle',{r:10.5,'class':'ig-v-anello'},anello);
  var NOMI=[['treviri','Treviri',8,4,'start'],['susa','Susa',-8,4,'end'],['torino','Torino',5,15,'start'],['milano','Milano',-2,-9,'middle'],['brescia','Brescia',4,14,'end'],['verona','Verona',10,-9,'middle'],
    ['aquileia','Aquileia',4,-9,'middle'],['modena','Modena',-7,14,'end'],['rimini','Rimini',8,4,'start'],['narni','Narni',8,4,'start'],['roma','Roma',10,5,'start']];
  var citta={}; NOMI.forEach(function(n){ var q=M(CI(n[0])), sch=n[0]==='rimini'||n[0]==='narni', g=el('g',{'class':'ig-v-luogo'+(sch?' tenue':''),transform:'translate('+xy(q)+')'},sopraA);
    el('circle',{r:n[0]==='roma'?5.2:sch?2.6:3.8,'class':'ig-v-punto'+(n[0]==='roma'?' roma':'')},g); tx(g,n[2],n[3],'ig-v-nome'+(n[0]==='roma'?' roma':''),n[1],n[4]); citta[n[0]]=g; g.posto=xy(q); });
  var arrivo=[T.a1,orari[0][1],orari[1][1],orari[2][1],orari[3][1],orari[4][1],orari[5][1],orari[6][1],orari[7][1],orari[8][1]], idsR=['treviri','susa','torino','milano','brescia','verona','modena','rimini','narni','roma'];
  var Rm=M(CI('roma')), pulsa=el('circle',{cx:r1(Rm[0]),cy:r1(Rm[1]),r:9,'class':'ig-m-onda'},sopraA);
  var testa=el('g',{'class':'ig-m-testa'},sopraA); el('circle',{r:11,'class':'ig-m-alone'},testa); el('circle',{r:5.5,'class':'ig-m-capo'},testa);
  var avvA=el('text',{x:r1(mb[0]+10),y:r1(mb[1]+mb[3]-10),'class':'ig-m-avverte su-carta'},gA); avvA.textContent='linee tra le città citate: percorso ignoto';
  if(largo(avvA)>mb[2]-20) avvA.textContent='percorso esatto ignoto';
  /* il registro delle città, con la fonte di ognuna */
  var REG=[{c:'treviri',n:'Treviri',nota:"la partenza: un'ipotesi",f:'era la residenza di Costantino',tipo:'ipotesi',t:T.a1},
    {n:'Le Alpi',nota:'«dal Reno alle Alpi»',f:'Panegirico del 313, 5',t:T.a1+1700},
    {c:'susa',n:'Susa',nota:"presa d'assalto",f:'Panegirico del 313, 5; Nazario 17 e 21',t:orari[0][1]},
    {c:'torino',n:'Torino',nota:'«nei campi di Torino»',f:'Panegirico del 313, 6; Nazario 22',t:orari[1][1]},
    {c:'milano',n:'Milano',nota:'',f:'Panegirico del 313, 7',t:orari[2][1]},
    {c:'brescia',n:'Brescia',nota:'',f:'Nazario 25',t:orari[3][1]},
    {c:'verona',n:'Verona',nota:'assediata',f:'Panegirico del 313, 8-10; Nazario 25-26',t:orari[4][1]},
    {c:'aquileia',n:'Aquileia',nota:'si arrende',f:'Panegirico del 313, 11',t:T.a3+1800},
    {c:'modena',n:'Modena',nota:'',f:'Nazario 27',t:orari[5][1]},
    {n:'Verso Roma',nota:'percorso ignoto',f:'schema',tipo:'schema',t:T.a4+300},
    {c:'roma',n:'Roma',nota:'28 ottobre 312',f:'Cronografo del 354',t:orari[8][1]}];
  var lb=oriz?[pad+4,pad,mb[0]-pad-34,H-2*pad]:[pad,mb[1]+mb[3]+14,W-2*pad,H-(mb[1]+mb[3]+14)-4];
  var gR=el('g',{'class':'ig-m-registro'},gA), rh=Math.min(31,(lb[3]-50)/REG.length), righe=[], luceR=null, modo=lb[2]>=440&&rh>=20?'righe':'scheda', scheda=null;
  if(modo==='righe'){
    var y0=lb[1]+Math.max(0,(lb[3]-50-rh*REG.length)/2);
    tx(gR,lb[0],y0+12,'ig-m-testata','LE CITTÀ NELLE FONTI'); tx(gR,lb[0],y0+30,'ig-m-sotto','Panegirico del 313 e panegirico di Nazario del 321');
    var luce=el('rect',{x:r1(lb[0]-8),y:0,width:r1(lb[2]+16),height:r1(rh-2),rx:6,'class':'ig-m-riga-luce'},gR);
    var colN=0; REG.forEach(function(r){ var p=tx(gR,0,0,'ig-m-nome',r.n); colN=Math.max(colN,largo(p)); p.remove(); }); colN=Math.min(colN+30,lb[2]*0.3);
    REG.forEach(function(r,i){ var y=y0+50+i*rh, g=el('g',{'class':'ig-m-riga'+(r.tipo?' '+r.tipo:'')},el('g',{transform:'translate(0,'+r1(y)+')'},gR));      // la classe muove la riga: la posizione sta sul gruppo di fuori
      el('circle',{cx:r1(lb[0]+5),cy:r1(rh*.5),r:4,'class':'ig-m-segno'},g); tx(g,lb[0]+18,rh*.5,'ig-m-nome',r.n);
      var tn=r.nota?tx(g,lb[0]+colN,rh*.5,'ig-m-nota',r.nota):null, tf=tx(g,lb[0]+lb[2],rh*.5,'ig-m-fonte',r.f,'end');
      if(tn && lb[0]+colN+largo(tn)+12>lb[0]+lb[2]-largo(tf)) tf.setAttribute('class','ig-m-fonte stretta');
      el('line',{x1:r1(lb[0]),x2:r1(lb[0]+lb[2]),y1:r1(rh-2),y2:r1(rh-2),'class':'ig-m-filo'},g); righe.push({g:g,y:y}); });
    luceR=luce;
  } else {
    scheda={g:el('g',{'class':'ig-m-scheda'},gR)}; var sx=lb[0], sy=lb[1];
    scheda.n=tx(scheda.g,sx,sy+22,'ig-m-nome grande',''); scheda.no=tx(scheda.g,sx,sy+44,'ig-m-nota',''); scheda.f=tx(scheda.g,sx,sy+63,'ig-m-fonte',''); scheda.f.setAttribute('text-anchor','start');
    scheda.tr=lb[3]>=96?tx(scheda.g,sx,sy+lb[3]-6,'ig-m-scia',''):null;
  }

  /* ---------- B. lo schieramento e la rotta, sulla pianta del modello ---------- */
  var gB=el('g',{'class':'ig-atto'},svg), PV=[-336,-646,372,306], pb;
  var sovr=oriz&&W<700;      // telefono coricato: la pianta prende il palco e la legenda le sta sopra, in un riquadro
  if(oriz){ var ph=H-2*pad, pw=ph*PV[2]/PV[3]; if(pw>W*(sovr?1:0.5)-(sovr?2*pad:0)){ pw=W*(sovr?1:0.5)-(sovr?2*pad:0); ph=pw*PV[3]/PV[2]; } pb=[sovr?(W-pw)/2:pad,(H-ph)/2,pw,ph]; if(pienoA){ pw=W*.6; ph=pw*PV[3]/PV[2]; pb=[0,(H-ph)*.46,pw,ph]; } }
  else { var pw2=W-2*pad, ph2=Math.min(pw2*PV[3]/PV[2],H*0.7); pw2=ph2*PV[2]/PV[3]; pb=[(W-pw2)/2,pad,pw2,ph2]; }
  var kp=pb[2]/PV[2]; function Pp(p){ return [pb[0]+(p[0]-PV[0])*kp, pb[1]+(p[1]-PV[1])*kp]; }
  var cpB=el('clipPath',{id:'ig-m-clipB'},defs); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:12},cpB);
  var bq=pienoA?[0,0,W,H]:pb, pianta=el('g',{'class':'ig-m-pianta'},gB), dentroB=el('g',{'clip-path':'url(#ig-m-clipB)'},pianta);      // bq: il disegno; nel palco grande prende tutto, pb resta la misura
  if(pienoA){ var rcB=cpB.firstChild; rcB.setAttribute('x',0); rcB.setAttribute('y',0); rcB.setAttribute('width',W); rcB.setAttribute('height',H); rcB.setAttribute('rx',5); }
  terreno(dentroB,bq,{seme:312,a:'#E8DBAE',b:'#C6BA82',s:.55});
  var muraD='M'+TP.mura.map(Pp).map(xy).join('L')+'Z';
  el('path',{d:muraD,'class':'ig-m-urbe'},dentroB); el('path',{d:muraD,'class':'ig-m-mura'},dentroB);
  var fiumeP=TP.fiume.map(Pp), fiumeD=fiumeP.map(xy).join(' ');
  el('polyline',{points:fiumeD,'class':'ig-m-tevere-alone','stroke-width':r1(Math.max(8,12.5*kp))},dentroB); el('polyline',{points:fiumeD,'class':'ig-m-tevere','stroke-width':r1(Math.max(5,9*kp))},dentroB); el('polyline',{points:fiumeD,'class':'ig-m-tevere-luce','stroke-width':r1(Math.max(1.4,2.6*kp)),transform:'translate('+r1(-1.6*kp)+','+r1(-1.2*kp)+')'},dentroB);
  var flam=TP.strade[0]||[], flamD=flam.length?'M'+flam.map(Pp).map(xy).join('L'):'';
  if(flamD){ el('path',{d:flamD,'class':'ig-m-via-bordo'},dentroB); el('path',{d:flamD,'class':'ig-m-via'},dentroB); }
  /* il ponte: dove la Flaminia passa il fiume (-152,-480, come in js/mura.js) */
  var B0=[-152,-480], U=[-67,10], lu=Math.hypot(U[0],U[1]); U=[U[0]/lu,U[1]/lu]; var N=[U[1],-U[0]]; if(N[1]>0) N=[-N[0],-N[1]];      // U lungo il fiume, N verso nord
  function piu(p,a,b){ return [p[0]+U[0]*a+N[0]*b, p[1]+U[1]*a+N[1]*b]; }
  var pa=Pp(piu(B0,0,11)), pz2=Pp(piu(B0,0,-11)); el('line',{x1:r1(pa[0]),y1:r1(pa[1]),x2:r1(pz2[0]),y2:r1(pz2[1]),'class':'ig-m-ponte-b'},dentroB); el('line',{x1:r1(pa[0]),y1:r1(pa[1]),x2:r1(pz2[0]),y2:r1(pz2[1]),'class':'ig-m-ponte'},dentroB);
  var lp=Pp(piu(B0,9,-14)); var tPonte=tx(dentroB,lp[0],lp[1]+4,'ig-m-et','ponte Milvio','end');
  var tvP=Pp([-211,-405]); tx(dentroB,tvP[0]-12,tvP[1]+4,'ig-m-et-fiume','Tevere','end');
  /* verso Roma: la Flaminia esce dal fondo della pianta */
  var rq=null; for(i=1;i<flam.length;i++) if(flam[i-1][1]>=PV[1]+PV[3]-8&&flam[i][1]<PV[1]+PV[3]-8){ var fr=(PV[1]+PV[3]-8-flam[i-1][1])/(flam[i][1]-flam[i-1][1]); rq=[lerp(flam[i-1][0],flam[i][0],fr),PV[1]+PV[3]-8]; }
  if(rq){ var rP=Pp(rq); el('path',{d:'M0 0 L-6 -9 L6 -9 Z','class':'ig-m-sx-punta',transform:'translate('+xy([rP[0],rP[1]+6])+')'},dentroB); tx(dentroB,rP[0]+10,rP[1]-2,'ig-m-et','verso Roma','start'); }      // a destra della freccia: a sinistra, sul telefono, toccava la scala (26 novembre 2026)
  /* il nome della via Flaminia lungo il suo tratto fra il ponte e Roma: a nord del ponte stava sulle file di Costantino (26 novembre 2026) */
  var zF=B0[1]+(PV[1]+PV[3]-B0[1])*.5, fl0=null, fl1=null; for(i=1;i<flam.length&&!fl0;i++) if((flam[i-1][1]-zF)*(flam[i][1]-zF)<=0){ fl0=flam[i-1]; fl1=flam[i]; }
  if(!fl0){ fl0=[-113,-555]; fl1=[-110,-575]; } if(fl1[1]>fl0[1]){ var sc_=fl0; fl0=fl1; fl1=sc_; }      // la scritta si legge dal basso in alto
  var fq0=Pp(fl0), fq1=Pp(fl1), fm=Pp([lerp(fl0[0],fl1[0],(zF-fl0[1])/((fl1[1]-fl0[1])||1)),zF]), tFl=tx(dentroB,0,0,'ig-m-et','via Flaminia','middle');
  tFl.setAttribute('transform','translate('+xy(fm)+') rotate('+r1(Math.atan2(fq1[1]-fq0[1],fq1[0]-fq0[0])*180/Math.PI)+') translate(0,-7)');
  /* Saxa Rubra: fuori dalla pianta, verso nord lungo la Flaminia */
  var sxA=Pp([-104,-596]), sxB=[sxA[0]+4,pienoA?26:pb[1]+10], gSx=el('g',{'class':'ig-f'},pianta);
  el('path',{d:'M'+xy(sxA)+' L'+xy(sxB),'class':'ig-m-sx-linea'},gSx); el('path',{d:'M0 0 L-6 9 L6 9 Z','class':'ig-m-sx-punta',transform:'translate('+xy(sxB)+')'},gSx);
  var sxT=tx(gSx,sxB[0]+10,sxB[1]+12,'ig-m-sx','Saxa Rubra, circa nove miglia','start'), sxT2=tx(gSx,sxB[0]+10,sxB[1]+27,'ig-m-sx2','la battaglia, per Aurelio Vittore','start');
  if(sxB[0]+10+largo(sxT)>pb[0]+pb[2]-6){ [sxT,sxT2].forEach(function(q){ q.setAttribute('text-anchor','end'); q.setAttribute('x',r1(sxB[0]-10)); }); }
  var nd=[pb[0]+pb[2]-18,bq[1]+bq[3]-40]; var gN=el('g',{transform:'translate('+xy(nd)+')','class':'ig-m-nord'},pianta); el('path',{d:'M0 -12 L5 4 L0 0 L-5 4 Z'},gN); tx(gN,0,17,'ig-m-et','N','middle');
  var sc0=[pb[0]+14,bq[1]+bq[3]-14]; el('path',{d:'M'+xy(sc0)+' h'+r1(100*kp)+' M'+xy(sc0)+' v-4 M'+xy([sc0[0]+100*kp,sc0[1]])+' v-4','class':'ig-m-scala'},pianta); tx(pianta,sc0[0]+100*kp+6,sc0[1]+1,'ig-m-et','1 km','start');
  if(pienoA) veloDestra(pianta,defs,'ig-m-veloB',pb[2]-10,[W,H]); else el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:12,'class':'ig-m-cornice'},pianta);
  /* gli eserciti: blocchi di fanti (uno schema: numeri e posizioni non sono nelle fonti) */
  var dF=function(p){ var m=1e9; for(var i=1;i<TP.fiume.length;i++) m=Math.min(m,distSeg(p,TP.fiume[i-1],TP.fiume[i])); return m; };
  var ang=r1(Math.atan2(U[1],U[0])*180/Math.PI), giro=r1((Math.atan2(N[1],N[0])-Math.atan2(U[1],U[0]))*180/Math.PI), bw=Math.max(8,13.4*kp), bh=Math.max(5,8.6*kp), gE=el('g',null,gB), mass=[], cost=[], i, j;
  for(i=-4;i<=4;i++) for(j=0;j<2;j++){ var q=piu(B0,i*14+(j?7:0),26+j*12); if(dF(q)<12) continue; var g=el('g',{'class':'ig-m-blocco mass'},gE); truppa(el('g',{transform:'rotate('+giro+')'},g),'f',bh,bw); mass.push({g:g,p:q}); }
  for(i=-5;i<=5;i++) for(j=0;j<2;j++){ var c=i===-5||i===5, q2=piu(B0,i*13+(j?6:0),84+j*12), g2=el('g',{'class':'ig-m-blocco cost'+(c?' cav':'')},gE);
    truppa(el('g',{transform:'rotate('+r1(+giro+180)+')'},g2),c?'c':'f',c?bh*1.7:bh,c?bw*1.15:bw); cost.push({g:g2,p:q2,i:i}); }
  /* la rotta: punti che scorrono verso il ponte; una parte finisce in acqua, gli altri restano ammassati sulla riva davanti al ponte. Nessuno passa dall'altra parte: nessuna
     delle fonti lo racconta, e per Lattanzio il ponte era interrotto (26 novembre 2026; prima una parte passava il ponte verso sud) */
  var arco=[0]; for(i=1;i<TP.fiume.length;i++) arco.push(arco[i-1]+Math.hypot(TP.fiume[i][0]-TP.fiume[i-1][0],TP.fiume[i][1]-TP.fiume[i-1][1]));
  var s0=0, mB=1e9; for(i=1;i<TP.fiume.length;i++){ var a=TP.fiume[i-1], b=TP.fiume[i], dx=b[0]-a[0], dy=b[1]-a[1], l2=dx*dx+dy*dy, kk=clamp(((B0[0]-a[0])*dx+(B0[1]-a[1])*dy)/l2,0,1), d0=Math.hypot(a[0]+dx*kk-B0[0],a[1]+dy*kk-B0[1]); if(d0<mB){ mB=d0; s0=arco[i-1]+kk*Math.sqrt(l2); } }
  function sulFiume(s){ for(var i=1;i<arco.length;i++) if(arco[i]>=s){ var f=(s-arco[i-1])/(arco[i]-arco[i-1]); return [lerp(TP.fiume[i-1][0],TP.fiume[i][0],f),lerp(TP.fiume[i-1][1],TP.fiume[i][1],f)]; } return TP.fiume[TP.fiume.length-1]; }
  var Rr=caso(312), gP=el('g',{'class':'ig-m-folla'},gB), fuga=[], testaP=piu(B0,0,9);
  for(i=0;i<190;i++){ var m0=mass[Math.floor(Rr()*mass.length)], st=piu(m0.p,(Rr()-.5)*12,(Rr()-.5)*7), acqua=Rr()<.46, fine=acqua?sulFiume(s0+(Rr()-.5)*50):piu(B0,-4-Rr()*28,13+Rr()*24);      // la folla a monte della testa del ponte: a valle c'è il nome di Massenzio
    var vc=piu(testaP,(Rr()-.5)*8,6), t0=T.b2+300+Rr()*2600; fuga.push({c:el('circle',{r:r1(Math.max(1.3,1.9*kp)),'class':'ig-m-fuggiasco'},gP),a:Pp(st),v:Pp(vc),b:Pp(fine),t0:t0,t1:t0+1500+Rr()*1100,acqua:acqua,st:null}); }
  var mx=Pp(piu(B0,0,44)), mxV=Pp(testaP), mxF=Pp(sulFiume(s0+9));
  var gMx=el('g',{'class':'ig-m-massenzio'},gB); el('circle',{r:6.5},gMx); var tMx=tx(gMx,10,4,'ig-m-et-mx','Massenzio','start');
  var onda=el('circle',{cx:r1(mxF[0]),cy:r1(mxF[1]),r:5,'class':'ig-m-onda acqua'},gB);
  /* i nomi degli eserciti, accanto alle loro file */
  var mOv=Pp(piu(B0,64,30)), cOv=Pp(piu(B0,-80,96));
  var tM=tx(gB,0,0,'ig-m-et-es mass','Massenzio','end'), tC=tx(gB,0,0,'ig-m-et-es cost','Costantino','end');
  var aOvest=Pp(piu(B0,80,90))[0]-largo(tC)>pb[0]+6, mOvest=Pp(piu(B0,74,32))[0]-largo(tM)>pb[0]+6;
  if(!aOvest) tC.setAttribute('text-anchor','start'); if(!mOvest) tM.setAttribute('text-anchor','start');
  var gMi=el('g',{'class':'ig-f'},gB), lMi=Pp(piu(B0,-30,9)); var tAl=tx(gMi,lMi[0],lMi[1],'ig-m-alle','il Tevere alle spalle','middle');      // fra le file di Massenzio e il fiume (26 novembre 2026: a 13 toccava le file); 4 dicembre 2026: la scritta era finita dentro questo commento e non si disegnava più
  /* il pannello accanto: la data, la legenda, le parole delle fonti */
  var xL=oriz?pb[0]+pb[2]+30:pad, yL=oriz?pad+6:pb[1]+pb[3]+12, wL=oriz?W-xL-pad:W-2*pad, hL=oriz?H-2*pad:H-yL-4, gL=el('g',{'class':'ig-m-lato'},gB);
  if(sovr){ wL=136; hL=58; xL=pb[0]+pb[2]-wL-10; yL=pb[1]+46; el('rect',{x:r1(xL-8),y:r1(yL-6),width:wL+14,height:hL+6,rx:8,'class':'ig-m-sovr'},gL); }
  var piccolo=wL<260||hL<120;
  var dD=tx(gL,xL,yL+(piccolo?20:30),'ig-m-data','28 OTTOBRE 312'), fsD=piccolo?20:34; dD.style.fontSize=fsD+'px'; while(largo(dD)>wL-4&&fsD>15){ fsD-=1; dD.style.fontSize=fsD+'px'; }
  var yLg=yL+(piccolo?32:48); function voceLeg(x,y,cl,s){ var g=el('g',null,gL); truppa(el('g',{'class':'ig-m-leg '+cl,transform:'translate('+(x+8)+','+(y-5.5)+')'},g),'f',15,11); tx(g,x+22,y-1,'ig-m-leg-t',s); return g; }
  if(sovr){ voceLeg(xL,yLg,'cost','Costantino'); voceLeg(xL,yLg+17,'mass','Massenzio'); }
  else { voceLeg(xL,yLg+(piccolo?0:6),'cost','Costantino'); voceLeg(xL+(piccolo?110:130),yLg+(piccolo?0:6),'mass','Massenzio'); }
  var citaz=[], una=hL<240;
  if(!piccolo && !sovr && hL>=96){ var yc=yLg+(una?24:40), cw=Math.min(wL,440), yy=yc;
    var cita=function(y,q,chi,t){ var g=el('g',{'class':'ig-m-cita'},gL), fi=el('rect',{x:xL,y:y,width:3,height:10,rx:1.5,'class':'ig-m-cita-filo'},g), tq=el('text',{x:xL+14,y:y+17,'class':'ig-m-cita-t'},g), n=avvolgi(tq,q,cw-20,20);
      tx(g,xL+14,y+17+n*20+2,'ig-m-cita-chi',chi); fi.setAttribute('height',n*20+20); return {g:g,t:t,h:n*20+30}; };
    [['«con il Tevere alle spalle»','Panegirico del 313, 16',T.b1+900],['«nelle strettezze del ponte Milvio»','Panegirico del 313, 17',T.b2+600],
     ['«spinto dalla folla dei fuggiaschi, precipita nel Tevere»','Lattanzio, La morte dei persecutori 44, 9',T.b2+2600]].forEach(function(d){
      var c=cita(una?yc:yy,d[0],d[1],d[2]); if(!una && yy+c.h>yL+hL-44){ c.g.remove(); return; } citaz.push(c); yy+=c.h+16; });
    if(!una){ var avv=el('text',{x:xL,y:yL+hL-4,'class':'ig-m-avverte'},gL); avvolgi(avv,'La disposizione delle truppe e la fuga sono rappresentate in modo schematico: le fonti non precisano numeri né posizioni.',wL,15);
      var na=avv.childNodes.length; if(na>1) avv.setAttribute('y',r1(yL+hL-4-(na-1)*15)); }
  }

  /* ---------- il segno, nelle due versioni ---------- */
  var gS=el('g',{'class':'ig-atto'},svg), xS=oriz&&W-(pb[0]+pb[2]+30)-pad>=470?pb[0]+pb[2]+30:pad, sopraPianta=xS===pad;
  var rS=[xS,pad,W-xS-pad,H-2*pad], affianco=rS[2]>=rS[3]*1.25, cwS=affianco?(rS[2]-16)/2:rS[2], chS=affianco?rS[3]:(rS[3]-14)/2;
  function cartaSegno(x,y,w,h,tipo){
    var g=el('g',{'class':'ig-m-carta '+tipo},gS), sc=Math.min(w/300,h/300), notte=tipo==='lattanzio';
    el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),rx:14,fill:notte?'url(#ig-m-notte)':'url(#ig-m-giorno)','class':'ig-m-carta-fondo'},g);
    var ti=tx(g,x+16,y+26,'ig-m-c-tit',notte?'LATTANZIO':'EUSEBIO'), so=tx(g,x+16,y+43,'ig-m-c-sot',notte?'verso il 315 · La morte dei persecutori 44':'dopo il 337 · Vita di Costantino I 28');
    var top=56; if(largo(so)>w-28-(notte?30:0)){ so.textContent=''; avvolgi(so,notte?'verso il 315 · La morte dei persecutori 44':'dopo il 337 · Vita di Costantino I 28',w-28-(notte?30:0),14); top=56+14*(so.childNodes.length-1); }
    var o={g:g,linee:[]}, notaS=notte?'Il segno: schema dalla descrizione di Lattanzio.':'Nella Storia ecclesiastica (IX 9) nessuna visione.', nl=0;
    if(h>=230){ o.nota=el('text',{x:r1(x+16),y:0,'class':'ig-m-c-nota'},g); nl=avvolgi(o.nota,notaS,w-32,15); o.nota.setAttribute('y',r1(y+h-11-(nl-1)*15)); }
    var impila=(w-32)/2<150, foot=(nl?nl*15+10:0)+(impila?44:(h>=200?34:28)), cx=x+w/2, cy=y+top+(h-top-foot)/2, R0=Math.min((h-top-foot)/2-4,w*0.34);
    if(notte){
      var Rs=caso(7); for(var i=0;i<26;i++) el('circle',{cx:r1(x+12+Rs()*(w-24)),cy:r1(y+50+Rs()*(h*0.5)),r:r1(.6+Rs()*1.1),'class':'ig-m-stella'},g);
      var lr=Math.max(8,R0*0.15); el('path',{d:'M0 '+r1(-lr)+' A'+r1(lr)+' '+r1(lr)+' 0 1 1 0 '+r1(lr)+' A'+r1(lr*.72)+' '+r1(lr)+' 0 1 0 0 '+r1(-lr)+' Z','class':'ig-m-luna',transform:'translate('+r1(x+w-20-lr)+','+r1(y+22+lr)+')'},g);
      var ry=R0*0.95, rx=ry*0.64; o.scudo=el('g',{transform:'translate('+r1(cx)+','+r1(cy)+')','class':'ig-m-scudo'},g);
      el('ellipse',{rx:r1(rx+5),ry:r1(ry+5),'class':'ig-m-scudo-ombra'},o.scudo); el('ellipse',{rx:r1(rx),ry:r1(ry),fill:'url(#ig-m-scudo)','class':'ig-m-scudo-bordo'},o.scudo);
      el('ellipse',{rx:r1(rx-7),ry:r1(ry-7),'class':'ig-m-scudo-filo'},o.scudo);
      /* il segno: la X «piegata», con la cima ricurva (Lattanzio 44, 5): disegno schematico */
      [['M0 '+r1(-ry*.62)+' L0 '+r1(ry*.66)],['M'+r1(-rx*.58)+' '+r1(-ry*.12)+' L'+r1(rx*.58)+' '+r1(-ry*.12)],['M0 '+r1(-ry*.62)+' C'+r1(rx*.62)+' '+r1(-ry*.7)+' '+r1(rx*.62)+' '+r1(-ry*.24)+' 0 '+r1(-ry*.28)]].forEach(function(d){
        var p=el('path',{d:d[0],'class':'ig-m-segno-d'},o.scudo); scopri(p); o.linee.push(p); });
    } else {
      var A0=h-top-foot-4, Re=Math.max(20,Math.min(w*0.34,(A0-40)/1.75)), ys=y+top+16, cl=Re*0.46, cyc=ys+12+cl*0.78, sr=Re*0.42, sy=Math.min(cyc+cl*0.95+sr*1.15,y+h-foot-sr*1.05);
      el('circle',{cx:r1(cx),cy:r1(sy),r:r1(sr*2.4),fill:'url(#ig-m-sole)'},g);
      var raggi=el('g',{'class':'ig-m-raggi',transform:'translate('+r1(cx)+','+r1(sy)+')'},g); for(var q=0;q<16;q++){ var a=q/16*Math.PI*2; el('line',{x1:r1(Math.cos(a)*sr*1.25),y1:r1(Math.sin(a)*sr*1.25),x2:r1(Math.cos(a)*sr*(q%2?1.6:1.9)),y2:r1(Math.sin(a)*sr*(q%2?1.6:1.9))},raggi); }
      el('circle',{cx:r1(cx),cy:r1(sy),r:r1(sr),'class':'ig-m-sole'},g);
      o.croce=el('g',{transform:'translate('+r1(cx)+','+r1(cyc)+')','class':'ig-m-croce'},g);
      el('circle',{r:r1(cl*1.2),fill:'url(#ig-m-luce)'},o.croce); el('path',{d:'M0 '+r1(-cl*.75)+' V'+r1(cl*.85)+' M'+r1(-cl*.5)+' '+r1(-cl*.25)+' H'+r1(cl*.5),'class':'ig-m-croce-l'},o.croce);
      o.scritta=tx(g,cx,ys,'ig-m-vinci','CON QUESTO VINCI','middle');
    }
    var st=notte?['il sogno, la notte prima','il segno sugli scudi']:['la croce nel cielo, in marcia','poi il sogno'], yb=y+h-foot+16;
    o.passi=st.map(function(s,i){ var gg=el('g',{'class':'ig-m-passo'},g), xx=impila?x+16:x+16+i*(w-32)/2, yy=impila?yb-6+i*20:yb; el('circle',{cx:r1(xx+8),cy:r1(yy-4),r:8,'class':'ig-m-passo-n'},gg); tx(gg,xx+8,yy,'ig-m-passo-c',String(i+1),'middle'); var t=tx(gg,xx+21,yy,'ig-m-passo-t',s);
      if(!impila && largo(t)>(w-32)/2-26){ t.textContent=''; avvolgi(t,s,(w-32)/2-26,14); t.setAttribute('y',r1(yy-6)); [].forEach.call(t.childNodes,function(c){ c.setAttribute('x',r1(xx+21)); }); } return gg; });
    return o;
  }
  var kL=cartaSegno(rS[0],rS[1],cwS,chS,'lattanzio'), kE=cartaSegno(affianco?rS[0]+cwS+16:rS[0],affianco?rS[1]:rS[1]+chS+14,cwS,chS,'eusebio');

  /* ---------- C. tre ponti, tre racconti ---------- */
  /* Ogni carta è alta quanto il suo testo, misurato dopo avvolgi (23 novembre 2026: sul telefono la citazione di Lattanzio usciva dalla carta); fra opera e numero del passo
     uno spazio unificatore, perché il numero non vada a capo da solo */
  var gC=el('g',{'class':'ig-atto'},svg), riga=W/3>=210, gap=12, pW=riga?(W-2*pad-2*gap)/3:W-2*pad, disp=H-2*pad-(riga?0:2*gap), basso=!riga&&disp/3<175, frTw=.42, pHs=[];
  var TESTI=[['LATTANZIO','La morte dei persecutori\u00a044,\u00a09','Il ponte alle spalle di Massenzio viene tagliato. Nella fuga è «interrotto»: spinto dalla folla, Massenzio cade nel Tevere.'],
    ['EUSEBIO','Storia ecclesiastica\u00a0IX\u00a09','Un ponte di barche. Si spezza e affonda: prima Massenzio, poi le sue guardie.'],
    ['ZOSIMO','libro\u00a0II,\u00a015-16','Travi in due metà, unite al centro da ferri da togliere. Sotto il peso dei fuggiaschi le travi cedono: Massenzio e gli altri finiscono nel fiume.']];
  function righeDi(s,cl,w,lh){ var t=el('text',{x:0,y:0,'class':cl},gC); t.textContent=s; var n=1; if(largo(t)>w){ t.textContent=''; n=avvolgi(t,s,w,lh); } t.remove(); return n; }
  function serve(d,tw){ var nr=righeDi(d[1],'ig-m-c-sot dark',tw-4,13); return (nr>1?72:58)+(righeDi(d[2],'ig-m-pann-dida',tw-4,16)-1)*16+14; }
  if(riga) pHs=[disp,disp,disp];
  else if(basso){ var tw0, nec; [.42,.5,.58,.66].some(function(f){ frTw=f; tw0=Math.min(pW*f,f>.42?260:190); nec=TESTI.map(function(d){ return serve(d,tw0); }); return nec[0]+nec[1]+nec[2]<=disp; });
    var ex=Math.max(0,(disp-nec[0]-nec[1]-nec[2])/3); pHs=nec.map(function(n){ return n+ex; }); }
  else pHs=[disp/3,disp/3,disp/3];
  function pannello(i,chi,rif,dida){
    var pH=pHs[i], x=pad+(riga?i*(pW+gap):0), y=pad+(riga?0:pHs.slice(0,i).reduce(function(a,b){ return a+b+gap; },0)), g=el('g',{'class':'ig-m-pann'},gC);
    el('rect',{x:r1(x),y:r1(y),width:r1(pW),height:r1(pH),rx:12,'class':'ig-m-pann-fondo'},g);
    var tw=basso?Math.min(pW*frTw,frTw>.42?260:190):pW-24;
    tx(g,x+12,y+(basso?22:24),'ig-m-c-tit dark',chi); var r=tx(g,x+12,y+(basso?38:41),'ig-m-c-sot dark',rif); if(largo(r)>tw-4){ r.textContent=''; avvolgi(r,rif,tw-4,13); }
    var lh=basso?16:18, dd=el('text',{x:r1(x+12),y:0,'class':'ig-m-pann-dida'},g), nd=avvolgi(dd,dida,tw-4,lh), yd=basso?y+(r.childNodes.length>1?72:58):y+pH-14-(nd-1)*lh;
    dd.setAttribute('y',r1(yd)); var top=y+(r.childNodes.length>1?62:50), bx=basso?[x+tw+14,y+8,pW-tw-22,pH-16]:[x+12,top,pW-24,yd-lh-6-top];
    var cp=el('clipPath',{id:'ig-m-pc'+i},defs); el('rect',{x:r1(bx[0]),y:r1(bx[1]),width:r1(bx[2]),height:r1(bx[3]),rx:8},cp);
    var dis=el('g',{'clip-path':'url(#ig-m-pc'+i+')'},g); return {g:g,b:bx,d:dis};
  }
  /* il fiume visto di fianco: le rive, l'acqua, il piano del ponte a quota yd */
  function fiumeLato(P,o){
    var b=P.b, x=b[0], y=b[1], w=b[2], h=b[3], yw=y+h*0.64, yd=y+h*0.42, xa=x+w*0.13, xb=x+w*0.87;
    el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(h),fill:'url(#ig-m-cielo)'},P.d);
    el('path',{d:'M'+r1(x)+' '+r1(yd-h*.05)+' Q'+r1(x+w*.25)+' '+r1(yd-h*.16)+' '+r1(x+w*.5)+' '+r1(yd-h*.08)+' T'+r1(x+w)+' '+r1(yd-h*.1)+' L'+r1(x+w)+' '+r1(yw)+' L'+r1(x)+' '+r1(yw)+' Z','class':'ig-m-colli'},P.d);
    el('rect',{x:r1(x),y:r1(yw),width:r1(w),height:r1(y+h-yw),fill:'url(#ig-m-acqua)'},P.d); el('line',{x1:r1(x),x2:r1(x+w),y1:r1(yw+.5),y2:r1(yw+.5),'class':'ig-m-pelo'},P.d);
    for(var q=0;q<3;q++){ var yy=yw+8+q*((y+h-yw-8)/3), dd='M'+r1(x)+' '+r1(yy); for(var xx=x;xx<x+w+20;xx+=18) dd+=' q4.5 -2.2 9 0 t9 0'; el('path',{d:dd,'class':'ig-onda',style:'opacity:'+(.22-q*.05)},P.d); }
    el('path',{d:'M'+r1(x)+' '+r1(yd+2)+' L'+r1(xa)+' '+r1(yd+2)+' L'+r1(xa+w*0.1)+' '+r1(y+h)+' L'+r1(x)+' '+r1(y+h)+' Z','class':'ig-m-riva'},P.d);
    el('path',{d:'M'+r1(x+w)+' '+r1(yd+2)+' L'+r1(xb)+' '+r1(yd+2)+' L'+r1(xb-w*0.1)+' '+r1(y+h)+' L'+r1(x+w)+' '+r1(y+h)+' Z','class':'ig-m-riva'},P.d);
    el('path',{d:'M'+r1(x)+' '+r1(yd+2)+' H'+r1(xa)+' M'+r1(xb)+' '+r1(yd+2)+' H'+r1(x+w),'class':'ig-m-erba'},P.d);
    var et=tx(P.d,x+w-8,y+15,'ig-m-schema','schema','end');
    return {x:x,y:y,w:w,h:h,yw:yw,yd:yd,xa:xa,xb:xb};
  }
  var P1=pannello(0,TESTI[0][0],TESTI[0][1],TESTI[0][2]), P2=pannello(1,TESTI[1][0],TESTI[1][1],TESTI[1][2]), P3=pannello(2,TESTI[2][0],TESTI[2][1],TESTI[2][2]);
  var f1=fiumeLato(P1), f2=fiumeLato(P2), f3=fiumeLato(P3), th=Math.max(4,f1.h*0.045), hu=Math.max(8,f1.h*0.12);
  /* I tre ponti mostrano solo ciò che ogni passo racconta, e ogni figura fa una strada sola: chi cade nel fiume resta nel fiume, nessuno passa un ponte rotto (26 novembre 2026,
     l'utente: «omini cadono in acqua e poi tornano ad andare dall'altra sul ponte rotto? Impossibile»; prima le figure giravano in tondo e, nella versione di Zosimo, dopo la caduta
     riprendevano a camminare sulle travi). Passi riletti lo stesso giorno:
     - Lattanzio 44, 9 (latino, The Latin Library): «Pons a tergo eius scinditur» quando Massenzio scende in campo, prima della rotta; poi «in fugam versus properat ad pontem, qui
       interruptus erat, ac multitudine fugientium pressus in Tiberim deturbatur». Qui: il tratto di mezzo cade per primo; i fuggiaschi si fermano ammassati al bordo del vuoto;
       Massenzio, davanti, spinto dalla folla, cade nel Tevere. Nessun altro cade: Lattanzio non lo dice.
     - Eusebio, Storia ecclesiastica IX 9, 5-7 (traduzione inglese di A. C. McGiffert, 1890, New Advent): il ponte di barche fatto da Massenzio; «the bridge over the river being broken,
       the passageway settled down, immediately the boats with the men disappeared in the depths», lui per primo, poi gli scudieri. Qui: Massenzio e le sue guardie sul ponte, il piano
       si spezza e si abbassa, le barche affondano, Massenzio per primo e poi le guardie spariscono nell'acqua.
     - Zosimo II 15-16 (traduzione inglese di Londra, 1814, tertullian.org): le travi in due metà, con i ferri da togliere quando l'esercito di Costantino fosse sulla giuntura (era il
       piano: che qualcuno li abbia tolti non è detto); gli uomini di Massenzio fuggono «over the bridge into the city», «The beams not being strong enough to bear so great a weight,
       they broke», e Massenzio «with the others, was carried with the stream». Qui: i ferri restano al loro posto, le travi cedono sotto la folla, tutti quelli che ci sono sopra
       cadono nel fiume e ci restano. */
  /* 1. Lattanzio: un piano su pile; il tratto di mezzo è tagliato prima della fuga */
  var L1={}, m1=(f1.xa+f1.xb)/2, g1=(f1.xb-f1.xa)*0.11;
  [f1.xa+(f1.xb-f1.xa)*0.28,f1.xa+(f1.xb-f1.xa)*0.72].forEach(function(px){ el('rect',{x:r1(px-th*.6),y:r1(f1.yd),width:r1(th*1.2),height:r1(f1.y+f1.h-f1.yd),'class':'ig-m-pila'},P1.d); });
  el('rect',{x:r1(f1.xa-4),y:r1(f1.yd-th),width:r1(m1-g1-f1.xa+4),height:r1(th),'class':'ig-m-piano'},P1.d); el('rect',{x:r1(m1+g1),y:r1(f1.yd-th),width:r1(f1.xb+4-m1-g1),height:r1(th),'class':'ig-m-piano'},P1.d);
  L1.pezzo=el('rect',{x:r1(m1-g1),y:r1(f1.yd-th),width:r1(2*g1),height:r1(th),'class':'ig-m-piano rotto'},P1.d);
  L1.spruzzo=el('ellipse',{cx:r1(m1),cy:r1(f1.yw+2),rx:r1(g1*1.6),ry:4,'class':'ig-m-spruzzo'},P1.d);
  /* 2. Eusebio: barche affiancate sotto un piano di passaggio, in due metà che si spezzano al centro */
  var L2={barche:[]}, nb=riga?6:8, sp2=(f2.xb-f2.xa)/(nb+0.2), yb2=f2.yw+2, bl=sp2*0.92, bh2=Math.max(6,f2.h*0.09), m2=(f2.xa+f2.xb)/2;
  for(i=0;i<nb;i++){ var bx2=f2.xa+sp2*(i+0.6), gb=el('g',{'class':'ig-m-barca'},P2.d);
    el('path',{d:'M'+r1(-bl/2)+' '+r1(-bh2*.55)+' Q'+r1(-bl*.42)+' '+r1(bh2*.6)+' 0 '+r1(bh2*.6)+' Q'+r1(bl*.42)+' '+r1(bh2*.6)+' '+r1(bl/2)+' '+r1(-bh2*.55)+' Z','class':'ig-m-scafo'},gb);
    el('line',{x1:0,y1:r1(-bh2*.55),x2:0,y2:r1(-(yb2-f2.yd)+th*.2),'class':'ig-m-palo'},gb); L2.barche.push({g:gb,x:bx2,f:i*1.3,d:Math.abs(bx2-m2)}); }
  L2.sx=el('rect',{x:r1(f2.xa-4),y:r1(f2.yd-th),width:r1(m2-f2.xa+4),height:r1(th),'class':'ig-m-piano'},P2.d); L2.dx=el('rect',{x:r1(m2),y:r1(f2.yd-th),width:r1(f2.xb+4-m2),height:r1(th),'class':'ig-m-piano'},P2.d);
  L2.spruzzo=el('ellipse',{cx:r1(m2),cy:r1(f2.yw+2),rx:r1((f2.xb-f2.xa)*0.2),ry:4,'class':'ig-m-spruzzo'},P2.d);
  /* 3. Zosimo: due metà su cavalletti, unite da ferri al centro; le travi cedono sotto il peso */
  var L3={}, m3=(f3.xa+f3.xb)/2;
  [f3.xa+(f3.xb-f3.xa)*0.16,f3.xb-(f3.xb-f3.xa)*0.16].forEach(function(px){ el('path',{d:'M'+r1(px-th*1.6)+' '+r1(f3.y+f3.h)+' L'+r1(px)+' '+r1(f3.yd)+' L'+r1(px+th*1.6)+' '+r1(f3.y+f3.h),'class':'ig-m-cavalletto'},P3.d); });
  L3.sx=el('g',null,P3.d); el('rect',{x:r1(f3.xa-4),y:r1(f3.yd-th),width:r1(m3-f3.xa+4),height:r1(th),'class':'ig-m-piano'},L3.sx);
  L3.dx=el('g',null,P3.d); el('rect',{x:r1(m3),y:r1(f3.yd-th),width:r1(f3.xb+4-m3),height:r1(th),'class':'ig-m-piano'},L3.dx);
  L3.ferri=el('g',{'class':'ig-m-ferri'},P3.d); L3.alone=el('circle',{cx:r1(m3),cy:r1(f3.yd-th/2),r:r1(th*3.2),'class':'ig-m-ferri-luce'},L3.ferri);
  L3.chiodi=[-1,1].map(function(s){ var g=el('g',null,L3.ferri); el('rect',{x:r1(m3+s*th*0.9-th*.35),y:r1(f3.yd-th*1.8),width:r1(th*.7),height:r1(th*2.6),rx:1,'class':'ig-m-ferro'},g); return g; });
  L3.spruzzo=el('ellipse',{cx:r1(m3),cy:r1(f3.yw+2),rx:r1((f3.xb-f3.xa)*0.16),ry:4,'class':'ig-m-spruzzo'},P3.d);
  /* gli uomini sui tre ponti: ognuno una strada sola, da sinistra (la riva della battaglia) verso destra (la città); la prima figura di ogni gruppo, in porpora, è Massenzio */
  function fuggiaschi(P,n,mx){ var a=[]; for(var q=0;q<n;q++) a.push({o:omino(P.d,hu,q===mx?'porpora':'mass'),k:q,mx:q===mx}); return a; }
  function nome(P,x,y){ var t=tx(P.d,x,y,'ig-m-et ig-m-et-mxp','Massenzio','middle'); return t; }
  /* la materia: assi e pali di legno, rive di terra, colline lontane (disegno; le fonti dicono solo come i ponti cedono) */
  var as=el('pattern',{id:'ig-m-assi',width:7,height:40,patternUnits:'userSpaceOnUse'},defs); el('rect',{width:7,height:40,fill:'#9A7148'},as); el('rect',{width:3.2,height:40,fill:'#A98055'},as); el('path',{d:'M6.6 0V40',stroke:'#5A3E24','stroke-width':.9},as);
  grad(defs,'ig-m-palog',[[0,'#A9825A'],[.4,'#8A6743'],[1,'#533B24']],{x1:0,y1:0,x2:1,y2:0}); grad(defs,'ig-m-rivag',[[0,'#B9A56F'],[.18,'#A48A5B'],[1,'#6C5638']]); grad(defs,'ig-m-collig',[[0,'#C4CBA6'],[1,'#E3DCC0']]); grad(defs,'ig-m-scafog',[[0,'#8A6238'],[1,'#3F2A18']]);
  [['.ig-m-piano','ig-m-assi'],['.ig-m-pila','ig-m-palog'],['.ig-m-riva','ig-m-rivag'],['.ig-m-colli','ig-m-collig'],['.ig-m-scafo','ig-m-scafog']].forEach(function(q){ [].forEach.call(gC.querySelectorAll(q[0]),function(e){ e.style.fill='url(#'+q[1]+')'; }); });
  var U1=fuggiaschi(P1,6,0), U2=fuggiaschi(P2,5,0), U3=fuggiaschi(P3,7,3);
  var sp1=hu*.42, orlo1=m1-g1-hu*.22, sp2b=hu*.5, x2F=f2.xa+(f2.xb-f2.xa)*0.6, x3F=m3+(f3.xb-m3)*0.6, x3B=f3.xa+(f3.xb-f3.xa)*0.1, sp3=(x3F-x3B)/6;
  var N1=nome(P1,m1,Math.min(f1.yw+hu*.55+21,f1.y+f1.h-5)), N2=nome(P2,x2F,f2.yw+18), N3=nome(P3,m3,Math.min(f3.yw+hu*.55+21,f3.y+f3.h-5));
  function suPonte(x,f){ return x<f.xa-4||x>f.xb+4?f.yd+2:f.yd-th; }      // i piedi: sulla riva o sul piano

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
    /* A */
    var vA=t>=300&&t<T.b1-250; cls(gA,'vis',vA);
    var z=lerp(1,3.4,E.io(fase(t,T.b1-2400,T.b1-300))); fissa(zoom,'transform',z>1.001?'translate('+r1(Rm[0])+','+r1(Rm[1])+') scale('+Math.round(z*1000)/1000+') translate('+r1(-Rm[0])+','+r1(-Rm[1])+')':'');
    for(var cz in citta) if(citta[cz].posto) fissa(citta[cz],'transform','translate('+citta[cz].posto+')'+(z>1.001?' scale('+Math.round(1000/Math.pow(z,.92))/1000+')':''));      // mentre la carta stringe su Roma punti e nomi restano della loro grandezza (23 dicembre 2026: diventavano enormi)
    var testaP=null;
    tratti.forEach(function(o){ var f=E.io(fase(t,o.t0,o.t1)); if(o.schema){ var n=Math.round(f*(o.pt.length-1)); o.pt.forEach(function(c,ii){ cls(c,'vis',f>0&&ii<=n); }); } else traccia(o.p,f);
      if(t>=o.t0&&t<=o.t1+250) testaP=puntoA(o.p,o.L*f); });
    if(testaP) fissa(testa,'transform','translate('+xy(testaP)+')'); cls(testa,'vis',!!testaP);
    idsR.forEach(function(c,ii){ cls(citta[c],'vis',t>=arrivo[ii]-150); cls(citta[c],'ora',t>=arrivo[ii]&&t<arrivo[ii]+900); });
    cls(citta.aquileia,'vis',t>=T.a3+1800); cls(anello,'vis',t>=orari[4][1]+200); cls(pulsa,'vis',t>=orari[8][1]); cls(avvA,'vis',t>=T.a1+800);
    var ri=-1; REG.forEach(function(r,ii){ if(t>=r.t) ri=ii; });
    if(modo==='righe'){ righe.forEach(function(r,ii){ cls(r.g,'vis',ii<=ri); cls(r.g,'ora',ii===ri); }); cls(luceR,'vis',ri>=0); if(ri>=0) fissa(luceR,'transform','translate(0,'+r1(righe[ri].y)+')'); }
    else if(scheda){ var r=REG[Math.max(0,ri)]; cls(scheda.g,'vis',ri>=0); cls(scheda.g,'tenue',ri>=0&&!!r.tipo);
      if(scheda.ri!==ri){ scheda.ri=ri; [[scheda.n,ri>=0?r.n:'',26],[scheda.no,ri>=0?r.nota:'',19],[scheda.f,ri>=0?r.f:'',15]].forEach(function(q){ q[0].textContent=''; q[0]._n=q[1]?avvolgi(q[0],q[1],lb[2],q[2]):0; });
        scheda.no.setAttribute('y',r1(lb[1]+22+(scheda.n._n-1)*26+22)); [].forEach.call(scheda.no.childNodes,function(c){ c.setAttribute('x',r1(lb[0])); });
        scheda.f.setAttribute('y',r1(+scheda.no.getAttribute('y')+(Math.max(1,scheda.no._n)-1)*19+(scheda.no._n?20:0))); [].forEach.call(scheda.f.childNodes,function(c){ c.setAttribute('x',r1(lb[0])); }); }
      if(scheda.tr){ var nomi=REG.slice(0,ri).map(function(q){ return q.n; }), s=''; for(var jj=nomi.length;jj>0;jj--){ var prova=(jj<nomi.length?'… ':'')+nomi.slice(nomi.length-jj).join(' · '); scrivi(scheda.tr,prova); if(largo(scheda.tr)<=lb[2]){ s=prova; break; } } scrivi(scheda.tr,s); } }
    /* B */
    var vB=t>=T.b1-500&&t<T.c1-300&&!(sopraPianta&&t>=T.s1-200); cls(gB,'vis',vB); cls(pianta,'via',t>=T.s1-200&&sopraPianta); cls(gL,'via',t>=T.s1-200);
    var av=E.io(fase(t,T.b1+300,T.b1+2600)), ra=E.io(fase(t,T.b2,T.b2+3400));
    mass.forEach(function(m,ii){ var q=Pp(m.p); fissa(m.g,'transform','translate('+xy(q)+') rotate('+ang+')'); cls(m.g,'vis',t>=T.b1+200+ii*40); cls(m.g,'rotto',t>=T.b2+200); });
    cost.forEach(function(c,ii){ var off=lerp(70,0,av)+(-40)*ra, q=Pp(piu(c.p,0,off)); fissa(c.g,'transform','translate('+xy(q)+') rotate('+ang+')'); cls(c.g,'vis',t>=T.b1+300); });
    var lm=Pp(piu(B0,mOvest?74:-70,32)), lc=Pp(piu(B0,aOvest?80:-78,90+lerp(70,0,av)-40*ra));
    fissa(tM,'x',r1(lm[0])); fissa(tM,'y',r1(lm[1]+4)); fissa(tC,'x',r1(lc[0])); fissa(tC,'y',r1(lc[1]+4));
    cls(tM,'vis',t>=T.b1+800&&t<T.b2+600); cls(tC,'vis',t>=T.b1+1200);
    cls(gSx,'vis',t>=T.b1+1800); cls(gMi,'vis',t>=T.b1+1400&&t<T.b2+400);
    fuga.forEach(function(f){ var p=fase(t,f.t0,f.t1), st=p<=0?'':p<1?'va':f.acqua?'giu':'via';
      if(p>0&&p<1){ var e=E.io(p), u=1-e, x=u*u*f.a[0]+2*u*e*f.v[0]+e*e*f.b[0], y=u*u*f.a[1]+2*u*e*f.v[1]+e*e*f.b[1]; fissa(f.c,'cx',r1(x)); fissa(f.c,'cy',r1(y)); }
      else if(p>=1){ fissa(f.c,'cx',r1(f.b[0])); fissa(f.c,'cy',r1(f.b[1])); }
      if(f.st!==st){ f.st=st; f.c.setAttribute('class','ig-m-fuggiasco '+st+(f.acqua?' acq':'')); } });
    var pm=fase(t,T.b2+600,T.b2+3600), mp=pm<.7?[lerp(mx[0],mxV[0],E.io(pm/.7)),lerp(mx[1],mxV[1],E.io(pm/.7))]:[lerp(mxV[0],mxF[0],E.io((pm-.7)/.3)),lerp(mxV[1],mxF[1],E.io((pm-.7)/.3))];
    fissa(gMx,'transform','translate('+xy(mp)+')'); cls(gMx,'vis',t>=T.b1+900); cls(tMx,'via',t<T.b2+200); cls(gMx,'annega',pm>=1); scrivi(tMx,pm>=1?'Massenzio annega':'Massenzio');
    fissa(tMx,'x',pm>=1?'-10':'10'); fissa(tMx,'y',pm>=1?'-9':'4'); fissa(tMx,'text-anchor',pm>=1?'end':'start');      // annegato, il nome va a sinistra e in alto: a destra copriva il ponte
    cls(onda,'vis',pm>=1&&t<T.s1); citaz.forEach(function(c,ii){ cls(c.g,'vis',t>=c.t&&(!una||ii===citaz.length-1||t<citaz[ii+1].t)); });
    /* il segno */
    cls(gS,'vis',t>=T.s1&&t<T.c1-300);
    cls(kL.g,'vis',t>=T.s1); kL.linee.forEach(function(p,ii){ traccia(p,E.io(fase(t,T.s1+900+ii*700,T.s1+1700+ii*700))); });
    kL.passi.forEach(function(p,ii){ cls(p,'vis',t>=T.s1+600+ii*2600); }); if(kL.nota) cls(kL.nota,'vis',t>=T.s1+3200);
    cls(kE.g,'vis',t>=T.s2); cls(kE.croce,'vis',t>=T.s2+900); cls(kE.scritta,'vis',t>=T.s2+1900); kE.passi.forEach(function(p,ii){ cls(p,'vis',t>=T.s2+700+ii*3000); }); if(kE.nota) cls(kE.nota,'vis',t>=T.s2+4200);
    cls(kL.g,'pieno',t<T.s2); cls(kE.g,'pieno',t>=T.s2);
    /* C */
    cls(gC,'vis',t>=T.c1-300&&t<T.d1-300); cls(P1.g,'vis',t>=T.c1-300); cls(P2.g,'vis',t>=T.c2-300); cls(P3.g,'vis',t>=T.c3-300);
    cls(P1.g,'ora',t<T.c2); cls(P2.g,'ora',t>=T.c2&&t<T.c3); cls(P3.g,'ora',t>=T.c3);
    /* 1. Lattanzio: il taglio, poi la folla che si ferma al bordo, poi Massenzio spinto giù */
    var ft=fase(t,T.c1+300,T.c1+1300), e1=E.io(ft); fissa(L1.pezzo,'transform',ft>0?'translate(0,'+r1(e1*(f1.yw-f1.yd+6))+') rotate('+r1(e1*24)+' '+r1(m1)+' '+r1(f1.yd)+')':''); cls(L1.pezzo,'giu',ft>=1);
    var spinta=E.io(fase(t,T.c1+3500,T.c1+4200)), giu1=E.io(fase(t,T.c1+3700,T.c1+4500));
    cls(L1.spruzzo,'vis',ft>=.95&&t<T.c1+2200 || giu1>=.95&&t<T.c1+5600);
    U1.forEach(function(u){ var k=u.k, a=f1.x-hu*(.6+k*.55), b=orlo1-k*sp1, c=E.io(fase(t,T.c1+1400+k*110,T.c1+3200+k*60)), x=lerp(a,b,c), y=suPonte(x,f1), rot=0;
      if(!u.mx) x+=spinta*sp1*.45;      // la folla preme in avanti di mezzo passo, senza passare il bordo
      else if(giu1>0){ x=lerp(b,m1-g1*.25,giu1); y=lerp(f1.yd-th,f1.yw+hu*.55,giu1); rot=giu1*80; }
      fissa(u.o,'transform','translate('+r1(x)+','+r1(y)+')'+(rot?' rotate('+r1(rot)+')':'')); cls(u.o,'vis',t>=T.c1+1300&&c>0&&t<T.d1); cls(u.o,'acqua',u.mx&&giu1>=1); });
    cls(N1,'vis',giu1>=1&&t<T.d1);
    /* 2. Eusebio: Massenzio e le guardie sul ponte di barche; il piano si spezza e si abbassa, le barche affondano con gli uomini, Massenzio per primo */
    var tb2=(t-T.c2)/1000, rompe2=E.io(fase(t,T.c2+2000,T.c2+2600)), ang2=rompe2*9, sl2=Math.tan(ang2*Math.PI/180), ond=1-rompe2;
    L2.barche.forEach(function(b){ var af=E.io(fase(t,T.c2+2200+b.d*3,T.c2+3500+b.d*3)); fissa(b.g,'transform','translate('+r1(b.x)+','+r1(yb2+Math.sin(tb2*2.2+b.f)*1.2*ond+af*(f2.y+f2.h-yb2)*.62)+')'); cls(b.g,'affonda',af>=.5); });
    var giuP=E.io(fase(t,T.c2+2300,T.c2+3600)), dyP=giuP*(f2.y+f2.h-f2.yd)*.75;      // il piano scende con le barche («the passageway settled down»)
    fissa(L2.sx,'transform',rompe2>0?'translate(0,'+r1(dyP)+') rotate('+r1(ang2)+' '+r1(f2.xa)+' '+r1(f2.yd)+')':'translate(0,'+r1(Math.sin(tb2*2.2)*0.6)+')'); fissa(L2.dx,'transform',rompe2>0?'translate(0,'+r1(dyP)+') rotate('+r1(-ang2)+' '+r1(f2.xb)+' '+r1(f2.yd)+')':'translate(0,'+r1(Math.sin(tb2*2.2)*0.6)+')');
    cls(L2.sx,'affonda',giuP>=.5); cls(L2.dx,'affonda',giuP>=.5);
    cls(L2.spruzzo,'vis',rompe2>=.9&&t<T.c2+4200);
    U2.forEach(function(u){ var k=u.k, a=f2.x-hu*(.6+k*.5), b=x2F-k*sp2b, c=E.io(fase(t,T.c2+300+k*100,T.c2+1900)), x=lerp(a,b,c), y=suPonte(x,f2), af=E.io(fase(t,T.c2+2400+k*260,T.c2+3200+k*260));
      if(rompe2>0) y+=(x<m2?(x-f2.xa):(f2.xb-x))*sl2;
      y+=dyP+af*hu*.6; fissa(u.o,'transform','translate('+r1(x)+','+r1(y)+')'); cls(u.o,'vis',t>=T.c2+300&&c>0&&t<T.d1); cls(u.o,'giu',af>=.7); });
    cls(N2,'vis',t>=T.c2+2600&&t<T.c2+4300);      // il nome segna dove va a fondo, finché dura il suo quadro
    /* 3. Zosimo: la folla sul ponte, le travi cedono sotto il peso, tutti quelli sopra cadono nel fiume (i ferri restano al loro posto: nessuno li toglie) */
    var fc=E.io(fase(t,T.c3+2400,T.c3+3000)), slc=Math.tan(fc*32*Math.PI/180);
    cls(L3.alone,'vis',t>=T.c3+700&&t<T.c3+2000); L3.chiodi.forEach(function(c){ cls(c,'via',fc>.3); });
    fissa(L3.sx,'transform',fc>0?'rotate('+r1(fc*32)+' '+r1(f3.xa)+' '+r1(f3.yd)+')':''); fissa(L3.dx,'transform',fc>0?'rotate('+r1(-fc*32)+' '+r1(f3.xb)+' '+r1(f3.yd)+')':''); cls(L3.spruzzo,'vis',fc>=.95&&t<T.c3+4400);
    var pM=null;
    U3.forEach(function(u){ var k=u.k, b=x3F-k*sp3, a=b-(f3.xb-f3.xa)*.75, x=lerp(a,b,fase(t,T.c3+300,T.c3+2400)), y=suPonte(x,f3), fd=E.io(fase(t,T.c3+2800+k*80,T.c3+3500+k*80)), rot=0;
      if(fc>0) y+=Math.max(0,x<m3?(x-f3.xa):(f3.xb-x))*slc;
      if(fd>0){ var xd=m3+(x-m3)*.72; rot=fd*(x<m3?80:-80); x=lerp(x,xd,fd); y=lerp(y,f3.yw+hu*(.45+.12*(k%2)),fd); }
      if(u.mx) pM=x;
      fissa(u.o,'transform','translate('+r1(x)+','+r1(y)+')'+(rot?' rotate('+r1(rot)+')':'')); cls(u.o,'vis',t>=T.c3+300&&t<T.d1); cls(u.o,'acqua',fd>=1); });
    if(pM!=null) fissa(N3,'x',r1(pM)); cls(N3,'vis',t>=T.c3+3600&&t<T.d1);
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
    url=Rd.domElement.toDataURL('image/jpeg',.88);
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
  var tok=++scattiTok, i=0, dpr=Math.min(2,window.devicePixelRatio||1), f=Math.min(dpr,Math.sqrt(1800000/Math.max(1,w*h))), pw=Math.max(64,Math.round(w*f)), ph=Math.max(64,Math.round(h*f));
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
    ["126","La sala rotonda misura 56 metri di diametro; al centro della cupola si trova un'apertura circolare (oculo) di 9 metri. Davanti all'edificio sorge un portico di sedici colonne di granito: otto grigie in facciata, otto rosa dietro."],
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
  var T=[1400,4600,8600,13200,17600,22000,27600,32600,37000], tFin=T[8]+5200;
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
  fotogrammi('pantheon',ANNI,posa,Math.round(fb[2]),Math.round(fb[3]),[['cupola',-70,6.2,-68],['croce',-70,4.8,-73.2],['portico',-71.2,3,-73.3],['rotonda',-72.6,3.6,-67]],function(i,r){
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
    scrivi(didaT,conFoto?'La città di questa pagina, anno '+ETI[fq]:''); if(conFoto) fissa(didaR,'width',r1(largo(didaT)+20)); cls(didaF,'vis',conFoto&&t>=T[2]-200&&!vPD);      // nel prima e dopo le due foto hanno già i loro anni: la didascalia li copriva (25 novembre 2026)
    var P2=conFoto?punti:alz.punti; function F(nome,chiave,da,a){ var f=fum[nome], q=P2[chiave]; cls(f,'vis',!!q&&t>=da&&t<a&&!fin); if(q) f.metti(q); }
    F('rotonda','rotonda',T[2]+300,T[2]+2600); F('portico','portico',T[2]+900,T[2]+3600); F('cupola','cupola',T[2]+1400,T[3]-200);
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
  fasi:[["Il Foro","Nel Foro romano sorge la Curia, l'edificio in cui si riunisce il Senato. Qui è rappresentata come appare nel modello della città nel 300, dopo la ricostruzione."],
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
  fonte:"Tappe del 293, del 357, del 384, del 394 e del 630, schede del Foro e di Sant'Adriano e voci di Simmaco (Relazione III 8 e 10), di Ambrogio (Lettera 18, 8 e 32, nel latino annotato fra le fonti della pagina: traduzione nostra) e del Liber Pontificalis (vita di Onorio I) in questa pagina; per Eugenio e Paolino di Milano la tappa del 394 e il suo riquadro degli storici, che dice che le fonti divergono. L'incendio «di Carino», la ricostruzione di Diocleziano, le misure (25,20 per 17,61 metri), i contrafforti, il marmo e lo stucco della facciata, la scala, la porta di 5,90 metri, le tre finestre, l'abside di Onorio I e il trasferimento delle porte al Laterano a opera di Borromini vengono dalla voce «Curia Iulia» di Platner e Ashby (1929). L'altare fu rimesso «probabilmente» sotto Giuliano: le fonti non precisano quando. Dopo i Goti la Curia «rimase abbandonata» per Hülsen (Il Foro Romano, 1905) ed era ancora «sostanzialmente intatta» nel VI secolo per Augenti (1999). La facciata è uno schema: l'altezza dell'aula, la forma dei contrafforti, il numero dei gradini e la grandezza delle finestre sono scelte ricostruttive, come nel modello della città in 3D; le statue sul frontone non sono disegnate (le mostra solo un disegno del Cinquecento; sulle monete la Curia di Augusto ha in cima una Vittoria) e la croce è indicativa; l'incendio e il cantiere sono disegni; la Curia di prima del 283 è un contorno, con davanti il portico ricostruito da Fatucci (2009), che è un'ipotesi. L'altare raffigurato è generico. Le immagini sono fotogrammi della città in 3D di questa pagina negli anni indicati." };
function disegnaCuria(svg,S,W,H){
  var oriz=W/H>=1.15, pad=oriz?18:12, defs=el('defs',null,svg), fasi=CURIA.fasi;
  var T=[1400,5200,8600,12600,17600,22400,27400,31000,34400,41000,47000,51200,56800,61400], tFin=T[13]+6200;      // 14 quadri dal 26 novembre 2026: il secondo 357 e il 392-394 vengono da «L'altare della Vittoria»
  var fb, rb, cb, rib=oriz?66:70;
  if(oriz){ var fw=Math.round(W*(W<700?0.6:0.62)); fb=[pad,pad,fw,H-2*pad-rib-8]; rb=[pad,H-pad-rib,fw,rib]; cb=[pad+fw+24,pad+4,W-(pad+fw+24)-pad,H-2*pad-4]; }
  else { var fh=Math.round(Math.min(H*0.56,(W-2*pad)*0.95)); fb=[pad,pad,W-2*pad,fh]; rb=[pad,H-rib-2,W-2*pad,rib]; cb=[pad,fb[1]+fh+12,W-2*pad,rb[1]-(fb[1]+fh+12)-6]; }
  grad(defs,'ig-c-cielo',[[0,'#FBF6EC'],[1,'#EADFC9']]); grad(defs,'ig-c-bronzo',[[0,'#8C6A3A'],[.5,'#B48A4A'],[1,'#6F5129']],{x1:0,y1:0,x2:1,y2:0});
  grad(defs,'ig-c-fuoco',[[0,'#FFF6DA'],[.35,'#FFD36A'],[.75,'#F0782E'],[1,'#C2381C',.85]],{x1:0,y1:1,x2:0,y2:0});
  var clip=el('clipPath',{id:'ig-c-clip'},defs); el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],rx:12},clip);
  var tav=el('g',{'class':'ig-c-tavola'},svg); el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],rx:12,fill:'url(#ig-c-cielo)','class':'ig-c-fondo'},tav);
  var dentro=el('g',{'clip-path':'url(#ig-c-clip)'},tav);
  /* la facciata, in metri (dal modello): larga 19, muri alti 24, frontone fino a 30; il terreno a quota 0. La scala lascia posto fino a 36,5 m: la croce della chiesa arriva a 34,6 e prima usciva dal riquadro (24 novembre 2026) */
  /* se la colonna non ha posto per l'altare (telefono coricato: lo stesso conto di mostraA più sotto), l'altare va nella tavola: la facciata si sposta a sinistra perché il riquadro
     dell'altare e il cartellino delle porte abbiano posto (29 novembre 2026: a 812 x 375 le scritte scendevano a 11 punti e uscivano dal riquadro) */
  var fsA0=oriz?Math.min(60,cb[2]/4.4):Math.min(34,W/10.5), ay0=cb[1]+fsA0*.82+(oriz?64:48), altInTav=oriz&&!(Math.min(92,cb[3]-(ay0-cb[1])-30)>=40&&cb[2]>=230);
  var xF=fb[2]*(altInTav?.34:oriz?.5:.35), s=Math.min(fb[2]/34,(fb[3]-20)/36.5,(xF-4)/13), x0=fb[0]+xF, y0=fb[1]+fb[3]-14, M=function(x,y){ return [x0+x*s,y0-y*s]; };      // 19 dicembre 2026: la fronte nuova va da -12,5 a +11,9 m; a sinistra della porta servono 13 m
  function R(p,x1,y1,x2,y2,cl){ var a=M(x1,y2), c=M(x2,y1); return el('rect',{x:r1(a[0]),y:r1(a[1]),width:r1(c[0]-a[0]),height:r1(c[1]-a[1]),'class':cl},p); }
  el('rect',{x:fb[0],y:r1(y0),width:fb[2],height:r1(fb[1]+fb[3]-y0),'class':'ig-c-suolo'},dentro);
  /* la Curia di prima, nel 283: solo un contorno */
  /* 19 dicembre 2026 (giro unico della Curia; js/monumenti.js, curiaAugustea): la Curia di Augusto ha il corpo largo 20 m come quella di Diocleziano, senza speroni, e davanti,
     come ipotesi, il portico di Fatucci (2009): podio di 1,9 m, otto colonne di 6,5 m a 3,1, 6,7, 10,3 e 13,9 m dall'asse, trabeazione e terrazza fino a 10,4 m. Resta un contorno */
  var prima=el('g',{'class':'ig-c-prima'},dentro), pr1=M(-10.03,0), pr2=M(10.03,24), pr3=M(0,29.5);
  function porticoAntico(){ var d='', q, c=[-13.9,-10.3,-6.7,-3.1,3.1,6.7,10.3,13.9];
    function ret(x1,y1,x2,y2){ var a=M(x1,y2), b=M(x2,y1); return 'M'+xy(a)+' H'+r1(b[0])+' V'+r1(b[1])+' H'+r1(a[0])+' Z '; }
    d+=ret(-17,0,14.8,1.9)+ret(-14.3,8.4,14.3,10.4); for(q=0;q<8;q++) d+=ret(c[q]-.36,1.9,c[q]+.36,8.4); return d; }
  el('path',{d:'M'+xy(pr1)+' V'+r1(pr2[1])+' L'+xy(pr3)+' L'+r1(pr2[0])+' '+r1(pr2[1])+' V'+r1(pr1[1]),'class':'ig-c-contorno'},prima);
  el('path',{d:porticoAntico(),'class':'ig-c-contorno'},prima);
  /* L'incendio del 283, rifatto il 24 novembre 2026 (l'utente: «l'incendio più bello e credibile»): il cielo scurito dal fumo e arrossato in basso, il bagliore sul suolo,
     il contorno annerito della Curia di prima, fiamme a due strati (rosse fuori, chiare dentro) dal basso, dentro l'aula e sul tetto, faville che salgono, colonne di fumo che si
     alzano e piegano. È un disegno: le fonti dicono solo che il fuoco devastò il Foro (EVENTI tetrarchia293), non come bruciò */
  grad(defs,'ig-c-notte',[[0,'#4A3B33'],[.5,'#8A5536'],[1,'#E39150']]); grad(defs,'ig-c-fuoco-in',[[0,'#FFFDF0'],[.5,'#FFE7A0'],[1,'#FFC45E',0]],{x1:0,y1:1,x2:0,y2:0});
  grad(defs,'ig-c-bagl',[[0,'#FFB050',.8],[.45,'#F07A2E',.35],[1,'#E0602A',0]],{r:.5,cx:.5,cy:.5});
  var fuoco=el('g',{'class':'ig-c-fuoco'},dentro), Rf=caso(283);
  el('rect',{x:fb[0],y:fb[1],width:fb[2],height:r1(y0-fb[1]),fill:'url(#ig-c-notte)','class':'ig-c-notte'},fuoco);
  var bag=M(0,9); el('ellipse',{cx:r1(bag[0]),cy:r1(bag[1]),rx:r1(21*s),ry:r1(19*s),fill:'url(#ig-c-bagl)'},fuoco);
  var bs=M(0,0); el('ellipse',{cx:r1(bs[0]),cy:r1(bs[1]+3),rx:r1(20*s),ry:r1(3.2*s),fill:'url(#ig-c-bagl)'},fuoco);      // il suolo illuminato
  el('path',{d:'M'+xy(pr1)+' V'+r1(pr2[1])+' L'+xy(pr3)+' L'+r1(pr2[0])+' '+r1(pr2[1])+' V'+r1(pr1[1])+' Z','class':'ig-c-annerito'},fuoco); el('path',{d:porticoAntico(),'class':'ig-c-annerito'},fuoco);
  function fiamma(par,x,y,h,lean){ var w=h*(.17+Rf()*.08), lx=lean*w*2, g=el('g',{transform:'translate('+xy(M(x,y))+')'},par), d=function(w2,h2,l2){ return 'M'+r1(-w2)+' 0 C'+r1(-w2)+' '+r1(-h2*.42)+' '+r1(-w2*.35+l2*.4)+' '+r1(-h2*.6)+' '+r1(l2)+' '+r1(-h2)+' C'+r1(w2*.45+l2*.4)+' '+r1(-h2*.62)+' '+r1(w2)+' '+r1(-h2*.4)+' '+r1(w2)+' 0 Q0 '+r1(w2*.55)+' '+r1(-w2)+' 0 Z'; };
    var f1=el('path',{d:d(w*s,h*s,lx*s),fill:'url(#ig-c-fuoco)','class':'ig-c-fiamma'},g), f2=el('path',{d:d(w*s*.5,h*s*.62,lx*s*.6),fill:'url(#ig-c-fuoco-in)','class':'ig-c-fiamma dentro'},g);
    f1.style.animationDelay=(-Rf()*1.3).toFixed(2)+'s'; f2.style.animationDelay=(-Rf()*1.1).toFixed(2)+'s'; }
  var fumo=el('g',{'class':'ig-c-fumo'},fuoco), dietro=el('g',null,fuoco), davanti=el('g',null,fuoco), favi=el('g',{'class':'ig-c-faville'},fuoco), q;
  for(q=0;q<7;q++){ var pf=M(-6+q*2.3+(Rf()-.5)*2,25+Rf()*5), fu=el('ellipse',{cx:r1(pf[0]),cy:r1(pf[1]),rx:r1((3.2+Rf()*2.4)*s),ry:r1((2.6+Rf()*2)*s),'class':'ig-c-fumo-n'},fumo);
    fu.style.setProperty('--fx',r1((4+Rf()*5)*s)+'px'); fu.style.setProperty('--fy',r1(-(9+Rf()*6)*s)+'px'); fu.style.animationDelay=(-q*1.05)+'s'; }
  var fermo=el('path',{d:macchia(M(2,30)[0],M(2,30)[1],13*s,4.5*s,7,12),'class':'ig-c-fumo-f'},fumo);      // la nube ferma sopra il tetto (si vede anche senza animazioni)
  /* fiamme strette e di altezze diverse, sparse e non in file: la maggior parte dal basso (più alte al centro), qualcuna dentro l'aula, poche sul tetto, piegate dal vento */
  /* il letto del fuoco: una fascia di lingue unite lungo il suolo e lungo il tetto, perché le fiamme non sembrino candele staccate */
  function letto(par,P,n,h0,h1,cl,grd){ var pts=[]; for(var j=0;j<=n;j++){ var f=j/n*(P.length-1), a=Math.floor(Math.min(f,P.length-1.001)), e=f-a; pts.push([lerp(P[a][0],P[a+1][0],e),lerp(P[a][1],P[a+1][1],e)]); }
    var d='M'+xy(M(pts[0][0],pts[0][1])); for(j=0;j<n;j++){ var p=pts[j], r=pts[j+1], hh=h0+Rf()*(h1-h0), tx_=(p[0]+r[0])/2+(Rf()-.3)*.8, ty=(p[1]+r[1])/2+hh;
      d+=' Q'+xy(M(p[0]+.15,(p[1]+ty)/2+hh*.1))+' '+xy(M(tx_,ty))+' Q'+xy(M(r[0]-.15,(r[1]+ty)/2-hh*.05))+' '+xy(M(r[0],r[1])); }
    for(j=n;j>=0;j--) d+=' L'+xy(M(pts[j][0],pts[j][1])); return el('path',{d:d+' Z',fill:'url(#'+grd+')','class':'ig-c-letto '+cl},par); }
  letto(dietro,[[-9.6,0],[9.6,0]],16,2,5.5,'',  'ig-c-fuoco'); letto(dietro,[[-9.6,23.6],[0,29.6],[9.6,23.6]],12,1.2,3.4,'','ig-c-fuoco');
  var FL=[]; for(q=0;q<30;q++){ var u=Rf(), fx=(Rf()-.5)*18.4, cen=1-Math.abs(fx)/9.2, zona=u<.78?0:u<.84?1:2;
    FL.push(zona===0?[fx,Rf()*2.2,4+Rf()*5+cen*7,(Rf()-.4)*.7]:zona===1?[fx*.8,6+Rf()*8,3+Rf()*3.5,(Rf()-.3)*.8]:[fx*.85,22+Rf()*2.5+(1-Math.abs(fx)/9)*3,3+Rf()*4,.4+Rf()*.7]); }
  FL.sort(function(a,b){ return b[2]-a[2]; }).forEach(function(f,j){ fiamma(j<12?dietro:davanti,f[0],f[1],f[2],f[3]); });
  letto(davanti,[[-9.6,0],[9.6,0]],22,.8,2.4,'basso','ig-c-fuoco-in');      // davanti, basso e chiaro: il cuore del fuoco
  for(q=0;q<18;q++){ var pv=M((Rf()-.5)*16,6+Rf()*20), fv=el('circle',{cx:r1(pv[0]),cy:r1(pv[1]),r:r1(Math.max(.9,(.18+Rf()*.2)*s))},favi);
    fv.style.setProperty('--fx',r1((Rf()-.3)*5*s)+'px'); fv.style.setProperty('--fy',r1(-(7+Rf()*8)*s)+'px'); fv.style.animationDuration=(2+Rf()*1.8).toFixed(2)+'s'; fv.style.animationDelay=(-Rf()*3).toFixed(2)+'s'; }
  /* la nuova Curia: sale dal basso dentro il cantiere */
  var cpC=el('clipPath',{id:'ig-c-sale'},defs), cpR=el('rect',{x:fb[0],y:r1(y0),width:fb[2],height:0},cpC);
  var nuova=el('g',{'clip-path':'url(#ig-c-sale)'},dentro), fac=el('g',null,nuova);
  /* 29 novembre 2026, sulla voce «Curia Iulia» di Platner e Ashby letta per intero e sul modello rifatto lo stesso giorno (js/monumenti.js, curiaAula e curiaScala): aula larga
     17,61 m (prima 19), «a huge buttress at each angle», marmo in basso e stucco «in imitation of white marble blocks» in alto, «A flight of steps», porta «5.90 metres in height»
     (prima 10,4), «Over the door were three large windows» (centri a ±5,5 m, da 10,5 a 16,5 m, archi in cima come nel modello); niente portichetto: la voce non lo nomina.
     Altezza (24 m), forma dei contrafforti (3 m, fino a 24,5), cinque gradini fino a 2,5 m e misura delle finestre: schema, come nel modello */
  /* 19 dicembre 2026 (giro unico della Curia): la facciata rifatta sul modello nuovo (js/monumenti.js, CURIA2 e curiaRivestita, misure di Sangallo in Lanciani 1883): una linea
     sola larga 24,4 m, da 12,5 m a sinistra dell'asse della porta a 11,9 a destra, speroni dei fianchi a filo (2,45 e 1,9 m), cornicione da 22,9 a 24 m, colmo a 29,5 m; ripiano
     davanti alto 1,6 m e salita di lato verso l'Argileto, a destra (Boni 1900); porta alta 5,9 m sopra la soglia; tre finestre da 12,2 a 17,1 m; marmo fino a 7,9 m (stima);
     zoccolo di pavonazzetto, fascia di portasanta di 0,65 m e cornice (Boni); stucco a 30 finti blocchi per filare (Colonna in Lanciani); mensole sotto cornicione e spioventi,
     36 e 18 per lato; niente statue (le dice solo il disegno di Colonna). L'altezza dei filari (1 m) è uno schema */
  var cXL=-12.475, cXR=11.925, cHb=22.9, cSo=1.6, cMa=7.9, cDa=12.2;
  R(fac,cXL,0,cXR,24,'ig-c-stucco');
  var blocchi=el('g',{'class':'ig-c-blocchi'},fac), bd='', lb=(cXR-cXL)/30;
  for(var yb=cMa;yb<cHb-.05;yb+=1){ var a1=M(cXL,yb), a2=M(cXR,yb); bd+='M'+xy(a1)+' H'+r1(a2[0])+' '; var off=Math.round(yb-cMa)%2?lb/2:0; for(var xb=cXL+off+lb;xb<cXR-.05;xb+=lb){ var v1=M(xb,yb), v2=M(xb,Math.min(cHb,yb+1)); bd+='M'+xy(v1)+' V'+r1(v2[1])+' '; } }
  el('path',{d:bd},blocchi);
  /* la luce (24 novembre 2026, «i dettagli più curati»): il sole da sinistra schiarisce il muro e lo scurisce verso destra, la cornice getta un'ombra sotto di sé */
  grad(defs,'ig-c-luce',[[0,'#FFFFFF',.22],[.55,'#FFFFFF',0],[1,'#5A4430',.16]],{x1:0,y1:0,x2:1,y2:0}); grad(defs,'ig-c-sotto',[[0,'#5A4430',.32],[1,'#5A4430',0]]);
  R(fac,cXL,cMa,cXR,24,'ig-c-luce'); R(fac,cXL,cHb-1.5,cXR,cHb,'ig-c-sottocornice');
  var zoccolo=R(fac,cXL,0,cXR,cMa,'ig-c-marmo'), zl=''; for(var xz=cXL+1.6;xz<cXR-.3;xz+=1.6){ var z1=M(xz,cSo+1.45), z2=M(xz,cMa); zl+='M'+xy(z1)+' V'+r1(z2[1])+' '; } el('path',{d:zl,'class':'ig-c-giunti'},fac);
  R(fac,cXL,cSo,cXR,cSo+.7,'ig-c-pav'); R(fac,cXL,cSo+.7,cXR,cSo+1.35,'ig-c-pst'); R(fac,cXL,cSo+1.35,cXR,cSo+1.45,'ig-c-pav');      // zoccolo, fascia di portasanta, cornice
  R(fac,cXL,cMa-.25,cXR,cMa+.1,'ig-c-cornice');      // il listello dove finisce il marmo
  /* gli speroni dei fianchi, a filo della fronte fino sotto il cornicione: dal davanti si leggono solo come due fasce ai lati */
  [[cXL,-10.025],[10.025,cXR]].forEach(function(q){ R(fac,q[0],cMa+.1,q[1],cHb,'ig-c-contraff'); R(fac,q[0],cMa+.1,q[1],cHb,'ig-c-luce'); });
  var cornice=R(fac,cXL-.25,cHb,cXR+.25,24,'ig-c-cornice');
  var f1=M(cXL-.25,24), f2=M(cXR+.25,24), f3=M(0,29.5); var frontone=el('path',{d:'M'+xy(f1)+' L'+xy(f3)+' L'+xy(f2)+' Z','class':'ig-c-frontone'},fac);
  el('path',{d:'M'+xy(M(cXL-.45,23.9))+' L'+xy(M(0,29.65))+' L'+xy(M(cXR+.45,23.9)),'class':'ig-c-coppi'},fac);      // l'orlo dei coppi sulle due falde (tetto di coppi: scelta del modello)
  var fi1=M(cXL+3.2,25.1), fi2=M(cXR-3.2,25.1), fi3=M(0,28.4); el('path',{d:'M'+xy(fi1)+' L'+xy(fi3)+' L'+xy(fi2)+' Z','class':'ig-c-timpano'},fac);
  var md='', km, pm; for(km=0;km<36;km++){ pm=M(cXL+(km+.5)*(cXR-cXL)/36,cHb); md+='M'+xy(pm)+' v'+r1(.45*s)+' '; }      // le mensole: 36 sotto il cornicione, 18 sotto ogni spiovente (Colonna)
  for(km=0;km<18;km++){ var u=(km+.5)/18; [[cXL-.25,0],[cXR+.25,0]].forEach(function(q){ pm=M(q[0]+(0-q[0])*u,24+5.5*u); md+='M'+xy(pm)+' v'+r1(.5*s)+' '; }); }
  el('path',{d:md,'class':'ig-c-mensole'},fac);
  var finestre=el('g',{'class':'ig-c-finestre'},fac); [[-5.3,3.3],[0,3.8],[5.3,3.3]].forEach(function(q){ var a=M(q[0]-q[1]/2,cDa), b=M(q[0]+q[1]/2,cDa+4.3), c=M(q[0],cDa+4.3+.61*2); el('path',{d:'M'+xy(a)+' V'+r1(b[1])+' Q'+r1(c[0])+' '+r1(c[1])+' '+r1(b[0])+' '+r1(b[1])+' V'+r1(a[1])+' Z'},finestre); });      // archi ribassati, come nel modello
  [[-5.3,3.3],[0,3.8],[5.3,3.3]].forEach(function(q){ R(fac,q[0]-q[1]/2-.35,cDa-.45,q[0]+q[1]/2+.35,cDa,'ig-c-marmo'); });      // i davanzali
  R(fac,-2.3,7.5,2.3,cMa,'ig-c-marmo'); R(fac,-2.3,cSo,-1.8,7.5,'ig-c-marmo'); R(fac,1.8,cSo,2.3,7.5,'ig-c-marmo');      // architrave e stipiti della porta
  var vano=R(fac,-1.8,cSo,1.8,7.5,'ig-c-vano');
  var porte=el('g',{'class':'ig-c-porte'},fac); [-1,1].forEach(function(sx){ var g=el('g',null,porte), a=M(sx<0?-1.75:0.05,cSo), b=M(sx<0?-0.05:1.75,7.45); el('rect',{x:r1(a[0]),y:r1(b[1]),width:r1(b[0]-a[0]),height:r1(a[1]-b[1]),fill:'url(#ig-c-bronzo)','class':'ig-c-battente'},g);
    for(var k=0;k<4;k++){ var c1=M(sx<0?-1.5:.3,cSo+.35+k*1.38), c2=M(sx<0?-.3:1.5,cSo+1.4+k*1.38); el('rect',{x:r1(c1[0]),y:r1(c2[1]),width:r1(c2[0]-c1[0]),height:r1(c1[1]-c2[1]),'class':'ig-c-formella'},g); } });
  /* dove vanno le porte (fase del 1660, dal commento del monumento curia: in San Giovanni in Laterano dal 1660): un cartellino chiaro a destra della facciata, sopra la strada
     dei battenti, a capo se serve; prima era una riga corsiva sottile sopra la facciata e sul telefono non si leggeva (24 novembre 2026) */
  var pVia=el('g',{'class':'ig-c-porte-via'},dentro), xV=M(12.3,0)[0]+10, wV=fb[0]+fb[2]-10-xV, yV=M(0,24)[1], fV=wV<150?13:14.5;
  var pViaR=el('rect',{x:r1(xV),y:r1(yV),rx:9,'class':'ig-c-porte-via-f'},pVia), pViaT=el('text',{x:r1(xV+10),y:r1(yV+fV+5),'class':'ig-c-porte-via-t'},pVia); pViaT.style.fontSize=fV+'px';
  var nV=adatta(pViaT,'verso San Giovanni in Laterano →',wV*.88-20,{lh:fV*1.25}), wT=0; fV=corpo(pViaT); [].forEach.call(pViaT.childNodes,function(ts){ wT=Math.max(wT,largo(ts)); });
  pViaR.setAttribute('width',r1(Math.min(wV,wT*1.1+20))); pViaR.setAttribute('height',r1(nV*fV*1.25+12));
  /* (fino al 18 dicembre 2026) la scala: cinque gradini fino alla soglia, 2,5 m più su (numero e larghezza: schema, come nel modello). Resta anche nella chiesa: Platner e Ashby dicono che dopo Onorio I
     si seppellivano corpi «in the concrete core of the steps» (prima nel 630 la scala diventava più bassa) */
  /* 19 dicembre 2026 (giro unico): non più una scala larga quanto la fronte ma il ripiano di Boni (1900), alto 1,6 m lungo tutta la fronte, e a destra, verso l'Argileto, otto
     gradini di 20 cm che scendono lungo la facciata (come nel modello: numero e passo sono un nostro conto) */
  var gradini=el('g',{'class':'ig-c-gradini'},fac); R(gradini,cXL,0,8.7,cSo,''); for(var kg=0;kg<7;kg++) R(gradini,8.7+kg*.4,0,8.7+(kg+1)*.4,cSo-.2*(kg+1),'');
  /* le statue sul frontone non si disegnano più (19 dicembre 2026, come nel modello: le dà solo il disegno di Colonna del Cinquecento); il gruppo resta vuoto */
  var statue=el('g',{'class':'ig-c-statue'},fac);
  var cr=M(0,29.5), croce=el('path',{d:'M'+r1(cr[0])+' '+r1(cr[1])+' v'+r1(-4.6*s)+' M'+r1(cr[0]-1.3*s)+' '+r1(cr[1]-3.4*s)+' h'+r1(2.6*s),'class':'ig-c-croce'},fac);
  /* il ponteggio del cantiere */
  var ponteggio=el('g',{'class':'ig-c-ponteggio'},dentro), pd=''; for(var xp=-13.4;xp<=13;xp+=4.4){ var q1=M(xp,0), q2=M(xp,31); pd+='M'+xy(q1)+' V'+r1(q2[1])+' '; } for(var yp=3;yp<=30;yp+=3.5){ var h1=M(-13.4,yp), h2=M(13,yp); pd+='M'+xy(h1)+' H'+r1(h2[0])+' '; }
  el('path',{d:pd},ponteggio);
  /* il velo del Senato vuoto (593) */
  var velo=el('rect',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],'class':'ig-c-velo'},dentro);
  var quota=el('g',{'class':'ig-p-quota'},dentro), qa=M(cXL,-1.6), qb=M(cXR,-1.6); el('path',{d:'M'+xy(qa)+' H'+r1(qb[0])+' M'+r1(qa[0])+' '+r1(qa[1]-4)+' v8 M'+r1(qb[0])+' '+r1(qb[1]-4)+' v8'},quota);
  /* la nota «facciata: schema» sta nella striscia del suolo, sotto i gradini, su una riga sola e più scura: sul telefono, su tre righe, finiva sullo zoccolo e sulle colonne
     del portico e si leggeva poco (26 novembre 2026) */
  var etS=tx(dentro,fb[0]+10,fb[1]+fb[3]-3,'ig-p-dida vis','','start'); etS.style.fill='#5F554B'; adatta(etS,'facciata: schema dal modello',fb[2]-20,{righe:1});
  /* le fotografie: il Foro nel 300 (all'inizio), la Curia nel 384 e Sant'Adriano nel 700 (alla fine, prima e dopo) */
  var X0=.805, Z0=-5.13, ry=-.867, fx2=Math.sin(ry), fz2=Math.cos(ry), hC=.8;      // 5 dicembre 2026: la Curia girata sul contorno dei resti (js/monumenti.js); le pose la seguono
  /* la posa vicina (384 e 700, prima e dopo): 75 m davanti alla facciata, un poco a destra, a 29 m d'altezza; si vedono la facciata, un fianco coi contrafforti, la scala e la croce.
     Prima (108 m, molto di lato e dall'alto) la Curia era piccola e nel 384 la copriva in parte un edificio bianco in primo piano (29 novembre 2026) */
  var posaV={t:[X0,hC+1.2,Z0],c:[X0+fx2*7.5+fz2*2.2,hC+2.9,Z0+fz2*7.5-fx2*2.2]}, posaF={t:[X0+1,hC+.6,Z0-2],c:[X0+fx2*20+6,hC+12.5,Z0+fz2*20]};
  var foto=[0,1,2].map(function(){ return el('image',{x:fb[0],y:fb[1],width:fb[2],height:fb[3],preserveAspectRatio:'xMidYMid slice','class':'ig-p-img'},dentro); }), fOk=[false,false,false], pCuria=null, cW=.5;
  var cpW=el('clipPath',{id:'ig-c-wipe'},defs), cpWr=el('rect',{x:fb[0],y:fb[1],width:fb[2]/2,height:fb[3]},cpW); foto[1].setAttribute('clip-path','url(#ig-c-wipe)'); dentro.insertBefore(foto[2],foto[1]);      // il 384 sta sopra il 700 e si vede a sinistra della lama
 
  var lama=el('g',{'class':'ig-c-lama'},dentro); el('line',{x1:0,x2:0,y1:fb[1],y2:fb[1]+fb[3]},lama); el('circle',{cx:0,cy:r1(fb[1]+fb[3]/2),r:13},lama); el('path',{d:'M-4 '+r1(fb[1]+fb[3]/2-5)+' l-5 5 l5 5 M4 '+r1(fb[1]+fb[3]/2-5)+' l5 5 l-5 5','class':'ig-c-lama-f'},lama);
  var dW1=tx(dentro,fb[0]+12,fb[1]+fb[3]-14,'ig-c-wipe-t','384 · la Curia','start'), dW2=tx(dentro,fb[0]+fb[2]-12,fb[1]+fb[3]-14,'ig-c-wipe-t','700 · Sant\'Adriano','end');
  var pd=cursorePD(S,fb,'Prima e dopo: la Curia nel 384 e Sant\'Adriano nel 700',function(f){ return f<.15?'quasi tutto il 700, Sant\'Adriano':f>.85?'quasi tutto il 384, la Curia':'a sinistra il 384, a destra il 700'; },function(){ if(ultimoT!=null) S.passo(ultimoT); });
  var dida=el('g',{'class':'ig-p-dida-f'},dentro), didaR=el('rect',{x:fb[0]+10,y:fb[1]+fb[3]-30,height:20,rx:10,'class':'ig-p-dida-fondo'},dida), didaT=tx(dida,fb[0]+20,fb[1]+fb[3]-16,'ig-p-dida-t','La città di questa pagina, anno 300');
  fissa(didaR,'width',r1(largo(didaT)+20)); didaR.style.fill='rgba(20,14,10,.72)';      // più scuro: sul cielo chiaro del 300 il contrasto era 4 a 1 (29 novembre 2026)
  var fCuria=fumetto(dentro,fb,'la Curia','dx');
  fotogrammi('curia',[{a:300,posa:posaF,punti:[['curia',X0,hC+1.6,Z0]]},{a:384,posa:posaV,punti:[['curia',X0,hC+1.3,Z0]]},{a:700,posa:posaV}],null,Math.round(fb[2]),Math.round(fb[3]),[],function(i,r){ href(foto[i],r.url); fOk[i]=true; if(i===0&&r.p&&r.p.curia) pCuria=r.p.curia; if(i===1&&r.p&&r.p.curia) cW=clamp(r.p.curia[0],.3,.7); if(ultimoT!=null) S.passo(ultimoT); });
  /* i fumetti sulla facciata */
  function frac(x,y){ var p=M(x,y); return [(p[0]-fb[0])/fb[2],(p[1]-fb[1])/fb[3]]; }
  var F={zoccolo:[fumetto(svg,fb,'lastre di marmo','sx'),frac(-6,5)],stucco:[fumetto(svg,fb,'stucco a finti blocchi','sx'),frac(-3,20.5)],finestre:[fumetto(svg,fb,'tre finestre','dx'),frac(5.3,14.5)],
    porte:[fumetto(svg,fb,'porte di bronzo','dx'),frac(1,5.2)],contrafforti:[fumetto(svg,fb,'contrafforte','sx'),frac(-11.25,15)],scala:[fumetto(svg,fb,'scala','dx'),frac(10.3,.9)],      // 19 dicembre 2026: punti sulla facciata nuova; il cartellino delle statue non si mostra più (le statue non si disegnano)
    croce:[fumetto(svg,fb,'croce: indicativa','dx'),frac(0,32)],misura:[fumetto(svg,fb,'fronte: 24,4 m','dx'),frac(8,-1.6)]};
  /* le voci del 384 e del 593, sopra la tavola */
  function carta(x,y,w,q,chi,cl){ var g=el('g',{'class':'ig-c-voce '+(cl||'')},svg), t=el('text',{x:r1(x+14),y:r1(y+24),'class':'ig-c-voce-t'},g), n=avvolgi(t,q,w-28,20), hh=n*20+44;
    el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(hh),rx:10,'class':'ig-c-voce-fondo'},g).parentNode.insertBefore(g.lastChild,g.firstChild); tx(g,x+14,y+24+n*20+6,'ig-c-voce-chi',chi); g._h=hh; return g; }
  var vw=fb[2]<520?fb[2]-24:Math.min(fb[2]*0.47,300), simm=carta(fb[0]+12,fb[1]+14,vw,'«Non si può arrivare per una sola strada a un mistero così grande.»','Simmaco, Relazione III, 10','sx'),
    ambr=carta(fb[0]+fb[2]-vw-12,fb[1]+14+(fb[2]<520?simm._h+8:46),vw,'«Ciò che voi ignorate, noi l\'abbiamo conosciuto dalla voce di Dio.»','Ambrogio, Lettera 18, 8','dx');
  var dove=el('g',{'class':'ig-c-dove'},svg), dq=tx(dove,fb[0]+fb[2]/2,fb[1]+fb[3]*0.42,'ig-c-dove-t','«Dov\'è il Senato?»','middle'), fsq=Math.min(44,fb[2]/11); dq.style.fontSize=r1(fsq)+'px';
  tx(dove,fb[0]+fb[2]/2,fb[1]+fb[3]*0.42+fsq*0.62+8,'ig-c-dove-chi','Gregorio Magno, 593','middle');
  /* il nastro: Senato, altare, chiesa (con un salto fra il 700 e il 1660) */
  var rx0=rb[0]+(oriz?82:70), rxB=rb[0]+rb[2]-(oriz?92:76), rx1=rb[0]+rb[2]-4, A0=250, A1=700;
  var X=function(a){ return a<=A1?rx0+(a-A0)/(A1-A0)*(rxB-rx0):a<2000?rxB+26:rx1; }, gR=el('g',{'class':'ig-p-nastro'},svg), rh=11, ys=[rb[1]+6,rb[1]+6+rh+5,rb[1]+6+2*(rh+5)];
  ['SENATO','ALTARE','CHIESA'].forEach(function(n,i){ tx(gR,rb[0],ys[i]+rh-2,'ig-p-n-et',n); });
  var cpN=el('clipPath',{id:'ig-c-cn'},defs), cpNr=el('rect',{x:r1(rx0-2),y:r1(ys[0]-6),width:0,height:r1(3*(rh+5)+10)},cpN), gB=el('g',{'clip-path':'url(#ig-c-cn)'},gR);
  function banda(i,a,b,cl){ return el('rect',{x:r1(X(a)),y:r1(ys[i]),width:r1(Math.max(2,X(b)-X(a)-1)),height:rh,rx:2,'class':'ig-c-b '+cl},gB); }
  var ptC=el('pattern',{id:'ig-c-trat',width:5,height:5,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs); el('rect',{width:5,height:5,fill:'#EFE6D4'},ptC); el('rect',{width:2,height:5,fill:'#B8A98E'},ptC);
  banda(0,250,283,'senato'); banda(0,283,305,'cantiere'); banda(0,305,603,'senato');
  banda(1,305,357,'altare'); banda(1,357,382,'forse'); banda(1,392,394,'forse'); banda(2,625,638,'cantiere'); banda(2,638,700,'chiesa'); el('rect',{x:r1(rxB+8),y:r1(ys[2]),width:r1(rx1-rxB-8),height:rh,rx:2,'class':'ig-c-b chiesa'},gB);
  /* il tratto incerto dell'altare (357-382 e 392-394) è a trattini, senza il punto di domanda: stava sotto la linea del cursore (26 novembre 2026) */
  el('path',{d:'M'+r1(rxB+4)+' '+r1(ys[0]-3)+' l5 '+r1(3*(rh+5))+' M'+r1(rxB+9)+' '+r1(ys[0]-3)+' l5 '+r1(3*(rh+5)),'class':'ig-c-salto'},gR);
  [[283,'283','middle'],[357,'357','end'],[384,'384','start'],[603,'603','end'],[638,'630','start'],[1660,'1660','middle'],[3000,'oggi','end']].filter(function(q){ return rxB-rx0>=300||q[0]!==357; }).forEach(function(q){ var x=q[0]===638?X(625):X(q[0]); tx(gR,x,ys[2]+rh+14,'ig-p-n-anno',q[1],q[2]); });
  var cur=el('g',{'class':'ig-p-cur'},gR); el('line',{x1:0,x2:0,y1:r1(ys[0]-5),y2:r1(ys[2]+rh+3),'class':'ig-p-cur-l'},cur); el('circle',{cx:0,cy:r1(ys[0]-5),r:4,'class':'ig-p-cur-p'},cur);
  /* la colonna: l'anno, lo stato, l'altare */
  var gC=el('g',{'class':'ig-p-col-d'},svg), stretta=cb[2]<230, fsA=oriz?Math.min(60,cb[2]/4.4):Math.min(34,W/10.5), tA=tx(gC,cb[0],cb[1]+fsA*.82,'ig-p-anno',''), tSt=el('text',{x:r1(cb[0]),y:r1(cb[1]+fsA*.82+24),'class':'ig-p-stato'},gC);
  var STATI=['L\'AULA DEL SENATO','L\'INCENDIO','LA RICOSTRUZIONE','LA FACCIATA','VIA L\'ALTARE','MA I RITI RESTANO','L\'ALTARE TORNA','VIA DI NUOVO','LA RICHIESTA RESPINTA','EUGENIO','IL SENATO SCOMPARE','SANT\'ADRIANO','LE PORTE DI BRONZO','ANCORA IN PIEDI'];
  /* l'altare della Vittoria: un altare qualsiasi, che entra ed esce */
  var ay=cb[1]+fsA*.82+(oriz?64:48), ah=Math.min(oriz?92:62,cb[3]-(ay-cb[1])-30), gA=el('g',{'class':'ig-c-altare-box'},gC), mostraA=ah>=40&&!stretta, ayQ=ay, inTav=false, xL=0, wL=0, fondoA=null;
  /* senza posto nella colonna (telefono in piedi) l'altare va nella tavola, a destra della facciata: prima stava in alto a sinistra e copriva il frontone */
  if(!mostraA){ inTav=true; mostraA=true; xL=M(12.5,0)[0]+8; wL=fb[0]+fb[2]-8-xL; ah=Math.min(44,fb[3]*0.19); ay=fb[1]+16; svg.appendChild(gA); fondoA=el('rect',{x:r1(xL),y:r1(ay-8),width:r1(wL),rx:10,'class':'ig-c-altare-fondo'},gA); }
  var aw=ah*0.62, ax=inTav?xL+10:cb[0]+8, alt=el('g',{'class':'ig-c-altare'},gA), alGhost=el('g',{'class':'ig-c-altare-ombra'},gA);
  function altare(p){ var P=function(x,y){ return xy([ax+x*aw,ay+y*ah]); };
    el('path',{d:'M'+P(.05,1)+' L'+P(.95,1)+' L'+P(.95,.9)+' L'+P(.85,.86)+' L'+P(.85,.32)+' L'+P(.95,.27)+' L'+P(.95,.18)+' L'+P(.05,.18)+' L'+P(.05,.27)+' L'+P(.15,.32)+' L'+P(.15,.86)+' L'+P(.05,.9)+' Z'},p);
    el('path',{d:'M'+P(.02,.18)+' Q'+P(.02,.06)+' '+P(.16,.08)+' L'+P(.84,.08)+' Q'+P(.98,.06)+' '+P(.98,.18)+' Z'},p); el('path',{d:'M'+P(.3,.45)+' Q'+P(.5,.38)+' '+P(.7,.45)+' L'+P(.7,.7)+' Q'+P(.5,.76)+' '+P(.3,.7)+' Z','class':'ig-c-altare-rilievo'},p); }
  altare(alt); altare(alGhost);
  var tX=ax+aw+(inTav?10:14), aT=el('text',{x:r1(tX),y:r1(ay+ah*(inTav?.3:.38)),'class':'ig-c-alt-tit'},gA), nT=1;
  if(inTav) nT=adatta(aT,'l\'altare della Vittoria',xL+wL-10-tX,{lh:17}); else { aT.textContent='l\'altare della Vittoria'; if(tX+largo(aT)>cb[0]+cb[2]) aT.textContent='l\'altare'; }
  var sX=inTav?xL+10:tX, sY=inTav?Math.max(ay+ah,ay+ah*.3+(nT-1)*17)+18:ay+ah*0.38+19, wS=inTav?wL-20:cb[0]+cb[2]-tX, aS=el('text',{x:r1(sX),y:r1(sY),'class':'ig-c-alt-st'},gA);
  function statoA(s0){ if(aS._s===s0) return; aS._s=s0; aS.textContent=''; aS.style.fontSize=''; if(inTav){ adatta(aS,s0,wS,{lh:15}); return; } aS.textContent=s0; if(largo(aS)>wS) aS.style.fontSize='12px'; }
  if(fondoA){ var nMax=1; ['nella Curia','tolto da Costanzo II','rimesso, probabilmente sotto Giuliano','tolto da Graziano','la richiesta di Simmaco è respinta','sotto Eugenio: le fonti divergono'].forEach(function(s0){ aS.textContent=''; nMax=Math.max(nMax,avvolgi(aS,s0,wS,15)); }); aS.textContent=''; fondoA.setAttribute('height',r1(sY+(nMax-1)*15+12-(ay-8))); }
  var yQ=inTav?ayQ:ay+ah+22, gQ=el('g',{'class':'ig-p-cita'},gC), qVista=-2;
  var CQ={5:["«Ordinò di toglierlo, non ordinò di rimetterlo.»","Ambrogio, Lettera 18, 32, su Costanzo II"],11:["«Fece la chiesa del beato Adriano ai Tre Fati, la dedicò e vi offrì molti doni.»","Liber Pontificalis, vita di Onorio I"]};
  var SCH={1:[['il fuoco','al tempo di Carino']],2:[['aula','25,2 × 17,6 m'],['la rifà','Diocleziano'],['anni','284-305']],9:[['Eugenio','cristiano, fa doni ai senatori pagani'],['Paolino','nomina anche l\'altare'],['le fonti','divergono']],10:[['il Senato','attestato fino al 603']],12:[['le porta via','Borromini'],['oggi','in San Giovanni in Laterano']],13:[['la Curia','ancora in piedi'],['chiesa','per più di mille anni']]};
  function scriviQ(i){ gQ.textContent=''; var c=CQ[i]; if(stretta) return;
    if(!c && SCH[i]){ var rr=SCH[i], rh2=oriz?28:24, y0q=mostraA&&!inTav&&i>=4&&i<10?yQ:ayQ, wl0=oriz?118:104; if(y0q+rr.length*rh2>cb[1]+cb[3]) rr=rr.slice(0,Math.max(0,Math.floor((cb[1]+cb[3]-y0q)/rh2)));
      rr.forEach(function(r,j){ var y=y0q+j*rh2; el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(y),y2:r1(y),'class':'ig-p-sch-filo'},gQ); var kq=tx(gQ,cb[0],y+rh2*.66,'ig-p-sch-k',r[0].toUpperCase()), wl=Math.max(wl0,largo(kq)*1.1+12); var v=tx(gQ,cb[0]+wl,y+rh2*.68,'ig-p-sch-v',r[1]);      /* la chiave lunga («PORTE DI BRONZO») spinge il valore a destra: prima ci finiva sopra */ if(largo(v)>cb[2]-wl) v.style.fontSize='14px'; if(largo(v)>cb[2]-wl){ v.setAttribute('x',r1(cb[0])); v.setAttribute('y',r1(y+rh2*.68+16)); } });
      return; }
    if(!c) return; var yy=mostraA&&!inTav&&i>=4&&i<10?yQ:ayQ, hq=cb[1]+cb[3]-yy; if(hq<60) return; var fq=oriz?17:15, t=el('text',{x:r1(cb[0]+14),y:r1(yy+fq),'class':'ig-p-cita-t'},gQ); t.style.fontSize=fq+'px';
    var n=avvolgi(t,c[0],cb[2]-16,fq*1.22), hh=n*fq*1.22; if(hh+24>hq){ gQ.textContent=''; return; } el('rect',{x:r1(cb[0]),y:r1(yy),width:3,height:r1(hh+20),rx:1.5,'class':'ig-m-cita-filo'},gQ); tx(gQ,cb[0]+14,yy+hh+fq*.4+12,'ig-m-cita-chi',c[1]); }
  var visto=-1, ultimoT=null;
  /* l'abside di Onorio I in una piccola pianta (7 dicembre 2026, riserva 334: la diceva solo il testo). Platner e Ashby, «Curia Iulia», p. 145: «who added the apse»; l'aula
     25,20 x 17,61 m (p. 144). Dove stesse l'abside e quanto fosse grande la voce non lo dice: sul muro di fondo, di fronte alla porta, è uno schema, e la pianta lo scrive */
  var aw=clamp(fb[2]*.2,100,118), ak=(aw-36)/17.61, ax=fb[0]+fb[2]-aw-10, ay=Math.max(fb[1]+10,fb[1]+fb[3]-(52+30.2*ak)-28), gAb=el('g',{'class':'ig-c-pianta'},svg), apx=ax+18, apy=ay+24+5*ak, amx=apx+17.61*ak/2;
  el('rect',{x:r1(ax),y:r1(ay),width:r1(aw),height:r1(24+30.2*ak+28),rx:8,'class':'ig-c-pianta-f'},gAb); tx(gAb,ax+aw/2,ay+15,'ig-c-pianta-t','pianta','middle');
  el('path',{d:'M'+r1(amx-5*ak)+' '+r1(apy)+' A'+r1(5*ak)+' '+r1(5*ak)+' 0 0 1 '+r1(amx+5*ak)+' '+r1(apy),'class':'ig-c-pianta-ab'},gAb);
  el('rect',{x:r1(apx),y:r1(apy),width:r1(17.61*ak),height:r1(25.2*ak),'class':'ig-c-pianta-m'},gAb); el('path',{d:'M'+r1(amx-1.6*ak)+' '+r1(apy+25.2*ak)+' h'+r1(3.2*ak),'class':'ig-c-pianta-p'},gAb);
  tx(gAb,ax+aw/2,apy+25.2*ak+18,'ig-c-pianta-t','abside: schema','middle');
  S.passo=function(t){
    ultimoT=t; var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; }); var ii=Math.max(0,i), fin=t>=T[13]+600;
    cls(tav,'vis',t>=T[0]-400); cls(gAb,'vis',i===11&&!fin);
    /* la fotografia del Foro all'inizio */
    var f0=t<T[1]-300; cls(foto[0],'vis',fOk[0]&&f0&&t>=T[0]-400); cls(fCuria,'vis',fOk[0]&&f0&&t>=T[0]+900&&!!pCuria); if(pCuria) fCuria.metti(pCuria); cls(dida,'vis',fOk[0]&&f0&&t>=T[0]);
    if(f0) fissa(foto[0],'transform','translate('+r1(fb[0]+fb[2]/2)+','+r1(fb[1]+fb[3]/2)+') scale('+r1(1+0.06*E.io(fase(t,T[0]-400,T[1])))+') translate('+r1(-fb[0]-fb[2]/2)+','+r1(-fb[1]-fb[3]/2)+')');
    /* l'incendio */
    cls(prima,'vis',t>=T[1]-300&&t<T[2]+400); cls(fuoco,'vis',t>=T[1]+200&&t<T[2]-200);
    /* la ricostruzione */
    var su=E.io(fase(t,T[2]+200,T[3]-600)); fissa(cpR,'y',r1(y0-su*(y0-fb[1]))); fissa(cpR,'height',r1(su*(y0-fb[1])+2)); cls(ponteggio,'vis',t>=T[2]&&t<T[3]+400);
    cls(blocchi,'vis',t>=T[3]); cls(porte,'vis',true); cls(finestre,'vis',true);
    var chiesa=i>=11, porteVia=i>=12;
    cls(statue,'vis',su>=1&&i<10); cls(croce,'vis',chiesa);      // le statue: via nel 455 come nel modello, quindi già nel 593
    var dp=E.io(fase(t,T[12]+500,T[12]+2200)); fissa(porte,'transform',dp>0?'translate('+r1(dp*fb[2]*0.7)+',0)':''); cls(porte,'via',dp>=1); cls(pVia,'vis',dp>0.15&&i===12);
    cls(velo,'vis',i===10); cls(quota,'vis',i===2&&t>=T[2]+1600); cls(etS,'vis',t>=T[2]&&!(i===2&&t>=T[2]+1600)&&i!==10&&!(fin&&fOk[1]&&fOk[2]));      // non sotto il velo del 593
    /* le fotografie della fine: prima e dopo */
    var vF=fin&&fOk[1]&&fOk[2]; cls(foto[2],'vis',vF); cls(foto[1],'vis',vF); var wp=fase(t,T[13]+1400,T[13]+5200), fw=cW+0.2*Math.sin(wp*Math.PI*2)*(1-wp*0.4);
    if(!fin) pd.libera(); if(pd.mano) fw=pd.f; else pd.metti(fw); pd.mostra(vF); var wx=fb[0]+fb[2]*fw;      // presa in mano, la lama sta dove la lascia chi guarda
    fissa(cpWr,'width',r1(wx-fb[0])); fissa(lama,'transform','translate('+r1(wx)+',0)'); cls(lama,'vis',vF);
    /* i due nomi degli anni si spengono quando la lama ci passa sopra (29 novembre 2026: la prova delle scritte la trovava sopra «700 · Sant'Adriano» a 393 punti) */
    if(dW1._w==null){ dW1._w=largo(dW1); dW2._w=largo(dW2); } cls(dW1,'vis',vF&&wx>fb[0]+12+dW1._w+16); cls(dW2,'vis',vF&&wx<fb[0]+fb[2]-12-dW2._w-16);
    /* i fumetti */
    function Fu(k,da,a){ var f=F[k]; cls(f[0],'vis',t>=da&&t<a); f[0].metti(f[1]); }
    var uno=fb[2]<520, seq=['stucco','zoccolo','contrafforti','finestre','porte','scala'];      // 19 dicembre 2026: senza le statue; sul telefono i cartellini della facciata vengono uno alla volta
    Fu('misura',T[2]+1800,T[3]-200); seq.forEach(function(k,j){ var da=T[3]+200+j*(uno?660:400); Fu(k,da,uno?da+620:T[4]-300); });      // sette cartellini dal 29 novembre 2026: sul telefono finiscono prima del quadro dopo
    Fu('croce',T[11]+1200,T[12]-200);
    /* l'altare */
    var st=i<4||i===4&&t<T[4]+1500?'c':i===4||i===5?'via':i===6?'forse':i===9?'eugenio':'via2';      // 392-394: solo l'ombra, col punto di domanda: le fonti divergono
    cls(gA,'vis',mostraA&&i>=4&&i<10&&!(inTav&&i===8&&t>=T[8]+400)); cls(alt,'via',st==='via'||st==='via2'||st==='eugenio'); cls(alt,'forse',st==='forse'); cls(alGhost,'vis',st!=='c'); cls(alGhost,'dubbio',st==='eugenio');
    statoA(st==='c'?'nella Curia':st==='via'?'tolto da Costanzo II':st==='forse'?'rimesso, probabilmente sotto Giuliano':st==='eugenio'?'sotto Eugenio: le fonti divergono':i>=8?'la richiesta di Simmaco è respinta':'tolto da Graziano');
    cls(simm,'vis',i===8&&t>=T[8]+500); cls(ambr,'vis',i===8&&t>=T[8]+2600); cls(dove,'vis',i===10&&t>=T[10]+300);
    /* il nastro */
    var anni=[250,283,284,300,357,357,370,382,384,393,593,630,1660,3000], a=lerp(anni[ii],anni[Math.min(13,ii+1)],E.io(fase(t,T[Math.min(13,ii+1)]-900,T[Math.min(13,ii+1)])));
    if(i<0) a=250; if(i===0) a=Math.min(a,283); if(i>=13) a=3000; if(i===12&&t<T[13]-900) a=1660;
    cls(gR,'vis',t>=T[0]+300); fissa(cur,'transform','translate('+r1(X(a))+',0)'); fissa(cpNr,'width',r1(Math.max(0,X(a)-rx0+2)));
    /* la colonna */
    cls(gC,'vis',t>=T[0]-200);
    if(i!==visto){ visto=i; scrivi(tA,i<0?'':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>18){ fa-=2; tA.style.fontSize=fa+'px'; } tSt.textContent=''; tSt.style.fontSize=''; if(i>=0){ avvolgi(tSt,STATI[ii],cb[2],17); var wS0=0; [].forEach.call(tSt.childNodes,function(q){ wS0=Math.max(wS0,largo(q)); }); if(wS0>cb[2]) tSt.style.fontSize=Math.max(12,Math.floor(15*cb[2]/wS0))+'px'; }      /* una parola sola più larga della colonna («RICOSTRUZIONE» a 812 x 375) si stringe */
      scriviQ(ii); }
  };
  S.dura=tFin;
  S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
}

/* ---------- aiuti per le infografiche 11-13 (Adrianopoli, Campi Catalaunici, Capo Bon) ---------- */
/* i colori degli stati della carta della pagina (css/stile.css e REGNI in js/mappa.js) */
var COLORE_STATO={roma:'#9A2F2A',oriente:'#B89ABF',federati:'#94AC84',usurpatore:'#F2C85A',conteso:'#C89A8E',regno:'#4D6B7C',
  'regno:vandali':'#DE8433','regno:visigoti':'#8054C3','regno:burgundi':'#C16BBC','regno:franchi':'#405D83','regno:svevi':'#AD6B0A','regno:persia':'#C79931',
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
function sfumo(col,n){ var c=document.createElement('canvas'), x, g; c.width=c.height=n; x=c.getContext('2d'); g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); col.forEach(function(q){ g.addColorStop(q[0],q[1]); }); x.fillStyle=g; x.fillRect(0,0,n,n); return c; }
/* il mare del plastico (src/plastico/navi.js) steso sul riquadro; k = quanti pixel per metro */
function mareTela(L,A,o,f){ conTavola('navi/mare',function(q){ var c=document.createElement('canvas'), x, k=(o.k||12)*210/1600, w=1600*k, h=1066*k, i, j; c.width=Math.round(L); c.height=Math.round(A); x=c.getContext('2d'); x.imageSmoothingQuality='high'; if(w<L||h<A){ var gr=Math.max(L/w,A/h); w*=gr; h*=gr; }
  for(j=0;j*h<A;j++) for(i=0;i*w<L;i++){ x.save(); x.translate(i%2?(i+1)*w:i*w,j%2?(j+1)*h:j*h); x.scale(i%2?-1:1,j%2?-1:1); x.drawImage(q.im,0,0,w+.6,h+.6); x.restore(); }
  if(o.velo){ x.fillStyle=o.velo; x.fillRect(0,0,L,A); } f(c); }); }
/* una nave dalla tavola a sedici direzioni (ang in gradi, 0 = prua a destra, 90 = prua in basso); Lu = lunghezza in pixel; (px,py) = il mezzo dello scafo sull'acqua */
function dipingiNave(x,q,ang,px,py,Lu,al,dp){ if(!q||al<=0) return; var c=q.im.naturalWidth/8, h=q.im.naturalHeight/2, k=Lu*1.15/c, z=rimpicciolita(q,Math.min(1,k*dp)), sw=z.width/8, sh=z.height/2, d=((Math.round(ang/22.5)%16)+16)%16, w=c*k, a=h*k; if(al<1) x.globalAlpha=al; x.drawImage(z,(d%8)*sw,(d>>3)*sh,sw,sh,px-w/2,py-a*.62,w,a); if(al<1) x.globalAlpha=1; }
/* la stessa nave ferma, come immagine dentro l'SVG (carte, legende) */
function naveImg(par,n,ang,x,y,Lu,cl){ var im=el('image',{'class':cl||'ig-figurina',width:r1(Lu*1.15),height:r1(Lu*1.15*22/26),x:r1(x-Lu*.575),y:r1(y-Lu*1.15*22/26*.62)},par), d=((Math.round(ang/22.5)%16)+16)%16;
  conTavola('navi/'+n,function(q){ var u=q.url||(q.url={}); if(!u[d]){ var c=document.createElement('canvas'), w=q.im.naturalWidth/8, h=q.im.naturalHeight/2; c.width=Math.round(w); c.height=Math.round(h); c.getContext('2d').drawImage(q.im,(d%8)*w,(d>>3)*h,w,h,0,0,c.width,c.height); u[d]=c.toDataURL('image/png'); } href(im,u[d]); }); return im; }
/* i nomi dei poteri sulla carta: l:[[nome, x, y della carta, colore]] */
function poteri(F,l,mis){ return l.map(function(q){ var p=F.M([q[1],q[2]]), t=tx(F.sopra,p[0],p[1],'ig-potere',q[0].split('|')[0],'middle'); t.style.fill=q[3]; if(mis) t.style.fontSize=mis+'px'; var t2=null; if(q[0].indexOf('|')>0){ t2=el('tspan',{x:r1(p[0]),dy:'1.1em'},t); t2.textContent=q[0].split('|')[1]; } var bx=F.b, w2=largo(t)/2+7; if(bx){ var nx=clamp(p[0],bx[0]+w2,bx[0]+bx[2]-w2); t.setAttribute('x',r1(nx)); if(t2) t2.setAttribute('x',r1(nx)); } return t; }); }
/* o: {alto: statura in pixel, terra:{...} come terreno(), dipingi:function(x,campo) sul fondo fermo, finche:[t0,t1]} */
function campoVivo(S,svg,gB,fb,o){
  var d=S.strato('ig-atto ig-campo',true), cv=document.createElement('canvas'), dp=Math.min(2,window.devicePixelRatio||1), L=Math.round(fb[2]*dp), A=Math.round(fb[3]*dp), cx, C={}, T0=null, hS=o.alto, kS=hS/52*dp, uomini=[], cose=[], polv=[], fuo=[], frec=null, coda=[], fondo=document.createElement('canvas');
  d.style.left=fb[0]+'px'; d.style.top=fb[1]+'px'; d.style.width=fb[2]+'px'; d.style.height=fb[3]+'px'; cv.width=L; cv.height=A; cv.setAttribute('aria-hidden','true'); d.appendChild(cv); gB._ombra=d; cx=cv.getContext('2d'); C.d=d; C.dp=dp; C.hS=hS;
  fondo.width=L; fondo.height=A; var fx=fondo.getContext('2d'), base=null; function rifondo(){ if(!base) return; fx.setTransform(1,0,0,1,0,0); fx.drawImage(base,0,0,L,A); fx.setTransform(dp,0,0,dp,0,0); if(o.dipingi) o.dipingi(fx,C); if(T0!=null) C.passo(T0); }
  if(o.mare) mareTela(fb[2],fb[3],o.mare,function(m){ base=m; rifondo(); }); else base=terrenoTela([0,0,fb[2],fb[3]],Object.assign({pass:fb[2]>600?1.15:.8},o.terra)); 
  C.pronte={}; (o.mare?[]:['oggetti','borgo']).concat(o.parti).forEach(function(n){ conTavola(n,function(q){ C.pronte[n]=q; if(!o.mare&&o.parti.indexOf(n)>=0) C.pronte[n+'_']=rimpicciolita(q,kS); if(d.isConnected!==false) rifondo(); }); });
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
  for(i=0;i<26;i++){ var a2=i/26*Math.PI*2, q2=Fc(C0[0]+Math.cos(a2)*RC,C0[1]+Math.sin(a2)*RC*.86), gr=((a2*180/Math.PI+90)%180+180)%180; VV.oggetto({x:q2[0],y:q2[1]+hS*.2,cella:Math.round(gr/22.5)%8,dal:T.b1+4200+i*60,mt:hS*.6}); }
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
  var vP=K1.P(604,470), vT=tx(K1.art,vP[0],vP[1],'ig-ad-et ig-ad-tag','Valente?','middle'), wP=K2.P(745,676), wT=tx(K2.art,wP[0],wP[1],'ig-ad-et ig-ad-tag','Valente, ferito','middle');
  /* la freccia che arriva: asta, punta e penne, la stessa inclinazione di quella ripresa nel petto */
  var fF=el('g',{'class':'ig-f'},K1.art), fK=K1.k/1.0; el('path',{d:'M0 0 L-118 -70',stroke:'#F0E2BD','stroke-width':4.5,'stroke-linecap':'round',fill:'none'},fF); el('path',{d:'M-90 -53 L-130 -91 L-118 -70 L-141 -71 Z',fill:'#FFFAF0'},fF);
  /* le fiamme sopra la tavola: punti della casa nella ripresa */
  var luogoF=[[395,742,1.1],[470,752,.8],[690,745,1.05],[770,738,.85],[430,640,.9],[720,640,.9],[300,430,.8],[520,432,.95],[745,430,.9],[960,430,.8],[380,350,1.1],[600,330,1.35],[830,345,1.15]], fiaV=[];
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
  var nC=Math.round(2*Math.PI*RCr*ku/(hS*1.02)); for(i=0;i<nC;i++){ var a2=i/nC*Math.PI*2, q2=Fc(CR[0]+Math.cos(a2)*RCr,CR[1]+Math.sin(a2)*RCr*.86), gr=((a2*180/Math.PI+90)%180+180)%180; VV.oggetto({x:q2[0],y:q2[1]+hS*.2,cella:Math.round(gr/22.5)%8,dal:T.b1-400,mt:hS*.52}); }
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
  var volo=el('path',{'class':'ig-ca-volo',d:''},tav), Rv=caso(213), FV=[]; for(i=0;i<26;i++){ var av=Rv()*6.283; FV.push({a:av,r:24+Rv()*3,p:Rv(),v:1500+Rv()*500}); }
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
      var dv=''; if(c1&&t>=T.c1+1500||c3&&!p3){ FV.forEach(function(q){ var g2=(t/q.v+q.p)%1, h1=g2, h0=Math.max(0,g2-.05); function pt(h){ var r=lerp(9.6,q.r,h); return PC(Math.cos(q.a)*r*1.08,Math.sin(q.a)*r*.9,2+Math.sin(h*Math.PI)*5.5-h*2); } dv+='M'+xy(pt(h0))+' L'+xy(pt(h1)); }); } fissa(volo,'d',dv||'M0 0'); }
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
  var CO={roma:'#9A2F2A',vandali:'#B5611C',era:'#8A5A9E',marc:'#2F6E7A'};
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
  poteri(F,[["IMPERO|D'ORIENTE",696,398,'#6E2A5E'],['REGNO DEI|VANDALI',424,482,'#8A4410'],['OCCIDENTE',478,330,'#8E2A24']],mb[2]<420?10:mb[2]<700?12:15);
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
  var VC=campoVivo(S,svg,gC,tv,{alto:Ln*.36,mare:{k:Ln/23,velo:'rgba(14,38,56,.16)'},parti:['navi/romane','navi/vandale','navi/vuote','navi/arse'],finche:[T.c1-500,T.d1+300],
    sotto:function(x,t,C){ var i2, g, R=caso(9);      // creste che scorrono col vento
      x.strokeStyle='#E4F0EF'; x.lineCap='round'; for(i2=0;i2<46;i2++){ var a=R(), b=R(), c=R(); g=(t/(5200+c*2600)+a)%1; x.globalAlpha=Math.sin(g*Math.PI)*.42; x.lineWidth=1+c; var px=((b*1.15-.1)+g*.1)*tv[2], py=(a*.97+.02)*tv[3], l=Ln*(.12+c*.22); x.beginPath(); x.moveTo(px,py); x.quadraticCurveTo(px+l*.5,py-l*.22,px+l,py); x.stroke(); }
      if(t<T.c3+2600){ x.strokeStyle='#F6F1E2'; x.lineWidth=1.6; for(i2=0;i2<9;i2++){ g=(t/3400+i2*.381)%1; x.globalAlpha=Math.sin(g*Math.PI)*.5; var wx=(g*.7-.12+(i2%3)*.09)*tv[2], wy=(.1+i2*.1)*tv[3], lw=tv[2]*.13; x.beginPath(); x.moveTo(wx,wy); x.quadraticCurveTo(wx+lw*.4,wy-9,wx+lw*.7,wy); x.quadraticCurveTo(wx+lw*.85,wy+6,wx+lw,wy); x.stroke(); } } } });
  /* un incendio a bordo: fiamme lungo lo scafo, luce sull'acqua, fumo portato dal vento; q = forza 0-1 */
  function brucia(x,px,py,Lu,t,ph,q,giri){ if(q<=0) return; var i2, s2=Lu*.2*(.6+.4*q); x.globalAlpha=q; x.drawImage(VC.luce,px-Lu*.75,py-Lu*.5,Lu*1.5,Lu*1.05);
    for(i2=0;i2<giri;i2++){ var g=(t/2900+i2/giri+ph)%1, rr=Lu*(.13+g*.42); x.globalAlpha=q*(1-g)*.72*Math.min(1,g*7); x.drawImage(VC.fumo,px+Lu*(.05+g*.95)+Math.sin(g*6+ph*9)*Lu*.06-rr,py-Lu*.3-g*Lu*1.15-rr,rr*2,rr*2); }
    x.globalAlpha=q; for(i2=0;i2<3;i2++) VC.fiamma(x,px+(i2-1)*Lu*.24,py-Lu*.05-(i2===1?Lu*.03:0),s2*(i2===1?1.25:.9),t,ph+i2*.31); x.globalAlpha=1; }
  function scia(x,px,py,Lu,ang,f){ if(f<=0) return; var a=ang*Math.PI/180, c=Math.cos(a), n=Math.sin(a)*.74; x.strokeStyle='#EAF4F3'; x.lineCap='round'; [-1,1].forEach(function(l){ for(var k=0;k<3;k++){ x.globalAlpha=f*(.42-.12*k); x.lineWidth=2-.4*k; x.beginPath(); x.moveTo(px+c*Lu*.42-n*l*Lu*.03,py+n*Lu*.42+c*l*Lu*.03); x.lineTo(px-c*Lu*(.35+k*.14)-n*l*Lu*(.2+k*.08),py-n*Lu*(.35+k*.14)+c*l*Lu*(.17+k*.07)); x.stroke(); } }); x.globalAlpha=1; }
  for(i=0;i<colsF;i++) for(j=0;j<rowsF;j++){ var px=fx0+(i+.5)*(fx1-fx0)/colsF+(Rf()-.5)*Ln*.42+(j%2?Ln*.28:-Ln*.14), py=fy0+(j+.5)*(fy1-fy0)/rowsF+Math.sin(i*1.7+.4)*Ln*.13+(Rf()-.5)*Ln*.2; flotta.push({p:[px,py],ang:180+Math.round((Rf()-.5)*3)*22.5,ph:Rf(),t:Infinity,sink:0}); }
  /* i brulotti: barche vuote rimorchiate dalle navi vandale, poi lasciate andare in fiamme */
  var nB=oc?4:3, brul=[], davanti=flotta.slice().sort(function(a,b){ return a.p[0]-b.p[0]; }).slice(0,Math.max(nB*2,rowsF));
  for(i=0;i<nB;i++){ var yy=fy0+(i+.5)*(fy1-fy0)/nB, tgt=davanti.reduce(function(b,f){ return Math.abs(f.p[1]-yy)<Math.abs(b.p[1]-yy)?f:b; },davanti[0]); tgt.t=Math.min(tgt.t,T.c1+4600+i*180); brul.push({y:tgt.p[1]+Ln*.1,x1:tgt.p[0]-Ln*.72,tgt:tgt,v:i<nB/2?-1:1,ph:i*.23}); }
  /* il fuoco passa da una nave all'altra: chi e' vicino prende fuoco dopo un poco (schema) */
  var cambiato=true; while(cambiato){ cambiato=false; flotta.forEach(function(a){ if(a.t===Infinity) return; flotta.forEach(function(b){ var d=Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1]); if(d<Ln*1.35){ var tb=a.t+700+d/Ln*520+((a.p[0]*7+b.p[1]*3)%5)*150; if(tb<b.t){ b.t=tb; cambiato=true; } } }); }); }
  var ord=flotta.slice().sort(function(a,b){ return b.t-a.t; }), nAss=oc?4:3; flotta.forEach(function(f){ if(f.t>T.c3+600) f.t=Infinity; });
  var rami=ord.slice(0,Math.max(nAss,Math.round(flotta.length*.22))); rami.forEach(function(f){ f.t=Infinity; }); rami.sort(function(a,b){ return a.p[1]-b.p[1]; });      // le ultime navi intere, quelle speronate
  var assalti=[]; for(i=0;i<nAss;i++){ var bers=rami[Math.floor((i+.5)*rami.length/nAss)]; bers.sink=T.c3+2500+i*500; assalti.push({b:bers,da:[bers.p[0]+(i%2?-1:1)*Ln*(oc?1.2:.6)-Ln*(oc?2.6:1.5),bers.p[1]+(i%2?-1:1)*tv[3]*.5],t0:T.c3+300+i*500}); }
  flotta.forEach(function(f){ VC.oggetto({x:f.p[0],y:f.p[1],dal:T.c1-600,disegna:function(x,t){ var bob=Math.sin(t/900+f.ph*6.3)*Ln*.012, px=f.p[0], py=f.p[1]+bob, a=clamp((t-f.t-2600)/1400,0,1), w=f.sink?clamp((t-f.sink)/3200,0,1):0;
      if(w>0){ x.save(); x.globalAlpha=1; x.beginPath(); x.rect(px-Ln,py-Ln,Ln*2,Ln*1.06); x.clip(); x.translate(px,py+w*Ln*.42); x.rotate(-w*.42); VC.nave(x,'romane',f.ang,0,0,Ln,1-Math.max(0,w-.7)/.3); x.restore(); x.strokeStyle='#EAF4F3'; for(var k=0;k<3;k++){ x.globalAlpha=(1-w)*.6; x.lineWidth=1.6; x.beginPath(); x.ellipse(px,py+Ln*.03,Ln*(.36+k*.09+w*.2),Ln*(.13+k*.04+w*.07),0,0,7); x.stroke(); } x.globalAlpha=1; return; }
      if(a<1) VC.nave(x,'romane',f.ang,px,py,Ln,1); if(a>0) VC.nave(x,'arse',f.ang,px,py+a*Ln*.03,Ln,a);
      if(t>f.t) brucia(x,px,py-Ln*.03,Ln,t,f.ph,clamp((t-f.t)/900,0,1)*(1-.72*clamp((t-f.t-5200)/5000,0,1)),oc?5:4); }}); });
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
  fonte:"Tappe del 410, del 455 e del 546 di questa pagina, con le voci, i riquadri degli storici e della leggenda e le didascalie della città: Orosio VII 39, Marcellino Comes e il suo continuatore, Procopio (Guerre III 2, III 5, IV 9, VII 20 e 22, nella traduzione inglese di Dewing), Prospero d'Aquitania (Cronaca, 1375), Girolamo. Le piante usano mura, Tevere e porte del modello della città: il campo dei Goti del 410 non ha un luogo preciso, la strada dal mare del 455 e i tratti di mura abbattuti nel 546 sono schemi. Le durate non sono direttamente confrontabili: per il 546 il numero è quello dei giorni in cui la città sarebbe rimasta deserta, non la durata del saccheggio. Nella cronologia delle fonti, gli anni di composizione delle opere sono approssimativi e riprendono quelli della pagina. Per il continuatore di Marcellino non è indicata una data." };
function disegnaSacchi(svg,S,W,H){
  var TP=window.RM_TOPO; if(!TP||!TP.porte||!TP.mura) return;
  var oriz=W/H>=1.15, piccolo=oriz&&W<700, righe=!oriz, pad=oriz?16:10, gap=oriz?(piccolo?8:16):8, defs=el('defs',null,svg), fasi=SACCHI.fasi, i;
  var T=[1300,5600,10000,14800,20000,24400,28800,34200,39600,45400,51400,57600,63600], tFin=T[12]+7400;
  var C3=['#7A5617','#2F5864','#5A3F78'];      /* colori dei tre sacchi: oro scuro, blu del mare, viola: distinti anche per chi non distingue rosso e verde */
  var pt=el('pattern',{id:'ig-sc-trat',width:5,height:5,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs); el('rect',{width:5,height:5,fill:'#F4E9D2'},pt); el('rect',{width:2,height:5,fill:'#B48A3C'},pt);
  var gfu=el('radialGradient',{id:'ig-sc-fuoco'},defs); [[0,'#FFF3D0',1],[.25,'#FFC85A',.95],[.6,'#E8622C',.45],[1,'#B8321A',0]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]},gfu); });
  grad(defs,'ig-sc-velo',[[0,'#FFFDF6',0],[.2,'#FFFDF6',.8],[.34,'#FFFDF6',.94],[1,'#FFFDF6',.97]]);
  /* le tre schede */
  var SC=[{a:'410',chi:'Alarico e i Goti',giorno:'24 agosto'},{a:'455',chi:'Genserico e i Vandali',giorno:'2-16 giugno'},{a:'546',chi:'Totila e i Goti',giorno:'17 dicembre, di notte'}];
  var PESO=[1,1,1.15], yB=pad, box=[0,1,2].map(function(k){ if(righe){ var hh=(H-2*pad-2*gap)*PESO[k]/3.15, b=[pad,yB,W-2*pad,hh]; yB+=hh+gap; return b; } var ww=(W-2*pad-2*gap)/3; return [pad+k*(ww+gap),pad,ww,H-2*pad]; });
  var gSch=el('g',{'class':'ig-sc-schede'},svg);
  SC.forEach(function(q,k){ var b=box[k], g=el('g',{'class':'ig-sc-scheda'},gSch); g.style.setProperty('--c',C3[k]); q.g=g; q.b=b;
    el('rect',{x:r1(b[0]),y:r1(b[1]),width:r1(b[2]),height:r1(b[3]),rx:5,'class':'ig-sc-fondo'},g); el('rect',{x:r1(b[0]),y:r1(b[1]),width:r1(righe?Math.min(118,b[2]*.33)-6:b[2]),height:r1(righe?b[3]:piccolo?44:56),rx:4,'class':'ig-sc-filo'},g);
    if(righe) g.classList.add('verticale');
    var hw=righe?Math.min(118,b[2]*.33):b[2], fa=righe?30:piccolo?28:40, ta=tx(g,b[0]+(righe?11:12),b[1]+fa+6,'ig-sc-anno',q.a); ta.style.fontSize=fa+'px';
    var tc=el('text',{x:r1(b[0]+(righe?10:12)),y:r1(b[1]+(righe?fa+26:fa+32)),'class':'ig-sc-chi'},g), nc=avvolgi(tc,q.chi,hw-(righe?18:24),15);
    var tg=el('text',{x:r1(b[0]+(righe?10:12)),y:r1(b[1]+(righe?fa+26:fa+32)+nc*15+2),'class':'ig-sc-giorno'},g); var ng=avvolgi(tg,q.giorno,hw-(righe?18:24),14);
    var top=righe?b[1]+8:b[1]+fa+32+nc*15+ng*14+8;
    q.corpo=righe?[b[0]+hw,b[1]+8,b[2]-hw-10,b[3]-16]:[b[0]+10,top,b[2]-20,b[1]+b[3]-top-10]; });
  /* la pianta di ciascuna scheda: in alto nel corpo (sul telefono in piedi tutto il corpo) */
  var EXT=[-272,-242,292,234];      /* mura e San Pietro; San Paolo resta fuori, segnato sul bordo */
  var P410={porta:TP.porte['Porta Salaria'],case:[100,-192],sall:[78,-165],emi:[7.2,-1],sp:[-259,-108]}, PORTESE=TP.porte['Porta Portese'], ASIN=TP.porte['Porta Asinaria'], GIOVE=[-29,0];
  function pianta(q,k){ var c=q.corpo, ph=righe?c[3]:Math.min(c[3]*(piccolo?.5:.56),c[2]*.92), w=EXT[2]-EXT[0], hh=EXT[3]-EXT[1], kk=Math.min(c[2]/w,ph/hh), ox=c[0]+(c[2]-w*kk)/2-EXT[0]*kk, oy=c[1]+(ph-hh*kk)/2-EXT[1]*kk;
    var cp=el('clipPath',{id:'ig-sc-cp'+k},defs); el('rect',{x:r1(q.b[0]+2),y:r1(q.b[1]+2),width:r1(q.b[2]-4),height:r1(q.b[3]-4),rx:10},cp);
    var B=function(p){ return [ox+p[0]*kk,oy+p[1]*kk]; }, g=el('g',{'class':'ig-sc-pianta','clip-path':'url(#ig-sc-cp'+k+')'},q.g); q.pianta={g:g,B:B,h:ph,k:kk};
    var cv=el('clipPath',{id:'ig-sc-cv'+k},defs), yv=righe?q.b[1]+2:c[1]; el('rect',{x:r1(righe?c[0]:q.b[0]+2),y:r1(yv),width:r1(righe?c[2]+8:q.b[2]-4),height:r1(righe?q.b[3]-4:q.b[1]+q.b[3]-yv-3),rx:righe?0:4},cv); romaAlto(el('g',{'clip-path':'url(#ig-sc-cv'+k+')'},g),B,k===2?550:410,'carta');
    el('path',{d:'M'+TP.mura.map(B).map(xy).join('L')+'Z','class':'ig-sc-mura'},g);
    el('polyline',{points:TP.fiume.filter(function(p){ return p[1]>EXT[1]-40&&p[1]<EXT[3]+60; }).map(B).map(xy).join(' '),'class':'ig-sc-fiume'},g);
    if(!righe) el('rect',{x:r1(q.b[0]+2),y:r1(c[1]+ph*.86),width:r1(q.b[2]-4),height:r1(q.b[1]+q.b[3]-c[1]-ph*.86-3),fill:'url(#ig-sc-velo)'},g);      // la campagna sfuma sotto i numeri, invece di finire con un taglio
    var segni=el('g',{'class':'ig-sc-segni'},g); q.segni=segni; return {g:g,B:B,s:segni}; }
  function freccia(p,a,b,cl){ var g=el('g',{'class':'ig-sc-ingr '+(cl||'')},p), dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy)||1, u=[dx/L,dy/L], e=[b[0]-u[0]*6,b[1]-u[1]*6];
    var l=el('path',{d:'M'+xy(a)+' L'+xy(e),'class':'ig-sc-ingr-l'},g); scopri(l); el('path',{d:'M3 0 L-8 -5 L-5.5 0 L-8 5 Z',transform:'translate('+xy(e)+') rotate('+r1(Math.atan2(u[1],u[0])*180/Math.PI)+')','class':'ig-sc-ingr-p'},g); g._l=l; return g; }
  function fuoco(p,q,incerto){ var g=el('g',{'class':'ig-sc-fuoco',transform:'translate('+xy(q)+')'},p); el('circle',{r:13,fill:'url(#ig-sc-fuoco)','class':'ig-sc-vampa'},g); el('circle',{r:2.4,'class':'ig-brace'},g); if(incerto) el('circle',{r:9,'class':'ig-sc-incerto'},g); return g; }
  function croce(p,q){ var g=el('g',{'class':'ig-sc-rif',transform:'translate('+xy(q)+')'},p); el('circle',{r:9,'class':'ig-sc-rif-c'},g); el('path',{d:'M0 -5 V5 M-3.5 -1.5 H3.5','class':'ig-sc-croce'},g); return g; }
  function nome(p,q,s,dx,dy,an){ var t=tx(p,q[0]+dx,q[1]+dy,'ig-sc-nome',s,an||'start');
    {
      var b=box[PI_.findIndex(function(m){return m.s===p;})], l=largo(t), x=q[0]+dx;
      var deb=an==='end'?x-l:an==='middle'?x-l/2:x, bord=righe?b[0]+Math.min(118,b[2]*.33):b[0]+5;
      t.setAttribute('x',r1(x+clamp(deb,bord,b[0]+b[2]-5-l)-deb));
    }
    return t; }
  var PI_=SC.map(pianta), mA=[], mC=[];
  /* 410 */
  (function(){ var P=PI_[0], B=P.B, po=B(P410.porta), ca=B([P410.porta[0]+14,P410.porta[1]-46]); var ing=freccia(P.s,[ca[0]+8,ca[1]-14],po);
    var campo=el('g',{'class':'ig-sc-campo',transform:'translate('+xy([ca[0]+8,ca[1]-18])+')'},P.s); [[-6,2],[0,-3],[6,2]].forEach(function(q){ el('path',{d:'M'+(q[0]-4)+' '+(q[1]+3)+' L'+q[0]+' '+(q[1]-4)+' L'+(q[0]+4)+' '+(q[1]+3)+' Z','class':'ig-tenda'},campo); });
    var nP=nome(P.s,po,'porta Salaria',-7,-6,'end'); mA.push({g:[ing,campo,nP],l:ing._l,k:0});
    var f1=fuoco(P.s,B(P410.case)), f2=fuoco(P.s,B(P410.sall)), f3=fuoco(P.s,B(P410.emi),true), r1_=croce(P.s,B(P410.sp)), nSP=nome(P.s,B(P410.sp),'San Pietro',0,-12,'middle'), spB=B([-70,EXT[3]-6]), r2=el('g',{'class':'ig-sc-rif'},P.s);
    el('path',{d:'M'+xy([spB[0],spB[1]-6])+' v8 l-4 -4 M'+xy([spB[0],spB[1]+2])+' l4 -4','class':'ig-sc-giu'},r2); tx(r2,spB[0]+8,spB[1]+2,'ig-sc-nome piccolo','San Paolo');
    mC.push({g:[f1,f2,f3,r1_,nSP,r2],k:0}); })();
  /* 455 */
  (function(){ var P=PI_[1], B=P.B, d=[-.838,.546], pp=B(PORTESE), da=B([PORTESE[0]+d[0]*120,PORTESE[1]+d[1]*120]); var ing=freccia(P.s,da,pp,'schema'); var nM=nome(P.s,da,'dal mare',0,14,'middle');
    mA.push({g:[ing,nM],l:ing._l,k:1});
    var gq=B(GIOVE), tet=el('g',{'class':'ig-sc-tetto',transform:'translate('+xy(gq)+')'},P.s); el('path',{d:'M-9 1 L0 -7 L9 1 Z','class':'ig-sc-tetto-a'},tet); el('path',{d:'M0 -7 L9 1 L0 1 Z','class':'ig-sc-tetto-b'},tet); el('rect',{x:-7,y:1,width:14,height:7,'class':'ig-sc-tetto-c'},tet);
    var ex=freccia(P.s,pp,da,'via'); mC.push({g:[tet,ex],l:ex._l,k:1}); })();
  /* 546 */
  (function(){ var P=PI_[2], B=P.B, aq=B(ASIN), da=[aq[0]+28,aq[1]+18]; var ing=freccia(P.s,da,aq,'notte'); var nA=nome(P.s,aq,'porta Asinaria',-4,18,'end'); mA.push({g:[ing,nA],l:ing._l,k:2});
    var f1=fuoco(P.s,B([-125,40])), f2=fuoco(P.s,B([-112,62])), nT=nome(P.s,B([-125,40]),'Trastevere',-14,piccolo?-19:-6,'end');
    var br=el('g',{'class':'ig-sc-brecce'},P.s); var n=TP.mura.length; [Math.floor(n*.12),Math.floor(n*.38),Math.floor(n*.63)].forEach(function(j){ var a=B(TP.mura[j]), b=B(TP.mura[(j+3)%n]); el('path',{d:'M'+xy(a)+' L'+xy(b),'class':'ig-sc-breccia'},br); });
    mC.push({g:[f1,f2,nT,br],k:2}); })();
  var avvB=null; if(PI_[2].h>70){ var b2=SC[2].corpo; avvB=tx(SC[2].g,b2[0]+b2[2],b2[1]+PI_[2].h+(righe?-2:10),'ig-m-schema ig-f','tratti abbattuti: posizione indicativa','end'); if(largo(avvB)>b2[2]) avvB.textContent='brecce: schema'; }
  /* quanto durò: i quadratini dei giorni, uno per giorno */
  function areaSotto(q){ var c=q.corpo; return righe?c:[c[0],c[1]+q.pianta.h+(oriz?14:8),c[2],c[3]-q.pianta.h-(oriz?14:8)]; }
  var DUR=[{n:6,piene:3,num:'3 o 6',et:'giorni',nota:'3 secondo Orosio, 6 secondo Marcellino Comes',corta:'Orosio 3, Marcellino Comes 6'},{n:14,piene:14,num:'14',et:'giorni',nota:'dal 2 al 16 giugno, secondo Prospero',corta:'dal 2 al 16 giugno'},{n:40,piene:0,num:'40',et:'giorni o più',nota:'la città deserta: non è la durata del saccheggio',corta:'città deserta: non la durata del sacco'}];
  var cw=Math.min.apply(null,SC.map(function(q){ return areaSotto(q)[2]; })), qd=clamp(Math.floor(cw/10)-3,9,righe?14:18), giorni=[];
  SC.forEach(function(q,k){ var a=areaSotto(q), g=el('g',{'class':'ig-sc-dur'},q.g), d=DUR[k], fn=righe?24:piccolo?24:34; q.dur=g;
    var tn=tx(g,a[0],a[1]+fn*.9,'ig-sc-num','0'); tn.style.fontSize=fn+'px'; var te=tx(g,a[0],a[1]+fn*.9,'ig-sc-num-t',d.et); q.tn=tn; q.te=te;
    var qk=qd; for(var rg=1;rg<=4;rg++){ var qp=Math.min(qd,Math.floor((a[2]+3)/Math.ceil(d.n/rg))-3); if(qp>=Math.min(qd,11)){ qk=qp; break; } }      /* le file di quadratini più corte possibile: sul telefono 14 giorni in una fila e 40 in tre, a 1280 40 in due */
    var y0=a[1]+fn*.9+10, cols=Math.max(1,Math.floor((a[2]+3)/(qk+3))), cel=[];
    for(var j=0;j<d.n;j++){ var cx=a[0]+(j%cols)*(qk+3), cy=y0+Math.floor(j/cols)*(qk+3), r=el('rect',{x:r1(cx),y:r1(cy),width:qk,height:qk,rx:2.5,'class':'ig-sc-g '+(k===2?'vuoto':j<d.piene?'pieno':'forse')},g); cel.push(r); }
    var yN=y0+Math.ceil(d.n/cols)*(qk+3)+14, tN=el('text',{x:r1(a[0]),y:r1(yN),'class':'ig-sc-nota'},g), nN=avvolgi(tN,d.nota,a[2],14);
    if(yN+(nN-1)*14>a[1]+a[3]+4){ tN.textContent=''; nN=avvolgi(tN,d.corta,a[2],13); if(yN+(nN-1)*13>a[1]+a[3]+6){ tN.textContent=''; tN.style.fontSize='11px'; nN=avvolgi(tN,d.corta,a[2],12); var su=Math.min(14,yN+(nN-1)*12-(a[1]+a[3]+2)); if(su>0) g.setAttribute('transform','translate(0,'+r1(-su)+')'); } }      /* nelle colonne strette (812) la nota non esce più a destra: corpo 11 e, se serve, il blocco sale un poco */
    giorni.push(cel); });
  /* che cosa: le voci con un segno */
  var COSE=[[['fuoco','case vicino alla porta e casa di Sallustio'],['croce','rifugio rispettato a San Pietro e San Paolo'],['forse','la basilica Emilia, probabilmente']],
    [['scudo','niente incendi, stragi e torture: lo ottiene papa Leone'],['bronzo','il bronzo del palazzo imperiale'],['tetto','metà del tetto dorato del tempio di Giove'],['gente','migliaia di prigionieri, con l\'imperatrice e le figlie'],['tesoro','i tesori del Tempio di Gerusalemme, secondo Procopio']],
    [['mura','tratti delle mura abbattuti: «circa un terzo», forse esagerato'],['fuoco','una parte di Trastevere bruciata'],['gente','gli abitanti portati via'],['lettera','i monumenti salvi, per una lettera di Belisario']]];
  function icona(p,tipo,x,y){ var g=el('g',{'class':'ig-sc-ic '+tipo,transform:'translate('+r1(x)+','+r1(y)+')'},p);
    if(tipo==='fuoco'||tipo==='forse') el('path',{d:FIAMMA,transform:'scale(.62)'},g); else if(tipo==='croce') el('path',{d:'M0 -6 V6 M-4 -2 H4'},g); else if(tipo==='scudo') el('path',{d:'M0 -7 L6 -4.5 V0 Q6 5 0 7 Q-6 5 -6 0 V-4.5 Z'},g);
    else if(tipo==='tetto') el('path',{d:'M-7 2 L0 -6 L7 2 Z M-5 3 H5 V6 H-5 Z'},g); else if(tipo==='bronzo') el('path',{d:'M-6 5 H6 L4 -3 H-4 Z M-2 -3 V-6 H2 V-3'},g);
    else if(tipo==='gente'){ [[-4,0],[3,1]].forEach(function(q){ el('circle',{cx:q[0],cy:q[1]-4.5,r:2.2},g); el('path',{d:'M'+(q[0]-3)+' '+(q[1]+6)+' Q'+q[0]+' '+(q[1]-3)+' '+(q[0]+3)+' '+(q[1]+6)+' Z'},g); }); }
    else if(tipo==='tesoro') el('path',{d:'M-6 -1 H6 V6 H-6 Z M-6 -1 Q0 -8 6 -1'},g); else if(tipo==='mura') el('path',{d:'M-7 6 V-2 H-4 V-5 H-1 V-2 H1 V-5 H4 V-2 H7 V1 L3 6 Z'},g);
    else if(tipo==='lettera') el('path',{d:'M-7 -5 H7 V5 H-7 Z M-7 -5 L0 1 L7 -5'},g); return g; }
  var maxV=righe?4:5;      /* le voci che non entrano nel riquadro si tolgono, più giù; il bronzo del palazzo viene subito dopo lo scudo, perché sul telefono non restasse fuori (24 novembre 2026) */
  SC.forEach(function(q,k){ var a=areaSotto(q), g=el('g',{'class':'ig-sc-cose'},q.g), y=a[1]+2, lh=righe?13.5:piccolo?12.5:15, fs=righe?11.5:piccolo?11:13; q.cose=[]; q.coseG=g;
    COSE[k].slice(0,maxV).forEach(function(c){ if(y+lh>a[1]+a[3]) return; var r=el('g',{'class':'ig-sc-cosa'},g); icona(r,c[0],a[0]+7,y+lh*.6); var t=el('text',{x:r1(a[0]+20),y:r1(y+lh*.88),'class':'ig-sc-cosa-t'},r); t.style.fontSize=fs+'px';
      var n=avvolgi(t,c[1],a[2]-22,lh); if(y+n*lh>a[1]+a[3]+2){ r.remove(); return; } q.cose.push(r); y+=n*lh+(righe?3:piccolo?3:6); }); });
  /* il finale: la frase della pagina per ciascun sacco */
  var FINE=[['le fonti divergono','sulla durata'],['un saccheggio','organizzato'],['una città','spopolata']];
  SC.forEach(function(q,k){ var a=areaSotto(q), g=el('g',{'class':'ig-sc-fine'},q.g), fs=righe?20:piccolo?17:24, t=el('text',{x:r1(a[0]),y:r1(a[1]+fs+(righe?2:6)),'class':'ig-sc-fine-t'},g); t.style.fontSize=fs+'px';
    var n=avvolgi(t,'«'+FINE[k][0]+' '+FINE[k][1]+'»',a[2],fs*1.16);
    t.setAttribute('transform','translate(0,'+r1(Math.max(0,(a[3]-fs*1.16*n)/2-5))+')'); q.fine=g; });
  /* le fonti: dal sacco all'anno in cui la fonte scrive. Una riga per fonte: a sinistra chi e che cosa, a destra il tratto dal sacco all'anno in cui scrive */
  var gF=el('g',{'class':'ig-atto'},svg), fb=[pad+(oriz?10:2),pad,W-2*pad-(oriz?20:4),H-2*pad], A0=400, A1=600, top=fb[1]+(righe?40:44), bot=fb[1]+fb[3]-20;
  var FONTI=[[410,[['Girolamo',412,'da Betlemme, fra il 410 e il 414'],['Orosio',417,'intorno al 417: tre giorni'],['Marcellino Comes',500,'VI secolo: sei giorni','sec'],['Procopio',550,'verso il 550: la casa di Sallustio']]],
    [455,[['Prospero',455,'in quei mesi'],['Procopio',550,'verso il 550: il tetto, il bronzo']]],[546,[['Procopio',550,'consigliere di Belisario'],['il continuatore di Marcellino',null,'quando scrive: non detto']]]];
  var VERDETTI=['le fonti non concordano sulla durata','scritto in quei mesi','un testimone, ma forse esagera'];
  var nr=0; FONTI.forEach(function(f){ nr+=f[1].length; }); var rh3=Math.min(righe?30:34,(bot-top-6)/(nr+3*.95)), hh3=rh3*.95, yy=top+4, corsie=[], fitto=rh3<27, fsF=fitto?(TEL?12:11):null;
  /* La colonna dei nomi è larga quanto la scritta più lunga (25 novembre 2026: sull'iPhone «da Betlemme, fra il 410 e il 414» passava sopra la linea del 410 e sul punto
     di Girolamo, perché la colonna era fissa a 112 punti); la linea del tempo comincia dopo. Al massimo metà del riquadro: oltre, la scritta si stringe (adatta) */
  var mis=el('g',null,svg), wN=0; FONTI.forEach(function(f){ f[1].forEach(function(s2){ [['ig-sc-f-n',s2[0]],['ig-sc-f-s',s2[2]]].forEach(function(q){ var t=tx(mis,0,0,q[0],q[1]); if(fsF) t.style.fontSize=fsF+'px'; wN=Math.max(wN,largo(t)); }); }); }); mis.remove();
  var cl=clamp(Math.ceil(wN)+12,96,fb[2]*(righe?.58:piccolo?.46:.36)), lx0=fb[0]+cl+12, lx1=fb[0]+fb[2]-(oriz?10:6);
  var X=function(a){ return lx0+(a-A0)/(A1-A0)*(lx1-lx0); };
  tx(gF,fb[0],fb[1]+14,'ig-m-testata','CHI LO RACCONTA, E QUANDO'); var sotF=tx(gF,fb[0],fb[1]+31,'ig-m-sotto',''); adatta(sotF,'dal sacco all\'anno in cui la fonte scrive',fb[2],{righe:1});
  diradaAsse([400,450,500,550,600].map(function(a){ el('line',{x1:r1(X(a)),x2:r1(X(a)),y1:r1(top),y2:r1(bot),'class':'ig-griglia'},gF); return tx(gF,X(a),bot+15,'ig-asse',String(a),a===400?'start':a===600?'end':'middle'); }));
  FONTI.forEach(function(f,k){ var g=el('g',{'class':'ig-sc-corsia'},gF), cr={g:g,archi:[],punti:[]}; g.style.setProperty('--c',C3[k]);
    var ta=tx(g,fb[0],yy+hh3*.78,'ig-sc-c-anno',String(f[0])); ta.style.fontSize=(righe?16:18)+'px';
    var v=el('g',{'class':'ig-sc-verd'},g), tv=tx(v,fb[0]+largo(ta)+10,yy+hh3*.72,'ig-sc-verd-t',''); adatta(tv,VERDETTI[k],lx1-(fb[0]+largo(ta)+10),{righe:1,min:11}); cr.v=v;
    var xe=X(f[0]); yy+=hh3; var y0=yy;
    f[1].forEach(function(s2,j){ var pg=el('g',{'class':'ig-sc-fonte'},g), y=yy+rh3*.5; el('line',{x1:r1(fb[0]),x2:r1(lx1),y1:r1(yy+rh3),y2:r1(yy+rh3),'class':'ig-sc-c-riga'},pg);
      var tn=tx(pg,fb[0]+8,y-(fitto?2:1),'ig-sc-f-n',''), ts=tx(pg,fb[0]+8,y+(fitto?10:12),'ig-sc-f-s',''); if(fitto){ tn.style.fontSize=fsF+'px'; ts.style.fontSize=fsF+'px'; } adatta(tn,s2[0],cl-6,{righe:1,min:11}); adatta(ts,s2[2],cl-6,{righe:1,min:11});
      if(s2[1]==null){ var d0=el('path',{d:'M'+r1(xe)+' '+r1(y)+' H'+r1(Math.min(lx1,xe+(lx1-lx0)*.16)),'class':'ig-sc-f-ignoto'},pg); tx(pg,Math.min(lx1,xe+(lx1-lx0)*.16)+4,y+4,'ig-sc-f-q','?'); }
      else { var x1=X(s2[1]), ar=el('path',{d:'M'+r1(xe)+' '+r1(y)+' H'+r1(Math.max(xe+.5,x1)),'class':'ig-sc-f-arco'},pg); scopri(ar); cr.archi.push(ar);
        if(s2[3]==='sec') el('rect',{x:r1(X(500)),y:r1(y-5),width:r1(X(600)-X(500)),height:10,rx:5,'class':'ig-sc-f-sec'},pg); else el('circle',{cx:r1(x1),cy:r1(y),r:4.5,'class':'ig-sc-f-p'},pg); }
      el('circle',{cx:r1(xe),cy:r1(y),r:3.2,'class':'ig-sc-c-ev'},pg);
      cr.punti.push(pg); yy+=rh3; });
    el('line',{x1:r1(xe),x2:r1(xe),y1:r1(y0+2),y2:r1(yy-2),'class':'ig-sc-c-asse'},g);
    yy+=rh3*.0; corsie.push(cr); });
  S.passo=function(t){
    var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; });
    var fonti=i>=10&&i<12;
    cls(gSch,'vis',t>=T[0]-300); cls(gSch,'via',fonti);
    SC.forEach(function(q,k){ cls(q.g,'vis',t>=T[0]+k*350); cls(q.g,'ora',i===k+1||i===k+4||i===k+7); cls(q.g,'spenta',(i>=1&&i<=3&&i!==k+1)||(i>=4&&i<=6&&i!==k+4)||(i>=7&&i<=9&&i!==k+7));
      var pv=righe?(i>=0&&i<4):i<10||i>=12; cls(q.pianta.g,'vis',pv&&t>=T[0]+400); });
    mA.forEach(function(m){ var t0=T[m.k+1]+300, f=E.io(fase(t,t0,t0+1400)); traccia(m.l,f); m.g.forEach(function(e){ cls(e,'vis',t>=t0); }); });
    mC.forEach(function(m){ var t0=T[m.k+7]+300; m.g.forEach(function(e,j){ cls(e,'vis',t>=t0+j*250&&(righe?false:true)&&i<10||i>=12&&t>=t0); }); if(m.l) traccia(m.l,E.io(fase(t,t0+800,t0+2400))); });
    if(avvB) cls(avvB,'vis',!righe&&(i===9||i>=12));
    SC.forEach(function(q,k){ var on=i>=4&&i<7, d=DUR[k], t0=T[k+4]+300; cls(q.dur,'vis',on&&t>=T[4]-200);
      var f=E.out(fase(t,t0,t0+(k===2?2600:1600))), n=Math.round(d.n*f); giorni[k].forEach(function(r,j){ cls(r,'vis',j<n); });
      if(k===0&&f>=1){ if(!q.tn._tre){ q.tn._tre=1; q.tn._s=null; q.tn.textContent='3'; el('tspan',{'class':'ig-sc-num-o'},q.tn).textContent=' o '; q.tn.appendChild(document.createTextNode('6')); } }
      else { q.tn._tre=0; scrivi(q.tn,t<t0?'·':k===0?String(Math.max(1,Math.round(6*f))):String(Math.max(1,n))); } fissa(q.te,'x',r1(+q.tn.getAttribute('x')+largo(q.tn)+8));
      cls(q.coseG,'vis',i>=7&&i<10); q.cose.forEach(function(r,j){ cls(r,'vis',t>=T[k+7]+400+j*450); });
      cls(q.fine,'vis',i>=12&&t>=T[12]+500+k*700); });
    cls(gF,'vis',fonti); corsie.forEach(function(c,k){ cls(c.g,'vis',t>=T[10]+300+k*500);
      c.archi.forEach(function(a,j){ traccia(a,E.io(fase(t,T[10]+700+k*500+j*350,T[10]+1900+k*500+j*350))); });
      c.punti.forEach(function(p,j){ cls(p,'vis',t>=T[10]+900+k*500+j*350); }); cls(c.v,'vis',i>=11&&t>=T[11]+400+k*700); });
  };
  S.dura=tFin;
  S.battute=fasi.map(function(f,k){ return {t:T[k],anno:f[0],testo:f[1]}; });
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
  var oriz=W/H>=1.15, piccolo=oriz&&W<700, pad=oriz?16:10, defs=el('defs',null,svg), fasi=ACQUEDOTTI.fasi, i;
  var T=[1300,6600,10400,15400,20400,25000,29800,37600,41600,46200,51000,55600,61400,67600], tFin=T[13]+6800;
  var basso=piccolo&&H<=420, EXT=basso?[-330,-252,335,330]:piccolo||!oriz?[-330,-252,335,250]:[-445,-252,365,262], pieno=oriz&&!piccolo&&H>=420, mb, cb;
  if(pieno){ var zM=(695/2)*H/(W*.64); EXT=[-345,14-zM,350,14+zM]; }      // 23 dicembre 2026: sul computer la città riempie tutta la sinistra del palco
  var ew=EXT[2]-EXT[0], eh=EXT[3]-EXT[1];      // basso: il telefono coricato, pianta più alta e più larga (riserva 100, 7 dicembre 2026)      /* sul telefono la pianta stringe sulla città: la Traiana entra dal bordo */
  if(oriz){ var mw=W*(basso?.66:piccolo?.64:.62)-pad, mh=H-2*pad; var kk=Math.min(mw/ew,mh/eh); mb=[pad+(mw-ew*kk)/2,pad+(mh-eh*kk)/2,ew*kk,eh*kk]; cb=[pad+mw+(piccolo?12:28),pad+2,W-(pad+mw+(piccolo?12:28))-pad,H-2*pad-4];
    if(pieno){ mb=[0,0,W*.64,H]; cb=[mb[2]+26,pad+6,W-mb[2]-26-pad,H-2*pad-8]; } }
  else { var kk2=(W-2*pad)/ew, serve=Math.min(28,W/12)*1.08+32+4*26+4;      // in piedi: la pianta lascia sotto il posto per anno, stato e le quattro righe (prima a 360 x 640 le righe uscivano dal palco)
    if(H-pad-eh*kk2-20<serve) kk2=Math.max(.2,(H-pad-20-serve)/eh); mb=[(W-ew*kk2)/2,pad,ew*kk2,eh*kk2]; cb=[pad,mb[1]+mb[3]+14,W-2*pad,H-(mb[1]+mb[3]+14)-6]; }
  var k=mb[2]/ew, B=function(p){ return [mb[0]+(p[0]-EXT[0])*k, mb[1]+(p[1]-EXT[1])*k]; };
  var cp=el('clipPath',{id:'ig-aq-clip'},defs); el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:pieno?0:12},cp);
  var tav=el('g',{'class':'ig-aq-tavola'},svg), carta=el('g',{'clip-path':'url(#ig-aq-clip)'},tav);
  el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),'class':'ig-aq-fondo'},carta);
  /* il rilievo, ombreggiato dalle quote del modello (luce da nord-ovest) */
  if(!pieno) try{ var Q=TP.quote, cw=Math.round(Math.min(560,mb[2])), ch=Math.round(cw*eh/ew), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; var cx=cv.getContext('2d'), im=cx.createImageData(cw,ch);
    var quota=function(x,z){ var c=(x-Q.x0)/Q.dx, r=(Q.z0-z)/Q.dz; c=clamp(c,0,Q.colonne-1.001); r=clamp(r,0,Q.righe-1.001); var c0=Math.floor(c), r0=Math.floor(r), fc=c-c0, fr=r-r0, n=r0*Q.colonne+c0;
      return ((Q.q[n]*(1-fc)+Q.q[n+1]*fc)*(1-fr)+(Q.q[n+Q.colonne]*(1-fc)+Q.q[n+Q.colonne+1]*fc)*fr)/10; };
    var px=ew/cw;
    for(var yy=0;yy<ch;yy++) for(var xx=0;xx<cw;xx++){ var X0=EXT[0]+xx*px, Z0=EXT[1]+yy*px, e=quota(X0,Z0), gx=(quota(X0+px*2,Z0)-quota(X0-px*2,Z0))/(px*40), gz=(quota(X0,Z0+px*2)-quota(X0,Z0-px*2))/(px*40);
      var sh=clamp(.5-(gx*-1+gz*-1)*3.2,0,1), alto=clamp(e/45,0,1), o=(yy*cw+xx)*4;
      im.data[o]=Math.round(238+alto*10-(1-sh)*52); im.data[o+1]=Math.round(229+alto*6-(1-sh)*56); im.data[o+2]=Math.round(208-alto*10-(1-sh)*60); im.data[o+3]=255; }
    cx.putImageData(im,0,0); href(el('image',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),preserveAspectRatio:'none','class':'ig-aq-rilievo'},carta),cv.toDataURL('image/png')); }catch(err){}
  romaAlto(carta,B,300,'carta');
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
    l.g=el('g',{'class':'ig-aq-linea'},gL); el('path',{d:d,'class':'ig-aq-condotto'},l.g);
    l.acqua=el('path',{d:d,'class':'ig-aq-acqua'},l.g); l.L=lungo(l.acqua); l.acqua.style.strokeDasharray=l.L+' '+l.L;
    l.luce=el('path',{d:d,'class':'ig-aq-scorre'},l.g);
    if(l.r){ var d2='M'+pts.slice(0,l.r).map(xy).join(' L')+(l.ramo&&l.ramo.torna?dR:''); l.torna=el('path',{d:d2,'class':'ig-aq-acqua torna'},l.g); scopri(l.torna); l.lt=el('path',{d:d2,'class':'ig-aq-scorre torna'},l.g); }
    var tq=B(l.taglio); l.x=el('g',{'class':'ig-aq-taglio',transform:'translate('+xy(tq)+')'},gL); el('circle',{r:8,'class':'ig-aq-taglio-c'},l.x); el('path',{d:'M-4 -4 L4 4 M4 -4 L-4 4','class':'ig-aq-taglio-x'},l.x); });
  /* i nomi degli acquedotti */
  var NOMI=[[0,[212,94],'Claudia','start'],[1,[166,-58],'Marcia','end'],[2,[-28,-150],'Vergine','end'],[3,[piccolo||!oriz?-282:-330,26],'Traiana','middle'],[4,[180,222],'Antoniniano','middle']];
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
  var schC=tx(carta,pieno?mb[2]-12:mb[0]+10,mb[1]+(pieno?22:18),'ig-m-schema ig-f su-carta','campi e tagli: posizioni indicative',pieno?'end':'start'); if(largo(schC)>mb[2]-20) schC.textContent='posizioni indicative';
  var schA=tx(carta,pieno?mb[2]-12:mb[0]+10,mb[1]+(pieno?22:18),'ig-m-schema ig-f su-carta','tracciati: ricostruzione del modello',pieno?'end':'start'); if(largo(schA)>mb[2]*.7) schA.textContent='tracciati: ricostruzione';
  el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:pieno?0:12,'class':'ig-m-cornice'+(pieno?' piena':'')},tav);
  /* i mulini sulle barche: un riquadro ingrandito sopra la pianta */
  var vw=Math.min(oriz?mb[2]*(pieno?.56:.48):mb[2]*.62,pieno?330:290), vh=vw*.62, vb=[mb[0]+mb[2]-vw-12,mb[1]+mb[3]-vh-12,vw,vh];
  var gV=el('g',{'class':'ig-aq-vign'},svg), cpV=el('clipPath',{id:'ig-aq-cv'},defs); el('rect',{x:r1(vb[0]),y:r1(vb[1]),width:r1(vb[2]),height:r1(vb[3]),rx:10},cpV);
  var pB=B([-111.7,4.6]); el('path',{d:'M'+xy(pB)+' L'+xy([vb[0],vb[1]+vb[3]*.3]),'class':'ig-aq-guida'},gV);
  var vin=el('g',{'clip-path':'url(#ig-aq-cv)'},gV); el('rect',{x:r1(vb[0]),y:r1(vb[1]),width:r1(vb[2]),height:r1(vb[3]),'class':'ig-aq-v-acqua'},vin);
  /* Rifatto il 7 dicembre 2026 (l'utente: «Migliora infografica acquedotti in particolare i mulini»), dall'alto e col fiume che scorre da sinistra, su Procopio V 19, 19-27
     (in src/testi/vita-roma-fonti.md): le funi da una riva all'altra; due barche legate affiancate, a due piedi l'una dall'altra, dove la corrente esce più forte
     dall'arcata del ponte; due mulini su ogni barca e la ruota appesa fra le due; altre coppie dietro, in fila verso valle (prima le coppie stavano una accanto all'altra).
     Schema: il numero delle coppie (tre), le misure, la forma dei mulini e delle ruote */
  var rvH=Math.max(17,vb[3]*.15), aq0=vb[1]+rvH, aq1=vb[1]+vb[3]-rvH, aqM=(aq0+aq1)/2, bs=Math.min(vb[2]/250,(aq1-aq0)/56), ptW=Math.max(12,vb[2]*.07), arc=(aq1-aq0)*.36;
  for(i=0;i<8;i++){ var ox2=vb[0]+ptW+i*vb[2]*.13, on=el('path',{d:'M'+r1(ox2)+' '+r1(aq0-20)+' q3 10 0 20 t0 20 t0 20 t0 20 t0 20 t0 20 t0 20 t0 20','class':'ig-aq-v-onda x'},vin); on.style.animationDelay=(-i*.35)+'s'; }
  [-1,1].forEach(function(sy){ el('path',{d:'M'+r1(vb[0]+ptW)+' '+r1(aqM+sy*arc*.5)+' L'+r1(vb[0]+vb[2])+' '+r1(aqM+sy*arc*1.1),'class':'ig-aq-v-filo'},vin); });      // la corrente dell'arcata, che si allarga verso valle
  el('rect',{x:r1(vb[0]),y:r1(vb[1]),width:r1(vb[2]),height:r1(rvH),'class':'ig-aq-v-riva'},vin); el('rect',{x:r1(vb[0]),y:r1(aq1),width:r1(vb[2]),height:r1(rvH),'class':'ig-aq-v-riva'},vin);
  [[aq0-2,aqM-arc/2],[aqM+arc/2,aq1+2]].forEach(function(p){ el('rect',{x:r1(vb[0]),y:r1(p[0]),width:r1(ptW),height:r1(p[1]-p[0]),'class':'ig-aq-v-ponte'},vin); });      // il ponte: le pile, e fra le due l'arcata
  [['ig-aq-v-catena-f'],['ig-aq-v-catena']].forEach(function(k){ el('path',{d:'M'+r1(vb[0]+ptW*.45)+' '+r1(aq0-3)+' V'+r1(aq1+3),'class':k[0]},vin); });      // la catena di ferro tesa a monte del ponte contro alberi e cadaveri gettati dai Goti (Procopio V 19; riserva 846)
  tx(vin,vb[0]+4,vb[1]+rvH*.72,'ig-aq-v-ponte-t','il ponte');
  var coppie=[]; [.33,.6,.87].forEach(function(fx,j){ var cx2=vb[0]+ptW+(vb[2]-ptW)*fx-26*bs, g=el('g',{transform:'translate('+r1(cx2)+','+r1(aqM)+') scale('+Math.round(bs*100)/100+')'},vin);
    el('path',{d:'M-30 '+r1(-(aq1-aq0)/2/bs)+' V'+r1((aq1-aq0)/2/bs),'class':'ig-aq-v-fune'},g);      // la fune da una riva all'altra, a cui la coppia è legata: si ferma sul bordo delle rive, così non passa sopra la scritta della riva bassa
    [-1,1].forEach(function(sy){ var y=sy*11; el('path',{d:'M-26 '+(y-6)+' Q-33 '+y+' -26 '+(y+6)+' L24 '+(y+6)+' Q30 '+y+' 24 '+(y-6)+' Z','class':'ig-aq-v-barca'},g);
      [-19,5].forEach(function(x){ el('rect',{x:x,y:y-4.5,width:12,height:9,rx:1.2,'class':'ig-aq-v-casa'},g); }); });      // due mulini per barca
    var rv=el('g',{'class':'ig-aq-v-ruota x'},g); el('rect',{x:-8,y:-5,width:16,height:10,rx:1.5,'class':'ig-aq-v-ruota-o'},rv); for(var q2=-6.75;q2<=6.75;q2+=4.5) el('line',{x1:q2,x2:q2,y1:-5,y2:5,'class':'ig-aq-v-pala'},rv); rv.style.animationDelay=(-j*.3)+'s';
    el('line',{x1:0,x2:0,y1:-14,y2:14,'class':'ig-aq-v-asse'},g); coppie.push(g); });
  var vt=tx(gV,vb[0]+8,vb[1]+vb[3]-rvH*.3,'ig-aq-v-t','','start'); adatta(vt,'funi, barche, mulini, ruota e catena descritti da Procopio; numero e misure ipotetici',vb[2]-16,{righe:1,min:12}); if(largo(vt)>vb[2]-16) adatta(vt,'numero e forma: ipotesi',vb[2]-16,{righe:1,min:12}); if(largo(vt)>vb[2]-16) adatta(vt,'numero: ipotesi',vb[2]-16,{righe:1,min:12});
  el('rect',{x:r1(vb[0]),y:r1(vb[1]),width:r1(vb[2]),height:r1(vb[3]),rx:10,'class':'ig-aq-v-cornice'},gV);
  var vtitF=el('rect',{rx:8,'class':'ig-aq-v-tit-f'},gV), vtit=tx(gV,vb[0]+10,vb[1]-9,'ig-aq-v-tit','I mulini sulle barche di Belisario');
  if(largo(vtit)>vb[2]) vtit.textContent='Mulini sulle barche'; nelRiquadro(vtit,mb,8);
  vtitF.setAttribute('x',r1(+vtit.getAttribute('x')-6)); vtitF.setAttribute('y',r1(vb[1]-25)); vtitF.setAttribute('width',r1(largo(vtit)+12)); vtitF.setAttribute('height',22);      // un fondo sotto il titolo: prima stava sopra i condotti della pianta
  var sottoV=NOMI.map(function(n){ var t=LINEE[n[0]].nome, b; try{ b=t.getBBox(); }catch(e){ return false; } return b.x<vb[0]+vb[2]&&b.x+b.width>vb[0]&&b.y<vb[1]+vb[3]&&b.y+b.height>vb[1]-24; });      // i nomi degli acquedotti che il riquadro dei mulini coprirebbe: mentre c'è, si nascondono (24 novembre 2026)
  /* i nomi degli acquedotti e dei luoghi non stanno sulle linee né sui segni (25 novembre 2026: «Antoniniano» e «mulini del Gianicolo» erano scritti sopra i condotti);
     si rifà quando un nome cambia (Sabbatina, Iovia) */
  var OST=[]; LINEE.forEach(function(l){ OST.push(l.g.firstChild); OST.push(l.x); }); TERME.concat([meta,mulG,barche]).forEach(function(g){ OST.push(g); }); [].forEach.call(gCa.childNodes,function(g){ OST.push(g); }); [pietro,later].forEach(function(g){ OST.push(g.firstChild); });
  function liberaNomi(){ liberaScritte(svg,[0,1,2,3,4].map(function(j){ return LINEE[j].nome; }).concat([etMul,pietro.lastChild,later.lastChild]),OST,mb); }
  liberaNomi(); var nomiOra='';
  /* la colonna: anno, stato, quadro di ciò che funziona */
  var gC=el('g',{'class':'ig-p-col-d'},svg), fsA=oriz?Math.min(piccolo?30:52,cb[2]/4.6):Math.min(28,W/12), tA=tx(gC,cb[0],cb[1]+fsA*.82,'ig-p-anno',''), tSt=el('text',{x:r1(cb[0]),y:r1(cb[1]+fsA*1.08+(oriz?14:12)),'class':'ig-p-stato'},gC);
  var STATI=['L\'ACQUA DI ROMA','UN DIVIETO','L\'ASSEDIO','I TAGLI','LE TERME A SECCO','I MULINI FERMI','I MULINI SULLE BARCHE','FINE DELL\'ASSEDIO','UNA LEGGE','L\'INCURIA','I RESTAURI','LA SABBATINA','TRE CONDOTTI','CIÒ CHE RESTA'];
  var yQ=cb[1]+fsA*1.08+(oriz?(piccolo?46:40):32), RIG=[['terme','LE GRANDI TERME'],['citta','L\'ACQUA IN CITTÀ'],['gianicolo','I MULINI DEL GIANICOLO'],['barche','I MULINI SULLE BARCHE']];
  var rh=oriz?(piccolo?36:44):clamp((cb[1]+cb[3]-yQ)/4,24,30), quadro=[], stretta=cb[2]<200||!oriz&&cb[2]<330;
  RIG.forEach(function(r,j){ var y=yQ+j*rh, g=el('g',{'class':'ig-aq-q'},gC); el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(y),y2:r1(y),'class':'ig-p-sch-filo'},g);
    el('circle',{cx:r1(cb[0]+6),cy:r1(y+(oriz?rh*.5:rh*.5)),r:5,'class':'ig-aq-q-luce'},g); var tk=tx(g,cb[0]+18,y+(oriz?(piccolo?14:17):rh*.66),'ig-p-sch-k',stretta?r[1].replace('I MULINI DEL ','').replace('I MULINI SULLE ','SULLE ').replace('LE GRANDI ','').replace('L\'ACQUA IN ','IN '):r[1]);
    var tv=tx(g,oriz?cb[0]+18:cb[0]+cb[2],y+(oriz?(piccolo?30:36):rh*.66),'ig-aq-q-v','',oriz?'start':'end'); if(!oriz) tk.setAttribute('class','ig-p-sch-k'); quadro.push({g:g,v:tv,k:r[0]}); });
  var yLP=yQ+RIG.length*rh+16, gLP=el('g',null,gC), cit=null;
  if(oriz&&!piccolo&&cb[1]+cb[3]-yLP>90){ cit=citazione(gLP,cb[0],yLP,cb[2],'«Fece scorrere l\'acqua in abbondanza, come in antico, nell\'atrio del beato Pietro e anche dentro la città, cioè al Gianicolo, dove giravano le mole.»','Liber Pontificalis, vita di Adriano I',Math.min(16,cb[2]/22)); if(cit._h>cb[1]+cb[3]-yLP){ cit.remove(); cit=null; } }
  /* le tre cifre della scheda degli acquedotti (messe d'accordo il 23 novembre 2026): il numero in alto, la sua etichetta sotto, mai sovrapposti (24 novembre 2026: prima l'etichetta
     si misurava prima di ingrandire il numero e finiva sotto le cifre) */
  var cit14=null; if(oriz&&!piccolo&&cb[1]+cb[3]-yLP>60){ var g14=el('g',{'class':'ig-ad-num'},gC), cw3=cb[2]/3, fsN=Math.min(36,cw3*.36), yE=yLP+fsN*.85+15, hMax=0, fondo=cb[1]+cb[3];
    [['11','grandi acquedotti'],['19','con i rami, catalogo del IV secolo'],['14','secondo Procopio, nel 537']].forEach(function(c,j){ var x=cb[0]+j*cw3, n=tx(g14,x,yLP+fsN*.85,'ig-aq-num',c[0]); n.style.fontSize=r1(fsN)+'px';
      var e=el('text',{x:r1(x),y:r1(yE),'class':'ig-aq-num-t'},g14); hMax=Math.max(hMax,avvolgi(e,c[1],cw3-12,13.5)); });
    var nota=el('text',{x:r1(cb[0]),y:r1(yE+(hMax-1)*13.5+22),'class':'ig-aq-num-n'},g14), nN=avvolgi(nota,'Le fonti consultate non spiegano perché Procopio conti quattordici acquedotti.',cb[2],16);
    if(yE+(hMax-1)*13.5+22+(nN-1)*16+4>fondo) nota.remove();      // senza posto, la nota resta nelle avvertenze
    if(yE+(hMax-1)*13.5+4>fondo) g14.remove(); else cit14=g14; }
  function stato(ii,t){ var c=ii>=3&&!(ii===3&&t<T[3]+2400);
    return {terme:ii<4&&!(ii===3&&t>=T[3]+2400)?['su','in funzione']:ii>=13?['mai','chiuse per sempre']:['giu','senz\'acqua'],
      citta:!c?['su','in funzione']:ii>=12?['su','torna con la Vergine']:['giu','si ferma'],
      gianicolo:ii<5&&!c?['su','girano']:ii<5?['giu','senz\'acqua']:ii>=11?['su','girano di nuovo']:['giu','fermi'],
      barche:ii<6?['no','—']:ii>=13?['su','fino al 1870']:ii<8?['su','macinano']:['no','dopo: nessuna notizia']}; }
  var visto=-1;
  S.passo=function(t){
    var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; }); var ii=Math.max(0,i);
    cls(tav,'vis',t>=T[0]-500); cls(schA,'vis',t>=T[0]+600&&i<2); cls(schC,'vis',i>=2&&i<6);
    var tg=T[3]+500, dr=E.io(fase(t,tg+900,tg+5200)), torna=[E.io(fase(t,T[11]+300,T[11]+3000)),E.io(fase(t,T[12]+300,T[12]+2800))];
    LINEE.forEach(function(l,j){ var tj=tg+j*220; cls(l.x,'vis',t>=tj&&i<10); cls(l.x,'taglia',t>=tj&&t<tj+800);
      var d=E.io(fase(t,tj+400,tj+4200)); fissa(l.acqua,'stroke-dashoffset',r1(-l.L*d)); cls(l.luce,'via',t>=tj); cls(l.g,'secca',d>=1);
      if(l.torna){ var f=j===3?torna[0]:torna[1]; traccia(l.torna,f); cls(l.lt,'vis',f>=1); } });
    cls(gN,'vis',t>=T[0]+500); [0,1,2,3,4].forEach(function(j){ var n=LINEE[j].nome; cls(n,'acceso',(i===11&&j===3)||(i===12&&(j===0||j===1||j===2))); });
    if(i>=12) scrivi(LINEE[1].nome,'Marcia (Iovia?)'); else scrivi(LINEE[1].nome,'Marcia');
    if(i===11) scrivi(LINEE[3].nome,'Sabbatina (Traiana)'); else if(i<11) scrivi(LINEE[3].nome,'Traiana');
    var nn=LINEE[3].nome.textContent+LINEE[1].nome.textContent; if(nn!==nomiOra){ nomiOra=nn; liberaNomi(); }
    var asciutte=t>=T[3]+2400;
    TERME.forEach(function(g,j){ cls(g,'vis',t>=T[0]+300); cls(g,'spente',asciutte); cls(g,'mai',i>=13); cls(g,'ora',i===4&&t<T[5]); });
    cls(meta,'vis',t>=T[0]+300); cls(meta,'spente',asciutte&&!(i>=12&&false)); cls(mulG,'vis',t>=T[0]+300); cls(mulG,'fermo',i>=5&&i<11||(i===3||i===4)&&asciutte); cls(etMul,'vis',i===0||i===5||i===11);
    cls(pietro,'vis',i===11||i===0); cls(later,'vis',i===12);
    cls(gCa,'vis',i>=2&&i<8);
    var vV=i===6||i===7&&t<T[7]+1500; cls(barche,'vis',i>=6&&i<8||i>=13); cls(gV,'vis',vV); NOMI.forEach(function(n,j){ cls(LINEE[n[0]].nome,'coperto',vV&&sottoV[j]); });
    /* la colonna */
    cls(gC,'vis',t>=T[0]-300);
    if(i!==visto){ visto=i; scrivi(tA,i<0?'':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>16){ fa-=2; tA.style.fontSize=fa+'px'; } tSt.textContent=''; if(i>=0){ if(piccolo) adatta(tSt,STATI[ii],cb[2],{righe:2,lh:17}); else avvolgi(tSt,STATI[ii],cb[2],17); } }      // nella colonna stretta al più due righe: la terza finiva sulle righe sotto (7 dicembre 2026)
    var st=stato(ii,t); quadro.forEach(function(q){ var v=st[q.k]; if(q.v._s!==v[1]){ q.v.style.fontSize=''; scrivi(q.v,v[1]); if(oriz) stringi(q.v,cb[2]-20); } ['su','giu','mai','no'].forEach(function(c){ cls(q.g,c,v[0]===c); }); cls(q.g,'vis',t>=T[0]+200+quadro.indexOf(q)*200); });
    if(cit) cls(cit,'vis',i===11&&t>=T[11]+1200); if(cit14) cls(cit14,'vis',i===0&&t>=T[0]+1800);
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
    ["409-455","Nel 409 Vandali, Alani e Svevi passano i Pirenei. Nel 429 i Vandali di Genserico attraversano lo stretto di Gibilterra; nel 439 prendono Cartagine, e nel 455 saccheggiano Roma."],
    ["I regni","Molti di questi popoli fondano regni nei territori dell'antico impero romano: alcuni durano pochi decenni, altri secoli."],
    ["I regni","Il regno dei Vandali cade nel 534, sconfitto da Belisario; quello dei Goti d'Italia nel 552. I Visigoti vengono sconfitti dagli eserciti del califfato nel 711; il regno longobardo passa a Carlo Magno nel 774."],
    ["Quanti?","Quanti Vandali attraversarono il mare nel 429? Vittore di Vita parla di 80.000 persone, con le famiglie al seguito. La cifra è discussa."],
    ["Quanti?","Procopio offre una spiegazione: Genserico aveva diviso il suo popolo in ottanta compagnie e attribuito a ogni capo il titolo di comandante «di mille», per far apparire l'esercito più numeroso."],
    ["Quanti?","Lo storico Peter Heather stima fra 15.000 e 20.000 combattenti, più le famiglie. Altri storici propongono cifre più basse."],
    ["I patti","Gli accordi con Roma variavano da un gruppo all'altro: i federati erano alleati legati da un trattato; i laeti potevano insediarsi nell'impero in cambio dell'obbligo di prestare servizio militare; altri entravano direttamente nell'esercito romano."],
    ["I patti","Che cosa ricevevano in cambio? In Africa i Vandali ottennero terre. Per i federati, invece, Walter Goffart ipotizza che ricevessero una parte delle imposte riscosse nelle province: le fonti si prestano a più interpretazioni."]],
  fonte:"Intermezzo «I barbari» e tappe del 376-378, 406, 409, 418, 429, 439, 451, 455, 493, 507, 534, 552, 568, 711, 780 e 843 di questa pagina, con la voce di Girolamo (lettera 123) e i riquadri degli storici. La carta è quella della pagina: le posizioni dei popoli e le loro rotte sono indicative, i punti di attraversamento del Reno e del Danubio non sono noti, e il percorso dei Vandali collega i luoghi citati dalle fonti. I nomi dell'elenco di Girolamo sono distribuiti sulla Gallia senza indicare posizioni precise, perché l'autore non le specifica. La freccia delle truppe richiamate in Italia è uno schema. Nelle righe dei regni gli anni d'inizio sono spesso incerti (per gli Angli e i Sassoni la data è discussa); della fine del regno dei Burgundi questa pagina non parla. Le cifre dei Vandali non sono direttamente confrontabili: Vittore di Vita conta tutte le persone, Heather i soli combattenti." };
/* BB-FOTO. Solo all'apertura. La copia del rilievo è quella di Bucarest. */
function disegnaBarbari(svg,S,W,H){
  disegnaCarteBarbari(svg,S,W,H);
  var foto={src:'img/infografiche/colonna-traiana-daci.jpg',w:1400,h:1050,
    alt:"A sinistra i Daci attaccano i soldati di Traiano. Al centro si incrociano i grandi scudi dei combattenti.",
    did:"Colonna Traiana (113), nel calco in gesso di Bucarest: a sinistra i Daci attaccano i soldati di Traiano.",
    autore:"Joe Mabel",licenza:"CC BY-SA 3.0",pagina:"https://commons.wikimedia.org/wiki/File:Traj_col_battle_5.jpg"};
  var passo=S.passo, intervallo=7000;
  S.battute.forEach(function(b){ b.t+=intervallo; });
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
  if(POCO){ S.fermo=function(lato){ var li=lato.querySelector('.ig-elenco>li'), f=figura(); if(!li) return f; li.appendChild(f); return document.createDocumentFragment(); }; return; }      // nell'elenco la fotografia sta con la prima voce, «Come li vedeva Roma»
  var strato=S.strato('ig-bb-apertura');
  strato.appendChild(figura());
  S.passo=function(t){
    var mostra=t<intervallo+1300;
    if(strato.hidden===mostra) strato.hidden=!mostra;
    passo(Math.max(0,t-intervallo));
  };
}
function disegnaCarteBarbari(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.popoli||!G.citta) return;
  var oriz=W/H>=1.15, piccolo=oriz&&W<700, pad=oriz?16:10, defs=el('defs',null,svg), fasi=BARBARI.fasi, i;
  var T=[1300,6600,12000,17400,23400,28600,34000,41000,47000,53000,58000,63600,69000,75000], tFin=T[13]+7200;
  var CP={goti:'#8054C3',vandali:'#967E56',svevi:'#AD6B0A',burgundi:'#C16BBC',franchi:'#405D83',alamanni:'#7A6A55',sassoni:'#848FB4',longobardi:'#725302',ostrogoti:'#5E7F58',unni:'#67664E'};
  /* i nomi scritti nel colore del popolo, scuriti quanto basta per leggersi sul fondo chiaro (contrasto di almeno 4,7 a 1: 26 novembre 2026, prima Sassoni, Burgundi e altri
     restavano fra 3 e 4); barre e punti tengono il colore pieno */
  function scuro(hex){ var c=[1,3,5].map(function(k){ return parseInt(hex.substr(k,2),16); }), L=function(v){ return v.map(function(x){ x/=255; return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4); }); };
    for(var n=0;n<30;n++){ var l=L(c), Y=.2126*l[0]+.7152*l[1]+.0722*l[2]; if((.88+.05)/(Y+.05)>=4.7) break; c=c.map(function(x){ return x*.93; }); }
    return '#'+c.map(function(x){ return ('0'+Math.round(x).toString(16)).slice(-2); }).join(''); }
  var CT={}; Object.keys(CP).forEach(function(k){ CT[k]=scuro(CP[k]); });
  /* impaginazione: la carta e la colonna */
  var mb, cb;
  if(oriz){ var mw=Math.round(W*(piccolo&&H<=420?.7:piccolo?.66:.64))-pad; mb=[pad,pad,mw,H-2*pad]; cb=[pad+mw+(piccolo?12:26),pad+2,W-(pad+mw+(piccolo?12:26))-pad,H-2*pad-4]; }      // col telefono coricato la carta prende un poco di più (riserva 100)
  else { var mh=Math.round(Math.min(H*.6,(W-2*pad)/1.25)); mb=[pad,pad,W-2*pad,mh]; cb=[pad,pad+mh+12,W-2*pad,H-(pad+mh+12)-6]; }
  function vista(c,w,h){ var r=mb[2]/mb[3]; if(w/h<r) w=h*r; else h=w/r; return [c[0]-w/2,c[1]-h/2,w,h]; }
  function scatola(e){ var b=e.getBBox(), m=e.getCTM(); return [m.e+b.x*m.a,m.f+b.y*m.d,m.e+(b.x+b.width)*m.a,m.f+(b.y+b.height)*m.d]; }      // in piedi (18 dicembre 2026): le scritte che si toccano sul telefono si spostano fra posti scritti qui sotto
  function urta(a,b){ return a[0]<b[2]+2&&b[0]<a[2]+2&&a[1]<b[3]+2&&b[1]<a[3]+2; }
  function ostacoli(F,e){ var g=e.parentNode; return [].filter.call(F.sopra.querySelectorAll('text,rect.ig-bb-tag-r,rect.ig-bb-fascia,rect.ig-bb-cita-fondo'),function(o){ return o!==e&&o.parentNode!==g&&(o.tagName==='rect'||o.textContent!==''); }).map(scatola); }
  function libera(F,e,posti){ var x0=+e.getAttribute('x'), y0=+e.getAttribute('y'), a0=e.getAttribute('text-anchor'), alt=ostacoli(F,e);      // il primo posto libero (dentro la carta, senza toccare altre scritte); se nessuno lo è, resta dov'era
    for(var i=0;i<posti.length;i++){ e.setAttribute('x',r1(x0+posti[i][0])); e.setAttribute('y',r1(y0+posti[i][1])); if(posti[i][2]) e.setAttribute('text-anchor',posti[i][2]); else if(a0) e.setAttribute('text-anchor',a0);
      var b=scatola(e); if(b[0]>=mb[0]+4&&b[2]<=mb[0]+mb[2]-4&&b[1]>=mb[1]+2&&b[3]<=mb[1]+mb[3]-2&&!alt.some(function(o){ return urta(b,o); })) return true; }
    e.setAttribute('x',r1(x0)); e.setAttribute('y',r1(y0)); if(a0) e.setAttribute('text-anchor',a0); return false; }
  var nC=0; function carta(V,stati){ var g=el('g',{'class':'ig-atto'},svg), F=finestra(g,defs,'ig-bb-c'+(++nC),V,mb,{stati:stati}); F.atto=g;
    Object.keys(stati||{}).forEach(function(r){ if(stati[r]==='regno:unni'&&G.regioni[r]){ var p=el('path',{d:G.regioni[r].d,'class':'ig-fin-reg ig-bb-unni'},null); F.carta.insertBefore(p,F.carta.querySelector('image')); F.reg[r]=p; } });
    return F; }
  function punto(F,p,nome,cl,dx,dy,an){ var q=F.M(p), g=el('g',{'class':'ig-bb-pop '+(cl||''),transform:'translate('+xy(q)+')'},F.sopra); g.style.setProperty('--c',CP[cl]||'#3B2F26'); g.style.setProperty('--ct',CT[cl]||'#3B2F26');
    el('circle',{r:9,'class':'ig-bb-pop-a'},g); el('circle',{r:4.6,'class':'ig-bb-pop-p'},g); if(nome) tx(g,dx||0,dy==null?-10:dy,'ig-bb-pop-n',nome,an||'middle'); return g; }
  function data(F,a,b){ var g=el('g',{'class':'ig-bb-data'},F.sopra), t1=tx(g,mb[0]+14,mb[1]+(piccolo||!oriz?26:34),'ig-bb-data-1',a); t1.style.fontSize=(piccolo||!oriz?19:26)+'px'; if(b) tx(g,mb[0]+14,mb[1]+(piccolo||!oriz?48:60),'ig-bb-data-2',b); return g; }
  /* A. da dove vengono (235) e il Danubio (376) */
  /* Per 235 e 376 in orizzontale, la chiave va sotto la carta.
     Ripristiniamo il riquadro di partenza prima degli atti successivi. */
  var fasciaA=piccolo&&H<=420&&W>=405, solito=mb;
  if(fasciaA) mb=[6,6,W-12,H-78];
  var VA=vista([608,178],piccolo||!oriz?440:500,piccolo||!oriz?190:180), FA=carta(VA,statiDi(235)), PA=[];
  var P235=[['franchi','Franchi',piccolo||!oriz?0:-8,piccolo||!oriz?16:4,piccolo||!oriz?'start':'end'],['sassoni','Sassoni',8,piccolo||!oriz?-5:4,'start'],['longobardi','Longobardi',8,4,'start'],['burgundi','Burgundi',8,4,'start'],['alamanni','Alamanni',piccolo||!oriz?6:-8,piccolo||!oriz?15:12,piccolo||!oriz?'start':'end'],['svevi','Svevi',8,-4,'start'],['vandali','Vandali',oriz&&!piccolo?0:8,oriz&&!piccolo?-12:5,oriz&&!piccolo?'middle':'start'],['goti','Goti',0,-12,'middle'],['ostrogoti','Ostrogoti',0,-12,'middle']];
  P235.forEach(function(q,j){ var t=G.popoli[q[0]].t[0]; var g=punto(FA,[t[1],t[2]],q[1],q[0]==='ostrogoti'?'goti':q[0],q[2],q[3],q[4]); g._t=T[0]+400+j*260; PA.push(g); });
  var uP=G.popoli.unni.t, unniA=punto(FA,[uP[2][1],uP[2][2]],'Unni','unni',0,piccolo?-34:!oriz?-46:-12,'middle'), rGoti=rotta(FA.sopra,defs,[[699.8,222.7],[700,250],[699.5,285.4]].map(FA.M),{c:CP.goti,nome:'376',dove:.5,dx:-8,an:'end'});
  var rUnni=rotta(FA.sopra,defs,[[uP[0][1],uP[0][2]],[uP[1][1],uP[1][2]],[uP[2][1],uP[2][2]]].map(FA.M),{c:CP.unni,schema:true});
  var dA=data(FA,'235','la carta di questa pagina'), dA2=data(FA,'376','il Danubio');
  if(fasciaA||!oriz) [dA,dA2].forEach(function(blocco){
    [].forEach.call(blocco.children,function(t){
      t.setAttribute('x',mb[0]+mb[2]-14); t.setAttribute('text-anchor','end');
    });
  });
  var avvA=tx(FA.sopra,mb[0]+mb[2]-10,mb[1]+mb[3]-10,'ig-m-avverte su-carta','posizioni indicative','end');
  mb=solito;
  /* B. il Reno, 406: di notte */
  var VB=vista([432,184],piccolo||!oriz?120:150,piccolo||!oriz?78:84), FB=carta(VB,statiDi(406)), notte=el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mb[2]),height:r1(mb[3]),rx:12,'class':'ig-bb-notte'},FB.zoom);
  FB.zoom.appendChild(FB.sopra);
  var rV=rotta(FB.sopra,defs,[[516.9,200.6],[490,200],[468.8,198.5],[438.8,181.2],[418,176.5]].map(FB.M),{c:CP.vandali,nome:'Vandali e Alani',dove:.55,dy:18}), rS=rotta(FB.sopra,defs,[[470,165],[446,170.5],[421,175]].map(FB.M),{c:CP.svevi,nome:'Svevi',dove:.4,dy:-12});      // 18 dicembre 2026 (l'utente: «È corretto che passano il Reno in due posti separati?»): no, nessuna fonte letta dà due passaggi; la freccia degli Svevi finiva a sud di Magonza solo per disegno, ora arriva allo stesso punto dei Vandali
  var mag=luogo(FB.sopra,FB.C('magonza'),'Magonza',-9,4,'end','grande'), reno=tx(FB.sopra,FB.M([421,160])[0],FB.M([421,160])[1],'ig-bb-fiume','Reno','middle');
  var fMag=segnoCarta(FB.sopra,'fuoco',FB.M([415.9,175.6]),1.2), dB=data(FB,'31 dicembre 406','o un anno prima, secondo alcuni studiosi');
  var avvB=tx(FB.sopra,mb[0]+mb[2]-10,mb[1]+mb[3]-10,'ig-m-avverte su-carta chiaro','il punto del passaggio: uno schema','end');
  if(!oriz){ var bR=reno.getBBox(), bDB=dB.getBBox(); if(bR.y<bDB.y+bDB.height+3&&bR.x<bDB.x+bDB.width+3){ var qRn=FB.M([421,194]); reno.setAttribute('x',r1(qRn[0])); reno.setAttribute('y',r1(qRn[1])); } }      // in piedi «Reno» finiva sotto «o un anno prima…»: scende lungo il fiume, sotto Magonza
  if(!oriz) libera(FB,rS.et,[[0,0],[0,26],[-26,0],[26,0]]);      // e «Svevi» sotto la data, a 375x600
  /* C. l'elenco di Girolamo sulle Gallie */
  var LISTA=['Quadi','Vandali','Sarmati','Alani','Gepidi','Eruli','Sassoni','Burgundi','Alamanni'], POS=[[336,178],[392,196],[312,214],[364,226],[404,246],[322,256],[372,268],[344,296],[396,288]], tag=[];
  var VC=vista([366,252],220,200);
  if(!oriz){ var aC=mb[1]+32, bC=mb[1]+mb[3]-78, kC=mb[3]/VC[3];      // fra la nota in alto e la citazione in basso (18 dicembre 2026, iPhone dell'utente a 393x700: «Burgundi» sotto la citazione, «Quadi» contro la nota)
    if(mb[1]+(178-VC[1])*kC<aC||mb[1]+(296-VC[1])*kC>bC){ var sC=(bC-aC)/(296-178), hC=mb[3]/sC; VC=vista([366,178+hC/2-(aC-mb[1])/sC],1,hC); POS=POS.slice(); POS[7]=[322,296]; POS[8]=[400,290]; } }      // i nomi restano dove li mette la pagina: cambia solo quanta Gallia si vede
  var FC=carta(VC,statiDi(406));
  LISTA.forEach(function(n,j){ var q=FC.M(POS[j]), g=el('g',{'class':'ig-bb-tag',transform:'translate('+xy(q)+')'},FC.sopra), t=tx(g,0,4,'ig-bb-tag-t',n,'middle'), w=largo(t)+14;
    el('rect',{x:r1(-w/2),y:-9,width:r1(w),height:18,rx:9,'class':'ig-bb-tag-r'},g).parentNode.insertBefore(g.lastChild,t); g._t=T[3]+1400+j*330; tag.push(g); });
  var magC=luogo(FC.sopra,FC.C('magonza'),'Magonza',8,oriz?-6:16,'start','grande'), fMagC=segnoCarta(FC.sopra,'fuoco',FC.M([415.9,175.6]),1);
  var qw=Math.min(mb[2]-28,oriz?330:mb[2]-28), qy=mb[1]+mb[3]-(piccolo||!oriz?58:66), cit=citazione(FC.sopra,mb[0]+14,qy,qw,'«Che cosa si salva, se Roma perisce?»','Girolamo, lettera 123, da Betlemme, 409',piccolo||!oriz?15:18);
  cit.lastChild.setAttribute('dy',5);
  var citF=el('rect',{x:r1(mb[0]+6),y:r1(qy-8),width:r1(qw+14),height:r1(cit._h+16),rx:10,'class':'ig-bb-cita-fondo'},null); cit.insertBefore(citF,cit.firstChild);
  var avvC=tx(FC.sopra,mb[0]+10,mb[1]+16,'ig-m-avverte su-carta','i nomi sono sparsi: Girolamo non dice dove','start'); if(largo(avvC)>mb[2]-20) avvC.textContent='nomi sparsi: senza un luogo';
  if(!oriz&&tag.some(function(g,i){ return tag.some(function(h2,j){ return j>i&&urta(scatola(g.firstChild),scatola(h2.firstChild)); }); })){      // in piedi e con la carta bassa (375x600) le targhette si toccavano: in righe di tre o quattro, fra la nota e la citazione
    var lw=Math.max.apply(null,tag.map(function(g){ return +g.firstChild.getAttribute('width'); }))+6, rh=Math.min(24,(mb[3]-32-78)/3), nc=Math.max(3,Math.min(4,Math.floor((mb[2]-16)/lw))), x1=mb[0]+mb[2]/2-(nc-1)*lw/2, nm=[scatola(magC.querySelector('text')),scatola(magC.firstChild)], posti=[];
    for(var rr=0;rr<3;rr++) for(var cc=0;cc<nc;cc++){ var px=x1+cc*lw, py=aC+rh*(rr+.5)+2; if(!nm.some(function(o){ return urta([px-lw/2+3,py-9,px+lw/2-3,py+9],o); })) posti.push([px,py]); }      // i posti che toccano Magonza restano vuoti
    if(posti.length>=tag.length) tag.forEach(function(g,j){ g.setAttribute('transform','translate('+r1(posti[j][0])+','+r1(posti[j][1])+')'); }); }
  /* D. perché: gli Unni ancora lontani; le truppe richiamate in Italia */
  var VD=vista([548,232],piccolo||!oriz?400:470,piccolo||!oriz?240:250), FD=carta(VD,statiDi(406)), uD=G.popoli.unni.t[3];
  var unniD=punto(FD,[uD[1],uD[2]],'Unni','unni',0,-12,'middle'), renoD=luogo(FD.sopra,FD.C('magonza'),'il Reno',-9,4,'end');
  var qU=FD.M([uD[1],uD[2]]), qR=FD.C('magonza'), dist=el('g',{'class':'ig-bb-dist'},FD.sopra);
  /* La distanza è una staffa, senza alcuna freccia verso il Reno. */
  var quota=Math.min(qR[1],qU[1])-(!oriz?6:18), centro=(qR[0]+qU[0])/2;
  var staffa=el('path',{d:'M'+xy([qR[0],quota+7])+' v-7 H'+r1(qU[0])+' v7','class':'ig-bb-dist-l'},dist);
  var tDist=tx(dist,centro,quota-7,'ig-bb-dist-t','ancora lontani dal Reno','middle');
  function fondo(t,c){
    var r=t.getBBox(), f=el('rect',{x:r.x-6,y:r.y-3,width:r.width+12,height:r.height+6,rx:4,'class':c},null);
    t.parentNode.insertBefore(f,t);
  }
  fondo(tDist,'ig-bb-fascia');
  var rT=rotta(FD.sopra,defs,[[420,184],[432,215],[444,252]].map(FD.M),{c:'#9A2F2A',schema:true,nome:'truppe in Italia (schema)',dove:.5,dx:oriz&&!piccolo?44:23,dy:18,an:'start'});
  rT.g.classList.add('ig-bb-richiamo');
  var richiamo=el('g',{'class':'ig-bb-richiamo-t'},rT.g);
  richiamo.appendChild(rT.et);
  fondo(rT.et,'ig-bb-fascia');
  var legD=el('g',{'class':'ig-bb-leg'},FD.sopra), ly=mb[1]+mb[3]-14, lxD=mb[0]+14; [['ig-bb-unni','dominio degli Unni'],['roma','Occidente romano']].forEach(function(v){ el('rect',{x:r1(lxD),y:r1(ly-9),width:12,height:10,rx:2,'class':'ig-bb-leg-r '+v[0]},legD); lxD+=largo(tx(legD,lxD+17,ly,'ig-bb-leg-t',v[1]))+32; });      // la seconda voce dopo la larghezza vera della prima (a 393 il quadratino copriva «Unni»)
  var dD=data(FD,'406','perché passarono il Reno?');
  if(!oriz){ var bT=tDist.getBBox(), bD=dD.getBBox(); if(bT.y<bD.y+bD.height+4&&bT.x<bD.x+bD.width+4){ var giuD=quota+7+bT.height+2-(quota-7); tDist.setAttribute('y',r1(quota-7+giuD)); var fD=tDist.previousSibling; if(fD&&fD.tagName==='rect') fD.setAttribute('y',r1(+fD.getAttribute('y')+giuD)); } }      // in piedi e con la carta bassa (iPhone, 393x700) la targhetta copriva «perché passarono il Reno?»: va sotto la staffa
  if(!oriz) libera(FD,renoD.querySelector('text'),[[0,0],[0,14],[18,14,'start'],[18,0,'start']]);      // e «il Reno» sotto «perché passarono il Reno?» (375x600)
  /* E. la strada dei Vandali */
  var VE=vista([318,330],piccolo||!oriz?380:380,345);
  if(!oriz&&mb[1]+(487-VE[1])*mb[3]/VE[3]>mb[1]+mb[3]-26){ VE=vista([318,330],1,157*mb[3]/(mb[3]/2-26)); }      // in piedi la nota «le tappe sono delle fonti…» stava sopra la freccia sul mare (iPhone, 393x700)
  var FE=carta(VE,statiDi(439));
  var STRADA=[[415.9,175.6],[355.6,187],[333.2,170.3],[322.1,212.3],[292.1,288.1],[258.7,308.6],[252.9,312.2],[219.4,315.7],[191.7,304.5],[176.9,303.3],[168,356.1],[162.2,378.5],[169.3,411.2],[160.8,441.9],[157.6,443.8],[156.9,459.1],[180.4,485],[229.7,480.3],[265.1,472.4],[295.6,459.2],[349.9,467.5],[391.4,455.7],[412.5,465.1],[433.2,465.9]];
  var rE=rotta(FE.sopra,defs,STRADA.map(FE.M),{c:CP.vandali}), rE2=rotta(FE.sopra,defs,[[436,460],[452,420],[466,382],[472,356]].map(FE.M),{c:CP.vandali,schema:true,nome:'455, dal mare',dove:.5,dy:oriz?0:14,dx:oriz?-14:12,an:oriz?'end':'start'});
  if(!oriz) rE2.et.setAttribute('dy',-10);
  var TAPPE_E=[[[415.9,175.6],'406','Reno',8,oriz&&!piccolo?-4:16,'start'],[[252.9,312.2],'409','Pirenei',8,12,'start'],[[160.8,441.9],'429','Gibilterra',8,-8,'start'],[[433.2,465.9],'439','Cartagine',-9,-27,'end'],[[473.2,351.3],'455','Roma',8,-6,'start']], pE=[];      // in piedi «406» sotto il punto del Reno: sopra usciva dal riquadro della carta (7 dicembre 2026)
  TAPPE_E.forEach(function(q,j){ var g=el('g',{'class':'ig-bb-tappa',transform:'translate('+xy(FE.M(q[0]))+')'},FE.sopra); el('circle',{r:5,'class':'ig-bb-tappa-p'},g); var t=tx(g,q[3],q[4],'ig-bb-tappa-a',q[1],q[5]); tx(g,q[3],q[4]+19,'ig-bb-tappa-n',q[2],q[5]); pE.push(g); });
  var avvE=tx(FE.sopra,mb[0]+mb[2]-10,mb[1]+mb[3]-8,'ig-m-avverte su-carta','le tappe sono delle fonti, la strada è uno schema','end');
  var dE=data(FE,'409-455','la strada dei Vandali');
  if(!oriz) libera(FE,rE2.et,[[0,0],[0,12],[-26,-14,'end']]);      // in piedi «455, dal mare» toccava «439» (iPhone, 393x700): sta a destra della linea tratteggiata, sotto «Roma»; se tocca ancora qualcosa si sposta
  /* F. i destini: una riga per popolo */
  var gR=el('g',{'class':'ig-atto'},svg), fb=[pad+(oriz?6:0),pad,W-2*pad-(oriz?12:0),H-2*pad], cl=oriz?(piccolo?109:162):102, A0=350, A1=860, x0=fb[0]+cl, x1=fb[0]+fb[2]-22, X=function(a){ return x0+(a-A0)/(A1-A0)*(x1-x0); };
  var RIGHE=[['Goti (Visigoti)','goti',[[376,418,'mov'],[418,711,'regno']],[[376,'Danubio'],[418,'Aquitania'],[507,'Vouillé']],[711,'711']],
    ['Unni','unni',[[376,453,'mov']],[[451,'Campi Catalaunici']],[453,'453']],
    ['Vandali e Alani','vandali',[[406,439,'mov'],[439,534,'regno']],[[406,'Reno'],[429,'Africa']],[534,'534']],
    ['Svevi','svevi',[[406,409,'mov'],[409,585,'regno']],[[409,'Pirenei']],[585,'585']],
    ['Burgundi','burgundi',[[435,443,'mov'],[443,540,'sfuma']],[[443,'Sapaudia']],null],
    ['Franchi','franchi',[[451,486,'alleati'],[486,860,'regno']],[[486,'Soissons'],[800,'Carlo imperatore']],[843,'843']],
    ['Angli e Sassoni','sassoni',[[441,449,'forse'],[449,860,'regno']],[[441,'data discussa']],null],
    ['Ostrogoti','ostrogoti',[[489,493,'mov'],[493,552,'regno']],[[493,'Teodorico']],[552,'552']],
    ['Longobardi','longobardi',[[568,774,'regno']],[[568,'Italia']],[774,'774']]];
  var top=piccolo?53:60, bot=H-40, rhR=(bot-top)/RIGHE.length, righeR=[];
  var largoR=oriz&&!piccolo;
  el('rect',{width:W,height:top-5,fill:'#312331'},gR);
  tx(gR,fb[0],largoR?32:19,'ig-bb-tit','DOVE FINISCONO');
  tx(gR,fb[0]+(largoR?250:0),largoR?32:41,'ig-bb-sot',"i regni nati dentro l'antico impero, dal 350 all'860");
  [400,500,600,700,800].forEach(function(a){ el('line',{x1:r1(X(a)),x2:r1(X(a)),y1:r1(top-4),y2:r1(bot),'class':'ig-griglia'},gR); tx(gR,X(a),bot+14,'ig-asse',String(a),'middle'); });
  var ptR=el('pattern',{id:'ig-bb-trat',width:5,height:5,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},defs); el('rect',{width:5,height:5,fill:'#F4EBD8'},ptR); el('rect',{width:2,height:5,fill:'#9C8A6C'},ptR);
  var sfu=el('linearGradient',{id:'ig-bb-sfuma'},defs); [[0,1],[1,0]].forEach(function(q){ el('stop',{offset:q[0],'stop-color':CP.burgundi,'stop-opacity':q[1]},sfu); });
  /* Stessi estremi e stessi fatti. Il colore dei Goti d'Italia segue REGNI.italia. */
  RIGHE.forEach(function(r,j){
    var y=top+j*rhR, cy=y+rhR*.77, bh=Math.min(9,rhR*.22), g=el('g',{'class':'ig-bb-riga'},gR);
    g.style.setProperty('--c',r[1]==='ostrogoti'?'#90A889':CP[r[1]]);
    g.style.setProperty('--ct',CT[r[1]]);
    el('rect',{x:0,y:r1(y),width:W,height:r1(rhR),'class':'ig-bb-banda',opacity:j%2?1:0},g);
    var tn=tx(g,fb[0],y+rhR*.55+3,'ig-bb-r-n',r[0]);
    if(largo(tn)>cl-5) tn.style.fontSize='12px';
    var gb=el('g',null,g);
    r[2].forEach(function(s){
      var a=X(s[0]), b=X(s[1]), w=Math.max(2,b-a);
      if(s[2]==='mov') el('path',{d:'M'+r1(a)+' '+r1(cy)+' H'+r1(b),'class':'ig-bb-r-mov'},gb);
      else if(s[2]==='alleati'||s[2]==='forse') el('rect',{x:r1(a),y:r1(cy-bh/2),width:r1(w),height:r1(bh),rx:1,'class':'ig-bb-r-alle'},gb);
      else el('rect',{x:r1(a),y:r1(cy-bh/2),width:r1(w),height:r1(bh),rx:1,'class':s[2]==='sfuma'?'ig-bb-incerta':'ig-bb-r-regno'},gb);
    });
    var note=el('g',{'class':'ig-bb-r-note'},g), limite=x0-3;
    var oltre=!!r[4]&&r[2].some(function(s){ return s[1]>r[4][0]; });      // i Franchi dopo Verdun: l'anno sopra la barra, non sul colore (26 novembre 2026)
    if(r[4]){
      var xe=X(r[4][0]);
      el('path',{d:'M'+r1(xe)+' '+r1(cy-bh/2-2)+' v'+r1(bh+4),'class':'ig-bb-r-fine'},gb);
      if(!oltre) tx(gb,xe+5,cy+(piccolo?3:4),'ig-bb-r-anno',r[4][1]);
    }else if(r[1]==='burgundi') tx(gb,X(545),cy+4,'ig-bb-r-anno','?');
    else el('path',{d:'M'+r1(x1+1)+' '+r1(cy-6)+' l7 6 -7 6','class':'ig-bb-r-oltre'},gb);
    r[3].forEach(function(n){
      var xn=X(n[0]), t=tx(note,xn,cy-bh/2-(piccolo?(j===1?10:6):9),'ig-bb-r-nota',n[1]), w=largo(t);
      var inizio=Math.max(limite,Math.min(xn-w/2,(j===5?X(843)-4:x1+9)-w));
      t.setAttribute('x',r1(inizio)); limite=inizio+w+7;
      el('circle',{cx:r1(xn),cy:r1(cy),r:2.5,'class':'ig-bb-r-pt'},note);
    });
    if(oltre){ var tF=tx(note,X(r[4][0]),cy-bh/2-(piccolo?6:9),'ig-bb-r-anno',r[4][1]), wF=largo(tF), aF=Math.max(limite,X(r[4][0])-wF/2);      // compare con le note, a barra finita
      if(aF+wF>fb[0]+fb[2]){ aF=fb[0]+fb[2]-wF; tF.setAttribute('y',r1(cy+bh/2+13)); } tF.setAttribute('x',r1(aF)); }      // se non ci sta dopo la nota, sotto la barra
    righeR.push({g:g,note:note});
  });
  var legR=el('g',{'class':'ig-bb-leg ig-bb-leg-r'},gR), lx=fb[0], VOCI=[['mov','in cammino'],['alle','alleati o data incerta'],['regno','regno']];
  VOCI.forEach(function(v){
    var y=H-(piccolo?6:7);
    if(v[0]==='mov') el('path',{d:'M'+r1(lx)+' '+r1(y-4)+' h13','class':'ig-bb-r-mov'},legR);
    else el('rect',{x:lx,y:y-8,width:13,height:8,rx:1,'class':v[0]==='alle'?'ig-bb-r-alle':'ig-bb-r-regno'},legR);
    lx+=largo(tx(legR,lx+17,y,'ig-bb-leg-t',v[1]))+(largoR?46:25);
  });
  /* G. quanti erano */
  var gQ=el('g',{'class':'ig-atto'},svg), qb=[pad+(oriz?10:2),pad,W-2*pad-(oriz?20:4),H-2*pad];
  tx(gQ,qb[0],qb[1]+14,'ig-m-testata','QUANTI VANDALI NEL 429?');
  var fN=oriz?(piccolo?46:64):44, nV=tx(gQ,qb[0],qb[1]+30+fN*.9,'ig-bb-num','0'); nV.style.fontSize=fN+'px'; var tV=el('text',{x:r1(qb[0]),y:r1(qb[1]+30+fN*.9+(oriz&&!piccolo?42:34)),'class':'ig-bb-num-t'},gQ); avvolgi(tV,'persone, con le famiglie, secondo Vittore di Vita: la cifra è discussa',oriz?Math.min(qb[2]*.45,330):qb[2],15);
  /* le ottanta compagnie: una griglia di 80 quadratini «di mille» */
  /* dal 23 dicembre 2026 ogni compagnia è un gruppo di gente con il suo capo davanti, e nel palco grande le ottanta compagnie prendono tutta la larghezza (schema: figure e ordine sono nostri) */
  var pienoQ=!!tuttoPalco(oriz,W,H), gx0=pienoQ?qb[0]:oriz?qb[0]+Math.min(qb[2]*.5,360):qb[0], gy0=pienoQ?qb[1]+150:oriz?qb[1]+34:qb[1]+30+fN*.9+58, gw=oriz?qb[2]-(gx0-qb[0]):qb[2], cols=oriz?(piccolo?10:16):16, sq=pienoQ?gw/16-4:Math.min(piccolo?13:oriz?28:24,(gw-(cols-1)*4)/cols), sqH=pienoQ?Math.min(sq*1.32,(qb[1]+qb[3]-118-gy0)/5-4):sq, comp=[], gC2=el('g',null,gQ);
  if(pienoQ){ terreno(gC2,[0,gy0-34,W,5*(sqH+4)+40],{seme:429,a:'#E9DBB4',b:'#CDBB8A',s:.55}); }
  for(i=0;i<3;i++) simboloGente(defs,'ig-bb-ge'+i,sq,sqH,80+i);
  for(i=0;i<80;i++){ var r=el('g',{'class':'ig-bb-comp',transform:'translate('+r1(gx0+(i%cols)*(sq+4)+sq/2)+','+r1(gy0+Math.floor(i/cols)*(sqH+4)+sqH)+')'},gC2); href(el('use',null,r),'#ig-bb-ge'+(i*7%3)); if(sq>20) omino(r,sqH*.62,'capo vis').setAttribute('transform','translate(0,0)'); comp.push(r); }
  var yC=gy0+Math.ceil(80/cols)*(sqH+4)+(pienoQ?24:16), tC=el('text',{x:r1(gx0),y:r1(yC),'class':'ig-bb-num-t'},gQ), nCt=avvolgi(tC,'ottanta compagnie, ogni capo comandante «di mille»: la spiegazione di Procopio',gw,15);
  /* la scala: 80.000 persone e 15.000-20.000 combattenti */
  var sy=oriz?Math.max(yC+nCt*15+34,qb[1]+30+fN*.9+80):yC+nCt*15+18, sx0=qb[0], sx1=qb[0]+qb[2]-10, SX=function(v){ return sx0+v/80000*(sx1-sx0); }, gS=el('g',{'class':'ig-bb-scala'},gQ);
  if(oriz&&!piccolo) sy=Math.max(sy,qb[1]+qb[3]-58); if(sy+64>qb[1]+qb[3]){ sy=qb[1]+qb[3]-64; }
  el('rect',{x:r1(SX(0)),y:r1(sy),width:r1(SX(80000)-SX(0)),height:10,rx:3,'class':'ig-bb-s-vit'},gS); var tsv=tx(gS,SX(80000),sy-5,'ig-bb-s-t','80.000 persone (Vittore di Vita)','end');
  var bH=el('rect',{x:r1(SX(15000)),y:r1(sy+16),width:r1(SX(20000)-SX(15000)),height:10,rx:3,'class':'ig-bb-s-hea'},gS); el('path',{d:'M'+r1(SX(0))+' '+r1(sy+21)+' H'+r1(SX(15000)),'class':'ig-bb-s-fam'},gS);
  var tsh=tx(gS,SX(20000)+8,sy+25,'ig-bb-s-t','15.000-20.000 combattenti, più le famiglie (Heather)'); if(SX(20000)+8+largo(tsh)>sx1){
    tsh.textContent=''; avvolgi(tsh,'15.000-20.000 combattenti, più le famiglie (Heather)',sx1-SX(20000)-8,16);
  }
  var tsa=tx(gS,SX(0),sy+58,'ig-bb-s-n','altri storici: cifre più basse');
  /* H. i patti */
  var gP=el('g',{'class':'ig-atto'},svg), pb=[pad+(oriz?10:2),pad,W-2*pad-(oriz?20:4),H-2*pad], tre=oriz&&!piccolo;
  tx(gP,pb[0],pb[1]+14,'ig-m-testata','CHE PATTI AVEVANO CON ROMA?');
  var PATTI=[['federati','alleati legati a Roma da un trattato'],['laeti','potevano stabilirsi nell\'impero e dovevano servire nell\'esercito'],['nell\'esercito','altri entravano direttamente nell\'esercito romano']];
  var RIC=[['terre','In Africa i Vandali ottennero terre.'],['imposte','Per i federati, secondo l\'ipotesi di Walter Goffart, una parte delle imposte delle province.']];
  var cards=[], ch=tre?(pb[3]-40)/2-10:(pb[3]-40)/5-6;
  function card(x,y,w,hh,k,t,cl){ var vg=pienoQ&&hh>=200, g=el('g',{'class':'ig-bb-card '+(cl||'')},gP); el('rect',{x:r1(x),y:r1(y),width:r1(w),height:r1(hh),rx:10,'class':'ig-bb-card-r'},g); var tk=tx(g,x+12,y+(hh<60?18:24),'ig-bb-card-k',k.toUpperCase());
    var big=hh>=110&&w>=200, tt=el('text',{x:r1(x+12),y:r1(y+(hh<60?36:big?56:48)),'class':'ig-bb-card-t'},g); if(hh<60) tt.style.fontSize='12.5px'; else if(big) tt.style.fontSize='20px'; var n=avvolgi(tt,t,w-24,hh<60?14:big?25:17); if(vg){ var yv=y+Math.max(56+n*25,hh*.45); vignettaPatto(g,defs,k.replace('ricevevano ',''),[x+14,yv,w-26,y+hh-12-yv],cards.length); } cards.push(g); return g; }
  var y1=pb[1]+30;
  if(tre){ var cw3=(pb[2]-2*12)/3; PATTI.forEach(function(p,j){ card(pb[0]+j*(cw3+12),y1,cw3,ch,p[0],p[1]); }); var cw2=(pb[2]-12)/2; RIC.forEach(function(p,j){ card(pb[0]+j*(cw2+12),y1+ch+14,cw2,ch,'ricevevano '+p[0],p[1],'ric'); }); }
  else { var VOCI=PATTI.map(function(p){ return [p[0],p[1],'']; }).concat(RIC.map(function(p){ return ['ricevevano '+p[0],p[1],'ric']; })), fondoP=pb[1]+pb[3]-24;
    function cardV(y,k,t,cl,fs){ var g=el('g',{'class':'ig-bb-card '+cl},gP), r=el('rect',{x:r1(pb[0]),y:r1(y),width:r1(pb[2]),rx:10,'class':'ig-bb-card-r'},g), lh=Math.round(fs*1.2);
      tx(g,pb[0]+12,y+17,'ig-bb-card-k',k.toUpperCase()); var tt=el('text',{x:r1(pb[0]+12),y:r1(y+19+lh),'class':'ig-bb-card-t'},g); tt.style.fontSize=fs+'px';
      var hh=19+lh*avvolgi(tt,t,pb[2]-24,lh)+9; r.setAttribute('height',r1(hh)); cards.push(g); return hh; }
    [16,14.5,13].some(function(fs,f,L){ cards.forEach(function(c){ c.remove(); }); cards.length=0; var y=y1; VOCI.forEach(function(v){ y+=cardV(y,v[0],v[1],v[2],fs)+6; }); return y-6<=fondoP||f===L.length-1; }); }
  cards.forEach(function(g){
    var r=g.firstChild;
    r.setAttribute('rx',4);
  });
  var tP=tx(gP,pb[0],pb[1]+pb[3]-2,'ig-m-avverte','Le fonti dell\'epoca sono brevi e si prestano a più letture.'); if(largo(tP)>pb[2]) tP.textContent='Le fonti si prestano a più letture.';
  /* la colonna accanto alle carte */
  var gK=el('g',{'class':'ig-p-col-d'},svg), fsA=oriz?Math.min(piccolo?26:44,cb[2]/5.2):Math.min(24,W/13), tA=tx(gK,cb[0],cb[1]+fsA*.82,'ig-p-anno',''), tSt=el('text',{x:r1(cb[0]),y:r1(cb[1]+fsA*1.08+20),'class':'ig-p-stato'},gK);
  var STATI=['DA DOVE VENGONO','IL DANUBIO','IL RENO','L\'ELENCO DI GIROLAMO','GLI UNNI?','LE DIFESE SGUARNITE','LA STRADA DEI VANDALI','I REGNI','I REGNI','QUANTI?','QUANTI?','QUANTI?','I PATTI','I PATTI'];
  var gKq=el('g',null,gK), yK=cb[1]+fsA*1.08+(piccolo?54:oriz?46:31), KR={0:[['oltre','il Reno e il Danubio'],['le posizioni','indicative']],1:[['chi','i Goti, col permesso di Valente'],['da est','gli Unni']],2:[['chi','Vandali, Alani e Svevi'],['quando','31 dicembre 406, o un anno prima']],
    3:[['Magonza','presa e distrutta'],['Girolamo','scrive da Betlemme, lontano']],4:[['Heather','gli Unni li spinsero'],['i testimoni','non lo dicono']],5:[['Halsall, Goffart, Kulikowski','difese deboli sul Reno'],['le truppe','richiamate in Italia']],6:[['409','i Pirenei'],['429','Gibilterra'],['439','Cartagine'],['455','Roma']]};
  /* le righe chiave · valore: in piedi la chiave a sinistra e il valore a destra; se insieme non ci stanno, il valore va sotto la chiave e la riga si alza
     (25 novembre 2026: «HALSALL, GOFFART, KULIKOWSKI» finiva su «difese deboli sul Reno»; prima la chiave scendeva a 9 punti) */
  if(fasciaA){
    FA.atto.classList.add('ig-bb-ampia');
    FB.atto.classList.add('ig-bb-reno');
  }
  function chiaveA(ii){
    var y=H-64, sp=W-20, x2=10+sp*.39, x3=10+sp*.76;
    tA.setAttribute('x',10); tA.setAttribute('y',y+17);
    tA.style.fontSize='15px'; adatta(tA,fasi[ii][0],x2-19,{righe:1,min:11});
    tSt.setAttribute('x',10); tSt.setAttribute('y',y+39);
    tSt.style.fontSize='13px'; adatta(tSt,STATI[ii],x2-19,{righe:2,min:11});
    gKq.textContent='';
    KR[ii].forEach(function(r,j){
      var x=j?x3:x2, w=(j?W:x3)-x-9;
      el('line',{x1:x-7,x2:x-7,y1:y+5,y2:y+52,'class':'ig-p-sch-filo'},gKq);
      var k=tx(gKq,x,y+17,'ig-p-sch-k',''), v=tx(gKq,x,y+36,'ig-p-sch-v','');
      adatta(k,r[0].toUpperCase(),w,{righe:1,min:11});
      v.style.fontSize='15px'; adatta(v,r[1],w,{righe:2,min:12});
    });
  }
  function scriviK(ii){ gKq.textContent=''; var c=KR[ii]; if(!c) return; var y=yK, fondo=cb[1]+cb[3];
    if(ii===6&&!oriz&&y+c.length*28>fondo+10){ var rhK=Math.max(20,Math.min(28,(fondo-y)/2)), wK=(cb[2]-14)/2;      // le quattro tappe due per riga: in fila, a 393x700, «439 Cartagine» era mozzato e «455 Roma» non c'era
      c.forEach(function(r,j){ var x=cb[0]+(j%2)*(wK+14), yy=y+Math.floor(j/2)*rhK, g=el('g',null,gKq);
        el('line',{x1:r1(x),x2:r1(x+wK),y1:r1(yy),y2:r1(yy),'class':'ig-p-sch-filo'},g);
        tx(g,x,yy+rhK*.66,'ig-p-sch-k',r[0].toUpperCase()); var v=tx(g,x+wK,yy+rhK*.66,'ig-p-sch-v',r[1],'end'); v.style.fontSize='15px'; });
      return; }
    c.forEach(function(r){ var g=el('g',null,gKq), kk=tx(g,cb[0],0,'ig-p-sch-k',''), v=tx(g,0,0,'ig-p-sch-v','',oriz?'start':'end'); v.style.fontSize=(oriz&&!piccolo?22:15)+'px';
      adatta(kk,r[0].toUpperCase(),cb[2],{righe:2,min:11}); var nk=kk.childNodes.length||1, lk=kk._lh||14, sotto=oriz||largo(kk)+12+(function(){ v.textContent=r[1]; return largo(v); })()>cb[2];
      if(sotto){ v.setAttribute('x',r1(cb[0])); v.setAttribute('text-anchor','start'); }
      else v.setAttribute('x',r1(cb[0]+cb[2]));
      adatta(v,r[1],sotto?cb[2]:cb[2]-largo(kk)-12,{righe:2,min:11}); var nv=v.childNodes.length||1, lv=v._lh||17;
      var hh=sotto?12+nk*lk+nv*lv+(oriz&&!piccolo?(ii===6?3:32):5):Math.max(oriz?(piccolo?36:40):28,8+nk*lk+(ii===6?4:14));
      if(y+hh>fondo+2&&ii!==6){ g.remove(); return; }      // senza posto la riga resta nella frase del momento, che dice le stesse cose
      el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(y),y2:r1(y),'class':'ig-p-sch-filo'},g); g.insertBefore(g.lastChild,g.firstChild);
      kk.setAttribute('y',r1(y+lk+3)); [].forEach.call(kk.childNodes,function(q){ if(q.setAttribute) q.setAttribute('x',r1(cb[0])); });
      v.setAttribute('y',r1(sotto?y+nk*lk+lv+7:y+lk+3)); [].forEach.call(v.childNodes,function(q){ if(q.setAttribute) q.setAttribute('x',v.getAttribute('x')); });
      y+=hh; }); }
  var pannello=el('rect',{rx:7,'class':'ig-bb-pannello'},gK);
  gK.insertBefore(pannello,gK.firstChild);
  var visto=-1;
  S.passo=function(t){
    var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; }); var ii=Math.max(0,i);
    /* A */
    /* In orizzontale le due cornici hanno dimensioni diverse. La prima
       sfuma con la sua chiave, la seconda parte sul cambio di battuta. */
    {
      var stacco=i===1||i===2||i===3||i===5||i===6||i===8||i===11;
      var esce=stacco&&t>=T[i+1]-360;
      cls(FA.atto,'ig-bb-uscita',esce&&i===1);
      cls(FB.atto,'ig-bb-uscita',esce&&i===2);
      cls(FC.atto,'ig-bb-uscita',esce&&i===3);
      cls(FD.atto,'ig-bb-uscita',esce&&i===5);
      cls(FE.atto,'ig-bb-uscita',esce&&i===6);
      cls(gR,'ig-bb-uscita',esce&&i===8);
      cls(gQ,'ig-bb-uscita',esce&&i===11);
      cls(gK,'ig-bb-uscita',esce);
      cls(FB.atto,'ig-bb-prima',i<2);
    }
    cls(FA.atto,'vis',t>=T[0]-400&&t<T[2]); PA.forEach(function(g){ cls(g,'vis',t>=g._t); cls(g,'spento',i===1&&!g.classList.contains('goti')); });
    cls(dA,'vis',t>=T[0]&&i<1); cls(dA2,'vis',i===1); cls(avvA,'vis',t>=T[0]+800);
    segui(rGoti,E.io(fase(t,T[1]+400,T[1]+2600))); segui(rUnni,E.io(fase(t,T[1]+1800,T[1]+4200))); cls(unniA,'vis',t>=T[1]+3600);
    /* B */
    cls(FB.atto,'vis',t>=T[2]&&t<T[3]); segui(rV,E.io(fase(t,T[2]+800,T[2]+3600))); segui(rS,E.io(fase(t,T[2]+1400,T[2]+3800)));
    cls(mag,'vis',t>=T[2]+400); cls(fMag,'vis',t>=T[2]+3800); cls(dB,'vis',t>=T[2]+200); cls(avvB,'vis',t>=T[2]+1600); cls(notte,'vis',true);
    /* C */
    cls(FC.atto,'vis',t>=T[3]&&t<T[4]); tag.forEach(function(g){ cls(g,'vis',t>=g._t); }); cls(magC,'vis',true); cls(fMagC,'vis',true); cls(cit,'vis',t>=T[3]+600); cls(avvC,'vis',t>=T[3]+4400);
    /* D */
    cls(FD.atto,'vis',t>=T[4]&&t<T[6]); cls(unniD,'vis',t>=T[4]+400); cls(renoD,'vis',true); cls(dist,'vis',t>=T[4]+1400); cls(legD,'vis',t>=T[4]+600); cls(dD,'vis',true); cls(dist,'seconda',i===5);
    Object.keys(FD.reg).forEach(function(r){ if(/ig-bb-unni/.test(FD.reg[r].getAttribute('class'))) cls(FD.reg[r],'acceso',i===4); });
    segui(rT,E.io(fase(t,T[5]+600,T[5]+3000))); cls(richiamo,'vis',rT.et.classList.contains('vis'));
    /* E */
    cls(FE.atto,'vis',t>=T[6]&&t<T[7]); segui(rE,E.io(fase(t,T[6]+500,T[6]+5200))); segui(rE2,E.io(fase(t,T[6]+5200,T[6]+6400)));
    var stE=[T[6]+400,T[6]+1700,T[6]+3600,T[6]+5000,T[6]+6300]; pE.forEach(function(g,j){ cls(g,'vis',t>=stE[j]); }); cls(avvE,'vis',t>=T[6]+2000); cls(dE,'vis',true);
    /* F */
    cls(gR,'vis',t>=T[7]&&t<T[9]);
    righeR.forEach(function(r,j){
      cls(r.note,'vis',t>=T[7]+3400+j*260);
      cls(r.g,'vis',t>=T[7]+300+j*260);
      cls(r.g,'evid',i===8&&[0,2,7,8].indexOf(j)>=0); });
    /* G */
    cls(gQ,'vis',t>=T[9]&&t<T[12]); var fv=E.out(fase(t,T[9]+400,T[9]+2400)); scrivi(nV,num(Math.round(80000*fv/1000)*1000));
    comp.forEach(function(r,j){ cls(r,'vis',t>=T[10]+300+j*30); cls(r,'capo',t>=T[10]+300+j*30&&t<T[11]); }); cls(tC,'vis',t>=T[10]+600);
    cls(gS,'vis',t>=T[11]+300); cls(bH,'vis',t>=T[11]+900);
    /* H */
    cls(gP,'vis',t>=T[12]); cards.forEach(function(c,j){ cls(c,'vis',j<3?t>=T[12]+500+j*700:t>=T[13]+400+(j-3)*900); }); cls(tP,'vis',t>=T[13]+2600);
    /* la colonna: solo accanto alle carte */
    cls(gK,'vis',t>=T[0]-300&&t<T[7]);
    if(i!==visto){ visto=i;
      var ampia=fasciaA&&ii<=1;
      pannello.setAttribute('x',ampia?2:cb[0]-7); pannello.setAttribute('y',ampia?H-68:cb[1]-5);
      pannello.setAttribute('width',ampia?W-4:cb[2]+14); pannello.setAttribute('height',ampia?67:cb[3]+9);
      cls(gK,'tesi',i===4||i===5);
      cls(gK,'ig-bb-notturna',i===2);
      if(fasciaA&&ii<=1){ chiaveA(ii); }
      else {
      if(fasciaA){
        tA.setAttribute('x',cb[0]); tA.setAttribute('y',r1(cb[1]+fsA*.82));
        tSt.setAttribute('x',cb[0]); tSt.setAttribute('y',r1(cb[1]+fsA*1.08+20)); tSt.style.fontSize='';
      }
      scrivi(tA,i<0?'':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>14){ fa-=2; tA.style.fontSize=fa+'px'; } tSt.textContent=''; if(i>=0) avvolgi(tSt,STATI[ii],cb[2],16); scriviK(ii); }
      }
  };
  S.dura=tFin;
  S.battute=fasi.map(function(f,j){ return {t:T[j],anno:f[0],testo:f[1]}; });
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
  fonte:"Cronaca del 754, nel latino dell'edizione Mommsen (Chronica minora II, pp. 361-362) e in una traduzione inglese: l'autore è un cristiano della Spagna araba e scrive poco più di vent'anni dopo. Continuazione di Fredegario, nel Recueil des historiens des Gaules II, pp. 454-455: fu scritta per il conte Childebrando, dalla parte di Carlo. Cronaca di Moissac e un rifacimento più tardo delle storie dei re dei Franchi, nello stesso volume. Gibbon, capitolo 52, nell'edizione Bury. Le fonti più vicine non danno l'anno, il luogo esatto né i numeri. Le linee sulla carta sono uno schema; le posizioni di Narbona e della Cerdagna sono state inserite manualmente. Il campo di battaglia è un disegno schematico: luogo, orientamento, distanze, figure e colori non sono nelle fonti. La Continuazione di Fredegario racconta che Carlo rovesciò le tende; secondo la Cronaca del 754, invece, le tende furono trovate ancora in piedi ma vuote. Il disegno segue quest'ultima versione. La lettura della «razzia respinta» non viene da un'opera letta per questa infografica." };
function disegnaPoitiers(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.citta) return;
  var oriz=W/H>=1.15, stretto=oriz&&W<700, pad=oriz?20:12, defs=el('defs',null,svg), i, k;
  var T={a1:1400,a2:7400,a3:12800,a4:18400,a5:24200,b1:30800,b2:39200,b3:46400,b4:53600,b5:60400,c1:70600,d1:79000}; T.fin=T.d1+10600;
  var CO={arabi:'#2F8A75',franchi:'#405D83',eudo:'#6C8FB8'}, CN={arabi:'#1F6B5A',eudo:'#3F6690'};      // CN: gli stessi, più scuri, per i nomi sulla carta (contrasto 4,5; 7 dicembre 2026)
  if(!COLORE_STATO.califfato) COLORE_STATO.califfato='#48A48C'; if(!COLORE_STATO['regno:asturie']) COLORE_STATO['regno:asturie']='#BF7A1E';      /* i colori della carta della pagina (css/stile.css, js/mappa.js) */
  var st={}, s7=statiDi(711); for(k in s7) st[k]=s7[k];
  [['hispania','califfato'],['spania','califfato'],['gallaecia','califfato'],['settimania','califfato'],['asturie','regno:asturie']].forEach(function(q){ st[q[0]]=q[1]; });      /* come il passo del 732 della carta */

  /* ---------- A. dai Pirenei a Tours ---------- */
  var gA=el('g',{'class':'ig-atto ig-po-carta'},svg), V=[232,172,172,170], mb;
  if(oriz){ var mh=H-2*pad, mw=mh*V[2]/V[3]; if(mw>W*(stretto?.6:.56)){ mw=W*(stretto?.6:.56); mh=mw*V[3]/V[2]; } mb=[W-pad-mw,(H-mh)/2,mw,mh]; }
  else { var mw2=W-2*pad, mh2=Math.min(mw2*V[3]/V[2],H*.64); mw2=mh2*V[2]/V[3]; mb=[(W-mw2)/2,pad,mw2,mh2]; }
  /* Sulle carte piccole si sfrutta lo spazio ai lati, mantenendo la proiezione.
     A sud resta una fascia per i nomi ai due lati dei Pirenei. */
  var compatta=mb[2]/V[2]<2.1;
  if(compatta){
    var larg=oriz?Math.max(mb[2],Math.round(W*.64)):W-2*pad, alt=oriz?H-24:mb[3];
    var scala=Math.min((larg-38)/V[2],(alt-20)/V[3]);
    mb=[oriz?W-10-larg:pad,12,larg,alt];
    V=[318-larg/(2*scala),172-6/scala,larg/scala,alt/scala];
  }
  var F=finestra(gA,defs,'ig-po-clipA',V,mb,{stati:st,pieno:tuttoPalco(oriz,W,H)}), sA=F.sopra, MP=F.M, Cq=F.C, kk=F.k;
  var PA=Cq('pamplona'), BO=Cq('bordeaux'), PO=Cq('poitiers'), TU=Cq('tours'), ME=Cq('metz'), OR=Cq('orleans'), TO=Cq('tolosa'); if(!PA||!BO||!PO||!TU||!ME||!OR||!TO) return;
  var NA=MP([326,314.6]), CE=MP([308.2,328.5]);      /* Narbona (3,00 E; 43,18 N) e la Cerdagna (1,98 E; 42,43 N), proiettate come la carta */
  var tPir=tx(sA,MP([281,331])[0],MP([281,331])[1]-(kk<2?7:0),'ig-ad-zona-t ig-f',kk>=2.1?'monti dei Vasconi':'Pirenei','middle');
  var sCE=segnoCarta(sA,'assedio',CE,.8);
  var rMun=rotta(sA,defs,[CE,MP([321,328]),MP([338,337])],{c:CO.arabi,cn:CN.arabi,schema:true,nome:kk>=2.1?'al califfo, oltre il mare':'al califfo',dove:.98,dx:-4,dy:-11,an:'end'});
  var rAb=rotta(sA,defs,[MP([244,339]),PA,MP([259,304]),MP([268,287]),BO],{c:CO.arabi,cn:CN.arabi,nome:'Abd al-Rahman',dove:.6,dx:9,dy:kk<1.4?-4:4,an:'start'}); if(rAb.et) nelRiquadro(rAb.et,mb,8);      // il nome a destra della linea: a sinistra usciva dalla carta (24 novembre 2026)
  var GA=MP([290,264]), zGa=el('g',{'class':'ig-f'},sA); el('ellipse',{cx:r1(GA[0]),cy:r1(GA[1]),rx:r1(8*kk),ry:r1(5*kk),'class':'ig-ad-zona'},zGa);
  tx(zGa,GA[0]+8*kk+5,GA[1]+5,'ig-ad-zona-t',kk>=2.1?'oltre la Garonna e la Dordogna':'Garonna e Dordogna','start');
  var sGa=segnoCarta(sA,'scontro',GA,.8), sBO=segnoCarta(sA,'fuoco',BO,.7);
  var rEu=rotta(sA,defs,[MP([292,260]),MP([304,247]),MP([317,233])],{c:CO.eudo,cn:CN.eudo,schema:true,nome:'Eudo fugge',dove:.85,dx:8,an:'start'});
  var rPo=rotta(sA,defs,[MP([279,268]),MP([285,254]),MP([293.6,241])],{c:CO.arabi});
  var sPO=segnoCarta(sA,'fuoco',PO,.72);
  var rTu=rotta(sA,defs,[MP([297.6,233]),MP([301.6,225.2])],{c:CO.arabi,cn:CN.arabi,schema:true,nome:'verso Tours',dove:.4,dx:-10,an:'end'});
  var rCa=rotta(sA,defs,[ME,MP([356,199]),OR,MP([306,225])],{c:CO.franchi,schema:true,nome:'Carlo',dove:.22,dy:-10});
  var BT=MP([299.5,229]), zBa=el('g',{'class':'ig-f'},sA); el('ellipse',{cx:r1(BT[0]),cy:r1(BT[1]),rx:r1(5.5*kk),ry:r1(11*kk),transform:'rotate(28 '+xy(BT)+')','class':'ig-ca-zona'},zBa);
  var tZ1=tx(zBa,BT[0]+6*kk+4,BT[1]+5*kk+4,'ig-ca-zona-n','fra Tours e Poitiers','start'), tZ2=tx(zBa,BT[0]+6*kk+4,BT[1]+5*kk+20,'ig-ad-zona-t','il punto esatto non è noto','start');
  var sBT=segnoCarta(sA,'scontro',BT,.8);
  var pPA=luogo(sA,PA,'Pamplona',0,17,'middle'), pBO=luogo(sA,BO,'Bordeaux',-9,4,'end'), pPO=luogo(sA,PO,'Poitiers',-9,12,'end'), pTU=luogo(sA,TU,'Tours',-9,-5,'end','grande'),
    pME=luogo(sA,ME,'Metz',-8,-7,'end','tenue'), pOR=luogo(sA,OR,'Orléans',4,-8,'start','tenue'), pTO=luogo(sA,TO,'Tolosa',8,4,'start','tenue'), pNA=luogo(sA,NA,'Narbona',8,4,'start','tenue'), pCE=luogo(sA,CE,'Cerdagna',-8,15,'end','tenue');
  var avvA=el('text',{x:r1(mb[0]+10),y:r1(mb[1]+18),'class':'ig-m-avverte su-carta'},gA); avvA.textContent='linee indicative: percorsi ignoti'; if(largo(avvA)>mb[2]-20||kk<2) avvA.textContent='le linee sono uno schema';
  if(compatta){
    tZ1.textContent='';
    avvolgi(tZ1,'fra Tours e Poitiers',mb[0]+mb[2]-BT[0]-22,17);
  }else [tZ1,tZ2].forEach(function(t){ nelRiquadro(t,mb,8); });
  /* il registro accanto: i luoghi e chi li nomina; al quinto quadro, i due racconti */
  var lb=oriz?[pad+4,pad,mb[0]-pad-30,H-2*pad]:[pad,mb[1]+mb[3]+14,W-2*pad,H-(mb[1]+mb[3]+14)-4];
  var REG=[{n:'Cerdagna',s:'Munnuza assediato; la figlia di Eudo mandata al califfo',f:'Cronaca del 754',t:T.a1+700,ic:'assedio'},
    {n:'I monti dei Vasconi',s:'cioè i Pirenei: «per Pamplona», dice una cronaca più tarda',f:'Cronaca del 754; Cronaca di Moissac',t:T.a2+500,ic:'marcia'},
    {n:'Garonna e Dordogna',s:'Eudo sconfitto: «solo Dio conosce il numero dei morti»',f:'Cronaca del 754',t:T.a3+400,ic:'scontro'},
    {n:'Poitiers',s:'bruciata la basilica di Sant\'Ilario',f:'Continuazione di Fredegario',t:T.a4+1500,ic:'fuoco'},
    {n:'Tours',s:'la meta: la chiesa di san Martino',f:'Cronaca del 754; Fredegario',t:T.a4+3000,ic:'meta'},
    {n:'Due racconti',s:'Cronaca del 754: Eudo, sconfitto, avverte Carlo. Fonte franca: Eudo chiama gli Arabi contro Carlo.',f:'Cronaca del 754; Continuazione di Fredegario',t:T.a5+2400,ic:'meta'}];
  function icona(g,tipo,q){ var a;
    if(tipo==='marcia'){ a=el('g',{'class':'ig-sg vis',transform:'translate('+xy(q)+')'},g); el('path',{d:'M-9 5 Q-2 -6 7 -3','class':'ig-po-ico-l'},a); el('path',{d:'M10 -2 L2.5 -7 L4 -2 L2 3 Z','class':'ig-po-ico-p'},a); return a; }
    if(tipo==='meta'){ a=el('g',{'class':'ig-sg vis',transform:'translate('+xy(q)+')'},g); el('circle',{r:8.5,'class':'ig-po-ico-meta'},a); el('circle',{r:3.4,'class':'ig-po-ico-p'},a); return a; }
    a=segnoCarta(g,tipo,q,.85); a.setAttribute('class','ig-sg vis '+tipo); return a; }
  var gR=el('g',null,gA), righe=[], modo=lb[2]>=300&&lb[3]>=340?'righe':'scheda', sch=null, gDue=null;
  if(modo==='righe'){
    var y0=lb[1]+Math.max(0,(lb[3]-336)/2);
    var gTesta=el('g',{'class':'ig-po-testa'},gR); tx(gTesta,lb[0],y0+12,'ig-m-testata','DAI PIRENEI A TOURS'); tx(gTesta,lb[0],y0+31,'ig-m-sotto','i luoghi, e chi li nomina');
    REG.slice(0,5).forEach(function(r,ii){ var y=y0+50+ii*57, g=el('g',{'class':'ig-ad-riga'},el('g',{transform:'translate(0,'+r1(y)+')'},gR));
      icona(g,r.ic,[lb[0]+13,24]); tx(g,lb[0]+36,11,'ig-ad-rn',r.n); var s=el('text',{x:r1(lb[0]+36),y:33,'class':'ig-ad-rs'},g), ns=avvolgi(s,r.s,lb[2]-38,16);
      tx(g,lb[0]+36,33+ns*16+1,'ig-m-cita-chi',r.f); el('line',{x1:r1(lb[0]),x2:r1(lb[0]+lb[2]),y1:55,y2:55,'class':'ig-m-filo'},g); righe.push(g); });
    /* i due racconti, al posto delle righe */
    gDue=el('g',{'class':'ig-po-due'},gR); tx(gDue,lb[0],y0+12,'ig-m-testata','DUE RACCONTI'); tx(gDue,lb[0],y0+31,'ig-m-sotto','chi avvertì chi?');
    var yy=y0+58;
    [['Cronaca del 754',"un cristiano della Spagna araba, poco più di vent'anni dopo",'Eudo, sconfitto, avverte Carlo.','cronaca'],
     ['Continuazione di Fredegario','scritta per il conte Childebrando, dalla parte di Carlo','Eudo, battuto da Carlo, chiama gli Arabi contro di lui. Il Recueil ricorda che già il Pagi lo riteneva inventato.','franca']].forEach(function(q){
      var g=el('g',{'class':'ig-po-racc '+q[3]},gDue), bar=el('rect',{x:r1(lb[0]),y:r1(yy-14),width:4,height:10,rx:2,'class':'ig-po-racc-b'},g);
      tx(g,lb[0]+16,yy,'ig-ad-rn',q[0]); var c=el('text',{x:r1(lb[0]+16),y:r1(yy+18),'class':'ig-m-cita-chi'},g), nc=avvolgi(c,q[1],lb[2]-18,14);
      var tt=el('text',{x:r1(lb[0]+16),y:r1(yy+18+nc*14+8),'class':'ig-ad-rs'},g), nt=avvolgi(tt,q[2],lb[2]-18,18);
      var hh=18+nc*14+8+(nt-1)*18+10; bar.setAttribute('height',r1(hh+8)); yy+=hh+30; });
  } else {
    sch={g:el('g',{'class':'ig-ad-scheda'},gR)}; var sx=lb[0], sy=lb[1]+(oriz?8:2);
    sch.n=tx(sch.g,sx,sy+18,'ig-ad-rn',''); sch.s=el('text',{x:r1(sx),y:r1(sy+40),'class':'ig-ad-rs'},sch.g); sch.f=tx(sch.g,sx,sy+40,'ig-m-cita-chi','');
  }

  /* B. I cinque tempi della Cronaca. Le sagome sono segni, non una ricostruzione dell'equipaggiamento. */
  var bordo=W>700?10:4, w=W-2*bordo, hB=H-2*bordo, ampio=W>700;
  var gB=el('g',{'class':'ig-atto ig-po-battaglia',transform:'translate('+bordo+' '+bordo+')'},svg);
  var blu='#192f4b', verde='#11433e', inchiostro='#162839', crema='#fff3d9', oro='#e8ca91';
  function rett(p,x,y,l,a,c,r){ return el('rect',{x:r1(x),y:r1(y),width:r1(l),height:r1(a),fill:c,rx:r||0},p); }
  function strato(p){ return el('g',null,p); }
  function mostraB(g,v){ if(g._attivo!==v){ g._attivo=v; g.style.display=v?'':'none'; } }
  function tinta(nome,c){ grad(defs,'ig-po-'+nome,c.map(function(v,j){ return [j/(c.length-1),v]; })); }
  function disegno(nome,forma){ el('g',{id:'ig-po-'+nome},defs).innerHTML=forma; }
  function usa(p,id,x,y,s,c,ang,ribalta){
    var tr='translate('+r1(x)+' '+r1(y)+')'+(ang?' rotate('+ang+')':'')+' scale('+(ribalta?-s:s)+' '+s+')';
    return el('use',{href:'#ig-po-'+id,transform:tr,color:c||blu},p);
  }
  function punti(p,s,c){ return el('path',{d:s,fill:c},p); }
  function targa(p,x,y,s,c){
    var gruppo=strato(p), t=tx(gruppo,x,y,'ig-po-cartello',s,'middle'), l=largo(t)+16;
    gruppo.insertBefore(rett(gruppo,x-l/2,y-(ampio?17:15),l,ampio?24:21,c,3),t);
    return gruppo;
  }
  function muovi(g,x,y,ang){
    var tr='translate('+r1(x)+'px,'+r1(y)+'px)'+(ang?' rotate('+r1(ang)+'deg)':'');
    if(g._ult!==tr){ g.style.transform=tr; g._ult=tr; }
  }
  function luce(g,v){ var a=Math.round(100*v)/100; if(g._op!==a){ g.style.opacity=a; g._op=a; } }
  tinta('brina',['#ecfbff','#83bed9','#3f7198']);
  tinta('aria',['#dbbd8c','#f5e1b8','#ffedc9','#d5aa75']);
  tinta('suolo',['#f5d399','#ad724d']);
  tinta('sabbia',['#ffe7b6','#deb580','#ae7950']);
  tinta('notte',['#112139','#273c54','#101b2c']);
  tinta('aurora',['#cc8c69','#ffdfab','#f5ce92','#b6794d']);
  grad(defs,'ig-po-brace',[[0,'#ffec92'],[.25,'#fe9a37',.68],[1,'#ed6422',0]],{cx:'.5',cy:'.5',r:'.5'});
  disegno('spada','<path d="M0 0 L32 -19 L37 -20 L34 -16 L1 3Z" fill="#fff8e4" stroke="#433c38" stroke-width=".58"/><path d="M-3 -3 L3 6 L5 5 L-1 -4Z" fill="#9e7042" />');
  disegno('fermo','<path d="M-12 -52 L-3 -51 L-2 -34 L-8 -23 L-14 -5 L-8 -2 L-7 0 H-23 L-22 -6 L-19 -25Z" fill="#122237" /><path d="M-7 -50 L5 -49 L10 -25 L11 -5 L20 -2 L20 0 H4 L3 -5 L-2 -24Z" fill="#192b3e" /><path d="M-6 -43 L6 -25 L6 -10 L1 -23Z" fill="#52718c" /><path d="M-6 -81 L-5 -90 Q-10 -98 -5 -102 C-1 -105 5 -103 6 -100 L7 -96 L9 -93 L7 -93 L6 -89 L2 -88 L2 -82 Z" fill="currentColor" /><path d="M3 -102 Q7 -100 6 -97 L7 -96 L5 -96Z" fill="#e5b675" /><path d="M-8 -87 Q-2 -89 5 -85 L13 -73 L21 -60 L17 -53 L8 -60 L3 -67 L3 -53 L8 -35 L-25 -37 L-19 -52 L-17 -78Z" fill="currentColor" /><path d="M-7 -86 L-15 -75 L-16 -57 L-25 -37 L-29 -39 L-21 -69 L-19 -80Z" fill="#355372" /><path d="M-12 -85 L-3 -87 L-12 -82 L-17 -73Z" fill="#6694af" /><use href="#ig-po-spada" x="17" y="-62"/><path d="M12 -65 L18 -67 L22 -63 L20 -59 L15 -60Z" fill="#21344d" /><path d="M-2 -81 C20 -81 22 -41 3 -32 C-22 -27 -22 -74 -2 -81Z" fill="#183857" /><path d="M1 -79 C20 -80 21 -40 3 -34 C-16 -31 -18 -73 1 -79Z" fill="url(#ig-po-brina)" stroke="#f0fcff" stroke-width="1"/><path d="M-11 -52 L-8 -69 L1 -78 L12 -71 L-2 -66Z M-10 -50 L7 -65 L-3 -47 L-6 -38Z" fill="#f2fdff" opacity=".66"/><path d="M2 -34 L13 -60 L14 -49 L8 -38Z" fill="#285782" opacity=".72"/>');
  disegno('corre','<path d="M-8 -44 L-14 -25 L-4 -5 L-14 -2 L-15 0 L3 0 L-4 -25 L9 -40Z" fill="#173534" /><path d="M1 -36 L25 -21 L47 -12 L51 -15 L47 -26 L45 -24 L42 -19 L27 -32 L12 -50Z" fill="currentColor" /><path d="M14 -40 L26 -28 L40 -20 L28 -24Z" fill="#4f9181" /><path d="M-15 -77 L1 -76 L16 -65 L36 -68 L39 -64 L15 -56 L-7 -63Z" fill="currentColor" /><g transform="translate(-13 -76) rotate(-24) scale(-1 1) translate(0 83)"><path d="M-6 -81 L-5 -90 Q-10 -98 -5 -102 C-1 -105 5 -103 6 -100 L7 -96 L9 -93 L7 -93 L6 -89 L2 -88 L2 -82 Z" fill="currentColor" /><path d="M3 -102 Q7 -100 6 -97 L7 -96 L5 -96Z" fill="#e5b675" /></g><path d="M-20 -77 Q-12 -87 -2 -79 L14 -57 L31 -43 L13 -40 L-6 -37 L-13 -50 L-10 -59Z" fill="currentColor" /><path d="M-8 -80 L4 -71 L13 -58 L30 -44 L12 -50 L-1 -67Z" fill="#328475" /><path d="M1 -63 L5 -48 L-6 -37 L14 -41Z" fill="#08534e" /><path d="M-11 -76 L-16 -56 L-37 -56 L-41 -60 L-46 -54 L-43 -51 L-15 -47 L-8 -50 L-1 -68Z" fill="#0e3837" /><path d="M-13 -76 L-16 -62 L-10 -70 L-4 -66 L-6 -74Z" fill="#62a795" />');
  disegno('caduto','<path d="M-10 -23 L-40 -32 L-61 -8 L-70 -9 L-68 -2 L-56 -2 L-37 -19 L-13 -6Z M-14 -12 L-41 -11 L-64 -6 L-72 -12 L-75 -6 L-68 -1 L-38 0 L-8 -1Z" fill="#113938" /><path d="M-2 -40 L-19 -37 L-39 -48 L-45 -48 L-42 -42 L-21 -29 L-6 -29Z" fill="#194745" /><path d="M-17 -12 L0 -39 L10 -46 L23 -34 L11 -17 L8 -3 L-15 -1 L-24 -6Z" fill="#22675b" /><path d="M8 -42 L22 -40 L23 -32 L12 -17 L7 -4 L-8 -4Z M15 -37 L27 -32 L31 -18 L47 -6 L55 -4 L56 0 L44 0 L25 -12 L17 -25Z" fill="currentColor" /><path d="M-18 -14 L-5 -29 L3 -34 L-5 -22Z M22 -35 L28 -25 L23 -27Z" fill="#4c9681" /><g transform="translate(11 -42) rotate(-5) scale(-1 1) translate(0 83)"><path d="M-6 -81 L-5 -90 Q-10 -98 -5 -102 C-1 -105 5 -103 6 -100 L7 -96 L9 -93 L7 -93 L6 -89 L2 -88 L2 -82 Z" fill="currentColor" /><path d="M3 -102 Q7 -100 6 -97 L7 -96 L5 -96Z" fill="#e5b675" /></g>');
  disegno('slancio','<path d="M-15 -77 L1 -76 L16 -65 L36 -68 L39 -64 L15 -56 L-7 -63Z" fill="currentColor" /><g transform="translate(-13 -76) rotate(-24) scale(-1 1) translate(0 83)"><path d="M-6 -81 L-5 -90 Q-10 -98 -5 -102 C-1 -105 5 -103 6 -100 L7 -96 L9 -93 L7 -93 L6 -89 L2 -88 L2 -82 Z" fill="currentColor" /><path d="M3 -102 Q7 -100 6 -97 L7 -96 L5 -96Z" fill="#e5b675" /></g><path d="M-20 -77 Q-12 -87 -2 -79 L14 -57 L31 -43 L13 -40 L-6 -37 L-13 -50 L-10 -59Z" fill="currentColor" /><path d="M-8 -80 L4 -71 L13 -58 L30 -44 L12 -50 L-1 -67Z" fill="#328475" /><path d="M1 -63 L5 -48 L-6 -37 L14 -41Z" fill="#08534e" /><path d="M-11 -76 L-16 -56 L-37 -56 L-41 -60 L-46 -54 L-43 -51 L-15 -47 L-8 -50 L-1 -68Z" fill="#0e3837" /><path d="M-13 -76 L-16 -62 L-10 -70 L-4 -66 L-6 -74Z" fill="#62a795" />');
  /* Un solo cambio di posa per tutta la fila. Le gambe sono tracciati già pronti. */
  function falcata(id,passi){
    var g=defs.querySelector('#ig-po-'+id);
    var stati=passi.map(function(d){
      var e=punti(g,d,'currentColor'); g.insertBefore(e,g.firstChild); return e;
    }), ultimo=-1;
    return function(n){
      var indice=[0,1,2,1][n%4];
      if(ultimo===indice) return;
      stati.forEach(function(e,i){ mostraB(e,i===indice); }); ultimo=indice;
    };
  }
  disegno('passo','<path fill="currentColor" d="M-6 -57L-5 -64Q-13 -79 1 -80Q8 -80 9 -67L5 -65L5 -59L14 -54L17 -33L9 -32L12 -24L-16 -24L-12 -54Z"/><path fill="#fff3cd" opacity=".28" d="M-11 -52L-5 -57L5 -58L-4 -49L-12 -28Z"/>');
  var passiFila=falcata('passo',[
    'M-10 -31L-3 -31L-8 -24L-16 -5L-11 -1L-24 -1L-17 -27Z M-5 -31L7 -31L10 -22L16 -6L23 -2L9 -2L0 -20Z',
    'M-11 -32H-3L-2 -5L5 -1H-9Z M-3 -31L8 -31L10 -21L-1 -12L-11 -9L-17 -12L1 -22Z',
    'M-9 -32L3 -32L-2 -16L-13 -4L-6 -1H-22L-16 -13Z M-2 -31L9 -31L14 -20L11 -6L21 -2L4 -1L5 -17Z'
  ]);
  var passiAssalto=falcata('slancio',[
    'M-8 -44L-14 -25L-4 -5L-14 -2L-15 0H3L-4 -25L9 -40Z M1 -36L25 -21L47 -12L51 -15L47 -26L45 -24L42 -19L27 -32L12 -50Z',
    'M-7 -42L-24 -32L-9 -13L-15 -8L1 -12L-10 -28L8 -32L15 -41Z M0 -40L12 -22L24 -5L16 -1H32L21 -27L11 -47Z',
    'M-6 -43L-28 -27L-34 -6L-44 -2L-26 -1L-20 -21L9 -32L15 -40Z M2 -41L19 -19L45 -28L50 -21L53 -38L24 -31L9 -45Z'
  ]);
  passiFila(0); passiAssalto(0);
  disegno('fardello','<path fill="#bf843d" stroke="#483329" stroke-width="1.5" d="M-22 -63Q-8 -74 0 -54L-6 -32L-25 -37Z"/><path fill="#ffe2a1" d="M-22 -61L-3 -57L-22 -56Z"/>');
  disegno('padiglione','<path fill="#633427" opacity=".28" d="M-49 1L4 -17L72 4L-24 8Z"/><path fill="#ca9658" d="M-49 0L-10 -52L22 -48L50 -5L10 3Z"/><path fill="#fff0c8" d="M-49 0Q-25 -26 -10 -52Q-4 -21 13 3Z"/><path fill="#956d46" d="M-12 -49L-9 -27L-34 1L-44 1Z M9 -49L22 -48L50 -5L38 -2Z"/><path fill="#352c32" d="M-31 1L-13 -32L1 2Z"/><path fill="#f3ce8e" d="M-14 -36L10 2L0 2Z M-10 -52L22 -48L22 -46L-9 -49Z"/>');
  /* La fascia delle fonti si misura prima del campo. Ogni citazione compare intera e da sola. */
  rett(gB,0,0,w,hB,inchiostro,6);
  var QS=[],alto=0, piede=ampio?32:25, spazio=ampio?31:21;
  [["«per quasi sette giorni si logorano a vicenda; alla fine si schierano»","Cronaca del 754 · pene per septem dies",T.b1+500],
   ["«i popoli del nord restano immobili come un muro, stretti come il ghiaccio»","Cronaca del 754 · ut paries immobiles… glacialiter",T.b2+1500],
   ["«la gente dell'Austrasia, forte di membra e con la mano di ferro, trova il re e lo uccide»","Cronaca del 754 · regem inventum exanimant",T.b3+700],
   ["«con l'aiuto di Cristo… ucciso il loro re, di nome Abdirama»","Continuazione di Fredegario · Christo auxiliante",T.b3+3800],
   ["«la notte divide i combattenti»","Cronaca del 754 · nocte prelio dirimente",T.b4+300],
   ["«nella notte se ne vanno tutti in silenzio, in file strette, verso casa»","Cronaca del 754 · tacite pernoctando cuneo stricto",T.b4+2800],
   ["«vedono le tende degli Arabi in fila… non sanno che sono tutte vuote»","Cronaca del 754 · nescientes cuncta esse pervacua",T.b5+1200],
   ["«si dividono il bottino e tornano, contenti, nelle loro terre»","Cronaca del 754 · in suas se leti recipiunt patrias",T.b5+5600]].forEach(function(q){
    var g=strato(gB), fs=ampio?22:16, fc=ampio?14:11.5, l=w-2*spazio;
    var frase=tx(g,spazio,0,'ig-po-verso'), firma=tx(g,spazio,0,'ig-po-autore');
    function righe(t,s,f){ t.textContent=''; t.style.fontSize=f+'px'; return avvolgi(t,s,l,Math.ceil(f*1.21)); }
    var n=righe(frase,q[0],fs), m=righe(firma,q[1],fc);
    while(n>2&&fs>14){ fs-=.5; n=righe(frase,q[0],fs); }
    var dy=Math.ceil(fs*1.21), yf=dy*n+fc+5;
    frase.setAttribute('y',dy); firma.setAttribute('y',yf);
    var a=yf+(m-1)*Math.ceil(fc*1.21)+6;
    alto=Math.max(alto,a); QS.push({g:g,t:q[2],a:a});
  });
  alto+=ampio?12:6;
  QS.forEach(function(q){ q.g.setAttribute('transform','translate(0 '+r1((alto-q.a)/2)+')'); });
  rett(gB,spazio*.5,10,2,alto-20,oro);
  var altoB=hB-alto-piede, clip=el('clipPath',{id:'ig-po-clipB'},defs);
  rett(clip,0,0,w,altoB,'white');
  var scena=el('g',{transform:'translate(0 '+alto+')','clip-path':'url(#ig-po-clipB)'},gB);
  var sigla=tx(gB,w-10,hB-8,'ig-po-avviso','schema: luogo, distanze, figure e colori ipotetici','end');
  if(largo(sigla)>w*.49) sigla.textContent='schema';
  var parola=tx(gB,12,hB-7,'ig-po-parola','');
  /* I. I gruppi sono sparsi. Fra i due campi resta una fascia vuota. */
  var attesa=strato(scena), oraB, giorni=[], gruppiB=[strato(attesa),strato(attesa)];
  rett(gruppiB[0],0,0,w,altoB,'url(#ig-po-sabbia)');
  var semeB=caso(754), passoB=Math.min(altoB*.195,w*.092);
  for(i=0;i<5;i++){
    for(k=0;k<4;k++){
      var latoB=k<2?0:1, xB=w*(.046+(k%2)*.168+latoB*.663+semeB()*.074), yB=altoB*(.36+i*.141+semeB()*.055);
      for(var jB=0;jB<3;jB++){
        var uB=xB+(jB-1)*passoB*(.32+.34*semeB()), vB=yB+passoB*(semeB()*.47-.22);
        el('ellipse',{cx:uB-5,cy:vB,rx:passoB*.43,ry:passoB*.074,fill:'#754733',opacity:.38},gruppiB[1]);
        usa(gruppiB[1],'passo',uB,vB,passoB*(.74+.055*i)/80,latoB?verde:blu,0,latoB);
      }
    }
  }
  oraB=rett(attesa,0,0,w,altoB,'#122440');
  var centroB=w/2, indiceB=strato(attesa);
  rett(indiceB,centroB-62,altoB*.53-27,124,53,inchiostro,6);
  var giornoB=tx(indiceB,centroB,altoB*.53-4,'ig-po-cartello','GIORNO 1','middle');
  for(i=0;i<7;i++) giorni.push(el('circle',{cx:centroB+(i-3)*14,cy:altoB*.53+12,r:4.8,stroke:oro},indiceB));
  /* II. Le figure sovrapposte formano un bordo fermo. Si muove il gruppo di fronte. */
  var urto=strato(scena), sfondoB=strato(urto), orizzonte=altoB*.36;
  rett(sfondoB,0,0,w,altoB,'url(#ig-po-aria)');
  rett(sfondoB,0,orizzonte,w,altoB-orizzonte,'url(#ig-po-suolo)');
  for(i=0;i<3;i++) for(k=0;k<8;k++) usa(sfondoB,'padiglione',w*(.705+.052*k+.019*(i%2)),orizzonte+(i-1)*altoB*.045,Math.min(w*.00057,altoB*.00165));
  var schiere=strato(urto), altezzaB=Math.min(altoB*.64,w*.443), fronteB=w*.415;
  for(i=0;i<14;i++){
    var u=fronteB-i*altoB*.054;
    if(u< -altoB*.2) break;
    usa(schiere,'fermo',u,altoB*(.63+.005*(i%3)),altoB*.00315,blu);
  }
  for(i=0;i<10;i++) usa(schiere,'corre',w*.57+i*altoB*.13,altoB*(.65+.045*(i%3)),altoB*.0031,0===i%2?verde:'#306357');
  luce(schiere,.56);
  function ombraB(p,x,y,a){ punti(p,'M'+xy([x-a*.23,y])+'l'+xy([a*.41,-2])+'l'+xy([-a*.42,a*.085])+'h'+r1(-a*.5)+'Z','#865036'); }
  var schieraB=strato(urto), assalto=strato(urto), fineUrto=strato(urto);
  for(i=0;i<18;i++){
    var sxB=fronteB-i*altezzaB*.27, syB=altoB*.88+(i%3)*altezzaB*.038;
    if(sxB< -altezzaB*.36) break;
    ombraB(schieraB,sxB,syB,altezzaB);
    usa(schieraB,'fermo',sxB,syB,altezzaB*.01*(1+(i%3)*.035),blu);
  }
  for(i=0;i<10;i++){
    var axB=fronteB+altezzaB*(.766+.454*i), ayB=altoB*(.81+.05*(i%3)), sB=altezzaB*(.84+.06*(i%3));
    if(axB>w+.5*altezzaB) break;
    ombraB(assalto,axB,ayB,sB); usa(assalto,'slancio',axB,ayB,sB*.01,verde,[0,7,-4][i%3]);
  }
  var inciampo=strato(fineUrto), caduta=strato(fineUrto), polvereB=strato(fineUrto);
  usa(inciampo,'slancio',0,0,altezzaB*.009,verde);
  usa(caduta,'caduto',0,0,altezzaB*.0073,verde);
  for(i=0;i<11;i++) punti(polvereB,'M'+xy([w*.42+i*w*.046,altoB*(.945+.041*Math.sin(i*9))])+'l'+xy([altoB*.072,-2])+'l'+xy([-altoB*.044,3])+'Z','#ffe3ad');
  /* III. L'incontro resta nello stesso punto mentre la figura del comandante cade. */
  var morte=strato(urto);
  rett(morte,0,0,w,altoB,inchiostro).setAttribute('opacity',.73);
  var centroRe=w*.56, piedeRe=altoB*.91, dimRe=Math.min(altoB*.64,w*.35);
  var incontro=strato(morte), reB=strato(morte), aTerra=strato(morte);
  for(i=0;i<3;i++) usa(incontro,'fermo',centroRe-dimRe*(.69+.38*i),piedeRe-i*4,dimRe*.01,blu);
  usa(reB,'passo',0,0,dimRe/80,'#3f9380',0,true);
  disegno('ucciso','<path fill="#388d7c" d="M-59 0L-35 -13L-21 -12L-33 -23L-48 -8L-54 -9L-35 -33L-27 -33L-10 -18Q9 -23 28 -15L31 -9L20 -3L-9 -3L-30 -6L-53 2Z"/><path fill="#184943" d="M-25 -14L-5 -16L12 -8L-21 -7Z"/><path fill="#91bca5" d="M6 -19 L21 -16L26 -12L10 -15Z"/><circle fill="#308576" cx="35" cy="-10" r="8"/><path fill="#2c7164" d="M16 -14L24 -4L47 0L22 1L8 -10Z"/>');
  usa(aTerra,'ucciso',0,0,dimRe*.0097,verde);
  var segnale=strato(morte);
  el('circle',{cx:centroRe,cy:piedeRe-dimRe*.20,r:dimRe*.32,fill:'none',stroke:'#ffe5a7','stroke-width':2},segnale);
  var nomeRe=targa(morte,centroRe,Math.max(62,altoB*.24),'il re',verde);
  var cadutoRe=targa(morte,centroRe,Math.max(68,altoB*.29),'Abd al-Rahman, ucciso','#7a2632');
  punti(segnale,'M'+xy([centroRe,altoB*.31])+'V'+r1(piedeRe-dimRe*.52),'none').setAttribute('stroke',oro);
  /* IV e V. Stesse tende, stessa prospettiva. Cambiano la luce e chi le attraversa. */
  var campoB=strato(scena), albaB=strato(campoB), tendeB=strato(campoB), veloB, braci=strato(campoB);
  rett(albaB,0,0,w,altoB,'url(#ig-po-aurora)');
  var teloNotte=rett(albaB,0,0,w,altoB,'url(#ig-po-notte)');
  var luceDentro=strato(tendeB);
  var passoT=Math.min(w*.279,altoB*.55);
  for(i=0;i<3;i++){
    var sT=passoT*(.43+i*.31), yT=altoB*(.34+.174*i)+i*i*.009*altoB;
    for(k=-Math.ceil(w*.50/sT);k*sT<w*.56+sT;k++){
      var xT=w*.49+k*sT+(i%2?.42*sT:0);
      usa(tendeB,'padiglione',xT,yT,sT*.0093);
      if(i===2){
        var soglia=el('g',{transform:'translate('+xy([xT,yT])+') scale('+(sT*.0093)+')'},luceDentro);
        punti(soglia,'M-30 1L-14 -6 L-2 2Z','#e1b172');
        punti(soglia,'M-30 1L-13 -29 L-20 -2Z','#986142');
      }
    }
  }
  tendeB.appendChild(luceDentro);
  veloB=rett(tendeB,0,0,w,altoB,'#0e203e');
  for(i=0;i<3;i++){
    var fx=w*(.12+i*.38), fy=altoB*(i===1?.59:.75), rf=altoB*.11;
    el('circle',{cx:fx,cy:fy,r:rf,fill:'url(#ig-po-brace)'},braci);
    punti(braci,'M'+xy([fx,fy])+'q'+xy([-rf*.27,-rf*.08])+' 1 '+r1(-rf*.54)+'q'+xy([rf*.24,rf*.38])+' -1 '+r1(rf*.54)+'Z','#fff4ba');
  }
  var ritirata=strato(campoB), passoR=Math.min(w*.065,altoB*.112);
  for(i=0;i<2;i++) for(k=0;k*passoR<w*.91;k++){
    usa(ritirata,'passo',w*.075+k*passoR+i*passoR*.4,altoB*(.85+i*.114),passoR*.0175,i?'#071626':'#30536a');
  }
  var ricognizione=strato(campoB), ritornoB=strato(campoB), viandante=Math.min(altoB*.19,w*.11);
  for(i=0;i<3;i++){
    usa(ricognizione,'passo',w*.48-viandante*.74*i,altoB*(.826+i*.062),viandante/80,blu);
    var portatore=strato(ritornoB);
    portatore.setAttribute('transform','translate('+xy([w*.56-viandante*.9*i,altoB*(.88+i*.044)])+') scale('+(-viandante/80)+' '+viandante/80+')');
    usa(portatore,'passo',0,0,1,blu); usa(portatore,'fardello',0,0,1);
  }
  var centroT=w/2;
  var franchiB=targa(scena,ampio?w*.18:74,26,'i Franchi di Carlo',blu);
  var arabiB=targa(scena,ampio?w*.82:w-99,26,"l'accampamento degli Arabi",verde);
  var vuote=targa(scena,centroT,26,'le tende sono vuote',verde);
  var avvisoB=targa(scena,centroT,altoB*.48,oriz?"temono un'imboscata: non inseguono":"temono un agguato",inchiostro);
  /* Una volta sola, dopo la disposizione comune della carta. Si sposta il nome, mai il punto. */
  /* Conserviamo le scritte prima che nomiInCima le porti sopra i simboli.
     Un solo calcolo per apertura o cambio di formato, fuori dalla marcia. */
  var nomiCarta=[pPA,pBO,pPO,pTU,pME,pOR,pTO,pNA,pCE].map(function(g){return g.querySelector('text');});
  function disponiCarta(){
    var sin=mb[0]+5, des=mb[0]+mb[2]-5, fine=mb[1]+mb[3]-5, sedi=[];
    function posa(t,x,y,lato,p){
      var b=t.getBBox(), u=clamp(x-(lato==='end'?b.width:lato==='middle'?b.width/2:0),sin,des-b.width);
      var v=clamp(y-b.height/2,mb[1]+4,fine-b.height);
      sedi.push([t,u-b.x-(p?p[0]:0),v-b.y-(p?p[1]:0)]);
      return [u,v,u+b.width,v+b.height];
    }
    function citta(i,p,x,y,lato){ return posa(nomiCarta[i],p[0]+x,p[1]+y,lato,p); }
    posa(avvA,sin+4,mb[1]+14);
    citta(4,ME,9,0);
    citta(5,OR,9,-4);
    citta(3,TU,-12,-12,'end');
    posa(rTu.et,TU[0]-29,TU[1]+9,'end');
    citta(2,PO,-13,9,'end');
    posa(rCa.et,ME[0]-14,ME[1]-3,'end');
    posa(rEu.et,BT[0]+24,BT[1]+12);
    var zona=posa(tZ1,BT[0]+16,BT[1]+17);
    posa(tZ2,zona[0],zona[3]+12);
    posa(zGa.querySelector('text'),GA[0]+19,GA[1]+5);
    citta(1,BO,-14,0,'end');
    posa(rAb.et,Math.min(BO[0]+30,TO[0]-8),BO[1]+21,'end');
    citta(6,TO,9,-5);
    citta(7,NA,10,3);
    var pamplona=nomiCarta[0].getBBox().width+10<=PA[0]-sin;
    citta(0,PA,pamplona?-10:9,pamplona?0:4,pamplona?'end':'start');
    var cer=citta(8,CE,-15,5,'end');
    posa(tPir,Math.min(PA[0]-13,cer[0]-6),PA[1]+24,'end');
    posa(rMun.et,CE[0]+18,CE[1]+12);
    sedi.forEach(function(a){ a[0].setAttribute('transform','translate('+r1(a[1])+','+r1(a[2])+')'); });
  }
  var controllata=false, luoghiB=[pPA,pCE,pTO,pNA].map(function(p){ return p.querySelector("text")||p; });
  function distanzia(){
    var r=tPir.getBoundingClientRect(), lim=gA.querySelector('.ig-m-cornice').getBoundingClientRect();
    var ost=luoghiB.concat([pCE,sCE,rMun.et,rAb.et]).filter(Boolean).map(function(p){ return p.getBoundingClientRect(); });
    function libero(dx,dy){
      return r.left+dx>=lim.left+2&&r.right+dx<=lim.right-4&&r.bottom+dy<=lim.bottom-3&&
        ost.every(function(o){ return r.right+dx<=o.left-1||r.left+dx>=o.right+1||r.bottom+dy<=o.top-1||r.top+dy>=o.bottom+1; });
    }
    var a=tZ1.getBoundingClientRect(), b=tZ2.getBoundingClientRect();
    if(a.bottom>b.top-2) tZ1.setAttribute('dy',r1(b.top-a.bottom-2));
    if(!libero(0,0)){
      var opzioni=[[-8,6],[-20,8],[-36,6],[-45,6],[lim.left-r.left+3,6],[-50,6],[52,-9],[54,-12],[0,-26]];
      opzioni.some(function(p){
        if(!libero(p[0],p[1])) return false;
        tPir.setAttribute('transform',(tPir.getAttribute('transform')||'')+' translate('+xy(p)+')'); return true;
      });
    }
  }
  var ultimoCampo, quadroB=-1, fonteB=-1, ultimoGiorno=-1;

  /* ---------- C. quel che non sappiamo ---------- */
  var gC=el('g',{'class':'ig-atto'},svg), rC=W<700?[6,6,W-12,H-12]:[pad,pad,W-2*pad,H-2*pad], aff=rC[2]>=rC[3]*1.25, gp=W<700?6:14;
  var cw=aff?(rC[2]-2*gp)/3:rC[2], chh=aff?rC[3]:(rC[3]-2*gp)/3, schede=[];
  function scheda(ii,kick,big,righeT,cl){ var x=aff?rC[0]+ii*(cw+gp):rC[0], y=aff?rC[1]:rC[1]+ii*(chh+gp), g=el('g',{'class':'ig-po-card '+(cl||'')},gC), px=x+(stretto?8:aff?18:11), w=cw-2*(px-x);
    el('rect',{x:r1(x),y:r1(y),width:r1(cw),height:r1(chh),rx:14,'class':'ig-po-card-r'},g);
    var yk=y+(stretto?21:aff?30:18); tx(g,px,yk,'ig-m-testata',kick);
    var fb=aff?clamp(cw/7,20,40):chh>=170&&W>=700?clamp(chh/4.4,28,46):clamp(chh/5.2,20,28), tb=tx(g,px,yk+fb*1.15+(aff?6:2),'ig-po-big',big); tb.style.fontSize=fb+'px'; while(largo(tb)>w&&fb>14){ fb-=1; tb.style.fontSize=fb+'px'; }
    var y1=yk+fb*1.15+(aff?6:2);
    if(largo(tb)>w){ tb.textContent=''; y1+=(avvolgi(tb,big,w,fb*1.15)-1)*fb*1.15; }
    var corpo=el('g',null,g), fs=aff?16:chh>=170&&W>=700?19.5:13.5, hMax=y+chh-(aff?18:10); if(!tb.firstElementChild) tb.setAttribute('y',r1(y1));      // il titolo rimpicciolito sale con la sua riga: restava giù e toccava la riga sotto (7 dicembre 2026, «fra Tours e Poitiers»)
    function prova(){ corpo.textContent=''; var yy=y1+fs*1.25+(aff?12:4)+(stretto&&ii===2?29:0);
      righeT.forEach(function(q){ var cl2=q[1]||'ig-po-corpo', f2=cl2==='ig-po-corpo'?fs:Math.max(11,fs-2.5), t=el('text',{x:r1(px),y:r1(yy),'class':cl2},corpo); t.style.fontSize=f2+'px'; var n=avvolgi(t,q[0],w,f2*(aff?1.24:1.13)); yy+=n*f2*(aff?1.24:1.13)+(aff?6:2); });
      return yy-fs*1.25; }
    var fine=prova(); while(fine>hMax&&fs>11){ fs-=.5; fine=prova(); }
    var o={g:g,x:x,y:y,px:px,w:w,tb:tb,y1:y1,fb:fb}; schede.push(o); return o; }
  var K1=scheda(0,"L'ANNO",'732 o 733',[["Le fonti più vicine ai fatti non precisano l'anno. La Cronaca del 754 racconta la battaglia tra gli eventi del governo di Abd al-Rahman; la fonte franca non indica date."]]);
  var K2=scheda(1,'IL LUOGO','fra Tours e Poitiers',[['Il punto esatto non è noto.'],['· Cronaca del 754: non nomina Poitiers','ig-po-fonte'],['· Fredegario: gli Arabi arrivano «fino a Poitiers»','ig-po-fonte'],['· Cronaca di Moissac, del IX secolo: «nei sobborghi di Poitiers»','ig-po-fonte']]);
  var K3=scheda(2,'I NUMERI','375.000',[["Le fonti del tempo non danno numeri. Più tardi, in Italia, si scrisse di 375.000 Arabi uccisi contro 1.500 Franchi. Già Gibbon la chiamava «una storia incredibile»."]],'numeri');
  /* La barra e il bollo compaiono solo a conteggio finito. */
  var wN=largo(K3.tb);
  scrivi(K3.tb,'0');
  var tachi=el('line',{x1:r1(K3.px-4),x2:r1(K3.px-4),y1:r1(K3.y1-K3.fb*.35),y2:r1(K3.y1-K3.fb*.35),'class':'ig-po-barra'},K3.g);
  var bolloP=el('g',null,K3.g), bollo=el('g',{'class':'ig-ca-bollo'},bolloP), bt=tx(bollo,0,17,'ig-ca-bollo-t','NON CREDIBILE'), bw=largo(bt)+20; bt.setAttribute('x',10);
  el('rect',{x:0,y:0,width:r1(bw),height:26,rx:4,'class':'ig-ca-bollo-r'},bollo).parentNode.insertBefore(bollo.lastChild,bollo.firstChild);

  /* ---------- D. due letture ---------- */
  var margine=W<700?6:pad, gD=el('g',{'class':'ig-atto ig-po-confronto'},svg), rD=[margine,margine,W-2*margine,H-2*margine], affD=rD[2]>=rD[3]*1.2, gp2=W<700?6:16;
  var compatto=W<700, rientro=compatto?10:22;
  if(compatto) gD.classList.add('breve');
  var fh=affD?(compatto?78:98):(rD[2]>=330?85:98), cwD=affD?(rD[2]-gp2)/2:rD[2], chD=affD?rD[3]-fh-gp2:(rD[3]-fh-2*gp2)/2;
  function cartaD(ii,cl){ var x=affD?rD[0]+ii*(cwD+gp2):rD[0], y=affD?rD[1]:rD[1]+ii*(chD+gp2), g=el('g',{'class':'ig-po-card '+cl},gD);
    el('rect',{x:r1(x),y:r1(y),width:r1(cwD),height:r1(chD),rx:14,'class':'ig-po-card-r'},g); return {g:g,x:x,y:y,px:x+rientro,w:cwD-2*rientro,h:chD}; }
  function scrittaIn(c,yy,s,cl,f,lh){ f=Math.max(TEL?MIN_TEL:MINIMO,f); var t=el('text',{x:r1(c.px),y:r1(yy),'class':cl},c.g); t.style.fontSize=f+'px'; var n=avvolgi(t,s,c.w,f*(lh||1.22)); return {t:t,n:n,h:n*f*(lh||1.22)}; }      // mai sotto il corpo minimo: la scheda si riempie col corpo vero
  function riempi(c,parti){ var f=compatto?(affD?18:17):c.h>=430?32:25, ok=false;
    while(!ok&&f>=12){ [].slice.call(c.g.querySelectorAll('.ig-po-dd')).forEach(function(e){ e.remove(); }); var yy=c.y+(compatto?19:31), g=el('g',{'class':'ig-po-dd'},c.g);
      var cc={g:g,px:c.px,w:c.w}, tk=tx(g,c.px,yy,'ig-m-testata',''), nk=adatta(tk,parti.k,c.w,{righe:2,min:11}); yy+=(nk-1)*tk._lh+(compatto?(affD?12:6):14);      // il titoletto va a capo nelle schede strette
      parti.v.forEach(function(p,j){ var ff=Math.max(TEL?MIN_TEL:MINIMO,p[2]?f*p[2]:f), lh=compatto?1.13:1.2, r=scrittaIn(cc,yy+ff,p[0],p[1],ff,lh); yy+=ff+r.h-ff*lh+(j<parti.v.length-1?(compatto?(affD?9:6):12):0); });
      ok=yy<=c.y+c.h-(compatto?7:12); if(!ok) f-=1; } }
  var L1=cartaD(0,'scura'), L2=cartaD(1,'chiara');
  riempi(L1,{k:'PER GIBBON, UNA SVOLTA',v:[['«Forse oggi nelle scuole di Oxford si insegnerebbe a interpretare il Corano.»','ig-po-gq'],["Edward Gibbon, Storia della decadenza e caduta dell'Impero romano, capitolo 52, fine Settecento",'ig-po-gchi',.6],['«Da tali sciagure la cristianità fu liberata dal genio e dalla fortuna di un solo uomo.»','ig-po-gq2',.78]]});
  riempi(L2,{k:'PER ALTRI, UNA RAZZIA RESPINTA',v:[['Gli Arabi si ritirano in ordine, racconta la Cronaca del 754. La Settimania, con Narbona, resta loro fino al 759.','ig-po-lt'],['Più che un tentativo di conquista fermato, una grande spedizione respinta.','ig-po-lt forte'],['altri storici; le date della Settimania sono quelle della carta della pagina','ig-po-gchi chiaro',.62]]});
  var yF=affD?rD[1]+rD[3]-fh:rD[1]+2*(chD+gp2), gF=el('g',{'class':'ig-po-card piede'},gD);
  el('rect',{x:r1(rD[0]),y:r1(yF),width:r1(rD[2]),height:r1(fh),rx:14,'class':'ig-po-card-r'},gF);
  var LF={g:gF,px:rD[0]+rientro,w:rD[2]-2*rientro}; tx(gF,LF.px,yF+(compatto?18:26),'ig-m-testata','IL SOPRANNOME');
  var fF=compatto?15:19, rF; do{ [].slice.call(gF.querySelectorAll('.ig-po-sopr')).forEach(function(e){ e.remove(); }); rF=scrittaIn(LF,yF+(compatto?18:26)+fF*1.35,'«Martello»: «come il martello doma ogni ferro, così lui, con l\'aiuto del Signore, spezzava ogni battaglia». Lo spiega un racconto franco più tardo.','ig-po-sopr',fF); fF-=.5; } while(yF+(compatto?18:26)+fF*1.35+rF.h-fF>yF+fh-8&&fF>(TEL?MIN_TEL:MINIMO));

  /* ---------- la regia ---------- */
  function campo(t){
    var q=t<T.b2?0:t<T.b3?1:t<T.b4?2:t<T.b5?3:4;
    var dtB=t-[T.b1,T.b2,T.b3,T.b4,T.b5][q];
    if(q!==quadroB){
      mostraB(attesa,q===0); mostraB(urto,q===1||q===2); mostraB(campoB,q>=3);
      mostraB(morte,q===2); mostraB(fineUrto,q===1); mostraB(franchiB,q<3);
      mostraB(ritirata,q===3); mostraB(braci,q===3);
      if(q===2){ muovi(assalto,0,0); passiAssalto(0); }
      if(q===4){ luce(veloB,0); luce(teloNotte,0); }
      quadroB=q;
    }
    var ind=q===0?0:q===1?1:q===2?(dtB<3800?2:3):q===3?(dtB<2800?4:5):(dtB<5600?6:7);
    if(fonteB!==ind){ QS.forEach(function(a,i){ mostraB(a.g,i===ind); }); fonteB=ind; }
    mostraB(luceDentro,q===4&&dtB>=3300);
    mostraB(arabiB,q<4||dtB<3300); mostraB(vuote,q===4&&dtB>=3300);
    mostraB(avvisoB,q===4&&dtB>=4000&&dtB<7000);
    var didascalia='';
    var cammina=q===3&&dtB>2150&&dtB<6680||q===4&&(dtB>850&&dtB<3250||dtB>4800);
    passiFila(cammina?Math.floor(dtB/155):0);
    if(q===0){
      var gi=clamp(1+Math.floor(dtB/1100),1,7);
      if(gi!==ultimoGiorno){
        scrivi(giornoB,'GIORNO '+gi);
        giorni.forEach(function(d,i){ fissa(d,'fill',i<gi?oro:'none'); });
        ultimoGiorno=gi;
      }
      luce(oraB,.45*Math.pow(Math.sin(Math.PI*clamp(dtB/1100,0,6)),2));
    }else if(q===1){
      var carica=1-E.io(fase(dtB,0,2400)), urtoB=E.io(fase(dtB,2200,2850));
      passiAssalto(dtB<2300?Math.floor(dtB/115):0);
      muovi(assalto,w*.40*carica+altezzaB*.04*urtoB,0);
      var passoU=E.io(fase(dtB,2000,2450)), giuB=E.io(fase(dtB,2350,2920));
      mostraB(inciampo,dtB<2490); mostraB(caduta,dtB>=2490);
      if(dtB<2490) muovi(inciampo,fronteB+altezzaB*(.74-.18*passoU)+w*.39*carica,altoB*.95,passoU*20);
      else muovi(caduta,fronteB+altezzaB*.54,altoB*.973,(giuB-1)*21);
      luce(polvereB,urtoB*(1-fase(dtB,3600,5200)));
      didascalia=dtB<3400?'«come un muro»':'«come il ghiaccio»';
    }else if(q===2){
      var presa=E.io(fase(dtB,250,2400)), cadeB=E.io(fase(dtB,2400,3050));
      muovi(incontro,-w*.31*(1-presa),0);
      mostraB(reB,dtB<2740); mostraB(aTerra,dtB>=2740);
      if(dtB<2740) muovi(reB,centroRe,piedeRe,cadeB*55);
      else muovi(aTerra,centroRe,piedeRe,(cadeB-1)*20);
      mostraB(nomeRe,dtB<2740); mostraB(segnale,dtB>=2740); mostraB(cadutoRe,dtB>=2740);
    }else if(q===3){
      luce(teloNotte,1); luce(veloB,.65);
      muovi(ritirata,w*1.08*E.io(fase(dtB,2150,6680)),0);
      luce(braci,1-fase(dtB,5200,6800));
      mostraB(ricognizione,false); mostraB(ritornoB,false);
      if(dtB>=2700) didascalia='in silenzio, nella notte';
    }else {
      var chiarore=1-E.io(fase(dtB,0,2400));
      luce(teloNotte,chiarore); luce(veloB,.65*chiarore);
      var entrata=E.io(fase(dtB,850,3250)), rientro=E.io(fase(dtB,4800,5950));
      mostraB(ricognizione,dtB>=850&&dtB<5950); mostraB(ritornoB,dtB>=5950);
      if(dtB<5950) muovi(ricognizione,-w*.55*(1-entrata+rientro*.19),0);
      else muovi(ritornoB,-w*.37*E.io(fase(dtB,6100,10000)),0);
      if(dtB>=6400) didascalia='il bottino, diviso';
    }
    scrivi(parola,didascalia);
  }
  S.passo=function(t){
    if(!controllata){ if(compatta) disponiCarta(); else distanzia(); controllata=true; }
    /* A */
    cls(gA,'vis',t>=300&&t<T.b1-400);
    [pPA,pBO,pPO,pTU,pME,pOR,pTO,pNA,pCE].forEach(function(p){ cls(p,'vis',t>=400); }); cls(avvA,'vis',t>=T.a1+800);
    cls(sCE,'vis',t>=T.a1+700&&t<T.a3); segui(rMun,t<T.a3?E.io(fase(t,T.a1+2400,T.a1+4400)):0);
    cls(tPir,'vis',t>=T.a2+300); segui(rAb,E.io(fase(t,T.a2+200,T.a2+3000)));
    cls(zGa,'vis',t>=T.a3+300&&t<T.a5); cls(sGa,'vis',t>=T.a3+400); segui(rEu,t<T.a5?E.io(fase(t,T.a3+1800,T.a3+3600)):0); cls(sBO,'vis',t>=T.a3+2800);
    segui(rPo,E.io(fase(t,T.a4+200,T.a4+1700))); cls(sPO,'vis',t>=T.a4+1500); segui(rTu,E.io(fase(t,T.a4+2300,T.a4+3600))); cls(pTU,'ora',t>=T.a4+2900&&t<T.a5);
    segui(rCa,E.io(fase(t,T.a5+200,T.a5+3000))); cls(zBa,'vis',t>=T.a5+2600); cls(sBT,'vis',t>=T.a5+3200);
    var ri=-1; REG.forEach(function(r,ii){ if(t>=r.t) ri=ii; });
    if(modo==='righe'){ var due=t>=T.a5+1800; righe.forEach(function(r,ii){ cls(r,'vis',ii<=ri&&!due); cls(r,'ora',ii===ri); }); cls(gTesta,'via',due); cls(gDue,'vis',due); }
    else if(sch){ cls(sch.g,'vis',ri>=0); if(sch.ri!==ri&&ri>=0){ sch.ri=ri; var r=REG[ri]; sch.n.textContent=''; var nr=avvolgi(sch.n,r.n,lb[2],17);
        sch.s.setAttribute('y',r1(+sch.n.getAttribute('y')+22+(nr-1)*17)); sch.s.textContent='';
        var ns=avvolgi(sch.s,r.s,lb[2],16); sch.f.setAttribute('y',r1(+sch.s.getAttribute('y')+ns*16+2));
        sch.f.textContent=''; avvolgi(sch.f,r.f,lb[2],14); } }
    /* B */
    cls(gB,'vis',t>=T.b1-400&&t<T.c1);
    /* Aggiorna il campo anche ai salti, una volta sola per lato
       fuori scena. Comprende gli 800 ms della dissolvenza finale. */
    var istante=clamp(t,T.b1-400,T.c1+500);
    if(istante!==ultimoCampo){ campo(istante); ultimoCampo=istante; }
    /* C */
    cls(gC,'vis',t>=T.c1&&t<T.d1-300); schede.forEach(function(s,ii){ cls(s.g,'vis',t>=T.c1+300+ii*1800); });
    var fn=E.out(fase(t,T.c1+3900,T.c1+5600)); scrivi(K3.tb,num(Math.round(375000*fn/1000)*1000));
    fissa(tachi,'x2',r1(K3.px+4+wN*E.io(fase(t,T.c1+5900,T.c1+6500)))); cls(tachi,'vis',t>=T.c1+5900);
    fissa(bolloP,'transform','translate('+r1(Math.min(K3.px+wN+14,K3.x+cw-bw-12))+','+r1(stretto?K3.y1+6:K3.y1-K3.fb*.8-(K3.px+wN+14>K3.x+cw-bw-12?-K3.fb*.55:0))+')'); cls(bollo,'vis',t>=T.c1+6300);
    /* D */
    cls(gD,'vis',t>=T.d1-300); cls(L1.g,'vis',t>=T.d1+300); cls(L2.g,'vis',t>=T.d1+3600); cls(gF,'vis',t>=T.d1+6800);
  };
  S.dura=T.fin;
  var bt2=[T.a1,T.a2,T.a3,T.a4,T.a5,T.b1,T.b2,T.b3,T.b4,T.b5,T.c1,T.d1];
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
function segnoTempio(par,p,s){ var g=el('g',{'class':'ig-cr-tempio',transform:'translate('+xy(p)+')'},par);
  el('path',{d:'M'+r1(-s*.62)+' '+r1(-s*.28)+' L0 '+r1(-s*.62)+' L'+r1(s*.62)+' '+r1(-s*.28)+' Z M'+r1(-s*.55)+' '+r1(s*.42)+' H'+r1(s*.55)+' V'+r1(s*.54)+' H'+r1(-s*.55)+' Z','class':'ig-cr-t-pieno'},g);
  [-.36,0,.36].forEach(function(x){ el('rect',{x:r1(s*x-s*.07),y:r1(-s*.24),width:r1(s*.14),height:r1(s*.66),'class':'ig-cr-t-pieno'},g); });
  el('path',{d:'M'+r1(-s*.1)+' '+r1(-s*.55)+' l'+r1(s*.12)+' '+r1(s*.3)+' l'+r1(-s*.14)+' '+r1(s*.22)+' l'+r1(s*.1)+' '+r1(s*.4),'class':'ig-cr-crepa'},g); return g; }
function segnoChiesa(par,p,s,grande){ var g=el('g',{'class':'ig-cr-chiesa '+(grande?'grande':'minore'),transform:'translate('+xy(p)+')'},par), q=el('g',{'class':'ig-cr-c-in'},g);
  if(grande){ el('path',{d:'M'+r1(-s*.7)+' '+r1(s*.45)+' V'+r1(-s*.1)+' L0 '+r1(-s*.5)+' L'+r1(s*.7)+' '+r1(-s*.1)+' V'+r1(s*.45)+' Z','class':'ig-cr-c-corpo'},q); el('path',{d:'M0 '+r1(-s*.5)+' V'+r1(-s*1.15)+' M'+r1(-s*.24)+' '+r1(-s*.9)+' H'+r1(s*.24),'class':'ig-cr-c-croce'},q); }
  else el('path',{d:'M0 '+r1(-s*.55)+' V'+r1(s*.55)+' M'+r1(-s*.36)+' '+r1(-s*.16)+' H'+r1(s*.36),'class':'ig-cr-c-croce'},q);
  return g; }
/* i piccoli disegni dei quadri, dalle descrizioni della pagina (schemi) */
function vignettaCr(par,tipo,x,y,s){ var g=el('g',{'class':'ig-cr-vign',transform:'translate('+r1(x)+','+r1(y)+') scale('+r1(s/60*100)/100+')'},par);
  el('rect',{x:0,y:0,width:60,height:60,rx:10,'class':'ig-cr-v-fondo'+(tipo==='libri'||tipo==='mura'?' scuro':'')},g);
  if(tipo==='libri'){ el('path',{d:'M14 44 L30 40 L46 44 V30 L30 26 L14 30 Z','class':'ig-cr-v-libro'},g); el('path',{d:'M30 26 V40','class':'ig-cr-v-riga'},g); el('path',{d:FIAMMA,transform:'translate(30 25) scale(1.25)','class':'ig-cr-v-fiamma'},g); }
  else if(tipo==='altare'){ el('path',{d:'M20 48 H40 V44 H37 V26 H40 V21 H20 V26 H23 V44 H20 Z','class':'ig-cr-v-altare'},g); el('path',{d:'M44 34 H54 M50 30 L54 34 L50 38','class':'ig-cr-v-via'},g); }
  else if(tipo==='grano'){ [[18,40],[31,38],[44,40],[24,28],[38,28]].forEach(function(q){ el('path',{d:'M'+(q[0]-7)+' '+(q[1]+8)+' Q'+(q[0]-8)+' '+(q[1]-4)+' '+(q[0]-3)+' '+(q[1]-7)+' H'+(q[0]+3)+' Q'+(q[0]+8)+' '+(q[1]-4)+' '+(q[0]+7)+' '+(q[1]+8)+' Z','class':'ig-cr-v-sacco'},g); }); }
  else if(tipo==='corona'){ el('path',{d:'M15 40 L17 22 L24 31 L30 18 L36 31 L43 22 L45 40 Z','class':'ig-cr-v-corona'},g); el('rect',{x:15,y:40,width:30,height:6,rx:1.5,'class':'ig-cr-v-corona'},g); }
  else if(tipo==='mura'){ el('path',{d:'M6 48 V30 H11 V26 H16 V30 H22 V26 H27 V30 H33 V26 H38 V30 H44 V26 H49 V30 H54 V48 Z','class':'ig-cr-v-mura'},g); el('path',{d:'M30 24 V12 M26 16 H34','class':'ig-cr-v-croce'},g); }
  else if(tipo==='scudo'){ el('ellipse',{cx:30,cy:31,rx:15,ry:19,'class':'ig-cr-scudo'},g); el('path',{d:'M23 25 L37 41 M37 25 L23 41 M30 33 V17 q6 -1 6 4 t-6 4','class':'ig-cr-segno'},g); }
  else if(tipo==='croce'){ el('rect',{x:0,y:0,width:60,height:60,rx:10,'class':'ig-cr-cielo'},g); el('path',{d:'M30 14 V46 M20 25 H40','class':'ig-cr-luce'},g); }
  else if(tipo==='basilica'){ el('path',{d:'M12 46 V30 L30 18 L48 30 V46 Z','class':'ig-cr-c-corpo'},g); el('path',{d:'M30 18 V8 M26 11.5 H34','class':'ig-cr-c-croce'},g); el('rect',{x:26,y:36,width:8,height:10,'class':'ig-cr-v-porta'},g); }
  return g; }
function disegnaCristianesimo(svg,S,W,H){
  var TP=window.RM_TOPO; if(!TP||!TP.mura||!TP.fiume) return;
  var oriz=W/H>=1.15, pad=oriz?16:10, defs=el('defs',null,svg), fasi=CRISTIANESIMO.fasi, i;
  var pieno=oriz&&W>=700&&H>=420, EXT=[-305,-236,320,236], pb, cb; if(pieno){ var zM=(640/2)*H/(W*.6); EXT=[-312,14-zM,328,14+zM]; }      // 23 dicembre 2026: la città riempie la sinistra del palco, e San Paolo e Sant'Agnese ci stanno al loro posto
  var ew=EXT[2]-EXT[0], eh=EXT[3]-EXT[1];      /* Sant'Agnese e San Paolo, più lontane, stanno sul bordo, con il nome che lo dice */
  if(oriz){ var ph=H-2*pad, pw=Math.min(ph*ew/eh,W*.58); ph=pw*eh/ew; pb=[pad,(H-ph)/2,pw,ph]; cb=[pad+pw+24,pad,W-(pad+pw+24)-pad,H-2*pad]; if(pieno){ pb=[0,0,W*.6,H]; cb=[pb[2]+22,pad,W-pb[2]-22-pad,H-2*pad]; } }
  else { var pw2=W-2*pad, ph2=Math.min(pw2*eh/ew,H*.46); pw2=ph2*ew/eh; pb=[(W-pw2)/2,pad,pw2,ph2]; cb=[pad,pb[1]+ph2+12,W-2*pad,H-(pb[1]+ph2+12)-6]; }
  var k=pb[2]/ew, B=function(p){ return [pb[0]+(clamp(p[0],EXT[0]+12,EXT[2]-12)-EXT[0])*k, pb[1]+(clamp(p[1],EXT[1]+12,EXT[3]-12)-EXT[1])*k]; }, Bl=function(p){ return [pb[0]+(p[0]-EXT[0])*k, pb[1]+(p[1]-EXT[1])*k]; },
    LL=function(lat,lon){ return B([(lon-12.4853)*8287,-(lat-41.8925)*11113.2]); };      // come RM.ll in js/base.js
  /* la pianta, protagonista: rilievo dei colli, Tevere, mura */
  var tav=el('g',{'class':'ig-cr-tavola'},svg), cp=el('clipPath',{id:'ig-cr-clip'},defs); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:pieno?0:14},cp);
  var carta=el('g',{'clip-path':'url(#ig-cr-clip)'},tav); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),'class':'ig-aq-fondo'},carta); if(!pieno) ombraColli(carta,TP,EXT,pb);
  /* la città cambia con gli anni: 300, 410, 550, 800, una veduta sopra l'altra */
  var VED=[[300,0,1],[410,390,410],[550,470,552],[800,610,756]].map(function(q){ return {g:romaAlto(carta,Bl,q[0],'carta'),a:q[1],b:q[2]}; });
  function veduta(a){ var ops=VED.map(function(v){ return clamp((a-v.a)/(v.b-v.a),0,1); }), copre=false; for(var iv=VED.length-1;iv>=0;iv--){ fissa(VED[iv].g,'opacity',ops[iv].toFixed(2)); fissa(VED[iv].g,'display',copre||ops[iv]<=0?'none':'inline'); if(ops[iv]>=1) copre=true; } }
 
  el('polyline',{points:TP.fiume.map(Bl).map(xy).join(' '),'class':'ig-aq-tevere-a'},carta); el('polyline',{points:TP.fiume.map(Bl).map(xy).join(' '),'class':'ig-aq-tevere'},carta);
  el('path',{d:'M'+TP.mura.map(Bl).map(xy).join('L')+'Z','class':'ig-aq-mura'},carta);
  var LEO=[[-163,-120],[-233.3,-121],[-250,-124],[-272,-127],[-294,-124.5],[-300,-119],[-307,-111],[-313,-100.5],[-304,-96.5],[-285,-89],[-262,-87],[-240.2,-87.7],[-212,-86.5],[-196.5,-86.7],[-187,-84]];      // LEO in js/monumenti.js
  var leo=el('path',{d:'M'+LEO.map(Bl).map(xy).join(' L'),'class':'ig-cr-leonine'},carta); scopri(leo);
  var sT=clamp(k*30,11,19), cs=clamp(k*16,6.5,10);
  /* i templi che il modello chiude nel 392 (MONUMENTI) e la Curia */
  var TEMPLI=[{id:'giove',p:[-29,0]},{id:'pantheon',p:[-70,-68],chiesa:609},{id:'venere',p:[36.3,17.8]},{id:'apollo',p:[-47.8,.8],s:.7},{id:'bellona',p:[-44.8,1.15],s:.7},{id:'sole',p:[-30,-106],dal:274}];
  var gT=el('g',null,carta); TEMPLI.forEach(function(t){ t.g=segnoTempio(gT,B(t.p),sT*(t.s||1)); });
  var curia=el('g',{'class':'ig-cr-curia',transform:'translate('+xy(B([.8,-5.1]))+')'},gT); el('rect',{x:r1(-sT*.4),y:r1(-sT*.32),width:r1(sT*.8),height:r1(sT*.64),rx:1.5},curia);
  /* le chiese: le grandi (MONUMENTI, posizioni di js/monumenti.js) e le minori (CHIESE) */
  var GRANDI=[['San Giovanni in Laterano',[169,73],318],['San Paolo',[-63.4,376.8],324],['Santa Croce',[253.3,47.6],330],['San Pietro',[-259,-108],333],['San Lorenzo',[296,-104.4],335],["Sant'Agnese",[265.6,-340.3],350],
    ['Santa Sabina',[-46,89],432],['Santa Maria Maggiore',[109,-57],434],['Santo Stefano Rotondo',[94.5,88],475],['Santi Cosma e Damiano',[16.5,4],527],['Santa Maria ad Martyres',[-70,-68],609,'pantheon'],["Sant'Adriano",[.8,-5.1],630,'curia']];
  var gC=el('g',null,carta), chiese=[];
  ((D.CHIESE)||[]).forEach(function(c){ chiese.push({g:segnoChiesa(gC,LL(c[1],c[2]),cs,false),a:c[3],f:c[5]||1e4}); });
  GRANDI.forEach(function(c){ var g=segnoChiesa(gC,B(c[1]),sT*1.05,true); chiese.push({g:g,a:c[2],f:1e4,muta:c[3],grande:true}); if(c[3]){ var p=B(c[1]); c.alone=el('circle',{cx:r1(p[0]),cy:r1(p[1]),r:r1(sT*1.3),'class':'ig-cr-muta'},gC); } });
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
  var gK=el('g',{'class':'ig-p-col-d'},svg), fsA=oriz?Math.min(64,cb[2]/4.2,H*.16):Math.min(36,W/10), tA=tx(gK,cb[0],cb[1]+fsA*.82,'ig-p-anno',''); tA.style.fontSize=fsA+'px';
  /* il nastro delle fasi: a 12 punti (sul telefono era 10,5 e scendeva fino a 8); se una fase non ci sta su una riga va su due, il nastro si alza */
  var yN0=cb[1]+fsA*.82+14, fsF=12, prova=tx(gK,0,0,'ig-cr-fase-t',''), perR=(cb[2]-9)/4<70?2:4, cwN=(cb[2]-3*(perR-1))/perR, due=false; prova.style.fontSize=fsF+'px';      // una colonna stretta (telefono coricato): le fasi su due file
  FASCE.forEach(function(f){ prova.textContent=f[2]; if(largo(prova)>cwN-10) due=true; }); prova.remove();
  var hN=due?32:(oriz?30:26), gN=el('g',{'class':'ig-cr-fasce'},gK), chip=FASCE.map(function(f,j){ var g=el('g',{'class':'ig-cr-fase '+f[3]},gN), x=cb[0]+(j%perR)*(cwN+3), yN=yN0+Math.floor(j/perR)*(hN+3);
    el('rect',{x:r1(x),y:r1(yN),width:r1(cwN),height:hN,rx:Math.min(hN/2,13),'class':'ig-cr-fase-r'},g); var t=tx(g,x+cwN/2,yN+hN*.5+fsF*.35,'ig-cr-fase-t','','middle'); t.style.fontSize=fsF+'px';
    var n=adatta(t,f[2],cwN-8,{righe:2,lh:fsF*1.08}); if(n>1){ t.setAttribute('y',r1(yN+hN*.5+fsF*.35-fsF*.54)); }
    return g; }), yN=yN0+(4/perR-1)*(hN+3);
  var yL=yN+hN+8, X=function(a){ return cb[0]+(a-303)/(852-303)*cb[2]; }, gL=el('g',{'class':'ig-cr-linea'},gK);
  el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(yL),y2:r1(yL),'class':'ig-cr-asse'},gL); diradaAsse([303,380,593,756,852].map(function(a,j){ return tx(gL,X(a),yL+16,'ig-cr-anno-p',String(a),j?j===4?'end':'middle':'start'); }));      // sotto il punto del cursore, non a contatto
  var curL=el('circle',{cx:r1(cb[0]),cy:r1(yL),r:4.5,'class':'ig-p-cur-p'},gL);
  /* il contatore: una croce per ogni chiesa nella pianta, un frontone per ogni tempio aperto (nessuna cifra) */
  /* i segni del contatore cominciano dopo la scritta più lunga, misurata (26 novembre 2026: con le scritte larghe dell'iPhone «TEMPLI APERTI» finiva sui frontoni) */
  var yC=yL+(oriz?34:28), gCo=el('g',{'class':'ig-cr-conta'},gK), passo=oriz?9:8, cc=[], tt=[];
  var tCh=tx(gCo,cb[0],yC+4,'ig-cr-conta-t','chiese'), tTe=tx(gCo,cb[0],0,'ig-cr-conta-t','templi aperti'), x0c=Math.max(100,Math.ceil(Math.max(largo(tCh),largo(tTe)))+14), perRiga=Math.floor((cb[2]-x0c)/passo);
  chiese.forEach(function(c,j){ var x=cb[0]+x0c+(j%perRiga)*passo, y=yC+Math.floor(j/perRiga)*11; cc.push(el('path',{d:'M'+r1(x)+' '+r1(y-4)+' V'+r1(y+4)+' M'+r1(x-2.6)+' '+r1(y-1.2)+' H'+r1(x+2.6),'class':'ig-cr-conta-c'},gCo)); });
  var righeC=Math.ceil(chiese.length/perRiga), yT=yC+righeC*11+8; tTe.setAttribute('y',r1(yT+4)); TEMPLI.forEach(function(t,j){ var x=cb[0]+x0c+j*(passo+5); var g=el('g',{transform:'translate('+r1(x)+','+r1(yT)+')'},gCo); el('path',{d:'M-4 -1 L0 -4.5 L4 -1 Z M-3.6 3.5 H3.6 V4.6 H-3.6 Z M-2.6 -1 V3.5 M0 -1 V3.5 M2.6 -1 V3.5','class':'ig-cr-conta-t2'},g); tt.push(g); });
  var yQ=yT+(oriz?22:18), hQ=cb[1]+cb[3]-yQ, gQ=el('g',{'class':'ig-cr-voce'},gK);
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
  function scriviVoci(j){ gQ.textContent=''; var y=yQ, w=cb[2], fin=j>=fasi.length;
    if(fin){ /* il finale: la Roma del 303 in piccolo, accanto alla grande dell'852 */
      var mh=Math.min(hQ-30,(w*.62)*eh/ew), mw=mh*ew/eh; if(mh<60) return; var mb=[cb[0],y+16,mw,mh], kk=mw/ew, Bm=function(p){ return [mb[0]+(clamp(p[0],EXT[0],EXT[2])-EXT[0])*kk, mb[1]+(clamp(p[1],EXT[1],EXT[3])-EXT[1])*kk]; };
      var g=el('g',{'class':'ig-cr-mini'},gQ), cpm=el('clipPath',{id:'ig-cr-cm'},defs); el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mw),height:r1(mh),rx:8},cpm); var gi=el('g',{'clip-path':'url(#ig-cr-cm)'},g);
      el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mw),height:r1(mh),'class':'ig-aq-fondo'},gi); el('polyline',{points:TP.fiume.map(Bm).map(xy).join(' '),'class':'ig-aq-tevere'},gi); el('path',{d:'M'+TP.mura.map(Bm).map(xy).join('L')+'Z','class':'ig-aq-mura'},gi);
      TEMPLI.forEach(function(t){ if(!t.dal) segnoTempio(gi,Bm(t.p),Math.max(7,sT*mw/pb[2]*1.4)).setAttribute('class','ig-cr-tempio vis'); });
      el('rect',{x:r1(mb[0]),y:r1(mb[1]),width:r1(mw),height:r1(mh),rx:8,'class':'ig-m-cornice'},g);
      tx(g,mb[0],y+10,'ig-cr-mini-t','303: i templi, nessuna basilica','start'); var t2=tx(g,mb[0]+mw+14,mb[1]+mh/2,'ig-cr-mini-t',oriz?'← 852: la pianta grande':'852: la pianta sopra','start'); if(largo(t2)>w-mw-16){ t2.textContent=oriz?'← 852':'852 ↑'; } return; }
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
  var QN={pietro:[9,11],laterano:[3,4],paolo:[3],lorenzo:[3],agnese:[3],maggiore:[7],giove:[0,1,6],pantheon:[8],curia:[9],venere:[9],sole:[6],leonine:[12,13]}, piazzati=false;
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
    var aperti=0; TEMPLI.forEach(function(tt,j){ var aperto=a<392&&a>=(tt.dal||0), chiesa=tt.chiesa&&a>=tt.chiesa; cls(tt.g,'vis',a>=(tt.dal||0)&&!chiesa); cls(tt.g,'chiuso',!aperto); if(aperto) aperti++; cls(tTT(j),'on',aperto); });
    cls(curia,'vis',a<630);
    var n=0; chiese.forEach(function(c){ var v=a>=c.a&&a<c.f; if(v) n++; if(c.v!==v){ c.v=v; cls(c.g,'vis',v); if(v&&t>700&&!POCO){ c.g.classList.remove('nasce'); void c.g.getBoundingClientRect(); c.g.classList.add('nasce'); } } });
    cc.forEach(function(p,j){ cls(p,'on',j<n); });
    aloni.forEach(function(c){ var tA0=tm.arrivi[ANNI.indexOf(c[2])], f=fase(t,tA0-200,tA0+2600); cls(c.alone,'vis',f>0&&f<1); });
    var ii=Math.max(0,i2);
    function mostra(k2,s){ cls(N[k2],'vis',!!s); }
    mostra('pietro',i2===9||i2===11); mostra('laterano',a>=318&&(i2===3||i2===4)); mostra('paolo',i2===3); mostra('lorenzo',i2===3); mostra('agnese',i2===3); mostra('maggiore',i2===7);
    mostra('giove',i2>=0&&i2<=1||i2===6); mostra('pantheon',i2===8); mostra('curia',i2===9); mostra('venere',i2===9); mostra('sole',i2===6); mostra('leonine',i2===12||fin);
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
  fonte:"Tappe del 251, 537, 542, 589 e 801 di questa pagina, con i relativi testi delle fonti (Cipriano, Cassiodoro, Procopio, Gregorio di Tours, Annali del regno dei Franchi) e il riquadro «Fra storia e leggenda» del 589; per la piena dell'844, il Liber Pontificalis, vita di Sergio II, 22; scheda del Colosseo; didascalie della città per il 536, il 589 e il 791. Il peso delle epidemie è discusso, e qui non si danno numeri di morti. Il simbolo della malattia è sempre lo stesso: indica il contagio, non uno specifico agente patogeno. Solo per il 542 la causa è accertata: un batterio, Yersinia pestis, riconosciuto nel DNA antico (Wagner e altri, 2014). Sono schematiche le rappresentazioni del 251 e del 542 (il simbolo della malattia) e quella del mezzogiorno del 536: il profilo di Roma (solo edifici in piedi allora: Pantheon, colonna di Traiano, Colosseo, case), le figure, la posizione del sole e il «prima», un mezzogiorno in condizioni normali; Cassiodoro scrive dell'Italia, non solo di Roma, e le fonti descrivono il sole, non una causa; i sette cortei del 590 partono dalle sette chiese che nomina Gregorio di Tours (Storie X 1); Gregorio fornisce solo i nomi; le posizioni seguono la pianta di Margaret M. Andrews (2024, figura 10.3; il suo studio sui cortei è del 2015): i Santi Protasio e Gervasio sono San Vitale, i Santi Marcellino e Pietro la chiesa di via Merulana, Santo Stefano è Santo Stefano Rotondo; Sant'Eufemia non esiste più: stava nel vicus Patricius, accanto a Santa Pudenziana (Hülsen), e qui è una zona in corsivo, senza un punto; la meta, che Gregorio chiama solo «la basilica di Maria», è Santa Maria Maggiore secondo Andrews; per quali vie passassero i cortei non si sa: Andrews ne propone di ipotetici, qui le linee uniscono solo partenza e meta; nessuna fonte indica dove e per quali vie si diffuse la malattia in città: per questo la diffusione non è rappresentata; l'avanzare della piena da monte è una rappresentazione indicativa, come nella città in 3D; l'estensione delle piene è quella indicativa del modello della città (le zone più basse e vicine al fiume, non una ricostruzione idraulica) ed è la stessa per tutte le piene; le posizioni dei segni sono indicative; la curva chiara è la stima degli abitanti di Roma di questa pagina, con la sua fascia di incertezza, e non indica le cause del calo." };
function disegnaCielo(svg,S,W,H){
  var TP=window.RM_TOPO, C=(D.CURVE||{}).popolazione; if(!TP||!TP.mura||!TP.fiume||!C) return;
  var oriz=W/H>=1.15, piccolo=oriz&&W<700, pad=oriz?14:8, defs=el('defs',null,svg), fasi=CIELO.fasi, i, RMx=window.RM;
  /* le misure: il riquadro grande (pianta o disegno) a sinistra, sul telefono in alto; accanto l'anno, la voce e i quattro fili */
  var pb, cb, lb;
  if(oriz){ var pw=Math.min(H-2*pad,W*(piccolo?.4:.46)); pb=[pad,pad,pw,H-2*pad]; var xr=pad+pw+(piccolo?12:24), wr=W-xr-pad, hc=piccolo?H*.34:H*.36; cb=[xr,pad,wr,hc]; lb=[xr,pad+hc,wr,H-2*pad-hc]; }
  else { var ph=Math.min(H*.43,W*.62); pb=[pad,pad,W-2*pad,ph]; cb=[pad,pad+ph+8,W-2*pad,H*.19]; lb=[pad,cb[1]+cb[3],W-2*pad,H-(cb[1]+cb[3])-4]; }
  var EXT=[-300,-250,320,400], pieno=oriz&&!piccolo&&H>=420; if(pieno){ pb=[0,0,W*.49,H]; cb[0]=lb[0]=pb[2]+22; cb[2]=lb[2]=W-pb[2]-22-pad; var zM=(585/2)*H/pb[2]; EXT=[-285,12-zM,300,12+zM]; }      // 23 dicembre 2026: la città a tutto campo sulla sinistra
  var ew=EXT[2]-EXT[0], eh=EXT[3]-EXT[1], k=Math.min(pb[2]/ew,pb[3]/eh), ox=pb[0]+(pb[2]-ew*k)/2, oy=pb[1]+(pb[3]-eh*k)/2;
  var B=function(p){ return [ox+(p[0]-EXT[0])*k, oy+(p[1]-EXT[1])*k]; }, LL=function(lat,lon){ return B([(lon-12.4853)*8287,-(lat-41.8925)*11113.2]); };
  /* ---------- il riquadro grande ---------- */
  var tav=el('g',{'class':'ig-ci-tavola'},svg), cp=el('clipPath',{id:'ig-ci-clip'},defs); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:pieno?0:14},cp);
  var dentro=el('g',{'clip-path':'url(#ig-ci-clip)'},tav), fondo0=el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),'class':'ig-aq-fondo'},dentro), carta=el('g',{'class':'ig-ci-pianta'},dentro);      // fondo0: sotto la carta ingrandita dei cortei
  if(!pieno) ombraColli(carta,TP,EXT,[ox,oy,ew*k,eh*k]); romaAlto(carta,B,550,'carta');      // il fondo è fondo0, fuori dalla carta: ingrandito usciva dal riquadro
  /* l'acqua delle piene: le celle basse del modello (RM.h e RM.distFiume, come in js/eventi.js), in fasce lungo il fiume perché il fronte scenda da monte; contorno morbido con un filtro */
  var fl=el('filter',{id:'ig-ci-morbido',x:'-5%',y:'-5%',width:'110%',height:'110%'},defs); el('feGaussianBlur',{stdDeviation:r1(Math.max(2,4.5*k*3)),result:'b'},fl); el('feColorMatrix',{'in':'b',type:'matrix',values:'0 0 0 0 0.31  0 0 0 0 0.55  0 0 0 0 0.69  0 0 0 22 -9'},fl);
  var acqua=el('g',{'class':'ig-ci-acqua',filter:'url(#ig-ci-morbido)'},carta), NB=24, fasce=[], acquaFatta=false;
  for(i=0;i<NB;i++) fasce.push(el('g',{'class':'ig-ci-fascia'},acqua));
  var FL=TP.fiume, arcoF=[0]; for(i=1;i<FL.length;i++) arcoF.push(arcoF[i-1]+Math.hypot(FL[i][0]-FL[i-1][0],FL[i][1]-FL[i-1][1]));
  function lungo(x,z){ var m=1e12, s=0; for(var j=0;j<FL.length;j+=1){ var d=(FL[j][0]-x)*(FL[j][0]-x)+(FL[j][1]-z)*(FL[j][1]-z); if(d<m){ m=d; s=arcoF[j]; } } return s/arcoF[arcoF.length-1]; }
  var l0=lungo(EXT[0],EXT[1]-200), l1=lungo(EXT[2],EXT[3]+200);
  function faiAcqua(){ RMx=window.RM; if(acquaFatta||!(RMx&&RMx.h&&RMx.distFiume)) return; acquaFatta=true; var passo=6, r=r1(passo*k*.95), dd=fasce.map(function(){ return ''; });
    try{ for(var z=EXT[1];z<EXT[3];z+=passo) for(var x=EXT[0];x<EXT[2];x+=passo){ var xc=x+passo/2, zc=z+passo/2, y=RMx.h(xc,zc), sg=y+Math.max(0,RMx.distFiume(xc,zc)-90)*.012; if(sg<2.85){ var q=B([xc,zc]), f=clamp((lungo(xc,zc)-l0)/((l1-l0)||1),0,.999); dd[Math.floor(f*NB)]+='M'+r1(q[0]-r)+' '+r1(q[1])+'a'+r+' '+r+' 0 1 0 '+r1(2*r)+' 0a'+r+' '+r+' 0 1 0 '+r1(-2*r)+' 0'; } }
      dd.forEach(function(d,j){ if(d) el('path',{d:d},fasce[j]); }); }catch(err){} }
  faiAcqua();
  el('polyline',{points:TP.fiume.map(B).map(xy).join(' '),'class':'ig-aq-tevere-a'},carta); el('polyline',{points:TP.fiume.map(B).map(xy).join(' '),'class':'ig-aq-tevere'},carta);
  el('path',{d:'M'+TP.mura.map(B).map(xy).join('L')+'Z','class':'ig-aq-mura ig-ci-mura'},carta);
  /* i luoghi che la pagina nomina */
  var sS=clamp(k*28,11,17);
  function segno(p,tipo){ var g=el('g',{'class':'ig-ci-s '+tipo,transform:'translate('+xy(p)+')'},carta); el('circle',{r:r1(sS*.8),'class':'ig-ci-s-fondo'},g); glifo(g,tipo,sS*.6); return g; }
  function nome(p,s,dx,dy,an){ var g=el('g',{'class':'ig-v-luogo ig-ci-luogo',transform:'translate('+xy(p)+')'},carta), t=tx(g,dx,dy,'ig-v-nome ig-ci-nome',s,an||'start'), b;
    try{ b=t.getBBox(); }catch(e){ b=null; } if(b){ if(p[0]+b.x+b.width>pb[0]+pb[2]-5){ t.setAttribute('x',r1(-Math.abs(dx))); t.setAttribute('text-anchor','end'); } else if(p[0]+b.x<pb[0]+5){ t.setAttribute('x',r1(Math.abs(dx))); t.setAttribute('text-anchor','start'); } }
    return g; }
  var PF=TP.porte['Porta del Popolo'], pMM=B([109,-57]), corto=pb[2]<330;
  var L={colosseo:segno(B([57,26]),'terra'),paolo:segno(B([-70.1,375.7]),'terra'),flaminia:PF?segno(B(PF),'fiume'):null,sisto:segno(LL(41.8924,12.4705),'fiume'),adriano:segno(B([-156.97,-118]),'leggenda'),meta:segno(pMM,'malattia')};
  var N={colosseo:nome(B([57,26]),'Colosseo',sS,4,'start'),paolo:nome(B([-70.1,375.7]),corto?'San Paolo':'San Paolo fuori le mura',sS,4,'start'),flaminia:PF?nome(B(PF),'porta Flaminia',sS,4,'start'):null,
    sisto:nome(LL(41.8924,12.4705),corto?'ponte Sisto':'mura presso ponte Sisto',-sS,4,'end'),adriano:nome(B([-156.97,-118]),'mausoleo di Adriano',-sS,-sS*.6,'end'),
    basse:nome(B([-60,-30]),'le zone basse',0,0,'middle'),lata:nome(B([-40,-83]),'via Lata',8,-6,'start')};
  /* i sette cortei del 590 dalle sette chiese che nomina Gregorio di Tours, Storie X 1, verso «la basilica di Maria», tutte al loro posto (8 dicembre 2026, fascicolo
     infografiche-disegni.md, «Cortei del 590: le chiese»): le identificazioni sono quelle della pianta di M. M. Andrews (2024, fig. 10.3); Sant'Eufemia, scomparsa, è una zona
     senza punto nel vicus Patricius accanto a Santa Pudenziana (Hülsen). I fili uniscono partenza e meta: i percorsi non sono noti (Andrews li disegna come ipotesi) */
  var CORTEI=[['Santi Cosma e Damiano','Cosma e Damiano',B([16.5,4])],      // M in js/monumenti.js
    ['Santi Protasio e Gervasio','Protasio e Gervasio',LL(41.8997,12.4907)],      // San Vitale (Andrews, fig. 10.3); posto da CHIESE in js/dati.js
    ['Santi Marcellino e Pietro','Marcellino e Pietro',LL(41.889047,12.503128)],      // su via Merulana (Andrews, fig. 10.3); posto da it.wikipedia, «Chiesa dei Santi Marcellino e Pietro al Laterano»
    ['Santi Giovanni e Paolo','Giovanni e Paolo',LL(41.88655,12.49209)],      // CHIESE
    ['Santo Stefano','Santo Stefano',B([94.5,88])],      // Santo Stefano Rotondo (Andrews, fig. 10.3); M in js/monumenti.js, id stefano
    ["Sant'Eufemia","Sant'Eufemia",LL(41.8985,12.4955),1],      // una zona: «in vico Patricio», «iuxta titulum Pudentis» (Hülsen, S. Euphemiae); centro su Santa Pudenziana (CHIESE)
    ['San Clemente','San Clemente',LL(41.8893,12.4976)]];      // CHIESE
  /* nel quadro dei cortei la pianta si avvicina alle chiese, che stanno in meno di due chilometri (sul telefono erano tutte in pochi millimetri): la carta si ingrandisce
     (style.transform in S.passo), i cortei, la meta e i nomi stanno sopra, in gC, non ingranditi */
  var lim=[pb[0]+4,pb[1]+4,pb[0]+pb[2]-4,pb[1]+pb[3]-(pb[2]<500?50:36)], bq=[pMM].concat(CORTEI.map(function(c){ return c[2]; })), qx=bq.map(function(p){ return p[0]; }), qy=bq.map(function(p){ return p[1]; });
  var qx0=Math.min.apply(null,qx), qx1=Math.max.apply(null,qx), qy0=Math.min.apply(null,qy), qy1=Math.max.apply(null,qy), mL=clamp(pb[2]*.22,40,150);
  var stretta=pb[2]<260, Zc=Math.round(clamp(Math.min((stretta?pb[2]*.3:pb[2]-2*mL)/(qx1-qx0),(lim[3]-lim[1]-56)/(qy1-qy0),200/(qy1-qy0)),1,2.6)*100)/100, qcx=(qx0+qx1)/2, qcy=(qy0+qy1)/2;      // al più 200 punti d'altezza: a 1280 resta in vista il Tevere
  var ventaglio=stretta&&pb[2]>=172&&pb[3]>=302;
  if(ventaglio) Zc=Math.min(2.6,Math.round(100*(pb[3]-232)/(qy1-qy0))/100);
  var tcx=stretta&&!ventaglio?lim[2]-8-(qx1-qcx)*Zc:pb[0]+pb[2]/2-(ventaglio?24:0), tcy=ventaglio?pb[1]+pb[3]*.39:(lim[1]+lim[3])/2+6;      // stretta (telefono coricato): le chiese a destra, i nomi in colonna a sinistra
  function Z7(p){ return [tcx+(p[0]-qcx)*Zc,tcy+(p[1]-qcy)*Zc]; }
  var zoomC='translate('+r1(tcx-qcx*Zc)+'px,'+r1(tcy-qcy*Zc)+'px) scale('+Zc+')', gC=el('g',null,dentro), pZ=Z7(pMM);
  gC.appendChild(L.meta); L.meta.setAttribute('transform','translate('+xy(pZ)+')');      // il segno della meta, non ingrandito
  /* i nomi: ognuno nel primo posto libero attorno al suo punto (destra, sinistra, sopra, sotto, poi in diagonale e più lontano, con un filo); non toccano punti, zona, meta e
     altri nomi, e restano nella pianta sopra la riga della didascalia */
  var rz=Math.max(7,k*Zc*16), occ=[[pZ[0]-sS*.8,pZ[1]-sS*.8,pZ[0]+sS*.8,pZ[1]+sS*.8],[pb[0]+pb[2]-74,pb[1],pb[0]+pb[2],pb[1]+24]];
  function urta(r){ return (r[0]<lim[0]||r[1]<lim[1]||r[2]>lim[2]||r[3]>lim[3]?100:0)+occ.reduce(function(s,q){ return s+(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]?q[4]||10:0); },0); }      // 0: posto libero; un filo pesa meno di un punto o di un nome
  function posa(t,p,r,g){ var vx=p[0]-pZ[0], vy=p[1]-pZ[1], vl=Math.hypot(vx,vy), m=null, D=[[1,0],[-1,0],[0,-1],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]];
    if(vl>1) D.sort(function(a,b){ return (b[0]*vx+b[1]*vy)/Math.hypot(b[0],b[1])-(a[0]*vx+a[1]*vy)/Math.hypot(a[0],a[1]); });      // prima i posti dalla parte opposta alla meta: lì non passano i fili
    for(var d=0;d<3&&!(m&&m.v===m.d*3);d++) for(var j=0;j<8;j++){ var u=D[j], s=r+3+d*9, x=p[0]+u[0]*s, y=p[1]+u[1]*s, b, v;
      t.setAttribute('x',r1(x+u[0]*2)); t.setAttribute('y',r1(y+(u[1]>0?10:u[1]<0?-2:4))); t.setAttribute('text-anchor',u[0]>0?'start':u[0]<0?'end':'middle');
      try{ b=t.getBBox(); }catch(e){ return; } var lw=Math.max(b.width,largo(t)), lx=u[0]>0?b.x:u[0]<0?b.x+b.width-lw:b.x+(b.width-lw)/2; b=[lx-2,b.y-1,lx+lw+2,b.y+b.height+1]; v=urta(b)+d*3;      // la larghezza di largo(): getBBox non conta la spaziatura, che sull'iPhone allarga le scritte
      if(!m||v<m.v) m={v:v,x:t.getAttribute('x'),y:t.getAttribute('y'),a:t.getAttribute('text-anchor'),b:b,d:d,l:[p[0]+u[0]*r,p[1]+u[1]*r,x,y]}; if(v===d*3) break; }
    t.setAttribute('x',m.x); t.setAttribute('y',m.y); t.setAttribute('text-anchor',m.a); m.b.push(30); occ.push(m.b);      // il posto libero, o quello che tocca meno; un nome pesa più di un punto
    if(m.d) el('line',{x1:r1(m.l[0]),y1:r1(m.l[1]),x2:r1(m.l[2]),y2:r1(m.l[3]),'class':'ig-ci-guida'},g); }
  var cortei=CORTEI.map(function(c){ var p0=Z7(c[2]), z=!!c[3], g=el('g',{'class':'ig-ci-corteo'},gC), dx=p0[0]-pZ[0], dy=p0[1]-pZ[1], ln=Math.hypot(dx,dy)||1;
    if(z) el('circle',{cx:r1(p0[0]),cy:r1(p0[1]),r:r1(rz),'class':'ig-ci-zona'},g);
    var kx=(p0[0]+pZ[0])/2-dy/ln*Math.min(14,ln*.3), ky=(p0[1]+pZ[1])/2+dx/ln*Math.min(14,ln*.3), pth=el('path',{d:'M'+xy(p0)+' Q'+r1(kx)+' '+r1(ky)+' '+xy(pZ)},g); scopri(pth);
    for(var s=.1;s<.9;s+=.08){ var fx=(1-s)*(1-s)*p0[0]+2*(1-s)*s*kx+s*s*pZ[0], fy=(1-s)*(1-s)*p0[1]+2*(1-s)*s*ky+s*s*pZ[1]; occ.push([fx-1.5,fy-1.5,fx+1.5,fy+1.5,5]); }      // il filo, per i nomi: ostacolo leggero
    if(!z) el('circle',{cx:r1(p0[0]),cy:r1(p0[1]),r:3.5,'class':'ig-ci-corteo-p'},g);
    var r=z?rz:3.5; occ.push([p0[0]-r,p0[1]-r,p0[0]+r,p0[1]+r]);
    return {g:g,p:pth,t:tx(g,0,0,'ig-v-nome ig-ci-nome ig-ci-chiesa'+(z?' ind':''),pb[2]<520||!oriz?c[1]:c[0]),q:p0,r:r}; });
  N.meta=el('g',{'class':'ig-ci-corteo'},gC); var tMeta=tx(N.meta,0,0,'ig-v-nome ig-ci-nome',corto?'Santa Maria':'basilica di Santa Maria'), piazzati=false;      // fuori da liberaLuoghi, che la spostava sotto i nomi delle chiese
  function inColonna(){ var V=[{t:tMeta,q:pZ,r:sS*.8,g:N.meta}].concat(cortei).sort(function(a,b){ return a.q[1]-b.q[1]; }), x0=Math.min.apply(null,V.map(function(c){ return c.q[0]-c.r; }))-10, Y=[], y=-1e9;
    V.forEach(function(c){ y=Math.max(c.q[1]+4,y+15); Y.push(y); }); var su=Math.max(0,Math.min(y-lim[3]+2,Y[0]-14-lim[1]));      // i nomi alla quota del loro punto, a 15 punti l'uno dall'altro; se escono sotto, tutti più su
    V.forEach(function(c,i){ c.t.setAttribute('x',r1(x0)); c.t.setAttribute('y',r1(Y[i]-su)); c.t.setAttribute('text-anchor','end'); el('line',{x1:r1(x0+3),y1:r1(Y[i]-su-4),x2:r1(c.q[0]-c.r),y2:r1(c.q[1]),'class':'ig-ci-guida'},c.g); }); }
  /* Gli estremi restano quelli delle sette chiese. Si dispongono solo
     i nomi. I richiami sono sottili e distinti dai percorsi. */
  function richiami(){
    var meta={t:tMeta,q:pZ,r:sS*.8,g:N.meta}, sx=lim[0]+4, dx=lim[2]-4;
    function nome(c,x,y,ancora){
      var l=largo(c.t), x0=clamp(x-(ancora==='end'?l:ancora==='middle'?l/2:0),sx,dx-l);
      var x1=clamp(c.q[0],x0-2,x0+l+2), y1=y-4;
      if(c.q[1]<y-11) y1=y-12; else if(c.q[1]>y+3) y1=y+3;
      c.t.setAttribute('x',r1(x0)); c.t.setAttribute('y',r1(y)); c.t.setAttribute('text-anchor','start');
      if(ventaglio&&c===cortei[6]){ x1=x0-3; y1=y-4; }
      var vx=x1-c.q[0], vy=y1-c.q[1], d=Math.hypot(vx,vy);
      if(d>c.r+4) el('line',{x1:r1(c.q[0]+vx*c.r/d),y1:r1(c.q[1]+vy*c.r/d),x2:r1(x1),y2:r1(y1),'class':'ig-ci-guida'},c.g);
    }
    var c=cortei;
    if(ventaglio){
      var a=pb[1], f=pb[1]+pb[3]-81;
      nome(c[1],sx,a+29);
      nome(c[5],dx-10,a+44,'end');
      nome(meta,dx,a+69,'end');
      nome(c[0],sx,a+65);
      nome(c[2],dx,f-75,'end');
      nome(c[6],dx,f-47,'end');
      nome(c[3],sx,f-24);
      nome(c[4],dx-3,f,'end');
    }else{
      nome(c[1],c[1].q[0]-10,c[1].q[1]+4,'end');
      nome(c[5],c[5].q[0]-20,c[1].q[1]-16,'middle');
      nome(meta,pZ[0]+sS*.8+6,pZ[1]+4);
      nome(c[0],c[0].q[0]-10,c[0].q[1]+4,'end');
      nome(c[2],c[2].q[0]+12,c[2].q[1]-12);
      nome(c[6],c[6].q[0]+17,c[6].q[1]+18);
      nome(c[3],c[3].q[0]-10,c[3].q[1]+6,'end');
      nome(c[4],c[4].q[0],c[4].q[1]+18,'middle');
    }
  }
  function piazzaCortei(){ piazzati=true;
    if(ventaglio||pb[2]>=320&&pb[3]>=178&&pb[2]<520){ richiami(); return; }
    if(stretta){ inColonna(); return; } posa(tMeta,pZ,sS*.8,N.meta); cortei.slice().sort(function(a,b){ return Math.hypot(a.q[0]-pZ[0],a.q[1]-pZ[1])-Math.hypot(b.q[0]-pZ[0],b.q[1]-pZ[1]); }).forEach(function(c){ posa(c.t,c.q,c.r,c.g); }); }      // al primo passo, con le scritte della misura vera (dopo alzaCorpi e i caratteri caricati): prima la meta, poi dalla più vicina
  /* il segno della malattia sulla città (590): non una carta del contagio, un segno solo */
  var cM=B([60,-40]), malG=el('g',{'class':'ig-ci-mal',transform:'translate('+xy(cM)+')'},carta); el('circle',{r:r1(sS*2.2),'class':'ig-ci-mal-a'},malG); glifo(malG,'malattia',sS*1.3);
  /* la riga sotto la pianta: che cosa si vede */
  var dida=el('g',{'class':'ig-ci-dida'},dentro), didaR=el('rect',{x:r1(pb[0]+8),y:r1(pb[1]+8),height:22,rx:11,'class':'ig-p-dida-fondo'},dida), didaT=tx(dida,pb[0]+18,pb[1]+23,'ig-p-dida-t','');      // in alto: in basso ci sono San Paolo e le piene
  function scriviDida(s){ if(didaT._s===s) return; didaT._s=s; didaT.style.fontSize=''; var n=s?adatta(didaT,s,pb[2]-36,{righe:2,min:11,lh:15}):0, w=0; if(!s) didaT.textContent='';
    [].forEach.call(didaT.childNodes,function(c){ w=Math.max(w,largo(c)); }); fissa(didaR,'width',r1(w+20)); fissa(didaR,'height',r1(22+Math.max(0,n-1)*15)); if(dida._su===false){ var su0=Math.max(0,n-1)*15; fissa(didaR,'y',r1(pb[1]+pb[3]-30-su0)); fissa(didaT,'y',r1(pb[1]+pb[3]-15-su0)); } cls(dida,'vis',!!s); }      /* troppo lunga: va su due righe, il fondo si alza (prima il corpo scendeva fino a 8,5 o la frase si tagliava ai due punti; 25 novembre 2026) */
  var schT=tx(dentro,pb[0]+pb[2]-10,pb[1]+16,'ig-m-schema ig-f','schema','end');
  /* ---------- i disegni dei quadri senza un luogo a Roma (schemi, dalle parole già in pagina) ---------- */
  var gD=el('g',{'class':'ig-ci-disegni'},dentro), DIS={};
  function pannello(cl){ var g=el('g',{'class':'ig-ci-dis '+cl},gD); el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),'class':'ig-ci-dis-fondo '+cl},g); return g; }
  /* il blocco si misura (24 novembre 2026, l'utente sull'iPhone: «occhio al quasi overflow»): il segno piccolo in cima, non dietro le parole; righe a capo al 92% della larghezza
     (sull'iPhone le scritte risultano più larghe che in Edge); margine vero sopra e sotto la fonte; se non ci sta, il carattere scende. Le righe si contano sul dispositivo */
  function parole(g,q,chi){ var mx=clamp(pb[2]*.07,16,28), my=clamp(pb[3]*.08,16,30), w=(pb[2]-2*mx)*.92, x=pb[0]+mx, fs=clamp(pb[2]/16,15,30), b=null;
    for(;;){ if(b) b.remove(); b=el('g',null,g);
      var sg=Math.round(clamp(fs*.8,12,20)), lh=fs*1.22, cg=el('g',{'class':'ig-ci-dis-segno'},b); glifo(cg,'malattia',sg*.7);
      var t=el('text',{x:r1(x),y:0,'class':'ig-ci-dis-q'},b); t.style.fontSize=fs+'px'; var n=avvolgi(t,q,w,lh);
      var c=el('text',{x:r1(x),y:0,'class':'ig-ci-dis-chi'},b), nc=avvolgi(c,chi,w,15);
      var yT=sg*1.5+10+fs*.82, yC=yT+(n-1)*lh+fs*.3+16, alto=yC+(nc-1)*15+5;      // dal segno in cima alle discendenti dell'ultima riga della fonte
      if(alto<=pb[3]-2*my||fs<=12){ var y0=pb[1]+Math.max(my,(pb[3]-alto)/2); cg.setAttribute('transform','translate('+r1(x+sg*.7)+','+r1(y0+sg*.75)+')'); t.setAttribute('y',r1(y0+yT)); c.setAttribute('y',r1(y0+yC)); return; }
      fs-=1; } }
  /* 251 e 542: le parole della fonte, in grande, col segno della malattia sopra */
  [[0,"«Che ora il ventre, sciolto in un flusso, svuoti le forze del corpo […]: tutto questo giova a dare prova della fede.»","Cipriano, La mortalità, 14 · Cartagine, verso il 252 · il simbolo rappresenta il contagio, non quale malattia fosse"],
   [4,"«In quel tempo non era facile vedere qualcuno per le strade di Bisanzio: chi aveva la fortuna di essere sano stava in casa, a curare i malati o a piangere i morti.»","Procopio, Guerre II, 23 · Costantinopoli, 542 · la causa: un batterio, Yersinia pestis, riconosciuto nel DNA antico"]].forEach(function(q){
    var g=pannello('malattia'); parole(g,q[1],q[2]); DIS[q[0]]=g; });
  /* 536: lo stesso mezzogiorno su Roma, prima limpido e poi velato (scena536, più sotto); le parole delle fonti compaiono quando il velo è sceso, in un biglietto
     in alto a sinistra che si misura e non scende mai sugli edifici (24 novembre 2026, l'utente: «migliora anche la parte con il cielo oscurato») */
  var Q536=null;
  (function(){ var g=pannello('cielo'), sc=scena536(g,defs,pb,'m',true), x0=pb[0], y0=pb[1], w=pb[2], hh=pb[3], bx=x0+10, by=y0+10, wMax=sc.alto?w-20:Math.min(w*.56,sc.sole[0]-sc.sole[2]*2.6-bx-8);      // nei riquadri alti il biglietto prende tutta la larghezza e il sole sta più in basso
    function limite(xa,xb){ var m=y0+hh; sc.alti.forEach(function(a){ if(a[0]<xb+4&&a[1]>xa-4) m=Math.min(m,a[2]); }); return m-10; }
    function biglietto(testo,chi,corsivo){ var gg=el('g',{'class':'ig-c5-bg'},g), fs=clamp(w/22,13,20), pd=clamp(w/40,7,12), lim=limite(bx,bx+wMax);
      for(;;){ gg.textContent=''; var f=el('rect',{x:r1(bx),y:r1(by),rx:10,'class':'ig-c5-bg-f'},gg), bar=el('rect',{x:r1(bx+pd),y:r1(by+pd),width:2.5,rx:1.2,'class':'ig-c5-bar'},gg);
        var x1=bx+pd+9, wt=(wMax-pd*2-9)*.92, lh=fs*1.2, y1=by+pd+fs*.82, t=el('text',{x:r1(x1),y:r1(y1),'class':corsivo?'ig-c5-q':'ig-c5-n'},gg); t.style.fontSize=fs+'px';
        var n=avvolgi(t,testo,wt,lh), yc=y1+(n-1)*lh+fs*.28+15, c=chi?el('text',{x:r1(x1),y:r1(yc),'class':'ig-c5-chi'},gg):null, nc=c?avvolgi(c,chi,wt,13):0;
        var alto=(c?yc+(nc-1)*13+3:y1+(n-1)*lh+fs*.28)+pd-by, lw=0; [].forEach.call(gg.querySelectorAll('tspan'),function(s){ lw=Math.max(lw,largo(s)); });
        if(by+alto<=lim||fs<=12){ f.setAttribute('width',r1(Math.min(wMax,lw*1.08+pd*2+9))); f.setAttribute('height',r1(alto)); bar.setAttribute('height',r1(alto-pd*2)); return gg; }      // largo quanto le righe, con il margine dell'iPhone
        fs-=1; } }
    /* «schema» nell'angolo in basso dove non c'è nessuna figura (a destra se si può); se non c'è un angolo libero, in alto a destra */
    var lib=function(xa,xb){ return !sc.gente.some(function(fx){ return fx>xa-9*sc.u&&fx<xb+9*sc.u; }); }, sT;
    if(lib(x0+w-62,x0+w)) sT=tx(g,x0+w-10,y0+hh-8,'ig-c5-schema','schema','end'); else if(lib(x0,x0+62)) sT=tx(g,x0+10,y0+hh-8,'ig-c5-schema','schema'); else sT=tx(g,x0+w-10,y0+16,'ig-c5-schema','schema','end');
    Q536={sc:sc, b:[biglietto("Prima: un mezzogiorno normale, sole pieno e ombre nette",null,false),
      biglietto("Procopio paragona la luce del sole a quella della luna","Procopio, Guerre IV, 14",false),
      biglietto("«Tutti vediamo ancora il sole come azzurrognolo»","Cassiodoro, Variae XII, 25",true),
      biglietto("«Ci stupiamo che a mezzogiorno i corpi non facciano ombra»","Cassiodoro, Variae XII, 25",true)]};
    DIS[3]=g; })();
  /* la versione ferma: il «dopo», con un riquadro piccolo del «prima», e le parole delle fonti sotto */
  S.fermo=function(lato){ var d=h('div','ig-c5-fermo'), sv=el('svg',{viewBox:'0 0 330 200',role:'img','aria-label':'Roma a mezzogiorno nel 536, con il sole velato e senza ombre. Nel riquadro, un mezzogiorno in condizioni normali. Ricostruzione schematica.'},d), df=el('defs',null,sv);
    var c1=el('clipPath',{id:'ig-c5-fc'},df); el('rect',{width:330,height:200,rx:12},c1); var c2=el('clipPath',{id:'ig-c5-fi'},df); el('rect',{x:10,y:10,width:118,height:72,rx:7},c2);
    scena536(el('g',{'clip-path':'url(#ig-c5-fc)'},sv),df,[0,0,330,200],'f').metti(1,0,1); scena536(el('g',{'clip-path':'url(#ig-c5-fi)'},sv),df,[10,10,118,72],'fp').metti(0,0,0);
    el('rect',{x:10,y:10,width:118,height:72,rx:7,'class':'ig-c5-riq'},sv); tx(sv,12,98,'ig-c5-schema','prima · schema');
    h('p','ig-c5-did',"536: mezzogiorno con il sole velato, senza ombre. Nel riquadro, un mezzogiorno in condizioni normali. Il profilo di Roma, le figure e il sole sono rappresentati in modo schematico.",d);
    h('p','ig-c5-cit',"«Tutti vediamo ancora il sole come azzurrognolo; ci stupiamo che a mezzogiorno i corpi non facciano ombra.» Cassiodoro, Variae XII, 25",d);
    h('p','ig-c5-cit',"Procopio paragona la luce del sole a quella della luna (Guerre IV, 14).",d); return d; };
  el('rect',{x:r1(pb[0]),y:r1(pb[1]),width:r1(pb[2]),height:r1(pb[3]),rx:14,'class':'ig-m-cornice'},tav);
  /* ---------- l'anno, il filo, la voce ---------- */
  var FILO=['malattia','terra','terra','cielo','malattia','fiume','malattia','malattia','leggenda','fiume','fiume','terra','fiume','terra'], NOMEF={malattia:'la malattia',fiume:'il fiume',terra:'la terra',cielo:'il cielo',leggenda:'fra storia e leggenda'};
  var gK=el('g',{'class':'ig-ci-col'},svg), fsA=oriz?Math.min(piccolo?34:56,cb[2]/5.2):Math.min(30,W/12), tA=tx(gK,cb[0],cb[1]+fsA*.82,'ig-p-anno',''), tF=tx(gK,cb[0]+2,cb[1]+fsA*.82+20,'ig-p-stato','');
  tA.style.fontSize=fsA+'px'; var gQ=el('g',null,gK), yQ=cb[1]+fsA*.82+32;
  var VOCI={0:["Le interpretazioni degli storici","Per Kyle Harper fu una delle cause della crisi; per altri le testimonianze sono troppo scarse per dire quanto incise.",1],1:["scheda del Colosseo","Un terremoto lo danneggia, nel 442 secondo Paolo Diacono; seguono restauri."],
    3:["Cassiodoro, Variae XII, 25","«Abbiamo avuto un inverno senza tempeste, una primavera senza mitezza, un'estate senza calura.»"],4:["Le interpretazioni degli storici","Per Harper la peste uccise una parte consistente della popolazione; per Mordechai ed Eisenberg le fonti ne esagerano la gravità.",1],
    5:["Gregorio di Tours, Storie X, 1","«Il Tevere aveva coperto Roma con una piena tale che gli edifici antichi crollavano.»"],6:["Gregorio di Tours, Storie X, 1","«Seguì subito l'epidemia che chiamano inguinale.»"],
    8:["Fra storia e leggenda","L'angelo compare solo nella Legenda aurea, verso il 1260; il legame del luogo con san Michele è già nel X secolo, in Liutprando.",1],
    11:["Annali del regno dei Franchi, 801","«Il tetto della basilica del beato Paolo apostolo cadde in gran parte, con le sue travi.»"],12:["Liber Pontificalis, vita di Sergio II, 22","«Si stese per le piazze, devastò i campi, sradicando gli alberi.»"],      /* «Per plateas se extendit, agros desertavit, eradicans arbusta» (Duchesne II, p. 92) */
    13:["scheda del Colosseo","Il legame fra il terremoto e il crollo del lato sud «resta un'ipotesi».",1]};
  /* la voce sta dentro la colonna con un margine vero sopra la legenda dei fili; righe a capo al 93% (sull'iPhone le scritte sono più larghe) */
  function voce(q,chi){ var h0=cb[1]+cb[3]-yQ-10; if(h0<30) return null; var fs=oriz&&!piccolo?16:13.5, g=citazione(gQ,cb[0],yQ,cb[2]*.93,q,chi,fs); if(g._h>h0){ g.remove(); g=citazione(gQ,cb[0],yQ,cb[2]*.93,q,chi,fs-2); if(g._h>h0){ g.remove(); return null; } } g.classList.add('vis'); return g; }
  function scriviVoce(j){ gQ.textContent=''; var v=VOCI[j]; if(v) voce(v[1],v[0]); }
  /* ---------- i quattro fili, sopra la stima degli abitanti ---------- */
  var FILI=[['malattia','la malattia'],['fiume','il fiume'],['terra','la terra'],['cielo','il cielo']], A0=235, A1=852;
  var mis=FILI.map(function(f){ return tx(svg,0,0,'ig-ci-filo-t '+f[0],f[1]); }), lw=Math.max(lb[2]<300?84:96,colonna(mis)+24); mis.forEach(function(t){ t.remove(); });      // la colonna dei nomi dei fili è larga quanto il nome più lungo (prima 84 punti fissi e corpo 9,5)
  var gF=el('g',{'class':'ig-ci-fili'},svg), top=lb[1]+26, asseStretto=lb[2]-lw<182, bot=lb[1]+lb[3]-(asseStretto?31:18), rh=(bot-top)/4, X=function(a){ return lb[0]+lw+14+(a-A0)/(A1-A0)*(lb[2]-lw-28); }, Y=function(v){ return bot-v/1200000*(bot-top); };      // top: sopra la prima fascia, la riga della legenda e l'aria per gli anni (24 novembre 2026)
  FILI.forEach(function(f,j){ var y=top+rh*j; el('rect',{x:r1(lb[0]+lw),y:r1(y+1),width:r1(lb[2]-lw),height:r1(rh-2),rx:8,'class':'ig-ci-banda '+f[0]},gF); var g=el('g',{transform:'translate('+r1(lb[0]+7)+','+r1(y+rh/2)+')'},gF); glifo(g,f[0],5.5);
    tx(gF,lb[0]+17,y+rh/2+4,'ig-ci-filo-t '+f[0],f[1]); });      // i nomi dei fili in una colonna a sinistra, anche col telefono coricato
  var fascia=C.banda.map(function(b){ return xy([X(b[0]),Y(b[2])]); }).join(' L')+' L'+C.banda.slice().reverse().map(function(b){ return xy([X(b[0]),Y(b[1])]); }).join(' L');
  el('path',{d:'M'+fascia+' Z','class':'ig-ci-pop-f'},gF); el('path',{d:'M'+C.punti.map(function(p){ return xy([X(p[0]),Y(p[1])]); }).join(' L'),'class':'ig-ci-pop'},gF);
  var gl=el('g',null,gF); el('rect',{x:r1(lb[0]+lb[2]-14),y:r1(lb[1]+4),width:14,height:8,rx:2,'class':'ig-ci-pop-f'},gl); var tPop=tx(gl,lb[0]+lb[2]-20,lb[1]+12,'ig-ci-pop-t','popolazione stimata di Roma: cause del calo non indicate','end'); if(largo(tPop)>lb[2]-30) tPop.textContent='popolazione stimata: non indica le cause';
  var assi=[251,400,542,700,852].map(function(a,j){ return tx(gF,X(a),bot+13+(asseStretto&&j%2?13:0),'ig-ci-anno-p',String(a),j?j===4?'end':'middle':'start'); });      // anche questi contano in annota()
  var EV=[[251,0,'malattia','251',1],[443,2,'terra','443',-1],[484,2,'terra','484 o 508',1],[536,3,'cielo','536',1],[542,0,'malattia','542',-1],[589,1,'fiume','589',1],[590,0,'malattia','590',1],[716.5,1,'fiume','716',-1],[791,1,'fiume','791',1],[801,2,'terra','801',-1],[844,1,'fiume','844',1],[847,2,'terra','847',1]];      // [anno, filo, segno, etichetta, sopra o sotto]
  var cur=el('line',{y1:r1(top),y2:r1(bot),'class':'ig-ci-cur'},gF);      /* sotto i segni e gli anni */
  var rS=clamp(rh*.2,6,10), punti=EV.map(function(e){ var y=top+rh*(e[1]+(e[4]>0?.62:.4)), g=el('g',{'class':'ig-ci-ev',transform:'translate('+r1(X(e[0]))+','+r1(y)+')'},gF);
    if(e[0]===484) el('rect',{x:0,y:-2,width:r1(X(508)-X(484)),height:4,rx:2,'class':'ig-ci-oppure'},g);
    el('circle',{r:r1(rS),'class':'ig-ci-ev-c '+e[2]},g); glifo(g,e[2],rS*.62,true); var t=tx(g,0,e[4]>0?-rS-3:rS+10,'ig-ci-ev-a',e[3],'middle'); return {g:g,a:e[0],t:t,x:X(e[0]),y:y}; });
  /* gli anni non si toccano mai (24 novembre 2026): prima l'anno dell'evento in corso, poi gli altri da sinistra; uno che toccherebbe un anno già messo o un segno resta nascosto */
  function annota(){ var tenuti=[]; [gl].concat(assi).forEach(function(e){ var q=null; try{ q=e.getBBox(); }catch(er){} if(q&&q.width) tenuti.push([q.x-3,q.y-2,q.x+q.width+3,q.y+q.height+2]); }); var segni=punti.filter(function(p){ return p.g.classList.contains('vis'); }).map(function(p){ return [p.x-rS-1,p.y-rS-1,p.x+rS+1,p.y+rS+1,p]; });      // la riga della legenda e gli anni dell'asse contano come anni già messi: gli anni dei segni non li toccano
    var ord=punti.slice().sort(function(a,b){ return (b.g.classList.contains('ora')-a.g.classList.contains('ora'))||(a.x-b.x); });
    ord.forEach(function(p){ cls(p.t,'nascosto',false); if(!p.g.classList.contains('vis')) return; var b; try{ b=p.t.getBBox(); }catch(e){ return; } var r=[p.x+b.x-3,p.y+b.y-2,p.x+b.x+b.width+3,p.y+b.y+b.height+2];      /* un margine: le scritte non si sfiorano */
      function tocca(q){ return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]; }
      function urta(){ return tenuti.some(tocca)||segni.some(function(q){ return q[4]!==p&&tocca(q); })||r[0]<lb[0]+lw||r[2]>lb[0]+lb[2]; }
      if(p.y0==null) p.y0=+p.t.getAttribute('y'); function posa(x,y,an){ p.t.setAttribute('x',x); p.t.setAttribute('y',y); p.t.setAttribute('text-anchor',an); try{ b=p.t.getBBox(); }catch(e){} r=[p.x+b.x-3,p.y+b.y-2,p.x+b.x+b.width+3,p.y+b.y+b.height+2]; }
      posa(0,p.y0,'middle');
      if(urta()&&p.g.classList.contains('ora')){ var alt=[[0,p.y0<0?rS+13:-rS-4,'middle'],[rS+4,5,'start'],[-rS-4,5,'end']]; for(var ka=0;ka<alt.length&&urta();ka++) posa(alt[ka][0],alt[ka][1],alt[ka][2]); }      /* l'anno in corso prova l'altro lato del segno, poi a destra e a sinistra */
      if(urta()){ posa(0,p.y0,'middle'); cls(p.t,'nascosto',true); } else tenuti.push(r); }); }
  /* ---------- la regia ---------- */
  var ANNI=[251,443,484,536,542,589,590,590.3,590.6,716.5,791,801,844,847], tm=Tempo(235,ANNI.map(function(a,j){ return {anno:a,sosta:j===3?12800:j===5||j===7?6200:4800}; }),{inizio:1500,vel:3,min:600}), tFine=tm.fine+300, tFin=tFine+6500, visto=-2;
  var DIDA=['','il Colosseo','il Colosseo','','','l\'acqua scende da monte verso valle','l\'epidemia «inguinale»: muore Pelagio II, è eletto Gregorio','sette cortei verso Santa Maria · i percorsi sono ignoti: le linee uniscono solo partenza e arrivo','il mausoleo di Adriano: la leggenda','l\'acqua in città per sette giorni','porta Flaminia e le mura presso ponte Sisto','San Paolo fuori le mura','l\'acqua arriva a Santa Maria in via Lata e a San Marco: nella notte si ritira','il Colosseo: un\'ipotesi'];
  S.passo=function(t){
    var a=tm.anno(t), i2=-1; tm.arrivi.forEach(function(x,j){ if(t>=x) i2=j; }); var ii=Math.max(0,i2), fin=t>=tFine, t0=i2>=0?tm.arrivi[ii]:0;
    if(!acquaFatta) faiAcqua();
    if(!piazzati) piazzaCortei();
    cls(tav,'vis',t>=200); cls(gF,'vis',t>=400); cls(gK,'vis',t>=600);
    fissa(cur,'x1',r1(X(fin?A1:a))); fissa(cur,'x2',r1(X(fin?A1:a))); cls(cur,'via',fin||i2>=0&&Math.abs(a-ANNI[ii])<.01);      // fermo su un evento il cursore sparisce: passava proprio sull'anno dell'evento (25 novembre 2026); lo segna il segno acceso
    var EVQ=[0,1,2,3,4,5,6,6,6,7,8,9,10,11]; punti.forEach(function(p,jp){ var ora=!fin&&i2>=0&&EVQ[ii]===jp;      /* l'evento del quadro, uno solo */ cls(p.g,'vis',fin||a>=p.a-.5); cls(p.g,'ora',ora); });
    /* il disegno o la pianta */
    var dq=fin?-1:i2; for(var kd in DIS) cls(DIS[kd],'vis',+kd===dq); cls(carta,'spenta',DIS[dq]!=null);
    /* l'acqua: il fronte scende, poi l'acqua resta; nel 590 cala */
    var pq=!fin&&(i2===5||i2===9||i2===10||i2===12), fr=pq?E.io(fase(t,t0+300,t0+3800)):fin?1:i2===6?1:0;
    fasce.forEach(function(g,j){ cls(g,'vis',fr*NB>j+.2); }); cls(acqua,'vis',pq||fin||i2===6); cls(acqua,'cala',i2===6||fin);
    var op=i2===6?String(r1((1-.75*E.io(fase(t,t0,t0+2500)))*.6*100)/100):''; if(acqua.style.opacity!==op) acqua.style.opacity=op;      // nel 590 l'acqua cala
    function acc(n,s,noNome){ if(L[n]) cls(L[n],'vis',!!s); if(N[n]) cls(N[n],'vis',!!s&&!noNome); }
    acc('colosseo',i2===1||i2===2||i2===13||fin); acc('paolo',i2===11||fin); acc('flaminia',i2===10||fin); acc('sisto',i2===10||fin,fin); acc('adriano',i2===8); acc('meta',i2===7);
    cls(N.basse,'vis',i2===5&&fr>.6); cls(N.lata,'vis',(i2===9||i2===12)&&fr>.6);
    cls(malG,'vis',i2===6); var zc=i2===7&&!fin?zoomC:''; if(carta._z!==zc){ carta._z=zc; carta.style.transform=zc; }      // nel 590 dei cortei la pianta si avvicina alle chiese; il segno della malattia resta al quadro prima
    cortei.forEach(function(c,j){ var f=i2===7?E.io(fase(t,t0+400+j*150,t0+2600+j*150)):0; traccia(c.p,f); cls(c.g,'vis',i2===7); });
    var su=i2===11; if(dida._su!==su){ dida._su=su; fissa(didaR,'y',r1(su?pb[1]+8:pb[1]+pb[3]-30)); fissa(didaT,'y',r1(su?pb[1]+23:pb[1]+pb[3]-15)); }      // in basso; in alto solo quando in basso c'è San Paolo
    scriviDida(fin?'':i2>=0?DIDA[ii]:'');
    cls(schT,'vis',!fin&&(i2===5||i2===7||i2===9||i2===10||i2===12||i2===0||i2===4));      // nel 536 la scritta «schema» sta in basso, nella scena
    var q=fin?99:i2; if(q!==visto){ visto=q; annota(); scrivi(tA,i2<0?'':fin?'251 · 847':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>16){ fa-=2; tA.style.fontSize=fa+'px'; }
      scrivi(tF,i2<0?'':fin?'TUTTI INSIEME':NOMEF[FILO[ii]].toUpperCase()); if(fin){ gQ.textContent=''; voce("Gli storici discutono di quanto ciascun disastro abbia contribuito al calo della popolazione: il grafico non stabilisce un legame di causa ed effetto.",""); } else scriviVoce(i2); }
    /* il mezzogiorno del 536: il velo scende in tre secondi e mezzo, poi Procopio, poi Cassiodoro; chi indica il sole alza il braccio; dove c'erano le ombre resta un tratteggio */
    if(i2===3&&!fin&&Q536){ var tl=t-t0, nb=tl<2200?0:tl<3800?-1:tl<6600?1:tl<9200?2:3; Q536.sc.metti(E.io(fase(tl,2200,5600)),fase(tl,9200,9900)*.9,E.io(fase(tl,6200,7400))); Q536.b.forEach(function(b,j){ cls(b,'vis',j===nb); }); }
  };
  S.dura=tFin;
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
function disegnaPartiti(svg,S,W,H){
  var G=window.RM_MAPPA; if(!G||!G.terra||!G.citta) return;
  var oriz=W/H>=1.15, piccolo=oriz&&W<700, laterale=oriz&&!piccolo, pad=oriz?16:10, defs=el('defs',null,svg), fasi=PARTITI.fasi;      // laterale: il quadro finale sta nella colonna accanto alla carta; se no prende tutto il palco
  var T=[1300,9800,16000,23000,28800,34600,40000,48000], tFin=T[7]+7600, CV='#7A1F2B', CR='#2F5864';
  /* impaginazione: la carta e la colonna, come nei «Barbari»; la vista non scende sotto il bordo del disegno, se no una fascia azzurra sotto l'Africa sembra mare */
  function nelDisegno(v){ if(v[1]+v[3]>G.h) v[1]=Math.max(0,G.h-v[3]); return v; }
  var mb, cb;
  if(oriz){ var mw=Math.round(W*(piccolo?.66:.64))-pad; mb=[pad,pad,mw,H-2*pad]; cb=[pad+mw+(piccolo?12:26),pad+2,W-(pad+mw+(piccolo?12:26))-pad,H-2*pad-4]; }      // a telefono coricato la colonna resta larga quanto basta per «COSTANTINOPOLI»
  else { var mh=Math.round(Math.min(H*.6,(W-2*pad)/1.25)); mb=[pad,pad,W-2*pad,mh]; cb=[pad,pad+mh+12,W-2*pad,H-(pad+mh+12)-6]; }
  function vista(c,w,h){ var r=mb[2]/mb[3]; if(w/h<r) w=h*r; else h=w/r; return [c[0]-w/2,c[1]-h/2,w,h]; }
  /* i punti, in unità della carta: Roma, la foce del Tevere, Betlemme (proiettata qui), il punto in Campania (schema) */
  var R=[473.2,351.3], OST=[469.5,354.7], BET=[887,517.1], CAMP=[507.3,369];
  /* i fatti: m il momento; a e b inizio e fine del tratto, in millesimi dopo T[m]; L solo sulla carta larga, I anche su quella dell'Italia; arr il nome d'arrivo [chiave, nome, tipo, punto, dx, dy, allineamento] */
  var FATTI=[
    {m:0,a:500,b:2500,pts:[R,OST,[462,380],[457,410],[447,440],[435.5,458.4]],arr:['cartagine','Cartagine','',null,0,19,'middle']},
    {m:0,a:2700,b:4900,pts:[R,OST,[474,385],[490,412],[525.5,430.4],[552,446],[605,470],[692,500],[760,532],[800,550]],arr:['egitto','Egitto','regione',[800,550],0,18,'middle']},
    {m:0,a:5100,b:7500,pts:[R,[480,356],[490,364],[510,370],[540,376],[561.6,375.9],[580,395],[598,425],[612,452],[655,470],[690,468],[717,467],[770,482],[830,507],[864,521],BET],arr:['betlemme','Betlemme','',BET,-8,-8,'end']},
    {m:1,a:500,b:2600,pts:[R,OST,[478,385],[474,420],[458,446],[435.5,458.4]],arr:['cartagine','Cartagine','',null,0,19,'middle']},
    {m:2,a:400,b:2100,I:1,pts:[R,OST,[472,362],[480,368],[490,371],[501.7,373.4]],arr:['napoli','Napoli','',null,6,15,'start']},
    {m:2,a:2400,b:4200,I:1,pts:[R,OST,[470,380],[478,410],[489,428],[496.5,434]],arr:['sicilia','Sicilia','regione',[496.5,434],8,16,'start']},
    {m:3,a:500,b:1800,I:1,pts:[R,[481,349.6],[488,347.6]],morte:[488,347.6],nota:'morti per strada'},      // verso l'interno, sopra la freccia della Campania: il punto è uno schema
    {m:4,a:500,b:2300,I:1,pts:[R,[484,353],[494,358],[502,363.5],CAMP],arr:['campania','Campania','regione',CAMP,9,-6,'start']},
    {m:5,a:500,b:2100,I:1,ritorno:1,pts:[[468,333],[471,341],[472.6,348.2]],nota:'dai dintorni'},
    {m:6,a:3300,b:6200,pts:[R,[480,338],[489,320],[515,324],[550,340],[584.9,359.6],[607,362.4],[627.7,366.8],[642.4,368.6],[662.9,358.1],[700,352],[721.7,349.6],[737.7,346]],arr:['costantinopoli','Costantinopoli','',null,0,-11,'middle']}];
  var CROCI=[{m:6,a:500,p:[513,362],nota:'patrizi uccisi'}];
  function croce(par,q){ var g=el('g',{'class':'ig-sg ig-pt-morte',transform:'translate('+xy(q)+')'},par); el('circle',{r:8,'class':'ig-pt-morte-c'},g); el('path',{d:'M0 -5 V5 M-3.5 -1.6 H3.5','class':'ig-pt-croce'},g); return g; }
  /* le due carte: il Mediterraneo (tutti i fatti; i nomi solo dei suoi) e l'Italia del sud (solo i fatti vicini a Roma, coi loro nomi) */
  var tracce=[], segni=[], nomi=[], finali=[];
  function suCarta(F,ita){ var visti={};
    nomi.push({g:luogo(F.sopra,F.M(R),'Roma',-9,-7,'end','roma grande'),t:0});
    FATTI.forEach(function(f){ if(ita&&!f.I) return;
      tracce.push({r:rotta(F.sopra,defs,f.pts.map(F.M),{c:f.ritorno?CR:CV,schema:!!f.ritorno}),f:f,viaFin:!ita&&(f.m===1||!!f.morte||!!f.ritorno)});      // nel quadro finale della carta larga: una freccia sola per Cartagine (resta quella del 408) e via i tratti brevi (morti per strada, ritorno), illeggibili lì
    });
    /* La carta larga torna nel 552, ultima carta anche sui telefoni.
       Il nome segue la freccia del 537 e resta nel riepilogo laterale. */
    if(!ita) FATTI.forEach(function(f){
      if(!f.arr||f.arr[0]!=='napoli') return;
      var p=F.M(f.pts[f.pts.length-1]);
      var et=el('g',{'class':'ig-v-luogo'},F.sopra);
      tx(et,p[0]+2,p[1]+18,'ig-v-nome',f.arr[1]);
      nomi.push({g:et,t:T[f.m]+f.b-150});
    });
    if(!ita) [['Campania',CAMP,6,-10,'start'],['Sicilia',[496.5,434],-8,16,'end']].forEach(function(q){ finali.push(luogo(F.sopra,F.M(q[1]),q[0],q[2],q[3],q[4],'regione')); });      // i nomi delle mete italiane, sulla carta larga solo nel quadro finale
    FATTI.forEach(function(f){ if(ita&&!f.I) return;
      var t0=T[f.m]+f.b-150, a=f.arr;
      if(a&&(ita||!f.I)){ if(visti[a[0]]) visti[a[0]].t=Math.min(visti[a[0]].t,t0); else { visti[a[0]]={g:luogo(F.sopra,a[3]?F.M(a[3]):F.C(a[0]),a[1],a[4],a[5],a[6],a[2]),t:t0}; nomi.push(visti[a[0]]); } }
      if(ita&&f.morte) segni.push({g:croce(F.sopra,F.M(f.morte)),m:f.m,t:T[f.m]+f.b});
      if(ita&&f.nota) nomi.push({g:luogo(F.sopra,F.M(f.morte||f.pts[0]),f.nota,f.morte?11:-6,f.morte?4:-6,f.morte?'start':'end','nota'),t:T[f.m]+f.b}); });
    if(ita) CROCI.forEach(function(c){ segni.push({g:croce(F.sopra,F.M(c.p)),m:c.m,t:T[c.m]+c.a}); nomi.push({g:luogo(F.sopra,F.M(c.p),c.nota,11,4,'start','nota'),t:T[c.m]+c.a}); }); }
  var gL=el('g',{'class':'ig-atto'},svg), FL=finestra(gL,defs,'ig-pt-cl',nelDisegno(vista([662,450],485,240)),mb,{}); suCarta(FL,false);
  var gI=el('g',{'class':'ig-atto'},svg), FI=finestra(gI,defs,'ig-pt-ci',vista([489,391],64,122),mb,{}); suCarta(FI,true);
  [FL,FI].forEach(function(F){ var sotto=F===FL&&!oriz;
    tx(F.sopra,mb[0]+(sotto?10:mb[2]-10),mb[1]+(sotto?mb[3]-10:18),'ig-m-avverte su-carta vis','percorsi indicativi',sotto?'start':'end'); });
  /* la colonna accanto alla carta: anno, mete, e le righe «quanti» e «fonte» */
  var STATI=['CARTAGINE, EGITTO, BETLEMME','CARTAGINE: PRIGIONIERI','NAPOLI, CAMPANIA, SICILIA','FUGA DALL\'ASSEDIO','IN CAMPANIA','IL RITORNO','CAMPANIA E COSTANTINOPOLI'];
  var NO='la fonte non lo dice', KR=[[['quanti',NO],['fonti','Agostino; Girolamo']],[['quanti','«molte migliaia»'],['fonti','Prospero; Vittore di Vita']],[['quanti',NO],['fonte','Procopio']],
    [['meta','la fonte non la dice'],['quanti',NO],['fonte','Procopio']],[['quanti',NO],['fonte','Procopio']],[['quanti',NO],['fonte','Procopio']],[['quanti',NO],['fonti','Procopio; per Costantinopoli H. Dey, studioso di oggi']]];
  var gK=el('g',{'class':'ig-p-col-d'},svg), fsA=oriz?Math.min(piccolo?26:44,cb[2]/5.2):Math.min(24,W/13), tA=tx(gK,cb[0],cb[1]+fsA*.82,'ig-p-anno',''), ySt=cb[1]+fsA*1.08+(oriz?14:12), tSt=el('text',{x:r1(cb[0]),y:r1(ySt),'class':'ig-p-stato'},gK), gKq=el('g',null,gK);
  function scriviK(ii,y){ gKq.textContent=''; var c=KR[ii]; if(!c) return; var fondo=cb[1]+cb[3];      // come nei «Barbari»: chiave e valore sulla stessa riga se ci stanno, se no il valore sotto; una riga senza posto resta nella frase
    c.forEach(function(r){ var g=el('g',null,gKq), kk=tx(g,cb[0],0,'ig-p-sch-k',''), v=tx(g,0,0,'ig-p-sch-v','',oriz?'start':'end'); v.style.fontSize=(oriz&&!piccolo?16:14)+'px';
      adatta(kk,r[0].toUpperCase(),cb[2],{righe:2,min:11}); var nk=kk.childNodes.length||1, lk=kk._lh||14, sotto=oriz||largo(kk)+12+(function(){ v.textContent=r[1]; return largo(v); })()>cb[2];
      if(sotto){ v.setAttribute('x',r1(cb[0])); v.setAttribute('text-anchor','start'); } else v.setAttribute('x',r1(cb[0]+cb[2]));
      adatta(v,r[1],sotto?cb[2]:cb[2]-largo(kk)-12,{righe:3,min:11}); var nv=v.childNodes.length||1, lv=v._lh||17;
      var hh=sotto?8+nk*lk+nv*lv+4:Math.max(oriz?(piccolo?34:40):28,8+nk*lk+4);
      if(y+hh>fondo+2){ g.remove(); return; }
      el('line',{x1:r1(cb[0]),x2:r1(cb[0]+cb[2]),y1:r1(y),y2:r1(y),'class':'ig-p-sch-filo'},g); g.insertBefore(g.lastChild,g.firstChild);
      kk.setAttribute('y',r1(y+lk+3)); [].forEach.call(kk.childNodes,function(q){ if(q.setAttribute) q.setAttribute('x',r1(cb[0])); });
      v.setAttribute('y',r1(sotto?y+nk*lk+lv+3:y+lk+3)); [].forEach.call(v.childNodes,function(q){ if(q.setAttribute) q.setAttribute('x',v.getAttribute('x')); });
      y+=hh; }); }
  /* il quadro finale: tre caselle (partiti, morti, nati meno), la campagna e il richiamo a «Roma si svuota» */
  var fb=laterale?cb.slice():[pad+(oriz?6:0),pad,W-2*pad-(oriz?12:0),H-2*pad], gF=el('g',{'class':'ig-atto ig-pt-fin'},svg), cas=[], righeF=[];
  var CAS=[['partiti','Le fonti ne parlano, ma non li contano.','le partenze di questa carta, dal 408 al 552',''],['morti','Le fonti ne parlano, ma non li contano.','fame e assedi nel 408-410, nel 538 e nel 546; pestilenze nel 590 e nel 680',''],['nati meno','Le fonti che abbiamo letto non ne parlano.','','senza']];
  var tF=tx(gF,fb[0],fb[1]+14,'ig-m-testata',''); adatta(tF,'TRE VIE PER SVUOTARE UNA CITTÀ',fb[2],{righe:1});
  function casella(y,c,fs){ var g=el('g',{'class':'ig-pt-cas'+(c[3]?' '+c[3]:'')},gF), r=el('rect',{x:r1(fb[0]),y:r1(y),width:r1(fb[2]),rx:10,'class':'ig-pt-cas-r'},g), lh=Math.round(fs*1.22), fsS=Math.max(TEL?12:11.5,Math.round(fs*.8*2)/2), lhS=Math.round(fsS*1.28);
    tx(g,fb[0]+12,y+18,'ig-pt-cas-k',c[0].toUpperCase()); var tt=el('text',{x:r1(fb[0]+12),y:r1(y+20+lh*.92),'class':'ig-pt-cas-t'},g); tt.style.fontSize=fs+'px'; var hh=20+lh*avvolgi(tt,c[1],fb[2]-24,lh)+6;
    if(c[2]){ var ts=el('text',{x:r1(fb[0]+12),y:r1(y+hh+fsS*.9),'class':'ig-pt-cas-s'},g); ts.style.fontSize=fsS+'px'; hh+=lhS*avvolgi(ts,c[2],fb[2]-24,lhS)+2; }
    hh+=8; r.setAttribute('height',r1(hh)); cas.push(g); return hh; }
  function riga(y,s,cl,fs){ var t=el('text',{x:r1(fb[0]),y:r1(y),'class':cl},gF); t.style.fontSize=fs+'px'; var n=adatta(t,s,fb[2],{righe:2,lh:Math.round(fs*1.25)}); righeF.push(t); return n*(t._lh||fs*1.25); }
  [19,17,15.5,14,13,12].some(function(fs,f,L){ cas.concat(righeF).forEach(function(e){ e.remove(); }); cas.length=0; righeF.length=0; var y=fb[1]+28;
    CAS.forEach(function(c){ y+=casella(y,c,fs)+(fs>=15.5?10:7); }); y+=fs+4; y+=riga(y,'Anche la campagna vicina si svuotava.','ig-pt-riga',Math.max(13,fs-1))+4; y+=riga(y+4,'Le stime della popolazione anno per anno: «Roma si svuota», nello stesso intermezzo.','ig-pt-richiamo',Math.max(TEL?12:11.5,fs-5));
    return y<=fb[1]+fb[3]||f===L.length-1; });
  var visto=-1, cartaAttiva=null;
  S.passo=function(t){
    var i=-1; T.forEach(function(x,j){ if(t>=x) i=j; }); var ii=Math.max(0,i), fin=i>=7;
    var v=i<2?'L':i<6?'I':i===6?(t<T[6]+2800?'I':'L'):(laterale?'L':'');      // nel 552 prima la Campania, poi la carta larga per Costantinopoli
    /* Nel 552 Napoli è su entrambe le carte. Si spegne quella uscente prima di mostrare l'altra. */
    if(v!==cartaAttiva){
      gL.style.transition=v==='L'?'':'none';
      gI.style.transition=v==='I'?'':'none';
      cls(gL,'vis',v==='L'); cls(gI,'vis',v==='I'); cartaAttiva=v;
    }
    tracce.forEach(function(q){ var f=q.f; segui(q.r,E.io(fase(t,T[f.m]+f.a,T[f.m]+f.b))); cls(q.r.g,'passata',!fin&&i>f.m); cls(q.r.g,'via-fin',fin&&q.viaFin); });
    finali.forEach(function(g){ cls(g,'vis',fin); });
    segni.forEach(function(s){ cls(s.g,'vis',t>=s.t); cls(s.g,'passata',!fin&&i>s.m); });
    nomi.forEach(function(n){ cls(n.g,'vis',t>=n.t); });
    cls(gK,'vis',t>=T[0]-300&&!fin); cls(gF,'vis',fin);
    cas.forEach(function(g,j){ cls(g,'vis',t>=T[7]+400+j*600); }); righeF.forEach(function(e,j){ cls(e,'vis',t>=T[7]+2400+j*700); });
    if(i!==visto&&i<7){ visto=i; scrivi(tA,i<0?'':fasi[ii][0]); var fa=fsA; tA.style.fontSize=fa+'px'; while(largo(tA)>cb[2]&&fa>14){ fa-=2; tA.style.fontSize=fa+'px'; }
      tSt.textContent=''; tSt.style.fontSize=''; tSt.style.letterSpacing=''; var ns=i>=0?avvolgi(tSt,STATI[ii],cb[2],16):1, wS0=0; [].forEach.call(tSt.querySelectorAll('tspan'),function(q){ wS0=Math.max(wS0,largo(q)); }); if(wS0>cb[2]*.97){ tSt.style.fontSize=Math.max(TEL?12:11,Math.floor(15*cb[2]*.9/wS0))+'px'; tSt.style.letterSpacing='.04em'; }      /* una parola sola più larga della colonna («COSTANTINOPOLI» a 812 x 375) si stringe */
      scriviK(ii,ySt+(ns-1)*16+(oriz?20:16));
      if(laterale){ gK.removeAttribute('transform'); var bK=null; try{ bK=gK.getBBox(); }catch(e){} if(bK&&bK.height) gK.setAttribute('transform','translate(0,'+r1(Math.max(0,(cb[3]-bK.height)/2-(bK.y-cb[1])-8))+')'); } }      // a 1280 la colonna sta a metà altezza accanto alla carta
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
    var q=P(43,-13,0).split(' ');figura(g,q[0],q[1],2.8);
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
  function cartina(p,i){
    var lontano=i>=11, k=lontano ? .366 : .457, x=lontano?195:168, y=lontano?121:156;
    if(i===7||i===8){k=.332;x=95;y=145;}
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
        luogo(25.5,-188.6,'Porta Pinciana',13,-18);      // SCHEDE.portapinciana 537
        sale(et,1150,2100);
        ala(p);
      }
      if(i===8){
        luogo(194.4,76.3,'Porta Asinaria',-15,62,'end');      // EVENTI totila546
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
    var taglio=recinta(alto,48,184,184,0,'rialzo');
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
      cambia(taglio,'y',String(r1(184-120*v)));cambia(taglio,'height',String(r1(120*v)));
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
    nota(g,180,312,cartaRoma&&i!==0?avviso:didascalie[i][1]);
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
      function quadriga(verso){
        var q=gruppo(carri), h=gruppo(q,'scale('+verso+',1)');
        for(var n=2;n>=0;n--){var a=n*2.3,b=-n*2.4,c=['#6b4632','#8a5d3f','#4f3a30'][n];
          pezzo(h,'M'+(6+a)+' '+(-6+b)+'q6 -3 11 -.5l3.5 -5l3.5 1.8l-.8 1.9l-2.2 -.2l-2 5.5q-1 2.5 -4 2.3l-7 .2q-3 -1.5 -2 -6Z',c);
          linea(h,'M'+(7+a)+' '+(-2+b)+'l-3.5 4.5M'+(9+a)+' '+(-1+b)+'l1.5 4.5M'+(16+a)+' '+(-1+b)+'l4 3.5M'+(15+a)+' '+(-1+b)+'l-1 4.5',c,1.2);}
        linea(h,'M-5 -3L8 -5','#5f3a30',1);pezzo(h,'M-9 -2v-6l7 1.5v4.5Z',vino);el('circle',{cx:-5,cy:-.5,r:3.2,fill:'#d9b87a',stroke:'#5f3a30','stroke-width':1},h);
        linea(h,'M-5 -7V-12','#2f4d63',3.4);el('circle',{cx:-5,cy:-15.5,r:1.8,fill:'#4a3026'},h);linea(h,'M-5 -11L8 -8','#5f3a30',.7);
        return q;
      }
      var nord=quadriga(-1), nord2=quadriga(-1);
      var davanti=gruppo(p), o=gruppo(davanti);
      pezzo(o,'M180 211L226 219L233 216L190 205Z','rgba(95,58,48,.2)');monolite(o,180,212,142);
      var carri2=gruppo(p);sfuma(carri2,'ig-sp-circo2',4,356,.17,.17);carri=carri2;var sud=quadriga(1), sud2=quadriga(1);
      muovi(function(t){
        function va(q,x,y){cambia(q,'transform','translate('+r1(x)+','+y+')');}
        var k=fase(t,1200,17800);k=k*(1.4-.4*k);va(nord,330-215*k,190);va(nord2,398-225*k,196);va(sud,28+225*k,228);va(sud2,-44+215*k,225);      /* di fronte vanno verso destra, dietro verso sinistra */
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
  fonte:'Ammiano Marcellino, Orosio, Marcellino Comes, l’Anonimo Valesiano, la Vita di Fulgenzio e Procopio. Sull’accordo in Aquitania, Walter Goffart. Sul mosaico di Ravenna, il catalogo PatER della Regione Emilia-Romagna. Nei disegni figure, edifici e oggetti sono simbolici.',      // TAPPE 378, 410, 418 storici, 476, 493 voci, 526, 546, 552
  schema:'Mosaico schematico · Figure di fantasia',      // GOTI.quadri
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
function disegnaGoti(svg,S,W,H){
  var quadri=GOTI.quadri, gruppi=[], mosse=[], indice=-1, tempo=1300;
  var defs=el('defs',{},svg), segno='#382735', pref='ig-go-';
  function tinta(c){return c==='none'||c.charAt(0)==='#'?c:'url(#'+pref+c+')';}
  function gruppo(p,tr){return el('g',tr?{transform:tr}:{},p);}
  function simbolo(id){return el('g',{id:pref+id},defs);}
  function usa(p,id,x,y,k){
    return href(el('use',{transform:'translate('+x+','+y+') scale('+(k||1)+')'},p),'#'+pref+id);
  }
  function forma(p,d,f,w,c){
    return el('path',{d:d,fill:tinta(f),'stroke-width':w==null?2.3:w,stroke:c||segno,'stroke-linejoin':'round','stroke-linecap':'round'},p);
  }
  function filo(p,d,w,c){return forma(p,d,'none',w,c);}
  function tondo(p,x,y,r,f,w,c){return el('circle',{cx:x,cy:y,r:r,fill:tinta(f),stroke:c||segno,'stroke-width':w==null?2:w},p);}
  function rett(p,x,y,w,h,f){return el('rect',{x:x,y:y,width:w,height:h,fill:tinta(f)},p);}
  /* Un tracciato per tinta nel motivo ripetuto. La sequenza resta uguale dopo una rotazione dello schermo. */
  function trama(id,colori,angolo){
    var p=el('pattern',{id:pref+id,patternUnits:'userSpaceOnUse',width:36,height:36,patternTransform:'rotate('+angolo+')'},defs);
    var d=colori.map(function(){return '';});
    rett(p,0,0,36,36,id==='oro'?'#90642e':'#483133');
    for(var i=0;i<6;i++)for(var j=-1;j<6;j++){
      var x=j*6+i%2*3, y=i*6, n=(i*17+(j+2)*7+i*j*3+i*i)%d.length;
      d[n]+='M'+(x+.23)+' '+(y+.26)+'l5.5 '+((i+j)%3*.15)+' -.13 5.45 -5.38 -.16Z';
    }
    d.forEach(function(a,b){forma(p,a,'#'+colori[b],0);});
  }
  trama('oro',['e4b64d','edc965','d59d39','f5d477','ddb04c','f4c754','dfac3f'],-6);
  trama('blu',['213855','2e4767','27385a','324866','1b3556'],4);
  trama('vino',['842736','9c3440','b4423d','791c39','93332d'],3);
  trama('latte',['f7eacd','fdf7df','dfc9ac','f8e0b6','e6d4bb'],2);
  trama('oliva',['386453','255555','46766a','3a615c','2f5e56'],-3);
  trama('pelle',['edb679','ebaf68','f2c385','e7a969','e8b17d'],4);
  trama('ombra',['bc7048','b86a46','c47f4a','bb7854','d38553'],2);
  trama('porpora',['452b45','663755','512b45','432739','532e41'],-10);
  trama('bruno',['492e2f','58352f','35252e','543130','463034'],3);
  var gemma=simbolo('rombo');
  forma(gemma,'M0 -7L9 0 0 7 -9 0Z','oro',1);
  forma(gemma,'M0 -4L5 0 0 4 -5 0Z','vino',.9);
  tondo(gemma,14,0,2.1,'#fff2c9',.6);
  var col=simbolo('colonna');
  forma(col,'M-9 0H9L12 220H-12Z','latte');
  filo(col,'M5 0L7 220M-4 0L-5 220',2,'#ac8358');
  forma(col,'M-18 0H18L10 15H-10Z','oro');
  forma(col,'M-20 -6H20V0H-20Z','latte');
  /* La fascia si allunga con il palco. I ritratti mantengono le proporzioni. */
  var titoloH=Math.round(clamp(W*.105,34,60)), notaH=Math.round(clamp(W*.081,27,45));
  var alto=H-titoloH-notaH, scala=Math.min(W/400,alto/264), largo=W/scala, fondo=alto/scala;
  var bordo=(400-largo)/2, extra=fondo-264, mezzo=extra/2;
  var radice=gruppo(svg,'translate('+((W-400*scala)/2)+','+titoloH+') scale('+scala+')');
  var taglio=el('clipPath',{id:pref+'taglio'},defs);
  rett(taglio,bordo,0,largo,fondo,'#fff');
  radice.setAttribute('clip-path',tinta('taglio'));
  var sfuma=el('linearGradient',{id:pref+'sfuma'},defs);
  [0,.032,.968,1].forEach(function(v,i){el('stop',{offset:v,'stop-color':i===0||i===3?'#000':'#fff'},sfuma);});
  var velo=el('mask',{id:pref+'veli',maskUnits:'userSpaceOnUse',x:bordo,y:0,width:largo,height:fondo},defs);
  rett(velo,bordo,0,largo,fondo,'sfuma');
  radice.setAttribute('mask',tinta('veli'));
  rett(radice,bordo,0,largo,fondo,'oro');
  var arco=gruppo(radice,'translate(0,'+mezzo+')');
  var curva='M28 181V124Q30 '+(29-mezzo)+' 200 '+(29-mezzo)+'Q370 '+(29-mezzo)+' 372 124V181';
  filo(arco,curva,17,'#51313b');filo(arco,curva,11,'#ebcc8d');
  var tessere=filo(arco,curva,8,'#286061');
  tessere.setAttribute('stroke-linecap','butt');tessere.setAttribute('stroke-dasharray','6 3');
  usa(arco,'colonna',28,126);usa(arco,'colonna',372,126);
  var fregio=simbolo('fregio');
  rett(fregio,bordo,0,largo,17,'blu');
  for(var j=-Math.ceil(largo/56);j<=Math.ceil(largo/56);j++)usa(fregio,'rombo',200+j*28,8.5);
  /* I volti sono di fantasia. Il re è a capo scoperto. */
  var occhio=simbolo('occhio');
  filo(occhio,'M-23 -6Q-16 -13 -6 -6',2.6);
  forma(occhio,'M-22 0Q-16 -7 -8 0Q-14 6 -22 0Z','#fff2d6',1.6);
  tondo(occhio,-14,0,3.8,'#251d29',0);tondo(occhio,-13,-1,1,'#fff5ce',0);
  function viso(id,anziano,re){
    var g=simbolo(id), capelli=anziano?'latte':'bruno';
    forma(g,re?'M-33 10Q-43 -17 -31 -35L-16 -44 6 -47 23 -42 35 -30 38 -10 32 12Z':'M-34 17L-38 -18Q-37 -45 0 -45Q37 -43 37 -17L34 20Z',capelli);
    forma(g,'M-29 -22L-9 -29 2 -25 13 -30 29 -21 29 18 17 35 0 42 -18 35 -29 17Z','pelle');
    forma(g,'M-28 -18L-21 -23 -23 11 -12 30 1 39 -17 33 -28 16Z','ombra',0);
    if(re){
      forma(g,'M-33 -12L-34 -27 -22 -39 -1 -43 23 -39 34 -28 32 -9 22 -21 12 -17 5 -24 -8 -19 -15 -25 -26 -20Z','bruno',1.7);
      filo(g,'M-27 -25L-19 -34M-13 -26L-8 -36M1 -30L6 -37M16 -28L21 -33',2.2,'#a16a45');
    }
    if(anziano){
      forma(g,'M-30 6L-14 19 0 15 13 19 29 6 25 36 10 48 -5 51 -22 39Z','latte');
      filo(g,'M-17 26L-11 38M1 32L0 44M17 25L12 36M-15 -15H12',1.8,'#94755f');
    }
    usa(g,'occhio',0,0);usa(g,'occhio',0,0,'-1 1');
    filo(g,'M-2 -6L-5 13 3 14',1.9);
    forma(g,'M-10 23L0 21 10 23 0 26Z','#963e31',1.1);
  }
  viso('giovane',false,false);viso('anziano',true,false);viso('sovrano',false,true);
  function romano(id,viso,abito){
    var p=simbolo(id);
    forma(p,'M-71 221L-62 76 -16 43 20 43 65 76 74 221Z',abito);
    forma(p,'M-35 55L29 125 15 145 -51 66Z','oro');
    forma(p,'M-13 31V45L0 54 13 45V31Z','ombra',1.5);
    usa(p,viso,0,0,.93);
  }
  romano('senatore','anziano','latte');romano('cittadino','giovane','oliva');
  var re=simbolo('re');
  forma(re,'M-97 231L-79 80 -24 51 24 51 79 80 96 231Z','porpora',3);
  forma(re,'M-45 65L-61 230 4 230 5 78Z','latte');
  forma(re,'M-17 32V59L0 73 17 59V32Z','ombra');
  usa(re,'sovrano',0,0);
  forma(re,'M-79 86L-50 67 21 86 31 58 -33 81 -55 98Z','oro');
  filo(re,'M-20 83Q26 97 70 86M-23 95Q25 124 76 104M-26 107Q31 145 79 128',3,'#997759');
  tondo(re,-29,72,13,'oro');tondo(re,-29,72,8,'oliva');tondo(re,-31,70,2,'#fffad3',0);
  var gesto=simbolo('gesto');
  forma(gesto,'M-49 176L-31 104 -36 94 -68 109 -82 176Z','vino');
  /* La mano aperta, col palmo verso chi guarda (21 dicembre 2026, l'utente: «Migliora la mano qui»): cinque dita, il pollice verso il corpo */
  var destra=gruppo(gesto,'translate(-53.5,102) rotate(-19) scale(1.08)');
  function dito(x,y,l,g,r){
    return forma(gruppo(destra,'translate('+x+','+y+') rotate('+g+')'),'M'+-r+' 4L'+(-r*.9)+' '+(r-l)+'Q'+(-r*.8)+' '+-l+' 0 '+-l+'Q'+(r*.8)+' '+-l+' '+(r*.9)+' '+(r-l)+'L'+r+' 4Z','pelle',1.7);
  }
  dito(-9.6,-25,18.5,-13,2.9);dito(9.2,-28,23,7,3.3);dito(-3.7,-28,23.5,-5,3.3);dito(2.8,-29,26,1,3.4);
  forma(destra,'M-7.5 6L-7 -5Q-12.5 -13 -12.6 -26Q-10 -29 -6.8 -28.5Q-3.5 -31 -.4 -30Q3 -32 6 -30Q9.5 -31 12.6 -27.5L12.4 -21Q17 -24 19.4 -31Q21.5 -35.5 24.3 -33.5Q26.6 -31.5 25 -27Q21 -14.5 13 -7Q8.4 -3 7.5 6Z','pelle',0);
  forma(destra,'M-7.5 6L-7 -5Q-12.5 -13 -12.6 -25Q-9.4 -21 -9 -14Q-7 -7 -3 -3L-2.5 6Z','ombra',0);
  filo(destra,'M-7.5 6L-7 -5Q-12.5 -13 -12.6 -26M12.6 -27.5L12.4 -21Q17 -24 19.4 -31Q21.5 -35.5 24.3 -33.5Q26.6 -31.5 25 -27Q21 -14.5 13 -7Q8.4 -3 7.5 6',1.8);
  filo(destra,'M10.5 -20Q1.5 -17.5 2 -5M10 -24Q2 -22 -6 -18M-9.5 -23Q-2 -21.5 4 -26',1,'#8f4f35');
  forma(gesto,'M-71 107L-39 91 -33 102 -65 119Z','oro');
  var mano=simbolo('mano');
  forma(mano,'M-180 119L75 153 94 174 72 210 -180 250Z','blu');
  forma(mano,'M53 152L73 152 94 195 74 209Z','oro');
  forma(mano,'M77 157L108 145 123 126Q130 123 129 131L124 147 153 145Q160 146 159 151L156 155Q165 159 157 165Q161 170 153 174L146 182 124 185 90 188Z','pelle');
  filo(mano,'M156 155L127 159M157 165L129 169M153 174L133 177',1.4);
  var scudo=simbolo('scudo');
  ['vino','oro','blu','oro','ombra'].forEach(function(c,i){tondo(scudo,0,0,[79,68,59,23,14][i],c);});
  for(j=0;j<12;j++)usa(gruppo(scudo,'rotate('+(j*30)+')'), 'rombo',0,-48,.77);
  var rotolo=simbolo('rotolo');
  forma(rotolo,'M107 67H205V201H107Z','latte');
  forma(rotolo,'M103 65Q96 71 104 81H207Q213 74 208 65ZM103 190Q96 202 104 208H207Q213 198 208 190Z','ombra');
  forma(rotolo,'M142 83H164V191H142Z','vino');
  tondo(rotolo,153,127,23,'oro');tondo(rotolo,153,127,16,'vino');usa(rotolo,'rombo',153,127);
  var porta=simbolo('porta');
  forma(porta,'M84 360V157A116 106 0 0 1 316 157V360Z','bruno',4);
  forma(porta,'M104 360V157A96 89 0 0 1 296 157V360Z','blu',3);
  [93,307].forEach(function(x){usa(porta,'colonna',x,154,.8);});
  var chiave=simbolo('chiave');
  tondo(chiave,0,0,36,'oro',4);tondo(chiave,0,0,21,'blu',3);
  forma(chiave,'M-9 33H9V146H-9ZM-9 99H-38V111H-26V120H-38V137H-9Z','oro',3);
  forma(chiave,'M-16 45H16V55H-16ZM-14 82H14V91H-14Z','latte');
  filo(chiave,'M0 58V79',3,'#fff3af');
  var senato=simbolo('senato');
  forma(senato,'M63 238V119H337V238Z','vino');
  for(j=0;j<6;j++)usa(senato,'colonna',75+j*50,130,.62);
  forma(senato,'M50 129V114L200 50 350 114V129Z','latte');
  forma(senato,'M81 111L200 64 319 111Z','oliva');
  usa(senato,'rombo',200,91,1.8);
  forma(senato,'M56 228H344V237H355V246H364V350H36V246H45V237H56Z','latte');
  var campata=simbolo('campata');
  forma(campata,'M-56 322V112H56V322H39V184A39 39 0 0 0 -39 184V322Z','ombra');
  filo(campata,'M-45 222V184A45 45 0 0 1 45 184V222',8,'#f3d9a1');
  var conci=filo(campata,'M-45 222V184A45 45 0 0 1 45 184V222',7,'#af734d');
  conci.setAttribute('stroke-linecap','butt');conci.setAttribute('stroke-dasharray','2 10');
  forma(campata,'M-58 112H58V128H-58Z','latte');
  var onda=simbolo('onda');
  forma(onda,'M-250 190q25 -17 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V380H-250Z','blu');
  for(j=0;j<4;j++)filo(onda,'M-250 '+(205+17*j)+'q25 -17 50 0'+'t50 0'.repeat(17),4,j%2?'#f4dfac':'#57a7a5');
  var riva=el('clipPath',{id:pref+'riva'},defs);
  rett(riva,bordo-70,0,270-bordo,420,'#fff');
  var sponda=simbolo('sponda');
  sponda.setAttribute('clip-path',tinta('riva'));
  usa(sponda,'onda',0,14);
  /* Ogni passaggio riguarda un gruppo intero. I valori sono funzioni del tempo anche tornando indietro. */
  function mossa(e,da,a,x,y,inizio,fine){
    var ultimo=-1;
    mosse[indice].push(function(t){
      var v=E.io(fase(t,da,a));
      if(v===ultimo)return;
      ultimo=v;
      if(x||y)e.setAttribute('transform','translate('+r1(x*(1-v))+','+r1(y*(1-v))+')');
      if(inizio!==fine)e.setAttribute('opacity',String(r1(100*(inizio+(fine-inizio)*v))/100));
    });
  }
  function entra(p,da,x,y){
    var g=gruppo(p);
    mossa(g,da,da+1250,x,y,0,1);
    return g;
  }
  /* 537 (rifatto il 21 dicembre 2026; l'utente: «L'acqua dovrebbe muoversi sopra non sotto e la rottura così non mi piace»): l'acqua corre nel canale in cima,
     l'arcata di mezzo crolla a blocchi, l'acqua cade dal lato rotto e il tratto verso la città resta asciutto. Schema: i canali veri erano coperti */
  function acquedotto(p){
    var corrente=simbolo('corrente'), d='M-60 110V93', filoni=['',''], k, correnti=[];
    for(k=0;k<18;k++)d+='q7 -4 14 0t14 0';
    forma(corrente,d+'V110Z','#2f7f88',0);
    filo(corrente,d.slice(d.indexOf('V93')+3).replace(/^/,'M-60 93'),2.2,'#d6f0e4');
    for(k=0;k<18;k++)filoni[k%2]+='M'+(-56+k*28)+' '+(k%2?103:98.5)+'h'+(k%2?11:15);
    filo(corrente,filoni[0],1.8,'#8fd0c8');filo(corrente,filoni[1],1.8,'#5fb0ae');
    function acqua(g,id,x,l){
      var c=el('clipPath',{id:pref+'acqua'+id},defs);
      rett(c,x,84,l,23,'#fff');
      var w=gruppo(g);w.setAttribute('clip-path',tinta('acqua'+id));
      correnti.push(usa(w,'corrente',0,0));return w;
    }
    function canale(g,x,l){
      forma(g,'M'+x+' 98H'+(x+l)+'V112H'+x+'Z','bruno');
    }
    forma(p,'M36 244Q110 236 200 243T364 241V420H36Z','oliva',2.6);
    usa(p,'campata',88,0);usa(p,'campata',312,0);
    /* i due monconi: il taglio segue i blocchi, un corso alla volta */
    forma(p,'M144 128H172V139H165V150H169V161H160V173H164V185H161V322H144Z','ombra');
    forma(p,'M256 128H233V137H238V149H230V160H237V172H242V185H239V322H256Z','ombra');
    filo(p,'M144 139H165M144 150H165M144 161H160M144 173H160M144 185H161M256 137H238M256 149H238M256 160H237M256 172H242M256 185H242',1.4,'#8a4d34');
    forma(p,'M142 112H176V120H168V128H142Z','latte');forma(p,'M258 112H228V119H235V128H258Z','latte');
    var verso=acqua(p,'a',34,138), citta=acqua(p,'b',232,134);
    canale(p,32,140);canale(p,232,136);
    verso.parentNode.appendChild(verso);citta.parentNode.appendChild(citta);
    mossa(citta,1700,3000,0,0,1,0);
    /* le macerie, sotto il varco */
    var cumulo=entra(p,1900,0,-16);
    forma(cumulo,'M170 247L176 236 190 238 194 246ZM196 248L199 229 217 232 219 247ZM214 249L222 238 236 241 239 249ZM184 252L190 243 208 246 206 254Z','latte',1.8);
    forma(cumulo,'M180 238L186 227 199 231 197 240ZM204 232L209 221 222 225 220 234ZM228 251L233 243 246 246 244 253ZM157 252L161 245 173 247 172 254Z','ombra',1.8);
    /* il getto dal lato rotto */
    var getto=entra(p,2100,0,0);
    forma(getto,'M150 262Q176 249 214 256Q232 262 208 268Q172 274 150 262Z','#2f7f88',0);
    forma(getto,'M170 94Q190 95 192 124L195 256H176L177 128Q177 112 170 107Z','#2f7f88',0);
    filo(getto,'M170 94Q190 95 192 124L195 256',2.2,'#d6f0e4');
    var righe=filo(getto,'M171 99Q184 101 185 126L189 254M171 104Q180 108 180 130L181 254',2,'#9ed8cf');
    righe.setAttribute('stroke-dasharray','13 9');righe.setAttribute('stroke-linecap','butt');
    /* l'arcata di mezzo, intera, che cede in tre pezzi */
    var pezzi=[['M142 80H181V330H142Z',-3,1000],['M181 80H220V330H181Z',2,1180],['M220 80H258V330H220Z',5,1090]].map(function(q,n){
      var c=el('clipPath',{id:pref+'pezzo'+n},defs);
      forma(c,q[0],'#fff',0);
      var g=gruppo(p), dentro=gruppo(g);
      dentro.setAttribute('clip-path',tinta('pezzo'+n));
      usa(dentro,'campata',200,0);acqua(dentro,'c'+n,144,112);canale(dentro,142,116);
      dentro.appendChild(dentro.childNodes[1]);
      return [g,q[1],q[2],200];
    });
    var prima=-1;
    mosse[indice].push(function(t){
      var v=r1(t*.022%28);
      correnti.forEach(function(e){e.setAttribute('transform','translate('+v+',0)');});
      righe.setAttribute('stroke-dashoffset',r1(-t*.07%22));
      var ora=clamp(t,900,2400);
      if(ora===prima)return;
      prima=ora;
      pezzi.forEach(function(q){
        var u=clamp((ora-q[2])/900,0,1);
        q[0].setAttribute('transform','translate(0,'+r1(120*u*u)+') rotate('+r1(q[1]*u*3)+',200,170)');
        q[0].setAttribute('opacity',String(r1(100*(1-clamp((u-.45)/.55,0,1)))/100));
      });
    });
  }
  function quadro(p,i){
    var g,u;
    if(i===0){
      usa(p,'senato',74,29,.63);
      usa(entra(p,300,-40,0),'cittadino',100,114,.78);
      usa(entra(p,800,40,0),'senatore',300,114,'-.78 .78');
      for(j=0;j<2;j++){
        g=gruppo(p);
        usa(g,'sponda',j?438:-38,0,j?'-1 1':1);
        mossa(g,1600,3200,j?-38:38,0,1,1);
      }
    }else if(i===1){
      usa(p,'porta',0,0);
      forma(p,'M113 330V164A87 84 0 0 1 287 164V330Z','bruno');
      filo(p,'M200 84V310M119 178H281M119 217H281',5,'#be9151');
      usa(entra(p,500,-75,0),'scudo',133,157,.94);
      usa(entra(p,1300,50,0),'mano',406,26,'-1 1');
    }else if(i===2){
      usa(p,'scudo',246,160);
      usa(entra(p,120,0,-18),'rotolo',0,0);
      usa(entra(p,920,-40,0),'mano',0,10);
      usa(entra(p,1450,40,0),'mano',400,37,'-1 1');
    }else if(i===3){
      usa(p,'senato',0,0);
      g=gruppo(p);
      forma(g,'M128 121H272V203L200 230 128 203Z','porpora');
      filo(g,'M135 124V199L200 222 265 199V124',4,'#e4be61');
      usa(g,'rombo',200,165,3);
      mossa(g,1250,3500,-112,0,1,0);
    }else if(i===4){
      usa(p,'senato',19,14,.67);
      usa(p,'porta',173,23,.59);
      usa(entra(p,550,25,0),'re',264,119,1.02);
      usa(entra(p,1650,-24,0),'senatore',97,169,.7);
    }else if(i===5||i===6){
      if(i===6){
        g=entra(p,1200,0,0);
        forma(g,'M43 366V133Q43 48 200 48Q357 48 357 133V366Z','blu',3);
        filo(g,'M51 354V133Q51 56 200 56Q349 56 349 133V354',3,'#daab57');
      }
      for(j=0;j<2;j++){
        g=gruppo(p);usa(g,j?'senatore':'cittadino',j?332:68,163,j?'-.71 .71':.71);
        if(i===6)mossa(g,1500,3500,j?-28:28,0,1,.42);
        else mossa(g,250,1100,j?24:-24,0,.4,1);
      }
      usa(p,'re',200,i===6?116:104,1.09);
      if(i===5)usa(entra(p,1280,0,26),'gesto',200,104,1.09);
    }else if(i===7){
      acquedotto(p);
    }else if(i===8){
      usa(p,'porta',0,0);
      g=gruppo(p);
      usa(g,'cittadino',308,134,.8);usa(g,'cittadino',414,160,.68);
      mossa(g,1100,3800,-90,0,1,0);
      usa(p,'senatore',127,131,.92);
    }else{
      usa(p,'porta',0,0);
      for(j=0;j<2;j++){
        g=gruppo(p);usa(g,'rombo',j?343:57,103);
        mossa(g,1750,2850,j?44:-44,0,0,1);
      }
      usa(gruppo(entra(p,450,0,-25),'translate(233 118) rotate(39)'),'chiave',0,0,.97);
    }
  }
  /* La fotografia del mosaico vero, intera, in una cornice al centro del palco. */
  var FO=GOTI.foto, disegno=0;
  function fotografia(p){
    var y=27-mezzo, a=fondo-54, l=Math.min(a*FO.w/FO.h,largo-24), g=entra(p,150,0,14);
    a=l*FO.h/FO.w;
    el('rect',{x:r1(200-l/2-5),y:r1(y-5),width:r1(l+10),height:r1(a+10),fill:'#382735'},g);
    el('rect',{x:r1(200-l/2-2.5),y:r1(y-2.5),width:r1(l+5),height:r1(a+5),fill:'#e6c069'},g);
    var im=href(el('image',{x:r1(200-l/2),y:r1(y),width:r1(l),height:r1(a),role:'img','aria-label':FO.alt},g),FO.src);
    im.addEventListener('error',function(){im.remove();});
  }
  function credito(p){
    var s=h('span','ig-go-credito',null,p);
    s.appendChild(document.createTextNode('Foto: '));
    [[FO.autore,FO.pagina],[FO.licenza,'https://creativecommons.org/licenses/by-sa/4.0/']].forEach(function(v,k){
      if(k)s.appendChild(document.createTextNode(' · '));
      var a=h('a',null,v[0],s);a.href=v[1];a.target='_blank';a.rel='noopener noreferrer';
    });
    s.appendChild(document.createTextNode(' · ritagliata'));
  }
  quadri.forEach(function(q,i){
    indice=i;mosse[i]=[];
    S.battute.push({anno:q[0],testo:q[2],t:tempo});tempo+=1000*q[4];
    var g=gruppo(radice,'translate(0,'+mezzo+')');
    gruppi.push(g);g.style.display='none';g.setAttribute('data-quadro',i+1);
    if(q[5]==='foto')fotografia(g);else quadro(g,disegno++);
  });
  usa(radice,'fregio',0,0);usa(radice,'fregio',0,fondo-17);
  var titolo=el('text',{x:W/2,y:titoloH*.7,'text-anchor':'middle','class':'ig-go-titolo','font-size':Math.min(33,W/18)},svg);
  var nota=el('text',{x:W/2,y:H-notaH*.3,'text-anchor':'middle','class':'ig-go-nota','font-size':Math.min(22,W/23)},svg);
  nota.textContent=GOTI.schema;
  var lato=S.fuori('ig-go-postilla');
  if(!TEL&&W>600)lato.parentNode.insertBefore(lato,lato.parentNode.querySelector('.ig-comandi'));
  if(POCO)lato.hidden=true;
  indice=-1;S.dura=tempo;
  S.passo=function(t){
    var i=0;
    while(i+1<quadri.length&&t>=S.battute[i+1].t)i++;
    if(i!==indice){
      if(indice>=0)gruppi[indice].style.display='none';
      gruppi[i].style.display='';indice=i;
      titolo.textContent=quadri[i][1];lato.textContent=quadri[i][3];
      nota.textContent=quadri[i][5]?FO.sotto:GOTI.schema;
      if(quadri[i][5])credito(lato);
    }
    var dt=t-S.battute[i].t;
    for(var j=0;j<mosse[i].length;j++)mosse[i][j](dt);
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    quadri.forEach(function(q,i){
      if(!voci[i])return;
      var nome=h('strong','ig-go-nome',q[1]);
      voci[i].insertBefore(nome,voci[i].querySelector('b').nextSibling);
      h('span','ig-go-riserva',' '+q[3],voci[i]);
      if(q[5]){
        var im=h('img','ig-go-foto',null,voci[i]);
        im.width=FO.w;im.height=FO.h;im.alt=FO.alt;im.src=FO.src;
        credito(voci[i]);
      }
    });
    return document.createDocumentFragment();
  };
}

/* Il Colosseo, storia di un luogo. A e B indicano le due parti della ricerca 7 del 21 dicembre 2026. */
var COLOSSEO={
  titolo:'Il Colosseo, storia di un luogo',      // SCHEDE.colosseo
  sotto:'La valle prima dei giochi e dopo l’ultima caccia',      // A 1–3, SCHEDE.colosseo
  invito:'Guarda i quattordici quadri',      // COLOSSEO.quadri
  schema:'Veduta schematica della valle · Da sud',      // MONUMENTI.colosseo, proiezione del disegno
  fonte:'Svetonio, Marziale, Cassio Dione, Teodoreto e Cassiodoro. Lanciani, Colagrossi, Alföldy, Platner e Ashby, Beste e Rea, Parco archeologico del Colosseo, Dizionario Biografico degli Italiani e Ministero della Cultura.',      // A 1–4, B 5–11, SCHEDE.colosseo, dossier colosseo-pubblico-palco §§2–3
  colli:['Velia','Oppio','Palatino','Celio'],      // A 1, SCHEDE.tito e SCHEDE.tempioclaudio, orientamento della valle
  nomi:[
    ['Incrocio','Terreno umido'],      // A 1a, 1c
    ['Il lago','Domus Aurea','Il Colosso'],      // A 2, Svetonio, Nerone 31; Platner e Ashby, voce Domus Aurea, pp. 166-170
    ['Fondazioni'],      // A 3, schema dell’impronta di MONUMENTI.colosseo
    ['L’arena'],      // SCHEDE.colosseo, voce 80
    ['In piedi','Gradinate','Podio','Arena','Colosso','Meta Sudans'],      // SCHEDE.colosseo, SCHEDE.colosso, SCHEDE.metasudans
    ['La parte alta'],      // SCHEDE.colosseo, voce 217, Cassio Dione LXXVIII 25
    ['Il podio'],      // SCHEDE.colosseo, voce 443, dossier §2.9
    ['Le cacce'],      // TAPPE 493, EVENTI.teodorico493
    ['Gradinate vuote','Lastre asportate','Ripari e recinti'],      // SCHEDE.colosseo, voci 523 e VI–IX secolo
    ['Il lato sud'],      // SCHEDE.colosseo, voci 847 e 1349, B 6
    ['La fortezza','La cava','La croce'],      // B 5, 7, 8
    ['Valadier','Stern'],      // B 9
    ['Anello esterno','Il profilo antico']      // B 11, CERTEZZA.colosseo
  ],
  quadri:[
    ['Prima di Nerone','La valle prima dei giochi','Prima di Nerone qui c’è una valle umida, con strade e luoghi di culto.','L’incrocio e le zone umide sono indicativi.',9],      // A 1a, Asciutti 2015, p. 3 e 1c, Lanciani 1897, p. 369
    ['Dopo il 64','La reggia di Nerone','Dopo l’incendio del 64 Nerone costruisce la Domus Aurea, una reggia immensa. Nella valle fa scavare un lago, che Svetonio paragona a un mare.','Il palazzo era sul colle Oppio, il Colosso nel vestibolo sulla Velia. Attorno al lago c’erano altri edifici, campi, vigne e boschi. Forme e posizioni sono indicative.',14],      // Svetonio, Nerone 31; Platner e Ashby, voce Domus Aurea, pp. 166-170 (il palazzo guarda a sud, facciate a colonnati); Parco archeologico del Colosseo, Domus Aurea
    ['Vespasiano','Dove c’era il lago','Vespasiano fa costruire l’anfiteatro dove c’era il lago. Forse lo paga col bottino di guerra.','Del bottino parla un’iscrizione che Alföldy ha ricostruito dai fori dei chiodi. Il palazzo sull’Oppio resta: brucia nel 104 e Traiano vi costruisce sopra le sue terme.',12],      // A 2–3, Marziale, Spettacoli 2, Svetonio, Vespasiano 9, Alföldy 1995, pp. 209 e 213
    ['80','L’inaugurazione','Tito inaugura l’Anfiteatro Flavio, il nostro Colosseo. Per l’occasione fa costruire anche le terme sul colle Oppio.','Cassio Dione racconta che l’arena fu riempita d’acqua. Svetonio colloca la battaglia navale altrove.',12],      // SCHEDE.colosseo e SCHEDE.tito, voci 80, A 4, Cassio Dione LXVI 25 e Svetonio, Tito 7
    ['Il pubblico','Chi siede vicino all’arena?','I senatori siedono sul podio, a pochi passi dall’arena. La capienza stimata è di circa 45.000 persone sedute e altre 5.000 in piedi.','Il palco imperiale era a nord o a sud? Le fonti divergono. La folla è indicativa.',12],      // SCHEDE.colosseo, Hülsen in Platner e Ashby, Beste e Rea 2022, dossier §§2–3, SCHEDE.colosso 128
    ['217','Un fulmine sulla cima','Un fulmine colpisce il Colosseo e la parte alta prende fuoco. I restauri durano più di vent’anni.','Il disegno indica la parte alta. Non conosciamo l’estensione esatta dei danni.',10],      // SCHEDE.colosseo, voce 217, dossier §§2.1 e 2.2, Cassio Dione LXXVIII 25
    ['V secolo','Gli ultimi gladiatori','Teodoreto racconta che Onorio vietò i combattimenti dei gladiatori, senza dire in quale anno. Secondo G. Ville finirono fra il 434 e il 438.','Dopo i terremoti si riparano l’arena e il podio.',12],      // SCHEDE.colosseo, voci inizio del V secolo, 443, 484 o 508, dossier §§2.9 e 3
    ['523','Le ultime cacce documentate','Anche senza gladiatori, la gente torna al Colosseo per le cacce agli animali. L’ultima testimonianza risale al regno di Teodorico.','Non sappiamo quante persone assistessero ancora agli spettacoli.',10],      // TAPPE 493, EVENTI.teodorico493, SCHEDE.colosseo 523, Cassiodoro, Variae V 42
    ['VI–IX secolo','Si abita al Colosseo','Dove sono state tolte le lastre di travertino sorgono ripari, stalle e recinti. Almeno dal IX secolo qui si abita stabilmente.','Terra, blocchi ed erba nell’arena sono uno schema. Anche i ripari e la loro posizione sono indicativi.',12],      // SCHEDE.colosseo, voci fine del VI secolo e VI–IX secolo, scavi del Parco
    ['847 e 1349','Quando cadde il lato sud?','Il lato sud non cadde in un giorno. Secondo il Parco archeologico i crolli iniziano già fra il VI e il VII secolo.','L’847 è un’ipotesi. Il 1349 è la data tradizionale, ma la lettera di Petrarca non nomina il Colosseo.',12],      // B 6, 11, Colagrossi pp. 163–164, SCHEDE.colosseo, TAPPE 852, EVENTI.leonina852
    ['1130–1749','La fortezza e la cava','Nel 1130 è una fortezza dei Frangipane. Nel 1452 un solo appaltatore porta via 2.522 carri di travertino.','Nel 1749 si alza una croce al centro dell’arena.',13],      // B 5, 7 e 8, Colagrossi pp. 149–150 e 221–222, Lanciani p. 375
    ['XIX–XX secolo','Due speroni di mattoni','Nell’Ottocento due speroni di mattoni fermano i crolli. Negli anni Trenta del Novecento spariscono la base del Colosso e la Meta Sudans.','Per le demolizioni le fonti danno il 1933 o il 1936. Strada e scavi sono schematici.',12],      // B 9–10, Catini, Dizionario Biografico, Parco e MiC, SCHEDE.colosso e SCHEDE.metasudans
    ['Oggi','Che cosa manca?','L’anello esterno resta intero solo a nord. A sud mancano i due corridoi esterni.','Il tratteggio mostra il profilo antico. Gli ambienti sotto l’arena sono schematici.',10],      // B 9 e 11, Lanciani p. 377, Parco, Ambulacri meridionali, SCHEDE.colosseo 1349
    ['Dal vero','Il Colosseo di oggi','Quasi la stessa vista, dal vero. In fondo c’è l’anello esterno ancora intero, davanti il lato sud, più basso. A destra lo sperone di Stern.','Fotografia aerea del 2017.',11,'foto']      // chiesto dall'utente il 21 dicembre 2026; fotografia guardata
  ],
  foto:{src:'img/infografiche/colosseo-oggi.jpg',sotto:'Fotografia · Da sud',autore:'Aeroshot.it',licenza:'CC BY-SA 4.0',
    alt:'Il Colosseo dall’alto, da sud: davanti il lato più basso, in fondo l’anello esterno intero, a destra lo sperone di mattoni.',
    pagina:'https://commons.wikimedia.org/wiki/File:Foto_aerea_del_Colosseo.jpg'}
};
function disegnaColosseo(svg,S,W,H){
  var Q=COLOSSEO.quadri, nomi=COLOSSEO.nomi, D=el('defs',{},svg), pref='ig-cl-', pi=Math.PI;
  var vino='#792437', terra='#76513b', chiaro='#ffedcb', bruno='#49332d';
  var testa=clamp(.104*W,33,54), piede=clamp(.075*W,25,39), altezza=H-testa-piede;
  var scala=Math.min(W/1000,altezza/800), piccolo=scala<.55, tempo=1300;
  function gruppo(p,tr){return el('g',tr?{transform:tr}:{},p);}
  function simbolo(id){return el('g',{id:pref+id},D);}
  function usa(p,id,x,y,k){
    var tr=x!=null?{transform:'translate('+x+' '+y+') scale('+(k||1)+')'}:{};
    return href(el('use',tr,p),'#'+pref+id);
  }
  function tinta(c){return !c?'none':c.charAt(0)==='#'?c:'url(#'+pref+c+')';}
  function forma(p,d,c,s,w,tratti){
    var a={d:d,fill:tinta(c),stroke:tinta(s),'stroke-width':w||1,'stroke-linejoin':'round'};
    if(tratti)a['stroke-dasharray']=tratti;
    return el('path',a,p);
  }
  function filo(p,d,s,w,tratti){return forma(p,d,null,s,w,tratti);}
  function ovale(p,x,y,a,b,c,s,w){
    return el('ellipse',{cx:r1(x),cy:r1(y),rx:r1(a),ry:r1(b),fill:tinta(c),stroke:tinta(s),'stroke-width':w||1},p);
  }
  function testo(p,x,y,s,c,dim){
    var t=el('text',{x:x,y:y,'text-anchor':'middle','class':'ig-cl-'+c,'font-size':r1(dim)},p);
    t.textContent=s;return t;
  }
  function gradiente(id,lista){
    var g=el('linearGradient',{id:pref+id},D);
    lista.split(' ').forEach(function(c,i,v){el('stop',{offset:i/(v.length-1),'stop-color':'#'+c},g);});
  }
  gradiente('pietra','ae9070 e5c499 f5e4c2 d2ac83 a17c57 82634c');
  gradiente('cima','bd885c f7e4c5 fff0cd d6b890');
  gradiente('laterizio','83513d c68b61 ba7654 73422e');
  gradiente('sabbia','cb9356 f4cd87 e6b574');
  gradiente('terra','97714e ce9e69 deba89 a77f58');
  gradiente('acqua','658e87 93b4a1 7faca2 517d7b');
  var valle=gruppo(svg,'translate('+r1((W-1000*scala)/2)+' '+r1(testa+(altezza-800*scala)/2)+') scale('+scala+')');
  var fondo=gruppo(valle), quadri=[], mosse=[], indice=-1;
  /* Pendici indicative. I quattro nomi restano fermi anche quando cambia la sagoma dell’edificio. */
  var campo=el('radialGradient',{id:pref+'campo',r:'.5'},D);
  ['#e1c98d','#efdfba','#f7f0df'].forEach(function(c,i){el('stop',{offset:[0,.73,1][i],'stop-color':c,'stop-opacity':i===2?0:.62},campo);});
  ovale(fondo,506,424,530,380,'campo');
  function colle(tr){
    var g=gruppo(fondo,tr);
    var d='M0 0H415Q389 69 307 74C198 81 205 133 117 151Q38 165 0 215Z';
    for(var i=0;i<5;i++){
      var r=1-i*.116;
      forma(g,d,i?null:'#949d66','#8e7c4c',i?2.5:1.6).setAttribute('transform','scale('+r+')');
    }
    g.setAttribute('opacity','.22');
  }
  colle('translate(0 0)');colle('translate(1000 0) scale(-1.43 1.15)');
  colle('translate(0 800) scale(.93 -2.35)');colle('translate(1000 800) scale(-1.22 -1.26)');
  var vetro=el('linearGradient',{id:pref+'margini'},D);
  [0,.059,.941,1].forEach(function(x,j){el('stop',{offset:x,'stop-color':'#fff','stop-opacity':j===0||j===3?0:1},vetro);});
  var bordo=el('mask',{id:pref+'velo',maskUnits:'userSpaceOnUse',x:0,y:0,width:1000,height:800},D);
  forma(bordo,'M0 0H1000V800H0Z','margini');
  fondo.setAttribute('mask',tinta('velo'));
  var orli=vetro.cloneNode(true);
  orli.setAttribute('id',pref+'orli');orli.setAttribute('x2','0');orli.setAttribute('y2','1');D.appendChild(orli);
  var sfuma=el('mask',{id:pref+'pendici',maskUnits:'userSpaceOnUse',x:0,y:0,width:1000,height:800},D);
  forma(sfuma,'M0 0H1000V800H0Z','orli');
  var pendici=gruppo(valle);
  pendici.setAttribute('mask',tinta('pendici'));pendici.appendChild(fondo);
  /* Stessa proiezione per tutte le epoche. Unità in metri, asse lungo orizzontale, sud in basso. */
  function punto(x,z,h){return [r1(522+x*3.34),r1(437+z*2.482-(h||0)*2.235)];}
  function ell(r,h,a,b){return punto(r*Math.cos(a),(b==null?r-16:b)*Math.sin(a),h);}
  function xy(q){return q[0]+' '+q[1];}
  function pol(v){return 'M'+v.map(xy).join('L')+'Z';}
  function giro(p,r,h,c,s,w){return ovale(p,522,punto(0,0,h)[1],3.34*r,2.482*(r-16),c,s,w);}
  function arco(r,h,a,b,z){
    var x=xy(ell(r,h,a,z)),y=xy(ell(r,h,b,z));
    return 'M'+x+'A'+r1(3.34*r)+' '+r1(2.482*(z==null?r-16:z))+' 0 0 '+(a<b?1:0)+' '+y;
  }
  function striscia(r,h,s,k,a,b,z){
    return arco(r,h,a,b,z)+'L'+arco(s,k,b,a,z).slice(1)+'Z';
  }
  function raggiera(n,r,h,s,k,da,a){
    var d='';
    for(var j=da;j<=a;j++)d+='M'+xy(ell(r,h,j*pi/n))+'L'+xy(ell(s,k,j*pi/n));
    return d;
  }
  function segna(p,x,y,X,Y,s){
    var d='M'+x+' '+y+'L'+X+' '+(Y+(Y>y?-32:11));
    filo(p,d,'#fff5dc',6);filo(p,d,vino,2.7);ovale(p,x,y,6,6,vino,chiaro,2.4);
    nome(p,X,Y,s);
  }
  function nome(p,x,y,s){return testo(p,x,y,s,'nome',piccolo?37:30);}
  /* Acqua e strade sono schemi. Nessun fabbricato è localizzato nella valle del primo quadro. */
  var umido=simbolo('umido'), lago=simbolo('lago'), edifici=simbolo('case'), anello=simbolo('fondazioni');
  forma(umido,'M445 238Q539 271 737 206Q893 202 732 303T465 326Q395 261 445 238ZM258 556Q338 479 412 540T611 543Q675 560 592 603T341 612Q242 635 258 556Z','#acc1a2','#98ad8d',3);
  forma(umido,'M465 271Q530 294 639 269Q698 311 590 319T505 315Q461 304 465 271ZM303 569Q367 549 417 576T520 581Q464 612 344 595Z','acqua');
  var via='M134 486Q270 457 490 410T962 314M270 96Q388 291 490 410T785 709';
  filo(umido,via,'#b49565',24);filo(umido,via,'#f1dfb5',18);
  var erba=simbolo('erba');
  forma(erba,'M-27 4L-39 -7 -19 -2 -22 -14 -8 -6 -3 -20 2 -4 17 -16 15 -4 33 -8 19 2Z','#899050');
  filo(erba,'M-29 5L-9 1 11 4 29 1','#66743d',3);
  [[283,303],[435,337],[623,310],[706,242],[296,590],[419,608],[575,581],[313,203]].forEach(function(u){usa(umido,'erba',u[0],u[1]);});
  var costa='M197 375C210 303 274 210 453 212C579 212 627 168 744 236S890 430 792 483C635 571 720 627 486 620S163 552 197 375Z';
  /* 21 dicembre 2026 (l'utente: «Migliora la qualità del Lago», «la Domus Aurea non gliela costruisci di fianco?»): sponda, acqua profonda al centro, riflessi */
  var fondale=el('radialGradient',{id:pref+'fondale',cx:'.52',cy:'.56',r:'.62'},D);
  ['#2f6f7b','#47898f','#74aca6','#a9cfbb'].forEach(function(k,i){el('stop',{offset:[0,.45,.82,1][i],'stop-color':k},fondale);});
  var specchio=gruppo(lago,'translate(26 66) scale(.95 .9)');
  filo(specchio,costa,'#8b9a58',34).setAttribute('opacity','.35');
  filo(specchio,costa,'#9aa565',22).setAttribute('opacity','.7');
  forma(specchio,costa,'fondale','#e9d8ac',11);filo(specchio,costa,'#8d7a4d',2);
  var onde=['','',''];
  for(var j=0;j<34;j++){
    var ox=248+j*173%470, oy=262+j*97%318, ol=16+j*7%22;
    onde[j%3]+='M'+ox+' '+oy+'q'+ol+' -6 '+2*ol+' 0t'+2*ol+' 0';
  }
  filo(specchio,onde[0],'#cfe6da',2.6).setAttribute('opacity','.75');filo(specchio,onde[1],'#22606b',2.4).setAttribute('opacity','.4');filo(specchio,onde[2],'#f3fbef',2).setAttribute('opacity','.6');
  var riflessi='';
  for(j=0;j<15;j++)riflessi+='M'+(556+j*13)+' '+(229+Math.abs(j-6)*1.6)+'v'+(20+j*11%21);
  filo(specchio,riflessi,'#f6e6c0',5).setAttribute('opacity','.33');
  var casa=simbolo('casa');
  /* 21 dicembre 2026: portici a colonne e palazzi a due piani al posto delle casette («aedificiis ad urbium speciem», Svetonio, Nerone 31); forme schematiche */
  forma(casa,'M-46 6V-21H46V6Z','#8d6149',terra,1.6);
  filo(casa,'M-41 6V-21M-27 6V-21M-14 6V-21M0 6V-21M14 6V-21M27 6V-21M41 6V-21',chiaro,5);
  forma(casa,'M-50 -21H50V-27H-50ZM-50 6H50V11H-50Z',chiaro,terra,1.4);
  forma(casa,'M-54 -27L-41 -41H41L54 -27Z','#af6241',terra,1.8);
  filo(casa,'M-27 -40L-36 -28M-9 -40L-12 -28M9 -40L12 -28M27 -40L36 -28','#db9e6d',2.2);
  var palazzo=simbolo('palazzo');
  forma(palazzo,'M-33 6V-52H33V6Z','#f0d7b4',terra,1.8);
  forma(palazzo,'M-29 6V-15H29V6ZM-24 -45H-16V-31H-24ZM-9 -45H-1V-31H-9ZM5 -45H13V-31H5ZM19 -45H27V-31H19Z','#7a5241');
  filo(palazzo,'M-27 6V-15M-13 6V-15M0 6V-15M13 6V-15M27 6V-15',chiaro,5);
  forma(palazzo,'M-37 -16H37V-22H-37ZM-37 6H37V11H-37Z',chiaro,terra,1.4);
  forma(palazzo,'M-40 -52L-28 -65H28L40 -52Z','#af6241',terra,1.8);
  /* il parco: alberi e filari, e gli edifici minori sparsi (Platner e Ashby, p. 169) */
  var tronchi='',chiome='',luci='';
  [[62,330],[88,350],[176,470],[60,610],[92,640],[250,735],[275,722],[393,748],[528,752],[545,740],[676,725],[800,690],[826,676],[790,300],[960,390],[945,520],[968,545],[905,265],[482,214],[505,226],[395,226],[372,240]].forEach(function(q){
    tronchi+='M'+q[0]+' '+q[1]+'v-15';
    chiome+='M'+(q[0]-15)+' '+(q[1]-20)+'a15 17 0 1 1 30 0a15 12 0 1 1 -30 0Z';luci+='M'+(q[0]-8)+' '+(q[1]-26)+'a9 9 0 0 1 11 -6';
  });
  var filari='';
  for(j=0;j<6;j++)filari+='M'+(868+j*17)+' '+(612+j*3)+'l-22 58';
  filo(edifici,filari,'#7f8f4a',8,'7 4');
  filo(edifici,tronchi,'#76513b',5);forma(edifici,chiome,'#7d9150','#56683a',1.6);filo(edifici,luci,'#b9c583',4);
  [[886,338],[912,470],[868,585],[735,668],[606,712],[462,716],[325,692],[196,640],[128,552],[118,392]].forEach(function(u,k){usa(edifici,k%3===1?'palazzo':'casa',u[0],u[1],.86);});
  /* il palazzo sull'Oppio, rivolto a sud, con le due ali e la corte a trapezio; il vestibolo col Colosso sulla Velia: pianta e alzato a schema */
  var reggia=simbolo('reggia'), vestibolo=simbolo('vestibolo');
  function ala(p,x,w,y,h,passo){
    var u='';
    for(var k=x+7;k<x+w-3;k+=passo)u+='M'+k+' '+(y+h)+'V'+y;
    forma(p,'M'+x+' '+(y+h)+'V'+y+'H'+(x+w)+'V'+(y+h)+'Z','#855a43',terra,1.4);filo(p,u,chiaro,5);
    forma(p,'M'+(x-4)+' '+y+'H'+(x+w+4)+'V'+(y-8)+'H'+(x-4)+'ZM'+(x-4)+' '+(y+h)+'H'+(x+w+4)+'V'+(y+h+6)+'H'+(x-4)+'Z','#fff1d2',terra,1.3);
  }
  function falda(p,x,w,y,h){forma(p,'M'+(x-8)+' '+y+'L'+(x+10)+' '+(y-h)+'H'+(x+w-10)+'L'+(x+w+8)+' '+y+'Z','#b5673f',terra,1.6);filo(p,'M'+(x+6)+' '+(y-h+3)+'H'+(x+w-6),'#e3a878',2.4);}
  forma(reggia,'M556 196H978V206H556Z','#c9a877',terra,1.4);
  forma(reggia,'M690 190L722 146H812L844 190Z','#e8d3a6',terra,1.4);
  falda(reggia,718,98,100,16);forma(reggia,'M722 146V100H812V146Z','#f0d7b4',terra,1.6);
  forma(reggia,'M751 146V121Q767 103 783 121V146ZM730 128V112H742V128ZM792 128V112H804V128Z','#7a5241');
  ala(reggia,722,28,122,24,12);ala(reggia,784,28,122,24,12);
  forma(reggia,'M690 190V134L722 116V146ZM844 190V134L812 116V146Z','#c79f73',terra,1.4);
  falda(reggia,564,126,134,20);falda(reggia,844,126,134,20);
  ala(reggia,564,126,150,40,15);ala(reggia,844,126,150,40,15);
  forma(reggia,'M564 142V134H690V142ZM844 142V134H970V142Z','#f0d7b4',terra,1.2);
  falda(vestibolo,150,196,122,15);ala(vestibolo,150,196,130,28,15);
  forma(vestibolo,'M138 214L150 164H346L358 214Z','#efdcb2',terra,1.4);
  usa(vestibolo,'statua',134,-56,.86);
  forma(vestibolo,'M226 214V204H262V214Z','#d4b28b',terra,1.4);
  ala(vestibolo,128,78,196,24,14);ala(vestibolo,290,78,196,24,14);
  giro(anello,94,0,'#a88053',terra,2);giro(anello,94,3,'pietra',terra,1.6);
  giro(anello,82,3,'#e4d1ad',terra,2);filo(anello,raggiera(40,82,3,94,3,0,79),'#af885e',1.5);
  /* L’anello pavimentato e la parte da cui si asportano le lastre. */
  var suolo=simbolo('suolo'), lastre=simbolo('lastre'), cava=simbolo('cava');
  giro(suolo,111.5,0,'#ebdbb9','#a88b65',2);
  [99,105,110.8].forEach(function(r){giro(suolo,r,0,null,'#bea47a');});
  filo(suolo,raggiera(64,94,0,111,0,0,127),'#bea47a',1);
  var cippi='',ombre='';
  for(j=0;j<40;j++){
    var pos=xy(ell(110.8,0,j*pi/20));
    cippi+='M'+pos+'v-6h3v6Z';ombre+='M'+pos+'l11 3 3 -2 -10 -3Z';
  }
  forma(lastre,ombre,'#b6956a');forma(lastre,cippi,chiaro,terra);
  forma(cava,striscia(111.5,0,79,0,0,pi),'terra','#b38b63');
  var chiazze='';
  for(j=0;j<45;j++)if(j%7<3&&(j<13||j>32))chiazze+=striscia(111,0,j%2?100:94,0,j*pi/45,(j+1)*pi/45);
  forma(cava,chiazze,'#ead2a9','#957650',1.2);
  filo(cava,raggiera(50,96,0,111,0,0,50),'#ac8155',.95);
  /* Gradinate, podio e arena. I tratti colorati del pubblico non corrispondono a singoli posti. */
  var conca=simbolo('conca'), gente=simbolo('gente'), prima=simbolo('prima'), portico=simbolo('portico');
  giro(conca,94,0,'#946d50');giro(conca,94,48.5,'pietra',terra,1.8);giro(conca,85,48.5,'#977254',terra);
  giro(conca,85,37.5,'#dab184');giro(conca,75,37.5,'#856141');
  filo(conca,raggiera(40,94,48.5,85,48.5,40,80)+raggiera(40,85,37.5,75,37.5,40,80),'#907055',1.2);
  function sedili(r,h,s,k,n,p){
    var linee='',folla='';
    for(var i=0;i<n;i++){
      var a=r+(s-r)*i/n,b=h+(k-h)*i/n;
      linee+=arco(a,b,0,pi)+arco(a,b,pi,2*pi);
      folla+=arco(a-.35,b,0,pi)+arco(a-.35,b,pi,2*pi);
    }
    giro(conca,r,h,'#ecd0a3',terra);
    filo(conca,linee,'#ab865e',1.3);
    giro(conca,s,k,'#966f55',terra);
    filo(p,folla,'#5c3c31',3.3,'2.7 2 3 2.4 2.6 2 2 2.3');
    filo(p,folla,'#f8deb4',1.7,'1.8 7 3 11 2 4 2 3');
    filo(p,folla,'#843b37',1.7,'1 13 1 11 2 10');
    var scale='',varchi='';
    for(i=0;i<24;i++){
      var u=i*pi/12;
      scale+=striscia(r,h,s,k,u-.017,u+.017);
      if(i%2===0)varchi+='M'+xy(ell(r-3,h-3,u))+'m-5 2v-5q5 -7 10 0v5Z';
    }
    [conca,p].forEach(function(g){forma(g,scale,'#ddc39c','#936f49',.9);forma(g,varchi,bruno);});
  }
  sedili(75,33.5,61,20.5,8,gente);sedili(61,17.5,49.2,6.3,10,prima);
  giro(conca,49.2,5.4,'#e5c597');giro(conca,43,4.4,'#84553f',chiaro,2);giro(conca,43,1.2,'sabbia','#925837');
  for(j=0;j<5;j++)giro(prima,48.6-j*1.1,5.2-j*.19,null,'#563c30',2.9).setAttribute('stroke-dasharray','3 5 4 6');
  filo(portico,raggiera(40,76.2,37.5,76.2,45.7,40,80),chiaro,4.5);
  forma(portico,striscia(76.2,45.7,76.2,48,pi,2*pi),'#bb855c',terra);
  forma(portico,striscia(94,48.5,76.2,48,pi,2*pi),'cima',terra);
  filo(portico,raggiera(40,76.2,48,94,48.5,40,80),'#bb946b',1.1);
  /* Tetto piano nella veduta dei giochi. */
  var tetto=simbolo('tetto'), cima=simbolo('cimaPiena');
  forma(tetto,striscia(94,48.5,76.2,48,0,pi),'cima',terra);
  filo(tetto,raggiera(40,76.2,48,94,48.5,0,40),'#b68c64',1.1);
  [79,83,87].forEach(function(r){
    giro(cima,r,49,null,'#684639',5.3).setAttribute('stroke-dasharray','3 4 3 5 3 3');
    giro(cima,r,50.2,null,'#382b29',3.3).setAttribute('stroke-dasharray','3 4 3 5 3 3');
    giro(cima,r,48.7,null,chiaro,2.4).setAttribute('stroke-dasharray','3 12 3 4 2 11');
  });
  /* Le arcate di ciascuna fascia sono riunite per colore. I due corridoi si possono togliere separatamente. */
  function facciata(id,r,z,f,g,n,interrotta){
    var p=simbolo(id), d=pi/40;
    [[0,12.8,7.05],[14,24.8,6.45],[26,37,6.4]].slice(0,n).forEach(function(q,k){
      var a=f,b=g;
      if(interrotta){if(!f)b-=k*2;else a+=k*2;}
      var h=q[0],H=q[1], archi='',bordi='',spalle='',pilastri='',basi='';
      forma(p,striscia(r,h,r,H,a*d,b*d,z),n===3?'pietra':'laterizio',terra,1.3);
      for(var i=a;i<b;i++){
        var u=(i+.5)*d,v=2.1/Math.hypot(r*Math.sin(u),z*Math.cos(u)), m=h+.6;
        function posto(t,y){return xy(ell(r,y,t,z));}
        var lato=posto(u-v,m+q[2]-2.1);
        var curva='M'+posto(u-v,m)+'L'+lato+'C'+posto(u-v,m+q[2]+.7)+' '+posto(u+v,m+q[2]+.7)+' '+posto(u+v,m+q[2]-2.1)+'L'+posto(u+v,m);
        archi+=curva+'Z';bordi+=curva;
        spalle+='M'+posto(u-v,m)+'L'+lato+'L'+posto(u-.64*v,m+q[2]-2.5)+'L'+posto(u-.64*v,m)+'Z';
        pilastri+='M'+posto(i*d,h+.4)+'L'+posto(i*d,H-.5);
        basi+=striscia(r,H-1.6,r,H-.6,i*d-.006,i*d+.006,z);
      }
      filo(p,bordi,n===3?chiaro:'#dfb486',4);
      forma(p,archi,bruno,terra,.8);forma(p,spalle,'#916648');
      filo(p,pilastri,'#926d49',3.3);filo(p,pilastri,'#efd5ac',1.8);forma(p,basi,chiaro);
      forma(p,striscia(r,H,r,H+1.2,a*d,b*d,z),'#debe8c',terra,1.3);
      filo(p,arco(r,H+1.2,a*d,b*d,z),chiaro,1.8);
    });
    if(n===3){
      var a=f+(interrotta&&f?6:0),b=g-(interrotta&&!f?6:0), fori='',lesene='';
      forma(p,striscia(r,38.2,r,48.5,a*d,b*d,z),'pietra',terra,1.4);
      for(var i=a;i<b;i++){
        var v=(i+.5)*d;
        lesene+='M'+xy(ell(r,38.3,i*d))+'L'+xy(ell(r,48,i*d));
        if(i%2===0)fori+=striscia(r,40.2,r,43.6,v-.013,v+.013);
      }
      filo(p,lesene,chiaro,2.4);forma(p,fori,'#654633');
      filo(p,arco(r,47.5,a*d,b*d),'#9d744c',2);filo(p,arco(r,48.5,a*d,b*d),chiaro,3);
    }
    return p;
  }
  facciata('esterno',94,78,0,40,3);
  facciata('destra',94,78,0,15,3,true);facciata('sinistra',94,78,25,40,3,true);
  facciata('secondo',87,72,0,40,2);
  var interno=facciata('interno',75,59,0,40,2);
  forma(interno,striscia(75,26,71,30,0,pi),'pietra',terra);
  filo(interno,raggiera(40,75,26,71,30,0,40),terra,1);
  var galleria=simbolo('galleria'), vuoti='';
  forma(galleria,striscia(87,26,75,33.5,0,pi),'cima',terra,1.4);
  for(j=0;j<40;j+=2)vuoti+=striscia(85,26,80,30,j*pi/40+.012,(j+1)*pi/40-.012);
  forma(galleria,vuoti,'#76503a');
  filo(galleria,raggiera(40,87,26,75,33.5,0,40),terra);
  var scudi=simbolo('scudi'),dischi='';
  for(j=1;j<40;j+=2)dischi+='M'+xy(ell(94,42,(j+.5)*pi/40))+'m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z';
  forma(scudi,dischi,'#a4793c','#63442e');
  var profilo=simbolo('profilo');
  filo(profilo,arco(94,48.5,0,pi),'#fff4db',6);filo(profilo,arco(94,48.5,0,pi),vino,2.8,'10 6');
  filo(profilo,arco(94,0,0,pi),vino,2.4,'10 6');
  var taglio=simbolo('taglio');
  filo(taglio,arco(94,48.5,9*pi/40,31*pi/40),chiaro,6);
  filo(taglio,arco(94,48.5,9*pi/40,31*pi/40),vino,2.7,'9 6');
  /* I due riferimenti ai margini della valle seguono le posizioni del modello nel sistema locale. */
  var base=simbolo('base'), statua=simbolo('statua'), fontana=simbolo('fontana'), acqua=simbolo('rivoli');
  function ombra(p,x,y,w){ovale(p,x,y,w,w*.28,'#654025').setAttribute('opacity','.22');}
  ombra(base,148,325,42);
  forma(base,'M105 323L128 315 164 322 144 334Z','#d4b28b',terra);
  forma(base,'M115 324V309H139V324Z','#cfa578',terra);
  forma(base,'M115 309L125 304 148 304 139 309Z',chiaro,terra);
  forma(base,'M139 309L148 304V318L139 324Z','#956340',terra);
  forma(statua,'M118 308L122 277 116 257 107 272 103 269 112 248 122 244 124 237 132 237 135 245 144 247 149 265 155 259 158 262 148 276 140 261 136 277 142 306 137 307 128 285 123 308Z','#547260','#313f35',2);
  filo(statua,'M122 302L127 278 124 263 120 254M129 255L140 252M107 271L103 308','#c59754',2.4);
  ovale(statua,128,234,7,8,'#5b7562','#473f30',1.8);ovale(statua,157,257,5,5,'#aa8046',terra);
  filo(statua,'M117 234H121M119 225L123 229M128 221V226M137 225L133 229M139 234H135','#84603d',2.4);
  ombra(fontana,194,568,48);
  ovale(fontana,176,565,28,17,'#e1c59e',terra,2);
  forma(fontana,'M164 564Q176 572 188 564L185 550 180 523Q176 518 172 523L167 550Z','#b56e47',terra,2);
  filo(fontana,'M166 550Q176 555 186 550M171 537Q176 541 181 537',terra,1.9);
  ovale(acqua,176,565,23,13,'#6d9e95');
  forma(acqua,'M164 564Q176 572 188 564L185 550 180 523Q176 518 172 523L167 550Z',chiaro,terra,1.5);
  filo(acqua,'M176 523L173 561M179 529L182 557','#6aa0a0',2);
  /* Lo spoglio, i ripari, la vegetazione e i materiali a terra sono indicativi. */
  var pietra=simbolo('blocco'), detriti=simbolo('detriti'), ripari=simbolo('ripari'), zolle=simbolo('zolle');
  forma(pietra,'M0 0V-7L5 -12H24V-5L18 0Z','#b59165',terra,1.2);
  forma(pietra,'M0 -7L5 -12H24L18 -7Z',chiaro,terra);
  filo(pietra,'M18 -7V0',terra,1);
  giro(zolle,43,1.2,'terra',terra);
  var terraNuda='',chiazzeErba='';
  for(j=0;j<38;j++){
    var a=j*2.4, r=8+((j*23)%32);
    terraNuda+='M'+xy(ell(r,0,a,.58*r))+'l13 3 6 -4 -10 -3Z';
    if(j%4===0)chiazzeErba+='M'+xy(ell(r,0,a,.58*r))+'l-11 -7 8 2 3 -8 3 9 11 -3 -5 8Z';
  }
  forma(zolle,terraNuda,'#b38959');forma(zolle,chiazzeErba,'#757d40');
  [[458,405],[541,466],[568,411],[590,452],[425,435]].forEach(function(q){usa(zolle,'blocco',q[0],q[1],.81);});
  [[379,641],[419,646],[602,643],[636,635],[398,660],[690,626],[657,630]].forEach(function(q){usa(detriti,'blocco',q[0],q[1]);});
  var capanna=simbolo('capanna');
  forma(capanna,'M-27 0V-19H25V0L9 6Z','#92643b','#543827',2);
  forma(capanna,'M-16 -25L10 -34 39 -12 12 -5 -35 -10Z','#9a733d','#513b28',2.5);
  forma(capanna,'M-16 -25L10 -34 39 -12 12 -5Z','#b68c50','#6b4828',1.8);
  filo(capanna,'M-26 -13L-16 -23 -6 -11M4 -13L-10 -25M12 -26L24 -16M2 -28L15 -15','#dbb976',2);
  forma(capanna,'M-9 2V-8H0V4Z',bruno);
  usa(ripari,'capanna',486,658,.92);usa(ripari,'capanna',544,659,.77);
  filo(ripari,'M570 634V656M584 637V659M600 632V655M613 629V651M570 641L584 645 613 637M570 649L584 653 613 645','#663d23',3.6);
  /* I segni dello spoglio interrompono le file di marmo. Gli ipogei sono uno schema, senza misure di scavo. */
  var spoglio=simbolo('spoglio'),scavi=simbolo('scavi'),scalini='',pareti='',ombreScavo='',soglie='';
  for(j=0;j<52;j++){
    var angolo=j*pi/26;
    scalini+=striscia(74,33,49,6,angolo,angolo+.114);
    if(j%4!==0)pareti+=striscia(72,31,50,7,angolo,angolo+.028);
    if(j%3!==0)soglie+=striscia(60,17,56,13,angolo,angolo+.11);
  }
  forma(spoglio,scalini,'#b68c64',terra,1.3);
  forma(spoglio,pareti,'#e1bf92','#976a4e',1.3);
  forma(spoglio,soglie,'#75503e',terra);
  giro(scavi,43,2,'#674837','#dcb98a',3);
  for(j=-4;j<=4;j++){
    var y=433+j*13, dx=126*Math.sqrt(1-j*j/24);
    ombreScavo+='M'+r1(522-dx)+' '+y+'h'+r1(2*dx);
    for(var k=-3;k<=3;k++)if(Math.abs(k*30)<dx-14)ombreScavo+='M'+(522+30*k)+' '+y+'v8';
  }
  filo(scavi,ombreScavo,'#b4805e',6);filo(scavi,ombreScavo,'#e2bc8c',2.4);
  filo(scavi,'M395 433H649','#49362c',11);
  /* Segni narrativi: fuoco, animali, muro dei Frangipane, trasporto, croce, speroni. */
  var fuoco=simbolo('fuoco');
  forma(fuoco,'M-30 0Q-43 -19 -23 -45Q-25 -22 -12 -30Q3 -44 -7 -76Q14 -61 14 -35Q33 -45 27 -57Q56 -19 30 0Z','#b34123','#8f331e',2);
  forma(fuoco,'M-17 0Q-29 -15 -10 -24L-7 -9Q8 -21 8 -40Q30 -6 14 0Z','#ffbf48');
  var orso=simbolo('orso');
  forma(orso,'M-44 2Q-53 -22 -29 -28Q-4 -38 17 -24L27 -26 31 -32 38 -29 38 -23 52 -15 48 -8 32 -7 19 2 27 16H13L5 1 -21 3 -24 16H-38L-33 0Z','#624436',bruno,2);
  ovale(orso,36,-19,1.8,1.8,chiaro);
  var muro=simbolo('muro'), carro=simbolo('carro'), croce=simbolo('croce');
  forma(muro,'M407 578Q512 618 636 578V613Q522 651 407 613Z','laterizio',terra,2);
  filo(muro,'M407 585Q522 624 636 585M407 596Q522 635 636 596M407 606Q522 645 636 606','#e3b58a',2);
  forma(carro,'M-54 -18H45L37 5H-46Z','#96572d',bruno,3);
  filo(carro,'M31 -2L85 -11M-46 -7H38','#583326',4);
  [-28,24].forEach(function(x){ovale(carro,x,9,13,13,'#bd8b54',bruno,4);filo(carro,'M'+(x-12)+' 9h24M'+x+' -3v24',bruno,2);});
  usa(carro,'blocco',-42,-18,1.6);usa(carro,'blocco',-4,-18,1.5);
  forma(croce,'M516 436V377H490V366H516V341H528V366H554V377H528V436Z','#825131',bruno,2);
  var sperone=simbolo('sperone');
  forma(sperone,'M0 0H43L13 -109H0Z','laterizio','#663d2d',2);
  forma(sperone,'M0 0L-9 -9V-117L0 -109Z','#a46542',terra,2);
  filo(sperone,'M0 -15H38M0 -31H34M0 -47H29M0 -63H24M0 -79H20M0 -95H16','#e4b384',2.4);
  /* Gli intervalli sono locali al quadro. Nessun timer aggiuntivo. */
  function mossa(g,da,a,x,y,inizio,fine){
    var ultimo=-1;
    mosse[indice].push(function(t){
      var v=E.io(fase(t,da,a));
      if(v===ultimo)return;
      ultimo=v;
      if(x||y)g.setAttribute('transform','translate('+r1(x*(1-v))+' '+r1(y*(1-v))+')');
      if(inizio!==fine)g.setAttribute('opacity',r1(100*(inizio+(fine-inizio)*v))/100);
    });
  }
  function entra(p,da,x,y){
    var g=gruppo(p);
    mossa(g,da,da+1250,x||0,y||0,0,1);return g;
  }
  function esce(p,da){
    var g=gruppo(p);mossa(g,da,da+1050,0,0,1,0);return g;
  }
  function quadro(p,i){
    var n=nomi[i-1],g,b,u;
    if(i===1){
      usa(p,'umido');
      segna(p,490,410,377,182,n[0]);segna(p,381,584,389,695,n[1]);return;
    }
    if(i===2){
      usa(entra(p,0),'lago');usa(entra(p,950,0,17),'case');
      usa(entra(p,1900,0,14),'vestibolo');usa(entra(p,2700,0,14),'reggia');
      nome(p,518,452,n[0]);nome(p,767,246,n[1]);nome(p,248,262,n[2]);return;
    }
    if(i===3){
      g=esce(p,0);usa(g,'lago');usa(g,'case');usa(p,'reggia');usa(p,'vestibolo');
      usa(entra(p,850),'fondazioni');nome(p,522,435,n[0]);return;
    }
    if(i===12){
      g=entra(p,4700);
      var strada='M57 723L220 112';
      filo(g,strada,'#ad9270',63);filo(g,strada,'#d7c6a9',55);
    }
    usa(p,'suolo');
    if(i<9)usa(p,'lastre');
    if(i>=9)usa(i===9?entra(p,1800):p,'cava');
    g=i===4?entra(p,0,0,20):p;
    usa(g,'conca');
    if(i<=8){
      if(i!==8)usa(i===5?entra(p,350):g,'gente');
      usa(i===5?entra(p,780):g,'prima');usa(g,'portico');usa(g,'tetto');
      if(i!==8)usa(i===5?entra(p,1220):g,'cimaPiena');
      usa(g,'esterno');usa(g,'scudi');
    }else{
      if(i<=12)usa(g,'zolle');
      if(i>=10)usa(i===10?entra(g,2900):g,'spoglio');
      if(i>=12)usa(i===12?entra(g,2800):g,'scavi');
      usa(g,'interno');
      if(i===9||i===10){
        b=i===10?esce(g,5400):g;
        usa(b,'secondo');usa(b,'galleria');
        usa(i===10?esce(g,1100):g,'sinistra');usa(i===10?esce(g,3250):g,'destra');
        if(i===9){
          u=esce(g,500);usa(u,'portico');usa(u,'tetto');usa(u,'esterno');
          usa(entra(g,1800),'taglio');
        }
      }
      if(i===9)usa(entra(g,3200,0,9),'ripari');
      if(i<12)usa(i===9?entra(g,2350):g,'detriti');
    }
    if(i>=5&&i<=12){
      b=i===12?esce(p,3900):p;
      usa(b,'base');usa(b,'fontana');
      if(i<=7)usa(p,'statua');
      if(i<=7)usa(p,'rivoli');
    }
    if(i===4)nome(p,522,441,n[0]);
    if(i===5){
      segna(p,522,154,522,106,n[0]);segna(p,339,290,274,157,n[1]);
      segna(p,624,373,862,212,n[2]);nome(p,522,447,n[3]);
      nome(p,113,196,n[4]);nome(p,155,632,n[5]);
    }
    if(i===6){
      b=esce(p,3300);u=entra(b,270,0,21);
      usa(u,'fuoco',467,164,.75);usa(u,'fuoco',518,161);usa(u,'fuoco',576,163,.81);
      segna(p,609,163,756,121,n[0]);
    }
    if(i===7){
      g=entra(p,900);
      filo(g,arco(46,5,pi,2*pi),vino,6);
      segna(p,620,374,862,204,n[0]);
    }
    if(i===8){
      usa(entra(p,580,-43,0),'orso',539,441);
      segna(p,575,435,864,220,n[0]);
    }
    if(i===9){
      segna(p,359,272,312,134,n[0]);
      g=entra(p,3100);
      segna(g,396,646,317,745,n[1]);segna(g,580,654,615,745,n[2]);
    }
    if(i===10){
      usa(entra(p,5900),'profilo');segna(p,522,626,522,729,n[0]);
    }
    if(i===11){
      g=esce(p,2900);usa(g,'muro');segna(g,523,617,520,729,n[0]);
      g=entra(esce(p,7650),4010);usa(entra(g,4100,-85,0),'carro',508,655);
      segna(g,557,656,620,738,n[1]);
      g=entra(p,8800);usa(g,'croce');segna(g,535,371,763,150,n[2]);
    }
    if(i>=12){
      b=i===12?entra(p,200):p;u=i===12?entra(p,1850):p;
      usa(b,'sperone',832,437);usa(u,'sperone',212,437,'-1 1');
      if(i===12){
        segna(u,213,408,253,196,n[0]);segna(b,835,406,882,228,n[1]);
      }else{
        usa(entra(p,900),'profilo');
        segna(p,551,145,535,103,n[0]);segna(p,522,519,518,723,n[1]);
      }
    }
  }
  Q.forEach(function(q,i){
    indice=i;mosse[i]=[];
    S.battute.push({anno:q[0],testo:q[2],t:tempo});tempo+=1000*q[4];
    var g=gruppo(valle);
    g.style.display='none';g.setAttribute('data-quadro',i+1);
    quadri.push(g);if(!q[5])quadro(g,i+1);
  });
  var nomiColli=gruppo(valle), FO=COLOSSEO.foto;
  [[118,72],[767,56],[90,466],[869,752]].forEach(function(q,i){
    testo(nomiColli,q[0],q[1],COLOSSEO.colli[i],'colle',piccolo?35:28);
  });
  /* la fotografia di oggi, al posto della valle */
  var foto=href(el('image',{x:8,y:r1(testa),width:r1(W-16),height:r1(altezza),preserveAspectRatio:'xMidYMid slice',role:'img','aria-label':FO.alt},svg),FO.src);
  foto.style.display='none';foto.addEventListener('error',function(){foto.remove();});
  function credito(p){
    var s=h('span','ig-cl-credito','Foto: ',p);
    [[FO.autore,FO.pagina],[FO.licenza,'https://creativecommons.org/licenses/by-sa/4.0/']].forEach(function(v,k){
      if(k)s.appendChild(document.createTextNode(' · '));
      var a=h('a',null,v[0],s);a.href=v[1];a.target='_blank';a.rel='noopener noreferrer';
    });
    s.appendChild(document.createTextNode(' · ritagliata'));
  }
  var titolo=testo(svg,W/2,testa*.72,'','titolo',Math.min(32,W/18.5));
  var sotto=testo(svg,W/2,H-piede*.29,COLOSSEO.schema,'nota',Math.min(21,W/23.5));
  var lato=S.fuori('ig-cl-postilla');
  if(!TEL&&W>600)lato.parentNode.insertBefore(lato,lato.parentNode.querySelector('.ig-comandi'));
  if(POCO)lato.hidden=true;
  indice=-1;S.dura=tempo;
  S.passo=function(t){
    var i=0;
    while(i+1<Q.length&&t>=S.battute[i+1].t)i++;
    if(i!==indice){
      if(indice>=0)quadri[indice].style.display='none';
      quadri[i].style.display='';indice=i;
      titolo.textContent=Q[i][1];lato.textContent=Q[i][3];
      var dalVero=!!Q[i][5];
      valle.style.display=dalVero?'none':'';foto.style.display=dalVero?'':'none';
      sotto.textContent=dalVero?FO.sotto:COLOSSEO.schema;
      if(dalVero)credito(lato);
    }
    var dt=t-S.battute[i].t;
    for(var k=0;k<mosse[i].length;k++)mosse[i][k](dt);
  };
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,i){
      if(!voci[i])return;
      var nomeQuadro=h('strong','ig-cl-voce',q[1]);
      voci[i].insertBefore(nomeQuadro,voci[i].querySelector('b').nextSibling);
      h('span','ig-cl-riserva',' '+q[3],voci[i]);
      if(q[5])credito(voci[i]);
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
  fonte:'Notitia e Curiosum, totali finali. Sommando le regioni della Notitia si ottengono 44.300 insulae e 1.681 domus. Platner e Ashby, Storey (solo il riassunto).',      // 01.F1, 01.F2, 01.F3 · A48 / A33–50, somme verificate / A53 e A144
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
function disegnaAbitare(svg,S,W,H){
  var Q=ABITARE.quadri, D=el('defs',{},svg), vino='#782236', oro='#b9813c', verde='#346661', avorio='#fff4d7';
  var testa=clamp(W*.096,30,51), piede=clamp(W*.066,23,36), scala=Math.min(W/900,(H-testa-piede)/660);
  var campo=el('g',{transform:'translate('+r1((W-900*scala)/2)+' '+r1(testa+(H-testa-piede-660*scala)/2)+') scale('+scala+')','stroke-linejoin':'round'},svg);
  var corpo=scala<.55?36:30;
  function gruppo(p,tr){return el('g',tr?{transform:tr}:{},p);}
  function forma(p,d,c,s,w,o){
    var a={d:d,fill:c};
    if(s){a.stroke=s;a['stroke-width']=w||1;}
    if(o!=null)a.opacity=o;
    return el('path',a,p);
  }
  function figura(p,id,tr,c){
    var a={transform:tr};if(c)a.color=c;
    return href(el('use',a,p),'#ig-ab-'+id);
  }
  function scritta(p,x,y,t,n,ancora,stile){
    var e=el('text',{x:x,y:y,'font-size':n,'text-anchor':ancora||'middle','class':'ig-ab-'+(stile||'nome')},p);
    e.textContent=t;return e;
  }
  function richiamo(p,t,x,y,ancora,d,cx,cy){
    forma(p,d,'none','#fff6df',5);
    forma(p,d,'none',vino,2.4);
    el('circle',{cx:cx,cy:cy,r:5.6,fill:vino,stroke:avorio,'stroke-width':2.8},p);
    scritta(p,x,y,t,corpo,ancora);
  }

  /* Trame e simboli comuni ai due spaccati e al confronto finale. */
  var pezzo1,pezzo2;
  pezzo1=el('linearGradient',{id:'ig-ab-calce','x2':'0.22','y2':'1'},D);
    el('stop',{'stop-color':'#6c4331'},pezzo1);
    el('stop',{offset:'.32','stop-color':'#bd8f68'},pezzo1);
    el('stop',{offset:'1','stop-color':'#e4bd8b'},pezzo1);
  pezzo1=el('linearGradient',{id:'ig-ab-scuro','x2':'0','y2':'1'},D);
    el('stop',{'stop-color':'#342523'},pezzo1);
    el('stop',{offset:'.7','stop-color':'#674735'},pezzo1);
    el('stop',{offset:'1','stop-color':'#9d7050'},pezzo1);
  pezzo1=el('linearGradient',{id:'ig-ab-cotto','x2':'0.1','y2':'1'},D);
    el('stop',{'stop-color':'#963e2b'},pezzo1);
    el('stop',{offset:'1','stop-color':'#df8855'},pezzo1);
  pezzo1=el('pattern',{id:'ig-ab-laterizio',width:'56',height:'24',patternUnits:'userSpaceOnUse'},D);
    el('rect',{width:'56',height:'24',fill:'#b7704d'},pezzo1);
    forma(pezzo1,'M1 1h16v4H1zM29 13h19v4H29zM11 19h14v4H11z','#cb8760');
    forma(pezzo1,'M36 7h18v4H36zM5 13h14v4H5z','#a75b40');
    forma(pezzo1,'M0 0H56M0 6H56M0 12H56M0 18H56M18 0v6m21 -6v6M7 6v6m25 -6v6M20 12v6m28 -6v6M10 18v6m18 -6v6','none','#eac095');
  pezzo1=el('pattern',{id:'ig-ab-pietra',width:'93',height:'52',patternUnits:'userSpaceOnUse'},D);
    el('rect',{width:'93',height:'52',fill:'#ceb693'},pezzo1);
    forma(pezzo1,'M1 1h44v23H1zM66 27h27v24H66zM0 27h20v24H0z','#dfc8a4');
    forma(pezzo1,'M0 0h93M0 26h93M0 0v26m46 -26v26M21 26v26m44 -26v26','none','#907456',2.1);
    forma(pezzo1,'M2 2h41M49 2h40M23 28h39M68 28h24','none','#f3deba',2);
  pezzo1=el('pattern',{id:'ig-ab-suolo',width:'74',height:'35',patternUnits:'userSpaceOnUse'},D);
    forma(pezzo1,'M2 4l4 -2h11l5 4 -8 3H3zM29 17l6 -3h21l-5 5 -19 2zM58 6l12 -3 -5 5h-9zM8 28l9 -3h8l-1 4 -12 2zM64 28h7l-6 3z','#ba9971','none',1,.35);
  pezzo1=el('pattern',{id:'ig-ab-tegole',width:'17',height:'19',patternUnits:'userSpaceOnUse',patternTransform:'skewX(-35)'},D);
    el('rect',{width:'17',height:'19',fill:'url(#ig-ab-cotto)'},pezzo1);
    forma(pezzo1,'M0 1H17M3 0v19','none','#883924',2);
    forma(pezzo1,'M6 1v18','none','#f0af78',2.6);
  pezzo1=el('pattern',{id:'ig-ab-taglio',width:'9',height:'9',patternUnits:'userSpaceOnUse'},D);
    el('rect',{width:'9',height:'9',fill:'#f3d9a8'},pezzo1);
    forma(pezzo1,'M0 9L9 0','none','#c28c54',1.7);
  pezzo1=el('g',{id:'ig-ab-anfora'},D);
    forma(pezzo1,'M-3 -19Q-13 -21 -7 -12M3 -19Q13 -21 7 -12','none','#eba462',2.6);
    forma(pezzo1,'M-4 -24H4V-17Q15 -13 3 0H-3Q-14 -14 -4 -17Z','#cf7140','#703322');
    forma(pezzo1,'M-5 -23H5M-4 -14q-2 4 2 9','none','#ffce88',2.4);
  pezzo1=el('g',{id:'ig-ab-persona'},D);
    el('ellipse',{cx:'1',cy:'0',rx:'20',ry:'3',fill:'#412415',opacity:'.35'},pezzo1);
    forma(pezzo1,'M-7 -26L-8 -3H-3M5 -26L8 -3H13','none','#6b3726',6);
    forma(pezzo1,'M-5 -66v8L-11 -54L-14 -32L-9 -29L-3 -43H7L17 -33L26 -38L23 -42L17 -40L9 -56L3 -59V-65Z','#c88250');
    forma(pezzo1,'M-4 -60Q-2 -56 4 -59L11 -55L15 -44L9 -41L6 -46L9 -35L14 -19L-12 -20L-8 -40L-8 -44L-15 -43L-12 -56Z','currentColor');
    forma(pezzo1,'M-7 -39L8 -39L9 -36L-7 -36ZM-4 -55L-5 -41L-8 -48ZM-4 -34L-8 -21H-1Z','#482e24','none',1,.55);
    forma(pezzo1,'M-7 -69Q-5 -79 4 -74L7 -68L9 -65L6 -65L5 -61L-3 -62Z','#e0a16a');
    forma(pezzo1,'M-5 -62Q-13 -75 0 -78Q7 -78 7 -72L0 -71L-2 -66Z','#38231d');
  pezzo1=el('g',{id:'ig-ab-letto'},D);
    forma(pezzo1,'M-3 0h107l16 -10H16Z','#5b3325','none',1,.36);
    forma(pezzo1,'M0 0v-37H6V-21H94V-29h5V0H93V-14H6V0Z','#613522');
    forma(pezzo1,'M5 -22L16 -34h87L94 -21Z','#e6c594');
    forma(pezzo1,'M7 -22Q10 -38 29 -27L40 -22Z','#fff0d6');
    el('circle',{cx:'23',cy:'-32',r:'7',fill:'#d08b53'},pezzo1);
    forma(pezzo1,'M17 -26Q9 -37 23 -40L28 -37L21 -35L21 -28Z','#3c241c');
    forma(pezzo1,'M29 -22L30 -34Q44 -43 64 -33L93 -29L87 -11H33Z','currentColor');
    forma(pezzo1,'M37 -32L40 -14M44 -34L47 -14M80 -28L77 -13','none','#fff1cd',2.7,.7);
  pezzo1=el('g',{id:'ig-ab-fuoco'},D);
    el('ellipse',{rx:'25',ry:'6',fill:'#543328'},pezzo1);
    forma(pezzo1,'M-22 0l38 -5m-32 -2l31 10','none','#271e19',6);
    forma(pezzo1,'M-10 -4Q-16 -9 -12 -24L-7 -15Q0 -26 -4 -34Q9 -29 7 -15L12 -22Q19 -7 8 -4Z','#e16b2e');
    forma(pezzo1,'M-6 -4L1 -23L6 -4Z','#ffda71');
  pezzo1=el('g',{id:'ig-ab-pianta'},D);
    forma(pezzo1,'M0 0Q-3 -17 -16 -18Q-19 -3 0 0M0 0Q-10 -18 3 -27Q13 -10 0 0M0 0Q1 -17 18 -15Q16 -3 0 0','#757945');
    forma(pezzo1,'M0 0Q1 -10 11 -19Q18 -8 0 0M0 0Q-20 1 -21 -10Q-6 -10 0 0','#9e9a53');
    forma(pezzo1,'M0 0l-10 -11M0 0l7 -8','none','#535c39',2);
  /* Aracoeli e Diana, A66, A72–73. Osteria e bottega del pane, B §6 e §7 bis. */
  var insula=el('g',{id:'ig-ab-insula'},D);
  forma(insula,'M57 584L301 442H870L624 610H124Z','#e7d0a6');
  forma(insula,'M57 584L301 442H870L624 610H124Z','url(#ig-ab-suolo)');
  forma(insula,'M166 582H642L861 461H313Z','#512e21','none',1,0.22);
  forma(insula,'M590 484H825L674 571H590Z','#c7aa7e','#9f7852',2);
  forma(insula,'M615 378h205v86h-205Z','url(#ig-ab-laterizio)');
  forma(insula,'M696 399h27v42h-27Z','#422e27','#7f4e34',3);
  forma(insula,'M696 441l7 -5v-35l-7 -2Z','#74432c');
  forma(insula,'M693 441h33v5h-33Z','#eccb94','#875635');
  forma(insula,'M755 399h27v42h-27Z','#422e27','#7f4e34',3);
  forma(insula,'M755 441l7 -5v-35l-7 -2Z','#74432c');
  forma(insula,'M752 441h33v5h-33Z','#eccb94','#875635');
  forma(insula,'M696 465H819L691 542Z','#dfbe87');
  forma(insula,'M701 467L742 467L701 490Z','#81623a','none',1,0.32);
  el('ellipse',{cx:'738',cy:'478',rx:'23',ry:'10',fill:'#9b7955'},insula);
  el('ellipse',{cx:'738',cy:'474',rx:'23',ry:'10',fill:'#e1ba7d'},insula);
  el('ellipse',{cx:'738',cy:'473',rx:'18',ry:'7',fill:'#688783'},insula);
  forma(insula,'M615 374h209v8h-209Z','#773d2b');
  forma(insula,'M615 379h210l25 -19H640Z','url(#ig-ab-tegole)','#873c27',2);
  forma(insula,'M820 464l-128 76v-16l128 -76Z','url(#ig-ab-laterizio)');
  forma(insula,'M820 448l-128 76h-10l128 -76Z','#eeca97','#93583e',2);
  forma(insula,'M588 95l108 -55V517L588 581Z','url(#ig-ab-laterizio)','#7b402e',2);
  forma(insula,'M588 95l108 -55V517L588 581Z','#462915','none',1,0.42);
  pezzo1=el('g',{transform:'translate(606 98) skewY(-29)'},insula);
    forma(pezzo1,'M0 24h24v52h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M0 76l7 -5v-45l-7 -2Z','#74432c');
    forma(pezzo1,'M-3 76h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M45 24h24v52h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M45 76l7 -5v-45l-7 -2Z','#74432c');
    forma(pezzo1,'M42 76h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M0 147h24v52h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M0 199l7 -5v-45l-7 -2Z','#74432c');
    forma(pezzo1,'M-3 199h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M45 147h24v52h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M45 199l7 -5v-45l-7 -2Z','#74432c');
    forma(pezzo1,'M42 199h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M0 270h24v28h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M0 298l7 -5v-21l-7 -2Z','#74432c');
    forma(pezzo1,'M-3 298h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M45 270h24v28h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M45 298l7 -5v-21l-7 -2Z','#74432c');
    forma(pezzo1,'M42 298h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M0 367h24v28h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M0 395l7 -5v-21l-7 -2Z','#74432c');
    forma(pezzo1,'M-3 395h30v5h-30Z','#eccb94','#875635');
    forma(pezzo1,'M45 367h24v28h-24Z','#332321','#7f4e34',3);
    forma(pezzo1,'M45 395l7 -5v-21l-7 -2Z','#74432c');
    forma(pezzo1,'M42 395h30v5h-30Z','#eccb94','#875635');
  forma(insula,'M184 92h415v488h-415Z','url(#ig-ab-laterizio)','#7e4c34',3);
  forma(insula,'M181 90h421l102 -52 -55 -13H241Z','#9a4f36','#823c26',2);
  pezzo1=el('g',{transform:'translate(168 89)'},insula);
    forma(pezzo1,'M0 0h439l69 -64H69Z','url(#ig-ab-tegole)','#873c27',2);
    forma(pezzo1,'M65 -67h448v7h-448Z','#c66136','#803821',2);
    forma(pezzo1,'M0 0h439v9h-439Z','#803920');
    forma(pezzo1,'M1 1H439','none','#ffc68a',3);
  forma(insula,'M607 89l97 -51 -60 -13Z','url(#ig-ab-laterizio)','#7e3a23',2);
  forma(insula,'M607 89l97 -51 -60 -13Z','#3d241d','none',1,0.34);
  forma(insula,'M605 89l43 -64 60 14','none','#793a28',7);
  forma(insula,'M607 89l95 -49','none','#ffd496',3);
  pezzo1=el('g',{transform:'translate(205 102)'},insula);
    forma(pezzo1,'M0 0h243v103h-243Z','url(#ig-ab-calce)');
    forma(pezzo1,'M0 0H243L217 16H26Z','#492e24','none',1,0.52);
    forma(pezzo1,'M0 0L29 14V82L0 103Z','#673b2a','none',1,0.65);
    forma(pezzo1,'M0 103l29 -21H243v21Z','#ac7548');
    forma(pezzo1,'M0 102h243','none','#72472f',3);
  forma(insula,'M245 127h41v46h-41Z','#ffdea0','#7f4e34',3);
  forma(insula,'M245 173l7 -5v-39l-7 -2Z','#74432c');
  forma(insula,'M242 173h47v5h-47Z','#eccb94','#875635');
  forma(insula,'M248 129h34v43l96 31h-66L248 173Z','#ffdf9a','none',1,0.37);
  forma(insula,'M360 119h42v65h-42Z','#573726','#75462c',4);
  forma(insula,'M386 119h16v65h-16Z','#442d24');
  figura(insula,'letto','translate(225 199) scale(0.99 0.99)','#8e4035');
  figura(insula,'anfora','translate(415 193) scale(1.3 1.3)');
  pezzo1=el('g',{transform:'translate(205 221)'},insula);
    forma(pezzo1,'M0 0h243v103h-243Z','url(#ig-ab-calce)');
    forma(pezzo1,'M0 0H243L217 16H26Z','#492e24','none',1,0.52);
    forma(pezzo1,'M0 0L29 14V82L0 103Z','#673b2a','none',1,0.65);
    forma(pezzo1,'M0 103l29 -21H243v21Z','#ac7548');
    forma(pezzo1,'M0 102h243','none','#72472f',3);
  forma(insula,'M245 246h41v46h-41Z','#ffdea0','#7f4e34',3);
  forma(insula,'M245 292l7 -5v-39l-7 -2Z','#74432c');
  forma(insula,'M242 292h47v5h-47Z','#eccb94','#875635');
  forma(insula,'M248 248h34v43l96 31h-66L248 292Z','#ffdf9a','none',1,0.37);
  forma(insula,'M360 238h42v65h-42Z','#573726','#75462c',4);
  forma(insula,'M386 238h16v65h-16Z','#442d24');
  figura(insula,'persona','translate(326 318) scale(-1.06 1.06)','#497673');
  figura(insula,'anfora','translate(232 314) scale(1.3 1.3)');
  figura(insula,'anfora','translate(252 314) scale(0.81 0.81)');
  figura(insula,'letto','translate(351 317) scale(0.84 0.84)','#965129');
  pezzo1=el('g',{transform:'translate(205 340)'},insula);
    forma(pezzo1,'M0 0h243v77h-243Z','url(#ig-ab-calce)');
    forma(pezzo1,'M0 0H243L217 16H26Z','#492e24','none',1,0.52);
    forma(pezzo1,'M0 0L29 14V56L0 77Z','#673b2a','none',1,0.65);
    forma(pezzo1,'M0 77l29 -21H243v21Z','#ac7548');
    forma(pezzo1,'M0 76h243','none','#72472f',3);
  figura(insula,'letto','translate(235 414) scale(0.95 0.95)','#426c68');
  forma(insula,'M347 356h30v23h-30Z','#ffd392','#7f4e34',3);
  forma(insula,'M347 379l7 -5v-16l-7 -2Z','#74432c');
  forma(insula,'M344 379h36v5h-36Z','#eccb94','#875635');
  forma(insula,'M393 356h30v23h-30Z','#ffd392','#7f4e34',3);
  forma(insula,'M393 379l7 -5v-16l-7 -2Z','#74432c');
  forma(insula,'M390 379h36v5h-36Z','#eccb94','#875635');
  forma(insula,'M458 102h124v458h-124Z','url(#ig-ab-scuro)');
  pezzo1=el('g',{transform:'translate(465 574) scale(1 1)'},insula);
    forma(pezzo1,'M0 0L101 -79.5v17L9 5Z','#70513a');
    forma(pezzo1,'M0 0v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v-7.95h10.1v13L0 9Z','#b28a63','#67452c',1.5);
    forma(pezzo1,'M0 -7.95h11.1 M10.1 -15.9h11.1 M20.2 -23.85h11.1 M30.3 -31.8h11.1 M40.4 -39.75h11.1 M50.5 -47.7h11.1 M60.6 -55.65h11.1 M70.7 -63.6h11.1 M80.8 -71.55h11.1 M90.9 -79.5h11.1','none','#f7d8a1',3);
  pezzo1=el('g',{transform:'translate(570 496.5) scale(-1 1)'},insula);
    forma(pezzo1,'M0 0L105 -79.5v17L9 5Z','#70513a');
    forma(pezzo1,'M0 0v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v-7.95h10.5v13L0 9Z','#b28a63','#67452c',1.5);
    forma(pezzo1,'M0 -7.95h11.5 M10.5 -15.9h11.5 M21 -23.85h11.5 M31.5 -31.8h11.5 M42 -39.75h11.5 M52.5 -47.7h11.5 M63 -55.65h11.5 M73.5 -63.6h11.5 M84 -71.55h11.5 M94.5 -79.5h11.5','none','#f7d8a1',3);
  forma(insula,'M550 493.5h32v8h-32Z','#e1ba86','#835938',2);
  forma(insula,'M456 417h25v11h-25Z','#e1ba86','#835938',2);
  pezzo1=el('g',{transform:'translate(465 415) scale(1 1)'},insula);
    forma(pezzo1,'M0 0L101 -46v17L9 5Z','#70513a');
    forma(pezzo1,'M0 0v-6.57h14.43v-6.57h14.43v-6.57h14.43v-6.57h14.43v-6.57h14.43v-6.57h14.43v-6.57h14.43v13L0 9Z','#b28a63','#67452c',1.5);
    forma(pezzo1,'M0 -6.57h15.43 M14.43 -13.14h15.43 M28.86 -19.71h15.43 M43.29 -26.29h15.43 M57.71 -32.86h15.43 M72.14 -39.43h15.43 M86.57 -46h15.43','none','#f7d8a1',3);
  pezzo1=el('g',{transform:'translate(570 371) scale(-1 1)'},insula);
    forma(pezzo1,'M0 0L105 -46v17L9 5Z','#70513a');
    forma(pezzo1,'M0 0v-6.57h15v-6.57h15v-6.57h15v-6.57h15v-6.57h15v-6.57h15v-6.57h15v13L0 9Z','#b28a63','#67452c',1.5);
    forma(pezzo1,'M0 -6.57h16 M15 -13.14h16 M30 -19.71h16 M45 -26.29h16 M60 -32.86h16 M75 -39.43h16 M90 -46h16','none','#f7d8a1',3);
  forma(insula,'M550 368h32v8h-32Z','#e1ba86','#835938',2);
  forma(insula,'M456 325h25v11h-25Z','#e1ba86','#835938',2);
  pezzo1=el('g',{transform:'translate(465 323) scale(1 1)'},insula);
    forma(pezzo1,'M0 0L101 -59.5v17L9 5Z','#70513a');
    forma(pezzo1,'M0 0v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v-5.95h10.1v13L0 9Z','#b28a63','#67452c',1.5);
    forma(pezzo1,'M0 -5.95h11.1 M10.1 -11.9h11.1 M20.2 -17.85h11.1 M30.3 -23.8h11.1 M40.4 -29.75h11.1 M50.5 -35.7h11.1 M60.6 -41.65h11.1 M70.7 -47.6h11.1 M80.8 -53.55h11.1 M90.9 -59.5h11.1','none','#f7d8a1',3);
  pezzo1=el('g',{transform:'translate(570 265.5) scale(-1 1)'},insula);
    forma(pezzo1,'M0 0L105 -59.5v17L9 5Z','#70513a');
    forma(pezzo1,'M0 0v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v-5.95h10.5v13L0 9Z','#b28a63','#67452c',1.5);
    forma(pezzo1,'M0 -5.95h11.5 M10.5 -11.9h11.5 M21 -17.85h11.5 M31.5 -23.8h11.5 M42 -29.75h11.5 M52.5 -35.7h11.5 M63 -41.65h11.5 M73.5 -47.6h11.5 M84 -53.55h11.5 M94.5 -59.5h11.5','none','#f7d8a1',3);
  forma(insula,'M550 262.5h32v8h-32Z','#e1ba86','#835938',2);
  forma(insula,'M456 206h25v11h-25Z','#e1ba86','#835938',2);
  forma(insula,'M505 133h23v44h-23Z','#ffd392','#7f4e34',3);
  forma(insula,'M505 177l7 -5v-37l-7 -2Z','#74432c');
  forma(insula,'M502 177h29v5h-29Z','#eccb94','#875635');
  forma(insula,'M184 206h275v12h-275Z','url(#ig-ab-taglio)','#9d6c44',2);
  forma(insula,'M189 216h270v4h-270Z','#744531');
  forma(insula,'M184 325h275v12h-275Z','url(#ig-ab-taglio)','#9d6c44',2);
  forma(insula,'M189 335h270v4h-270Z','#744531');
  forma(insula,'M184 417h275v12h-275Z','url(#ig-ab-taglio)','#9d6c44',2);
  forma(insula,'M189 427h270v4h-270Z','#744531');
  forma(insula,'M184 100h16v478h-16Z','url(#ig-ab-taglio)','#a57447',2);
  forma(insula,'M445 100h16v478h-16Z','url(#ig-ab-taglio)','#a57447',2);
  forma(insula,'M581 100h16v478h-16Z','url(#ig-ab-taglio)','#a57447',2);
  forma(insula,'M445 131h16v75h-16Z','#4e3225');
  forma(insula,'M425 206h43v9h-43Z','url(#ig-ab-taglio)','#845137');
  forma(insula,'M445 248h16v77h-16Z','#4e3225');
  forma(insula,'M425 325h43v9h-43Z','url(#ig-ab-taglio)','#845137');
  forma(insula,'M445 362h16v55h-16Z','#4e3225');
  forma(insula,'M425 417h43v9h-43Z','url(#ig-ab-taglio)','#845137');
  forma(insula,'M201 437h117v139h-117Z','url(#ig-ab-scuro)');
  forma(insula,'M201 576l26 -22h91v22Z','#a07c59');
  forma(insula,'M199 432h121v10h-121Z','#623b28');
  forma(insula,'M201 440h117v3h-117Z','#905530');
  forma(insula,'M331 437h113v139h-113Z','url(#ig-ab-scuro)');
  forma(insula,'M331 576l26 -22h87v22Z','#a07c59');
  forma(insula,'M329 432h117v10h-117Z','#623b28');
  forma(insula,'M331 440h113v3h-113Z','#905530');
  forma(insula,'M220 504h24v-14h26v-14h41','none','#d2a571',5);
  figura(insula,'anfora','translate(233 502) scale(0.9 0.9)');
  figura(insula,'anfora','translate(256 488) scale(0.72 0.72)');
  figura(insula,'anfora','translate(282 474) scale(0.96 0.96)');
  figura(insula,'anfora','translate(300 474) scale(0.61 0.61)');
  figura(insula,'persona','translate(288 561) scale(-1.01 1.01)','#e3bd83');
  forma(insula,'M205 532h67v41h-67Z','url(#ig-ab-laterizio)');
  forma(insula,'M205 532h67l13 -13h-67Z','#fadfb5','#956d49',1.8);
  forma(insula,'M272 532l13 -13v40l-13 14Z','#995338');
  el('ellipse',{cx:'222',cy:'526',rx:'8',ry:'3',fill:'#50342a'},insula);
  el('ellipse',{cx:'244',cy:'526',rx:'8',ry:'3',fill:'#50342a'},insula);
  el('ellipse',{cx:'266',cy:'526',rx:'8',ry:'3',fill:'#50342a'},insula);
  forma(insula,'M205 532h68v6h-68Z','#f2d5a5');
  forma(insula,'M374 554v-39a30 30 0 0 1 60 0v39Z','url(#ig-ab-laterizio)','#d3925b',2);
  forma(insula,'M382 547v-30a22 22 0 0 1 44 0v30Z','#271c1a','#753627',3);
  forma(insula,'M381 537h49v6h-49Z','#d7ad78');
  pezzo1=el('g',{transform:'translate(358 558)'},insula);
    el('ellipse',{cx:'0',cy:'0',rx:'26',ry:'10',fill:'#51443e'},pezzo1);
    el('ellipse',{cx:'0',cy:'-6',rx:'26',ry:'10',fill:'#837569'},pezzo1);
    forma(pezzo1,'M-21 -8L-10 -40L-19 -66H19L10 -40L21 -8Q1 2 -21 -8Z','#554e49','#332f2d',2);
    forma(pezzo1,'M-19 -9L-10 -40L-18 -65H-7L-3 -40L-6 -6Z','#847b6f');
    el('ellipse',{cx:'0',cy:'-66',rx:'19',ry:'5',fill:'#302827',stroke:'#968978','stroke-width':'3'},pezzo1);
    forma(pezzo1,'M-12 -44h27v8h-27Z','#392c24');
  forma(insula,'M175 576h430v10h-430Z','#dbbd8c','#82583c',1.8);
  forma(insula,'M606 579l90 -55v9l-90 54Z','#86614b');
  figura(insula,'persona','translate(638 593) scale(-1.08 1.08)','#9b4533');
  var richiami2=[
    [22,166,'start','M24 179H145L216 161',216,161],
    [17,358,'start','M20 371H133L241 396',241,396],
    [23,495,'start','M24 507H146L223 529',223,529],
    [873,234,'end','M872 247H738L562 263',562,263],
    [878,620,'end','M876 631H768L736 475',736,475],
  ];
  /* C §§2–4 e 8, D.casenerva. I due archi tratteggiati lasciano vedere il focolare dietro la soglia. */
  var nerva=el('g',{id:'ig-ab-nerva'},D);
  forma(nerva,'M25 500L325 304H857L869 454L643 595H96Z','#e7d0a6');
  forma(nerva,'M25 500L325 304H857L869 454L643 595H96Z','url(#ig-ab-suolo)');
  forma(nerva,'M38 519H563L831 376L822 424L535 600H124Z','#5b3820','none',1,0.17);
  pezzo1=el('g',{transform:'translate(713 367)'},nerva);
    pezzo2=el('g',{transform:'translate(0 0)'},pezzo1);
      forma(pezzo2,'M0 0h90l18 -17H18Z','#ac8354','#8d7444');
      figura(pezzo2,'pianta','translate(20 -6) scale(0.62 0.62)');
      figura(pezzo2,'pianta','translate(50 -6) scale(0.7 0.7)');
      figura(pezzo2,'pianta','translate(80 -6) scale(0.78 0.78)');
    pezzo2=el('g',{transform:'translate(22 -22)'},pezzo1);
      forma(pezzo2,'M0 0h90l18 -17H18Z','#ac8354','#8d7444');
      figura(pezzo2,'pianta','translate(20 -6) scale(0.7 0.7)');
      figura(pezzo2,'pianta','translate(50 -6) scale(0.78 0.78)');
      figura(pezzo2,'pianta','translate(80 -6) scale(0.62 0.62)');
    pezzo2=el('g',{transform:'translate(44 -44)'},pezzo1);
      forma(pezzo2,'M0 0h90l18 -17H18Z','#ac8354','#8d7444');
      figura(pezzo2,'pianta','translate(20 -6) scale(0.78 0.78)');
      figura(pezzo2,'pianta','translate(50 -6) scale(0.62 0.62)');
      figura(pezzo2,'pianta','translate(80 -6) scale(0.7 0.7)');
  forma(nerva,'M149 210H636V490H149Z','url(#ig-ab-pietra)','#76533c',2);
  forma(nerva,'M626 214l136 -75V413L626 490Z','url(#ig-ab-pietra)','#76533c',2);
  forma(nerva,'M626 209L704 91L762 137V267L626 340Z','url(#ig-ab-laterizio)','#803e2c',2);
  forma(nerva,'M626 208L704 91L762 137V413L626 490Z','#432917','none',1,0.35);
  pezzo1=el('g',{transform:'translate(665 226) skewY(-29)'},nerva);
    forma(pezzo1,'M0 0h43v86h-43Z','#30231e','#7f4e34',3);
    forma(pezzo1,'M0 86l7 -5v-79l-7 -2Z','#74432c');
    forma(pezzo1,'M-3 86h49v5h-49Z','#eccb94','#875635');
    forma(pezzo1,'M60 0h21v32h-21Z','#422e27','#7f4e34',3);
    forma(pezzo1,'M60 32l7 -5v-25l-7 -2Z','#74432c');
    forma(pezzo1,'M57 32h27v5h-27Z','#eccb94','#875635');
  forma(nerva,'M146 204h479v129h-479Z','url(#ig-ab-laterizio)','#8e5938',2);
  forma(nerva,'M146 211h479v19h-479Z','#41231c','none',1,0.4);
  pezzo1=el('g',{transform:'translate(239 215)'},nerva);
    forma(pezzo1,'M0 0h363v111h-363Z','url(#ig-ab-calce)');
    forma(pezzo1,'M0 0H363L337 16H26Z','#492e24','none',1,0.52);
    forma(pezzo1,'M0 0L29 14V90L0 111Z','#673b2a','none',1,0.65);
    forma(pezzo1,'M0 111l29 -21H363v21Z','#ac7548');
    forma(pezzo1,'M0 110h363','none','#72472f',3);
  forma(nerva,'M277 239h45v65h-45Z','#593724','#8e5536',4);
  forma(nerva,'M377 241h26v34h-26Z','#fce4b5','#7f4e34',3);
  forma(nerva,'M377 275l7 -5v-27l-7 -2Z','#74432c');
  forma(nerva,'M374 275h32v5h-32Z','#eccb94','#875635');
  forma(nerva,'M384 274L403 274L505 324H451Z','#ffde93','none',1,0.45);
  figura(nerva,'letto','translate(443 316) scale(1.34 1.34)','#883c32');
  figura(nerva,'persona','translate(340 318) scale(1.12 1.12)','#396760');
  figura(nerva,'anfora','translate(266 309) scale(1.4 1.4)');
  forma(nerva,'M169 249h35v46h-35Z','#422e27','#7f4e34',3);
  forma(nerva,'M169 295l7 -5v-39l-7 -2Z','#74432c');
  forma(nerva,'M166 295h41v5h-41Z','#eccb94','#875635');
  forma(nerva,'M226 214h13v116h-13Z','url(#ig-ab-taglio)','#845137',2);
  forma(nerva,'M602 213h14v113h-14Z','url(#ig-ab-taglio)','#845137',2);
  forma(nerva,'M144 325h485v10h-485Z','url(#ig-ab-taglio)','#7c492c',2);
  pezzo1=el('g',{transform:'translate(131 201)'},nerva);
    forma(pezzo1,'M0 0h510l76 -111H76Z','url(#ig-ab-tegole)','#873c27',2);
    forma(pezzo1,'M72 -114h519v7h-519Z','#c66136','#803821',2);
    forma(pezzo1,'M0 0h510v9h-510Z','#803920');
    forma(pezzo1,'M1 1H510','none','#ffc68a',3);
  forma(nerva,'M642 203L716 90L773 133','none','#703325',11);
  forma(nerva,'M642 203L716 90L773 133','none','#e58e54',5);
  forma(nerva,'M147 338H627V491L572 530H94Z','url(#ig-ab-scuro)');
  forma(nerva,'M147 338H627V491L572 530H94Z','url(#ig-ab-pietra)','none',1,0.21);
  forma(nerva,'M147 334h184v158h-184Z','url(#ig-ab-scuro)');
  forma(nerva,'M147 335h184v117h-184Z','url(#ig-ab-pietra)','none',1,0.58);
  forma(nerva,'M147 335l43 8v89l-43 54Z','#5a3826','none',1,0.75);
  forma(nerva,'M147 486l43 -54h141v54Z','#b78a5a');
  forma(nerva,'M147 486l43 -54h141v54Z','url(#ig-ab-suolo)');
  forma(nerva,'M146 333h14v145l-14 11Z','url(#ig-ab-taglio)','#845137',2);
  forma(nerva,'M96 528L148 488H328L361 467H621L561 528Z','#b07b50');
  forma(nerva,'M96 528L148 488H328L361 467H621L561 528Z','url(#ig-ab-suolo)');
  forma(nerva,'M279 363h61v97h-61Z','#342621','#5f3d2c',4);
  forma(nerva,'M295 371v87M319 371v87','none','#61412f',3);
  forma(nerva,'M148 487H331v9H148Z','url(#ig-ab-taglio)','#75472d',1.8);
  figura(nerva,'fuoco','translate(197 445) scale(1.05 1.05)');
  figura(nerva,'anfora','translate(363 488) scale(1.5 1.5)');
  figura(nerva,'anfora','translate(390 498) scale(1.22 1.22)');
  figura(nerva,'persona','translate(508 498) scale(-1.06 1.06)','#cea360');
  forma(nerva,'M566 381l62 -49V490l-62 38Z','url(#ig-ab-pietra)');
  forma(nerva,'M566 381l62 -49V490l-62 38Z','#382117','none',1,0.38);
  pezzo1=el('g',{transform:'translate(334 0)'},nerva);
    forma(pezzo1,'M0 528V381H117V528H104V447A45 45 0 0 0 14 447V528Z','url(#ig-ab-pietra)','#79543d',2);
    forma(pezzo1,'M14 527V447A45 45 0 0 1 104 447V527L117 519V439A45 45 0 0 0 27 439V519Z','#523727','none',1,0.68);
    forma(pezzo1,'M5 447A54 54 0 0 1 113 447L103 447A44 44 0 0 0 15 447Z','#e7cda2','#7c5940',2);
    forma(pezzo1,'M17.2 433.4l-9.5 -3.1 M23.4 421.1l-8.1 -5.9 M33.1 411.4l-5.9 -8.1 M45.4 405.2l-3.1 -9.5 M59 402L59 392 M72.6 405.2l3.1 -9.5 M84.9 411.4l5.9 -8.1 M94.6 421.1l8.1 -5.9 M100.8 433.4l9.5 -3.1','none','#8b6545',1.8);
  pezzo1=el('g',{transform:'translate(451 0)'},nerva);
    forma(pezzo1,'M0 528V381H117V528H104V447A45 45 0 0 0 14 447V528Z','url(#ig-ab-pietra)','#79543d',2);
    forma(pezzo1,'M14 527V447A45 45 0 0 1 104 447V527L117 519V439A45 45 0 0 0 27 439V519Z','#523727','none',1,0.68);
    forma(pezzo1,'M5 447A54 54 0 0 1 113 447L103 447A44 44 0 0 0 15 447Z','#e7cda2','#7c5940',2);
    forma(pezzo1,'M17.2 433.4l-9.5 -3.1 M23.4 421.1l-8.1 -5.9 M33.1 411.4l-5.9 -8.1 M45.4 405.2l-3.1 -9.5 M59 402L59 392 M72.6 405.2l3.1 -9.5 M84.9 411.4l5.9 -8.1 M94.6 421.1l8.1 -5.9 M100.8 433.4l9.5 -3.1','none','#8b6545',1.8);
  forma(nerva,'M321 442h26v86h-26Z','url(#ig-ab-pietra)','#927152',2);
  forma(nerva,'M317 440h34v8h-34Z','#e1c89e','#856345',2);
  forma(nerva,'M317 519h34v11h-34Z','#c7ab85','#856345',2);
  forma(nerva,'M438 442h26v86h-26Z','url(#ig-ab-pietra)','#927152',2);
  forma(nerva,'M434 440h34v8h-34Z','#e1c89e','#856345',2);
  forma(nerva,'M434 519h34v11h-34Z','#c7ab85','#856345',2);
  forma(nerva,'M555 442h26v86h-26Z','url(#ig-ab-pietra)','#927152',2);
  forma(nerva,'M551 440h34v8h-34Z','#e1c89e','#856345',2);
  forma(nerva,'M551 519h34v11h-34Z','#c7ab85','#856345',2);
  pezzo1=el('g',{transform:'translate(314 373)'},nerva);
    forma(pezzo1,'M0 0h277l59 -40H59Z','url(#ig-ab-tegole)','#873c27',2);
    forma(pezzo1,'M55 -43h286v7h-286Z','#c66136','#803821',2);
    forma(pezzo1,'M0 0h277v9h-277Z','#803920');
    forma(pezzo1,'M1 1H277','none','#ffc68a',3);
  pezzo1=el('g',{stroke:'#85432c','stroke-dasharray':'9 6','stroke-width':'2.8',fill:'none'},nerva);
    forma(pezzo1,'M88 528V373H314M111 528V448a46 46 0 0 1 92 0V528M226 528V448a46 46 0 0 1 92 0V528M80 373L140 333H374','none');
  forma(nerva,'M86 528l60 -32h22l-58 32Zm115 0 60 -32h22l-58 32Z','#845b3c','none',1,0.36);
  forma(nerva,'M85 521h30v9h-30Z','url(#ig-ab-pietra)','#82654a',1.6);
  forma(nerva,'M202 521h30v9h-30Z','url(#ig-ab-pietra)','#82654a',1.6);
  forma(nerva,'M591 373l59 -40v10l-59 40Z','#6e3925');
  forma(nerva,'M650 319l39 -21h43l-40 21Z','#d4a467','#643f27',2);
  forma(nerva,'M650 320h43v9h-43Z','#77402a');
  forma(nerva,'M662 326h10v148h-10Z','#684127','#472d20',2);
  forma(nerva,'M711 337h10v114h-10Z','#684127','#472d20',2);
  forma(nerva,'M766 391h10v61h-10Z','#684127','#472d20',2);
  forma(nerva,'M695 456L699 453L814 453L690 323Z','#3c2616','none',1,0.24);
  pezzo1=el('g',{transform:'translate(37 -16)'},nerva);
    pezzo2=el('g',{transform:'translate(797 468) scale(-1 1)'},pezzo1);
      forma(pezzo2,'M0 0L144 -133v17L9 5Z','#6a402b');
      forma(pezzo2,'M0 0v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v-10.23h11.08v13L0 9Z','#956440','#67452c',1.5);
      forma(pezzo2,'M0 -10.23h12.08 M11.08 -20.46h12.08 M22.15 -30.69h12.08 M33.23 -40.92h12.08 M44.31 -51.15h12.08 M55.38 -61.38h12.08 M66.46 -71.62h12.08 M77.54 -81.85h12.08 M88.62 -92.08h12.08 M99.69 -102.31h12.08 M110.77 -112.54h12.08 M121.85 -122.77h12.08 M132.92 -133h12.08','none','#e1ab6f',3);
  forma(nerva,'M837 455l15 -10 -144 -135 -17 9Z','#613622');
  forma(nerva,'M691 318l17 -9 M702.06 328.24l17 -9 M713.12 338.48l17 -9 M724.18 348.72l17 -9 M735.24 358.96l17 -9 M746.3 369.2l17 -9 M757.36 379.44l17 -9 M768.42 389.68l17 -9 M779.48 399.92l17 -9 M790.54 410.16l17 -9 M801.6 420.4l17 -9 M812.66 430.64l17 -9 M823.72 440.88l17 -9 M834.78 451.12l17 -9','none','#ca9058',3);
  pezzo1=el('g',{transform:'translate(66 465)'},nerva);
    forma(pezzo1,'M-35 -38v36q34 24 70 0v-36Z','url(#ig-ab-pietra)','#735138',2);
    el('ellipse',{cx:'0',cy:'-38',rx:'37',ry:'14',fill:'#e4cda3',stroke:'#856245','stroke-width':'2'},pezzo1);
    el('ellipse',{cx:'0',cy:'-38',rx:'26',ry:'8',fill:'#4c352a'},pezzo1);
  pezzo1=el('g',{transform:'translate(575 568)'},nerva);
    forma(pezzo1,'M-21 -20l-3 21h5l5 -22M15 -22L16 0H22L23 -23','#544030');
    forma(pezzo1,'M-27 -19Q-38 -27 -30 -35Q-32 -46 -18 -46Q-12 -52 1 -47Q13 -51 21 -45Q36 -48 32 -33Q30 -9 15 -14Q-15 -6 -27 -19Z','#f3e5c4','#9d835d',2);
    forma(pezzo1,'M19 -42L34 -40L42 -25L34 -20L24 -24L22 -34L13 -31Z','#604635');
  pezzo1=el('g',{transform:'translate(149 600)'},nerva);
    pezzo2=el('g',{transform:'translate(0 0)'},pezzo1);
      forma(pezzo2,'M0 0h210l18 -17H18Z','#ac8354','#8d7444');
      figura(pezzo2,'pianta','translate(20 -6) scale(0.62 0.62)');
      figura(pezzo2,'pianta','translate(50 -6) scale(0.7 0.7)');
      figura(pezzo2,'pianta','translate(80 -6) scale(0.78 0.78)');
      figura(pezzo2,'pianta','translate(110 -6) scale(0.62 0.62)');
      figura(pezzo2,'pianta','translate(140 -6) scale(0.7 0.7)');
      figura(pezzo2,'pianta','translate(170 -6) scale(0.78 0.78)');
      figura(pezzo2,'pianta','translate(200 -6) scale(0.62 0.62)');
    pezzo2=el('g',{transform:'translate(22 -22)'},pezzo1);
      forma(pezzo2,'M0 0h210l18 -17H18Z','#ac8354','#8d7444');
      figura(pezzo2,'pianta','translate(20 -6) scale(0.7 0.7)');
      figura(pezzo2,'pianta','translate(50 -6) scale(0.78 0.78)');
      figura(pezzo2,'pianta','translate(80 -6) scale(0.62 0.62)');
      figura(pezzo2,'pianta','translate(110 -6) scale(0.7 0.7)');
      figura(pezzo2,'pianta','translate(140 -6) scale(0.78 0.78)');
      figura(pezzo2,'pianta','translate(170 -6) scale(0.62 0.62)');
      figura(pezzo2,'pianta','translate(200 -6) scale(0.7 0.7)');
  var richiami9=[
    [28,58,'start','M28 71H181L276 134',276,134],
    [877,68,'end','M877 80H803L532 271',532,271],
    [12,339,'start','M14 353H54L65 420',65,420],
    [882,263,'end','M880 276H807L754 369',754,369],
    [26,641,'start','M26 603L42 559L197 445',197,445],
    [859,609,'end','M861 566H783L736 503',736,503],
  ];
  /* Peresso p. 148. Il vano resta nel quadro con la riserva sulla data, fuori dal confronto del IX secolo. */
  function capanna(p){
    var vano=gruppo(p,'translate(640 515)');
    forma(vano,'M0 0h138l65 -41H65Z','#ab7748');
    forma(vano,'M0 0l65 -41H203L138 0Z','none','#7e4f32',3);
    forma(vano,'M2 4l65 -41H194L136 4Z','none','#fff1d2',6);
    figura(vano,'fuoco','translate(77 -14) scale(0.6 0.6)');
  }
  var tavole=[], luci=[], tempo=0, attuale=-1, campione=-1;
  Q.forEach(function(q,i){
    tavole[i]=el('g',{'data-quadro':i+1},campo);tavole[i].style.display='none';
    luci[i]=[];
    S.battute.push({t:tempo,anno:q.epoca,testo:q.corpo});
    tempo+=q.durata*1000;
  });
  S.dura=tempo;
  function evidenzia(i,p,d){
    luci[i].push(forma(p,d,'#ffde82','#ffca62',6,0));
  }
  function spaccato(i,id,richiami){
    var p=tavole[i];
    figura(p,id,'translate(0 0)');
    if(i===8)capanna(p);
    if(richiami)richiami.forEach(function(r,j){richiamo(p,Q[i].nomi[j],r[0],r[1],r[2],r[3],r[4],r[5]);});
    return p;
  }
  /* I conteggi finali dei cataloghi sono distinti dalle somme delle regioni. */
  Q[0].nomi.forEach(function(t,i){
    var p=gruppo(tavole[0],'translate(450 '+(i?476:179)+')'), parti=t.split(' ');
    forma(p,'M-330 -125H330V125H-330Z','#eadab8',oro,2,.48);
    forma(p,'M-312 -85V-108H-265M265 -108H312V-85M-312 85V108H-265M265 108H312V85','none',oro,4);
    scritta(p,0,-16,parti[0],118,'middle','numero');
    scritta(p,0,91,parti[1],56,'middle','latino');
    evidenzia(0,p,'M-170 101H170');
  });
  var p=spaccato(1,'insula',richiami2);
  evidenzia(1,p,'M201 443H441V571H201Z');
  evidenzia(1,p,'M205 348H436V413H205Z');
  evidenzia(1,p,'M205 109H436V320H205Z');
  /* La soffitta nella satira. */
  p=spaccato(2,'insula');
  forma(p,'M178 221H599L696 167V361H849V379H821V463L605 588H178Z','#3e271f','none',1,.41);
  forma(p,'M201 102H443V205H201Z','none','#ffda7e',6);
  var colomba=el('g',{id:'ig-ab-colomba'},D);
  forma(colomba,'M0 0L-21 -10L-7 -12Q6 -29 14 -22Q12 -41 26 -36Q32 -32 28 -19Q25 4 0 0Z','#f5eee2','#745544',2);
  forma(colomba,'M2 -6L-13 -13Q8 -26 18 -14Z','#b3ac9d');
  forma(colomba,'M29 -31L37 -28L29 -26M4 0V6M15 -1V6','none','#954626',3);
  el('circle',{cx:23,cy:-30,r:2.5,fill:'#51352c'},colomba);
  figura(p,'colomba','translate(494 62)');figura(p,'colomba','translate(562 59) scale(-.86 .86)');
  richiamo(p,Q[2].nomi[0],876,106,'end','M873 119H741L535 70',535,70);
  evidenzia(2,p,'M205 106H440V201H205Z');
  /* Rapporto 70 a 60 su una stessa linea di terra, senza misurare un edificio. */
  p=tavole[3];
  forma(p,'M55 591H845M92 606H808','none','#a58259',3);
  [490,420].forEach(function(h,i){
    var x=i?657:246, y=590-h, c=i?verde:vino;
    forma(p,'M'+(x-58)+' '+y+'h116v'+h+'h-116Z','url(#ig-ab-laterizio)');
    forma(p,'M'+(x-58)+' '+y+'h116v'+h+'h-116Z',c,c,3,.82);
    forma(p,'M'+(x-58)+' '+y+'l22 -13h115l-21 13Z','#e7c491','#7e5139',2);
    forma(p,'M'+(x+58)+' '+y+'l21 -13v'+h+'l-21 13Z','#724e3a');
    var segni='';
    for(var j=0;j<=h;j+=70)segni+='M'+(x-112)+' '+(590-j)+'h35';
    forma(p,segni+'M'+(x-95)+' '+y+'v'+h,'none',c,4);
    scritta(p,x,y-36,Q[3].nomi[i],corpo+2);
    evidenzia(3,p,'M'+(x-58)+' '+y+'h116v'+h+'h-116Z');
  });
  figura(p,'persona','translate(454 589) scale(.56)',verde);
  /* Fumo alla base delle scale. Il punto d’innesco non è noto. */
  p=spaccato(4,'insula');
  forma(p,'M206 335L212 314L200 300L216 280L211 268L232 241M202 299L184 295','none','#432822',6);
  forma(p,'M99 593L188 336H202L117 593Z','#875734','#5f3b26',3);
  forma(p,'M107 590L193 341M86 594H136','none','#c99c5c',5);
  forma(p,'M521 549Q452 485 500 437C560 392 454 368 500 319S611 242 528 197Q451 165 490 108L563 104Q639 157 625 240T571 385Q656 449 559 548Z','#54443e','none',1,.77);
  forma(p,'M513 501Q541 453 515 428T545 338Q576 304 542 268T566 173Q607 193 580 245T589 340Q621 402 513 501Z','#c6b497','none',1,.66);
  figura(p,'fuoco','translate(517 564) scale(2.35)');
  richiamo(p,Q[4].nomi[0],24,468,'start','M24 480H94L139 491',139,491);
  richiamo(p,Q[4].nomi[1],22,236,'start','M22 248H125L209 282',209,282);
  evidenzia(4,p,'M479 565L500 473L553 565Z');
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
  p=spaccato(5,'domus');
  var n=Q[5].nomi;
  richiamo(p,n[0],866,568,'end','M866 581H729L445 554',445,554);
  richiamo(p,n[1],15,555,'start','M16 567H146L315 543',315,543);
  richiamo(p,n[2],20,383,'start','M20 394H120L330 377',330,377);
  richiamo(p,n[3],870,417,'end','M870 429H732L469 413',469,413);
  richiamo(p,n[4],18,259,'start','M18 271H143L447 292',447,292);
  richiamo(p,n[5],883,134,'end','M882 145H735L551 130',551,130);
  evidenzia(5,p,'M405 503H483V600H405Z');
  evidenzia(5,p,'M375 378H513V456H375Z');
  evidenzia(5,p,'M253 93H635V213H253Z');
  /* Fontana e terme nei medaglioni, fuori dalla pianta. */
  p=tavole[6];
  figura(p,'domus','translate(0 0)');
  [97,797].forEach(function(x,i){
    var m=gruppo(p,'translate('+x+' 314) scale(.77)');
    el('circle',{r:108,fill:'#f9edce',stroke:oro,'stroke-width':4},m);
    el('circle',{r:98,fill:'#d9c196',stroke:'#9d784f','stroke-width':2},m);
    if(!i){
      el('ellipse',{cx:0,cy:34,rx:75,ry:30,fill:'#579698',stroke:avorio,'stroke-width':9},m);
      forma(m,'M-25 36L-12 21V-17H12V21L25 36Z',avorio,'#86644c',3);
      forma(m,'M-48 -27Q0 24 48 -27Z',avorio,'#86644c',3);
      forma(m,'M0 -25Q-26 -97 -43 -43M0 -26Q31 -99 42 -43M-36 -23V31M37 -23V30','none',verde,6);
    }else{
      forma(m,'M-69 45V-34H-36A37 37 0 0 1 36 -34H69V45Z','#e2a76e',muro,8);
      forma(m,'M-47 30V-12H-19A19 19 0 0 1 19 -12H47V30Z','#4a8f92',avorio,7);
      forma(m,'M-33 43V58H33V43M-33 50H33','none',muro,5);
    }
    scritta(p,x,443,Q[6].nomi[i],corpo+6);
    evidenzia(6,m,'M-98 0a98 98 0 1 0 196 0a98 98 0 1 0 -196 0');
  });
  p=spaccato(7,'domus');
  forma(p,'M193 43H695V607H193ZM257 57V241H679V57ZM509 244V335H679V244Z','#362622','none',1,.58);
  forma(p,'M503 253H684V328H503Z','#eab16d',oro,4);
  forma(p,'M516 328V259H674V328','none','#795536',6);
  forma(p,'M537 260V297M575 260V297M614 260V297M653 260V297M516 291H674','none','#99673e',5);
  forma(p,'M255 49V249H502V334H687','none','#fff2c6',22);
  forma(p,'M255 49V249H502V334H687','none',vino,13);
  richiamo(p,Q[7].nomi[0],14,292,'start','M17 304H150L324 249',324,249);
  richiamo(p,Q[7].nomi[1],880,111,'end','M878 124H736L474 165',474,165);
  var due8=Q[7].nomi[2].split(' a ');      // su due righe: su una sola la scritta finiva sul muro in ombra (22 dicembre 2026, sessione principale)
  scritta(p,869,400,due8[0],corpo,'end'); richiamo(p,'a '+due8[1],869,430,'end','M869 443H746L613 303',613,303);
  evidenzia(7,p,'M504 252H685V325H504Z');
  p=spaccato(8,'nerva',richiami9);
  evidenzia(8,p,'M165 422H311V484H165Z');
  evidenzia(8,p,'M240 225H597V321H240Z');
  /* Confronto finale a scale diverse. */
  p=tavole[9];
  var stretto=W<520&&H>W*.74;
  if(stretto){
    figura(p,'insula','translate(-28 120) scale(.55)');
    figura(p,'domus','translate(464 -8) scale(.43)');
    figura(p,'nerva','translate(434 288) scale(.53)');
    scritta(p,220,545,Q[9].nomi[0],corpo);
    scritta(p,660,299,Q[9].nomi[1],corpo);
    scritta(p,662,642,Q[9].nomi[2],corpo);
  }else{
    figura(p,'insula','translate(-12 175) scale(.37)');
    figura(p,'domus','translate(243 159) scale(.423)');
    figura(p,'nerva','translate(545 186) scale(.395)');
    scritta(p,154,491,Q[9].nomi[0],corpo);
    scritta(p,432,491,Q[9].nomi[1],corpo);
    scritta(p,717,491,Q[9].nomi[2],corpo);
  }
  var titolo=scritta(svg,W/2,testa*.72,'',Math.min(33,W/18.5),'middle','titolo');
  var sotto=scritta(svg,W/2,H-piede*.29,'',Math.min(21,W/23),'middle','nota');
  var nota=S.fuori('ig-ab-postilla'), lato=nota.parentNode, fonte=lato.querySelector('.ig-fonte p');
  if(!TEL&&W>600)lato.insertBefore(nota,lato.querySelector('.ig-comandi'));
  if(POCO){nota.hidden=true;fonte.parentNode.hidden=true;}
  S.passo=function(t){
    var i=0;
    while(i+1<Q.length&&t>=S.battute[i+1].t)i++;
    var q=Q[i];
    if(attuale!==i){
      if(attuale>=0)tavole[attuale].style.display='none';
      tavole[i].style.display='';attuale=i;campione=-1;
      titolo.textContent=q.titolo;
      sotto.textContent=q.schema||(i===0?(POCO?q.epoca:''):ABITARE.schema);
      nota.textContent=q.nota;
      fonte.lastChild.nodeValue=q.fonte||ABITARE.fonte;
      svg.setAttribute('aria-label',[q.epoca,q.titolo,q.nomi.join(', '),q.nota].join('. '));
    }
    var accenti=luci[i], dt=t-S.battute[i].t;
    if(POCO||!accenti.length||campione===dt||campione>=accenti.length*1700&&dt>=accenti.length*1700)return;
    campione=dt;
    accenti.forEach(function(l,j){
      var v=clamp((dt-j*1700)/1700,0,1), op=v===0||v===1?'0':(.32*Math.sin(Math.PI*v)).toFixed(3);
      if(l._luce!==op){l.setAttribute('opacity',op);l._luce=op;}
    });
  };
  /* Nell’elenco fermo ogni titolo richiama lo stesso disegno senza avviare il tempo. */
  S.fermo=function(colonna){
    var voci=colonna.querySelectorAll('.ig-elenco>li');
    Q.forEach(function(q,i){
      var li=voci[i], b=h('button','ig-ab-voce',q.titolo);
      b.type='button';li.insertBefore(b,li.querySelector('b').nextSibling);
      b.addEventListener('click',function(){
        var tacca=colonna.querySelectorAll('.ig-tacca')[i];
        if(tacca)tacca.click();
        colonna.scrollTop+=li.getBoundingClientRect().top-colonna.getBoundingClientRect().top-6;
      });
      if(!i)h('span',null,' '+q.nomi.join(' · '),li);
      h('span','ig-ab-riserva',q.nota,li);
      h('span','ig-ab-fonte',q.fonte||ABITARE.fonte,li);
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
  curia:{d:CURIA, disegna:disegnaCuria, tappe:function(t){ return !t.intermezzo && (t.anno===384||t.anno===593||t.anno===630); }, da:function(t){ return t&&!t.intermezzo&&t.anno===384?'357':null; }},      // dal 26 novembre 2026 anche nel 384, al posto di «L'altare della Vittoria» (l'utente: «Sì»): da lì parte dal 357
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
/* Poitiers: accesa il 24 novembre 2026 sulla tappa del 711, dopo le prove a 393, 1280 e 812x375 e con ?fermo=1 (prima era scritta ma spenta) */
INFO.poitiers={d:POITIERS, disegna:disegnaPoitiers, tappe:function(t){ return t.anno===711&&!t.intermezzo; }};
INFO.partiti={d:PARTITI, disegna:disegnaPartiti, tappe:function(t){ return t.anno===590 || t.anno===852&&t.intermezzo || !t.intermezzo&&(t.anno===410||t.anno===455||t.anno===537||t.anno===546); }, da:function(t){ return t&&!t.intermezzo?({410:'408-414',455:'455',537:'537',546:'545-546'})[t.anno]||null:null; }};      // 16 dicembre 2026: nell'intermezzo «La città», accanto a «Roma si svuota» (il suo invito viene dopo, perché INFO.roma è scritta prima)
INFO.mura={d:CINTA,disegna:disegnaMura,tappe:function(t){return !t.intermezzo&&[271,537,546,846,852].indexOf(t.anno)>=0;},      // TAPPE 271, 537, 546, 846, 852
  da:function(t){return t&&!t.intermezzo?({271:'271',537:'536–537',546:'546',846:'846',852:'848–852'})[t.anno]||null:null;}};      // TAPPE 271, 537, 546, 846, 852
INFO.sanpietro={d:LUOGO,disegna:disegnaLuogo,tappe:function(t){return !t.intermezzo&&[235,330,630,800,846,852].indexOf(t.anno)>=0;},      // TAPPE 235, 330, 630, 800, 846, 852
  da:function(t){return t&&!t.intermezzo?({330:'IV secolo',630:'625–638',800:'25 dicembre 800',846:'Agosto 846',852:'848–852'})[t.anno]||null:null;}};      // dal 235 parte dall'inizio
INFO.goti={d:GOTI,disegna:disegnaGoti,tappe:function(t){return !t.intermezzo&&[378,418,493,526,552].indexOf(t.anno)>=0;},      // TAPPE 378, 418, 493, 526, 552
  da:function(t){return t&&!t.intermezzo?({418:'418 o 419',493:'493',526:'526',552:'552'})[t.anno]||null:null;}};      // TAPPE 418, 493, 526, 552
INFO.colosseo={d:COLOSSEO,disegna:disegnaColosseo,tappe:function(t){return !t.intermezzo&&[235,357,493].indexOf(t.anno)>=0;},      // TAPPE 235, 357 e 493
  da:function(t){return t&&!t.intermezzo?({357:COLOSSEO.quadri[4][0],493:COLOSSEO.quadri[7][0]})[t.anno]||null:null;}};      // TAPPE 357 e 493
INFO.abitare={d:ABITARE,disegna:disegnaAbitare,tappe:function(t){return !t.intermezzo&&t.anno===235;}};      // TAPPE 235
var ORDINE=['sanpietro','colosseo','abitare','cielo','valeriano','mura','moneta','milvio','cristianesimo','adrianopoli','goti','curia','navi','barbari','sacco','catalaunici','sacchi','capobon','governo','terre','acquedotti','partiti','pantheon','poitiers','roma'];      /* «San Pietro, storia di un luogo» (sanpietro) dal 21 dicembre 2026, al posto della sua prima tappa, il 235: 22 in tutto */      /* «Le mura di Roma» (mura) dal 21 dicembre 2026, al posto della sua prima tappa, il 271: 21 in tutto */      /* «Dove finirono i Romani» (partiti) dal 16 dicembre 2026, al posto della sua prima tappa, il 590: 20 in tutto */      // in ordine di storia, secondo la PRIMA tappa in cui il bottone compare (251, 260, 284, 312, 330, 378, 384, 395, 406, 410, 451, 455, 468, 476, 476 «L'esercito», 537, 609, 711; «Roma si svuota» resta in fondo, come chiesto); rimesse in fila il 29 novembre 2026 (l'utente: «perchè quella sulla malattia che è la prima che si trova è la n. 15?»: era in fila dal 542 ma si apre già dal 251; anche Curia, Adrianopoli, Barbari e «L'esercito» stavano al posto di una tappa più tarda); riordinate il 23 novembre 2026 su richiesta dell'utente, con le tre nuove (ponte Milvio, Pantheon, Curia) aggiunte lo stesso giorno; «L'altare della Vittoria» è entrata nella Curia il 26 novembre 2026: 19 in tutto
var ICO={ play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  pausa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z" fill="currentColor"/></svg>',
  prima:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6v12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M18 6.5v11l-8.5-5.5z" fill="currentColor"/></svg>',
  dopo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 6v12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 6.5v11l8.5-5.5z" fill="currentColor"/></svg>',
  rivedi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12a6.5 6.5 0 1 0 2-4.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6.6 3.6v4.6h4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chiudi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' };
ICO.indietro='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 6.5v11L8 12z" fill="currentColor"/></svg>';
ICO.avanti='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 6.5v11L16 12z" fill="currentColor"/></svg>';      /* un passo indietro o avanti; Inizio e Fine hanno la sbarra */
/* le icone degli inviti: una per infografica */
var GLIFI={ valeriano:'<path d="M7 12l2.2-5 2.6 3 2.2-4 2.2 4 2.6-3 2.2 5z"/><rect x="7" y="13" width="14" height="2.2" rx=".6"/><path d="M9 18.5h10" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/><circle cx="8" cy="18.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="20" cy="18.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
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
    S.passo(t); var cv=t>1150; if(cop._v!==cv){ if(!cv){ cop.classList.remove('gira'); void cop.offsetWidth; cop.classList.add('gira'); } cop._v=cv; } cls(cop,'via',cv);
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
  function inizio(){ daAvv.hidden=true; t=0; fraseOra=null; subito(mostra); parti(); }
  function fineTutto(){ ferma(); t=S.dura; subito(mostra); segna(); }      // l'ultimo quadro, fermo e completo
  function vaiA(tt){ t=clamp(tt,0,S.dura); if(t<daT) daAvv.hidden=true; subito(mostra); if(t>=S.dura) vivo=false; segna(); if(vivo&&!raf){ prima=0; raf=requestAnimationFrame(va); } }
  var daT=-1;
  bInizio.addEventListener('click',inizio); bFine.addEventListener('click',fineTutto); daAvv.addEventListener('click',function(){ inizio(); bP.focus(); });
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
  ctl={vai:function(f){ ferma(); t=clamp(f,0,1)*S.dura; if(t<daT) daAvv.hidden=true; subito(mostra); segna(); },
    quadri:function(){ return S.battute.map(function(b){ return {f:S.dura?b.t/S.dura:0,anno:String(b.anno)}; }); }};      // per la prova delle scritte (src/prove/infografiche-scritte.js)
  costruisci();
  if(POCO){ t=S.dura; subito(mostra); comandi.hidden=true; var ul=h('ol','ig-elenco',null,lato); lato.insertBefore(ul,fonte);
    S.battute.forEach(function(b){ var li=h('li',null,null,ul); h('b',null,String(b.anno),li); li.appendChild(document.createTextNode(' '+b.testo)); });
    if(S.fermo) lato.insertBefore(S.fermo(lato),fonte); frase.hidden=true; fuoco(bx); }
  else { var da=I.da&&I.da(tp), bd=da&&S.battute.filter(function(x){ return x.anno===da; })[0]; if(bd){ t=Math.max(0,bd.t-300); daT=t; daAvv.textContent='Comincia da «'+da+'» · Vedi dall\'inizio'; daAvv.hidden=false; }      // aperta a metà: lo si dice, e un tocco porta all'inizio
    mostra(); fuoco(bP); raf=requestAnimationFrame(va); }
  /* il fuoco va al primo comando senza far scorrere la finestra: sui telefoni bassi (e sugli Android con le scritte ingrandite) il bottone sta sotto il bordo, e la finestra
     scorreva fino a lui, lasciando la × mezza coperta in alto (25 novembre 2026, segnalato dall'utente) */
  function fuoco(b){ try{ b.focus({preventScroll:true}); }catch(e){ b.focus(); } dlg.scrollTop=0; }
}
function chiudi(){ if(raf) cancelAnimationFrame(raf); raf=0; ctl=null; scattiTok++; if(window.RM) RM.sottoFinestra=false; document.documentElement.classList.remove('ig-aperta'); if(dlg){ var d=dlg; dlg=null; try{ d.close(); }catch(e){} d.remove(); if(sgancia){ var s=sgancia; sgancia=null; s(); } } }

/* il bottone sotto il testo della tappa */
var posto=document.getElementById('tDaLeggere'), box=null;
if(posto){ box=document.createElement('div'); box.className='ig-inviti'; box.hidden=true; posto.parentNode.insertBefore(box,posto); }
function inviti(i,t){
  if(!box) return; box.textContent=''; var ci=Object.keys(INFO).filter(function(k){ return INFO[k].tappe(t); }); box.hidden=!ci.length;
  ci.forEach(function(k){ var b=h('button','ig-invito ig-inv-'+k,null,box); b.type='button';
    var ic=h('span','ig-inv-icona',null,b); ic.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true" fill="currentColor">'+GLIFI[k]+'</svg>';
    var s=h('span','ig-testi',null,b); h('span','ig-inv-occh','Infografica animata',s); h('b',null,INFO[k].d.titolo,s); h('span','ig-inv-sotto',INFO[k].d.invito||'Guarda in un minuto',s);      // CINTA.invito
    h('span','ig-play',null,b).innerHTML=ICO.play; b.addEventListener('click',function(){ apri(k,t); }); });
}
if(window.RM_pagina && box){ RM_pagina.quando(inviti); var T0=(D.TAPPE||[])[RM_pagina.tappa()]; if(T0) inviti(RM_pagina.tappa(),T0); }      // anche la tappa aperta all'avvio
/* per le prove: vai(f) ferma l'animazione aperta e la porta alla frazione f (da 0 a 1); ?info=<roma|terre|moneta|sacco|navi|governo|valeriano|milvio|pantheon|curia|adrianopoli|catalaunici|capobon|sacchi|acquedotti|barbari|poitiers|cristianesimo|cielo|partiti|mura|sanpietro>&infop=<0..1> la apre da sola;
   ?info=altare, il nome di prima dell'infografica entrata nella Curia, apre la Curia dal quadro del 357, come dalla tappa del 384 */
window.RM_infografiche={apri:apri, chiudi:chiudi, vai:function(f){ if(ctl) ctl.vai(f); }, elenco:ORDINE.slice(), quadri:function(){ return ctl?ctl.quadri():[]; }};
(function(){ var q=/[?&]info=(\w+)/.exec(location.search), f=/[?&]infop=([\d.]+)/.exec(location.search); if(!q) return; var k=q[1], tp=null; if(k==='altare'){ k='curia'; tp={anno:384}; } if(!INFO[k]) return;
  setTimeout(function(){ apri(k,tp); if(f) setTimeout(function(){ RM_infografiche.vai(+f[1]); },300); },900); })();
})();
