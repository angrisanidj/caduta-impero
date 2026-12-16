# Ville del suburbio, passo 1: le piante (sola ricerca)

16 dicembre 2026, subagente Opus di sola ricerca, consegna `src/prove/consegne/consegna-ville-1-piante-ricerca.md`. Testa di `main`: 73d7b61. Nessun file servito toccato. Sigle: SAP = «Schema di Assetto Preliminare per la Centralità Urbana di Torrespaccata» (`src/prove/fonti-utente/torre-spaccata-sap/SAP-Torrespaccata.pdf`, 99 pagine, fuori dal repository); KU = Kumbaric e altri, *Acta IMEKO* 13/4 (2024), pp. 1-8 (`src/prove/fonti-utente/kumbaric-2024/`). Le altre sigle (TV, VO, WI09, MZ) come nella sezione 8 di `src/testi/dossier/campagna-fuori-le-mura.md`.

## 0. Come si è guardato

- **Pagine del SAP**: pagina stampata dello Schema = pagina del PDF − 2 (controllato: PDF 36 porta stampato «34», PDF 38 «36», PDF 39 «37»). Le pagine del volume Gioia 2008 riprodotte si leggono solo dai numeri rimasti nello strato di testo (167-168 a PDF 36; 173 a PDF 37; 181, 187, 195 a PDF 38; 244, 246 a PDF 39): sono **ritagli impaginati di nuovo**, non le pagine del libro.
- **Le piante del SAP sono vettoriali**: GUARDATE nel pannello del browser (server locale sulla porta 8791, chiuso alla fine), ingrandite col frammento dell'indirizzo (`#page=N&zoom=Z,x,y`) e misurate a occhio sulla barra della scala (± 0,5-1 m sulle misure piccole, ± 2 m sulle grandi). Nessuna immagine estratta: lo strato delle piante non è un'immagine (estratte per prova 134 immagini JPEG e le immagini compresse: sono foto, carte urbanistiche e tabelle, non le piante; copie in `src/prove/gville/`, da cancellare quando non servono). Edge senza finestra NON disegna i PDF (provato una volta, pagina grigia).
- **KU fig. 1b**: è un'immagine (JPEG 1015 x 642, estratta con `src/prove/estrai-jpg-pdf.py`, ingrandita due volte in `src/prove/gville/kum-1b.png`); barra di 50 m = circa 163 punti dell'immagine originale, cioè circa 0,31 m per punto: misure ± 1-2 m.
- Ciò che NON si è guardato è detto nel punto 9.

## 1. Villa A204 (Torre Spaccata) — PDF pp. 37-38 (stampate 35-36), da Gioia 2008 pp. 173-195

**Tavola delle fasi (PDF p. 38, «Periodizzazione delle fasi storiche - Villa A204»)**: cinque piante alla stessa scala, ciascuna con legenda e barra. Didascalie lette sulle piante:
- «Periodo IV, fase 1 (I secolo d.C.)»; «Periodo IV, fase 2 (I secolo d.C.)»; «Periodo IV, fase 3 (I secolo d.C.)»; «Periodo VA (II secolo d.C.)»; «Periodo VB (III-IV secolo d.C.)». Queste sono le sole date scritte (A). Nello strato di testo anche le figure del libro: «Fig. 12 Periodo IV, fase 2», «Fig. 19 Periodo IV, fase 3», «Fig. 29 Periodo VB» (Gioia p. 187).
- **Scala**: barra di 20 m in tutte le piante. **Nord**: la freccia «N» punta a SINISTRA della pagina. Quindi, girando la pianta: sinistra = nord, alto = est, destra = sud, basso = ovest. Controllo: il quartiere utilitario che il testo mette «sul suo lato occidentale» (fig. 19; «si decise di dotare l'edificio di un ulteriore quartiere di carattere utilitario sul suo lato occidentale», Gioia p. 187, PDF p. 38) sta in basso nella pianta della fase 3. Torna.
- **Legenda**: «scavi 1996-1998» (muro pieno), «ipotetico» (tratteggio), «reimpiegato da una fase precedente», «preparazione pavimentale»; nel VB anche «sp spicato, m mosaico, sct opus sectile». Il **fondo grigio** con margine a tratto e punto non è in legenda: è l'area scavata (lettura nostra, B; il testo dice che le ricerche «hanno interessato un'area di ca. 3000 metri quadri», Gioia p. 173, PDF p. 37).

**Misure lette** (nord-sud = orizzontale della pagina, est-ovest = verticale):

| parte | fase | misure | come |
|---|---|---|---|
| corpo d'abitazione (ambienti 6-13) | IV 1 | 15,8 m (N-S) x 15,0 m (E-O), dieci vani attorno a un vano grande (6) | scavato |
| ala sul fronte nord (ambienti 1-4, con «ingresso» dal lato nord) | IV 1 | 4,5 m x 23 m, lunga in senso est-ovest | scavata |
| «cortile» fra le due, con due «arae» | IV 1 | largo 9,5 m (N-S) | scavato |
| cisterna (ambiente 14 e «cisterna») | IV 1-VB | rettangolo di circa 6,8 x 4,3 m, girato di circa 35°, circa 8 m a est dell'ala | scavata |
| muro di facciata lungo il lato nord | dalla IV 2 | un solo muro lungo circa 64 m (nord), con l'ala attaccata | scavato in parte, il resto ipotetico |
| ambiente 17 (lungo, sul lato sud del corpo) | IV 2 | circa 3 x 20 m, segnato in parte ipotetico («17?») | in parte ipotetico |
| quartiere ovest (19, 20 «torcular», 21, 22 «vasca») | IV 3, VA, VB | striscia profonda circa 4,5 m lungo tutto il lato ovest | scavato |
| corpo con 17a-c e 23 | VA, VB | tutto il complesso, dal muro di facciata al retro: circa 33 m (N-S) x 26 m (E-O) | scavato |
| «cortile» 5 | VA, VB | circa 9,6 x 17,8 m | scavato |
| vano 28 (quadrato, a est delle cisterne) e 27 | VB | 28 circa 6,7 x 6,7 m, girato; 27 «cisterna» accanto alla 14 | scavati |
| canale (doppia linea curva) dalle cisterne verso il corpo | VB | circa 25 m | scavato |
| area scavata (grigio) | tutte | circa 35 x 64 m, più una striscia a sud con un altro «ingresso» | — |

- **Fronte**: il testo dice che la villa si apriva a nord verso un asse viario «non raggiunto dallo scavo», la «via Labicana» (nota 26: «Per il posizionamento della villa rispetto alla via Labicana cfr. infra tav. 2», Gioia p. 181, PDF p. 38); la tav. 2 NON è nel SAP. Il «lungo muro di facciata del complesso (fig. 8) venne realizzato in opera reticolata, con testate in blocchetti di tufo», cubilia di tufo giallo di 6,5-8 cm, testate di 21 x 8 cm (nota 27, stessa pagina) (A).
- **Periodo VA** (titolo del SAP, PDF p. 38): «sostituzione della pars urbana», «raccordo degli ambienti», «messa in opera di nuovi ambienti»; si dovette rifare l'ingresso «in conseguenza di un innalzamento del piano stradale accertato archeologicamente» (Gioia p. 195, PDF p. 38) (A).
- **Periodo VB**: «un rinnovato impulso costruttivo, caratterizzato dall'adozione dell'opera listata»; «riorganizzazione degli spazi», «realizzazione di un nuovo fronte», «aumento del decoro dell'edificio» (PDF p. 38) (A). Nella pianta del VB pavimenti a spicato, a mosaico e in opus sectile (legenda).
- **Veduta aerea** (PDF p. 37, «Fig. 1 Veduta aerea della villa A 204»): guardata solo alla grandezza della pagina intera (circa 300 punti di larghezza): creste di muri in un campo arato, nessun alzato. Non misurata.
- **Scavato e ricostruito**: tutti i muri pieni sono del 1996-1998; ipotetici solo alcuni tratti (lato sud del 17, pezzi del muro di facciata, prolungamenti). Lo scavo riporta in vista solo «le creste delle strutture murarie» sotto l'interro (Gioia p. 173, nota 2): **è una pianta di fondazioni e piedi di muro, non di alzati**.

## 2. Villa di via Lizzani e le altre — PDF p. 36 (stampata 34), da Gioia 2008 pp. 167-168

**Pianta** (PDF p. 36, «Villa di Via Lizzani»), GUARDATA: barra di 10 m, freccia del nord verso l'ALTO. Legenda: «scavi 1997-1998», «scavi S.A.R.», «ipotetico», «pavimento». Lettere «a» e «b»: i due saggi del testo («effettuati rispettivamente sul corpo principale dell'edificio e sulla cisterna-lacus circolare», PDF p. 36).
- **Lacus** (cisterna circolare, «b»): diametro esterno circa 7 m, con «scala»; attorno, pietre sul lato est.
- **Torcular**: un cerchio di circa 2 m su un pavimento, all'angolo nord-ovest.
- **Dolii**: due, uno a metà del canale che porta al lacus (canale lungo circa 12 m), uno a nord-est presso il corpo «a».
- **Corpo principale («a»)**: una striscia di muri a nord-est, larga circa 4-5 m e lunga più di 15 m, con pavimenti; muri a denti di sega più a nord (vani aperti a nord).
- **Tutto il saggio**: circa 29 x 26 m. Non è la villa intera, è il suo quartiere produttivo.
- **Recinto**: nella pianta NON c'è.
- **Testo** (PDF p. 36, frasi brevi): seconda fase con «nuovi corpi di fabbrica aperti a Nord (tranne uno che ha l'accesso da Sud), e di due torchi per vino ed olio, oltre ad una cisterna»; muri «in opera reticolata di tufo giallo, oppure in opera incerta con grossi blocchi poligonali di tufo giallo e rosso; i pavimenti sono in cocciopesto»; la cisterna, secondo Rea, «poteva contenere fino a hl 790 di vino»; nella stanza del torchio da olio «è stato successivamente costruito, al di sopra della pavimentazione più antica, un muro con materiali di spoglio» (A; senza data). Le date delle fasi della via Lizzani NON sono nel SAP (salvo il torchio «utilizzato dalla seconda metà del I sec. a.C.», detto del tipo di macchina).
- **Via Sommariva**: nessuna pianta nel SAP (solo il nome sulla carta, lettera C). **Villa delle terme** (A): solo la macchia rossa sulla carta. **Villa del Casale** (PDF p. 39, stampata 37, da Gioia pp. 244-246): pianta GUARDATA alla grandezza della pagina: pochi tratti di muro (un recinto a L e tratti sparsi), scritte e barra illeggibili a quella grandezza, non misurata; una foto di uno scavo lungo e stretto; «Fig. 3 Strati di crollo delle murature»; nel testo una cavità scavata nel tufo «ostruita da rifiuti», forse cunicoli, «poco probabile» una cisterna (A).
- Nota: nello strato di testo della PDF p. 36 c'è anche una nota con «spessi muri in laterizio; una cisterna quadrangolare con paramento in mattoni e speroni» e un «muro di contenimento del pianoro» in calcestruzzo di lava leucitica (rimando a CENTOCELLE I, pp. 138-139, n. 220): a quale villa si riferisca non si capisce dal ritaglio. Non usata.

## 3. Villa della Piscina (Centocelle) — KU p. 2, fig. 1b

GUARDATA (`src/prove/gville/kum-1b.png`). Barra di 50 m e freccia del nord verso l'ALTO, in basso a destra. Legenda: «scavi 1996-1998» (muro scuro), «pianta Caraffa» (linee chiare), «ricostruzione basata sulla pianta Caraffa», «ipotetico» (fondo grigio a punti).
- **Assi**: tutto il complesso è girato di circa 40° rispetto al nord (muri lunghi da nord-ovest a sud-est e da sud-ovest a nord-est).
- **Piscina** (scritta «piscina», con al centro una vasca a croce e uno «scarico della piscina» a sud-est): rettangolo di circa 47 x 12 m (cornice esterna), lungo da nord-ovest a sud-est. Scavata.
- **Corpo a nord-est** (con «mosaico», vani in fila e un cortile interno rettangolare): circa 38 x 25 m; il cortile interno circa 20 x 12 m (B: il cortile è grigio, cioè in parte ipotetico). Una «strada?» lungo il lato nord-est.
- **Braccio lungo** (due muri paralleli, un corridoio o portico, largo circa 6 m) da sud-ovest a nord-est per circa 90 m, con vani in fila all'estremo sud-ovest e un cerchio con una scritta piccola («… perforata», la prima parola NON letta); una «scala» e un vano con abside presso l'incrocio dei due bracci.
- **Grande rettangolo a sud-est**, solo a linee chiare (pianta Caraffa e ipotetico): circa 102 m da sud-ovest a nord-est e 62-73 m nell'altro verso (rimisurato dalla sessione principale sulla barra: 328 punti = 50 m nell'immagine ingrandita; la prima lettura diceva 110 x 90), vuoto dentro e SENZA scritte: che sia il giardino è una nostra lettura; KU dice solo «The peristyle, a columned porch, included and closed the garden» (p. 3), senza indicarlo sulla pianta; **il portico attorno al giardino NON è disegnato come colonnato**: nella pianta è un recinto ipotetico. Certezza del giardino porticato: C per la forma, A che le fonti ne parlano.
- **Superficie**: «a very large complex, of about 25,000 m2 was discovered» (KU p. 2) (A). Il fondo «mainly cultivated as vineyard» (KU p. 2); trincee parallele nel tufo per le viti presso la villa (KU p. 3) (A).
- **Scavato e ipotetico**: scavati la piscina, il corpo a nord-est, il braccio lungo e i vani all'estremo sud-ovest; il resto è pianta d'archivio o ipotesi.
- **Date**: KU p. 2 scrive «late Republican age (3rd-4th century BC until the second half of the I century BC)»: si contraddice, come la consegna avverte. NON USATE. Le pitture studiate sono per lo più della prima metà del II-metà del I secolo a.C. (KU p. 2), ma il titolo citato del rif. 33 dice «fra I e III secolo d.C.»: anche qui nessuna data usata.

## 4. Carta dei siti

- **SAP PDF p. 35 (stampata 33), «Il parco archeologico lineare delle Ville Romane»**: GUARDATA. Otto lettere: A villa delle terme e deposito culturale, B via Lizzani, C via Sommariva, D A204, E sito medioevale, F sito eneolitico, G struttura e sepoltura di età repubblicana, H villa del Casale, su una carta delle strade di oggi. **Nessuna barra di scala né freccia del nord leggibile** sulla pagina; le vie non hanno nome. La PDF p. 34 (stampata 32) ha la stessa carta su foto aerea con altre lettere (I villa della Piscina, L necropoli, M villa ad Duas Lauros, N deposito repubblicano): guardata solo in miniatura, senza scala leggibile. Le ville stanno in fila da nord-ovest a sud-est: A, B, C, D, poi E e H. **Distanze e coordinate di scena: NON ricavate** (nessuna scala; niente conti né misure a memoria).
- **KU fig. 1a**: foto di Google Earth con barra di «200 m» e nord in basso a destra; mostra il riquadro della villa della Piscina nel parco, un edificio grande (il centro commerciale?) a sud-est. Nessuna via antica e nessun nome: non serve per le distanze dalle mura.
- Ciò che resta per la distanza: Volpe (VO pp. 3-4): Centocelle tre ville a 400-500 m l'una dall'altra; 30 ville lungo la Labicana fra le mura e il VI miglio. La A204 si apriva sulla Labicana (punto 1). Posto rispetto alla Casilina e alle mura: **non letto**.

## 5. Altezze, tetti, materiali

- **Altezze**: NESSUNA fonte guardata dà un'altezza o un piano superiore. Le piante sono di creste di muri.
- **Tetti**: nulla. Nessun cenno a tegole o coperture nelle pagine lette.
- **Materiali** (A): A204, facciata in opera reticolata di tufo giallo con testate in blocchetti (I secolo); periodo VB in opera listata; pavimenti a spicato, mosaico e opus sectile nel VB. Via Lizzani: opera reticolata di tufo giallo e opera incerta di blocchi poligonali di tufo giallo e rosso, pavimenti in cocciopesto. Villa della Piscina: intonaci dipinti e stucchi (KU pp. 2-3).

## 6. Fine della villa (solo ciò che le pagine dicono)

- A204: nelle pagine del SAP una «fossa di spoliazione» fra due fondazioni (Gioia p. 173 circa, nota 47, PDF p. 37): i muri furono cavati fino alle fondazioni, senza data. La fase postantica e l'interro NON sono nelle pagine del SAP (la figura 8b di Volpe NON è vista e qui non si descrive).
- Via Lizzani: un muro «con materiali di spoglio» costruito sopra il pavimento del torchio (riuso, senza data). Lo stato «pessimo» delle strutture è dovuto a disfacimento e a mezzi meccanici moderni (PDF p. 36): non è un dato antico.
- Casale: «Strati di crollo delle murature» (didascalia, PDF p. 39); cavità «ostruita da rifiuti». Senza date nelle pagine.
- Piscina: KU nulla.
- Resta valido quanto letto in VO (sezione 8.6 del fascicolo della campagna): spoglio sistematico, poi interri d'abbandono fra la fine del V e il VI secolo; dal VI-VII ripari nelle rovine.

## 7. TABELLA PER CHI COSTRUISCE

Coordinate locali della villa in metri: asse X lungo la fronte (verso est), asse Z verso il retro (verso sud), origine all'angolo nord-ovest del corpo. La pianta si gira tutta insieme col verso della via vicina (la A204 guarda la Labicana a nord; la Piscina è girata di circa 40°). Altezze: nessuna fonte (scelta nostra, da dire in pagina).

| tipo | rettangoli (X0..X1 x Z0..Z1, m) | fonte | cert. |
|---|---|---|---|
| **1 rustica** (I secolo; A204 IV fase 1) | ala d'ingresso 0..23 x 0..4,5; cortile 0..23 x 4,5..14 (scoperto, due altari); corpo 4..19 x 14..30 (quattro-sei vani); cisterna 6,8 x 4,3 a 8 m a est dell'ala, girata | SAP PDF p. 38 (Gioia figg. delle fasi) | A per pianta e misure (± 1 m), C per le altezze |
| **2 con cortile** (II-IV secolo; A204 VA-VB) | muro di facciata 0..64 x 0..0,6 (lungo la via); fronte 0..26 x 0..5 (vani 1-4, 15, 16); cortile 5: 4,5..14 x 5..22 (circa 9,6 x 17,8); corpo 0..26 x 14..33 (vani 6-13, 17a-c); quartiere ovest 0..4,5 x 5..33 (19-22, torchio e vasca); cisterne e vano 28 a est, 12-20 m dal corpo | SAP PDF p. 38 | A per la pianta (± 1-2 m); il cortile come «sorta di atrio-peristilio» da VO p. 5-6 (B); portico del cortile non disegnato nella pianta (C) |
| **2 bis grande con giardino** (Villa della Piscina) | piscina 47 x 12; corpo 38 x 25 con cortile 20 x 12; braccio a portico 90 x 6; recinto a sud-est circa 102 x 62-73 (solo linee chiare; nella figura nessuna scritta lo dice giardino); tutto girato di 40° | KU p. 2, fig. 1b | A per piscina e corpo (± 2 m), C per il recinto del giardino; da usare per UNA o poche ville, non per tutte (25.000 m² è una villa grande) |
| **3 in parte abbandonata** (dal V secolo) | la pianta del tipo 2, al suo posto: senza tetto la fronte e il quartiere ovest, corpo coperto in parte; muri interi | VO pp. 10-11 (sezione 8.6): spoglio e interro fra fine V e VI; «alcune parti… in rovina, ma altre potevano fornire riparo» | A che accade, C per quali parti |
| **4 rudere** (dal VI-VII secolo) | la pianta del tipo 2 o 1 al suo posto, muri bassi e rotti, nessun tetto; al più un vano coperto o una tettoia appoggiata (il «riparo») | VO p. 11-12; A204 «parzialmente crollata e interrata» (VO); fossa di spoliazione (SAP PDF p. 37); crolli al Casale (SAP PDF p. 39) | A per il tipo, C per altezze, quante e quando |

Regola per chi costruisce: i tipi 3 e 4 si scrivono come geometrie della stessa villa scambiate per anno (come per le terme), non come case diverse; ogni villa ha il suo anno di passaggio (scelta nostra, C) dentro i numeri di VO, su 90 ville: 55 frequentate nel III secolo (61%), 42 nel IV (47%), 21 fra V e VI (23%), dopo solo ripari nelle rovine. Quindi GIÀ NEL 235 circa quattro ville su dieci sono lasciate (a pezzi o ruderi), e nel 410-550 ne resta in uso meno di una su quattro. (Corretto dalla sessione principale: la prima stesura diceva «410-550 metà».)

## 8. Il modello (letto, nulla modificato)

- **Camera** (`js/base.js` righe 227-238): il punto guardato resta fra x −330 e 330 e fra z −520 e 420 (unità); la camera può stare fino a 900 unità dal punto guardato (`controlli.maxDistance=900`), angolo polare fino a 0,475 π. Nebbia da 700 a 2.300 unità (`scene.fog`, riga 327). Il terreno è una maglia di 300 x 300 (220 sul telefono) stirata fino a 3.400 unità, rada lontano (riga 549). Quindi da terra la campagna si vede fino al primo chilometro o due; dall'alto, con la camera al limite, fino a 10-12 km, già nella nebbia oltre 7 km. (La consegna dice «entro circa 460 unità dal Foro»: è il limite del punto guardato, non della camera.)
- **Posa**: `RM.hSuolo(x,z)` (righe 701 e 1284) per la quota; maglie a istanze come `istanze(geo,mat,quante)` in `js/citta.js` (riga 1275: `InstancedMesh`, ombre, `frustumCulled=false`, gruppo «citta»). Da evitare: le vie (`RM_TOPO.strade`, indici in `js/base.js` riga 1573: Flaminia, Appia, Ostiense, Aurelia, Tiburtina, Prenestina, Nomentana, via di San Pietro…), le tombe lungo le vie (`js/mura.js`), gli acquedotti (Claudia, Marcia: a sud-est passano proprio nella zona delle ville di Volpe), il Tevere (`RM.distFiume`), il cerchio del Vaticano e dei Prati (centro (−225; −130), raggio 42-64, come nel suolo), i casali bruciati del 756 (`casali756` in `js/scene-tappe.js`) e del 593 (`agilulfo593` in `js/dati.js`), la fascia delle case basse a ridosso delle mura (case fino a 3,3-4,2 km dal Foro).
- **Proposta di raggio e numero** (conti):
  - Anello da 400 unità (dove finiscono le case basse) a 900 unità (circa il VI miglio, l'orlo dello studio di Volpe; dentro la nebbia leggera). Area: π (9² − 4²) = 204 km²; tolti il Vaticano e i Prati, il Tevere e le fasce delle vie, circa 180 km².
  - Fittezza: una villa per km² (TV p. 175, valle a nord, «likely to be an underestimate» vicino a Roma: A per la valle, B qui). Le 4-5 per km² di Centocelle valgono solo per Centocelle (VO pp. 3-4) e non si stendono. **Circa 180 ville.** Variante prudente per il primo passo: solo fino a 650 unità (π (6,5² − 4²) = 82 km², circa 75 ville) e il resto dopo le misure.
  - Fra queste, a est fra la Prenestina e l'Appia (il settore di VO), una fittezza doppia è sostenuta da VO (30 ville lungo la sola Labicana fino al VI miglio), ma la larghezza della fascia non è data: C.
  - Costo da misurare al banco nel passo di costruzione: con un tipo 2 a scatole basse (una ventina di scatole, circa 250 triangoli) 180 ville sono circa 45.000 triangoli e 2-4 disegni (muri e tetti per due o tre geometrie scambiate per anno). Nessuna misura fatta qui.

## 9. Buchi, e che cosa far aprire all'utente

- **Gioia 2008 intero** (*Torre Spaccata. Roma S.D.O. Le indagini archeologiche*): servono la tav. 2 (posto della A204 rispetto alla Labicana), le pagine della fase postantica della A204, le piante di via Sommariva e del Casale in scala leggibile, le date delle fasi della via Lizzani. Il SAP ne riproduce solo ritagli. All'utente (biblioteca o PDF).
- **Figura 8 di Volpe 2014**: non vista (ferma all'entrata su Academia). All'utente nel pannello.
- **Una carta con scala** delle ville di Centocelle e Torre Spaccata (Volpe 2007a o la fig. 2 di Volpe 2014, da Volpe e Arnoldus Huyzendveld 2005): senza di essa niente coordinate di scena e niente distanze dalla Labicana, dalla Casilina e dalle mura.
- **Altezze e tetti delle ville**: nessuna fonte. Da cercare in uno studio di alzati (non cercato in questo passo: niente ricerche in rete).
- **Scritte piccole** della KU fig. 1b (una parola presso i vani a sud-ovest) e della pianta del Casale: illeggibili alla risoluzione data.
- **Veduta aerea della A204**: guardata solo piccola.
- Non guardati: le altre pagine del SAP (fuori dalle pp. 32-39), «Antiche ville e nuovi panorami virtuali: il caso di Centocelle» (2015), Marazzi 1988.

## 10. Controllo della sessione principale (16 dicembre 2026)

- KU fig. 1b guardata e rimisurata: piscina 46 x 12,7 m e braccio 87 m, tornano; recinto a sud-est corretto (punto 3). Le quote di VO corrette (punto 7).
- Le piante della A204 e di via Lizzani NON sono state riguardate da me: valgono le letture del subagente.
- Per chi costruisce: il 30-90 ville di VO e la villa per km² di TV sono siti di tutte le età messi insieme o medie d'età imperiale, non ville in piedi nello stesso anno; con circa 75 ville nel primo passo, nel 235 una trentina sono già lasciate. La fittezza e i posti sono schema, da dire in pagina.
- La nebbia copre oltre 7 km: il primo passo fino a 650 unità basta per giudicare, il resto dopo la misura sul telefono.
