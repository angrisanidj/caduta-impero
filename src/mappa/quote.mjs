/* Le quote del terreno e dei fondali per il fondale della carta: i tasselli di livello 6 dei «Terrain Tiles» (formato terrarium), archivio pubblico su AWS
   (https://registry.opendata.aws/terrain-tiles/), fatti con SRTM e GMTED2010 (U.S. Geological Survey), ETOPO1 (NOAA) ed EU-DEM (Copernicus).
   Uso, da questa cartella: node quote.mjs        (scarica in grezzi/quote/, fuori dal repository, i tasselli che mancano; si ferma alla prima anomalia) */
import fs from 'fs';
import * as d3 from 'd3-geo';

const W = 1000, H = 640, Z = 6, [o, s, e, n] = [-10.5, 28.5, 38.5, 56];      // gli stessi numeri di genera.mjs
const cornice = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[o, s], [e, s], [o, n], [e, n], [(o + e) / 2, n], [(o + e) / 2, s]] } };
const proj = d3.geoConicConformal().parallels([34, 50]).rotate([-13, 0]).fitExtent([[0, 0], [W, H]], cornice);
const N = 2 ** Z, S = new Set(), dest = new URL('./grezzi/quote/', import.meta.url);
for (let y = -4; y <= H + 4; y++) for (let x = -4; x <= W + 4; x++) {
  const [lo, la] = proj.invert([x, y]);
  S.add(Math.floor((lo + 180) / 360 * N) + '_' + Math.floor((1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2 * N));
}
fs.mkdirSync(dest, { recursive: true });
const L = [...S].filter(t => !fs.existsSync(new URL(`${Z}_${t}.png`, dest)));
console.log('servono', S.size, 'mancano', L.length);
let stop = null, tot = 0;
while (L.length && !stop) await Promise.all(L.splice(0, 8).map(async t => {
  const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${t.replace('_', '/')}.png`), b = Buffer.from(await r.arrayBuffer());
  if (!r.ok || b.length < 100 || b.readUInt32BE(0) !== 0x89504e47) { stop = `${t} http ${r.status}`; return; }
  fs.writeFileSync(new URL(`${Z}_${t}.png`, dest), b); tot += b.length;
}));
console.log(stop ? 'ANOMALIA ' + stop : 'ok', (tot / 1048576).toFixed(1) + ' MB');
