# Fascicolo dei teatri e degli edifici da spettacolo del Campo Marzio (ricerca per il giro «Teatri»)

**Fatto fin qui / resta da fare** (aggiornato a ogni sezione): inizio 16:26. Fatto: tavola 21 riportata; sezione 1 (Pompeo) alle 16:40; sezione 2 (Balbo, con Gatti 1979 letto) alle 16:49; sezione 3 (Odeon) alle 16:51; sezione 4 (Marcello e portico d'Ottavia, tavola 28) alle 16:58; sezioni 5 (stadio) e 6 (circo Flaminio) alle 17:01; Armellini per Sant'Agnese, sezioni 7-9 e code (a)-(e) alle 17:04; Polemio Silvio letto, voce in `fonti-recuperate.md` scritta, Vaudoyer 1812 (testo e tavole) per la facciata e il diametro di Marcello, asse di Marcello rimisurato alle 17:14; stadio sulla tavola 15 alle 17:16. Fine alle 17:16. Resta per altri: riportare la pianta di Vaudoyer sulla scena (manca un nord sicuro); misurare la tavola ionica; ciò che sta negli elenchi (a) e (b).

Scritto l'8 dicembre 2026 da un subagente di sola ricerca (consegna `src/prove/consegne/consegna-ricerca-teatri.md`, con le quattro correzioni della sessione principale). Stato di partenza: commit `a26ab75`, versione 20261208-1303, ultima riserva 858; conteggi e voti della consegna validi. Nessun file di codice toccato.

**Che cosa copre.** Teatro di Pompeo (col portico, il tempio di Venere Vincitrice e la Curia), teatro e Crypta di Balbo, Odeon di Domiziano, teatro di Marcello, stadio di Domiziano; in breve circo Flaminio, vie fra gli edifici, rovina 235-852, vista da terra.

**Come si legge.**
- Coordinate del modello: 1 unità = 10 m; origine 41.8925 N, 12.4853 E; x verso est, z verso sud; «(x; z)» in unità. Conversione usata: x = (lon − 12.4853)·8287, z = −(lat − 41.8925)·11113,2 (come nei fascicoli precedenti).
- Certezza: **L** letto (frase citata); **P** misurato su una pianta con scala riportata sulla scena; **F** stimato da una fotografia o da un disegno senza scala; **S** schema nostro.
- File scaricati e immagini guardate: `src/prove/ricteatri/` (fuori dal repository): `dl/` scaricati, `img/` ritagli e riporti, `dati/` punti e OpenStreetMap, `script/` strumenti (copiati da `da-scratchpad/ricterme*/script/`).

## Orologio

- 16:26 inizio.
- 16:40 finita la sezione 1 (Pompeo).
- 16:49 finita la sezione 2 (Balbo).
- 16:51 finita la sezione 3 (Odeon).
- 16:58 finita la sezione 4 (Marcello).
- 17:01 finite le sezioni 5 (stadio) e 6 (circo Flaminio).
- 17:04 finite le sezioni 7-9 e le code (a)-(e).
- 17:06 Polemio Silvio; voce «Teatri (ricerca)» in `fonti-recuperate.md`.
- 17:14 Vaudoyer 1812 (testo e tavole 25, 27, 29, 30); asse di Marcello rimisurato sulla tavola 28.
- 17:16 stadio sulla tavola 15 (arena 54,5 m, esterno 122 m per Lanciani); chiusura. Le domande ancora aperte chiedono fonti che solo l'utente o il pannello del browser possono aprire (elenchi (a) e (b)); non ci si è fermati per il tempo.

## Le piante con scala riportate sulla scena

Lanciani, *Forma Urbis Romae* (1893-1901), scala 1:1000, nord in alto, pubblico dominio (Commons, «Rodolfo Lanciani - Forma Urbis Romae - Tavola NN.jpg», ridotte a 3840 px: 3,947 px/m nominali; tavole già scaricate dal giro delle terme in `src/prove/da-scratchpad/ricterme/dl/fur/`, usate da lì senza riscaricarle). OpenStreetMap: interfaccia 0.6 (`map.json`), perché Overpass rispondeva «at capacity»; file in `ricteatri/dl/osm/`. Script: `georef.py` (similitudine ai minimi quadrati; con scala e rotazione fisse solo traslazione), `p2m.py` (pixel → scena), `zoom.py` (ritagli ingranditi con tacche ogni 10 px), `vert.py` (vertici di una via OSM in pixel della tavola).

Tavola 28 (Marcello e portico d'Ottavia; Commons, scaricata oggi): georiferita con due punti (propileo d'Ottavia, tempio di mezzo sotto San Nicola in Carcere) a scala e rotazione fisse, scarto 8,9 m per punto: serve solo a guardare; le misure di Marcello e del portico sono prese in pixel fra oggetti della stessa tavola (sezione 4). Vaudoyer 1812, tavola 25 (pianta di Marcello con scala di 30 m): misurata, non riportata sulla scena (sezione 4).

| Tavola | Che cosa copre | Punti di controllo (pixel sulla tavola a 3840 px → scena) | Resto / incertezza |
|---|---|---|---|
| **21** (`da-scratchpad/ricterme/dl/fur/t21/t21.jpg`; riporto `ricteatri/img/g21b.png`, trasformazione `g21b.png.tr.json`) | teatro e portico di Pompeo con l'Hecatostylum, area di largo Argentina (solo il tempio rotondo B e San Nicola: lo scavo è del 1926-29, dopo la tavola), circo Flaminio e Crypta/teatro di Balbo **al posto di Lanciani** (superato dagli scavi), portico d'Ottavia | (1904, 1244) → (-70,12; -31,93) centro del tempio rotondo B («Aedes Herculis Magni Custodis?» per Lanciani; OSM way 125566965 e rovine 125566982); (1095, 1114) → (-90,88; -34,60) punta dell'abside di Sant'Andrea della Valle (OSM 25625603); (1355, 1787) → (-84,4; -18,1) mezzo della fronte sud di San Carlo ai Catinari (OSM 117744827) | similitudine libera: 3,946 px/m (uguale alla nominale), rotazione 0,57°, resti 2,7 / 3,0 / 3,2 m, medio **3,0 m**. Con scala e rotazione fisse (3,947; 0,08°): medio 3,1 m. Controllo a occhio sul riporto (`img/g21a.png`, OSM in rosso sopra la tavola): le case di via di Grotta Pinta e di piazza del Biscione cadono sulla curva della cavea disegnata da Lanciani; Sant'Andrea, Campo de' Fiori e via dei Giubbonari coincidono. **Incertezza dei punti misurati circa 4-6 m.** |

Le misure prese sulla tavola 21 sono nella sezione 1.

---

## 1. Teatro di Pompeo (`pompeo`), col portico, Venere Vincitrice e la Curia

### Fonti scritte lette (8 dicembre 2026)

- **Packer, J. E., «The Theater of Pompey in Rome: the Archeological Evidence, the Architecture and Destruction»**, *Acta ad archaeologiam et artium historiam pertinentia* 27 (2014), https://journals.uio.no/acta/article/view/5805 (doi 10.5617/acta.5805). **Letto solo il riassunto** (il testo intero non è in rete: la pagina dà solo «TOC and abstracts»): «With a diameter of 156.80 m the semi-circular cavea had a four-story facade like that of the Theater of Marcellus or the Colosseum»; «the three-story Domitianic scaenae frons with its columns of imported polychrome marbles»; «Much seems to have been destroyed in an earthquake: the rubble from that disaster underlies the pavements of Palazzo Pio's two courtyards raising them nearly 2 m above the level of the adjacent Via di Grotta Pinta». Non dice: l'anno del terremoto, le misure dei fornici, gli ordini piano per piano.
- **Gagliardo, M. C. e Packer, J. E., «A New Look at Pompey's Theater: History, Documentation, and Recent Excavation»**, *AJA* 110.1 (2006), pp. 93-122. **Letto solo il riassunto** sulla pagina dell'AJA (https://ajaonline.org/node/131; il testo è su JSTOR, non libero): «Maintained throughout the Roman empire, the Theater of Pompey had fallen into ruins by the early 12th century»; scavo del 1865 (Ercole Righetti); 1996-2001 rilievo dei resti di Beacham e Packer.
- **Sito del Pompey Project** (King's College London, testi di J. Packer e K. Triff), https://pompey.cch.kcl.ac.uk/ : pagine «History of the Theater» (`Historyofthe_Theater.htm`), «Excavations & Early Studies», «Site Documentation», «The Theater in the Middle Ages» (`Middle_Ages.htm`), lette per intero. Frasi usate:
  - materiali: «Of rectangular blocks of tufa and travertine, its massive walls were conventional; its concrete vaults, ramping and horizontal, highly innovational» (Packer);
  - tempio: scavo Righetti del 1865, «working at a depth of 7.14 m, found, parallel to the north facade of the court, part of the south exterior wall of the Temple of Venus Victrix. Of peperino blocks, it consisted of the lower section of an arcade decorated with engaged half-columns. Adjacent to the wall lay the remains of a street, a fine marble pavement of porta santa and cipollino»;
  - portico: «a peristyle with brocaded awnings enclosed lavishly laid out gardens with avenues of plane trees and a fountain with mythological statues. At its end, facing the Temple of Venus Victrix, behind the peristyle colonnade, the Curia Pompeia»; Gismondi «added two buildings in the peristyle behind the scaenae frons. (All the ancient sources locate gardens there, and Gismondi's error resulted from a misreading of the Forma Urbis)»;
  - fine: «Thereafter, until the fall of the Roman Empire, Augustus and his successors scrupulously maintained the Theater and its dependencies. Only after the end of the Ostrogothic Kingdom (when, between 507 and 511, Cassiodorus again repaired the Theater), was it abandoned to slow decay» (Packer);
  - medioevo (Triff): «While the fortunes of the Theater in the early Middle Ages are unknown, it appears to have retained its architectural integrity for several centuries. Since the Einsiedeln Itinerary … refers specifically to a theatrum near the Church of San Lorenzo in Damaso, some of Pompey's buildings may still have been intact at that time. By the eleventh century, however, the theater had been partially converted to other uses»; Santa Barbara dei Librari «11th century», presso il capo sud della cavea; Santa Maria in Grottapinta, «earliest surviving documentation dates from 1186»; nel 1150 la vendita di parte di un «trullum» a Bobone (antenato degli Orsini); la torre dell'orologio degli Orsini sulle fondazioni del tempio (fine XIII secolo). Tutto dopo l'852.
  - scavi: Baltard nel 1835 scavò «part of the facade» in largo dei Librari e «the east apse of the scaenae frons» in piazza dei Satiri; Canina 1835, Baltard 1837 sono la base di tutte le ricostruzioni; nessuno scavo scientifico fra il 1865 e il 1996.
  - incertezze dette dalla fonte: «Was there an internal ambulacrum …? Baltard shows two; Pellegrini and Canina none»; «How were the stairways positioned? … we have no clear archaeological or documentary evidence for the plan of the ground floor below the seats».
- **Cassiodoro, *Variae* IV 51** (Theoderico a Simmaco), testo latino da The Latin Library (https://www.thelatinlibrary.com/cassiodorus/varia4.shtml), letto per intero. Frasi: «theatri fabricam magna se mole solventem consilio vestro credimus esse roborandam»; «quando et moles ipsa sic tota de cautibus fuit, ut praeter artem additam et ipsa quoque naturalis esse crederetur»; «caveas illas saxis pendentibus apsidatas ita iuncturis absconditis in formas pulcherrimas convenisse, ut cryptas magis excelsi montis crederes»; «et ideo sive masculis pilis contineri sive talis fabrica refectionis studio potuerit innovari, expensas vobis de nostro cubiculo curavimus destinare». Cioè: l'edificio «si scioglie sotto la sua mole»; tutto di pietra squadrata; le volte delle gallerie («caveas … apsidatas») di blocchi a giunti nascosti; il re paga o per puntellarlo con pilastri robusti («masculis pilis») o per rifarlo. Non dice: quali parti erano in pericolo, che cosa fu fatto davvero. La data 507-511 viene da Platner (già letta).
- **Itinerario di Einsiedeln**, nell'edizione di R. Lanciani, *L'itinerario di Einsiedeln e l'ordine di Benedetto canonico* (Monumenti antichi dei Lincei I, 1891), archive.org `litinerariodiei00lancgoog` (testo OCR letto, righe 388-422 e 1195-1240 del file): percorso «a porta S. Petri usque ad S. Luciam in Orthea», colonna di sinistra «S. Laurentii in Damaso / Theatrum Pompei. Cypressus»; nel percorso inverso verso la porta Ostiense: «(sinistra) S. Laurentii, theatrum Pompeii, per porticum usque ad S. Angelum et templum Iovis; (destra) theatrum, iterum per porticum usque ad elephantum». Lanciani: «L'itinerario gira il gruppo pompeiano dalla parte di oriente»; il «cypressus», «Può darsi che si tratti di qualche albero secolare dei portici di Pompeo». L'itinerario nomina il teatro, non dice in che stato era.
- Già lette e non rifatte: Platner e Ashby, *Theatrum Pompei* e *Porticus Pompei* (frasi in `src/testi/topografia-fonti.md`, «I teatri, uno per uno»).
- **Non letto** (solo citato da altri o irraggiungibile): A. Monterroso Checa, «Theatrum Pompei: forma y arquitectura», *Romula* 5 (2006), pp. 27-58, Università Pablo de Olavide: l'indirizzo `upo.es/revistas/index.php/romula/article/download/172/167/349` risponde «400 Server host not allowed» al client (non è una verifica antirobot: il server rifiuta l'host; con `www.` dà 404). Un motore di ricerca ne riassume un diametro di 165,59 m (560 piedi) e pilastri della facciata di 2,75 m: **non è una lettura, non si usa** finché qualcuno non apre il PDF (elenco in coda). Monterroso, *Theatrum Pompei* (CSIC 2010), libro: non in rete.

### Immagini guardate

| File (in `ricteatri/`) | Autore, anno, dove | Che cosa mostra | Vale per il 235-852 |
|---|---|---|---|
| `img/t21-pompeo.jpg`, `img/z-orch.jpg`, `img/z-venere2.jpg`, `img/z-arco.jpg`, riporto `img/g21b.png` | Lanciani, FUR tav. 21, 1901 (pubblico dominio) | pianta ricostruita (su Canina e Baltard e sui frammenti della pianta marmorea): cavea semicircolare con anelli di muri radiali, tempio con l'abside a ovest che sporge fuori dalla facciata, scena con le nicchie, portico con un colonnato interno a rettangolo, l'Hecatostylum a nord, «Porticus Iovia / Porticus Herculia» (Diocleziano) scritte nel portico | sì come pianta (è la forma del I-IV secolo); le misure sono di una ricostruzione dell'Ottocento |
| `dl/aja/img/Packer_online_Fig2_large.gif` | frammenti della pianta marmorea severiana, da Carettoni e altri 1960, tav. 32 (via AJA, galleria libera) | «THEATRVM» con la cavea a raggi, il tempio in cima; il portico con le file fitte di punti in diagonale (alberi o colonne) e la scritta «…STYLVM» | sì, è la pianta del III secolo; senza scala leggibile a questa risoluzione |
| `dl/aja/img/Packer_online_Fig3_large.gif` | Gabet 1865, alzato delle fondazioni del tempio di Venere, lato sud (Archivio di Stato; via AJA) | due archi a tutto sesto su pilastri con semicolonne lisce, cornice d'imposta; scritto «esterno sostruzioni tempio, Palazzo Pio, p.za del Biscione» | sì: è il basamento ad arcate del tempio, di peperino (Packer) |
| `dl/aja/img/Packer_online_Fig4_large.gif` | Pellegrini 1865, pianta degli scavi | l'ambulacro esterno: due file di pilastri a raggio sotto il tempio, che sta a cavallo dell'anello | sì |
| `dl/aja/img/Packer_Fig6_large.gif` | Baltard 1837, pianta restaurata (via AJA) | cavea con l'orchestra semicircolare, tre anelli di muri radiali, il tempio rettangolare in cima che sporge oltre l'anello esterno, scena con il portico dietro | ricostruzione |
| `dl/kcl/img/excav05.jpg` | Baltard 1835, «Parties retrouvées dans la fouille M» (largo dei Librari) | un pilastro della facciata di blocchi squadrati con una semicolonna liscia addossata, base e cornice dell'imposta | sì: è il piano terreno della facciata (misure scritte non leggibili a questa risoluzione) |
| `dl/kcl/img/excav08.jpg`, `excav09.jpg` | Baltard 1837, sezione est-ovest e fronte della scena | facciata esterna a tre piani di arcate con in cima una galleria a colonne coperta da tetto (portico in summa cavea); scena a tre ordini di colonne con statue e tre porte, tetto a cassettoni sul palco | ricostruzione |
| `dl/kcl/img/doc04.jpg` | Canina 1848, sezione verso ovest | cavea con galleria a colonne in cima e il tempio col frontone al centro | ricostruzione |
| `dl/aja/img/Packer_online_Fig1_large.gif`, `dl/kcl/img/doc06.jpg` | plastico di Gismondi (anni Trenta, Museo della Civiltà Romana) | facciata a tre ordini di arcate e attico, il tempio come un blocco alto che sporge dalla curva; nel portico due edifici lunghi | ricostruzione del Novecento; i due edifici nel portico sono un errore secondo Packer |
| `dl/kcl/img/doc09.jpg` | Tata Giovanni / Pompey Project, pianta di palazzo Pio, scala 1:200 | le stanze del piano terreno fra via di Grotta Pinta e piazza del Biscione: muri radiali dentro le case | oggi |
| `dl/c-grottapinta/img.jpg` | Lalupa, 2007, Commons (CC BY-SA 3.0), «Parione - via di Grottapinta e largo del Pallaro case sul teatro di Pompeo 1010680.JPG» | la facciata curva continua delle case di via di Grotta Pinta, sei piani, intonaco rosa, sul giro della cavea; a destra Santa Maria in Grottapinta | oggi: dice il giro, non l'alzato antico |
| `dl/c-piranesi/img.jpg` | Piranesi, *Antichità Romane* IV, tav. XXXVIII, 1756-57 (Rijksmuseum, CC0), «Dimostrazione dell'odierno avanzo del teatro di Pompeo» | restano solo «i cunei inferiori del Teatro»; G «Piano antico di Roma», H «Piano moderno» più alto; i sedili «costruiti in maniera poco differente da quei del Teatro di Marcello» | oggi (1756): interramento |

### Misure sulla tavola 21 riportata (P, incertezza 4-6 m; è la ricostruzione di Lanciani, non un rilievo)

- Centro dell'orchestra (asse del tempio e linea della scena): pixel (975, 1289) → **(-93,9; -30,4)**. Modello: (-94,3; -30,8): scarto **5-6 m**, dentro l'incertezza.
- Raggio esterno della facciata: 331 px = **83,9 m** (diametro 168 m); controllato in tre punti dell'arco (in alto a x 975 y 958; a x 800 y 1010: il cerchio di centro (975, 1289) passa a 2 px). Modello: 80 m.
- Orchestra: il suo bordo a ovest a x 888 px → raggio di circa 22 m (≈ 44 m di diametro). Modello `rorc` 2,3 = 23 m.
- Muri radiali e pilastri esterni: sul giro esterno Lanciani disegna un pilastro a croce ogni 17-18 px, cioè **circa 4,3-4,5 m** (misura a occhio su un ritaglio ingrandito, `img/z-arco.jpg`). Modello: 48 archi su mezzo giro di 80 m, passo 5,2 m.
- Tempio di Venere (Lanciani): cella con l'abside a ovest e colonne tutt'attorno, da x 552 a 690 px e da y 1240 a 1335 → **circa 33-35 m per 24 m**, che sporge fuori dalla facciata: (-103,4…-100,0; -31,3…-29,4) in scena fino alla fronte. Modello: podio 25 x 23 m con un tempio di 20 x 20 m sopra, dentro il giro della cavea.
- Portico (Lanciani): muro nord a y 1015 → z -37,4; muro sud a y 1540 → z -24,1 (**133 m**); muro est a x 1770 → x -73,8; il retro della scena a x ≈ 1070 → x -91,3 (**circa 175 m**). Modello: 135 x 180 m, da x -92,3 a -74,3 e da z -37,55 a -24,05: scarto 1-5 m, buono.
- Hecatostylum (Lanciani): una galleria a colonne lungo tutto il lato nord del portico, fra y 960 e 1015 (z -38,8…-37,4, cioè circa 14 m di profondità con il muro), da x -90,6 a -74,3. **Nel modello non c'è.**
- Curia: OSM way 1543173037 («Curia di Pompeo», `archaeological_site`) dà il resto a x -72,7…-72,0, z -32,6…-30,2, cioè dietro i templi B e C. Modello: la sala murata a x -76,0…-74,5, z -32,0…-29,6: il fondo del modello sta **2-4 m a ovest** del resto. Lanciani mette il muro est del portico a x -73,8, a 1 m dal resto: la Curia sporgeva dal fondo del portico.

### Per chi costruisce

| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro | (-94,3; -30,8) | Lanciani tav. 21: (-93,9; -30,4) | 5-6 m | P |
| diametro esterno | 160 m (r 8) | Packer 2014 «156.80 m» (cavea); Platner 150-160; Lanciani 168 (con i pilastri); Monterroso 165,59 (non letto) | il modello sta dentro la forbice; nessun cambio necessario | L (Packer, riassunto) |
| piani della facciata | tre ordini di arcate (dorico, ionico, corinzio), 30 m | Platner: tre ordini di arcate; **Packer 2014: «a four-story facade like that of the Theater of Marcellus or the Colosseum»**; Baltard e Gismondi: tre piani di arcate e in cima un quarto piano (galleria a colonne in Baltard, attico a lesene in Gismondi) | **manca il quarto piano** (attico o galleria): le fonti divergono sulla forma, non sul numero | L (Packer); forma del quarto piano S |
| arcate del piano terreno | 48 archi di peperino, semicolonne di granito rosso | Platner: «traces of twenty-four arches of peperino … in front of which were columns of red granite»; Baltard 1835: pilastro di blocchi squadrati con semicolonna addossata; Lanciani: muri radiali ogni 4,3-4,5 m | il numero (48) è schema; con raggio 80 m e passo 4,4 m sarebbero circa 57 su mezzo giro; Platner parla di colonne «davanti», Baltard di semicolonne: dirlo | L / P / F |
| materiale dei muri | peperino (PEP) | Packer: «rectangular blocks of tufa and travertine»; Cassiodoro: «tota de cautibus», volte «saxis pendentibus»; tempio: peperino (scavo 1865) | aggiungere il travertino (imposte, chiavi, cornici) al peperino e al tufo: colore più chiaro a fasce | L |
| tempio di Venere | podio 25 x 23 m, tempio 20 x 20 dentro il giro, scala sui sedili | Lanciani: cella absidata a ovest con peristasi, 33-35 x 24 m, sporgente fuori dalla facciata; Baltard e Gismondi: sporgente e più alto della facciata; basamento a **arcate di peperino con semicolonne** (scavo 1865, Gabet), a 7,14 m sotto il piano di oggi, con davanti una via lastricata | il tempio del modello è più piccolo e sta dentro; il basamento ad arcate verso fuori (lato sud, piazza del Biscione) manca | P (Lanciani), L (Packer per il basamento), F (Gabet) |
| scena | 95 m, tre ordini di colonne, tetto sporgente | Packer 2014: «three-story Domitianic scaenae frons with its columns of imported polychrome marbles»; Baltard: abside centrale e laterali | colori delle colonne (marmi colorati) da dare | L |
| portico | 135 x 180 m, due file interne di colonne, viali d'alberi, Curia | Lanciani 133 x 175; Packer: platani, fontana con statue, tende («brocaded awnings»); Platner: quattro file di colonne | misure buone; i platani (non alberi conici) e la fontana mancano | P / L |
| Hecatostylum | assente | Lanciani tav. 21: galleria a cento colonne lungo il lato nord del portico (nome sulla pianta marmorea, frammento «…STYLVM» in Packer fig. 2) | da aggiungere: una galleria lunga circa 165 m e profonda 10-14 m a nord del portico | P (posto), L (nome) |
| Curia | sala murata a x -76…-74,5 | resto OSM a x -72,7…-72,0 dietro i templi B e C | spostarla 2-4 m a est, a sporgere dal muro del portico | P |
| quota | piano antico al suolo del modello | Packer: tempio trovato a 7,14 m sotto il cortile; Piranesi: piano antico sotto il moderno | per l'800 un interramento parziale è possibile ma non datato: non costruire | L (oggi), S (800) |

### Da terra (via di Grotta Pinta, piazza del Biscione, il fianco verso Campo de' Fiori)

- Fino al 546 (in uso): una curva di arcate aperte su tre piani e un quarto piano in cima (Packer); al piano terreno pilastri di blocchi squadrati (peperino, tufo, travertino: Packer, Platner) con semicolonne (Baltard) o colonne di granito rosso davanti (Platner); nei fornici, la penombra dell'ambulacro con le volte di blocchi «a giunti nascosti» (Cassiodoro). Sul lato ovest, il tempio di Venere sporge con un basamento ad arcate di peperino e semicolonne (scavo 1865) e, davanti, una via lastricata e un pavimento di marmo porta santa e cipollino (Packer: «Adjacent to the wall lay the remains of a street, a fine marble pavement»). Le quattordici statue delle nazioni vinte «may eventually have adorned the piers of the theatre's exterior arcade» (Beacham, sul sito del progetto: «may», non sicuro: non usare).
- Dopo il 507-511: Cassiodoro descrive un edificio che si sfascia; i «masculis pilis» fanno pensare a pilastri di rinforzo: non sappiamo dove; non costruire.
- Nell'800: per Triff «appears to have retained its architectural integrity for several centuries»; l'Itinerario lo nomina come «theatrum Pompei» accanto a San Lorenzo in Damaso. Nessuna fonte letta dice crolli, case addossate o chiese prima dell'XI secolo (Santa Barbara). Il terremoto di Packer non ha anno nel riassunto.

### Come è andato in rovina

| Anno | Fatto | Fonte | Nel modello |
|---|---|---|---|
| 247 | incendio, poi restauro di Diocleziano e Massimiano | Platner (Cronografo del 354) | già in scheda |
| 395-408 | restauro di Arcadio e Onorio | Platner (CIL VI 1191) | non in scheda: si può aggiungere |
| 507-511 | l'edificio «magna se mole solventem»; Teodorico paga il restauro, Simmaco lo cura | Cassiodoro, Variae IV 51 (letto) | già |
| dopo il 536-553 | «abandoned to slow decay» dopo la fine del regno ostrogoto | Packer (sito) | il 546 del modello è una scelta compatibile |
| VIII-IX secolo | «Theatrum Pompei» nell'itinerario di Einsiedeln; per Triff forse ancora in buona parte intatto | Einsiedeln (letto in Lanciani 1891); Triff | il modello lo dà abbandonato e dal 663 spogliato: lo «spogliato» del 663 è una scelta senza fonte (già detto in scheda) |
| ? | un terremoto ne distrugge molto; le macerie alzano di quasi 2 m i cortili di palazzo Pio | Packer 2014 (riassunto, senza anno) | non usare per l'800 senza l'anno |
| XI secolo | Santa Barbara presso il capo sud della cavea | Triff | dopo l'852 |
| inizio XII secolo | «fallen into ruins» | Gagliardo e Packer 2006 | dopo l'852 |
| 1150, 1186, fine XIII | «trullum» venduto a Bobone; Santa Maria in Grottapinta; torre degli Orsini sul tempio | Triff | dopo l'852 |
| oggi | il giro della cavea nelle case di via di Grotta Pinta (foto Lalupa); stanze e volte nelle cantine di palazzo Pio (pianta 1:200); i cunei inferiori (Piranesi 1756) | foto e piante guardate | — |

### Buchi

- Il testo intero di Packer 2014 (Acta) e di Gagliardo e Packer 2006 (AJA, JSTOR): servirebbero per il passo e la larghezza dei fornici, la forma del quarto piano, l'anno del terremoto. Cercato: sito dell'Acta (solo riassunto), sito dell'AJA (riassunto e galleria di quattro immagini, scaricate), WebSearch «Gagliardo Packer New Look at Pompey's Theater pdf». Possono stare: JSTOR (l'utente), biblioteche.
- Monterroso 2006 (*Romula* 5): il PDF c'è ma il server rifiuta il client (elenco «da aprire nel pannello»).
- Le altre pagine del Pompey Project («New Excavation», «3D Visualisations», «Archaeological Register»): non lette per il tempo; il «Register» potrebbe dare le misure dei ritrovamenti della facciata.
- La larghezza dei fornici: nessuna fonte letta la dà; le misure scritte sul disegno di Baltard (`excav05.jpg`) non si leggono a quella risoluzione.

---

## 2. Teatro e Crypta di Balbo (`balbo`)

### Fonti scritte lette

- **Rovelli, A., «Roma e il Mediterraneo in età bizantina (VII-VIII secolo). Materiali dallo scavo della Crypta Balbi»**, negli atti di un convegno pubblicati dall'Institut d'Estudis Catalans (PDF libero, https://publicacions.iec.cat/repository/pdf/00000453/00000010.pdf, pp. 415-…; riassume gli scavi di L. Saguì). Frasi: «Attualmente i ruderi del teatro sono in parte visibili nelle cantine del rinascimentale palazzo Mattei. La Crypta, i cui resti sono inglobati nell'isolato antistante, definiva, all'epoca, una vasta area post scaenam. Il suo lato orientale era caratterizzato da una monumentale esedra, ancora oggi ben conservata»; «Intorno alla metà del IV secolo, i Cataloghi Regionari menzionano sia il Teatro che la Crypta di Balbo che, presumibilmente, dovevano essere ancora utilizzati come tali. Durante la prima metà del V secolo, invece, ogni attività legata alle funzioni originarie del monumento ebbe termine. Sui pavimenti e nel sistema fognario si accumularono detriti di ogni tipo. Circa 340 monete … nel riempimento delle fogne che attraversavano l'esedra»; nell'esedra «si impiantò un forno, probabilmente adibito alla produzione del vetro»; «Tra la fine del V e il VI secolo … alcune modeste sepolture»; due livelli, «l'uno alla fine del VII secolo, l'altro entro la prima metà del successivo»; il primo «un vero e proprio immondezzaio … originato dalle officine artigianali annesse al vicino monastero di San Lorenzo in Pallacinis», «circa 80 m³ di terra», «100.000 frammenti ceramici»; e lungo via delle Botteghe Oscure i sondaggi «hanno … messo in luce il percorso viario che, fiancheggiando i ruderi della Porticus Minucia Frumentaria, costituiva uno dei principali elementi di raccordo tra il Laterano e San Pietro». Non dice: la calcara, Santa Maria Domine Rose, le case del IX secolo, la facciata.
- **Gatti, G., «Il teatro e la crypta di Balbo in Roma»**, *MEFRA* 91.1 (1979), pp. 237-313, Persée (https://www.persee.fr/doc/mefr_0223-5102_1979_num_91_1_1189), **letto per intero nel lettore** (testo delle pagine, 237-313; la verifica altcha protegge solo il PDF, che non è stato scaricato; le figure non sono state scaricate: vanno guardate nel pannello). È la fonte che ha messo teatro e crypta al posto di oggi. Frasi usate:
  - la pianta marmorea (framm. 39 a-b, 398, 399, 634): «l'angolo di un'area libera, chiusa almeno su due lati da un portico a pilastri largo circa 12 metri; in uno dei lati si apre un'esedra semicircolare del diametro di circa 17 metri, con sei colonne disposte concentricamente»; «a questa si accedeva attraverso alcune aperture - forse quattro - situate sul lato con l'esedra, presso l'angolo»; iscrizione «THEATRVM/[B]ALBI»; il corpo centrale «rimaneva affatto nascosto su tutti i lati dal duplice portico a pilastri che lo racchiudeva»;
  - la cavea (cantine di palazzo Paganica e Caetani): cunei con pareti in «opus reticulatum» e «pilastri di testata di tufo e travertino»; il muro curvo da cui partono i cunei «dovrebbe seguire una circonferenza di circa m. 30,60 di raggio»; «il diametro dell'intero Teatro, integrando il muro a pilastri della facciata esterna, non rilevabile ma ipoteticamente, sarebbe di circa m. 90, dimensione … inferiore a quelle dei teatri di Pompeo e di Marcello rispettivamente di circa m. 150 e 130»; «Risultano inoltre accertati l'ossatura in opera quadrata di tufo e travertino e il tipo di paramento … un ottimo ed accurato opus reticulatum di tufo»; un muro diritto «potrebbe far supporre che il Teatro avesse la cavea racchiusa in un rettangolo»; resti delle «volte di sostegno della cavea e delle scale di accesso agli ordini superiori» (gli ordini non sono descritti);
  - il muro nord della crypta (via delle Botteghe Oscure, a circa 10 m dalla via): «struttura in opera quadrata di tufo e travertino, successivamente rinforzata mediante muratura con paramento a cortina laterizia; essa è spessa m. 1,50 e rintracciabile … per una lunghezza complessivamente non inferiore ai 40 metri»; filari «alti ognuno due piedi romani», blocchi «per testa e per taglio», tufo al centro e travertino agli angoli; un «muraglione continuo in opera quadrata nel quale si aprono, rivolte verso sud, delle nicchie larghe, per la maggior parte, m. 1,90 e profonde soltanto m. 0,89»; poi lo spazio fra le nicchie, sulla faccia nord, «venne riempito con muratura laterizia a ricorsi di mattoni bipedali»; «Nel muraglione non si nota alcuna interruzione»;
  - l'esedra (dietro Santa Caterina dei Funari): «nella parte inferiore, l'esedra è a blocchi di travertino ai quali si sovrappone una muratura antica con paramento a cortina»; «in basso è in opera quadrata di tufo e travertino»; sulla pianta marmorea ha un diametro minore di quella vera; per Gatti forse «un pozzo d'aria e di luce per il sottostante portico presumibilmente seminterrato»;
  - il muro sud della crypta sopravvive presso via dei Delfini, con gli angoli esterni delle nicchie (figg. 38-45);
  - Santa Maria Domine Rose: gli umanisti dicono le rovine «presso la chiesa di S. Caterina de' Funari (S. Maria dominae rosae in Castro Aureo)»: cioè per Gatti la chiesa medievale è quella che oggi è **Santa Caterina dei Funari**, sull'angolo sud-ovest della crypta (OSM way 99368279, centro (-55,7; -17,3)); il modello la mette al centro della crypta (-52,1; -21,4), a circa 55 m. L'anno non è detto.
  - nessuna frase sulle fasi tarde, sulla facciata della cavea, sull'altezza.
- **Itinerario di Einsiedeln e Ordo di Benedetto**, in Lanciani 1891 (sopra): nel percorso verso la porta Ostiense, a destra «theatrum, iterum per porticum usque ad elephantum». Lanciani (p. 509 dell'estratto): «Se per teatro si potesse intendere quello di Balbo, ritroveremmo facilmente il portico nella classica crypta. Ma il teatro cui accenna l'itinerario è quello di Marcello, che si manteneva ancora in piedi nel suo pieno splendore: non quello di Balbo già crollato in rovina». È **un'opinione di Lanciani del 1891**, non un fatto: dice solo che per lui nell'VIII secolo Balbo era già rovina. L'Ordo di Benedetto (XII secolo) chiama la crypta «templum Craticulae» («transiens ante templum Craticulae et ante insulam Milicenam»): dopo l'852.
- Già lette e non rifatte: Platner e Ashby, *Theatrum Balbi*, *Crypta Balbi*, *Circus Flaminius*; it.wikipedia (in `topografia-fonti.md`). Le date tarde che la scheda del modello già dà (calcara nell'VIII secolo, Santa Maria Domine Rose nel IX, «castello d'oro» nel 1192) vengono dai giri precedenti; qui **non riletta** una fonte di scavo per la calcara e per Santa Maria Domine Rose (riserva 277 resta aperta).

### Immagini guardate

| File | Autore, anno, dove | Che cosa mostra | Vale per il 235-852 |
|---|---|---|---|
| `dl/c-planbalbus/img.jpg` | «Plan theatre balbus.png», Cassius Ahenobarbus, 2015, Commons (CC BY-SA 4.0); dichiara di seguire Lanciani, Sear 2006, Coarelli 2007, Carandini 2015 | pianta con **scala (0-30 m) e nord**: cavea a ovest con ima, media e summa cavea, praecinctio, ambulacro con un anello di pilastri tondi; un recinto rettangolare attorno alla cavea; scena; dietro la crypta, quadriportico con «Cryptoporticus» sul lato nord, una fila esterna di pilastri e un muro interno con semicolonne; esedra semicircolare a est; a nord la «Porticus Minucia Frumentaria», a sud-est i portici di Filippo e d'Ottavia | è una compilazione moderna, non un rilievo: vale come P debole |
| `dl/c-isolamattei/img.jpg` | «Isola Mattei e teatro di Balbo.png», Unochepassava94, 2022, Commons (CC BY-SA 4.0) | il perimetro dell'isola Mattei sopra la cavea e la scena | conferma che la cavea sta sotto l'isola Mattei |
| `dl/c-pilastro/img.jpg` | Szilas, 2014, Commons (pubblico dominio), «Crypta Balbi, interior, courtyard .jpg» | un pilastro della crypta in blocchi chiari, con sopra un'armatura bianca del museo che ricostruisce l'arco, la semicolonna, la trabeazione e l'attacco del piano di sopra | il pilastro è antico; la forma di sopra è la ricostruzione del museo |
| `dl/c-esedra/img.jpg` | sailko, 2011, Commons (CC BY-SA 3.0), «Crypta balbi, esedra 01.JPG» | il muro dell'esedra in **opera quadrata di tufo** (grandi blocchi) con sopra e dentro murature e **pilastri di mattoni** di fasi più tarde; un arco basso a destra | i pilastri di mattoni sono di fasi successive (non datate nella didascalia) |
| `dl/c-sangallo/img.jpg` | «Crypta Balbi 1561 Giuliano da Sangallo.jpg», Commons, pubblico dominio, **senza descrizione** (la data 1561 nel nome non torna con Giuliano, morto nel 1516) | un prospetto in rovina su due piani: sotto grandi archi fra semicolonne con trabeazione; sopra archi più piccoli fra paraste, con finestre rettangolari; in alto erbe e muri rotti | l'attribuzione al complesso di Balbo e l'autore non sono verificati: **non usare** finché non si legge la fonte del disegno |

### La pianta riportata sulla scena

Pianta di Commons (`Plan theatre balbus.png`, 1280 x 1000 px; scala 5,475 px/m, misurata sulla barra 0-30 m da x 63,3 a 227,5; nord in alto). Riportata con scala fissa, rotazione 0, **appoggiando il muro est della crypta su via dei Polacchi (x ≈ -47,5) e il muro nord sul lato nord dell'isolato del museo** (OSM way 125241566 «Crypta Balbi», bbox x -57,3…-46,9, z -26,1…-16,9): due punti, nessun resto. **Incertezza 5-10 m**, anche perché via Caetani è inclinata di circa 4° sul meridiano.
- centro dell'orchestra: (575, 497) px → **(-57,2; -21,4)**. Modello (-57,7; -21,5): 5 m.
- cavea: anello dei pilastri esterni raggio 277 px = **50,6 m** (101 m di diametro); recinto rettangolare ±253 px = **±46 m** in senso nord-sud. Modello: raggio 47,5 m.
- scena: fra la fronte (x 578) e il muro ovest della crypta (x 660): **15 m**. Modello: profondità 8 m (`scena:[6.6,.8,1.9]`).
- crypta (muri esterni): x 660-1110, y 240-760 → **82 m (est-ovest) x 95 m (nord-sud)**; cortile interno 63 x 68 m. Modello: 84 x 90 m (x -56,3…-47,9; z -26…-17). Scarto 2-5 m.
- esedra: centro (1085, 503), raggio 75 px = **13,7 m**, sporgente a est dal muro della crypta. Modello: raggio 11 m.
- passo dei pilastri esterni della cavea: circa 30 px = 5,5 m (circa 28 su mezzo giro). Modello: 30 archi su mezzo giro di 47,5 m, passo 5 m.

### Per chi costruisce

| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro, verso | (-57,7; -21,5), cavea a ovest | pianta Commons riportata: (-57,2; -21,4), cavea a ovest; isola Mattei sopra la cavea | 5 m | P (debole) |
| diametro | 95 m | **Gatti 1979: circa 90 m** con la facciata «ipoteticamente» (muro dei cunei a 30,60 m di raggio, rilevato); it.wikipedia 95 m; pianta Commons 101 m ai pilastri esterni | il modello sta fra 90 e 101: si può tenere, o scendere a 90 seguendo Gatti | L |
| recinto attorno alla cavea | assente | Gatti: un muro diritto «potrebbe far supporre» la cavea racchiusa in un rettangolo; pianta Commons: recinto disegnato | ipotesi di Gatti, detta «potrebbe»: costruirlo solo dichiarandolo | L (ipotesi) |
| muro nord della crypta (via delle Botteghe Oscure) | gallerie chiuse verso fuori, tufo | Gatti: muro continuo spesso 1,50 m, **opera quadrata di tufo con travertino agli angoli**, filari di due piedi, senza aperture verso nord, nicchie di 1,90 x 0,89 m verso sud; più tardi la faccia nord rinforzata con **mattoni** | da terra: un muro cieco di blocchi grigio-giallastri di tufo con spigoli bianchi di travertino; negli anni tardi (data non detta) rattoppi di mattoni | L |
| portico della crypta | gallerie a volta con luci nel tetto | Gatti (pianta marmorea): «portico a pilastri largo circa 12 metri», «duplice»; accessi «forse quattro» sul lato dell'esedra; esedra forse pozzo di luce per un portico «presumibilmente seminterrato» | larghezza del portico del modello 8 m (cs .8): 12 m secondo la pianta marmorea | L |
| esedra | raggio 11 m | Gatti: sulla pianta marmorea 17 m di diametro con sei colonne dentro; quella vera più grande (la misura sta nella fig. 36, da guardare); in basso opera quadrata di tufo e travertino, sopra muratura a cortina antica | aggiungere le sei colonne concentriche | L |
| Santa Maria Domine Rose | al centro della crypta (-52,1; -21,4), dall'850 | Gatti: «S. Caterina de' Funari (S. Maria dominae rosae in Castro Aureo)» | forse va all'angolo sud-ovest della crypta (-55,7; -17,3); anno sempre non letto | L (posto, secondo gli umanisti citati da Gatti) |
| crypta | 84 x 90 m, gallerie a volta chiuse fuori, archi sul cortile | pianta Commons 82 x 95 m, quadriportico con fila esterna di pilastri e muro interno con semicolonne; pilastro del museo: arco con semicolonna e trabeazione; Rovelli: «vasta area post scaenam» | misure buone; la fronte sul cortile dovrebbe avere arcate con semicolonne e trabeazione (non archi lisci) | F (foto del museo) |
| esedra | raggio 11 m | pianta Commons 13,7 m; foto: opera quadrata di tufo con pilastri di mattoni più tardi | +2,7 m; materiale: tufo a blocchi | P / F |
| materiali | tufo (P.tufo) per tutto | foto dell'esedra: opera quadrata di tufo; it.wikipedia: «opus quadratum e reticulatum della parte inferiore della cavea» | giusto il tufo; aggiungere il reticolato nella cavea | L / F |
| facciata della cavea | due ordini di tufo, schema | nessuna fonte letta | resta schema | S |
| rovina | `[[0,'uso'],[430,'chiuso'],[750,'cava']]` | Rovelli: fine delle funzioni nella prima metà del V secolo; forno per il vetro nell'esedra; tombe fra V e VI; immondezzaio della fine del VII dalle officine del monastero; livello della prima metà dell'VIII | il 430 è dentro la «prima metà del V secolo» (scelta compatibile); il 750 (calcara) non riletto oggi | L (Rovelli) |
| via a nord | — | Rovelli: lungo via delle Botteghe Oscure una via «fiancheggiando i ruderi della Porticus Minucia Frumentaria», raccordo fra Laterano e San Pietro (VII-VIII secolo) | controllare che il modello abbia una via lungo il lato nord della crypta negli anni tardi | L |

### Da terra

- Via delle Botteghe Oscure (lato nord): il muro della crypta e, di là della via, i ruderi della Porticus Minucia Frumentaria (Rovelli); dal VII secolo la via è un percorso principale fra Laterano e San Pietro.
- Via Caetani (lato ovest della crypta) e l'isola Mattei: la cavea di tufo, in opera quadrata e reticolata (it.wikipedia); della facciata non c'è nessuna fonte.
- L'esedra a est (verso via dei Polacchi): muro curvo di grandi blocchi di tufo (foto); dal V secolo forno per il vetro, poi tombe, poi immondezzaio (Rovelli).
- Nell'800: per Lanciani (1891) il teatro di Balbo era «già crollato in rovina» (opinione, non fonte). Il modello lo fa «cava» dal 750: compatibile.

### Buchi

- Una pianta di scavo con scala del museo (Manacorda, *Crypta Balbi. Archeologia e storia di un paesaggio urbano*, Electa 2001; le guide del Museo Nazionale Romano; la serie *Archeologia urbana a Roma: il progetto della Crypta Balbi*, voll. 1-6, All'Insegna del Giglio). Cercato: WebSearch «Crypta Balbi esedra calcara monastero …», «Saguì esedra della Crypta Balbi deposito VII secolo pdf», «persee.fr Gatti Il teatro e la crypta di Balbo in Roma MEFRA 1979»; pagina del museo `museonazionaleromano.beniculturali.it/en/?p=3785` («The Archaeological Structures»): **il nome di dominio non si risolve** (curl e WebFetch: ENOTFOUND, tre tentativi): da aprire nel pannello. Gatti 1979 (MEFRA 91) su Persée: non trovato dalla ricerca; da cercare a mano su Persée.
- La calcara, Santa Maria Domine Rose, le case del IX secolo: nessuna fonte di scavo letta oggi (oltre a ciò che il progetto già ha).
- La facciata della cavea: nessuna fonte.
- Le figure di Gatti 1979 (pianta dei frammenti 39 a-b, 398, 399, 634; cunei sotto palazzo Paganica figg. 12-22; muro nord figg. 23-34 con l'assonometria; esedra fig. 36; muro sud figg. 38-45): non scaricate (si guardano nel lettore di Persée, nel pannello). La fig. 36 dà la misura vera dell'esedra; la fig. 45 la pianta dei resti presso via dei Delfini: con quelle la crypta si riporterebbe sulla scena con punti veri.

---

## 3. Odeon di Domiziano (`odeon`)

### Fonti scritte lette

- **Ammiano Marcellino XVI 10, 14** (anno 357, Costanzo II a Roma), testo latino da LacusCurtius (https://penelope.uchicago.edu/Thayer/L/Roman/Texts/Ammian/16*.html), letto: «… et Urbis templum forumque Pacis et Pompei theatrum et Odeum et Stadium aliaque inter haec decora urbis aeternae». Dice solo che nel 357 l'Odeon era fra gli ornamenti di Roma; nessuna forma.
- **Polemio Silvio**: (superato: il testo è stato poi letto alle 17:06, vedi più sotto) il testo latino (Mommsen, *Chronica minora* I, MGH 1892) non letto in un primo momento; cercato con WebSearch «Polemius Silvius laterculus Odeum Capitolium mira Romae septem testo latino»: nessun testo libero trovato. Resta la frase di Platner (già nel progetto).
- **Lanciani, FUR tav. 21** (la stessa riportata per Pompeo; l'Odeon sta nell'angolo in alto a sinistra), ritaglio `img/t21-odeon.jpg`. Lanciani **non disegna l'Odeon**; segna due ritrovamenti: «Scavi 1747 "Cornici curve"» a pixel (750, 400) → **(-99,4; -53,3)**, fra via della Cuccagna e San Pantaleo; e sotto palazzo Massimo una «Gran platea di calcestruzzo» (pixel 870-900, 480-620 → x -96,3…-95,6, z -51,3…-47,7). Nessuna misura, nessuna forma. Controllo del riporto a questa distanza dai punti: San Pantaleo cade a 10 m dal contorno OSM.
- Già lette e non rifatte: Platner e Ashby, *Odeum* (10.600 loca, restauro di Apollodoro, monte Giordano ipotesi superata); it.wikipedia ed en.wikipedia (curva di palazzo Massimo, colonna di cipollino, scena «alta quattro piani», 90 colonne). Il dettaglio della scena «alta quattro piani» e delle «90» colonne viene da it.wikipedia senza fonte citata: **fonte poco sicura, non usarla per aggiungere particolari**.

### Immagini guardate

| File | Autore, anno, dove | Che cosa mostra | Vale per il 235-852 |
|---|---|---|---|
| `img/t21-odeon.jpg` | Lanciani, FUR tav. 21, 1901 | i due ritrovamenti detti sopra; la curva di palazzo Massimo su «Via Papae» | i ritrovamenti sì |
| `dl/c-massimi/img.jpg` | Commons, «Piazza dei massimi 0511-02.JPG», 2005, pubblico dominio (l'autore nei metadati è scritto «Baldassare Peruzzi», cioè l'architetto del palazzo: il fotografo non è detto) | la colonna in piazza dei Massimi: fusto liscio monolitico grigio-verde (cipollino secondo la didascalia), rotto e rappezzato con mattoni, capitello corinzio consunto; arriva a circa metà dell'altezza del palazzo (tre piani: **stima a occhio, F**) | la colonna è antica; il capitello e la base non sappiamo se sono suoi |

### La curva di palazzo Massimo (OSM, misurata oggi)

Cerchio ai minimi quadrati sui vertici della facciata su corso Vittorio Emanuele (OSM 125915788, cinque punti da (-95,55; -46,10) a (-98,24; -46,84)): centro **(-95,27; -52,36)**, raggio **62,7 m** (resto massimo 0,2 m). Aggiungendo i cinque vertici di palazzo Massimo «di Pirro» (OSM 125915789, che continuano la curva verso ovest fino a (-100,06; -48,23)): centro **(-95,10; -52,74)**, raggio **66,7 m** (resto massimo 3,7 m). L'arco è corto (circa 50 m di corda, 45°): **il raggio sta fra 63 e 67 m e non è sicuro**; e nessuna fonte letta dice se la facciata del palazzo segue il muro esterno o un anello interno. I «cornici curve» del 1747 cadono a 43 m dal centro: dentro la cavea, a metà.

### Per chi costruisce

| Parte | Modello oggi | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro e raggio | (-95,3; -52,4), r 63 m | curva di palazzo Massimo: (-95,3; -52,4) r 62,7, oppure (-95,1; -52,7) r 66,7 con palazzo di Pirro | 0-4 m; se si vuole, r 65 come media | P (curva di oggi; che sia il muro esterno è un'ipotesi) |
| verso | cavea a sud, scena a nord | la curva è convessa verso sud (corso Vittorio): la cavea guarda a nord, verso lo stadio | giusto | P |
| colonna | nella scena, 22 colonne per quattro ordini | foto: colonna monolitica di cipollino, capitello corinzio; nessuna fonte dice quanti ordini aveva la scena | il numero degli ordini (4) e delle colonne (22 per ordine) viene da it.wikipedia senza fonte: schema | F / S |
| facciata | due ordini, schema | nessuna fonte | resta schema | S |
| fondazioni | — | Lanciani: «Gran platea di calcestruzzo» sotto palazzo Massimo; «Cornici curve» (1747) | nulla da costruire | L |
| posti | — | Platner: 10.600 loca | — | L |

### Da terra

Nessuna fonte letta descrive l'esterno. Ciò che si può dire con onestà in scheda: «La curva della cavea si conserva nella facciata di palazzo Massimo alle Colonne; nel 1747, scavando fra via della Cuccagna e San Pantaleo, si trovarono cornici curve; resta in piedi una colonna di cipollino, rialzata in piazza dei Massimi. Facciata, altezza e scena sono ricostruite.»

### Come è andato in rovina

| Anno | Fatto | Fonte | Nel modello |
|---|---|---|---|
| 357 | fra i «decora urbis» che Costanzo II ammira | Ammiano XVI 10, 14 (letto) | in uso |
| 449 | fra i «mira praecipua» | Polemio Silvio, *Laterculus* IV (letto oggi nell'edizione di Mommsen; forse dall'appendice della *Notitia*) | in uso |
| 537 | abbandonato, in piedi | **nessuna fonte**: scelta (già detta in scheda) | resta scelta |
| XV-XVI secolo | palazzo Massimo sulla cavea | it.wikipedia | dopo l'852 |

### Buchi (fino a dove si può arrivare)

- Il Lexicon Topographicum Urbis Romae III, voce «Odeum» (P. Virgili), pp. 359-360: dà la misura che si usa oggi e i resti; non in rete. Libro (l'utente).
- Polemio Silvio, *Laterculus* (449), cap. IV «Quae sint Romae» (Mommsen, MGH *Auctores antiquissimi* IX = *Chronica minora* I, p. 545; archive.org `chronicaminorasa09momm`, testo OCR, letto alle 17:06): «Circi duo: maximus et Flaminius. Theatra III: Marcelli, Balbi et Pompei»; e «Inter quae omnia VII sunt mira praecipua», cioè il Gianicolo, le cloache, gli acquedotti, il foro di Traiano, l'anfiteatro, «odeum» e le terme Antoniniane (l'OCR scrive «amfpitheatrum, odeum et turmae Antoniane»). Sotto, una nota di Mommsen parla di estratti dall'appendice della *Notitia*: se la frase delle meraviglie sia di Polemio o dell'appendice non è chiaro dall'OCR. È un elenco, non prova che l'Odeon fosse in uso nel 449; prova che era ancora un edificio famoso. Nello stesso volume, il Cronografo del 354: «theatrum Pompei capit loca XXII mil. DCCCLXXXVIII» (OCR guasto sulle cifre: da non usare come numero).
- Con ciò che c'è, il parziale «fonti» può salire da 4 a 5 (curva misurata, ritrovamenti di Lanciani, colonna guardata, Ammiano letto): non oltre, perché la forma resta ignota.

## 4. Teatro di Marcello (`marcello`), col portico d'Ottavia vicino (riserva 463)

### Fonti scritte lette
- Già nel registro (`topografia-fonti.md`, voce del 27 novembre, rilette oggi): Platner e Ashby, *Theatrum Marcelli* («The stage is toward the river, and the main axis runs north-north-east and south-south-west»; diametro «about 150 metres»; scena 80-90 x 20 m; aule absidate di circa 25 x 15 m; i blocchi di travertino nel ponte Cestio del 370; le statue di Petronio Massimo nel 421; la base vista al suo posto dall'Itinerario di Einsiedeln; «templum Marcelli» nel 998); it.wikipedia che segue il Lexicon (41 arcate, 42 semicolonne, attico pieno con paraste corinzie, 32,60 m, cavea di 129,80 m, orchestra di 37).
- Lanciani 1891, *L'itinerario di Einsiedeln e l'ordine di Benedetto canonico* (archive.org, testo; letto oggi): per lui il «theatrum» del percorso, fra cui e l'«elephantum» corre un portico «sulla destra», è quello di Marcello, «che si manteneva ancora in piedi nel suo pieno splendore», non quello di Balbo «già crollato in rovina». È la lettura di Lanciani (P), non una frase della fonte.

### Immagini guardate
- Lanciani, *Forma Urbis Romae*, tavola 28 (Commons, pubblico dominio, 1901; scaricata a 3840 px): ritagli `img/t28-marc.jpg`, `z28-fac.jpg`, `z28-scena.jpg`, `z28-ott.jpg`, `z28-nic.jpg`. Si vede: la facciata con circa 41 pilastri, la cavea a cunei, la scena diritta con una lunga fila di colonne sul retro (più di sei), le due aule absidate ai capi (quella a sud-est è un semicerchio pieno di colonne, verso i templi del Foro Olitorio), e a est, lungo via Montanara, la fila di pilastri che Lanciani chiama «Porticus Minucia» (Rovelli, letto per Balbo, mette i resti della Porticus Minucia lungo via delle Botteghe Oscure, cioè altrove: il nome di Lanciani qui non si usa; che cosa fossero quei pilastri resta aperto). Il «T. APOLLINIS?» col punto di domanda, puntinato, cade sul contorno vero del tempio di Apollo Sosiano di OpenStreetMap.
- Fotografia del fronte: non guardata oggi (il registro cita «RomaTeatroMarcelloArcate.JPG», guardata in un giro precedente).
- «Grundriss des Marcellustheaters.jpg» (Commons, autore e data ignoti, pubblico dominio): pianta ideale con la scena, due aule absidate sporgenti verso il fiume, un portico dietro la scena con due esedre piccole, la cavea in due fasce. Senza scala e senza autore: **guardata, non usata**.
- «Frammento di lastra con animale, 850 dc ca. (area archeologica teatro di marcello).jpg» (Commons, Francesco Bini, CC BY-SA 4.0, mostra «Roma medievale, il volto perduto della città», 2022-2023): una lastra di marmo scolpita a rilievo basso, un animale che bruca fra piante stilizzate, cornice liscia. La didascalia dà solo il luogo di ritrovamento (area del teatro) e «850 circa»: è arredo di una chiesa del IX secolo nei dintorni del teatro (F), ma da quale chiesa non si sa.

### I dettagli della facciata (it.wikipedia, che segue il Lexicon; letto alle 17:05, `dl/wiki/marcello.json`)
- Semicolonne «doriche (con capitelli tuscanici e prive di base)» al piano terreno, ioniche sopra; «fregio dorico sul primo ordine»; i due ordini separati da «una fascia con risalti in corrispondenza delle semicolonne, che funge da marcapiano».
- I fornici «si ripete[no] a gruppi di sei»: uno con una rampa verso l'ambulacro interno, due con le scale per i piani alti, tre comunicanti.
- Dietro la facciata: muri radiali e archi interni «in blocchi di tufo per i primi dieci metri», poi calcestruzzo con paramento in reticolato, «con inserti in travertino per le imposte e le chiavi d'arco».
- Prima degli sterri del 1926-1932 i fornici erano «interrati per circa 4 m»; le arcate erano occupate da «botteghe e abitazioni» (età moderna). Per l'800 la quota del suolo non è data.
- Scena: quattro colonne di marmo africano dalla casa di Scauro (all'inaugurazione); restauri sotto Vespasiano e Alessandro Severo; nell'aula «di sinistra restano ancora in piedi un pilastro e una colonna».
- Il 370 del ponte Cestio è detto «possibile reimpiego»: il segno di spoglio resta P.

### Vaudoyer 1812: il rilievo di un architetto (letto alle 17:07)
A. L. T. Vaudoyer, *Description du Théâtre de Marcellus, à Rome, rétabli dans son état primitif, d'après les vestiges qui en restent encore* (Parigi 1812; archive.org `descriptionduthe00vaud`, testo OCR, copia del Getty Research Institute). Vaudoyer misurò sul posto, dalla piazza Montanara, i due ordini e i dettagli.
- Stato nel 1812: «Des 42 piédroits qui portent les arcades de la galerie dorique dans la demi-circonférence du cercle extérieur, 15 seulement se voient encore sur pied»; trenta dei pilastri della seconda fila; la galleria dorica, nel tratto migliore, «enterré de plus de moitié», con botteghe e magazzini nelle arcate; l'ordine ionico meglio conservato, con l'architrave intero ma senza cimasa e gocciolatoio; del terzo ordine «aucun vestige»; della scena solo due pilastri di una delle aule laterali. Intorno al 1465 Giuliano da Sangallo lo chiama ancora «il Culiseo de' Savelli».
- Il cerchio: Vaudoyer prese punti sui muri esterni e interni col grafometro e trovò «un cercle parfait» (contro Nolli, che lo disegna ovale). La sua cifra del diametro nell'OCR è illeggibile, ma è scritta chiara sulla sua tavola 25 (sotto): 404 piedi e 6 pollici, circa 131,4 m. Dà anche quelle degli altri, in piedi: Serlio e Desgodets 378, Nolli 404, Piranesi 470, Posi (pianta nel palazzo Orsini) 402, Montfaucon circa 379. In piedi di Parigi (0,3248 m, conversione nostra): 123, 131, 153, 131, 123 m. Nolli e Posi stanno sul 129,80 del Lexicon; il «about 150» di Platner coincide con Piranesi.
- L'orchestra: 26 tese (circa 51 m) per Vaudoyer, stimata col metodo di Vitruvio perché sepolta sotto il cortile; Lexicon 37 m. Si tiene il Lexicon.
- Sette passaggi sotto la cavea verso l'orchestra; fra un passaggio e l'altro tre scale.
- Le altezze, in piedi, pollici e linee: «Tout l'ordre dorique, ... avec les trois degrés d'en bas et son entablement, a de hauteur 30 8 8»; l'ionico col piedistallo e la trabeazione 31 9 5. Cioè circa **9,98 m** e **10,33 m** (conversione nostra), in tutto 20,3 m: torna coi «circa 20» di oggi.
- Le proporzioni in diametri della colonna dorica: colonna dorica alta 7 5/6, senza base; trabeazione 7/24 della colonna; «L'entre-colonnement ... est de 4 1/10»; «La largeur de l'arcade est de 2 11/12»; l'arco alto due volte la larghezza e 5/13; colonna ionica alta 9 diametri, con un diametro pari ai 5/6 del dorico; l'arco ionico più largo del dorico. Le imposte sporgono molto sulle semicolonne; alcune chiavi ioniche hanno grossi perni di ferro quadrati (forse per maschere di marmo, dice lui).
- Che cosa se ne ricava (P, conto nostro): se l'«entre-colonnement» è lo spazio libero fra due colonne, l'interasse è 5,1 diametri; con 42 semicolonne su mezzo cerchio di 64,9 m l'interasse è circa 5,0 m, quindi il diametro dorico è circa 0,98 m; l'arco dorico è largo circa **2,85 m** e alto circa 6,1 m; la colonna dorica è alta circa 7,6 m; con la trabeazione (7/24 della colonna, circa 2,2 m) e i tre gradini si arriva a circa 10,4 m contro i 9,98 misurati: i conti si chiudono entro il 5%, e la lettura regge. (Nell'OCR alcune frazioni sono guaste; una sola, la trabeazione «équivaut à 1 7/18», non torna con i 7/24.)
- Il modello oggi: archi larghi 0,58 del passo (2,67 m con il passo di 4,6 m), ordini alti 9,5 e 10 m. Le altezze sono giuste; la larghezza dell'arco è vicina; il passo cresce col raggio.

### Le tavole di Vaudoyer (guardate alle 17:11-17:14)
Vaudoyer e Baltard, *Grands prix d'architecture: projets couronnés par l'Académie royale des beaux-arts de France* (Parigi 1818), archive.org `gri_33125012269128` (Getty Research Institute), indice generale: tavole 25-30³ «Restauration du Théâtre antique de Marcellus à Rome», autore Vaudoyer. Pagine scaricate dal lettore di archive.org (nessuna verifica): `dl/ia/gp/p/n60.jpg` (tav. 25), `n64.jpg` (tav. 27), `n68.jpg` (tav. 29), `n70.jpg` (tav. 30); ritagli `img/z-v25-pianta.jpg`, `z-v25-scala-r.jpg`, `z-v29-nota.jpg`.
- **Tav. 25, pianta del piano terreno (restauro), con scala in metri e in tese e con la rosa dei venti.** Scritto lungo il diametro: «26 Toises ou 156 p.» (l'orchestra, stimata) e «67 T. 2 p. 6 po. ou 404 p. 6 po.» (il diametro esterno, misurato col grafometro): **404 piedi e 6 pollici, circa 131,4 m** (conversione nostra, 0,3248 m il piede). Sulla tavola la scala dei 30 metri misura 300 px (10 px/m alla risoluzione scaricata) e il diametro disegnato circa 1320 px, cioè 132 m: tavola e scritta tornano. Disegna 42 semicolonne sul mezzo cerchio, la scena diritta con la fronte a nicchie, dietro un portico a colonne, alle due estremità le aule absidate verso il fiume, e il recinto rettangolare di pilastri attorno alla scena. È un restauro: la scena e le aule sono ipotesi (nel 1812 della scena restavano due pilastri).
- Sotto la stessa tavola, «Élévation des deux ordres restants»: archi a tutto sesto fra semicolonne, il dorico con il fregio a triglifi, l'ionico sopra.
- **Tav. 27, elevazione restaurata**: tre ordini di arcate aperte e statue in cima. Il terzo ordine ad arcate è un'ipotesi di Vaudoyer («j'ai cru devoir rétablir»); il Lexicon dice attico a muro pieno con paraste. Si tiene il Lexicon.
- **Tav. 29, dettagli dell'ordine dorico**: trabeazione con triglifi e metope, mutuli con le gocce, soffitto dell'arco a cassettoni con rosette; nota scritta: «Le diamètre du bas de la Colonne est de 3 pieds ou 60 Parties, et elle est sans base». **Tre piedi, circa 0,97 m**: è il diametro che il conto qui sopra ricavava (0,98). Dunque, con le proporzioni di Vaudoyer: arco dorico largo circa **2,84 m** e alto circa **6,0 m**; colonna dorica alta circa **7,6 m**; interasse circa **5,0 m** (L per il diametro e le proporzioni, P per i conti nostri).
- **Tav. 30, dettagli dell'ordine ionico**: capitello a volute, trabeazione a dentelli, piedistallo, imposte; scala in piedi e metri. Non misurata oggi. Nel testo l'arco ionico è largo «3 2/3» diametri (OCR) e «plus large» del dorico: se sono diametri ionici (5/6 del dorico, circa 0,81 m) l'arco è largo circa 3,0 m; se dorici, 3,6 m. Non deciso.

### La facciata e il centro (misurati oggi)
- OpenStreetMap, via 86217821: undici punti dell'arco esterno, da nord a est (angoli da -83 a 0 gradi). Cerchio: centro (-49,79; 9,00), raggio **59,0 m**, scarto medio 0,12 m. Il modello sta a (-49,85; 9): 0,6 m. Il raggio del modello (60 m) viene da qui.
- Lanciani, tavola 28 (in pixel, senza georiferimento, scala nominale 3,947 px/m): nove punti della linea esterna danno un raggio di **68,8 m** (scarto 4 px, 1 m); la faccia dei pilastri sta circa 6 m più dentro: circa **66 m**. La distanza fra il centro del propileo d'Ottavia e il centro del teatro è 112,2 m per Lanciani e 110,0 m su OpenStreetMap: i centri combaciano entro 2 m.
- (Più sotto, Vaudoyer 1812 riporta i diametri di cinque autori: Nolli 404 e Posi 402 piedi, circa 131 m, stanno col Lexicon.)
- Dunque tre misure del raggio: 59 m (contorno di OpenStreetMap, quasi certamente il tetto del palazzo Orsini, che sta dietro la fronte antica), 64,9 m (Lexicon, cavea di 129,80 m), 66-69 m (disegno di Lanciani), 75 m (Platner, «about 150»). La più fondata è quella del Lexicon (P): il teatro del modello è di circa 5 m più stretto del vero.
- Georiferimento della tavola 28 (`dati/p28.json`, `img/g28a.png`): due punti, il propileo d'Ottavia e il centro del tempio di mezzo sotto San Nicola in Carcere, a scala e rotazione fisse (quelle della tavola 21): scarto 8,9 m per punto. Con rotazione libera i due punti chiedono -4,6 gradi, che non è credibile (la tavola 21 ne dà 0,57): il baricentro della chiesa non è il centro del tempio. Il georiferimento serve solo a guardare; le misure qui sopra sono prese in pixel, fra oggetti della stessa tavola.

### L'asse
- Platner: asse da nord-nord-est a sud-sud-ovest, cioè circa 22 gradi a est del nord.
- Lanciani, prima stima a occhio: la fronte della scena e la fila di colonne dietro pendono fra 12 e 22 gradi. **Misura migliore (17:13)**: i centri delle due aule absidate, che stanno simmetriche ai capi della scena, sono a (2430, 635) e (2805, 807) px; la retta che li unisce pende 24,6 gradi, e la perpendicolare dà l'asse a circa **25 gradi** a est del nord (più 0,57 di rotazione della tavola); dal centro del cerchio al punto medio delle due aule si ottengono 30 gradi. L'asse di Lanciani sta dunque fra 25 e 30 gradi (P, incertezza 3-5 gradi).
- Vaudoyer 1812, tavola 25 (sotto): la rosa dei venti disegnata sulla pianta dà l'asse della cavea a 43-45 gradi a est del nord. Non si sa se sia il nord magnetico: Vaudoyer non lo dice nelle pagine lette; non lo si usa per l'asse.
- Vaudoyer 1812, tavola 25, i pilastri neri (quelli in piedi nel 1812, «lavées en noir»): stanno sul giro esterno da circa 5 a circa 50-55 gradi dall'asse, verso est. Se quel tratto finisce a est dove finisce oggi l'arco di OpenStreetMap (90 gradi dal nord), l'asse viene a circa 35 gradi; se lo si allinea invece all'estremità nord dell'arco di OpenStreetMap (7 gradi), l'asse verrebbe quasi a nord, il che non torna con nessuna fonte. Il contorno di OpenStreetMap comprende anche il palazzo, quindi la prima lettura è più probabile (F).
- Modello: `ry: PI*.8` porta la cavea a **36 gradi** a est del nord (con questa convenzione l'angolo dal nord è 180° meno `ry`).
- **Conclusione: le fonti vanno da 25 (Lanciani, centri delle aule) a 35-45 gradi (Vaudoyer, pilastri neri e rosa); Platner dice solo «north-north-east».** Il modello sta nel mezzo. Non c'è una ragione sicura per ruotarlo: si tiene, e lo si scrive. Solo una pianta moderna con il nord (Lexicon) decide.

### Il portico d'Ottavia rispetto al teatro (riserva 463)
- OpenStreetMap: il propileo (via 123530471) va, nelle coordinate del portico del modello, da lz 5,37 a 6,67; essendo un «double pronaos, projecting inward and outward» (Platner), il muro di fronte sta nel mezzo, a **lz 6,0**. Il modello mette il fronte a lz 6,6 (portico profondo 13,2 attorno a z locale 0): 6 m più a sud.
- La via del Portico d'Ottavia di oggi (vie 27312745 e 125374931) corre lungo la fronte, a lz 6,47-6,60 per 140 m, poi gira a sud lungo il fianco ovest del propileo. Col fronte a 6,6 la via sta dentro il recinto; col fronte a 6,0 sta 5 m fuori, davanti alle colonne, come oggi. È questa la causa della riserva 463.
- L'angolo sud-est del portico per Lanciani (tavola 28, doppia fila di colonne che piega verso nord) sta a circa 54 m dal propileo lungo la fronte; portato sulla scena: circa (-50,8; 1,5), incertezza 4 m. Nel modello quell'angolo è a (-50,78; 3,04), 1,5 m più a sud, e dista dal centro del teatro 60,4 m, cioè 0,4 m fuori dalla facciata del modello. Con l'angolo di Lanciani e la facciata a 65 m, fra portico e teatro restano **circa 9-12 m** di suolo libero (P).
- Lanciani disegna la fronte del portico a circa 24 gradi; il modello e OpenStreetMap a 28 (il propileo è a 26,6). Differenza piccola; si tiene il modello.
- La metà larghezza misurata su Lanciani (circa 54 m dal propileo all'angolo) è meno della metà dei 118 m di Platner (59 m): o il propileo non è al centro, o il disegno è corto. Non risolto: il lato ovest del portico sta sulla tavola 21, non riguardata per questo.

### Per chi costruisce
| Voce | Modello oggi | Fonte letta o guardata | Certezza |
|---|---|---|---|
| Centro | (-49,85; 9) | (-49,79; 9,00) dall'arco di OpenStreetMap; Lanciani entro 2 m | L |
| Raggio della facciata | 6 (60 m) | 64,9 m (Lexicon); 65,7 m (Vaudoyer 1812, misurato: 404 piedi e 6 pollici di diametro, senza la sporgenza delle colonne); 66 m alla faccia dei pilastri in Lanciani; il 59 di OpenStreetMap è quasi certamente il tetto del palazzo | L: portarlo a 6,5-6,57 |
| Asse della cavea | 36° a est del nord (`ry PI*.8`) | 25-30° (Lanciani, centri delle aule); «north-north-east» (Platner); circa 35° dai pilastri in piedi nel 1812 e 43-45° dalla rosa (Vaudoyer) | si tiene: le fonti non concordano e il modello sta nel mezzo (P) |
| Arcate | 41 | 41 (Lexicon); circa 41 pilastri in Lanciani | L |
| Ordini | due e attico pieno | due ordini e attico con paraste (Lexicon); «three series of open arcades» (Platner) | L per due; il terzo come attico secondo il Lexicon, P |
| Scena | 85 x 20, con sei colonne | 80-90 x 20 (Platner); in Lanciani una fila lunga di colonne dietro la scena (più di sei) e una seconda fila più fuori verso il fiume | L per le misure; il numero delle colonne è P |
| Aule absidate | 25 x 15 ai capi | sì (Platner, Lanciani) | L |
| Esedra dietro la scena con due tempietti | sì | Lexicon; Lanciani non la disegna | P |
| Semicolonne del piano terreno | semicolonne uguali sui due ordini | doriche con capitello tuscanico, senza base; fregio dorico sopra; ioniche al secondo ordine; fascia marcapiano con risalti sulle semicolonne | L |
| Dietro i fornici | ambulacro | fornici a gruppi di sei (rampa, due scale, tre passanti); archi interni di tufo, poi reticolato, imposte e chiavi di travertino | L |
| Altezza dei due ordini | 9,5 e 10 m (`ordini [.05,1] [1,2]`) | 9,98 e 10,33 m (Vaudoyer 1812, misurati) | L: quasi giusti |
| Arco del piano terreno | largo 2,67 m (0,58 del passo) | circa 2,84 x 6,0 m (Vaudoyer: colonna di 3 piedi, arco largo 2 11/12 diametri, alto il doppio più 5/13); semicolonna dorica di 0,97 m senza base, alta 7,6 m; fregio a triglifi; soffitti a cassettoni con rosette | L per le misure scritte, P per i conti |
| In piedi oggi (e quindi nell'852) | — | nel 1812 15 pilastri della galleria dorica su 42 e 30 della seconda fila; l'ionico con la trabeazione; niente del terzo ordine (Vaudoyer); oggi «un terzo della facciata» | L |
| Portico d'Ottavia, fronte | lz 6,6 | lz 6,0 (muro in mezzo al propileo, OpenStreetMap) | L: arretrare di 6 m |
| Portico d'Ottavia, angolo sud-est | 0,4 m dalla facciata del teatro | 9-12 m di suolo fra i due (Lanciani; facciata a 65 m) | P |

### Da terra
- Da via del Portico d'Ottavia (che c'era: la via corre lungo la fronte del portico) il visitatore vede, a est, il fianco curvo del teatro a due ordini di archi più l'attico, e in mezzo i templi di Apollo e di Bellona, le fronti verso nord.
- Il lato del fiume: la scena e il portico dietro di essa, con l'aula absidata verso i templi del Foro Olitorio (Lanciani). Fra l'aula absidata ovest e la riva Lanciani lascia circa 15-20 m, fra il portico dietro la scena e la riva qualche decina di metri, senza edifici antichi disegnati («Scavi VII 1888» sulla riva; ritaglio `z28-scena.jpg`; P, misura a occhio sulla tavola).
- Nell'VIII secolo un percorso dell'Itinerario di Einsiedeln passa accanto al «theatrum» lungo un portico (lettura di Lanciani: Marcello), fino all'«elephantum».

### Come è andato in rovina
| Anno | Fatto | Fonte | Nel modello |
|---|---|---|---|
| 370 | blocchi di travertino del teatro nel ponte Cestio rifatto | Platner | non c'è |
| 421 | statue poste dal prefetto Petronio Massimo | Platner | in uso |
| VIII secolo | una base iscritta vista al suo posto; il teatro sul percorso dell'Itinerario | Platner; Lanciani 1891 | abbandonato dal 537 |
| 998 | «templum Marcelli» | Platner | fuori periodo |
- Nessuna fonte letta dice quando cessano gli spettacoli: il «537» del modello resta schema e la pagina deve dirlo. Il travertino del 370 dice che già allora si toglieva pietra da qualche parte del teatro: un segno di spoglio prima del 400 sarebbe fondato (P), ma non si sa dove.

### Buchi
- La misura del 59 m di OpenStreetMap contro il 64,9 del Lexicon: la conferma sta in una pianta moderna con scala (Ciancio Rossetto, Lexicon V; un rilievo moderno del teatro, titolo da cercare: «Fidenzoni» è un nome dato a memoria, non verificato): **solo l'utente** può aprirla.
- L'esedra e i tempietti dietro la scena: Lanciani non li ha; servirebbe la pianta del Lexicon.
- Le altre fasi del portico d'Ottavia (lato ovest e lato nord): tavola 21, non riguardata per questo; Forma Urbis marmorea (progetto di Stanford): non aperta.

## 5. Stadio di Domiziano (`domiziano`)

### Fonti scritte lette
- Platner e Ashby, *Stadium Domitiani* (nel registro, 4 dicembre): arena «about 250 metres»; «30088 loca»; a Sant'Agnese «remains of brick and concrete walls, travertine pilasters and the seats of the cavea»; la chiesa «built in the ninth century in the middle of the cavea on the west side».
- it.wikipedia, «Stadio di Domiziano» (API, letto oggi, `dl/wiki/stadio.json`): «lungo 276 metri e largo 106»; «l'arena aveva le dimensioni di 193 × 54 metri»; circa 30.000 spettatori; il piano antico «più basso di circa 5 metri»; l'arena «non fu mai occupato stabilmente, ed è oggi Piazza Navona»; le murature restarono note come grotte, e la chiesa si chiamava «S. Agnese de cryptis Agonis»; nel 1936 tornò alla luce «un ampio spicchio della curva nord».
- Lanciani 1891 (archive.org, letto oggi): l'Itinerario di Einsiedeln, che per lui descrive «le strade del secolo ottavo», scrive a destra «Circus flamineus. ibi s(an)c(t)a Agnes», e Lanciani lo intende come lo stadio, con Sant'Apollinare sulla sinistra della stessa via.

### Immagini guardate
- «Stadio di Domiziano-1.jpg» (Commons, Hugo DK, CC BY-SA 4.0, 2014): l'area scavata sotto piazza di Tor Sanguigna. Pilastri di grossi blocchi di travertino, fra di essi muri e archi di mattoni, una scala di travertino; il travertino è rotto e corroso agli spigoli. Sono le strutture interne della curva, non la facciata.
- Lanciani, tavola 15 (piccola) e tavola 21 (in alto a sinistra, ritaglio `img/t21-stadio.jpg`, georiferita, scarto 3 m): Lanciani disegna lo stadio prima degli scavi del 1936. Sulla tavola 21 i due muri lunghi proseguono a sud oltre la fine di piazza Navona, fino a z circa -52 (vicino all'Odeon), con l'estremità sud lasciata aperta; distanza fra i due muri esterni circa 125-133 m. È una ricostruzione, più larga dei 106 m di oggi: non la si segue per la larghezza.
- Lanciani, tavola 15 a piena risoluzione (ritaglio `img/t15-curva.jpg`, misure in pixel a 3,947 px/m, 17:17): arena larga 215 px = **54,5 m** (torna con la piazza, 54 m); muri esterni a 480 px = **122 m**; cavea profonda circa 33,5 m sui lati e 34 m sulla curva nord. Sul lato ovest Lanciani scrive «CRIPTAE AGONIS» e lungo il fianco la «Via di S. Agnese» (cfr. Armellini: la fronte antica di Sant'Agnese dava su quella via). Lanciani disegna prima degli scavi del 1936; it.wikipedia dà 106 m (cavea di 26 m). Si segue it.wikipedia per la larghezza, e lo si scrive.

### Piazza Navona misurata (OpenStreetMap, via 4247138)
- Lunga **258 m** (dalla curva nord a z -84,45 al lato sud a z -58,4), larga 53-54 m nel mezzo, area 13.185 m²; asse **4-5 gradi a ovest del nord** (punti di mezzo: x -100,45 a z -60; x -101,7 a z -80).
- La larghezza torna con l'arena di 54 m (it.wikipedia) e con quella del modello (55 m). La lunghezza no: 258 m di piazza contro un'arena di 193 m (it.wikipedia), «about 250» (Platner), 224 m nel modello. Se l'arena è la piazza, come dice anche it.wikipedia, la misura di 193 non regge; Platner sì.
- Il modello: centro (-101; -74), asse esattamente nord-sud, lungo 275 m. L'arena del modello va da z -85,2 a -62,8. Contro la piazza: a nord 7 m oltre la curva; **a sud si ferma 44 m prima del lato sud della piazza**, e il muro esterno del modello (z -60,25) passa dentro l'arena vera.
- Sant'Agnese in Agone (OpenStreetMap, via 52333460): baricentro (-105,5; -69,1), sul lato ovest della piazza, cioè nella cavea ovest, come dice Platner.

### Per chi costruisce
| Voce | Modello oggi | Fonte | Certezza |
|---|---|---|---|
| Asse | nord-sud (`ry PI/2`) | 4-5 gradi a ovest del nord (piazza) | L: ruotare di circa 0,08 rad; ai capi lo scarto è di 9-11 m |
| Arena | 224 x 55 m, da z -85,2 a -62,8 | 258 x 54 m, da z -84,45 a -58,4 (piazza); Platner «about 250» | P: arena lunga quanto la piazza |
| Esterno | 275 x 106 m, centro z -74 | 276 x 106 (it.wikipedia); ma con l'arena della piazza e 26 m di cavea per lato l'esterno va da z circa -87 a -56 (310 m) | P: le due fonti non tornano; si sceglie la piazza, e lo si scrive |
| Centro | (-101; -74) | centro dell'arena (-101,0; -71,4) | P |
| Facciata | due ordini di arcate di travertino | resti di mattoni e calcestruzzo con pilastri di travertino (Platner; fotografia: pilastri di blocchi di travertino e archi di mattoni all'interno) | P: pilastri di travertino e muri di mattoni; il numero degli ordini resta schema |
| Piano antico | — | 5 m sotto il piano di oggi (it.wikipedia) | L |
| Sant'Agnese | non c'è | nella cavea ovest; «ibi sancta Agnes» nell'Itinerario (secolo VIII per Lanciani), «ninth century» per Platner | P: una chiesa piccola sul posto di oggi, forma ignota, dal tempo dell'Itinerario |
| Odeon a sud | il muro sud del modello a z -60,25; l'Odeon ha la cavea a sud e la scena a nord, sulla linea z -52,4 (più la profondità della scena, circa 1 unità) | Lanciani fa correre i muri dello stadio fino a z -52; con l'esterno dello stadio a z -56 fra la scena dell'Odeon e lo stadio restano circa 25 m; con quello di Lanciani niente | P: da guardare insieme quando si sposta lo stadio |

### Da terra
- Dalla via che corre a nord dello stadio (l'Itinerario: lo stadio a destra, Sant'Apollinare a sinistra) il visitatore dell'VIII secolo vede la curva nord e il luogo di Sant'Agnese.
- Nelle arcate, per it.wikipedia, le murature restavano note «considerate grotte» («de cryptis Agonis»): l'arena libera, i muri in piedi in parte, le arcate abitate o usate. Il 958 della riserva 71 (case nelle arcate): l'atto non è stato trovato oggi (vedi le code).

### Come è andato in rovina
| Anno | Fatto | Fonte | Nel modello |
|---|---|---|---|
| sotto Alessandro Severo | restauro | Platner | in uso |
| 357 | ammirato da Costanzo II | Platner (Ammiano) | in uso |
| VIII secolo | «circus flamineus, ibi sancta Agnes» | Itinerario di Einsiedeln (Lanciani 1891) | chiuso dal 450, senza Sant'Agnese |
| IX secolo | la chiesa di Sant'Agnese nella cavea ovest | Platner | non c'è |
- Il «450» del modello non ha una fonte: è schema, e la scheda lo dice già («Nel modello lo stadio cade in disuso verso il 450»).

### Buchi
- La pianta degli scavi del 1936 (Colini, *Stadium Domitiani*, 1943): **solo l'utente** può aprirla; darebbe la curva nord, la profondità della cavea e la facciata vera. Cercato su archive.org («Colini stadio», «Stadio di Domiziano», «stadium domitiani»): nessun risultato.
- L'atto del 958 (riserva 71): non cercato oggi per il tempo; Platner non lo cita nelle frasi lette.
- L'anno vero di Sant'Agnese: Armellini (LacusCurtius, rione Parione, letto alle 17:05) non dà un anno antico: «Quest'antichissima chiesa sorge sui ruderi dello stadio»; Callisto II la ampliò e la dedicò nel 1123; nel catalogo di Torino è «s. Agnetis de Agone»; nel 1186 è detta «de cryptis agonis», e Armellini ne ricava che i ruderi dello stadio erano allora in gran parte scoperti e visibili. Utile per chi costruisce: «La fronte dell'antica chiesa era dal lato opposto dell'attuale, sulla via che anticamente si disse di s. Agnese», con una «porticella» anche sulla piazza: la chiesa antica guardava a ovest, fuori dallo stadio (L per la fronte, per il medioevo pieno). Il Liber Pontificalis non è stato aperto. Le date restano: VIII secolo per Lanciani (Itinerario), IX per Platner, nessuna per Armellini.
- Riserva 71: l'atto del dicembre 958 è già letto nel registro (`vita-roma-fonti.md`, Vendittelli, *Il Campus Agonis*, pp. 460-461): una «cripta coperta a volta cementizia» nei fornici della cavea, con «quattro archi», affacciata «sulla pubblica via», e accanto «cripta et domus». È di un secolo dopo la fine della pagina: per l'800 vale come segno (P), non come prova.

## 6. Circo Flaminio (riserva 555)

### Fonti scritte lette
- Gatti 1979 (Persée, testo): l'area attribuita prima al circo, «tra piazza Paganica, piazza Mattei e le vie dei Funari, dei Polacchi e delle Botteghe Oscure», è invece del teatro di Balbo e della Crypta; il circo stava «presso il portico di Ottavia», e Gatti dice che lo provano «ben altre e ben più consistenti» testimonianze oltre al frammento 30 della pianta marmorea con la scritta «CIR[CVS] FLAMIN[IVS]», accostato al frammento 31 (portico di Ottavia). Anche dove lo si voleva prima, fra piazza Paganica e via dell'Ara Coeli, sarebbe stato lungo «appena 170 metri». La dimostrazione intera sta in *Capitolium* 1960 e *Palatino* 1961, non letti.
- Già nel modello: la piazza «Circo Flaminio» fra il teatro di Marcello e il portico d'Ottavia, contorno schema; i templi di Apollo e di Bellona con la fronte verso di essa.

### Per chi costruisce
| Voce | Modello oggi | Fonte | Certezza |
|---|---|---|---|
| Posto | piazza fra Marcello e il portico d'Ottavia | «presso il portico di Ottavia» (Gatti); non a Botteghe Oscure | L per il posto in grande; forma e confini non letti |
| Forma | piazza senza gradinate | Gatti 1979 non la descrive nelle pagine lette | schema |

### Buchi
- La figura 1 di Gatti 1979 («Schema topografico della parte meridionale della IX Regione augustea», 1960) sta su Persée: le figure sono **da aprire nel pannello**. Darebbe il contorno del circo e del portico insieme.
- Platner (riserva 555) è superato da Gatti per il posto: la riserva può passare da «ferma (fonte)» a «aperta, posto confermato».
- Polemio Silvio (449) conta ancora «Circi duo: maximus et Flaminius» (sezione 3): nel V secolo il circo è un luogo con un nome; che cosa ci fosse dentro non lo dice.

## 7. Le vie fra gli edifici (riserve 579 e 631)

Solo vie che una fonte letta nomina o che un resto mostra; nessuna tracciata a mano.
| Via | Fonte | Dove sulla scena | Certezza |
|---|---|---|---|
| Il rettilineo dal ponte Elio verso la colonna di Marco: «il lunghissimo (metri 1300) rettifilo antico» delle vie del Curato, dei Coronari, di Sant'Agostino, delle Coppelle, dell'Acquasanta e della Colonna; lo stadio a destra, Sant'Apollinare a sinistra | Lanciani 1891 sull'Itinerario di Einsiedeln (percorso dalla porta di San Pietro alla porta Salaria) | passa a nord della curva dello stadio; il tracciato si prende dalle vie di oggi coi nomi detti (OpenStreetMap) | L (lettura di Lanciani) |
| Una via lungo il muro sud del tempio di Venere Vincitrice, col pavimento di porta santa e cipollino davanti all'arcata di peperino, a 7,14 m sotto il piano di oggi | Packer, sito del Pompey Project (sezione 1) | lato sud della cavea di Pompeo, verso via dei Giubbonari | L per l'esistenza; il tracciato è P |
| La via lungo via delle Botteghe Oscure, accanto ai ruderi della Porticus Minucia Frumentaria, raccordo fra Laterano e San Pietro nel VII-VIII secolo | Rovelli (sezione 2) | lato nord della Crypta | L |
| Fra Pompeo e largo Argentina | Lanciani tav. 21 riportata (sezione 1); OpenStreetMap | il portico di Pompeo arriva coi resti della Curia dietro i templi B e C: fra i due non c'è una via, la Curia è il punto di contatto | P |
| Fra lo stadio e l'Odeon | Lanciani tav. 21 (sezione 5) | i muri dello stadio di Lanciani scendono fino quasi all'Odeon; nessuna via disegnata | P, debole |
| Il passo delle arcate di Marcello | Lexicon: 41 arcate; raggio 64,9 m | su mezzo cerchio, un'arcata ogni 5,0 m circa (il modello: 4,6 m) | P |
| Via del Portico d'Ottavia, davanti alla fronte del portico | OpenStreetMap; la fronte vera a lz 6,0 (sezione 4) | lungo la fronte, poi a sud lungo il propileo | P (via di oggi sul filo del portico antico) |
| La «pubblica via» su cui si affaccia la cripta nelle arcate dello stadio (958) | Vendittelli, atto del 958 | attorno allo stadio, lato non detto | L, ma dopo il periodo |
| Un portico «sulla destra» fra il «theatrum» e l'«elephantum» | Itinerario di Einsiedeln (Lanciani: il teatro è Marcello) | lungo il teatro di Marcello verso il Foro Olitorio | L per il testo; il posto è la lettura di Lanciani |
- Per la riserva 631 (scale del tempio di Venere Vincitrice e del portico d'Ottavia lontane da ogni via): la scala di Venere scende sulla cavea, e alla cavea si arrivava dalle arcate della facciata (Platner, Lanciani: anelli di corridoi), non da una via; la via di Packer corre al piede del muro sud del tempio. Per il portico d'Ottavia la via c'è: corre lungo la fronte (sezione 4) e il propileo è il suo ingresso.

## 8. La rovina dal 235 all'852, in una tabella

| Edificio | Ultimo segno d'uso letto | Primo segno di rovina letto | Nell'800 | Stato nel modello | Da cambiare |
|---|---|---|---|---|---|
| Pompeo | Cassiodoro, *Variae* IV 51 (507-511): restauro chiesto a Simmaco, la mole «magna se mole solventem» | Packer: solo dopo la fine del regno ostrogoto l'abbandono a un lento decadimento; un terremoto senza anno | Itinerario: «Theatrum Pompei» con un cipresso, punto di riferimento; Triff: integro per secoli | uso, abbandonato 546, spogliato 663 | 546 e 663 sono schema: dirlo in pagina |
| Balbo e Crypta | prima metà del V secolo, fine delle funzioni (Rovelli) | vetreria; sepolture fine V-VI; discarica di fine VII; Lanciani lo dice «già crollato in rovina» nell'VIII | rovina con case, botteghe, Santa Maria Domine Rose | chiuso 430, cava 750 | il 430 è vicino al dato di Rovelli: tenerlo; il «cava» del 750 è schema |
| Odeon | Ammiano XVI 10, 14 (357) | nessuno | nessuna notizia | abbandonato 537 | 537 schema |
| Marcello | 421, statue di Petronio Massimo (Platner) | 370, blocchi nel ponte Cestio | in piedi «nel suo pieno splendore» per Lanciani (lettura dell'Itinerario); base vista al suo posto | abbandonato 537 | segno di spoglio dal 370 (P) |
| Stadio | 357, Costanzo II | nessuno prima dell'VIII secolo | «ibi sancta Agnes»; arcate come «cryptae» | chiuso 450 | Sant'Agnese dall'VIII secolo (P) |

## 9. Da terra, in breve
- Dalla via dei Coronari (il rettilineo dell'Itinerario): la curva nord dello stadio, alta, coi pilastri di travertino e i muri di mattoni; nelle arcate, più tardi, cripte e case.
- Da via del Portico d'Ottavia: davanti il propileo e il portico; a est i templi di Apollo e di Bellona, dietro il fianco del teatro di Marcello a due ordini e attico.
- Da via dei Giubbonari e piazza del Biscione: la cavea di Pompeo con il tempio di Venere che sporge in alto (Lanciani, Baltard); al piede del tempio una via lastricata (Packer).
- Da via delle Botteghe Oscure: il muro nord della Crypta, cieco, di tufo con angoli di travertino (Gatti).
- Questo paragrafo non è stato provato con una veduta della scena: nessuna cattura è permessa a questo subagente.

## (a) Da aprire nel pannello del browser
- Persée, Gatti 1979, le figure (soprattutto la fig. 1, schema del 1960, e la fig. 36, l'esedra): `https://www.persee.fr/doc/mefr_0223-5102_1979_num_91_1_1189` (il PDF è dietro la verifica «altcha»; il testo è stato letto pagina per pagina dal lettore, le immagini no).
- Romula (Universidad Pablo de Olavide), il PDF di Monterroso sul teatro di Pompeo: il server rispondeva «400 Server host not allowed» e poi 404; indirizzo nel fascicolo, sezione 1.
- Museo Nazionale Romano, pagina della Crypta Balbi (`museonazionaleromano.beniculturali.it`): il nome non si risolveva né con curl né con WebFetch.
- Pompey Project, i documenti doc11 e doc12: lo scaricamento non riusciva (sezione 1).
- Commons: non serve il pannello.

## (b) Che cosa può dare solo l'utente
- *Lexicon Topographicum Urbis Romae*: le voci *Theatrum Marcelli* (Ciancio Rossetto, V), *Odeum* (Virgili, III), *Stadium Domitiani* (IV), *Theatrum Pompei* e *Porticus Pompei* (V), *Crypta Balbi* (I), *Circus Flaminius* (I): piante con scala e misure.
- Colini, *Stadium Domitiani* (1943): la pianta degli scavi del 1936.
- Monterroso Checa, *Theatrum Pompei* (2010): il diametro di 165,59 m e la pianta.
- Packer, il libro sul teatro di Pompeo (oltre al riassunto del 2014 già letto): facciata a quattro piani e scena.
- Gatti, *Capitolium* 1960 e *Palatino* 1961: la dimostrazione del circo Flaminio.
- Un rilievo moderno del teatro di Marcello che confermi i 131 m di Vaudoyer contro i 118 del contorno di OpenStreetMap (con Vaudoyer, Nolli, Posi e il Lexicon d'accordo il dubbio è piccolo).

## (c) Le dieci cose più utili che il modello sbaglia o non ha
1. **Marcello, diametro e facciata**: 131 m misurati da Vaudoyer nel 1812 (404 piedi e 6 pollici; Lexicon 129,80) contro i 120 del modello; archi del piano terreno di circa 2,84 x 6,0 m fra semicolonne doriche di 0,97 m senza base, fregio a triglifi, soffitti a cassettoni (Vaudoyer, tavole 25 e 29; L e P). L'asse invece resta com'è: le fonti vanno da 25 a 45 gradi.
2. **Portico d'Ottavia, fronte**: il muro va a lz 6,0, non 6,6 (il propileo a doppio pronao ci sta a cavallo): la via di oggi torna fuori dal recinto e l'angolo sud-est si stacca dal teatro (riserva 463; L).
3. **Stadio, lunghezza e asse**: l'arena è piazza Navona, 258 x 54 m, asse 4-5 gradi a ovest del nord; il modello ha l'arena di 224 m che si ferma 44 m prima del lato sud della piazza (sezione 5; L per la piazza, P per l'esterno).
4. **Pompeo, Hecatostylum**: la galleria a colonne lungo il lato nord del portico manca (sezione 1; P).
5. **Pompeo, facciata**: Packer 2014 la dice a quattro piani come Marcello e il Colosseo; il modello ne ha tre (L del riassunto; il libro non letto).
6. **Pompeo, tempio di Venere**: 33-35 x 24 m con l'abside, sporgente fuori dalla facciata e più alto (Lanciani, Baltard); nel modello sta dentro il giro (P).
7. **Pompeo, scena**: a tre piani di colonne di marmi colorati importati, domizianea (Packer 2014, riassunto); nel modello le colonne non hanno i colori (L del riassunto).
8. **Balbo, esedra e muro nord**: esedra di 13,7 m di raggio con sei colonne; il muro su via delle Botteghe Oscure cieco, di tufo con angoli di travertino e nicchie verso dentro (Gatti; L/P).
9. **Stadio, Sant'Agnese**: chiesa piccola nella cavea ovest, la fronte verso ovest sulla via di Sant'Agnese (Armellini), presente nell'VIII secolo per l'Itinerario (P per l'anno).
10. **Pompeo, Curia**: 2-4 m più a est, dove OpenStreetMap ha il resto dietro i templi B e C (P).

## (d) Voti parziali che possono salire (col metro di `voti-monumenti.md`)
Voti di partenza dalla consegna (fonti / vicino / lontano / rovina, voto): Pompeo 7/4/6/4, 4; Balbo 7/4/6/5, 5; Marcello 9/5/7/6, 6; stadio 9/5/7/6, 6; Odeon 4/6/6/5, 5. «Vicino» e «rovina» salgono solo se chi costruisce fa ciò che qui è scritto: la ricerca ne dà il materiale, non il voto.
| Edificio | Parziale | Da | Fino a | Con che cosa | Che cosa manca per l'8 |
|---|---|---|---|---|---|
| Pompeo | fonti | 7 | 8 | Lanciani riportata (3 m), Packer (facciata, tempio, giardino), Cassiodoro letto, Hecatostylum, Curia | confermare i quattro piani (libro di Packer o Monterroso) |
| Pompeo | vicino | 4 | 6-7 | facciata con pilastri di blocchi e semicolonne (Baltard), travertino con il peperino, tempio sporgente su arcata di peperino, via lastricata al piede | la larghezza vera dei fornici |
| Pompeo | rovina | 4 | 6 | Packer: integro fino agli Ostrogoti, poi lento decadimento; nell'800 punto di riferimento col cipresso | un fatto datato fra 600 e 850 |
| Balbo | fonti | 7 | 8 | Gatti 1979 letto per intero, Rovelli per le fasi tarde | la pianta del museo con scala |
| Balbo | vicino | 4 | 6 | muro nord cieco di tufo con angoli di travertino, esedra a blocchi con sei colonne | la facciata della cavea (nessuna fonte) |
| Balbo | rovina | 5 | 7 | vetreria, sepolture, discarica, via; «già crollato» per Lanciani; Santa Maria Domine Rose all'angolo | le piante delle case del IX secolo |
| Marcello | fonti | 9 | 9 | diametro misurato e ordini (Vaudoyer 1812), tavola 28 | il rilievo moderno con il nord, per l'asse |
| Marcello | lontano | 7 | 8 | raggio di 65,7 m, portico d'Ottavia staccato; l'asse resta | — |
| Marcello | vicino | 5 | 7 | lato della scena da Lanciani: lunga fila di colonne, aule absidate; facciata da Vaudoyer 1812: altezze misurate, archi di circa 2,85 x 6,1 m, dorico senza base con fregio, imposte sporgenti, perni nelle chiavi ioniche | trovate e guardate le tavole di Vaudoyer (25, 27, 29, 30 nei *Grands prix d'architecture*, archive.org): manca solo misurare la tavola ionica e riportare la pianta sulla scena |
| Stadio | lontano | 7 | 8 | arena lunga quanto la piazza, asse giusto | — |
| Stadio | vicino | 5 | 6 | pilastri di travertino e muri di mattoni (Platner, fotografia) | la facciata vera (Colini) |
| Stadio | rovina | 6 | 7 | Sant'Agnese nell'VIII secolo, le «cryptae», l'arena libera | case nelle arcate prima dell'852 (fonte che non c'è) |
| Odeon | fonti | 4 | 5 | curva misurata, ritrovamenti di Lanciani, colonna guardata, Ammiano | la forma: nessuna fonte; onestamente non oltre 5-6 |

## (e) Le riserve aperte, una per una
- **54** (colonne del portico di Pompeo che da lontano sembrano muri): non è di fonti; Packer dà platani e una fontana nel giardino, Lanciani un colonnato interno a rettangolo: alberi radi a chioma larga lasciano vedere le colonne. Resta aperta.
- **71** (case nelle arcate dello stadio): l'atto del 958 è già letto nel registro (Vendittelli): cripte a volta nei fornici, «quattro archi», sulla «pubblica via»; per l'800 è solo un segno. Può passare a «fonte letta».
- **72** (case della Crypta Balbi): Santangeli Valenzani 1999 era già nel registro; oggi in più Rovelli (vetreria, sepolture, discarica del VII secolo, via lungo via delle Botteghe Oscure). Restano da leggere le piante delle case.
- **277** (Santa Maria Domine Rose): Gatti la dà per Santa Caterina dei Funari, «in Castro Aureo»: il posto è l'angolo sud-ovest della Crypta, non il centro. L'anno 850 resta senza fonte letta.
- **463** (portico d'Ottavia e Marcello): risolta come misura (sezione 4): fronte del portico a lz 6,0; fra portico e teatro 9-12 m. Da costruire.
- **553** (Sant'Agnese, facciata dello stadio): Armellini letto (nessun anno antico; fronte antica a ovest); l'Itinerario la nomina; facciata: pilastri di travertino e mattoni, guardati in fotografia. Può passare a «fonte letta».
- **555** (circo Flaminio): Gatti lo mette presso il portico d'Ottavia, non a Botteghe Oscure. Forma: non letta (fig. 1 nel pannello).
- **579** (Campo Marzio senza vie): due vie con fonte: il rettilineo dei Coronari a nord dello stadio (Lanciani sull'Itinerario) e la via al piede del tempio di Venere (Packer). Le altre restano senza fonte.
- **630** (scale sepolte, fra cui due di Marcello): è di costruzione, non di fonti. Nulla di nuovo.
- **631** (scale isolate): vedi sezione 7.
- **633** (scala di Venere Vincitrice sulla cavea): Lanciani e Baltard mettono il tempio sporgente fuori dalla facciata e più alto; che la scala scenda sulle file della cavea è la ricostruzione corrente, ma oggi non è stata riletta una fonte che lo dica. Il falso positivo del collaudo resta da insegnare.

