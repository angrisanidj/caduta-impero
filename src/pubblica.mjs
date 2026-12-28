/* Prepara la pagina per la pubblicazione: scrive una versione nuova su tutti i file caricati da index.html e da roma.html (la Roma in 3D, a parte dal 26 dicembre 2026)
   (così browser e telefoni non riusano le copie vecchie) e la mostra in fondo alla pagina.
   Uso: node src/pubblica.mjs   poi commit e push. */
import fs from 'node:fs';
const f=new URL('../index.html',import.meta.url), ora=new Date();
const due=n=>String(n).padStart(2,'0');
const v=`${ora.getFullYear()}${due(ora.getMonth()+1)}${due(ora.getDate())}-${due(ora.getHours())}${due(ora.getMinutes())}`;
const leggibile=`${ora.getDate()}/${ora.getMonth()+1}/${ora.getFullYear()}, ore ${due(ora.getHours())}:${due(ora.getMinutes())}`;
const versiona=t=>t.replace(/((?:src|href)="(?:js|css)\/[^"?]+\.(?:js|css))(?:\?v=[^"]*)?"/g,`$1?v=${v}"`);
let s=versiona(fs.readFileSync(f,'utf8'));
s=s.replace(/<p class="versione"[^>]*>.*?<\/p>\s*/s,'');
s=s.replace('</footer>',`  <p class="versione">Versione del ${leggibile}</p>\n</footer>`);
fs.writeFileSync(f,s);
const g=new URL('../roma.html',import.meta.url); if(fs.existsSync(g)) fs.writeFileSync(g,versiona(fs.readFileSync(g,'utf8')));
console.log('versione',v);
