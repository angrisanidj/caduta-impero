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

### 12.6 Le 44 immagini mandate dall'utente il 7 dicembre 2026 (`src/prove/foto-utente/tavole/`, fuori dal repository; GUARDATE 22, le altre elencate)
L'utente ha scaricato lui i file e li ha messi nella cartella; gli indirizzi sono quelli del suo messaggio. Le misure prese sulle sezioni sono lette sulla scala grafica del disegno, a occhio, su immagini larghe 1568 punti: valgono con mezzo metro o un metro d'errore.

- **Diocleziano, il diagramma quotato di R. Perucchio** (Università di Rochester, «Frigidarium, Grande Aula, comparative geometrical models», 30 ottobre 2008, diapositiva 16; `Perucchio-Diocleziano-diagramma-quotato.jpg`; GUARDATO): quote scritte, in metri: **18,8 dal piano all'imposta dell'arco della sala, 29 fino alla cima del modello della sala**, luce dell'arco 19,6, larghezza della campata del modello 48; sala minore: 12,5 in tutto, 6,8 all'imposta, luce 8,8, larghezza 26,3. È una misura SCRITTA: fissa la scala di Paulin sulla taratura bassa della sezione 12.1. **Quindi per chi costruisce: cima della sala centrale di Diocleziano circa 29-30 m (non 33, e non i 44 del modello), imposta della volta a 18,8 m; il resto della sezione 12.1 va letto coi valori fra parentesi** (natatio 21 m, edicole 29-31 m, tepidario 19 m, calidario 26,5 m con absidi di 15,7 m, colonne 12 m: l'utente riferisce circa 14 m per le colonne di granito della basilica, non letto da noi).
- **Diocleziano, Du Pérac, *Vestigi*, tav. 29** (copia della Fondazione Carisbo; GUARDATA): nel 1575 sale alte coi grandi archi e gli attacchi delle crociere, in piedi fin sopra le imposte, coperte di verde; la didascalia: «sono rimaste in buona parte intiere et più di tutte l'altre che siano in Roma», mentre si costruisce il monastero della Certosa. Conferma la regola: nell'852 il corpo sta in piedi con buona parte delle volte.
- **Diocleziano, Paulin Env 70-04, 70-05, 70-07**: nel pacchetto, non guardati qui (70-06, 70-08 e 70-10 sì: sezione 12.1).
- **Caracalla, J. DeLaine, *Design and construction in Roman imperial architecture: the Baths of Caracalla in Rome*, tesi, Adelaide 1992-93, pp. 554-579 del PDF** (due piante con le tracce delle sezioni e venti mezze tavole, fogli 2-7; GUARDATE le piante in piccolo, le sezioni RR, CC e AA ingrandite). Sono le sezioni RICOSTRUITE di DeLaine, con la scala grafica (0-140 m e 0-210 m; circa 10,4 punti a metro sulle catture). **Sezione RR, sull'asse (calidario, tepidario, frigidario, natatio)**: calidario, cima della cupola 44,5 m fuori e circa 43 m dentro, spalla del tamburo 33,5 m, diametro interno circa 34,5 m (torna coi 35 m di Platner), finestre alte fino a 29 m e archi bassi a 15,5 m; tepidario 24 m (volta a 22,5 m); **frigidario, cima del tetto 33 m, chiave della crociera circa 32 m**, colonne circa 14 m; natatio, muri 23 m, colonne circa 11,5 m, vasca circa 1,5-2 m sotto il piano. **Sezione CC, per il lungo**: frigidario 34 m, colonne maggiori circa 15,5 m; sala con la mezza cupola accanto 26 m; palestra e sue sale 24 m, con colonne di circa 6,5 m al portico. **Sezione AA, la fronte nord-est**: muro della fronte alto 24,5 m, con portali fra colonne (circa 7 m), finestroni di circa 6 x 11 m e finestre ad arco; dietro spuntano la sala (34 m) e la cupola (45 m); la linea tratteggiata dello STATO DI OGGI corre a circa 20-21 m: la fronte è in piedi quasi intera. **PER CHI COSTRUISCE: frigidario 33-34 m (il modello ha il colmo a 40: va abbassato), cupola del calidario 44-45 m, tepidario 24 m, natatio 23 m, palestre 24 m, fronte nord-est 24,5 m.** Blouet (sezione 9) dava la sala a circa 36 m: fra i due si prende DeLaine, che ha la scala sul disegno. Certezza S (ricostruzione) con misure lette.
- **Traiano, M. Nicholls, *Roman Public Libraries* (tesi di Oxford), p. 99 e nota 260** (`Nicholls-Traiano-p99-nota-260.jpg`, LETTA): le due esedre dette biblioteche misurano «29 x 15 m» e sono separate dal giardino da un colonnato; ognuna ha una grande abside al centro con cinque nicchie per parte, e un secondo piano con nicchie un poco più piccole; nota 260 (da Johnson 1984, pp. 111-118): nicchie del piano terra profonde 76 cm, larghe 2,13 m, alte 4,5 m; quelle di sopra uguali ma alte 3,36 m; podio largo 1,15-1,4 m; nota 259: gradini da 17 a 50 cm; che siano biblioteche non è opinione di tutti (Johnson: «meeting hall»). Supera il «riferito, non letto» della sezione 12.5.
- **Traiano, la pianta di Yegül 1992, fig. 154, in Nicholls p. 98** (GUARDATA, con scala grafica 0-100 m): recinto col grande emiciclo su un lato lungo, tre esedre e l'ingresso sul lato opposto, le biblioteche B e L agli angoli del lato dell'emiciclo; corpo con natatio, frigidario, calidario in asse e due palestre. Misurato a occhio sulla scala: recinto circa 340 x 227 m senza l'emiciclo, corpo circa 198 x 182 m. **NON torna coi 289 x 198 m misurati sulla tavola di Lanciani (sezione 2) né coi 280 x 210 di Platner**: chi costruisce la parte A fa decidere ai resti di OpenStreetMap (minimi quadrati sui tre resti nominati nella consegna) e scrive quale delle tre misure regge.
- **Sette Sale** (`Sette-Sale-Sovrintendenza-veduta-e-foto.jpg`, GUARDATA; `…-interni.jpg` no): nove camere parallele su due livelli; in basso una fronte di nove nicchie ad arco, alternate a vani con una finestrella; il muro di fondo è curvo; le porte fra le camere sono sfalsate. Dal messaggio dell'utente (Volpe e Santucci, «Saggi di scavo alle Sette Sale», 2023, fig. 16 a p. 311, non letto da noi): cocciopesto fino a circa 3,65 m sul lato est, livello massimo dell'acqua stimato 3,45 m.
- **Nerone, Giovannoli 1619, libro III, foglio 9** (copia Cicognara; `Giovannoli-Neroniane-III-9.jpg`, GUARDATA): «Terme Neroniane, nel Palagio del Card. del Monte. Parte II. Volto à Mezzogiorno»: due grandi volte affiancate (o mezze cupole) su un pilone comune, e a destra un muro alto con un arco grande; un giardino davanti; a occhio 15-20 m. È la seconda veduta che mancava nella sezione 12.4.
- **Nerone, D. Esposito, fig. 9 a p. 58** (da *Il Senato italiano nelle tre capitali*, 1988, p. 232; GUARDATA, con scala 0-15 m): sotto palazzo Madama i muri romani delle terme (da Lanciani) sono un lungo muro da nord a sud lungo il lato verso San Luigi dei Francesi e una fila di muri da est a ovest all'altezza di San Salvatore in Thermis: le terme sono orientate come l'isolato (nord-sud), cioè come le mette la sezione 5.
- **Pianta marmorea, fotografie di Stanford** (`Forma-Urbis-Traiano-13r`, `-10wxy`, `Agrippa-38`, `Tito-110`; GUARDATE tre): il frammento 38 porta la scritta «[THE]RMAE [AGRIP]PAE» accanto a una sala tonda e a file di ambienti; gli altri sono pezzi piccoli di muri e stanze: senza la scheda di Stanford non danno misure.
- **Hülsen, tavole 1-4**: le stesse della sezione 12.3.

### 12.7 Le altre tavole dell'utente, guardate dopo (7 dicembre 2026)
Stesse avvertenze della 12.6: misure lette a occhio sulla scala grafica (qui circa 5,2 punti a metro: errore di un metro o un metro e mezzo).

- **Caracalla, DeLaine, pianta con le tracce delle sezioni** (pdf 554; la 555 è la stessa con le tracce dei fogli 5-7): corpo lungo circa 214-218 m e profondo circa 119 m, più il calidario che sporge circa 29 m (rotonda di circa 47 m fuori, 35 dentro); nomi delle parti: natatio al centro del lato nord-est, frigidario, tepidario, calidario in asse; due palestre (12E, 12W) col colonnato su tre lati e un'esedra (13); due grandi sale absidate (20E, 20W) e file di sale (19, 21, 22) sul lato del giardino; due scale (18E, 18W). Torna col contorno di OpenStreetMap (225 x 116 m).
- **Sezione AA intera, la fronte nord-est verso la via Nova** (pdf 562-563): un muro alto 24,5 m e quasi cieco al centro (è il fondo della natatio); sulle ali QUATTRO porte, due per parte, ognuna fra due colonne con un arco sopra (torna con le «four entrances» di Platner), finestroni rettangolari alti circa 11 m e finestre ad arco; dietro spuntano il cleristorio del frigidario (34-36 m) con tre finestre termali e la cupola (45-47 m). La linea dello stato di oggi sta a 19-21 m.
- **Sezione FF, la fronte sud-ovest verso il giardino** (pdf 566-567): ali alte 24,5 m, con in basso file di aperture a quattro colonne sotto una trabeazione (9-12 m) e sopra finestre termali a tre luci o grandi finestre a mezzaluna; al centro la rotonda del calidario che sporge, con due ordini di finestroni ad arco (i bassi fino a 13,5 m, gli alti da 16 a 33 m), tamburo fino a 34,5 m, gradoni e cupola fino a 45 m.
- **Sezione KK, un fianco** (pdf 574-575): muro lungo, alto 23,5 m, quasi cieco: tre porte piccole con una finestrella ad arco sopra; verso il giardino un avancorpo a quattro colonne con la finestra termale; oggi in piedi fino a 18-20 m.
- **Sezione JJ, dentro la natatio** (pdf 570-571): il muro verso il frigidario è una facciata a tre ordini di edicole e nicchie fra quattro colonne giganti (circa 17 m), alta 22,5 m; ai lati le scale a più rampe che salgono ai tetti.
- **Sezioni NN, OO, PP, LL, le palestre** (pdf 572-577): portico della palestra con colonne e trabeazione fino a 11-12 m; sala a esedra con la mezza cupola e sale attorno 23-24 m; stanze minori con le crociere a 18 m; un corpo a due piani (colonnato sotto, tre finestre sopra) alto 23,5 m.
- PER CHI COSTRUISCE (Caracalla, parte C): corpo a tetto quasi piano a circa 24 m, da cui escono SOLO il frigidario (33-34 m, tre finestre termali per lato) e la cupola del calidario (45 m, con tamburo a 34,5 m e gradoni); fronte nord-est quasi cieca con quattro porte fra colonne; fronte sud-ovest aperta, con colonne e finestroni; fianchi ciechi. Nell'852, per la regola «in piedi oggi, in piedi allora»: muri esterni in piedi fino a circa 20 m.
- **Diocleziano, Paulin Env 70-07 (restauro, prospetto e sezione)**: prospetto lungo del corpo con campate a timpano e finestre termali, il centro più alto, ai capi le esedre del recinto con la mezza cupola; a occhio, sulla stessa scala della 12.1 corretta con Perucchio: ali fino a circa 21-24 m ai timpani, centro circa 29 m. Sezione in basso: palestra col colonnato, sale a crociera. I fogli 70-04 e 70-05 (stato del 1880), GUARDATI dopo: nel 1880 stanno in piedi INTERE, con le volte, la sala centrale (tre crociere, tre finestre termali per lato, le otto colonne: è Santa Maria degli Angeli), il tepidario a cupola con la lanterna (il vestibolo della chiesa) e una rotonda d'angolo a cupola; le sale accanto alla sala centrale stanno in piedi fino a circa due terzi dell'altezza, senza volte; del calidario restano muri bassi; del muro della natatio un tratto alto con gli archi; del recinto una rotonda d'angolo di mattoni in rovina e un tratto dell'esedra grande su due ordini di archi. Per l'852, con la regola «in piedi oggi, in piedi allora»: sala centrale, tepidario e rotonde d'angolo con le volte; il resto del corpo almeno a due terzi dell'altezza.
- **Traiano, Nicholls p. 101, fig. 13** (da Yegül 1992, fig. 157b: l'Anonimo Destailleur, Berlino, f. 21r): due particolari del settore ovest: un'esedra a semicerchio con nicchie alterne e colonne davanti, e accanto file di stanze e scale. Disegno del Cinquecento, senza scala leggibile: vale per la forma dell'esedra a nicchie.
- **Sette Sale, interni** (Sovrintendenza): «nove ambienti paralleli la cui ampiezza supera i cinque metri di larghezza e va dai 30 ai 40 metri di lunghezza», su due livelli; volte a botte; porte ad arco sfalsate da un muro all'altro; il cocciopesto sale per circa due terzi della parete, fino a una risega sotto l'imposta.
- **Pianta marmorea, frammento 13r** (Traiano): tre linee curve parallele, cioè un tratto di emiciclo con le sue gradinate o muri concentrici; nessuna misura senza la scheda di Stanford.

## 12.8 Seconda ricerca sulle terme (7 dicembre 2026, subagente di sola ricerca; consegna `src/prove/consegne/consegna-ricerca-terme-bis.md`)

Scratchpad: `C:\Users\angri\AppData\Local\Temp\claude\s\505489822650\scratchpad\ricterme2\` (`dl\` scaricati, `img\` ritagli e piante riportate, `txt\` testi, `script\` `sim.py` (similitudine ai minimi quadrati pianta → scena), `warp.py` (pianta deformata sulla scena con griglia di 1 unità e contorni OSM), `crop.py`, `osmw.py` (centri e cerchi dei contorni OSM)). Coordinate di scena come nel resto del fascicolo.

### 12.8.1 Agrippa: Hülsen, *Die Thermen des Agrippa* (Roma 1910), testo LETTO e tavole III e IV RIPORTATE

**Come si è letto.** Le pagine HTML di Heidelberg (`…/diglit/huelsen1910/00NN/text_ocr`) chiedono la verifica «Making sure you're not a bot» e NON sono state aperte. Il testo riconosciuto è servito però dal file METS pubblico del libro (`https://digi.ub.uni-heidelberg.de/diglitData/mets/huelsen1910.xml`, gruppo FULLTEXT), che rimanda a `https://digi.ub.uni-heidelberg.de/cgi-bin/get_ocr.cgi?src=huelsen1910%2FNN` (file ALTO, nessuna verifica): pagine stampate 9-43 scaricate una per una, testo in `ricterme2\txt\huelsen.txt`. Le tavole: `…/diglitData/image/huelsen1910/3/49_Tafel_03.jpg` e `51_Tafel_04.jpg` (3040 x 2398 px, `ricterme2\dl\taf3.jpg`, `taf4.jpg`), la fig. 11 da `…/huelsen1910/2/31.jpg` (`dl\p31.jpg`). Tutto GUARDATO. Traduzione nostra; fra virgolette frasi brevi dell'originale.

**Che cosa dice il testo (pp. 9-35, note 37-43).**
- Le fonti grafiche e il loro valore: la pianta di Palladio della edizione vicentina del 1797 (tav. I) è «zum grössten Teile» una fantasia fatta per analogia con Caracalla, senza badare ai resti (p. 13; nota 7: Palladio vi mette ai lati del Pantheon quattro sale a colonne per parte «die ausser ihm Niemand gesehen hat»). Valgono invece tre testimonianze indipendenti che concordano: il rilievo di Baldassarre Peruzzi (Uffizi 456; Hülsen dimostra che il foglio ha l'EST in alto, non il nord, pp. 18-20, e lo conferma il foglio Uffizi 642 di Sallustio Peruzzi con «setentrione grad. XV»); il frammento della pianta marmorea trovato nel 1900 davanti alla basilica Giulia con «[TH]ERMAE [AGRIP]PAE» (scala 1:250, p. 18); e il rilievo autografo di Palladio della collezione Devonshire (vol. IX, f. 14 verso: la Ciambella, le sale a ovest e, «als wirkliche Aufnahme», la grande sala di mezzo con la scritta «la nave di mezo de fora di muri longa piedi …», cifra illeggibile nel testo riconosciuto; nota 10). La tav. III è la combinazione delle tre; Hülsen avverte che la sala D è «nur eine Möglichkeit» e che per la parte sud-ovest segue solo la pianta marmorea (pp. 24-25).
- **Rotonda** (la Ciambella): sala di attesa e di conversazione da cui si raggiungono tutte le altre (paragone con le piccole terme di Villa Adriana); NON è il laconico: «nach Breite und Höhe» troppo grande per essere scaldata (pp. 23-24). Nel Cinquecento «el tondo» o «lo torrione», dal medio Cinquecento «Arco della Ciambella» (p. 11).
- **A**: il caldario, sala oblunga «er. 17 m. (46 ½ F.) breit und (mindestens) doppelt so lang», divisa da due spezzoni di muro in un vestibolo e una sala principale; il suo asse NON coincide col diametro est-ovest della rotonda ma sta «etwa 3 Meter nordwärts» (pp. 17-18); sporge a sud-ovest oltre le sale vicine; tre grandi vasche sui lati (la pianta marmorea); il racconto di Flaminio Vacca (casa all'angolo nord-est fra via dell'Arco della Ciambella e via di Torre Argentina): nicchione foderato di tubi di terracotta, pavimento di marmo su suspensurae, «quattro colonne di granito, ma non molto grandi» (p. 22).
- **B e C**: a nord e a sud del caldario, uguali, larghe 11 m; B comunica col caldario, C no; corridoi a gomito verso la rotonda; B e il «mittelgrosse Saal G» a sud della Ciambella sono i tepidari, C forse il laconico (pp. 22-24). La parete di fondo semicircolare di B aveva cassettoni a tre file, quadrati e a rombo (Sangallo, Uffizi 3973; nota 11).
- **H, J, L, M**: due sale aperte a ovest (H lunga, J quadrata con il vano L dietro) su un corridoio M «der sich von der Ciambella bis zur südlichen Apsis des grossen Mittelsaales hinzieht» (p. 24).
- **D, E, F**: D sala lunga con una nicchia grande a est e colonne a ovest, crociera (Palladio); la pianta marmorea dà invece un vano largo il doppio della profondità con davanti un cortile e una vasca quadrata; E un cortile con la vasca nel mezzo; F corridoi lunghi e stretti attorno, spogliatoi, «einstöckig … mit flachem Dach», a cui si saliva per una scala all'angolo sud-ovest del caldario (pp. 25-28, nota 13). Paragone: le terme del campo di Lambesi.
- **Estensione** (pp. 28-30): asse lungo dell'edificio = asse del Pantheon, cioè il diametro nord-sud della Ciambella; fronte ovest parallela a circa 50 m dall'asse; per simmetria la fronte est cadrebbe «etwas jenseits» di via dei Cestari; fra lì e il Serapeo restano 100-150 m, occupati da altro (la Villa publica, il grande edificio «M… GRI… VLI…» della pianta marmorea): «Für einen grossen Garten oder Xystus der Thermen bleibt hier kein Platz». Limite sud: sulla pianta marmorea 87,5 m dall'asse est-ovest della Ciambella; per i resti dei Pompeiani 20 m a nord del corso; nella tav. IV Hülsen sceglie **75 m a sud del centro della Ciambella**. Il blocco originale di Agrippa: «100 zu 80 oder höchstens 100 zu 120 m» (p. 30).
- **L'aspetto** (p. 32 e fig. 11): ogni sala col suo tetto, altezze diverse e irregolari, come un bagno turco (citando Winnefeld per Villa Adriana); la fig. 11 (disegno di G. Tognetti, «von Südwesten gesehen», GUARDATA): la rotonda alta con un tamburo liscio e una cupola bassa con l'occhio, che sovrasta tutto; attorno sale con tetti a due falde di altezze diverse; il caldario con una fronte a tre finestre e un colonnato; i corridoi F bassi, a tetto piano, con una fila di finestrelle; il cortile E con la vasca; davanti il recinto. È una ricostruzione dichiarata («wenigstens ein allgemeines Bild»).
- **Stagno, bosco, Euripo** (pp. 32-33): lo stagno e i giardini (Ovidio: «Stagnaque et Euripus Virgineusque liquor») stanno «westlich vom eigentlichen Thermengebäude» (sole del pomeriggio; nessun grande resto monumentale fra Sant'Eustachio e il corso, tranne uno; molte vasche di granito e di porfido per fontane trovate a sud di Sant'Eustachio); quando Nerone costruì le sue terme a nord-ovest del Pantheon, i giardini di Agrippa servirono da xysto per tutte e due. Stagno ed Euripo servivano da bagno freddo all'aperto: per questo dentro l'edificio mancano grandi frigidari. La forma e il contorno dello stagno NON sono dati: nella tav. IV ci sono solo i nomi «NEMVS THERMARVM / STAGNVM AGRIPPAE» fra il Pantheon e la Porticus Boni Eventus.
- **La grande sala fra Pantheon e terme** (p. 33): «die grossartigen Säle, welche das ursprüngliche Laconicum des Agrippa mit dem Pantheon verbinden», sale di riunione; uso preciso ignoto.
- **Uso e fine** (pp. 33-34): restauri di Domiziano, Adriano e «noch in der Mitte des vierten Jahrhunderts» (Costanzo e Costante); **374**: il prefetto Claudio costruisce «porticum … ingentem lavacro Agrippae contiguam, Eventus Boni cognominatam» (Ammiano 29, 6, 17; nota 15), che rimpicciolisce l'area, «nur an der Westseite» c'è posto (capitelli corinzi trovati là, alti quasi 2 m); le terme restano in uso: Sidonio Apollinare, un secolo dopo Graziano, le nomina fra le meraviglie di Roma; fine del VI secolo: il prete Giovanni consacra un oratorio nella sua casa «iuxta thermas Agrippianas», nel **599** Gregorio Magno lo dà a un monastero di monache: è l'ultima volta che compare il nome. Nel XIV secolo (forse prima) i calcarari: «la Calcarara, Calcararium» fra le Stimmate e via delle Botteghe Oscure (p. 10). Nota 15: i resti trovati nel 1883 a sud delle Stimmate («sale rotonde, absidate, tricore») si adattano più a un edificio paleocristiano che a uno antico: forse il monastero del 599 (domanda di Hülsen).
- NON dice: altezze in metri (nessuna), materiali delle facciate, porte verso le vie.

**Riporto della tav. IV (1:3000) sulla scena.** Tre punti: centro della rotonda del Pantheon sulla tavola (2348; 710,5) → (-70,14; -66,78) (cerchio sui 23 punti della rotonda di OSM, relazione 3374342, già nella sezione 5); centro della Ciambella (2350,5; 1276,2) → **(-68,74; -48,39)**, cerchio adattato a parte alle due facce dei due pezzi di muro di OSM (relazione 6596512: faccia interna raggio 11,0 m, esterna 14,9 m, centri a 0,1 m l'uno dall'altro; il «(-68,8; -49,26)» della sezione 6 era il centro dei soli pezzi d'arco, a nord del centro vero); chiesa delle Stimmate, centro del contorno rosso (2512; 1462) → (-62,84; -42,59) (OSM 125566927). Similitudine libera: 3,047 px/m, rotazione −4,36°, resti **0,4 / 1,1 / 0,8 m** (`ricterme2\dl\p4.json.tr.json`; riportata `img\t4-scena.png`, `img\t4-mittel.png`). La tavola è girata di circa 4,4° rispetto al nord: Hülsen la disegna con l'asse del Pantheon verticale (l'asse del Pantheon di OSM, dal centro della rotonda al mezzo della fronte del pronao, devia di 3,5°). Controlli: i contorni OSM delle vie (via della Palombella, via dell'Arco della Ciambella, via di Torre Argentina, via dei Cestari) cadono sulle vie rosse della tavola. **Incertezza 2-3 m.**

**Riporto della tav. III (1:1000) sulla scena.** Scala dalla scala grafica: tacche di 10 e 100 m a 1855 e 2708,5 px → **9,483 px/m** (1:1000 a 241 dpi). Rotazione quella della tav. IV (−4,36°: la pianta ha l'asse nord-sud della Ciambella verticale, come la IV). Traslazione: centro della rotonda sulla tavola (2407,5; 821,5) (diametro interno 233 px = 24,6 m) → (-68,74; -48,39). Riportata `img\t3-scena.png` (insieme, con OSM) e `img\t3-scena-nord.png` (parte nord, 95 px per unità). Controlli: via dell'Arco della Ciambella (OSM) passa sul centro della rotonda, come nella tav. IV; il lato ovest disegnato (corridoio F) cade su via di Torre Argentina (x ≈ -74). **Incertezza 3-5 m** (un punto solo più la rotazione presa dalla IV; misure lette a occhio sulla pianta riportata, ±0,2 unità).

**Per chi costruisce (tutto da Hülsen; P = misurato sulle tavole riportate, L = letto nel testo; la pianta è una ricostruzione di Hülsen sulle tre fonti, con D e la parte sud-ovest dichiarate incerte da lui).**

| Parte | Dove (scena, unità) | Misure | Certezza |
|---|---|---|---|
| asse lungo del complesso | per (-68,74; -48,39), girato come il Pantheon: andando a sud piega a est di 4,4° (ry ≈ -0,076 se il nord locale è lungo l'asse) | — | L, P |
| rotonda (Ciambella) | centro (-68,74; -48,39) | luce interna 24,6 m (tav. III; Platner 25; OSM faccia interna 22 m), muro con nicchie fino a circa 30-31 m fuori tutto; otto nicchie piccole nello spessore | P, L |
| due grandi esedre a est | centri circa (-66,7; -49,25) e (-66,7; -46,95), si toccano in un pilone a x -67 … -66 | raggio circa 9 m; aperte a nord e a sud («nach Norden resp. Süden offene Nischen»); punta est del gruppo a x ≈ -65,0 | P, L |
| sala quadrata a nord della rotonda | x -69,95 … -68,1; z -52,0 … -50,55 (dentro), vestibolo fino a z -50,1 | 18,5 x 14,5 m | P |
| abside sud della grande sala | U aperta a nord, x -70,0 … -68,0, z -53,5 … -52,5 | — | P |
| **A, caldario** | sala x -71,0 … -70,05, vestibolo x -72,0 … -71,0, avancorpo con abside a ovest fino a x ≈ -73,6; z -49,75 … -47,9 (asse 3 m a nord del diametro della rotonda) | 17-18 m per almeno 34 m | L, P |
| B (tepidario) | x -71,5 … -70,1; z -50,8 … -49,7; nicchia a ovest fino a x -72,1 | 11 m nord-sud | L, P |
| C (laconico?) | x -71,4 … -70,05; z -47,7 … -46,7 | 11 m | L, P |
| G (tepidario) | x -69,05 … -67,5; z -46,35 … -44,9 | 16 x 15 m | P |
| D | x -70,9 … -69,2; z -46,35 … -44,9, nicchia a est, colonne a ovest, crociera | — | P (Hülsen: «nur eine Möglichkeit») |
| H, J, L | H x -73,1 … -70,7, z -51,95 … -50,95; J x -73,1 … -71,7, z -53,5 … -52,1 (crociera); L x -71,3 … -70,7, z -53,5 … -52,1 | — | P |
| corridoio M | x -70,6 … -70,0, da z -53,7 alla rotonda (z -50,8), con una crociera a z -52,1 … -51,0 | largo 6 m | L, P |
| cortile E con vasca | cortile circa x -73,0 … -69,9, z -45,0 … -41,8; vasca x -72,2 … -71,0, z -44,4 … -43,6 | — | P (dalla pianta marmorea) |
| corridoi F | ala ovest x -74,1 … -73,4, z -47,3 … -40,8 (65 m); ala sud x -75,2 … -71,8, z -40,4 … -39,9; file di stanzette fra x -73,2 e -70,8, z -43,4 … -40,9 | a un piano, tetto piano | P, L |
| fronte ovest | x ≈ -73,8 … -74,1 (sulla linea di via di Torre Argentina) | «er. 50 Meter» dall'asse | L, P |
| fronte est | x ≈ -63,7 (per simmetria, oltre via dei Cestari) | — | L (ipotesi di Hülsen) |
| limite sud | z ≈ -40,9 (75 m dal centro della Ciambella, scelta di Hülsen; la pianta marmorea darebbe -39,6) | — | L |
| **grande sala fra Pantheon e terme** (tav. IV) | sala interna x -70,13 … -68,63, da z -59,9 a -53,0, coi due capi semicircolari; muri esterni x -70,42 … -68,13; a nord si attacca alla fila di tre sale (z -61,9 … -60,2) dietro la sala di via della Palombella (z -64,0 … -62,0, x -72,3 … -67,2, con l'abside a nord, Platner: 45 x 19 m) | interno circa 15 x 69 m, fuori circa 23 x 75 m | P (disegnata a linea sottile, cioè ricostruita; l'abside sud in nero, cioè resto) |
| stagno e bosco | a ovest delle terme, fra il Pantheon e la Porticus Boni Eventus; nella tav. IV i nomi stanno fra x -84 e -77, z -62 … -54 | contorno NON dato | L (posto), S (forma) |
| Porticus Boni Eventus (dal 374) | tav. IV: scritta verticale lungo x ≈ -89 … -87, da z -60 a -46 | — | L (Ammiano), P (posto del nome) |
| altezze | nessun numero; la rotonda è la più alta, cupola bassa con occhio; le altre sale a tetti a due falde di altezze diverse; i corridoi F bassi a tetto piano | — | S (fig. 11 di Tognetti) |

**Contro il modello** (sezione 6): il modello ha la rotonda a (-68,8; -50,2): va portata a (-68,74; -48,39), **18 m più a sud**; manca la grande sala lunga fra Pantheon e terme (sta dove il modello ha la piazza e la via a sud del Pantheon); la rotonda va lasciata intera nell'852 (Giovannoli 1616 la mostra ancora a metà in piedi; sezione 12.4). Stato: in uso almeno fino al 599 (nome ancora vivo; Hülsen pensa che le terme restino in uso dopo il 374 e che Sidonio le veda in funzione), poi la calcara: il «cava dal 650» del modello regge; ma la data del «abbandonato dal 537» è nostra (acquedotti).

**Buchi.** Il contorno dello stagno (nessuna fonte letta lo disegna); le altezze (nessuna misura); la cifra della lunghezza della grande sala nel rilievo di Palladio (riconoscimento del testo illeggibile; la fig. 13, p. 41, `…/huelsen1910/2/41.jpg`, GUARDATA in `ricterme2\dl\p41.jpg`, è una fotografia del foglio di Palladio troppo piccola per leggere le cifre: si vede però che le due esedre a est della Ciambella hanno una fila di colonne sull'apertura, e la grande sala di mezzo a nord con due file di colonne lungo i lati). Per chi costruisce, le misure delle sale bastano.

### 12.8.2 Palladio nell'edizione di Bertotti Scamozzi (1785): le altezze di Tito e di Traiano (GUARDATE)

archive.org `gri_33125011161524`, `https://archive.org/download/gri_33125011161524/page/n<foglio>_w1500.jpg` (2000-2160 x 3000 px). Le tavole sono pieghevoli: ognuna sta su due fogli affiancati, che sono stati incollati (`ricterme2\img\pal-59-60.jpg`, `pal-67-68.jpg`, `pal-63-64.jpg`, `pal-95-96.jpg`, `pal-43-44.jpg`, con le ridotte `-v.jpg`; ritagli `img\vi-sx.jpg`, `vi-dx.jpg`, `vi-scala.jpg`, `viii-sx.jpg`, `viii-cd-dx.jpg`). Tavole d'alzato e di pianta, coi fogli: II Agrippa (43-44), IV Nerone (51-52, non scaricata), **VI Tito (59-60)**, **VII Traiano pianta (63-64)**, **VIII Traiano alzati (67-68)**, X Caracalla (75-76, non scaricata), XII Diocleziano (83-84, non scaricata), XIII spaccato prospettico di Diocleziano (88, miniatura), **XV Costantino (95-96, vedi 12.8.3)**. Il testo di Bertotti Scamozzi per queste tavole (letto nell'OCR della prima ricerca, `ricterme\dl\pal\testo.txt`) NON dà altezze: le dicono solo le cifre scritte sui disegni.

**Come si sono lette le altezze.** Gli alzati NON hanno scala grafica: hanno cifre in piedi vicentini (1 piede = 0,357 m) scritte accanto a colonnine di quote verticali e sotto alcune larghezze. Si è tarata la scala del disegno con una larghezza scritta e si sono confrontate le altezze misurate con quelle scritte: tornano entro il 10% (Bertotti Scamozzi avverte che le cifre di Palladio non sempre seguono la scala). **Sono altezze di una RICOSTRUZIONE di Palladio** (Cinquecento), disegnata su ruderi che in parte stavano in piedi; valgono come ordine di grandezza (certezza S con misura letta).

**Tito (tav. VI, «Terme di Vespasiano»; sono le terme di Tito, vedi sezione 1).** Tre sezioni (a, b per traverso del corpo; c per il lungo, dall'ingresso alla scala). Taratura: la sala centrale della sezione c è larga «45» piedi su 154 px → 3,42 px per piede.
| Parte | Cifra scritta | Misurata sul disegno | In metri | 
|---|---|---|---|
| sala centrale (sez. c, a, b), chiave della volta | b: «P. 68» | 67-73 piedi | **24-26 m** |
| sale laterali con le esedre a colonne (sez. a) | «P. 54», «P. 45» | 50-54 | **16-19 m** |
| corpi bassi ai lati (sez. a) | «P. 30», «24», «22» | 26-30 | 8-11 m |
| portici delle palestre, ad arcate (sez. b) | «P. 22 4» (22 piedi 4 once), «P. 21», «P. 23» | 23 | **7,5-8 m** |
| sale minori (sez. b) | «P. 50», «P. 27» | 39-50 | 10-18 m |
| fronte d'ingresso (sez. c, a sinistra) | «22», «8½» (larghezze) | altezza circa 25 piedi | 9 m |
| corpo verso la scala (sez. c, a destra) | «P. 33» | 36 | 12-13 m |
| **scala verso il Colosseo** (sez. c) | «Per. 22» (il cortile) | dal piano del cortile al piede: due rampe di circa 23 piedi l'una, con un ripiano coperto da un corpo ad archi (circa 10 m) fra le due e un arco in fondo | **dislivello circa 47 piedi = 16,7 m** (Platner 18, Lanciani 17,5: tornano); prima rampa lunga circa 15 m, seconda circa 17 m, pendenza circa 30° |
- La sezione a mostra un secondo piano (finestre sopra le sale) e tetti a due falde sopra le volte: Bertotti Scamozzi ne deduce un secondo piano.

**Traiano (tav. VII pianta, tav. VIII alzati, «Terme di Tito»: sono le terme di Traiano, vedi sezione 1).** Pianta (fogli 63-64, intera): recinto rettangolare con i lati nel rapporto 1,37 (Platner 280 x 210 = 1,33); il corpo occupa circa sei decimi della larghezza; esedra-teatro a gradinate al centro di un lato lungo; ai due angoli dello stesso lato esedre a nicchie (N) con scale; sull'altro lato lungo, fuori del rettangolo, due gruppi d'angolo con un'esedra a gradini (R, N) e sale ellittiche (S); nel corpo due rotonde (C, D, i «Tempj rotondi»), due palestre a colonne (E) con un'esedra (U), la fila delle sale M a colonne. Alzati: quattro sezioni (a-d). Taratura: la rotonda della sezione c, larga «72» piedi, misura 174 px → 2,42 px per piede.
| Parte | Cifra scritta | Misurata | In metri |
|---|---|---|---|
| sala centrale a crociera, colmo del tetto (sez. a, b) | — | circa 94 piedi | **circa 33,5 m** |
| rotonde («Tempj rotondi», sez. c), cima della cupola | larghezza «72» | 88-91 piedi | **31-32,5 m**, diametro 25,7 m |
| grandi esedre del recinto a mezza cupola (sez. d, a) | «82», «79», «68», «66» | 82-87 | **24-29 m** (68 piedi all'imposta = 24 m, 82 in cima = 29 m) |
| muro del recinto / portico fra le esedre (sez. c, d) | «40»-«41» circa | 40-41 | **14,5 m**, con arcate aperte nella sez. d |
| corpo a tre piani del recinto (sez. b, ai capi) | «P. 25», «30» | 45 sopra il piano, più un piano ad archi sotto | 16 m sopra il giardino, più un piano basso |
| palestre, portici | — | circa 23-25 | 8-9 m |
- Bertotti Scamozzi (testo): colonne dei peristili ioniche, alte 9 diametri; le rotonde «alte … una larghezza e ½» (la cifra misurata dà 1,26 larghezze fino alla cima: le parole e il disegno non tornano del tutto).

**Agrippa (tav. II, fogli 43-44, guardata in piccolo).** È l'alzato della pianta di fantasia della tav. I (Hülsen: «Phantasiegebilde», sezione 12.8.1): NON usarla.

**Per chi costruisce.** Tito: sala centrale 24-26 m, sale con le esedre 16-19 m, portici delle palestre 8 m, corpi bassi 8-11 m; la scala in due rampe con un ripiano coperto, 16,7 m di dislivello. Traiano: sala centrale circa 33 m al colmo, rotonde circa 32 m, esedre del recinto 24-29 m, recinto 14,5 m. Il modello oggi ha Tito con «sala 28 m, base 16 m» (sezione 1): la sala va abbassata a circa 25 m.

### 12.8.3 Costantino: alzati di Palladio e vedute di Du Pérac (GUARDATI)

**Du Pérac, *I vestigi dell'antichità di Roma* (1575), su Wikimedia Commons, pubblico dominio** (trovate con la ricerca nei file «Dupérac vestigi Costantino»; serie «Peracvestigi1575NN.jpg», 1200 px; scaricate in `ricterme2\dl\perac32.jpg`, `perac33.jpg`; Gallica non serve):
- `File:Peracvestigi157533.jpg` = **tavola 32** (numero inciso «32»): «Vestigij delle Terme di Constantino nel monte quirinale dalla parte che guarda verso Libecchio» (sud-ovest): «per esser molto ruinati non vi si vede adornamenti ma solo grandissime muraglie et stanze»; «nel giardino del Ill.mo Card. de Vercelli»; dopo il disegno «vi si sono fabricate case et granari». CHE COSA STA IN PIEDI NEL 1575: al centro un grande vano curvo alto (una rotonda o un'abside, aperta per metà) con due ordini di buche pontaie e un finestrone ad arco in alto, davanti un cumulo di macerie con blocchi; ai lati due corpi lunghi di sale a più piani, con grandi arcate cieche, finestre e porte, tagliati in alto senza volte; a destra sale con le volte a botte sfondate. Altezze, a occhio sulle figure in primo piano (un uomo circa 55 px): corpi laterali circa 5-8 altezze d'uomo, **9-14 m**; il vano centrale circa 10-12, **17-20 m** (la prospettiva rende la stima incerta, F). Con Giovannoli 1616 (sezione 12.4, «20-25 m») dà l'ordine di grandezza.
- `File:Peracvestigi157532.jpg` = **tavola 31**: «Parte del monte Quirinale che guarda verso Ponente dove si vede nel segno A gli vestigij di due grandissime scale per salire dal piano alla somità del monte, dove erano diversi edifitij; nel segno B vi si vede vestigij del Tempio del Sole»; il grande frontone sopra la torre è «il frontone di Nerone». Le «due grandissime scale» sono a ovest, verso il Campo Marzio, e Du Pérac le lega al tempio del Sole (cioè le «SCALAE» che Lanciani, tav. 16, disegna accanto al «T. SOLIS», a ovest del vicus Corneliorum: sezione 7). **Quindi la «magnificent flight of steps» che Platner dà alle terme di Costantino NON è disegnata separata da nessuna fonte guardata**: le sole scale grandi viste nel Cinquecento sul fianco ovest del Quirinale sono quelle del tempio. Per chi costruisce: non disegnare una seconda scalinata per le terme; se si vuole l'ingresso ovest di Platner, un tratto d'accesso dalle «scalae» del tempio verso il lato ovest delle terme, dichiarato schema.

**Palladio, Bertotti Scamozzi tav. XV, alzati e sezioni (fogli 95-96, `ricterme2\img\pal-95-96.jpg`, ritaglio della sezione d `img\xv-d.jpg`).** Taratura: «23 : 4» piedi (23 piedi e 4 once) su 90 px → 3,86 px per piede. Ricostruzione di Palladio (S con misure lette):
| Parte | Cifra scritta | Misurata | In metri |
|---|---|---|---|
| rotonda (la «B» della pianta, tav. XIV), cima della cupola | «83», «45½», «36», «35» | 82 | **29-30 m**; diametro interno circa 61-66 piedi, 22-23,5 m; nicchie a colonne alte 35-36 piedi (12,5-13 m) |
| sala centrale a crociera (sez. d, a) | «84» scritto in verticale nella sala | 67 piedi alla cornice, circa 82 al colmo (sez. a) | **24 m alla cornice, circa 29 m al colmo** |
| sale laterali (sez. a) | — | circa 48 | 17 m |
| semicerchio davanti (sez. d, a destra): arcate fra pilastri | «12½», «7.2» (luce e pilastro) | arcate alte circa 21 piedi | **7,5-8 m**, luce 4,5 m |
| sala a tre campate con colonne ai capi del semicerchio | — | circa 45 | 16 m |
| stanza in fondo al semicerchio | «20» | 20 | 7 m |

**Pianta con scala.** La sola pianta con scala riportata resta Lanciani tav. 16 (sezione 7, incertezza 12-15 m); la tav. XIV di Palladio (foglio 92, guardato dalla prima ricerca) non ha una scala grafica. NON letti: la legenda di Bertotti Scamozzi per la tav. XIV (non trovata nell'OCR alla riga della tavola: solo «TAVOLA XIV. Pianta»).

**Per chi costruisce.** Rotonda circa 29 m, sala centrale 24 m alla cornice e 29 al colmo, sale laterali 17 m, il semicerchio davanti all'ingresso nord un portico di arcate basso (8 m) con due sale più alte (16 m) ai capi; nell'852 i muri in piedi alti 9-20 m senza volte (Du Pérac 1575).

### 12.8.4 Le terme che il modello non ha (aggiunta alla sezione 8)

- **Deciane**: GUARDATA la pianta di Palladio pubblicata da Lanciani, *Ruins and Excavations*, fig. 210, p. 543 («Palladio's Plan of the Thermae Decianae», «Palladio Devonshire. Portfolio XV. sheet 81»; archive.org `cu31924028273997`, foglio 612, `ricterme2\dl\rae612.jpg`): due ali simmetriche separate da uno spazio vuoto nel mezzo (dove Palladio scrive a mano una nota illeggibile: la sala centrale non disegnata), in ognuna una sala a crociera (cifre «p 39», «p 26 ½»), una sala quadrata con quattro nicchie curve agli angoli e lati («p 35»), file di stanze minori («p 29», «p 19», «p 14»), una fronte a colonne su un lato (otto colonne isolate davanti a due sale con un'abside). NESSUNA scala grafica e nessuna freccia del nord: le cifre sono piedi vicentini. Con Platner («about 70 by 35 metres», fra Sant'Alessio e Santa Prisca, nella vigna Torlonia, sui muri sotto il casino) basta per la misura e la sequenza delle sale, NON per il posto preciso né per il verso: servirebbe la tav. 34 della Forma Urbis di Lanciani (su Commons, non scaricata in questo giro: «Rodolfo Lanciani - Forma Urbis Romae - Tavola 34.jpg»). Verdetto: **si può mettere solo dopo aver riportato la tav. 34**; prima no.
- **Sura, Commodiane, Severiane, Septimiane**: nessuna fonte nuova letta in questo giro; vale il verdetto della sezione 8 (Sura: posto sì, forma solo coi frammenti della pianta marmorea; le altre: non basta per disegnarle).
- **Elena, altezze**: non cercate in questo giro (la tav. XVII di Palladio è una pianta senza alzati; nessun alzato delle terme di Elena nelle fonti guardate).

### 12.8.5 e 12.8.6 NON fatti (tempo finito)

- DeLaine, le mezze tavole non ancora lette (`src/prove/foto-utente/vedi/dlc-564.jpg`, `dlc-568.jpg`, `dlc-572.jpg` e le metà alte di `dlc-562`, `566`, `570`, `574`): non guardate. Restano da leggere per tepidario, sale 13, 20, 21-22 e scale di Caracalla.
- Buchi piccoli: la frase letta con l'altezza delle colonne o della volta di Santa Maria degli Angeli, la misura del recinto di Traiano in una terza fonte con scala, il tentativo su Stanford: non fatti.

### 12.8.7 Controllo a campione della sessione principale sulla 12.8 (7 dicembre 2026)
- Rotonda di Agrippa: nel codice `termeagrippa` ha il centro del monumento a (-68,78; -49,23) e la rotonda, secondo la sezione 6, a (-68,8; -50,2). Le due ricerche danno per il centro vero (-68,7; -49,3) dalla tavola di Lanciani e (-68,74; -48,39) dai due pezzi di muro di OpenStreetMap: 9 m fra loro. Chi costruisce prende il centro dai muri di OpenStreetMap e lo dice; lo spostamento è di 9-18 m verso sud.
- Du Pérac su Wikimedia Commons: il file `Peracvestigi157533.jpg` esiste (controllato l'indirizzo, non riguardata l'immagine).
- Lanciani 1895 e Palladio concordano sulla scala di Tito (17,5 e 16,7 m): torna con la sezione 12.2.
- AVVERTENZA SUL TESTO DI HÜLSEN: le pagine `text_ocr` di Heidelberg hanno chiesto al subagente una verifica; il testo è stato letto dal servizio del testo che la biblioteca pubblica nel file METS del libro (un'interfaccia fatta per i programmi), senza risolvere alcuna verifica. Dal pannello del browser della sessione le stesse pagine si aprono senza verifica. Le misure di Hülsen qui sopra non sono state rilette dalla sessione principale: prima di costruire Agrippa va riletta almeno la pagina delle misure della sala A.
- I punti 5 e 6 della consegna non sono stati fatti: restano le mezze tavole interne di DeLaine (sul disco), l'altezza letta di Santa Maria degli Angeli, la terza misura del recinto di Traiano, Stanford.

## Letture del 9 dicembre 2026 (fonti aperte)

Scritta il 9 dicembre 2026 da un subagente di sola lettura e misura (consegna `src/prove/consegne/consegna-letture-fonti-aperte.md`). Nessun file di codice toccato. File di lavoro: `src/prove/ricterme-w/` (ritagli `z562-*.png`, `c564-dd.png`, `c566-ff.png`). Valgono sopra le sezioni precedenti dove le contraddicono.

### E1. Caracalla: le mezze tavole di DeLaine non ancora guardate (catalogo E1)

**Fonte.** J. DeLaine, tesi di Adelaide (le tavole poi in *The Baths of Caracalla*, 1997), pp. 554-579 del PDF dell'utente: le immagini ridotte `src/prove/foto-utente/vedi/dlc-562.jpg` … `dlc-574.jpg` (ciascuna è un foglio intero, le due metà affiancate e in parte sovrapposte) e gli originali a piena risoluzione in `src/prove/foto-utente/tavole/DeLaine-sezioni/DeLaine-Caracalla-pdf-554.jpg` … `579.jpg`. **Guardate**: le due chiavi delle sezioni (pdf-554, «Section key. Sheets 2, 3, 4»; pdf-555, «Sheets 5, 6, 7»: pianta con i numeri delle sale e le tracce A-R), `dlc-564` (sezione DD e metà alta della successiva), `dlc-568` (foglio 4), `dlc-572` (foglio 5, sezione MM), le metà alte di `dlc-562` (sezione AA e la precedente), `dlc-566` (sezioni EE e FF), `dlc-570` (HH e JJ), `dlc-574` (LL e KK); a piena risoluzione la sezione FF (pdf-566) e il centro della DD (pdf-564).

**Scala.** Sul foglio 3 a piena risoluzione (pdf-566) la barra porta le cifre «10 0 50 100»: 0 a 306 e 50 a 825 punti del ritaglio ridotto a 0,5204, cioè **19,93 px/m sull'originale** (le tacche ogni 10 m: 103,8 punti ridotti, scarto fra le tacche sotto l'1 %). Sulle immagini `dlc-*` (un foglio intero in 1568 punti) le tacche da 10 m misurano 51,6 punti (fogli 2-3, `dlc-562`, `566`: **5,16 px/m**) e 50,6 punti (fogli 4-6, `dlc-570`, `574`: **5,06 px/m**). Riscontro: la cupola del calidario risulta alta **45-46 m** in quattro sezioni diverse (DD 45,9; FF 45,5; MM 45,5; KK 44,9), come nella sezione RR letta il 7 dicembre (44,5 m): la scala torna. Misure a occhio sulle immagini, ± 3 punti, cioè **± 0,6 m** sulle `dlc`, ± 0,2 m sugli originali.

**Le tracce delle sezioni sulla chiave** (pdf-554 e 555, guardate): FF corre per il lungo nella fila sud-ovest, attraverso le sale **19, 20, 21, 22** (E e W) e il calidario; DD corre per il lungo attraverso **11, 18 (la scala), 17, 16 e il tepidario**; MM è di traverso per **21W, 18W, 17W, 13W, 3W**; JJ è di traverso per la fila nord-est (6, 5, 4, le stanze **c** e **d** con le scale, 1, la natatio); OO di traverso per **20W, 12W, 5W**; KK è l'esterno del lato corto. Le scale disegnate in pianta sono **quattro**: due nelle stanze 18E e 18W (accanto a 17 e 21) e due nelle stanze **c** e **d**, contro la fronte nord-est, ai lati del gruppo 3.

**Misure (altezze sopra il piano delle sale; ricostruzione di DeLaine, certezza S, misure lette).**

| Parte | Sezione | Misura | Valore |
|---|---|---|---|
| **Tepidario** | DD, originale (18,44 punti a metro sul ritaglio) | estradosso della copertura (fascia tratteggiata in cima) | **24,3 m** |
| | | chiave della volta all'interno | **22,9 m** |
| | | colonne fino al capitello | **12,9 m** |
| | | vasche: il pavimento scende di circa | **1,5 m** (gradini disegnati) |
| Sale 16-17 accanto al tepidario | DD | cima del muro | 24,1 m |
| Sala a ovest nella DD (11 o 18) | DD | volta, dentro / fuori | 20,5 / 22 m; un piano intermedio a circa 14,5 m |
| **Sale 19, 20, 21, 22** (fila sud-ovest) | FF, originale (10,37 punti a metro sul ritaglio) | cima del muro (tetto) | **24,1 m** |
| | | lunette delle sale 21 e 22: chiave dell'arco | 21,5-22 m (imposta a 13,3 m) |
| | | finestre a tre luci delle sale 19 e 20 (sopra la trabeazione) | fino a 19,9 m |
| | | colonnati sui lati lunghi: colonne | **8,5 m**, trabeazione a 12,5-13 m |
| | | stato di oggi (linea tratteggiata) | 20,5-23 m: muri in piedi quasi interi |
| **Sala 13** (esedra) e dintorni | MM, `dlc-572` (5,1 px/m) | estradosso della grande volta a botte | **26 m**; dietro, il frigidario in alzato a 34 m |
| Sala 21W in MM | MM | cima | 25 m |
| Fila nord-est (gruppo 3) | MM | cima | 24 m, con un piano intermedio |
| **Scale nelle stanze c e d** | JJ, `dlc-570` (5,06 px/m) | quattro rampe dal piano fino al tetto | **22,3 m**; cima dei muri 23,3 m |
| Fila sud-ovest | DD, `dlc-564` | cima delle ali | 24,2 m; un solaio a 13 m |
| Calidario | DD, FF, MM, KK | cima della cupola / tamburo | 45-46 m / 34-40 m |
| Lato corto (KK) | `dlc-574` | muro esterno | 24,1 m; dietro, un corpo a 33,4 m |

**Che cosa NON c'è su queste tavole** (guardate tutte e sette): la **quota del giardino**, le **cisterne** (64 o 82 camere) e le **scale della fronte verso il recinto**: nessuna sezione le attraversa. Restano buco (servono le altre tavole del libro del 1997, non sul disco). Le scale «della fronte» che si vedono sono quelle interne c e d, che salgono al tetto.

**Per chi costruisce (Caracalla).**

| Voce | Oggi nel modello | Da DeLaine | Certezza |
|---|---|---|---|
| Tepidario | (non letto nel codice in questo giro) | copertura a **24,3 m**, volta interna 22,9 m, colonne 12,9 m | S (misura letta) |
| Sale 19-22 (fila sud-ovest) | — | tetto a **24 m**; lunette fino a 22 m; nell'852 i muri in piedi fino a 20,5-23 m (stato di oggi disegnato) | S / F (stato di oggi) |
| Sala 13 (esedre ai lati del frigidario) | — | volta a botte, estradosso **26 m** | S |
| Scale | — | **quattro scale interne** (18E, 18W, c, d) fino al tetto a circa **22-23 m**: il tetto era praticabile | S |
| Corpo, cornice generale | — | **24 m** su quasi tutto il perimetro; spuntano frigidario (34 m), calidario (45-46 m) e la grande volta della sala 13 (26 m) | S |

### E5. Diocleziano: Paulin, Env 70-04, 70-05, 70-07 (catalogo E5)

**Fonti.** E. Paulin, envoi del 1880 (archivio dell'utente, `src/prove/foto-utente/tavole/Paulin-Diocleziano-Env-70-04.jpg`, `70-05.jpg`, `70-07.jpg`, 2600 punti di larghezza; guardati interi, e ingranditi: `src/prove/ricterme-w/z707-centro.png`, `z705-sez.png`). Per la scala, UNA misura letta in rete aperta: it.wikipedia, «Basilica di Santa Maria degli Angeli e dei Martiri» (https://it.wikipedia.org/wiki/Basilica_di_Santa_Maria_degli_Angeli_e_dei_Martiri, letta il 9 dicembre, prime 100.000 lettere della pagina), sul transetto (la sala centrale delle terme): «l'altezza delle volte a crociera è di 29 metri»; e «le colonne, compresa la base del capitello e la trabeazione raggiungono i 17,14 metri» (diametro 1,62 m). Fonte di seconda mano, che non cita qui la sua origine: la si usa solo come taratura, e torna coi 29 m scritti nel diagramma di Perucchio (sezione 12.6).

**Che cosa mostrano i fogli (guardati).**
- **70-04**, stato del 1880: in alto il prospetto lungo (conventi e caserme moderne, la facciata di Santa Maria degli Angeli col vestibolo, la sala alta coi tre finestroni termali, a destra le rovine e la rotonda); in basso la sezione lunga dello stato: la sala centrale tagliata, coi tre finestroni nelle lunette, le sale vicine in rovina, a destra la rotonda a cupola (San Bernardo), e ai lati due riquadri con piante degli scavi «A» e «B» (scritte non leggibili a questa misura).
- **70-05**, stato del 1880: in alto una sezione lunga col vestibolo rotondo e la sala, poi il giardino e le case; in basso tre riquadri: a sinistra una rotonda di mattoni in rovina e un'esedra, al centro **la sezione di traverso della sala centrale** (la chiesa: colonne con la trabeazione, balaustra, lunette coi finestroni, soffitto della volta, tetto piano sopra), a destra un muro alto in rovina con arcate.
- **70-07**, restauro: in alto il **prospetto del corpo dal giardino** (agli estremi le esedre del recinto tagliate, con la mezza cupola a cassettoni; alberi; il corpo con tetti a falde e frontoni, al centro la sala coi tre finestroni termali e frontoni curvi), in basso la sezione lunga col frigidario dipinto, la natatio, le palestre a colonnato e a destra lo stadio-teatro del recinto.
- **Le porte del recinto non stanno su questi tre fogli** (il recinto vi compare solo tagliato agli estremi): buco.

**Misure.**
- 70-05, sezione della sala (`z705-sez.png`, coordinate dell'originale): pavimento 1042,5; cima della trabeazione sopra le colonne 926 (116,5 punti); soffitto della volta 831,5 (211 punti); cima del tetto piano 810 (232,5 punti). Due tarature: con la volta a 29 m (6,8 % più alta di quanto dice l'altra) si ha 7,28 px/m, colonne con la trabeazione **16,0 m** (Wikipedia 17,14: 7 % in meno) e **tetto a 32,0 m**; con le colonne a 17,14 m si ha 6,80 px/m, volta **31,0 m** e **tetto a 34,2 m**. Le due misure scritte non stanno insieme sul disegno entro il 7 %: lo si dice.
- 70-04, sezione dello stato: la cima della sala sta **1,12 volte** la cima dei finestroni termali; 70-07 (restauro, prospetto, `z707-centro.png`): il frontone centrale sta a 160 punti sopra il piano, la cima del finestrone a 143, la cornice del corpo basso a 95: la stessa proporzione (1,12). Con la chiave della volta a 29 m alla cima delle lunette: **frontone 32,5 m, cornice del corpo basso 19,3 m**; la mezza cupola delle esedre del recinto (70-07) sta a 148 punti, cioè circa **30 m** con la stessa taratura (25 m con quella di Platner qui sotto).
- Taratura di riscontro su 70-07 col recinto di Platner (356 m sui circa 2120 punti fra le esedre estreme): 5,96 px/m, frontone 26,8 m. Non torna (20 %): o il recinto disegnato è più lungo dei 356 m (le esedre dei lati corti sporgono), o Platner misura altro. Non risolto.

**Esito per chi costruisce (Diocleziano).**

| Voce | Oggi nel modello | Da Paulin con la taratura letta | Certezza |
|---|---|---|---|
| Sala centrale, colmo | **44 m** (giro 2 bis) | **32-34 m** (tetto piano sopra la volta, stato del 1880); volta interna 29-31 m | F (stato di oggi, in piedi) per la sala; misure lette con 7 % di forbice |
| Sala centrale, colonne con la trabeazione | — | 16-17 m | F |
| Corpo basso intorno, cornice | — | circa 19 m | S (restauro di Paulin) |
| Finestroni termali | — | tre per lato della sala, nelle lunette; la loro cima coincide (per ipotesi nostra) con la chiave della volta, 29 m | F (forma) / P (quota) |
| Porte del recinto | — | non su questi fogli | — |

Vale la conclusione del 7 dicembre (12.6): il colmo va abbassato di circa 10 m; ora con due fonti scritte (Perucchio 29 m, Wikipedia 29 m) e due fogli di Paulin che danno la stessa proporzione.

### E8. Bertotti Scamozzi 1785 (Palladio): Caracalla, la fronte; Costantino, la legenda (catalogo E8)

Le tavv. VI (Tito), VII e VIII (Traiano) erano già state guardate a 1500 punti il 7 dicembre (sezione 12.8.2): **il catalogo le dava per viste in miniatura, a torto**; non rifatte. Fatto oggi:
- **Foglio 71** (archive.org `gri_33125011161524`, `https://archive.org/download/gri_33125011161524/page/n71_w1500.jpg`, 2149 x 3000, scaricato in `src/prove/ricterme-w/dl/n71.jpg`; GUARDATO, con la fila della fronte ingrandita `n71-fronte.png`) = metà sinistra della **tav. IX, «Terme di Antonino»** (Caracalla); la metà destra (foglio 72, guardata il 7 dicembre) riguardata accanto (`dl/n72.jpg`, copia dal lavoro del 7 dicembre). La fronte del recinto, in alto, è una **fila di botteghe (U)** con un colonnato davanti; dentro la fila, **sei vani di scala**: due doppi agli angoli e quattro semplici, due per parte dell'asse (uno, nel foglio 71, porta la scritta «N° 3»; uno, nel 72, «N° 1»). Gli intervalli, contati in campate di bottega (circa 75 punti l'una sull'originale): angolo, 6 campate, scala, 4 campate, scala, 4-5 campate (l'asse), scala, 4 campate, scala, 6 campate, angolo: la disposizione è simmetrica. **Non è un rilievo** (Palladio; nessuna scala grafica su questi fogli; la piegatura fra 71 e 72 fa contare le campate centrali con ± 1).
- **Foglio 91** (`dl/n91.jpg`, GUARDATO): è la metà sinistra della **pianta** delle terme di Costantino (tav. XIV: la piazza ellittica ad arcate, la piscina H, i portici K, le esedre D, i bagni freddi Q, le sale N, le stanze O, il «sisto» G a croce), **non la legenda**. La legenda sta nel testo di Bertotti Scamozzi, dopo la «TAVOLA XV. Prospetto, e Spaccati» (OCR già scaricato il 7 dicembre, `…\505489822650\scratchpad\ricterme\dl\pal\testo.txt`, righe 1712-1745; **letta oggi**): «A. Teatro. B. Rotonda ampia, che conteneva i Bagni de' Lottatori. C. Apoditerio. D. D. Essedre de' Filosofi. E. E. Tepidario, Caldario, e Laconico. F. Frigidario. G. Sisto… H. H. Piazza, e Piscina. K. K. Portici… L. L. Luoghi aperti… M. M. Conisterio, ed Eleotesio. N. N. Sale… servivano anche per Biblioteche. O. O. Stanze… pei Lottatori. P. P. Stanze per quelli che custodivano i Bagni. Q. Q. Bagni freddi… R. R. Stanze…». Sono i nomi di Palladio e di Bertotti Scamozzi (con Chameron), non dell'archeologia di oggi. Dal testo, sulle proporzioni: gli archi della piazza semicircolare «alti una larghezza, e poco meno di due terzi»; colonne del sisto alte 10 e 9 diametri; la rotonda B alta «un diametro e un quarto»; e l'avvertenza: la scala dei piedi «rare volte corrisponde ai numeri medesimi».

| Voce | Oggi nel modello | Dalla fonte | Certezza |
|---|---|---|---|
| Caracalla, fronte del recinto | (non letto nel codice) | fila di botteghe con colonnato e **sei scale** (due doppie agli angoli, quattro semplici, simmetriche) | S (Palladio) |
| Costantino, nomi delle parti | — | legenda di Bertotti Scamozzi (sopra), da usare solo nelle schede come «secondo Palladio» | S |

### E13. Van den Wyngaerde nel *Bullettino comunale* 1895 (catalogo E13): NON letto

Provato il 9 dicembre, una richiesta: `https://digi.ub.uni-heidelberg.de/diglit/bcom1895` risponde con la pagina «Making sure you're not a bot!» (Anubis, prova di lavoro in JavaScript). Per regola **non aggirata** (né immagini dirette, né METS, né cache). Resta: l'utente apre il volume nel pannello del browser (tavv. VI-XIII).

### E14. Platner e Ashby, «Clivus Salutis» e «Vicus Laci Fundani» (catalogo E14): LETTI

LacusCurtius, `…/_Texts/PLATOP*/cliva.html#Salutis` e `…/lacus.html#Fundani` (penelope.uchicago.edu; copie in `src/prove/ricterme-w/dl/cliva.html`, `lacus.html`; la pagina `vici.html` del 7 dicembre rimanda a queste due).
- **Clivus Salutis**: citato solo da Simmaco e dal Liber Pontificalis (vita di Innocenzo I); «probably identical with the vicus Salutis» di un'iscrizione trovata all'estremità sud-ovest di via del Quirinale; collegava «probably» l'Alta Semita col vicus Longus, «corresponding in general with the Via della Consulta»; il basolato antico trovato lungo questa linea, «in some places as deep as 18 metres below the present level» (BC 1889, 386; 1890, 11).
- **Vicus laci Fundani**: dal *lacus Fundani*, sorgente sul pendio ovest del Quirinale, vicino al *Cati fons*; la via «probably corresponded in general with the Via del Quirinale from the Piazza del Quirinale southwards».

| Voce | Oggi nel modello | Dalla fonte | Certezza |
|---|---|---|---|
| Via fra Alta Semita e vicus Longus, presso Costantino | (vie del Quirinale come oggi) | **clivus Salutis sul tracciato di via della Consulta**; basolato fino a 18 m sotto il piano di oggi (dove: non detto) | P («probably») |
| Via a sud di piazza del Quirinale | — | **vicus laci Fundani sul tracciato di via del Quirinale** verso sud | P («probably») |

### E9. Lanciani, *Ruins and Excavations*, figg. 206-208 (catalogo E9): GUARDATE

archive.org `ruinsexcavations00lanc`, immagini delle pagine (`…/page/n601_w1500.jpg` fino a `n607`, in `src/prove/ricterme-w/dl/lr/`; foglio `lr-foglio.png`, `lr-foglio2.png`, ritaglio `lr-206-terme.png`; tutte GUARDATE).
- **Fig. 206** non è una pianta delle terme ma la «Map of Regio XII "Piscina Publica"», a piccola scala, senza scala grafica. Sulle terme dice: il recinto con la **fila di celle sulla fronte nord-est, interrotta a metà** (l'ingresso); fra la fila e la via Appia corre la **via Nova**, parallela alla fronte; le **esedre curve sui due fianchi** del recinto; il corpo centrale con le due rotonde dietro; gli «Horti Asiniani» a est; San Nereo e San Cesareo davanti, sulla via Appia; la via Ardeatina più a sud, il vicus Piscinae Publicae a ovest.
- **Fig. 207**: fotografia della casa scoperta da Guidi (1860-67) sotto l'angolo sud-est delle terme, con un pavimento a mosaico bianco e nero (mostri marini): sotto le terme, non visibile nel 235-852.
- **Fig. 208**: un foglio di Palladio con un bacino di porfido («Queste vasi sono di porfido… e stanno ne le terme di antonino») e il contorno del muro est del frigidario.
- **Testo** pp. 533-536 (letto sulle stesse immagini): corpo centrale **216 x 112 m**, recinto **353 x 335 m**; vasca del frigidario **53 x 24 m**; il frigidario «only 2.23 metres narrower than the great nave of S. Peter's»; otto colonne di granito di quasi 2 m di diametro sostenevano la volta del tepidario; all'inizio del Cinquecento due colonne erano ancora in piedi (Dosio, Uffizi 2563); una fu portata a Firenze nel 1564 (piazza Santa Trinita).

| Voce | Oggi nel modello | Dalla fonte | Certezza |
|---|---|---|---|
| Via davanti alla fronte | (non letto nel codice) | via Nova parallela alla fronte nord-est, fra la fila di botteghe e la via Appia | P (Lanciani, carta schematica) |
| Recinto e corpo centrale | (vedi 12.x) | 353 x 335 m; 216 x 112 m | L (Lanciani) |
| Tepidario | — | due delle otto colonne di granito ancora in piedi all'inizio del Cinquecento: nell'852 almeno quelle | P |

### E12. Anonimo Destailleur, Berlino, Kunstbibliothek, Hdz. 4151 (catalogo E12): provato, NON letto

Il 9 dicembre: `recherche.smb.museum` (ricerca «Hdz 4151») non risponde a un client semplice (è un'applicazione JavaScript); una ricerca in rete trova schede PDF del gruppo Hdz 4151 su `smb.museum-digital.de` (per esempio `…/pdf/object/239113.pdf`): fogli delle terme di Tito (alzato e sezione), di Diocleziano (piante, sezioni, alzati; Hdz 4151,048r e 049v) e di Caracalla (Hdz 4151,024v, schizzi e conti di piante parziali), datati al Cinquecento. **Nessuno di questi fogli è stato aperto né guardato**; un foglio di Traiano non è comparso nei risultati; la ricerca interna di museum-digital («Trajans-Thermen Hdz 4151») ha risposto con un errore («too complicated»). Resta da fare: aprire le schede PDF elencate e cercare «Trajan» nel fondo Hdz 4151.

### E17, E4: non toccati (tempo)

Fine delle letture del 9 dicembre per le terme.

## Letture dal pannello del browser (9 dicembre 2026)

### S6 (catalogo del Sessorio). S. Palladino, «Le terme Eleniane a Roma», MEFRA 108-2 (1996), pp. 855-871 (vale sopra la sezione 8 bis dove diverge)

Indirizzo: https://www.persee.fr/doc/mefr_0223-5102_1996_num_108_2_1962 (dall'indice del fascicolo). Nessuna verifica. 17 pagine caricate; lette DAVVERO pp. 855-869 (testo intero fino alle conclusioni; non lette le pp. 870-871). Figure: **guardate la fig. 2** (pianta di Palladio, da Zorzi 1959: niente scala, niente nord, misure scritte a mano illeggibili, la stessa di Bertotti Scamozzi tav. XVII) e **la fig. 1** (pianta dell'area archeologica: scala 0-100 m = 205 pixel dell'immagine, cioè circa 2 pixel al metro; nord disegnato). NON guardate: fig. 3 (pianta della cisterna), 4-6 (fotografie).

**Che cosa dice (L).**
- Resta oggi solo la **cisterna**, all'incrocio di via Eleniana e via Sommeiller, circa 4,50 m sotto la strada (p. 857). Il corpo centrale delle terme fu distrutto all'inizio del Novecento (case dei ferrovieri); Ashby lo fotografò nel 1900-1901 dentro il casino della vigna Conti (nota 5).
- **Iscrizione di Elena** (CIL VI 1136, fra il 323 e il 333): le terme rifatte dopo un incendio; il nome antico prima di Elena non è noto (pp. 859, 868). Per Palladino la fondazione è forse **severiana** (bolli, tipo di pianta, dedica a Giulia Domna), ma non sono le terme Severiane dei Cataloghi: ipotesi dell'autore (pp. 868-869).
- **Pianta** (pp. 860-861, da Palladio e da un disegno di Antonio da Sangallo il Giovane, «l'unica testimonianza»): edificio **non simmetrico, orientato est-ovest**, in una valletta riparata; **ingresso a est**, davanti alla facciata della cisterna, che stava un po' più in alto; ingresso colonnato, due sale rettangolari (spogliatoi?), un **grande frigidario** ornato di colonne al centro; le sale calde **a sud**, su un altro asse, con il **calidario absidato** in fondo; a ovest giardini, a sud forse la palestra. Tipo «intermedio» (dalla fine del II secolo). I nomi delle sale sono ipotesi dell'autore. Lanciani posò la pianta di Palladio sul posto coi ruderi della vigna Conti (FUR tavv. 31-32: è ciò che fa la sezione 8 bis). Alò Giovannoli (1615) incise una parte dell'alzato: muri di mattoni con grandi archi (non guardata).
- **Il muro lungo con le stanze** (quello della tav. 32 che la sezione 8 bis attribuiva per lettura nostra alle terme): Colini lo voleva recinto delle terme; **Palladino no**: segue l'orientamento del palazzo Sessoriano, non quello delle terme (p. 862). Corridoio largo 4,90 m, stanza absidata di 9 x 11,80 m (nota 16). **Dunque il muro lungo non va dato alle terme.**
- **Cisterna** (pp. 862-867): rettangolare, in origine **dodici camere a volta** comunicanti con archi (larghi 2,00 m in un senso, 1,10 nell'altro), rivestite di cocciopesto; restano otto camere di circa **6,00 x 4,00 m**, muri divisori di 1,15 m; lato corto sud lungo **15,70 m** (spesso 1,15, alto circa 4 m, senza cortina perché contro terra); lato lungo ovest (la **facciata, verso le terme**) conservato per 22,10 m, spesso 2,40, alto circa 4 m, con **quattro nicchie** di rinforzo larghe 2,70 m, alte 2,90, profonde 1,15, a 1,80 m l'una dall'altra; cortina di mattoni fra Diocleziano e Costantino (restauro di Elena). Il lato est poggiava contro il pendio.
- **Uso dopo**: nell'alto medioevo, in una camera della cisterna, la **cappella di Sant'Angelo** (attestata dai Mirabilia del 1375 in poi; affreschi visti nel 1594); **il corpo centrale delle terme fu abbandonato e lasciato andare in rovina** (p. 859); interrati in parte alla fine del Cinquecento per via Carlo Felice. Nessun anno della fine.

**Fig. 1 (guardata; misure sulla cattura, ± 3 m).** Mostra in basso a sinistra «TERME» (la pianta di Palladio posata) fra via Eleniana e via di Santa Croce in Gerusalemme, e la cisterna a griglia accanto a via Eleniana; più in alto la piazza di Santa Croce, l'atrio, l'aula absidata, l'anfiteatro e il circo. **Il gruppo delle terme occupa un riquadro di circa 100 x 115 m** (girato rispetto alle vie). Non riportata sulla scena.

**Per chi costruisce (terme di Elena).**
| Voce | Sezione 8 bis | Dalla fonte | Certezza |
|---|---|---|---|
| Posto delle sale | gruppo della tav. 31 fra (233,0; 24,6) e (238,8; 33,7) | torna: Palladino conferma la posa di Lanciani; fig. 1 lo mette fra via Eleniana e via di Santa Croce | L, P |
| Muro lungo della tav. 32 | dato alle terme per lettura nostra | **del palazzo Sessoriano** per Palladino (orientamento): togliere dalle terme | L |
| Pianta | due gruppi di Palladio | asse est-ovest, ingresso a est verso la cisterna, frigidario al centro, sale calde a sud con calidario absidato, giardini a ovest | L (forma), P (nomi) |
| Piscina | (239,5; 22,3)-(243,8; 24,5), camere a volta | cisterna di 12 camere (2 x 6?) di circa 6 x 4 m, lato corto 15,70 m; facciata a ovest con quattro nicchie; alta fuori circa 4 m sopra il fondo di oggi | L |
| Anni | dal 235, abbandono dal 537 (scelta) | esistevano prima di Elena (forse severiane); rifatte fra 323 e 333; poi rovina senza anno; nella cisterna una cappella nel medioevo | L (fatti), S (anni) |
| Alzato | — | muri di mattoni con grandi archi (Giovannoli 1615, non guardato) | C |

**Fig. 3, p. 863, GUARDATA il 10 dicembre 2026 (immagine della pagina mandata dall'utente; copia in `src/prove/foto-utente/palladino-1996-fig3-cisterna-p863.png`, fuori dal repository, non va in pagina).** «Pianta della cisterna delle Terme (elaborazione grafica S. Palladino)», con scala grafica 0-1-2 m, freccia del nord, legenda: aperture oggi chiuse (nero), murature superstiti (tratteggio), ingressi attuali (frecce). Che cosa si vede: DODICI camere numerate 1-12 in DUE file di SEI (il buco «2 x 6 o 3 x 4» è chiuso: 2 x 6), dispari a ovest e pari a est; sul lato ovest SEI nicchie semicircolari, una per camera; superstiti (tratteggio) le camere 1-8, cioè le quattro file a sud, con quattro nicchie (tornano le «quattro nicchie» del testo); le due file a nord (9-12) sono disegnate a solo contorno, cioè ricostruite; fra le due file, nel muro di spina, passaggi stretti (in nero quelli chiusi); fra una camera e l'altra della stessa fila aperture larghe; nelle file 5-6 il muro di spina ha un pilastro a croce; ingressi di oggi: due dalle nicchie ovest (camere 1 e 5) e uno da sud (camera 2). Misure prese sull'immagine (710 x 1062 pixel; scala: 44 pixel per 2 m; tarata sui 15,70 m del lato corto del testo: 21,7 pixel per metro, scarto fra le due tarature 1,5 %): ingombro circa 30,5 x 15,7 m; camere circa 5,6 x 3,7 m (il testo: «circa 6,00 x 4,00»); muri divisori e muri sud ed est circa 1,1 m (il testo 1,15); muro ovest con le nicchie circa 2 m; nicchie larghe circa 2,7 m; passo delle file circa 4,8 m. Il nord della figura sta circa 20° a destra dell'asse lungo: asse lungo a circa 340°/160°, contro i 138,7°/318,7° letti sui nodi di OpenStreetMap (21° di differenza: vale OpenStreetMap, che è georiferito; la freccia di una pianta a mano non si usa per girare il modello). CONFRONTO COL MODELLO (voce `sessoriopalazzo`, punto 2 del Sessorio): il modello ha DIECI camere in cinque file di due (Sangallo, da FOLD&R 124), 27,2 x 17,2 m, camere 5,9 x 4,0 a passo 5,2, cinque nicchie di 3 m. Le fonti DIVERGONO sul numero (dieci per Sangallo, dodici per Palladino, che però disegna le quattro a nord a solo contorno) e la scheda lo dice già. Che cosa la figura conferma: due file, una nicchia per camera sul lato ovest, muri di circa 1,15 m. Che cosa NON torna col modello e resta da decidere in un giro piccolo: sei file invece di cinque (30,5 m invece di 27,2), passo 4,8 invece di 5,2, larghezza 15,7 invece di 17,2, nicchie semicircolari in pianta larghe 2,7 invece di 3. Questa figura è della CISTERNA: non dice nulla sulla forma né sul posto del corpo delle terme.

**Pp. 870-871, LETTE il 10 dicembre 2026 (immagini delle pagine mandate dall'utente; copie in `src/prove/foto-utente/palladino-1996-p870.png` e `-p871.png`, fuori dal repository). Sono la chiusa dell'articolo: datazione e natura delle terme, nessuna misura.**
- **Fondazione**: Palladino restringe «il periodo della loro fondazione tra il 226 e il 235 d.C., all'epoca cioè di Alessandro Severo», perché «le nostre Terme erano alimentate da una diramazione dell'Aqua Alexandrina, l'acquedotto che questo imperatore aveva fatto costruire intorno al 226 d.C., principalmente per alimentare le Terme di Nerone nel Campo Marzio, da lui restaurate» (nota 31: Lugli in De Ruggiero; Van Deman 1934; Lugli 1938; Richardson 1992). È una sua deduzione («restringerei»).
- **Pubbliche, non private**: «Mi sento di escludere il loro carattere privato, dissentendo perciò da Colini». Ragioni: la zona era fittamente abitata («ben quattro caserme»: V coorte dei vigili, Castra Priora e Castra Nova degli equites singulares, Castra Peregrina; nota 32), con case signorili (la domus di via Eleniana, scavata nel 1982, seconda metà del II secolo, affreschi e mosaici; nota 33), vicino a una porta e a vie frequentate (Prenestina e Labicana): «è ipotizzabile che avessero una destinazione pubblica e che fossero state costruite [...] per volere, se non di un imperatore, di un aristocratico o senatore».
- **L'orientamento diverso** dagli altri edifici del Sessorio NON prova nulla sul loro carattere: «può trovare una spiegazione dal particolare orientamento che in genere avevano gli impianti termali, finalizzato a sfruttare nel modo migliore l'energia solare». (Conferma che il corpo era girato rispetto al palazzo.)
- **Il restauro di Elena**: quando Elena promosse il restauro «in seguito ad un incendio», le terme «funzionavano da circa cento anni» ed erano «molto frequentate»; il restauro accrebbe la sua popolarità nel quartiere dove abitava (nota 34: Liber Pontificalis, vita di Silvestro, XXII 41); l'epigrafe la dice benefattrice; «non è improbabile» che «forse già da allora» fossero chiamate Eleniane.
- **Mai parte della villa imperiale**: «Non credo, quindi, che queste Terme abbiano mai fatto parte della villa imperiale, neppure dopo questo rifacimento di IV secolo». DIVERGENZA dichiarata dall'autore (nota 35): «È opinione piuttosto diffusa tra gli studiosi pensare che le Terme furono annesse alla villa imperiale dopo il restauro» (Colini 1955; Coarelli 1980; Staccioli 1986). E Lanciani le mette dentro il parco (horti) col palazzo e il circo.
- **Il muro-recinto** «nell'area antistante la piazza di S. Croce» (già detto nel testo, note 7 e 16: è il muro lungo della tav. 32 di Lanciani, riportato sulla scena fra (247,3; 30,3) e (240,2; 43,8)): «sia che delimitasse semplicemente i bordi della valle, o che facesse parte delle Terme o che invece recintasse l'area del Palazzo, la sua funzione di cesura rimane comunque valida, e le Terme [...] rimangono del tutto separate dagli edifici circostanti».

**Per chi costruisce, da queste due pagine (giro piccolo sulle Eleniane, da fare quando `js/dati.js` e `js/monumenti.js` sono liberi):**
| Che cosa | Oggi nel modello | Che cosa dice la fonte | Grado |
|---|---|---|---|
| Anno di fondazione | in uso dal 235 (inizio del modello); in scheda «forse dall'età dei Severi» | fra il 226 e il 235, sotto Alessandro Severo, per il ramo dell'acquedotto Alessandrino (deduzione di Palladino) | L: solo scheda, il modello parte dal 235 |
| Acqua | non detto | un ramo dell'acquedotto Alessandrino, che riempiva la cisterna | L: scheda; il ramo NON si disegna (percorso non letto) |
| Pubbliche o del palazzo | scheda: «terme pubbliche», e «secondo Lanciani dentro il parco» | pubbliche e sempre separate dal palazzo (Palladino); annesse alla villa dopo il restauro (Colini, Coarelli, Staccioli); dentro gli horti (Lanciani) | L: le tre posizioni in scheda e in `CERTEZZA` |
| Muro fra terme e palazzo | non disegnato | un muro lungo faceva da cesura fra la valle delle terme e la piazza di Santa Croce; di chi fosse non si sa | P (tav. 32 riportata, 12-20 m); altezza non letta: se si disegna, basso e a schema, detto in scheda |
| Orientamento | corpo girato rispetto al palazzo (`ry` -0,7436) | girato, come gli impianti termali che cercano il sole | conferma |

**Giovannoli, libro II, FOGLIO 28, GUARDATO l'11 dicembre 2026 (immagine mandata dall'utente; copia in `src/prove/foto-utente/giovannoli-foglio28-atrio-sessoriano.jpg`, fuori dal repository).** Didascalia incisa, letta: «Atrium Sessorianum prope Templum S. Crucis in Hierusalem. Hinc ea Basilica Sessoriana appellatur. Ad Orientem. B Aqueductus Aquae Marciae. Constantinus cum S. Silvestro PP. Ecclesiam S. Crucis fundat» / «Atrio Sessoriano, presso S. Croce in Gierusalem. Da questo detta Chiesa è detta Basilica Sessoriana. Riguarda da Levante. B Aquedotto dell'Aqua Martia. Costantino fonda la Chiesa di S. Croce con San Silvestro»; in margine «lib. 2», «Foglio 28». NON È SICURO CHE SIA LA VEDUTA CITATA DA PALLADINO: lui cita «Vedute II, 1615, n. 27», questo è il foglio 28 (le edizioni hanno numeri diversi, vedi 12.4) e la didascalia non dice «terme» ma «atrio Sessoriano»; nessuna fonte letta dice che Giovannoli chiamasse così i resti delle terme. Torna con Palladino ciò che si vede («muri di mattoni con grandi archi») e il posto (presso Santa Croce, con l'acquedotto dietro: è la Claudia lungo le mura, che Giovannoli chiama Marcia). CHE COSA SI VEDE: in primo piano un muro di mattoni lungo e alto, con TRE grandi aperture ad arco a tutto sesto: una grande al centro e due più basse ai lati, con ghiere di mattoni; sopra l'arco centrale un tratto di muro più alto, a cima piana, e dietro un tetto a due falde (una copertura tarda, da fienile, messa su una sala antica); a sinistra una fila di muri alti con attacchi di volte a botte sfondate e pilastri, coperti di piante; a destra una massa tonda (un'abside o una sala curva vista da fuori) con una breccia alta e una casetta moderna in cima, e più a destra altre volte cadute; dietro, due tratti di arcate d'acquedotto a un ordine con in mezzo una torre o pila alta con una finestra ad arco; davanti, terreno a mucchi con blocchi caduti e un gruppo di figure sotto l'arco centrale. ALTEZZE, A OCCHIO E DA PRENDERE CON RISERVA (le figure di Giovannoli sono spesso troppo piccole): il muro di fronte circa otto o nove volte una figura, cioè 13-16 m; l'arco centrale largo circa quattro figure, 6-7 m; la massa tonda alta quanto il muro. CHE COSA SE NE PUÒ PRENDERE, SE È DELLE TERME: nel 1615 stavano in piedi muri di mattoni a tutta altezza con grandi archi, sale con le volte sfondate e una sala curva; quindi nell'852 almeno altrettanto (regola del progetto), con volte in parte cadute NON provate per l'852 (la veduta è di otto secoli dopo). Il «frigidario a 14,5 m all'imposta» del modello (schema, riserva 900) sta nell'ordine di grandezza. NON se ne prendono particolari (numero e posto degli archi) finché non è sicuro quale edificio sia.

**Fig. 1 di Palladino, «Pianta dell'area archeologica (da A. M. Colini, 1955)», GUARDATA A PIENA PAGINA E RIPORTATA SULLA SCENA l'11 dicembre 2026 (immagine mandata dall'utente, 1900 x 1264 pixel; copia in `src/prove/foto-utente/palladino-1996-fig1-pianta-colini.png`, fuori dal repository; ritagli ingranditi quattro volte guardati uno per uno).** Ha scala grafica 0-50-100 m e freccia del nord, e sullo stesso foglio terme, cisterna, mura, aula basilicale, «atrio?» (la sala di Santa Croce), anfiteatro, corridoio e circo.
- **Taratura.** Scala grafica: 203,3 pixel per 100 m, cioè 0,4918 m per pixel. Freccia del nord: 29,9° a sinistra dell'alto. Controllo con tre punti del modello: centro del Castrense (612,9; 949,1) ↔ `CAS` (247,15; 52,90); centro della corda dell'abside dell'aula (651,25; 627) ↔ (256,61; 39,67); centro della cisterna (216,9; 485,6) ↔ (241,31; 23,53). Castrense-cisterna: 0,4913 m per pixel, alto della figura ad azimut 29,3°. Castrense-aula: 0,5013 m per pixel, 28,8°. Le tre letture stanno entro il 2 % e 1,1°: la pianta è buona e il suo nord vale (al contrario di quello della fig. 3). Controlli di misura: l'anello del Castrense viene 88,1 x 77,8 m (vero 88 x 75,8); l'aula larga 26,4 m (Colli 26,7); l'abside dell'aula guarda a destra, azimut circa 120° (modello 119°).
- **Cisterna nella pianta di Colini**: rettangolo di 32,7 x 15,1 m con CINQUE croci sul muro di spina, cioè due file di SEI camere (come la fig. 3: 30,5 x 15,7); asse lungo ad azimut 141° (modello 138,7°: 2° di differenza). Conferma le sei file contro le cinque del modello.
- **Terme nella pianta di Colini**: ingombro dei muri pieni circa 72,4 x 52,7 m (76 x 58 con le due absidi che sporgono); asse lungo ad azimut 134° (modello 132,6°). Il modello, dalla pianta di Palladio senza scala tarata su Lanciani, ha 71,5 x 56,8 m: LA SCALA DEL MODELLO È CONFERMATA entro il 2 % sul lato lungo e l'8 % sul corto. Stesse parti allo stesso posto: sala grande a pilastri (frigidario) in alto a sinistra, due sale a nord-ovest, fila delle sale calde lungo il lato sud-ovest con la sala absidata in capo a ovest e una sala ad abside in fondo a est. In più Colini disegna a linea sottile un recinto a est del frigidario, circa 30 x 30 m (un cortile: nel modello lì non c'è nulla), e non disegna i due colonnati di Palladio.
- **Posto delle terme, legato alla cisterna** (il riferimento più vicino, 50 m): dal centro della cisterna al centro dell'ingombro delle terme la pianta dà 29,6 m a ovest e 43,1 m a sud; quindi centro dell'ingombro a circa **(238,2-238,35; 27,65-27,85)** (la forbice viene dal non sapere se la sesta fila della cisterna stia a nord-ovest delle cinque del modello). Nel modello il centro dell'ingombro sta a (237,57; 28,57) (`TEL_X`, `TEL_Z` sono l'origine della pianta, pixel 530, 430, non il centro). SCARTO: circa **11 m verso nord-est**, cioè verso la cisterna (spazio fra cisterna e frigidario: circa 18 m in Colini, circa 25 nel modello). Errore della lettura: circa 4 m (un pixel e mezzo, 1° di rotazione, il centro della cisterna). Sta dentro i 12-20 m dichiarati dal riporto di Lanciani (riserva 898), ma è una misura migliore: Colini è un rilievo moderno con terme e cisterna sullo stesso foglio.
- **Il muro di cesura** (pp. 870-871): nella pianta è una linea lunga da via Eleniana verso sud, con speroni e due vani presso la piazza; riportata: da circa (248,0; 30,4) a circa (242,3; 41,9), 128 m. Il capo nord sta a 7 m da quello letto sulla tav. 32 di Lanciani, (247,3; 30,3): le due fonti si confermano.
- **«ATRIO?»**: Colini chiama così, col punto di domanda, la sala di Santa Croce; l'aula absidata è «aula basilicale». Quindi l'«Atrio Sessoriano» di Giovannoli (foglio 28, sopra) è con ogni probabilità una sala del palazzo presso la chiesa (la sala di Santa Croce o l'aula absidata, che ha una grande abside tonda), NON le terme: quel foglio non si usa per le Eleniane finché non si trova la veduta citata da Palladino.
- **Carta di Vagnuzzi, fig. 1, p. 112 (GUARDATA; `vagnuzzi-alessandrino-fig1-p112.pdf` e `.jpg` nella stessa cartella)**: carta GIS degli acquedotti del suburbio sud-orientale su fotografia aerea, scala 0-1-2 km (95 pixel per km): l'Aqua Alexandrina arriva da est e raggiunge il fascio Marcia-Tepula-Iulia fuori dalle mura, verso porta Maggiore. Dentro la città non segna nessun ramo verso le terme Eleniane e a quella scala (10 m per pixel) non darebbe un tracciato: conferma solo che l'acquedotto entrava da porta Maggiore, a 400 m dalle terme. Il ramo resta NON disegnabile.

**Per chi costruisce, dalla fig. 1 (giro piccolo «Eleniane 2»):**
| Che cosa | Oggi nel modello | Dalla pianta di Colini | Grado |
|---|---|---|---|
| Posto delle terme | centro dell'ingombro (237,57; 28,57) | circa (238,25; 27,75): 11 m più a nord-est, verso la cisterna | P, errore circa 4 m (prima 12-20) |
| Verso | asse lungo a 132,6° | 134° | conferma (non si tocca) |
| Misure | 71,5 x 56,8 m | 72,4 x 52,7 m (76 x 58 con le absidi) | conferma della scala |
| Cortile a est del frigidario | nulla | recinto di circa 30 x 30 m a linea sottile | F: muro basso a schema, se costa poco |
| Cisterna | 5 file, 27,2 x 17,2 m | 6 file, 32,7 x 15,1 m (fig. 3: 30,5 x 15,7) | F: sei file, larga 15,7 |
| Muro di cesura | nulla | da (248,0; 30,4) a (242,3; 41,9), con speroni | P; altezza non letta: basso, a schema |

**Verifiche dell'utente e nostre sul rimando a Giovannoli (11 dicembre 2026).**
- L'UTENTE ha confrontato due scansioni dell'incisione, una vaticana e una del Getty: sono la STESSA tavola (stessi archi, brecce, figure, sfondo), non due vedute vicine; nel Getty si legge «Foglio 28», nella vaticana il numero è poco leggibile. Non sono due testimonianze indipendenti. (A noi è arrivata una sola immagine, quella col «Foglio 28» leggibile.)
- FOLD&R 124 (Borgia, Colli, Palladino, Paterna 2008), p. 14 del PDF, nota 67, RILETTA da noi sul testo già sul disco (`src/prove/ricsess/dl/folder2008/folder124.txt`, righe 947-954): la nota è attaccata alla FACCIATA DELLA CISTERNA («Le nicchie in facciata dovevano essere in origine cinque o sei... La nicchia è risultata alta oltre 6 metri... il catino era rivestito da uno spesso strato di intonaco di colore rosso») e dice: «Sul ricco apparato decorativo delle Terme Eleniane, si veda, in particolare, un'incisione di Alò Giovannoli del 1610 circa (GIOVANNOLI 1616, II, n. 27)». Quindi il rimando è al n. 27 dell'edizione del 1616, per l'apparato decorativo, nel discorso sulla cisterna e non sul frigidario. Il «1615» di Palladino 1996 e il «1616» del 2008 sono la stessa opera.
- Fig. 18 dello stesso articolo, GUARDATA ora (`src/prove/ricsess/img/x-f124c/o0137_883x552.png`): «I ruderi della cisterna nella pianta del Du Pérac, particolare (da Frutaz 1962, II, tav. 252)». Veduta a volo d'uccello, piccola: un muro basso e lungo con una fila di sei o sette nicchie ad arco (la facciata della cisterna) e, subito sopra e dietro, un gruppo di ruderi alti con aperture ad arco e cime rotte; in basso la scritta «T. VENER» (il «tempio di Venere», cioè l'aula absidata) e a sinistra «S. Sanctae Crucis in Hierusalem». Il testo (p. 14): «subito al di sopra della cisterna, è visibile un alto muro con finestroni e una porta centrale»; gli autori ne fanno, come IPOTESI, un piano rialzato della cisterna che era il vestibolo delle terme, con rampe in discesa dai lati corti; a favore i frammenti di un «grandissimo» mosaico con busti di atleti. Nella nostra lettura dell'immagine i finestroni e la porta non si distinguono uno per uno: si vede solo che dietro la fila delle nicchie stanno muri più alti. Vale come prova che nel 1577 la facciata aveva sei o sette nicchie in vista e che lì accanto stavano ruderi alti; non dà misure.
- Fig. 17, GUARDATA ora (`o0138_2244x797.png`): «Prospetto B-B», rilievo moderno 1:100 della facciata con scala 0-20 m e quote. Quattro nicchie in piedi; piede a 42,41-42,72 m s.l.m., cresta a 46,65-47,24: oggi la facciata è alta 4,2-4,6 m (le nicchie erano alte oltre 6: nota 67). Misurato sulla scala (78,65 pixel per metro): centri delle nicchie a 2,45, 7,5, 12,8 e 17,95 m, cioè PASSO 5,17 m; luce delle nicchie circa 2,9 m. Il passo di 5,2 m del modello è giusto (i 4,8 m letti sulla fig. 3 di Palladino 1996 venivano da una scala grafica troppo piccola): sei file a 5,17 m più i muri di testa danno circa 32,3 m, come i 32,7 della pianta di Colini.
- DECISIONE (dell'utente, condivisa): l'ALZATO del corpo delle terme e il voto delle Eleniane restano come sono. Anche se il foglio 28 fosse la tavola citata, resterebbe da provare che il muro inciso sia del frigidario e non del vestibolo, della cisterna o di una sala del palazzo; e Colini chiama «atrio?» la sala di Santa Croce.

- SECONDA RICERCA DELL'UTENTE (11 dicembre 2026, riferita da lui, non letta da noi): la Johns Hopkins University (Virginia Fox Stern Center) dà tre sistemazioni delle incisioni di Giovannoli: 1616, 143 incisioni in sette libri; 1619, 143 incisioni in tre gruppi; ristampa del Settecento, 106 incisioni in due parti. Che il «n. 27» di una edizione sia il «Foglio 28» di un'altra è quindi possibile, ma NON dimostrato. Gli stessi studiosi dicono che Giovannoli ingrandisce le architetture rispetto alle figure: le altezze «13-16 m» prese sopra dalle figure del foglio 28 NON si usano. Lo studio del 2008 identifica il grande atrio severiano con la sala poi diventata Santa Croce, distinta dalle terme: la didascalia «Atrio Sessoriano» porta al palazzo, non alle terme. Studio che può chiudere la questione delle edizioni: Th. Ashby, «La "Roma antica" di Alò Giovannoli», *La Bibliofilia* XXIV, 1922, pp. 101-113 (non letto). Palladino 1996, pp. 860-861: Persée dà all'utente solo il testo della prima pagina; non recuperate. CONFERMATO dall'utente: restano i 14,5 m a schema del frigidario e il voto delle Eleniane; l'unico dato metrico sicuro è la nicchia della cisterna alta oltre 6 m, già nel modello (6,1 m).

**Buchi.** Da accertare: quale tavola di Giovannoli sia il «n. 27» del libro II del 1616 (serve il foglio col numero leggibile senza dubbio) e che cosa dica Palladino 1996 alle pp. 860-861, con la nota; che cosa raffiguri il foglio 28 («Atrio Sessoriano»). Per l'alzato del corpo delle terme non c'è nessuna fonte sicura. (La disposizione delle 12 camere della cisterna è chiusa dalla fig. 3: 2 x 6.)

## Panorama di van den Wyngaerde (9 dicembre 2026, dal pannello)

(Lavoro dalle 12:40 alle 12:50 circa, orologio della macchina.)

**Fonte.** R. Lanciani, «Il panorama di Roma delineato da Antonio van den Wyngaerde circa l'anno 1560», *Bullettino della Commissione archeologica comunale di Roma* 23 (1895), pp. 81-109, tavv. VI-XIII. Heidelberg, `https://digi.ub.uni-heidelberg.de/diglit/bcom1895/0092` … `/0120` (testo riconosciuto: `…/00NN/ocr/image,text_ocr`); la striscia è la scansione `…/bcom1895/0091/image`. Letto nel pannello del browser, nessuno scarico.

**Pagine lette DAVVERO (testo riconosciuto):** pp. 81-104 per intero (scansioni 0092-0115; le pp. 94-101 sono la disputa con Hülsen sul tempio del Sole e il «portico palladiano» di San Silvestro in Capite: lette, nulla sulle terme di Costantino salvo p. 101 in fondo). Pp. 105-109 (0116-0120) lette **solo per parole chiave** (Costantin, Quirinal, Cavallo, terme, Wyngaerde, panorama, volte e simili): Alta Semita, vigne fra le terme di Costantino e di Diocleziano, fine del discorso. Il testo riconosciuto ha errori di lettura (per esempio «Kospigliosi»); i passi citati qui sono stati controllati solo sul testo riconosciuto, non sull'immagine della pagina.

**Che cosa dice Lanciani (L).**
- Il disegno (penna, «Tutta Roma», Oxford, Bodleiana, collezione Sutherland, Burnet vol. IV f. 96 a-b) è lungo 1,97 m e alto 197 mm; tagliato in due (1,39 + 0,58 m); al f. 97 una copia intera di mano inesperta (p. 84).
- Data: non prima del 1558; nessuna traccia dei lavori di Pio IV alle terme di Diocleziano (dal 1563) né a porta Pia (dal 1561): dunque **verso il 1558-1561** (pp. 87-88).
- **Punto di vista: le terme di Costantino stesse.** Il centro scelto è indicato da una figura «seduta sull'alto dei ruderi delle terme di Costantino» (p. 88), che nel Cinquecento «torreggiavano sulla spianata del Quirinale»; è l'angolo su cui i Rospigliosi fecero nel 1711 l'ala delle scuderie. Lanciani lo ricava con due traguardi (colonna Traiana - torre dei Colonna alle Tre Cannelle - San Silvestro al Quirinale; Castel Sant'Angelo - Sant'Agostino - tempio di Adriano a piazza di Pietra). Il giro è di 340°: manca un settore di 20° (p. 88).
- Nota a p. 88: sotto il piano delle terme si trovò un portico dipinto attribuito al palazzo di T. Avidio Quieto (Bull. com. V, p. 60, tav. LIII; Forma Urbis tav. XXII).
- Di un altro panorama (Burnet IV f. 95, da Monte Mario) Lanciani nomina fra gli edifici antichi meglio disegnati le terme di Diocleziano e «il tempio del Sole quirinale» (p. 83): non è la striscia pubblicata.

**Conseguenza per la ricerca:** la striscia è presa DALLA cima delle terme di Costantino; le terme stesse possono comparire solo come rudere in primo piano sotto la figura seduta.

**Striscia, prime note (GUARDATA nel visore, 9 dicembre).** L'immagine intera è di 8862 x 1671 punti. In alto le scritte EST (inizio), SVD, OVEST, e sopra OVEST il titolo a mano «Tutti Roma». Le posizioni dei punti cardinali tornano con i millimetri di Lanciani (S a circa 0,35, O a circa 0,55 della lunghezza). Sotto la striscia due righe di didascalie stampate (di Lanciani). Fra circa 0,45 e 0,65 della lunghezza corre, nella seconda riga, una didascalia punteggiata lunghissima: prima «Avanzi delle Terme Costantiniane ……» (sotto «Colonna Traiana / Torre de' Colonnesi / S. Silvestro al Quirinale» e «S. Pietro in Montorio»), poi di nuovo «…avanzi … delle … Terme … Cost[antiniane]» sotto «Castel S. Angelo / S. Agostino / Tempio di Nettuno», «Tempio del Sole», «Colonna di M. Aurelio», «Villa Madama», «S. Salvatore de' Cornelii (S. Girolamo)»: tutto il primo piano di quel tratto è dato da Lanciani ai resti delle terme.

**Lanciani, pp. 89-92 e 101-104 (lette):**
- p. 89: il primo piano è il Quirinale da Sant'Agata dei Goti alle terme di Diocleziano: Sant'Agata, torre delle Milizie, palazzetto Acciaiuoli, San Silvestro, tempio del Sole, «le terme di Costantino», l'Alta Semita e la vigna del Sadoleto. Il giardino del cardinale Gonzaga andava da Sant'Agata «fino alle terme di Costantino».
- p. 92: Flaminio Vacca (mem. 112) nel luogo di Bernardo Acciaiuoli, «nelle terme di Costantino … innanzi a s. Silvestro», trovò volte piene di terra con fusti di colonne lunghi 30 palmi, capitelli e basi, poi due volte murate piene di ossa, lunghe circa 100 palmi; per Lanciani criptoportici che passavano sotto la strada fin sotto le terme e il palazzo Rospigliosi (ritrovati nel 1711).
- pp. 101-102: fra i ruderi delle terme erano costruite case: la casa di Pomponio Leto e della sua accademia, quella di Bartolomeo Platina, la chiesa di San Salvatore de' Cornuti (o de' Corneli), la casa di Andreozza (1474, «in contrada Caballi», davanti alla via e alla statua del cavallo).
- p. 103: Wyngaerde mostra il **campanile di San Salvatore «piantato sullo spigolo N. O. delle terme»** e tracce di case e orti, «nascosti in gran parte dai voltoni delle terme»; oltre il campanile, verso la Consulta, **dentro l'area delle terme un palazzo fortificato con torre merlata** (per Lanciani il predecessore dei palazzi Mazzarino e Rospigliosi). Cita Du Pérac (1575, vignetta 32): le terme, molto rovinate, senza ornamenti, «ma solo grandissime muraglie et stantie», specie nel giardino del cardinale di Vercelli; dopo il disegno vi furono costruite case e granai.
- p. 104: il palazzo è del cardinale Guido Ferreri (vescovo di Vercelli dal 1562, cardinale dal 1565); nel 1593 un angolo delle terme divenne rifugio di zitelle con la chiesetta di Santa Maria delle Vergini. **«Terme, chiese, ospizi, case disparvero nel biennio 1615-1616»**, sotto Paolo V e Scipione Borghese (memoria di Giacomo Grimaldi, Barb. f. 52', Vat. lat. 6438 f. 56'); l'area andò in parte alla piazza del Quirinale, in parte al palazzo di Scipione (poi Altemps, Bentivoglio, Mazzarino, Rospigliosi). Nota: San Saturnino «de caballis marmoreis», distrutta nel 1615. **Divergenza:** la sezione 7 di questo fascicolo dà 1605-1621; Lanciani dà 1615-1616 per la demolizione.
- Altre terme: delle terme di Diocleziano Lanciani dice solo che nel panorama manca ogni traccia dei lavori di Pio IV (Santa Maria degli Angeli, dal 1563; p. 87) e che la strada dell'Alta Semita andava dalle terme di Costantino a quelle di Diocleziano e a porta Collina (p. 105). Delle terme di Tito, Traiano e Caracalla in queste pagine non parla (nelle pp. 105-109 lette per parole chiave non compaiono). Nelle pp. 81-104 non compaiono né «Torre Mesa» né «frontispizio di Nerone»: il grande rudere del Quirinale è chiamato «tempio del Sole» (nei terreni Colonna, p. 94).

**Striscia, che cosa si vede (GUARDATO nel visore, a più ingrandimenti; posizioni in frazione della lunghezza, da sinistra, ± 0,02, misurate contro le scritte SVD e OVEST e contro la riga dell'indirizzo in calce alla scansione).**
- **0,35 SVD; 0,38 torre delle Milizie**; poi, in primo piano, il palazzetto Acciaiuoli-Sacripante (casa grande con orto) e la facciata di San Silvestro al Quirinale (didascalia «Colonna Traiana / Torre de' Colonnesi / S. Silvestro al Quirinale», circa 0,45).
- **0,47-0,62: il primo piano è una sola massa di rovine** (didascalia «Avanzi delle Terme Costantiniane …», che parte a circa 0,47): superfici piane spezzate a più livelli, cigli rotti, crepe, scarpate tratteggiate in ombra, un albero; **nessun muro con finestre, nessun arco, nessuna volta riconoscibile** in questo tratto. Sembra il dorso dei ruderi su cui sta il disegnatore, visto dall'alto. Dietro, la città bassa (Cancelleria, Pantheon, Sant'Agostino, Castel Sant'Angelo).
- **0,55 OVEST**, sopra il titolo a mano «Tutti Roma».
- **0,62-0,63: il «Tempio del Sole»** (didascalia): un muro altissimo di grandi blocchi squadrati, con un pilastro, in cima spezzato e con piante, su un poggio erboso; ai suoi piedi due figure in piedi; sul poggio una figura sdraiata (circa 0,62) e una in piedi. Se la figura sdraiata sia la «figura seduta» di Lanciani non è sicuro (non riconosciuta con certezza).
- **0,62-0,66, primissimo piano**: un edificio rotondo con tetto conico a spicchi, e sotto e a sinistra corpi a volta mezzo interrati, con aperture ad arco; nella seconda riga riprende la didascalia «…avanzi … delle … Terme … Cost[antiniane]» (da circa 0,63 a circa 0,75). Che il tetto conico copra un vano antico o una costruzione nuova, il disegno non lo dice.
- **0,67-0,68**: una torre alta, quadrata, con la cima piana (merli non riconosciuti a questo ingrandimento) e accanto un **campanile** con bifore e tetto a piramide (didascalia «S. Salvatore de' Cornelii (S. Girolamo)»): è il campanile che Lanciani dice «piantato sullo spigolo N. O. delle terme»; la torre è con buona probabilità quella del «palazzo fortificato con torre merlata» (lettura nostra, P).
- **0,69-0,74: una fila di grandi archi** in un muro spesso, visti di scorcio (si vede lo spessore dell'intradosso): tre archi interi o quasi e un quarto a destra; **la cima del muro è spezzata subito sopra gli archi**, nessuna volta che li copra; una finestrella quadrata nel muro, piante sulle creste; davanti una volta mezza interrata. Sono i «voltoni delle terme» di Lanciani (p. 103). Dietro, case con tetti di coppi; nella didascalia, più a destra, Santa Maria del Popolo e la Trinità dei Monti (circa 0,76-0,78).
- Le terme **non** compaiono come un corpo alto visto da fuori: il disegnatore sta sopra di loro. Ciò che si vede è un altipiano di rovine (0,47-0,62) e, verso nord-ovest, archi enormi spezzati in cima (0,69-0,74).

**Per chi costruisce (terme di Costantino).**

| Voce | Oggi nel modello | Dalla fonte | Certezza |
|---|---|---|---|
| Che cosa era in piedi verso il 1558-1561 | (sezione 7) | una massa di ruderi alta sopra la spianata del Quirinale («torreggiavano», Lanciani p. 88), così alta che un disegnatore ci si sedeva sopra per vedere tutta Roma; in cima superfici spezzate a più livelli | L (Lanciani), F (striscia guardata) |
| Archi | — | verso nord-ovest (presso il campanile di San Salvatore) una fila di almeno tre-quattro grandi archi in un muro spesso, spezzato sopra gli archi, senza volte | F (striscia), P (che siano le grandi sale: lettura di Lanciani, «voltoni») |
| Muri | — | Du Pérac (1575, citato da Lanciani p. 103): niente ornamenti, «solo grandissime muraglie et stantie» | L |
| Case dentro le rovine | (nel 1560; non nell'852) | campanile di San Salvatore sullo spigolo nord-ovest, un palazzo con torre dentro l'area, case e orti fra i voltoni: tutto dopo l'852 o senza data, NON da mettere nel modello dell'852 senza altra fonte | L |
| Sotto le terme | — | volte piene di terra con fusti di colonne di 30 palmi, capitelli e basi; criptoportici sotto la strada davanti a San Silvestro (Vacca, mem. 112, in Lanciani p. 92) | L (Vacca) |
| Fine | demolizione 1605-1621 (sezione 7) | demolite nel **1615-1616** (Lanciani p. 104, da Grimaldi) | L; divergenza da scrivere |
| Nell'852 del modello | — | ciò che nel 1560 era ancora in piedi stava in piedi almeno così nell'852: dunque **alzati alti, archi grandi interi fino all'imposta, una massa di rovine praticabile in cima**; più di questo (volte, coperture, altezze in metri) la striscia non dice | P |

**Buchi.**
- Nessuna misura: la striscia è a mano libera (Lanciani p. 89) e non ha scala; altezze e larghezze degli archi non si possono ricavare.
- La «figura seduta» di Lanciani non è stata riconosciuta con certezza (vista una figura sdraiata a circa 0,62 sul poggio davanti al tempio del Sole).
- Il tratto di striscia fuori da 0,35-0,78 non è stato guardato da vicino (non riguarda le terme di Costantino). Le pp. 105-109 lette solo per parole chiave; le immagini delle pagine non guardate (solo il testo riconosciuto).
- Il riporto sulla scena (quali parti delle terme sono gli archi di 0,69-0,74) resta da fare con la pianta di Palladio e Du Pérac tav. 32 (sezione 12.8.3).

**Controllo a campione della sessione principale (9 dicembre 2026, ore 15, dal pannello): superato.** Riletti nel testo riconosciuto (`…/bcom1895/0099/text_ocr` e `…/0115/text_ocr`) due passi: p. 88, il punto di vista è la figura «seduta sull'alto dei ruderi delle terme di Costantino», all'angolo dove nel 1711 i Rospigliosi fecero l'ala delle scuderie, e il punto si fissa con due traguardi (colonna Traiana, torre dei Colonnesi, San Silvestro; Castel Sant'Angelo, Sant'Agostino, tempio di piazza di Pietra); p. 104, terme, chiese, ospizi e case sparirono «nel biennio 1615-1616», sotto gli occhi di Giacomo Grimaldi. Guardata la striscia ingrandita nel tratto indicato: da sinistra il muro altissimo di grandi blocchi su un poggio (con una scritta sopra), in primo piano l'edificio rotondo col tetto conico, poi una torre quadrata e un campanile affiancati, e subito a destra **tre grandi archi in fila in un muro spesso, rotto poco sopra gli archi, senza volta**: come scritto sopra. In più, più a destra, una torre rotonda merlata fra le case (non identificata).

## Canina, *Edifizj* III, terme di Nerone (catalogo E10; 9 dicembre 2026, dal pannello, sessione principale)

**Fonte.** L. Canina, *Gli edifizj di Roma antica*, vol. III (testo), Roma 1851, classe IX «Terme», pp. 63-84. Heidelberg: https://digi.ub.uni-heidelberg.de/diglit/canina1851bd3 (terme = scansioni 0069-0090; pagina a stampa + 6). **Heidelberg ha solo i volumi di testo 1, 3 e 5: il volume IV, con le tavole, NON c'è** (pagina dell'opera `canina1848ga`, guardata). Il rimando di Platner «Canina Ed. IV p201» è dunque la **tavola CCI del volume IV**, che resta da trovare altrove (Arachne, archive.org, e-rara: non provati). Lette DAVVERO, dal testo riconosciuto (con errori), le pp. 70-72 (scansioni 0076-0078) e la p. 69 su Agrippa; il resto della classe no. Le immagini delle pagine non guardate. Nessuna verifica comparsa.

**Che cosa dice (pp. 70-72).**
- Posizione: nel Campo Marzio «tra il circo Agonale ed il Panteon»; fronte rivolta verso le terme di Agrippa; da un lato lo stadio, dall'altro l'area davanti al Pantheon; gli orti di Alessandro Severo dietro (l'unico lato libero).
- Resti visti nei secoli: Marliano li vide da Sant'Eustachio in là; colonne di granito dell'Elba in piazza San Luigi dei Francesi (Vacca); tre tazze di granito presso Sant'Eustachio; colonne riusate da Alessandro VII nel portico del Pantheon; grandi muri nel cortile di palazzo Madama visibili fino a Benedetto XIV; muri all'angolo fra salita dei Crescenzi e piazza della Rotonda (1786, con un tubo di piombo col nome di un liberto di Nerone); San Luigi dei Francesi sopra una sala; resti «in forma di abside» in un albergo di piazza Rondanini.
- **Come è fatta la tavola CCI:** la pianta viene dai disegni di Palladio (editi da Burlington), verificati sui resti; la **cinta esterna è aggiunta da Canina** e Palladio non la disegna; gli alzati e le sezioni sono dichiarati ricostruzione («la più probabile decorazione»), perché in piedi non restava quasi nulla.
- Lettere della pianta: A grande esedra d'accesso, B vestibolo, C «vasta cella calidaria», D grande vasca comune («Oceano»), E portici laterali, F e M vasche fredde, G sferisteri, T portici per gli spettatori, V sisto sul retro.

**Per chi costruisce.** Canina non aggiunge misure né alzati documentati alle terme di Nerone: conferma che la pianta buona è quella di Palladio (già nel fascicolo, sezione 5) e che il recinto è congettura sua (C). Utile per la scheda: l'elenco dei resti visti fra Cinque e Settecento (L, da Canina che cita Marliano, Vacca, Bartoli, Fea) e l'abside di piazza Rondanini. Buco: la tavola CCI non guardata; il resto della classe IX (Tito, Traiano, Caracalla, Diocleziano, Costantino: pp. 72-84) non letto.

## Iwanoff e Hülsen 1898, terme di Caracalla (catalogo E11; 9 dicembre 2026, dal pannello, sessione principale)

**Fonte.** S. A. Iwanoff, Chr. Hülsen, *Architektonische Studien* III, «Aus den Thermen des Caracalla», Berlino 1898, volume di TESTO (russo e tedesco a pagine alterne). Heidelberg: https://digi.ub.uni-heidelberg.de/diglit/ivanov1898bd3 (il catalogo scrive «Ivanov»). Nessuna verifica comparsa. **Letti DAVVERO solo i due elenchi delle tavole** (scansioni 0008, 0010, 0012, testo riconosciuto) e **guardata la metà alta della tavola A**; il testo no.

- **Indice del volume:** I storia della costruzione (pp. 8-12, da 0015); II le terme nel Medioevo e in età moderna, scavi e studi (pp. 13-22, da 0025); **III spiegazioni della ricostruzione (pp. 23-45, da 0045)**; appendice I, disegni antichi dei resti (pp. 46-55, da 0091); II bolli; III opere d'arte; tavole di testo A-V da 0164.
- **Atlante (43 tavole, volume a parte: su Heidelberg NON trovato, solo il testo):** I-XXVI ricostruzione architettonica (I pianta della metà nord dell'insieme; II pianta del corpo centrale; III fronte verso la via Appia; IV retro; V lato nord; VI-VIII palestra; IX-XII grande piscina; XIII-XV sala principale; XVI-XVII caldario; XVIII sale del retro e spogliatoi; XX-XXIII recinto, col cosiddetto stadio; XXIV-XXVI esedra del recinto); XXVII-XLIII decorazione.
- **Tavole di testo (in questo volume):** A «le rovine nello stato presente»; B ricostruzioni prospettiche; C palestra sud; D-E frigidario; F-G sala principale; J pianta del caldario; K caldario; L metà sud del retro; M esedra del recinto sud; N disegni di Fra Giocondo e di Antonio da Sangallo; **O-S dal codice Destailleur** (pianta e alzato dello «stadio», passaggio fra palestra e sala, dettagli, sostruzioni, scale); T-U mosaici degli atleti.
- **Tavola A, guardata (scansione 0164, metà alta):** è una PIANTA di tutto il complesso nello stato del 1898, con barra da 0 a 100 metri, asse tratteggiato e lettere sugli ambienti; vi si riconoscono il corpo centrale, i due lati del recinto con le esedre e, in alto, il lato di fondo con le cisterne. Non misurata.

**Per chi costruisce.** Niente di nuovo ancora: è una pianta dello stato di fatto con la scala (utile per dire che cosa era in piedi nel 1898, dunque nell'852) e, nelle tavole O-S, i rilievi cinquecenteschi del recinto e delle scale. Da leggere dopo l'azzeramento, con un subagente dal pannello: il capitolo III (pp. 23-45) e le tavole A, M, O-S.

## Archivio dell'utente del 9 dicembre 2026, pomeriggio (piante e fonti integrative)

Subagente di sola lettura, 9 dicembre dalle 15:23. Immagini in `src/prove/foto-utente/roma-antica-integrative-zip/` (file dell'utente: non copiati, non in pagina), guardate con Read; ritagli `src/prove/ricteatri/y-24-*.png`, `y-25-quota.png`, `y-15b-scala.png`. Certezze: L letto, F visto in figura, P misurato, C congettura degli autori, S nostra. **Vale sopra le sezioni precedenti dove le contraddice.**

### Nerone: Bertotti Scamozzi 1785 (Palladio), tavole III e IV (immagini 23 e 24: GUARDATE)
- **Tav. III, pianta intera** (finora c'era solo la metà destra, sezione 5): simmetrica sull'asse nord-sud; in alto (nord) le due esedre a colonne C delle palestre, larghe «66» piedi (L, cifra scritta), coi due muri lunghi che partono verso nord; le palestre B a peristilio; in mezzo, sull'asse, la sala A aperta a nord con il fronte curvo, la sala a crociera I, le sale G, K, L, N, O; la fila delle sale Q aperte a colonne verso sud; più a sud, staccati, due piccoli corpi con scale e fra loro lo spazio R chiuso da un semicerchio di colonne (il «caldarium che sporge dal mezzo del lato sud» di Platner: identità S). Tracciate le linee delle sezioni: **a** lungo il lato sud (prospetto), **b** per il lungo attraverso le sale H, K e la sala centrale I, **c** per il lungo attraverso le palestre B e la sala A. Cifra della sala H: «118» piedi. Nessuna scala grafica.
- **Tav. IV, sezioni a, b, c, d** (cifre in piedi vicentini, 1 piede = 0,357 m come nella sezione 12.8.2; il foglio è piegato nella legatura e la metà sinistra delle sezioni è un po' curvata: ± 10 %). **Taratura** sulla colonnina di quote della sezione c (sinistra): «30» piedi per 65 punti (alla cornice del portico) e «66» per circa 137 punti (alla cima della sala a cupola dietro): **2,17 punti per piede**; le due cifre stanno insieme entro il 5 % (P). Con questa scala (P debole, S per la conversione):
  | Parte | Misurato | In metri |
  |---|---|---|
  | portici delle palestre (sez. c), cornice | 30 piedi (scritto) | **circa 10,7 m** |
  | sale a cupola dietro le palestre (sez. c), cima | 66 piedi (scritto), 67 misurati | **circa 23,5 m** |
  | sala centrale I a crociera (sez. b, metà destra, meno curvata), cima del tetto | circa 85 piedi | **circa 30 m** (28-31) |
  | corpo centrale nel prospetto sud (sez. a), cima | circa 87 piedi | circa 31 m |
  | sale a cupola laterali (sez. a, b), cima | 71-74 piedi | circa 25-26 m |
  | portici a colonne del lato sud (sez. a), cornice | circa 37 piedi | circa 13 m |
  Lunghezza delle sezioni a e b: circa 461 piedi, circa 165 m, contro i 190 m di Platner e i 191 di Lanciani (13 % in meno): o il disegno non comprende tutto il blocco, o la scala è un po' più grande; lo si dice. **Sono altezze di una RICOSTRUZIONE di Palladio** (sezione 12.8.2: le cifre non sempre seguono la scala). La sezione d (di traverso) ha cifre di larghezza (23, 26 ½, 23, 26, 20, 24, 24) e nessuna quota d'altezza leggibile.
- **Per chi costruisce (Nerone):** sala centrale circa 30 m al colmo; sale a cupola 23-26 m; portici 11-13 m; lato sud aperto a colonnati (conferma la sezione 5); esedre delle palestre larghe circa 23,5 m (66 piedi) che sporgono a nord.

### Diocleziano
- **25, Bertotti Scamozzi 1785 (Palladio), tav. XI, pianta: GUARDATA.** Il recinto intero con le esedre X sui lati, le due grandi esedre Y nel lato opposto al teatro, le sale P rotonde agli angoli verso il teatro, le biblioteche (?) Q, e il «N° 5», il grande emiciclo a gradini (oggi piazza della Repubblica); il corpo centrale con la sala C a tre crociere, la rotonda B e il caldario A che sporge col fronte a esedre; i cortili W e le sale O tonde. La cifra lunga sotto il recinto (tra le sale P) **non è leggibile** («…00.9»? ritaglio `y-25-quota.png`). Senza scala grafica; muri del recinto a 1560 punti fra le facce interne nella riga y 1300 (piega del foglio in mezzo): non convertiti. Nessuna altezza.
- **15, Paulin, Env 70-07: GUARDATA; è lo stesso foglio già letto il 9 dicembre (E5)** (prospetto restaurato del corpo dal giardino, coi frontoni e i finestroni termali, e sotto la sezione lunga con la natatio e le palestre): nulla di nuovo.
- **15b, Paulin, Env 70-01, «Thermes de Dioclétien, état actuel MDCCCLXXX»: GUARDATA.** Pianta dello stato del 1880 a colori: via di Termini, piazza di Termini, via Cernaia, via di Torino, il carcere di Termini, la chiesa di San Bernardo (rotonda d'angolo), la «chiesa di Santa Maria degli Angeli» a croce coi pilastri neri della sala antica, la «antica Certosa» col chiostro, l'orfanotrofio, il ministero delle Finanze; l'emiciclo del recinto (oggi piazza della Repubblica) col doppio filare d'alberi. **La legenda e la scala (in basso a sinistra, «échelle …») non sono leggibili** a questa misura (2241 x 2649): non misurata. Utile per le vie e i resti del 1880; per l'852 nulla di nuovo.
- **14, guida di Santa Maria degli Angeli, p. 12: LETTA.** Michelangelo sistemò la chiesa «nell'aula del tepidarium» nel 1563-66 (la guida chiama così la sala centrale), Vanvitelli la rimaneggiò nel 1749; la facciata è l'esedra di una sala delle terme, «probabilmente il calidarium». **La navata trasversale (la sala antica): m 90,8 di lunghezza, m 27 di larghezza, m 28 di altezza**; tre volte a crociera, otto colonne monolitiche di granito rosa parzialmente interrate perché Michelangelo alzò il pavimento. Fotografia (F): la facciata di mattoni nuda con l'esedra, e sopra i finestroni termali. Fonte di divulgazione, senza rimandi: vale come **terza misura** dell'altezza (28 m, contro 29 di Perucchio e di Wikipedia e i 29-31 della volta misurati su Paulin, sezione E5). **Il colmo di 44 m del modello resta da abbassare a 32-34 m al tetto** (volta 28-31): conferma.

### Traiano
- **19, Cozza 1985, «La viabilità del Colle Oppio», fig. 41 (da una pubblicazione non nominata nell'immagine): GUARDATA.** Pianta con **barra 100-0-100-200 m (misurata: 1,675 punti per metro, tratti ogni 20 m)**, nord non disegnato nel ritaglio (la pianta di Roma è col nord in alto, S). Mostra le THERMAE TRAIANI col recinto (grigio, «funzioni pubbliche») girato verso nord-est, il PORTICVS LIVIAE a nord, le SETTE SALE a est con un collegamento verso il recinto, la DOMVS AVREA sotto il lato sud, le THERMAE TITI, il LVDVS MAGNVS, il LVDVS DACICVS, il Colosseo in basso a sinistra; e le vie antiche ricostruite da Cozza (nero puntinato) che salgono sull'Oppio. **Non riportata sulla scena (tempo)**: è la pianta giusta per la terza misura del recinto di Traiano (buco della sezione 12.8.7) e per le vie dell'Oppio. Da fare: riporto su Colosseo, terme di Tito e Sette Sale, e misura del recinto e del suo angolo (il modello ha ry -0,524, cioè 30°).

### Divergenze e buchi
- Nerone: lunghezza delle sezioni di Palladio 165 m contro 190 m (Platner, Lanciani).
- Diocleziano: altezza della sala 28 m (guida), 29 m (Perucchio, Wikipedia), 29-31 m alla volta e 32-34 al tetto (Paulin misurato).
- Buchi: la cifra lunga della tav. XI di Palladio (non leggibile); la legenda e la scala di Paulin 70-01; il riporto della fig. 41 di Cozza.

## Gli archi delle terme di Costantino sulla pianta (9 dicembre 2026)

(Subagente di sola ricerca, dalle 15:42, orologio della macchina. Calcoli in `src/prove/ricterme-w/z-arch/` (`z-punto.mjs`, `z-taratura.mjs`, `z-pianta.mjs`, `z-vprimo.mjs`, note in `z-note.md`). Striscia guardata nel pannello del browser (Heidelberg, `bcom1895/0091/image`), nessuno scarico. Sigle: F visto, P misurato, C congettura di Lanciani, S supposizione nostra.)

### 1. Il punto di vista

**Capisaldi** (coordinate di scena, unità di 10 m; tutti dai file di OpenStreetMap già nel progetto, `src/roma/grezzi/osm-monumenti.json` e `osm-foro.json`, salvo dove detto). La domanda nuova a Overpass (una sola) ha avuto «502, server at capacity» e non è stata ripetuta: i file locali bastavano.

| Caposaldo | Dove | Scena |
|---|---|---|
| colonna Traiana | OSM relazione 3376015 | (-8,51; -36,77) |
| San Silvestro al Quirinale | OSM way 204998147 | (10,31; -53,20) |
| torre dei Colonna alle Tre Cannelle | **non nei file locali** (non usata: due punti bastano a fare la retta) | — |
| Castel Sant'Angelo (mausoleo di Adriano) | OSM relazione 2720817 | (-156,97; -117,14) |
| Sant'Agostino | OSM way 798082894 | (-91,40; -95,17) |
| tempio di Adriano (piazza di Pietra) | modello, `tempioadriano` | (-48,7; -80,9) |

**Punto di vista V = (16,87; -58,93)** (P). Il tempio di Adriano cade a 0,4 m dalla retta Castel Sant'Angelo - Sant'Agostino: il traguardo (b) di Lanciani è esatto. Le tre combinazioni del traguardo (b) danno V entro 1 m. Le due rette si tagliano a 60° (azimut 48,9° e 108,5°): un incrocio ben condizionato. L'incertezza vera è quella dei centri presi (le chiese sono poligoni, il centro di San Silvestro può spostare la retta (a) di qualche metro): circa ± 5-10 m.

**Rispetto alle terme.**
- **Modello** (`termecostantino`: centro (21,5; -65,9), ry -0,2, piano di 96 x 115 m): V cade **fuori, 20 m a sud del lato sud del piano**, all'interno della sua larghezza (in coordinate dell'edificio: x -3,15, z +7,75 contro mezze misure 4,81 e 5,76), cioè sotto l'angolo sud-ovest, spostato verso il centro.
- **Lanciani, FUR tav. 16** (riporto della sezione 7, x 12,1 … 23,7; z -69,5 … -56,6): V cade **dentro il corpo, 23 m dal capo sud e 10 m a ovest dell'asse**, a **10 m dal tondo che la tav. 16 taglia al suo bordo in basso** (centro (17,84; -58,99), il tondo che sulla tav. 22 si chiude nella rotonda con absidi a (18,3; -58,1)). Quel tondo corrisponde alla **rotonda B** di Palladio (66 piedi, tav. XIV, la sala tonda all'estremo sud, con C fra essa e il corpo). Lo scarto (10 m) sta dentro l'incertezza del riporto di Lanciani (12-15 m). **Dunque il disegnatore sedeva sulla rotonda sud (B di Palladio, il caldarium del modello) o sul suo ciglio** (P per la posizione, S per «sopra la rotonda»). Lanciani dice «l'angolo» delle terme dove i Rospigliosi fecero nel 1711 l'ala delle scuderie: dove fosse quell'ala non è stato cercato; il punto calcolato è all'estremo sud, non a un angolo del rettangolo.
- Il centro del caldarium del modello, (20,6; -61,6) (sezione 7), sta a 44 m da V.

### 2. La taratura della striscia

Il visore di Heidelberg è OpenLayers; la vista è stata impostata a mano (centro e risoluzione) e le posizioni lette in **punti dell'immagine (lunga 18 587 punti, col piede di Heidelberg sotto)**; frazione = x / 18 587. Ogni posizione letta due volte in viste diverse dove possibile (NORD: 15 001 e 14 998; «Tutti Roma»: 9819 e 9767; Castel Sant'Angelo: didascalia di Lanciani a 11 296 e scritta a mano del disegnatore «castel sant angelo» sopra la mole a 11 280). Errore di lettura ± 30-50 punti (± 0,002-0,003).

| Voce | x | frazione | Rilevamento vero da V |
|---|---|---|---|
| cornice sinistra | 112 | 0,006 | — |
| scritta EST | 613 | 0,033 | (90) |
| scritta SVD | 6513 | 0,350 | (180) |
| torre delle Milizie (didascalia; la torre sopra a circa 7020) | 6979 | 0,375 | 194,6° (212 m) |
| colonna Traiana / torre de' Colonnesi / S. Silvestro (traguardo a) | 8259 | 0,444 | 228,9° |
| S. Pietro in Montorio | 8515 | 0,458 | 239,4° |
| «Tutti Roma», titolo a mano | 9767-9819 | 0,53 | — |
| scritta OVEST | 10 224 | 0,550 | (270) |
| Pantheon (cupola proprio sopra la didascalia) | 10 277 | 0,553 | 276,0° |
| Castel Sant'Angelo / S. Agostino / tempio di Nettuno (traguardo b) | 11 296 | 0,608 | 288,5° |
| colonna di Marco Aurelio | 12 078 | 0,650 | 299,1° |
| Santa Maria del Popolo | 13 264 | 0,714 | 329,5° |
| Trinità dei Monti | 13 687 | 0,736 | 342,3° |
| scritta NORD | 15 000 | 0,807 | (360) |

**Legge.** Retta sugli otto capisaldi lontani: **rilevamento = 57,8° + 0,02058 · x** (3,8° per ogni 0,01 della lunghezza); **scarti fino a ± 7°** (Pantheon +6,7, Montorio +6,3, Milizie -6,8, M. Aurelio -7,3). La striscia non è lineare (P). Per i tratti si usa l'interpolazione a pezzi fra i capisaldi vicini (`z-pianta.mjs`); con essa la scritta OVEST cade a 275° (5° dal vero) e la SVD a circa 182° (2°): le scritte del disegnatore tornano entro 5° (P). Fra i traguardi (a) e (b), 59,6° stanno in 3037 punti (0,0196°/punto); fra (b) e Santa Maria del Popolo 41° in 1968 punti (0,0208°/punto); fra Popolo e Trinità 0,0303°/punto.

**Il primo piano non segue la taratura dei lontani.** Due capisaldi vicini danno uno scarto sistematico:
- il muro altissimo del «tempio del Sole» (sopra la didascalia, x 11 729) cade a circa 294° sulla striscia; il tempio di Lanciani (tav. 16) sta da V a 302,6° (capo ovest del recinto), 307,2° (cella) e 319,4° (fronte est), a 135-193 m: **8-25° in meno**;
- il campanile di San Salvatore (x 12 768) cade a circa 317°; lo spigolo nord-ovest delle terme, dove Lanciani (p. 103) lo pianta, sta da V a 330-335° (98-117 m): **13-18° in meno**.
Un punto che spiegasse i due vicini (W = (15,45; -63,75), 50 m a nord di V) rompe però il traguardo (a) di 7°: non lo si adotta. Più probabile che il disegnatore, a mano libera, abbia stretto il primo piano, o che i due capisaldi vicini (tutti e due solo dalle parole o dalla pianta di Lanciani) siano meno sicuri di quanto paia. **Per il primo piano dunque l'incertezza è ± 15°**, non ± 7° (P).

### 3. Rilevamenti di ciò che si vede (da V)

| Che cosa | x sulla striscia | frazione | Rilevamento (a pezzi) | Se si corregge lo scarto del primo piano (+13-16°) | Certezza |
|---|---|---|---|---|---|
| edificio rotondo col tetto conico (primissimo piano) | 11 168 - 11 856, apice 11 507 | 0,601-0,638 | 287-296°, centro 291° | 300-312° | F, P |
| muro altissimo «tempio del Sole» | 11 729 | 0,631 | 294° | — | F, P |
| torre quadrata alta | 12 578 | 0,677 | 312° | 325-328° | F, P |
| campanile di San Salvatore de' Cornelii | 12 768 | 0,687 | 317° | (330-335 per Lanciani) | F, P, C |
| **tre grandi archi** (dal pilastro accanto al campanile alla fine dell'ultimo) | 12 780 - 13 400 | 0,688-0,721 | **317-334°** | **330-350°** | F, P |
| torre merlata (sopra la didascalia «Palazzo del card. di Vercelli») | 14 856 | 0,799 | circa 358-18° (oltre l'ultimo caposaldo: estrapolato) | — | F, P debole |

**Visto da vicino (F):** gli archi stanno subito a destra del campanile; dal pilastro col campanile partono un arco più piccolo e scuro, poi un grande arco con l'intradosso visto di scorcio (si legge lo spessore del muro), un pilastro largo con una finestrella quadrata, un secondo grande arco, un terzo; il muro finisce in una cresta rotta poco sopra le chiavi degli archi, con piante; nessuna volta li copre; davanti, in basso a sinistra, una volta mezza interrata; dietro, case coi tetti a coppi. L'edificio rotondo ha un tetto conico basso di coppi a spicchi, con un orlo a graticcio sotto la gronda; sotto e a sinistra corpi a volta mezzo interrati con aperture ad arco; sopra di esso, sul poggio, il muro altissimo con due figure in piedi ai suoi piedi e una figura sdraiata sul pendio.

### 4. Che cosa sono, sulla pianta

Le piante: Lanciani tav. 16 riportata (sezione 7, `src/prove/da-scratchpad/ricterme/img/c16a.jpg` e `g16f.png`, GUARDATE oggi) e Palladio in Bertotti Scamozzi, tav. XIV (fogli 91 e 92, GUARDATI oggi; la pianta è girata di 90°: la piazza ellittica H, chiusa dal giro di pilastri, sta a nord; la rotonda B a sud; il «teatro» A staccato oltre B). Rilevamenti da V delle parti della tav. 16 (`z-pianta.mjs`; similitudine sui tre punti della sezione 7, resti 3,5-10 m):

| Parte (Lanciani tav. 16) | Scena | Da V | Distanza | In Palladio (corrispondenza nostra, S) |
|---|---|---|---|---|
| tondo tagliato dal bordo (la rotonda sud) | (17,84; -58,99) | — | 10 m | B, «Rotonda ampia» |
| sala tonda centrale con nicchie | (17,89; -61,21) | 24° | 25 m | C, «Apoditerio» |
| rotonda ovest con la vasca azzurra | (12,13; -61,67) | 300° | 55 m | una delle E tonde agli angoli (41 piedi) |
| lato ovest del corpo all'altezza di quella rotonda | (11,11; -61,69) | 296° | 64 m | — |
| sala ovest fra la rotonda e la fila nord | (12,68; -63,82) | 319° | 64 m | E (crociera, 37) o F (35) del lato ovest, o L |
| fila di sale nord, capo ovest | (12,17; -66,05) | 327° | 85 m | Q, O, N della metà ovest |
| fila di sale nord, mezzo della metà ovest | (14,39; -66,00) | 341° | 75 m | idem |
| angolo nord-ovest del corpo | (11,98; -67,44) | 330° | 98 m | blocco K-D ovest |
| capo ovest della linea curva | (11,92; -69,52) | 335° | 117 m | capo della piazza H |
| vertice della linea curva | (17,91; -74,93) | 4° | 160 m | piazza H, asse |
| rotonda est con la vasca | (23,32; -62,20) | 63° | 72 m | E dell'altro lato |

**Gli archi.** Nel settore 317-334° (o 330-350° col primo piano corretto), da 60 a 120 m, la pianta ha **il quarto nord-ovest del corpo: le sale del lato ovest a nord della rotonda ovest e la metà ovest della fila di sale lungo il lato nord, fino all'angolo nord-ovest** (P per il settore). Che stiano lì lo dicono tre cose indipendenti: il rilevamento; l'ordine sulla striscia (gli archi sono subito oltre il campanile, che Lanciani pianta sullo spigolo nord-ovest, C); e Lanciani, p. 103, che mette i «voltoni» proprio lì, fra le case e gli orti presso San Salvatore (C). **Che sala siano, non è identificato.** Due candidati (S, nessuno provato):
- le sale a crociera del lato ovest (Palladio E 37 e F 35, alte 17 m nella sezione a della tav. XV, sezione 12.8.3), di cui resterebbero i muri d'ambito con i grandi archi di passaggio;
- il blocco K-D all'angolo nord-ovest, che Palladio disegna con **tre aperture fra pilastri** sul lato verso l'asse (foglio 91). Tre aperture tornano col disegno, ma Palladio non dà l'altezza di K, e le aperture di K guardano verso l'asse: da V si vedrebbero di scorcio, come nel disegno. È una corrispondenza di numero, non di misura.
Contro: la pianta di Lanciani è disegnata sopra il palazzo Rospigliosi e i resti degli scavi; quella di Palladio è una ricostruzione simmetrica (sezione E8: «la scala … rare volte corrisponde»); la striscia è a mano libera. **Nessuno dei due candidati regge da solo.**

**L'edificio rotondo col tetto conico.** **Non è la rotonda sud (il caldarium, B di Palladio)**: quella sta sotto il punto di vista, a 10 m, e non può comparire a 291°, davanti al disegnatore verso ovest (P). Per direzione il candidato più vicino è **la rotonda ovest con la vasca della tav. 16 (una delle sale tonde E di Palladio, 41 piedi, circa 14,6 m)**, a 300° e 55 m: 9° dal centro misurato, meno se si corregge il primo piano (S). Il tetto conico di coppi è una copertura che la striscia non data: può essere un tetto nuovo su un vano antico (il modo dei «case et granari» di Du Pérac) o una costruzione nuova (S). Contro: a 55 m una sala di 14,6 m coprirebbe circa 15° di striscia; il disegno la stende su 9° (ma il primo piano è stretto, vedi sopra); e nessuna fonte letta nomina una rotonda coperta fra le rovine. **Resta non identificato con certezza.**

**Torre quadrata e torre merlata.** La torre quadrata alta accanto al campanile (312°, corretta 325-328°) sta presso lo spigolo nord-ovest: è con buona probabilità la torre del «palazzo fortificato con torre merlata» che Lanciani (p. 103) mette dentro l'area delle terme, oltre il campanile verso la Consulta (C, P debole). La torre merlata sopra la didascalia di Lanciani «Palazzo del card. di Vercelli» (circa 0-18°, verso il fronte nord e la Consulta) è nella direzione del giardino del cardinale di Vercelli che Lanciani (tav. 16) scrive sopra la fila nord (C). Tutte e due sono del Medioevo o del Cinquecento: **non vanno nell'852**.

**Du Pérac, tav. 32 (`perac33.jpg`, RIGUARDATA oggi).** Veduta dal lato che guarda a libeccio (sud-ovest), dunque verso nord-est: a sinistra della figura c'è il lato nord-ovest delle rovine, a destra il sud-est. A sinistra un corpo a muri dritti con **due grandi arcate e una terza minore**, finestre e porte, coperto da un **tetto a padiglione di coppi** (un tetto nuovo: Du Pérac lo disegna già lui); al centro il grande vano curvo alto (17-20 m), con due ordini di buche e un finestrone; a destra sale con volte a botte sfondate e un corpo con arcate. Il corpo di sinistra sta nello stesso quarto nord-ovest dove cadono gli archi di Wyngaerde: **compatibile**, ma non è dimostrato che sia lo stesso muro (i punti di vista sono diversi; nel 1560 gli archi sono senza tetto, nel 1575 il corpo ha un tetto) (S). Il grande vano curvo al centro di Du Pérac, se è la rotonda B, sarebbe la rovina su cui sedeva Wyngaerde (S).

### 5. Per chi costruisce (`termecostantino`, nell'852)

Regola dell'utente: ciò che era in piedi nel 1560 sta in piedi almeno così nell'852. Il modello oggi mette le terme 35-40 m troppo a est e il capo sud 30 m troppo a nord (sezione 7); le parti qui sotto vanno poste sulla pianta di Lanciani, non sul piano del modello.

| Parte | Dove (scena, dalla tav. 16) | Nell'852 | Altezza | Fonte | Certezza |
|---|---|---|---|---|---|
| rotonda sud (B), su cui sedeva il disegnatore | centro circa (17,8-18,3; -58,1 … -59,0) | in piedi come rudere alto e praticabile in cima | non data dalla striscia; Palladio: 29-30 m alla cima della cupola (ricostruzione); Du Pérac: vano curvo alto 17-20 m nel 1575; **senza cupola** | Lanciani p. 88 (figura seduta), P (punto), 12.8.3 | P, C; altezza S |
| muri del quarto nord-ovest con **tre grandi archi in fila**, spezzati poco sopra le chiavi, senza volte | fra (12,7; -63,8) e l'angolo (12,0; -67,4), forse fino alla fila nord a x 12-15 | in piedi fino a poco sopra l'imposta degli archi, **senza volte** | la striscia non dà metri; se sono sale laterali di Palladio, 17 m d'imposta-colmo (sezione a, tav. XV) come tetto massimo; Du Pérac: corpi laterali 9-14 m | F (striscia), P (settore), S (quale sala) | F, P, S |
| massa di rovine fra il punto di vista e gli archi (superfici spezzate a più livelli) | il corpo fra z -59 e -66 | rovina alta, cigli rotti, piante | — | F (striscia 0,47-0,62, guardata il 9 dicembre mattina) | F |
| rotonda ovest (vasca) | (12,1; -61,7) | probabilmente in piedi (se è l'edificio rotondo della striscia) **senza il tetto conico** | non data | S | S |
| lato est, fronte nord, piazza curva, rotonda est | — | **non documentati dalla striscia** (fuori dal settore visto o non riconosciuti); restano le altezze della sezione 12.8.3 | — | — | — |
| campanile, torre quadrata, palazzo con torre merlata, case e orti fra i voltoni, tetti conici e a padiglione | — | **no** (dopo l'852 o senza data) | — | Lanciani pp. 101-104 | L |

### 6. Buchi

- La torre dei Colonna alle Tre Cannelle non è nei file locali; il traguardo (a) è fatto con due soli punti (colonna Traiana, San Silvestro). Overpass non ha risposto (una domanda, 502).
- L'ala delle scuderie Rospigliosi del 1711 non è stata cercata: il «angolo» di Lanciani non è verificato contro il punto calcolato (che sta all'estremo sud, presso la rotonda B).
- Scarto sistematico del primo piano (8-25°) non spiegato; i due capisaldi vicini vengono solo da Lanciani (parola e pianta).
- La striscia oltre la Trinità dei Monti (x > 13 687) è senza capisaldi lontani misurati: la torre merlata è estrapolata. EST (613) non tarata (fuori dai capisaldi).
- La scritta a mano del disegnatore sopra una chiesa a x circa 10 950 (forse «giesia del papa», cioè San Pietro: da V a 279,9°, la striscia dà circa 284°) è letta in modo incerto e non usata nella taratura.
- Quale sala portasse i tre archi: non identificata (due candidati S). La rotonda col tetto conico: non identificata con certezza.
- Né la striscia né Du Pérac danno altezze in metri; quelle in tabella vengono da Palladio (ricostruzione) e da Du Pérac (stima a occhio, sezione 12.8.3).

## Archivio dell'utente del 9 dicembre 2026, sera: Canina CCI, Hülsen, Cozza

Subagente di sola ricerca, dalle 16:10 (orologio della macchina). File dell'utente in `src/prove/foto-utente/roma-antica-canina-hulsen-cozza-zip/` (non copiati, non in pagina, non toccati). I PDF sono stati resi in PNG col motore PDF di Windows (`Windows.Data.Pdf`, script `src/prove/ricterme-w/k-pdfpng.ps1`; niente browser, niente rete), uscite in `src/prove/ricterme-w/img/k-*`; il testo di Hülsen con `pdftotext -layout` in `src/prove/ricterme-w/k-hulsen.txt`. Script e ritagli `src/prove/ricterme-w/k-*`. Certezze: L letto, F visto in figura, P misurato su una pianta (con lo scarto), C congettura degli autori, S nostra. **Vale sopra le sezioni precedenti dove le contraddice.** Scritto man mano.

### A. Colle Oppio: Cozza 1985, figg. 40 e 41 (dal supplemento RIASA 1997), RIPORTATE sulla scena

**Che cosa si è guardato (F).** Le due immagini metriche dell'utente intere e a pezzi (ritagli `k-c40-*.png`, `k-c41-*.png`) e le tre pagine del PDF 03 rese in PNG (`img/k-cozza/`). Fig. 40, «Carta archeologica del Colle Oppio»: la carta di oggi (isolati, vie coi nomi: via G. Lanza, via in Selci, via delle Sette Sale, viale del Monte Oppio, via delle Terme di Traiano, via Mecenate, via Merulana, via Labicana) coi resti antichi neri o punteggiati e le scritte delle chiese (S PRAXEDIS, S VITI IN MACELLO, S LUCIAE IN ORPHEA, SS SILVESTRI ET MARTINI IN MONTIBUS, S PETRI AD VINCULA, S IOHANNIS IN CARAPULLO, S SALVATORIS, S FELICITATIS IN THERMIS, SS QUADRAGINTA, S PASTORIS, S IACOBI DE COLISEO, S CLEMENTIS), PORTICVS LIVIAE, THERMAE TRAIANI, SETTE SALE, DOMVS AVREA, THERMAE TITI, LVDVS DACICVS, LVDVS MAGNVS, il Colosseo. **Nessuna freccia del nord** in nessuna delle due figure (cercata: non c'è). Fig. 41, «La viabilità del Colle Oppio secondo L. Cozza»: stessa zona, legenda «Topografia antica» (tratteggio) e «Funzioni pubbliche» (grigio retinato); il recinto delle terme di Traiano in grigio, le Sette Sale, le terme di Tito in grigio, le vie antiche ricostruite in nero puntinato.

**Scala, verificata sulle barre (P).** Fig. 40: barra -50…200 m con tacche ogni 10 m, misurata col profilo dei pixel (`k-barra.py`): da 1127,5 a 2128,5 punti per 250 m, **4,004 punti per metro** (0 a 1328,5; 200 a 2128,5: 4,000). Fig. 41: barra -100…200 m (in alto) con tacche ogni 20 m: da 912,5 a 2111 per 300 m, **3,995 punti per metro**. La taratura dell'utente (1 punto = 0,25 m) è giusta entro lo 0,1 %. (La «1,675 punti per metro» della sezione del pomeriggio era sull'immagine ridotta.)

**Rotazione e posto: registrazione sui contorni.** Senza freccia, la rotazione si è cercata insieme alla traslazione, con la scala fissa della barra, facendo combaciare cinque contorni OpenStreetMap già nel progetto (`src/roma/grezzi/osm-monumenti.json`, `osm-monumenti2.json`) coi tratti neri della figura (distanza ai pixel scuri, `k-chamfer.py`): San Pietro in Vincoli (way 201882369), San Clemente (relation 326080), e i tre contorni «Thermae Traianae» (way 201942840, esedra sud-ovest; relation 13162787, esedra nord-est e due sale; way 201944797, rovine del lato sud). Formula scena→pixel della fig. 40: pixel = (429; 1187,5) + R(-0,4°)·((X-68)·40; (Z+16,4)·40); fig. 41: (381; 1212) + R(+0,05°)·(…) (`k-p2s.py` fa il contrario). **Rotazione -0,4° (fig. 40) e +0,05° (fig. 41): il nord è in alto, entro mezzo grado.** Con la scala libera la fig. 40 dà 4,020 punti per metro (+0,5 %) e -0,6°: la barra torna.

**Scarto, punto per punto (fig. 40, la base).**
| Caposaldo | Fonte del valore di scena | Scarto | Come |
|---|---|---|---|
| San Pietro in Vincoli, contorno | OSM 201882369 (progetto) | **1,0 m** di media (90 % entro 2,2) | distanza del contorno dai tratti della figura |
| San Clemente, contorno | OSM relation 326080 | **1,9 m** (90 % entro 4,8) | idem; la chiesa è tagliata dalla cornice in basso |
| Esedra sud-ovest di Traiano | OSM 201942840 | 0,4 m | idem (usata nella registrazione) |
| Esedra nord-est di Traiano e due sale | OSM 13162787 | 0,3 m | idem (usata) |
| Rovine del lato sud di Traiano | OSM 201944797 | 0,6 m | idem (usata) |
| Colosseo, centro | modello `colosseo` (57; 26) | **9 m** (figura: (57,9; 26,2)) | ellisse coi semiassi 94 x 78 m sul giro esterno disegnato (solo la metà est è nella figura: ± 4 m) (`k-ellisse-col.py`) |
| San Martino ai Monti | OSM 52721562, centro (107,19; -23,39) | circa 8 m | centro OSM contro la croce disegnata (la croce è sull'incrocio, non sul baricentro) |
| Santa Prassede | OSM 44448525, centro (110,99; -41,57) | circa 6 m | idem |
| Santi Vito e Modesto | OSM 95930238, centro (134,69; -37,33) | circa 8 m | idem |
| Via Merulana | OSM 22878481, 100304834… | 4-8 m | linea mediana OSM contro i due fili della via disegnata |
Controllo indipendente (non usato nella registrazione): **Sette Sale**, contorno OSM 201950170 del fascicolo (centro (117,14; -1,95), sezione 8): sulla fig. 40 il centro del blocco cade a **(117,2; -2,3)**, scarto 3,5 m. **Scarto del riporto: 1-2 m sui contorni, 6-9 m sui centri delle chiese e del Colosseo.** La fig. 41 sulla stessa formula torna entro 0,3-0,6 m sui tre contorni di Traiano, ma si guasta lontano (San Pietro in Vincoli 3,9 m, San Clemente 8 m): la fig. 41 si usa solo per l'area delle terme; per il resto vale la 40.

**Misure (P; scarto del riporto 2-5 m, lettura della linea 2-10 m; coordinate di scena).**
| Parte | Cozza (scena) | Modello oggi | Lanciani (sezione 2) | Scarto del modello |
|---|---|---|---|---|
| Recinto, angolo ovest (esterno del muro) | **(68,3; 0,5)** (fig. 41, `k-c41-g-W.png`) | angolo SO (79,0; 7,6) | SO (70; 0) | 130 m |
| Recinto, angolo nord (dove il muro esterno gira) | **(82,0; -18,0)** (`k-c41-g-N.png`) | NO (93,5; -17,5) | NO (83; -15,5) | 115 m |
| Esedra nord (a semicerchio, sull'angolo nord, aperta verso sud-est) | centro **(84,9; -15,7)**, larga circa 55-60 m fuori | esedra a (93,5; -17,5)+… | — | — |
| Esedra est (l'«esedra nord-est» di Platner: nera, a nicchie, con un secondo arco puntinato fuori) | centro **(104,5; -3,1)**; raggio circa 25 m (muro), 33 m (arco puntinato) | NE (117,7; -3,5) | NE (104; -3) | 130 m |
| Esedra sud-ovest (lato nord-ovest, presso l'angolo ovest) | centro **(71,8; -1,7)** | — | (70; 0) | — |
| Lato nord-ovest del recinto (muro esterno, angolo ovest → nord) | **230 m, rilevamento 36,6°** | 290 m (zN-zS) a 30° | 197-199 m | lato e verso |
| Lato nord-est (angolo nord → centro dell'esedra est) | **270 m, rilevamento 123,4°** | 280 m a 120° | 289 m (lato SO-SE) | — |
| Asse delle terme | **circa 33-37° dal nord** (due lati: 36,6° e 33,4°) | 30° (ry -0,524) | 30° (Platner, L); 30,1° (Lanciani, P) | 3-7°: dentro lo scarto della lettura; non cambiare l'asse per questa sola misura (S) |
| Centro del recinto (metà fra angolo ovest e angolo est ricavato) | **circa (86,8; -0,1)** ± 1,5 | (97,4; 3,7) | (87,5; -1,3) | **circa 112 m verso est-sud-est** |
| Lato sud | NON è un muro grigio: il grigio finisce contro i resti della domus Aurea (z circa 7,7 nel mezzo); sotto, a tratteggio, il semicerchio dell'esedra-teatro col fondo a **(82,5; 15,0)** | esedra-teatro a sud | fondo (83; 14,4) | posto del teatro: confermato |
| Domus Aurea (padiglione ovest, nero) | da x 77,5 a 99,9 e da z 5,6 a 12,6 (circa 220 x 70 m), col cortile rettangolare a ovest | — | — | — |
| **Sette Sale** | centro **(117,2; -2,3)**; **61 x 45 m**, lato lungo quasi sul meridiano (lato ovest diritto; lato est curvo nella fig. 41); a ovest, staccato, un corpo lungo e stretto da (112,7; -3,5) a (113,7; 0,3), circa 37 x 10 m | non c'è | OSM 201950170: 60,6 x 40,7 m, asse 179° | la cisterna è girata di circa 35° rispetto alle terme; dista **127 m** dal centro dell'esedra est e circa 305 m dal centro del recinto |
| Collegamento terme → Sette Sale (fig. 41, fascia grigia) | da (106,5; -0,2) a (113,2; -5,5) | — | — | F (funzione non detta) |
| **Terme di Tito** (fig. 41, grigio) | rettangolo da x **63,0 a 75,5** (125 m) e da z **4,6 a 15,7** (110 m), con un **avancorpo al centro del lato sud** largo circa 48 m (x 66,6-71,4) fino a z **17,9**; il lato ovest un poco obliquo | corpo z 3,25-13,75, x 62,75-73,25, caldarium tondo fino a 15,25 | x 62,5-74,1, z 5,0-15,6, scala fino a 18,7 | Cozza sta con Lanciani: il corpo del modello è **14-19 m troppo a nord**; a est Cozza arriva 20 m oltre il modello (bordo della fig. 41, scarto qui 5-10 m) |
Lo stesso vale per la fig. 40: l'esedra-teatro e la domus Aurea cadono negli stessi punti (`k-c40-g-traiano.png`).

**Le vie antiche della fig. 41 (Cozza, nero puntinato; P ± 10 m; C: sono la sua ricostruzione).**
| Via | Punti (scena) | Nota |
|---|---|---|
| Lungo il lato nord, fino all'arco di Gallieno (il clivo Suburano, scritta di Lanciani; Cozza non scrive nomi) | (61,5; -25,7) → (90,7; -25,0) → (118,5; -39,6) → (135,0; -38,9) | passa a nord della Porticus Liviae |
| Dall'arco di Gallieno verso sud (lungo le vie Merulana e Mecenate di oggi) | (135,0; -38,5) → (134,6; -18,3) → (128,2; -3,3) → (111,0; 29,0) fino alla Labicana | a est delle Sette Sale |
| Labicana antica | (76,5; 23,0) → (99,8; 25,3) → (139,7; 31,2) | come la via Labicana del modello entro circa 10 m |
| Via diritta da nord a sud a ovest della domus Aurea e del Ludus Dacicus | (76,5; 5,8) → (76,5; 23,0) | fra le terme di Tito e la domus; arriva alla Labicana |
| Collegamento terme → Sette Sale | vedi sopra | |
Nessuna via disegnata davanti alla facciata nord-est delle terme fra l'esedra nord e l'esedra est, salvo la fascia grigia verso le Sette Sale.

**Per chi costruisce (Traiano, Tito, Sette Sale; vale sopra le sezioni 1, 2, 8).**
- `traiano`: la **terza misura** c'è e conferma Lanciani: centro del recinto circa **(87; -0,5)** (Lanciani 87,5; -1,3), il modello a (97,4; 3,7) è circa **110 m** fuori verso est-sud-est; angoli e esedre come nella tabella; asse 30-37° (si tiene 30°, L). Lato lungo del recinto: 270-290 m (Cozza, Lanciani); lato corto 200-230 m. P, scarto 5-10 m.
- `tito`: spostare il corpo verso sud (facciata nord a z circa 4,6-5,0), avancorpo al centro del lato sud (scala o caldarium: Cozza non dice quale). P.
- `settesale` (nuovo): centro (117,2; -2,3), 61 x 45 m, lato lungo nord-sud; un corpo stretto a ovest. P (due fonti: OSM e Cozza, 3,5 m fra loro).
- Interni: nessuno (1.0).

**Buchi.** Le figure non hanno il nord: la rotazione viene dai contorni OSM (mezzo grado). L'angolo sud e l'angolo est del recinto non si leggono (sovrapposti alla domus Aurea e all'esedra est): il centro è ricavato. Il testo di Cozza 1985 (p. 472 e la tavola fuori testo) non è nell'archivio: le funzioni dei corpi e le date delle vie non sono lette.

### B. Caracalla: Hülsen, «Erläuterungen zur Restauration» (Iwanoff, *Architektonische Studien* III, 1898, pp. 23-45)

**Che cosa si è letto e guardato.** LETTO tutto il testo del capitolo III dallo strato di testo del PDF (`k-hulsen-u.txt`, 770 righe; tedesco con errori di riconoscimento: dove una cifra era dubbia la si è riscontrata sull'immagine della pagina). Le pagine 31-32 (piscina grande, prima parte) sono in parte coperte da una figura e il testo salta: non lette per intero. GUARDATE le 28 pagine rese in PNG (`img/k-hulsen/`, provini `k-hulsen-provini.png`), e a piena misura le tavole **A** (pianta, p025), **J** (pianta del caldario rilevata da G. Tognetti, p026), **K** (fotografia, p027: è stampata capovolta nel PDF), **L** (fotografia, p028).

**Le misure delle tavole (P).**
- **Tav. A**: barra verticale 0-100 m (le cifre si leggono male; la barra misura 740 punti fra le tacche estreme, **7,40 punti per metro**, tacche ogni 10 m a 74-75 punti). Controllo: il corpo centrale misura **222,5 x 113 m** (profili dei pixel, `k-hulsen` p025): torna coi 220 x 114 del modello e i 225 x 116 di OSM (sezione 3) entro il 2 %. **Recinto**: fronte (fila A delle botteghe, da angolo ad angolo) **313 m**; profondità dalla faccia esterna della fila A al muro di fondo delle cisterne O circa **345 m** (± 5 m); le esedre dei fianchi sporgono circa **37 m** oltre il lato (la loro corda è l'arco puntinato). Il caldario (rotonda CC) sporge circa **36 m** oltre la fronte posteriore delle sale FF-HH, vasca absidata compresa. È una pianta dello stato di fatto **con le parti restaurate da Iwanoff** (la legenda dice che le lettere sono quelle delle sue tavole I e II): non tutto ciò che è disegnato era in piedi.
- **Tav. J** (Tognetti, dopo gli scavi dal 1878): barra 0-40 m, **23,55 punti per metro**. Il diametro della rotonda fra i piloni, scritto sul disegno, è **33,82 m** (misurato 33,7 m; fra i fondi delle nicchie 37,6 m); Platner 35 m. Si leggono le quattro vasche rettangolari nei piloni e la vasca grande con l'abside di fronte all'ingresso; le sale BB col doppio passaggio e il muro a schermo; i due cortili DD e LL.
- **Tav. K** (F): il caldario nel 1898: **due piloni altissimi** in piedi ai lati, e fra loro muri più bassi con le finestre arcuate; niente cupola. (Nel PDF la tavola è capovolta: guardata girata.)
- **Tav. L** (F): il retro del corpo nel 1898 (sale FF, GG, HH, «per lo stato attuale», L): una fila lunga di muri alti spezzati in cima, con arcate e nicchie, e prato davanti. Hülsen avverte in nota che la tavola unisce due fotografie e che l'inclinazione della linea alta dei muri è un effetto della prospettiva: in realtà è orizzontale. Per la regola «ciò che è in piedi oggi»: nell'852 il retro del corpo è una fila di muri alti senza volte.

**Che cosa dice Hülsen (L; le frasi sono tradotte; V = visto sui resti o negli scavi, A = attribuito o ricostruito).**
| Parte | Hülsen | V / A |
|---|---|---|
| Recinto, fronte | «portico a due piani verso la via Appia (via Nova)» con camere per bagni singoli e magazzini (A della pianta) | V (la fronte esiste), A (uso) |
| Giardino fra corpo e recinto | «poggia su sostruzioni voltate», come mostrano i pozzi di luce ancora conservati | **V**: il giardino rialzato è su gallerie (chiude in parte il buco della sezione 3; la quota no) |
| Esedre dei fianchi | E sala a cupola, F cortile aperto, G piscina profonda (**2,20 m**, la più profonda delle terme: un natatorio per gli atleti), H corridoio aperto, J portico curvo a pilastri con un ingresso diretto dalla strada; semicolonne di mattone stuccato con capitelli e basi di marmo; nella esedra sud «distrutte quasi fino al pavimento» | V |
| Fondo | K scala dallo xysto all'altura (o grande sala); L grande sala con nicchie e colonne («senza motivo» detta palestra); M sala irregolare, forse ninfeo; N gradinata («cosiddetto stadio»); O **serbatoio a due piani** per l'Aqua Antoniniana | V (resti), A (nomi) |
| Cisterne | l'acqua entrava nelle camere basse e usciva dalle alte; erano vasche di decantazione come le Sette Sale a Traiano; nel 1898 «di nuovo interamente interrate» | A (funzione, da Blouet), V (interrate) |
| Stadio | rimesso in luce di recente ma molto distrutto dal Cinquecento; scale da un corridoio voltato interno (Iwanoff e l'Anonimo Destailleur), non solo dal basso (Blouet) | A |
| Sala L sul fondo | quattro grandi monoliti di granito grigio sulla fronte verso lo xysto; due fusti di **1,10 m** di diametro trovati nel 1881 con un capitello ionico | V |
| Corpo, ingressi | **quattro portali sulla fronte e due su ogni fianco** (a e b della tav. A); due danno nel vestibolo della piscina, gli altri nelle sale delle palestre | V |
| Palestre | colonne del cortile di **59 cm**, granito grigio liscio o giallo antico e pavonazzetto scanalati, capitelli corinzi; colonne maggiori verso le sale S di **90 cm**, granito, capitelli compositi; sopra il portico una **terrazza** a mosaico per gli spettatori; pavimento a squame di marmo bianco, giallo, porfido, serpentino | V |
| Piscina grande (natatio) | coperta o scoperta: controversia aperta. Blouet e Palladio: scoperta; Guattani (la «cella soliaris» della Vita di Caracalla), Canina e Iwanoff: coperta, Canina e Iwanoff con un soffitto piano su travi di metallo. Negli scavi 1872-73 sbarre di ferro di circa 1 m piegate a uncino; luce delle travi che servirebbero **22 m**. Hülsen non decide | divergenza: lo si dice |
| Sala grande AA | **otto colonne colossali di granito, diametro 1,80 m**; quattro vasche nei piloni d'angolo dietro colonne di porfido; l'ultima colonna tolta nel 1564; un frammento d'iscrizione del IV secolo forse «praefectus urbi» | V |
| Tepidario BB | piccola sala con due vasche calde; coperta «senza dubbio» da una cupola | V (vasche), A (cupola) |
| Caldario CC | niente vasca tonda al centro (gli scavi lo escludono); **quattro vasche rettangolari nei piloni** e una vasca maggiore di fronte all'ingresso, con l'abside che sporge **circa 5 m** fuori; centro della rotonda **quasi 40 cm** fuori asse (Tognetti); rinforzi esterni della rotonda «di età molto tarda»; pavimento rappezzato tardi con pezzi di riuso (un monogramma del IV-VI secolo, il nome SIRICII) | V |
| Finestre del caldario | **nessun finestrone nella zona bassa** (Blouet sbagliava); la luce entrava solo dalle finestre alte | V (resti), A |
| **Cupola del caldario** | Blouet (con Palladio): cupola impostata sopra i finestroni più alti, a **29 m** dal pavimento, cima a **46 m**. Iwanoff (e prima l'Anonimo Destailleur, e Durm): sopra gli archi delle finestre restano le unghie delle volte («Stichkappen») murate con cura, dunque la cupola cominciava più in basso, all'imposta degli archi delle finestre, e la cima stava «circa sei metri più in basso»: **circa 40 m**. Cambia anche l'aspetto del retro | V (le unghie), A (la quota: 40 m è ricostruita) |
| Cortili LL (cisterne del corpo) | cisterne a due piani: tre camere sotto, due sopra; una scala stretta fino al tetto delle cisterne, poi scale di legno; una porta a circa **20 m** dal suolo verso la sala FF con due mensole di travertino | V |
| Sale del retro (FF, GG, HH) | quattro per parte del caldario, aperte con ingressi larghi verso lo xysto e il sole del pomeriggio; nessun riscaldamento; le sale d'angolo forse coperte da tetti di legno (non scoperte come per Blouet e Iwanoff); davanti alla metà nord del retro, nel 1826, colonne di **granito rosso** dei quattro ingressi, cadute in fila | V (colonne), A (tetti) |
| Rivestimenti | dentro: zoccoli di marmo (africano, verde antico, giallo, bianco), sopra stucco rosso negli spogliatoi; pavimenti a mosaico e marmo. **Della fronte esterna Hülsen non dice nulla** (vale Blouet: intonaco, sezione 9) | V |
| Sotterranei | gallerie per il combustibile; gli accessi ai forni solo da sotto | V |

**Per chi costruisce (Caracalla; vale sopra le sezioni 3, 9 ed E1 dove le contraddice).**
| Voce | Modello oggi (`termeCaracalla`, `corpoTerme`) | Fonti | Certezza |
|---|---|---|---|
| Cupola del caldario, cima | muro `h` 3,4 (34 m) più una cupola di 0,6 raggi: **circa 44 m** (lettura del codice, S) | Blouet **46 m**; DeLaine **45-46 m** (sezione E1, quattro sezioni); Iwanoff e Hülsen **circa 40 m** (imposta più bassa, dalle unghie viste) | divergenza: due contro uno; il modello sta in mezzo. Hülsen ha l'argomento visto sui resti, DeLaine è più recente e misura le sue tavole: **lasciare 44 m e dirlo**, o scendere a 40-42 se si segue Hülsen (S) |
| Diametro del caldario | r 1,7 (34 m) | 33,82 m fra i piloni (Tognetti, tav. J); 35 m (Platner) | P, L: giusto |
| Sporgenza del caldario | `sporge` 2,6 (26 m) | circa 36 m oltre il retro (tav. A, abside di 5 m compresa); Krencker circa 28 m | P: il modello è corto di circa 10 m (ma la tav. A misura fino all'abside) |
| Finestre del caldario | due file di fornici (`fornici` a 0,14 e 0,58 dell'altezza) | **solo le finestre alte**: niente finestroni in basso | V (Hülsen): togliere la fila bassa |
| Sala grande | crociere su 58 x 24 m | otto colonne di granito di 1,80 m (L, V); da fuori non si vedono | interni: no (1.0) |
| Corpo | 220 x 114 m | 222,5 x 113 m (tav. A) | P: giusto |
| Recinto | 337 x 328 m (it.wikipedia) | 313 m di fronte, circa 345 m di profondità fino al fondo delle cisterne (tav. A); Lanciani 320 x 325 | P: la fronte del modello è larga 24 m di troppo; la profondità dipende da dove si misura |
| Esedre dei fianchi | raggio 3,45 x 5,4 unità | sporgono circa 37 m (tav. A); piscina G profonda 2,20 m; portico curvo J con ingresso dalla strada | P, V |
| Ingressi del corpo | non letto nel codice in questo giro | quattro sulla fronte, due per fianco, nessuno sul retro (con Krencker) | V |
| Giardino | piano | su sostruzioni voltate (V); la quota resta un buco | V |
| Retro e caldario nell'852 | storia degli stati non letta nel codice in questo giro | tav. K e L: due piloni del caldario altissimi e la fila dei muri del retro in piedi nel 1898 | F: lasciare in piedi senza volte |
| Interni | — | piscina coperta o no, terrazze sopra le palestre: interni, non per la 1.0 | — |

**Divergenze.** Cupola: 46 m (Blouet, DeLaine) contro circa 40 m (Iwanoff, Hülsen). Piscina grande: scoperta (Palladio, Blouet; Platner «probably open to the air») contro coperta (Guattani, Canina, Iwanoff), Hülsen non decide. Recinto: 313 x 345 (tav. A, fino al fondo delle cisterne) contro 337 x 328 (it.wikipedia, nel modello) e 320 x 325 (Lanciani). Camere delle cisterne: Hülsen non le conta.
**Buchi.** Le tavole d'atlante (I-XXVI, con III fronte verso la via Appia e IV retro) non sono nell'archivio: le altezze della fronte e del retro restano DeLaine (E1) e Blouet. La quota del giardino sopra la via Nova: non detta. Le pp. 31-32 lette a metà. Le cifre della barra della tav. A lette male (0-100 m dato per la lettura della sessione principale e per la misura del corpo).

### C. Nerone: Canina, *Gli edifizj di Roma antica* IV (1851), tav. CCI, «Terme di Nerone ed Alessandrine»

**Che cosa si è guardato (F).** La copia ruotata dell'utente (`01b-…-lettura.jpg`, 5000 x 3779) e la pagina del PDF resa in PNG (`img/k-canina/p001.png`). Nessuna scritta in pagina oltre le didascalie dei disegni.

**Che cosa c'è.** In alto l'«Elevazione della parte anteriore»; sotto la «Sezione per il lungo»; in basso a sinistra «Colonne rinvenute nel luogo X», «Sezione per traverso, parte I», «Sezione per lungo de' frigidarii»; a destra «Angolo del frigidario X», «Sezione per traverso, parte II», «Sezione per traverso dei frigidarii»; al centro la **pianta**, con la scritta in basso «Parte delle terme posta verso quelle di Agrippa». Le lettere della pianta tornano con quelle del testo (vol. III, pp. 70-72, sezione «Canina, *Edifizj* III»): A esedra d'accesso a colonne (in basso, sporgente), B vestibolo, C sala centrale a crociera («cella calidaria»), D la grande vasca «OCEANO», E portici, F due grandi vasche nei cortili a colonne, G, H, I sale, M, N sale minori, O, P, Q, R la fila di sale sul lato dell'ingresso, T i portici curvi per gli spettatori (due esedre a colonne in alto), **S S S V S S S la cinta col sisto V in alto e i muri laterali: è la cinta che Canina aggiunge (L, dal testo)**. In nero pieno, a destra in alto, i resti visti («Angolo del frigidario X»).

**Scale (P debole).** Due barre: a sinistra «Scala di metri … per le elevazioni di 1 a 300» con sotto i piedi romani antichi 0-100; a destra «Scala di metri … per la pianta» (il rapporto stampato non è leggibile con certezza) con i piedi romani 0-200. Dalle cifre della barra delle elevazioni: **17,5 punti per metro** (10 m ogni 175 punti, `k-can-barra-sx.png`); da quella della pianta circa **7,2 punti per metro** (± 5 %; tacche fitte e cifre piccole, `k-can-barra-dx.png`).

**Misure (P debole, ricostruzione).** Pianta: il blocco delle terme largo circa **218 m** (senza la cinta), circa **242 m** con la cinta; Platner 190 m, Lanciani 191: o la scala della pianta è letta male, o Canina allarga (da dire). Alzati: corpo centrale nella elevazione anteriore circa **31 m**; ali circa **20 m**; cornice dei colonnati della fronte circa **10,6 m**; sala centrale nella sezione per il lungo circa **31 m**. **Tornano con Palladio** (sala centrale circa 30 m, portici 10,7-13 m; archivio del pomeriggio): Canina riprende le altezze di Palladio.

**Che cosa copia e che cosa aggiunge.** Copia da Palladio (tavv. III e IV di Bertotti Scamozzi, archivio del pomeriggio) la pianta: la sala centrale a crociera, le palestre coi cortili a colonne, le esedre curve a colonne delle palestre, la fila delle sale sul lato opposto, il semicerchio di colonne staccato sull'asse. Aggiunge: la cinta col sisto (L, sua dichiarazione); i nomi delle sale (C «cella calidaria», D «Oceano»); le decorazioni degli alzati («la più probabile decorazione», L). **E gira il verso**: per Canina la fronte d'ingresso (A, col semicerchio di colonne) è il lato verso le terme di Agrippa, cioè il lato sud; per Platner le terme «fronted north» e quel semicerchio di Palladio è il caldario che sporge a sud. Divergenza da dire: il modello segue Platner (fronte a nord).

**Per chi costruisce (Nerone).** Nulla di nuovo da costruire: la tavola è una restituzione ottocentesca su Palladio, con la cinta inventata da Canina (C). Le altezze confermano l'ordine di grandezza di Palladio (sala 30-31 m, ali 20 m, colonnati 10-11 m). Non aggiungere la cinta.
**Buchi.** Il rapporto della scala della pianta (non leggibile con certezza); il confronto puntuale delle lettere con la tav. III di Palladio (fatto a vista, non sala per sala).

### D. Richieste per la biblioteca (`05-Richieste-per-la-biblioteca.md`, letto)
L'utente andrà a chiedere in biblioteca, per le terme: l'originale di Cozza 1985 (tavola fuori testo e p. 472, fig. 5), de Fine Licht 1974 e 1990 (Traiano e Sette Sale, con la fig. 107 del secondo), Ghini 1988 (terme Alessandrine, per controllare Canina) e Yegül 1992 (piante comparate con le scale); il resto della lista è per teatri, stadio, circo Flaminio e Sessorio.

## TABELLA UNICA PER CHI COSTRUISCE LE TERME (9 dicembre 2026, sera): vale sopra tutto il resto

Subagente di sola preparazione, dalle 16:56 (orologio della macchina). Nessun dato nuovo dalle fonti: solo ciò che le sezioni sopra sostengono, scelto fra gli strati; nessun file di codice toccato (letti in sola lettura `js/monumenti.js`, `js/dati.js`, `js/citta.js`, `js/mura.js`). Le vie restano fuori, salvo gli ingressi. Niente interni (versione 1.0).

**Sigle delle sezioni.** §1-§11 le sezioni numerate; §12.1-§12.8.7 le sottosezioni della 12; LET = «Letture del 9 dicembre 2026 (fonti aperte)» (E1 DeLaine, E5 Paulin, E8 Bertotti Scamozzi, E9 Lanciani *Ruins*, E14 Platner); PAN = «Panorama di van den Wyngaerde»; CAN3 = «Canina, *Edifizj* III»; IH = «Iwanoff e Hülsen 1898» (solo gli elenchi); POM = «Archivio dell'utente del 9 dicembre 2026, pomeriggio»; ARC = «Gli archi delle terme di Costantino sulla pianta»; SA, SB, SC = «Archivio dell'utente del 9 dicembre 2026, sera», parti A (Cozza), B (Hülsen su Caracalla), C (Canina CCI). Certezza: **L** letto, **F** visto in figura, **P** misurato su una pianta riportata (con lo scarto), **C** congettura degli autori, **S** supposizione o scelta nostra.

**Regola del verso (`ry`), controllata sul codice.** In `js/monumenti.js` la funzione `globale(o,lx,lz)` (riga 5282, la stessa formula in `suTerreno` e `suSuolo`, righe 1070 e 1075) porta un punto locale nel mondo così: **x = o.x + lx·cos ry + lz·sin ry; z = o.z − lx·sin ry + lz·cos ry** (rotazione di three.js attorno all'asse verticale). Il contrario: **lx = dx·cos ry − dz·sin ry; lz = dx·sin ry + dz·cos ry**, con dx, dz dal punto della voce. Quindi: il −z locale (il lato dove `corpoTerme` mette la facciata, `z0` negativo) guarda verso un rilevamento di **−ry** (in gradi: −ry·57,3, contati dal nord verso est); il +x locale guarda a 90° − ry·57,3. **ry negativo = girato dal nord verso est.** Esempi dal modello: `traiano` ry −0,524 → facciata a 30°, +x locale a 120°; `caracalla` e `diocleziano` ry −0,78 → fronte a 44,7° (nord-est), esedra a teatro di Diocleziano sul +z locale (224,7°, sud-ovest): torna con le fonti; `termecostantino` ry −0,2 → 11,5°. Le zone rettangolari (`[x, z, [a, b], …]`) girano col monumento (riga 5322).

**Che cosa vale fra gli strati.** Per il posto: le piante riportate sulla scena (Lanciani §1-§7, Cozza SA) sopra i numeri dell'enciclopedia; Cozza (SA) conferma Lanciani per Traiano e Tito. Per le altezze: le misure scritte o tarate (Perucchio, guida, Wikipedia per Diocleziano; sezioni di DeLaine con la scala per Caracalla) sopra le ricostruzioni di Palladio (che restano solo ordine di grandezza, S); le vedute (Du Pérac, Giovannoli, Wyngaerde) dicono che cosa stava in piedi, non quanto era alto. Per l'852: la regola dell'utente, «ciò che è in piedi oggi (o nel Cinquecento) era in piedi almeno così nell'852», e la regola del progetto sulla tabella `TETTO` (volte e cupole delle terme non cadono senza una fonte: `TETTO` riga 5811, tutte le terme hanno `{k:0}`).

### Traiano (`traiano`) e Sette Sale (`settesale`, nuova)

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte (sezione) | Certezza |
|---|---|---|---|---|---|---|
| **Traiano** | centro del recinto | **(87,0; −0,5)**, ± 5 m (media di Cozza (86,8; −0,1) e Lanciani (87,5; −1,3), 14 m fra loro); da affinare ai minimi quadrati sui resti delle righe «angoli» qui sotto | centro del disegno (98,3; 2,1); voce a (97,4; 3,7) | **circa 116 m verso ovest-nord-ovest** (dx −11,3, dz −2,6 unità) | SA («Per chi costruisce»), §2 «Il risultato più importante» | P (due piante indipendenti) |
| | asse | **ry −0,524** (30° dal nord) | −0,524 | nulla | Platner (§2, L); Lanciani 30,1° (P); Cozza 33-37° (SA): scartato come misura sola, dentro lo scarto della lettura (SA lo dice) | L, P |
| | larghezza (x locale, lato sud) | **280 m** senza le esedre | 280 m (`L` 28) | nulla | Platner 280 (L); Lanciani 289 (P); Cozza 270 dall'angolo nord al centro dell'esedra est (P) | L |
| | profondità (z locale, lati ovest ed est) | **210 m** senza le esedre | 290 m (`zN` −16,35, `zS` 12,6) | **−80 m** | Platner 210 (L); Lanciani 197-199 (P); Cozza 230 fino a dove il muro gira all'angolo nord, esedra compresa (P): scartato come lato, è il giro esterno | L, P |
| | lato nord | nessun recinto: la facciata del corpo, col portale al centro | così | nulla | Platner (§2, L) | L |
| | angolo e esedra nord-est | esedra a nicchie col centro a **(104,5; −3,1)** (Cozza) = (104; −3) (Lanciani) = relazione OSM 13162787; dal centro scelto cade sull'angolo NE locale (lx 13,9; lz −11,0) | esedra NE a (117,7; −3,5) | 130 m | SA, §2 | P (± 3 m) |
| | angolo e esedra sud-ovest | angolo esterno del muro **(68,3; 0,5)** (Cozza); esedra col centro (71,8; −1,7) (Cozza) / (71,4; 0,3) (OSM 201942840, resto in piedi) / (70; 0) (Lanciani) | angolo SO (79,0; 7,6) | 130 m | SA, §2, controllo 7 dicembre | P (0,4 m sul contorno OSM) |
| | esedra nord (sull'angolo NO, fuori della linea della facciata) | semicerchio aperto verso sud-est, centro **(84,9; −15,7)**, largo fuori 55-60 m | esedra NO a (93,5; −17,5) | 90 m | SA | P |
| | angolo sud-est | rovine OSM 201944797 (95; 14,5); non letto da Cozza (sotto la domus Aurea) | (103,2; 21,6) | 100 m | §2, SA «Buchi» | P (debole) |
| | regola sugli angoli | i centri delle esedre NON fanno un rettangolo (lato nord 244 m, sud 289): si adatta il rettangolo di 280 x 210 ai resti ai minimi quadrati e si scrivono gli scarti | — | — | §12.8.7 | — |
| | esedra-teatro | dal **mezzo del lato sud**, gradinate su muri radiali sopra le sale della domus Aurea | semiassi 46,5 x 37 m (`ex` 4,65, `ez` 3,7) dal mezzo del lato sud | vedi DA DECIDERE T1: il fondo letto, (82,5; 15,0) (Cozza) e (83; 14,4) (Lanciani, OSM 201933488), cade 40-48 m a est dell'asse del rettangolo scelto (il mezzo del lato sud viene a circa (81,7; 8,6), l'apice sull'asse a circa (78,6; 14,0)) | Platner (L); §2, SA (P); §12.8.7 | L (mezzo), P (fondo) |
| | biblioteche | due esedre di 29 x 15 m separate dal giardino da un colonnato, abside al centro con cinque nicchie per parte, due ordini di nicchie (sotto alte 4,5 m, sopra 3,36; larghe 2,13; profonde 0,76; podio 1,15-1,4 m), agli angoli del lato dell'emiciclo; che fossero biblioteche non è sicuro | quattro esedre d'angolo con nicchie | forma delle due esedre sud, se costa poco | §12.6 (Nicholls, L), Yegül fig. 154 (F) | L, F |
| | esedre grandi a metà dei fianchi | due, a est e a ovest | non ci sono | **NON costruire in questo giro**: posto non misurato, e Platner nomina solo le esedre dei quattro angoli | §2 (fig. 138, F senza scala) | F |
| | natatio | grande, **scoperta**, circa 80 x 60 m, sull'asse subito dietro la facciata nord | `nat:[6.4,3]` (64 x 30 m) | allargare | §2 (tav. 23, P) | P |
| | sale rotonde | due, ai lati della natatio (una a (85; −7)), diametro 25,7 m, cupola alta 31-32,5 m | non ci sono | aggiungere | §2 (P), §12.8.2 (Palladio, S) | P, S |
| | sala centrale | a crociera, colmo circa **33,5 m** | `sala:[6,2.5,3.8]`: 38 m | −4,5 m | §12.8.2 (Palladio tav. VIII) | S (misura letta su ricostruzione) |
| | palestre | cortili a colonne ioniche (9 diametri), portici 8-9 m | `pal:[3.6,6]` | nulla (palestre coperte di Krencker scartate: ipotesi sola) | §2, §9, §12.8.2 | L, S |
| | caldarium | sull'asse, a sud, sala con absidi (non tonda), verso sud-ovest per il sole | tondo, r 15,5 m, sporge 19, alto 32 | forma | §2 (fig. 138, F; Hülsen in Platner, L) | F |
| | recinto, muro e portico | 14,5 m, arcate aperte; esedre del recinto a mezza cupola 24-29 m; corpi a tre piani ai capi 16 m sopra il giardino più un piano basso | muri `muroTerme` alti 15 m | quasi nulla | §12.8.2 | S |
| | terrazza | piano artificiale sopra la domus Aurea; muro di sostegno «Scavi 1812» a x 76-76,5; quote 47 (colle) e 26,1 (Colosseo) | terrazza e piano fermo (`FERMI_TAB.traiano`) | si spostano con tutto | §2, §1 | P |
| | materiali esterni | intonaco (nessuna fonte per Traiano: Platner lo dice per Diocleziano, Caracalla, curia, basilica di Costantino «etc.») | intonaco | nulla | §4, §9 | S |
| | ingresso | al centro della facciata nord; davanti nessuna via disegnata fra esedra nord ed esedra est (Cozza); il clivo Suburano passa a nord della Porticus Liviae | `INGRESSI` 'giro'; `ACCESSI` (102,07; 25,47)-(102,07; 27,77), sul lato sud vecchio | togliere il tratto `ACCESSI`; tratto nuovo alla porta nord: schema (parte vie) | Platner (L), SA (vie di Cozza, C), §2 | L, C |
| | acquedotto | nessuna fonte letta nomina l'acquedotto; le Sette Sale sono la cisterna (vasche di decantazione per Hülsen, A) | — | nulla da disegnare | SB, §8 | — |
| | anni | 109 uso; IV-V secolo in funzione (Campaniano, CIL VI 1670); 537 acquedotti; poi abbandonate; «gradually diminishing ruins» fino al Cinquecento; nell'852 in piedi lato sud, esedre, gran parte dei muri (Giovannoli 1616: muri altissimi e una mezza cupola a cassettoni) | `[[109,'uso'],[537,'abbandonato']]`; `TETTO` {k:0} | nulla | §2, §12.4 | L (fatti), S (anno 537) |
| **Sette Sale** | posto | contorno OSM 201950170, centro **(117,14; −1,95)**; Cozza (117,2; −2,3): 3,5 m | non c'è | voce nuova IN FONDO a `M`, `tardi:true` | §8, SA | P (due fonti) |
| | misura e verso | 60,6 x 40,7 m (OSM; Cozza 61 x 45), lato lungo nord-sud (asse 179°: **ry ≈ 0**); lato ovest diritto, lato est (il fondo) curvo | — | — | §8, SA, §12.6 | P, F |
| | camere | **nove** camere parallele su due livelli, larghe oltre 5 m, lunghe 30-40 m, volte a botte, porte ad arco sfalsate; in basso una fronte di nove nicchie ad arco alternate a vani con una finestrella; le camere corrono est-ovest (lettura nostra dalla misura del blocco) | — | — | §12.6, §12.7 (Sovrintendenza, F e L); Giovannoli 1616 (§12.4, F) | F, L; verso S |
| | corpo a ovest | corpo lungo e stretto, circa 37 x 10 m, da (112,7; −3,5) a (113,7; 0,3) | — | basso, schema | SA | P (funzione ignota) |
| | collegamento verso le terme | fascia da (106,5; −0,2) a (113,2; −5,5) | — | solo se costa nulla | SA | F |
| | altezza | **NON letta** (cocciopesto fino a 3,65 m: riferito dall'utente, non letto) | — | schema dichiarato in scheda | §12.5, §12.6 | S |
| | anni | in uso con le terme; abbandonata dal 537; in piedi nell'852 (oggi in piedi; Giovannoli 1616) | — | storia nuova in `MONUMENTI`; volte in `TETTO` | §12.4 | L, S |

### Tito (`tito`)

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte | Certezza |
|---|---|---|---|---|---|---|
| **Tito** | asse | **ry 0** | 0 | nulla | Platner (L), tav. 30 (P) | L, P |
| | asse di simmetria | **x 68,3** | x 68,0 | 3 m | §1 (Lanciani); Cozza 69,0 dall'avancorpo (SA): 7 m, dentro lo scarto | P |
| | corpo coperto | x **62,5-74,1**, z **4,8-10,5** (facciata nord fra 4,6 di Cozza e 5,0 di Lanciani) | corpo z 3,25-13,75, x 62,75-73,25; caldarium fino a 15,25 | **14-19 m a sud**; la metà sud non è coperta | §1, SA; Cozza arriva a x 75,5 a est (bordo della figura: scartato) | P (5-7 m) |
| | spiazzo sud | scoperto, lastricato, largo quanto il corpo, da z 10,5 al muro sul ciglio a **z 15,6**; piazza attorno al corpo a mosaico bianco e nero (una tinta chiara a grana fine) | non c'è | da fare | §1, §12.2 (Lanciani 1895, L) | P, L |
| | scala | **una**, al centro, larga 12 m, in due rampe con un ripiano coperto da un corpo ad archi (circa 10 m) fra le due, dal muro sud (z 13,8-15,6) al piede a **z 18,7**; dislivello 16,7-18 m; rampe fra due muraglioni, ripiani a spina di pesce | due scale ai lati del caldarium, scendono 4-5 m (riserve 604, 621) | una scala al centro, fino a dove arriva il terreno (`scalaSuolo`); il dislivello vero aspetta il rilievo | §1, §12.2, §12.8.2 (Palladio 16,7, Lanciani 17,5, Platner 18); l'avancorpo largo 48 m di Cozza fino a z 17,9 è con ogni probabilità la scala coi portici (S) | L, P |
| | portici al piede | portico basso ad arcate fra pilastri con mezze colonne di mattone, lo stesso ordine del Colosseo; ai lati del piede, x 66-72, z 16-19 | non c'è | piccolo | §1, §12.2 | L, P |
| | palestre | due cortili a nord (x 63,2-67,0 e 69,5-73,4; z 5,6-7,7), **arcate su pilastri** (luce per 2,5 d'altezza; pilastri quasi metà della luce), non colonne; portici alti 7,5-8 m | cortili a colonne | forma | §1 (Bertotti Scamozzi, L), §12.8.2 (S); Krencker 15,6 x 11,7 m scartato (misura forse lo spazio scoperto) | L, P |
| | caldarium | fonti divergenti: DA DECIDERE T2 | tondo, r 9 m, sporge 15 m, alto 22 | — | Platner, Krencker (sporge a sud) contro Palladio e Lanciani (spiazzo e scala); resti curvi «Scavi 1884» a x 67,5-68,7, z 9-12 | L contro P |
| | sala centrale | chiave della volta **24-26 m** | `sala:[3.2,1.8,2.8]`: 28 m | −3 m | §12.8.2 (Palladio tav. VI, «P. 68») | S |
| | altre altezze | sale con le esedre 16-19 m; corpi bassi 8-11 m; fronte d'ingresso circa 9 m; un secondo piano con finestre e tetti a falde sopra le volte | `hb` 1,6 (16 m) | le ali più basse dove Palladio le dà basse | §12.8.2 | S |
| | colonne | marmo bianco scanalate, diametro 1,05 m; granito grigio 1,30 m | — | solo dove si vedono da fuori | §12.2 | L |
| | ingresso | facciata e ingresso principale a nord, al centro; davanti 10-20 m fino al muro sud di Traiano (col centro nuovo di Traiano, a x 74 il muro sta a z ≈ 3,8); nessuna via letta; Cozza disegna una via nord-sud a x 76,5 (z 5,8-23) fra Tito e la domus Aurea | `INGRESSI` 'scala' | ingresso nord; nessuna casa fra Tito e Traiano | Platner (L); SA (C) | L, C |
| | anni | 238 restauro forse solo progettato; in uso fino al **400** (S); abbandonate dal 400; **in parte crollate dal 500** (Lanciani 1895: nel VI secolo ambienti nuovi nella piazza, terme coperte di rottami alti parecchi piedi); nell'852 muri e volte in parte in piedi (1395 «parietibus et griptis antiquis»; l'abside della sala maggiore in piedi nel 1895); gli ambienti del VI secolo non si disegnano | `[[80,'uso'],[537,'chiuso']]` | stati nuovi; `CROLLI` con l'abside della sala in piedi | §1, §12.2 | L (fatti), S (anni) |
| | case | zone e `libere` sull'ingombro vero: x 62,3-74,3, z 4,5-19, e a nord fino al recinto di Traiano | zona 80 x 66 m attorno a (68,0; 9,8): una casa sta dentro, sopra la palestra ovest | da rifare | §1 «La casa incastonata» | P |

### Caracalla (`caracalla`; funzioni `termeCaracalla`, `corpoTerme`)

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte | Certezza |
|---|---|---|---|---|---|---|
| **Caracalla** | centro del recinto | **(61,3; 148,5)** | (59; 150) | 27 m verso nord-est | §3 (Lanciani tavv. 41-42, ± 8-12 m) | P |
| | asse | **ry −0,80** (lato lungo del corpo a 136°) | −0,78 | 1° | §3 (OSM 2723446) | P |
| | angoli del recinto | N (61,3; 124,9), E (83,3; 148,2), O (39,2; 148,8), S ricavato (61,2; 172,1) | N (58,6; 126,5), E (82,5; 150,2), O (35,5; 149,8), S (59,5; 173,5) | 21-38 m | §3 | P (± 10 m) |
| | fronte del recinto (lato NE) | **320 m** (dagli angoli di Lanciani); Hülsen tav. A 313 m (2 %) | 337 m (it.wikipedia) | −17 m | §3, SB | P (due piante) |
| | profondità | **326-328 m** fino al lato di fondo; 345 m fino al muro di fondo delle cisterne (Hülsen) | 328 m | nulla | §3, SB | P |
| | fronte: botteghe e scale | fila di botteghe su due piani (portico a due piani verso la via Nova, Hülsen) con un colonnato davanti; **sei scale** nella fila (due doppie agli angoli, quattro semplici, due per parte dell'asse, simmetriche); la fila prosegue sui fianchi quasi fino al retro del corpo; ingresso al centro, nel salto della fila a **(71,4; 139,0)** | arcate su due piani, nessuna scala; ingresso a (70,5; 138,3) | scale e colonnato | Platner (L), LET E8 (Palladio, S per il numero), SB (L), §3 (P) | L, S |
| | giardino | rialzato sopra la via Nova, **su sostruzioni voltate** (pozzi di luce visti); portici sud e sud-est tagliati nel colle; **quota non letta** | piano alla quota del suolo | la quota resta un buco: niente salto inventato | §3, SB | L (fatto) |
| | esedre dei fianchi | sporgono circa 37 m (tav. A); apice NO (41,5; 140,5); dentro: sala a cupola (ottagona), cortile aperto, piscina profonda 2,20 m, corridoio aperto, portico curvo a pilastri con un ingresso diretto dalla strada; semicolonne di mattone stuccato con capitelli e basi di marmo; davanti un portico verso il giardino; l'esedra sud oggi distrutta quasi fino al pavimento | `rx` 3,45 x `rz` 5,4; apice (40,1; 140,3) | posto 14 m; nell'852 l'esedra nord-ovest in piedi | Platner, SB (L), §3 (P) | L, P |
| | fondo | gradinata («cosiddetto stadio») al centro; ai lati scala, grande sala L (quattro monoliti di granito grigio di 1,10 m sulla fronte), sala irregolare M; agli angoli le biblioteche aperte verso il giardino con gradini bassi su tre lati | gradinata e biblioteche | quasi nulla | Platner, SB | L |
| | cisterne | dietro e più in alto della gradinata, due piani, due file: 64 camere (Platner) o 82 (Krencker); centro (49,8; 161,1) | centro (48,4; 160,7), 16 camere per fila | 15 m; il numero delle camere: le fonti non concordano, si tiene la forma | §3, §9, SB | L, P |
| | corpo | centro **(64,8; 145,9)**, 225 x 116 m (OSM) = 222,5 x 113 (Hülsen tav. A) | (62,7; 146,2), 220 x 114 | 21 m | §3, SB | P |
| | corpo, cornice | **tetto quasi piano a circa 24 m** su quasi tutto il perimetro (24-24,5 m); ne escono SOLO il frigidario (33-34 m), la cupola del caldario (45 m) e la volta della sala 13 (26 m) | `hb` 2 (20 m), sale a falde | corpo più alto e piano | §12.6, §12.7, LET E1 (DeLaine) | S (misure lette su ricostruzione con scala) |
| | frigidario (sala centrale) | colmo **33-34 m**, chiave della crociera circa 32 m; tre finestre termali per lato | `sala:[5.8,2.4,4]`: 40 m | **−6 m** | §12.6 (DeLaine RR, CC, AA); Blouet 36 m scartato (DeLaine ha la scala) | S |
| | tepidario | copertura 24,3 m, volta 22,9 m; a cupola «senza dubbio» per Hülsen | rettangolare a falde, circa 26 m | forma e quota | LET E1, SB | S, A |
| | caldario, posto e misura | centro (59,4; 149,9); diametro 33,82 m fra i piloni (Tognetti); sporge **circa 30 m** dal retro (DeLaine 29, Krencker 28; Hülsen tav. A 36 con l'abside di 5 m); vasca absidata che sporge circa 5 m fuori, di fronte all'ingresso; tamburo a 34,5 m | centro (58,1; 150,9); r 17 m; sporge 26 m | +4 m di sporgenza; abside piccola | §3, SB, §12.7 | P, V (Hülsen) |
| | caldario, cupola | DA DECIDERE C1 | circa 44 m (muro 34 m più 0,6 raggi) | — | Blouet 46, DeLaine 45-46 (quattro sezioni) contro Iwanoff e Hülsen circa 40 (unghie viste sui resti) | divergenza vera |
| | caldario, finestre | DA DECIDERE C2 | due file di fornici (a 0,14 e 0,58 dell'altezza) | — | Hülsen: niente finestroni in basso (resti); DeLaine FF: due ordini (bassi fino a 13,5 m) | divergenza |
| | fronte NE del corpo | muro di 24,5 m, **quasi cieco al centro** (il fondo della natatio); sulle ali **quattro portali** fra due colonne con un arco sopra (circa 7 m), finestroni rettangolari di circa 6 x 11 m e finestre ad arco. Platner dice la parete «decorated with small niches surmounted by pediments and enclosed by ranges of columns»: scelta DeLaine (sezione con la scala e lo stato di oggi), la frase di Platner in scheda | parete liscia | portali e finestroni | §12.6, §12.7 (DeLaine AA), §3 (Platner) | S; L per Platner |
| | fronte SO (verso il giardino) | ali alte 24,1-24,5 m: in basso aperture a quattro colonne di 8,5 m sotto una trabeazione a 12,5-13 m, sopra finestre termali a tre luci (fino a 19,9 m) o mezzelune (21,5-22 m); sale del retro aperte con ingressi larghi; colonne di granito rosso agli ingressi | sale a volta con finestre | forma | LET E1 (FF), §12.7, SB | S, V |
| | fianchi | 23,5-24 m, quasi ciechi, porte piccole con una finestrella ad arco sopra; verso il giardino un avancorpo a quattro colonne con la finestra termale | — | forma | §12.7 (KK), LET E1 | S |
| | ingressi del corpo | **quattro sulla fronte NE** (i due centrali nelle sale coperte ai capi del frigidario), **due per fianco**, nessuno sul retro | non letti nel codice | — | Platner, SB (V), §9 (Krencker) | L, V |
| | natatio | DA DECIDERE C4 (coperta o scoperta); muri 23 m | scoperta | — | SB, §3 | divergenza |
| | palestre | portici di 11-12 m, colonne del cortile di 59 cm; sopra il portico una terrazza per gli spettatori | portici a colonne | quasi nulla | SB, §12.7 | V |
| | materiali | fuori **intonaco chiaro** (stucco di 6 cm sulle facciate d'ingresso e laterali; a finti blocchi di marmo per Platner); verso lo xysto stucco con mosaici di vetro e colonne di granito rosso | corpo intonaco, recinto mattone | tinta e giunti (parte forma) | §9 (Blouet, L), §4 (Platner, L) | L |
| | anni | 216 uso; 271-275 portici bruciati e rifatti; restauro di Teodorico (510, già in `RESTAURI`); 537 fine dell'uso; poi un mulino nei sotterranei e tombe nel recinto (anni non detti); **847 terremoto: una colonna dello xysto su un mucchio di macerie**; nell'852 il corpo in piedi alto (oggi i muri esterni a 19-21 m, due piloni del caldario altissimi, la fila dei muri del retro); volte: DA DECIDERE C5 | `[[0,'assente'],[216,'uso'],[537,'abbandonato'],[663,'spogliato'],[847,'crollato']]` | **togliere «crollato» dall'847**: resta «spogliato» | §3, SB (tavv. K e L, F), Platner (L) | L, F |

### Diocleziano (`diocleziano`; funzione `termeDiocleziano`)

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte | Certezza |
|---|---|---|---|---|---|---|
| **Diocleziano** | recinto | **resta dov'è**: 356 x 316 m; angolo N (98,7; −144,9), San Bernardo (76,4; −123,2) | angolo N (99,5; −145,8), rotonda O (78,1; −123,3) | 11-16 m: nulla | §4 (Lanciani tavv. 10, 17, ± 10-15 m), Platner (L) | P, L |
| | asse | **ry −0,78** se, col corpo spostato, San Bernardo, Aula Ottagona, Santa Maria degli Angeli e la fontana delle Naiadi cadono tutti entro 10 m; se no **−0,87** (OSM: Palazzi dell'Esedra e Aula Ottagona a 40°/130°); si scrivono i due conti | −0,78 | 0-5° | §4 | P |
| | rotonda dell'angolo sud | sul resto OSM 112413513, (98,5; −97,0) (Lanciani (99,8; −98,5)) | (102,5; −99,1) | 30-45 m (si scioglie con l'asse) | §4 | P |
| | corpo, posto | **circa 60 m verso sud-ovest** dentro il recinto: la sala centrale sul transetto di Santa Maria degli Angeli (OSM 201482365: centro (98,3; −120,4), x 94,4-105,1, z −127,0 … −116,2; Lanciani (99,8; −121,6)); natatio a (105,0; −125,6); Aula Ottagona (89,2; −125,3) su una sala d'angolo dell'ala ovest; in coordinate locali il corpo va da lz −7,5 a +8,5 | centro (104,8; −125,8) = il museo (OSM 7345868), solo la parte nord-est del corpo | 60 m | §4, controllo del 7 dicembre | P |
| | corpo, misure | DA DECIDERE D1 | 280 x 160 m (`W` 28, `D` 16) | — | Platner 280 x 160 (L, frase attribuita alla «central hall») contro Krencker sulla pianta di Paulin con scala 225 x 141 m, 167 col caldarium (P ± 5 %) e Paulin 70-08 (corpo 0,66 del recinto, circa 236 m) | divergenza |
| | sala centrale | tre crociere, 90,8 x 27 m (guida; il modello ha 90 x 27); **imposta 18,8 m; volta interna 28-31 m; tetto piano sopra la volta 32-34 m**; colonne con la trabeazione 16-17 m, otto colonne di granito; tre finestroni termali per lato nelle lunette | colmo delle crociere a **44 m** (`sala:[9,2.7,4.4]`) | **−10/−12 m** | POM (guida 28 m), §12.6 (Perucchio 29 e 18,8), LET E5 (Paulin 29-31 e 32-34; Wikipedia 29 e 17,14) | L (quattro misure scritte), P (7 %) |
| | corpo basso | cornice circa 19 m; timpani delle ali 21-24 m; frontone centrale circa 32,5 m (restauro di Paulin); palestre e sale minori 19-23 m | `hb` 2,1 (21 m) | quasi nulla | LET E5, §12.7, §12.1 | S |
| | natatio | **scoperta** (Platner; Krencker dubita: scartato), circa 96 x 45 m; muro nord a nicchie in piedi in gran parte; fronte 21 m, edicole 29-31 m, torrette 33-35 m (Paulin restauro, taratura corretta di §12.6) | `nat:[10,3.6]` (100 x 36) | profondità e altezze | §4 (L), §9 (P), §12.6 | L, S |
| | tepidario | tondo, cupola alta circa 19 m, diametro 19,5 m (oggi vestibolo di Santa Maria degli Angeli, con la lanterna dopo) | tondo r 11,5 m | diametro e altezza | §12.6 (valori corretti), §12.7 | S |
| | caldarium | rettangolare con tre absidi, sporge a sud-ovest; alto circa 26,5 m, absidi 15,7 m; in piedi nel Cinquecento (tolto da Sisto V) | `cald` w 54, d 32, sporge 22, h 36 m | −9,5 m d'altezza | §4 (Platner), §12.6 | L, S |
| | esedra a teatro | centro sulla fontana delle Naiadi **(90,7; −113,4)**, raggio esterno **66,6 m** | centro (89,9; −110,8), semiassi 75 x 42 m | 27 m e forma (semicerchio vero) | §4 | P |
| | esedre del recinto | mezza cupola a cassettoni, circa 25-30 m (due tarature di Paulin che non stanno insieme) | esedre piccole schema, 18 m | altezza da dire «circa» | LET E5, §12.1 | S |
| | lati del recinto | lato NO a sale rettangolari sporgenti a intervalli e un'esedra; lato NE con tre esedre tonde piccole | esedre piccole schema | forma | §4 (tav. 10, F) | F |
| | materiali | **intonaco bianco a finti blocchi di marmo coi giunti**, su tutto il paramento esterno («the whole of the external brick facing»): corpo e recinto | recinto di mattone (`arcato`, `muroTerme`), corpo intonaco | recinto da mattone a intonaco | §4 (Platner, due volte) | L |
| | cisterna | **trapezia, 91 x 16 m**, fuori del lato SE, nell'angolo col vicus collis Viminalis, da (116,1; −106,6) a (125,6; −113,5), centro (120,5; −109,9); alimentata dalla Marcia; gli ultimi resti tolti nel 1876 | non c'è | voce nuova IN FONDO a `M` (`cisternadiocleziano`, `tardi:true`), dal 306 | §4 (Platner L; Lanciani P) | L, P |
| | acquedotto | la Marcia arriva al castello delle terme (riserva 482: la testata della Marcia è un muro alto 18,7 m in un prato) | linea della Marcia in `js/mura.js` | che castello e cisterna non si compenetrino (NON si tocca `js/mura.js`: si scrive) | §4, riserva 482 | L |
| | porte del recinto | **non lette** | — | niente porte inventate: accessi schema (parte vie) | §4, LET E5 | buco |
| | San Ciriaco «in thermis» | all'angolo nord, circa (92; −144,6) | da verificare in `js/nuclei.js` (non si tocca) | solo controllo | §4 | P (posto), L (nome) |
| | anni | 306 uso; restauro di data incerta (CIL VI 1131); 537 fine; 625 nominate; San Ciriaco per tutto il Medioevo; **nell'852: sala centrale, tepidario e rotonde d'angolo con le volte; il resto del corpo almeno a due terzi dell'altezza; caldarium in piedi; recinto intero o quasi** | `[[0,'assente'],[306,'uso'],[537,'abbandonato'],[663,'spogliato']]` | nulla negli stati; `CROLLI` solo dove i fogli del 1880 mostrano le sale accanto senza volte, e solo se la regola `TETTO` lo permette (DA DECIDERE C5 vale anche qui) | §4, §12.6 (Du Pérac 1575: «in buona parte intiere»), §12.7 (Paulin 1880) | L, F |

### Costantino (`termecostantino`; anche `dioscuri`)

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte | Certezza |
|---|---|---|---|---|---|---|
| **Costantino** | asse | **ry 0** («oriented north and south») | −0,2 (11°) | girare di 11° | Platner (L), Lanciani tav. 16 (P) | L, P |
| | corpo | **x 12,1-23,7, z −69,5 … −56,6** (115 x 130 m), centro (17,9; −63,0); il palazzo Rospigliosi (OSM 284851267: x 13,4-23,6, z −70,2 … −57,5) ci cade sopra | piano murato di 96 x 115 m attorno a (21,4; −65,6) (x 16,6-26,2, z −71,3 … −59,8), `sc` 0,45 | **35-40 m a ovest**; il capo sud 30 m più a sud | §7 (± 12-15 m, la più debole), controllo del 7 dicembre | P |
| | fra le vie | il corpo occupa tutto lo spazio fra la via del lato ovest (vicus Corneliorum di Lanciani, x 11-11,5; via XXIV Maggio a x 12,2) e quella a est; non deve finire sulla strada 8 (vico Longo, a x 26-30) né sulla 6 (Alta Semita) | — | controllo | §7 | P |
| | piano artificiale | sul fianco del colle, sopra case del II-IV secolo | basamento di mattone che scende al pendio («cuneo nero» nella rassegna, voto 3) | il basamento segue il corpo spostato; resta schema | §7 (Platner, L) | L (fatto) |
| | spazio curvo a nord | arco da (12,1; −69,5) al vertice **(17,1; −74,3)** a (23,7; −69,5), sporge circa 48 m, sotto il palazzo della Consulta; lungo l'arco un portico di arcate fra pilastri alto 7,5-8 m (luce 4,5 m), con ai capi una sala a tre campate con colonne (16 m) e una stanza in fondo (7 m) | arco di 90 x 54 m dentro il piano, apice a z −71,3 | 30 m e forma (giro di arcate basso) | §7 (P), §12.8.3 (Palladio tav. XV, S), §9 (Krencker: palestra a semicerchio) | P, S |
| | ingresso | al centro del lato nord, dallo spazio curvo | 'giro' | ingresso nord | Platner (L) | L |
| | scalinata ovest | **NON si disegna**: le «due grandissime scale» viste nel Cinquecento sono del tempio del Sole; una riga in scheda | non c'è | nulla | §12.8.3 (Du Pérac tav. 31, F) contro Platner («a magnificent flight of steps», L) | F |
| | sala centrale (frigidario) | asse lungo nord-sud; 24 m alla cornice, circa 29 m al colmo | scatola alta 7,5 unità scalate (34 m) più falde | −5 m | Platner (L), §12.8.3 (Palladio, S) | L, S |
| | sale laterali | a crociera, circa 17 m (Palladio); nel 1575 i corpi laterali in piedi 9-14 m senza volte | ali di sale | quasi nulla | §12.8.3 | S, F |
| | sala tonda centrale | con nicchie, a (17,89; −61,21) (C, «Apoditerio» di Palladio) | tepidario tondo | posto | ARC §4 (P), §7 | P |
| | rotonda sud (caldarium del modello, B di Palladio) | centro **(17,8-18,3; −58,1 … −59,0)**; diametro interno 22-23,5 m; nicchie a colonne alte 12,5-13 m; cupola alta 29-30 m (Palladio); nel 1575 un vano curvo alto 17-20 m (Du Pérac), nel 1616 un corpo curvo con due file di finestrelle in cima, 20-25 m (Giovannoli); verso il 1560 il disegnatore del panorama vi sedeva in cima | caldarium tondo a (20,6; −61,6) | **41 m**; altezza | ARC §1, §5; §12.8.3; §12.4 | P (posto), S (altezze) |
| | rotonde ovest ed est | con le vasche, a (12,13; −61,67) e (23,32; −62,20), circa 14,6 m (41 piedi) | non ci sono | aggiungere se costa poco | ARC §4 (P), §12.8.3 | P |
| | fila di sale nord | lungo il lato nord del corpo (Lanciani tav. 16) | ali | forma | §7, ARC §4 | P |
| | quarto nord-ovest nell'852 | muri alti con **tre grandi archi in fila**, fra (12,7; −63,8) e l'angolo (12,0; −67,4), forse fino a x 12-15 lungo la fila nord; quale sala siano NON è identificato | — | nella rovina dell'852 i muri di quel quarto alti almeno fino all'imposta degli archi | ARC §3-§5, PAN (F) | F, P (settore), S (quale sala) |
| | Dioscuri | dal 443, «probable … within the thermae»: si spostano con lo spazio curvo; il punto resta una scelta (riserva 24 dell'elenco vecchio) | voce `dioscuri` nello spiazzo nord | seguono lo spazio | §7 | L, S |
| | anni | prima del 315; fuoco e terremoto; restauro del 443 (`RESTAURI`); Itinerario di Einsiedeln; abbandonate dal 537 (S); in piedi nel Cinquecento («torreggiavano sulla spianata»); demolite **1605-1621 (Platner) o 1615-1616 (Lanciani, da Grimaldi)**: le due date in scheda | `[[0,'assente'],[315,'uso'],[537,'abbandonato']]` | nulla | §7, PAN | L |
| | che cosa NON va nell'852 | campanile di San Salvatore, torre quadrata, palazzo con torre merlata, case e orti fra i voltoni, tetti conici e a padiglione | — | niente | PAN, ARC §4-§5 | L |

### Nerone e Alessandro (`termenerone`)

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte | Certezza |
|---|---|---|---|---|---|---|
| **Nerone** | blocco | **x −93,3 … −74,2, z −84,2 … −72,5** (191 x 117 m), centro (−83,7; −78,4); angolo sud-est sull'angolo nord-ovest del pronao del Pantheon (OSM (−73,1; −72,4)); orientato come l'isolato, nord-sud | x −95,3 … −76,3, z −85,5 … −74,9, centro (−85,8; −80,2) | 27 m (20 m a est, 17 a sud), **solo se** Sant'Eustachio e `pantheonpiazza` restano fuori: se no, a filo | §5 (Lanciani tav. 15, ± 8-12 m), Platner (L), §12.6 (Esposito, F) | P, L |
| | asse | ry 0 | 0 | nulla | §5 | P |
| | fronte | **a nord** (frigidario al centro del lato nord); Canina la gira a sud (verso le terme di Agrippa): sua restituzione, in scheda | a nord | nulla | Platner, Lanciani (L, P) contro SC (Canina, C) | L |
| | esedre delle palestre | a colonne, sporgono a nord fino a z −87,7, larghe circa 23,5 m (66 piedi), coi due muri lunghi verso nord | non ci sono | aggiungere | §5, POM (Palladio tav. III) | P, F |
| | lato sud | fila di sale aperte a colonne verso sud (cornice circa 13 m); sull'asse, staccato, il semicerchio di colonne (il caldarium che sporge di Platner: identità S) | muro col caldarium tondo che sporge | forma | §5, POM | L, F |
| | lunghezza | **190 m** | 190 m | nulla (Palladio 165 m e Canina 218-242 m scartati: disegni senza scala sicura) | Platner, Lanciani (L, P), POM, SC | L, P |
| | altezze | sala centrale circa **30 m** (Palladio 28-31, Canina 31); sale a cupola 23-26 m; portici delle palestre 10,7 m; ali circa 20 m | sala 32 m (`sala:[5,2.2,3.2]`), `hb` 1,8 | −2 m alla sala | POM, SC | S |
| | materiali | colonne di granito rosso, porfido, pavonazzetto, granito grigio; vasca di granito rosso di 6,70 m | — | solo scheda | §5 (Platner, L) | L |
| | ingresso | al centro del lato nord (x ≈ −83,7); la via lastricata a nord (z ≈ −89,3) è la strada 7 (a z −91) | 'giro' | tratto schema (parte vie) | §5 | L (lato), S (tratto) |
| | anni | 62 o 64; 227 Alessandro Severo; VI secolo «piscina Neroniana»; abbandonate dal 537; nell'852 in gran parte in piedi (Giovannoli 1616 e 1619: muri di 20-25 m con grandi archi e mezze cupole); le chiese «in thermis» sono del 998-1011: non nell'852 | `[[0,'uso'],[537,'abbandonato']]` | nulla | §5, §12.4, §12.6 | L |

### Agrippa (`termeagrippa`), in breve

| Terma | Dato | Da costruire | Modello oggi | Che cosa cambia | Fonte | Certezza |
|---|---|---|---|---|---|---|
| **Agrippa** | rotonda (Ciambella) | centro **(−68,74; −48,39)** (due facce dei muri OSM 6596512, tav. IV di Hülsen a 2-3 m); luce 24,6 m; muro con nicchie fino a 30-31 m fuori | rotonda a (−68,8; −50,2) (voce a (−68,78; −49,23), rotonda a z locale −1) | **18 m a sud** | §12.8.1, §12.8.7; Lanciani (−68,7; −49,3) scartato (centro dei soli pezzi d'arco) | P |
| | asse | girato come il Pantheon: andando a sud piega a est di 4,4°: con la regola del verso **ry ≈ +0,076** (NON −0,076 come scritto in §12.8.1: il segno è sbagliato) | 0 | 4,4° | §12.8.1, regola in testa | P |
| | estensione | fronte ovest x ≈ −73,8 … −74,1 (via di Torre Argentina), fronte est x ≈ −63,7 (Hülsen, per simmetria), dal corridoio M a z ≈ −53,7 al limite sud z ≈ −40,9 (Hülsen; la pianta marmorea darebbe −39,6) | x −73,3 … −64,3, z −54,7 … −43,7 | 30 m di più verso sud | §12.8.1 (L, P); §6 (Lanciani: z −55,6 … −44,0) | L, P |
| | sale | caldario A, B, C, G, D, H, J, L, M, cortile E, corridoi F: posti e misure nella tabella di §12.8.1 (D e la parte sud-ovest «nur eine Möglichkeit» per Hülsen) | due corpi schema e una sala a ovest | pianta di Hülsen | §12.8.1 (le misure NON rilette dalla sessione principale: §12.8.7) | P, C |
| | grande sala fra Pantheon e terme | dentro x −70,13 … −68,63, z −59,9 … −53,0 (fuori circa 23 x 75 m), capi semicircolari; a nord la sala di via della Palombella, 45 x 19 m con l'abside di 9 m a nord, colonne di pavonazzetto e granito, muri di 1,75 m | non c'è: lì il modello ha piazza e via | aggiungere (ricostruita a linea sottile, salvo l'abside sud) | §12.8.1, §6 (Platner, L) | P, L |
| | altezze | nessuna misura; la rotonda la più alta, cupola bassa con l'occhio; altre sale a falde di altezze diverse; corridoi F bassi a tetto piano; nel 1616 la rotonda in piedi per metà, 18-20 m | rotonda circa 26 m | da dire «indicative» | §12.8.1 (Tognetti, S), §12.4 (F) | S |
| | anni | restauro di Costanzo e Costante (344/5); 374 porticus Boni Eventus a ovest; ultima menzione del nome 599; VII secolo «destruction … well under way», calcare (Calcararium); nell'852 la rotonda intera | `[[0,'uso'],[537,'abbandonato'],[650,'cava']]` | nulla (537 resta scelta nostra) | §6, §12.8.1 | L |

### Le altre, in breve
- **Sura** (Aventino, a nord di Santa Prisca): posto letto, forma solo nei frammenti della pianta marmorea: NON costruire.
- **Deciane** (fra Sant'Alessio e Santa Prisca, corpo di circa 70 x 35 m): pianta di Palladio senza scala né nord; NON costruire prima di aver riportato la tav. 34 di Lanciani.
- **Commodiane, Severiane, Septimiane**: posto solo «probably» o nessuna forma: NON costruire.
- **Elena**: nel giro del Sessorio (fascicolo `src/testi/dossier/sessorio.md`, tabella unica; qui §8 bis e «Letture dal pannello», S6): non in questo giro.
- **Massenzio sul Palatino**: fascicolo del Palatino.
- **Cisterna di Diocleziano** e **Sette Sale**: nelle tabelle sopra.

### NON costruire senza altra fonte
1. La **cinta di Canina** attorno alle terme di Nerone (aggiunta sua, dichiarata: SC, CAN3).
2. La **sala dei tre archi** di Costantino come sala riconoscibile (non identificata: ARC §4); la **rotonda col tetto conico** (non identificata; il tetto è dopo); campanile, torri, palazzo, case e orti fra le rovine (dopo l'852).
3. La **scalinata ovest** di Costantino (le scale del Cinquecento sono del tempio del Sole) e il **teatro A** staccato a sud di Costantino (Palladio, Krencker: posto non riportato sulla scena).
4. Gli **angoli sud ed est del recinto di Traiano** oltre il rettangolo adattato (non letti da Cozza: ricavati); le **esedre grandi dei fianchi** di Traiano (fig. 138 senza scala).
5. La **quota del giardino** di Caracalla sopra la via Nova (non letta); il **numero delle camere** delle cisterne di Caracalla (64 o 82); il mulino e le tombe del recinto (forma ignota).
6. Le **porte del recinto** di Diocleziano (non lette).
7. L'**altezza delle Sette Sale** (non letta: solo schema dichiarato in scheda) e la funzione del corpo stretto a ovest.
8. Il **contorno dello stagno** di Agrippa e la forma dell'Euripo.
9. Gli **ambienti del VI secolo** nella piazza delle terme di Tito (forma ignota).
10. Le **palestre coperte** di Krencker (Traiano, Caracalla) e la **piscina coperta** di Caracalla con travi di metallo (Canina, Iwanoff), salvo la decisione C4.
11. Gli interni (terrazze delle palestre, la facciata a edicole dentro la natatio di Caracalla, le colonne della sala grande, le vasche): versione 1.0.
12. Le terme di Sura, Deciane, Commodiane, Severiane, Septimiane.

### DA DECIDERE DALLA SESSIONE PRINCIPALE (con la proposta)
- **T1. Esedra-teatro di Traiano.** Il fondo letto due volte, (82,5; 15,0) e (83; 14,4), sta 40-48 m a est dell'asse del rettangolo che i resti degli angoli danno. Proposta: tenere Platner (il teatro dal mezzo del lato sud) e fare l'arco col centro nel mezzo del lato sud e un raggio di circa 60 m, così che passi sulla rovina OSM 201933488, letta come un pezzo dell'arco (S); scrivere lo scarto. Alternativa scartata: spostare il centro del recinto di 40 m a est, che rompe gli angoli sud-ovest e nord-est misurati entro 1-3 m.
- **T2. Caldarium di Tito.** Proposta (quella del 7 dicembre): un caldarium piccolo che sporge dal mezzo del lato sud del corpo dentro lo spiazzo, sui resti curvi «Scavi 1884» (x 67,5-68,7, z 9-12), senza toccare la scala; in scheda le due versioni.
- **C1. Cupola di Caracalla.** 45-46 m (Blouet, DeLaine, quattro sezioni misurate) contro circa 40 m (Iwanoff e Hülsen, dalle unghie delle volte viste sui resti). Proposta: lasciare i 44 m di oggi (dentro la forbice) e scrivere in scheda: «alta circa 45 metri secondo Blouet e DeLaine; secondo Iwanoff e Hülsen la cupola partiva più in basso e la cima stava a circa 40».
- **C2. Finestre del caldario di Caracalla.** Proposta: seguire Hülsen (visto sui resti: nessun finestrone in basso) e togliere la fila bassa; la sezione FF di DeLaine, che ne disegna due ordini, in scheda solo se serve.
- **C4. Natatio di Caracalla coperta o scoperta.** Si vede dall'alto. Proposta: scoperta come oggi (Palladio, Blouet, Platner «probably open»), in scheda la tesi della copertura piana (Guattani, Canina, Iwanoff; luce di 22 m) e che Hülsen non decide.
- **C5. Le volte nell'852** (Caracalla, Diocleziano, Costantino). Le vedute del 1560-1898 le mostrano già cadute in parte; la regola del progetto (`TETTO`) vuole una fonte per farle cadere. Proposta: volte in piedi nell'852 (nessuna fonte ne data la caduta prima; per Caracalla il terremoto dell'847 è attestato da una colonna caduta, non da volte), «spogliato» senza coppi; per Tito sì crolli parziali dal 500 (Lanciani 1895 è la fonte); in scheda, per ognuna, che cosa stava in piedi nel Cinquecento.
- **D1. Misure del corpo di Diocleziano.** Proposta: circa 230 x 141 m più il caldarium che sporge 26 m (Krencker sulla pianta di Paulin con la scala; Paulin 70-08 dà 236 m), controllato sui resti OSM (Santa Maria degli Angeli, Aula Ottagona, natatio); in scheda i 280 x 160 di Platner.
- **A1. Agrippa in questo giro o no.** Proposta: nel terzo taglio, solo dopo che la sessione principale ha riletto dal pannello la pagina di Hülsen sulle misure della sala A (§12.8.7).

### Contraddizioni sciolte (29)
Traiano: profondità 210 contro 230 (Cozza misura il giro esterno); asse 30° contro 33-37°; larghezza 280 fra 270 e 289; esedre dei fianchi (non costruite). Tito: asse 68,3 contro 69,0; lato est 74,1 contro 75,5 (bordo della figura); l'avancorpo di Cozza è la scala; palestre di Krencker scartate; stato «chiuso dal 537» superato da Lanciani 1895. Caracalla: fronte 320 (313-337); frigidario 33-34 (40 nel modello, 36 Blouet); sporgenza del caldario 30 (26-36); fronte NE di DeLaine contro le nicchie di Platner; «crollato dall'847» tolto; ingressi (Hülsen e Krencker concordano). Diocleziano: sala 32-34 al tetto (44 nel modello, 33 del 7 dicembre); natatio scoperta contro Krencker; intonaco anche sul recinto; il «33 m» della consegna vecchia superato da Perucchio e dalla guida. Costantino: niente scalinata ovest; due date della demolizione in scheda; «senza cupola nell'852» (era lo stato del 1560) rimesso alla regola C5; il tetto conico è dopo. Nerone: fronte a nord contro Canina; lunghezza 190 contro 165 e 218-242. Agrippa: centro OSM contro Lanciani; segno di `ry` corretto; le tavv. I-II di Palladio scartate (fantasia per Hülsen). Sette Sale: contorno OSM contro Cozza (3,5 m).

## DECISIONI DELLA SESSIONE PRINCIPALE (10 dicembre 2026, 20:25): valgono per chi costruisce

I «DA DECIDERE» della bozza `src/prove/consegne/consegna-terme-costruzione.md` sono sciolti così (criterio: una misura letta vale sopra una presa in prestito; ciò che è ipotesi va detto in scheda; nessuna volta cade senza fonte).

- **T1** (esedra-teatro di Traiano): SÌ alla proposta: centro nel mezzo del lato sud, raggio di circa 60 m sulla rovina OSM 201933488; lo scarto si scrive.
- **T2** (caldarium di Tito): SÌ alla proposta: piccolo, dal mezzo del lato sud dentro lo spiazzo, senza toccare la scala; le due versioni in scheda.
- **C1** (cupola di Caracalla): SÌ: resta a 44 m; in scheda 45-46 (Blouet, DeLaine) e circa 40 (Iwanoff, Hülsen).
- **C2** (finestre del caldario): SÌ: solo la fila alta (Hülsen, visto sui resti).
- **C4** (natatio di Caracalla): SÌ: scoperta; la tesi della copertura in scheda.
- **C5** (volte nell'852): SÌ: in piedi senza coppi dove nessuna fonte le fa cadere; crolli parziali solo per Tito (dal 500, Lanciani 1895).
- **D1** (corpo di Diocleziano): SÌ: circa 230 x 141 m più 26 m di caldarium (Krencker e Paulin), controllato sui resti; Platner in scheda.
- **A1** (Agrippa): NON ora: solo dopo la rilettura della pagina di Hülsen, in un giro a sé.
- **Taglio**: il Giro 1 NON si lancia intero. Si spezza in consegne piccole, una per volta, ognuna pubblicata prima della successiva, come si è fatto per il Sessorio (modello `consegna-sessorio-9-terme.md`): (a) Traiano, posto e recinto (punto 1.1: lo spostamento di 116 m con tutte le dipendenze: terrazza, piani fermi, zone, case, vie, accessi); (b) Traiano, esedra-teatro e forma (1.2 e seguenti); (c) Sette Sale; (d) Tito, posto, spiazzo e scala; (e) Tito, caldarium, altezze e stati. Poi i Giri 2 e 3, spezzati allo stesso modo. Nel passo (a) le rovine tarde e le forme NON si toccano: prima il posto.

## Traiano, riserva 932: asse del recinto (misura dell'11 dicembre 2026)

Subagente di sola misura (consegna `src/prove/consegne/consegna-terme-1abis-traiano-asse-misura.md`), dalle 03:54 alle 04:10 circa (orologio della macchina); HEAD `e75bc92`. Nessun file servito toccato, nessuna pagina aperta, nessuna richiesta in rete. Strumenti e uscite in `src/prove/gterme/abis/` (`osm-abis.py`, `rende.py`, `fit.py`, `movimento.py`, `vicine.py`, `quote.js`; uscite `*-uscita.txt`, `proposte.json`, `punti-fermi.json`; immagini rese nelle coordinate locali del recinto: `t23-loc.png`, `t30c-loc.png`, `t30b-loc.png`, `z23-ovest.png`, `z30-est.png`, `z30-ovest.png`, `z30-corpo.png`, tutte GUARDATE, e la fig. 138 di *Ruins*, GUARDATA). Contorni OSM dal file grezzo della ricerca (`ricterme/dl/osm/z1.json`); tavole riportate con le trasformazioni della ricerca (`g23f`: scala fissa, 3,5 m sui punti di controllo; `g30c`: libera, 4,8 m). «Locale di oggi» = coordinate del recinto pubblicato (centro (87,73; -1,15), ry -0,524; lx lungo la facciata verso est-sud-est, lz verso il teatro; il recinto va da lx -14 a 14 e da lz -10,5 a 10,5). Certezze come sopra (L, F, P, S).

### 1. I punti fermi

| Punto | Scena | Locale di oggi | Fonte | Errore | A quale parte corrisponde | Sicurezza |
|---|---|---|---|---|---|---|
| Esedra nord (la NO) | (84,90; -15,70) | (-9,73; -11,18) | Cozza fig. 41, centro (SA); la tav. 23, riportata su tre chiese a nord-est (indipendente da Cozza), disegna la sua esedra NO nello stesso punto (`t23-loc.png`) | ± 5 m | la grande esedra della facciata nord, lato ovest. NON è d'angolo: sulla tav. 23 sta 2,8 unità dentro il muro ovest disegnato (lx -12,5, `z23-ovest.png`); Cozza stesso mette il suo angolo NO 4,3 unità più a ovest; la fig. 138 la disegna dentro dall'angolo | alta (tre fonti) |
| Esedra NE (resto in piedi) | (104,59; -2,91) | (13,72; -9,96) | cerchio adattato al semicerchio di OSM relazione 13162787 (raggi 17,9 e 14,1 m, resto 1,5 m); Cozza (104,5; -3,1) a 2 m | ± 2 m | la gemella della NO sulla facciata (vedi «le due letture») | alta per il posto |
| Esedra SO (resto in piedi) | (71,87; -1,50) | (-13,90; 7,63) | cerchio su OSM 201942840 (17,2 e 14,3 m); Cozza (71,8; -1,7) a 2 m | ± 2 m | l'esedra-biblioteca del fianco ovest presso l'angolo sud (29 x 15 m, Nicholls in §12.6; fig. 138) | alta |
| Esedra SE (resto) | (97,11; 14,77) | (16,09; 9,09) | cerchio su OSM 201944797 (16,9 e 12,9 m). Il fascicolo usava il baricentro (95; 14,5) del contorno, che comprende anche un tratto di muro: il centro dell'arco è 22 m più a est | ± 2 m | l'esedra-biblioteca del fianco est: stessa forma e misura della SO, aperta verso dentro; la tav. 30 la disegna (11 m più a ovest: riporto, `z30-est.png`) | alta |
| Muro sud | (89,15; 12,73)-(95,64; 16,94) e (70,44; 0,88)-(72,57; 2,06) | lz 11,3-11,7 (lx 8-16) e 10,4 (lx -14..-11,5) | tratti diritti di OSM 201944797 e 201942840 | ± 1 m | il muro del lato sud ai due lati del teatro (lettura nostra: muro lungo e diritto sulla linea del lato) | media |
| Arco del teatro | 7 punti (passi.md, T2) | centro del cerchio (1,32; 10,93) | cerchio adattato ai 7 punti dell'arco di OSM 201933488: centro (83,41; 8,97), raggio **53,9 m**, resto 0,3 m | ± 1 m | l'esedra-teatro, col centro nel mezzo del lato sud (Platner, L): il centro dell'arco cade proprio sulla linea del muro sud dei resti | alta per l'arco |
| Angolo NO | (82,0; -18,0) | (-13,39; -11,72) | Cozza fig. 41, «dove il muro esterno gira» | ± 5-10 m | angolo NO del recinto | media |
| Angolo SO | (68,3; 0,5) | (-16,00; 11,15) | Cozza fig. 41, angolo esterno | ± 5-10 m | cade 2 unità fuori dalla linea del fianco ovest e resta a 15-25 m da OGNI adattamento: la fig. 138 disegna agli angoli sud blocchi che sporgono oltre i fianchi; è probabilmente l'angolo di quel blocco (F). Tolto dalla proposta | bassa come angolo del muro |
| Controllo: Sette Sale | (117,2; -2,3) Cozza; OSM 201950170 | — | §8, SA | 3,5 m fra le due | non è del recinto: dice che il riporto di Cozza tiene a 2-4 m | — |

Non usati: OSM 201947214 (rovina piccola a lx 7,7-9,5, lz -12,3..-10,9, presso il corpo absidato della «CVRIA ATHLETARVM» della tav. 23: non è del recinto) e 767575372 (una linea «historic» da lx -13,5 a 2,8, funzione non detta).

**Il dato più forte.** I punti medi delle coppie stanno su una retta: esedre nord (1,99; -10,57), biblioteche (1,09; 8,36), centro dell'arco del teatro (1,32; 10,93), più la natatio della tav. 23 (1,85; -6,4). Retta ai minimi quadrati: **lx = 1,586 - 0,038·lz**, resti 0,0 / 1,7 / 1,5 / 0,2 m. L'asse vero sta **19,9 m a est del nostro alla facciata, 15,9 m al centro, 11,9 m al lato sud**, ed è girato di **2,2°** (asse a circa 32° dal nord invece di 30). Tre di questi punti vengono da resti in piedi misurati da OSM, uno da Cozza e uno dalla tav. 23: fonti diverse.

### 2. Gli adattamenti ai minimi quadrati

Disegno del recinto usato per i confronti (quello del modello): esedre nord a lx ±(W/2 - 2,6) sulla linea della facciata; biblioteche sui fianchi a lz D/2 - 3; teatro col centro nel mezzo del lato sud. Liberi: centro e angolo; in (B2) anche W (270-289 m) e D (210-230 m); (B3), solo per sapere, misure senza limiti. Lettura «angolo»: l'esedra NE va sull'angolo NE (lx W/2); lettura «gemella»: sulla simmetrica della NO attorno all'asse del recinto. Scarti in metri (medio / massimo dei punti; uscita intera in `abis/fit-uscita.txt`).

| Punti usati | (A) oggi | (B) angolo | (B) gemella | (B2) angolo | (B2) gemella | (B3) gemella |
|---|---|---|---|---|---|---|
| quattro esedre | 17,4 / 26,3 | 11,5 / 16,7 | 8,5 / 11,3 | 10,5 / 14,8 (280 x 220) | **3,4 / 5,8** (289 x 220) | 3,4 / 3,6 (294 x 220) |
| + angoli di Cozza | 17,4 / 26,3 | 13,1 / 22,1 | 12,8 / 23,7 | 11,2 / 16,3 | 7,6 / 20,3 | 7,1 / 14,7 (301 m) |
| + muro sud | 17,4 / 26,3 (muro 5,6 / 12,0) | 13,1 / 22,0 | 12,8 / 23,8 | 11,3 / 17,0 | 7,9 / 21,9 | 7,0 / 16,4 |
| + arco del teatro | 17,4 / 26,3 | 13,1 / 22,6 | 12,7 / 25,2 | 11,9 / 18,9 | 9,2 / 22,7 | 8,2 / 18,2 |
| **proposta**: quattro esedre, angolo NO, muro sud, centro dell'arco (senza l'angolo SO) | **16,2 / 26,3** (muro 5,6) | — | 9,1 / 15,1 (muro 1,7) | — | **5,1 / 9,5** (muro 0,9) | 4,5 / 6,2 (296 x 218) |

Punto per punto, quattro esedre: (A) N 18,0, NE 23,8, SO 1,6, SE 26,3. (B) angolo: 9,4, 14,2, 5,8, 16,7; (B) gemella: 6,2, 5,5, 11,1, 11,3. (B2) angolo: 6,2, 14,7, 6,3, 14,8; (B2) gemella: 1,0, 1,3, 5,5, 5,8. Proposta: (A) N 18,0, NE 23,8, SO 1,6, SE 26,3, angolo NO 13,7, centro del teatro 13,9; (B) 5,4, 6,5, 9,8, 13,0, 15,1, 5,0; (B2) 1,9, 2,4, 5,8, 6,7, 9,5, 4,0.

**Quale lettura.** La «gemella», in ogni insieme di punti e in ogni variante (fino a 7 m di media in meno). Le tavole la sostengono: la fig. 138 disegna le due esedre nord dentro dagli angoli e simmetriche sull'asse del corpo; la tav. 23, sola, mette l'esedra NO 28 m dentro il suo muro ovest; la distanza fra le due esedre nord dei resti, 233 m, sta a quella fra le biblioteche, 299 m, come 0,78 (fig. 138: circa 0,75; il modello: 0,81). L'esedra NE NON è d'angolo: è la gemella della NO.

**La larghezza.** Fra i centri delle due biblioteche 299 m; sulle tavole, il muro ovest (tav. 23) sta 143,5 m dall'asse del corpo, il muro est (tav. 30) 147-148 m: 287-296 m. Platner: 280 x 210 «excluding the exedral projections» (L); il riporto di Lanciani del fascicolo: 289. La profondità dalle esedre nord al muro sud: circa 215 m, con Platner.

### 3. Le tavole da sole

- **Fig. 138** (senza scala, GUARDATA): natatio, rotonde, sala a crociere, esedre nord, biblioteche dei fianchi e teatro su UN solo asse, entro circa mezzo per cento della larghezza.
- **Tav. 23** (riporto a scala fissa, 3,5 m sui tre punti di controllo, Sette Sale entro 2-3 m, esedra NE sul contorno OSM entro 3-5 m): esedra NO -9,7, esedra NE +13,5, natatio col centro a +1,85, rotonda ovest a 5,65 dall'asse della natatio, muro ovest a -12,5. Corpo ed esedre nord hanno lo stesso asse (+1,85 / +1,9), e il muro ovest gli sta a 14,35 unità.
- **Tav. 30** (riporto libero, 4,8 m sui suoi tre punti, tutti a sud-est; sull'esedra est 11 m a ovest del contorno OSM; sul bordo ovest l'esedra SO disegnata cade 30 m a sud del contorno: lì la tavola NON vale): sala a crociere col mezzo a +0,2..+0,35, rotonda est a 5,7 dal mezzo, muro est a lx 15,0: il muro sta 14,7 unità dall'asse del corpo. Anche qui corpo e recinto hanno lo stesso asse; la posizione assoluta della tavola, in quel punto, è fuori di circa 1,1-1,6 unità (fra la tav. 30 e la tav. 23 lo scarto nel corpo è di circa 1,6 unità).
- **Conclusione:** nelle tavole corpo e recinto hanno lo STESSO asse. Il problema è il posto (e l'angolo, e un poco la larghezza) del NOSTRO recinto, non un corpo fuori asse.

### 4. Che cosa si muoverebbe e che cosa incontra (proposta B2; misura, nulla toccato)

Proposta (B2): centro **(88,887; -0,271)** (14,5 m verso 127°: dx +11,6, dz +8,8 m), **ry -0,5688** (asse a 32,6° dal nord, +2,56°), **289 x 218 m**. Con 280 x 210 (B): centro (88,682; -0,202), ry -0,5685. (`abis/movimento-uscita.txt`)

| Parte | Oggi | B2 | Spostamento |
|---|---|---|---|
| centro | (87,73; -1,15) | (88,89; -0,27) | 14,5 m verso 127° |
| mezzo del lato sud (centro del teatro) | (82,48; 7,94) | (83,00; 8,93) | 11,2 m verso 152° |
| esedra NO / NE | (83,11; -15,95) / (102,85; -4,54) | (84,78; -15,86) / (104,75; -3,09) | 16,7 / 23,9 m |
| biblioteca O / E | (71,86; -1,66) / (96,10; 12,35) | (72,44; -1,38) / (96,80; 14,19) | 6,5 / 19,7 m |
| angoli NO, NE, SO, SE | (80,86; -17,25), (105,11; -3,24), (70,35; 0,94), (94,60; 14,95) | (82,59; -17,26), (106,94; -1,69), (70,83; 1,15), (95,18; 16,71) | 17,3, 24,0, 5,2, 18,6 m |
| corpo: natatio, sala, caldarium, portale | (91,06; -6,91) … (93,11; -10,46) | (92,47; -5,87) … (94,68; -9,33) | 12,8-19,3 m |

- **Teatro**: col centro nel mezzo del lato sud nuovo e il raggio dell'arco dei resti, **5,4** invece di `TRA_TEATRO` 6,3, l'arco passa sui 7 punti di OSM 201933488 a **2,0 m** di media (oggi 4,3); il punto più a ovest va a x 77,61 (la via di Cozza e il muro «Scavi 1812» a x 76-76,5 restano fuori: riserva 930 sciolta); il teatro sta 33 m dall'ingombro di Tito (oggi 19: la gola della riserva 929 si allarga). La riserva 927 si scioglie: la rovina è l'arco del teatro, simmetrico sull'asse vero; i «fondi» letti erano il suo punto più a sud, non il punto sull'asse.
- **Corpo**: si muove col recinto; la natatio nuova cade a 1,2 m dal centro della natatio della tav. 23, le esedre nord a 1,9 e 2,4 m dai resti (oggi 18 e 24).
- **Case** (le 2.393 di HEAD, lette dal passo c, `kc-dopo.txt`): nessuna col centro nella fascia libera nuova (recinto più 4,4 unità, teatro r 8,1) né dentro il muro. La casa (85,24; -18,46), lotto 46 x 44 m, passa da 11 a 4 m (centro) dal muro dell'esedra NO: da guardare, probabilmente da togliere o stringere. Restano scoperti circa 2.700 m² della fascia di oggi (2.300 sul lato ovest, dove il muro si sposta di 6-17 m verso est): lì possono nascere case (non misurato: serve la pagina). Con B (280 x 210) le scoperte sono 4.600 m².
- **Vie** (`RM_TOPO.strade`, 44): nessuna entro 60 m, né oggi né dopo; clivo Suburano compreso.
- **Vicini**: Tito 10 m dal recinto (oggi 11); Sette Sale 57 m (oggi 75); colle del passo d bis, centro (70,3; 4,6), a 32 m come oggi (la sua funzione `fuori` non dipende dal recinto; l'angolo SO si sposta di 5 m); porticus Liviae (riquadro grezzo di Lanciani x 85-97, z -27..-14, non nel modello): tocca il recinto oggi e dopo (il riquadro è grezzo).
- **Terreno naturale** (RM.hGrezza ricopiata in `quote.js`, senza le zone): sotto centro e angoli uguale entro 0,1 unità (centro 7,20; SO 3,97 -> 3,99; SE 4,32 -> 4,25; NE 7,20); l'esedra NO va più dentro il pianoro (5,64 -> 6,37). I muri di sostegno non diventano più alti per lo spostamento.
- Da rifare con lo spostamento (non misurati qui): zone, `libere`, `FERMI_TAB.traiano`, muro curvo sotto il teatro, maglia e peso, case nate nella fascia scoperta, il luogo della gente in `js/vita.js` (riserva 908), `REGIONI_DOMUS` (909), `ACCESSI` (907).

### 5. Giudizio

**Spostare: sì.** Di quanto: verso est-sud-est, **circa 15 m al centro** (20 alla facciata, 12 al lato sud), **girando l'asse di 2,2-2,6°** (da 30° a circa 32,5°), con le misure portate a **289 x 218 m** e il teatro a **raggio 54 m** col centro nel mezzo del lato sud. Guadagno: scarto medio dei resti da 16 a 5 m, massimo da 26 a 9,5 m; esedre nord da 18-24 a 2 m; teatro sull'arco da 4,3 a 2,0 m; corpo sulla tav. 23 entro 1,2 m. Sicurezza: **alta** per la direzione e l'ordine di grandezza (quattro punti medi da fonti diverse su una retta entro 1,7 m; lo spostamento è 3-5 volte l'errore dei punti, 2-5 m); **media** per la rotazione (2,2° dalla retta, 2,6° dall'adattamento) e per la larghezza (Platner 280, misurati 287-299: con 280 x 210 lo scarto medio resta 9 m, massimo 15, e le biblioteche stanno 10-13 m fuori). Rischio: l'angolo SO di Cozza resta a 15-25 m da ogni recinto (letto come blocco d'angolo sporgente, non provato); il teatro più piccolo cambia gradinate e muro curvo; il lato ovest lascia una striscia scoperta dove possono nascere case. I numeri decidono: (A) e (B2) non sono simili entro l'errore.

### 6. Che cosa non si è potuto misurare

La quota del suolo con le zone (RM.h), le maglie, il peso, le case che nascerebbero nella striscia scoperta e la casa (85,24; -18,46) contro l'esedra NO (serve la pagina col codice spostato); la porticus Liviae (non nel modello); un rilievo moderno del recinto (de Fine Licht, Caruso: non liberi, coda (b)), che deciderebbe la larghezza fra 280 e 299 m; la tav. 30 sul bordo ovest (fuori dai suoi punti di controllo); il frammento 109 della pianta marmorea.

## Caracalla, posto del corpo e del recinto (misura dell'11 dicembre 2026)

Subagente di sola misura (consegna `src/prove/consegne/consegna-terme-2-1-caracalla-posto-misura.md`), dalle 05:01 alle 05:17 (orologio della macchina); HEAD `75401ba`. Nessun file servito toccato, nessuna pagina aperta, nessuna richiesta in rete. Strumenti e uscite in `src/prove/gterme/g2/` (`osm-g2.py` e `osm-zona.json`, `rende.py`, `fermi.py` e `fermi-osm.json`, `fit.py` e `fit-uscita.txt`, `tabella-corpo.py`, `tabella-a.py`, `topo.js`, `movimento.js` e `movimento-uscita.txt`, `case-dentro.js`, `t-uscita.txt`). Contorni OSM dal file grezzo della ricerca (`ricterme/dl/osm/z2.json`, scaricato il 7 dicembre). Tavole 41 e 42 di Lanciani con le trasformazioni della ricerca (`g42f`, `g41z`; resto 7,5 m, incertezza 8-12 m; ATTENZIONE: uno dei tre punti di controllo della tav. 42 è l'angolo est del corpo OSM 2723446, dunque la tavola non è indipendente da OSM per il posto del corpo; la 41 è la 42 spostata di una tavola, senza punti suoi). Immagini GUARDATE: `car-loc.png` (le due tavole nel riferimento di HEAD, col modello in rosso, OSM in verde, il recinto del sito in viola), `z-ovest.png`, `z-est.png`, `z-fondo.png`, `z-fronte.png`, `z-cald.png`, `zz-lati.png`; la tav. A di Hülsen (`ricterme-w/img/k-hulsen/p025.png`: provino `h-a-prov.png`, ritagli `h-ang-n.png`, `h-ang-s.png`, `h-barra.png`). «Locale di HEAD» = riferimento della voce pubblicata (centro (59; 150), ry -0,78; lx lungo la fronte verso sud-est, lz dalla fronte verso il fondo; il recinto va da lx -17,2 a 17,2 e da lz -16,83 a 16,75 alle facce esterne). «Riferimento del corpo» = lo stesso, dopo aver messo il corpo della sagoma sul corpo OSM (adattamento C qui sotto).

### 1. I punti fermi

| Punto | Scena | Locale di HEAD | Fonte | Errore | A quale parte corrisponde | Sicurezza |
|---|---|---|---|---|---|---|
| Corpo, centro e verso | (64,80; 145,91); ry **-0,772** | (1,24; -6,98) | OSM relazione 2723446 (anello esterno, 238 punti), rettangolo minimo: **224,7 x 115,6 m** (Hülsen tav. A 222,5 x 113) | ± 2 m; verso ± 1° | il corpo intero (natatio, palestre, sale del retro); il contorno copre tutto il corpo, non il caldario rotondo | alta |
| Corpo, quattro angoli | fronte O (60,77; 133,93), fronte E (76,88; 149,61), retro O (52,71; 142,22), retro E (68,82; 157,89) | lx -10,0 / 12,5, lz -12,85 / -1,18 | idem | ± 3 m | angoli del corpo | alta |
| Caldario | (60,16; 150,78), raggio 17,1 m | (1,37; -0,26) | OSM 202943222 (rovine), cerchio sui 31 punti dell'anello dei piloni (resto 2,1 m); Tognetti (tav. J di Hülsen) 33,82 m di diametro | ± 2 m | la rotonda del caldario | alta |
| Esedra NO, colmo | punto più esterno (42,79; 138,76); mezzo dell'arco a lz 2,8 | (-19,43; 3,41); cerchio esterno (-14,63; 2,81) r 5,2 | OSM 202943217 (rovine, 109 punti: fila del fianco presso l'esedra, arco, sale); Lanciani tav. 41 lo disegna nello stesso posto (arco esterno a lx -19,8) | ± 5 m (lungo l'arco più) | l'arco esterno (il portico curvo J di Hülsen). L'arco è più piatto di un mezzo cerchio: corda di circa 155 m (lz da -5 a 10,5), sporge circa 38 m (Hülsen 37) | alta per la sporgenza, media per il mezzo |
| Sala rotonda E (sala «ottagona» dell'esedra SE) | (72,68; 162,34), raggio 14,9 m | (18,41; -0,85) | OSM relazione 2723372 (cerchio, resto 1,1 m); Lanciani tav. 42 la disegna a (18,4; -1,0) | ± 2 m | la sala a cupola E di Hülsen nell'esedra SE, sul suo capo verso la fronte | alta |
| Stadio, capo curvo E | (57,42; 164,39), raggio 13,2 m | (8,99; 11,34) | OSM 202937173 (rovine: il fronte della gradinata e il suo capo curvo, da lx 0,6 a 10,4) | ± 3 m | il capo E della gradinata N («cosiddetto stadio») | media-alta |
| Fronte, fila delle botteghe | baricentro (63,15; 130,05) | lx -12,5..-9,0, lz -17,8..-16,6 | OSM 202943220 (rovine) | ± 5 m | un pezzo della fila A della fronte, metà interna (su Lanciani la fila va da lz -18,9 a -17,0) | media |
| Fondo, sala d'angolo O | baricentro (41,70; 151,24) | lx -14,0..-9,2, lz 10,7..13,9 | OSM 202938757 (e 359870868, 202938759 accanto) | ± 5 m | una sala del fondo presso l'angolo O (biblioteca, o la sala L di Hülsen: corrispondenza DEBOLE); la sua faccia di fondo coincide col lato di fondo di Lanciani | bassa come «biblioteca» |
| Fronte, faccia esterna | lz -19,0 (Lanciani, fra -18,9 e -19,1) | — | Lanciani tav. 42 (`z-fronte.png`, `zz-lati.png`): colonnato a -19,3, fila delle botteghe da -18,9 a -17,0 | ± 10 m | faccia della fila A verso la via Nova | media |
| Fianchi, facce | NO: esterna lx -16,1, interna -14,3; SE: interna 16,1, esterna **18,0** | — | Lanciani tavv. 41 e 42 (`zz-lati.png`) | ± 10 m (la 41 forse di più) | le file delle botteghe dei fianchi, fra la fronte e le esedre | media |
| Lato di fondo | lz 13,3-13,7 ai due angoli | — | Lanciani tav. 41 (`z-fondo.png`): faccia esterna delle sale degli angoli | ± 10 m | il lato di fondo del recinto | media |
| Cisterne | blocco da lx -6,6 a 8,3 e da lz 12,8 a **16,3**; scaletta al mezzo del retro a lx 1,2 | — | Lanciani tav. 41 («PISCINA (Botte) THERMARVM», in azzurro) | ± 10 m | le cisterne (O di Hülsen), che **sporgono circa 30 m dietro il lato di fondo** | media |
| Sala ottagona O | (-16,0; -2,45) locale | — | Lanciani tav. 41 (nessun contorno OSM proprio) | ± 10-15 m | la sala a cupola dell'esedra NO | media-bassa |
| Controlli | — | — | il recinto del sito (OSM relazione 13476232, recinzione 27591419) segue il giro esterno a 5-15 m: è la recinzione di oggi, non un muro; lo specchio d'acqua del 2024 (OSM 1269119336) non è un resto | — | non usati | — |

**Il dato più forte.** Gli assi: il corpo OSM ha l'asse a lx 1,24 (locale di HEAD), il caldario OSM a 1,37, le cisterne di Lanciani a 1,2 (scaletta), i due capi dello stadio (Lanciani -6,5 e 9,3) a 1,4, le due sale rotonde (Lanciani -16,0, OSM 18,41) a 1,2, i due colmi delle esedre (OSM -19,43, Lanciani 21,85) a 1,2. Corpo e recinto hanno LO STESSO asse, 12 m a sud-est di quello del modello. Il corpo OSM sta poi 17 m più verso la fronte di quello del modello (lz -6,98 contro -5,3).

**La larghezza del recinto («fronte»).** L'angolo E del fascicolo (83,3; 148,2), da cui viene il «320 m» della tabella unica e della bozza, sta sulla faccia INTERNA della fila del fianco SE (lx 16,0, `zz-lati.png`); la faccia esterna è a 18,0. Fra le facce esterne dei fianchi Lanciani dà **341 m**, fra le interne **304 m**. La tav. A di Hülsen (barra di 100 m = 738 px) dà 300 m fra le linee dei fianchi agli angoli della fronte e 318-322 m fra le linee tratteggiate più indietro: la «fronte di 313 m» della lettura precedente sta fra queste due. Il modello ha 337 m fra gli assi dei muri e 344 m fra le facce esterne. Le fonti non dicono quale faccia misuri ogni cifra: **i numeri non decidono la larghezza fra 304 e 341 m**; dicono però che 320 non viene dagli angoli di Lanciani.

### 2. Dove sta oggi il modello (A)

Parti della sagoma lette dal codice (`termeCaracalla`, `corpoTerme`: corpo lx ±11, lz -11..0,4; caldario (0; 1,3) r 1,7; esedre semiellissi col centro (±16,85; 6,4), 3,45 x 5,4; sale ottagone (±18,58; 4,0); cisterne lx ±7,07, lz 13,9..16,2; capi dello stadio (±6,08; 13,06); biblioteche (±14,65; 14,65); fronte, faccia esterna a -16,83; fondo a 16,75; facce esterne dei fianchi a ±17,2). Le linee (fronte, fianchi, fondo, facce delle cisterne) contano solo di traverso. Uscita intera in `g2/tabella-a.txt`.

| Parte | Modello oggi (scena) | Punto fermo (scena) | Scarto |
|---|---|---|---|
| corpo, centro | (62,73; 146,23) | (64,80; 145,91) | **21,0 m** |
| corpo, angoli | fronte O (58,92; 134,44), fronte E (74,56; 149,92), retro O (50,90; 142,55), retro E (66,54; 158,02) | vedi sopra | 19,2 / 23,4 / 18,4 / 22,8 m |
| caldario | (58,09; 150,92) | (60,16; 150,78) | **20,8 m** |
| esedra NO, colmo | (40,07; 140,27) | (42,89; 138,42) | 33,7 m |
| esedra SE, colmo | (68,93; 168,83) | (73,41; 166,50) (Lanciani) | 50,4 m |
| sala rotonda E | (69,39; 165,91) | (72,68; 162,34) | **48,5 m** |
| sala ottagona O | (42,98; 139,78) | (49,35; 137,01) (Lanciani) | 69,5 m |
| stadio, capo E | (54,13; 163,56) | (57,42; 164,39) | 33,9 m |
| fronte, fila (OSM) | lz -16,2 | lz -17,1 | 9,0 m |
| fronte, faccia esterna | lz -16,83 | lz -19,0 (Lanciani) | 21,7 m |
| fianco O / E, faccia esterna | lx -17,2 / 17,2 | -16,1 / 18,0 (Lanciani) | 11,0 / 8,0 m |
| lato di fondo agli angoli | lz 16,75 | lz 13,4 (Lanciani) | 33,5 m |
| cisterne, faccia di fondo / centro | lz 16,2 / (48,41; 160,70) | lz 16,3 / (49,41; 160,91) (Lanciani) | 1,0 / 10,1 m |
| sala d'angolo O del fondo (biblioteca?) | (38,28; 150,11) | (41,70; 151,24) | 36,0 m |
| **medio / massimo** | | | corpo 21,0 / 23,4; OSM 25,1 / 48,5; Lanciani 25,7 / 69,5; tutti 25,3 / 69,5 m |

### 3. Gli adattamenti ai minimi quadrati

Sagoma del codice con le sue proporzioni (in B2 e B3 fronte e profondità libere come nel codice: fianchi, esedre e biblioteche seguono la fronte, fronte, fondo, cisterne e stadio la profondità; corpo ed esedre fermi rispetto al centro). Pesi: 1 / errore. Scarti in m, medio / massimo (uscita intera `g2/fit-uscita.txt`; il Levenberg-Marquardt è scritto a mano: scipy non c'è sulla macchina).

| Adattamento | Centro della voce, ry, misure | corpo (6) | recinto OSM (4) | Lanciani (8) | tutti (18) |
|---|---|---|---|---|---|
| (A) HEAD | (59; 150), -0,78, 337 x 328 | 21,0 / 23,4 | 31,3 / 48,5 | 25,7 / 69,5 | 25,3 / 69,5 |
| (B) rigido, punti OSM, misure di oggi | (61,29; 149,34), **-0,718**, 337 x 328 | 7,1 / 13,2 | 16,3 / 26,3 | 17,9 / 56,3 | 14,0 / 56,3 |
| (B) rigido, tutti i punti | (61,33; 149,30), -0,724 | 6,9 / 12,6 | 16,4 / 24,5 | 17,5 / 54,7 | 13,7 / 54,7 |
| (B2) fronte 320-337, profondità 320-345, OSM | (61,40; 149,42), -0,713, **320** x 339 | 7,2 / 13,1 | 16,7 / 31,5 | 18,8 / 55,3 | 14,5 / 55,3 |
| (B2) idem, tutti | (61,44; 149,38), -0,720, 320 x 338 | 6,9 / 12,5 | 16,8 / 29,6 | 18,6 / 53,5 | 14,3 / 53,5 |
| (B3) misure senza limiti, tutti | (61,47; 149,41), -0,719, 314 x 338 | 6,9 / 12,3 | 17,0 / 32,1 | 19,6 / 53,5 | 14,8 / 53,5 |
| **(C) corpo e caldario soli** | **(61,095; 149,750), -0,7706**, 337 x 328 | **1,9 / 2,8** | 18,6 / 33,8 | 17,5 / 51,2 | 12,6 / 51,2 |
| (T) sola traslazione, ry di oggi | (61,073; 149,678), -0,78 | 2,1 / 2,9 | 19,1 / 34,7 | 17,3 / 49,4 | 12,6 / 49,4 |
| (C) recinto solo, punti OSM | (60,91; 148,27), **-0,677** | 19,4 / 30,7 | 15,6 / 27,9 | 22,7 / 60,8 | 20,0 / 60,8 |
| (C) recinto solo, OSM e Lanciani | (61,26; 148,26), -0,699 | 17,5 / 27,0 | 15,8 / 22,2 | 20,7 / 54,2 | 18,5 / 54,2 |
| (D1) bozza: centro del recinto (61,3; 148,5), -0,80, fronte 320 | | 12,3 / 14,8 | 19,8 / 27,3 | 17,6 / 36,2 | 16,3 / 36,2 |
| (D2) bozza: corpo sul centro OSM, -0,80, fronte 320 | (61,00; 149,60) | 3,4 / 4,7 | 20,8 / 35,3 | 18,0 / 44,6 | 13,7 / 44,6 |

Punto per punto in (C): corpo 0,4 / 2,8 / 2,5 / 2,6 / 2,2, caldario 1,0; esedra NO 19,6, sala rotonda E 33,8, stadio 14,8, fila della fronte (OSM) 6,3, faccia della fronte 5,3, fianchi 1,1 e 4,2, lato di fondo 18,3, esedra SE 29,6, sala ottagona O 51,2, cisterne 17,5 (fondo) e 12,6 (centro). In (D2) i fianchi passano a 10,9 e 3,0: accorciare la fronte a 320 peggiora il fianco NO e non aiuta il SE.

**Che cosa dicono.** Ogni adattamento rigido che usa anche i punti del recinto gira la voce di 3,5-6° (ry da -0,68 a -0,72) e porta il corpo a 7-13 m senza portare il recinto sotto i 16 m: la rotazione è un compromesso, non un dato (il corpo OSM dice -0,772 e la retta degli assi, sezione 1, non mostra rotazione). Il recinto adattato da solo mette il corpo a (1,2-1,6; -4,0..-4,2) nel suo riferimento invece che a (0; -5,3) e girato di 4-5°: anche questo è un effetto delle parti sbagliate DENTRO la sagoma, non un corpo fuori asse. Le misure libere (B2, B3) non guadagnano nulla (14,0-14,8 m contro 14,0). Il difetto è nella sagoma, non nel suo posto.

**Le parti nel riferimento del corpo** (`g2/tabella-corpo.txt`; reale e sagoma in unità, d = sagoma meno reale):

| Parte | Reale | Sagoma | d lx | d lz | m |
|---|---|---|---|---|---|
| fronte, faccia esterna (Lanciani) | lz -17,36 | -16,83 | | +0,53 | 5 |
| fila della fronte (OSM) | lz -15,57 | -16,20 | | -0,63 | 6 |
| fianchi, facce esterne (Lanciani) | -17,32 / 16,78 | ±17,2 | | | 1 / 4 |
| esedre, colmo | NO (-20,96; 4,55), SE (20,50; 3,44) | (±20,3; 6,4) | | +1,85 / +2,96 | 20 / 30 |
| sale rotonde | E (17,08; 0,96) OSM, O (-17,31; -0,96) Lanciani | (±18,58; 4,0) | 1,3-1,5 | +3,0 / +5,0 | 34 / 51 |
| stadio, capo E | (7,56; 13,06) | (6,08; 13,06) | -1,48 | 0 | 15 |
| lato di fondo agli angoli | lz 14,92 | 16,75 | | +1,83 | 18 |
| cisterne, faccia di fondo | lz 17,95 | 16,2 | | -1,75 | 17,5 |
| cisterne, centro | (-0,62; 16,15) | (0; 15,05) | | -1,09 | 13 |
| sala d'angolo O (OSM 202938757) | (-12,88; 14,58) | biblioteca (-14,65; 14,65) | -1,77 | | 18 |

Col corpo al suo posto, dunque: fronte e fianchi del recinto stanno entro 1-6 m (la larghezza di oggi va bene); il lato di fondo è 18 m troppo indietro (profondità reale fino al lato di fondo circa **323 m**, fino al fondo delle cisterne circa **353 m**; Hülsen 345 ± 5); le cisterne nel modello stanno dentro il recinto, nella realtà sporgono circa 30 m dietro il lato di fondo; le esedre sono 20-30 m e le sale rotonde 34-51 m troppo verso il fondo (le sale rotonde reali stanno sulla linea dei fianchi, al capo dell'esedra verso la fronte); l'esedra reale è più lunga (corda circa 155 m contro 108) e sporge un poco di più (circa 38 m contro 34,5); lo stadio è più lungo di circa 30 m (capi a ±8,9 contro ±7,4).

### 4. Che cosa si muoverebbe e che cosa incontra (proposta C; misura, nulla toccato)

Proposta (C): centro della voce **(61,095; 149,750)**, **ry -0,7706**, misure di oggi: 21 m verso est (bearing circa 83°), +0,54°. Con ry -0,78 (T): (61,073; 149,678), 21,0 m ovunque, corpo 2,1 / 2,9 m invece di 1,9 / 2,8: la rotazione non conta. (`g2/movimento-uscita.txt`)

| Parte | Oggi | C | Spostamento |
|---|---|---|---|
| centro della voce | (59,00; 150,00) | (61,09; 149,75) | 21,1 m |
| corpo / caldario | (62,73; 146,23) / (58,09; 150,92) | (64,79; 145,95) / (60,19; 150,68) | 20,8 / 21,2 m |
| ingresso al mezzo della fronte | (70,84; 138,04) | (72,82; 137,67) | 20,1 m |
| angoli N, E, O, S | (58,61; 125,94), (83,06; 150,13), (34,99; 149,81), (59,45; 174,00) | (60,48; 125,69), (85,16; 149,66), (37,09; 149,79), (61,77; 173,75) | 18,8 / 21,5 / 20,9 / 23,3 m |
| esedre NO / SE, colmo | (40,07; 140,27) / (68,93; 168,83) | (42,07; 140,20) / (71,20; 168,48) | 20,1 / 23,0 m |
| cisterne, centro / capo E | (48,42; 160,70) / (53,44; 165,67) | (50,61; 160,55) / (55,68; 165,47) | 22,0 / 22,5 m |

- **Terreno** (RM.hGrezza ricopiata in `abis/quote.js`, senza le zone): sotto centro, corpo, angoli ed esedre cambia di 0,01-0,09 unità (centro 2,38 -> 2,33; angolo O 3,19 -> 3,10; angolo S 3,25 -> 3,20). La quota della terrazza (zona [[0,0,25]], h = hGrezza del centro - 0,05) scende di 5 cm. Il colle di `COLLI` (26; 128) tocca l'angolo O come oggi. Piani fermi, `libere`, `ACCESSI` per Caracalla: nessuno (Grep nel codice).
- **Case** (le 2.393 di `kc-dopo.txt`, lette su HEAD nel passo c; nella zona nessun passo dopo le ha toccate): 29 case hanno il centro dentro l'ingombro sia oggi sia dopo, 5 entrerebbero, 1 uscirebbe (37,17; 148,67): sono tutte case che vivono solo fino al cantiere (la zona ha `dal` 208, perché la storia comincia con «assente»), dunque invisibili dal 235. Ciò che conta è il cerchio della zona (raggio 25 unità): con la stessa regola del centro una sola casa ci entra, (84,66; 150,35), 4,6 x 3,4 unità; l'area lasciata a ovest è di circa 10.500 m², dove possono nascere case (non misurato: serve la pagina, e il conto di js/citta.js ha margini che qui non si rifanno).
- **Vie** (`RM_TOPO.strade`, 44): solo la strada 1 (via Appia) entro 120 m: dal bordo 92 m oggi, 74 m dopo. La via Nova non è nel modello. **Mura**: da 176 a 192 m.
- **Acquedotto Antoniniano** (js/mura.js, linea 4: ultimi punti (68; 175) e (53,5; 165,7)): GIÀ OGGI l'ultimo tratto entra nel recinto dal fianco SE dietro l'esedra (locale (17,07; 12,91)) e corre dentro il giardino fino al capo E delle cisterne (a 0,6 m). Dopo lo spostamento finirebbe in locale (5,66; 16,73), sul muro di fondo, a 22 m dal capo E delle cisterne nuove (55,68; 165,47): l'ultimo punto va spostato con la voce, e il tracciato va ripensato quando le cisterne usciranno dietro il lato di fondo (Platner: verso il «great reservoir to the south-west of the thermae»; dove arrivasse sul blocco, nessuna fonte letta lo dice).
- **Monumenti entro 400 m**: nessuna voce di `M` col centro entro 400 m (ricerca di tutte le coordinate nei file js); le chiese di `js/nuclei.js` Santi Nereo e Achilleo (78,46; 136,95) dal bordo 61 -> 45 m, Santa Balbina (36,22; 133,08) 109 -> 123 m; San Sisto Vecchio (solo OSM, (86,24; 131,68)) 154 -> 137 m.
- **Scena della tappa 568** (js/scene-tappe.js, `TOMBE`: (73; 146), raggio 2,4, «recinto delle terme di Caracalla, lato est»): oggi nel giardino 17 m davanti al corpo (locale (7,14; -12,69)); dopo cadrebbe in (5,93; -10,98), **sul muro di fronte del corpo**: va spostata con la voce (circa (75,1; 145,8)).
- **Gente** (js/vita.js, riga 220: `x:59, z:150, ax:18, az:18`, scritti a mano, non letti dalla voce): dopo starebbe 21 m dal centro: va aggiornata. Il fumo (js/vita.js, riga 1097) e i conti di `QUANTI` e `ALBERI` seguono la voce da soli. La carta degli acquedotti (js/infografiche.js, `terme([59,150],'Caracalla')`) ha il posto scritto a mano.

### 5. Giudizio

**Spostare il corpo: sì**, di **21 m verso est** (centro della voce (61,1; 149,7)), lasciando il verso (ry -0,78 o -0,77: la differenza vale 2 m agli angoli). Guadagno: corpo da 21 a 2 m, caldario da 21 a 1-2 m. Sicurezza **alta**: due contorni OSM indipendenti (corpo e caldario) concordano entro 1 m sul posto relativo, lo spostamento vale dieci volte l'errore, e Lanciani mette il caldario entro 12 m. Il verso -0,80 della bozza NON è sostenuto: il rettangolo minimo del corpo dà -0,772 e con -0,80 gli angoli del corpo restano a 4-5 m.

**Spostare il recinto con il corpo, come un blocco: sì**; da solo, no. Con lo stesso spostamento la fronte e i fianchi cadono entro 1-6 m da Lanciani e da OSM. Un adattamento del recinto per conto suo gira la voce di 4-6° ed è un artefatto delle parti sbagliate dentro la sagoma.

**Accorciare la fronte a 320 m: no.** Il 320 viene da un angolo letto sulla faccia interna della fila del fianco SE; fra le facce esterne Lanciani dà 341 m, il modello 344; accorciando, il fianco NO va a 11 m dai resti. La larghezza vera, fra 304 e 341 m secondo la faccia, i numeri non la decidono: serve un rilievo moderno.

**Che cosa resta sbagliato dopo lo spostamento (passo di costruzione, non di posto):** esedre 20-30 m e sale rotonde 34-51 m troppo verso il fondo; lato di fondo 18 m troppo profondo; cisterne da portare fuori, circa 30 m dietro il lato di fondo; stadio circa 30 m più lungo. Sicurezza media-alta per esedre e sale rotonde (OSM e Lanciani concordano), media per fondo e cisterne (solo Lanciani, ± 10 m, e Hülsen che dà 345 m fino al fondo delle cisterne).

**Che cosa si rischia:** la tomba della tappa 568 sul muro del corpo e l'Antoniniano che finisce nel nulla se non si spostano insieme; il luogo della gente e la carta degli acquedotti fuori posto di 21 m; una casa nel cerchio della zona; un ettaro scoperto a ovest dove nasceranno case.

### 6. Buchi

- Un rilievo moderno del recinto (de Fine Licht, DeLaine fig. del recinto): non nell'archivio; deciderebbe la larghezza e la profondità.
- Contorni OSM che mancano nel file grezzo `z2.json`: la fila della fronte fuori dal pezzo 202943220, le file dei fianchi, il fondo, le cisterne e l'esedra SE (salvo la sala rotonda 2723372 e i pezzi 202937172, 202937174, 202944034). Cercati in `ricterme/dl/osm/z2.json` (elenco `ricterme/dati/osm-z2.txt`, tutti i contorni con «ruins», «historic», «archaeolog», «thermae», «caracalla»); non cercati altrove in rete (regola). Se esistono, la sessione principale li può scaricare per la zona x 30-90, z 120-180.
- La tav. 41 non ha punti di controllo suoi: le letture del lato NO, del fondo e delle cisterne ne portano l'errore.
- Quota del suolo con le zone (RM.h), case nate a ovest, maglie e peso: servono la pagina e il codice spostato.
- Dove l'Antoniniano entrasse nelle cisterne: non letto.

## Caracalla, forma dentro il recinto (ricerca dell'11 dicembre 2026)

Subagente di sola ricerca e misura (consegna `src/prove/consegne/consegna-terme-2-1bis-caracalla-forma-ricerca.md`), dalle 06:06 (orologio della macchina); HEAD `35edbba` (voce `caracalla` a x 61,095, z 149,75, ry -0,7706). Nessun file servito toccato, nessuna pagina aperta, nessun server, nessun Edge. File di lavoro in `src/prove/gterme/g2f/` (strumenti `osm-leggi.py`, `fit-h.py`, `rende-f.py`, `involucro.py`, `scansione-h.py`, `quote-f.js`, `ritaglia.py`; uscite `osm-f.json`, `osm-f.txt`, `h-tr.json`, `centri-scena.txt`; immagini sotto). **Riferimento: «locale» = locale della voce NUOVA** (lx lungo la fronte verso sud-est, lz dalla fronte verso il fondo, 1 unità = 10 m); in questo riferimento le coordinate della sagoma del codice (`termeCaracalla`) sono già quelle locali, e il corpo OSM sta entro 2 m dal corpo del codice (sezione precedente). Certezze come sopra: L letto, F visto in figura, P misurato, S nostra.

### 1. I contorni di OpenStreetMap

- **Overpass** (overpass-api.de) rifiuta ogni richiesta da questa macchina («permanently banned»; risposta in `g2f/osm/overpass-rifiuto.json`): non aggirato. Scaricata invece la zona con l'interfaccia 0.6 di OpenStreetMap (la stessa della ricerca del 7 dicembre), client generico: `g2f/osm/z2f.osm`, 2,19 MB, riquadro 12,4883-12,4968 E, 41,8754-41,8822 N (x 25-95, z 115-190; richiesta in `g2f/osm/q-api06.txt`).
- **Esito: le rovine sono le stesse di `z2.json`.** NON esistono contorni per: le file della fronte (salvo il pezzo 202943220) e dei fianchi, il lato di fondo come linea, le cisterne, il portico curvo dell'esedra SE. Cercato in tutto lo scaricato: ogni way e relazione con `historic`, `ruins`, `building`, `archaeological_site`, `barrier`, `man_made`, `natural`, `leisure`, `landuse`, `amenity`, `tourism` (elenco in `g2f/osm-f.txt`).
- Che cosa sono, in locale, i contorni che servono a questo giro (rilette le coordinate, non solo i riquadri):

| Contorno | Etichette | Locale | Parte | Tutta o pezzo |
|---|---|---|---|---|
| 202938757 (+ 359870868 dentro) | building, ruins | muri a lx -15,39..-15,22 e -11,25..-10,83, da lz 12,22 a 14,65; dietro stanze fino a lz 15,43; rientro al mezzo del fondo lx -13,43..-12,52 fino a lz 15,2 | **biblioteca NO** (sala L di Hülsen): sala dentro 39,7 x 23 m, aperta verso il giardino a lz 12,2; nicchia grande al centro del fondo; la faccia di fondo è il lato di fondo del recinto | tutta la sala; il fronte a colonne no |
| 202937173 | building, ruins | linea a lz 14,29-14,52 da lx -0,15 a 7,4, poi curva fino a (8,97; 12,47); due muri verso il fondo a lx 1,5-1,7 e 4,1-4,3 fino a lz 15,2; mezzo cerchio a lx -0,89..-0,15, lz 14,5..14,9 | **stadio**: fronte della gradinata verso il giardino, capo curvo SE, una nicchia sull'asse | metà SE |
| 202938759 | building, ruins | arco da (-8,66; 14,07) a (-9,35; 13,01) | **capo curvo NO dello stadio** (specchio esatto della curva di 202937173; Hülsen lo segna «M», sala irregolare) | pezzo |
| 202943217 | building, ruins | arco esterno fino a lx -20,79 (lz 5), tratto diritto a lx -16,3 presso lz -5 | **esedra NO**: portico curvo J, sale, fianco | quasi tutta |
| 202938756 | building, ruins | lx -17,09..-16,21, lz 0,79..2,38 | muro fra la sala E NO e il cortile F, sulla linea del fianco | pezzo |
| 2723372 | building, ruins | quadrato lx 16,10..18,31, lz -0,16..2,11, dentro un anello di raggio circa 0,9 | **sala E dell'esedra SE** (sala a cupola: quadrata fuori, tonda o ottagona dentro, 22 x 23 m) | tutta |
| 202937172 | building, ruins | muro a lx 16,13-16,33 da lz 6,28 a 10,33; curva da (16,4; 9,1) a (17,9; 9,1) col colmo a lz 9,9 | **sala G dell'esedra SE**, col capo curvo verso il fondo, e il muro del fianco | pezzo |
| 202937174 | building, ruins | muro a lx 16,05-16,27 da lz 11,1 a 15,29 | **fianco SE fra l'esedra e l'angolo di fondo** | tutto il tratto |
| 202944034 | building, ruins | lx 16,65..16,99, lz -3,10..-1,71 | attacco dell'esedra SE al fianco, capo verso la fronte | pezzo |
| 202943220 | building, ruins | lx -13,66..-10,12, lz -16,28..-15,08 | **fila delle botteghe della fronte** | pezzo |
| 1154393844 | barrier=retaining_wall | lz -17,3..-17,1 da lx -5,5 a -13,9, poi verso il giardino fino a lz -14,9 | muro di sostegno lungo la fronte (antico o moderno: le etichette non lo dicono) | — |
| 496148636, 496148638 | barrier=retaining_wall | lx 7,7-11,2, lz 14,3-15,6 | muri di sostegno presso il capo SE dello stadio | — |

### 2. Le piante

- **Hülsen, tav. A** (Iwanoff 1898, pianta di tutto il complesso nello stato del 1898 con le parti restaurate da Iwanoff; `ricterme-w/img/k-hulsen/p025.png`), GUARDATA a pezzi (`g2f/h-corpo.png`, `h-cald.png`, `h-esSE.png`, `h-esNO.png`, `h-fondo.png`, `h-cist.png`) e **riportata sulla scena** con una similitudine ai minimi quadrati (`fit-h.py`, `h-tr.json`) su sei punti OSM: i quattro angoli del corpo 2723446, il centro del caldario 202943222, la sala E SE 2723372. Scala 7,269 px/m (la barra stampata dà 7,38-7,40: l'1,6 % di meno), rotazione -45,7°. **Resti 0,6-3,3 m, medio 1,5 m**; lasciando fuori un punto alla volta, il punto tolto cade a 0,7-2,8 m, la sala E a 5,6 m. È la pianta più sicura per il posto delle parti del recinto (P). Resa nel riferimento locale: `g2f/h-loc.png` (intera), `h-fondo-loc.png`, `h-esNO-loc.png`, `h-esSE-loc.png`.
- **Lanciani, FUR tavv. 41-42** (trasformazioni della ricerca, ± 8-12 m), rese nello stesso riferimento: `g2f/l-loc.png`, `l-fondo.png`, `l-esNO.png`, `l-esSE.png`, `l-cist-zoom.png` (le cisterne in azzurro, ingrandite), GUARDATE. Accanto, in coppia: `esNO-due.png`, `esSE-due.png`.
- **Wikimedia Commons**, categoria «Plans of the Baths of Caracalla (Rome)» (22 file, metadati in `g2f/commons-piante.json`): **nessuna pianta moderna del recinto con la scala**; sono stampe dal Settecento al 1911 e due disegni di carte. GUARDATE: `g2f/img/Thermes_de_Caracalla_-_Plan.jpg` (Gzen92, CC BY-SA 4.0, 2014: fotografia del pannello del sito, «Planimetria del complesso», veduta ricostruita a volo d'uccello SENZA scala: le cisterne D sono un blocco basso a griglia DIETRO lo stadio E, la biblioteca F e la scalinata C nell'angolo di fondo, le sale H dell'esedra con una rotonda sul capo verso la fronte; F) e `Caracalla-Grundriss.jpg` (pubblico dominio, fonte non dichiarata: pianta ricostruita sul tipo di Blouet, barra 0-200 m, tagliata prima del lato di fondo; nell'esedra la sala ottagona V sul capo verso la fronte, la rettangolare S al mezzo, T sul capo verso il fondo; F). Usate solo come conferma dell'ordine delle sale, non per misure.
- **DeLaine** (pdf 554, riguardata): solo il corpo centrale. **DeLaine 1997, Lombardi e Corazza 1995, la pianta della Soprintendenza con la scala: non trovate libere.** Dove si è cercato: Commons (ricerca per testo e categorie), ricerca in rete generale (risultati: il poster della Soprintendenza e due tesi del Politecnico di Milano), il disco (`src/prove/foto-utente/`, `ricterme`, `ricterme-w`).

### 3. Parte per parte (locale nuovo; scena in `g2f/centri-scena.txt`)

| Parte | Valore | Fonte | Errore | Modello di oggi | Differenza |
|---|---|---|---|---|---|
| **Fianchi, faccia esterna** | ±16,45 (329 m fra le facce) | Hülsen riportato: muro a -16,36..-16,52 e 16,26..16,44 (colonne della tavola x 700-2600); OSM: muri a -16,2..-16,4 (202938756, tratto di 202943217) e 16,05..16,33 (202937172, 202937174) | ± 2 m | muri ad arcate con l'asse a ±16,85, facce a ±17,2 (344 m) | **7,5 m per lato** troppo larghi. Lanciani dava 341 m fra le facce esterne (± 10 m): era la sua incertezza |
| Fianchi, file delle botteghe | fra la fronte e l'esedra (lz -17,3..-2,8): fila da |lx| 15,2 a 16,45 (12 m), «in two stories» | Hülsen (righe a ±15,15..15,41 e ±16,3..16,44 presso la fronte); Platner («along the front and the sides, almost as far as the back of the central building»: il retro del corpo sta a lz 0,4) | ± 2 m | muro ad arcate semplice | manca la fila |
| Fianchi, tratto dopo l'esedra | muro a |lx| 16,05..16,33 da lz 11,1 a 15,3 | OSM 202937174 | ± 2 m | muro da lz 11,8 a 16,4 | 11 m più corto |
| **Fronte** | botteghe da lz -15,1 (faccia sul giardino) a -16,4; davanti il portico verso la via Nova fino a **-17,3** (faccia esterna) | OSM 202943220 (-15,08..-16,28); Hülsen (linea continua a -15,15..-15,30, muri fino a -16,3..-16,5, pezzi a -17,2); Lanciani (colonnato a -17,4, faccia -17,36 nel riferimento del corpo) | ± 3 m | blocco ad arcate da -16,83 a -15,57, alto 21,75 m, due ordini | la fila sta 4,5 m troppo avanti; manca il portico |
| **Lato di fondo** | muro da lz 15,1 a 15,45 (asse 15,28); angoli di fondo a (±16,45; 15,45) | Hülsen (15,08..15,44 su sei righe da lx -14,5 a 6,2); OSM 202938757 (faccia di fondo 15,43); Lanciani (15,0..15,4) | ± 1,5 m | muro ad arcate da 16,05 a 16,75 | **11-13 m troppo indietro** |
| **Cisterne** | blocco da lx -8,2 a +7,8 (centro -0,2; 160 m) e da lz 15,3 a 17,7 (24 m): sporge circa 23 m dietro la faccia esterna del fondo; **due file di 16 camere** (circa 10 m lungo la fila), pilastri a croce fra le file, un corridoio sull'asse; due piani; dietro, sull'asse, una camera quadrata (lx -0,6..+0,3, lz 17,8..18,6) | Lanciani tav. 41 (azzurro, «PISCINA (Botte) THERMARVM»: lx -8,4..+8,0, lz 15,0..17,75; camere contate su `l-cist-zoom.png`: 8 + 8 per fila); Hülsen (muri da lx -7,6 a 7,5 fino a lz 17,0; corpo «O» sull'asse fino a 18,5; nel 1898 «di nuovo interamente interrate», dunque restaurate); Platner («sixty-four vaulted chambers in two stories and in two rows», «behind the seats and at a higher level») | posto ± 5 m; lunghezza 151-164 m | blocco lx ±7,07, lz 13,9..16,2, alto 22 m, DENTRO il recinto, davanti al muro di fondo | centro 13 m troppo verso il giardino, 20 m più corto; tutto dentro invece che fuori |
| **Stadio** (gradinata) | fronte dei sedili a lz 14,3 da lx -7,4 a +7,4; dietro fino al muro di fondo (lz 15,2): circa 9 m di gradinata; capi curvi che girano verso il giardino fino a (±8,8..9,0; 12,5); asse a lx -0,2; una nicchia semicircolare al piede sull'asse (lx -0,9..-0,15, lz 14,5..14,9); il lato verso il giardino aperto (Platner) | OSM 202937173 e 202938759 (i due capi, simmetrici attorno a lx -0,19); Lanciani (sedili grigi fra lz 13,5 e 15,0, capi a ±9); Hülsen (fronte a lz 14,3-14,9, curva SE fino a lx 8,8) | ± 1,5 m (capi e fronte), ± 3 m (profondità) | sedili da lx -6,1 a 6,1, da lz 13,9 a 12,4 (verso il giardino), capi a ±6,08 col raggio 1,36 (in tutto 149 m) | **15-20 m troppo verso il giardino; 30 m più corto** (182 m contro 149) |
| **Biblioteca NO** | sala dentro lx -15,22..-11,25 (39,7 m), lz 12,25..14,55 (23 m); muri fuori lx -15,39..-10,83; dietro, stanze fino alla faccia del fondo (15,43); nicchia grande al centro del fondo (lx -13,43..-12,52, larga 9 m, fino a lz 15,2); aperta verso il giardino a lz 12,2, con colonne («four large monoliths of grey granite», fusti di 1,10 m: Hülsen, sala L); «on three sides … surrounded by low steps, leading up to niches» (Platner) | OSM 202938757 + 359870868 (P); tesi di Bosco e Tencone (Politecnico di Milano, 2018): «38x22 metri», «tre pareti coperte da 32 nicchie» (fonte POCO SICURA: conferma la misura, non aggiunge particolari) | ± 2 m | scatola 36 x 26 m a (±14,65; 14,65) (lx 12,85..16,45, lz 13,35..15,95), tetto a falde | centro 14 m verso l'angolo e 12 m indietro |
| Biblioteca SE | a specchio: lx 10,83..15,39 | Platner («must be a library» in ciascun angolo), Soprintendenza 2026 («due biblioteche simmetriche a sud»); non conservata (tesi: «l'unica delle due» riconoscibile è quella NO) | specchio | come la NO | come la NO |
| Scala K | nell'angolo di fondo NO, fra fianco e biblioteca: lx -16,45..-15,39, lz 12,2..15,4; sale al terreno più alto dietro il recinto | Hülsen K («Treppe vom Xystus zur Anhöhe»); Platner («a staircase … followed by a large rectangular hall»); tesi: «un monumentale scalone d'accesso dal lato del colle Aventino» | ± 2 m | non c'è | manca |
| **Esedre, portico curvo** | arco sul cerchio di centro (±12,74; 4,43), raggio 8,14 (81 m); dalla faccia del fianco (lz -2,8) a lz 11,7: **corda 145 m**; colmo a |lx| **20,88**, cioè 44 m fuori dalla faccia del fianco; portico di pilastri J col corridoio H dietro, fra il cerchio e il muro di fondo delle sale a |lx| 18,5..19,2 | NO: Hülsen (pixel dell'arco, cerchio con resto medio 0,1 m) e OSM 202943217 (punto più esterno -20,79) concordano; attacco al fianco a lz -2,5..-3,1 (Hülsen, OSM 202943217 e 202944034). SE: Lanciani (colmo a +20,9, lz 4,5): simmetrica. Il capo verso il fondo è prolungato sul cerchio: l'arco disegnato finisce a lz 9,5 (Hülsen, OSM) o 10,5 (Lanciani) dietro la sala G | ± 1 m (NO, colmo e capo verso la fronte), ± 1 unità (capo verso il fondo), ± 5 m (SE) | semiellisse di centro (±16,85; 6,4), 3,45 x 5,4: corda 108 m (lz 1,0..11,8), colmo a 20,3 | **colmo 20 m troppo verso il fondo; corda 37 m più corta** (il «155 m» della misura di prima contava le sale di raccordo) |
| Esedre, sale (dalla fronte verso il fondo) | **E** sala a cupola, ottagona o tonda dentro e quadrata fuori, 22 x 23 m, centro (±17,3; 0,8), metà fuori dalla linea del fianco; **F** cortile aperto (Hülsen) o sala rettangolare aperta verso il giardino (Platner), lz 2,1..6,4; **G** sala col capo curvo verso il fondo, lz 6,4..10,3 | OSM 2723372 (E SE), 202938756 e 202943217 (E NO a (-17,5; 0,7)), 202937172 (G SE); Hülsen e Lanciani; nomi: Hülsen E, F, G | ± 2 m | sala ottagona (±18,58; 4,0) raggio 10 m; sala rettangolare (±18,58; 6,4); sala riscaldata (±18,58; 8,8) | **E 33 m verso la fronte**; F e G 15-25 m |
| Esedre, portico verso il giardino | sulla linea del fianco, da lz -2,8 a 11,7 | Platner («in front of each exedra was a portico which gave on to the garden») | posto S | colonne a |lx| 16,5 da lz 1,3 a 11,5 | va allungato verso la fronte di 40 m |
| Fianco NO, nicchia «θ» | mezzo cerchio sporgente sul fianco a lz circa -5,2 | solo Hülsen (non spiegato nel testo letto) | ± 3 m | — | non costruire (fonte unica, senza nome) |
| Ingressi | al centro della fronte (salto della fila sull'asse: Lanciani) e sei scale fra le botteghe (Palladio, sezione E8; la tesi dice anche lei sei); dalle esedre «un ingresso diretto dalla strada» nel portico J (Hülsen, posto non detto); la scala K dal fondo | L, F | — | nessuno | mancano |

**Le divergenze.** (1) **Camere delle cisterne**: 64 su due piani e due file (Platner; Lanciani ne disegna 16 per fila: torna), «82 Kammern» (Krencker, da Durm), «18 camere … su due file», di cui «oggi osservabili solamente 9» (tesi Bosco Tencone, poco sicura). Si segue Lanciani e Platner; in scheda le altre due cifre. (2) **La sala G**: «piscina profonda 2,20 m» (Hülsen), «another room … heated by hypocausts» (Platner); la Soprintendenza (poster del 2026) scrive di «due grandi esedre con latrine a est e ovest» e di una latrina nell'esedra occidentale «recentemente identificata», senza dire quale sala: in scheda le tre letture. (3) **La larghezza**: 329 m (Hülsen riportato e OSM, questo giro) contro 341 (Lanciani) e 337 (it.wikipedia, la tesi, il modello): si segue Hülsen, che sta sui resti entro 1,5 m.

### 4. Gli alzati

- **Letti**: la fronte e i fianchi a botteghe «in two stories» (Platner, L; metri non detti). Blouet, tav. XI (restauro, F, sezione 9 di questo fascicolo): la sala dell'esedra circa **27 m** sul giardino, il portico davanti circa **11 m**. Le cisterne «at a higher level» dello stadio (Platner, L: quota non detta). Il recinto «alto» (Soprintendenza, L: metri non detti). Il dislivello fra il colle e la valle colmato da tre terrazze, «circa 14 metri» (tesi, poco sicura: non usata per una quota).
- **NON letti**: le altezze delle file delle botteghe, del muro di fondo, delle cisterne, della gradinata, delle biblioteche, della scala K. Dove si è cercato: Platner e Ashby (Thermae Antoninianae), Hülsen cap. III (sezione B), DeLaine (le tavole sul disco: nessuna sezione taglia il recinto, sezione E1), Blouet tav. XI (solo l'esedra), Krencker pp. 263-283, il poster della Soprintendenza, la tesi di Bosco e Tencone, Commons (nessuna sezione moderna). L'atlante di Iwanoff (tavv. XX-XXVI: recinto, stadio, esedra) NON è su Heidelberg (solo il volume di testo).
- Terreno naturale (hGrezza, senza zone, `quote-f.js`): centro 2,33; sotto le cisterne 3,0-3,1; angoli di fondo 3,0-3,2; esedre 2,1-3,0; fronte 1,7-2,35. Le cisterne stanno davvero sul terreno più alto, come dice Platner; nel modello però tutto il cerchio della zona è spianato a 2,28.

### 5. La rovina

- **Letto**: «their use must have been rendered impossible when the aqueducts were cut by the Goths in 537»; bolli «found … in some late tombs in the peribolus (NS 1912, 310)»; «evidence … of the harm wrought by the earthquake of 847 (a column in the xystus resting on a mass of debris)»; «The ruins were less affected than those of many other buildings by the devastations of the Middle Ages»; la distruzione vera con Paolo III (Platner, L). Abbandonate «tra il V e il VI sec.», restaurate da Costantino (Soprintendenza 2026, L). Nel VI-VII secolo «probabilmente il cimitero dei pellegrini», sepolture povere trovate negli anni Ottanta (tesi, poco sicura: conferma le tombe di Platner, non aggiunge). Nel 1898: l'esedra SE «distrutta quasi fino al pavimento», lo stadio «molto distrutto dal Cinquecento», le cisterne «di nuovo interamente interrate» (Hülsen, L).
- **Oggi** (fotografie GUARDATE, Wikimedia Commons, Ethan Doyle White, CC BY-SA 4.0, 27 novembre 2016): `g2f/img/f-recinto-ovest.jpg`, presa dentro l'esedra NO (locale (-15,1; 5,2)): muri di mattone molto alti senza volte, un grande arco su una parete e accanto una sala più bassa con due ordini di arcate, tutto senza tetto; `g2f/img/f-giardino-ovest.jpg`, dal giardino verso ovest (locale (-0,6; 5,5)): sul fondo la linea dei resti del recinto ovest, un blocco alto a cima piana con un arco alla base, più basso delle chiome dei pini, e muri più bassi accanto. Altezze NON misurabili dalle foto (nessuna scala). Stanno in piedi oggi: le sale dell'esedra NO, la biblioteca NO (OSM, la tesi), il fianco SE dopo l'esedra (OSM 202937174), la sala E e la sala G SE (OSM), pezzi della fronte (OSM 202943220), i capi dello stadio (bassi).
- **Per l'852** (regola «in piedi oggi, in piedi allora»; Platner: poco toccate nel Medioevo, distrutte nel Cinquecento): il recinto intero in piedi senza tetti, con le sale dell'esedra NO e la biblioteca NO ALTE; lo stadio e l'esedra SE ancora in piedi (distrutti nel Cinquecento); le cisterne secche dal 537. **Attenzione**: la voce ha oggi `[847,'crollato']` per tutta la maglia; per il recinto è troppo (lo dice già la sezione 3, punto 6 dei difetti).

### 6. Che cosa incontra (misurato, nulla toccato)

- **Zona** `[[0,0,25]]`: tutte le parti nuove stanno dentro il cerchio di 25 unità (angoli della fronte a 23,9, colmi delle esedre a 21,4, cisterne a 19,7, angoli di fondo a 22,6): la zona non va toccata.
- **Case** (le 2.393 di HEAD, `g2/case-pen.txt`): tutte quelle col centro entro 25 unità sono «via 208» (spariscono col cantiere). Le case in piedi dal 235 più vicine: (63,89; 177,35), locale (21,23; 17,86), a circa 24 m dall'angolo di fondo E nuovo; (33,07; 152,49), locale (-18,20; 21,48), a circa 40 m dall'angolo di fondo O; (40,43; 168,60), locale (-1,70; 27,92), a circa 70 m dalla camera dietro le cisterne; (88,47; 154,45), locale (22,92; -15,70), a circa 40 m dall'angolo della fronte E. **Nessuna casa visibile tocca la forma nuova.** Il numero delle case cambia SOLO se si sposta l'Antoniniano (le sue campate tengono fuori case: passo 2.1, C5-C8): chi lo sposta conti le case.
- **Acquedotto Antoniniano** (js/mura.js, linea 4): l'ultimo punto (55,743; 165,501) è in locale (7,13; 15,03), cioè dentro la gradinata nuova e sul muro di fondo; il penultimo (70,33; 174,664) è in locale (23,98; 11,44), dietro l'esedra SE; il tratto fra i due passa in mezzo alla biblioteca SE nuova (a lx 13,2 sta a lz 13,7). Dove l'acquedotto arrivasse sulle cisterne: **non letto**; le piante mostrano una camera quadrata sull'asse dietro le cisterne (Lanciani, in azzurro, con il corridoio che attraversa il blocco; Hülsen, corpo «O») e la tesi (poco sicura) scrive di «una camera a pianta quadrata posta a ridosso dei serbatoi», forse un castello d'acqua. Proposta S: l'ultimo tratto corre FUORI dal recinto, dietro l'angolo di fondo E (penultimo a locale (18,5; 17,0), scena (62,53; 174,83)) e finisce sul capo E delle cisterne dal di dietro (locale (8,1; 16,5), scena (55,41; 167,23)); da dire in scheda come schema.
- **Terreno**: sotto le cisterne il terreno naturale sta 7-8 m sopra il giardino spianato (3,1 contro 2,28); dentro la zona tutto è a 2,28. Le cisterne si possono alzare dal piano della zona; che il terreno dietro il recinto salga va visto con la pagina (bordo sfumato della zona).
- **Vie**: nessuna nuova entro 70 m (Appia a 74 m dall'angolo E della fronte). **Tombe della tappa 568** (locale (7,14; -12,69)) e **gente** (centro della voce): fuori dalle parti che cambiano.

### 7. TABELLA PER CHI COSTRUISCE (vale sopra le righe di Caracalla delle sezioni precedenti dove le contraddice)

Coordinate locali della voce (quelle della sagoma in `termeCaracalla`). «Scheda» = ciò che va detto in pagina.

| Parte | Valore deciso | Fonte | Sicurezza | Ipotesi da dire in scheda |
|---|---|---|---|---|
| Fianchi | muro con l'asse a ±16,3, faccia esterna ±16,45; fra lz -17,3 e -2,8 fila di botteghe da |lx| 15,2 a 16,45 su due piani; fra lz 11,7 e 15,45 muro semplice | Hülsen riportato, OSM 202937174 e 202938756, Platner | media-alta | larghezza 329 m: Lanciani ne dava 341 |
| Fronte | fila di botteghe da lz -16,4 a -15,1 su due piani, portico davanti fino a -17,3; ingresso sull'asse; sei scale (simmetriche: due doppie agli angoli, quattro semplici, Palladio) | OSM 202943220, Hülsen, Lanciani, Platner, Palladio | media (posto), bassa (posto delle scale) | altezza a scelta (due piani, metri non letti); posto delle scale da una pianta del Cinquecento |
| Lato di fondo | muro da lz 15,1 a 15,45, angoli a (±16,45; 15,45) | Hülsen, OSM 202938757, Lanciani | alta | altezza a scelta |
| Cisterne | blocco lx -8,2..+7,8, lz 15,3..17,7, FUORI dal fondo; due file di 16 camere su due piani; corridoio sull'asse; camera quadrata dietro sull'asse (lx -0,6..+0,3, lz 17,8..18,6) | Lanciani, Hülsen, Platner | media (posto), bassa (altezza) | altezza a scelta (non letta); 64 camere per Platner, 82 per Krencker; la camera quadrata forse un castello d'acqua |
| Stadio | gradinata di 9 m fra lz 14,3 e 15,2, diritta da lx -7,4 a +7,4, capi curvi fino a (±8,9; 12,5); nicchia sull'asse; lato verso il giardino aperto | OSM 202937173, 202938759; Lanciani; Platner | alta (pianta), bassa (altezza, numero dei gradini) | «cosiddetto stadio» (Hülsen): uso discusso |
| Biblioteca NO | sala 39,7 x 23 m (lx -15,22..-11,25, lz 12,25..14,55), muri fuori lx -15,39..-10,83, stanze dietro fino a 15,45, nicchia grande al centro del fondo, fronte aperta a colonne su lz 12,2; gradini e nicchie su tre lati | OSM 202938757, Platner, Hülsen | alta | altezza a scelta; numero delle nicchie non letto da una fonte sicura |
| Biblioteca SE | a specchio (lx 10,83..15,39) | Platner, Soprintendenza | media | non conservata: a specchio della NO |
| Scala K | lx -16,45..-15,39, lz 12,2..15,4, verso il terreno alto dietro; a specchio sul lato SE | Hülsen, Platner, tesi | media (NO), bassa (SE) | la scala SE per simmetria |
| Esedre, portico curvo | cerchio di centro (±12,74; 4,43), raggio 8,14, dalla faccia del fianco (lz -2,8) a lz 11,7; colmo a ±20,88; muro di fondo delle sale a |lx| 18,5..19,2; fra i due il corridoio e il portico a pilastri | Hülsen, OSM 202943217, Lanciani (SE) | alta (NO), media (SE) | il portico SE è distrutto: a specchio |
| Esedre, sale | E (cupola; 22 x 23 m fuori; centro (±17,3; 0,8)), F (aperta verso il giardino, lz 2,1..6,4), G (capo curvo verso il fondo, lz 6,4..10,3), fra |lx| 16,3 e 18,5..19,2 | OSM 2723372, 202937172, 202938756; Hülsen; Lanciani | alta (posto), media (forma) | che cosa fosse G: piscina, sala calda o latrina; alzati: sala circa 27 m, portico circa 11 m (restauro di Blouet) |
| Esedre, portico verso il giardino | colonnato sulla linea del fianco da lz -2,8 a 11,7 | Platner | media | — |
| Antoniniano | ultimo tratto fuori dal recinto, dietro l'angolo di fondo E (penultimo a locale (18,5; 17,0)), fine sul capo E delle cisterne (locale (8,1; 16,5)) | nessuna fonte letta per il punto d'arrivo | bassa | dove arrivasse non è noto |
| Rovina | recinto in piedi senza tetti fino all'852; alti l'esedra NO e la biblioteca NO; cisterne secche dal 537 | Platner, Hülsen, foto di oggi | media | — |

**Ordine consigliato, in passi piccoli** (ognuno con la misura prima, sul modello dei passi a bis e 2.1):
1. **Fondo e cisterne**: muro di fondo a 15,1..15,45; cisterne fuori; Antoniniano col suo ultimo tratto dietro il recinto (contare le case: le sue campate le muovono).
2. **Stadio e biblioteche**: gradinata e capi curvi; biblioteche negli angoli; scala K.
3. **Esedre**: portico curvo sul cerchio nuovo, sale E, F, G al loro posto, portico verso il giardino.
4. **Fianchi e fronte**: muri a ±16,3, file di botteghe, portico della fronte, ingresso e scale. (È il passo che cambia la larghezza: farlo per ultimo, quando il resto sta già sui resti.)
5. **Rovina**: gli stati del recinto separati da quelli del corpo, senza `crollato` dall'847 per le parti che stanno in piedi oggi.

**Che cosa resta ipotesi**: tutte le altezze del recinto (salvo i 27 e 11 m del restauro di Blouet per l'esedra); il numero delle camere delle cisterne (64 contro 82 e 18); l'uso della sala G; la biblioteca, la scala e il portico curvo del lato SE (a specchio); il posto delle sei scale della fronte; il punto d'arrivo dell'Antoniniano; la nicchia «θ» del fianco NO (non costruire).

**Buchi per l'utente (fonti da biblioteca)**: J. DeLaine, *The Baths of Caracalla* (JRA Suppl. 25, 1997), la pianta del recinto e le sezioni delle cisterne (altezze, camere); M. Piranomonte (a cura di), *Le Terme di Caracalla* (1998), o Lombardi e Corazza, *Le Terme di Caracalla* (1995), per la pianta moderna con la scala, le altezze delle biblioteche e della fronte; l'atlante di Iwanoff 1898 (tavv. XX-XXVI, recinto, stadio, esedra: non su Heidelberg); NS 1912, p. 310 (le tombe nel peribolo); il rapporto della Soprintendenza sulla latrina occidentale (per dire quale sala).

## Diocleziano, posto del corpo e del recinto (misura dell'11 dicembre 2026)

Giro 2, passo 2.2, sola misura (consegna `src/prove/consegne/consegna-terme-2-2-diocleziano-posto-misura.md`; HEAD 8ec3eed; nessun file servito toccato). Strumenti, uscite e immagini in `src/prove/gterme/g2d/` (`fermi.py` e `fermi-osm.json` punti fermi; `fit-l.py`, `pti-l.json`, `l10.tr.json` Lanciani riportato; `tab.py`, `tab-uscita.txt`, `fit-uscita.json` tabella e adattamenti; `proposta.py`, `proposta-uscita.txt` la posa proposta; `movimento-d.js`, `movimento-uscita.txt` che cosa si muove; `rende.py` le sovrapposizioni). Passi in `src/prove/gterme/passi.md`, «Giro 2, passo 2.2, misura».

Coordinate: scena in unità (10 m), `RM.ll`. «Locale N» è il riferimento proposto: centro (99,485; −120,889), ry −0,871, lx verso sud-est, lz verso la piazza della Repubblica (sud-ovest). Contorni di OpenStreetMap: quelli scaricati dall'interfaccia 0.6 il 7 dicembre per la ricerca (`ricterme/dl/osm/z3.json` nella cartella temporanea della sessione di allora; estratto in `g2d/osm-zona.json`, 486 elementi): nessuno scaricato oggi. Lanciani: *Forma Urbis* tavv. 10 e 17 (Commons, 3840 px), riportate di nuovo (sotto).

### 1. Punti fermi

| Punto | Scena | Locale N | Fonte | Errore | Parte | Sicurezza |
|---|---|---|---|---|---|---|
| San Bernardo, rotonda ovest del recinto | (76,43; −123,19), raggio 14,9 m | (−16,61; 16,15) | OSM, cerchio adattato al contorno (resto medio 0,16 m, massimo 1,0) | 1-2 m | tutta la rotonda (faccia esterna) | alta |
| Rotonda sud, via del Viminale | (97,89; −97,80), raggio 14,5 m (arco interno 12,8) | (16,63; 16,09) | OSM 112413513: SOLO un arco, faccia esterna | 2-3 m | metà della rotonda | media-alta |
| Transetto di Santa Maria degli Angeli = sala centrale (frigidario) | centro (99,61; −120,98); esterno 107,6 x 27,5 m | (0,01; −0,15) | OSM 201482365 | 1-2 m | il contorno della chiesa contiene la sala e le aggiunte del 1561 e del 1749: il centro vale, i bordi no | alta |
| Aula Ottagona, sala d'angolo ovest del corpo | centro (88,71; −126,01) ±2 m | (−10,86; 4,95); contorno lx −12,26..−9,11, lz 3,58..6,29 | OSM 112383672 | 2 m | la faccia ovest è la faccia ovest del corpo | alta |
| Rovine di via Cernaia (ala della palestra ovest) | lx −12,61..−9,72, lz −4,83..3,60 | | OSM 201566015, 201566016, 201566020 | 2-3 m | faccia esterna dell'ala ovest | media-alta |
| Esedre del lato NE del recinto | corde a (116,13; −122,48) e (118,94; −119,10) | lx 7,34..11,65 e 12,11..15,63, lz −15,75..−13,69 | OSM 112662764, 112662763 | 2-3 m | due esedre su quattro (le altre sotto il museo e la stazione) | media-alta |
| Mura Serviane presso il lato NE | | lx 13,1..15,7, lz −19,4..−18,4 | OSM 427415216, 1223826661 | 2 m | 30-40 m fuori dal lato NE | alta |
| Fontana delle Naiadi | (90,68; −113,43) | (0,03; 11,54) | OSM | 1 m | NON è il centro dell'esedra: sta 20 m a nord-est del centro del cerchio (la bozza la usava come centro: sbaglio) | alta (che non è il centro) |
| Direzione dei lati | ry −0,871 | | OSM: Santa Maria degli Angeli 5,26° dall'asse di oggi, Aula Ottagona 5,40°, edificio 112378887 5,26°, via Cernaia 4,67°, linea delle due rotonde 5,07° | ±0,3° | tutto | alta |

Le misure dentro il recinto vengono da Lanciani riportato di nuovo sui punti di OSM: similitudine libera su sei punti (San Bernardo, rotonda del Viminale, Aula Ottagona, tepidario, due esedre NE): 4,093 px/m (3,7 per cento sopra la scala nominale 3,947), rotazione −0,37°; resti 2,1 / 7,2 / 6,9 / 6,0 / 8,6 / 1,1 m, medio 5,3, massimo 8,6; lasciando fuori un punto per volta 1,7-13,1 m. A scala nominale fissa il resto medio sale a 8,3 m. Immagini guardate: `n-tutto.png`, `n-corpo.png`, `n-ne.png`, `n-so.png`, `n-no.png`, `n-se.png`, `n-cald.png`, `p-proposta.png`, `p-head-in-N.png` (e prima `d-loc.png`, `z-corpo.png`, `z-ne.png`, `c10-*.png`, `c17-vim.png`).

### 2. Letture (locale N, Lanciani riportato e OSM)

| Parte | Vero (locale N) | Modello di oggi riportato nel locale N | Nota |
|---|---|---|---|
| Corpo, ingombro | lx −12,2..12,2 (OSM −12,27; Lanciani 11,95), lz −7,73..6,33: 244 x 140,5 m | 280 x 160 m, lz −13,4..2,6 nel locale di oggi (asse diverso) | D1 dice circa 230 x 141 (Krencker 225, Paulin 236): la larghezza letta è 12-19 m più grande; la profondità torna |
| Caldario | lx −3,45..3,45, lz 6,33..9,13: sporge 28 m, largo 69 | rettangolo 54 x 32 m, sporge 22 | |
| Sala centrale | (0; −0,155) | 41 m verso il lato NE rispetto al corpo (z0 + natatio + mezza sala) | |
| Tepidario | (0; 4,03) | | |
| Natatio | piscina lx ±3,25, lz −6,52..−5,12; sala lx −5,5..5,6, lz −7,73..−3,28 | | |
| Palestre | centri (±9,8; 0,08), cortile lx 7,78..11,8, lz −2,62..2,78 | angoli verso il lato NE (`zp0=z0+.5`) | |
| Recinto, facce esterne | NE −15,83, SO 15,83, NO −17,33, SE 17,33: 346,5 x 316,5 m | 363 x 323 m fra le facce (L 35,6, Pd 31,6 fra gli assi, muri di 7 m) | Platner 356 x 316 |
| Rotonde d'angolo | (±16,6; 16,1), raggio 14,5-14,9 m, 0,7 dentro le facce lunghe | cilindri di 11,5 m a (±17,2; 15,2) | |
| Esedra grande | cerchio col centro (0; 13,43) sulla faccia interna del lato SO, raggio esterno 71 m, colmo a 20,53 | semiellisse 75 x 42 m col centro sul muro | la forma va rifatta |
| Esedre dei lati lunghi | due per lato, verso fuori fino a |lx| 19,0: NO a lz −8,6 e 8,9, SE a −8 e 8,5 | una per lato a lz −4 | |
| Esedre del lato NE | almeno tre: lx ≈ −13,2 (Lanciani), 9,5 e 13,9 (OSM) | nessuna | |
| Cisterna («piscina» di Lanciani, tav. 17) | FUORI dal lato SE, lx 19,9..oltre 22, lz −12,4..−2,4 (lettura sommaria) | nessuna | da leggere meglio |

### 3. Tabella di oggi (A) e adattamenti

Scarto in metri fra la sagoma del modello (`termeDiocleziano` e `corpoTerme`) e i punti fermi; medio / massimo; corpo 10 punti, recinto 8.

| Posa | Centro, ry | Corpo | Recinto | Tutti |
|---|---|---|---|---|
| (A) HEAD | (101; −122), −0,78 | 80,3 / 126,2 | 21,0 / 48,3 | 53,9 / 126,2 |
| (B) insieme, misure di oggi | (97,753; −119,127), −0,8624 | 38,8 / 75,3 | 20,9 / 48,5 | 30,9 / 75,3 |
| (C) solo recinto | (99,090; −120,619), −0,8681 | 57,3 / 94,0 | 8,7 / 28,5 | 35,7 / 94,0 |
| (C) solo corpo | (95,722; −117,006), −0,9156 | 25,8 / 48,8 | 42,6 / 77,4 | 33,3 / 77,4 |
| (D) solo recinto a −0,78 | (98,241; −121,517) | 59,9 / 102,4 | 12,3 / 28,6 | 38,8 / 102,4 |
| (D) tutti a −0,78 | (97,510; −119,662) | 41,9 / 84,3 | 22,2 / 47,4 | 33,1 / 84,3 |
| (D) tutti a −0,87 | (97,774; −119,080) | 38,7 / 74,6 | 21,0 / 48,6 | 30,8 / 74,6 |
| (B2) misure del recinto libere fra Lanciani e Platner, corpo spostato | (99,217; −120,474), −0,8817; recinto 343,3 x 316,1 fra gli assi; corpo (+0,54; +4,72) | 25,4 / 48,6 | 6,7 / 28,5 | 17,0 |
| (N) proposta, sagoma di oggi, corpo fermo | (99,485; −120,889), −0,871 | 61,9 / 98,5 | 9,2 / 23,7 | 38,5 / 98,5 |
| (N) corpo +5,67 (faccia NE sul resto) | idem | 24,2 / 42,8 | 9,2 / 23,7 | 17,6 / 42,8 |
| (N) corpo +5,67, recinto 339 x 310 fra gli assi | idem | 24,2 / 42,8 | 7,2 / 20,5 | 16,6 / 42,8 |

Punto per punto in (A): sala 101,6, tepidario 53,1, caldario 61,3, natatio 80,1, angoli del corpo 68,4 / 87,9 / 44,8 / 72,0, palestre 107,8 e 126,2; San Bernardo 16,5, rotonda del Viminale 48,3, centro dell'esedra 16,2, suo colmo 31,5, lati NE 22,5, NO 4,7, SE 13,3, SO 14,7. In (N) col corpo +5,67: sala 26,3, tepidario 22,4, caldario 14,4, natatio 4,6, angoli 18,0 / 18,0 / 26,4 / 26,5, palestre 42,8; rotonde 11,2 e 10,6, centro dell'esedra 23,7 (la forma: la semiellisse ha il centro sul muro), colmo 5,3, lati 3,3 / 7,0 / 9,5 / 3,2.

Che cosa dicono: (1) l'asse: −0,78 è sbagliato di 5,2° (alta sicurezza; a −0,78 il recinto da solo resta a 12,3 / 28,6 invece di 8,7 / 28,5, e i capi del lato lungo si spostano di circa 16 m); (2) il recinto va spostato di circa 19-24 m e girato; (3) il corpo è sbagliato di posto, di misure e di disposizione: nessuna posa rigida lo porta sotto i 25 m, perché nel modello sala e palestre stanno verso il lato NE e nel vero stanno a metà del corpo; il corpo intero va 57 m verso la piazza (la sua faccia NE da −13,4 a −7,73 nel locale N) e la sala centrale 101 m; (4) spostare solo la posa col corpo di oggi (D 16, sporgenza 2,2) e la sala sul transetto della chiesa manderebbe il caldario a lz 13,1, sul centro dell'esedra: posto e misure del corpo vanno insieme.

### 4. Forma dentro il recinto

Vedi la tabella della sezione 2: il corpo è 244 x 140,5 m (oggi 280 x 160); la sala centrale va al centro del corpo, non verso il lato NE; le palestre a metà profondità; la natatio occupa la fascia verso il lato NE (sala lz −7,73..−3,28); il caldario sporge 28 m; l'Aula Ottagona è la sala dell'angolo ovest del corpo (e la sua gemella all'angolo sud). Nel recinto: esedra grande su un cerchio di 71 m col centro sulla faccia interna del lato SO; due esedre per lato lungo, non una; almeno tre esedre sul lato NE; rotonde di 14,5-14,9 m di raggio; la cisterna fuori dal lato SE. Scarto medio della pianta riportata: 5,3 m (massimo 8,6).

### 5. Che cosa si muoverebbe e che cosa incontra (`movimento-uscita.txt`)

- Spostamenti (A → N, sagoma di oggi): centro della voce 18,8 m; angolo N 12,5; angolo E 37,0; angolo O (San Bernardo) 16,7; angolo S (via del Viminale) 38,6; colmo dell'esedra 27,6; centro del corpo 65,6 (con le misure lette); sala centrale 101,5.
- Case (le 2.393 di `src/prove/gterme/g2/case-pen.txt`, lette alle 05:37 su HEAD 75401ba; da allora nessun passo ha toccato le case di questa zona, ma va riprovato sulla pagina): col centro entro la zona `[[0,0,27.5]]` 51 oggi, 53 in N; col centro dentro l'ingombro 25 e 25. Entrerebbero nel cerchio della zona 3 case (lasciate nel 414, 416, 485), a 57-74 m fuori dal bordo; ne uscirebbe 1 (lasciata nel 490). Il numero delle case cambierebbe quasi certamente (riserva 913 e la regola dell'11 dicembre: contare prima). Area del cerchio lasciata 10.219 m², presa 10.475 m².
- Vie (`RM_TOPO.strade`): Vicus Longus (strada 8) dal bordo 18,8 m oggi, 1,8 m in N (il suo tratto (70; −119)-(84; −133,5) corre lungo il lato NO: il commento in `src/roma/genera.mjs` del 4 dicembre lo voleva a 35-60 m dall'angolo ovest; il tratto è schema); Alta Semita e Nomentana (strada 6) 69,3 → 65,3 m. Mura aureliane a 500 m.
- Marcia (`js/mura.js`, linea 1, ultimo punto (107; −140), il castello «at the north angle of the thermae»): oggi 8,7 m fuori dal bordo, in N 19,1 m; dall'angolo nord del recinto 94,8 → 83,3 m (il castello non è sull'angolo né oggi né dopo: da rifare col recinto).
- Mura Serviane: i resti di OSM stanno 30-40 m fuori dal lato NE (locale N lz −19,4..−18,4); la voce `servianetermini` (135,9; −103,1) dal bordo 199,5 → 189,1 m. L'agger e la porta Viminale non sono toccati (la porta non è fra le voci entro 400 m).
- Monumenti entro 400 m: solo `servianetermini`. Chiese vicine: Santa Susanna (68,82; −131,41) in `js/nuclei.js`, fuori.
- Punti a mano che seguono la voce: luogo della gente `js/vita.js` r. 221 (101; −122), in N a (0,13; −1,87) del locale; `js/infografiche.js` r. 3276 `terme([101,-122],'Diocleziano')`; peso della regione in `js/citta.js` r. 110 (101; −122); ancore della regione in `js/regioni.js` r. 49 ((95; −95) e (66; −121): fuori dal recinto in tutte e due le pose).
- Terreno (`RM.hGrezza`, senza zone; unità): centro 8,65 → 8,65; angoli 9,40 / 8,66 / 8,68 / 8,30 → 9,36 / 8,54 / 8,70 / 8,29; colmo dell'esedra 8,45 → 8,45; angoli del corpo 9,21 / 8,63 / 8,35 / 8,78 → 8,93 / 8,42 / 8,41 / 8,72. Dislivello sotto il recinto 11 m in tutte e due le pose: nessun ripiano nuovo serve per il posto. `RM.ripianiMon` e piani fermi: nessuno qui (non cercato oltre `js/citta.js` e `js/monumenti.js`).

### 6. Giudizio

- SPOSTARE: sì. Asse a −0,871 (alta sicurezza: cinque direzioni indipendenti di OSM entro mezzo grado). Recinto: centro a (99,485; −120,889) (alta: rotonde, lati NE e SO, colmo dell'esedra entro 3-10 m). Corpo: 57 m verso la piazza e alle misure lette (media-alta: Aula Ottagona e transetto su OSM, il resto da Lanciani riportato con 5,3 m di scarto medio). Guadagno: scarto medio da 53,9 a 16,6 m; dopo la forma (passi 2 e 3) i punti del corpo dovrebbero scendere sotto 5-8 m, quanto vale Lanciani.
- Rischi: il numero delle case cambia (collaudo, `gente`); il vicus Longus a 1,8 m dal lato NO (va scostato o tenuto, è schema); il castello della Marcia resta lontano dall'angolo nord; tutto ciò che è nel corpo di `corpoTerme` (che serve anche ad altre terme: non toccarla, come per Traiano e Tito, una funzione propria).
- DA DECIDERE (per la sessione principale): la larghezza del corpo, 230 m (D1) o 244 m (OSM e Lanciani riportato: la faccia ovest dell'Aula Ottagona sta a lx −12,27, 122,7 m dall'asse; con 230 il corpo starebbe 7 m dentro il resto). Questa misura dice 244 e la scheda deve dire la divergenza con Krencker (225) e Paulin (236).
- Passi proposti (piccoli, ciascuno col collaudo):
  1. POSTO e INGOMBRO: voce a (99,485; −120,889), ry −0,871; recinto alle facce lette; corpo spostato e alle misure esterne (con una funzione `corpoDiocleziano` propria, che all'inizio può chiamare `corpoTerme` coi numeri nuovi); luogo della gente, carta, peso della regione; contare le case.
  2. CORPO dentro: sala centrale al centro, natatio, palestre a metà, tepidario, caldario, sale d'angolo (Aula Ottagona e gemella).
  3. RECINTO forma: esedra su cerchio di 71 m, due esedre per lato lungo, esedre del lato NE, rotonde di 14,5-14,9 m, cisterna fuori dal lato SE, castello della Marcia sull'angolo nord.
  4. VIE: vicus Longus e accessi.
  5. ALTEZZE e ROVINA (C5: volte in piedi dove nessuna fonte le fa cadere; Santa Maria degli Angeli è del 1561, fuori dagli anni del modello).

TABELLA PER CHI COSTRUISCE, passo 1 (posto):

| Grandezza | Oggi | Proposta | Fonte |
|---|---|---|---|
| `x`, `z` della voce | 101, −122 | 99.485, −120.889 | adattamento del recinto (C) e lettura dei lati |
| `ry` | −0.78 | −0.871 | cinque direzioni di OSM |
| Recinto fra gli assi dei muri (muri di 0,7) | L 35.6, Pd 31.6 | L 33.96, Pd 30.96 (facce 34,66 x 31,66); in alternativa (B2) 34.33 x 31.61 | Lanciani riportato e OSM; Platner 35,6 x 31,6 |
| Rotonde | centro (±(L/2−.6); Pd/2−.6), r 1,15 | centro (±16.6; 16.11), r 1,45-1,49 | OSM |
| Corpo, locale | W 28, D 16, z0 −13.4 | W 24.4 (o 23 con D1), D 14.05, z0 −7.73 | OSM (Aula Ottagona), Lanciani riportato |
| Caldario | rett 5,4 x 3,2, sporge 2,2 | rett 6.9 x 3.4, sporge 2.8 (fino a lz 9.13) | Lanciani riportato |
| Sala centrale (passo 2) | (0; −8.45) | (0; −0.155) | OSM, transetto |
| Tepidario (passo 2) | (0; 0.6) | (0; 4.03) | Lanciani riportato |
| Palestre (passo 2) | centri (±11; −9.7) | centri (±9.8; 0.08) | Lanciani riportato |
| Esedra grande (passo 3) | semiellisse 7,5 x 4,2 col centro (0; 15.8) | cerchio col centro (0; 13.43), raggio esterno 7.1, colmo 20.53 | Lanciani riportato e OSM |
| Luogo della gente, carta, peso della regione | (101; −122) | (99.485; −120.889) o il centro del corpo (100,02; −121,34) | |

In scena, angoli del recinto proposti (facce, sagoma di oggi a ±17,8 e ±15,8): N (100,11; −144,68), E (123,04; −117,45), O (75,93; −124,33), S (98,86; −97,10); angoli del corpo: (97,54; −135,20), (113,26; −116,53), (102,50; −107,48), (86,79; −126,14).

Decisioni del fascicolo riportate (10 dicembre, 20:25): D1 «SÌ: circa 230 x 141 m più 26 m di caldarium (Krencker e Paulin), controllato sui resti; Platner in scheda» (il controllo sui resti dà 244 x 140,5 più 28: vedi DA DECIDERE); C5 volte in piedi senza coppi dove nessuna fonte le fa cadere; il giro tagliato in passi piccoli, ciascuno con la misura prima.

Buchi: un rilievo moderno con la scala del corpo e del recinto (Paulin 1890, tavv. 70-01 e 70-02, con la scala leggibile; la pianta della Soprintendenza del Museo Nazionale Romano); Lanciani a piena risoluzione (le tavole di Commons a 3840 px danno 1 px ≈ 25 cm, ma la carta è del 1893-1901 e il suo errore è quello del resto, 5-8 m); Hülsen o Krencker con la scala per la larghezza del corpo; la cisterna (posto e misure); il castello della Marcia. NON provato: la pagina (nessuna veduta, nessun Edge), le case sulla pagina, le quote con le zone (`RM.h`), il punto esatto del vicus Longus, la cisterna letta con cura.

