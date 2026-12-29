/* Il collaudo della città (4 dicembre 2026): un comando solo, da lanciare dalla cartella del progetto prima di ogni pubblicazione.
     node src/collaudo/gira.mjs            anni 235, 300, 410, 550, 800, 852 a «media» e le 59 tappe avanti e indietro; confronto con src/collaudo/base.json; codice 1 se una classe peggiora
     node src/collaudo/gira.mjs --svelto   solo 300 e 800 (e le tappe)
     node src/collaudo/gira.mjs --base     come il giro completo, poi salva l'esito come base
     node src/collaudo/gira.mjs --foto     48 inquadrature fisse (300 e 800) in src/prove/collaudo-foto/<data>/, confronto col giro fotografico precedente
     node src/collaudo/gira.mjs --anni 410,552   anni a scelta;  --sonda "espressione"  valuta un'espressione nella pagina (per le prove)
   Senza dipendenze: un piccolo server statico sulla porta 8779 ed Edge senza finestra comandato col protocollo di debug (porta scelta da Edge, letta da DevToolsActivePort), con un profilo suo in %TEMP%.
   Alla fine chiude Edge e il server e cancella il profilo e i resti che Edge lascia in %TEMP% (scoped_dir*, edgecdp-*, edge_*, msedge_*, i .tmp «Cr24») nati durante il giro. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const QUI=path.dirname(fileURLToPath(import.meta.url)), RADICE=path.resolve(QUI,'..','..');
const A=process.argv.slice(2), ha=k=>A.includes(k), val=k=>{ const i=A.indexOf(k); return i>=0?A[i+1]:null; };
const SVELTO=ha('--svelto'), BASE=ha('--base'), FOTO=ha('--foto'), SONDA=val('--sonda'), SENZA_TAPPE=ha('--senza-tappe');
const ANNI=val('--anni')?val('--anni').split(',').map(Number):SVELTO?[300,800]:[235,300,410,550,800,852];
const PORTA=8779, T0=Date.now(); let DEBUG=0;      // la porta di debug: la sceglie Edge (vedi collega)
const EDGE=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p=>fs.existsSync(p));
const TEMP=os.tmpdir(), PROFILO=path.join(TEMP,'collaudo-edge-'+process.pid);
const sec=()=>((Date.now()-T0)/1000).toFixed(0)+' s';

/* ---- resti di Edge in %TEMP%: quelli che ci sono prima non si toccano ---- */
function resti(){ const o=new Set(); for(const n of fs.readdirSync(TEMP)){ if(/^(scoped_dir|edgecdp-|edge_|msedge_)/.test(n)) o.add(n); else if(/\.tmp$/i.test(n)){ try{ const fd=fs.openSync(path.join(TEMP,n),'r'), b=Buffer.alloc(4); fs.readSync(fd,b,0,4,0); fs.closeSync(fd); if(b.toString('latin1')==='Cr24') o.add(n); }catch(e){} } } return o; }
const PRIMA=resti();

/* ---- server statico ---- */
const TIPI={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.ico':'image/x-icon','.webp':'image/webp','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((q,r)=>{ let p=decodeURIComponent(q.url.split('?')[0].split('#')[0]); if(p.endsWith('/')) p+=fs.existsSync(path.join(RADICE,'roma.html'))?'roma.html':'index.html';
  const f=path.join(RADICE,p); if(!f.startsWith(RADICE)){ r.writeHead(403); return r.end(); }
  fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); return r.end(); } r.writeHead(200,{'Content-Type':TIPI[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'}); r.end(d); }); });
await new Promise((ok,ko)=>{ server.once('error',ko); server.listen(PORTA,'127.0.0.1',ok); });

/* ---- Edge ---- */
/* la porta di debug la sceglie Edge (0) e la scrive in DevToolsActivePort nel profilo: così non ci si collega mai a un Edge rimasto aperto da un altro giro */
const edge=spawn(EDGE,['--headless=new','--remote-debugging-port=0','--user-data-dir='+PROFILO,'--window-size=1280,800','--disable-extensions','--no-first-run','--no-default-browser-check','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-renderer-backgrounding','about:blank'],{stdio:'ignore'});
let ws=null, nid=0; const attese={}, errori=[];
/* i processi di Edge col nostro profilo (il processo lanciato passa la mano a un altro: il suo pid non basta) */
function processiEdge(){ try{ const r=spawnSync('powershell',['-NoProfile','-Command',"Get-CimInstance Win32_Process -Filter \"name='msedge.exe'\" | Where-Object { $_.CommandLine -like '*"+path.basename(PROFILO)+"*' } | ForEach-Object { $_.ProcessId }"],{encoding:'utf8'}); return (r.stdout||'').split(/\s+/).filter(Boolean).map(Number); }catch(e){ return []; } }
async function chiudi(codice){
  try{ if(DEBUG){ const v=await (await fetch('http://127.0.0.1:'+DEBUG+'/json/version')).json(); const b=new WebSocket(v.webSocketDebuggerUrl); await new Promise((ok,ko)=>{ b.onopen=ok; b.onerror=ko; setTimeout(ko,2000); }); b.send(JSON.stringify({id:1,method:'Browser.close'})); } }catch(e){}
  try{ if(ws) ws.close(); }catch(e){}
  await new Promise(r=>server.close(r));
  let vivi=[]; for(let k=0;k<10;k++){ await new Promise(r=>setTimeout(r,500)); vivi=processiEdge(); if(!vivi.length) break; if(k>=3) vivi.forEach(p=>{ try{ execSync('taskkill /PID '+p+' /T /F',{stdio:'ignore'}); }catch(e){} }); }
  try{ execSync('taskkill /PID '+edge.pid+' /T /F',{stdio:'ignore'}); }catch(e){}
  for(let k=0;k<8&&fs.existsSync(PROFILO);k++){ try{ fs.rmSync(PROFILO,{recursive:true,force:true}); }catch(e){ await new Promise(r=>setTimeout(r,1000)); } }
  const dopo=resti(); let tolti=0; for(const n of dopo) if(!PRIMA.has(n)){ try{ fs.rmSync(path.join(TEMP,n),{recursive:true,force:true}); tolti++; }catch(e){} }
  vivi=processiEdge();
  console.log('Pulizia: '+(vivi.length?'ATTENZIONE, restano '+vivi.length+' processi di Edge ('+vivi.join(', ')+')':'Edge chiuso')+', profilo '+(fs.existsSync(PROFILO)?'NON cancellato ('+PROFILO+')':'cancellato')+', '+tolti+' resti tolti da %TEMP%. Tempo totale '+sec()+'.');
  process.exit(codice); }
process.on('SIGINT',()=>chiudi(2));
async function collega(){ for(let k=0;k<60;k++){ try{ if(!DEBUG){ const f=path.join(PROFILO,'DevToolsActivePort'); if(!fs.existsSync(f)) throw 0; DEBUG=+fs.readFileSync(f,'utf8').split(/\r?\n/)[0]; if(!DEBUG) throw 0; } await (await fetch('http://127.0.0.1:'+DEBUG+'/json/version')).json(); const pg=await (await fetch('http://127.0.0.1:'+DEBUG+'/json/new?about:blank',{method:'PUT'})).json(); if(pg&&pg.webSocketDebuggerUrl) return pg; }catch(e){} await new Promise(r=>setTimeout(r,500)); } throw new Error('Edge non risponde'); }      // una scheda nuova, nostra: Edge apre anche pagine sue (edge://sync-confirmation-dialog)
function manda(method,params={}){ return new Promise(r=>{ const i=++nid; attese[i]=r; ws.send(JSON.stringify({id:i,method,params})); }); }
async function valuta(expr,ms=600000){ const r=await manda('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true,timeout:ms});
  if(r.result&&r.result.exceptionDetails) throw new Error('Errore nella pagina: '+JSON.stringify(r.result.exceptionDetails).slice(0,800)); return r.result&&r.result.result?r.result.result.value:undefined; }
async function apri(){ const pg=await collega(); ws=new WebSocket(pg.webSocketDebuggerUrl);
  ws.onmessage=e=>{ const m=JSON.parse(e.data); if(m.id&&attese[m.id]){ attese[m.id](m); delete attese[m.id]; return; }
    if(m.method==='Runtime.exceptionThrown') errori.push({tipo:'eccezione',testo:(m.params.exceptionDetails.exception&&m.params.exceptionDetails.exception.description||m.params.exceptionDetails.text||'').slice(0,300),url:m.params.exceptionDetails.url||''});
    else if(m.method==='Runtime.consoleAPICalled' && m.params.type==='error') errori.push({tipo:'console',testo:m.params.args.map(a=>a.value||a.description||'').join(' ').slice(0,300)});
    else if(m.method==='Log.entryAdded' && m.params.entry.level==='error') errori.push({tipo:'log',testo:(m.params.entry.text||'').slice(0,300),url:m.params.entry.url||''}); };
  await new Promise(r=>ws.onopen=r);
  await manda('Runtime.enable'); await manda('Log.enable'); await manda('Page.enable');
  await manda('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false,screenWidth:1920,screenHeight:1080});
  const t=Date.now(); await manda('Page.navigate',{url:'http://127.0.0.1:'+PORTA+'/?qualita=media&riquadri=0&scene=sempre'+(FOTO?'&qualita=fissa':'')+'#300'});      // scene=sempre (11 dicembre 2026): le scene delle tappe si accendono da sole nel loro anno, come prima delle scene su richiesta; qualita=fissa per le foto (29 dicembre 2026): il regolatore spegneva le ombre a metà degli scatti
  for(let k=0;k<240;k++){ await new Promise(r=>setTimeout(r,500)); try{ if(await valuta('!!(window.RM&&RM.disegnata&&window.RM_pagina&&RM.frame&&RM.scene)',5000)) break; }catch(e){} if(k===239) throw new Error('La pagina non finisce di caricarsi'); }
  const costruzione=Date.now()-t;
  await valuta("new Promise(function(r,e){ var s=document.createElement('script'); s.src='src/collaudo/collaudo.js?'+Date.now(); s.onload=function(){ r(1); }; s.onerror=e; document.head.appendChild(s); })");
  return costruzione; }

/* ---- il confronto con la base ---- */
function confronta(ora,base){ const righe=[]; let peggio=0;
  for(const a of Object.keys(ora.anni)){ const O=ora.anni[a].classi, B=base&&base.anni[a]?base.anni[a].classi:null;
    for(const c of Object.keys(O).sort()){ const o=O[c].n, b=B&&B[c]?B[c].n:null, tol=O[c].tolleranza||0, d=b==null?null:o-b, pg=(/^errore/.test(c))||(d!=null&&d>tol);
      if(pg) peggio++; righe.push([c,a,b==null?'—':b,o,d==null?'nuova':(d>0?'+'+d:d)+(pg?'  PEGGIORA':'')]); } }
  if(ora.tappe){ const b=base&&base.tappe?base.tappe.errori:null, o=ora.tappe.errori, pg=b!=null?o>b:o>0; if(pg) peggio++; righe.push(['dati.erroriTappe','tutti',b==null?'—':b,o,b==null?'nuova':((o-b>0?'+':'')+(o-b))+(pg?'  PEGGIORA':'')]); }
  return {righe,peggio}; }
function tabella(R){ const w=[0,0,0,0,0]; const T=[['classe','anno','base','ora','differenza'],...R]; T.forEach(r=>r.forEach((v,i)=>w[i]=Math.max(w[i],String(v).length)));
  return T.map(r=>r.map((v,i)=>i>=2&&i<=3?String(v).padStart(w[i]):String(v).padEnd(w[i])).join('  ')).join('\n'); }

/* ---- l'elenco di tutti i casi (src/collaudo/casi.md, rifatto a ogni giro): un caso visto in più anni sta su una riga sola con gli anni;
   in ogni classe dal più visibile: grandezza del difetto divisa per (1 + distanza dal Foro in km) ---- */
function elencoCasi(e){ const per={}, anni=Object.keys(e.anni);
  for(const a of anni){ const K=e.anni[a].classi; for(const c of Object.keys(K)){ const C=K[c], L=C.tuttiCasi||C.casi||[]; const P=per[c]||(per[c]={soglia:C.soglia,n:{},m:new Map()}); P.n[a]=C.n;
      for(const q of L){ const k=q.che+'@'+Math.round(q.x/10)+','+Math.round(q.z/10); const v=P.m.get(k); if(v){ v.anni.push(a); v.quanto=Math.max(v.quanto,Math.abs(q.quanto)); } else P.m.set(k,{q,anni:[a],quanto:Math.abs(q.quanto)}); } } }
  let s='# Collaudo della città: tutti i casi\n\nScritto da `node src/collaudo/gira.mjs` il '+new Date(e.quando).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})+' (commit '+e.commit+'). Coordinate in metri dal Foro (x verso est, z verso sud). «quanto» si legge nella soglia della classe. Le classi con più di 20 casi in un anno elencano i primi 400 per grandezza.\n';
  for(const c of Object.keys(per).sort()){ const P=per[c], R=[...P.m.values()].map(v=>({...v,vis:v.quanto/(1+Math.hypot(v.q.x,v.q.z)/1000)})).sort((a,b)=>b.vis-a.vis);
    s+='\n## '+c+'\n\n'+P.soglia+'\n\nCasi per anno: '+anni.map(a=>a+' '+(P.n[a]!=null?P.n[a]:'—')).join(', ')+'\n\n';
    if(c==='gente'){ s+='(per mille delle figure; i posti elencati sono il primo fotogramma)\n'; }
    R.forEach((v,i)=>{ const q=v.q, an=v.anni.length===anni.length?'tutti gli anni':v.anni.join(', '); s+=(i+1)+'. '+q.che+' — quanto '+q.quanto+' — x '+q.x+', z '+q.z+' — '+(q.dove||'')+' — '+an+'\n'; }); }
  return s; }

/* ---- il giro fotografico ---- */
const VISTE=[];
for(let r=0;r<3;r++) for(let c=0;c<4;c++) VISTE.push({n:'griglia-'+(r*4+c+1),x:-190+c*130,z:-200+r*180,d:120,az:200,el:40});      // la città dentro le mura, a mezza altezza
[['ponte-elio',-157,-114,32,250,35],['porta-prenestina',249,10,30,230,35],['dolabella',82,76,22,200,35],['isola-tiberina',-62,24,30,220,40],['foro',2,2,32,200,38],['colosseo',58,32,36,210,38],
 ['circo-massimo',-5,58,48,200,40],['circo-variano',289.5,60,40,200,40],['emporio',-75,155,40,240,40],['gianicolo',-185,40,50,250,38],['san-pietro',-215,-105,40,180,38],['castra',180,-165,40,200,40]].forEach(v=>VISTE.push({n:v[0],x:v[1],z:v[2],d:v[3],az:v[4],el:v[5]}));
async function giroFoto(){ const oggi=new Date().toISOString().slice(0,10), dir=path.join(RADICE,'src','prove','collaudo-foto'); fs.mkdirSync(dir,{recursive:true});
  const prima=fs.readdirSync(dir).filter(n=>/^\d{4}-\d\d-\d\d/.test(n)).sort(); let nome=oggi, k=2; while(fs.existsSync(path.join(dir,nome))) nome=oggi+'-'+(k++);
  const prec=prima.length?path.join(dir,prima[prima.length-1]):null, qui=path.join(dir,nome); fs.mkdirSync(qui);
  const cambi=[];
  for(const anno of [300,800]){ await valuta('(async function(){ window.RM_mappa&&RM_mappa.fermaRegia&&RM_mappa.fermaRegia(); RM.senzaGiro=true; RM_pagina.anno('+anno+'); for(var i=0;i<4;i++){ RM.frame.forEach(function(f){ f(.1); }); await new Promise(function(r){ setTimeout(r,30); }); } RM_pagina.anno('+anno+'); return 1; })()');
    const urls=[], tit=[];
    for(const v of VISTE){ const url=await valuta('RM_collaudoFoto('+JSON.stringify(v)+')'); const f=anno+'-'+v.n+'.jpg'; fs.writeFileSync(path.join(qui,f),Buffer.from(url.split(',')[1],'base64')); urls.push(url); tit.push(anno+' '+v.n);
      if(prec&&fs.existsSync(path.join(prec,f))){ const vecchio='data:image/jpeg;base64,'+fs.readFileSync(path.join(prec,f)).toString('base64'); const q=await valuta('RM_collaudoDiff('+JSON.stringify(vecchio)+','+JSON.stringify(url)+')'); cambi.push([f,q]); } }
    const fo=await valuta('RM_collaudoFoglio('+JSON.stringify(urls)+','+JSON.stringify(tit)+',6)'); fs.writeFileSync(path.join(qui,'foglio-'+anno+'.jpg'),Buffer.from(fo.split(',')[1],'base64')); }
  console.log('Foto in '+path.relative(RADICE,qui)+(prec?' (confronto con '+path.basename(prec)+')':' (primo giro: nessun confronto)'));
  const forti=cambi.filter(c=>c[1]>.02).sort((a,b)=>b[1]-a[1]); forti.forEach(c=>console.log('  cambiata '+(c[1]*100).toFixed(1)+'%: '+c[0]));
  if(prec&&!forti.length) console.log('  nessuna inquadratura cambiata oltre il 2%');
  return forti.length; }

/* ---- il giro ---- */
try{
  console.log('Collaudo della città: Edge senza finestra, «media», 1280 x 800.');
  const costruzione=await apri(); console.log('Pagina pronta in '+(costruzione/1000).toFixed(1)+' s.');
  if(SONDA){ console.log(JSON.stringify(await valuta(SONDA),null,1)); await chiudi(0); }
  if(ha('--resta')){ console.log('Pagina aperta per le prove (protocollo di debug sulla porta '+DEBUG+'); Ctrl+C chiude e pulisce.'); await new Promise(()=>{}); }
  if(FOTO){ await giroFoto(); await chiudi(0); }
  const esito={quando:new Date().toISOString(), commit:(()=>{ try{ return execSync('git rev-parse --short HEAD',{cwd:RADICE}).toString().trim(); }catch(e){ return '?'; } })(), costruzione_ms:costruzione, anni:{}};
  const PASSI=(val('--solo')||'strade,piani,acquedotti,appoggio,scale,ingressi,ingombri,facce,sfarfalla,gente,dati').split(',');      // scale (5 dicembre 2026, giro A): scale.* e appoggio.monumenti; ingressi: ingressi.monumenti
  for(const a of ANNI){ const r={anno:a, classi:{}, tempi:{}}; let ms=0, riga='  anno '+a+':';
    for(let k=0;k<PASSI.length;k++){ const q=await valuta('RM_collaudo({anno:'+a+',solo:["'+PASSI[k]+'"],riusa:'+(k>0)+',peso:'+(k===PASSI.length-1)+'})');
      Object.assign(r.classi,q.classi); Object.assign(r.tempi,q.tempi); if(q.dati) r.dati=q.dati; if(q.peso) r.peso=q.peso; ms+=q.ms; process.stdout.write((k?'':riga)+' '+PASSI[k]+' '+(q.ms/1000).toFixed(1)+' s;'); }
    r.ms=ms; esito.anni[a]=r; console.log(' ('+sec()+')'); }
  if(!SENZA_TAPPE){ const e0=errori.length; const t=await valuta("(async function(){ var N=RM_DATI.TAPPE.length, t0=performance.now(); for(var i=0;i<N;i++){ RM_pagina.vai(i,true); RM.frame.forEach(function(f){ f(.1); }); await new Promise(function(r){ setTimeout(r,20); }); } for(var i=N-1;i>=0;i--){ RM_pagina.vai(i,true); RM.frame.forEach(function(f){ f(.1); }); await new Promise(function(r){ setTimeout(r,20); }); } return {tappe:N, ms:Math.round(performance.now()-t0)}; })()");
    await new Promise(r=>setTimeout(r,500)); esito.tappe={tappe:t.tappe, ms:t.ms, errori:errori.length-e0, testi:errori.slice(e0,e0+20)}; console.log('  '+t.tappe+' tappe avanti e indietro in '+(t.ms/1000).toFixed(1)+' s: '+esito.tappe.errori+' errori ('+sec()+')'); }
  esito.erroriCaricamento=errori.slice(0,20);
  fs.writeFileSync(path.join(QUI,'esito.json'),JSON.stringify(esito,null,1));
  fs.writeFileSync(path.join(QUI,'casi.md'),elencoCasi(esito));
  const fb=path.join(QUI,'base.json'), base=fs.existsSync(fb)?JSON.parse(fs.readFileSync(fb,'utf8')):null;
  const {righe,peggio}=confronta(esito,base);
  console.log('\n'+tabella(righe));
  /* peso: solo registrato */
  console.log('\nPeso (vista d\'insieme, solo registro):');
  for(const a of Object.keys(esito.anni)){ const p=esito.anni[a].peso||{}, pb=base&&base.anni[a]&&base.anni[a].peso||null; console.log('  '+a+': disegni '+p.disegni+(pb?' ('+(p.disegni-pb.disegni>=0?'+':'')+(p.disegni-pb.disegni)+')':'')+', triangoli '+p.triangoli+(pb?' ('+(((p.triangoli/pb.triangoli)-1)*100).toFixed(1)+'%)':'')+', programmi '+p.programmi+(pb?' ('+(p.programmi-pb.programmi>=0?'+':'')+(p.programmi-pb.programmi)+')':'')+(p.programmiUsati!=null?', programmi adoperati '+p.programmiUsati+(pb&&pb.programmiUsati!=null?' ('+(p.programmiUsati-pb.programmiUsati>=0?'+':'')+(p.programmiUsati-pb.programmiUsati)+')':''):'')+(p.fermo===false?' (MISURA NON FERMA)':'')); }      // 5 dicembre 2026: «programmi adoperati» e il segno di misura non ferma (src/collaudo/collaudo.js, peso)
  console.log('  costruzione della pagina '+(costruzione/1000).toFixed(1)+' s'+(base?' (base '+(base.costruzione_ms/1000).toFixed(1)+' s)':''));
  if(BASE){ fs.writeFileSync(fb,JSON.stringify(esito,null,1)); console.log('\nBase salvata in src/collaudo/base.json.'); }
  else if(!base) console.log('\nNessuna base: lanciare con --base per salvarla.');
  console.log(peggio&&!BASE?'\nPEGGIORATE '+peggio+' classi: guardare src/collaudo/esito.json.':'\nNessuna classe peggiorata.');
  await chiudi(peggio&&!BASE?1:0);
}catch(e){ console.error('Collaudo interrotto: '+(e&&e.stack||e)); await chiudi(3); }
