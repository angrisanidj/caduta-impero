# Fascicolo delle terme e delle vie che ci arrivano (ricerca per il giro «Terme, una per una, e le vie che ci arrivano»)

Scritto il 7 dicembre 2026 da un subagente di sola ricerca (consegna `src/prove/consegne/consegna-ricerca-terme-e-vie.md`). Chi costruisce (consegna `src/prove/consegne/consegna-terme-e-vie.md`) lavora su questo file e non cerca altro. Stato di partenza del repository: commit `cfec73a`, albero pulito.

**Che cosa copre.** Le sette terme del modello (Tito, Traiano, Caracalla, Diocleziano, Nerone e Alessandro, Agrippa, Costantino) e, in breve, quelle che il modello non ha (Sura, Deciane, Commodiane, Severiane, Elena, Massenzio sul Palatino, Sette Sale e cisterne). Per ognuna: fonti scritte lette, immagini guardate, la pianta con scala riportata sulla scena, la tabella «per chi costruisce», le vie e gli ingressi, la rovina fra il 235 e l'852, i buchi. In coda: indirizzi da aprire nel pannello del browser, che cosa può dare solo l'utente, l'elenco delle immagini guardate, le dieci cose più utili.

**Come si legge.**
- Coordinate: quelle del modello (1 unità = 10 m; origine 41.8925 N, 12.4853 E; x verso est, z verso sud). «(x; z)» è sempre in unità del modello. `ry` in radianti come in `js/monumenti.js` (rotazione di three.js: un punto locale (lx; lz) va in x = cx + lx·cos ry + lz·sin ry, z = cz − lx·sin ry + lz·cos ry).
- Certezza di ogni riga: **L** = letto in una fonte (frase citata); **P** = misurato su una pianta con scala riportata sulla scena (si dice quale e con che incertezza); **F** = stimato da una fotografia o da un disegno senza scala; **S** = schema nostro (nessuna fonte).
- «OSM» = contorni di OpenStreetMap (interfaccia 0.6, scaricati il 7 dicembre 2026; file grezzi nello scratchpad `ricterme\dl\osm\z1.json` (Oppio e Colosseo), `z2.json` (Caracalla), `z3.json` (Diocleziano), `z4.json` (Quirinale), `z5.json` (Pantheon, Nerone, Agrippa), `z6.json` (San Clemente, Santi Quattro); elenchi in `ricterme\dati\osm-z*.txt`).
- Le immagini citate stanno nello scratchpad della ricerca, `C:\Users\angri\AppData\Local\Temp\claude\s\505489822650\scratchpad\ricterme\img\` (riportate e ritagli) e `...\ricterme\dl\` (scaricate intere). Nessuna immagine è entrata nel repository.
- Script (copiati da `ricpal\script\`): `ricterme\script\georef.py` (similitudine ai minimi quadrati sui punti di controllo; con scala e rotazione fisse calcola solo la traslazione), `p2m.py` (pixel → scena), `crop.py` (ritagli con le tacche dei pixel), `osm.py`, `obb.py`, `vicino.py`. Punti di controllo in `ricterme\dati\p*.json`; trasformazioni in `ricterme\img\*.tr.json`.

## Le piante con scala riportate sulla scena

Lanciani, *Forma Urbis Romae* (1893-1901), scala 1:1000, nord in alto (Commons, pubblico dominio, file «Rodolfo Lanciani - Forma Urbis Romae - Tavola NN.jpg»; scaricate dall'API di Commons nella misura più grande data, 3840 px di lato, cioè 3,95 px per metro; cartelle `ricterme\dl\fur\tNN\`). Il fascicolo del Palatino aveva misurato sulla tavola 29 intera 11,682 px/m e una rotazione di 0,08°: sulle tavole ridotte a 3840 px sono 3,947 px/m. Per ogni tavola qui sotto: punti di controllo sui contorni OSM, prima con scala e rotazione fisse, poi liberi; si tiene il riporto col resto minore e lo si dice.

| Tavola | Che cosa copre | Punti di controllo (pixel sulla tavola a 3840 px → scena) | Resto / incertezza |
|---|---|---|---|
| **30** (`dl\fur\t30\t30.jpg`) | terme di Tito (metà est e la scalinata), lato sud di Traiano con l'esedra-teatro sopra la domus Aurea, Ludus Magnus, Labicana | (1020, 820) → (83,06; 14,40) fondo dell'arco dell'esedra-teatro di Traiano, contorno OSM 201933488 (rovine sopra la domus Aurea); (1792, 2133) → (104,26; 47,27) punta dell'abside dei Santi Quattro (OSM 202880841); (1600, 1632) → (98,23; 35,57) punta dell'abside di San Clemente (OSM relazione 326080) | similitudine libera: 3,888 px/m (1,5% meno della scala nominale), rotazione 2,0°, resti 2,4 / 4,8 / 7,1 m, medio **4,8 m** (`img\g30c.png.tr.json`). Con scala e rotazione fisse (3,947; 0,08°) i resti salgono a 6,9 / 10,2 / 5,8 m: si usa il riporto libero, **incertezza circa 5-7 m**. Controllo: il muro spesso «Scavi 1812» di Lanciani (lato ovest della sostruzione sotto Traiano) cade a x 76,0-76,5, dove OSM 201933488 ha il lato ovest delle rovine (x 76,0-77,3) |

(Le altre tavole sono nelle sezioni delle singole terme.)

---

## 1. Terme di Tito (`tito`)

### Fonti scritte lette
- **Platner e Ashby 1929**, «Thermae Titi», pp. 533-534 (LacusCurtius, `https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/_Texts/PLATOP*/Thermae_Titi.html`, letta per intera; copia `ricterme\fonti\Thermae_Titi.txt`):
  - «built by Titus in great haste at the time of the dedication of the Colosseum» (Svetonio, Tito 7: «amphitheatro dedicato thermisque iuxta celeriter extructis»);
  - «within the precinct of Nero's Domus Aurea … but no actual buildings of the domus seem to have been removed to make room for them»;
  - «In 238 A.D. some restoration was evidently contemplated (Hist. Aug. Max. et Balb. 1)»;
  - «In the same century [XVI] Palladio made a plan of the ruins then existing … These ruins were afterwards almost entirely destroyed, although some meagre remains have recently been found (BC 1895, 113-115)»;
  - «situated just west of the later thermae Traianae on the edge of the slope overhanging the Colosseum, with the same orientation as the domus Aurea, and occupied a nearly rectangular area, about 105 by 120 metres»;
  - «The façade and principal entrance were on the north side. On the south side a wide flight of steps led down to the paved area around the Colosseum, 18 metres below, where there are traces of a porticus which may have belonged to the approach to the thermae or have surrounded a large part of the Colosseum area»;
  - «the main hall … in the centre of the north side flanked by colonnaded courts, and a caldarium projecting out from the south side»;
  - nota 2: «Terme dei Romani, Vicenza, 1797 pls. V, VI; and cf. our text fig. 7» (la fig. 7 è la fig. 138 di Lanciani, *Ruins and Excavations*).
  - NON dice: che cosa c'era fra la facciata nord e le terme di Traiano, quale via arrivava all'ingresso nord, le altezze.
- **Platner e Ashby**, «Domus Aurea» (pagina `Domus_Aurea.html`, letta; copia `fonti\Domus_Aurea.txt`): la domus si estendeva sotto le due terme; per l'orientamento della domus: «The axis of the domus runs north and south» (frase della voce «Thermae Traiani»).
- **Bertotti Scamozzi, *Le terme dei Romani disegnate da Andrea Palladio*, Vicenza 1785** (archive.org `gri_33125011161524`, testo OCR `ricterme\dl\pal\testo.txt`, letto), capitolo «Terme di Vespasiano», tavole V e VI (le «Vespasiane» di Palladio sono quelle che Lanciani, nella Forma Urbis, assegna a Tito: sulla tavola 30 la scritta «Palladio V. 6» sta accanto a «THERM· TITI»):
  - «Coteste Terme erano fabbricate sopra le falde di un monte; e perciò forse sono di una Pianta piramidale adattata … alla particolare situazione»;
  - «i Peristili non sono ornati con Colonne, ma circondati da Archi, la proporzione dei quali è due larghezze e ½» (cioè arcate su pilastri, non colonnati, attorno alle due palestre);
  - «Alcune finestre, che vedonsi negli Alzati, mi fan credere che questa Fabbrica avesse un secondo Piano»;
  - legenda della tavola V: A A Peristili; B Sisto; C C Stanze per uso de' Lottatori; E Apoditerio; F F Scale; G G Appartamenti ove faceano i Bagni; H H Esedre; I I Scale per un luogo scoperto sopra il Peristilio; K Luogo dove faceano scaldar l'acqua; **L Scala principale che conduceva ai Bagni**; M M Bagni pei Lottatori; nota (d): «i numeri 19. e 22. dinotanti le grandezze del Cortile, significano pertiche, che sono ognuna piedi 6. Vicentini» (piede vicentino ≈ 0,357 m: 19 pertiche ≈ 40,7 m, 22 pertiche ≈ 47 m, 29 pertiche ≈ 62 m).
  - ATTENZIONE: lo stesso Bertotti Scamozzi crede che le «Vespasiane» stessero «vicine a S. Martino in monte» e chiama «Terme di Tito» la pianta delle tavole VII-VIII, che invece è Traiano (cita il teatro e il Laocoonte presso San Pietro in Vincoli). Nei nomi di Palladio e del Settecento Tito e Traiano sono scambiati: vale l'attribuzione di Lanciani e di Platner (De Romanis e Piale, anni Venti dell'Ottocento).
- **Lanciani, *The Ruins and Excavations of Ancient Rome*, 1897** (archive.org `cu31924028273997`, testo in `gpal3\dl\lanruins\testo.txt` dello scratchpad), fig. 138, p. 360, «Plan of the Golden House and of the Baths of Titus and Trajan built above it» (guardata, sotto).

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale per il 235-852 |
|---|---|---|---|
| **Lanciani, FUR tav. 30**, ritaglio a colori (`img\c30tito-col.jpg`) e riportata sulla scena (`img\fur30-tito-riportata.png`, griglia verde ogni 2 unità, contorni OSM in rosso) | la pianta di Palladio («Palladio V. 6») ridisegnata nella sua posizione: due palestre a portico (A) a nord, con il tratteggio dei pavimenti, al centro le sale e il «sisto», a sud un grande spiazzo scoperto chiuso da un muro sottile, nel mezzo la scalinata (L) che scende in due rampe fra portici (tratteggio a croce) fino al piano del Colosseo; resti «Scavi 1884», «Scavi Spadoni V 1724», «Scavi 23 I 1883»; quote moderne (47,00) sul colle e (26,10) al piede | Cinquecento (Palladio) e scavi dell'Ottocento | la pianta di Palladio è la sola pianta d'insieme: vale come forma e misura; il lato ovest è tagliato dal bordo della tavola a x 62 (il resto sta sulla tavola 29, già nel progetto: per simmetria non serve) |
| **Bertotti Scamozzi 1785, tav. V** (archive.org, fogli 55 e 56, `img\palladio-bs1785-tavV-a.jpg`, `-b.jpg`) | la stessa pianta, girata di 90° (il nord è a sinistra): il corpo coi due peristili A, il sisto B (72½ piedi), le stanze G, le esedre H, il fornello K staccato dietro il corpo con un muro obliquo; a destra (sud) il cortile scoperto diviso in due dalla scala L (larga 33¾ piedi, cioè 12 m), lati «Per. 29» e «Per. 19» per parte; in fondo un portico a pilastri trasversale alla scala | Cinquecento, rilievo e completamento | NON c'è un caldarium tondo che sporge a sud: la parte sud è uno spiazzo con la scala. Le cifre di Palladio non sempre tornano con la sua scala (Bertotti Scamozzi lo dice per tutte le tavole) |
| **Lanciani, *Ruins and Excavations*, fig. 138** (archive.org, foglio 408, `img\lanciani-rae-fig138.jpg`) | Tito e Traiano sulla domus Aurea, senza scala: la pianta di Tito (corpo coi due cortili, scala che scende al centro verso sud con due portici a croce in fondo); il foglio è girato di circa 30° (Traiano in verticale), e Tito vi appare girato di circa 15-20° rispetto a Traiano | 1897 | conferma la scalinata centrale; l'angolo di Tito qui NON coincide con la tavola 30 (dove Tito è sul meridiano): vale la tavola 30, che ha scala e posto, e la frase di Platner («same orientation as the domus Aurea», asse nord-sud) |
| La cattura dell'utente `src/prove/utente-7dic/3-terme-di-tito-casa-dentro.jpg` | nel modello: una casa col tetto rosso dentro l'angolo nord-ovest del corpo, sopra la palestra ovest; il caldarium tondo a fessure che sporge a sud; a nord-est il muro chiaro della piattaforma di Traiano | 2026 | vedi «La casa» qui sotto |

Fotografie dei resti di oggi: non ce ne sono di significative (Platner: «almost entirely destroyed», «meagre remains»). OSM non ha contorni delle terme di Tito: i nomi «Thermae Traianae» di OSM 201942840 (x 70-73, z -3,5…2,7) cadono sull'esedra d'angolo sud-ovest di Traiano disegnata da Lanciani a nord di Tito, non su Tito.

### Per chi costruisce
Misure lette sulla tavola 30 riportata (incertezza 5-7 m). L'asse di simmetria della pianta (fra i due cortili) è x ≈ 68,3.

| Voce | Modello oggi (`tito`, riga 2814 di `js/monumenti.js`) | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| asse | ry 0 (sul meridiano) | tav. 30: sul meridiano; Platner: come la domus Aurea, il cui asse «runs north and south» | giusto | P, L |
| centro del corpo | (68,0; 8,5) (corpo da z 3,25 a 13,75, più il caldarium fino a 15,25) | asse x 68,3; corpo da z ≈ 5,0 (facciata nord) a z ≈ 10,5 (fine delle sale), spiazzo scoperto da z ≈ 10,5 a z ≈ 15,6 (muro sud), scala da z ≈ 13,8 a z ≈ 18,7 | il corpo del modello sta circa 17 m troppo a nord e fa coperto anche ciò che era spiazzo | P |
| lati | 105 x 105 m più il caldarium (120 in tutto) | da x ≈ 62,5 a x ≈ 74,1 (116 m) per z da 5,0 a 15,6 (106 m); Platner «about 105 by 120 metres» | giusto in misura | P, L |
| palestre (peristili A) | cortili a portico di colonne | due cortili a nord, x 63,2-67,0 e 69,5-73,4, z 5,6-7,7 (circa 38 x 21 m), «circondati da Archi … due larghezze e ½», pilastri larghi «quasi ½ del lume» (Bertotti Scamozzi): arcate su pilastri, non colonne | forma da cambiare | P, L |
| sala principale | sala centrale a botte con natatio | sala centrale fra i due cortili (Platner: «the main hall (the earliest example) in the centre of the north side flanked by colonnaded courts»); il sisto B di 72½ piedi (≈ 26 m) | posto giusto | L, P |
| caldarium | tondo, sporge 15 m a sud | Platner: «a caldarium projecting out from the south side»; Palladio e la tav. 30 non lo disegnano: al suo posto lo spiazzo e la scala. Sulla tav. 30 resti curvi («Scavi 1884») a x 67,5-68,7, z 9-12, nel mezzo del lato sud del corpo | la frase e la pianta non concordano: scegliere e dirlo; la scelta più vicina a entrambe è un caldarium piccolo che sporge sul lato sud del corpo dentro lo spiazzo, senza toccare la scala. Krencker 1929 (Abb. 396a, p. 266, schizzo d'interpretazione sopra la pianta di Palladio) mette il caldarium «C» sull'asse, sul lato sud: sta con Platner (vedi sezione 9) | L contro P |
| spiazzo sud | non c'è (il corpo arriva al ciglio) | spiazzo scoperto largo quanto il corpo, profondo circa 50 m, chiuso da un muro sul ciglio, diviso dalla scala (Palladio: «Cortile», 19 e 22 pertiche) | da fare, lastricato | P, L |
| scala verso il Colosseo | due scale di 22 m ai lati del caldarium; quella ovest scende circa 4 m (riserve 604, 621) | UNA scala al centro, larga 33¾ piedi (≈ 12 m), in due rampe con un ripiano fra portici a pilastri (tratteggio a croce di Lanciani), dal muro sud dello spiazzo (z ≈ 13,8) al piano del Colosseo (z ≈ 18,7); dislivello 18 m (Platner); quote di Lanciani 47,00 sopra e 26,10 sotto (21 m) | da rifare al centro | P, L |
| portico in fondo alla scala | non c'è | «traces of a porticus which may have belonged to the approach to the thermae or have surrounded a large part of the Colosseum area» (Platner); Lanciani tav. 30: portici a pilastri (tratteggio a croce) ai due lati del piede della scala, da x ≈ 66 a 72, z 16-19 | da fare, piccolo | L, P |
| fornello K | non c'è | Palladio: corpo staccato dietro le sale (verso nord nella tav. 30), con un muro obliquo che segue il pendio | si può omettere (non si vede) | P |
| altezze | sala 28 m, base 16 m | nessuna fonte letta; Bertotti Scamozzi: un secondo piano dalle finestre degli alzati (tav. VI, non riportata) | S | S |
| materiali | intonaco bianco | nessuna fonte letta | S | S |

### La casa «incastonata» (domanda dell'utente)
Nel modello la zona senza case è `zone:[[0,-.2,[4,3.3],1.6],[0,4.35,.9,.8]]`: un rettangolo di 80 x 66 m centrato a (68,0; 9,8), cioè da x 64,0 a 72,0 e da z 6,5 a 13,1, mentre il corpo disegnato va da x 62,75 a 73,25 e da z 3,25 a 13,75. Restano libere per le case una fascia di 12 m a ovest e a est e una di 32 m a nord, DENTRO il corpo: la casa della cattura sta nella fascia nord-ovest, sopra la palestra ovest. Le fonti dicono che lì non c'era nulla di abitato:
- a nord della facciata (z < 5) la tavola 30 disegna, a 10-20 m, i muri e l'esedra d'angolo sud-ovest delle terme di Traiano («Parietinae a 1734 destructae», x 68-76, z -1…3,5) e il lato sud-ovest del loro recinto a puntini (il colonnato), che corre da (69; 3) a (79; 6,5) a 30°;
- a est, a x 76-76,5, c'è il muro di sostegno («Scavi 1812») su cui poggia l'esedra-teatro di Traiano: fra Tito e Traiano non resta spazio per case;
- a sud lo spiazzo e la scala fino al piano del Colosseo.
Quindi per chi costruisce: zona `libere` e `zone` sull'ingombro vero, da x 62,3 a 74,3 e da z 4,5 a 19 (con la scala), e a nord fino al recinto di Traiano (z ≈ 3). Il corpo va spostato di circa 1,7 unità a sud (centro z da 8,5 a circa 7,8 per il solo corpo coperto, che finisce a z ≈ 10,5; lo spiazzo fino a 15,6).

### Vie e ingressi
- Ingresso principale a nord (Platner: «The façade and principal entrance were on the north side»). Nessuna fonte letta nomina una via davanti alla facciata nord; la tavola 30 non disegna lastricato antico fra Tito e Traiano. Davanti c'è la fascia di 10-20 m fra la facciata e il recinto di Traiano. Chi costruisce può fare solo un piazzale o un tratto d'accesso dichiarato schema, legato alla via più vicina: nel modello la Labicana (strada 5) parte dall'anello del Colosseo a (67,3; 23,6), il vico Patrizio comincia a (62,6; -25,25); la via più vicina al centro delle terme passa a 131 m (strada 5).
- Ingresso sud: la scala (Platner, Lanciani, Palladio) dal piano lastricato attorno al Colosseo. Lì il modello ha l'anello lastricato di 17,5 m coi cippi: la scala deve arrivare su quell'anello o sul lastricato della piazza verso la Labicana. Sulla tav. 30 il piede della scala sta a circa (69; 18,7) e il muro di sostegno della via (moderna) di Lanciani corre lungo z ≈ 20-21: fra il piede della scala e la Labicana del modello (che a x 69 corre a z ≈ 22-23) restano 35-40 m, coperti dai due portici.
- Dislivello: 18 m (Platner); nel modello oggi circa 4-5 m (riserve 604, 621). Senza il lavoro sul rilievo la scala resta corta: per chi costruisce la scelta onesta è la scala al centro, in due rampe, fino a dove arriva il terreno, e la riga in scheda.

### Rovina, 235-852
- 238: restauro forse solo progettato (Storia Augusta, Massimo e Balbino 1, «evidently contemplated»): non è un fatto sicuro.
- Nessuna fonte letta dà l'uso dopo il IV secolo né la fine. Gli acquedotti tagliati nel 537 valgono per tutte le terme (Procopio, Guerra gotica I 19, già nel progetto). Nel Cinquecento Palladio vide ancora abbastanza per farne la pianta, quindi nell'852 il corpo era in gran parte in piedi (i muri, non necessariamente le volte). Oggi quasi nulla.
- Per chi costruisce: «abbandonato, ma in piedi» dal 537 (scelta, come per Traiano); niente crolli senza fonte.

### Buchi
- Le altezze, i tetti, la forma della facciata nord: cercato in Platner, Bertotti Scamozzi (testo), Lanciani *Ruins* (testo della p. 365-367 non riletto per intero: vedi sotto). La tav. VI di Bertotti Scamozzi (alzati e spaccati, foglio 60 di `gri_33125011161524`) è stata vista solo in miniatura (`img\pal-indice.jpg`): mostra tre sezioni con le volte e un secondo piano; da riguardare a 1500 px se chi costruisce vuole le proporzioni.
- Gli scavi del 1895 (BC 1895, pp. 110-121: «Le terme di Tito», con il portico al piede della scala): non trovati in rete in questo giro (cercato su archive.org «Bullettino della Commissione archeologica comunale 1895»: vedi coda (b)).

---

## 2. Terme di Traiano (`traiano`)

### Fonti scritte lette
- **Platner e Ashby**, «Thermae Traiani», pp. 534-536 (LacusCurtius, pagina `Thermae_Trajani.html` (con la «j»: `Thermae_Traiani.html` e `Thermae_Traianae.html` non esistono), letta per intera; copia `fonti\Thermae_Trajani.txt`):
  - «built for Trajan by the Greek architect Apollodorus»; «immediately north-east of the thermae Titi»; nella cronaca di Girolamo assegnate a Domiziano, quindi nelle fonti della Chiesa «thermae Domitianae»;
  - «little images (sigillaria) were exposed for sale in the porticus of the thermae in the last days of the Saturnalia»;
  - «in the fourth or fifth century they were adorned with statues by Iulius Felix Campanianus, prefect of the city (CIL VI.1670)»;
  - «The correct name was attached to the gradually diminishing ruins until about the sixteenth century»;
  - «Part of these baths is represented on a fragment of the Marble Plan (109)»;
  - «By the end of the eighteenth century most of these ruins had been destroyed, and the principal remains now visible belong to the exedrae at the north-east and south-west corners of the east palaestra»;
  - «on the Esquiline, just south-east of the present church of S. Pietro in Vincoli … within the precinct of the domus Aurea, a considerable part of which was destroyed or buried beneath them»; piante: «LF pls. 23, 30; LR, fig. 138»;
  - «the central complex of buildings was partly surrounded, on the east, west, and south sides, by a peribolus which contained reading rooms, gymnasia, and exedrae at the four corners. On the north side there was no enclosure, but the façade of the building with the main entrance in the middle»;
  - «The frigidarium, central hall, tepidarium, and caldarium were arranged in the usual order from north to south in the centre of the main structure, with apodyteria or dressing-rooms, open courts or palaestrae surrounded with colonnades in the middle of the east and west sides»;
  - «From the middle of the peribolus on the south side, a very large exedra projected outward which served as a theatre. This exedra was built over part of the domus Aurea»;
  - «the axis of the thermae runs north-east and south-west at an angle of 30 degrees from the meridian. The extreme measurements of the baths are 340 metres in width and 330 in depth, or, excluding the exedral projections, 280 by 210 metres»;
  - nota 2 (Hülsen): il caldarium orientato per avere il sole, «from north-west to south-east», fu una novità seguita dopo.
- **Liber Pontificalis** (Duchesne I, archive.org `duchesne01`, testo `ricterme\dl\duch\d1.txt`, letto):
  - vita di Silvestro (p. 187): «constituit beatus Silvester … titulum suum in regione III iuxta thermas Domitianas qui cognominantur Traianas, titulum Silvestri»; Duchesne nel commento: il posto è San Martino ai Monti, e le terme «continuèrent de fonctionner au IVe siècle» per l'iscrizione CIL VI 1670 («IVLIVS FELIX CAMPANIANVS V C PRAEFECTVS VRBI AD AVGENDAM THERMARVM TRAIANARVM GRATIAM CONLOCAVIT»);
  - vita di Simmaco (498-514): «Intra civitatem Romanam, basilicam sanctorum Silvestri et Martini a fundamento construxit iuxta Traianas» (riga 141276 del testo).
- **Bertotti Scamozzi 1785**, «Terme di Tito», tavole VII-VIII (sono Traiano, vedi sezione 1): «Ella contiene Tempj, Peristili, Essedre, Teatro, Biblioteche, comodissimi Bagni»; «Il numero sorprendente di quasi 400. Colonne»; «Le Colonne dei Peristili dovrebbero essere d'Ordine Jonico, perchè la loro altezza è 9. diametri»; «I due Tempj rotondi sono alti … una larghezza e ½»; legenda: A Piscina, B B Portici, C D Tempj, E E Peristili, H Sisto…; nota (a): «Queste Terme erano appresso la Chiesa di S. Pietro in Vincula».

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| **Lanciani, FUR tav. 23**, riportata (`img\g23tra.png` con i contorni OSM in rosso, `img\g23nord.png` il lato nord) | la metà nord di Traiano: la grande natatio scoperta (grigia), le due sale rotonde, l'esedra d'angolo nord-ovest con le nicchie, l'esedra d'angolo nord-est con le nicchie, la scritta «Η ΞΥΣΤΙΚΗ ΣΥΝΟΔΟΣ / CVRIA ATHLETARVM» nella parte est; a nord la Porticus Liviae, il «CLIVVS SVBVRANVS», San Pietro in Vincoli; a est «LE CAPOCCE e SETTE SALE» | rilievo 1893-1901 con la pianta del Cinquecento | **riportata sulla scena** con tre punti (sotto). Controlli: la cisterna delle Sette Sale di Lanciani cade sul contorno OSM 201950170 entro 2-3 m; l'esedra nord-est cade sul contorno OSM della relazione 13162787 entro 3-5 m |
| **Lanciani, FUR tav. 30** (sopra, `img\g30b.png`) | la metà sud: l'esedra-teatro a gradinate radiali sopra le sale della domus Aurea (lettere A-G), l'esedra d'angolo sud-ovest («Parietinae a 1734 destructae»), il lato sud-ovest del recinto a puntini | come sopra | riportata, 5-7 m |
| **Lanciani, *Ruins*, fig. 138** (`img\lanciani-rae-fig138.jpg`) | la pianta intera ricostruita, girata di 30° (asse in verticale): facciata nord con l'esedra-ingresso al centro e due esedre d'angolo, natatio grande al centro-nord fra due sale rotonde, sala centrale a crociera, due palestre a portico ai lati, caldarium e sale calde in fila a sud, recinto con due esedre grandi sui fianchi (est e ovest), esedre agli angoli sud con la gradinata, teatro a sud; la via delle Sette Sale moderna e la Labicana | 1897, ricostruzione | la forma d'insieme per chi disegna; misure dalla tavola riportata |
| **Bertotti Scamozzi 1785, tav. VII** (archive.org `gri_33125011161524`, foglio 64, `dl\pal\n64.jpg`) | metà della pianta di Palladio (la tavola è piegata: l'altra metà è sul foglio 63, non scaricato): corpo centrale con le sale, la grande esedra a gradinate («teatro»), un'esedra a nicchie | Cinquecento | conferma la pianta di Lanciani; metà mancante da scaricare se serve |

**Riporto della tav. 23.** Scala e rotazione fisse (3,947 px/m, 0,08°), traslazione sui minimi quadrati di tre punti: arco di Gallieno (3010, 1090) → (133,06; -36,40) centroide del contorno OSM 81741050; Santa Prassede (2110, 895) → (111,06; -41,42), centroide OSM 44448525; San Martino ai Monti (1975, 1610) → (107,06; -23,51), centroide OSM 52721562. Resti 3,7 / 4,7 / 2,2 m, medio **3,5 m** (`img\g23f.png.tr.json`). Con scala e rotazione libere 4,013 px/m e -0,72°, resto medio 2,1 m: si tiene il riporto a scala fissa (i punti sono tutti a nord-est della terma e la scala libera li estrapolerebbe male). Incertezza sulla terma: circa 5 m.

**Il risultato più importante.** I quattro angoli del recinto, presi dalle due tavole riportate, sono: esedra d'angolo sud-ovest (70; 0) (tav. 30); esedra d'angolo nord-ovest (83; -15,5) (tav. 23); esedra d'angolo nord-est (104; -3) (tav. 23 e contorno OSM 13162787); esedra d'angolo sud-est (95; 14,5) (contorno OSM 201944797 «Thermae Traianae», rovina). Il lato sud da (70; 0) a (95; 14,5) è lungo 289 m e corre a 30,1° sotto l'est; il lato da sud-est a nord-est è lungo 197 m. Tornano con Platner (280 x 210 m, 30° dal meridiano). Il centro del recinto è a circa **(87,5; -1,3)**. L'esedra-teatro sporge dal mezzo del lato sud, col fondo dell'arco a (83; 14,4) (contorno OSM 201933488, che è la rovina dell'esedra sopra la domus Aurea).

### Per chi costruisce
| Voce | Modello oggi (`traiano`, riga 2799; `termeTraiano()`) | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro | (97,4; 3,7); centro del disegno (98,3; 2,1) | (87,5; -1,3) | **circa 115 m verso est-sud-est**: il modello è centrato sul contorno OSM 13162787, che è solo l'esedra nord-est | P (due tavole riportate, 5 m) |
| asse (`ry`) | -0,524 (30°) | 30° dal meridiano; i lati misurati: 30,1° | giusto | L, P |
| lati del recinto | 28 x 29 unità (280 x 290 m: `zN` -16,35, `zS` 12,6) | 280 x 210 m senza le esedre (Platner); misurati 289 x 197-199 m | il modello è 80 m troppo profondo | L, P |
| angoli | SO (79,0; 7,6), NO (93,5; -17,5), NE (117,7; -3,5), SE (103,2; 21,6) (calcolati dal codice) | SO (70; 0), NO (83; -15,5), NE (104; -3), SE (95; 14,5) | 120, 105, 137, 103 m | P |
| lato nord | facciata col portale | «no enclosure, but the façade of the building with the main entrance in the middle» | giusto | L |
| esedre d'angolo | quattro, con nicchie | quattro (Platner); sulle tavole: a nicchie, quella nord-est grande con il «grigio» del pavimento; quella nord-ovest a semicerchio con le nicchie | giusto | L, P |
| esedre grandi sui fianchi | non ci sono | fig. 138: due grandi esedre a metà dei lati est e ovest del recinto | da aggiungere | F (fig. senza scala) |
| esedra-teatro | semicerchio a sud, raggio circa 46 m | dal mezzo del lato sud, sporge circa 60 m (fondo dell'arco a (83; 14,4)); gradinate su muri radiali sopra le sale della domus Aurea | posto da spostare con tutto | L, P |
| natatio | `nat:[6.4,3]` | natatio scoperta grande, sulla tav. 23 circa 80 x 60 m girata di 30°, fra (89; -10) e (97; -3) | da allargare | P |
| sale rotonde | non ci sono come rotonde | due sale rotonde ai lati della natatio (tav. 23: una a (85; -7)); Bertotti Scamozzi: «due Tempj rotondi» | da aggiungere | P, L |
| palestre | `pal:[3.6,6]` | a metà dei lati est e ovest, cortili a colonne; peristili ionici, colonne alte 9 diametri (Bertotti Scamozzi) | giusto in forma | L |
| caldarium | tondo, sporge a sud | Platner: «usual order from north to south»; fig. 138: il caldarium a sud con le sale calde; Hülsen: verso sud-ovest per il sole | posto giusto; forma da fig. 138 (sala con absidi, non tonda) | L, F |
| quota | piattaforma | sopra il colle Oppio (quote di Lanciani 47,00 a nord-ovest; il piano del Colosseo 26,10); sul lato sud le sostruzioni della domus Aurea | il terrazzo sud c'è; vedi il muro «Scavi 1812» a x 76 | P |
| materiali | intonaco | nessuna fonte letta per l'esterno; Lanciani disegna muri in mattone (resti) | S | S |

### Vie e ingressi
- Ingresso principale a nord, nel mezzo della facciata (Platner), cioè a circa (93,5; -9,3), guardando verso nord-nord-est. Davanti, sulla tav. 23: uno spazio di circa 40 m, poi la Porticus Liviae (da z ≈ -14 a -27, x 85-97) e oltre il «CLIVVS SVBVRANVS» antico (lastricato disegnato, scritta a (88; -26)), che nel modello è la strada 4 (Argileto, clivo Suburano e Tiburtina). Nessuna fonte letta nomina una via fra la facciata e la Porticus Liviae; Lanciani disegna lì solo la via moderna di San Pietro in Vincoli. Per chi costruisce: un piazzale davanti all'ingresso e un tratto largo fino al clivo Suburano passando a ovest o a est della Porticus Liviae (dichiarato schema).
- Il `ACCESSI` di oggi per `traiano` va da (102,07; 25,47) a (102,07; 27,77), cioè sul lato sud del recinto spostato: con la terma al posto giusto quel tratto cadrebbe fuori dal recinto, sulla Labicana. Da rifare.
- A sud il recinto finisce sul ciglio sopra la valle del Colosseo (muro di sostegno «Scavi 1812» a x 76; quote 47 sopra e 26-27 sotto): nessun ingresso da sud nelle fonti lette.
- Via delle Sette Sale: la fig. 138 la disegna (moderna) attraverso il lato ovest; non è una via antica nelle fonti lette.

### Rovina, 235-852
- IV secolo: in funzione (iscrizione di Giulio Felice Campaniano, CIL VI 1670, «ad augendam thermarum Traianarum gratiam»; Duchesne: «continuèrent de fonctionner au IVe siècle»).
- 314-335: titolo di Silvestro «iuxta thermas Domitianas qui cognominantur Traianas» (Liber Pontificalis); 498-514: Simmaco costruisce Santi Silvestro e Martino «iuxta Traianas». La chiesa sta accanto, non dentro.
- 537: acquedotti tagliati (per tutte).
- Platner: «gradually diminishing ruins until about the sixteenth century»; nel Cinquecento c'era abbastanza per la pianta di Palladio. Oggi: l'esedra nord-est (con le nicchie), l'esedra sud-ovest, muri della cisterna (Sette Sale), parti del lato sud sopra la domus Aurea (Parco del colle Oppio).
- Per chi costruisce: «abbandonato, ma in piedi» dal 537 (come oggi nel modello); nessun crollo senza fonte; nell'852 il lato sud e le esedre in piedi.

### Buchi
- Le altezze. Il frammento 109 della pianta marmorea (Stanford: coda (a)). La metà sinistra della tav. VII di Bertotti Scamozzi (foglio 63) e la tav. VIII (alzati, foglio 68, vista solo in miniatura).
- De Fine Licht, *Untersuchungen an den Trajansthermen zu Rom* (1974, 1990): non libero (coda (b)).

---

## 3. Terme di Caracalla (`caracalla`)

### Fonti scritte lette
- **Platner e Ashby 1929**, «Thermae Antoninianae», pp. 520-524 (LacusCurtius, `.../Thermae_Antoninianae.html`, letta per intera; copia `ricterme\fonti\Thermae_Antoninianae.txt`):
  - posto e via: «built by Caracalla on the Via Nova (q.v.), which he constructed parallel to and on the right of the via Appia, a little beyond the porta Capena»; dedicate nel 216 (Girolamo: «Antoninus Romae thermas sui nominis aedificavit»); iniziate fra il 211 e il 212 (bolli con Geta);
  - il recinto: «a large central building … surrounded by a garden, which in turn is enclosed by a rectangular peribolus»;
  - **la quota e gli ingressi**: «The via Nova ran below the level of this garden, which was in large measure artificially raised, only the south and south-east porticoes having been cut out of the hillside. It was therefore approached by flights of steps; between them were small rooms in two stories which served as shops and offices. These ran along the front and the sides, almost as far as the back of the central building»;
  - le esedre: «two huge exedrae, in each of which were three main rooms — an octagonal nymphaeum (?) … a rectangular room open towards the garden, and another room … heated by hypocausts. Behind these rooms was an arcade following the curve of the exedra; and in front of each exedra was a portico which gave on to the garden, and was continued along the south-west side as well»;
  - gli angoli di fondo: «a staircase … followed by a large rectangular hall open towards the garden, which … must be a library»; «On three sides it is surrounded by low steps, leading up to niches»;
  - il fondo: «The centre of the south-west side is occupied by rows of seats, with a curve at each end. Here was obviously a stadium; but the north-east side was left open»; «Behind the seats and at a higher level were the large reservoirs … sixty-four vaulted chambers in two stories and in two rows», alimentate dall'Antoniniana «which crossed the via Appia on the so-called Arch of Drusus»;
  - il corpo centrale: «four entrances: the two central ones led into the covered halls … at each end of the frigidarium», frigidario «probably open to the air»; «The north-east (external) wall was elaborately decorated with small niches surmounted by pediments and enclosed by ranges of columns»; la sala centrale «measures 183 by 79 feet, was covered with an intersecting barrel vault, and was adorned with eight granite columns»; le palestre «open courts surrounded by a colonnade on three sides with a row of three rooms opening towards the fourth side»; il tepidario piccolo «serves as the vestibule to the great circular caldarium in the centre of the south-west side. Its lofty dome … was 35 metres in diameter, and was supported by eight huge pillars, two of which are still standing»; «four rooms on the south-west side on each side of the caldarium»;
  - l'uso tardo: «in the fifth century the baths are named among the marvels of Rome» (Polemio Silvio; Olimpiodoro: 1.600 sedili di marmo); «evidence of restoration under Theodoric in the sixth century (CIL XV.1665.3, 4; 1669.7), but their use must have been rendered impossible when the aqueducts were cut by the Goths in 537»; nei sotterranei «a mill was established at a later date» e il più grande mitreo di Roma; nota 4: bolli «found … in some late tombs in the peribolus (NS 1912, 310)»;
  - la rovina: «The ruins were less affected than those of many other buildings by the devastations of the Middle Ages, though evidence has been found here too of the harm wrought by the earthquake of 847 (a column in the xystus resting on a mass of debris)»; il nome nell'Itinerario di Einsiedeln e nel Medioevo («palatium Antonianum, l'Antoniana»); la distruzione vera con Paolo III (XVI secolo).
  - NON dice: le altezze del recinto e del corpo (salvo la cupola di 35 m di diametro), dove stessero le scale della fronte, quanto fosse alto il giardino sopra la via Nova.
- **Platner e Ashby**, voce «Via Nova» (pagina collettiva `viae.html`, copia `fonti\viae.txt`): «a street constructed by Caracalla, which ran parallel to the Via Appia, along the front of the Thermae Antoninianae … (Hist. Aug. Carac. 9: viam novam munivit, quae est sub eius thermis). It is shown on Forma Urbis, 3, as about 30 metres wide, while the via Appia is hardly one-third of this width».
- **Bertotti Scamozzi 1785, tav. IX** (Palladio, «Terme di Antonino»; archive.org `gri_33125011161524`, foglio 72, metà destra della tavola pieghevole): vedi le immagini.
- **Lanciani, *Ruins and Excavations*** (`cu31924028273997`), pp. 532-543: figg. 206 («Map of the Thermae Antoninianae»), 207, 208 (il foglio di Palladio): nel testo OCR, NON guardate come immagini (buco minore: la tavola 41-42 della Forma Urbis basta per il posto).

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale per il 235-852 |
|---|---|---|---|
| **Lanciani, FUR tav. 42** (`dl\fur\t42\t42.jpg`; ritagli `img\c42a.jpg` … `c42f.jpg`; riportata `img\g42f.png`, `img\g42z.png`) | metà est: la fronte a nord-est con la fila delle botteghe («VIA NOVA SVB THERMIS (CARACALLAE)»), il salto della fila a metà (l'ingresso centrale), il corpo centrale («PALATIVM ANTONINI», «GIVOCO DEL PALLONE» sul frigidario), la palestra est, l'esedra grande sud-est con la sala ottagona; davanti alla fronte due file d'alberi e la scritta «PVLCHERRIMA INTER ROMANAS PLATEAS» e «REGIO VIAE NOVAE»; più in là la via Appia, i Santi Nereo e Achilleo («Titulus Fasciolae»), San Sisto («in piscina»), l'«ARCVS DRVSI» | scavi fino al 1890 | posto di fronte, ingresso, corpo, esedra sud-est |
| **Lanciani, FUR tav. 41** (`dl\fur\t41\t41.jpg`; ritaglio `img\c41car.jpg`; riportata `img\g41z.png`) | metà ovest: l'esedra nord-ovest con la sala ottagona e le «Criptae», le botteghe del fianco nord-ovest, il caldarium tondo, le cisterne («PISCINA (Botte) THERMARVM», in azzurro, 2 file di camere), la «VIA ARDEATINA» dietro il lato sud-ovest, la casa di Cilone presso Santa Balbina | idem | angoli nord e ovest, esedra, caldarium, cisterne |
| **Bertotti Scamozzi 1785, tav. IX** (Palladio; `dl\pal\n72.jpg`, metà destra) | il corpo (palestra H con l'esedra I, sale E, F, G, Q, R, Z, le sale M, N, O, P verso il giardino), il caldarium tondo a sinistra; in alto la fila delle botteghe della fronte con le **scale fra le botteghe** (rampe disegnate, lettera U); a destra l'esedra grande del fianco (N.5 sala rettangolare aperta, N.6 sala ottagona, N.7 sala riscaldata, N.8-9 il porticato curvo dietro); in basso la biblioteca d'angolo (N.3, con l'abside), le file dei sedili dello stadio e le camere delle cisterne (T); misure in piedi vicentini (lato 335) | Cinquecento, rilievo con completamenti | conferma Platner sala per sala; la fila della fronte ha almeno quattro scale; la pianta è simmetrica: l'altra metà (foglio 71) non guardata, non serve |

**Riporto.** Tavola 42 con scala e rotazione fisse (3,947 px/m; 0,08°), tre punti: (815, 1080) → (78,89; 136,65) centro dei Santi Nereo e Achilleo (OSM 106115053); (1155, 910) → (86,24; 131,68) centro di San Sisto Vecchio (OSM relazione 13004277); (720, 1615) → (76,92; 149,53) angolo est del corpo delle terme (rettangolo minimo di OSM relazione 2723446, «thermae», 225 x 116 m). Resti 5,2 / 10,0 / 7,4 m, medio **7,5 m** (libera: 2,8 m ma con 3,8° di rotazione, scartata). La tavola 41 non ha tre punti OSM sicuri suoi: è riportata con la stessa trasformazione spostata di una tavola (le tavole 41 e 42 si toccano senza sovrapporsi: cornice destra della 41 a x 3711, sinistra della 42 a x 242, cime a 150 e 152 px; spostamento 3469 px). Controllo sulla 41: l'esedra nord-ovest, il corpo e la casa di Cilone di Lanciani cadono sui contorni OSM (relazione 2723446, way 202943217, convento di Santa Balbina) entro 10-15 m. **Incertezza circa 8-12 m.**

### Per chi costruisce
| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro del recinto | (59; 150) | dalla tavola 41-42: (61,3; 148,5) | 27 m verso sud-ovest | P |
| asse | ry -0,78 (fronte verso nord-est) | contorni OSM del corpo: lato lungo a 136°, cioè ry ≈ -0,80 | 1° | P |
| angoli del recinto | N (58,6; 126,5), E (82,5; 150,2), O (35,5; 149,8), S (59,5; 173,5) | N (61,3; 124,9), E (83,3; 148,2), O (39,2; 148,8); S ricavato (61,2; 172,1) | 32, 21, 38 m | P (±10 m sugli angoli letti) |
| misure del recinto | 337 x 328 m | Lanciani: circa 320 (fronte) x 325 m (fianco senza esedra); Platner non dà misure del recinto; 337 x 328 viene da it.wikipedia | 10-17 m | P |
| corpo centrale | centro (62,7; 146,2), 220 x 114 m | OSM 2723446: centro (64,8; 145,9), 225 x 116 m | 21 m | P |
| ingresso del recinto | al centro della fronte, (70,5; 138,3) | Lanciani: salto della fila delle botteghe a (71,4; 139,0) | 11 m | P |
| scale della fronte | non ci sono | «flights of steps; between them were small rooms in two stories» (Platner); Palladio ne disegna almeno quattro nella metà destra | — | L, F (numero) |
| giardino rialzato sopra la via Nova | piano del recinto alla quota del suolo | «in large measure artificially raised»; i portici sud e sud-est «cut out of the hillside» | quanto: non detto | L (il fatto), S (la quota) |
| esedre dei fianchi | apice nord-ovest (40,1; 140,3) | Lanciani (41,5; 140,5) | 14 m | P |
| caldarium | centro (58,1; 150,9), diametro 34 m | Lanciani (59,4; 149,9); 35 m di diametro (Platner) | 16 m | P, L |
| cisterne | centro (48,4; 160,7) | Lanciani (49,8; 161,1); «sixty-four vaulted chambers in two stories and in two rows» | 15 m | P, L |
| sala centrale | crociere su 58 x 24 m | «183 by 79 feet» (55,8 x 24,1 m), «intersecting barrel vault», otto colonne di granito | 2 m | L |
| parete esterna nord-est del corpo | liscia | «small niches surmounted by pediments and enclosed by ranges of columns … one above the other» | manca | L |

### Le vie e gli ingressi
- **Via Nova** (con nome: Platner, Aurelio Vittore 21, Storia Augusta, Caracalla 9): corre davanti alla fronte, parallela all'Appia, **larga circa 30 m** (Forma Urbis marmorea, frammento 3, citato da Platner), più bassa del giardino. NEL MODELLO NON C'È: la strada 155 chiamata «via Nova» è la Nova Via del Palatino. Tracciato dalla tavola 42: parallelo alla fronte, asse a circa 15-20 m davanti alle botteghe, cioè sulla linea da circa (58,5; 123,5) a (82; 148,5) e oltre verso sud-est; dove cominciasse e finisse non è detto: a nord-ovest deve staccarsi dall'Appia «a little beyond the porta Capena» (Platner) e a sud-est tornarle accanto presso l'arco di Druso (Lanciani scrive «ARCVS» e «ARCVS DRVSI» al capo sud-est della fila d'alberi, a circa (84; 150)). Certezza: posto e larghezza P/L, i capi S.
- **Via Appia** (con nome): nel modello corre a 90-113 m dalla fronte (strada 1). Sulla tavola 42 passa per (68,6; 119,8) e (88,6; 141,3): il modello coincide a nord-ovest e scarta di circa 35 m a sud-est (z 137,8 contro 141,3 a x 88,6).
- **Ingressi**: al centro della fronte, salendo dalla via Nova per le scale fra le botteghe; il corpo centrale ha «four entrances» sulla fronte nord-est (Platner). Davanti all'ingresso del recinto: la via Nova stessa, nessuna piazza nominata.
- **Via Ardeatina** (nome in maiuscolo sulla tavola 41, che lo usa per le vie antiche): corre lungo il lato sud-ovest, dietro le cisterne, da circa (33,4; 152,8) a (49,3; 170,8). La linea disegnata è la strada moderna fra le vigne: che quella antica passasse proprio lì non è letto (F). Nel modello non c'è.
- Nel modello oggi (`INGRESSI`) le terme sono `giro` e nessun tratto `ACCESSI`: va fatta la via Nova e, dal suo asse, un tratto alla porta centrale.

### Come andò in rovina, 235-852
- 271-275 circa: «porticus Thermarum Antoninarum arserunt et fabricatum est» (Cronografo del 354, citato da Platner: sotto Aureliano).
- IV secolo: lavori con bolli di Costante o Costanzo; statue del prefetto urbano a Valentiniano e Valente.
- V secolo: fra le meraviglie di Roma; 1.600 sedili di marmo (Olimpiodoro).
- Inizio del VI secolo: restauro di Teodorico (bolli CIL XV 1665, 1669). Il modello lo ha in `RESTAURI` (510).
- 537: acqua tagliata, fine dell'uso (Platner).
- Dopo: un mulino nei sotterranei, tombe tarde nel recinto (NS 1912, 310: date non dette).
- 847: danni del terremoto (una colonna dello xysto caduta su un mucchio di macerie).
- **Il modello dice «crollato» dall'847**: è troppo. Oggi stanno in piedi molto alti i muri del corpo centrale (palestre, sala centrale, sale verso il giardino), due pilastri del caldarium, parte delle esedre e delle cisterne; Platner: rovine «less affected than those of many other buildings». Per la regola «ciò che è in piedi oggi era in piedi nell'852» nell'852 il corpo va lasciato in piedi senza tetti (`abbandonato` o `spogliato`), con i crolli sul caldarium e sulla sala centrale al più.

### Buchi
- Altezze del corpo e del recinto: nessuna fonte scritta letta; misure lette sul restauro di Blouet 1828 nella sezione 9 (F); DeLaine 1997 nella coda (b).
- Quota del giardino sopra la via Nova e numero delle scale della fronte: Palladio ne mostra almeno quattro nella metà destra; servirebbe la tavola intera (foglio 71) o Blouet.
- Le figure 206-208 di Lanciani, *Ruins*, non guardate come immagine.

---

## 4. Terme di Diocleziano (`diocleziano`)

### Fonti scritte lette
- **Platner e Ashby 1929**, «Thermae Diocletiani», pp. 527-530 (LacusCurtius `.../Thermae_Diocletiani.html`, letta per intera; copia `fonti\Thermae_Diocletiani.txt`):
  - date: iniziate da Massimiano dopo il ritorno dall'Africa (autunno 298), dedicate fra il 1° maggio 305 e il 25 luglio 306 (CIL VI 1130); «the bricks used belong entirely to the period of Diocletian»;
  - **la facciata**: «The exterior (like that of the thermae of Caracalla and of the curia) was faced with white stucco in imitation of construction in blocks of white marble»; e più avanti: «The whole of the external brick facing was covered with plaster, in imitation of construction in blocks of white marble with draughted joints: this was also done in the thermae of Caracalla, the basilica of Constantine, etc.»;
  - **le vie**: per far posto alle terme furono tolti edifici e case, «while the north-eastern portion of the vicus Longus was suppressed, and the Alta Semita and the Vicus Collis Viminalis connected by a new cross street (… the streets are shown by LF 17 and HF I, ii …)»;
  - capienza: 3.000 sedili di marmo (Olimpiodoro), quasi il doppio di Caracalla;
  - misure: «a rectangle of about 356 by 316 metres»; il corpo centrale «280 by 160 metres» (la frase lo attribuisce alla «central hall», ma è la misura del blocco);
  - la sala centrale: «an intersecting vault divided into three bays; the four columns of grey granite on each side do not support the vault»; ai quattro angoli sale piccole senza riscaldamento; sull'asse minore il frigidario a nord-est, il tepidario tondo (oggi vestibolo di Santa Maria degli Angeli) e il caldarium rettangolare «which projected south-westwards, and though extant in the sixteenth century is now destroyed»;
  - le palestre alle due estremità dell'asse maggiore, «on each side of the frigidarium, a hall containing a huge shallow bathing pool, which was open to the air; its north wall, elaborately decorated with niches, is still in great part preserved»;
  - il recinto: «Around this were small rectangular halls and semicircular exedrae»; «In the centre of the south-west side was a very large exedra … served as a theatre»; «The actual enclosure wall was preserved until modern days. The Via Nazionale was driven through it in 1867»; «At the west and south angles of the peribolus are two circular halls, one of which … the church of S. Bernardo in 1598»;
  - **la cisterna**: alimentata dall'aqua Marcia, «It lay outside the peribolus on the south side; and, being in the angle between the baths and the vicus Collis Viminalis, it was trapezoidal in shape, 91 metres in length, with an average width of 16 metres. The last remains of it above ground were not destroyed until 1876»;
  - l'uso tardo e la rovina: CIL VI 1131 (restauro, data incerta); «The destruction of the aqueducts in the Gothic wars naturally rendered them unusable; but they are mentioned as in the fourth ecclesiastical region in Regest. Honor. i. a. 625»; la chiesa di San Ciriaco «in thermis Diocletianis … right through the Middle Ages»; nei Mirabilia «Palatium Diocletiani»; «The ruins of the caldarium and the southern angle of the central block were in large measure removed by Sixtus V» (fine del Cinquecento).
  - NON dice: dove fossero le porte del recinto, le altezze (salvo la sala), quale via passasse lungo quale lato.
- **Paulin, *Restauration des thermes de Dioclétien*** (1890): NON trovato in rete libero (Gallica e Heidelberg chiedono una verifica: sezione 11 e coda (a)); la sua pianta del corpo, ridisegnata con scala da Krencker 1929, Abb. 412, è nella sezione 9; la sezione prospettica di Paulin usata il 5 dicembre per l'altezza della sala sta già nelle fonti del progetto.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale per il 235-852 |
|---|---|---|---|
| **Lanciani, FUR tav. 10** (`dl\fur\t10\t10.jpg`; ritagli `img\c10a.jpg`, `img\c10b.jpg`; riportata `img\g10f.png`, `img\g10z.png`) | la metà nord: il lato nord-ovest del recinto a sale rettangolari sporgenti e un'esedra, la rotonda di San Bernardo all'angolo ovest, il lato nord-est con esedre piccole (tre tonde), il corpo: palestra ovest a colonne, la natatio (in azzurro), Santa Maria degli Angeli, le sale ottagone e tonde dell'ala ovest (una è l'Aula Ottagona); fuori del lato nord-ovest la via disegnata coi nomi «VICVS», «PORTAE», «COLLINAE» e «AD DVAS DOMOS», «PORTICVS MILIARIENSIS»; all'angolo nord «SCI CYRIACI IN THERMIS»; più a nord le piscine della Marcia, Tepula e Giulia | scavi fino al 1890 | posto e forma del recinto e del corpo |
| **Lanciani, FUR tav. 17** (`dl\fur\t17\t17.jpg`; ritaglio `img\c17a.jpg`; riportata `img\g17z.png`) | la metà sud: la grande esedra (oggi piazza della Repubblica), il lato sud-est a sale ed esedre, la rotonda dell'angolo sud, la **PISCINA** trapezia fuori del lato sud-est, la via a tratteggio «VICVS PORTAE VIMINALIS ?» lungo il lato sud-est, «HORTI LOLLIANI», «VICVS LONGVS» in alto a sinistra | idem | esedra, angolo sud, cisterna, via |

**Riporto.** Tavola 10 con scala e rotazione fisse, tre punti: (684, 2210) → (76,45; -123,20) San Bernardo, centro (OSM 203947126); (1167, 2116) → (89,18; -125,31) Aula Ottagona, centro (OSM 112383672); (1184, 2676) → (90,68; -113,43) centro dell'esedra, cioè la fontana delle Naiadi (OSM 23914146): il centro è calcolato su sei punti dell'arco esterno dell'esedra sulla tavola 17 (raggio misurato 66,6 m) e portato sulla tavola 10 (le due tavole si toccano: cornice in basso della 10 a y 2449, in alto della 17 a y 160, a sinistra 237 e 241; spostamento (-4; +2289) px). Resti 8,9 / 8,8 / 16,8 m, medio **11,5 m** (libera: 8,8 m con 5° di rotazione, scartata). Controllo: la rotonda dell'angolo sud di Lanciani cade a (99,8; -98,5), il resto OSM 112413513 (via del Viminale) a (98,5; -97,0): 20 m. **Incertezza circa 10-15 m.**

### Per chi costruisce
| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| angolo nord del recinto | (99,5; -145,8) | Lanciani (98,7; -144,9) | 11 m | P |
| rotonda dell'angolo ovest | (78,1; -123,3) | San Bernardo (76,4; -123,2) | 16 m | P |
| rotonda dell'angolo sud | (102,5; -99,1) | Lanciani (99,8; -98,5), OSM 112413513 (98,5; -97,0) | 30-45 m | P |
| asse | ry -0,78 (45°) | Lanciani: lato nord-ovest a 45°; OSM: Palazzi dell'Esedra e Aula Ottagona a 40°/130°, cioè ry ≈ -0,87 | 0-5° (a 5° i capi del lato lungo si spostano di 15 m: va scelto; i due rilievi moderni sono più sicuri del disegno) | P |
| **corpo centrale** | centro (104,8; -125,8); fronte a 24 m dal lato nord-est del recinto | il centro della natatio di Lanciani è a (105,0; -125,6) e Santa Maria degli Angeli (la sala centrale) a (99,8; -121,6): il corpo va spostato di circa **60 m verso sud-ovest** (nelle coordinate locali la natatio sta a lz -5,3, la sala a lz +1,1; il corpo occupa circa lz -7,5 … +8,5) | 60 m | P |
| misure | recinto 356 x 316 m, corpo 280 x 160 m | Platner, gli stessi numeri | — | L |
| esedra a teatro | centro (89,9; -110,8) | fontana delle Naiadi (90,7; -113,4); raggio esterno 66,6 m sulla tavola 17 (modello: 75 x 42 m di semiassi) | 27 m | P |
| cisterna | non c'è | trapezia, 91 x 16 m, fuori del lato sud-est, nell'angolo col vicus collis Viminalis (Platner); su Lanciani da (116,1; -106,6) a (125,6; -113,5), centro (120,5; -109,9) | manca | L, P |
| facciata esterna | mattone | intonaco bianco a finti blocchi di marmo coi giunti (Platner, due volte) | colore sbagliato | L |
| San Ciriaco «in thermis» | non c'è (o è fra le chiese minori: verificare in `js/nuclei.js`) | Lanciani lo scrive all'angolo nord, a circa (92; -144,6) | — | P (posto), L (nome) |

### Le vie e gli ingressi
- **Le vie con un nome**: Platner: dopo il 306 la parte nord-est del **vicus Longus** fu soppressa e **Alta Semita** e **vicus Collis Viminalis** furono unite da una via nuova di traverso (sulle tavole di Lanciani 17 e di Hülsen). Sulla tavola 10 corre fuori del lato nord-ovest una via con le scritte «VICVS … PORTAE … COLLINAE» e «AD DVAS DOMOS», da (65,9; -124,2) a (84,3; -137,5) e verso (93,0; -143,6), cioè verso porta Collina (P; il nome «vicus portae Collinae» è letto sulla tavola, accanto a CIL VI 450). Sulla tavola 17, lungo il lato sud-est, la via a tratteggio «VICVS PORTAE VIMINALIS ?» (il punto di domanda è di Lanciani), da (98,0; -93,9) presso la rotonda sud a (128,1; -108,5) verso porta Viminale, lungo la cisterna.
- **Nel modello**: la strada 6 («Alta Semita e Nomentana») corre lungo il lato nord-ovest, ma 60-90 m più a sud-est della via di Lanciani (a x 84,3 il modello ha z -131,7, Lanciani -137,5; a x 65,9 il modello -115,4, Lanciani -124,2); la strada 8 (vicus Longus) finisce a (87; -144,1). Lungo il lato sud-est nessuna via: manca il vicus portae Viminalis.
- **Ingressi**: nessuna fonte letta dice dove si entrasse nel recinto. Nel corpo: «On the major axis, on the south-west, there was an approach at each end through two rectangular halls … to the palaestrae» (Platner). Sulla tavola 10 il lato nord-est del recinto ha esedre e sale e nessuna porta disegnata; il lato nord-ovest ha sale rettangolari sporgenti a intervalli. Chi costruisce: un tratto d'accesso schema dalla via del lato nord-ovest e uno dal vicus portae Viminalis, detti schema.

### Come andò in rovina, 235-852
- 298-306: costruzione. Restauro di data incerta (CIL VI 1131).
- 537: fine dell'uso (acquedotti). 625: nominate nel registro di Onorio I. La chiesa di San Ciriaco «in thermis» per tutto il Medioevo; nei Mirabilia «Palatium Diocletiani».
- In piedi oggi: la sala centrale (Santa Maria degli Angeli) con le crociere e le otto colonne di granito, il tepidario tondo, il muro nord della natatio con le nicchie, l'Aula Ottagona, San Bernardo, tratti del recinto (via Nazionale lo tagliò solo nel 1867), la curva dell'esedra (fino all'Ottocento); il caldarium e l'angolo sud del corpo stavano ancora in piedi nel Cinquecento (tolti da Sisto V). Quindi nell'852 il corpo era in gran parte in piedi, il recinto intero o quasi. Modello: «abbandonato» dal 537, «spogliato» dal 663: va bene; nessun crollo grande prima dell'852.

### Buchi
- Le porte del recinto: nessuna fonte letta. Paulin 1890 (le tavole) e la pianta di Hülsen citata da Platner («HF I, ii») sono le fonti per le vie e le porte (coda (b)).
- L'altezza del recinto e delle esedre piccole.

---

## 5. Terme di Nerone e di Alessandro (`termenerone`)

### Fonti scritte lette
- **Platner e Ashby 1929**, «Thermae Neronianae or Alexandrinae», pp. 531-532 (LacusCurtius `.../Thermae_Neronianae.html`, letta per intera; copia `fonti\Thermae_Neronianae.txt`):
  - costruite da Nerone nel 62 o nel 64; rifatte da Alessandro Severo nel 227, «thenceforth called officially thermae Alexandrinae»; il nome vecchio sopravvive (Cassiodoro, Varie II 39, 5: «piscina Neroniana»);
  - «wrongly called templum Alexandrini in 946 … but still retained their correct name in 998-1011 (… aecclesia S. Benedicti, quae est aedificata in thermis Alexandrinis, and S. Maria de Thermis …)»;
  - **posto e misura**: «occupied a rectangular area extending from the north-west corner of the Pantheon to the stadium of Domitian (Piazza Navona), an area of about 190 by 120 metres, and fronted north»;
  - «Nothing now remains above ground except portions of walls built into the Palazzo Madama, but in the sixteenth century the foundations of the caldarium were still visible, extending out from the middle of the south side (Palladio, ed. Vicenza 1787, pls. 3, 6 …; Giovannoli, Roma antica III. pls. 8, 9 …; for a reconstruction, Canina Ed. IV p201)»;
  - «The frigidarium was in the middle of the north side, the tepidarium between it and the caldarium; there were large colonnaded courts on the east and west sides of the central hall, and four dressing and lounging rooms on each side of the caldarium (see plan in LF 15)»;
  - ritrovamenti: quattro colonne di granito rosso (due rimesse da Alessandro VII nel 1666 al pronao del Pantheon), capitelli bianchi, porfido, pavonazzetto, granito grigio, «an enormous basin for a fountain 6.70 metres in diameter, cut from a single block of red granite»; ipocausti sotto Palazzo Madama e San Salvatore in Thermis; chiese medievali di Sant'Andrea de Fordivoliis, San Giacomo e San Salvatore de Thermis.
  - NON dice: le altezze, dove fosse la porta sul lato nord, quale via passasse davanti.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| **Lanciani, FUR tav. 15** (`dl\fur\t15\t15.jpg`; ritaglio `img\c15a.jpg`; riportata `img\g15f.png`) | «THERMAE ALEXANDRIANAE IVXTA EAS QVAE NERONIANAE FVERVNT»: il blocco (la pianta di Palladio, con i resti trovati a parte), al centro del lato nord la natatio (azzurra), due cortili a colonne a ovest e a est, sale nord con absidi che sporgono sul lato nord («Sangallo 949»), le sale del lato sud; dentro i nomi delle chiese tarde («S. Benedictus ?», «S. M. de Thermis», «S. Luigi», «S. Salvat. de Thermis»); a sud «NEMVS THERMARVM» e Sant'Eustachio; a nord, a circa 50 m, la via antica lastricata (disegnata col basolato e gli alberi) da ovest a est | Palladio, Sangallo, scavi fino al 1890 | posto, misura, via nord |
| **Bertotti Scamozzi 1785, tav. III** (Palladio, «Terme di Nerone»; `dl\pal\n48.jpg`, metà destra) | la metà est: palestra B a colonne con l'esedra C a colonne che sporge a nord, due muri lunghi che partono verso nord dai lati dell'esedra, sale M, H, K, S, la fila delle sale Q del lato sud aperte con colonne verso sud, e più a sud, staccato, un piccolo corpo (la fondazione che Platner chiama caldarium) | Cinquecento | il lato sud era a colonnati (non un muro cieco); l'esedra della palestra sporge a nord |

**Riporto.** Tavola 15 con scala e rotazione fisse, quattro punti: (1900, 2110) → (-70,14; -66,78) centro della rotonda del Pantheon (cerchio adattato ai 23 punti della rotonda di OSM relazione 3374342, raggio 29,9 m); (845, 1065) → (-96,31; -93,99) Sant'Apollinare (OSM 53638757); (1543, 2100) → (-79,70; -69,42) Sant'Eustachio (OSM 128740195); (1635, 1215) → (-76,74; -90,84) San Salvatore alle Coppelle (OSM 89985340). Resti 11,4 / 6,5 / 13,8 / 2,7 m, medio **8,6 m** (libera: 8,2 m, rotazione -1°: uguale). Sant'Eustachio e il Pantheon pesano di più sul resto: Lanciani disegna la chiesa vecchia, più corta. **Incertezza circa 8-12 m.**

### Per chi costruisce
| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| blocco | x -95,3 … -76,3; z -85,5 … -74,9 (190 x 106 m), centro (-85,8; -80,2) | Lanciani: x -93,3 … -74,2; z -84,2 … -72,5 (191 x 117 m), centro (-83,7; -78,4); Platner «about 190 by 120 metres» | 27 m (circa 20 m verso est e 17 verso sud) | P, L |
| angolo sud-est | (-76,3; -74,9) | sull'angolo nord-ovest del Pantheon (Platner); Lanciani (-74,1; -73,0); pronao del Pantheon OSM: angolo nord-ovest a (-73,1; -72,4) | 25-35 m | L, P |
| sale che sporgono a nord | nessuna | due gruppi di sale con l'esedra a colonne di ogni palestra sporgono fino a z -87,7 (Lanciani; Palladio tav. III, C, D, E) | manca | P, F |
| lato sud | muro con il caldarium tondo che sporge | sale Q aperte a colonne verso sud (Palladio); il caldarium «extending out from the middle of the south side» | forma del lato | L, F |
| materiali | — | colonne di granito rosso, porfido, pavonazzetto, granito grigio; una vasca di granito rosso di 6,70 m | — | L |

### Le vie e gli ingressi
- **Fronte a nord** (Platner). Sulla tavola 15 corre a nord, a z ≈ -89,3 (diritta da x -99 a x -64), una via antica col basolato: è quella che il modello chiama strada 7 («via Recta»; CLAUDE.md: il nome non si scrive in pagina). Nel modello passa a z -91 all'altezza di x -80: scarto 17 m, va bene. Il fronte del blocco sta a 50 m dalla via (40 m al filo delle sale che sporgono). Manca il collegamento: un tratto d'accesso dalla via al centro del lato nord (x ≈ -83,7), fra le due esedre (S per il tracciato, L per il lato).
- A ovest lo stadio di Domiziano (Lanciani: «PIAZZA LOMBARDA», «CRIPTAE AGONIS»); a sud lo spazio che Lanciani chiama «NEMVS THERMARVM» (un nome suo, non letto in Platner) e Sant'Eustachio; a est la piazza davanti al Pantheon.
- Modello oggi: `INGRESSI` `giro`, nessun `ACCESSI`; strada più vicina a 94 m dal centro (la 7).

### Come andò in rovina, 235-852
- 227: rifatte da Alessandro Severo. VI secolo: Cassiodoro nomina la «piscina Neroniana». 537: l'acqua tagliata (modello: «abbandonato» dal 537, va bene).
- 946: «templum Alexandrini»; 998-1011: chiese di San Benedetto e di Santa Maria «in thermis Alexandrinis»; più tardi San Salvatore e San Giacomo «de Thermis». Le date di nascita di queste chiese non sono note; prima dell'852 nessuna fonte letta.
- Oggi: solo muri dentro Palazzo Madama; nel Cinquecento ancora le fondazioni del caldarium e gli alzati disegnati da Palladio e Sangallo. Quindi nell'852 il blocco era in piedi in gran parte.

### Buchi
- Giovannoli, *Roma antica* III, tavv. 8-9 (veduta delle rovine), e Canina, *Edifizj* IV, p. 201: non guardati (coda (b), o archive.org se si trovano).
- La porta sul lato nord: dedotta («fronted north»), non letta.

---

## 6. Terme di Agrippa (`termeagrippa`)

### Fonti scritte lette
- **Platner e Ashby 1929**, «Thermae Agrippae», pp. 518-520, e «Stagnum Agrippae», p. 496 (stessa pagina di LacusCurtius, ancora `#Stagnum_Agrippae`; copia `fonti\Thermae_Agrippae.txt`), «Euripus» (`fonti\Euripus.txt`):
  - 25 a.C. il laconico, poi il bagno lasciato al popolo nel 12 a.C.; bruciate nell'80, rifatte (Tito o Domiziano); restauro di Adriano («Romae instauravit lavacrum Agrippae»); **344/5**: Costanzo e Costante rifanno «termas vetustate labefactas» (CIL VI 1165, trovata presso Santa Maria in Monterone, sul lato ovest);
  - nominate nei Cataloghi (Reg. IX) e nel VI secolo (Gregorio Magno, Registro VI 42; IX 137); «**By the seventh century the destruction of the building was well under way**, and that its marble was burned into lime is shown by the name Calcararium, applied to the immediate vicinity somewhat later (Mirabilia 23 …). They are, however, mentioned as Thermae Commodianae in Eins. 1.4; 2.4; 4.8; 8.6»;
  - pianta: frammento della pianta marmorea trovato nel 1900; disegni di Baldassarre Peruzzi (Uffizi 456), di Palladio (collezione Devonshire; Rossi 1797, tav. II) e di Sallustio Peruzzi (Uffizi 642); «oriented north and south on the axis of the Pantheon, and covered an area measuring about 100-120 metres north and south and 80-100 east and west, extending from the modern Via di Tor Argentina on the west to the east side of the Via dei Cestari, and having its southern limit a little north of the Corso Vittorio Emanuele»;
  - «Just north of the centre of the building was a circular hall about 25 metres in diameter … with the earliest known example of meridian ribs in its dome, the arco della Ciambella … shown in sketches of the seventeenth century (e.g. that of Giovannoli …) when it was still complete»; «The arrangement of the other rooms is uncertain, but the caldarium was probably directly west of the circular hall»;
  - a nord: Adriano le allungò fino al Pantheon con una fila di sale; la sala addossata al Pantheon (oggi tagliata da via della Palombella) «45 metres long and 19 wide, with an apse 9 metres in diameter in the north wall», quattro colonne di pavonazzetto e granito rosso per lato, nicchie, fregio e cornice, muri spessi 1,75 m;
  - **Stagnum**: «an artificial pool of considerable size … by the side of his Thermae, with which and the Horti it formed one whole … fed by the aqueduct Virgo … probably connected with the Tiber by the Euripus. It was almost certainly on the west side of the thermae, north of the present Corso Vittorio Emanuele, and between the Via di Monterone and the Via dei Sediari, an area afterwards partly occupied by the Porticus Boni Eventus of the fourth century»; l'Euripus: «a water channel through which water from the aqua Virgo appears to have flowed into the Stagnum».
  - NON dice: dove fosse la porta, le altezze, la forma dello stagno.
- **Hülsen, *Die Thermen des Agrippa*** (Roma 1910): la monografia con tutte le piante; vedi la sezione 11 e le code (a) e (b).

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| **Lanciani, FUR tav. 21** (`dl\fur\t21\t21.jpg`; ritaglio `img\c21a.jpg`; riportata `img\g21f.png`) | «THERMAE AGRIPPIAN(AE) ET COMMODIAN.»: i muri scavati e disegnati (Peruzzi 442, scavi 1886-1889) attorno alla rotonda «LA CIAMBELLA» con nicchie, sale con absidi a nord e a sud, sale a croce di volte; lungo il lato ovest, sulla linea di via di Tor Argentina, una via antica lastricata scritta «Platea antica»; a ovest «TEMPLVM EVENTVS BONI»; a sud l'«HECATOSTYLVM»; a sud-est «SS. XL DE CALCARARIO, LE STIMMATE» | rilievi del Cinquecento e scavi dell'Ottocento | posto ed estensione |

**Riporto.** Tavola 21 con scala e rotazione fisse, tre punti: (2185, 860) → (-62,84; -42,59) Santissime Stimmate (OSM 125566927); (2318, 405) → (-59,68; -53,68) San Giovanni della Pigna (OSM 130807532); (1840, 400) → (-72,55; -54,36) Santa Chiara (OSM 128740178). Resti 4,0 / 3,9 / 6,2 m, medio **4,7 m**. Controllo: il centro della Ciambella di Lanciani cade a (-68,68; -49,32), il contorno OSM 6596512 a (-68,80; -49,26) (centro del pezzo d'arco, non del cerchio): 1-2 m. **Incertezza circa 5 m.**

### Per chi costruisce
| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| estensione | x -73,3 … -64,3 (90 m), z -54,7 … -43,7 (110 m) | Lanciani: muri da x -73,8 a -63,6 (100 m) e da z -55,6 a -44,0 (116 m); Platner 80-100 x 100-120 | 5-10 m | P, L |
| rotonda | centro (-68,8; -50,2), 25 m | Lanciani (-68,7; -49,3); 25 m (Platner) | 9 m | P, L |
| sala di Adriano contro il Pantheon | non c'è (fra Pantheon e terme il modello ha la piazza e la via) | 45 x 19 m, abside di 9 m a nord, contro il tamburo del Pantheon, colonne di pavonazzetto e granito | manca | L |
| stagno | non c'è | a ovest, fra via di Monterone e via dei Sediari, a nord di corso Vittorio: sulla tavola 21 circa x -80 … -74, z -52 … -44 (la zona del «Templum Eventus Boni» di Lanciani, che dal IV secolo la occupa in parte) | manca | L (posto), S (forma) |

### Le vie e gli ingressi
- Lungo il lato ovest, sulla linea di via di Tor Argentina, Lanciani disegna una via antica col basolato e la scritta «Platea antica» (x ≈ -73,9, da z -56 a -40). Nessun nome antico. Nel modello non c'è; il tratto `ACCESSI` di oggi, (-74,13; -53,13) → (-75,17; -57), arriva lì vicino.
- A sud corre la via del Calcarario e dell'Hecatostylum (Lanciani; nessun nome antico per la via).
- Porta: nessuna fonte letta.

### Come andò in rovina, 235-852
- 344/5: restauro di Costanzo e Costante. VI secolo: nominate da Gregorio Magno. **VII secolo: «destruction … well under way»**, marmo cotto in calce (Calcararium). Itinerario di Einsiedeln (VIII-IX secolo): «Thermae Commodianae». La rotonda «still complete» nel Seicento.
- Modello: «abbandonato» dal 537, «cava» dal 650: torna con la fonte. Nell'852 la rotonda va lasciata intera.

### Buchi
- La pianta dettagliata (Hülsen 1910, tavole) e il frammento della pianta marmorea del 1900: non guardati.

---

## 7. Terme di Costantino (`termecostantino`)

### Fonti scritte lette
- **Platner e Ashby 1929**, «Thermae Constantinianae», pp. 525-526 (LacusCurtius `.../Thermae_Constantinianae.html`, letta per intera; copia `fonti\Thermae_Constantinianae.txt`):
  - costruite da Costantino sul Quirinale, «probably before 315» (Aurelio Vittore 40); Notitia, regione VI; **443**: «They suffered greatly from fire and earthquake and were restored in 443 by the city prefect Petronius Perpenna Magnus Quadratianus (CIL VI.1750), at which time it is probable that the colossal statues of the Dioscuri and horses … were set up within the thermae»; Ammiano XXVII 3, 8 (una casa «prope Constantinianum lavacrum» bruciata dalla plebe); nominate nell'Itinerario di Einsiedeln;
  - **le vie**: «They were built in the irregular space between the vicus Longus, the Alta Semita, the clivus Salutis and the vicus laci Fundani, and as this was on a side-hill, it was necessary to make an artificial level, beneath which the ruins of houses of the second, third and fourth centuries have been found»;
  - fonti grafiche: Serlio III 92 (attribuite per errore a Tito), **Palladio, Le Terme, tav. XIV**, Du Pérac, *Vestigi*, tav. 32, van den Wyngaerde (BC 1895, tavv. VI-XIII); distrutte nel 1605-1621 per Palazzo Rospigliosi;
  - **pianta e ingressi**: «oriented north and south (see LF 16) with one principal entrance in the middle of the north side. As the main structure occupied all the space between the streets on the east and west, the ordinary peribolus was replaced by an enclosure that extended across the front and was bounded on the north by a curved line, an area now occupied by the Palazzo della Consulta. **The other principal entrance was on the west side, where a magnificent flight of steps led down from the top of the hill to the campus Martius.** The frigidarium seems to have had its longer axis north and south … behind it were tepidarium and caldarium both circular in shape»;
  - ritrovamenti: il pugile e l'atleta di bronzo, due statue di Costantino, affreschi di una casa più antica.
  - NON dice: le misure, le altezze, dove esattamente scendesse la scalinata ovest.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| **Lanciani, FUR tav. 16** (`dl\fur\t16\t16.jpg`; ritaglio `img\c16a.jpg`; riportata `img\g16f.png`) | «THERMAE CONSTANTINI» sotto «PALAZZO ROSPIGLIOSI»: il corpo, orientato esattamente nord-sud, con la fila di sale sul lato nord, sale con vasche azzurre e rotonde ai lati, una rotonda a colonne al centro; davanti, a nord, la **linea curva tratteggiata** attorno al Palazzo della Consulta; lungo il lato ovest la via «VICVS CORNELIORVM»; più a ovest, oltre la via, il grande tempio «T. SOLIS» con le «SCALAE» (oggi giardino Colonna, Scuderie del Quirinale); a nord la piazza del Quirinale («PORTA SANQVALIS») e, più a nord-est, la via scritta «ALTA SEMITA» | rilievi del Cinquecento e scavi | posto, orientamento, la curva, la via ovest |
| **Lanciani, FUR tav. 22** (ritaglio `img\c22a.jpg`) | la parte sud: una rotonda con le absidi (il caldarium) appena sotto il bordo della tav. 16; San Silvestro «de Caballo», la «DOMVS CLAVDIORVM», le vie verso le terme | idem | il capo sud |
| **Bertotti Scamozzi 1785, tav. XIV** (Palladio, «Terme di Costantino»; `dl\pal\n92.jpg`, metà destra) | girata di 90°: la rotonda B (66 piedi vicentini di diametro, circa 23,6 m) con un giro di colonne fuori, la sala C, sale E, F, L con le crociere; staccato, un grande semicerchio A disegnato a linee concentriche (gradini) con due coppie di stanze R ai capi | Cinquecento | il semicerchio A a gradini è con ogni probabilità lo spazio curvo davanti all'ingresso nord (o la scalinata): **da verificare** sulla legenda di Bertotti Scamozzi (foglio 91, non letto) |

**Riporto.** Tavola 16 con scala e rotazione fisse, tre punti: (1647, 1893) → (11,13; -72,92) obelisco del Quirinale (OSM 135609691; su Lanciani il tondo della fontana); (1910, 1920) → (17,66; -73,81) Palazzo della Consulta, centro (OSM relazione 2737120); (1662, 2640) → (10,23; -52,94) San Silvestro al Quirinale (OSM 204998147), preso sulla tavola 22 e portato sulla 16 (cornice in basso della 16 a y 2437, in alto della 22 a circa 157, a sinistra 247 e 240). Resti 5,1 / 14,4 / 14,8 m, medio **11,4 m**. Il palazzo Rospigliosi-Pallavicini di OSM (way 284851267, solo 5 punti) cade sul corpo disegnato. **Incertezza circa 12-15 m** (la più debole delle sette).

### Per chi costruisce
| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| orientamento | ry -0,2 (girate di 11°) | «oriented north and south» (Platner); Lanciani le disegna sul meridiano | 11°: va **ry 0** | L, P |
| corpo | piano murato di 96 x 115 m attorno a (21,4; -65,6), cioè x 16,6 … 26,2, z -71,3 … -59,8 | Lanciani: x 12,1 … 23,7 (115 m), z -69,5 … circa -56,6 (130 m), centro (17,9; -63,0) | 35-40 m verso est (il modello è troppo a est), il capo sud 30 m troppo a nord | P |
| spazio curvo davanti | arco di 90 x 54 m dentro il piano, apice a z -71,3 | Lanciani: arco tratteggiato da (12,1; -69,5) al vertice (17,1; -74,3) a (23,7; -69,5): sporge circa 48 m a nord del corpo, sotto il Palazzo della Consulta | 30 m | P, L |
| ingresso nord | al centro del lato nord | «one principal entrance in the middle of the north side» | — | L |
| scalinata ovest | non c'è (detto nel commento del codice) | «a magnificent flight of steps led down from the top of the hill to the campus Martius» | manca | L (il fatto), S (il tracciato) |
| caldarium | tondo, centro (20,6; -61,6) | Lanciani tav. 22: rotonda con absidi a circa (18,3; -58,1) | 41 m | P |
| statue dei Dioscuri (dal 443) | voce a sé nello spiazzo nord | «probable … set up within the thermae» (dove: non detto) | — | L |

### Le vie e gli ingressi
- **Quattro vie con un nome** attorno (Platner): **vicus Longus**, **Alta Semita**, **clivus Salutis**, **vicus laci Fundani**. Sulla tavola 16: la via «VICVS CORNELIORVM» (nome di Lanciani) corre lungo il lato ovest a x ≈ 11-11,5 da z -73 a -54; l'«ALTA SEMITA» passa a nord, lungo la via del Quirinale, verso nord-est; il vicus Longus è a sud-est (il modello lo ha: strada 8, a x 26-30 per z -52 … -60, cioè 25-60 m a est del lato est disegnato da Lanciani). Clivus Salutis e vicus laci Fundani: non disegnati con nome sulla tavola guardata; Platner (voce non letta in questo giro) li mette fra Quirinale e Campo Marzio.
- **Ingressi**: a nord, al centro, dallo spazio curvo che dà sull'Alta Semita; a ovest, la scalinata verso il Campo Marzio. Nel modello: `INGRESSI` `giro`, nessun `ACCESSI`; strada più vicina a 112 m dal centro.
- Chi costruisce: la scalinata ovest si può solo disegnare come schema (posto sul lato ovest, larghezza e tracciato ignoti), detto in scheda; la strada 6 del modello (Alta Semita) parte da (24; -78): un tratto d'accesso dalla via all'ingresso nord attraverso lo spazio curvo.

### Come andò in rovina, 235-852
- Costruite prima del 315. Fuoco e terremoto, poi **restauro del 443** (Petronio Perpenna; nel modello in `RESTAURI`). Itinerario di Einsiedeln. Modello: «abbandonato» dal 537: va bene.
- In piedi nel Cinquecento abbastanza per piante e disegni (Serlio, Palladio, Du Pérac, Wyngaerde); distrutte nel 1605-1621. Quindi nell'852 il corpo stava in piedi.

### Buchi
- La legenda di Bertotti Scamozzi per la tav. XIV (foglio 91) e la metà sinistra (foglio 91 o 93): non guardate.
- Du Pérac, *Vestigi*, tav. 32 e van den Wyngaerde (BC 1895): vedute non trovate in questo giro.
- Le voci «Clivus Salutis» e «Vicus laci Fundani» di Platner: non lette (pagina collettiva `vici.html` già scaricata: «Vicus Laci Fundani: see Lacus Fundanus», voce non aperta).

---

## 8. Le terme che il modello non ha

Per ognuna: che cosa dicono le fonti lette e se bastano a metterle (posto, forma, anni).

| Terma | Fonti lette (Platner e Ashby, voci intere: `fonti\Thermae_Suranae.txt`, `Thermae_Decianae.txt`, `thermae.txt`) | Posto | Forma | Bastano? |
|---|---|---|---|---|
| **di Sura** (Aventino, regione XIII) | costruite da Licinio Sura o da Traiano a suo nome; «represented on fragments of the Marble Plan (FUR 41, 258, 329, 387)»; «its site … that of the modern restaurant of the Castello dei Cesari, just north of S. Prisca»; restauro di Gordiano III («Balneum Surae ornandum curavit»); nel 414 il prefetto Cecina Decio Acinazio Albino rifà una «cella tepidaria» (CIL VI 1703; Merlin la riferisce alle Deciane); «not mentioned after the fourth century» | sì, a nord di Santa Prisca (L); punto preciso da prendere su OSM (Santa Prisca, il Castello dei Cesari, via di Santa Prisca) | sui frammenti della pianta marmorea (Stanford, coda (a)) | il posto sì; la forma solo coi frammenti della pianta marmorea |
| **Deciane** (Aventino) | costruite da Decio nel 252 (Cassiodoro: «lavacra publica aedificavit quae suo nomine appellari iussit»); una pianta parziale di Palladio (Devonshire, portafoglio 15, tav. 81; Lanciani, *Ruins*, fig. 210, p. 543): «the central hall, the beginning of the caldarium, and the dressing and lounging rooms»; «This main part seems to have measured about 70 by 35 metres»; «between the present churches of S. Alessio and S. Prisca, in the Vigna Torlonia, and Palladio's plan corresponds with the remains of foundation walls still existing under and around the casino of the vigna»; statue di prefetti del IV secolo; Lanciani FUR tav. 34 | sì, fra Sant'Alessio e Santa Prisca (L); tav. 34 di Lanciani (non scaricata) | corpo di circa 70 x 35 m (L); la fig. 210 di Lanciani, non guardata | il posto e la misura sì; la pianta: fig. 210 di *Ruins* (archive.org `cu31924028273997`, p. 543, foglio 612) e FUR tav. 34 da guardare (coda (d)) |
| **Commodiane** (regione I) | costruite da Cleandro per Commodo, «probably south or south-east of those built later by Caracalla»; «No trace of the real thermae Commodianae has been found»; le «Thermae Commodianae» dell'Itinerario di Einsiedeln sono le terme di Agrippa | solo «probably» | nessuna | **no** |
| **Severiane** (regione I) | di Settimio Severo, «standing in the fourth century, but are not mentioned after … probably south of the baths of Caracalla» | solo «probably» | nessuna | **no** (e dopo il IV secolo non sono più nominate) |
| **Septimiane** (Trastevere) | Storia Augusta, Severo 19: presso porta Settimiana, «quarum forma intercidens statim usum publicam invidit» (l'acquedotto cadde subito) | presso porta Settimiana | nessuna | **no** |
| **di Elena** (Celio est) | «between the amphitheatrum Castrense and the arcus Neroniani of the Aqua Claudia … now bounded by the Vie di S. Croce in Gerusalemme and Eleniana»; iscrizione di Elena che le rifà «incendio destructas» (CIL VI 1136); «In the sixteenth century much more of the building was standing, and we have plans then drawn by Palladio (… Rossi 1797, pl. XVII …) and by Antonio da Sangallo the younger (Uffizi 1439; cf. LF 31, 32)»; a nord-est la piscina, alimentata forse dall'Alessandrina, «with vaulted chambers, in one of which was a church during the Middle Ages» | **sì**: Lanciani le disegna sulla tav. 31 (scaricata il 7 dicembre: `dl\fur\t31\t31.jpg`, anteprima `img\prev\t31.jpg`), scritte «VILLA CONTI, THERMAE HELENIANAE», al margine destro, con il recinto e le sale scavate; la piscina sulla tav. 32 (`dl\fur\t32\t32.jpg`, «PISCINA», margine sinistro, presso la porta Prenestina) | Bertotti Scamozzi tav. XVII (`dl\pal\n102.jpg`, guardata): due gruppi di sale senza orientamento né scala (una sala a sei crociere su colonne, una fila di sale con abside e colonnato) | **sì: riporto fatto, vedi la sezione 8 bis** (tavola 32, quattro punti, resto medio 10,8 m). La riserva del 5 dicembre («la pianta di Palladio non ha orientamento né scala») si scioglie con Lanciani, che le ha messe al loro posto |
| **di Massenzio sul Palatino** | vedi il fascicolo del Palatino, sezione 12 (`src/testi/dossier/palatino.md`): OSM «Terme di Massenzio» (relazione 1861912) a (15,56; 65,68), 48 x 39 m; la fonte antica non dà il posto | OSM (nome moderno) | contorno OSM | per il posto sì (dichiarato), forma solo il contorno |
| **Sette Sale** (cisterna delle terme di Traiano) | Platner nomina le Sette Sale accanto alle terme (voce «Thermae Traiani»); Lanciani FUR tav. 23 «LE CAPOCCE e SETTE SALE» (riportata, vedi Traiano: il contorno OSM 201950170 cade sul disegno entro 2-3 m) | OSM 201950170: centro (117,14; -1,95), 60,6 x 40,7 m, lato lungo nord-sud (asse 179°) | camere parallele (il nome ne dice sette; quante fossero e le misure vanno contate sulla tavola 23, non lette qui) | **sì**: posto e contorno da OSM, camere dalla tavola 23; nel modello oggi non c'è (la scheda di Traiano la nomina). È fuori dal recinto di Traiano, a est |
| **Cisterna di Diocleziano** | vedi sezione 4 (trapezia, 91 x 16 m, fuori del lato sud-est) | Lanciani tav. 17 | trapezio | sì |
| **Cisterne di Caracalla** | ci sono nel modello (sezione 3) | | | |

---

## 8 bis. Terme di Elena: la pianta riportata

**Fonti.** Platner e Ashby, «Thermae Helenae» (pagina collettiva `thermae.html`, copia `fonti\thermae.txt`): le frasi sono nella tabella qui sopra. Lanciani, FUR tavv. 31 e 32 (Commons, pubblico dominio; `dl\fur\t31\t31.jpg`, `dl\fur\t32\t32.jpg`).

**Immagini guardate.**
| Immagine | Che cosa mostra | Che cosa vale |
|---|---|---|
| FUR tav. 31, ritaglio `img\c31el.jpg` (pixel della tavola x 3000-3800, y 700-1800) | al margine destro, in «VILLA CONTI», la scritta «THERMAE HELENIANAE» con le note «Palladio Terme tav. XVII ed. Vicenza», «CIL VI 1136», «Scavi Simonetti I 1762»: un gruppo di sale a croce e a fila, con colonnati a puntini sul lato sud-ovest, tagliato dalla cornice della tavola; sopra, la via Labicana moderna e la «Strada sparissa» | i resti disegnati delle terme |
| FUR tav. 32, ritagli `img\c32el.jpg` (x 200-1300, y 1300-2600) e `img\c32pm.jpg` (porta Maggiore); riportata `img\g32el.png` (griglia verde ogni 5 unità, contorni OSM in rosso) | il seguito a est: un muro lungo e diritto con stanze sul lato ovest (fra «Vinea Cornelii Grassi» e via di Santa Croce), la **piscina** in azzurro (camere a volta) presso il muro, scritta «DOMVS? HORTI? AVIDIAE VALENTILLAE»; più a est il palazzo Sessoriano («HIERVSALEM aula Sessoriani palatii», il «TEMPLVM VENERIS ET CVPIDINIS» con l'abside), l'anfiteatro Castrense, gli «HORTI VARIANI», porta Prenestina col sepolcro di Eurisace | posto, piscina |

**Riporto.** Tavola 32 con scala e rotazione fisse, quattro punti (`dati\p32.json`): (622, 682) → (248,71; 11,87) sepolcro di Eurisace (OSM 585473524); (467, 905) → (246,1; 18,0) angolo delle mura a sud di porta Maggiore (OSM 998191578 e 998191644); (830, 2135) → (252,63; 47,5) aula Sessoriana, cioè Santa Croce in Gerusalemme (OSM 998191514, centroide della basilica di oggi); (560, 2305) → (246,82; 53,93) centro dell'anfiteatro Castrense (OSM nodo 1791417716; il centro sulla tavola è stimato, perché l'ovale è tagliato dalla cornice). Resti 1,3 / 14,9 / 17,8 / 9,2 m, medio **10,8 m** (`img\g32el.png.tr.json`). Controlli: il tratto delle mura verso sud-est, l'abside del «Templum Veneris et Cupidinis» (l'aula absidata Sessoriana) e la pianta di Santa Croce cadono sui contorni OSM entro 10-15 m. La tavola 31 è attaccata alla 32 supponendo che si tocchino come le 41 e 42 (cornice destra della 31 a x ≈ 3700, sinistra della 32 a x ≈ 235, cime uguali): non controllato con punti suoi. **Incertezza circa 12-15 m, 20 m sulla parte della tav. 31.**

**Per chi costruisce.**
| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| terme | non ci sono | resti disegnati: dalla tav. 31 il gruppo delle sale fra (233,0; 24,6) e (238,8; 33,7); dalla tav. 32 il muro lungo da (247,3; 30,3) a (240,2; 43,8) con stanze sul lato ovest fra (241,0; 37,6) e (243,8; 45,1). Lanciani mette il nome solo sul gruppo della tav. 31; che il muro lungo della tav. 32 sia delle terme è lettura nostra | manca | P (posto), F (estensione) |
| piscina | non c'è | da (239,5; 22,3) a (243,8; 24,5), camere a volta (Platner: «with vaulted chambers, in one of which was a church during the Middle Ages»); OSM ha un contorno di edificio sullo stesso posto | manca | L, P |
| confini moderni | — | Platner: «now bounded by the Vie di S. Croce in Gerusalemme and Eleniana»; OSM: via Eleniana fra (241,8; 20,4) e (248,9; 32,1), via di Santa Croce fra (235,5; 34,9) e (243,5; 40,9): tornano | — | L, P |
| pianta delle sale | — | Palladio, Bertotti Scamozzi tav. XVII (`dl\pal\n102.jpg`): due gruppi di sale senza scala né orientamento (sala a sei crociere su colonne; fila di sale con abside e colonnato). Lanciani li ha posati sul posto (tav. 31): le forme vanno prese dalla tav. 31 riportata | — | P, F |
| **conflitto col modello** | il parco Sessoriano (`hortisessoriani`, zone `libere` [8,5 x 14] attorno a (253; 38) e [4,5 x 7] attorno a (240,5; 31)) copre esattamente il posto delle terme | Lanciani (*Ruins*, pp. 395-400, già nel progetto) dice che il parco comprendeva palazzo, circo **e terme** | le terme vanno dentro la parte ovest del parco | L |
| anni | — | iscrizione di Elena che le rifà «incendio destructas» (CIL VI 1136, prima del 330 circa); nessuna fonte letta sulla fine | dal 235 (esistevano prima di Elena), «abbandonato» dal 537 come le altre: scelta | L, S |

---

## 9. Le monografie: Krencker 1929 e Blouet 1828

### Krencker, *Die Trierer Kaiserthermen* (Augsburg 1929)
archive.org `DieTriererKaiserthermen` (libero; testo OCR `ricterme\dl\krencker\testo.txt`; il foglio è la pagina stampata + 37). Pagine guardate come immagini a 1500 px: `dl\krencker\n300.jpg` (p. 263), `n302.jpg` (p. 265), `n303.jpg` (p. 266), `n304.jpg` (p. 267), `n306.jpg` (p. 269), `n307.jpg` (p. 270), `n311.jpg` (p. 274), `n314.jpg` (p. 277), `n315.jpg` (p. 278), `n320.jpg` (p. 283). Scaricata e NON guardata: `n319.jpg`. Krencker ridisegna piante altrui (Palladio, Hülsen, Durm, Richter) con le sue lettere (F frigidario = la «central hall» di Platner, T tepidario, C caldarium, N natatio, B palestre, A apoditeri, I-II-III sale calde, E ingressi) e aggiunge schizzi suoi: le piante sono confronti, gli schizzi sono interpretazioni dichiarate.

| Terma | Che cosa dà Krencker | Contro Platner e Lanciani | Certezza |
|---|---|---|---|
| Agrippa | Abb. 393 (p. 263): il frammento della pianta marmorea del 1900 con una scala 0-75 m | conferma che il frammento esiste e mostra la rotonda; la pianta dettagliata resta Hülsen 1910 | F |
| Nerone | Abb. 394a (p. 265): schizzo d'interpretazione con palestre rettangolari «greche» ai lati | come Lanciani tav. 15 | F |
| **Tito** | Abb. 395 (p. 265): Tito e Traiano insieme, da Richter 1901, tav. 17; Abb. 396 (p. 266): Tito da Palladio; **Abb. 396a: schizzo col caldarium C sull'asse, sul lato sud**; nella nota delle misure: palestre di Tito 15,60 x 11,70 m | Krencker sta con Platner («a caldarium projecting out from the south side»); Palladio e Lanciani disegnano lì lo spiazzo con la scala. Le palestre di 15,60 x 11,70 m sono molto più piccole dei cortili di 38 x 21 m misurati sulla tav. 30: Krencker misura forse lo spazio scoperto dentro i portici; da chiarire, non da usare da solo | F |
| **Traiano** | Abb. 397 (p. 267): pianta del corpo «nach Plan im Prov.-Mus. zu Trier (dieser nach Hülsen)», con l'ingresso P sul lato nord in asse; **Abb. 398a: rilievo della metà del Cinquecento dell'Anonimo Destailleur** (Berlino, Staatliche Kunstbibliothek, Hdz. 4151, Bl. 21), che Krencker giudica affidabile per le misure («durch die Massangaben den Eindruck grosser Zuverlässigkeit», p. 266); dice che la ricostruzione di Leclerc «nicht haltbar»; propone che le palestre B fossero sale coperte (p. 267: «muss man mit einer Überdeckung dieses Raumes … rechnen»); palestre 24 x 36 m | Platner: «open courts or palaestrae surrounded with colonnades»: le palestre coperte sono un'ipotesi di Krencker sola; il modello tiene Platner | L (Platner), F (Krencker) |
| **Caracalla** | Abb. 399 (p. 269): l'insieme «nach Durm» con scala 0-400 m; le cisterne con «82 Kammern»; fonti principali indicate: Blouet, Canina (Supplemento), Iwanoff. **Abb. 400 (p. 270): il corpo con scala 0-100 m**: misurato sulla scala, circa 207 x 107 m, il caldarium di circa 41 m fuori tutto che sporge circa 28 m dal lato sud-ovest; ingressi E: quattro sul lato nord-est, e sui lati corti. Testo p. 277: «Was die Zugänge zu dem Kerngebäude betrifft, so sind, wie üblich, auf der Südseite keine vorhanden»; alle palestre due ingressi dal fianco e uno da nord; un altro fra natatio e apoditerio; Abb. 406 (p. 274): sezioni con le palestre coperte (ipotesi sua, circa 33 m); palestre 21 x 50 m | le camere delle cisterne: Platner 64, Krencker 82: le fonti non concordano, contarle sulla tav. 41 di Lanciani. Il corpo di 207 x 107 m è più piccolo dei 225 x 116 m di OSM e dei 220 x 114 del modello: la scala di un disegno ridotto non basta a correggere il modello (si tiene OSM). Gli ingressi del corpo: quattro sulla fronte nord-est, nessuno a sud-ovest, coi lati corti: torna con Platner («four entrances») | L, P (Abb. 400, ±5%) |
| **Diocleziano** | Abb. 411 (p. 277): l'insieme «nach Durm» con scala 0-400 m (recinto, esedra a teatro, cisterna non disegnata); **Abb. 412 (p. 278): il corpo con scala 0-100 m** (pianta di Paulin): misurato sulla scala circa 225 x 141 m senza il caldarium, 167 m col caldarium rettangolare a tre absidi; natatio di circa 96 x 45 m; ingressi E: due su ognuno dei lati corti, quattro sul lato nord-est (davanti alla natatio e agli apoditeri), nessuno a sud-ovest; Krencker dubita che la natatio fosse scoperta («dass ich … nicht an einen offenen Raum glaube», p. 277); palestre 24,50 x 59 m | Platner: corpo «280 by 160 metres» e natatio «open to the air». Sulla tav. 10-17 riportata il corpo è profondo circa 160 m (sezione 4): la misura di Krencker sul lato lungo (225 m) è da controllare sulla tavola riportata prima di cambiare il modello. La natatio resta scoperta (Platner) | L, P |
| **Costantino** | Abb. 422a (p. 283): la pianta di Palladio intera: un grande **semicerchio a gradini (V) con le stanze R ai capi**, staccato, a un'estremità; il corpo con la rotonda a colonne all'altra estremità e, oltre, un grande semicerchio di pilastri isolati con un portale in asse; Abb. 422b: lo schizzo d'interpretazione. Testo: «Anschliessend im Norden die Palästra in Halbkreisform», «Die seitlichen Palästren sind fortgefallen»; «Auf der Südseite lag etwas abseits vom Kernbau eine grosse im Halbkreis geführte Mauer»; «Die schmale Haltung des Grundrisses wird mit der Schmalheit des … Bauplatzes erklärt» | il semicerchio a nord è lo spazio curvo davanti all'ingresso di Platner («an enclosure that extended across the front and was bounded on the north by a curved line») e di Lanciani (sotto la Consulta): Krencker lo legge come palestra semicircolare. Il semicerchio a gradini di Palladio (Bertotti Scamozzi tav. XIV, «A») è quindi con ogni probabilità lo stesso spazio curvo, a gradinate; a sud un muro a semicerchio staccato dal corpo (nessun'altra fonte letta lo dice) | L (Platner), F (Palladio, Krencker) |

### Blouet, *Restauration des thermes d'Antonin Caracalla à Rome* (Parigi 1828)
archive.org `gri_33125008560209` (libero, Getty; una seconda copia `blouet-restauration-des-thermes-d-antonin-carecalla-1828`). Fogli guardati: miniature dei fogli 8-64 (`img\blouet-mosaico.jpg`, da `dl\blouet\s8.jpg` … `s64.jpg`); a 2500 px il foglio 24 (`dl\blouet\n24.jpg`, ritaglio del testo `img\blouet-n24-testo.jpg`) e la tavola XI, «Coupe transversale, état actuel et restauration» (`dl\blouet\n64.jpg`, ritagli `img\blouet-n64-scala.jpg`, `img\blouet-n64-centro.jpg`, `img\blouet-n64-capo.jpg`); scaricata e guardata solo in miniatura la tavola «Façade sur le xyste» (`dl\blouet\n56.jpg`). Le tavole di restauro sono una RICOSTRUZIONE del 1826 (accanto, a metà tavola, lo «état actuel»: le rovine come erano).
- **Le facciate** (p. xiij, testo letto): «La façade du côté de l'entrée, et les deux façades latérales du monument principal, étant en partie cachées par les constructions qui se trouvaient en avant, et par les plantations qui les environnaient, elles étaient seulement revêtues d'un enduit de stuc dont l'épaisseur moyenne est de 60 millimètres». La facciata verso lo xysto: stucco con mosaici di vetro di vari colori, colonne di granito rosso (frammenti trovati). Dentro: marmo fino all'imposta delle volte, sopra stucchi e mosaici di vetro; colonne di granito rosso e grigio, alabastro orientale, porfido, giallo antico; rivestimenti di porfido rosso e verde, serpentino, verde e grigio africano, giallo antico, porta santa, pavonazzetto. Con Platner («faced with white stucco in imitation of construction in blocks of white marble», detto per Diocleziano e Caracalla) dà a chi costruisce il colore dei muri esterni: **intonaco chiaro, non mattone a vista** (L).
- **Le altezze** (tavola XI, scala «100 mètres» a dieci intervalli: circa 6,25 px per metro sul foglio a 1147 px; controllo: la sala centrale vi misura circa 56,5 m, Platner 55,8): sala centrale a tre crociere, attico a circa **36 m** sul pavimento, chiave delle volte a circa 33,5 m; palestre e sale laterali circa 19-23 m; muro del peristilio delle palestre circa 18 m; la cupola del caldarium, vista dietro, con la cima a circa 31 m dal piano della sezione; nel recinto la sala dell'esedra laterale circa **27 m** sul giardino, il portico davanti circa 11 m; sotto il giardino le gallerie a volta. Sono misure lette su un restauro disegnato (F), con un errore di qualche metro per la risoluzione del foglio; nessuna fonte scritta letta dà le altezze.
- NON guardate: la pianta generale e le tavole delle facciate a piena risoluzione (fogli 40-64; la pianta d'insieme del foglio 40 è una veduta a volo d'uccello); la quota del giardino sopra la via Nova si legge sulla tavola della facciata d'ingresso (non trovata fra i fogli guardati).

---

## 10. Le vie, in breve

| Terma | Vie con un nome (fonte letta) | Vie disegnate senza nome antico | Nel modello | Che cosa manca |
|---|---|---|---|---|
| Tito | nessuna | la scala sud scende all'area lastricata del Colosseo (Platner, Palladio, Lanciani) | anello del Colosseo e Labicana (strada 5); nessun accesso | scala al centro fino al lastricato; un tratto d'accesso dichiarato schema all'ingresso nord |
| Traiano | clivus Suburanus a nord (scritta di Lanciani, tav. 23; nessuna fonte letta dice che si entrasse da lì) | — | strada 4 passa a nord della Porticus Liviae | piazzale davanti all'ingresso nord e tratto fino alla strada 4 (schema); l'`ACCESSI` di oggi sta sul lato sud spostato |
| Caracalla | **via Nova** («viam novam munivit, quae est sub eius thermis»; larga circa 30 m sulla pianta marmorea, frammento 3); via Appia | via Ardeatina lungo il lato sud-ovest (scritta di Lanciani, strada moderna) | Appia c'è; via Nova **no** | la via Nova davanti alla fronte, da poco oltre porta Capena all'arco di Druso (capi schema), e le scale fra le botteghe |
| Diocleziano | vicus Longus (tagliato nel 298-306), Alta Semita, vicus Collis Viminalis e la via nuova di traverso fra le due (Platner) | «vicus portae Collinae» lungo il lato nord-ovest e «vicus portae Viminalis ?» lungo il lato sud-est (scritte di Lanciani, tavv. 10 e 17) | strada 6 lungo il lato nord-ovest ma 60-90 m fuori posto; strada 8 finisce all'angolo nord | la via del lato sud-est con la cisterna; spostare la strada 6 sul tracciato di Lanciani; accessi schema |
| Nerone | nessuna | via lastricata a nord a z ≈ -89,3 (Lanciani, tav. 15) | strada 7, a 17 m dal tracciato di Lanciani | tratto d'accesso al centro del lato nord |
| Agrippa | nessuna | «Platea antica» lungo il lato ovest (x ≈ -73,9; Lanciani, tav. 21) | `ACCESSI` vicino | la via del lato ovest |
| Costantino | vicus Longus, Alta Semita, clivus Salutis, vicus laci Fundani (Platner); la scalinata ovest al Campo Marzio (Platner) | «vicus Corneliorum» lungo il lato ovest (Lanciani, tav. 16) | strada 6 a nord, strada 8 a est (25-60 m fuori) | la scalinata ovest (tracciato schema), la via del lato ovest, accesso all'ingresso nord dallo spazio curvo |
| Elena | nessuna | via Labicana moderna a nord (Lanciani, tav. 31) | — | tutto: vanno messe nel parco Sessoriano |

Dove nessuna fonte dà una via (Tito a nord, Nerone, Agrippa, Elena, gli ingressi del recinto di Diocleziano) chi costruisce può fare solo tratti d'accesso dichiarati schema.

---

## 11. La scala dei posti battuti

1. **Ciò che il progetto ha già.** Letti: `CLAUDE.md` (voci sulle terme, Giro 2, 2 bis, 3, A), `src/testi/topografia-fonti.md` («Le terme, una per una»), `src/design/voti-monumenti.md`, `src/design/riserve.md` (righe sulle terme), `src/testi/dossier/palatino.md` (forma e terme di Massenzio), `js/monumenti.js`, `js/dati.js`, `js/citta.js`, `js/roma-topo.js`, `src/roma/genera.mjs` in sola lettura. Riusato il testo OCR di Lanciani, *Ruins and Excavations*, scaricato nel giro del Palatino (`scratchpad\gpal3\dl\lanruins\testo.txt`).
2. **archive.org** (`advancedsearch.php`, una richiesta per volta; elenco in `ricterme\dati\ias.txt`). Cercato: «Krencker Kaiserthermen», «Krencker Trierer Kaiserthermen» → `DieTriererKaiserthermen` (libero); «Blouet thermes Caracalla» → `gri_33125008560209` e `blouet-restauration-des-thermes-d-antonin-carecalla-1828` (liberi); «Paulin thermes Diocletien» → solo una tesi del 2023 sui disegni di Paulin (`les-dessins-des-thermes-de-diocletien-par-edmond-paulin.-production-diffusion-et`: testo letto in parte, utile solo per il titolo esatto della pubblicazione del 1890); «Canina edifizj di Roma antica» → 46 tavole topografiche del 1847 (`dr_tav-…`), nessuna tavola delle terme; «Giovannoli Roma antica» → `romaantica0000giov` (edizione 2008, solo prestito); «Thermen des Agrippa», «Hulsen Caracallathermen», «Baths of Caracalla DeLaine», «Yegul baths», «Trajansthermen», «Du Perac vestigi» → nulla. Già noti e usati: Bertotti Scamozzi 1785 `gri_33125011161524` (testo letto; fogli 40, 48, 55, 56, 64, 72, 80, 92, 100, 102 guardati), Lanciani *Ruins* `cu31924028273997` (fogli 407-409 guardati), Duchesne I `duchesne01` (testo letto). La ricerca dentro il testo di archive.org (`inside.php`) non è servita: i testi OCR interi sono stati scaricati e cercati in locale.
3. **LacusCurtius** (Platner e Ashby): lette per intere `Thermae_Titi`, `Thermae_Trajani`, `Thermae_Antoninianae`, `Thermae_Diocletiani`, `Thermae_Neronianae`, `Thermae_Agrippae` (con lo Stagnum), `Thermae_Constantinianae`, `Thermae_Suranae`, `Thermae_Decianae`, `thermae.html` (Commodiane, Severiane, Septimiane, Elena), `Domus_Aurea`, `Euripus`, `Alta_Semita`, `Vicus_Longus`, `Via_Nova`, `viae.html`, `vici.html` (copie in `ricterme\fonti\`). Risposto 404: `Thermae_Traiani.html`, `Thermae_Traianae.html`, `Stagnum_Agrippae.html`, `Stagnum.html`, `stagna.html` (lo Stagnum è un'àncora della pagina di Agrippa). Non lette: le voci «Clivus Salutis» e «Lacus Fundanus».
4. **Biblioteche digitali.** Gallica (ricerca SRU «Paulin» e «Dioclétien»): risponde con una verifica Cloudflare → coda (a). Heidelberg (`digi.ub.uni-heidelberg.de/diglit/…`, cinque tentativi di indirizzo per Hülsen 1910, Iwanoff 1898, Canina, Paulin 1890): verifica «Making sure you're not a bot» → coda (a). Persée: non provato (nessun articolo sulle terme individuato nelle fonti lette). HathiTrust, Google Libri, Internet Culturale, Arachne, iDAI: non provati in questo giro.
5. **Wikimedia Commons**: le tavole della Forma Urbis di Lanciani (10, 15, 16, 17, 21, 22, 23, 30, 31, 32, 41, 42) scaricate dall'API nella misura più grande. Fotografie dei resti di oggi: NON cercate in questo giro (buco per le altezze e la veduta da terra: coda (d)).
6. **Siti di studiosi e soprintendenze**: Stanford Forma Urbis Romae risponde 403 ai programmi → coda (a). Nessun altro provato.
7. **OpenStreetMap** (interfaccia 0.6, una richiesta per zona): z1 (Oppio e Colosseo), z2 (Caracalla), z3 (Diocleziano), z4 (Quirinale), z5 (Pantheon, Nerone, Agrippa), z6 (San Clemente, Santi Quattro), z7 (Esquilino), z8 (porta Maggiore, Santa Croce, Castrense); elenchi in `ricterme\dati\osm-z*.txt`.

---

## Coda (a). Da aprire nel pannello del browser
- **Stanford Forma Urbis Romae** (`https://formaurbis.stanford.edu/`): i frammenti delle terme di Sura (numerazione Jordan 41, 258, 329, 387), di Traiano (fr. 109), di Agrippa (il frammento trovato nel 1900), della via Nova davanti a Caracalla (fr. 3: la larghezza di 30 m). Servono le immagini e la collocazione.
- **Gallica**: Paulin, *Restaurations des monuments antiques par les architectes pensionnaires de l'Académie de France à Rome … Thermes de Dioclétien*, Paris, Firmin-Didot 1890 (le tavole: pianta d'insieme, porte del recinto, sezioni con le altezze); Du Pérac, *I vestigi dell'antichità di Roma* (1575), tav. 32 (terme di Costantino) e le tavole delle terme di Diocleziano e di Caracalla.
- **Heidelberg** (`digi.ub.uni-heidelberg.de`): Hülsen, *Die Thermen des Agrippa* (1910); Iwanoff e Hülsen, *Architektonische Studien III. Aus den Caracallathermen* (1898); Canina, *Gli edifizj di Roma antica*, vol. IV (tavole delle terme).
- **Berlino, Staatliche Kunstbibliothek**, Anonimo Destailleur, Hdz. 4151 (il rilievo di Traiano, Bl. 21, e forse altre terme), se la collezione è in rete (SMB-digital).
- Catz'arts dell'École des Beaux-Arts: gli «envois» di Paulin (Diocleziano, 1880) e di Blouet.

## Coda (b). Che cosa può dare solo l'utente (biblioteca o prestito)
- J. DeLaine, *The Baths of Caracalla* (Journal of Roman Archaeology, Suppl. 25, 1997): altezze, volte, quota del giardino, numero delle scale della fronte, cisterne (64 o 82 camere).
- F. Yegül, *Baths and Bathing in Classical Antiquity* (1992): le piante comparate con scala di tutte le terme imperiali (capitolo sulle terme di Roma).
- K. de Fine Licht, *Untersuchungen an den Trajansthermen zu Rom* (Analecta Romana Instituti Danici, Suppl. VII, 1974) e *Sette Sale* (Suppl. XIX, 1990): pianta di Traiano e camere delle Sette Sale.
- C. Hülsen, *Die Thermen des Agrippa* (1910), tavole; G. Ghini, *Le terme alessandrine nel Campo Marzio* (Monumenti Antichi dei Lincei, serie miscellanea III 4, 1988).
- E. Paulin 1890 (se Gallica non si apre), le tavole delle porte e delle sezioni.
- A. Giovannoli, *Roma antica* (edizione su archive.org `romaantica0000giov`, prestito): libro III, tavv. 8-9 (terme di Nerone), e le vedute delle terme di Costantino, Diocleziano e della Ciambella.
- Bullettino della Commissione archeologica comunale 1895, pp. 110-121 (le terme di Tito e il portico al piede della scala), e BC 1895, tavv. VI-XIII (van den Wyngaerde: terme di Costantino).
- Canina, *Gli edifizj di Roma antica* IV, p. 201 e tavole (ricostruzione delle terme di Nerone).

## Coda (c). Immagini guardate (tutte nello scratchpad `C:\Users\angri\AppData\Local\Temp\claude\s\505489822650\scratchpad\ricterme\`)
- Forma Urbis di Lanciani, tavole intere: `dl\fur\t10\t10.jpg`, `t15`, `t16`, `t17`, `t21`, `t22`, `t23`, `t30`, `t31`, `t32`, `t41`, `t42` (stesse cartelle); anteprime `img\prev\t10.jpg` … `t42.jpg`.
- Ritagli: `img\c10a.jpg`, `c10b.jpg`, `c15a.jpg`, `c16a.jpg`, `c17a.jpg`, `c21a.jpg`, `c22a.jpg`, `c23a.jpg`, `c30a.jpg`, `c30ex.jpg`, `c30qc.jpg`, `c30qc2.jpg`, `c30sc.jpg`, `c30tito-col.jpg`, `c31el.jpg`, `c32el.jpg`, `c32pm.jpg`, `c41car.jpg`, `c42a.jpg` … `c42f.jpg`.
- Riportate sulla scena (griglia e contorni OSM; accanto la trasformazione `.tr.json` e la sola pianta deformata `.warp.png`): `img\fur30-tito-riportata.png`, `g10.png`, `g10f.png`, `g10z.png`, `g15.png`, `g15f.png`, `g16f.png`, `g17z.png`, `g21f.png`, `g23.png`, `g23f.png`, `g23nord.png`, `g23tra.png`, `g30.png`, `g30b.png`, `g30c.png`, `g30d.png`, `g30tito.png`, `g32el.png`, `g41z.png`, `g42.png`, `g42f.png`, `g42z.png`.
- Palladio nell'edizione di Bertotti Scamozzi 1785: `img\palladio-bs1785-tavV-a.jpg`, `-b.jpg`, `img\pal-indice.jpg`, `dl\pal\n40.jpg`, `n48.jpg`, `n55.jpg`, `n56.jpg`, `n64.jpg`, `n72.jpg`, `n80.jpg`, `n92.jpg`, `n100.jpg`, `n102.jpg`.
- Lanciani, *Ruins and Excavations*: `img\lanciani-rae-fig138.jpg`, `dl\lanrae\n407.jpg`, `n408.jpg`, `n409.jpg`.
- Krencker 1929: `dl\krencker\n300.jpg`, `n302.jpg`, `n303.jpg`, `n304.jpg`, `n306.jpg`, `n307.jpg`, `n311.jpg`, `n314.jpg`, `n315.jpg`, `n320.jpg` (scaricata e non guardata: `n319.jpg`).
- Blouet 1828: `img\blouet-mosaico.jpg` (miniature dei fogli 8-64), `dl\blouet\n24.jpg`, `n64.jpg`, `n56.jpg`, ritagli `img\blouet-n24-testo.jpg`, `blouet-n64-scala.jpg`, `blouet-n64-centro.jpg`, `blouet-n64-capo.jpg`.
- La cattura dell'utente `src/prove/utente-7dic/3-terme-di-tito-casa-dentro.jpg` (nel progetto).

## Coda (d). Le dieci cose più utili che il modello oggi sbaglia o non ha
1. **Traiano è fuori posto di circa 115 m** verso est-sud-est e 80 m troppo profondo: il centro va da (97,4; 3,7) a circa (87,5; -1,3), il recinto 289 x 197 m (sezione 2; due tavole riportate, 5 m). Con lui si spostano l'esedra-teatro, le esedre d'angolo e l'`ACCESSI`.
2. **Tito: la metà sud è sbagliata e la casa sta dentro**: il corpo coperto finisce a z ≈ 10,5; a sud uno spiazzo scoperto e UNA scala centrale di 12 m in due rampe fino al lastricato del Colosseo; la zona senza case va estesa a tutto l'ingombro (x 62,3-74,3, z 4,5-19) e fino al recinto di Traiano (sezione 1).
3. **Diocleziano: il corpo va spostato di circa 60 m verso sud-ovest** dentro il recinto (natatio a (105,0; -125,6), sala centrale sotto Santa Maria degli Angeli a (99,8; -121,6)); l'asse forse 5° (ry ≈ -0,87); la cisterna trapezia di 91 x 16 m fuori del lato sud-est (sezione 4).
4. **Costantino: 35-40 m troppo a est e girato di 11°**: va ry 0, corpo fra x 12,1 e 23,7; lo spazio curvo davanti sporge 48 m a nord sotto la Consulta; manca la scalinata ovest verso il Campo Marzio (sezione 7, 9).
5. **Manca la via Nova** davanti a Caracalla, larga circa 30 m, più bassa del giardino, con le scale fra le botteghe (sezione 3, 10).
6. **Caracalla «crollato» dall'847 è troppo**: oggi il corpo è in piedi molto alto; nell'852 va lasciato in piedi senza tetti (sezione 3).
7. **Le facciate esterne sono di intonaco chiaro a finti blocchi**, non di mattone: Platner per Diocleziano, Caracalla, la Curia, la basilica di Costantino; Blouet per Caracalla (stucco di 6 cm sulle facciate d'ingresso e laterali; mosaici di vetro verso lo xysto). Sulla fronte nord-est del corpo di Caracalla mancano le nicchie coi frontoni fra le colonne (sezione 3, 9).
8. **Le terme di Elena mancano** e il loro posto è oggi coperto dal parco Sessoriano: resti fra x 233 e 247,5 e z 24,6 e 45, piscina a (239,5-243,8; 22,3-24,5) (sezione 8 bis).
9. **Le vie di Diocleziano**: la strada 6 corre 60-90 m fuori dal tracciato di Lanciani lungo il lato nord-ovest, e manca la via del lato sud-est (vicus portae Viminalis?) (sezione 4).
10. **Agrippa senza la sala di Adriano** (45 x 19 m contro il Pantheon, con l'abside di 9 m) e senza lo stagno a ovest; **mancano le Sette Sale** (OSM 201950170, 60,6 x 40,7 m, a est del recinto di Traiano) (sezioni 6, 8).
Altezze per chi disegna, dove non c'è altro: Blouet per Caracalla (sala centrale circa 36 m, sale dell'esedra circa 27 m, palestre 19-23 m: F); per le altre terme nessuna fonte letta.

## Controllo a campione della sessione principale (7 dicembre 2026)
- Citazioni di Platner e Ashby riscontrate sulle copie salvate (`ricterme\fonti\`): Traiano («340 metres in width and 330 in depth, or, excluding the exedral projections, 280 by 210 metres»), Costantino («oriented north and south», «a magnificent flight of steps led down from the top of the hill to the campus Martius»), Diocleziano («faced with white stucco…», «trapezoidal in shape, 91 metres in length…»), Tito («a caldarium projecting out from the south side»), Nerone («fronted north»), Agrippa («seventh century the destruction of the building was well under way»): tornano.
- **Traiano**, confermato senza passare dalle tavole: l'esedra d'angolo sud-ovest ancora in piedi (OSM 201942840, centro (71,4; 0,3)) cade 100 m fuori dal recinto del modello; il modello è centrato sulla relazione OSM 13162787, che copre solo la parte est. AVVERTENZA: i quattro «angoli» della sezione 2 sono centri di esedre e non formano un rettangolo (lato nord 244 m, lato sud 289 m; lato ovest a 40°): chi costruisce adatta un rettangolo di 280 x 210 m a 30° ai resti, non usa quei punti come vertici. Il fondo dell'esedra-teatro dato a (83; 14,4) non torna col centro (87,5; -1,3), da cui verrebbe a circa (79,5; 12,4): 40 m; va rimisurato sulla tavola 30 riportata, tenendo ferma la frase di Platner («From the middle of the peribolus on the south side»).
- **Diocleziano**, confermato: il corpo del modello sta sul centro della relazione OSM 7345868 (104,6; -125,9), che è solo il museo (parte nord-est del corpo); Santa Maria degli Angeli (OSM 201482365) ha il centro a (98,3; -120,4).
- **Costantino**, confermato: palazzo Rospigliosi-Pallavicini (OSM 284851267) x 13,4-23,6, z -70,2…-57,5; via Ventiquattro Maggio a x 12,2.
- Coda (a): Stanford non si è aperto nemmeno dal pannello del browser (navigazione negata); Gallica e Heidelberg chiedono una verifica, che non si aggira: restano all'utente, se vuole aprirli lui nel pannello.
- La consegna di costruzione scritta su questo fascicolo: `src/prove/consegne/consegna-terme-e-vie.md` (parte A: posto, ingombro, case, stati; B: vie; C: forma).


## 12. Fonti indicate dall'utente il 7 dicembre 2026, ritrovate e guardate dalla sessione principale

L'utente ha mandato un elenco di fonti trovate da lui; i collegamenti del messaggio sono arrivati vuoti e il PDF di Giovannoli non è sul disco, quindi ogni fonte è stata ricercata di nuovo. Sotto: che cosa è stato GUARDATO o LETTO (con l'indirizzo), che cosa no. Tutte le misure prese sulle immagini sono a occhio, su catture larghe 800 punti: valgono con un decimo d'errore.

### 12.1 Diocleziano: i disegni di Paulin alle Beaux-Arts di Parigi (GUARDATI)
- Catalogo Cat'zArts, serie «Env 70 Thermes de Dioclétien», Edmond-Jean-Baptiste Paulin, envoi de Rome del quarto anno, 1880 (dodici schede): `https://catzarts.beauxartsparis.fr/fr/search?f=813831&o=799378`. Fogli: 70-01 pianta dello stato attuale; 70-02 pianta dello stato restaurato; 70-03 pianta delle coperture; 70-04 stato attuale, prospetto e sezione lunga, scavi A e B; 70-05 stati attuali, prospetti e sezioni; 70-06 stato attuale, sezione e particolari delle volte (92 x 164 cm, firmato 1880 e 1881); 70-07 restauro, sezione e prospetto; 70-08 e 70-09 restauro, sezione lunga (70-08: 73 x 314 cm); 70-10 restauro, sezione di traverso (113 x 243 cm); 70-11 frammenti; MU 10942 veduta dell'interno (1885).
- L'immagine grande (2600 punti) il catalogo la serve da un altro indirizzo, che il pannello del browser nega: è stata ingrandita dentro la pagina della scheda. Le scritte e le scale grafiche dei fogli NON si leggono a questa misura: nessuna quota in metri è stata letta sul disegno.
- **70-06 (stato del 1880), guardato**: in alto il prospetto del corpo come stava nel 1880 (a sinistra il vestibolo rotondo di Santa Maria degli Angeli con la lanterna, dietro la sala alta con la finestra termale, muri del calidario in rovina, a destra un corpo lungo moderno e una rotonda di mattoni in rovina coi cipressi); in basso tre vedute delle volte (imposte a crociera con le nervature di mattoni, una sala a crociera intera) e pezzi di cornici. Serve a dire CHE COSA era in piedi, non le altezze.
- **70-10 (restauro, sezione sull'asse), guardato in tre catture**: da sinistra natatio (fronte a tre campate con timpani ad arco su colonne), muro di fondo della natatio con due torrette, sala centrale a crociera (la più alta), tepidario a cupola, calidario a crociera con absidi più basse. Misure in punti sulla cattura d'insieme (1 punto = 3,25 punti dell'immagine): lunghezza della sezione 713; luce netta della sala centrale 94; colonne dell'ordine maggiore della sala 54; chiave della volta della sala 120; cima del tetto della sala 130; torrette 139; colmo della fronte della natatio 91-93; navatelle della sala 87; cima della cupola del tepidario 85 (diametro 77); cima del calidario 118 (larghezza 95); absidi del calidario 70.
- **70-08 (restauro, sezione lunga per la natatio), guardato in tre catture**: ai capi le esedre del recinto con la mezza cupola a cassettoni, poi alberi, poi il corpo; al centro il muro della natatio (tre grandi archi, nicchie su più ordini, quattro edicole in cima). Misure sulla cattura d'insieme: recinto 700 punti, corpo 464; quindi il corpo è 0,66 del recinto.
- **Taratura (due vie, concordano)**: (a) recinto 356 m (Platner) su 700 punti = 0,51 m a punto: corpo lungo circa 236 m (NON i 280 m di Platner: da tenere presente nella parte A, dove il corpo va rimisurato sui resti), muro della natatio lungo circa 97 m, cornice a 23 m, edicole a 31-33 m, sale delle palestre 19-23 m, mezza cupola dell'esedra del recinto circa 25 m; (b) nella sezione di traverso, se i 713 punti sono i 160 m di Platner si ha 0,224 m a punto, se sono 180 m (la misura che torna con la via (a) e con la luce della sala, 24 m) 0,2525.
- **PER CHI COSTRUISCE, altezze dal restauro di Paulin (ipotesi di Paulin, lette a occhio; fra parentesi il valore con la taratura bassa)**: sala centrale, chiave della volta 30 m (27), cima del tetto 33 m (29); colonne della sala 13,6 m (12); torrette e edicole del muro della natatio 33-35 m; fronte della natatio 23,5 m (21); navatelle della sala 22 m (19,5); tepidario, cima della cupola 21,5 m (19), diametro 19,5 m; calidario 30 m (26,5), absidi 17,7 m (15,7); palestre e sale minori 19-23 m. **IL MODELLO HA IL COLMO DELLE CROCIERE A 44 m (giro 2 bis): è troppo, va portato a circa 33 m.** Certezza: S (restauro) con la proporzione letta su un disegno; per fissare la scala basterebbe UNA misura letta dell'altezza della volta o delle colonne di Santa Maria degli Angeli (non letta: non scritta qui a memoria).

### 12.2 Tito: Lanciani, «Gli scavi del Colosseo e le terme di Tito», Bullettino della Commissione archeologica comunale 23 (1895), pp. 110-115 (LETTO per intero)
- Heidelberg, `https://digi.ub.uni-heidelberg.de/diglit/bcom1895/0121` (pp. 0121-0126; testo riconosciuto dal sito, letto).
- Che cosa dice: i sei disegni di Palladio della collezione Devonshire portano la scritta «QVESTE TERME SONO per MEZO EL COLIXEO ET SONO MOLTO RVINATE»; le terme stavano «di fianco al Colosseo sulla spianata di un colle alto circa m. 17.50 sul marciapiede del Colosseo stesso, e precisamente dalla parte di nord est»; vi si saliva «per mezzo di una scala monumentale», di cui «le sue arcate inferiori» stavano uscendo negli scavi; fra anfiteatro e terme c'è «nesso architettonico nella misura dei diametri delle semicolonne, degli intercolunni, e dell'altezza dell'ordine» (Marchetti); negli scavi del 1882: «il pilastro angolare del portico basso della scala con la sua mezza colonna di cortina», «i due muraglioni che chiudono una delle rampe, con avanzi degli scalini», «un ripiano pavimentato a spiga di mattoncini», «la piazza che circonda il corpo centrale delle terme coperta di mosaico grossolano bianco e nero»; «rocchi di colonne scanalate di marmo bianco di m. 1.05 di diametro, fusti di colonne di granito grigio di m. 1.30»; «l'abside della sala maggiore delle terme sta ancora in piedi» (1895); Palladio ha preso per cisterna l'angolo nord-ovest delle terme di Traiano, che sta sopra la Domus Aurea «inclinata di circa 25°»; il marciapiede del Colosseo coi cippi è «largo ben diecisette metri e mezzo» (conferma l'anello del modello).
- **Come andarono in rovina (nota a p. 114)**: «nella piazza che circonda le terme, e fin anche nel sito di qualche aula già rovinata, furono costruiti nel secolo sesto dell'era volgare alcuni grandi ambienti», che Lanciani crede della prefettura urbana; «la piazza e le terme erano già coperte da uno strato di rottami alto parecchi piedi». Quindi nel VI secolo le terme di Tito sono già un rudere in parte crollato e interrato: lo stato «abbandonato dal 537» proposto nella consegna è TROPPO TARDO. Proposta: fuori uso e abbandonate nel V secolo (anno scelto), in parte crollate dal 500 circa; nel VI secolo ambienti nuovi nella piazza (forma ignota: non si disegnano, una riga in scheda). Dopo: nel 1395 una vigna «iuxta Coliseum» con dentro «quoddam terme seu hedificium magnum» e «parietibus et griptis antiquis»: muri e volte ancora in piedi nel Trecento.
- PER CHI COSTRUISCE: scala con un portico basso ad arcate e mezze colonne di mattone al piede (stesso ordine del Colosseo), rampe chiuse fra due muraglioni, ripiani a spina di pesce; piazza attorno al corpo a mosaico bianco e nero (nel modello: una tinta chiara a grana fine, detto in scheda); colonne di marmo bianco scanalate (diametro 1,05 m) e di granito grigio (1,30 m). Il dislivello di 17,5 m vero nel modello è circa 4 m (riserva 604: giro del rilievo).

### 12.3 Agrippa: Hülsen, *Die Thermen des Agrippa* (Roma 1910), tavole I-IV (GUARDATE; testo non letto)
- Heidelberg, `https://digi.ub.uni-heidelberg.de/diglit/huelsen1910` (testo pp. 9-35 alle pagine 0013-0040; tavole alle pagine 0049, 0051, 0053, 0055).
- Tav. I: pianta di Baldassarre Peruzzi (Uffizi 456): rotonda con le sale a ovest e a nord. Tav. II: pianta di Palladio (vol. IX, f. 14v). **Tav. III, «Südlicher Teil der Agrippathermen», 1:1000 con scala grafica** (nero = resti, contorno = dai disegni del Cinquecento, «Scavi 1884» a sud-est): rotonda di circa 23,5 m di luce interna; a est una sala a croce con quattro absidi (circa 25 x 30 m); a nord una sala quadrata di circa 19 x 16 m e più a nord un'esedra; a ovest quattro sale in fila da nord a sud (B, A con una grande abside verso ovest, C, D) e a nord-ovest le sale H, J, L, M; a sud-ovest un cortile E e lunghi ambienti F (un braccio di circa 50 m da nord a sud e uno di circa 40 m da est a ovest); in tutto circa 105 m da est a ovest e 135 m da nord a sud. **Tav. IV, 1:3000 sulle vie del 1910**: a sud del Pantheon la basilica di Nettuno, poi un corpo lungo e stretto con i capi tondi (circa 17 x 70 m) fino alle terme; le terme attorno a via dell'Arco della Ciambella; a ovest «STAGNVM AGRIPPAE» e «NEMVS THERMARVM», più a ovest la «PORTICVS BONI EVENTVS»; a sud «HECATOSTYLVM» e «PORTICVS POMPEIANA»; a nord-ovest del Pantheon le «THERMAE NERONIS». Le tavole non sono state riportate sulla scena con punti: lo faccia chi costruisce (punti: centro del Pantheon, Arco della Ciambella, Santa Maria sopra Minerva).
- PER CHI COSTRUISCE: la pianta della tav. III sostituisce lo schema «rotonda e sala con abside» del modello; il corpo lungo fra Pantheon e terme e lo stagno a ovest sono nella tav. IV.

### 12.4 Giovannoli, *Vedute degli antichi vestigj di Roma* (1616), parte seconda (GUARDATE sei vedute)
- Heidelberg, `https://digi.ub.uni-heidelberg.de/diglit/giovannoli1616bd2` (immagini `…/diglitData/image/giovannoli1616bd2/2/000_Foglio_0NN.jpg`). L'utente le ha viste nell'edizione del 1619 (copia Cicognara di Princeton, libro III, fogli 8 e 9): i numeri dei fogli non sono gli stessi.
- **Foglio 76 (p. 0065), «Terme Neroniane incontro al Palagio del Cardinal Giustiniano. Parte I. Riguarda à Levante»**: muri di mattone alti tre o quattro volte le case a due piani accanto (a occhio 20-25 m), a sinistra l'attacco curvo di una grande volta o abside con le costole, al centro un arco grande con la ghiera, finestre in alto; orti e case dentro i ruderi. La seconda veduta (verso il palazzo Del Monte, a mezzogiorno) in questa edizione NON è stata trovata fra i fogli 74-79 guardati.
- **Foglio 74 (p. 0061), «Terme di M. Agrippa, hora dette Arco della Ciambella. Verso Levante»**: la rotonda in piedi per metà, alta più delle case a tre piani (a occhio 18-20 m), con un grande arco nel mezzo e la ghiera di mattoni; case addossate.
- **Foglio 78 (p. 0069), «Terme di Constantino, nel monte Quirinale nel Giardino del Sig. Cardinal Borghese. Volto a Mezzogiorno»**: al centro un corpo curvo alto (abside o rotonda) con due file di finestrelle in cima e un arco in basso, ai lati muri con grandi archi e nicchie; altezza a occhio 20-25 m. È la sola veduta dei resti prima della demolizione per palazzo Rospigliosi.
- **Foglio 79 (p. 0071), «Terme di Tito e Vespasiano. Parte IV. Verso Mezzogiorno»** (col nome del 1616 sono le terme di TRAIANO): muri altissimi e una mezza cupola a cassettoni. Le parti I-III stanno nei fogli vicini (80, 81, 83: non guardati).
- **Foglio 82 (p. 0077), «Conserva delle Acque in uso delle Terme di Tito, hoggi detto le Sette Sale»**: una camera con la volta a botte, il muro di fondo con tre aperture ad arco (una grande al centro, due strette), oltre la quale si vedono le camere dopo; sopra, terra e cespugli.
- Foglio 77 («Terme di Flavio Domitiano appresso S. Silvestro») e foglio 75 («Terme o palazzo di Decio a S. Lorenzo in Fonte») non riguardano terme del modello.
- Sono vedute prospettiche: dicono quali muri stavano in piedi nel 1616 (quindi anche nell'852) e l'ordine di grandezza delle altezze, non misure.

### 12.5 Riferite dall'utente e NON ancora lette da noi
- Terme di Traiano, nicchie dell'esedra detta biblioteca: alte 4,50 m al livello di sotto e 3,36 m a quello di sopra, larghe 2,13 m, profonde 0,76 m (una tesi di Oxford, p. 99, nota 260, che riproduce anche le figure 154 e 157b di Yegül 1992). Una ricerca con queste cifre non ha trovato la tesi: serve l'indirizzo.
- Sette Sale, parete est: cocciopesto misurato fino a circa 3,65 m; livello massimo dell'acqua stimato 3,45 m (saggi di scavo, fig. 16). Non trovato: serve l'indirizzo.
- Stanford, pianta marmorea (frammenti 13r Traiano, 38 Agrippa, 110 Tito): dal pannello della sessione la navigazione è negata anche oggi.
- Du Pérac tav. 29 (Fondazione Carisbo), DeLaine (tesi di Adelaide, PDF di 37 MB: scaricare un file chiede il sì dell'utente), Ghini 1988 e la scheda TESS di Padova, De Fine Licht: non aperti in questo giro.
