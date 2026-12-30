/* foto di tutti i quadri di «Come si abitava a Roma»: RADICE=<sito> node foto-tutte.mjs <cartella d'uscita> <misura> [quadri 1-11, virgole] [millisecondi, virgole]   (dal semaforo) */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const QUI=path.dirname(fileURLToPath(import.meta.url)), R=path.resolve(process.env.RADICE), P=+(process.env.PORTA||8793), fuori=path.resolve(process.argv[2]), quali=[process.argv[3]||'pc'], QN=(process.argv[4]||'1,2,3,4,5,6,7,8,9,10,11').split(',').map(Number), IST=(process.argv[5]||'5000,9000').split(',').map(Number); fs.mkdirSync(fuori,{recursive:true});
const MIS={pc:[1280,800,1,false],basso:[1280,599,1,false],tel:[390,844,2,true],cor:[844,390,2,true],rid:[1280,800,1,false]};
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff':'font/woff'};
const srv=http.createServer((q,r)=>{ let u=decodeURIComponent(new URL(q.url,'http://x').pathname); if(u==='/') u='/index.html'; const f=path.normalize(path.join(R,u)); if(!f.startsWith(R)){ r.writeHead(403).end(); return; } fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404).end(); return; } r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'no-store'}).end(d); }); }).listen(P);
const PROF=fs.mkdtempSync(path.join(os.tmpdir(),'fiamme31-')), pausa=ms=>new Promise(r=>setTimeout(r,ms));
const edge=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+PROF,'--no-first-run','--no-default-browser-check','--disable-extensions','--disable-component-update','--disable-background-networking','about:blank'],{stdio:'ignore'});
let ws,n=0; const att={}, err=[];
const m=(method,params={})=>new Promise(r=>{ const i=++n; att[i]=r; ws.send(JSON.stringify({id:i,method,params})); });
const v=async e=>{ const r=await m('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true}); if(r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,400)); return r.result?.result?.value; };
const guardia=setTimeout(()=>{ console.log('TEMPO SCADUTO'); edge.kill(); process.exit(4); },170000);
try{
  let pg; for(let k=0;k<80&&!pg;k++){ await pausa(250); try{ const D=+fs.readFileSync(path.join(PROF,'DevToolsActivePort'),'utf8').split(/\r?\n/)[0]; pg=(await (await fetch('http://127.0.0.1:'+D+'/json')).json()).find(x=>x.type==='page'); }catch(e){} }
  ws=new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r); ws.onmessage=e=>{ const d=JSON.parse(e.data); if(d.id&&att[d.id]){ att[d.id](d); delete att[d.id]; } else if(d.method==='Runtime.exceptionThrown') err.push(d.params.exceptionDetails.exception?.description?.slice(0,300)||d.params.exceptionDetails.text); else if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error') err.push(d.params.args.map(a=>a.value||a.description).join(' ').slice(0,300)); else if(d.method==='Log.entryAdded'&&d.params.entry.level==='error') err.push(d.params.entry.text+' '+(d.params.entry.url||'')); };
  await m('Page.enable'); await m('Runtime.enable'); await m('Log.enable');
  for(const k of quali){ const [W,H,dpr,mob]=MIS[k];
    await m('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:dpr,mobile:mob});
    await m('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:k==='rid'?'reduce':'no-preference'}]});
    await m('Page.navigate',{url:'about:blank'}); await m('Page.navigate',{url:`http://127.0.0.1:${P}/index.html?info=abitare${k==='rid'?'':'&moto=1'}`});
    let ok=false; for(let j=0;j<60&&!ok;j++){ await pausa(250); ok=await v('!!(window.RM_infografiche&&RM_infografiche.dura&&RM_infografiche.dura()>0)'); }
    if(!ok){ console.log(k,'non aperta'); continue; }
    await pausa(600);
    const q=await v('RM_infografiche.quadri()'), D=await v('RM_infografiche.dura()'); console.log('quadri',q.length,'durata',D);
    for(const n of QN){ const t0=q[n-1].f*D, fine=n<q.length?q[n].f*D:D; if(k==='rid'){ if(!globalThis.fatto){ globalThis.fatto=true; await v("(()=>{ const b=document.querySelector('.ig-versione'); if(b) b.click(); return !!b; })()"); await pausa(1800); } const D2=await v('RM_infografiche.dura()'); await v(`RM_infografiche.vai(${(t0+5000)/D2})`); await pausa(1200); const s=await m('Page.captureScreenshot',{format:'png'}); fs.writeFileSync(path.join(fuori,`${k}_${n}.png`),Buffer.from(s.result.data,'base64')); continue; }
      await v(`RM_infografiche.vai(${(t0+200)/D})`); await pausa(700);
      for(const i of IST){ const t=Math.min(t0+i,fine-300); await v(`RM_infografiche.vai(${t/D})`); await pausa(900); const s=await m('Page.captureScreenshot',{format:'png'}); fs.writeFileSync(path.join(fuori,`${k}_${n}_${i}.png`),Buffer.from(s.result.data,'base64')); } }
    console.log(k,'fatta');
  }
  console.log('errori:',err.length?err.join('\n'):'nessuno');
}catch(e){ console.log('GUASTO',e.message); }
finally{ clearTimeout(guardia); try{ await Promise.race([m('Browser.close'),pausa(2000)]); }catch(e){} await pausa(700); try{ edge.kill(); }catch(e){} srv.close(); for(let k=0;k<8;k++){ try{ fs.rmSync(PROF,{recursive:true,force:true}); break; }catch(e){ await pausa(500); } } process.exit(0); }
