# Ricerca 38, lettore A: Laterano (sosta 10). 31 dicembre 2026

Punto della sosta: scena 157,5 / 63,4. Gradi da nord, verso est. Niente è stato provato nel modello.

## Che cosa cambia rispetto alle schede di adesso
1. L'edificio a lobi accanto al punto NON è a 65 gradi: il corpo a lobi è a **100-135 gradi, 30-55 m**, in piena vista. La fila di sale accanto arriva a **circa 10 m** dal punto (errore 5 m).
2. Ha **quattro** lobi, non tre. Non è il triclinio di Leone III (che è a 88-92 gradi, oltre 210 m). Non è Santa Croce (190-205 gradi, 65-72 m).
3. È l'edificio che Rasponi chiama biblioteca di Ilaro e chiesa di Sant'Angelo. La biblioteca di Ilaro al Laterano **non regge**: per Duchesne era a San Lorenzo fuori le mura. Data ignota.
4. Sta sopra la via 13 del modello (circa 161,7 / 64,5). Va deciso dove passa il pellegrino.
5. La «sala degli undici letti» e l'«aula del concilio» sono **la stessa sala**, e il modello l'ha già (`aulaleone`). La riga «non metterla» della sosta 10 è sbagliata.
6. L'obelisco di oggi è a 161,6 / 62,8 (OpenStreetMap, way 28273705; da Liverani 161,7 / 62,7). Con questo le piante tornano molto meglio.
7. Il passus di Rasponi NON è fissato dall'adattamento: viene 2,24 o 2,38 m secondo i punti scelti. 2,234 resta un'ipotesi compatibile.
8. La lupa: attestata al Laterano solo dal X secolo (fonte indiretta). Nel 357 e nell'800 non metterla.
9. Il portico verso nord del modello (`aulaleone`) torna col corridoio delle due piante entro 1 m circa. La via 13 è **già interrotta dall'800** nella sala (`RM.vieChiuse` in `js/base.js`).
10. La «macrona» rifatta e l'oratorio dell'Arcangelo stanno nel Liber Pontificalis DOPO il terremoto dell'aprile 801: nell'800 il corridoio era quello vecchio, l'oratorio probabilmente non c'era.

## Metodo e scarti
Punti di riferimento in scena: basilica antica (Liverani, come nella sosta 10), battistero, Palazzo Lateranense (OpenStreetMap), obelisco (quadratino di Liverani, figura 3, portato con `lat3.py`). Somiglianza ai minimi quadrati. CALCOLO; punti presi a occhio sulle figure (errore di lettura 1-2 m).

| Pianta | Punti | Scala | Rotazione | Scarti |
|---|---|---|---|---|
| Lanciani, tavola 37 (`ricerca37-2/figure/7_01`) | obelisco, battistero, palazzo NO e NE, abside, facciata | 4,57 punti/m | -2,2 gradi | 6,3 / 2,9 / 2,7 / 3,5 / 6,5 / 1,4 m |
| Rasponi 1656 (`ricerca38/figure/2_01`) | obelisco, battistero, abside, facciata NE e SE, Sancta Sanctorum | 5,90 punti/m | 166,7 gradi (sud in alto) | 7,3 / 11,5 / 7,6 / 7,2 / 3,1 / 11,0 m |

La scala di Rasponi ha 13,2 punti per passus (letta da noi): 13,2 / 5,90 = **2,24 m**.

## 1. L'edificio a lobi

GUARDATO su tutte e due le piante. È lo stesso: un corpo quasi quadrato con un lobo a ogni angolo, due sale con abside di fianco, la torre degli Annibaldi e l'obelisco accanto.

| | Centro in scena | Gradi, metri |
|---|---|---|
| Lanciani | 161,7 / 65,2 | 113, 46 |
| Rasponi | 162,4 / 66,0 | 118, 56 |

Misure su Lanciani (le migliori):
- corpo a lobi circa **18-20 m di lato** fra gli esterni dei lobi (diagonale circa 24 m); lobi larghi circa 5 m, con due colonne ciascuno; porta a sud con due colonne davanti; un'apertura a nord;
- a ovest, in diagonale da nord-ovest a sud-est, una fila di stanze lunga circa 30 m, con due sale absidate; va da 158,8 / 63,9 a 160,7 / 66,3;
- nessuna scritta sul corpo. «L'olmo» e «Torre d. Annibaldi» sono lì accanto. Il quadrato rosso è la base dell'obelisco (moderno).

Rasponi (GUARDATO) scrive: «Vestigia et Situs Bibliotecae Papae Hilarij et Ecclesiae S. Angeli et aliorum aedificiorum». Sono quindi «resti e sito» per un libro del 1656, non un edificio intero. Di quando fossero quei resti la scritta non dice.

**Santa Croce** è un'altra: su Lanciani «Orat. S. Crucis», su Rasponi «Oratorium S. Crucis» col triportico, a nord-ovest del battistero: 154,5-156,4 / 69,7-70,1, cioè 190-205 gradi, 65-72 m.

**Che cosa dicono le fonti**
- Liber Pontificalis, Ilaro (Duchesne I, pp. 242 e 245; LETTO, testo automatico di archive.org `duchesne01`): tre oratori al battistero (i due Giovanni e Santa Croce), ninfeo e triportico davanti a Santa Croce. Più avanti: monastero, bagni e «praetorium» a San Lorenzo, poi «bibliothecas II in eodem loco».
- Duchesne, nota a p. 247 (LETTO): «in eodem loco» è San Lorenzo fuori le mura. Le biblioteche furono cercate al battistero per una glossa di alcuni manoscritti, che egli scarta.
- DIVERGENZA: Rasponi (LETTO: «iuxta fontem Lateranensem»; che lo prenda da Panvinio non è provato) e Paniccia, nota 10 (LETTA), le mettono al battistero del Laterano.
- Liber Pontificalis, Leone III (Duchesne II, vita XCVIII; LETTO): fece nel patriarchio un oratorio dell'Arcangelo dalle fondamenta, con mosaico. Il luogo non è detto.
- Rasponi, capitolo sugli oratori (LETTO): quell'oratorio di San Michele ebbe resti demoliti da Sisto V e un'iscrizione di Leone III. Che sia la «Ecclesia S. Angeli» della pianta è un nostro accostamento (IPOTESI): il testo letto non dice dove stava.
- Liverani 2022, figura 3 (GUARDATA): nel punto dell'edificio **non c'è niente** (cade al pixel 343 / 345, bianco). I tratti rossi a zigzag, senza legenda, cadono a circa 158 / 63, cioè sotto i piedi del pellegrino. Il testo parla di georadar attorno all'obelisco, con risultati non definitivi.
- Lanciani, testo: non cercato un passo su questo edificio. Lauer 1911: non letto.

**Verdetto.** Forma: da Lanciani (disegno; che il tratteggio voglia dire «ricostruzione» non è provato, la tavola qui non ha legenda). Funzione: discussa o ignota. Epoca: ignota. Nel 357: non si sa (con Ilaro sarebbe no, ma l'attribuzione è caduta). Nell'800: **non si sa**. Resti ricordati nel Cinquecento potrebbero anche essere di edifici nati dopo l'800: metterlo è un'IPOTESI, da dire in pagina.

## 2. Rasponi e Lanciani sulla scena, e il confronto col modello

R = Rasponi, L = Lanciani. Gradi e metri dal punto.

| Cosa | R scena | L scena | Gradi, m | Modello | Scarto |
|---|---|---|---|---|---|
| Triclinio di Leone III | 179,4 / 62,7 | 178,7 / 64,0 | 88-92, 212-219 | `triclinioleone` 178,4 / 64,7 | 8 m da L, 22 m da R |
| Aula del concilio (capo N - capo S) | 166,5 / 64,5 - 167,7 / 69,7 | 166,2 / 63,5 - 167,2 / 68,4 | 91-121, 87-120 | `aulaleone`, circa 166,5 / 66,4 (lunga 50 m) | entro pochi metri di L |
| Corridoio nord (ambulatio, «macrona») | capo ovest 169,2 / 59,9 | 165,5 / 62,2 - 172,5 / 62,4 | 73-86, 81-150 | portico di `aulaleone` 166,5-172,5 / 62,6-62,9 | circa 1 m da L |
| Basilica di Vigilio | 178,4 / 60,3 | non segnata | 82, 211 | dentro `patriarchio` | - |
| Portico del palazzo (verso nord) | 174,9-177,1 / 58,5 | non letto | 74-76, 180-200 | niente | - |
| Scala Santa antica | 172,6 / 58,2 | 175,5 / 58,7 | 71-75, 160-190 | torre di Zaccaria, circa 179 / 59 | 35-65 m |
| Cappella di San Silvestro | 170,5 / 58,7 | non segnata | 70, 138 | niente | - |
| Sancta Sanctorum | 178,9 / 58,1 | - | 76, 221 | niente | - |
| Santa Croce | 154,8-156,4 / 70 | 154,5-155,4 / 69,7 | 190-205, 65-72 | niente | - |
| San Venanzio (640-642) | 159,3 / 69,7 | 159 / 70 circa | 164, 66 | niente | - |
| Monastero dei Santi Andrea e Bartolomeo (muro lungo la strada) | da 152-155 / 60-62 a 153-155 / 68-69 | non segnato | 205-310, 30-70 (errore fino a 30 m) | niente | - |
| Arcate dell'acquedotto | 155,6 / 59,5; 161 / 58,5; 168,2 / 54,4; 176,5 / 54 | arcate a nord | 334-64, 44-210 | ramo del Celio, 65 m a nord | simile |

- Il **fronte nord** del palazzo, su Rasponi, corre a z 57-59, da x 169 a 180. Il `patriarchio` del modello va da x 173 a 180: manca la parte ovest (San Silvestro e scale), 40 m circa. Rasponi è lo stato del Cinquecento.
- La torre di Zaccaria: il modello la mette a est. Lauer mette lo scrinium sotto il Sancta Sanctorum (quindi a est; discusso, Paniccia nota 11). Rasponi (LETTO) pensa a Zaccaria all'inizio OVEST del portico. Divergenza: lasciare com'è e dirlo.
- Monastero su Rasponi: un lungo corpo stretto lungo la via di porta San Sebastiano, a ovest del battistero. Resta dietro chi cammina.

## 3. Paniccia (LETTO tutto il testo)
- Portico: nel XII secolo introduceva al palazzo dal campus; detto anche portico di Zaccaria. All'ingresso, «locus dicitur ad lupam», un'ampia scala saliva al primo piano.
- Nota 2: forse vengono dal portico due colonne di spoglio e un pezzo di trabeazione, oggi sotto la Scala Santa.
- Note 8-9: appartamenti dal campus alla basilica, verso porta Asinaria; sale di rappresentanza verso nord-ovest.
- Scrinium e biblioteca erano distinti. Dove fossero non è testimoniato.
- Affresco di sant'Agostino, fine VI secolo, sotto il Sancta Sanctorum: interno, non si vede da fuori.
- Pitture dei pilastri: secondo quarto del XII secolo. Nell'800 non c'erano.
- **Lupa di bronzo.** Paniccia la dà per il XII secolo (da Herklotz). La prima notizia è la cronaca di Benedetto del Soratte, X secolo (en.wikipedia «Capitoline Wolf», che cita Lanciani; LETTA la voce, non la cronaca). La statua del Campidoglio è datata da alcuni all'XI-XII secolo e da altri all'età etrusca.
- Rimandi utili, NON LETTI: G. Massimo, «Arte medievale» 2003, pp. 17-37 (papa Zaccaria); I. Herklotz, «Römisches Jahrbuch» 25, 1985, pp. 1-43 (campus) e «Gli eredi di Costantino», 2000; M. D'Onofrio 2002, pp. 221-236; A. Ballardini 2015, pp. 889-927; Lauer 1911, pp. 283-287 e 482-483.

## 4. Controllo della scheda 2 dell'assistente

| Riga | Esito | Perché |
|---|---|---|
| Edificio a tre lobi = triclinio di Leone III | **corretta** | vale per quello dentro il palazzo, non per quello accanto al punto |
| Triclinio di Leone III 797-798, nell'800 c'era | regge in parte | il Liber Pontificalis lo dice (II, LETTO, «triclinium maiorem»), prima dei fatti del 799; l'anno esatto non riletto |
| Triclinio di Gregorio IV, 828-844, non c'era | regge | scritta su Lanciani; data non riletta |
| Basilica, battistero, Santa Croce col triportico | regge | Santa Croce è del 461-468 (LETTO) |
| San Silvestro e San Lorenzo prima dell'800 | regge | Zaccaria orna l'oratorio di San Silvestro (I, p. 432, LETTO); San Lorenzo da Paniccia |
| Basilica di Vigilio; posto ignoto | regge | pranzo di Costante II (Duchesne I, LETTO); Rasponi: il posto non si sa (LETTO) |
| Portico, torre, triclinio alto di Zaccaria | regge | I, p. 432 (LETTO): portico e torre «ante scrinium», porte di bronzo, Salvatore, scale, carta del mondo. In più: un altro triclinio davanti alla basilica di Teodoro |
| «Macrona» già vecchia, rifatta da Leone III | regge, con una data | II, LETTO: andava dal campus oltre le immagini degli Apostoli, stava per crollare. Il passo viene dopo il terremoto dell'aprile 801: nell'800 c'era la vecchia |
| Monastero, VII secolo | non riletta | come nella sosta 10 |
| Aula del concilio 801-802, nell'800 non c'era | regge in parte (IPOTESI) | è la sala degli undici letti: Duchesne (nota 52, LETTA) lega la sala con undici absidi ai concili. La nota 52 segue la nota 43, che sta sul terremoto dell'aprile 801 (LETTO): la sala è quindi registrata dopo. L'anno 801-802 è una deduzione dall'ordine; il passo latino non è leggibile nel testo automatico |
| San Nicola, XII secolo | regge | Paniccia: fatto da Callisto II |
| Loggia di Bonifacio, transetto | non rilette | |
| Torre degli Annibaldi, obelisco | regge | Rasponi e Lanciani |
| Portico verso nord, con mosaico | regge | Rasponi (LETTO): «versus septemtrionem», colonne rimaste fino a memoria dei padri |
| Porte di bronzo del 1190 | non riletta | |
| Manca nella scheda | | l'oratorio dell'Arcangelo di Leone III (posto non detto; registrato dopo l'801, quindi non metterlo nell'800); San Venanzio (640-642, Duchesne, LETTO); i resti accanto all'obelisco |

## 5. Che cosa vede il pellegrino (sguardo 120 gradi)

| Gradi | Metri | Che cosa | 357 | 800 | Fonte | Certezza |
|---|---|---|---|---|---|---|
| 95-135 | 10-55 | Sale in fila e corpo a quattro lobi | ignoto | ignoto (metterlo è ipotesi) | Lanciani, Rasponi | pianta: disegno; data e alzato: ignoti |
| 71 | 87 | Marco Aurelio | no | probabile | sosta 10 | come prima |
| 73-86 | 80-150 | Corridoio nord col portico | no | sì, quello vecchio e cadente | LP; piante | esistenza letta, forma IPOTESI |
| 88-92 | 210-220 | Triclinio di Leone III, dietro il resto | no | sì | LP; piante | buona |
| 91-121 | 87-120 | Sala con absidi (undici letti, concili) | no | incerto: forse solo dall'801; il modello la mette dall'800 | LP; Duchesne; piante | discussa la data |
| circa 151 | 125 | Abside della basilica, in alto | sì | sì | Liverani | buona |
| 164 | 66 | San Venanzio | no | sì | Duchesne | posto da piante |
| 181-185 | 72-75 | Battistero | sì (se degli anni 330) | sì | sosta 10; OpenStreetMap | come prima |
| 190-205 | 65-72 | Santa Croce e triportico (colonne «di mirabile grandezza», LP) | no | sì | LP; piante | buona |
| 205-310 | 30-70 | Monastero (alle spalle) | no | sì | Rasponi | posto fino a ±30 m |
| 334-64 | 44-210 | Acquedotto | sì | sì (rifatto da Adriano I) | sosta 10 | come prima |

**Descrizione da costruire (800).** A destra del cammino, vicino, un gruppo basso di mattoni: un vano quasi quadrato di 18-20 m con un'abside tonda a ogni angolo e la porta a sud fra due colonne; a ovest di esso una fila di stanze per 30 m. Più in là, di traverso, la lunga sala alta con le absidi sui fianchi (50 m). Davanti a sinistra il corridoio porticato che corre verso est; in fondo i tetti del palazzo col triclinio. Più a destra, in alto, l'abside della basilica; poi in basso il battistero con i suoi oratori. A sinistra le arcate. Altezze, tetti, finestre e colori sono IPOTESI.

**357.** Niente palazzo, corridoio, sala, oratori. Campo, acquedotto, basilica, battistero. L'edificio a lobi: nessuna fonte, non metterlo.

## MODIFICHE ALLE SCHEDE (sosta 10, `cammino-soste-8-10.md`)

Riga «Edificio a tre lobi» della tabella C. Adesso:
`| 65 | circa 40 | Edificio a tre lobi disegnato in nero da Lanciani | data ignota | data ignota | tavola 37, guardata | non c'è: **non metterlo finché non si sa** |`
Nuova:
`| 95-135 | 10-55 | Edificio a quattro lobi (18-20 m) con sale a ovest; per Rasponi biblioteca di Ilaro (non regge per Duchesne) e chiesa di Sant'Angelo | non si sa | non si sa; metterlo è ipotesi (I) | Lanciani tavola 37; Rasponi 1656 | non c'è: metterlo solo nell'800, basso, dichiarato |`

Riga «Sala con absidi». Adesso:
`| 111 | 93 | Sala con absidi («aula del concilio») | no | **non metterla** ...`
Nuova:
`| 91-121 | 87-120 | Sala con absidi: è la sala degli undici letti, poi aula del concilio | no | anno incerto (dopo il 799, forse 801-802) | Liber Pontificalis; Duchesne; tavola 37 | c'è già: \`aulaleone\` |`

Riga «Palazzo dei papi». Togliere: «La lunga sala con absidi sul fianco ovest NON va data per fatta nell'800 (riga seguente)».

Tabella G, riga «Palazzo 800»: togliere «(senza l'aula del concilio)».

«Primo sguardo» (A). Aggiungere: «A 10-55 m, al centro e poco a sinistra o a destra, i resti accanto all'obelisco (ipotesi).» E in «Entro 35 m» togliere «Nessun monumento sicuro. Terra del campo» se si decide di metterli.

E, punto 4: resta. H, punto 4. Nuova: «Data, funzione e alzato dell'edificio a lobi.»

Controllo in fondo, riga «10: sala con absidi nell'800 | corretta»: segnare «ritirata: è la stessa sala di `aulaleone`».

## Per chi costruisce

| Cosa | Come | Misure | Certezza |
|---|---|---|---|
| Edificio a lobi, solo 800 | muri di mattone sulla pianta di Lanciani, senza ornamenti; due colonne alla porta sud | centro 161,5 / 65,3; 18-20 m di lato; sale da 158,2-158,8 / 64 a 160,2-160,7 / 66, lunghe circa 30 m. Altezza: nessuna fonte; 5-7 m (IPOTESI) | pianta disegnata; il resto IPOTESI, da dire in pagina |
| Via del pellegrino e via 13 | passare a nord dell'edificio, a z circa 61,5 fra x 158 e 165; poi riprendere. La strada antica di Liverani (52 gradi) passa già a nord-ovest | la via 13 passa ora a circa 161,7 / 64,5 e attraversa anche le sale; più avanti è già interrotta nella sala di Leone III dall'800 | scelta di modello; resta stretto: punto e sale a circa 10 m |
| Sala con absidi | c'è: non aggiungerne un'altra | - | - |
| Santa Croce | facoltativo: piccolo vano a croce con triportico | circa 155 / 70 (±1,5 unità) | buona per il posto, alzato IPOTESI |
| Lupa | non metterla | - | - |

Dipendenze da riprovare se si aggiunge: via 13, case, gente, `aulaleone` (l'edificio sta 30 m a ovest), Marco Aurelio.

## Buchi
1. Data, funzione e alzato dell'edificio a lobi. Cercato in: Lanciani tavola 37 (nessuna scritta), Rasponi (pianta e capitoli su biblioteca, oratori, portico), Duchesne I e II, Liverani 2022, Paniccia. Non letti: Lauer 1911, Rohault de Fleury 1877, Liverani 2004 e 2012, il testo di Lanciani.
2. L'anno della sala con undici absidi. Il passo latino di Duchesne II non si trova nel testo automatico: letta solo la nota.
3. Dove stava l'oratorio dell'Arcangelo.
4. Che cosa sono i tratti rossi di Liverani sotto il punto (nessuna legenda).
5. Altezze e facciate del palazzo nell'800. La veduta di Rasponi (2_04) e Heemskerck (7_03), GUARDATE, sono tarde.

## Fonti e stato

| Fonte | Stato |
|---|---|
| Lanciani, tavola 37 (figura 7_01) e figura 2_06 | GUARDATE |
| Rasponi 1656: pianta (2_01), veduta (2_04) | GUARDATE |
| Rasponi 1656, testo automatico, https://archive.org/details/debasilicaetpatr00rasp | LETTI i passi su portico, basiliche di Zaccaria e Vigilio, biblioteca, oratori (senza numeri di pagina certi) |
| Liber Pontificalis, Duchesne I e II, https://archive.org/details/duchesne01 e duchesne02 | LETTI i passi su Ilaro, Zaccaria, Leone III e le note citate |
| Liverani, Haynes, Bosman 2022 | figura 3 GUARDATA; testo cercato a parole |
| Paniccia 2019 | LETTO tutto |
| en.wikipedia, «Capitoline Wolf» | LETTA in parte |
| Scheda 2 e figure della Ricerca 38 | LETTE; figure 2_01, 2_04, 2_06 GUARDATE |
| Lauer 1911 (PDF portato: solo il frontespizio) | NON LETTO |

## Controllo separato (31 dicembre 2026)

Rifatti con uno script proprio i gradi e le distanze. Lanciani: punti obelisco e quattro elementi di oggi (OpenStreetMap: obelisco, battistero, angoli NO e NE del palazzo, riconosciuti nel contorno rosso): 4,40 punti/m, -0,4 gradi, scarti 5,2 / 2,6 / 1,3 / 1,6 m. Rasponi: obelisco, battistero, Sancta Sanctorum: 5,56 punti/m, 170 gradi, scarti 5,9 / 4,4 / 2,0 m, passus 2,38. Guardate le figure 7_01 (ingrandita), 2_01, 2_06, Liverani figura 3 e p. 156. Riletti Liber Pontificalis e Rasponi sul testo automatico, Paniccia, voce «Capitoline Wolf». Niente provato nel modello.

| Affermazione | Esito | Perché |
|---|---|---|
| Corpo a lobi a 100-125 gradi, 37-54 m | corretta | centro 161,3 / 65,3 (116 gradi, 43 m), lobi da 102 a 131 gradi, 30-54 m |
| Sale a 14 m | corretta | il capo ovest viene a circa 10 m |
| Quattro lobi, due colonne ciascuno, porta a sud, apertura a nord | regge | tavola 37 ingrandita |
| Corpo di 18 x 18 m | corretta | 18-20 m di lato |
| Stesso edificio su Rasponi e Lanciani | regge | stessa forma, stesse sale a ovest, torre e obelisco accanto; posto a 1-11 m secondo i punti |
| Non è il triclinio di Leone III né Santa Croce | regge | 93 gradi, 215 m; 190-205 gradi |
| Santa Croce a 190-198 gradi, 48-66 m | corretta | 190-205 gradi, 65-72 m |
| Biblioteche di Ilaro a San Lorenzo per Duchesne; Rasponi al battistero | regge | I p. 245 e nota p. 247; Rasponi, «iuxta fontem» |
| Rasponi copia Panvinio | non provata | Rasponi cita spesso Panvinio; per questo passo non controllato |
| Oratorio dell'Arcangelo = «Ecclesia S. Angeli» | non provata | già detta ipotesi |
| Resti nell'800 «probabili» | non provata | un resto visto nel Cinquecento può essere posteriore all'800 |
| Tratteggio di Lanciani = ricostruzione | non provata | nessuna legenda sulla figura |
| Liverani: niente nel punto; rosso a circa 158 / 63 | regge | figura 3 guardata; georadar «non ancora definitivi» nel testo |
| Sala con absidi = undici letti = aula del concilio, già `aulaleone` | regge | nota 52; il riporto di Lanciani cade a 165,6 / 63,5 - 166,9 / 68,9, sul modello entro circa 1 m |
| Aula 801-802 «non trovata nel testo» | corretta | la nota viene dopo quella sul terremoto dell'801: deduzione sostenuta, anno non scritto |
| Macrona e oratorio dell'Arcangelo nell'800 | corretta | registrati dopo il terremoto dell'801 |
| Via 13 sopra l'edificio | regge | a x 161,7 passa a z 64,5. Aggiunto: nel modello è già chiusa nella sala dall'800 |
| Passus 2,24 «confermato» | non provata | cambia con i punti (2,24-2,38) |
| Zaccaria: portico, torre, triclinio, oratorio di San Silvestro, altro triclinio | regge | Liber Pontificalis I p. 432 |
| Santa Croce col triportico | regge | Liber Pontificalis, Ilaro: ninfeo e triportico con grandi colonne |
| Lupa solo dal X secolo | regge (fonte indiretta) | voce in rete riletta; Paniccia la nomina per il XII |
| Portico verso nord, colonne «fino a memoria dei padri» | regge | Rasponi, riletto |
| Monastero: posto | corretta | dipende dall'adattamento fino a 30 m |

Non controllato: Santi Andrea e Bartolomeo e San Venanzio sul Liber Pontificalis (solo l'anno del papa), San Nicola, i rimandi bibliografici di Paniccia. Per la regola «niente scaricamenti»: i tre testi di archive.org sono stati salvati nella cartella temporanea per cercarvi dentro e poi cancellati.
