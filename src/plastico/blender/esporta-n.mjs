/* Come esporta.mjs ma senza browser: la geometria del plastico e' solo calcolo, three gira anche in Node. RADICE=<sito> node esporta-n.mjs <opera> <uscita> <quadro,quadro..> */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const [,,OPERA,OUT,CHI]=process.argv, R=process.env.RADICE; fs.mkdirSync(OUT,{recursive:true});
const nulla=()=>new Proxy(function(){},{get:(t,k)=>k==='width'||k==='height'?256:k===Symbol.toPrimitive?()=>0:k==='data'?new Uint8ClampedArray(4*256*256):nulla(),apply:()=>nulla(),set:()=>true});
const el=()=>({width:256,height:256,style:{},getContext:()=>nulla(),addEventListener(){},appendChild(){},setAttribute(){}});
const w={console,Math,Date,JSON,Object,Array,Float32Array,Float64Array,Uint8Array,Uint16Array,Uint32Array,Int32Array,Int16Array,Int8Array,Uint8ClampedArray,Map,Set,WeakMap,Promise,setTimeout,clearTimeout,performance,isNaN,isFinite,parseFloat,parseInt,Error,TypeError,Symbol,Proxy,Reflect,document:{createElement:el,createElementNS:el,write(h){ const m=/src="?([^"> ]+)/.exec(h); if(m) carica(path.join(R,m[1])); },body:el(),addEventListener(){}},navigator:{userAgent:'node'},location:{search:'',href:''},Image:function(){return el();},requestAnimationFrame(){},addEventListener(){},devicePixelRatio:1};
if(process.env.SENZA_GENTE) w.SENZA_GENTE=1; w.FASE_RUOTA=+(process.env.FASE_RUOTA||0); w.window=w; w.self=w; w.globalThis=w; vm.createContext(w);
const carica=f=>vm.runInContext(fs.readFileSync(f,'utf8'),w,{filename:f}); carica(path.join(R,'js/three-r128-parallelo.min.js'));
['plastico','corpi','figure','schiere',OPERA+'-suolo',OPERA,...'bcdefghijklmnop'.split('').map(l=>OPERA+'-'+l)].map(n=>path.join(R,'src/plastico',n+'.js')).filter(f=>fs.existsSync(f)).forEach(carica);
const T=w.THREE, Q=w.PL.opere[OPERA].quadri; if(!CHI){ console.log(Object.keys(Q).join(' ')); process.exit(0); }
for(const k of CHI.split(',')){ const t=Date.now(), q=Q[k](), M=[]; let tot=0; q.gruppo.updateMatrixWorld(true);
  q.gruppo.traverse(o=>{ if(o.isMesh&&o.geometry&&o.geometry.attributes.position){ const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry; M.push([o,g]); tot+=g.attributes.position.count; } });
  const A=new Float32Array(tot*10), tr=[], sp=[], p=new T.Vector3(), N=new T.Matrix3(); let i=0, base=null;
  for(const [o,g] of M){ const a=g.attributes,c=a.position.count; tr.push([i,c,base===null?'base':'corpo']); base=1; N.getNormalMatrix(o.matrixWorld);
    for(let j=0;j<c;j++,i++){ p.fromBufferAttribute(a.position,j).applyMatrix4(o.matrixWorld); A[i*10]=p.x; A[i*10+1]=p.y; A[i*10+2]=p.z; if(a.normal){ p.fromBufferAttribute(a.normal,j).applyMatrix3(N).normalize(); A[i*10+3]=p.x; A[i*10+4]=p.y; A[i*10+5]=p.z; }
      if(a.color){ A[i*10+6]=a.color.getX(j); A[i*10+7]=a.color.getY(j); A[i*10+8]=a.color.getZ(j); } A[i*10+9]=a.tipo?a.tipo.getX(j):0; } }
  q.gruppo.traverse(o=>{ if(o.isSprite){ o.getWorldPosition(p); sp.push([+p.x.toFixed(3),+p.y.toFixed(3),+p.z.toFixed(3)]); } });
  const o=Object.assign({},q.opzioni); Object.keys(o).forEach(k=>{ if(typeof o[k]==='function'||(o[k]&&o[k].isObject3D)) delete o[k]; });
  const f=fs.openSync(path.join(OUT,k+'.bin'),'w'), B=Buffer.from(A.buffer); for(let x=0;x<B.length;x+=1<<28) fs.writeSync(f,B,x,Math.min(1<<28,B.length-x)); fs.closeSync(f);
  fs.writeFileSync(path.join(OUT,k+'.json'),JSON.stringify({vista:q.vista,L:q.L||1600,A:q.A||1066,opzioni:o,tratti:tr,sprite:sp.length,sp0:sp.slice(0,3)})); console.log(k,Math.round(tot/3),'triangoli',((Date.now()-t)/1000).toFixed(1)+' s'); }
