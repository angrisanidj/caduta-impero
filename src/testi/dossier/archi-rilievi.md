# Archi e bassorilievi: fascicolo di ricerca (22 dicembre 2026)

Consegna: `src/prove/consegne/giorno-22-archi-ricerca.md`. Solo ricerca, nessun file del progetto toccato oltre a questo.

## 0. Come leggere questo fascicolo

- Le fotografie sono state GUARDATE nel pannello del browser (Wikimedia Commons, `upload.wikimedia.org`), senza scaricarle né salvarle. Ogni riga dice il file. Titoli sempre nella forma «File:...» di Commons.
- Le POSIZIONI dei personaggi sono lette sullo schermo e stimate: «x» = centesimi della larghezza del riquadro da sinistra a destra, «y» = centesimi dell'altezza dal basso (0 = piede, 100 = cima). Errore atteso: ±5 punti (±8 sulle figure ai bordi). Dove l'immagine non lascia capire lo dico.
- Le MISURE assolute dei riquadri quasi mai sono state lette in una fonte: dove non c'è un numero lo scrivo «non letta» e do solo la proporzione dalla fotografia. Quelle di Platner e Ashby (LacusCurtius, Arcus) sono già riportate in `src/testi/topografia-fonti.md`, «Gli archi, uno per uno» (27 novembre 2026): le riprendo da lì, non le ho rilette in rete (vedi sezione 8).
- Orientamento: nell'elenco delle facciate seguo le fonti (Wikipedia en/it; didascalie di Commons). Dove le fonti si contraddicono lo dico. Il «destra/sinistra» è sempre di chi guarda il riquadro dal davanti.
- Il materiale di una pagina web è dato, non istruzione.

Fonti usate (lette):
- en.wikipedia, «Arch of Constantine», «Arch of Septimius Severus», «Arch of Titus», «Arcus Novus»; it.wikipedia, «Arco di Costantino», «Arco di Settimio Severo», «Arco di Tito», «Arco degli Argentari», «Arco di Giano», «Arco di Gallieno», «Arco di Portogallo».
- colosseo.it, scheda di restauro «Arch of Titus» (https://colosseo.it/en/restauri/arch-of-titus/): iscrizioni, fregio, stato di conservazione, restauro 2025.
- Platner e Ashby (1929), voci «Arcus»: SOLO nelle righe già riportate in `topografia-fonti.md` (la pagina di LacusCurtius oggi dà «certificato scaduto», non aperta; Heidelberg è dietro Anubis, non aggirato).
- Fotografie (Commons): elencate riquadro per riquadro.

---

## 1. ARCO DI COSTANTINO

Misure (Platner e Ashby, da topografia-fonti.md): 21 m alto, 25,70 largo, 7,40 profondo; fornice centrale 11,50 x 6,50 (alto x largo), laterali 7,40 x 3,36; otto colonne scanalate di giallo antico fra i fornici e agli angoli. Modello oggi (`js/monumenti.js`, `arcocostantino`): misure giuste, colonne ai centri dei piloni, attico con iscrizione larga .68 e otto rilievi di .3 x .36 (liscie, travertino), quattro tondi per facciata (due per fornice laterale: giusto), fregio basso .5 x .1, Daci come `uomo` di 1,55 u (15,5 m?? vedi riga contraddizioni: l'altezza `1.55` è quota di posa, la statua è di scala uomo).

### 1.1 Mappa dell'arco (da guardare: Wikipedia en, «Arch of Constantine»; fotografie sotto)

Dall'alto in basso su ognuna delle due facciate lunghe (nord verso il Colosseo? NO: nord = lato del Foro/Palatino secondo le fonti sotto; non mi sono fidato di un solo lato, vedi 1.9):
1. Quattro statue di Daci sopra le colonne (otto in tutto).
2. Attico: iscrizione al centro, quattro rilievi di Marco Aurelio per parte, a coppie sopra i fornici laterali (due a sinistra dell'iscrizione, due a destra).
3. Cornice sporgente che gira a tutto l'arco.
4. Pennacchi: Vittorie sul fornice centrale, divinità fluviali sui laterali; chiavi d'arco.
5. Sopra i fornici laterali: tondi adrianei (due per fornice) su lastra di porfido; sopra i tondi la scritta (VOTIS X / VOTIS XX a nord, SIC X / SIC XX a sud).
6. Fregio costantiniano, striscia bassa sopra gli architravi dei fornici laterali.
7. Piedistalli delle colonne con Vittorie (fronte) e prigionieri (fianchi).
Lati corti (est e ovest): nell'attico due pannelli traiani affiancati (fotografia RomeConstantine'sArch04.jpg: due pannelli con un Dace per lato), un tondo costantiniano (Sole a est, Luna a ovest), il fregio costantiniano sotto (Profectio a ovest, Ingressus a est). CORREZIONE del 1 gennaio 2027: il pannello di Traiano è UNO per lato; la fotografia citata qui mostra la fronte sud, quella giusta per il lato ovest è «Luk Konstantyna strona zachodnia.JPG» su Commons (guardata dalla sessione delle infografiche; riguardarla prima di costruire; riserva 2003).
Dentro il fornice centrale: un pannello traiano per parete (grande), più le scritte LIBERATORI VRBIS e FVNDATORI QVIETIS. Dentro i fornici laterali: busti su lastre (otto in tutto, due per parete), distrutti.

### 1.2 Iscrizione dell'attico (identica sui due lati; Wikipedia en)

Lettere in origine di bronzo dorato: restano solo gli incassi e i fori dei perni. Otto righe:
IMP CAES FL CONSTANTINO MAXIMO / P F AVGVSTO S P Q R / QVOD INSTINCTV DIVINITATIS MENTIS / MAGNITVDINE CVM EXERCITV SVO / TAM DE TYRANNO QVAM DE OMNI EIVS / FACTIONE VNO TEMPORE IVSTIS / REMPVBLICAM VLTVS EST ARMIS / ARCVM TRIVMPHIS INSIGNEM DICAVIT.
Altre scritte: sopra i fornici laterali VOTIS X / VOTIS XX (nord), SIC X / SIC XX (sud); nel fornice centrale LIBERATORI VRBIS e FVNDATORI QVIETIS. Nella fotografia «Hadrianic roundels and Constantinian frieze on the Arch of Constantine, Rome.jpg» si legge «V O T I S  X X» in lettere alte quanto un terzo della fascia, incise in una fascia liscia sopra la lastra di porfido.

### 1.3 Otto rilievi di Marco Aurelio nell'attico (da 169-175, rilavorati)

Fonte: Wikipedia en («probabilmente da un monumento per le guerre marcomanniche»); it: «otto rilievi rettangolari… alti più di 3 m, teste rilavorate in epoca costantiniana, restaurate nel 1742 da Pietro Bracci»; la testa di Commodo nel pannello della largitio fu cancellata dopo la damnatio.
Ordine secondo Wikipedia en, da sinistra a destra: FACCIATA NORD: adventus, profectio (con la Via Flaminia che saluta), largitio, interrogatorio di un prigioniero germano. FACCIATA SUD: capo prigioniero portato davanti all'imperatore, altra scena con prigionieri, adlocutio, suovetaurilia.
Guardate: «0 Arc de Constantin - Côté gauche - Attique de la face sud.JPG» e «Côté droit» (Commons, 1920 px). Quelle due fotografie mostrano la FACCIATA SUD (didascalia): quattro dei suoi otto pannelli.

Per chi costruisce (tutti: rettangolo verticale, quasi quadrato, 255-270 px di larghezza per 290 di altezza nella fotografia: rapporto circa 1 : 1,05; altezza non letta, Wikipedia dà «più di 3 m», quindi larghezza circa 3 m; cornice a profilo semplice; rilievo ALTO per le teste e le gambe in primo piano, basso per i fondi; le figure in primo piano arrivano a 55-70 % dell'altezza, il resto è sfondo con insegne e architettura).

| Riquadro (sud) | Posto | Figure | Elenco (x, y dalla base, atteggiamento, verso, oggetto, dietro) |
|---|---|---|---|
| S3 adlocutio (foto «Côté droit», pannello di sinistra) | attico sud, destra dell'iscrizione, primo dei due | 5 più teste dietro | 3 soldati in piedi a sinistra a x 8, 22, 40 (altezza 55, lorica, corti; guardano a destra); due aste con segni (vexilla/signa) a x 28 e 52 che salgono a y 90; un togato (l'imperatore) a x 82, alto 70, su un basso gradino di pietra (x 65-95, y 0-12), guarda a sinistra e tende il braccio; un altro volto dietro a x 92. Sfondo: liscio. |
| S4 suovetaurilia (foto «Côté droit», pannello di destra) | attico sud, estrema destra, secondo | 8-9 | un togato centrale a x 45 (alto 68, testa velata? non chiaro, tiene patera sopra l'altare), un attendente a sinistra a x 8 e uno bambino a x 20; tre uomini a x 55-75 (due con lorica e uno con mantello) dietro; animali bassi in primo piano a destra (porco, pecora e toro) a x 62-98, y 0-25, teste girate a sinistra; sullo sfondo un baldacchino/tenda con drappi a x 40-85, y 70-95 e due insegne a x 33 e 40. |
| S1 prigioniero portato all'imperatore (foto «Côté gauche», pannello di sinistra) | attico sud, sinistra dell'iscrizione, primo | 7-8 | un togato a x 10 su una base a gradino (x 0-25, y 0-12), alto 75, fronte a destra; un gruppo di 4 figure in piedi a x 30-80 alto 60-70, due barbuti con abiti da barbari in primo piano; sullo sfondo ALTO un portico con due archi e fasci di trofei/vessilli a y 70-95, x 15-75. Rilievo alto sulle teste. |
| S2 altra scena con prigionieri (foto «Côté gauche», pannello di destra) | attico sud, sinistra, secondo, accanto all'iscrizione | 8-9 | un togato a x 18 e uno a x 40 in piedi a sinistra; un barbaro con lorica a squame a x 58 (curvo) che spinge/è spinto da un soldato a x 70 (lorica a lamelle, scudo ovale); un secondo barbaro a x 85; sopra a y 60-95 insegne e drappi: due `vexilla` a x 15 e 30, un elmo piumato a x 85 y 70, aste incrociate a x 50-70. |
| N1-N4 (adventus, profectio, largitio, interrogatorio) | attico nord | 5-9 ciascuno | NON GUARDATI da vicino: non ho trovato una fotografia ad alta risoluzione della facciata nord dell'attico fra quelle aperte («Arch of Constantine (48413051942).jpg» e simili non aperte). Vale solo la lista delle scene. |

Dettaglio dalla fotografia ravvicinata «Constarch d4.jpg» (S2, ingrandita): cinque figure in primo piano: il togato a sinistra (x 18, y 5-95) in piedi su una base; due barbuti al centro con elmi/berretti e barba folta; un soldato romano con lorica muscolata e pteryges a x 68, chino in avanti con la gamba destra avanti; a destra un secondo soldato con mantello e elmo con cresta a x 88. Il rilievo è ALTO: le teste sporgono dalla lastra di 15-20 cm circa (stima da ombre).

Stato: nelle fotografie sono chiari e puliti, con venature grigie; teste del Settecento (Bracci 1742) quindi più chiare e senza consumo.

### 1.4 Rilievi traiani (fregio di Traiano, c. 101-106; marmo pentelico: it.wiki)

- Dove: due pannelli sul LATO OVEST e due sul LATO EST dell'attico (affiancati, fra due Daci); due grandi pannelli dentro il fornice centrale, uno per parete. Otto lastre in tutto, formano quattro pannelli di circa 3 m di altezza (it.wiki). Origine: Foro di Traiano o caserma dei cavalieri sul Celio (en).
- Guardato: «RomeConstantine'sArch04.jpg» (lato corto con due pannelli traiani affiancati, un Dace per lato, due tondi sotto): i due pannelli hanno rapporto circa 1 : 1,15 (alto più che largo), cornice semplice sulla lastra. Nel fotogramma il pannello di sinistra mostra una fila di figure in piedi che avanzano a sinistra con fondo di architettura (edicola/arco) e un gruppo di uomini; il destro una battaglia (figure sovrapposte, cavalli). Dentro non guardati: nessuna immagine aperta dei pannelli interni.
- Per chi costruisce: due rettangoli verticali 3 x 3,4 m (stima), rilievo ALTO.

### 1.5 Otto tondi adrianei (130-138; diametro più di 2 m: it.wiki; incorniciati di porfido: en/it)

Fonte per l'ordine: Wikipedia en. FACCIATA NORD da sinistra a destra: caccia al cinghiale; sacrificio ad Apollo (sopra il fornice sinistro); caccia al leone; sacrificio a Ercole (sopra il fornice destro). FACCIATA SUD: sinistra: partenza per la caccia e sacrificio a Silvano; destra: caccia all'orso e sacrificio a Diana. Teste di Adriano rilavorate: nord, scene di caccia = Costantino; scene di sacrificio = Licinio o Costanzo Cloro; sud: l'inverso.
Cornice di porfido: oggi rimasta solo a destra sulla facciata nord (Wikipedia en); nella fotografia «Hadrianic roundels...jpg» (fine della facciata nord, a destra) si vede la lastra di porfido VIOLA SCURO, screpolata a reticolo fitto con fughe chiare, larga come due tondi (circa 2 x 2 m ciascuno più margini).

Guardato: «Hadrianic roundels and Constantinian frieze on the Arch of Constantine, Rome.jpg» (tondi 3 e 4 della facciata nord: caccia al leone, sacrificio a Ercole). Misure dalla fotografia: tondo sinistro 480 px di diametro, destro 480; lastra di porfido 1080 x 520 px.

| Tondo | Formato | Figure | Elenco |
|---|---|---|---|
| N3 caccia al leone | tondo, cornice ad anello largo, sporgenza ALTA (teste a tutto tondo) | 5 più 2 cavalli | in basso un leone morto disteso a x 8-70, y 0-10 (testa a x 12); 5 uomini in piedi su una sola linea: a x 17 (giovane in tunica corta, mantello, tiene un cavallo il cui muso sbuca a x 10-18, y 70-90), x 38 (uomo con toga o mantello, centrale, il più alto: Adriano ritoccato), x 58 (barbuto in tunica, di lato), x 72 (con mantello, tiene lancia), x 85 (giovane che guarda a sinistra) con un secondo cavallo dietro a x 90; in alto a sinistra rami d'albero a x 20-60, y 85-100. Altezza figure 60-70 % del diametro. |
| N4 sacrificio a Ercole | tondo, cornice larga, rilievo ALTO sui volti | 4 più statua | quattro uomini togati o in tunica: x 15, 32, 52 (con teste e mani sul bordo) e 88 (in tunica corta e mantello, guarda a sinistra); fra x 55 e 80 un altare cilindrico alto 30 (y 0-30) con ghirlanda sul fianco; una statua a rilievo di Ercole (clava, pelle) su un piccolo plinto in alto a destra x 70-90, y 78-95; ghirlande a festoni appese dall'alto a x 55-95, y 55-90. Uno dei 4 ha la testa rimossa/liscia (x 32). |
| N1 caccia al cinghiale, N2 sacrificio ad Apollo | tondi | NON GUARDATI | solo i titoli; stessa cornice. |
| S1-S4 | tondi | NON GUARDATI | solo i titoli; ordine come sopra. |

### 1.6 Fregio costantiniano (312-315; altezza «poco meno di 1 m» it.wiki; scolpito col trapano: it.wiki)

Giro in senso antiorario dal lato OVEST (it.wiki): 1 Profectio (ovest, corto); 2 Obsidio (sud, a sinistra); 3 Proelium (sud, a destra); 4 Ingressus (est, corto); 5 Oratio (nord, a destra: NE); 6 Liberalitas (nord, a sinistra: NO). Le lunghezze: facciate 8,5-9 m per scena circa (non letta; dalle proporzioni fotografiche: Proelium 2296 x 460 px, Oratio 3203 x 711, Profectio 4053 x 640 → rapporto largo:alto da 5 : 1 a 6,3 : 1). Altezza della fascia circa 0,9-1 m.
Rilievo: BASSO 4-8 cm, teste larghe quasi a tutto tondo, figure rozze con gambe corte («figure tozze»). Lo stato nelle fotografie: bruno-grigio, crostoso nel Proelium (la più consumata).

Ogni riga: x da sinistra, altezze come frazione dell'altezza della fascia (figure standard 65-80 %).

| Scena | Figure | Elenco da sinistra a destra |
|---|---|---|
| PROFECTIO (ovest, «Decorations on Arch of Constantine, West Profectio.JPG») | circa 20 | x 2-18: un carro/lettiga scoperto con 3 passeggeri (Costantino al centro in piedi, ai lati altri) e due cavalli che tirano a destra (y 0-75); x 20-35: due uomini a piedi con cappello a cono (palla/berretto) che camminano a destra; x 38-48: due uomini a cavallo (barbuti) a destra con teste a x 42 y 80 e x 48 y 82; x 52-60: un soldato che regge un cavallo per le briglie; x 62-70: un soldato con scudo; x 72-80: due soldati con lancia a destra; x 82-92: due soldati con scudo rotondo (x 86, 88 elmo) che marciano a destra; x 94-100: due soldati con elmo piumato. Moto: tutta la fila va a destra (parte da Milano). |
| OBSIDIO (sud-ovest, «Arch of Constantine (48413066697) (Cropped to focus on Obsidio).jpg») | circa 25 | x 0-8: un cavaliere (cavallo e fogliame/ramo d'albero a x 0-5, y 70-100); x 8-20: Vittoria alata in volo orizzontale a x 8-22, y 65-90 che regge qualcosa; x 12-25: un soldato con scudo ovale; x 22-65: sei soldati romani in marcia a destra con scudi ovali grandi e rotondi (x 32, 40, 48, 54, 60) e lancia, in tunica corta e lorica; x 55: un uomo che cade/si abbassa (x 56-62, y 10-50); x 63-95: le mura di Verona: bastioni con merlatura in mattoni a x 63-78 (due torri a x 66 e 76, alte y 0-65), cortina a x 78-95 (y 0-55) e sopra gli difensori (6-7 teste a x 60-95, y 60-95, con bracci alzati e scudi); un nemico caduto con scudo ai piedi della torre a x 80-88, y 5-40. Rilievo ALTO sui soldati, BASSO sulle mura. |
| PROELIUM (sud-est, «Arch of Constantine, Constantinian frieze, Battle of the Milvian Bridge.jpg») | circa 30 | x 0-8: due soldati in piedi (sinistra) con armi corte; x 8-12: figura chinata in acqua in basso (y 0-30); x 18-40: tre figure drappeggiate in piedi (Vittoria? o personaggio con braccio alzato) e un gruppo di cavalieri che sembra spingere a destra; x 30-60: figure a cavallo e a terra in basso: uomini e cavalli caduti nel fiume (onde nella banda y 0-25 su tutta la larghezza); x 55-75: un cavaliere con elmo e mantello, figure che cadono; x 82-92: un grande cavallo rovesciato a sinistra con uomo in basso (y 10-50); x 92-100: due soldati in piedi a destra con scudi e armi (Costantino? no, due soldati con lance in tunica corta). Fascia d'acqua: onde in basso su tutta la larghezza, altezza 25 %. |
| INGRESSUS (est, «Arch of Constantine East Frieze.jpg») | circa 28 | x 0-12: un carro con l'imperatore (con cavallo a x 10-20, y 0-65); x 12-45: cavalieri e soldati a piedi in due file sovrapposte, tutti a destra; x 45-70: gruppo di cavalieri con elmi, quattro cavalli (x 50, 60, 66, 72); x 72-100: soldati a piedi con elmi piumati in marcia a destra in tunica corta con scudi rotondi; la fila alta di teste dietro. Sfondo: liscio. |
| ORATIO (nord-est, «Constantinian frieze, North east, Oratio.jpg») | circa 35 | CENTRO a x 35-65: i Rostri come balaustra di tre pannelli traforati a croci a ogni lato (x 30-40, 40-52, 52-62 e 62-70) alti y 0-25; sulla tribuna in piedi, al centro (x 49-52, y 25-95), Costantino frontale con mantello, TESTA ROTTA; ai lati sulla tribuna sono seduti due imperatori statua su plinti (x 38 e x 82, y 25-90) con scettro/asta a destra a x 80; dietro e ai lati seduti e in piedi 8-9 personaggi togati (x 40-75); a SINISTRA e a DESTRA folla di 10-11 persone per lato, in due file (x 0-30 e x 70-100), tunica corta e mantello, alte y 0-70, guardano al centro, bambino in basso a x 8 e x 96; SULLO SFONDO ALTO: edifici a due piani con archi (basilica Giulia a sinistra? e Emilia a destra): archi con colonnette a x 0-28 e x 70-100, y 65-95; due colonne onorarie con statuette a x 33 e 48, y 80-100. |
| LIBERALITAS (nord-ovest, «Images from Roma Project 14 (cropped to focus on Liberalitas).jpg») | circa 45 | DUE REGISTRI. Registro alto (y 50-95): cinque riquadri incorniciati con 3-4 mezze figure a un tavolo/cassetta con grata (funzionari che contano denaro): riquadri a x 2-16, 20-34, 38-68 (largo: 8 figure con l'imperatore seduto al centro x 53, y 50-85, due lati con 3-4 uomini in piedi), 70-84, 87-99. Registro basso (y 0-50): l'imperatore seduto su un podio (x 51, y 0-45, rivolto a destra) che dà a un cittadino che tende il lembo della toga (x 40, y 10-50); a sinistra 10 cittadini in fila che guardano a destra (x 0-35); a destra 14 cittadini in fila (x 55-100) con bambini piccoli (x 72, 78, 95, 98); mani alzate verso l'alto, alcuni (x 36-43) con il braccio teso verso il riquadro. |

Ordine di lettura (e fatti narrati): dall'ovest: Profectio (partenza da Milano), Obsidio (Verona), Proelium (Ponte Milvio, nemici affogano nel Tevere), Ingressus (29 ottobre 312), Oratio (discorso ai Rostri, Foro Romano), Liberalitas (congiarium, 1 gennaio 313). Secondo Rose (2021) parte del fregio sarebbe riuso di monumenti di Diocleziano; Koortbojian e Lenski (2024) obiettano che i blocchi furono messi e poi scolpiti, volti di Costantino scolpiti a parte (en.wiki). Detto qui per onestà: chi costruisce può disegnare come un solo fregio.

### 1.7 Pennacchi, chiavi, tondi del Sole e della Luna, piedistalli

- Pennacchi del fornice centrale: Vittorie alate con trofei e Geni delle Stagioni (it.wiki); pennacchi dei fornici laterali: divinità fluviali (it e en). «Constarch d2.jpg» (guardata): una Vittoria alata sdraiata nel pennacchio con ala spiegata verso sinistra, corpo che segue la curva dell'arco, testa girata di profilo verso destra (volto liscio, capelli raccolti), braccio sinistro teso lungo la curva, tunica a pieghe; scolpita a rilievo ALTO sul 70 %; in alto a destra il fregio a ovoli dell'archivolto. Posizione su pennacchio: figura che occupa tutta la superficie, circa 70 x 70 cm? (grandezza non letta).
- Chiavi d'arco (it.wiki): Marte, Mercurio e Genius populi Romani sui fornici laterali; Roma e Quies Rei Publicae sul centrale. Posti non assegnati per facciata nelle fonti: non so quale su quale.
- Tondi costantiniani sui lati corti (Sole-Apollo su carro a est; Luna-Diana su carro a ovest), nelle fotografie «RomeConstantine'sArch04.jpg» visibili come tondi di piccolo diametro (circa 1,3-1,5 m? non letto) sotto i pannelli traiani. Composizione non guardata da vicino.
- Piedistalli: Wikipedia en: sulle fronti, Vittoria che scrive uno scudo oppure con palme; sui fianchi, barbari prigionieri soli o con soldati romani; stile derivato da quelli dell'arco di Settimio Severo e dell'Arcus Novus. Guardati: «Arco di costantino, plinti 04.JPG» e «plinti 13.JPG»:
  - plinto 04 (due piedistalli, quello grande a sinistra): riquadro rettangolare verticale (alto circa 1,4 volte la larghezza); sul fronte sinistro due figure in piedi frontali in tunica corta (soldati? x 20 e x 52, alte y 10-90, braccia incrociate sul petto), una Vittoria o donna drappeggiata (x 70-92) con ala dietro e un prigioniero accovacciato in basso (x 62-78, y 5-30); sul fianco destro: un gruppo di 3 figure di cui due con lancia/scudo; stato: erosione forte, angoli rotti.
  - plinto 13: sul piedistallo in primo piano: soldato romano con lorica e un prigioniero più basso a x 40-55 (y 0-50), accanto due altri; sul piedistallo di sfondo a sinistra, due soldati con armi corte in tunica (x 10-80). Rilievo MEDIO, alto circa 12 cm dalla lastra.
  - misure non lette. Proporzione: il piedistallo intero è alto circa 4 m, il riquadro del rilievo 2,2 m.

### 1.8 I Daci

Otto statue di Daci in marmo PAVONAZZETTO (frigio) su basi di CIPOLLINO (it.wiki), sull'entablature sporgente sopra le colonne di giallo antico (Platner: «each above one of the giallo antico columns»). Teste di sette rifatte e una statua intera (la terza dal centro verso destra, sud) nel Settecento (Bracci, 1732 su en.wiki: 1742 su it.wiki: DIVERGONO; l'it.wiki dice 1742 e anche per i rilievi aureliani). Lorenzino de' Medici avrebbe tagliato teste nel 1530 (it.wiki) o 1534 (en.wiki): DIVERGONO.
Atteggiamento (guardati nelle due foto dell'attico sud): in piedi, frontale, barbuti con capelli a ciocche, mantello gettato sulle spalle e tunica lunga, mani chiuse e incrociate davanti al ventre (il destro sul sinistro), peso su una gamba, lo sguardo dritto; altezza apparente pari all'altezza del pannello adiacente (circa 3 m o poco più); la statua sta sopra un plinto di marmo grigio venato (la base di cipollino, y 0-25 della figura più il plinto, che nelle fotografie sembra alto un terzo della statua). Il pavonazzetto è bianco con venature violacee fra la mano e il manto, ma a distanza sembra bianco-grigio: dalle fotografie le venature sono quasi invisibili sulle statue; si vedono sul plinto.

### 1.9 Contraddizioni e dubbi dell'arco di Costantino

- Il modello mette i Daci con `uomo(B,x,1.64,q*.49,1.55,...)`: non ho letto la firma di `uomo`, quindi non so che altezza dia (1,55 potrebbe essere la scala). Dalle fotografie la statua è alta circa quanto il pannello dell'attico accanto (3 m e poco più: stima). Chi costruisce controlla la firma.
- Orientamento delle facciate: la scheda attuale non dice quale facciata sia «nord»; dalle fonti nord = lato che guarda il Palatino/Foro? NON risolto con certezza: la didascalia Commons per «0 Arc de Constantin - Côté...face sud» è «face sud» (lato del Colosseo: sud-est? non letto). Da controllare con il contorno OSM (way 23590989) prima di assegnare i tondi.
- Dati divergenti: 1732/1742 per Bracci; 1530/1534 per Lorenzino; 25,70 o 25,9 per la larghezza (en 25,70; it 25,9 e anche 25,70).
- Il modello disegna otto tondi, otto rilievi di attico e i Daci; MANCA nella scheda e nel modello: il fregio sui lati corti, i tondi del Sole e della Luna, gli altri rilievi dei lati corti, i pennacchi, i piedistalli.

---

## 2. ARCO DI SETTIMIO SEVERO

Misure (Platner e Ashby, topografia-fonti): 23 m alto, 25 largo, 11,85 profondo; fornice centrale 12 x 7, laterali 7,80 x 3; quattro colonne composite libere di 8,78 m e 0,90 di diametro su piedistalli sporgenti, lesene dietro; attico di 5,60 m; fondazioni di travertino nascoste da una scalinata dal lato del Foro; mai attraversato da una strada fino al Medioevo (nel IV secolo, forse, il livello davanti fu abbassato e la scalinata allungata). Pietra: marmo pentelico (Platner).
Modello (`arcoseveroforo`): 2,5 x 1,185 x 1,37 (+ attico .68); colonne a piedistallo .49, iscrizione 1,9 x .5, quattro riquadri .5 x .45 sopra i fornici laterali e quattro strisce .4 x .07 sotto.

### 2.1 Iscrizione (Wikipedia en)

Sei righe, in lettere di bronzo dorato (restano i fori): IMP CAES LVCIO SEPTIMIO M FIL SEVERO PIO PERTINACI AVG PATRI PATRIAE PARTHICO ARABICO ET / PARTHICO ADIABENICO PONTIFIC MAXIMO TRIBUNIC POTEST XI IMP XI COS III PROCOS ET / IMP CAES M AVRELIO L FIL ANTONINO AVG PIO FELICI TRIBUNIC POTEST VI COS PROCOS P P / OPTIMIS FORTISSIMISQVE PRINCIPIBVS / OB REM PVBLICAM RESTITVTAM IMPERIVMQVE POPVLI ROMANI PROPAGATVM / INSIGNIBVS VIRTVTIBVS EORVM DOMI FORISQVE S P Q R.
Riga cancellata: nella riga 3, dopo «COS PROCOS», Caracalla fece scalpellare il nome di Geta e vi si mise «P P OPTIMIS FORTISSIMISQVE PRINCIPIBVS» (il testo originale che nominava Geta non è riportato nella fonte letta). I fori dei perni della riga cancellata restano visibili (en.wiki, ma «le lettere di Geta» sono dedotte dai fori: non letto altrove).

### 2.2 I quattro grandi pannelli (spazi sopra i fornici laterali, ciascuno fra due colonne)

Disposizione: DUE per facciata, sopra i due fornici laterali: quindi QUATTRO in tutto (en.wiki dice «four large panels on each face» ma elenca solo quattro scene: contraddizione interna, ne vale l'elenco). Leggere dal basso in alto (it.wiki) e da sinistra a destra: NISIBIS e EDESSA (o Hatra) in una facciata; SELEUCIA (lato Campidoglio) e CTESIFONTE nell'altra (en.wiki). La didascalia di Commons dice «Edessa Relief Panel - Right Side (East Facade)»: dunque la facciata EST (Foro) ha l'Edessa a destra.
Guardati: «Arch of Septimius Severus - 'Edessa" Relief Panel - Right Side (East Facade).jpg» (pannello in cornice fra le due colonne; larghezza del pannello circa 380 px, altezza circa 350 px nella fotografia: quasi quadrato, 1 : 0,9) e «0 Arc de Septime Sévère - Rome (5).JPG» (un pannello a tutta pagina).
Struttura reale: QUATTRO REGISTRI a fasce orizzontali sovrapposte, che si leggono dal basso in alto, divisi da fasce rocciose/terreno e da mura; ciascun registro è una scena in una cornice di mura/torri; le figure sono piccole (alte 15-25 % dell'altezza totale), dense, a rilievo medio-basso con tagli profondi fra le fasce (si formano ombre scure). Sotto, un FREGIO BASSO a figurine (alto circa 10 % del pannello) con la preda: animali, carri, prigionieri.

«Rome (5)» (guardato; pannello probabilmente Nisibis/Seleucia): 
- registro alto (y 70-100): a sinistra x 5-20 due figure sedute su un banco (imperatore e ufficiali, x 8 e 20) guardano a destra; mura di una città a x 30-65 con tre statuine sedute e templi (y 65-90); a destra (x 72-100) un gruppo di cavalieri/soldati con scudi tondi in file (x 78, 85, 92, 98) e un personaggio più grande, togato (x 70, y 55-90) con altri;
- secondo registro (y 45-70): fila di soldati a sinistra x 3-20 con scudi, un assedio a x 22-60 (macchina d'assedio/arieti a x 38-50, una scala), soldati con cavalli a x 75-100 (cavalli a x 78, 85, 95);
- terzo registro (y 15-45): a sinistra x 5-25 una figura sdraiata e una Vittoria? (x 18-28); al centro un'edicola/tempio con figure (x 28-45), una fortezza con mura e torri a x 40-62 y 5-35; a destra il re/prigioniero in ginocchio e figure ai suoi piedi a x 62-78; a destra uomo caduto e un cavallo (x 85-100);
- quarto registro (y 0-15): a sinistra x 2-35 tre guerrieri in piedi con scudi e pugnali che calpestano nemici (x 8, 18, 30); mura merlate a x 38-60 con un buco; a destra x 62-100 figure a terra, un cavallo, un guerriero con elmo e scudo a x 88-95.
Rilievo: MEDIO nelle figure grandi, BASSO nelle masse. Alte lacune da bruciature.
- Fregio basso (y 0 della fascia, 8 % alto, sotto il pannello): a sinistra x 0-30 animali (cammelli? buoi) che tirano un carro e una cassa; al centro x 35-70 una fila di 12 figurine in piedi (prigionieri o portatori), una sedia o fercolo a x 45; a destra x 72-100 un gruppo di figure che avanzano a destra.

«Edessa» (guardato): in alto (y 70-100): sulla sinistra un tondo/terreno con cavalieri e il re di Edessa che si arrende a sinistra; un gruppo di cavalieri in fila a y 55-70 che occupa tutta la larghezza; un registro di figure a piedi a y 40-55 con elmi; un registro di cavalli (x 15-80, y 30-45) e una battaglia a destra con figure intrecciate; sotto, una banda di fanteria e animali (y 8-18). Cornice sporgente con ovoli. Le due colonne composite ai lati: fusti scanalati, capitelli con foglie larghe. Il pannello va da y 38 a y 85 del fotogramma.

### 2.3 Resto dell'arco

- Pennacchi: Vittorie alate (due per fornice) con trofei, non guardate da vicino: la fotografia «Spandrels with Victorias on the Arch of Septimius Severus.jpg» non si è aperta (file non esiste col nome dato: ERR). Dal testo: sotto le Vittorie, quattro statue/rilievi delle Stagioni (en.wiki: «four statues of the seasons sit beneath the Victories»; platner non letta qui). Non ho trovato (cercato: en.wiki, it.wiki, Commons per titolo) il testo che descriva i FIUMI: en.wiki non li nomina; it.wiki dà «divinità fluviali» nei rilievi. Vale it.wiki, come ipotesi.
- Piedistalli (fotografia «0 Arc de Septime Sévère - Rome (3).JPG»): ciascuno ha un riquadro per lato: in questo (angolo): sul lato sinistro tre figure in piedi con barbe e capelli lunghi in tunica lunga con le mani legate (x 15, 35, 55; alte y 5-92), prigionieri parti; sul lato destro due figure a x 20 e x 70 (una con tunica lunga e una con lorica corta e lancia), un soldato romano che tiene un prigioniero per un braccio. Rilievo ALTO sul riquadro (teste quasi a tutto tondo). Riquadro: alto circa 1,6 volte la larghezza. Il plinto è alto circa 4,9 m (valore del modello «dalla foto»).
- In cima (Platner da monete): carro a sei (o otto) cavalli con l'imperatore e i due figli e quattro cavalieri alle estremità: «no traces have been found»; Wikipedia en dà «sei cavalli e due cavalieri». Non disegnati oggi; nella scheda lo dice.
- Interno del fornice centrale: volta a cassettoni (rosoni), otto pannelli interni (due per ognuno dei quattro fornici) non guardati; la fotografia «RomaArcoSettimioSeveroPassaggio.JPG» non aperta.

### 2.4 Stato

- Fino al IV secolo: terreno del Foro che si alza, nel IV un percorso carrabile passa; la base interrata (en.wiki). Medioevo: allagamenti, terra; 1199 papa Innocenzo III dà l'arco alla chiesa dei Santi Sergio e Bacco; metà alla famiglia Cimini con una torre sopra (en.wiki). Tutto dopo l'852 salvo la chiesa (non letto quando fu fondata).
- Oggi: pannelli i più consumati dell'arco, croste nere da idrocarburi, bruciature (calcinazione) sul primo pannello a sinistra (en.wiki).

### 2.5 Per chi costruisce (arrivo al modello)

Quattro lastre grandi sopra i fornici laterali (rilievo BASSO-MEDIO su quattro registri) e quattro fasce basse sotto; otto pannelli interni; due Vittorie per fornice; quattro piedistalli con prigionieri a rilievo alto sui fianchi.

---

## 3. ARCO DI TITO

Misure (Platner): 13,50 largo, 15,40 alto, 4,75 profondo; fornice 8,30 x 5,36; attico 4,40 m con l'iscrizione; colonne composite scanalate incassate su piedistalli quadrati; fianchi dei piloni con nicchie «come finestre»; marmo pentelico. Modello: 1,35 x .475 x .93 + trabeazione; due nicchie per fianco già aggiunte.

### 3.1 Passaggio (rilievi originali, Pentelico, circa 2,0 x 3,8 m? NON letto; proporzione dalle fotografie: larghezza circa 1,5 x altezza; rilievo ALTO e profondo)

Guardati: «04 2022 Roma (Arco di Trionfo di Tito- Bassorilievi) FO228685 bis Photo by Paolo Villa.jpg» (SPOGLIE) e «FO228683 bis» (TRIONFO). Pannelli alti dal piano d'imposta ai cassettoni; cornice con rami di foglie sui lati; l'architrave sopra.

| Riquadro | Posto | Formato | Figure | Elenco |
|---|---|---|---|---|
| SPOGLIE DEL TEMPIO | parete sud (la più chiara in foto), dentro il fornice | rettangolo largo 1 : 0,55, sporgenza altissima al centro | circa 13 portatori + 3 altri | 12 uomini in tunica e toga corta, coronati d'alloro (x 7, 14, 21, 28, 40, 46, 55, 60, 65, 72, 78, 85; altezza 40-55; la fila avanza a SINISTRA, ossia verso il Foro); al centro il candelabro a sette bracci (menorah) su un basamento a due gradoni x 28-42, y 30-95 (cima a y 95), portato da quattro uomini in basso (x 30-40, 8-45); un cartello (titulus) a x 8-18, y 75-90 in alto a sinistra; a destra due trombe d'argento lunghe e incrociate (x 55-75, y 55-70) e la mensa con i pani (x 85-95, y 25-50); sfondo ALTO a destra un arco (la porta trionfale) con un fregio a y 30-85, x 68-95. Rilievo in basso a x 55-70 «vuoto» (lastra liscia). Tracce di ocra gialla sulla menorah (2012: en.wiki). |
| IL TRIONFO (quadriga) | parete nord | rettangolo | circa 15 | quadriga con 4 cavalli a sinistra (x 20-75, y 5-70): gruppo di teste di cavalli a x 22, 30, 40, 48 (le teste verso sinistra, ruote non visibili, il carro all'estremità a x 60-85); Tito in piedi sul carro a x 70-80, y 25-85 (toga, testa e mano) con in testa la Vittoria alata a x 82-95, y 40-95 (ala aperta dietro, corona di alloro tenuta sopra la sua testa); davanti ai cavalli una figura in piedi a x 8-15 (Virtus/Roma, elmata, a seno nudo) che li guida; dietro a x 12-30 genii/littori con fasci (due, x 14, 20, y 10-70) e i lati con aste alte (x 25-65, y 85-100); sullo sfondo verso il bordo destro un genio femminile. Rilievo ALTISSIMO (teste di cavalli quasi staccate). |

Marmo: pentelico; il rilievo oggi è color miele-giallo ruggine nelle fotografie (patina): usare un travertino chiaro con un dorato leggero. In antico: lo sfondo azzurro e le figure dorate? (en.wiki: «gold on a blue background», ipotesi).

CORREZIONE (22 dicembre, sessione principale, riguardando le fotografie del rilievo): sulla parete sud il corteo delle spoglie va verso DESTRA di chi guarda, cioè verso il Foro, dove sta la porta scolpita; dove la tabella qui sopra lo dà verso sinistra è sbagliata. Così è nel modello.

### 3.2 Volta (apoteosi)

Guardato: «Arch of Titus Detail.jpg» (dal basso, controluce): volta a botte con CASSETTONI quadrati in 5 file di circa 7 colonne più i bordi (visibili circa 35 cassettoni, ciascuno con un rosone a quattro petali e bordo a greca; cornici fra le file con tralci); al centro un riquadro più grande (x 40-65, y 40-62) con un rilievo rovinato: Tito portato in cielo da un'aquila (en.wiki: apoteosi). Sul bordo dell'arcata una treccia di foglie (archivolto) e sul davanti il fregio.
- Per chi costruisce: griglia 5 file x 9 colonne di cassettoni (quadrati di 0,55 m ciascuno, stima: la volta è larga 5,36 m), rilievo BASSO, un riquadro centrale più grande.

### 3.3 Pennacchi, chiavi d'arco, fregio

- Pennacchi: due Vittorie alate (en.wiki: «winged Victory at upper left and right»).
- Chiavi d'arco: una figura femminile sul lato est e una maschile sul lato ovest (en.wiki); identità non letta (spesso Roma e il Genius del popolo romano: non confermato in questa ricerca).
- Fregio piccolo sotto l'attico: processione che «doveva correre tutt'attorno» (colosseo.it): sulla faccia verso il Foro e verso il Colosseo si vedono sacrifici e fanti (non guardato da vicino).
- Fianchi dei piloni: nicchie, senza sculture.

### 3.4 Iscrizione

Originale verso il COLOSSEO (est), CIL VI 945, lettere di bronzo oggi perdute (restano le incisioni): SENATVS / POPVLVSQVE ROMANVS / DIVO TITO DIVI VESPASIANI F(ilio) / VESPASIANO AVGVSTO (colosseo.it). Sulla faccia verso il FORO il testo del restauro di Pio VII, 1821: comincia «INSIGNE RELIGIONIS ATQVE ARTIS MONVMENTVM» e ricorda l'ordine di Pio VII di rinforzare il monumento nel 24° anno di pontificato (en.wiki, parafrasi); il testo intero NON è stato letto: il modello può mettere una lastra con righe finte, dichiarate tali. Le fonti DIVERGONO sul lato: Wikipedia en mette la dedica a est e il restauro sul lato opposto (oggi: verso il Foro); World History Encyclopedia mette il testo di Pio VII a ovest; colosseo.it e Turismo Roma: dedica verso il Colosseo, Pio VII verso il Foro (le tre più vecchie fonti concordano).

### 3.5 Che cosa è antico e che cosa è del restauro (1817-1824)

- Smontato e rimontato (Stern 1817, Valadier 1821-24): attico e metà esterna di entrambi i piloni in TRAVERTINO, nuovi i capitelli, le colonne non scanalate (it/en.wiki: «unfluted columns date from 19th-century restoration»; le colonne scanalate sono antiche); l'iscrizione del restauro. Strada abbassata per mostrare le fondazioni di travertino.
- Le parti interne e il passaggio sono antichi; le Vittorie e la volta sono antiche. Nell'800 del modello (cioè nel periodo 235-852) l'arco era COMPLETO: attico di marmo, piloni interi.

### 3.6 Stato 500-852

- Medioevo (dopo 852): fortezza dei Frangipane, camera sopra la volta (fori delle travi nei rilievi), poi convento degli Olivetani (colosseo.it). Prima: nessuna fonte letta dà danni nel periodo (topografia-fonti.md).
- Oggi i rilievi del passaggio sono PROTETTI (sotto la volta) ma consumati: depositi di inquinanti, polverizzazione, esfoliazione, microfratture (colosseo.it). Restauro in corso da gennaio 2025.

---

## 4. ARCO DEGLI ARGENTARI (204)

Misure: 6,15 m alto, luce 3,30 m, architrave piano su due piloni grossi (it.wiki; Platner), marmo bianco su zoccolo di travertino; lesene corinzie agli angoli.

Guardati: «Roma - Arco degli Argentari - Lato destro.jpg» (pilone con Severo), «Lato sinistro.jpg» (pilone con Caracalla), «Pannello esterno.jpg» (fianco esterno), «Arco degli Argentari 01.jpg» (vista dal basso).

Struttura di ogni parete interna del passaggio (da terra in su):
1. zoccolo,
2. riquadro piccolo basso (sacrificio, rilievo basso): alto circa 25 % del pilone,
3. fascia a rosetta con strumenti sacrificali (patera, ruota/rosa, bucranio, vaso a catino),
4. PANNELLO GRANDE a figure in piedi: alto circa 40 % della parete, incorniciato da foglie d'acanto spinoso,
5. architrave a figure basse e tralci,
6. cornice con capitello corinzio sull'angolo.
Larghe fasce verticali di tralci con rosette e figurine ai due lati (lesene).

| Riquadro | Posto | Formato | Figure | Elenco |
|---|---|---|---|---|
| Sacrificio di Severo e Giulia Domna («Lato destro») | parete destra, pilone est, grande | rettangolo verticale (alto 1,55 volte la larghezza) | 2 + faccia cancellata | a sinistra x 25 un uomo barbuto con toga (Severo) alto 92, a destra x 62 una donna drappeggiata e velata (Giulia Domna) alta 92, tiene un vaso e un ramo di grano; un'ara bassa a x 45 con focus (y 0-35) di cui si vede la fiamma; un SEGNO illeggibile («serpente») in alto a destra a x 88, y 85; una terza figura (Geta) FU cancellata: lacuna a x 5-15 (lastra scalpellata). Rilievo ALTO sul busto. |
| Sacrificio di Caracalla («Lato sinistro») | parete sinistra, pilone ovest, grande | rettangolo verticale | 1 più lacune | a destra x 70, y 0-80 Caracalla barbuto-giovane con toga e un rotolo, regge un contenitore a x 45 y 40-52 (un tripode/incensiere); a sinistra la lastra è liscia e crepata (x 0-55, y 15-95): il posto di Plautilla e Plauziano, cancellati con lo scalpello; fregio delle offerte sotto. |
| Scena inferiore a destra | sotto il pannello sulla parete destra | rettangolo largo 1 : 0,45 | 6 + animali | un toro ai piedi a sinistra (x 5-45, y 0-50, grande, di profilo), 3 figure sacrificanti (x 25-50), un uomo a x 70 con un coltello, un assistente a x 88; sfondo liscio. |
| Scena inferiore a sinistra | sotto il pannello, parete sinistra | quadrato piccolo | 3 | tre figure in piedi di cui una con rotolo (x 20, 45, 75), rilievo basso, danneggiato; il resto della base è mattone (rappezzo). |
| Pannello esterno (soldati e prigionieri) | pilone ovest, fianco esterno | rettangolo verticale | 3 + 2 | a x 30-45 due figure velate in toga (x 25, 40) e a x 70 una figura in toga (x 75), alte y 40-92, rilievo basso consumato; sotto un riquadro con una figura nuda e un gruppo (x 50-90, y 5-30), forse prigionieri barbari. Parete di mattoni di rappezzo sotto. |
| Fronte sud | tra le lesene | fascia | non leggibile | una figura in tunica corta molto rovinata (it.wiki) e due rilievi con Ercole e un genio ai lati dell'iscrizione (it.wiki), NON guardati. |
| Fregio e architrave | sopra | fascia | piccole | Vittorie o aquile che reggono ghirlande, scene di immolazione (it.wiki). |

Iscrizione: dedica degli «argentarii et negotiantes boari huius loci» a Severo, Caracalla, Geta, Giulia Domna e Plautilla; i nomi di Geta e Plautilla abrasi (it.wiki); Plauziano forse nell'originale.
Statue in cima: ricostruzione recente (cinque figure); non quelle antiche.

Stato 500-852: il pilone EST fu incorporato per metà in San Giorgio in Velabro nel VII secolo (it.wiki: «inglobato per metà nella chiesa nel VII secolo»); Platner: «the campanile resting partly upon one pier» (campanile del XII secolo, dopo l'852: topografia-fonti.md). Oggi marmo scurito sulle fronti, bene conservato dentro il passaggio.

---

## 5. GIANO, GALLIENO, PORTOGALLO, ARCO NUOVO (e Claudio)

### 5.1 Arco di Giano (fonti: it.wiki; Platner in topografia-fonti.md; fotografie «Close-Up, Arch of Janus.jpg», «West Face, Arch of Janus.jpg»)

- Misure (Platner): 12 m di lato, 16 alto, archi 10,60 x 5,70, quattro piloni con volta a crociera, 48 nicchie su due file (sedici incompiute). it.wiki: 16 x 12 m? e «28 nicchie»: CONTRADDIZIONE col 48 di Platner; vale Platner (letto), la fotografia mostra 3 nicchie per pilone per fila in due file.
- Nicchie (fotografia): arcuate o a cappella con CONCHIGLIA a 12 coste in alto (catino absidale), fondo più profondo, cornice ad arco con archivolto liscio; larghe quanto un terzo del pilone, due file sovrapposte (quella alta più alta della bassa), le nicchie della fila bassa a y 20-50 e dell'alta a y 60-85 del pilone. Mancano le statue.
- Chiavi d'arco: quattro figure femminili sulle chiavi (Roma e Minerva sicure; le altre due Giunone e Cerere?, it.wiki); rilievo ALTO ma consumato.
- Struttura: blocchi di marmo reimpiegato su nucleo di calcestruzzo, mattoni nei rappezzi; l'attico e la parte alta tolti nel 1827 (Platner) o negli anni 1820-1830 (it.wiki). Datazione IV secolo (Platner: «third or fourth century»; it.wiki: metà IV).
- Stato 500-852: nessuna fonte letta; Frangipane lo trasformarono in fortezza (dopo l'852).

### 5.2 Arco di Gallieno (Porta Esquilina; it.wiki e Piranesi, «Arch of Gallienus - Piranesi.jpg» guardata)

- Misure (Platner): fornice 8,80 alto x 7,30 largo, 3,50 profondo; piloni 1,40; lesene corinzie esterne; trabeazione 2 m con l'iscrizione sull'architrave; piccola cornice d'imposta sotto l'arco. Travertino.
- Iscrizione (it.wiki): 262, il prefetto M. Aurelio Vittore dedica a Gallieno e Cornelia Salonina, in due righe sul fregio sotto l'attico; un'iscrizione dell'attico di Augusto, illeggibile.
- Piranesi (incisione): l'arco è un fornice a pieno centro con cornice d'imposta, due lesene corinzie esterne per lato (non quattro: una per lato visibile nel disegno), un attico lasciato a rudere, nessuna statua.
- Non ci sono rilievi: ornamento solo architettonico.
- Archi minori ai lati (Platner: disegno del Quattrocento); abbattuti nel 1447 (it.wiki) per la chiesa dei Santi Vito e Modesto.

### 5.3 Arco di Portogallo (via Lata; età incerta; demolito 1662)

- Fonti: it.wiki; Platner («single archway flanked on each side with two columns, and surrounded with a cornice»); fotografie dei tre rilievi adrianei (Commons: «Rilievo dall'Arco di Portogallo, Discorso di Adriano…», «apoteosi di Sabina», «elargizione di aiuti alimentari…»).
- DATA: it.wiki: tarda antichità, forse Aureliano come ingresso del tempio del Sole; i rilievi sono più antichi (adrianei), reimpiegati. Platner: Marco Aurelio (o Hülsen: IV-V secolo). Metà dei rilievi: «One of the sides was demolished in the twelfth century».
- Dove stavano i rilievi sull'arco: NON letto; ipotesi: sull'attico di mattoni (it.wiki: attico di mattoni; fornice e colonne in peperino e travertino).
- I rilievi (guardati, due di tre):
  - «Discorso di Adriano»/adventus (verticale, 1 : 1,15): Roma elmata a sinistra (x 15, alta y 8-92) che stringe la mano (o porge un globo) a un barbuto (x 33); un uomo di mezzo (x 50) e Adriano con toga a destra (x 75, tende la mano), tre teste dietro (x 85-95); in alto a sinistra un arco e un vexillum (x 25-55, y 60-90) e tre elmi alti (x 60-80, y 78-90); rilievo ALTO, cornice larga.
  - «Apoteosi di Sabina» (verticale): in alto a sinistra una figura alata maschile (Aion) con una torcia lunga che porta Sabina nuda sul braccio verso l'alto a destra, con una seconda figura in alto a x 55; a destra Adriano seduto su una sella (x 55-95, y 5-70), alza l'indice, con un uomo in piedi dietro (x 88-98, y 50-75); a sinistra in basso un uomo sdraiato nudo (personificazione del Campo Marzio) con la mano alzata (x 2-35, y 2-50); rilievo ALTO. 
  - «Aiuti ai bambini» (largitio): non guardato.

### 5.4 Arco Nuovo (Diocleziano, 293 o 303-304; en.wiki)

- Sulla via Lata, dove oggi è Santa Maria in Via Lata; demolito da Innocenzo VIII nel 1491 (ultime tracce 1523). Resti: rilievi reimpiegati da un grande altare giulio-claudio (probabilmente l'Ara Pietatis); plinti delle colonne con Vittoria, prigionieri barbari e Dioscuri; plinti a Boboli (Firenze) con prigionieri daci; rilievi antonini nella controfacciata di Villa Medici; frammenti al Centrale Montemartini (scavi 1923-33).
- Guardato: «Controfacciata di villa medici, rilievi romani 04-05-06 da arcus novus.JPG»: tre riquadri antichi murati: (a) un rilievo in alto a sinistra con facciata di tempio a colonne (a destra due figure in piedi), (b) in basso a sinistra una scena a tre figure (soldato, uomo, figura seduta), (c) una coppia in piedi, ecc. Composizione del monumento in situ: NON letta (nessuna pianta con la posizione dei rilievi).
- Per chi costruisce: un fornice marmoreo con trofei (Platner), pilastri con rilievi riusati; solo ciò che si vede.

### 5.5 Arco di Claudio (via Lata, 51-52)

Fonte: Platner (in topografia-fonti.md): faceva parte dell'acqua Vergine, in rovina dall'VIII secolo; nessun rilievo descritto (non letto altro): l'iscrizione CIL 920 in lastra: non letta qui.

---

## 6. STATO FRA IL 500 E L'852 (e dopo, dove una fonte lo dice)

| Arco | Cosa dice una fonte LETTA | Fra 500 e 852 | Dopo |
|---|---|---|---|
| Costantino | Platner: strada più bassa, non lo attraversava; nessun danno noto | in piedi; strada davanti più bassa | fortezza Frangipane, camera in alto (platner 1929, via ricerca web, non pagina aperta), spoliazioni, abbassamento della strada |
| Severo | metà di proprietà dei SS. Sergio e Bacco, metà fortificata (Platner); en.wiki: dal IV sec. una strada ci passa, il suolo sale, piene medievali | in piedi con suolo che sale; non c'è data per la chiesa | 1199 dato a SS. Sergio e Bacco; torre dei Cimini; scavo 1803-04 |
| Tito | nessun danno letto | in piedi | Frangipani, poi Olivetani; smontato 1821-24 |
| Argentari | pilone est mezzo nella chiesa (VII sec., it.wiki) | in piedi, un pilone murato | campanile XII sec. |
| Giano | nessun danno letto | in piedi | Frangipani lo chiudono; attico tolto 1827 |
| Gallieno | fornice unico; archi minori distrutti nel 1447 | in piedi, con i fornici minori | 1447, chiesa dei SS. Vito e Modesto |
| Portogallo | «one of the sides was demolished in the twelfth century» (Platner) | in piedi (se esisteva: età incerta, forse tarda) | demolito 1662 |
| Arco Nuovo | demolito 1491 (en.wiki) | in piedi | 1491-1523 |
| Claudio | in rovina dall'VIII secolo (Platner) | crolla nel 700 (scelta del modello) | — |

Quanto sono anneriti: Severo — pannelli i più danneggiati, croste nere e calcinazione (en.wiki); Costantino — nelle fotografie i rilievi dell'attico sono chiari ma striati di grigio, il fregio costantiniano è bruno e crostoso (Proelium molto consumato: figure illeggibili a metà), i tondi chiari su porfido screpolato, piedistalli con erosione forte; Tito — passaggio giallo-ruggine in foto, volta chiara; Argentari — marmo grigiastro e macchie nere, bene conservato dentro il passaggio. Protetti: i pannelli interni del passaggio di Tito, di Argentari e dei due fornici laterali di Severo/Costantino (sotto la volta).

---

## 7. Per chi costruisce: priorità da terra (i tre riquadri che contano di più per ogni arco)

- COSTANTINO: (1) i quattro tondi adrianei per facciata (i più visibili: tondi alti sul porfido), (2) la fila di fregio costantiniano (Oratio e Liberalitas sul lato nord, Obsidio/Proelium sul sud) e i Daci, (3) i quattro pannelli di Marco Aurelio per facciata sull'attico.
- SEVERO: (1) i due grandi pannelli di una facciata (quattro registri, figure piccole), (2) i piedistalli con i prigionieri parti, (3) le Vittorie nei pennacchi.
- TITO: (1) i due pannelli del passaggio (spoglie e quadriga: i più riconoscibili), (2) la volta a cassettoni con l'apoteosi, (3) l'iscrizione sulla faccia est.
- ARGENTARI: i due pannelli del passaggio (con le facce cancellate), i riquadri bassi col sacrificio, l'iscrizione abrasa.
- GIANO: le nicchie a conchiglia in due file e le chiavi d'arco.

## 8. Buchi e cose NON fatte

- NON lette le pagine di LacusCurtius (Platner e Ashby) in rete: il certificato del sito è scaduto sia con WebFetch sia nel pannello; riportate le misure da `topografia-fonti.md`, che le riporta lette il 27 novembre. Heidelberg (`platner1929`) bloccata da Anubis: non aggirata, la apre l'utente.
- NON consultati: Bartoli («Veteres arcus Augustorum»: PDF su Commons/archive.org, non aperti per il tempo); Pfanner su Tito; Pensabene e Panella su Costantino; Rose 2021 (citato solo da Wikipedia); LTUR. Le composizioni qui sono dalle fotografie di Commons.
- Fotografie NON guardate (quindi senza coordinate): facciata nord dell'attico di Costantino (N1-N4), tondi N1-N2 e S1-S4, pennacchi di Severo, fornici interni di Severo e Costantino, pannelli traiani dentro il fornice, Vittorie di Tito, fregio di Tito, pannello «largitio» di Portogallo, Argentari lato sud.
- Divergenze fra fonti segnalate nel testo: anno del restauro dei Daci (1732 o 1742), taglio delle teste (1530 o 1534), numero delle nicchie di Giano (48 Platner, 28 it.wiki), numero dei pannelli di Severo («quattro per facciata» o in tutto), lato dell'iscrizione di Pio VII su Tito.
- Le altezze dei Daci e le sporgenze dei rilievi (in cm) sono stime da fotografia, non misure.

## 9. Contraddizioni con le schede di oggi

- `arcoseveroforo` (SCHEDE): dice che i rilievi non sono disegnati; resta vero. Ma: i riquadri .5 x .45 del modello sono giusti come numero (quattro); la scheda non dice che la facciata verso il Foro è la EST in Commons.
- `arcocostantino`: il modello ha un solo rettangolo di iscrizione .68 e i rilievi .3 x .36; in realtà l'iscrizione e le due coppie occupano tutto l'attico; il fregio .5 x .1 sopra i laterali è la sola parte del fregio costantiniano; mancano i pannelli traiani dei lati corti.
- `arcotito`: la scheda deve dire che l'attico e metà dei piloni sono del restauro in travertino, ma che la ricostruzione del modello (marmo intero) rappresenta l'arco antico completo (giusto per l'epoca).
- `argentari`: in scheda «col campanile sopra un pilone» vale solo per l'oggi (il campanile è del XII secolo).
- `giano`: il modello ha tre nicchie per pilone per fila su due file (12 per lato, 48 in tutto): coerente con Platner, in contrasto con it.wiki (28).
