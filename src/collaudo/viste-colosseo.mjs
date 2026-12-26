/* Per ogni quadro del Colosseo con una scena, controlla che la vista della tavola (src/plastico/colosseo*.js) sia quella che la pagina usa per posare le figure (COLV, c.pj), sul computer e sul telefono in piedi.
   Uso: node src/collaudo/viste-colosseo.mjs   (esce con 1 se qualcosa non torna) */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..'), leggi=f=>fs.readFileSync(path.join(R,f),'utf8');
const ctx={console}; ctx.window=ctx; ctx.self=ctx; vm.createContext(ctx);
const PL=['js/three-r128-parallelo.min.js','src/plastico/plastico.js','src/plastico/corpi.js','src/plastico/figure.js','src/plastico/schiere.js','src/plastico/colosseo-suolo.js','src/plastico/colosseo.js',...'bcdefghijklmnp'.split('').map(l=>'src/plastico/colosseo-'+l+'.js').filter(f=>fs.existsSync(path.join(R,f)))];
for(const f of PL) vm.runInContext(leggi(f),ctx,{filename:f});
const Q=ctx.PL.opere.colosseo.quadri, js=leggi('js/infografiche.js').replace(/\r/g,'');
const pezzo=(re)=>{ const m=js.match(re); if(!m) throw new Error('non trovato '+re); return m[0]; };
const COLOSSEO=vm.runInNewContext(pezzo(/^var COLOSSEO=[\s\S]*?\] \};/m)+';COLOSSEO'), COLV=vm.runInNewContext(pezzo(/^var COLV=\{[\s\S]*?^\};/m)+';COLV'), COLO=vm.runInNewContext(pezzo(/^var COLO=\/.*?\/;/m)+';COLO');
const scene={}; const M=[...js.matchAll(/^SCENE\.(\w+)=function/gm)];
M.forEach((m,i)=>{ const fine=i+1<M.length?M[i+1].index:m.index+6000, t=js.slice(m.index,fine); scene[m[1]]=[...t.matchAll(/(?:c|Bv)\.pj\('(\w+)'\)/g)].map(x=>x[1]); });
const norm=v=>[v.cx,v.cz,v.w,v.y||0,v.el==null?48:v.el].join(' '), memo={}, vista=k=>memo[k]||(memo[k]=Q[k]?norm(Q[k]().vista):null);
let male=0;
/* un quadro può avere più scene di seguito: [[scena, da, a, tavola],…]; si controllano una per una */
COLOSSEO.quadri.flatMap((q,j)=>Array.isArray(q[7])?q[7].map(v=>[Object.assign(q.slice(),{7:v[0],iT:v[3]}),j]):[[q,j]]).forEach(([q,j])=>{ const nome=q[7]; if(!nome) return; const tav=q[5]; if(!tav){ console.log(j,q[1],'- scena',nome,'senza tavola (disegna da se\')'); return; }
  const chiavi=[...new Set(scene[nome]||[])];
  for(const [dove,vert] of [['computer',false],['telefono',true]]){
    const fo=COLO.test(tav[q.iT||0][0]), viste=tav.map(p=>{ const k=p[0]+(vert?(COLO.test(p[0])?'_q':'_v'):''), img='img/infografiche/plastico/colosseo/'+k+'.webp'; if(!fs.existsSync(path.join(R,img))){ male++; console.log(j,q[1],dove,': manca',img); } const v=vista(k); if(!v){ male++; console.log(j,q[1],dove,': nessun quadro del plastico',k); } return [k,v]; });
    for(const key of chiavi){ const V=COLV[key], fk=tav.some(p=>p[0]===key)?COLO.test(key):fo, usata=norm((vert&&!fk&&V.v)||(vert&&fk&&V.q)||V.o), t=viste.find(x=>x[1]===usata);
      if(t) console.log(j,q[1],dove,': ok',key,'=',t[0],'['+usata+']'); else { male++; console.log(j,q[1],dove,': DIVERSA la vista',key,'['+usata+'] dalle tavole',viste.map(x=>x[0]+' ['+x[1]+']').join(', ')); } }
    if(!chiavi.length) console.log(j,q[1],dove,': la scena',nome,'disegna nelle coordinate della tavola',viste.map(x=>x[0]).join(','));
  } });
/* i filmati di gladiatori e monaco: la camera dei fotogrammi e' quella del fondo */
for(const [f,t] of [['gg00','arena_gl'],['sq000','arena_gl'],['ggq00','arena_gl_q'],['sqq000','arena_gl_q'],['arena_glpB','arena_gl'],['arena_glpC_q','arena_gl_q']]){ if(vista(f)!==vista(t)){ male++; console.log('DIVERSA',f,vista(f),t,vista(t)); } }
console.log(male?male+' cose da correggere':'tutte le viste tornano'); process.exit(male?1:0);
