/* Le vedute di Roma della pagina leggera e del velo di roma.html (26 dicembre 2026): una per anno di tappa, sempre dallo stesso punto, a sud, sopra il Circo Massimo: si vedono il Tevere, il Palatino, il Colosseo e tutta la città.
   PORTA=8782 node src/roma/vedute.mjs [235,251,…] [su=cartella]      gli anni (senza, tutte le tappe); escono <anno>.png (coricata, 1600 x 1000) e <anno>_v.png (in piedi, 900 x 1600). Circa 9 secondi per anno.
   Poi python src/roma/vedute.py <cartella> le scrive in img/vedute/ come webp. Se la città cambia si rifanno tutte. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..'), P=+(process.env.PORTA||8779), ARG=process.argv.slice(2), CHI=(ARG.find(a=>/^[\d,]+$/.test(a))||'').split(',').filter(Boolean).map(Number), USC=path.resolve(ARG.find(a=>/^su=/.test(a))?.slice(3)||path.join(R,'src','prove','vedute'));
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{ const u=decodeURIComponent(new URL(q.url,'http://x').pathname); const f=path.normalize(path.join(R,u)); if(!f.startsWith(R)){ r.writeHead(403).end(); return; } fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404).end(); return; } r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'}).end(d); }); }).listen(P);
const PROF=path.join(os.tmpdir(),'vedute-'+process.pid), pausa=ms=>new Promise(r=>setTimeout(r,ms));
const edge=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+PROF,'--window-size=1280,800','--no-first-run','--no-default-browser-check','--disable-extensions','--ignore-gpu-blocklist','about:blank'],{stdio:'ignore'});
let ws,n=0,esito=0; const att={};
const m=(method,params={})=>new Promise(r=>{ const i=++n; att[i]=r; ws.send(JSON.stringify({id:i,method,params})); });
const v=async e=>{ const r=await m('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true}); if(r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,400)); return r.result?.result?.value; };
try{
  let pg; for(let k=0;k<80&&!pg;k++){ await pausa(250); try{ const D=+fs.readFileSync(path.join(PROF,'DevToolsActivePort'),'utf8').split(/\r?\n/)[0]; pg=(await (await fetch('http://127.0.0.1:'+D+'/json')).json()).find(x=>x.type==='page'); }catch(e){} }
  ws=new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r); ws.onmessage=e=>{ const d=JSON.parse(e.data); if(d.id&&att[d.id]){ att[d.id](d); delete att[d.id]; } };
  await m('Page.enable'); await m('Runtime.enable');   const OCCHI={h:{L:1600,A:1000,a:[10,2,0],da:[60,95,215]}, v:{L:900,A:1600,a:[4,2,-30],da:[62,190,330]}};
  const misura=o=>m('Emulation.setDeviceMetricsOverride',{width:o.L,height:o.A,deviceScaleFactor:1,mobile:false});
  const camera=o=>v(`(function(){ var c=RM.controlli, k=RM.camera; c.enabled=false; c.target.set(${o.a}); k.position.set(${o.da}); k.lookAt(${o.a}); k.updateMatrixWorld(); return 1; })()`);
  await misura(OCCHI.h); await m('Page.navigate',{url:`http://127.0.0.1:${P}/roma.html?qualita=alta&scala=1&fermo=no#300`});
  for(let k=0;k<600;k++){ await pausa(300); if(await v('!!(window.RM&&RM.MONUMENTI&&window.RM_pagina&&!document.getElementById("sipario")&&document.readyState==="complete")')) break; } await pausa(1500);
  await v(`(function(){ ['btnStrade','btnColli','btnRegioni'].forEach(function(i){ var b=document.getElementById(i); if(b&&b.getAttribute('aria-pressed')==='true') b.click(); }); var s=document.createElement('style'); s.textContent='.riquadro.roma>*:not(#scena),.riquadro.roma::after,.tempo,.etichette3d,.capi3d,.strade3d,.colli3d{display:none!important}'; document.head.appendChild(s); RM.sposta(0,0); RM.sposta=function(){}; return 1; })()`);
  const anni=CHI.length?CHI:JSON.parse(await v('JSON.stringify(Array.from(new Set(RM_DATI.TAPPE.map(function(t){ return t.anno; }))))')); fs.mkdirSync(USC,{recursive:true});
  for(const a of anni){ await v(`RM_pagina.anno(${a}),1`); await misura(OCCHI.h); await camera(OCCHI.h); await pausa(4200);
    for(const q of ['h','v']){ const o=OCCHI[q]; if(q==='v') await misura(o); await pausa(q==='v'?500:0); await camera(o); await v('RM.renderer.shadowMap.needsUpdate=true,1'); await pausa(1300); await camera(o); await pausa(250); const c=await m('Page.captureScreenshot',{format:'png'}); fs.writeFileSync(path.join(USC,a+(q==='v'?'_v':'')+'.png'),Buffer.from(c.result.data,'base64')); }
    console.log(a,await v('RM.renderer.info.render.triangles')); }
}catch(e){ console.log('GUASTO',e.message); esito=2; }
finally{ try{ await m('Browser.close'); }catch(e){} await pausa(700); try{ edge.kill(); }catch(e){} srv.close(); for(let k=0;k<6;k++){ try{ fs.rmSync(PROF,{recursive:true,force:true}); break; }catch(e){ await pausa(500); } } process.exit(esito); }
