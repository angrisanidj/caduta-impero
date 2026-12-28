/* L'ATTO IN BREVE (27 dicembre 2026): com'era sotto la linea del tempo del sito di prima (js/atti.js), ora è una pagina (#atto-1 … #atto-6) che si apre dal cartello di inizio atto e dall'indice.
   Il sommario, la carta all'inizio e alla fine dell'atto (o tappa per tappa), i numeri prima e dopo, le tappe. Niente dati nuovi: carte e numeri sono quelli delle tappe, letti agli anni dell'atto; la freccia dice solo se il
   secondo valore è più alto o più basso del primo. Arriva quando lo si apre: js/racconto.js, pagAtto */
window.RM_ATTO=function(o,n,q){
'use strict';
var h=q.h, T=q.T, D=q.D, C=q.C, U=D.CURVE, at=D.ATTI[n], mie=[], passi=[], ora=0, timer=0, righe=[], NS='http://www.w3.org/2000/svg';
T.forEach(function(t,i){ if(q.atto(t)===n) mie.push(i); });
function stati(a){ var r=T[0].regioni; T.forEach(function(t){ if(t.anno<=a) r=t.regioni; }); return r; }
o.classList.add('breve'); o.appendChild(h('p','testo-lungo pg-intro',at.sommario));
/* la carta */
passi.push({a:at.da,s:stati(at.da),i:-1}); mie.forEach(function(i){ var t=T[i]; if(t.intermezzo) return; if(t.anno<=at.da){ if(t.anno===at.da) passi[0].i=i; return; } if(t.anno<at.a) passi.push({a:t.anno,s:t.regioni,i:i}); }); passi.push({a:at.a,s:stati(at.a),i:-1}); mie.forEach(function(i){ if(!T[i].intermezzo&&T[i].anno===at.a) passi[passi.length-1].i=i; });
var fg=h('figure','br-carta'), mp=h('div','br-mappa'), carta=C.miniatura(), anno=h('b','br-anno'), com=h('div','br-comandi'), lg=h('div','vbs'), voci=[];
mp.appendChild(carta.svg); mp.appendChild(anno); fg.appendChild(mp); fg.appendChild(com); fg.appendChild(lg); o.appendChild(fg);
var bDa=h('button','',at.da+' · inizio'), bA=h('button','',at.a+' · fine'), bGi=h('button','br-gioca','Tappa per tappa'); bGi.insertBefore(q.icona('M8 5l11 7-11 7z'),bGi.firstChild); [bDa,bA,bGi].forEach(function(b){ com.appendChild(b); }); bGi.hidden=passi.length<3; bGi.setAttribute('aria-label','Segui sulla carta le tappe di questo atto');
function mostra(p){ ora=p; carta.mostra(passi[p].s,passi[p].a); anno.textContent=passi[p].a; bDa.setAttribute('aria-pressed',p===0); bA.setAttribute('aria-pressed',p===passi.length-1); righe.forEach(function(r){ r[1].classList.toggle('in-carta',!!timer&&r[0]===passi[p].i); }); }
function ferma(){ clearTimeout(timer); timer=0; bGi.setAttribute('aria-pressed','false'); }
bDa.onclick=function(){ ferma(); mostra(0); }; bA.onclick=function(){ ferma(); mostra(passi.length-1); };
bGi.onclick=function(){ if(timer){ ferma(); mostra(ora); return; } var p=0; bGi.setAttribute('aria-pressed','true'); (function passo(){ if(!o.isConnected){ ferma(); return; } timer=1; mostra(p); if(p===passi.length-1){ ferma(); return; } p++; timer=setTimeout(passo,p===1?1400:2200); })(); };
C.vociPresenti(passi.map(function(x){ return x.s; }),at.a).forEach(function(v){ var b=h('button','vb'), i=h('i'); i.style.background=v[0]; b.appendChild(i); b.appendChild(h('span','',v[1])); b.setAttribute('aria-pressed','false'); voci.push(b);
  b.onclick=function(){ var su=b.getAttribute('aria-pressed')!=='true'; voci.forEach(function(x){ x.setAttribute('aria-pressed',su&&x===b); }); function ce(x){ for(var k in x.s) if((x.s[k]||'perso')===v[2]) return true; return v[2]==='perso'; } if(su&&!ce(passi[ora])){ ferma(); for(var p=0;p<passi.length;p++) if(ce(passi[p])){ mostra(p); break; } } carta.fuoco(su?v[2]:null); }; lg.appendChild(b); });
mostra(0);
/* i numeri, all'inizio e alla fine dell'atto */
var nu=h('section','sez numeri'), A0=T[0].anno, A1=T[T.length-1].anno; nu.appendChild(h('h3','','I numeri, dal '+at.da+' al'+(at.a>=800&&at.a<900?'l’':' ')+at.a)); o.appendChild(nu);
function X(a){ return ((Math.max(A0,Math.min(A1,a))-A0)/(A1-A0)*200).toFixed(1); }
function una(nome,v0,v1,n0,n1,nota,punti,max,fine){ var d=h('div','num'), s=document.createElementNS(NS,'svg'), g=h('strong','',v0===v1?v1:v0+' → '+v1); d.appendChild(h('span','',nome));
  if(n0!=null&&n1!=null&&v0!==v1&&n0!==n1){ var f=h('i','br-verso',n1>n0?'▲':'▼'); f.setAttribute('role','img'); f.setAttribute('aria-label',n1>n0?'sale':'scende'); g.appendChild(f); } d.appendChild(g);
  s.setAttribute('viewBox','0 0 200 40'); s.setAttribute('preserveAspectRatio','none'); s.setAttribute('aria-hidden','true'); s.setAttribute('class','curva'); var r=document.createElementNS(NS,'rect'); r.setAttribute('x',X(at.da)); r.setAttribute('width',Math.max(1,X(at.a)-X(at.da))); r.setAttribute('y',0); r.setAttribute('height',40); r.setAttribute('class','br-tratto'); s.appendChild(r);
  var e=document.createElementNS(NS,'path'); e.setAttribute('class','linea'); e.setAttribute('d',punti.map(function(z,i){ return (i?'L':'M')+X(z[0])+' '+(38-z[1]/max*34).toFixed(1); }).join('')); s.appendChild(e); d.appendChild(s); var as=h('p','asse'); as.appendChild(h('span','',A0)); as.appendChild(h('span','',A1)); d.appendChild(as); d.appendChild(h('small','',nota)); nu.appendChild(d); }
function quota(a){ return C.territorio(stati(a),a); } var q0=quota(at.da), q1=quota(at.a), sc=[]; T.forEach(function(t,i){ var v=C.territorio(t.regioni,t.anno); if(i) sc.push([t.anno,sc[sc.length-1][1]]); sc.push([t.anno,v]); });
una('Occidente governato da Roma',Math.round(q0)+'%',Math.round(q1)+'%',Math.round(q0),Math.round(q1),'percentuale del territorio misurata sulla carta',sc,125);
if(at.da<=330){ var ag=function(a){ return a<=U.argento.fine?Math.round(D.interp(U.argento.punti,a)):null; }, a0=ag(at.da), a1=ag(at.a); una(U.argento.nome,a0==null?'oro':a0+'%',a1==null?'oro':a1+'%',a0,a1,a1==null?'Tra il 309 e il 312 compare il solido, una moneta d’oro che resterà stabile per secoli.':'percentuale stimata di argento nella moneta',U.argento.punti,50); }
function pop(a){ return q.gente(a)[0].replace(' abitanti',''); } una(U.popolazione.nome,pop(at.da),pop(at.a).replace('≈ ',''),D.interp(U.popolazione.punti,at.da),D.interp(U.popolazione.punti,at.a),'valori centrali delle stime: il minimo e il massimo stanno nei numeri di ogni tappa',U.popolazione.punti,1200000);
var c0=Math.round(D.interp(U.commerci.punti,at.da)), c1=Math.round(D.interp(U.commerci.punti,at.a)); una(U.commerci.nome+' (I secolo = 100)',String(c0),String(c1),c0,c1,'relitti datati: contano le navi ritrovate, non le merci',U.commerci.punti,100);
/* le tappe */
var se=h('section','sez br-tappe'); se.appendChild(h('h3','','Le tappe dell’atto')); mie.forEach(function(i){ var t=T[i], b=h('button','tp'+(t.intermezzo?' inter':'')); b.appendChild(h('b','',t.intermezzo?'':t.anno)); var z=h('span','',t.titolo); if(t.intermezzo) z.appendChild(h('small','',T[i+1]?'Intermezzo':'La fine del racconto')); b.appendChild(z); b.appendChild(q.icona('M9 5l7 7-7 7')); b.onclick=function(){ q.vai(i); }; se.appendChild(b); righe.push([i,b]); }); o.appendChild(se);
};
