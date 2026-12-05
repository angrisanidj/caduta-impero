# Le periferie di Roma: giro a tappeto (3 dicembre 2026)

Richiesta dell'utente: «Fai una verifica di tutte le periferie allora assieme ai magazzini e depositi» e «Bisogna ricostruire Roma in tutti i periodi al massimo della fedeltà possibile». Punto di partenza: dal telefono, nella vista d'insieme del 235, attorno a Testaccio e all'Aventino e ai margini della città, case rade su un suolo vuoto.

Questo è il rapporto del giro (prima parte del lavoro «periferie»). Serve anche ai lavori dopo: tombe e mausolei fuori porta, campagna dei secoli tardi, caserme, mercati e bagni di quartiere.

## Come è fatto il giro

- La fascia esterna è divisa in dodici settori da porta a porta: dentro le mura, fra l'abitato fitto e la cinta, e fuori per circa 500 m oltre le porte; più Trastevere e il Vaticano.
- Per ogni settore una veduta quasi dall'alto (1,2 km di camera, 75 gradi) negli anni 235, 300, 550 e 800, fatta col modello com'era al commit 5d956e6. Le vedute piccole stanno in fondo al foglio `src/prove/periferie-3dic/foglio.png`.
- I numeri vengono da una sonda nella pagina (`RM.isolati`, `RM.caseIn`, `RM.STRADE`, `RM.portePosti`, `RM.MONUMENTI`): script nello scratchpad del 3 dicembre, `per-sc/sonda.js`.
- Fonti lette per il giro: Platner e Ashby, «Horrea» (tutte le voci delle pp. 260-263), «Horrea Galbae», «Emporium», «Porticus Aemilia», «Navalia», «Cloaca Maxima», «Marmorata» e «Cellae Vinariae nova et Arruntiana» (nelle pagine collettive M e C di LacusCurtius); i Cataloghi regionari come sono già annotati in `src/testi/vita-roma-fonti.md`; Cassiodoro, *Variae* III 29 e III 30 (traduzione di Hodgkin, 1886); ciò che è già in `src/testi/topografia-fonti.md` e in `src/testi/vita-roma-fonti.md`. La carta «Map of Testaccio, Rome, ancient buildings» (Wikimedia Commons), che sovrappone la pianta marmorea alle vie di oggi.

## Numeri generali (modello prima di questo lavoro)

| | 235 | 300 | 550 | 800 |
|---|---|---|---|---|
| Case fuori le mura: abitate / lasciate in piedi / rovine | 365 / 1 / 0 | 208 / 125 / 33 | 3 / 0 / 366 | 4 / 0 / 365 |
| Case dentro le mura: abitate | 1.997 | 1.922 | 148 | 119 |

- **Case fuori le mura dopo il 271**: nel 300 ne restano abitate 208 (il 57% di quelle del 235), sparse in tutti i settori, fino a 1 km dalla cinta (mediana 120-570 m secondo il settore; la più vicina a 35 m). Dal 550 sono tutte rovine, salvo 3-4 case del Borgo. Le fonti lette non dicono quante case restassero fuori dopo il 271: Richmond (letto il 30 novembre) e Todd parlano delle tombe e degli edifici inglobati nel muro, non dell'abitato fuori. Il calo fra il 271 e il 400 è una scelta del modello.
- **Case a ridosso delle mura**: nessuna casa dentro sta a meno di 35 m dalla cinta (regola `bordo<3.5` in `js/citta.js`). Una striscia libera dietro il muro è plausibile per la difesa, ma **nessuna fonte letta dice che ci fosse una strada o uno spazio libero dietro il muro**; Richmond parla di tombe e case prese nella muratura (la piramide, la tomba di Eurisace, i Castra), cioè di edifici che stavano proprio sul tracciato. La striscia di 35 m resta una scelta, da dire o da ridurre (riserva 432).
- **Strade che finiscono nel nulla** (capi a più di 30 m da un'altra strada, da una porta o dal bordo): ventiquattro. Quelle in periferia: la stradella del Testaccio (strada 35, comincia a (-89, 163) in mezzo ai magazzini di Galba, a 380 m dalla strada più vicina); la strada 15 sull'Esquilino (finisce a (96, -77), 315 m dalla più vicina); la strada 29 presso Santa Maria Maggiore (180 m); la strada 6 sull'Alta Semita (213 m); la strada 7 nel Borgo (585 m, finisce al campanile di San Pietro); la strada 30 sull'Aventino (135 m, accanto a Santa Sabina); la strada 32 alla testata del ponte Neroniano (149 m). Le altre stanno nel centro (Foro, Velabro, teste dei ponti). Dove finissero davvero le vie minori le fonti lette non lo dicono; vanno guardate una per una (riserva 433).
- **Suolo di città (il battuto)**: nel 235 e nel 300 il battuto grigio-bruno copre larghe zone con pochissime case: Laterano e Sessoriano (settore 5), Celio sud fra porta Metronia e porta Latina (6), Caracalla e porta Appia (7), il piano fra Emporio, Testaccio e Aventino (8), il Gianicolo (10). La causa: la regola della veste (`VESTE_SUOLO_V`) somma le case fino a 65 m nei quattro versi e accende il battuto già con poche case attorno. Corretto in questo lavoro (punto C).

## I settori

Per ogni settore: che cosa c'è nel modello; che cosa le fonti lette dicono che ci fosse; che cosa manca o stona.

### 1. Porta Flaminia - porta Pinciana (Pincio, horti di Lucullo e degli Acili)
- **Modello.** 235: insulae fitte fin sotto il Pincio, gli horti col bosco, il mausoleo di Augusto in basso; fuori porta case sparse sulla Flaminia fino a 960 m. 300: le mura, 39 case fuori. 550 e 800: campi, rovine, bosco sugli horti.
- **Fonti lette.** Gli horti (Platner, già in `topografia-fonti.md`); il sepolcro di Bibulo e il mausoleo di Augusto. Nessun magazzino.
- **Manca o stona.** Le tombe lungo la Flaminia fuori porta (lavoro tombe e campagna). Il battuto copre bene: qui l'abitato è fitto.

### 2. Porta Pinciana - porta Salaria - porta Nomentana (horti Sallustiani)
- **Modello.** Gli horti Sallustiani a terrazze, le terme di Diocleziano dal 306, il sepolcro di Sulpicio Massimo fuori porta Salaria; case medie dentro, 35 case fuori (mediana 210 m dal muro).
- **Fonti lette.** Fuori porta Salaria un'iscrizione degli *horrea* (CIL VI 33747) «found outside porta Salaria, but not in situ» (Platner, Horrea Nervae): nessun posto.
- **Manca o stona.** Le necropoli della Salaria e della Nomentana (catacombe di Priscilla, Sant'Agnese: lavoro tombe e campagna). Nell'800 Sant'Agnese fuori le mura e i suoi monasteri non ci sono (fuori riquadro o non fatti: da verificare).

### 3. Porta Nomentana - Castra Praetoria - porta Tiburtina
- **Modello.** I Castra in tre tempi; dietro il muro un tratto delle mura serviane; case fitte fino a 35 m dal muro; 38 case fuori.
- **Fonti lette.** Platner, Castra Praetoria; Richmond. Nulla sui magazzini.
- **Manca o stona.** San Lorenzo fuori le mura e la sua necropoli (fuori riquadro: lavoro tombe e campagna).

### 4. Porta Tiburtina - porta Prenestina (Esquilino, horti Liciniani)
- **Modello.** Gli acquedotti in arcate fino a porta Maggiore, il tempio di Minerva Medica negli horti Liciniani, il sepolcro di Eurisace; poche case, molto battuto.
- **Fonti lette.** Platner: gli *horrea Chartaria* «near the temple of Tellus on the Esquiline» (posto vago, non dentro questo settore); gli *horrea Q. Tinei Sacerdotis* noti solo da un'iscrizione di San Martino ai Monti. Nessun posto preciso.
- **Manca o stona.** Il campo di sepolture dell'Esquilino fuori le mura serviane (non letto). Il battuto copriva il pianoro vuoto fra gli acquedotti (corretto, punto C).

### 5. Porta Prenestina - porta Asinaria (Laterano, Sessoriano)
- **Modello.** Il Sessoriano col circo Variano e l'anfiteatro Castrense, il Laterano dal 318, Santa Croce; pochissime case (158 nel settore, la metà del settore 1) su un grande piano di battuto.
- **Fonti lette.** Già in `topografia-fonti.md`: il Sessoriano è un palazzo imperiale con giardini; i Castra Nova degli *equites singulares* sotto il Laterano (Platner, nominati nella scheda) non sono disegnati.
- **Manca o stona.** I Castra Nova Equitum Singularium sotto la basilica, prima del 312 (lavoro caserme). Il battuto su un piano senza case (corretto, punto C).

### 6. Porta Asinaria - porta Metronia - porta Latina (Celio sud)
- **Modello.** Santo Stefano Rotondo dal 468, il sepolcro degli Scipioni; case fitte solo a nord-ovest, il resto vuoto con battuto.
- **Fonti lette.** Nessuna sui magazzini; i Cataloghi danno alla II regione 27 horrea, senza posto.
- **Manca o stona.** Le caserme del Celio (Castra Peregrina, la V coorte dei vigili: lavoro caserme). Battuto senza case (corretto).

### 7. Porta Latina - porta Appia - porta Ardeatina (terme di Caracalla)
- **Modello.** Le terme di Caracalla, il sepolcro degli Scipioni; poche case, molto battuto; fuori porta Appia case sparse fino a 760 m.
- **Fonti lette.** L'Appia fuori porta è la via delle tombe (Platner, già nominato in `topografia-fonti.md`, riserva 308); gli *horrea Nervae* «possibly on the via Ardeatina» (un'iscrizione sola).
- **Manca o stona.** Le tombe della via Appia fuori porta (lavoro tombe e campagna). Il battuto (corretto).

### 8. Porta Ostiense - Aventino - Testaccio - Emporio
- **Modello.** L'Emporio con la Porticus Aemilia, dietro di lei uno schema di quattro ali di celle (i magazzini di Galba, dentro lo stesso monumento), il Testaccio, la piramide; attorno insulae e case basse sparse su battuto. Fuori porta Ostiense case sparse.
- **Fonti lette.** Qui stanno quasi tutti i magazzini con un posto. Platner: gli *horrea Galbae* «between the south-west side of the Aventine and the Tiber», un rettangolo «on each side of the present Via Bodoni, about 200 metres long and 155 wide, enclosed by a wall», «divided symmetrically into sections separated by courts», tre cortili «surrounded by travertine colonnades, through which opened the chambers», e scavi più recenti che li estendono a nord-ovest oltre via Giovanni Branca e fino al fiume; costruiti «mostly in opus reticulatum»; il curatore è ancora nella *Notitia dignitatum* (V secolo). Gli *horrea Seiana*: muri «between the Via Giovanni Branca, the Via Beniamino Franklin and the Tiber», cioè «south of the Emporium and near the river». Gli *horrea Lolliana*: «on the bank of the Tiber», «probably in Region XIII with the others», senza posto. Gli *horrea Aniciana* (o *Anicetiana*): solo il nome nella XIII regione. La Marmorata: la banchina dei marmi a valle del lato ovest dell'Aventino. Lanciani (già letto): banchine lungo la riva per marmi, vino, olio, piombo, ceramica, legname. La XIII regione ha 35 horrea nella *Notitia*: seconda dopo la X (48). La carta di Testaccio di Commons (pianta marmorea sulle vie di oggi) mostra i magazzini di Galba come lunghi cortili perpendicolari alla Porticus, con file di celle da una parte e dall'altra.
- **Manca o stona.** I magazzini di Galba come edificio a sé, con i cortili porticati, le celle e il muro di cinta; i magazzini Seiani verso il fiume (fatti in questo lavoro, punto B); la stradella del Testaccio che comincia nel vuoto; case sparse e battuto nel piano dove le fonti mettono magazzini, non case.

### 9. Trastevere sud (porta Portuense)
- **Modello.** Fuori porta case sparse, gli horti di Cesare; la riva destra davanti all'Emporio vuota; 27 case fuori.
- **Fonti lette.** Platner, Horrea Lolliana: «cf. NS 1913, 117» propone la riva destra (lui preferisce la XIII). Nessun altro magazzino con posto. La riva dei buoi (le chiatte tirate) è nel modello.
- **Manca o stona.** Le banchine e i magazzini della riva destra (nessun posto nelle fonti lette); le necropoli della Portuense (lavoro tombe e campagna).

### 10. Trastevere nord (porta Aurelia - porta Settimiana, Gianicolo)
- **Modello.** Insulae fitte nella piana, il Gianicolo quasi vuoto; i mulini del 537 sotto ponte Aurelio.
- **Fonti lette.** Platner: le *cellae vinariae nova et Arruntiana*, un magazzino del vino scavato nel giardino della Farnesina, «just north of the line of the Aurelian wall» e «buried beneath its glacis», rettangolare, «the first story consisted of vaulted store-rooms and the second of a complex of courts surrounded by long porticoes»: finito sotto il terrapieno delle mura, quindi in uso fino al 271.
- **Manca o stona.** Le *cellae vinariae* (fatte in questo lavoro, punto B). Il battuto sul Gianicolo senza case (corretto).

### 11. Vaticano e Borgo
- **Modello.** San Pietro dal 333, il circo, la necropoli, il Borgo che cresce dal V secolo, le mura leonine; fuori, verso Monte Mario, campi.
- **Fonti lette.** Già in `topografia-fonti.md` (3 dicembre: circo, necropoli, via Cornelia).
- **Manca o stona.** Le tombe lungo la Trionfale e la Cornelia oltre la necropoli (lavoro tombe e campagna); i monasteri dell'VIII-IX secolo attorno a San Pietro ci sono.

### 12. Campo Marzio nord e la riva sinistra (porta Flaminia - ponte Elio)
- **Modello.** Il mausoleo di Augusto con gli obelischi, l'Ara Pacis, case fitte; la riva senza banchine.
- **Fonti lette.** Platner, Navalia: i cantieri delle navi da guerra in Campo Marzio, forse presso palazzo Farnese (Hülsen), o più a valle presso porta Trigemina; Lanciani: posterule e traghetti lungo il Campo Marzio. Nessuna forma.
- **Manca o stona.** I Navalia (posto incerto: non si mettono); gli approdi dei traghetti (Lanciani li nomina, senza misure).

## Magazzini (horrea) dalle fonti lette

| Magazzino | Posto nelle fonti lette | Forma | Nel modello (dopo questo lavoro) |
|---|---|---|---|
| Horrea Galbae (Galbana, Sulpicia) | Sì: ai due lati di via Bodoni, 200 x 155 m, e oltre | Tre cortili con colonnati di travertino, celle che si aprono sui portici, muro di cinta (Platner); pianta marmorea sulla carta di Testaccio | monumento `horreagalbae` |
| Horrea Seiana | Sì: fra via Branca, via Franklin e il Tevere | Non data | monumento `horreaseiana`, forma schema |
| Horrea Agrippiana | Sì: fra clivo della Vittoria e vico Tusco, al piede del Palatino | Cortile trapezio con celle di blocchi, piani di mattone sopra, semicolonne corinzie | non fatti (non è periferia; riserva 434) |
| Cellae vinariae nova et Arruntiana | Sì: giardino della Farnesina, sotto il terrapieno delle mura | Volte a pianterreno, cortili con portici lunghi sopra | monumento `cellaevinariae`, fino al 271 |
| Horrea Lolliana | Solo «on the bank of the Tiber», forse nella XIII | Frammento 51 della pianta marmorea (non guardato) | non messi |
| Horrea Aniciana / Anicetiana | Solo la regione (XIII) | — | non messi |
| Horrea Piperataria | Sotto la basilica di Massenzio | — | bruciati sotto Commodo, poi coperti dalla basilica: non nel periodo |
| Horrea Chartaria | «near the temple of Tellus on the Esquiline» | — | non messi (posto vago) |
| Horrea Ummidiana | iscrizione trovata a San Saba | — | non messi |
| Horrea Nervae | «possibly on the via Ardeatina» | — | non messi |
| Horrea Severiana (?) | Quirinale, ministero della Guerra (con il punto di domanda di Platner) | — | non messi |
| Gli altri 280 dei Cataloghi | Solo il numero per regione | — | si veda la decisione sui magazzini generici in fondo |

## Che cosa manca, per ordine d'importanza per un visitatore

| # | Che cosa | Fonte che lo colloca | Lavoro |
|---|---|---|---|
| 1 | I magazzini di Galba come edificio vero (tre cortili, celle, cinta) | Platner, Horrea Galbae; pianta marmorea | questo (fatto) |
| 2 | Le tombe lungo le vie fuori porta (Appia, Flaminia, Salaria, Nomentana, Portuense, Ostiense, Trionfale) | Platner, voci delle vie; riserva 308 | IN PARTE nel giro 3 (4 dicembre 2026): Appia, Latina, Flaminia e Salaria fuori porta hanno tombe generiche a istanze (279, schema detto nel piede; `modTombe` in `js/mura.js`) e il sepolcro di Lucilio Peto sulla Salaria; Nomentana, Portuense, Ostiense, Trionfale no (riserva 594) |
| 3 | Le banchine e i magazzini lungo la riva sinistra fra Emporio e porta Ostiense, compresi i Seiani | Platner, Horrea Seiana; Lanciani p. 510 | questo (Seiani fatti); il resto delle banchine: altro |
| 4 | Il suolo di città su piani senza case (Laterano, Celio sud, Caracalla, Gianicolo, Testaccio) | — (nessuna fonte dice che lì ci fosse costruito) | questo (corretto) |
| 5 | Le basiliche e i monasteri fuori le mura nei secoli tardi (San Lorenzo, Sant'Agnese, San Paolo c'è) | Liber Pontificalis (non riletto qui) | non fatto nel giro 3: fuori dal riquadro della scena o senza una pianta letta (riserva 595) |
| 6 | Le caserme della periferia (Castra Nova al Laterano, Castra Peregrina sul Celio, coorti dei vigili) | Platner (voci non lette in questo giro) | lette nel giro 3 (Castra Peregrina, Equitum Singularium, Misenatium, Ravennatium): posto vago o forma non data, non messe; la voce dei vigili non raggiunta (riserva 596) |
| 7 | La Marmorata con i blocchi di marmo sulla riva | Platner, Marmorata; Lanciani pp. 525 e 530 | fatto nel giro 3: trenta blocchi fermi fra il portico e la banchina, numero e misure schema (`marmorata`; riserva 597) |
| 8 | Le cellae vinariae di Trastevere | Platner, Cellae vinariae | questo (fatto) |
| 9 | I magazzini Agrippiani al Foro Boario | Platner, Horrea Agrippiana | provati nel giro 3 e tolti: il loro posto toglie un lotto e sposta il rango d'abbandono delle case (riserva 434) |
| 10 | Le strade che finiscono nel nulla in periferia (stradella del Testaccio, Esquilino, Alta Semita, Borgo) | — | altro (tracciati da verificare) |
| 11 | I Navalia | Platner: posto incerto | nessun posto nelle fonti lette |
| 12 | Gli horrea Lolliana e gli altri dei Cataloghi | Solo la regione | nessun posto nelle fonti lette |

## I magazzini generici (decisione)

I Cataloghi contano 290 horrea in tutta la città (somma delle regioni 335), da 16 a 48 per regione, senza posto e senza misura: la X (Palatino) ne ha 48, la XIII (Aventino) 35, la II, la XII 27, la VII, la IX 25. Che cosa fosse un *horreum* nei Cataloghi è discusso come per le *insulae*: il numero alto del Palatino, tutto palazzo, dice che non sono tutti grandi magazzini come quelli di Galba (lettura nostra). Per questo **non si trasforma nessun isolato in magazzino generico**: la fonte dà il numero, non la forma né la grandezza, e un magazzino grande al posto di una casa sarebbe un'invenzione. Il piede lo dice. Se in futuro si trova una fonte che dia forma e grandezza dei magazzini di quartiere, la scelta va rifatta.

## Fonti non lette

Le voci di Platner «Horrea Lolliana», «Statio Annonae», «Forum Pistorum» come pagine proprie (404 coi nomi provati); il frammento 51 della pianta marmorea; Rickman, *Roman Granaries and Store Buildings* (1971); Gatti 1934 sugli horrea della XIII regione; Richmond sullo spazio dietro le mura; Cassiodoro VIII 29-30 (letto: riguarda Parma, non Roma); Plinio XXXVI 104-108 (non aperto); il progetto di Stanford sulla pianta marmorea (non provato).
