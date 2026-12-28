/* Quanto dura ogni infografica, misurato aprendole tutte (24 dicembre 2026).
   node src/collaudo/durate.mjs            scrive la tabella DURATA in js/inviti.js (secondi)
   node src/collaudo/durate.mjs --prova    confronta soltanto: esce con 1 se una durata scritta si scosta di più di 2 secondi
   Da rilanciare quando cambiano i tempi di un'infografica. PORTA (8779) come il collaudo. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..'), P=+(process.env.PORTA||8779), FILE=path.join(R,'js','inviti.js'), PROVA=process.argv.includes('--prova');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
/* la pagina senza la città: bastano i dati, la carta e le infografiche */
const pagina=()=>fs.readFileSync(path.join(R,'index.html'),'utf8').replace(/<script[^>]*src="[^"]*(three|base|costruttore|monumenti|rilievi|nuclei|mura|citta|vita|eventi|cammina|camera|confronto|scene-tappe)[^"]*"[^>]*><\/script>/g,'').replace('</body>','<script>addEventListener("load",function(){ RM_inviti.prepara(); })</script>\n</body>');      // la pagina le scarica a richiesta: qui subito, ma sempre da js/inviti.js, che porta anche i loro caratteri (27 dicembre 2026: senza, 27 scritte larghe il falso)
const srv=http.createServer((q,r)=>{ const u=decodeURIComponent(new URL(q.url,'http://x').pathname); if(u==='/'){ r.writeHead(200,{'content-type':T['.html']}).end(pagina()); return; } const f=path.normalize(path.join(R,u)); if(!f.startsWith(R)){ r.writeHead(403).end(); return; } fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404).end(); return; } r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'}).end(d); }); }).listen(P);
const PROF=path.join(os.tmpdir(),'durate-'+process.pid), pausa=ms=>new Promise(r=>setTimeout(r,ms));
const edge=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+PROF,'--window-size=1280,800','--no-first-run','--no-default-browser-check','--disable-extensions','about:blank'],{stdio:'ignore'});
let ws,n=0,esito=0; const att={};
const m=(method,params={})=>new Promise(r=>{ const i=++n; att[i]=r; ws.send(JSON.stringify({id:i,method,params})); });
const v=async e=>{ const r=await m('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true}); if(r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,400)); return r.result?.result?.value; };
try{
  let pg; for(let k=0;k<80&&!pg;k++){ await pausa(250); try{ const D=+fs.readFileSync(path.join(PROF,'DevToolsActivePort'),'utf8').split(/\r?\n/)[0]; pg=(await (await fetch('http://127.0.0.1:'+D+'/json')).json()).find(x=>x.type==='page'); }catch(e){} }
  ws=new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r); ws.onmessage=e=>{ const d=JSON.parse(e.data); if(d.id&&att[d.id]){ att[d.id](d); delete att[d.id]; } };
  await m('Page.enable'); await m('Runtime.enable'); await m('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]}); await m('Page.navigate',{url:`http://127.0.0.1:${P}/?moto=1`});
  for(let k=0;k<120;k++){ await pausa(250); if(await v('!!(window.RM_infografiche&&RM_infografiche.elenco)')) break; }
  await pausa(800); const D={}; for(const k of await v('RM_infografiche.elenco')){ await v(`RM_infografiche.apri('${k}')`); await pausa(250); D[k]=Math.round(await v('RM_infografiche.dura()')/1000); }
  const s=fs.readFileSync(FILE,'utf8'), re=/var DURATA=\{[^}]*\};/, ora=s.match(re)[0], nuova='var DURATA={'+Object.keys(D).map(k=>k+':'+D[k]).join(',')+'};';
  if(PROVA){ const V=Object.fromEntries([...ora.matchAll(/(\w+):(\d+)/g)].map(q=>[q[1],+q[2]])); const no=Object.keys(D).filter(k=>Math.abs((V[k]||0)-D[k])>2); console.log(no.length?'durate da riscrivere: '+no.map(k=>k+' '+(V[k]||'manca')+' -> '+D[k]).join(', '):'durate a posto: '+Object.keys(D).length); esito=no.length?1:0; }
  else { fs.writeFileSync(FILE,s.replace(re,nuova)); console.log(nuova); }
}catch(e){ console.log('GUASTO',e.message); esito=2; }
finally{ try{ await m('Browser.close'); }catch(e){} await pausa(700); try{ edge.kill(); }catch(e){} srv.close(); for(let k=0;k<6;k++){ try{ fs.rmSync(PROF,{recursive:true,force:true}); break; }catch(e){ await pausa(500); } } process.exit(esito); }
