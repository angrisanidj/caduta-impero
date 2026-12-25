/* Rilievo fine dell'Italia centrale per le carte strette delle infografiche (24 dicembre 2026): longitudine e latitudine di ogni punto, con la proiezione di genera.mjs.
   Quello della carta grande (carta-luce.webp, 2,2 punti per unita') ingrandito dieci volte era a quadretti. Le quote sono le stesse (quote.mjs, livello 6), interpolate con una curva cubica: niente e' inventato.
   Uso, da questa cartella: node quote.mjs ; node dettaglio.mjs ; python dettaglio.py ../../img/infografiche/italia-luce.webp
   La finestra (X, Y, larghezza, altezza in unita' della carta) e' la stessa di LZ in js/infografiche.js */
import fs from 'fs';
import * as d3 from 'd3-geo';
const W=1000,H=640,[o,s,e,n]=[-10.5,28.5,38.5,56], [X,Y,LX,LY,K]=[430,308,126,94,12];
const cornice={type:'Feature',geometry:{type:'MultiPoint',coordinates:[[o,s],[e,s],[o,n],[e,n],[(o+e)/2,n],[(o+e)/2,s]]}};
const proj=d3.geoConicConformal().parallels([34,50]).rotate([-13,0]).fitExtent([[0,0],[W,H]],cornice);
const w=LX*K,h=LY*K,g=new Float32Array(w*h*2); for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const p=proj.invert([X+(x+.5)/K,Y+(y+.5)/K]); g[(y*w+x)*2]=p[0]; g[(y*w+x)*2+1]=p[1]; }
const a=proj.invert([490,350]),b=proj.invert([491,350]),r=Math.PI/180,R=6371008.8,m=Math.hypot((b[0]-a[0])*r*Math.cos(a[1]*r)*R,(b[1]-a[1])*r*R)/K;
fs.writeFileSync(new URL('./grezzi/quote/dettaglio.bin',import.meta.url),Buffer.concat([Buffer.from(new Int32Array([w,h]).buffer),Buffer.from(new Float32Array([m]).buffer),Buffer.from(g.buffer)])); console.log(w,h,m);
