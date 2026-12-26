/* Il diario delle chiusure (26 dicembre 2026): quando il telefono chiude la pagina da solo, per memoria o altro, non resta traccia della causa. Qui si annota, SOLO in questo browser, che cosa si stava facendo;
   alla riapertura, se la pagina non si era chiusa da sé in modo pulito, le ultime annotazioni passano nel diario. Si legge aprendo la pagina con ?diario=1. Niente viene spedito in rete. */
(function(){
'use strict';
var K='rm-vivo', L='rm-diario', inizio=Date.now(), pag=/roma\.html/.test(location.pathname)?'Roma in 3D':'pagina', passi=[];
function leggi(){ try{ return JSON.parse(localStorage.getItem(L)||'[]'); }catch(e){ return []; } }
try{ var v=JSON.parse(sessionStorage.getItem(K)||'null'); sessionStorage.removeItem(K); if(v && Date.now()-v.ora<120000 && !(performance.getEntriesByType && (performance.getEntriesByType('navigation')[0]||{}).type==='navigate' && v.pagina!==pag)){ var d=leggi(); d.push(v); localStorage.setItem(L,JSON.stringify(d.slice(-12))); } }catch(e){}
function scrivi(){ if(document.visibilityState!=='visible') return; var R=window.RM, i=R&&R.renderer&&R.renderer.info, o={ora:Date.now(), pagina:pag, aperta:Math.round((Date.now()-inizio)/1000), dove:location.hash||'inizio', schermo:innerWidth+'x'+innerHeight+' @'+(window.devicePixelRatio||1), passi:passi};
  if(i) o.grafica='geometrie '+i.memory.geometries+', immagini '+i.memory.textures+', programmi '+(i.programs||[]).length+', livello '+(R.livello==null?'?':R.livello); if(performance.memory) o.memoria=Math.round(performance.memory.usedJSHeapSize/1048576)+' MB'; o.tele=document.getElementsByTagName('canvas').length;
  try{ sessionStorage.setItem(K,JSON.stringify(o)); }catch(e){} }
function pulito(){ try{ sessionStorage.removeItem(K); }catch(e){} }
function nota(t){ passi.push(Math.round((Date.now()-inizio)/1000)+' s · '+t); if(passi.length>12) passi.shift(); scrivi(); }
nota('aperta'); setInterval(scrivi,4000);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') scrivi(); else pulito(); }); window.addEventListener('pagehide',pulito); window.addEventListener('pageshow',function(e){ if(e.persisted) nota('ritrovata'); });
window.addEventListener('hashchange',function(){ nota('tappa '+location.hash); });
window.addEventListener('error',function(e){ if(e.message) nota('errore: '+String(e.message).slice(0,120)+' '+String(e.filename||'').split('/').pop()+':'+(e.lineno||'')); });
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('button,a,[role=button]'); if(b) nota('tocco: '+(b.getAttribute('aria-label')||b.textContent||b.id||'').replace(/\s+/g,' ').trim().slice(0,46)); },true);
document.addEventListener('webglcontextlost',function(){ nota('la grafica si è fermata'); },true);
/* quanto ci mette la città ad aprirsi, fase per fase (roma.html): le ultime sei aperture, sempre solo in questo browser */
var A='rm-aperture'; function aperture(){ try{ return JSON.parse(localStorage.getItem(A)||'[]'); }catch(e){ return []; } }
function apertura(t){ nota('città pronta'); try{ var d=aperture(); d.push({ora:Date.now(), schermo:innerWidth+'x'+innerHeight, fasi:t}); localStorage.setItem(A,JSON.stringify(d.slice(-6))); }catch(e){} }
function dette(){ var d=aperture(); if(!d.length) return ''; return '\n\nAperture della Roma in 3D\n'+d.map(function(v){ var f=v.fasi; return new Date(v.ora).toLocaleString('it-IT')+' · '+v.schermo+' · '+(f[f.length-1][1]/1000).toFixed(1)+' s\n   '+f.slice(0,-1).map(function(x,i){ return x[0]+' '+((f[i+1][1]-x[1])/1000).toFixed(1); }).join(' · '); }).join('\n'); }
window.RM_diario={nota:nota, leggi:leggi, apertura:apertura, aperture:aperture};
if(/[?&]diario=1/.test(location.search)) window.addEventListener('load',function(){ var d=leggi(), t=d.length?d.map(function(v){ return new Date(v.ora).toLocaleString('it-IT')+' · '+v.pagina+' '+v.dove+' · aperta da '+v.aperta+' s · '+v.schermo+(v.memoria?' · '+v.memoria:'')+' · tele '+v.tele+(v.grafica?' · '+v.grafica:'')+'\n   '+v.passi.join('\n   '); }).join('\n\n'):'Nessuna chiusura annotata in questo browser.'; t+=dette();
  var s=document.createElement('section'); s.setAttribute('role','dialog'); s.setAttribute('aria-label','Diario delle chiusure'); s.style.cssText='position:fixed;inset:0;z-index:3000;overflow:auto;padding:20px;background:#FBF8F1;color:#221C18;font:15px/1.5 system-ui,sans-serif'; var p=document.createElement('pre'); p.style.cssText='white-space:pre-wrap;margin:0 0 16px;font:inherit'; p.textContent=t;
  function bott(x,f){ var b=document.createElement('button'); b.type='button'; b.textContent=x; b.style.cssText='min-height:44px;margin:0 10px 10px 0;padding:0 18px;border:0;border-radius:22px;background:#7A1F2B;color:#FFF7E6'; b.onclick=f; s.appendChild(b); return b; }
  s.appendChild(p); if(d.length||aperture().length){ bott('Copia',function(){ var b=this; if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){ b.textContent='Copiato'; }); }); bott('Svuota',function(){ try{ localStorage.removeItem(L); localStorage.removeItem(A); }catch(e){} p.textContent='Vuoto.'; }); } bott('Chiudi',function(){ s.remove(); }); document.body.appendChild(s); });
})();
