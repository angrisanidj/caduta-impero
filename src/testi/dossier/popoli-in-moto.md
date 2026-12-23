# Popoli in moto: fascicolo per rifare l'infografica «I barbari» (23 dicembre 2026)

Solo ricerca, nessun codice toccato. Richiesta dell'utente (alla lettera): «Barbari: più che guerrieri sono veri e propri popoli che si muovono con carri famiglie etc. Mancano le frecce e i movimenti di molti popoli barbarici. La parte dei Vandali rifalla, è bruttina. Anche la parte finale dopo rifalla.»

## 0. Come sono state lette le fonti (da leggere per primo)

Lo strumento di lettura in rete di questa sessione NON restituisce il testo delle pagine: restituisce un riassunto fatto da un modello, con citazioni limitate a 125 caratteri; alcuni siti hanno dato «certificato scaduto» (Gutenberg, Thayer/Chicago, Archive.org in parte) o 404. Perciò:

- **[L]** = letto in un riassunto della pagina del testo (traduzione pubblica) con citazione breve data dallo strumento; **la citazione tra virgolette è letterale solo dove è in inglese tra virgolette**, il resto è parafrasi. Da ricontrollare a campione sul testo intero prima di scrivere virgolette in pagina.
- **[PDF]** = PDF di un saggio moderno aperto e convertito in testo qui (leggibile per intero): Halsall 2016 (Ostrogothic Military, White Rose) e Nefedkin (Goths on Campaign, Fasciculi Archaeologiae Historicae XV). Questi sono i soli due testi moderni letti davvero.
- **[POPOLI]** = dato già nel generatore `src/mappa/genera.mjs` (verificato in giri precedenti, con le riserve scritte lì).
- **[memoria]** = NON letto qui, da verificare prima di costruire. Dove una riga è solo [memoria] la tabella lo dice.
- Immagini: **nessuna immagine è stata guardata in questo giro** (lo strumento non apre figure). Tutto il paragrafo 3 è quindi «da guardare», non «guardato».
- Non letti: `js/dati.js` (testi delle tappe 376-568), `fonti-recuperate.md`, gli altri fascicoli salvo `cartagine.md` (riga 51 su Procopio, già nel progetto) e `audit-contenuti.md` (M5, 80.000).
- Non trovati/non raggiunti: testo intero di Ammiano XXXI (solo riassunti di Perseids/Thayer), Vittore di Vita I 1-2 (pagina Fordham dà 500, MMP bloccata da Anubis, Archive.org djvu 404), Orosio VII (Archive.org djvu 404, solo riassunto di un commento), Ennodio Pan. 26-27 (nessun testo trovato: ricerca su Fordham/Perseids/Google; c'è solo il rinvio in Halsall 2016 n. 6), Zosimo, Giordane (Gutenberg/Thayer con certificato scaduto), Goffart e Heather con numeri (solo recensioni e riassunti; nessuna cifra di loro letta).

## 1. TABELLA «per chi costruisce»: i movimenti

Convenzione: punti [lon,lat] in ordine, come in `POPOLI` (dove ci sono sono ripresi tali e quali, anche i punti intermedi del quinto elemento). **A** = attestato dalla fonte (con luogo nominato), **C** = congettura (via terra plausibile). «mare» = tratto davvero per mare. Gli anni sono anni di tappa del progetto.

### 1.1 Goti (Tervingi, Greutungi) fino al 376-382
| da | a | punti | luoghi nominati | A/C | fonte |
|---|---|---|---|---|---|
| 370 | 376 | Greutungi: Don [38.4,47.2] → Dnestr [29.5,47] | Unni sul Don, Dnestr (Ammiano XXXI 3: Atanarico sul Dnestr) | A (luoghi), C (rotta) | [POPOLI] unni; Ammiano [L riassunto] |
| 376 | 376 | Tervingi: Dnestr/Pruth → Danubio [27.27,44.12], traghettati «per giorni e notti su barche, zattere e tronchi scavati», nessuno riesce a contarli | Danubio; Lupicino e Massimo a Marcianopoli | A | Ammiano XXXI 4.5-5.1 [L riassunto di Perseids, Rolfe] |
| 376 | 378 | Danubio → Marcianopoli [27.6,43.3] → Adrianopoli [26.56,41.68] | Marcianopoli, Adrianopoli (9 agosto 378) | A | [POPOLI] (punto 378) |
| 378 | 382 | Adrianopoli → Tracia/Mesia [25,43.3]; patto del 382 | Tracia, Mesia | A | [POPOLI] |

Atanarico con i suoi si ritira a Caucalanda, «zona montuosa e boscosa» (Ammiano XXXI 4 [L riassunto]): freccia secondaria possibile, luogo preciso incerto.

### 1.2 Visigoti di Alarico (395-410), Ataulfo (410-415), Vallia (415-418)
Tutti [POPOLI] (punti già nel generatore, comprese le riserve nei commenti). Riassunto per chi costruisce:
| da | a | punti | A/C |
|---|---|---|---|
| 395 | 397 | Tracia [26.5,42.1] → Costantinopoli [28.3,41.2] → Egnazia/Tempe: [26.4,40.95],[25.4,41.12],[23.85,40.82],[22.94,40.64],[22.55,40.6],[22.4,40.2],[22.55,39.9] → Epiro [21.8,39.6],[20.9,39.7] → [20.1,41.1] | A (tappe), C (rotta) |
| 402 | 403 | dall'Epiro a Siscia: [19.5,42.1],[18.4,43.85],[16.37,45.48] (tratto non attestato) → Aquileia [14.5,46.05],[13.37,45.77] → Milano [9.19,45.46] → Asti/Pollenzo [8.2,44.9] ; ritorno 403: Verona [10.99,45.44] ... | A (Aquileia, Milano, Asti, Pollenzo: Bury), C (Illirico) |
| 408 | 410 | Emona/Norico [14.37,46.7] → Aquileia, Concordia, Altino, Cremona, Bologna, Rimini, Piceno [14.5,46.05],[13.37,45.77],[12.84,45.76],[12.42,45.54],[10.03,45.13],[11.34,44.49],[12.57,44.06],[13.15,43.5],[13,42.4] → Roma [12.52,42.52]→[12.5,41.9] | A (Zosimo V 37, letto in giri precedenti) |
| 410 | 412 | Roma → Campania Nola/Napoli [14.3,40.95],[14.8,40.78] → Calabria [15.1,40.62],[15.6,40.1],[16.25,39.3],[16.5,38.88],[16.05,38.35] → Reggio [15.68,38.12]; Alarico muore a Cosenza (Giordane, a memoria) ; ritorno e Alpi: [14.9,40.95],[12.48,41.9],[11.25,43.77],[10.3,44.8],[8.6,44.9],[7.7,45.07],[6.75,44.9] (il valico è ipotesi) | A (Reggio, tentativo verso la Sicilia), C (valico) |
| 412 | 415 | Gallia: Narbona, Tolosa, Bordeaux; 415 Barcellona [2.17,41.38] (via [4.8,43.95],[3,43.18],[2.86,42.46]) | A (Barcellona 415: Orosio VII 43, a memoria) |
| 415 | 418 | Ataulfo muore a Barcellona 415; Vallia: Spagna, poi 418 Aquitania seconda, Tolosa [1.44,43.6] → punto del popolo [0.4,44.6] | A (418: patto di Costanzo) |
Famiglie: la moglie di Ataulfo era Galla Placidia, portata via da Roma nel 410 (A, tutte le fonti; non letta qui). Alarico muore nel 410 in Calabria [memoria].

### 1.3 Vandali (Asdingi, Silingi), Alani, Svevi
| da | a | punti | luoghi nominati | A/C | fonte |
|---|---|---|---|---|---|
| 402 | 406 | Boemia/medio Danubio [15.5,48.9] → lungo Meno [9.93,49.79] e Danubio [12.1,49.02] → Reno a Magonza [8.27,50] | Magonza; passaggio «ultimo giorno del 406» (data discussa 405/406) | passaggio A, rotta C (ipotesi) | [POPOLI]; Prospero [memoria] |
| 406 | 409 | Magonza → Reims [4.03,49.25] → Amiens [2.3,49.9] → Loira [1.9,47.9] → Aquitania [0.6,44.2] → Pirenei [-1.32,43.01] | elenco di Girolamo ep. 123, 16: «Quadi, Vandali, Sarmati, Alani, Gepidi, Eruli, Sassoni, Burgundi, Alamanni» e città devastate: Magonza («distrutta», strage dei fedeli in chiesa), Vangiones (Worms), Reims, Amiens, Arras, Tournai, Spira, Strasburgo; Tolosa risparmiata per il vescovo Esuperio | A (città), C (percorso) | Girolamo ep. 123.16 [L riassunto New Advent, con citazione letterale in inglese «laid waste by hordes of Quadi, Vandals, Sarmatians, Alans, Gepids, Herules, Saxons, Burgundians, Allemanni»]; Girolamo scrive nel 409, la lista è letteraria (la pagina lo dice già) |
| 409 | 411 | Pirenei (ottobre 409, [memoria]/Wikipedia «13 ottobre») → Gallaecia/Betica/Lusitania; sorteggio delle terre: Orosio VII 40 «tirarono a sorte e si stabilirono dove ancora stanno» | Gallaecia, Betica, Lusitania, Carthaginiensis | A (sorteggio, [L riassunto di un commento a Orosio]), assegnazioni per popolo da Idazio [memoria; Wikipedia: Asdingi Gallaecia, Silingi Betica, Alani Lusitania e Cartagena, Svevi parte Gallaecia] | Orosio VII 40; Idazio [memoria] |
| 416 | 418 | Visigoti di Vallia battono Silingi (417) e Alani (418): i resti degli Alani si uniscono ai Vandali asdingi | — | A (Idazio), [solo Wikipedia/memoria qui] | |
| 419 | 428 | Asdingi battuti in Gallaecia 419; Gunderico a Cartagena e Siviglia 425; muore a Siviglia 428; succede Genserico; Mérida 428 | Cartagena, Siviglia, Mérida, Baleari | A | Idazio [memoria; Wikipedia] |
| 429 | 429 | Hispania sud → stretto di Gibilterra (mare) → Africa [-5.6,36.02] → costa marocchina e algerina [-5.6,35.2],[-4.0,34.25],[-1.32,34.88],[0.6,35.5],[2.23,36.3] → Numidia [5.4,36.19] | Gades/«stretto» (Procopio: «attraversarono lo stretto presso Gades»), Ippona 430 | stretto A; il percorso lungo la costa C | Procopio III 3-5 [L riassunto Fordham]; [POPOLI] |
| 430 | 439 | Ippona (assedio 430-431, Agostino muore 430) → Cirta → Cartagine 19 ottobre 439 [10.32,36.85] (punto del regno; rotta [7.75,36.88]) | Ippona, Cartagine | A | [POPOLI]; `cartagine.md` |
| 440 | 455 | per mare: Sicilia, Roma (2-16 giugno 455) → Cartagine | | A | scenario già in dati.js |
Svevi: separati dai Vandali nel 411 in Gallaecia [-8,42.4] (via [-5.57,42.6]) [POPOLI], regno dal 418, fine 585 (Leovigildo, [memoria]).

### 1.4 Burgundi, Franchi, Alamanni (muovono poco: da disegnare «che avanzano», non «che migrano»)
| popolo | da | a | punti | A/C | fonte |
|---|---|---|---|---|---|
| Burgundi | 357 | 406 | alto Meno [10,50]; con Vandali/Alani sul Reno 406 (Orosio, Girolamo li nomina) | C | [POPOLI]; Girolamo 123.16 [L] |
| Burgundi | 413 | 443 | federati fra Reno medio e Worms [8.4,49.6]; 436 distrutti dagli Unni (A, [memoria]); 443 Sapaudia/Savoia [6.1,46.2] (451: Ezio li fa insediare) ; 472 Lione [4.9,45.8] | A (luoghi), data discussa | [POPOLI] fino al 451; Sapaudia [memoria] |
| Franchi | 358 | 486 | Toxandria [5.2,51.4] (Ammiano XVII 8, a memoria); Tournai (tomba di Childerico 481, [memoria]) [3.4,50.6]; Soissons 486 [3.3,49.4] | A | [POPOLI] [memoria per Soissons] |
| Alamanni | 260 | 496-506 | Agri Decumates [9.2,48.5]; 406 Alsazia/Strasburgo [8.2,47.9]; sconfitti da Clodoveo a «Tolbiacum» (496-506, data discussa) | A | [POPOLI]; Girolamo (Strasburgo) [L] |

### 1.5 Unni (nascita del movimento ovest, 370-453)
Tutti [POPOLI]: Don 370 [38.4,47.2] → Dnestr 376 [29.5,47] → basso Danubio 400 [26,44.6] → Ungheria 425 [20.2,47] → Gallia 451: Metz [6.18,49.12], Orléans [1.9,47.9], Campi Catalaunici [4.4,48.9] (via [16.6,47.6],[14.3,48.3],[11.5,48.9],[8.27,50]) → ritorno 451.9 → Italia 452: Aquileia [13.37,45.77], Milano [9.19,45.46], Pavia, Mincio [10.75,45.25] → ritorno 453; Attila muore 453; fine 454 (Nedao). La tesi di Heather (405-406 spinti dagli Unni) è discussa (già nei testi).
Per Unni e Alani: Ammiano XXXI 2 [L riassunto di Perseids, Rolfe]: gli Unni non hanno casa fissa, «i carri sono la loro casa», le mogli tessono e allevano figli sui carri, quando manca il foraggio caricano il campo sui carri e si spostano; gli Alani abitano su carri coperti da volte di corteccia e, quando pascolano, pongono i carri in cerchio.

### 1.6 Ostrogoti: due movimenti distinti
| da | a | punti | luoghi | A/C | fonte |
|---|---|---|---|---|---|
| 455 | 473 | Pannonia [18,46.5] come federati (Valamiro, Teodomiro: Giordane, Getica, a memoria) | Pannonia | A | [POPOLI] |
| 473 | 476 | verso sud-est: Macedonia (Teodomiro, 473) | Macedonia | A | Wikipedia «Thracian Goths» (solo secondario, qui) |
| 476 | 488 | Mesia [25.4,43.6] (Novae); i Goti traci di Teoderico Strabone: 479 colonna in Epiro con cavalleria avanti, carri con donne e bambini, armi sui carri | Novae, Epiro | A (stima di Nefedkin 2000, pp. 11-13, da Malco fr. 18 e 20) | Nefedkin [PDF] |
| 488 | 489 | Novae → Sirmio [19.61,44.97] → Singidunum [20.46,44.82] → Ulca → Isonzo [13.6,45.85] (28 agosto 489, battaglia dell'Isonzo [memoria]) | Sirmio, Isonzo, Verona | A/C | [POPOLI] (nota: Giordane Getica 292-293; Anonimo Valesiano 49-54; Singidunum e Ulca da Ennodio, a memoria) |
| 489 | 493 | Verona [10.99,45.44] → Adda (11 agosto 490) → Pavia/Milano [9.19,45.46] → Ravenna [12.2,44.42], assedio 490-493 (campo trincerato a Pineta, Nefedkin da Agatia?-non verificato) | Verona, Adda, Ravenna | A | [POPOLI]; Nefedkin [PDF] per il campo |
Ennodio, Pan. 26-27 (rinvio in Halsall 2016, nota 6) e Malco fr. 20 sono citati da Halsall come prova che le fazioni gotiche avevano donne e bambini «al seguito». Testo di Ennodio NON trovato (vedi §0).

### 1.7 Eruli, Sciri, Rugi, Gepidi, Turcilingi
Nel progetto non esistono in `POPOLI`. Da aggiungere, tutte [memoria], da verificare:
| popolo | movimento | punti (C) | luogo nominato dalla fonte |
|---|---|---|---|
| Rugi | Danubio medio (Noricum Ripense, Favianis/Mautern [15.6,48.4]) fino al 487 (Odoacre li batte) | [15.6,48.4]→ 487 Italia nord-est | Eugippio, Vita Severini (a memoria) |
| Eruli e Sciri | con Odoacre in Italia nel 476 (Odoacre figlio di Edecone) | [20,47]→[12.2,44.42] | Procopio BG I 1; Giordane Getica 242 (a memoria) |
| Gepidi | Dacia/Tisza fino al 567 (Alboino li annienta) | Sirmio [19.6,45] (occupato nel 536/567) | Procopio; Paolo Diacono I 23-24 (a memoria) |
Poiché in Girolamo 123.16 Gepidi, Eruli e Sciri sono tra i popoli della Gallia [L], si può disegnarli come piccole frecce dal Danubio al Reno nel 406-407 solo come «elenco di Girolamo», senza posizioni precise (come fa già il testo di fonte).

### 1.8 Angli, Sassoni, Iuti
| da | a | punti | A/C | fonte |
|---|---|---|---|---|
| 409 | 451 | Jutland/Frisia/Sassonia [8.5,53.8] → mare del Nord (mare) → Kent/Anglia orientale [0.6,52.4] | A (Beda I 15, «prima accolti, poi in armi»), data discussa (449/451) | [POPOLI]: «il tratto verso la Britannia è davvero per mare» |
Il dossier `britannia-artu.md` ha già Annales Cambriae (Artù, c. 516 e c. 537) e il resto: da leggere prima di inserire Badon.

### 1.9 Longobardi (Paolo Diacono: LETTO)
| da | a | punti | luoghi nominati | A/C | fonte |
|---|---|---|---|---|---|
| (leggenda) | 489-493 | Scandinavia/Scoringa → Elba [10.6,53.3] → Rugiland [16.2,48.4] (Origo e Paolo I, a memoria) | | leggenda; Rugiland A (c. 493) | [POPOLI] |
| 546 | 568 | Pannonia: federati di Giustiniano [18,46.9] (Procopio, a memoria); 567 con gli Avari distruggono i Gepidi (Paolo I 27, [memoria]) | Pannonia | A | [POPOLI] |
| 568 (aprile, giorno dopo Pasqua) | 568 | «lasciata la Pannonia con mogli, figli e ogni masserizia corrono a possedere l'Italia» («cum uxoribus et natis omnique supellectili Italiam properant possessuri», Paolo II 7, latino letto su fontesistrie.eu) | Pannonia, «Monte del Re» (II 8: Alboino sale su un monte al confine d'Italia; Virchow: Predil/Monte Maggiore: ipotesi moderna) | A | Paolo Diacono II 7-8 [L: Foulke su elfinspell + latino su fontesistrie] |
| 568 | 569 | Forum Iulii (Cividale) [13.4,46.1] (via [15.87,46.42],[14.5,46.05],[14.07,45.9]): Alboino mette il nipote Gisulfo a capo della città (II 9); gli concede le «fare» (stirpi) scelte e greggi di cavalle di razza («generosarum equarum greges», II 9) | Cividale | A | Paolo II 9 [L] |
| 569 | 572 | Veneto → Milano (569) → Pavia (assedio più di tre anni, resa 572) [9.2,45.2]; Alboino ammette nell'esercito «uomini di molti popoli» (II 26: villaggi gepidi, bulgari, sarmati, pannoni, svevi, norici ancora esistenti ai tempi di Paolo) | Ticino/Pavia | A | Paolo II 26-27 [L riassunto] |
Anche i Sassoni: II 6 dice che oltre 20.000 Sassoni vennero «con mogli e figli» ad unirsi ad Alboino («more than 20,000 men, together with their wives and children»: la frase tra virgolette è come l'ha data lo strumento, da ricontrollare) e che poi i re Franchi Clotario e Sigiberto misero Svevi e altri nelle terre lasciate libere dai Sassoni. Poi, II 7: Alboino lascia la Pannonia agli Avari («Unni» per Paolo) col patto di riprenderla. NB: i Sassoni tornarono in Gallia dopo pochi anni (Paolo III 6-7, [memoria]).

### 1.10 Avari (se utile)
| da | a | punti | A/C |
|---|---|---|---|
| 558-562 | 568 | Caucaso/steppa pontica [28.5,45.3] → Danubio → Pannonia [19.5,46.8] (via [26,45.7],[23.6,46.77],[21.3,46.2]) | A (Menandro Protettore, a memoria) |
[POPOLI]. Non c'è fonte letta qui oltre a Paolo II 7.

### 1.11 Franchi e Burgundi nel 534-843 non cambiano punto: il progetto già li tiene fermi.

## 2. CHI SI MUOVEVA: passi antichi e posizioni moderne

### 2.1 Passi antichi (traduzione nostra; ripeto che la citazione è del riassunto dello strumento salvo dove dico «latino letto»)
1. **Ammiano XXXI 4, 5-5, 1** [L]: i funzionari imperiali traghettano per giorni e notti «su barche, zattere e tronchi scavati» la massa dei barbari; molti annegano; nessuno riesce a contarli («l'autore cita Virgilio per l'impossibilità del compito», sul riassunto). Ammiano XXXI 3, 5 e 4, 2: l'uso di «famiglie» (`bands with their families`, Rolfe vol. III p. 403 nel riassunto). Lupicino e Massimo scambiano cani con schiavi, «anche figli di capi» (4, 11): [L] non verbatim.
2. **Ammiano XXXI 2** [L]: Unni e Alani vivono su carri; le mogli tessono, i figli nascono e crescono sui carri; i carri degli Alani hanno volte di corteccia; i carri messi in cerchio. Spiegazione di Wolfram e Heather: schema di vita nomade (non Goti, ma serve per Unni e Alani).
3. **Ammiano XXXI 7, 11 e 12** [L riassunto di una pagina secondaria]: a Adrianopoli i Goti sono dietro un cerchio di carri («disposti in cerchio, come ripresi al tornio») e ne escono a sciami; i lamenti di donne e bambini nel campo: non confermati qui (la ricerca non lo ha trovato). Nefedkin [PDF] cita Amm. XXXI 12.11; 13.2; 15.5 per i carri.
4. **Procopio, Guerra Gotica I 1.12** (rinvio in Nefedkin n. 3): «il bagaglio era sui carri, che portavano anche donne e bambini». Non verificato sul testo greco; parafrasi di Nefedkin.
5. **Malco fr. 20** (Nefedkin n. 6, Halsall n. 6): i seguiti dell'esercito ostrogoto marciano parte a piedi e parte sui carri. Frammento greco, non letto.
6. **Marcellino Comes a. 481, 1** (Nefedkin): Teoderico Strabone morì «mentre avanzava fra i suoi carri in movimento»: cadde su una lancia che sporgeva da un carro. Questo spiega perché in colonna le armi stavano sui carri con le punte verso fuori.
7. **Zosimo IV 25, 3** (Nefedkin): il bottino romano nel 379 fu di 4.000 carri con prigionieri; Nefedkin ne deduce 2-3 persone a carro, forse una famiglia per carro; un campo di 4.000 carri in due file sarebbe largo 1,7 km. È una deduzione moderna, non una cifra antica.
8. **Girolamo ep. 123.16** [L, con citazione letterale in inglese]: i popoli elencati e le città perdute. La pagina già lo dice: l'elenco è retorico.
9. **Vittore di Vita I 1-2** [riassunto di un database, non il testo]: «ottantamila contati», fra «vecchi, giovani, bambini, servi o padroni», e quella cifra è presa, da chi non sa, per l'esercito. Il passo originale NON è stato letto: serve Moorhead (TTH 10, pp. 3-4) intero. Procopio III 5 (Dewing, Fordham [L]): Genserico divise Vandali e Alani «sotto non meno di ottanta capi», li chiamò chiliarchi «per far credere che i suoi combattenti in servizio fossero ottantamila», mentre in passato Vandali e Alani erano detti non più di «cinquantamila» («men» per il testo inglese) e si erano poi accresciuti per natalità e per l'assorbimento di altri barbari. Dunque: Vittore conta persone, Procopio conta uomini, e per lui 80.000 è un'esagerazione.
10. **Orosio VII 40** [L riassunto di un commento, trad. Fear]: «dopo aver compiuto per qualche tempo grandi stragi e distruzioni, tirarono a sorte i loro bottini e si stabilirono nelle terre che tengono ancora oggi». Dice nel 417-418 che Alani, Svevi, Vandali e altri si erano divisi la Spagna a sorteggio: è il passo sui «lotti».
11. **Paolo Diacono II 6-9, 26** [L]: vedi tabella 1.9. Paolo scrive circa 787-796, due secoli dopo, quindi è una fonte tarda e orale: lo dice anche la nota della pagina letta sulla data, che Paolo dà per la partenza dalla Pannonia. «Una moltitudine di genti di ogni sorta» (II 8, trad. Foulke).
12. **Ennodio, Pan. 26-27, Girolamo ep. 123.15** non letti (v. §0).

Passi che l'utente cita ma che qui NON sono letti: Ammiano XXXI 8 (vehicula: rinvio di Nefedkin), Zosimo IV 25, Orosio VII 38 e 43, Ennodio. Voglio un secondo giro di sola lettura su Moorhead (Vittore), Fear (Orosio) e Rolfe (Ammiano XXXI) con testo intero prima della costruzione.

### 2.2 Le posizioni moderne (LETTE solo dove dico [PDF])
- **Halsall 2016, «The Ostrogothic Military»** [PDF]: «il dibattito se i Goti fossero un "popolo in movimento" o semplicemente un esercito è incapace di facile risoluzione»; «le fazioni gotiche... sono descritte con donne e bambini al seguito. Ciò è stato preso come prova che erano un "popolo" in migrazione. Non ne segue necessariamente: anche gli eserciti romani portavano donne e bambini, come la maggior parte degli eserciti fino a ben dentro il Novecento»; ma ciò «non autorizza a escludere i Goti come "popolo in movimento"»; propone una via di mezzo «fazionale»: gruppo sociale con donne e bambini, in cui giovani guerrieri al servizio di capi più affermati sono l'elemento più importante. Nel 470-480 gli Ostrogoti «funzionavano in gran parte come un esercito» nelle vicende balcaniche. Indica Heather (difensore del «popolo in movimento»: Goths and Romans; The Goths, pp. 169-78; Goths, 124-9), Goffart (Barbarian Tides, pp. 203-5), Liebeschuetz («Alaric's Goths: Nation or army?»), Kulikowski («Nation versus army»), Halsall (Barbarian Migrations, pp. 189-94, 422-47).
- **Heather** (recensione BMCR di Goths and Romans, 332-489, [L]): i Goti vanno intesi come popolo, la coesione deriva dalla «massa» dei seguaci e non dalle dinastie regie (contro Wolfram). Visigoti e Ostrogoti come «raggruppamenti nuovi e di dimensioni mai viste» (recensione). Cifre di Heather non lette. Wikipedia attribuisce a Heather 15.000-20.000 uomini per i Vandali del 429 (secondario: già nel nostro testo; la frase dell'attuale pagina «Heather stima fra 15.000 e 20.000 combattenti» va ricontrollata su Heather).
- **Goffart** (recensione di Barbarian Tides): Visigoti e Ostrogoti sarebbero stati «in gran parte raccolte casuali di unità militari e seguito»; forma estrema, con Liebeschuetz (recensione). Per «i patti»: il «sistema delle parti d'imposta» (già in testo).
- Nota di prudenza: un errore di Wikipedia inglese, «Vandals», attribuisce a Procopio gli 80.000: è Vittore. Procopio dice «cinquantamila uomini» e 80 chiliarchi.
- Conclusione per la pagina: la posizione divergente va scritta: «Secondo Heather erano popoli interi in cammino; secondo Goffart e Halsall (con sfumature) gruppi armati con le loro famiglie, quel che c'era di tipico anche in un esercito romano».

## 3. Aspetto: carri, vesti, animali (NIENTE guardato: elenco di candidati)

Letto (con le fonti dette):
- **Carri**: a quattro ruote piene (dischi) [Nefedkin: «probabilmente a quattro ruote», ruote massicce: i Goti nel 537 li rotolano giù dalla collina contro i Bizantini, Procopio BG II 23.19-20]; copertura incerta: Plinio (NH VIII 143) dice che i carri dei Cimbri erano «case sopra carri»; Claudiano (In Rufinum II 129) parla di carri coperti di pelli di giovenchi («caesis obtendit plaustra iuvencis»); Ammiano per gli Alani: volta di corteccia [L]; tende nel campo fermo (Nefedkin, con fonti su Gothi in tenda).
- **Cerchio di carri (Wagenburg)**: Nefedkin [PDF]; per Adrianopoli, due file sono una ipotesi di Żygulski/Ferrill, non una fonte.
- **Animali**: buoi da tiro (non letto; ovvio ma da fonte), cavalli e «greggi di cavalle» (Paolo II 9, latino letto).
- **Armi**: sui carri con la punta all'esterno (Marcellino Comes 481).

Da GUARDARE, con licenza da verificare (non visti qui): rilievo del Tropaeum Traiani ad Adamclisi con barbari in marcia (Nefedkin fig. 2: carro a quattro ruote con persone; è del II secolo, quindi Daci/Sarmati/Bastarni, non Goti: ok come «tipo di carro» con la didascalia giusta); Colonna di Arcadio, disegni della Freshfield Album (Cambridge, 1574): colonna eretta nel 403, coperta di rilievi dei Goti (A): ricerca confermata dal solo fatto che la colonna esiste e ha disegni; il contenuto dei rilievi NON è stato letto; dittico di Stilicone (Monza): Stilicone con scudo e lancia, moglie Serena e figlio Eucherio: immagine non guardata qui; Missorium di Teodosio (Madrid): guardie barbare; i Barberini; mosaici di Ravenna (Sant'Apollinare Nuovo: Teodorico, già nel progetto); corredi (Domagnano, Pietroasele): non cercati.
Cosa si può disegnare con certezza minima: carro a quattro ruote piene con timone e giogo di buoi (schema, ispirato ad Adamclisi), donne e bambini a piedi o sul carro (Nefedkin da Malco/Procopio), cerchio di carri per l'accampamento (Ammiano XXXI), armi sui carri, cavalli, greggi. Resta SCHEMA: stoffe e colori, forme delle tende, il modello esatto del carro, il numero di carri per famiglia (Nefedkin: 2-3 persone, deduzione).

## 4. IL FINALE: che cosa resta e proposta

Date dei regni (verificate nelle schede e nel progetto; non rilette qui): Visigoti Tolosa 418-507, poi Toledo fino al 711; Vandali Cartagine 439-534; Burgundi 443/472-534; Ostrogoti Italia 493-553; Franchi (Clodoveo) 481/486-; Longobardi Italia 568/569-774; Angli e Sassoni nel V secolo.
Quanti rispetto ai Romani: **NON TROVATO con cifre lette**. Cercato: recensioni di Heather e Goffart (BMCR), estratto Cambridge di Halsall 2007 (PDF illeggibile, solo struttura), Halsall 2016 [PDF: non dà una stima della popolazione ostrogota], Wikipedia Vandals (solo la cifra di Heather per l'esercito, secondaria). Servono: Heather, Empires and Barbarians (stime sui Goti), Halsall 2007 pp. 422-47, Wickham, Framing the Early Middle Ages, per le proporzioni (a memoria: dalle 100.000 alle poche centinaia di migliaia contro decine di milioni di sudditi: **non da scrivere finché non è letto**).
Lingua e legge (a memoria, da verificare prima di usarlo in pagina): in Italia e Gallia sopravvive il latino; il gotico e il vandalo scompaiono; leggi diverse per Romani e barbari (Editto di Teoderico, Breviario di Alarico 506). Halsall 2016 [PDF] conferma un punto vicino: la sparizione dell'identità gotica «ostrogota» dopo il 554, e dice che Ennodio e Cassiodoro parlano dei Goti come soldati. Vedi in particolare le note su Cassiodoro Variae 2.16 (Halsall n. 17).

**Finale proposto (una sola idea forte: «i popoli arrivarono con i carri e finirono per diventare i nuovi abitanti, non i vincitori che sostituiscono»)**:
1. Dal 376 al 568 ogni popolo arriva a Roma con famiglie e carri: nel 568 i Longobardi sono gli ultimi a muoversi come popolo intero (Paolo II 7: «con mogli, figli e ogni masserizia»).
2. Poi i carri si fermano: i confini del 568 sono quelli che restano per secoli (carta dei regni, senza frecce).
3. Il numero degli arrivati è piccolo rispetto ai Romani, ma le stime divergono (Heather, Goffart, Halsall: dire che non c'è accordo).
4. Anche chi si ferma resta in parte romano: usa città, leggi e vescovi romani (da verificare con una fonte letta).
5. Dopo due generazioni la differenza fra «Goti» e «Romani» sparisce nei documenti (da leggere: Halsall, o Wickham).
6. Chiusa: «Roma non fu cancellata da un esercito: furono i popoli arrivati con i carri a diventare, a poco a poco, il suo Occidente».
Scrivere il punto 3-5 solo dopo aver letto le cifre e la fonte di lingua/legge: ora sono «a memoria».

## 5. Buchi (da passare all'utente)
- Cifre di popolazione (Heather, Goffart, Halsall, Wickham): non trovate/leggibili.
- Testi interi di Ammiano XXXI, Vittore I 1-2, Orosio VII 38-43, Ennodio Pan. 26-27, Zosimo IV 25, Giordane: letti solo in riassunto o per niente.
- Nessuna figura guardata.
- Gepidi, Eruli, Sciri, Rugi: solo memoria; nessun punto in `POPOLI`.
- Date e luoghi del finale (regni, legge, lingua): da rileggere.
- Non letti: `js/dati.js`, `fonti-recuperate.md`.

## 6. Per chi costruisce: sintesi (ordine di priorità)
1. Aggiungere a `POPOLI` rotte con punti per: Alani/Svevi separati dai Vandali 406-411; Visigoti già a posto; Ostrogoti 488-489 già a posto; Longobardi 568: punti già a posto + dettaglio «Monte del Re» (ipotesi, detta); Eruli/Sciri/Rugi/Gepidi: rimandare finché non sono letti.
2. La grafica: carri e famiglie sulla rotta come file di punti (non «guerrieri»); frecce lungo i percorsi; cerchio di carri a Adrianopoli (Ammiano XXXI: citato con riserva).
3. Testo di pagina «Quanti?»: tenere la divisione tra Vittore (persone) e Procopio (uomini, e 80 capi per apparire più numerosi) e correggere l'inciso «Heather stima fra 15.000 e 20.000» finché non è ricontrollato.
