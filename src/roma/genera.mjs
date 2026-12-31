/* Topografia vera di Roma per la scena 3D.
   Ingressi (in grezzi/): osm1.json (Tevere, mura, porte) e osm-strade.json (vie moderne che ricalcano le antiche): © OpenStreetMap contributors, ODbL; quote.json (SRTM 30 m via opentopodata.org).
   Uscita: ../../js/roma-topo.js  →  window.RM_TOPO = { fiume, mura, porte, strade, quote }
   Coordinate della scena: 1 = 10 m, origine al Foro Romano (41.8925 N, 12.4853 E), x verso est, z verso sud. */
import fs from 'node:fs';
const qui=f=>new URL(f,import.meta.url);
const LAT0=41.8925, LON0=12.4853, X=lon=>(lon-LON0)*8287, Z=lat=>-(lat-LAT0)*11113.2;
const osm=JSON.parse(fs.readFileSync(qui('./grezzi/osm1.json'),'utf8')).elements;
const r1=v=>Math.round(v*10)/10;

/* semplificazione di Douglas-Peucker */
function semplifica(p,tol){
  if(p.length<3) return p;
  let m=0, k=0; const a=p[0], b=p[p.length-1], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz)||1;
  for(let i=1;i<p.length-1;i++){ const d=Math.abs((p[i][0]-a[0])*dz-(p[i][1]-a[1])*dx)/L; if(d>m){ m=d; k=i; } }
  if(m<=tol) return [a,b];
  return semplifica(p.slice(0,k+1),tol).slice(0,-1).concat(semplifica(p.slice(k),tol));
}

/* ---------- Tevere: da nord a sud ---------- */
let fiume=osm.filter(e=>e.tags&&e.tags.waterway).sort((a,b)=>b.geometry.length-a.geometry.length)[0].geometry.map(g=>[X(g.lon),Z(g.lat)]);
if(fiume[0][1]>fiume[fiume.length-1][1]) fiume.reverse();
fiume=fiume.filter(p=>p[1]>-620&&p[1]<640);
const fiumeFitto=fiume.slice();
fiume=semplifica(fiume,1.2);
/* riva sinistra (quella del Foro): a sinistra di chi scende la corrente */
function riva(da,a,scosta){
  const o=[]; for(let i=1;i<fiumeFitto.length-1;i++){ const p=fiumeFitto[i]; if(p[1]<da||p[1]>a) continue;
    const t=[fiumeFitto[i+1][0]-fiumeFitto[i-1][0],fiumeFitto[i+1][1]-fiumeFitto[i-1][1]], L=Math.hypot(t[0],t[1])||1; o.push([p[0]+t[1]/L*scosta,p[1]-t[0]/L*scosta]); }
  return o;
}

/* ---------- porte ---------- */
const porte={};
for(const e of osm){ const t=e.tags||{}; if(t.historic!=='city_gate'||!t.name) continue;
  const lat=e.lat??(e.bounds.minlat+e.bounds.maxlat)/2, lon=e.lon??(e.bounds.minlon+e.bounds.maxlon)/2; porte[t.name]=[r1(X(lon)),r1(Z(lat))]; }

/* ---------- mura Aureliane ----------
   I tratti superstiti (riva sinistra) si ordinano per angolo attorno a un punto interno; i tratti perduti si ricostruiscono:
   - lungo il Tevere nel Campo Marzio e al Testaccio la cinta seguiva la riva;
   - in Trastevere saliva da porta Portuense a porta Aurelia (San Pancrazio) e ridiscendeva a porta Settimiana. */
const C=[40,5];
let superstiti=[];
for(const e of osm){ const t=e.tags||{}; if(!e.geometry||t.waterway||t.historic==='city_gate'||t.name!=='Mura Aureliane') continue;
  for(const g of e.geometry){ const p=[X(g.lon),Z(g.lat)]; if(p[0]>-112) superstiti.push(p); } }
/* catena: si parte dal capo nord-ovest (il moncone verso il fiume a ovest di porta del Popolo) e si va sempre al punto più vicino non ancora preso */
const distFiume=p=>Math.min(...fiumeFitto.map(f=>Math.hypot(f[0]-p[0],f[1]-p[1])));
let capo=superstiti.filter(p=>p[1]<-100&&p[0]<0).sort((a,b)=>distFiume(a)-distFiume(b))[0];
const catena=[capo], resto=superstiti.filter(p=>p!==capo);
while(resto.length){
  let k=0, m=1e9; const u=catena[catena.length-1];
  for(let i=0;i<resto.length;i++){ const d=Math.hypot(resto[i][0]-u[0],resto[i][1]-u[1]); if(d<m){ m=d; k=i; } }
  if(m>70) break;
  catena.push(resto.splice(k,1)[0]);
}
console.log('mura superstiti: punti in catena',catena.length,'scartati',resto.length);
superstiti=semplifica(catena,1.4);
const fine=superstiti[superstiti.length-1], inizio=superstiti[0];
const ponteSublicio=[X(12.4752),Z(41.8838)], ponteSisto=[X(12.4708),Z(41.8924)];
const testaccio=riva(ponteSublicio[1],fine[1]+25,7).filter(p=>p[1]<fine[1]+12).reverse();              // dal capo sud delle mura su per la riva fino al ponte Sublicio
/* Al ponte Aurelio (ponte Sisto) le due cinte si attaccano al ponte: per Procopio (Guerra gotica I 19, 6-10, traduzione Loeb su LacusCurtius, letta il 25 novembre 2026) i Romani
   cinsero di mura il colle oltre il fiume e le unirono alla cinta con un ponte, che la nota dell'editore identifica col pons Aurelius; sulla riva sinistra il muro corre «along the river from near
   the porta Flaminia to the pons Aurelius» (Platner e Ashby, Muri Aureliani, stesso giorno). Fino al 25 novembre 2026 la cinta finiva 50 m a monte e 50 m a valle del ponte e un
   tratto merlato attraversava il fiume sotto l'impalcato. Ora i due capi stanno sul fianco a monte delle due testate del ponte del modello (7 unità dall'asse del fiume,
   una a monte dell'asse del ponte: js/mura.js lo calcola dalla curva del fiume); il lato che chiude il poligono passa sull'acqua e js/mura.js non lo disegna. */
const trastevere=[[X(12.4722),Z(41.8822)],porte['Porta Portese'],[X(12.4655),Z(41.8850)],[X(12.4614),Z(41.8884)],[X(12.4640),Z(41.8905)],porte['Porta Settimiana'],[-126.1,5.8]];
const campoMarzio=riva(inizio[1]-8,ponteSisto[1],7).reverse();                                           // da ponte Sisto su per l'ansa fino all'altezza di porta del Popolo
let mura=superstiti.concat(testaccio,trastevere,semplifica(campoMarzio,1.5));
mura=mura.map(p=>[r1(p[0]),r1(p[1])]).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>1.5);
/* Angolo nord-ovest dei Castra Praetoria (27 novembre 2026): il tracciato di OpenStreetMap ha qui un punto (153,0, -172,3) 21 m a nord del lato nord del campo, e la cinta
   faceva un moncone che sporgeva dall'angolo (153,6, -170,3, lo spigolo dei Castra in js/monumenti.js). Il punto va sulla retta fra il vertice prima e lo spigolo, a una distanza
   scelta perché i due lati diano gli stessi passi di prima in js/mura.js (quattro e uno): così non cambia la numerazione dei passi, da cui dipendono danni e restauri presi dal posto. */
mura=mura.map(p=>Math.hypot(p[0]-153,p[1]+172.3)<.3?[151.1,-171.3]:p);
/* ---------- il tracciato fine (3 dicembre 2026) ----------
   L'utente: «vorrei essere però sicuro anche del tracciato delle mura». Misura contro i resti di OpenStreetMap (grezzi/osm-q25.json, richiesta in grezzi/q25.txt; tabella in
   src/testi/topografia-fonti.md, «Il tracciato delle mura di Aureliano e la piramide Cestia»): sui tratti in piedi il tracciato qui sopra (semplificato a 14 m) scostava dai resti
   in media 2-3 m e fino a 15 m, per circa 2 km del giro; in Trastevere fino a 150 m. Ora:
   - RM_TOPO.mura è il tracciato fine: i resti semplificati a 4,5 m (meno della sporgenza delle torri, 3,35 m, più il margine: i contorni delle torri su OpenStreetMap
     non entrano nella linea), e in Trastevere i resti del Gianicolo (way 204334013, 204396557, 204145793: da porta Settimiana su per il
     colle e, dall'altra parte, fino alla riva). Richmond, The City Wall of Imperial Rome (1930), p. 221: dalla porta Aurelia il muro faceva «the undoubted straight extension
     … northwards beyond the Gate before it turned eastwards to descend the hill towards Pons Aurelius»; dove girasse non lo dice: qui all'altezza del capo ovest dei resti (schema).
     Dalla riva, dove arrivano i resti, alla testata del ponte Aurelio il muro segue la sponda (schema: le bolle per Ostia, dal 1018, fanno partire il muro di Trastevere «a fracto ponte»).
     Riva del Testaccio, riva del Campo Marzio e il tratto da porta Portuense alla porta Aurelia restano quelli di prima (ricostruiti: nessun resto).
   - RM_TOPO.muraPassi è il tracciato di prima, che resta per contare i passi di js/mura.js: quanti per lato, nello stesso ordine; RM_TOPO.muraAncore dice dove cade ogni
     suo vertice lungo il tracciato fine (in unità dall'inizio). Così la numerazione dei passi, da cui dipendono danni, restauri e colori, non cambia: i passi si spostano sui resti. */
const muraPassi=mura;
const osm25=JSON.parse(fs.readFileSync(qui('./grezzi/osm-q25.json'),'utf8')).elements;
const viaQ=id=>osm25.find(e=>e.type==='way'&&e.id===id).geometry.map(g=>[X(g.lon),Z(g.lat)]);
const salita=viaQ(204334013).concat(viaQ(204396557).slice(1,-1));                       // dal capo ovest dei resti verso est, fino quasi a (-164,5, 31,0)
const discesa=viaQ(204145793).reverse().slice(1);                                         // da (-164,5, 32,2) giù per porta Settimiana fino alla riva
const giunta=[-164.5,31.6];                                                               // i due tratti di OpenStreetMap non si toccano (12 m): il punto di mezzo
const angoloAurelia=[trastevere[3][0],salita[0][1]];                                      // la piega a nord della porta Aurelia: schema
const trastevereFine=trastevere.slice(0,4).concat([angoloAurelia],semplifica(salita.concat([giunta],discesa),.3),[trastevere[6]]);
let muraFine=semplifica(catena,.45).concat(testaccio,trastevereFine,semplifica(campoMarzio,1.5));
muraFine=muraFine.map(p=>[r1(p[0]),r1(p[1])]).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.4);
muraFine=muraFine.map(p=>Math.hypot(p[0]-153,p[1]+172.3)<.3?[151.1,-171.3]:p);          // lo stesso spostamento dei Castra (qui sopra)
/* le ancore: un vertice del tracciato di prima che sta anche sul tracciato fine prende la sua posizione; gli altri (la piega di Trastevere) stanno in proporzione ai passi */
const lungoF=[0]; for(let i=1;i<=muraFine.length;i++){ const a=muraFine[i-1], b=muraFine[i%muraFine.length]; lungoF.push(lungoF[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1])); }
const passiLato=muraPassi.map((a,i)=>{ const b=muraPassi[(i+1)%muraPassi.length]; return Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/3)); });
let kF=0; const ancore=muraPassi.map(p=>{ for(let k=kF;k<muraFine.length;k++) if(Math.hypot(muraFine[k][0]-p[0],muraFine[k][1]-p[1])<.35){ kF=k; return lungoF[k]; } return null; });
for(let i=0;i<ancore.length;i++) if(ancore[i]===null){ let a=i-1, b=i+1; while(ancore[b%ancore.length]===null) b++;
  const sa=ancore[a], sb=b<ancore.length?ancore[b]:lungoF[muraFine.length]+ancore[0]; let tot=0, fin=0; for(let k=a;k<b;k++){ tot+=passiLato[k%passiLato.length]; if(k<i) fin+=passiLato[k]; }
  ancore[i]=Math.round((sa+(sb-sa)*fin/tot)*100)/100; }
console.log('mura: tracciato fine',muraFine.length,'punti; tracciato dei passi',muraPassi.length,'; ancore interpolate',muraPassi.filter((p,i)=>!muraFine.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<.35)).length);

/* ---------- strade ----------
   Ogni via ha uno scheletro tracciato a mano fra punti noti (porte, ponti, piazze) e l'elenco delle vie moderne che la ricalcano.
   Dove la via moderna esiste se ne prende il tracciato (grezzi/osm-strade.json, query in grezzi/q2.txt); dove manca resta lo scheletro.
   I punti «fissi» sono porte antiche da cui la via moderna si è spostata (porta Nomentana, sostituita da porta Pia; porta Ostiense, che il traffico oggi aggira).
   Non è un rilievo delle strade antiche: è il loro erede moderno, che in città può scostarsi di qualche decina di metri. */
const VIE=[
  {nome:'via Lata e Flaminia', p:[[-22,-37],[-77,-211],[-110,-330],[-152,-478],[-165,-600]], vie:['Via del Corso','Via Flaminia','Ponte Milvio'], fissi:[[-152.14,-479.63,11],[-149.24,-469.65,.5],[-155.03,-489.6,.5],[-148.6,-458.3,7],[-148.8,-447.3,2],[-157.9,-499.5,3]]},      /* 29 novembre 2026 (l'utente, dall'iPhone nel 312: «Verifica bene le strade che arrivano al Ponte Milvio»): a sud la via faceva un gomito di 30 m verso ovest e poi verso est negli ultimi 150 m (un punto fisso fuori asse, e la media fra la via Flaminia moderna e una via parallela di quartiere con lo stesso nome, way 30059558); ora segue la sola via Flaminia moderna (way 202591020: i due punti fissi sono suoi, la piega a 220 m e il piazzale a 110 m dal ponte) e dal piazzale va diritta al piede della rampa, dove piega di 13 gradi sull'asse del ponte, come la via di oggi. La fonte dice solo «on in an absolutely straight line to the pons Mulvius» (Platner e Ashby, Via Flaminia): dove la via antica incontrasse il ponte non lo dice. A nord girava verso est appena scesa dal ponte; ora prosegue sull'asse fino al piazzale di Ponte Milvio (OpenStreetMap, way 129055460 e 26816657, grezzi/q23.txt) e lì piega lungo la via Flaminia moderna, dove si stacca la via Clodia (strada 36) */      /* 28 novembre 2026 (l'utente: una strada lastricata passava SOTTO l'arcata di riva di ponte Milvio): le vie di OpenStreetMap correvano 20-30 m a ovest del ponte del modello e lo attraversavano di sbieco sotto le arcate; ora la via sale sul ponte da una testata all'altra (i due piedi delle rampe di RM.ponti in js/mura.js, il punto di mezzo sull'asse) */
  {nome:'Appia', p:[[42,25.9],[42.25,29.7],[42.4,32.3],[43.87,35.04],[35,61],[43,96],[126,172],[134,211],[200,330],[294,448],[420,560]], vie:['Via di San Gregorio','Via di Porta San Sebastiano','Via Appia Antica'], fissi:[[42,25.9,.5],[42.25,29.7,1],[42.4,32.3,1]]},      /* dal 24 novembre 2026 comincia dalla valle del Colosseo (prima cominciava 320 m più a sud). Dal 27 novembre 2026 passa ACCANTO all'arco di Costantino, dal lato del Palatino, non sotto: Platner e Ashby, Arcus Constantini: l'arco «stands at the beginning of the road which traverses the valley between the Palatine and the Caelian from the Colosseum to the south-east end of the circus Maximus […] The road did not, however, run through it, and indeed lay at a somewhat lower level». Il lato (ovest) è una scelta: la fonte non lo dice; contorno dell'arco su OpenStreetMap, way 23590989 */
  /* 4 dicembre 2026 (collaudo della città e catture dell'utente: la via col cordolo nell'acqua). Ostiense: sotto l'Aventino lo scheletro passa 5 m più a est, così l'orlo della via sta a più
     di 3 m dall'acqua del modello (prima da 1 a 3 m): Platner e Ashby, Via Ostiensis: «kept under the north-west and south-west sides of the Aventine». Settimiana: un punto fisso la tiene
     8 m più a ovest sulla riva del Borgo (prima l'orlo stava fino a 4 m nell'acqua) e comincia sull'Aurelia, non più 128 m a sud con un gomito. Aurelia: alla porta la via passa diritta
     sull'asse del fornice per 50 m (25 dentro, 25 fuori) e poi gira in archi larghi verso il tracciato di oggi; prima entrava di sbieco e piegava a gomito (il «cappio»). Archi e punti sono schema. */
  {nome:'Ostiense', p:[[-31.4,40.4],[-35.1,53.5],[-41.6,62.3],[-57.4,84.4],[-70,106],[-55,150],[-32,176],[-42,280],[-48,320],[-58,376],[-100,560]], vie:['Via Marmorata','Via Ostiense'], fissi:[[-32.1,176.1,12],[-32.3,173.13,2],[-32.79,178.1,2],[-35.1,53.5,1.5]]},      // dal 25 novembre 2026 comincia sulla strada del Foro Boario (prima sul tempio rotondo) e passa dal piede del ponte Sublicio
  {nome:'Aurelia', p:[[-58.9,44.3],[-70.2,37.4],[-110,45],[-198,46],[-300,40],[-458,28]], vie:['Via della Lungaretta','Via Aurelia Antica'], fissi:[[-58.9,44.3,1.5],[-70.2,37.4,2],[-198,45.5,12],[-196.17,47.2,2],[-199.85,43.81,2],[-194.45,48.81,.5],[-191.7,50.1,.5],[-188.7,50.4,.5],[-201.75,42.01,.5],[-204.6,41,.5],[-207.5,41.4,.5],[-210.1,42.9,.5]]},      /* parte dalla testa di Trastevere del ponte dell'isola: prima partiva a metà del ponte Emilio e correva per cento metri sull'acqua (24 novembre 2026).
     Dal 25 novembre 2026 comincia al piede della rampa del ponte Emilio e passa dal piede di quella del ponte Cestio (le due coordinate vengono da RM.ponti di js/mura.js): «For a
     viaduct on the road leading from the bridge to the Janiculum, cf. Via Aurelia» (Platner e Ashby, Pons Aemilius, letto il 25 novembre 2026). Il tratto fra i due ponti è un'ipotesi:
     oggi lo stesso giro fanno lungotevere e piazza in Piscinula, da dove parte via della Lungaretta. */
  {nome:'Argileto, clivo Suburano e Tiburtina', inizio:[16.194,-11.884], piega:[[19.55,-14.9]],      /* piega (23 dicembre 2026, giro del Tempio della Pace): la via gira attorno all'angolo nord del complesso, che ora è al suo posto */      /* 21 dicembre 2026 (giro dei Fori): l'arco si sposta col foro di Nerva girato di 1,82 gradi (prima 16.125, -11.718) */      /* 4 dicembre 2026 (giro 2): l'arco si sposta col foro di Nerva */      /* 28 novembre 2026: l'inizio è nel fornice dell'arco a est del tempio di Minerva (portico() del foro di Nerva in js/monumenti.js: x 6, z 1,5 del foro), non più 4 m fuori dal muro */ p:[[-1,-1],[3,-5],[21,-20],[39,-22],[132,-36],[210,-56],[282,-98],[619,-250]], vie:['Argiletum','Via della Madonna dei Monti','Via Leonina','Via in Selci','Via di San Vito','Via Tiburtina Antica','Via Tiburtina'], fissi:[[207.1,-55.3,10],[205.42,-54.24,2],[209.95,-56.36,2]]},
  {nome:'Labicana e Prenestina', p:[[72,22],[249,12],[400,30],[619,50]], vie:['Via Labicana','Via Prenestina'], fissi:[[75.4,21.8,.5],[82,21.9,1]], testa:[[68.37,23.32]], sost:{via:[248.9,9.7], con:[[242,11.414],[248.2,11.2],[248.9,11.4],[250.9,11.3],[253,11.1]]}},      // 28 novembre 2026: i primi due punti 15 m più a nord: la via moderna passava sullo spigolo nord del Ludus Magnus del modello (10 m dentro il muro)
  {nome:'Alta Semita e Nomentana', p:[[24,-78],[80,-128],[139,-179],[270,-326],[420,-500]], vie:['Via del Quirinale','Via Venti Settembre','Via Nomentana'], fissi:[[139.5,-178.5,28],[137.34,-177.27,2],[141.68,-179.76,2]]},
  {nome:'via Recta, ponte Elio, verso San Pietro', p:[[-40.8,-94.5],[-46.5,-94.4],[-100,-89],[-150,-90],[-153.9,-91.2],[-155.42,-93.3],[-155.5,-95.4],[-156.1,-104.37],[-156.57,-112.25],[-159.5,-111.55],[-163.5,-110.75],[-201.75,-108.1],[-246.64,-105.02]], vie:['Via delle Coppelle','Via dei Coronari'], fino:111, fermo:true},      /* 3 dicembre 2026 (l'utente: «arriva il ponte va diretto all'ingresso e poi parte la strada... da dove?»): la via entrava fino alla porta del mausoleo di Adriano e ne ripartiva; ora scende dal ponte al piede della rampa (RM.ponti di js/mura.js) e piega subito a ovest nel portico di San Pietro, la via Cornelia di Platner e Ashby («the road which ran along the north side of the circus Gai»); fra la testata e la porta c'è il piazzale del recinto (js/monumenti.js). 5 dicembre 2026 (giro A, riserva 625): dal lato della città la via arriva al ponte diritta sul suo asse per 30 m e passa sotto l'arco di Graziano, che secondo Platner e Ashby (Arcus) «probably spanned its southern approach»; prima piegava a 45 gradi e lasciava l'arco sul prato. La curva è schema */
  /* via Recta, 24 novembre 2026: comincia sull'asse della via Lata (prima restava staccata di 24 m) e passa a nord del piedistallo della colonna di Marco Aurelio; entra diritta sul ponte Elio
     lungo l'asse di ponte Sant'Angelo (OpenStreetMap, way 25752465: 3,65 gradi da nord verso ovest) e finisce davanti alla porta del mausoleo; da lì piega e segue l'asse del portico dei
     pellegrini, che era la strada coperta per San Pietro (prima girava a ovest 27 m prima dell'ingresso e attraversava la Meta Romuli). Il tracciato nel Borgo resta un'ipotesi. */
  /* 4 dicembre 2026 (il nodo di porta Collina): il vico Longo passa fra l'angolo ovest delle terme di Diocleziano e l'Alta Semita (a 35-60 m dall'una e dalle altre) e la raggiunge con
     l'ultimo tratto piegato a nord, a 31 gradi (prima le correva accanto a meno di 25 m per 60 m e la raggiungeva a 12 gradi; la nuova piega sfiorava le terme); la Salaria comincia appena fuori porta Collina, dove lascia la Nomentana a destra (Platner e Ashby, Via Salaria e Porta Collina: «At this gate the via
     Salaria and the via Nomentana divided»; resti della porta «in the Via Venti Settembre under the north-east corner of the Ministero delle Finanze», qui all'incrocio di via Goito
     su OpenStreetMap, x 112, z -167,5): prima si staccava 500 m prima, dentro le mura serviane, e attraversava gli horti Sallustiani. Il punto della piega e quello del bivio sono schema. */
  {nome:'Vicus Longus', p:[[24.2,-15.7],[26,-52.4],[70,-119]], vie:[]},      /* 11 dicembre 2026 (terme di Diocleziano, passo 2.2 ter; misura in coda a src/testi/dossier/terme-e-vie.md, «Diocleziano, le vie attorno»): tolti gli ultimi due punti, (84, -133,5) e (87, -144,1): il tratto lungo il lato nord-ovest delle terme era schema e passava nel piede della rotonda di San Bernardo. Platner e Ashby, Thermae Diocletiani: «the north-eastern portion of the vicus Longus was suppressed»; Lanciani, Forma Urbis tav. 17, fa finire il vicus sulla via nuova di traverso. L'ultimo tratto fino a quella via è la voce 44, in coda (via tarda: non cambia le case) */      /* 28 novembre 2026: prima cominciava dentro il muro di fondo del foro di Augusto (13, -20) e finiva nel nulla (85, -88). Platner e Ashby, Vicus Longus (vici.html): «the street that traversed the valley between the Quirinal and the Viminal and joined the Alta Semita inside the porta Collina, very near where the via Quintino Sella runs into the via Venti Settembre»; il selciato è stato trovato «on a line that crosses the via Nazionale at an angle of twenty degrees near the Banca d'Italia, at various points between the bank and the baths of Diocletian». Tre punti: la Suburra sulla strada 4 (inizio, scelta: la fonte non dice dove cominciava), palazzo Koch (Banca d'Italia, OpenStreetMap: 41,89721 N 12,48843 E) e l'incrocio di via Quintino Sella con via Venti Settembre (capo sud-est di via Quintino Sella su OpenStreetMap, 41,90647 N 12,49725 E). Fra i punti la linea è diritta: schema */
  {nome:'Latina', p:[[126,172],[142,178],[370,361]], vie:['Via di Porta Latina','Via Latina'], innesto:1},
  {nome:'Portuense', p:[[-58.9,44.3],[-94,96],[-210,250],[-300,400]], vie:['Via Portuense'], fissi:[[-58.9,44.3,1.5],[-96.6,96.8,6],[-92,95,1],[-99.9,98.1,1]]},      /* 28 novembre 2026: la porta Portuense sta nell'angolo fra due lati della cinta, e la via correva per 60 m dentro il lato che scende al fiume (riserva «la Portuense taglia la cinta di sbieco»). Ora passa la porta sulla bisettrice dell'angolo, da 25 m dentro a 60 m fuori, e poi va per la sua strada a ovest di quel lato: i tre punti sono schema */      /* dal 25 novembre 2026 comincia al piede della rampa del ponte Emilio, sulla riva di Trastevere (prima a metà del ponte, sull'acqua). Dentro le mura il tracciato è un'ipotesi: oggi via dei Vascellari e via di San Michele vanno dal ponte verso porta Portese */
  {nome:'via Settimiana', p:[[-125.1,33.5],[-147,3],[-185,-50],[-196,-87]], vie:['Via della Lungara'], fissi:[[-145.63,5.32,2],[-146.09,0.34,2],[-186.9,-73.8,3]], coda:[[-182.5,-100.2]], aggancio:[3,null]},      /* 28 novembre 2026: i due capi finivano nel nulla. Comincia sull'Aurelia (strada 3: dalla via Aurelia «vicino a Santa Maria in Trastevere» parte la strada lungo il fiume, Hülsen 1907, p. 650, src/testi/topografia-fonti.md) e finisce alla testata destra del ponte Neroniano: la stessa fonte la fa correre «fino a Santo Spirito», dove il ponte arrivava (Platner e Ashby, Pons Neronianus: «immediately below the new Ponte Vittorio Emanuele»). L'ultimo tratto fino alla testata è schema */
  {nome:'Salaria', p:[[114.7,-167.5],[106,-203],[120,-330],[130,-500]], vie:['Via Salaria'], fissi:[[106.4,-203.3,10]], aggancio:[6,null]},      /* 28 novembre 2026: cominciava 70 m a lato dell'Alta Semita. Platner e Ashby, Via Salaria: «passing through the porta Collina of the Servian wall (immediately outside which it left the via Nomentana on the right)»: si stacca dall'Alta Semita, che porta alla Nomentana */
  {nome:'verso il Laterano e porta Asinaria', p:[[66,34],[120,60],[194,76],[330,170]], vie:['Via dei Santi Quattro'], fissi:[[193.42,73.99,2],[195.45,78.56,2]], testa:[[65.1,34.1]]},      /* le coppie di punti fissi a 25 m dentro e fuori di una porta (qui e nelle altre vie) fanno entrare la strada diritta nel fornice (24 novembre 2026) */
  /* vie del centro antico (strette): nel Foro e sul Palatino sono i basolati antichi rilevati da OSM con il loro nome; fuori, la via moderna che li ricalca */
  /* 27 novembre 2026 (notte): nel Foro la via segue Platner e Ashby, Sacra Via (letta per intero): «After the rebuilding of the regia in 36 B.C. and the building of the temple of Divus
     Iulius a few years later, it passed to the north of these structures, and then bent to the left to the temple of Castor»; fra la Regia e Antonino e Faustina («the street passes on the north
     the temple of Faustina … on the south the regia»); poi lungo il lato nord della basilica Giulia, a sud dell'arco di Tiberio («on the north side of the Sacra Via», Arcus Tiberii), e su per il
     clivo Capitolino fra l'arco e Saturno. Prima correva sul lato nord della piazza, fra l'arco di Settimio Severo e i Rostri: lì ora c'è la piazza. Il tratto dalla basilica al clivo, fra l'arco
     e Saturno, è ora di questa via (il vico Iugario comincia a sud dell'arco); tol 1: i punti della via Sacra moderna (che nel Foro corre a nord) non entrano più */
  /* 27 novembre 2026, notte: con Antonino e Faustina spostato sul resto vero (js/monumenti.js) la via passa libera fra la scala e la Regia (largo libero almeno 8,5 m, mezzeria a 2,5 m
     dall'anticamera della Regia). Provato a spostare il punto 10,5, 6 verso il tempio: cambiava anche il clivo Capitolino (le proiezioni delle vie di OpenStreetMap si spostano lungo
     tutto lo scheletro) e la via toccava di più Saturno; lasciato com'era */
  {nome:'via Sacra e clivo Capitolino', stretta:true, tol:1, p:[[43,26],[31,22],[27,20],[24.6,17.2],[21.9,12.3],[19.3,10.7],[12.5,7.5],[10.5,6],[8.9,4.6],[5.4,2.45],[4.5,2.7],[3.1,5.2],[1.9,5.45],[-6.9,1.98],[-7.75,1.75],[-7.8,.8],[-7.3,-.3],[-7.05,-1],[-8.6,-2.1],[-10,-1.2],[-12,1],[-17,6],[-19,5]], vie:['Via Sacra','Clivus Capitolinus'],
     fissi:[[28.3,20.65,1.5],[26.1,19.65,1.5],[24.6,17.2,2],[10.5,6,.4],[8.9,4.6,.4],[5.4,2.45,.4],[4.5,2.7,.3],[3.1,5.2,.4],[1.9,5.45,.4],[-6.9,1.98,.4],[-7.75,1.75,.3],[-7.8,.8,.4],[-7.3,-.3,.4],[-7.05,-1,.4],[-8.6,-2.15,.5],[-10,-1.2,.5],[-13,2.2,.8]]},      /* il passaggio sotto l'Arco di Tito, lungo il suo asse (contorno dell'arco su OpenStreetMap, way 23913953; 23 novembre 2026): la via moderna gira subito verso nord. Dal 27 novembre 2026 (sera) i punti da -3,6 a -8,9 tengono la via nel mezzo dello stretto fra l'arco di Settimio Severo e i Rostri (largo 3-4 m nel modello: la via, 4,5 m, li sfiora tutti e due; prima passava sotto lo spigolo sud dell'arco, che secondo Platner e Ashby non aveva strada sotto) e poi fra la Concordia e Saturno */
  {nome:'vico Patrizio', stretta:true, p:[[61,-25],[80,-52],[96,-77]], vie:['Via Urbana'], inizio:[62.6,-25.25]},      /* 4 dicembre 2026 (collaudo, vie doppie e svincoli): con «innesto» il primo punto saltava sul vertice della strada 4 più vicino, 40 m più a ovest, e la via correva accanto all'Argileto per 94 m a 3 gradi; ora comincia sull'asse dell'Argileto 16 m più a est (campo «inizio») e il resto del tracciato è identico. Dove cominciasse il vico la fonte non lo dice: schema */
  {nome:'vico Tusco', stretta:true, p:[[2,5],[-1,12],[-9,23],[-14,43],[-17,48]], vie:['Vicus Tuscus','Via di San Teodoro'], fissi:[[1.7,5.9,.5],[1,7,.5],[.25,9,.6]], aggancio:[14,null]},      // 28 novembre 2026: il capo nel Foro restava 4 m staccato dalla via Sacra      // 27 novembre 2026 (sera): nel mezzo del passaggio fra la basilica Giulia e i Castori rimessi sui resti (prima sfiorava i Castori)
  {nome:'vico Iugario', stretta:true, p:[[-7.75,1.6],[-10,4],[-28,16],[-39,18]], vie:['Vicus Iugarius','Vico Jugario'], fissi:[[-7.75,1.6,.3],[-8.45,1.9,.5],[-9.1,3,.5],[-9.6,3.7,.4]], aggancio:[null,23]},      // 28 novembre 2026: il capo alla porta Carmentale restava 11 m staccato dalla strada dei ponti (23), che lì finisce      // 27 novembre 2026 (notte): comincia sulla via Sacra a sud-ovest dell'arco di Tiberio; il tratto fra l'arco e Saturno è della via Sacra (strada 14), perché due nastri sovrapposti non si contendano i pixel      // 27 novembre 2026 (sera): fra Saturno rimesso sui resti e l'arco di Tiberio, poi fra Saturno e la basilica Giulia (prima passava per 2 m sul podio di Saturno); accanto all'arco la via si stringe (RM.strozzature in js/monumenti.js)
  {nome:'clivo Argentario', stretta:true, p:[[-3,-4],[-6,-11],[-9,-18],[-22,-37]], vie:['Clivo Argentario'], fissi:[[-21.3,-35.13,.5]]},      /* 28 novembre 2026: l'ultimo tratto (20 m) va nella direzione della via Lata, così i due nastri si toccano testa a testa invece che con 22 gradi di scarto; la via Lata comincia larga quanto il clivo e si allarga in 30 m (RM.strozzature in js/monumenti.js) */
  {nome:'via Nova', stretta:true, p:[[26.4,20.2],[25,22],[17,18],[12,16],[6,13]], vie:['Via Nova'], fissi:[[26.4,20.2,.5]], aggancio:[14,null]},      // 28 novembre 2026: il capo presso l'arco di Tito restava 4 m staccato dalla via Sacra      /* parte dalla via Sacra, appena a ovest dell'Arco di Tito (23 novembre 2026: prima finiva nel vuoto con una piega) */
  {nome:'clivo di Scauro e via Celimontana', stretta:true, tol:14, fine:[141.2,58.4], p:[[40,66],[59,69],[85,70],[125,68],[163,62]], vie:['Clivo di Scauro','Via di San Paolo della Croce','Via di Santo Stefano Rotondo'], aggancio:[1,13]},      /* 4 dicembre 2026 (collaudo, vie doppie): la via, raggiunta la strada 13 del Laterano, le correva accanto a 0-25 m per 144 m; ora finisce dove la incontra (campo «fine», x 141,2, z 58,4) e prima di lì il tracciato è identico */      // 28 novembre 2026: i due capi finivano nel nulla; ora il clivo parte dalla strada fra Palatino e Celio (l'Appia del modello, oggi via di San Gregorio) e la via Celimontana finisce sulla strada del Laterano: i due raccordi sono schema
  {nome:"vico Capo d'Africa", stretta:true, p:[[70,38],[103,47]], vie:["Via Capo d'Africa"], aggancio:[13,13]},      // 28 novembre 2026: i due capi finivano a 20 e 44 m dalla strada del Laterano, che le corre accanto; i raccordi sono schema
  /* Strade dei ponti (25 novembre 2026). Prima i ponti Aurelio, dell'isola (lato sinistro), Emilio (lato del Foro Boario) e di Probo finivano su un prato: ora ogni testata, al piede
     della rampa (le coordinate dei piedi vengono da RM.ponti di js/mura.js), ha la sua strada. Le fonti lette (Platner e Ashby, il 25 novembre 2026) dicono quali luoghi i ponti univano,
     non il tracciato: il pons Aemilius «crossed the river from the forum Boarium»; il vicus Tuscus era «the principal artery of communication between the forum and the forum Boarium»;
     per il vicus Iugarius, «part of the original trade route which led to the river», le vie da nord e da est «all reached the crossing over the Tiber just below the island».
     Dove la fonte tace (ponte Aurelio, ponte di Probo) il tracciato è quello della via moderna erede, presa da OpenStreetMap (grezzi/osm-ponti.json, query in grezzi/q13.txt),
     scostato dove passerebbe dentro un monumento del modello (teatro di Pompeo, Portico d'Ottavia, teatro di Marcello). Tutti i tracciati sono ipotesi. */
  {nome:'foro Boario, dal vico Tusco al ponte Emilio', stretta:true, p:[[-44.4,31.4],[-39.6,33.3],[-35,32.4],[-32.6,36.6],[-31.4,40.4],[-23.5,42.4],[-14.2,43]], vie:[]},      // oggi via di Ponte Rotto (a nord del tempio di Portuno), piazza della Bocca della Verità, via della Greca verso il Velabro
  {nome:'dal ponte Aurelio al ponte Fabricio e al vico Iugario', stretta:true, p:[[-111.5,-8.6],[-104.8,-13.8],[-95,-14.5],[-84,-13.5]], vie:[], coda:[[-79.45,-12.55],[-78.41,-11.87],[-70.91,-7.88],[-69.61,-7.13],[-67.43,-5.47],[-64.1,-3.64],[-59.6,-1],[-58.4,.9],[-58.6,5],[-59.6,9],[-60.6,13.2],[-59.7,17.9],[-55,19.8],[-50,19.6],[-39,18]]},      // 20 dicembre 2026, terzo giro (fascicolo, 15.1 punto 4): fra il capo ovest della piazza e il portico di Filippo la via sta sulla sua linea, sotto via di Santa Maria del Pianto, dietro l'edificio di via Santa Maria de' Calderari (prima tagliava 5 m più a sud, dove ora c'è quell'edificio).      // 20 dicembre 2026 (giro fra Marcello e Balbo; fascicolo src/testi/dossier/fori-e-riva-tevere.md, 14.5 e 14.6): la via non taglia più di sbieco la piazza del circo Flaminio: corre davanti alle colonne dei portici (A1: Gatti 1979, fig. 1; dentro la fascia di travertino fra le colonne e la cunetta) e poi fra la piazza e il teatro di Marcello verso il fiume (B1: Montalbano 2019, via XXXII, larga più di 5 m; posto entro 10 m). Sopra la piazza si legge come travertino (RM.PIAZZA_FLAMINIO in js/base.js). Le case nascono ancora col tracciato di prima (VIE_NASCITA in js/citta.js).      // oggi via dei Pettinari, via dei Giubbonari (qui più a sud, fuori dal teatro di Pompeo), via di Santa Maria del Pianto, via del Portico d'Ottavia; poi lungo la riva fino al ponte Fabricio e, a sud del teatro di Marcello, fino alla porta Carmentale, dove finisce il vico Iugario
  {nome:'dal ponte Aurelio a porta Settimiana', stretta:true, p:[[-130.1,9.5],[-134.1,7.6],[-142.7,8.6]], vie:[]},      // oggi piazza Trilussa e via di Ponte Sisto; si innesta nella via Settimiana dentro la porta
  {nome:'ponte di Probo, riva sinistra', stretta:true, tieni:true, p:[[-119.06,-11.91],[-118.4,-12.28],[-117.62,-12.71],[-116.66,-13.25]], vie:[]},      // 25 dicembre 2026: il ponte sta a monte dell'Aurelio (js/ponti.js); solo la testata, da 3 m prima del piede della rampa a 29 m dopo, lungo l'asse del ponte, che è anche la linea di massima pendenza (la strada oltre non è nota: i capi a meno di 30 m da una testata non contano come capi nel nulla); il piede cade dentro il primo tratto, e i punti ogni 9 m perché il nastro segua la riva (gradini di 28 cm con tre punti)
  {nome:'ponte di Probo, riva destra', stretta:true, tieni:true, p:[[-137.33,-1.79],[-137.99,-1.43],[-138.77,-1.0],[-139.39,-.66]], vie:[]},      // 25 dicembre 2026: solo la testata, da 3 m prima del piede a 25 m dopo, lungo la linea di massima pendenza (la riva sale del 25% verso ovest e a 40 m c'è il muro: andare a nord o a sud sarebbe di traverso)
  {nome:'ponte Sublicio, riva destra', stretta:true, p:[[-67.7,64.6],[-69.2,63.5]], vie:[], aggancio:[null,10]},      // 25 dicembre 2026: il ponte sta dove lo mette Liverani (js/ponti.js); dal piede della rampa alla Portuense (10), diritta: schema      // fino alla Portuense; sulla riva sinistra il ponte arriva sulla via Ostiense
  /* Vie corte agli ingressi (25 novembre 2026, dopo il controllo src/design/audit-monumenti-tappeto.md). Tracciati dalle vie moderne di OpenStreetMap (grezzi/osm-vie-brevi.json, query
     in grezzi/q14.txt): sono le eredi, non strade antiche rilevate, e restano ipotesi; solo il capo nord della prima è un dato (src/testi/topografia-fonti.md, sezione 3). */
  {nome:'dalla via Recta alla piazza del Pantheon', stretta:true, p:[[-70.5,-85.4],[-71.5,-87.5],[-72.5,-89.5]], vie:[]},      // la piazza finiva a nord su una strada antica, vista nel 1873 all'angolo di via della Maddalena con via delle Coppelle (Lanciani, Notizie degli scavi 1881, pp. 269-271): qui la via Recta del modello passa 35 m a nord della piazza lunga 120 m, e questa via, sulla linea di via del Pantheon e via della Maddalena, unisce il lato aperto a quell'angolo
  {nome:'dal clivo Suburano a Santa Maria Maggiore', stretta:true, p:[[116.6,-52.9],[118.6,-52.2],[120.7,-50.6],[123.4,-48.8],[129.2,-44.6],[136.1,-39.4],[139.8,-36.7]], vie:[]},      // oggi via Carlo Alberto; il primo tratto attraversa la piazza fino all'atrio fino a via di San Vito, fuori dall'arco di Gallieno
  {nome:'dalla via Ostiense a Santa Sabina', stretta:true, p:[[-41.3,61.8],[-39.7,61.8],[-38.3,63.5],[-37.1,65.6],[-36.9,66.6],[-38.7,70.5],[-40.6,74.6],[-40.9,75.6],[-39.5,77],[-38.2,78.4],[-39.9,82.9],[-41.3,84.3],[-44.69,85.58],[-46.29,86.44],[-49.38,89.53]], vie:[]},      // oggi il clivo di Rocca Savella, dalla riva alla cima dell'Aventino; l'ultimo tratto è a mano: dietro l'abside di Santa Sabina e poi lungo il suo fianco nord-ovest fino alla porta nord del nartece (7 dicembre 2026). Krautheimer, Corpus IV: fra la chiesa e il ciglio «a level space only fifty meters wide», che nell'antichità attraversava il Vicus Altus, «running more or less parallel with the side of the church»; il nartece si apriva sui lati corti. Tracciato: schema
  {nome:'dal clivo di Scauro al tempio di Claudio', stretta:true, p:[[68.7,61.1],[73.1,72.95]], vie:[]},      // dalla via Celimontana alla rampa a gradini del lato sud della piattaforma (pianta marmorea), sull'asse nord-sud del recinto: nessuna via moderna la ricalca, il tracciato è un'ipotesi
  /* 28 novembre 2026: qui stava il raccordo fra la testata sud di ponte Milvio e la Flaminia, che passava 28 m a ovest; ora la Flaminia sale sul ponte e il raccordo non serve.
     Al suo posto (l'indice resta: TENUTE in js/base.js conta per indice) la strada della testata sinistra del ponte Neroniano, che finiva sull'erba con tutte e due le teste
     (l'utente, sull'iPhone: «I Ponti che non vanno da nessuna parte»). Platner e Ashby, Pons Neronianus: «connected the campus Martius with the Vatican meadows, the horti
     Agrippinae and the circus of Nero»; «The Via Triumphalis (1) ran north from it». Da quale via del Campo Marzio si arrivasse al ponte la fonte non lo dice: qui dalla strada 7
     (la via del ponte Elio, oggi via dei Coronari), diritta verso ovest: schema */
  {nome:'ponte Neroniano, riva sinistra', stretta:true, p:[[-150,-90],[-168.9,-88.9]], vie:[], aggancio:[7,null]},
  /* L'Argileto nel foro di Nerva (27 novembre 2026, notte; l'utente: «verifica il tracciato così non è corretto»: la via correva in mezzo al foro e passava sul tempio di Minerva).
     Platner e Ashby, Argiletum: «the street between the Subura and the forum, which it entered between the Curia and the basilica Aemilia»; la parte bassa fu trasformata «by Domitian
     and Nerva into the forum Transitorium». Forum Nervae: «a transformation of the intervening Argiletum … into a magnificent avenue which had the form of a very narrow forum», «the main
     thoroughfare between the Subura and forum Romanum»; il tempio «stood in the centre of the north-east end»; il lato verso il Foro Romano «was pierced by two monumental archways»,
     l'altro capo ne aveva uno, «east of the temple». Quindi dentro il foro la via è la piazza stessa e non si disegna: la strada 4 comincia dall'arco a est del tempio, e il tratto
     fra il Foro Romano e il capo sud-ovest del foro di Nerva è questa via a parte, in coda all'elenco perché gli indici delle altre (TENUTE in js/base.js) non cambino. Il primo tratto
     è il sentiero «Argiletum» di OpenStreetMap fra la Curia e la basilica Emilia; l'ultimo pezzo, fino alla soglia del foro, è a mano */
  /* 29 novembre 2026 (l'utente, dall'iPhone: la via «si strozza, piega e si infila in un fornice solo, in salita», e dalla Curia un pezzo lastricato finisce sull'erba): ora tutta a mano,
     senza il sentiero di OpenStreetMap che la tirava contro l'angolo della basilica Emilia. Parte dentro il lastricato della piazza del Foro (2 m oltre l'orlo), sale fra il fianco
     della Curia e il lato corto dell'Emilia (13-16 m di spazio), passa diritta fra l'angolo nord della Curia e quello dell'Emilia e arriva all'arco ovest del lato sud-ovest del foro
     di Nerva con l'ultimo tratto (10 m) nell'asse del foro. Gli archi stanno ora a 11,5 m dall'asse del foro (prima 7): posto schema, la fonte dice solo «two monumental archways» */
  /* 5 dicembre 2026 (giro 2 bis): Curia ed Emilia girate sui loro contorni (js/monumenti.js). La via passa a metà fra il fianco della Curia e la testata della basilica (13 m davanti,
     6 m dietro la Curia), gira attorno all'angolo nord dell'Emilia e arriva al fornice ovest del foro di Nerva negli ultimi 10 m sull'asse del foro. Larga 4 m invece di 6: la didascalia
     della fotografia nella voce Curia Julia di Platner e Ashby la dice «the narrow street that in Antiquity was called Argiletum»; la misura resta schema */
  {nome:'Argileto, dal Foro al foro di Nerva', stretta:true, larga:.2, p:[[.46,-.23],[.85,-2.991]], coda:[[1.714,-3.75],[2.546,-4.47],[3.289,-5.14],[4.569,-5.492],[5.331,-6.139]], vie:[]},      // 21 dicembre 2026 (giro dei Fori): gli ultimi due punti seguono l'arco ovest del foro di Nerva girato di 1,82 gradi (prima 4.302, -5.706 e 5.085, -6.328), l'ultimo tratto sull'asse nuovo      // 19 dicembre 2026 (giro della Curia, riserva 1491): i punti dopo il secondo stanno in coda, perché la semplificazione delle vie strette (0,25 unità) li toglieva tutti e tirava una retta che sfiorava l'angolo della basilica Emilia (2 cm); con la Curia alle misure di Sangallo (sperone verso l'Argileto a 11,9 m dall'asse, contorno di OpenStreetMap a 13,1-13,2) la via passava sotto lo sperone del retro; ora lungo tutto il fianco la mezzeria sta a 16,1-16,9 m dall'asse dell'aula (bordi da 14,1 m), fra la Curia (13,2 m in OpenStreetMap) e la testata della basilica Emilia (20,1-20,9 m in OpenStreetMap, relazione 1766532; nel modello la testata è obliqua e il suo angolo nord sta a 20,1 m); i quattro punti di mezzo erano [.992,-3.287],[1.791,-4.193],[2.595,-5.107],[2.85,-5.55] (il gomito dietro la Curia verso il foro di Cesare è tolto: dal fianco la via va diritta al varco fra l'angolo della basilica e il foro di Cesare). 4 dicembre 2026 (giro 2): con la basilica Emilia alla misura della fonte la via passa fra il fianco della Curia e la testata della basilica, poi nel varco di 10 m fra l'angolo della basilica e quello del foro di Cesare, e corre lungo la testata del foro di Cesare fino al fornice; larga 6 m (schema: la voce Argiletum non è letta), e arriva al fornice ovest del foro di Nerva spostato      /* 28 novembre 2026: finisce nel fornice ovest dei due archi del lato verso il Foro (x -6, z -0,7 del foro di Nerva), arrivandoci diritta; prima finiva contro il muro */
  /* 28 novembre 2026: la testata destra del ponte Neroniano. «The Via Triumphalis (1) ran north from it» (Pons Neronianus); «a road running northwards from the Pons Neronianus across
     the Prati di Castello» (Via Triumphalis). Si disegna solo il primo tratto verso nord, fino alla strada 7 del Borgo: dove la via Trionfale passasse attraversando il Borgo la fonte
     non lo dice. Con la via Settimiana, che arriva alla stessa testata da sud */
  {nome:'via Trionfale, dal ponte Neroniano', stretta:true, p:[[-182.5,-100.2],[-183.2,-104]], vie:[], aggancio:[null,7]},
  /* 28 novembre 2026 (l'utente: «Il monte Testaccio senza nessuno che ci va a portare anfore nè una via da mulattiere per arrivare su»): la stradella dall'Emporio al piede della
     rampa del monte (RM.testaccioPiede in js/monumenti.js). Fonti: Turismo Roma, «una prima rampa e due stradelle» (già in src/testi/topografia-fonti.md, «Monte Testaccio»);
     en.wikipedia, «Monte Testaccio» (letta il 28 novembre 2026): «Layers of small sherds were laid down in some places, possibly to serve as paths for those carrying out the waste
     disposal operations». Da dove partisse e che giro facesse le fonti non lo dicono: qui diritta dal lato sud dell'Emporio, dove si scaricavano le merci; schema */
  {nome:'stradella del monte Testaccio', stretta:true, p:[[-89.5,162.6],[-90,168],[-90.8,178.2]], vie:[]},
  /* 29 novembre 2026 (l'utente: «Verifica bene le strade che arrivano al Ponte Milvio»): a nord del ponte la Flaminia restava sola. Platner e Ashby, Via Flaminia (letta il 29 novembre
     2026): «The curatores of the via Clodia, which diverged from the via Flaminia at the pons Mulvius, had under them the via Cassia». Il tracciato è quello della via Cassia moderna
     (OpenStreetMap, way 22801764, grezzi/q23.txt) dal piazzale di Ponte Milvio fino a 3,7 km dal Foro; oltre, dove la carta sfuma, l'ultimo punto è schema. La fonte non dice il
     tracciato: è l'erede moderna, come per le altre vie fuori le mura */
  {nome:'via Clodia e Cassia, da ponte Milvio', p:[[-157.9,-499.5],[-160.6,-504.2],[-159.9,-510.4],[-158.4,-527],[-160.6,-536.5],[-172,-606]], vie:['Via Cassia'], fissi:[[-157.9,-499.5,1]], aggancio:[0,null]},
  /* 3 dicembre 2026, collegamenti (l'utente: «Il mausoleo di augusto non è collegato con nulla, verifica tutti i collegamenti»). Strade 37-42, aggiunte in fondo perché gli indici di
     prima non cambiano (TENUTE in js/base.js conta per indice). Fonti lette lo stesso giorno: Platner e Ashby, voci Mausoleum Augusti, Clivus Palatinus, Clivus Victoriae, Nova Via,
     Via Tecta, Clivus Capitolinus, Area Capitolina; vie di OpenStreetMap dall'interfaccia 0.6 (grezzi/q26.txt). Frasi in src/testi/topografia-fonti.md, «Collegamenti, ponte Elio e rete
     delle vie (3 dicembre 2026)». Ogni tratto che non viene da una fonte è detto qui accanto. */
  /* 37: il viale del mausoleo di Augusto. «between the via Flaminia and the Tiber», «The entrance was on the south», «In front of the entrance stood two obelisks», «a spacious park
     planted with trees and laid out with walks». Il viale dalla Flaminia all'ingresso fra i due obelischi è schema: la fonte dice che c'erano viali, non dove */
  {nome:'viale del mausoleo di Augusto', p:[[-56,-142.2],[-66,-142.6],[-74,-143.4],[-74,-146.3]], vie:[], stretta:true, aggancio:[0,null]},
  /* 38: il clivo Palatino. «the road ascending to the Palatine from the Sacra Via near the Arch of Titus»: il primo tratto è già la via Nova (strada 19); qui la salita fino all'area
     davanti alla Domus Flavia, sul tracciato del clivo di oggi (OpenStreetMap, «Clivo Palatino»); gli ultimi due punti, fino alla fronte della Domus Flavia, sono schema */
  {nome:'clivo Palatino', p:[[25.2,21.8],[24.5,22.9],[23.1,26.4],[21.2,29.4],[18.5,31],[13.5,31.3]], vie:[], aggancio:[19,null]},
  /* 39: il clivo della Vittoria. «probably began at the porta Romana, a little south of the present church of S. Teodoro […] ascends to the north corner of the hill, where it turns
     abruptly to the right and passes under the substructures of the domus Tiberiana»; e la via Nova era collegata «with the clivus Victoriae above». Il tracciato è schema su queste
     parole; finisce dove finisce la via Nova del modello */
  {nome:'clivo della Vittoria', p:[[-7.6,31],[-7.1,26.5],[-5.6,24.3],[-2.2,23.6],[0.9,21.1],[2.8,19.2],[5,17],[6.4,16.8],[8.1,17.7],[10.7,18.6],[12.7,20.3],[14.9,22]], vie:[], stretta:true, aggancio:[16,null]},      // 4 dicembre 2026 (giro 2): dal quarto punto in poi il sentiero dei resti (all'angolo nord la svolta è arrotondata in una decina di metri) su OpenStreetMap (q27.txt), che costeggia il colle, gira all'angolo nord e passa sotto le sostruzioni della Domus Tiberiana (Platner e Ashby, Clivus Victoriae: «Ancient pavement exists all along this path»); finisce all'angolo est del palazzo, dove la fonte non dice dove andasse (prima scendeva sulla via Nova)
  /* 40: la via Tecta. «connected the region of the via Flaminia and forum with the Tarentum»; selciato antico trovato in «Via di Pescheria, del Pianto, de' Giubbonari, de' Capellari,
     and del Banco di S. Spirito». Il primo tratto (via del Portico d'Ottavia, del Pianto, dei Giubbonari) è già la strada 23; qui da Campo de' Fiori per via dei Cappellari, del
     Pellegrino, dei Banchi Vecchi e del Banco di Santo Spirito (OpenStreetMap) fino alla strada del ponte Neroniano, a 50 m dalla testata di ponte Elio. Il pezzo fra la strada 23 e
     Campo de' Fiori, a ovest del teatro di Pompeo, è schema */
  {nome:'via Tecta', p:[[-103.5,-14.2],[-106,-22],[-109,-30],[-112.5,-34.5],[-114.33,-36.22],[-119.92,-40.75],[-123.99,-43.77],[-127.25,-46.55],[-128.97,-51.63],[-132.58,-52.66],[-137.67,-53.18],[-143.15,-54],[-146.79,-57.01],[-150.31,-61.56],[-152.91,-65.59],[-154.21,-68.41],[-154.9,-73.81],[-154.74,-81.47],[-154.7,-84.97],[-155,-88.5]], vie:[], aggancio:[23,32]},
  /* 41: l'ultimo tratto del clivo Capitolino. La strada 14 si fermava 80 m prima del tempio. «The principal entrance was in the middle of the south-east side, opposite the front of
     the great temple, where the clivus Capitolinus ended» (Area Capitolina). Gli ultimi tre punti stanno sull'asse del tempio del modello; il resto è schema.
     4 dicembre 2026: «average gradient of 1:8» (Platner e Ashby, Clivus Capitolinus); col rilievo accentuato 1,8 volte fanno circa il 22%. Il tratto di prima saliva diritto la
     rupe del Campidoglio (fino al 60-90%): ora gira sulla spalla sud-est del colle e arriva all'ingresso dell'area lungo l'asse del tempio, così la rampa (ripiano del clivo in
     js/base.js) ha la lunghezza che serve. Resta larga come prima: stretta come la 14, la 14 la precedeva e il capo allungato della 14 si sovrapponeva al suo primo tratto
     (due nastri alla stessa quota nel collaudo). Il giro sulla spalla è schema: della parte alta del clivo non resta traccia */
  {nome:'clivo Capitolino, ultimo tratto', fine:[-27.304,3.168], p:[[-18.1,5.3],[-20.2,7.6],[-22.4,9],[-24.2,8.85],[-25.12,7.1],[-26.06,5.35],[-27,3.6],[-27.3,3.1]], vie:[], aggancio:[14,null]},      // fine (18 dicembre 2026, riserva 1477; l'utente: «Perché arriva al terzo gradino?»): l'ultimo punto [-27.3,3.1] arrotondato a 0,1 portava la testa a lz 3,536 nel riferimento di giove, 5,4 cm dentro il primo gradino che si vede (lz 3,59: i due più bassi sono sotto il piano dell'area, perché il gruppo sta a quota -0,05) e, col nastro 1 m sopra il suolo come ogni via, la testa copriva due gradini. fine non si arrotonda: lx -0,03, lz 3,593, 3 cm prima del primo gradino che si vede, parallela ai gradini
  /* 42: davanti al tempio di Adriano, dalla via Lata. Il tempio guarda a est, verso la via; il tratto è schema (nessuna fonte letta dice come ci si arrivava) */
  {nome:'davanti al tempio di Adriano', p:[[-36.6,-81.2],[-45.7,-81]], vie:[], stretta:true, aggancio:[0,null]},
  /* 43 (5 dicembre 2026, giro A; l'utente: «Questo ponte di legno … finisce nel vuoto?»): la testata sinistra del ponte Sublicio stava a 39 m dalla via Ostiense. Platner e Ashby,
     Forum Boarium: «the road leading from the pons Sublicius (or pons Aemilius) towards the Velabrum»; la via del modello che porta al foro Boario e al Velabro è la 2 (Ostiense).
     Dal piede della rampa (RM.ponti in js/mura.js) alla via 2, diritta: il tracciato è schema */
  {nome:'ponte di Teodosio, riva sinistra', p:[[-65.76,96.66],[-65.5,97.0]], vie:[], stretta:true, aggancio:[null,2]},      // 25 dicembre 2026: al posto della vecchia testata sinistra del Sublicio (numero 43, che resta com'era per non spostare le altre); la rampa sale fino all'altopiano (js/ponti.js, pendE e sE: piede a 30 m dall'ultima pila) e il piede cade a 12 m dalla via Ostiense, a cui la via arriva. La testata sinistra del Sublicio ora sta sulla via Ostiense e non ha una strada sua
  /* il propileo del portico d'Ottavia resta senza strada: la via di oggi (via del Portico d'Ottavia) nel modello passerebbe dentro il recinto del portico, che arriva quasi al teatro
     di Marcello; prima vanno rimisurati i due monumenti (src/design/riserve.md) */
  /* 44-46 (11 dicembre 2026, terme di Diocleziano, passo 2.2 ter): le vie attorno alle terme dopo il cantiere (298-306). Platner e Ashby, Thermae Diocletiani: «the north-eastern
     portion of the vicus Longus was suppressed, and the Alta Semita and the Vicus Collis Viminalis connected by a new cross street (… the streets are shown by LF 17 …)»; Lanciani,
     Forma Urbis tav. 17, disegna la via di traverso con tre selciati trovati, tangente a San Bernardo, e il vicus Collis Viminalis (da lui «vicus portae Viminalis ?») fuori dal lato
     sud-est, con quattro selciati. Punti letti sulla tavola riportata nel locale delle terme (misura in coda a src/testi/dossier/terme-e-vie.md): la traversa sta 4-6 m più a sud del
     tratteggio presso San Bernardo e il Viminale 6 m più a est presso la rotonda sud, perché il nastro non entri nelle rotonde. Vie in coda: le case nascono come se non ci fossero
     e poi si tolgono quelle che le toccano (VIE_PRIME in js/citta.js). Nel modello esistono in tutti gli anni, anche prima del cantiere (detto nella scheda delle terme) */
  {nome:'vicus Longus, ultimo tratto dopo le terme di Diocleziano', p:[[69.45,-118.17],[75.24,-120.14]], vie:[]},      // comincia sull'asse della voce 8, 10 m prima della sua fine, perché il pezzo dentro il nastro della 8 si tagli come a ogni incrocio (cominciando sul capo, nel gomito due facce restavano alla stessa quota: collaudo, strade.stessaQuota)      // dalla piega della voce 8 alla via di traverso: il gancio è schema (la voce 8 corre 36-39 m a ovest del tratteggio di Lanciani)
  {nome:"via nuova di traverso, dall'Alta Semita al vicus Collis Viminalis", p:[[71.01,-129.17],[74.38,-121.98],[75.24,-120.14]], vie:[], stretta:true, coda:[[78.31,-113.52],[81.7,-105.91],[88.09,-89.86]]},      // il resto in coda: la semplificazione toglieva J e il punto dopo (entro 1 m dalla retta), e J è il capo del vicus Longus (via 44)      // 11 dicembre 2026 (terme, passo 2.4): di nuovo intera, da A sull'Alta Semita per J (fine del vicus Longus) a K, davanti all'esedra; fonti: Lanciani, Forma Urbis tav. 17 (tre selciati trovati), carta di Hülsen 1894 (entro 7-9 m), Bullettino comunale 1887 p. 182 (un selciato al lato nord dell'esedra «che si dirige verso la via di s. Bernardo»). Dal passo 2.2 ter fino a questo passo la via si fermava a J: il resto finiva nel nulla senza porta Viminalis
  /* 46 (11 dicembre 2026, terme, passo 2.4): la via lungo il lato sud-est delle terme fino a porta Viminale (voce portaviminale in js/monumenti.js). Il corso: Hülsen 1894, p. 388 n. 1,
     «eine südlichere auf die Porta Viminalis zulaufende Strasse», e la sua carta; Lanciani tav. 17 (quattro selciati); Platner. Il NOME è incerto e le fonti divergono: Platner la dice
     vicus Collis Viminalis, Lanciani tav. 17 «vicus portae Viminalis ?», Hülsen lascia la domanda, e Lanciani 1874 dà il nome di vicus Collis Viminalis a un'altra via, lungo la faccia
     interna dell'agger. Gli ultimi punti in coda, perché la semplificazione non li tolga: (123, -108,5), G di Lanciani (128,5, -112), il mezzo del varco del muro (130,41, -113,27; la
     tabella del fascicolo dà (129,97, -113,87), la lettura della via, 7 m più a ovest: si tiene il varco letto fra i capi del muro) e il capo 12 m fuori dal varco. Oltre la porta la
     via andava diritta a porta Chiusa (Lanciani 1876, p. 168): quel tratto non è ancora disegnato (passo dopo) */
  {nome:'via di porta Viminale (vicus Collis Viminalis?)', p:[[88.09,-89.86],[106.83,-99.75]], vie:[], stretta:true, coda:[[123,-108.5],[128.5,-112],[130.41,-113.27],[131.41,-113.93]]},
  /* 47 (17 dicembre 2026, fori e riva del Tevere, passo 1; fascicolo src/testi/dossier/fori-e-riva-tevere.md, sezioni 2 e 9): la «grande arteria che univa il Foro Boario e le
     pendici del Campidoglio», sotto via Petroselli (R. Montalbano, «Tra Campidoglio e Tevere», Thiasos 14, 2025, p. 332, tav. 1 e fig. 5, letto): nel tratto scavato davanti ai
     templi del Foro Olitorio la carreggiata era larga 10-12 m e i marciapiedi circa 6; ancora percorsa nell'VIII-IX secolo (itinerario di Einsiedeln, riferito da Montalbano,
     pp. 341-342). Montalbano riferisce l'identificazione proposta con la via Triumphalis: nome incerto, nessuna scritta sulla scena. Tracciato: la via Petroselli di OpenStreetMap
     (way 116237739 e seguenti, src/prove/gfori/osm/boario.osm), che il riporto della tavola di Montalbano conferma entro 1 unità; comincia sul capo comune del vico Iugario e della
     via dei ponti (17 e 23) e finisce sulla via 22 del foro Boario, 6 m a ovest della sua piega (sulla piega stessa il collaudo la contava come uno svincolo a 14 gradi). Larga 14 m (mezza larghezza 0,7): carreggiata di 11,6 m fra due marciapiedi di 1,2, quelli comuni a tutte le
     vie del modello; i marciapiedi di 6 m della fonte il modello non li fa. In coda: le case nascono come se non ci fosse e poi si tolgono o si stringono quelle che la toccano.
     Passo 2 (stesso giorno): in testa il tratto davanti ai templi del Foro Olitorio, fino dietro il tempio di Bellona. La tavola di Montalbano la porta più a ovest, (-41,7; 11,8) e
     (-43,4; 0), ma lì nel modello stanno i gradini dei templi (girati di circa 27 gradi: riserva) e il tempio di Bellona: si tiene una retta dal capo del vico Iugario a (-42,55; 3,2),
     a 14 m dai gradini del tempio di mezzo (Montalbano, fig. 5: 15-20 m) e a 7 da quelli del tempio di Giunone, poi diritta verso nord a 5 m dal fianco di Bellona; finisce a 12 m da
     Bellona, sull'area davanti ai templi di Apollo e di Bellona. Il piano sotto la via e il muro verso il colle stanno in js/monumenti.js (MURO_OL).
     Terzo giro (17 dicembre 2026, templi girati sui resti: fascicolo, sezione 12): davanti ai templi la via è parallela alle fronti, come nella fig. 5 di Montalbano, da (-42,16; 8,83)
     a (-39; 18), con l'asse 24,5 m davanti alla fila della fronte del tempio di mezzo (bordo a 17,6 m; fig. 5: 16-20 m); (-39; 18) stava già su quella retta, e a nord del punto
     nuovo la via torna su (-42,55; 3,2) come prima */
  {nome:'via dal Foro Olitorio al Foro Boario (via Triumphalis?)', larga:.7, testa:[[-42.55,-1.6],[-42.55,3.2],[-42.16,8.83]], p:[[-39,18],[-38.88,19.57]], vie:[], coda:[[-36.84,26.26],[-35.96,29.1],[-35.6,32.52]]},
  /* 48 e 49 (20 dicembre 2026, giro fra Marcello e Balbo; fascicolo src/testi/dossier/fori-e-riva-tevere.md, 14.6). Tracciati in testa, perché la semplificazione non li tocchi.
     48: la 47 finiva di netto nella terra accanto al tempio di Bellona. Vitti 2010, p. 565 e fig. 8: un basolato di selce a est di Bellona, quasi nord-sud, pendenza circa 6%, solchi e
     rappezzi: la via ai piedi del Campidoglio. Attestata fino all'altezza di Bellona; più a nord, fino alla 49, è IPOTESI nostra, detta nella scheda del tempio di Bellona. Nel modello
     sale al più dell'8% (un ripiano in RIPIANI di js/base.js, terzo giro del 20 dicembre: prima il 14%); larga 9 m coi marciapiedi.
     49: la via sotto via delle Botteghe Oscure, a nord della Crypta di Balbo (Gatti 1979, fig. 1; Montalbano 2019, via XIX): certa fra x -58 e -34. A est il raccordo con la via Lata è
     nostro. A ovest, per non lasciarla finire nel nulla presso i templi di largo Argentina, prosegue a sud del portico di Pompeo fino alla via Tecta (40): Montalbano, via XXX, certezza
     media; corre sul suo posto (quinto giro del 20 dicembre, fascicolo 16.1: il muro sud del portico di Pompeo è rientrato di 4,5 m); a ovest di x -86 gira attorno
     alla cavea, come oggi vicolo dei Chiodaroli. Dieci case si spostano o si stringono: SPOSTA_CASE in js/citta.js
     50 e 51 (20 dicembre 2026, terzo giro; fascicolo, 15.2). 50: due vie antiche una dopo l'altra, in una voce sola perché il gomito fra le due non si spezzi: la via sotto via dei
     Polacchi, lungo il lato est della Crypta di Balbo (Montalbano 2019, via XVIII), e quella sotto via dei Falegnami e via dei Funari, fra la Crypta e il portico d'Ottavia, fino
     alla via 23 (basolato visto nel 1894 fra x -66 e -73, Notizie degli Scavi; il resto è il tracciato della via di oggi; fra x -58 e -67 passa 5-7 m più a nord, per girare
     attorno all'angolo del portico di Filippo, allungato a 97 m: fascicolo 16.2). Larghe 5 m.
     51: la via XVII di Montalbano, dalla 50 alla via di Bellona, larga 4 m; gli ultimi 20 m a est sono raccordo nostro */
  {nome:'via di Bellona, ai piedi del Campidoglio', stretta:true, testa:[[-42.55,-1.6],[-42.55,-5.2],[-41.4,-7.4],[-38.5,-9.25],[-37.15,-11],[-38.31,-15.03],[-38.6,-16.51]], p:[[-40.1,-21.3],[-41.2,-25.3]], vie:[], coda:[[-41.59,-26.89]]},
  {nome:'via sotto Botteghe Oscure, dalla via Tecta alla via Lata', stretta:true, testa:[[-106,-22],[-93.8,-22],[-91.2,-22.6],[-86.5,-23.92],[-74.2,-23.92],[-71.5,-24.35],[-66.3,-25.2],[-64.9,-25.5]], p:[[-58.5,-25.7],[-50.2,-25.95]], vie:[], coda:[[-46.51,-25.86],[-41.21,-26.98],[-25.32,-31.8],[-23.9,-33.9],[-21.1,-34.8]]},
  {nome:'vie dei Polacchi e dei Falegnami, attorno alla Crypta di Balbo', larga:.25, testa:[[-48.3,-25.9],[-47.4,-24.7],[-46.9,-22.3],[-47,-20.2],[-47.7,-16.7]], p:[[-49.1,-14.6],[-55.4,-14.6]], vie:[], coda:[[-58.5,-14.75],[-60.6,-15.05],[-65,-15.1],[-67.2,-15.8],[-70,-16.6],[-73.9,-16.75],[-76.3,-15.1],[-78.3,-13.95],[-80.2,-12.71]]},
  {nome:'via fra la Crypta di Balbo e la via di Bellona', larga:.2, testa:[[-46.95,-22.5]], p:[[-42.5,-23.4],[-40.7,-23.5]], vie:[]},
  /* 25 dicembre 2026: ponte di Teodosio (js/ponti.js), le due testate e le due strade, in fondo all'elenco perché i numeri delle altre non cambino; schema, a 6 e 26 m dalle vie 10 e 2 */
  {nome:'ponte di Teodosio, riva destra', p:[[-79.55,76.96],[-79.9,76.75]], vie:[], stretta:true, aggancio:[null,10]},
];
const osmStrade=JSON.parse(fs.readFileSync(qui('./grezzi/osm-strade.json'),'utf8')).elements.concat(JSON.parse(fs.readFileSync(qui('./grezzi/osm-vie.json'),'utf8')).elements.filter(w=>w.tags&&w.tags.name&&w.geometry)).concat(JSON.parse(fs.readFileSync(qui('./grezzi/osm-q23.json'),'utf8')).elements);   // query in grezzi/q2.txt, q3.txt e q23.txt (via Cassia e piazzale di Ponte Milvio, 29 novembre 2026)
/* ascissa lungo lo scheletro, scarto laterale con segno */
function proietta(p,sk){
  let m=1e9, s=0, sc=0, lungo=0, fuori=false;
  for(let i=0;i<sk.length-1;i++){ const a=sk[i], b=sk[i+1], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(L*L)));
    const d=Math.hypot(a[0]+t*dx-p[0],a[1]+t*dz-p[1]); if(d<m){ m=d; s=lungo+t*L; sc=((p[0]-a[0])*dz-(p[1]-a[1])*dx)/L; fuori=(i===0&&t===0)||(i===sk.length-2&&t===1); } lungo+=L; }
  return {s, d:m, sc, fuori};
}
const dentroMura=p=>{ let d=false; for(let i=0,j=mura.length-1;i<mura.length;j=i++){ if((mura[i][1]>p[1])!==(mura[j][1]>p[1]) && p[0]<(mura[j][0]-mura[i][0])*(p[1]-mura[i][1])/(mura[j][1]-mura[i][1])+mura[i][0]) d=!d; } return d; };
const mediana=v=>{ const o=v.slice().sort((a,b)=>a-b); return o[o.length>>1]; };
const strade=VIE.map(v=>{
  const sk=v.p, ST=!!v.stretta, TOL=v.tol||(ST?3:60), PASSO=ST?1.5:4, nube=[];
  for(const w of osmStrade){ if(!v.vie.includes(w.tags.name)) continue;
    const g=w.geometry.map(q=>[X(q.lon),Z(q.lat)]);
    for(let i=0;i<g.length-1;i++){ const L=Math.hypot(g[i+1][0]-g[i][0],g[i+1][1]-g[i][1]), n=Math.max(1,Math.ceil(L));        // un punto ogni 10 m
      for(let k=0;k<n;k++){ const p=[g[i][0]+(g[i+1][0]-g[i][0])*k/n, g[i][1]+(g[i+1][1]-g[i][1])*k/n], pr=proietta(p,sk); if(pr.d<TOL&&!pr.fuori&&(!v.fino||pr.s<v.fino)) nube.push({p,s:pr.s,sc:pr.sc}); } } }
  /* per tratti di 40 m: si tiene il fascio principale (scarto vicino alla mediana) e se ne fa la media, così le due carreggiate dei viali diventano un asse solo */
  const tratti=new Map(); for(const q of nube){ const k=Math.floor(q.s/PASSO); if(!tratti.has(k)) tratti.set(k,[]); tratti.get(k).push(q); }
  let punti=[];
  for(const [k,l] of tratti){ if(l.length<(ST?1:3)) continue; const m=mediana(l.map(q=>q.sc)), buoni=l.filter(q=>Math.abs(q.sc-m)<(ST?1.2:2.5));
    punti.push({sc:m, s:buoni.reduce((a,q)=>a+q.s,0)/buoni.length, p:[buoni.reduce((a,q)=>a+q.p[0],0)/buoni.length, buoni.reduce((a,q)=>a+q.p[1],0)/buoni.length], vero:true}); }
  (v.fissi||[]).forEach(f=>{ const pr=proietta(f,sk); punti=punti.filter(q=>Math.abs(q.s-pr.s)>f[2]); punti.push({s:pr.s,p:[f[0],f[1]],sc:0,fisso:true}); });
  /* i vertici dello scheletro restano dove la via moderna manca per più di 150 m */
  let lungo=0; const totale=sk.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-sk[i][0],p[1]-sk[i][1]),0);
  const veri=punti.filter(q=>q.vero), fermi=punti.slice();
  sk.forEach((p,i)=>{ if(i) lungo+=Math.hypot(p[0]-sk[i-1][0],p[1]-sk[i-1][1]); const R1=ST?1.5:4, R2=ST?5:15; if(fermi.some(q=>Math.abs(q.s-lungo)<R1) || (fermi.some(q=>q.s>=lungo&&q.s-lungo<R2) && fermi.some(q=>q.s<=lungo&&lungo-q.s<R2))) return;
    /* fuori le mura lo scheletro è solo indicativo: lo si sposta di lato quanto la via vera più vicina, così i due tracciati si raccordano senza gomiti */
    if(i&&veri.length&&!v.fermo&&!dentroMura(p)){ const a=sk[Math.max(0,i-1)], b=sk[Math.min(sk.length-1,i+(i?0:1))], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), vicino=veri.reduce((m,q)=>Math.abs(q.s-lungo)<Math.abs(m.s-lungo)?q:m);
      p=[p[0]+dz/L*vicino.sc, p[1]-dx/L*vicino.sc]; }
    punti.push({s:lungo,p}); });
  punti.sort((a,b)=>a.s-b.s);
  const coperta=punti.filter(q=>q.vero).length*PASSO/totale;
  /* lisciatura leggera (solo dove la via vera è continua: i punti a mano e le porte non si toccano) e semplificazione */
  let linea=punti.map((q,i)=>(i&&i<punti.length-1&&q.vero&&punti[i-1].vero&&punti[i+1].vero)?[(punti[i-1].p[0]+2*q.p[0]+punti[i+1].p[0])/4,(punti[i-1].p[1]+2*q.p[1]+punti[i+1].p[1])/4]:q.p);
  linea=semplifica(linea,v.tieni?.001:ST?.25:.6).map(p=>[r1(p[0]),r1(p[1])]);
  if(v.inizio){ const pr=proietta(v.inizio,linea); let acc=0, k=0; for(;k<linea.length-1;k++){ const l=Math.hypot(linea[k+1][0]-linea[k][0],linea[k+1][1]-linea[k][1]); if(acc+l>pr.s) break; acc+=l; } linea=[v.inizio].concat(v.piega||[],linea.slice(k+1)); }      // inizio: la via comincia lì (l'Argileto all'arco a est del tempio di Minerva); il resto della linea resta quello di prima
  if(v.fine){ const pr=proietta(v.fine,linea); let acc=0, k=0; for(;k<linea.length-1;k++){ const l=Math.hypot(linea[k+1][0]-linea[k][0],linea[k+1][1]-linea[k][1]); if(acc+l>=pr.s-1e-6) break; acc+=l; } linea=linea.slice(0,k+1).concat([v.fine]); }      // fine: la via finisce lì (4 dicembre 2026, la via Celimontana sulla strada 13); il tracciato prima resta quello di prima
  if(v.sost){ const k=linea.findIndex(q=>Math.hypot(q[0]-v.sost.via[0],q[1]-v.sost.via[1])<.5); if(k<0) throw new Error('sost: punto non trovato'); linea.splice(k,1,...v.sost.con); }      // porta Maggiore (30 dicembre 2026): la Prenestina passa dal fornice nord dell'arco vero di Claudio; fuori piega di 30 gradi a nord (Richmond fig. 40)
  if(v.testa) linea=v.testa.concat(linea);      // testa: punti aggiunti in cima (3 dicembre 2026: la Labicana e la via verso il Laterano cominciano sul lastricato attorno al Colosseo)
  if(v.coda) linea=linea.concat(v.coda);      // coda: punti aggiunti in fondo (28 novembre 2026: la via Settimiana fino alla testata del ponte Neroniano)
  console.log('strada',v.nome.padEnd(42),'punti',String(linea.length).padStart(3),'da OSM',Math.round(Math.min(1,coperta)*100)+'%', process.argv.includes('-v')?linea.map(p=>p.map(Math.round).join(',')).join(' '):'');
  return {linea, v};
});
/* innesti: la Latina si stacca dall'Appia */
strade.forEach(o=>{ if(o.v.innesto==null) return; const su=strade[o.v.innesto].linea, a=o.linea[0]; let m=1e9, k=0; su.forEach((p,i)=>{ const d=Math.hypot(p[0]-a[0],p[1]-a[1]); if(d<m){ m=d; k=i; } }); o.linea[0]=su[k]; });
/* agganci (28 novembre 2026, controllo a tappeto dei capi di strada): aggancio:[a,b] fa arrivare il capo iniziale sulla strada a e quello finale sulla strada b (null: nessuno),
   con un tratto diritto fino al punto più vicino di quella strada. Serve dove un capo restava staccato di 4-70 m da una via vicina e la strada finiva nel nulla.
   Il punto d'arrivo si calcola sulle linee prima di qualunque aggancio, così l'ordine dell'elenco non conta */
const primaDegliAgganci=strade.map(o=>o.linea.slice());
function piede(p,l){ let m=1e9, best=null; for(let i=0;i<l.length-1;i++){ const a=l[i], b=l[i+1], dx=b[0]-a[0], dz=b[1]-a[1], L2=dx*dx+dz*dz||1, t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/L2)), q=[a[0]+t*dx,a[1]+t*dz], d=Math.hypot(q[0]-p[0],q[1]-p[1]); if(d<m){ m=d; best=q; } } return {q:best.map(r1), d:m}; }
for(const o of strade){ if(!o.v.aggancio) continue; const [a,b]=o.v.aggancio;
  if(a!=null){ const f=piede(o.linea[0],primaDegliAgganci[a]); if(f.d>.05) o.linea.unshift(f.q); console.log('  aggancio',o.v.nome,'inizio sulla strada',a,(f.d*10).toFixed(0)+' m'); }
  if(b!=null){ const f=piede(o.linea[o.linea.length-1],primaDegliAgganci[b]); if(f.d>.05) o.linea.push(f.q); console.log('  aggancio',o.v.nome,'fine sulla strada',b,(f.d*10).toFixed(0)+' m'); } }

/* ---------- quote: griglia lisciata, zero a 14 m s.l.m. (riva del Tevere) ---------- */
const g=JSON.parse(fs.readFileSync(qui('./grezzi/quote.json'),'utf8'));
let q=g.q.slice();
/* SRTM misura anche i tetti: nei quartieri fitti il suolo risulta 10-15 m troppo alto. Un filtro di minimo 3x3 (circa 360 m) riporta la quota verso il piano stradale. */
{ const n=q.slice(); for(let r=0;r<g.righe;r++) for(let c=0;c<g.colonne;c++){ let m=1e9;
    for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){ const rr=r+dr, cc=c+dc; if(rr<0||cc<0||rr>=g.righe||cc>=g.colonne) continue; m=Math.min(m,q[rr*g.colonne+cc]); }
    n[r*g.colonne+c]=m; } q=n; }
for(let giro=0;giro<2;giro++){ const n=q.slice();
  for(let r=0;r<g.righe;r++) for(let c=0;c<g.colonne;c++){ let s=0,k=0;
    for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){ const rr=r+dr, cc=c+dc; if(rr<0||cc<0||rr>=g.righe||cc>=g.colonne) continue; const w=(dr||dc)?1:2; s+=q[rr*g.colonne+cc]*w; k+=w; }
    n[r*g.colonne+c]=s/k; }
  q=n; }
const quote={ x0:r1(X(g.lon0)), dx:+(g.dLon*8287).toFixed(4), z0:r1(Z(g.lat0)), dz:+(g.dLat*11113.2).toFixed(4), colonne:g.colonne, righe:g.righe,   // riga 0 = sud (z0), le righe salgono verso nord
  q:q.map(v=>Math.round((v-14)))};                                                                                                                      // metri sopra la riva

const out={fiume:fiume.map(p=>[r1(p[0]),r1(p[1])]), mura:muraFine, muraPassi, muraAncore:ancore.map(v=>Math.round(v*100)/100), porte, strade:strade.map(o=>o.linea), stradeLarghe:strade.map((o,i)=>o.v.larga||(o.v.stretta?.45:i<8?.8:.6)), quote};      // larga (4 dicembre 2026): una via più stretta delle strette, in unità di mezza larghezza
fs.writeFileSync(qui('../../js/roma-topo.js'),'/* Generato da src/roma/genera.mjs: non modificare a mano.\n   Tevere, mura, porte e strade: © OpenStreetMap contributors (ODbL). Quote: SRTM 30 m (NASA), via opentopodata.org. */\nwindow.RM_TOPO='+JSON.stringify(out)+';\n');

/* pianta di controllo */
let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-640 -620 1280 1240" style="background:#f4ecdc">';
s+=`<polygon points="${mura.map(p=>p.join(',')).join(' ')}" fill="rgba(192,57,43,.12)" stroke="#c0392b" stroke-width="2"/>`;
s+=`<polyline points="${out.fiume.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#5f8a8c" stroke-width="10" stroke-opacity=".7"/>`;
mura.forEach((p,i)=>{ if(i%5===0) s+=`<text x="${p[0]}" y="${p[1]}" font-size="7">${i}</text>`; });
strade.forEach(o=>{ s+=`<polyline points="${o.v.p.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#999" stroke-width="1" stroke-dasharray="4 3"/><polyline points="${o.linea.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#333" stroke-width="1.6"/>`; });
for(const n in porte) s+=`<circle cx="${porte[n][0]}" cy="${porte[n][1]}" r="2.5"/>`;
s+='<circle cx="0" cy="0" r="4" fill="red"/></svg>';
fs.writeFileSync(qui('./pianta.svg'),s);
console.log('fiume',out.fiume.length,'mura',mura.length,'porte',Object.keys(porte).length,'quota max',Math.max(...quote.q));
