# Porta Maggiore (Prenestina e Labicana): la pianta

Ricerca del 30 dicembre 2026. Solo ricerca, nessun codice toccato.

## 0. In breve
- La pianta c'è: Richmond 1930, **fig. 40, p. 207**, con scala in metri e in piedi. L'ho guardata ingrandita.
- Due pezzi superstiti in OpenStreetMap ci cadono sopra entro 1-2 m (tomba e torre sud). La pianta regge.
- **Nel modello tutta la porta, arco compreso, è circa 24 m troppo a nord.**
- **Fra cortina e arco di Claudio non c'è cortile.** Il cortile sta dietro l'acquedotto, verso la città.
- Il muro rozzo sopra la cortina e la torretta centrale delle vedute sono **medievali o moderni**: nel 402-850 non vanno.
- L'iscrizione di Onorio sta **sotto** le cinque finestre, non sopra (Richmond fig. 39, guardata).

## 1. Fonti lette
- Richmond, *The City Wall of Imperial Rome*, 1930, pp. 205-216: testo intero da archive.org (`citywallofimperi0000unse_t5t0`, strato di testo, non salvato). Guardate nel pannello le pagine 206 (fig. 39) e 207 (fig. 40). Tavole XX (Rossini) e XXI (Sarti, retro) non guardate qui.
- OpenStreetMap: `src/roma/grezzi/osm-q25.json` e API pubblica (way 585473524 tomba, 585473523 «ruins», 998191655 arco, mura vicine).
- Vedute guardate: Gell 1820, Rossini 1829, Vasi 1747 (Ricerca 33), più lo schema della Ricerca 33.
- `SCHEDA.md`, `FONTI.md` e `INDICE.txt` della Ricerca 33. Delle 14 figure ne ho riguardate 4 (01, 08, 10, 14).
- Platner e Ashby: solo come riportati in `src/testi/topografia-fonti.md`.

## 2. I conti della consegna, rifatti
Conversione del progetto: x = (lon - 12,4853) x 8287; z = -(lat - 41,8925) x 11113,2.

| Cosa | Scena (x; z) | Coordinate locali della porta (x; z) |
|---|---|---|
| Centro dell'impronta dell'arco (way 998191655) | 247,86; 11,91 | 0; 0 |
| Capo nord / capo sud dell'arco | 248,41; 10,42 / 247,04; 13,31 | -1,61 / +1,60; 0 |
| Tomba, punto di `js/monumenti.js` | 248,73; 11,94 | -0,36; -0,94 |
| Impronta OSM della tomba | | x -0,83 / +0,15; z -1,34 / -0,26 |
| Porta nel modello | 248,80; 9,74 | **-2,38**; -0,06 |

- Confermato: la tomba è circa 8 m fuori e 3,5-4 m verso nord, fra i due passaggi.
- L'arco OSM è lungo 32 m: conferma «24 m di altezza e 32 di larghezza» (l'altra voce di Platner inverte i numeri).
- Assi: x lungo la cinta verso sud, vettore di scena (-0,428; +0,904). Verso fuori: (+0,904; +0,428), cioè z locale negativo.

## 3. La pianta di Richmond, misurata
Scala: circa 26,4 pixel per metro sull'immagine guardata. Metri e piedi differiscono del 2%. Errore di lettura: circa 0,5 m. L'errore della pianta stessa è maggiore (tutto tratteggiato, cioè ricostruito).

Da nord a sud:

| Pezzo | Larghezza | Quanto sporge dal filo esterno del muro di Claudio (z = -0,17) |
|---|---|---|
| Torre nord, quadrata | circa 8,5-9 m | 7,5 m all'angolo nord, 9 m all'angolo sud (un poco di sbieco) |
| Cortina Prenestina | circa 7 m | **di sbieco**: 4,5 m a nord, 6 m a sud (circa 10 gradi) |
| Torre centrale sulla tomba | circa 8 m | circa 10 m |
| Cortina Labicana | circa 7,5 m in vista | 4 m, parallela all'arco |
| Torre sud, quadrata | circa 9 m | circa 9 m |

- La cortina corre **ai fianchi** della tomba: la tomba sta dentro la torre, e la torre sporge 4-6 m davanti alle cortine.
- Dietro la torre centrale lo spazio fra le due cortine era **tutto pieno** (p. 213; pianta di Nolli citata da Richmond).
- Le cortine seguono le due strade: per questo la pianta è irregolare (pp. 206-207).
- Le torri dei capi sono asimmetriche: la sud copre molto più arco (dentro fino a x = +0,91) della nord (fino a -1,39).

### Controllo con OpenStreetMap
| Pezzo | Richmond (x; z) | OSM (x; z) |
|---|---|---|
| Tomba | -0,81 / -0,10; -1,18 / -0,57 | -0,83 / +0,15; -1,34 / -0,26 |
| Torre sud | +0,91 / +1,81; fronte -1,05 | way 585473523: +0,81 / +1,86; fronte -1,04 |

La way 585473523 è segnata «ruins», «grass». Ha cinque vertici, con la fronte smussata: (0,81; -0,19), (0,98; -0,94), (1,47; -1,04), (1,86; -0,49), (1,44; -0,17). Che cosa sia di preciso **non è verificato** (resto della torre o aiuola che lo segna).

## 4. Le torri
**Centrale** (pp. 207-208)
- Di Aureliano: semicircolare, costruita attorno alla tomba, di cui fu demolita la fronte. Data sostenuta bene da Richmond.
- Con Onorio: rivestita di blocchi in forma rettangolare (lo mostra il catasto di Alessandro VII, secondo Richmond). Che il rivestimento sia di Onorio è deduzione di Richmond.
- **Altezza: non attestata**, né prima né dopo. Misure della cassa quadrata: non date (schema: inscrive il semicerchio).
- La torretta bassa e merlata di Gell, Rossini e Vasi è medievale (p. 207, p. 212). Non va presa come forma antica.

**Torri dei capi** (pp. 206, 208-211, 215-216)
- Quadrate, alte fino alla cima dell'arco di Claudio, cioè circa 24 m.
- Sommità piana e merlata; almeno tre piani aperti sopra un basamento cieco; piano basso rivestito di pietra (altezza del rivestimento non data).
- Due finestre ad arco murate sulla fronte della torre nord, un poco più alte di quelle delle cortine (Rossini).
- Sopra, mattone. Nelle vedute: buche pontaie in file.
- Che all'inizio fossero semicircolari, come la centrale, è **ipotesi** di Richmond (p. 216); in pianta ha i punti interrogativi. Diametro circa 8 m.

**Divergenza sulla data delle torri quadrate:** Richmond (p. 215) le dà a Onorio, «no doubt»; Platner e Ashby pensano lo stesso («seem to go»). Todd, come riportato nel progetto, le dà «most probably» al IV secolo. Il modello le mette dal 309: con Richmond andrebbero dal 402.

## 5. Le due cortine
| | Prenestina (nord) | Labicana (sud) |
|---|---|---|
| Finestre ad arco | 4 | 5 |
| Materiale | tutta di travertino | blocchi di travertino di riuso |
| Iscrizione | no | di Arcadio e Onorio, sotto le finestre |
| Fornice | uno | uno |
| Giacitura | di sbieco | parallela all'arco |

- Cornice sagomata in cima; sopra, **probabilmente** parapetto e merli a punta di pietra, come a Tiburtina e Latina (p. 212). È un «probably».
- Il muro rozzo sopra la cornice è un'aggiunta successiva al catasto (1655-67) secondo Richmond; merli rifatti nel Settecento e nell'Ottocento.
- Sopra la Labicana c'era ancora un piano con due finestre rettangolari murate (catasto), sparito al tempo di Vasi (p. 214). Data ignota: non metterlo.
- «La cortina ovest è più lunga» (Richmond): in pianta la differenza è piccola (7 contro 7,5 m in vista). In Rossini sembra maggiore.

## 6. Strade e fornici
- **Via Prenestina: fornice nord** dell'arco. Attraversa l'arco a x = -0,75 circa (fornice di Claudio centrato a -0,71). Passa la cortina a x = -0,90. Fuori piega verso nord, circa 30 gradi dalla perpendicolare.
- **Via Labicana: fornice sud.** Attraversa l'arco a x = +0,63 circa (fornice centrato a +0,71). Passa la cortina a x = +0,50. Fuori va diritta, perpendicolare.
- Dentro l'arco i due passaggi sono un poco di sbieco (circa 10 gradi).
- Vano della porta nella cortina, in pianta: circa 3,6 m.

## 7. Dietro la cortina e il cortile
- **Nessun cortile fra cortina e arco** (p. 212): la porta prosegue senza interruzione fino a poco oltre il retro dell'arco.
- Dentro i due fornici di Claudio: un passaggio ad arco rivestito di pietra fino a metà altezza (circa 7 m). Sopra, una camera (per la saracinesca, probabile) fino alle finestre della cortina, foderata di mattoni. Dietro, un muro di pietra in origine merlato, che arrivava alla fascia sotto la prima iscrizione dell'attico.
- **Cortile dietro l'acquedotto**, lato città (p. 213): un solo arco d'ingresso, fuori centro, dove le due strade si univano. Attestato da Nolli, Cassini, Gell, Tempesta. **Misure e forma non date.** Richmond pensa che ci fosse già prima della chiusura della Labicana.

## 8. Le mura ai due capi
- La cinta è l'acquedotto stesso: continua sulla linea dell'arco a nord e a sud (OSM, z fra 0 e +0,18).
- Le torri dei capi si attaccano ai piloni di mattone dell'acquedotto, con incassi per le pietre (p. 216), e le loro pareti alte sono legate al riempimento (p. 208).
- Fra il saliente a est della Prenestina e il rientrante a ovest della Labicana i piloni fanno parte della faccia del muro (Richmond pp. 13-14, in `src/testi/dossier/claudia-mura.md`).

## 9. Tabella «per chi costruisce»
Unità di 10 m. Origine al centro dell'arco (scena 247,86; 11,91). x positivo verso sud; z negativo verso fuori. Altezze dalla strada tarda (1,5 m sotto quella moderna). «Misurato» = dalla fig. 40 o da OSM.

| Pezzo | x da/a | z da/a | altezza | fase | fonte | sicurezza |
|---|---|---|---|---|---|---|
| Arco di Claudio (muro) | -1,61 / +1,60 | -0,17 / +0,17 | 2,4 | tutte | OSM; fig. 40; Platner | misurato (profondità con le semicolonne circa 0,6) |
| Fornici di Claudio, centri ±0,71, luce 0,635 | | | 1,4 | tutte | Platner; fig. 40 | misurato |
| Cortina di mattone Prenestina | -1,39 / -0,66 | faccia da -0,62 a -0,75 | circa 0,8-1,2 | 271, 309 | Richmond p. 215 (presunta) | schema |
| Cortina di mattone Labicana | +0,16 / +0,91 | faccia -0,56 | circa 0,8-1,2 | 271, 309 | idem | schema |
| Torre centrale semicircolare (raggio 0,41, centro x -0,25) | -0,66 / +0,16 | -1,18 / -0,56 | circa 1,3 | 271, 309 | Richmond pp. 207-208; fig. 40 | pianta misurata, altezza schema |
| Tomba, dentro la torre | -0,81 / -0,10 | -1,18 / -0,57 | la sua | tutte (coperta dal 271) | fig. 40; OSM | misurato |
| Torre centrale in cassa di pietra, rettangolare | -0,66 / +0,16 | -1,18 / -0,56 | circa 1,5 | 402, 537 | Richmond pp. 208, 215 | pianta schema, altezza schema |
| Cortina Prenestina di travertino | -1,39 / -0,66 | faccia da -0,62 (nord) a -0,75 (sud) | cornice 1,2; merli 1,4 | 402, 537 | fig. 40; vedute | pianta misurata, altezze da veduta |
| Cortina Labicana di travertino | +0,16 / +0,91 | faccia -0,56 | cornice 1,2; merli 1,4 | 402, 537 | idem | idem |
| Vano della Prenestina | -1,08 / -0,72 | sulla cortina | 0,6-0,7 | tutte (in pietra dal 402) | fig. 40; Gell | larghezza misurata, altezza da veduta |
| Vano della Labicana | +0,33 / +0,69 | sulla cortina | 0,6-0,7 | 271-402 aperto | idem | idem |
| 4 finestre ad arco, Prenestina | ripartite nella cortina | | davanzale 0,9; cima 1,08 | 402, 537 | Richmond p. 212; Rossini | numero attestato, quote da veduta |
| 5 finestre ad arco, Labicana | ripartite nella cortina | | idem | 402, 537 | p. 214; fig. 39 | idem |
| Iscrizione, sotto le finestre Labicana | +0,2 / +0,87 | a filo | fra ghiera e davanzali | 402 in poi | fig. 39 | posto attestato, misure schema |
| Labicana murata, muro rientrato di circa 0,1 | +0,33 / +0,69 | dietro la faccia | fin sotto la ghiera | 537 | p. 216 («not very long after» Onorio) | data e forma ipotesi |
| Torre nord quadrata | -2,27 / -1,39 | -1,05 circa (fronte) / -0,17 | 2,4 | 402, 537 (309 secondo Todd) | fig. 40; p. 210 | misurato; altezza Richmond |
| Torre sud quadrata | +0,91 / +1,81 | -1,05 / -0,17 | 2,4 | idem | fig. 40; OSM; p. 210 | misurato su due fonti |
| Torri semicircolari ai capi (ipotesi), diametro circa 0,78 | circa -2,20 / -1,42 e +0,98 / +1,75 | fronte -0,93 / -0,95 | circa 1,5 | 271, 309 | p. 216; fig. 40 coi «?» | ipotesi |
| Passaggi rivestiti dentro i fornici | ±0,71 | da cortina a +0,2 | 0,7 | 402 in poi | p. 212 | attestato; misure schema |
| Camera sopra e muro merlato dietro | sui fornici | fino a +0,2 | fino alla prima fascia dell'attico | 402 in poi | p. 212 | attestato |
| Cortile dietro, un arco fuori centro | non date | z oltre +0,17 | non data | forse 402 in poi | p. 213 | esistenza attestata, forma schema |

### Come sono stimate le altezze
Dalle vedute, prendendo la torre nord alta circa 24 m e correggendo a occhio la prospettiva. Vasi, Gell e Rossini danno la cornice fra 11 e 14 m, il fornice fra 6 e 7 m, i merli tardi fra 17 e 20 m. Errore probabile: 2 m.

## 10. Scarti fra le fonti
- Larghezza e altezza dell'arco: due voci di Platner si contraddicono; OSM dà ragione a 32 di larghezza.
- Data delle torri quadrate: Onorio (Richmond, Platner) o IV secolo (Todd).
- Lanciani disegna un cortile davanti all'acquedotto e torri fino al primo pilone: Richmond lo scarta.
- Du Pérac mostra le due porte uguali e il retro chiuso: Richmond dubita.
- Profondità dell'arco: 6,2 m (Platner), 3,5 m il muro in fig. 40, 2,3 m l'impronta OSM.
- Lunghezza delle cortine: «più lunga» la Labicana, ma poco in pianta.

## 11. Buchi, e dove ho cercato
- Altezze misurate di cortine e torri: non date in Richmond pp. 205-216 (testo), né nelle schede del progetto.
- Misure della torre centrale in pietra: idem.
- Misure del cortile posteriore: Richmond p. 213, Ricerca 33. Non guardati: pianta di Nolli 1748, Cassini 1779.
- Pianta di Rossini 1829 (tav. XXXIII), citata da Richmond: non vista.
- Coates-Stephens 2004 (pp. 89-103, fig. 67): non in copia aperta (Ricerca 33).
- Larghezza del pezzo rimontato con l'iscrizione: non data; non cercata con una misura da foto. Servirebbe a controllare la cortina Labicana.
- Todd: non riletto.

## 12. Che cosa scrivere in scheda
- «La pianta è la ricostruzione di Richmond (1930): la porta fu demolita nel 1838.»
- «La torre di mezzo ingloba la tomba del fornaio Eurisace. La sua altezza non si conosce.»
- «Le torri rotonde ai due capi nei primi tempi sono un'ipotesi.»
- «Le torri quadrate sono di Onorio secondo Richmond; altri le dicono del IV secolo.»
- «La Labicana fu murata forse già nel VI secolo; di certo era chiusa nel 966.»
- «Il muro di chiusura non è noto: forma e materiale sono un'ipotesi.»

## 13. Per chi costruisce: dipendenze
- Spostare la porta vuol dire spostare anche l'arco: in `js/mura.js` il riconoscimento `Math.hypot(mx-248.8,mz-9.7)<2`, la linea dell'acquedotto, `RM.portePosti`, le due strade (oggi ne passa una sola, da un fornice), le case vicine.
- La tomba non si muove: è già al posto giusto.
- La torre sulla tomba deve stare **fra** i due passaggi, non di lato.
