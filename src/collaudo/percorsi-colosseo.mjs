/* Il Colosseo, percorsi delle figure mosse dalla pagina: le automobili del 1932 restano ad almeno 8 m dall'anfiteatro (più mezza automobile), le figure del cantiere non attraversano mucchi, tettoie, gru, ruota, scalpellini e squadra alla fune.
   node src/collaudo/percorsi-colosseo.mjs  (dall'albero) */
import fs from 'node:fs';
const js=fs.readFileSync('js/infografiche.js','utf8'), m3=fs.readFileSync('src/plastico/colosseo-m.js','utf8');
const taglia=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b));
const viaStrade=new Function(taglia('function viaPunto','SCENE.via=')+';return viaStrade;')();
let ok=true; const dico=(n,v,min)=>{ const bene=v>=min; if(!bene) ok=false; console.log((bene?'bene ':'MALE ')+n+': '+v.toFixed(1)+' (almeno '+min+')'); };
/* distanza vera dall'ellisse del muro (94 x 78, girata come giraDi di colosseo-g.js) */
const c=Math.cos(Math.PI*.62), sn=Math.sin(Math.PI*.62), muro=[]; for(let i=0;i<1440;i++){ const t=i*Math.PI/720, x=94*Math.cos(t), z=78*Math.sin(t); muro.push([x*c+z*sn,-x*sn+z*c-420]); }
const lungo=(q,passo,f)=>{ for(let i=1;i<q.length;i++){ const a=q[i-1],b=q[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/passo)); for(let k=0;k<=n;k++) f(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n); } };
const su_giu=viaStrade(); su_giu.forEach((q,j)=>{ let d=1e9; lungo(q,1,(x,z)=>{ const dentro=((x*c-(z+420)*sn)/94)**2+((x*sn+(z+420)*c)/78)**2<1; let e=1e9; for(const p of muro) e=Math.min(e,Math.hypot(x-p[0],z-p[1])); d=Math.min(d,dentro?-e:e); }); dico('automobili, percorso '+(j?'da via Labicana':'da piazza Venezia')+', dal muro al fianco dell’auto (m)',d-2.5,8); });
let dd=1e9; lungo(su_giu[0],2,(x,z)=>lungo(su_giu[1],2,(a,b)=>{ dd=Math.min(dd,Math.hypot(x-a,z-b)); })); dico('automobili, distanza fra le due correnti (m, larghe 5)',dd,6);
/* il cantiere */
const CANT=new Function('return '+js.slice(js.indexOf('var CANT=')+9,js.indexOf('SCENE.opera=')).trim().replace(/;$/,''))();
const prendi=n=>new Function('return '+m3.match(new RegExp(n+'=(\\[\\[[^;]*?\\]\\])[,;]'))[1])();
const MUCCHI=prendi('MUCCHI'), TETTOIE=prendi('TETTOIE');
const cose=[...MUCCHI.map((m,i)=>['mucchio '+i,m[0],m[1],m[2]/2,m[3]/2]),...TETTOIE.map((m,i)=>['tettoia '+i,m[0],m[1],m[2]/2,m[3]/2]),...CANT.gru.map((g,i)=>['gru '+i,g[0],g[1]+1,3,1.5]),['ruota',CANT.ruota[0],CANT.ruota[1],3.8,1.6],['squadra alla fune',CANT.fune[0]-.9,CANT.fune[1],3.6,.8],...CANT.scalpellini.map((s,i)=>['scalpellino '+i,s[0]+.5,s[1],1.6,.9])];
CANT.giri.forEach((g,n)=>{ const q=g[1].concat([g[1][0]]); let d=1e9, chi=''; lungo(q,.5,(x,z)=>{ for(const o of cose){ const e=Math.hypot(Math.max(0,Math.abs(x-o[1])-o[3]),Math.max(0,Math.abs(z-o[2])-o[4])); if(e<d){ d=e; chi=o[0]; } } });
  dico('giro '+n+' (tipo '+g[0]+', '+g[3]+' persone) dalla cosa più vicina, '+chi+' (m)',d,1); let m=1e9; lungo(q,.5,(x,z)=>{ m=Math.min(m,Math.abs(z-CANT.carro[0])); }); dico('giro '+n+' dalla strada del carro (m)',m,3); let w=1e9; lungo(q,.5,(x,z)=>{ w=Math.min(w,Math.hypot(x/95,z/95*1)-1); }); dico('giro '+n+' dal muro dell’anfiteatro (m, circa)',w*95,3); });
for(let a=0;a<CANT.giri.length;a++) for(let b=a+1;b<CANT.giri.length;b++){ let d=1e9; lungo(CANT.giri[a][1].concat([CANT.giri[a][1][0]]),.5,(x,z)=>lungo(CANT.giri[b][1].concat([CANT.giri[b][1][0]]),.5,(u,v)=>{ d=Math.min(d,Math.hypot(x-u,z-v)); })); if(d<1.5) dico('giri '+a+' e '+b+' non si incrociano (m)',d,1.5); }
/* sullo schermo (camera a 28 gradi): il carro, nei quindici secondi della scena, non copre nessuno che gli sta dietro. Ogni cosa alta h nasconde o occupa la strada da z a z - h*cot(28) */
{ const cot=1/Math.tan(28*Math.PI/180), [cz,k,v]=CANT.carro; let q=1e9; const gente=[...CANT.scalpellini.map(a=>[a[0]+.5,a[1],1.6,1.9]),...CANT.giri.flatMap(g=>{ const o=[]; lungo(g[1].concat([g[1][0]]),.5,(x,z)=>o.push([x,z,1,1.8*CANT.k])); return o; })];
  for(let t=0;t<=16;t+=.1){ const cx=((t*v+40)%128)-64, x0=cx-4*k, x1=cx+4.2*k, z1=cz-1.3*k-2*k*cot; for(const g of gente){ const dx=Math.max(x0-(g[0]+g[2]),(g[0]-g[2])-x1), dz=z1-g[1]; q=Math.min(q,Math.max(dx,dz)); } }
  dico('il carro del cantiere sullo schermo dalla gente dietro (m)',q,.2); }
/* la cava da vicino (camera a 20 gradi): il carro passa davanti senza arrivare ad argano, leva e picconi */
{ const cot=1/Math.tan(20*Math.PI/180), corpo=js.match(/SCENE\.cava=[\s\S]*?f\.esci=P\.esci/)[0], z=corpo.match(/c\.q\?([\d.]+):([\d.]+),function\(\)\{ var d=\(t\*2\.3/); [['telefono',+z[1],[[-3.9,4.2+1.6],[1.4,3.1+.6],[4.6,.6],[10.2,1.2]]],['PC',+z[2],[[-6.8,2.2+1.6],[1.4,3.1+.6],[4.6,.6],[10.2,1.2]]]].forEach(([n,cz,l])=>{ const su=cz-.8-1.9*cot; dico('cava, '+n+': il carro dal piede di chi lavora dietro (m sullo schermo)',su-Math.max(...l.map(a=>a[1])),-.2); }); }
/* la gente del lago: fuori dall'acqua (riva del lago pieno), fuori dal portico, ogni anello per conto suo; quella sul fondo resta sulle fondazioni, fuori dalla fossa */
{ const LAGO=new Function('return '+js.slice(js.indexOf('var LAGO=')+9,js.indexOf('function lagoAnelli')).trim().replace(/;$/,''))(), an=new Function('LAGO',taglia('function lagoAnelli','/* g: gruppo allineato')+';return lagoAnelli();')(LAGO);
  const riva=(t)=>1+.05*Math.sin(t*2+.6)+.035*Math.sin(t*3), rr=(x,z)=>{ const t=Math.atan2(z/86,x/99); return Math.hypot(x/99,z/86)/riva(t); };
  an.forEach((a,i)=>{ const q=a.p.concat([a.p[0]]); if(!a.fondo){ let d=1e9; lungo(q,1,(x,z)=>{ d=Math.min(d,(rr(x,z)-1.02)*92); }); dico('lago, anello '+i+' fuori dall’orlo del lago pieno (m, circa)',d,.5); }
    else { let d=1e9, f=1e9; lungo(q,1,(x,z)=>{ const e=Math.hypot(x,z<-16?z+16:z+16); const u=Math.hypot(x/1,(z)/1); const t=Math.atan2(z,x); const r=(()=>{ let lo=1,hi=200; for(let k=0;k<40;k++){ const m=(lo+hi)/2; ((x/m)**2+(z/(m-16))**2>1&&m>16)||m<=16?lo=m:hi=m; } return lo; })(); d=Math.min(d,r-40); f=Math.min(f,92-r); }); dico('lago, anello sul fondo dalla fossa (m)',d,5); dico('lago, anello sul fondo dal muro delle fondazioni (m)',f,5); }
    let lun=0; for(let k=1;k<q.length;k++) lun+=Math.hypot(q[k][0]-q[k-1][0],q[k][1]-q[k-1][1]); dico('lago, anello '+i+', strada fra uno e l’altro (m)',lun/a.n,15); });
  for(let i=0;i<an.length;i++) for(let j=i+1;j<an.length;j++){ let d=1e9; lungo(an[i].p.concat([an[i].p[0]]),1,(x,z)=>lungo(an[j].p.concat([an[j].p[0]]),1,(u,v)=>{ d=Math.min(d,Math.hypot(x-u,z-v)); })); if(d<6) dico('lago, anelli '+i+' e '+j+' lontani (m)',d,6); } }
console.log(ok?'TUTTO BENE':'DA CORREGGERE'); process.exit(ok?0:1);
