/* Le navi di «Costantinopoli, la nuova Roma» contro la costa disegnata (25 dicembre 2026; l'utente: «occhio che le navi non passino sulla terraferma»).
   Legge costa, rotte e larghezza delle navi da js/infografiche.js e prova punto per punto, con l'ingombro dello scafo. Uso: [RADICE=<albero>] node src/collaudo/navi-costantinopoli.cjs */
const fs=require('fs'), path=require('path'); const T=fs.readFileSync(path.join(process.env.RADICE||path.join(__dirname,'..','..'),'js','infografiche.js'),'utf8'); const m=T.match(/costa:\['([^']+)','([^']+)'\]/); const K=3.05,MX=12,MY=40; const P=(x,y)=>[MX+(x-1)*K,MY+(y-5)*K];
const pol=(s,x)=>s.match(/-?[\d.]+ -?[\d.]+/g).map(q=>q.split(' ').map(Number)).concat(x).map(q=>P(q[0],q[1])); const T1=pol(m[1],[[-6,92],[-6,-6],[30.6,-6]]), T2=pol(m[2],[[132,-3],[132,-9],[37.9,-9]]);
const inp=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
const dist=(x,y,p)=>{let m=1e9;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l)):0;m=Math.min(m,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy));}return m;};
const terra=(x,y)=>inp(x,y,T1)||inp(x,y,T2); const riva=(x,y)=>Math.min(dist(x,y,T1),dist(x,y,T2));
const nave=(x,y,w)=>{const s=w/60;let k=0;for(let u=-30;u<=30;u+=5)for(const v of [-11,-4,5])if(terra(x+u*s,y+v*s))k++;return k;};
const rotta=(R,w)=>{const o=[];for(let i=1;i<R.length;i++)for(let f=0;f<1;f+=.1){const x=R[i-1][0]+(R[i][0]-R[i-1][0])*f,y=R[i-1][1]+(R[i][1]-R[i-1][1])*f,k=nave(x,y,w);if(k)o.push([Math.round(x),Math.round(y),k]);}return o;};
module.exports={P,terra,riva,nave,rotta,T1,T2};
if(require.main===module){ const R=Function('return '+T.match(/var ROTTE=(\{[^;]+\});/)[1])(), usi={}; let guai=0, m; const re=/naviRotta\([a-z]+,'([a-z]+)',\d+,(\d+)/g; while((m=re.exec(T))) (usi[m[1]]=usi[m[1]]||new Set()).add(+m[2]);
  for(const k in R) for(const w of (usi[k]||[13])){ const o=rotta(R[k],w); if(o.length) guai++; console.log(k,'nave larga',w,o.length?'TOCCA TERRA in '+JSON.stringify(o).slice(0,300):'a posto'); } console.log(guai?'DA CORREGGERE':'TUTTO A POSTO'); process.exit(guai?1:0); }
