/* Fondale della carta, primo passo (22 dicembre 2026): longitudine e latitudine di ogni punto dell'immagine, con la proiezione di genera.mjs, in grezzi/quote/griglia.bin.
   Uso, da questa cartella: node quote.mjs ; node fondale.mjs ; python fondale.py ../../img */
import fs from 'fs';
import * as d3 from 'd3-geo';
const W = 1000, H = 640, SCALA = 2.2, [o, s, e, n] = [-10.5, 28.5, 38.5, 56];
const cornice = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[o, s], [e, s], [o, n], [e, n], [(o + e) / 2, n], [(o + e) / 2, s]] } };
const proj = d3.geoConicConformal().parallels([34, 50]).rotate([-13, 0]).fitExtent([[0, 0], [W, H]], cornice);
const w = Math.round(W * SCALA), h = Math.round(H * SCALA), g = new Float32Array(w * h * 2);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = proj.invert([(x + .5) / SCALA, (y + .5) / SCALA]); g[(y * w + x) * 2] = p[0]; g[(y * w + x) * 2 + 1] = p[1]; }
const a = proj.invert([500, 320]), b = proj.invert([501, 320]), R = 6371008.8, r = Math.PI / 180, dx = (b[0] - a[0]) * r * Math.cos(a[1] * r) * R, dy = (b[1] - a[1]) * r * R;
fs.writeFileSync(new URL('./grezzi/quote/griglia.bin', import.meta.url), Buffer.concat([Buffer.from(new Int32Array([w, h]).buffer), Buffer.from(new Float32Array([Math.hypot(dx, dy) / SCALA]).buffer), Buffer.from(g.buffer)]));
console.log('griglia', w, 'x', h, 'metri per punto', Math.round(Math.hypot(dx, dy) / SCALA));
