# Le persone delle battaglie in 3D (Blender): fascicolo per chi costruisce

31 dicembre 2026. Raccoglie le tre parti verificate in `src/prove/ottim/battaglie35/` (`parte-1.md` Romani, `parte-2.md` avversari, `parte-3.md` Poitiers e Capo Bon) e il confronto col codice di oggi. Le fonti le hanno lette i tre controllori: chi ha scritto questo fascicolo ha letto le loro tre parti e il codice, non ha aperto fonti in rete né guardato le figure. Le immagini citate (`fig. NN`) stanno nelle cartelle `figure/` di `src/prove/fonti-utente/ricerca-35-*/` (una per parte). Il fascicolo è stato poi controllato una seconda volta: vedi in fondo «Correzioni della verifica». Poi vi è stata unita la Ricerca 36-1: vedi in fondo «Aggiunta del 31 dicembre».

Gradi: CONFERMATO, IN PARTE, SMENTITO, NON VERIFICABILE. IPOTESI: scelta di lavoro da dire in pagina. Gli esadecimali sono tinte proposte, non colori antichi.

## 1. Riassunto

1. Nessuna staffa, per nessuno, dal 260 al 468. Nel 732 i Franchi non ne hanno, salvo rare eccezioni; per alcuni Arabi sono probabili, per tutti no.
2. Ciò che si vede di più e oggi è sbagliato: gli Arabi di Poitiers sono disegnati come Romani in verde, con elmo a cresta e scudo ovale.
3. I Franchi di oggi hanno quasi tutti l'elmo, anche quello romano a cresta. L'elmo di metallo era raro: testa nuda o cuffia di cuoio.
4. Alle persone delle battaglie in Blender (`scene_popolo.py`) mancano cotta di maglia, fodero, archi, faretre, cavalli e scudi coi colori giusti. Cotta di maglia e spada nel fodero esistono già in `scene_artu.py` (`maglia`, `_spada`): si riusano. Archi, faretre e cavalli sono da fare.
5. Bastano quattro abiti nuovi (Unno, Vandalo, cavaliere di ferro, Shapur); il resto sono pezzi e varianti (elenco nella sezione 9).
6. L'elmo a cresta della compagnia va bene dal 312 al 451. Sui Romani del 260 è un errore: gli elmi a cresta cominciano verso il 280.
7. I Romani non vestono tutti di rosso: la tunica attestata è bianca, con ornati scuri; nel 312 anche ocra, rossa, verde.
8. La spada sta a sinistra, nel fodero.
9. Unni: arco lungo e asimmetrico (147 cm montato, il braccio di sopra più lungo), niente lancia, scudo piccolo.
10. Vandali: a cavallo, capo scoperto con i capelli a caschetto (non un elmo), tunica grigia, gambali rosso mattone, mantello ocra. Viene da un mosaico che forse non ritrae un Vandalo. Non c'è un "marinaio vandalo".
11. Persiani: il caso meglio documentato (elmo e maglia di Dura, graffito, rilievi). Shapur ha la corona a merli col globo.
12. Poitiers: elmo e cotta a uno o due su venti, spada a pochi, lancia mai sotto l'ascella.
13. Capo Bon: DECISO, di giorno, seguendo Procopio; nella nota si dice che Teofane racconta un assalto di notte. Solo Teofane dice "di notte", ma racconta barche lanciate da terra, non al traino come in Procopio (sezione 5). Oggi la scena è di giorno.
14. Barche incendiarie vuote, al traino di navi a vela. Niente fuoco greco, niente sifoni.
15. Buchi che restano: Valente, arciere persiano a piedi (nessuna immagine). Per Alani, Ostrogoti, Gepidi, Burgundi, marinai, pretoriani e fanti arabi ora c'è una scheda, ma è in gran parte IPOTESI.
16. A ponte Milvio i fanti di Massenzio hanno le squame; quelli di Costantino nel fregio del ponte solo tunica ed elmo. Costantino ha la corazza con frange.
17. Campi Catalaunici: nel metallo e nelle vesti i popoli si distinguono poco. Si riconoscono il Franco (ciuffo, ginocchia nude, scure), l'Unno (arco, niente lancia), l'Alano (a cavallo, di ferro); Ostrogoti e Gepidi solo con segni presi da un testo sul 454.

## 2. Battaglia per battaglia

### 260, Valeriano e Shapur

Da mostrare: fante romano, cavaliere romano, guardia, Valeriano, Shapur, cavaliere corazzato persiano, arciere persiano.

**Fante romano**

| pezzo | come si fa | grado |
|---|---|---|
| Elmo | calotta in un pezzo, bordo frontale in rilievo, paraguance larghi, paranuca; bronzo dorato #B5A080 o ferro; senza cresta né pennacchio. Attenzione: nella fig. 07 in cima si vede bene un pezzo di ferro scuro ad arco con un pomo, probabilmente il rinforzo incrociato (una pagina, vista solo in estratto, lo dice ricostruito): non farne una cresta | IN PARTE |
| Corazza | maglia al gomito (anelli 0,7-0,9 cm) o squame (da 1,3 x 1,3 a 3,5 x 2,5 cm), grigio ferro | IN PARTE |
| Scudo | ovale di assi, 107-118 x 92-97 cm, spesso 0,8-1,2, poco convesso, borchia 18,5-22 (misure di altri umboni di Dura: gli scudi trovati non furono mai finiti) | CONFERMATO forma e misure |
| Colore dello scudo | rosso #A83A28: nel rapporto solo uno scudo liscio ha resti di rosso sotto, un frammento è rosa scuro, uno non è dipinto; i tre dipinti hanno scene figurate | IN PARTE |
| Scudo rettangolare | raro; alto 102-105 cm, rosso con aquila e Vittorie, leone in basso; aggiungere la borchia. Larghezza dubbia (41 cm in museo, 66 di corda nello scavo) | IN PARTE |
| Spada | spatha a sinistra, tracolla dalla spalla destra; 80-97 cm | NON VERIFICABILE (misure) |
| Lancia o giavellotti | asta di legno, punta di ferro | NON VERIFICABILE (misure) |
| Tunica | maniche lunghe strette, orlo al ginocchio o sopra, bianco lana #E4DAC4 | CONFERMATO |
| Cintura | larga, rosso bruno #8A3B2A, fibbia ad anello, capo pendente | CONFERMATO |
| Calzoni | aderenti, scuri #4A4038 | CONFERMATO |
| Mantello | sagum fermato a destra, frangia, giallo bruno #9A7340 | CONFERMATO |
| Scarpe | chiuse alla caviglia, cuoio scuro | IN PARTE |
| Vessillo | quadrato circa 47 x 50 cm, rosso con figura d'oro, frangia, disco in cima | CONFERMATO |

L'affresco di Dura mostra uomini in veste di cerimonia: vale per la veste, non per l'assetto da battaglia.

**Cavaliere romano**

| pezzo | come si fa | grado |
|---|---|---|
| Elmo, tunica, mantello, scarpe | come il fante | IN PARTE |
| Corazza | camicia di squame o di maglia, maniche corte, sotto i fianchi | IN PARTE |
| Scudo, spada | ovale; spatha lunga | CONFERMATO lo scudo; NON VERIFICABILE la spada |
| Cavallo | coperta di squame con foro per la sella (cavaliere pesante); senza staffe | CONFERMATO la forma |
| Drago | testa di rame dorato a denti di sega, cresta, manica di stoffa | CONFERMATO |

**Guardia**: come il fante. Elmo ornato con cresta corta e disegno dello scudo: IPOTESI (NON VERIFICABILE).

**Valeriano** (rilievo di Naqsh-e Rostam; «36 fig. NN» = figure di `fonti-utente/ricerca-36-1-persone/zip/figure/`: 36 figg. 21, 31, 23). Quale figura sia è discusso: la lettura prevalente è l'uomo in piedi preso per il polso.

| pezzo | come si fa | grado |
|---|---|---|
| Tunica | stretta, maniche lunghe, a metà coscia | CONFERMATO |
| Cintura | fibbia grande ad anello, capi pendenti | CONFERMATO |
| Mantello | fibula tonda sulla spalla | CONFERMATO; colore IPOTESI |
| Corazza | nessuna nel rilievo | CONFERMATO per la figura in piedi |
| Testa | anziano; capelli fino alla nuca (corti sulla moneta), barba corta | IN PARTE |
| Corona | fascia o serto, non la corona a raggi della moneta | IN PARTE |
| Calzoni, scarpe | aderenti, basse | IN PARTE |

Non mettere: corona a raggi in battaglia, barba lunga. La testa di marmo di Copenaghen non è un viso certo (NON VERIFICABILE).

**Shapur**

| pezzo | come si fa | grado |
|---|---|---|
| Corona | merli a gradini e sopra un grande globo a spicchi (diametro 25-30 cm, stima); paraorecchie; nastri dietro; oro | CONFERMATO la forma; colore del globo NON VERIFICABILE |
| Capelli e barba | grande massa di riccioli fino alle spalle; barba corta con baffi; neri = IPOTESI | CONFERMATO |
| Collana | filo di grosse perle | CONFERMATO |
| Busto | tunica aderente a maniche lunghe; due bandoliere incrociate, cintura con nastri | CONFERMATO nel disegno; colori NON VERIFICABILI |
| Calzoni | larghi, a pieghe fitte e ondulate | CONFERMATO |
| Scarpe | basse, con lacci a nastro | CONFERMATO |
| Spada | lunga, dritta, fodero sotto il ginocchio, a sinistra, mano sull'elsa | CONFERMATO |
| Cavallo | piccolo sul cavaliere, petto largo, coda annodata, grandi fiocchi su catene, dischi sui finimenti; senza staffe | CONFERMATO |
| Corazza | nessuna, nel trionfo | CONFERMATO |

**Cavaliere corazzato persiano**

| pezzo | come si fa | grado |
|---|---|---|
| Elmo | tipo Dura: alto a uovo, due metà, perno in cima, maglia pendente; 25 x 16 x 25,5 cm; ferro | CONFERMATO la forma; misure IN PARTE |
| Elmo, altro tipo | cono a fasce con pennacchietto (graffito). Non fonderlo col primo | CONFERMATO nel graffito |
| Busto | maglia infilata dalla testa, maniche poco sotto il gomito; oppure maglia o squame sopra e lamine verticali sull'addome | IN PARTE (maglia); CONFERMATO (graffito) |
| Braccia e gambe | lamine curve orizzontali sovrapposte | CONFERMATO nel graffito |
| Tridente sul petto | non metterlo | NON VERIFICABILE |
| Lancia | lunghissima (3,5 m = IPOTESI), a due mani, senza scudo | CONFERMATO l'uso |
| Spada | lunga, dritta; pomo di giada | IN PARTE |
| Faretra | lunga, a tubo, a destra, penne in vista | CONFERMATO |
| Cavallo | coperta di squame fino al ginocchio e testiera; oppure gualdrappa con segni ripetuti e grossi fiocchi | CONFERMATO |

**Arciere persiano a piedi** (non c'è un'immagine di arciere a piedi)

| pezzo | come si fa | grado |
|---|---|---|
| Copricapo | cuffia aderente con falda su nuca e una spalla | CONFERMATO la forma; data NON VERIFICABILE |
| Collo | cerchio liscio | CONFERMATO |
| Veste | tunica al ginocchio, maniche lunghe, cintura; calzoni aderenti | CONFERMATO; colori NON VERIFICABILI |
| Arco | composto, punte rigide in avanti | IN PARTE |
| Faretra | a tubo (presa da un cavaliere) | IN PARTE |
| Spada lunga | per un arciere è IPOTESI | IPOTESI |
| Corazza | nessuna | IPOTESI |

**Fante persiano con lo scudo** (chi non tira con l'arco)

| pezzo | come si fa | grado |
|---|---|---|
| Scudo | rettangolare, alto, bastoncini e pelle cruda, 51 x 102 cm (Yale 1933.470, da Dura) | CONFERMATO l'oggetto; uso persiano IPOTESI |
| Testa | cappuccio morbido su orecchie e nuca | CONFERMATO (36 fig. 24, uomini in parata) |
| Veste | tunica al ginocchio con cintura | CONFERMATO nella stessa figura |
| Armi | lancia; spada lunga davanti | CONFERMATO nella stessa figura (nessun arco) |

Ammiano XXIV 6, 8 descrive fanti con scudi lunghi e curvi di vimini e cuoio, ma nel 363. Non usare XXIV 2, 10 (difensori di una città) per la corazza.

### 312, ponte Milvio

Da mostrare: fante di Costantino, fante di Massenzio, i due cavalieri, pretoriani (solo con Massenzio), Costantino, Massenzio.

**Fante** (la ricerca veste soprattutto Costantino)

| pezzo | come si fa | grado |
|---|---|---|
| Elmo | due mezze calotte con cresta bassa rivettata, paraguance con intaglio per l'occhio, paranuca; ferro #8C8C8C. Cresta alta solo su pochi | CONFERMATO la forma |
| Fuori combattimento | berretto cilindrico basso, bruno | CONFERMATO |
| Corazza | alcuni con orlo a lembi e gonnellino a strisce, molti in sola tunica | CONFERMATO che sono misti |
| Scudo | ovale grande (due terzi dell'uomo) o quasi tondo, borchia | CONFERMATO |
| Segno sullo scudo | X girata col vertice alto ripiegato (⳨ o ☧); colore chiaro = IPOTESI. Solo per Costantino | IN PARTE |
| Armi | lancia; dardi piombati nello scudo per alcuni; spatha a sinistra | CONFERMATO lancia e dardi |
| Tunica | maniche lunghe, al ginocchio, bande ai polsi, tondi su spalle e orlo; bianca con ornati bruno viola, anche ocra, rossa, verde | CONFERMATO la forma; colori IN PARTE |
| Gambe | calzoni aderenti, fasce scure ai polpacci | CONFERMATO |
| Mantello | al polpaccio, fibula a destra, giallo bruno; rosso ai capi | CONFERMATO |
| Insegne | aste con statuetta in cima; nessun segno cristiano | CONFERMATO |

**Fante di Massenzio** (fregio del ponte e assedio di Verona: 36 figg. 13-15, 18). Si riconosce dalle squame.

| pezzo | come si fa | grado |
|---|---|---|
| Corazza | camicia a squame fino all'anca | CONFERMATO nel fregio del ponte; a Verona IN PARTE (vedi l'aggiunta) |
| Elmo | calotta con paraguance, alcuni con cresta; in acqua qualcuno a capo scoperto | CONFERMATO |
| Scudo | ovale o tondo con borchia, nel fiume piccoli | CONFERMATO la forma; colore IPOTESI |
| Armi | lancia o giavellotto (dalle mura); spada al fianco | CONFERMATO la lancia; spada IPOTESI |
| Veste, scarpe | maniche lunghe, calzoni aderenti | IN PARTE (pietra consumata); colori IPOTESI |

Senza il segno sullo scudo. Non mettere: segni cristiani, scorpioni, scudi a tegola. Lattanzio nomina anche leve di Mauri e Getuli (letto in riassunto). Zosimo II 15 dà a Massenzio Romani e Italici, Africani, Siciliani.

**Costantino e i suoi** (in più rispetto alle tabelle «Fante» e «Cavalieri»)

| pezzo | come si fa | grado |
|---|---|---|
| Costantino | corazza con frange, mantello, viso raso, più alto | CONFERMATO (36 fig. 16) |
| Due uomini dietro di lui | scudo ovale grandissimo, dal collo a sotto il ginocchio | CONFERMATO la forma (36 figg. 16, 32); che siano «guardie» è IPOTESI |
| Elmo dei Cornuti | calotta a ciotola con falda dietro, due corna sottili a mezzaluna davanti | CONFERMATO dal testo (Koortbojian e Lenski pp. 353-354); non si leggono nelle figure dello zip |
| Scudo dei Cornuti | due teste di capra affrontate | CONFERMATO (stesso, p. 353) |
| Portainsegne | corazza con frange, elmo crestato, Vittoria e Sole in cima all'asta | CONFERMATO (stesso, p. 352) |
| Arcieri | capo scoperto, capelli mossi | CONFERMATO la forma (36 fig. 17); che siano Mauri IN PARTE |

Corna solo ai Cornuti. Nel fregio del ponte i suoi vincitori non hanno corazza: non vale per tutto l'arco.

**Cavalieri**

| pezzo | come si fa | grado |
|---|---|---|
| Di Massenzio | squame fino alle cosce, con maniche; scudo ovale | CONFERMATO |
| Di Costantino | tunica, mantello corto, elmo con cresta, lancia | CONFERMATO |
| Elmo tipo Deurne | argento dorato #C8A14A con borchie in file; solo un ufficiale (è del 319 circa) | CONFERMATO l'aspetto |
| Sella | coperta con frange, cinghie su petto e groppa, senza staffe | CONFERMATO |

**Capi e guardie**

| pezzo | come si fa | grado |
|---|---|---|
| Pretoriani | solo dalla parte di Massenzio; come il suo fante, ultima resistenza presso il ponte | IN PARTE (il panegirico XII (9) 17 non li nomina; Zosimo II 17); abito proprio IPOTESI |
| Guardia di Costantino | scudo grandissimo; busto coperto (tunica) | scudo CONFERMATO, il resto IPOTESI |
| Elmo dell'imperatore | gemmato, con cresta di piume o ventaglio | IN PARTE |
| Spada e cintura dei capi | elsa a becco d'aquila, cintura a castoni | CONFERMATO |
| Labaro | non disegnarlo come certo: la moneta è del 327 | CONFERMATO solo per il 327 |

### 378, Adrianopoli

Da mostrare: fante, cavaliere leggero, clibanario, candidato accanto a Valente, Goto a piedi, Goto a cavallo. Draghi e vessilli si possono disegnare nella marcia. Ammiano XXXI 12, 10 (riletto in latino) dice che l'esercito muove le insegne militari (`signa praepropere commoventur`) e che dentro le mura restano il tesoro e le altre insegne del potere imperiale (`principalis fortunae insignia`). La scheda della pagina (`js/infografiche.js:2250`, «insegne militari restano ad Adrianopoli») è sbagliata: vedi la sezione 4.

**Fante romano**

| pezzo | come si fa | grado |
|---|---|---|
| Elmo | due o quattro parti, fascia centrale, cresta di metallo, a volte disco col ☧; paraguance e paranuca; ferro #7D7A74 | CONFERMATO |
| Corazza | maglia a maniche corte, non su tutti | CONFERMATO che c'erano; taglio IN PARTE |
| Scudo | ovale largo o tondo, 90-110 cm; rosso, blu, verde, giallo con cerchi, stelle, mezzelune | IN PARTE (copie del 1436) |
| Armi | spatha a sinistra; spiculum (ferro 22 cm, asta 163); verutum (12 e 104); cinque dardi piombati nello scudo | CONFERMATO il testo di Vegezio |
| Veste | tunica bianca con ornati; sagum giallo bruno con fibula a tre pomi | CONFERMATO la forma; colore IN PARTE |
| Insegne | drago per coorte (drappo porpora), vessillo per centuria | CONFERMATO |

**Cavalieri e guardia**

| pezzo | come si fa | grado |
|---|---|---|
| Leggero | come il fante, mantello corto | IN PARTE |
| Clibanario | ferro da capo a piedi, maschera, lamine ad anelli su braccia e gambe | CONFERMATO il tipo |
| Suo cavallo | ventre e fianco basso scoperti | CONFERMATO (battaglia del 357) |
| Candidato: veste | tunica bianca, cintura; nessuna corazza a corte | IN PARTE |
| Candidato: testa | caschetto lungo, collare rigido d'oro (figure del 390) | IN PARTE |
| Candidato: scudo e lancia | scudo ovale enorme, dal mento a sotto il ginocchio, con raggi e volute; lancia più alta dell'uomo | CONFERMATO |

**Valente**: nessuna scheda. La veste di oggi resta IPOTESI.

**Goto a piedi**

| pezzo | come si fa | grado |
|---|---|---|
| Testa | nuda, capelli al collo, barba lunga a punta | CONFERMATO nella pietra; che siano Goti è un'interpretazione |
| Casacca di pelo | a ciocche, a mezza coscia, sulle spalle, con la manica vuota che pende | IN PARTE |
| Tunica, calzoni, scarpe | tunica al ginocchio a maniche lunghe; calzoni lunghi; scarpe chiuse | CONFERMATO; colori IPOTESI |
| Armi | clave di legno scagliate, piccoli giavellotti | CONFERMATO (estratto) |
| Spada, ascia | per pochi | IN PARTE |
| Scudo | tondo; diametro non provato | NON VERIFICABILE (misura) |
| Elmo, corazza | di regola no | NON VERIFICABILE |
| Fibula | semplice, una; le coppie sono femminili | IN PARTE |
| Borchia dorata di Vermand | lusso di un militare al servizio di Roma: non sui Goti comuni | CONFERMATO la forma |

**Goto a cavallo** (torna con Alateo e Safrace, insieme ad Alani): come il fante, mantello a destra, senza staffe. Elmo e maglia romani per pochi, scudo più piccolo: IPOTESI.

### 451, Campi Catalaunici

Da mostrare: fante e cavaliere romani, Ezio, Unno a cavallo, Visigoto. Niente imperatore.

**Romani**

| pezzo | come si fa | grado |
|---|---|---|
| Elmo | dorato o grigio con cresta; pennacchio arancio #D8702F | IN PARTE (modello d'arte; nessun pennacchio trovato) |
| Corazza | pochi, maglia corta | NON VERIFICABILE |
| Scudo | ovale, borchia, orlo chiaro; azzurro, arancio, grigio, bruno con volute; su alcuni il monogramma | CONFERMATO nei mosaici |
| Armi | lancia lunga ad asta rossa o scura; spatha a sinistra | CONFERMATO la lancia |
| Veste | tunica corta bianca con bande; mantello arancio #C2622B, azzurro o bruno | CONFERMATO nei mosaici |
| Gambe | lacci bianchi e rossi incrociati, scarpe basse aperte sul dorso | CONFERMATO nei mosaici |
| Cavaliere | elmo col pennacchio, scudo, lancia, mantello corto; cavallo bianco, grigio o bruno con finimenti rossi; senza staffe | CONFERMATO nei mosaici |

Corazze a muscoli e gonnellini a frange dei mosaici: convenzione d'arte, non copiarli.

**Ezio** (modello: un generale del 400 circa, non un suo ritratto)

| pezzo | come si fa | grado |
|---|---|---|
| Testa | scoperta, capelli corti, barba corta | CONFERMATO come modello |
| Veste | tunica sopra il ginocchio, cintura, lungo mantello ricamato sulla spalla destra, scarpe basse | CONFERMATO come modello |
| Armi | scudo ovale a scaglie con due bustini (circa 85 cm, stima), lancia più alta di lui, spada a sinistra | CONFERMATO come modello |
| Guardie private | come i candidati del 378 | NON VERIFICABILE |

**Unno a cavallo**

| pezzo | come si fa | grado |
|---|---|---|
| Arco | montato 147 cm; braccio di sopra più lungo (9:7); doppia curva, presa arretrata, punte lunghe e diritte in avanti; placche chiare di palco di cervo a punte e presa | CONFERMATO come ricostruzione; colori IPOTESI |
| Frecce | ferro a tre alette, asta 73-90 cm | CONFERMATO |
| Faretra, custodia | faretra che si allarga in basso, a destra, punte in su; fodero per l'arco montato | IN PARTE |
| Testa | berretto curvo di pelo o pelle; senza barba o con poca | CONFERMATO il berretto; barba IN PARTE |
| Veste | tunica smorta di lino o pellicce cucite; pelli di capra sulle gambe; scarpe senza forma | CONFERMATO (estratto) |
| Armi corte | spada lunga (a due tagli fino a 90 cm, o a un taglio); niente coltellaccio a un taglio | IN PARTE: le fonti divergono sull'arma corta di 50-60 cm (Kazanski 2025, p. 233: nelle tombe unne della steppa non c'è) |
| Scudo | piccolo, legno e pelle | IN PARTE |
| Capi | elmo romano a cresta (forse con nasale), maglia, cintura pesante con oro | CONFERMATO elmo e maglia; cintura IN PARTE |
| Laccio, frusta | laccio di strisce intrecciate; frusta corta | CONFERMATO |
| Cavallo e sella | testa grossa, criniera lunga, collo forte, gambe corte, magro; sella rigida di legno ad arcioni alti; senza staffe | CONFERMATO |
| Lancia | nessuna | CONFERMATO come assenza |

**Visigoto**

| pezzo | come si fa | grado |
|---|---|---|
| Capelli, casacca, scarponi | come nella scheda da Sidonio | NON VERIFICABILE |
| Spada lunga | lama larga a due tagli, impugnatura rivestita d'oro, guardia e pomo a barra | CONFERMATO (tesoro di Pouan: un germanico, non per forza goto) |
| Arma corta | a un taglio, pomo a granati, lunga 0,78 della spada | CONFERMATO |
| Foderi | legno e cuoio (IPOTESI), bocchette e puntali a granati; non bianchi | SMENTITO il bianco |
| Gioielli | collare d'oro liscio a gancio, bracciale massiccio aperto, fibbie d'oro con granati | CONFERMATO |
| Elmo, maglia | | NON VERIFICABILE |
| A cavallo con la lancia | accanto ai fanti: la cavalleria di lancieri è il nerbo | IN PARTE (Kazanski, L'armée, p. 414; per la seconda metà del secolo) |

La spada di Pouan è di popolo ignoto. Gli scarponi e le pellicce della lettera IV 20 di Sidonio non sono di un popolo nominato.

**Franco del 451** (da tutte e due le parti). Non è il Franco del 732.

| pezzo | come si fa | grado |
|---|---|---|
| Testa | nuda, capelli rossicci tirati sulla fronte, nuca rasata; viso raso, baffi sottili | CONFERMATO (Sidonio, carme V; lettera VIII 9) |
| Veste | aderente, ginocchia nude; colori sobri | forma CONFERMATO; colori IPOTESI |
| Cintura | larga (circa 9 cm), fibbia piccola, tubetto di bronzo davanti | larghezza CONFERMATO; forma IN PARTE (tombe di 20-40 anni prima) |
| Mantello | corto, fibula sulla spalla destra | IN PARTE |
| Scure da lancio | testa che si allarga al taglio, manico corto; non la francisca a doppia curva | uso CONFERMATO; forma IN PARTE |
| Lancia, giavellotto | punta a foglia; qualche ango (asta di ferro sottile, piccola punta a uncini) | CONFERMATO la lancia; ango IN PARTE |
| Scudo | tondo, umbone a cono o calotta | forma IN PARTE; diametro 80-90 cm IPOTESI |
| Spada, sax | spada di 87-94 cm a pochi; sax corto e stretto a pochi | IN PARTE |
| Scarpe | basse, di cuoio | IPOTESI |
| Elmo, corazza | di regola no | IPOTESI |

Da lontano: ciuffo in avanti, ginocchia nude, cintura larga, scure in mano. Non mettere: elmo a spicchi, seta.

**Alano** (con Ezio, al centro; a cavallo)

| pezzo | come si fa | grado |
|---|---|---|
| Armatura | di ferro: camicia di maglia fin quasi al ginocchio | «di ferro» CONFERMATO (Costanzo, Vita di Germano 28); maglia IPOTESI |
| Testa | elmo di ferro a fasce; capelli biondo scuro | elmo IPOTESI; capelli IN PARTE (Ammiano, Alani dell'Est, circa 390) |
| Lancia, spada | lancia lunga; spada lunga con guardia di ferro stretta | IPOTESI (modello Jakuszowice, popolo non noto) |
| Cavallo | morso ad anelli, piastrine; senza staffe | IPOTESI (reperto vicino) |

Da lontano: il gruppo tutto a cavallo e grigio ferro. Non mettere: teste scalpate sul cavallo, spada di Altlussheim data come alana.

**Ostrogoto** (con Attila)

| pezzo | come si fa | grado |
|---|---|---|
| Lancia | lunghissima, a due mani a cavallo, anche a piedi: è il segno | IN PARTE (Giordane 261, sul 454) |
| Testa | capelli lunghi sul collo, barba corta | NON VERIFICABILE |
| Veste, mantello | tunica al ginocchio a maniche lunghe, una fibula a destra | IPOTESI |
| Cintura | fibbia ovale grossa; oro e pietre rosse ai capi | IN PARTE (moda comune) |
| Scudo, spada dei capi | tondo con umbone; spada come l'Alano | IPOTESI |

Non mettere: un «corredo ostrogoto» del 451, le due fibule sulle spalle.

**Gepido** (con Attila; fante con la spada in pugno)

| pezzo | come si fa | grado |
|---|---|---|
| Spada lunga | due tagli, fodero con guarnizioni d'argento, disco d'ambra alla cinta | CONFERMATO nella pagina ungherese su Érmihályfalva (circa 450); «gepido» è un'attribuzione per il luogo |
| Pugnale | 52 cm, fodero di legno e cuoio | IN PARTE |
| Scudo | umbone di ferro | CONFERMATO l'umbone; misura IPOTESI |
| Uso | a piedi | IN PARTE (Giordane 261, sul 454) |
| Vesti, elmo | | IPOTESI |

Non mettere: insegna a testa d'aquila, ori di Apahida (più tardi).

**Burgundo** (da tutte e due le parti)

| pezzo | come si fa | grado |
|---|---|---|
| Statura | 10-15 cm più alto (scelta nostra) | IPOTESI (i «sette piedi» di Sidonio sono una battuta) |
| Capelli | lunghi e lucidi di grasso | CONFERMATO (Sidonio, carme XII, circa dieci anni dopo) |
| Cintura | larga del tipo militare | IN PARTE |
| Lancia, scudo tondo, mantello a destra | come il Franco | IPOTESI |
| Spada | solo ai capi | IPOTESI |

Non mettere: scure a tutti; il corteo della lettera IV 20 come vesti burgunde.

### 468, Capo Bon

Da mostrare: Vandalo, marinaio romano, soldato romano a bordo, Basilisco e Giovanni.

**Vandalo** (mosaico del 500 circa; che sia un Vandalo è un "forse"; è disarmato)

| pezzo | come si fa | grado |
|---|---|---|
| Testa | caschetto a metà collo, barba corta o baffi | CONFERMATO nel mosaico |
| Tunica | maniche lunghe, cintura sottile rossa, polsini a scacchi, scollo orlato; grigia #94908e con luci ocra #bda895 | CONFERMATO |
| Gambe | coscia chiara #e8dfcd; dal ginocchio rosso mattone #a1715e; scarpe basse scure #151d32 | CONFERMATO |
| Mantello | gonfio, ocra #b19a7a | CONFERMATO |
| Cavallo | grigio pomellato #9fa0a0, croce sulla coscia; gualdrappa rossa #865347 con bordo a quadretti; senza staffe | CONFERMATO |
| Armi | lancia e spada; né arco né giavellotto | CONFERMATO (Procopio, per il 496-523) |
| Elmo, maglia, drago | | NON VERIFICABILE |

Sulle navi il Vandalo è senza cavallo: stesso abito, è IPOTESI. Procopio dice che i Vandali non sapevano combattere a piedi (parla del 496-523).

**Marinaio e soldato a bordo**

| pezzo | come si fa | grado |
|---|---|---|
| Marinaio e rematore | capo scoperto, tunica corta, gambe nude o fasciate, piedi nudi; niente armatura | NON VERIFICABILE (IPOTESI) |
| Pertica | per scostare le barche in fiamme, in mano a soldati e marinai | CONFERMATO (Procopio I 6, 20-21) |
| Coltello, remo | | IPOTESI |
| Rematori dei dromoni | anche combattenti, sotto un ponte | CONFERMATO per il 533 (Procopio I 11, 15-16); per il 468 IPOTESI |
| Esploratori | vele, funi e vesti azzurro mare | CONFERMATO come precetto (Vegezio IV 37), solo navi da ricognizione |

**Soldato imbarcato** (Vegezio IV 44: dà una regola, non descrive quel giorno)

| pezzo | come si fa | grado |
|---|---|---|
| Corazza | di ferro, maglia o squame: più coperto di un fante a terra | «corazzato» CONFERMATO; il tipo IPOTESI |
| Elmo | con cresta corta | elmo CONFERMATO; forma IPOTESI |
| Schinieri | uno o due | CONFERMATO il precetto |
| Scudo | ovale, più robusto e grande del solito | CONFERMATO il precetto; misura IPOTESI |
| Armi | giavellotti, frecce, fionde, falci e arpioni, spada | CONFERMATO il precetto |
| Tunica, calze | colori dell'Iliade ambrosiana (36 figg. 27, 28; circa 500) | IPOTESI |

**Basilisco e Giovanni** (nessun ritratto: immagini di imperatori e di eroi)

| pezzo | come si fa | grado |
|---|---|---|
| Elmo | calotta con cresta e pennacchio, senza diadema | IN PARTE (tipo di moneta, 36 fig. 25) |
| Corazza, cintura | a muscoli con frange, o a squame; cintura di comando | IPOTESI |
| Mantello | lungo, fermato a destra, non porpora | IN PARTE |
| Gambe | calze aderenti rosse o verdi, scarpe basse | IN PARTE (colori del 500 circa) |
| Armi | spada, lancia, scudo | IN PARTE |

Non mettere: diadema, porpora, il verde del Colosso di Barletta (è patina del bronzo). Giovanni combatte dal ponte e salta in mare armato (Procopio I 6, 22-24).

### 732, Poitiers

Da mostrare: Franco a piedi, qualche ricco a cavallo, cavaliere arabo, Berbero. Tende.

**Franco**

| pezzo | come si fa | grado |
|---|---|---|
| Testa | nuda o cuffia di cuoio; capelli medi, barba corta (IPOTESI) | CONFERMATO l'elmo raro |
| Elmo (uno o due su venti) | calotta di ferro a fasce di ottone incrociate, nasale, guanciali, maglia dietro | CONFERMATO la forma (reperto anglosassone vicino) |
| Corazza (gli stessi) | corta, a scaglie o a maglia: le miniature disegnano scaglie, e secondo Coupland nessuna immagine del IX secolo mostra la maglia | IN PARTE |
| Schinieri | non disegnarli | forma NON VERIFICABILE |
| Scudo | tondo, tavole e cuoio, un poco concavo; circa 80 cm nelle miniature del IX secolo, 52-70 cm i resti dell'VIII (Coupland): per il 732 stare su 65-75 (scelta nostra); colore non noto | CONFERMATO tondo; diametro IN PARTE |
| Borchia | ferro, a pan di zucchero, tesa larga con ribattini, bottone in punta, 15-20 cm | CONFERMATO la forma |
| Lancia | foglia lunga e stretta, lunga gorbia, asta 2-2,5 m (IPOTESI), senza alette | CONFERMATO |
| Uso | di punta dall'alto o lanciata; mai sotto l'ascella | CONFERMATO |
| Spada (pochi) | dritta a due tagli, 90-100 cm, guardia corta, pomo basso, fodero di cuoio | CONFERMATO |
| Sax | un taglio, 65-80 cm, fodero con file di borchie di bronzo, di traverso davanti | CONFERMATO |
| Arco, scure | pochi archi; scure da lancio no | IN PARTE; NON VERIFICABILE |
| Veste | tunica al ginocchio a maniche lunghe, orlo riportato; rosso mattone, ocra, bruno, grigio | CONFERMATO la forma; colori IPOTESI |
| Mantello | corto, con fibbia; non azzurro | IN PARTE |
| Gambe | brache, calze scure o fasce, scarpe basse | CONFERMATO |
| Cintura | larga, fibbia e placche | CONFERMATO |
| Ricco a cavallo | senza staffe (le eccezioni erano rare), lancia in mano alta | CONFERMATO |

Fermi e serrati "come un muro", con le spade (Cronaca del 754). Che fossero tutti a piedi è una deduzione.

**Cavaliere arabo**

| pezzo | come si fa | grado |
|---|---|---|
| Testa | capelli corti ricci, benda annodata con le punte al vento; turbante o elmo ai capi | CONFERMATO la benda (scena di caccia); il resto IPOTESI |
| Veste | tunica chiara a maniche lunghe, falde ampie; calzoni larghi chiusi alla caviglia; scarpa a punta | CONFERMATO la forma; colori IN PARTE |
| Arco e faretra | arco composto grande; faretra lunga e piatta, ocra decorata, a destra | CONFERMATO |
| Lancia, spada dritta | armi principali | IPOTESI (la fig. 11 non le mostra) |
| Maglia | pochi capi | IPOTESI |
| Sella | coperta con nappe, pendagli a pettorale e sottocoda | IN PARTE |
| Staffe | anello tondo con occhiello, a metà dei cavalieri (scelta nostra) | IN PARTE |
| Cavallo | vari manti, senza bardatura | IN PARTE |

**Fante arabo** (nessuna immagine di un fante di Spagna dell'VIII secolo)

| pezzo | come si fa | grado |
|---|---|---|
| Testa | elmo a punta a spicchi con falda, oppure turbante | IPOTESI (36 fig. 30: busto piccolo di Khirbat al-Mafjar, in Siria-Palestina) |
| Scudo | tondo, medio, con borchia, orlo giallo o rosso | IN PARTE (36 fig. 29; affresco ricostruito) |
| Gambe | fasce rosse e grigie | IN PARTE |
| Corazza | ai più nessuna; a pochi maglia o squame | IPOTESI |
| Armi | lancia, spada a tracolla | IPOTESI |

Non mettere: scimitarra curva; la corazza a file di frange di Mafjar (in parte è anche rifatta in gesso); il turbante nero come divisa. Le figg. 29 e 30 sono due sculture diverse: non montarle insieme, non ricalcarle (licenza non affidabile).

**Berbero**: testa nuda o col lembo del mantello, tunica corta di lana grezza, mantello spesso bianco sporco o bruno, giavellotti, scudo piccolo, senza staffe. Tutto IPOTESI.

**Tende**: molte, in ordine, in piedi e vuote all'alba (CONFERMATO). Forma: cono chiaro a spicchi, palo col pomo, apertura ad arco (IPOTESI).

## 3. La compagnia di oggi contro le fonti

Codice: `src/prove/strumenti-3d/umani/scene_popolo.py`, `vesti.py`, `cose.py`. In ordine dal difetto più visibile.

| # | abito o pezzo di oggi | va bene | cambia | per quale data |
|---|---|---|---|---|
| 1 | `franco` (`pf_*`): elmo romano a cresta su tutti | tunica a maniche lunghe, brache, scarpe basse, barba corta | via l'elmo romano: testa nuda o cuffia di cuoio; elmo a fasce incrociate a uno o due su venti | 732 |
| 2 | scudo di `franco` e `arabo`: tondo 84 cm, blu a raggi, borchia bassa | tondo per il Franco | Franco: 70-80 cm, legno e cuoio, borchia a pan di zucchero. Arabo: il blu e il tondo non hanno prove; scudo piccolo e neutro, IPOTESI, o nessuno | 732 |
| 3 | `arabo`: tunica verde, fascia sul capo, senza arco | benda, tunica lunga, calzoni chiari larghi | tunica chiara; arco composto e faretra piatta; spada dritta; fascia con le punte al vento | 732 |
| 4 | corazza: solo squame; nessuna maglia | le squame vanno per i Romani del 260 e i cavalieri di Massenzio | aggiungere la cotta di maglia al gomito, partendo da `maglia` di `scene_artu.py`; per i Franchi vanno bene anche le scaglie | 260, 378, 451, 732, Persiani |
| 5 | `romano`: elmo tardo a cresta | 312 e 378 | 260: calotta senza cresta. 451: pennacchio arancio. Paraguance: ci sono | 260, 451 |
| 6 | `barbaro` (`pb_*`): un solo abito per tutti, scudo ovale rosso | tunica lunga, brache, barba | Goto: casacca di pelo con manica pendente, barba lunga, scudo tondo, clava o giavellotto. Visigoto: collare, bracciale, fibbie d'oro. Non usarlo per gli Unni | 378, 451 |
| 7 | `persiano`: tunica arancio, calzoni stretti, berretto di feltro | maniche lunghe, capelli lunghi scuri, barba | cuffia con falda su nuca e spalla, cerchio al collo, spada lunga; calzoni larghi a pieghe solo ai grandi | 260 |
| 8 | spada solo in mano; nessun fodero | lama dritta | fodero sul fianco sinistro con tracolla o cintura (c'è già `_spada` in `scene_artu.py`); sax di traverso per i Franchi | tutte |
| 9 | scudo ovale `romano`: 72 x 100 cm (con la lancia 74 x 108), rosso | ovale, borchia, rosso nel 260 | 260: 107-118 x 92-97. 312: col segno per Costantino. 451: azzurro, arancio, grigio, bruno | 260, 312, 451 |
| 10 | tunica `romano` color lana scura | maniche lunghe, tondi scuri, fasce ai polsi | bianco lana #E4DAC4; nel 312 qualche ocra, rossa, verde; cintura larga rosso bruno | 260-451 |
| 11 | mantello bruno scuro | fibula a destra | giallo bruno #9A7340; nel 451 arancio o azzurro | tutte le romane |
| 12 | nessuna lancia nelle figure (la mette chi compone) e nessun arco | pose ci sono | lancia in mano (`cose.lancia`); arco asimmetrico, arco composto, faretre | tutte |
| 13 | nessun cavallo (solo la posa `cavalca`) | | cavallo con sella senza staffe; coperta di squame; gualdrappe | tutte le cavallerie |

**Il minor numero di abiti nuovi che basta: quattro.**

1. **Unno**: berretto, tunica smorta, pelli sulle gambe, scarpe informi, arco, faretra, senza lancia.
2. **Vandalo**: capo scoperto (capelli a caschetto), tunica grigia ricamata, gambali rossi, mantello ocra. A cavallo e sulle navi.
3. **Cavaliere di ferro**: maglia e lamine su braccia e gambe, con due teste (elmo di Dura per il Persiano; maschera per il clibanario del 378). Cavallo coperto.
4. **Shapur**: corona, riccioli, perle, calzoni larghi, nastri.

Il resto sono varianti con pezzi: maglia; calotta senza cresta; testa nuda e cuffia di cuoio; elmo franco a fasce; casacca di pelo; gioielli visigoti; fodero e sax; faretre e archi. Il marinaio si fa con un civile in tunica corta. Il Berbero solo se la scena lo chiede.

## 4. La pagina di oggi contro le fonti

Le tavole si rifanno dal codice. I testi proposti sono per la nota sotto il disegno.

| file e riga | che cosa c'è | perché non va | che cosa fare o scrivere |
|---|---|---|---|
| `src/plastico/schiere.js:42` (usata in `js/infografiche.js:4359` e `4400`) | gli Arabi di Poitiers sono la tavola `verdi`: Romani in verde con elmo a cresta e scudo ovale | contraddice tutto | tavola propria: benda, tunica chiara, arco e lancia, senza elmo. Il verde resta solo come colore di parte: "I colori servono solo a distinguere le parti." |
| `src/plastico/schiere.js:37` (usata per i Franchi a Poitiers) | la tavola `goti`: capelli lunghi, mantello lungo blu | capelli medi e mantello corto | tavola propria dei Franchi: testa nuda o cuffia, scudo tondo, mantello corto non azzurro |
| `src/plastico/poitiers.js:5`, `24`, `34` | tre Franchi su quattro con l'elmo, circa uno su quattro in maglia | uno o due su venti | portare a 1-2 su 20. "Pochi Franchi avevano elmo e cotta: costavano 18 solidi, scudo e lancia 2. La proporzione nel disegno è una nostra ipotesi." |
| `js/infografiche.js`, nota di Poitiers (da riga 4313) | dice che vesti e armi non vengono dalle fonti | dopo il rifacimento non sarà più vero | "I Franchi, salvo rare eccezioni, non avevano staffe. Le armi degli Arabi in battaglia sono in parte un'ipotesi: non tutti avevano le staffe. La forma delle tende è un'ipotesi." |
| `src/plastico/recinto-b.js:28-31`, `52-53`, `59`, `81`; `recinto.js:13-16`, `79-80` | Unni con la lancia e lo scudo tondo grande; elmo in due arcieri su tre in `recinto-b.js:30`, in tutti in `recinto.js` | niente lancia; elmo a pochi | berretto, niente lancia; scudo piccolo |
| `src/plastico/schiere.js:39` (`viola`, usata in `js/infografiche.js:2637`, `2663`, `2686`) | le statuine degli Unni nella battaglia del 451: elmo con cresta, scudo tondo, lancia anche a cavallo, niente arco (il commento parla di arcieri) | contraddice le fonti sugli Unni | tavola: berretto, niente lancia, arco, scudo piccolo |
| `src/plastico/schiere.js:39` (la stessa `viola`, in `js/infografiche.js:1613`) | a ponte Milvio i soldati di Massenzio sono la tavola degli Unni | non sono Romani: scudo tondo, abito viola da «popolo» | tavola romana in viola, con busto a squame (l'arco distingue così i due eserciti); il viola resta colore di parte |
| `js/infografiche.js:2250` (e il cartellino a riga 2340, «bagagli, tesoro, insegne») | «Bagagli, tesoro e insegne militari restano ad Adrianopoli» | Ammiano XXXI 12, 10: restano le insegne del potere imperiale; quelle militari partono con l'esercito | «I bagagli restano presso le mura; il tesoro e le insegne imperiali dentro la città.» |
| `src/plastico/figure.js:93` | arco corto e simmetrico per tutti | l'arco unno è lungo e asimmetrico | arco a parte per Unni (e per i Persiani con le punte rigide) |
| `js/infografiche.js:1482` (`guerriero`, arcieri) | sagome di arcieri con l'elmo di partenza | berretto per gli Unni | `elmo:false` e berretto |
| `src/plastico/milvio.js:6` | diadema a Massenzio e a Costantino, corazza dorata | il commento di `scene_milvio.py` dice che il diadema è dopo il 324 (non verificato in questa ricerca) | togliere il diadema (la prima moneta col diadema è di fine 324: visto solo in estratto di catalogo); "Vesti e armi dei due imperatori sono un'ipotesi." |
| `src/plastico/milvio.js:5` | tutti in tunica rossa (Costantino) o viola, scudi uguali | tuniche per lo più bianche; scudi diversi | variare tuniche e scudi, tenendo mantelli o scudi come segno di parte. Nota della scheda (`fonte`, riga 1526, che già dice "rosso ... viola solo per distinguerle"): aggiungere "Nelle immagini dell'epoca le tuniche sono spesso chiare, anche ocra, rosse o verdi." |
| `src/plastico/valeriano.js:10` (RO) | Romani del 260 con elmo a cresta e tunica rossa | cresta dal 280 circa; tunica bianca | calotta senza cresta, tunica bianca, scudo rosso |
| `js/infografiche.js:1222` (fine della nota) | "I Romani sono in rosso, i Persiani in giallo" | va bene come codice, ma va detto | "I colori servono a distinguere le parti. In un affresco di Dura, in abito da cerimonia, i soldati romani portano tuniche bianche." |
| `js/infografiche.js:2832` e nota 2837 (Capo Bon) | nessuna ora; scena di giorno | l'unica fonte che dà l'ora dice di notte | resta di giorno. Nella nota: "Procopio non dice a che ora avvenne. Teofane, che scrive più di tre secoli dopo, racconta un assalto di notte, con le barche lanciate da terra." |

Controllati e senza errori trovati: i testi delle tappe 260, 312, 378, 451, 468 in `js/dati.js` (letti con ricerche per parola, non per intero); il comando di Ezio senza imperatore a `js/infografiche.js:2513-2529`; il segno di Lattanzio a riga 4808 (forma ⳨); il traino delle barche vuote a riga 2960.

Non controllati: `src/plastico/barbari.js`, `assedianti.py`; la scena 3D del 312 in `js/scene-tappe.js` (vista solo in parte: cavalieri in rosso e porpora, insegne a drappo rosso); la veste di Valente in `valente.js:34`, che non ha una scheda.

## 5. Capo Bon: navi, barche incendiarie, ora

| nave | come si fa | grado |
|---|---|---|
| Da carico romana | 14-20 x 5-7 m (modello 14,1 x 6,15); scafo tondo, prua e poppa rialzate, cinte sporgenti, chiodi; due remi-timone; un albero con molte sartie, a volte un alberetto; vela quadra (o obliqua) chiara a riquadri; legno bruno-ocra con riga rossa | forma CONFERMATO; misure NON VERIFICABILI; colori IN PARTE |
| Da guerra romana | galera a un ordine di remi; sperone basso appuntito e collo ricurvo con testa; poppa a ricciolo; 20-25 remi per lato; 20-25 m | tipo IPOTESI per il 468; lunghezza IPOTESI; ponte sui rematori IN PARTE (nell'unica figura le teste si vedono) |
| Vandale | come le romane, senza insegne né colori propri | IPOTESI |
| Barca incendiaria | piccola e veloce, 8-10 x 3 m | misure IPOTESI |
| Equipaggio | nessuno | CONFERMATO |
| Traino | cima dietro una nave a vela | CONFERMATO |
| Vela propria | piccola, gonfia | IN PARTE |
| Carico | rami secchi e stoppa, zolfo e pece (da Appiano, 149 a.C.) | IPOTESI fondata |
| Fuoco | giallo e arancio, fumo nero verso i Romani; acceso per ultimo, poi si molla la cima | CONFERMATO la sequenza |

In Appiano le barche sono tirate con funi da dietro le mura, da terra: il carico si può prendere da lì, non la tecnica di traino.

La pagina oggi mostra la flotta romana di sole galere (`js/infografiche.js:2899`). La scheda 35-4 dà le navi da carico come il grosso della flotta: non è stato verificato; da valutare se aggiungerne alcune.

Il giallo delle vele vandale (`src/plastico/navi.js:84`) è un colore di parte, dichiarato nel codice: dirlo anche sotto il disegno.

**DECISO dalla sessione principale (31 dicembre 2026): la (a), di giorno, come Procopio.** Giorno o notte: le due versioni non si sommano da sole. Teofane (anno del mondo 5961, greco riletto) dice che Genserico riempì di materia infiammabile alcune barche, arrivò di notte, con i Romani che dormivano senza guardie, e le lanciò **da terra** (ἀπὸ τῆς χέρσου) col vento di terra. Procopio (III 6) racconta la tregua di cinque giorni, l'attesa del vento e le barche **rimorchiate** da navi a vela; nel capitolo non nomina né notte né ora, e descrive Romani che gridano e spingono con le pertiche. Quindi sul "come" le fonti divergono. Due scelte oneste: (a) seguire Procopio, scena senza un'ora precisa (anche l'alba o il giorno di oggi), con la nota "Teofane, più tardo, racconta un assalto di notte con le barche lanciate da terra"; (b) scena di notte col traino, dichiarando che l'ora viene da Teofane e il traino da Procopio. La (a) non mescola i racconti. 

Errori da evitare: fuoco greco e sifoni; equipaggi sulle barche incendiarie; triremi a tre ordini con sperone di bronzo sott'acqua; dromoni del X secolo; insegne vandale inventate, vele nere da pirati.

## 6. Ipotesi da dichiarare in pagina

- I colori delle parti (rosso, giallo, viola, verde, blu) non sono i colori delle vesti.
- 260: l'aspetto della guardia; i colori della veste di Valeriano; il rosso degli scudi; il colore del globo di Shapur; l'arciere persiano a piedi; l'attribuzione ai Persiani di elmo e maglia di Dura.
- 312: il colore del segno sugli scudi e la sua forma esatta (non è sull'arco); i colori dei fanti di Massenzio; i pretoriani («com'erano vestiti non si sa»); il nome «guardie» per i due dietro Costantino.
- 378: che gli uomini dell'obelisco (390) siano Goti; i disegni degli scudi (copie del 1436); i cavalieri goti; la veste di Valente.
- 451: il modello dei soldati viene da mosaici; il pennacchio; Ezio non ha un ritratto; l'arco unno è una ricostruzione e i suoi colori sono nostri. Franchi: «Armi e cinture vengono da tombe di qualche decennio prima; il popolo di chi vi era sepolto è dedotto dal luogo». Alani: «Un testo di Gallia li dice coperti di ferro; la forma dell'armatura è nostra». Ostrogoti: «Vesti e armi sono prese dai vicini». Gepidi: «Una sola tomba di quegli anni, attribuita a loro per il luogo». Burgundi: «Di quegli anni non abbiamo armi né immagini».
- 468: il Vandalo viene da un mosaico incerto; marinai, navi da guerra, navi vandale, misure e carico delle barche incendiarie. «Vegezio dà una regola per i soldati sulle navi, non descrive quel giorno.» Nessun ritratto dei comandanti.
- 732: proporzione di elmi, maglie e spade; colori dei Franchi; armi e staffe degli Arabi, e tutto il fante arabo; il Berbero; le tende.

Una precisazione: "elmo e schinieri come 24 vacche, lancia e scudo come 2" vale solo per una redazione della Lex Ribuaria (manoscritto B, vacca 1 solido; nell'A 3 solidi). Scrivere in solidi: corazza, elmo e schinieri 24, lancia e scudo 2.

## 7. Fonti lette (dai tre controllori)

Il dettaglio di pagine e passi è nelle tre parti. «Estratto» o «riassunto» vuol dire che il testo non è stato letto per intero.

- [Lattanzio, De mortibus persecutorum](https://www.thelatinlibrary.com/lactantius/demort.shtml)
- [Aurelio Vittore](https://www.thelatinlibrary.com/victor.caes.html); [Zosimo II](https://www.livius.org/sources/content/zosimus/zosimus-new-history-2/zosimus-new-history-2.17) (riassunto); [Eusebio, Vita di Costantino](https://www.newadvent.org/fathers/25021.htm) (riassunto)
- [Ammiano XVI](https://www.thelatinlibrary.com/ammianus/16.shtml), [XXXI](https://www.thelatinlibrary.com/ammianus/31.shtml), [XXXI 2 in inglese](https://cts.perseids.org/read/latinLit/stoa0023/stoa001/perseus-eng2/31.2.1-31.2.12)
- Vegezio [I](https://www.thelatinlibrary.com/vegetius1.html) e [II](https://www.thelatinlibrary.com/vegetius2.html); [Giordane, Getica](https://www.thelatinlibrary.com/iordanes1.html)
- Scavi di Dura, rapporti [VI](https://archive.org/stream/excavationsatdur0006unse/excavationsatdur0006unse_djvu.txt) (estratto) e [VII-VIII](https://archive.org/stream/excavationsatdur0007unse/excavationsatdur0007unse_djvu.txt); Yale [5959](https://artgallery.yale.edu/collections/objects/5959) e [75304](https://artgallery.yale.edu/collections/objects/75304) (estratto)
- [Wójcikowski](https://journals.ur.edu.pl/anabasis/article/download/10230/9319/19554); [Nikonorov](https://journals.ur.edu.pl/anabasis/article/download/10138/9190/19133); [Rumschlag](https://edspace.american.edu/silkroadjournal/wp-content/uploads/sites/984/2019/03/Rumschlag_SR_v16_2018.pdf); Riesch e Rutschke sull'arco unno (PDF passato dall'utente, letto per intero)
- [Walters](https://art.thewalters.org/object/2018.8.3/) (estratto); [Metropolitan, borchia di Vermand](https://www.metmuseum.org/art/collection/search/35771) (pagina non aperta, solo estratto di ricerca)
- Voci di Wikipedia: [elmi a cresta](https://en.wikipedia.org/wiki/Late_Roman_ridge_helmet), [scutum di Dura](https://en.wikipedia.org/wiki/Scutum_from_Dura-Europos), [scudo omerico](https://en.wikipedia.org/wiki/Homeric_shield_from_Dura-Europos), [Pompeiano](https://en.wikipedia.org/wiki/Ruricius_Pompeianus), [battaglia del 451](https://en.wikipedia.org/wiki/Battle_of_the_Catalaunian_Plains), [tesoro di Pouan](https://en.wikipedia.org/wiki/Treasure_of_Pouan)
- [Studio su Afrodisia](https://www.cambridge.org/core/product/719555AAAC1701FDF7584934121978F0) (estratto, staffe)
- Procopio, Guerre [III, primi capitoli](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Procopius/Wars/3B*.html) e [III, seguito](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Procopius/Wars/3C*.html); [Dewing, greco e inglese](https://archive.org/stream/procopiuswithen02proc/procopiuswithen02proc_djvu.txt)
- [Teofane, de Boor](https://archive.org/stream/bub_gb_TnRHAAAAYAAJ/bub_gb_TnRHAAAAYAAJ_djvu.txt)
- Appiano, Libyca 99: [Livius](https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-20/), [White](https://archive.org/stream/appiansromanhist0001appi/appiansromanhist0001appi_djvu.txt)
- [Pomey, Roberts, Friedman, la nave di Kelenderis](https://www.ancientportsantiques.com/wp-content/uploads/Documents/ETUDESarchivees/Navires/Documents/KelenderisShip-PomeyRobertsFriedman2006.pdf)
- [Lex Ribuaria, ed. Sohm](https://archive.org/stream/lexribuariaetle00sohmgoog/lexribuariaetle00sohmgoog_djvu.txt); [Cronaca del 754](http://www.aymennjawad.org/23270/the-mozarabic-chronicle-full-translation); [Coupland](https://deremilitari.org/?p=1588) (estratto); [manuale che cita Contamine](https://kpu.pressbooks.pub/ancientandmedievalworld/chapter/spread/)
- M. Last, «Die Bewaffnung der Karolingerzeit», Nachrichten aus Niedersachsens Urgeschichte, 1972, pp. 77-93 (PDF passato dall'utente, letto per intero; non dà misure)

**Lette con la Ricerca 36-1** (il dettaglio è in `src/prove/ottim/battaglie36/parte-1.md` e `parte-2.md`):

- [Giordane, Getica](https://www.thelatinlibrary.com/iordanes1.html) 191-261; [Ammiano XXXI](https://www.thelatinlibrary.com/ammianus/31.shtml) 2
- Sidonio: [lettera IV 20](https://www.thelatinlibrary.com/sidonius4.html), [lettera VIII 9](https://www.thelatinlibrary.com/sidonius8.html); carmi V, VII, XII nell'edizione Anderson (archive.org, a macchina; indirizzo non annotato)
- Costanzo, Vita di Germano 27-28 (MGH SRM VII, archive.org; indirizzo non annotato)
- Kazanski: «Altlussheim et Wolfsheim» 2025; «Les Alains... au 406» e «L'armée et l'armement en Gaule» (Zona Arqueológica 11, 2010); J. Werner, «Kriegergräber...», BJb 158 (1958). PDF passati dall'utente, in `fonti-utente/ricerca-36-1-persone/pdf/`
- Storia della Transilvania su mek.oszk.hu (Érmihályfalva)
- Koortbojian e Lenski, RM 129, 2023, pp. 346-355 e 373-378; Zosimo II 15 e 17; Panegirico XII (9) 17 (ed. Baehrens)
- [Speidel 1988 su Persée](https://www.persee.fr/doc/mefr_0223-5102_1988_num_100_1_1588) (solo p. 183); Shavarebi, «Historia i Świat» 4, 2015, pp. 47-53
- [Scudo di Yale 1933.470](https://artgallery.yale.edu/collections/objects/5946); [Vegezio IV](https://www.thelatinlibrary.com/vegetius4.html) 37 e 44; Procopio I 6 e I 11 (Dewing)
- Georgieva, «ANASTASIS» XI, 2024; la pagina Max van Berchem di Da'adli sull'affresco

## 8. Buchi

**Persone senza scheda**: Valente. Arciere persiano a piedi: nessuna immagine.

**Schede deboli**: Alani, Ostrogoti, Gepidi, Burgundi del 451 (in gran parte IPOTESI); pretoriani; marinai; fanti arabi; comandanti del 468.

**Ancora aperto dalla Ricerca 36-1**: tavole 72-83 di Werner (il PDF non le ha); studi sulle tombe franche dopo Werner non cercati; diametro degli scudi; misure della spada di Altlussheim (l'articolo non ne dà); non riaperti Kemathen, Horbourg-Wihr, Lučistoe, guida del Museo ungherese, Martin 1983; James, tesi su Dura, pp. 76-78 (PDF troppo grande); Woods sulle scholae del 330; insegne del Palatino; testa di Copenaghen; restauri e data del Colosso di Barletta; Hamilton 1959 visto solo dalle tavole riprodotte.

**Riletto dal secondo controllo**: Ammiano XXXI 12, 10; Teofane 5961 (de Boor, greco); Procopio III 6 (traduzione, cercando notte e ora); Last pp. 85-89; Riesch e Rutschke tabella 5; Nikonorov pp. 268-270; Rapporto di Dura VII-VIII pp. 327-331.

**Testi non letti**: tesi di James, Coulston, Fuentes, Gordón Zan, rivista Gladius; spatha di Hegyeshalom e scheda di Leida; Radyush 2022; Encyclopaedia Iranica (errore 403); Procopio II 6 e II 11 (visto solo un passo); Kazanski e Nefedkin; Contamine; Kennedy, The Armies of the Caliphs, pp. 171-173 (il forum che lo copia risponde 403, non aggirato); latino di Mommsen per la Cronaca del 754 e per Giordane.

**Non verificati**: Arriano II 19, Procopio I 13, relitti, dromone; greco di Eusebio e porpora di Prudenzio; misure degli elmi a cresta; misure di lance e archi persiani.

**Figure non riguardate**: 260_10, 260_11, 378_28, 378_29, 451_44, 451_45.

**Da correggere nelle schede 35** (già fatto qui): l'arco unno di 160 cm è la misura sul dorso, montato 147; le placche sono di palco di cervo; la casacca gota non è senza maniche; Shapur nel rilievo ha la corona a merli, non la calotta liscia; a Pouan sono fibbie, non spille, e i foderi bianchi sono moderni.

**Non provato**: nessun modello costruito, niente Blender né browser; le proposte della parte 3 non sono state guardate sulle tavole di oggi.

## 9. Che cosa si costruisce davvero di nuovo

Elenco senza doppioni. «C'è già» viene dalla sezione 3; il codice non è stato riaperto per questa aggiunta.

**Abiti nuovi (4)**

1. Unno.
2. Vandalo.
3. Cavaliere di ferro, con cavallo coperto o no: Persiano (elmo di Dura), clibanario (maschera), Alano (elmo a fasce, maglia lunga).
4. Shapur.

**Un abito barbaro con varianti** (parte da `barbaro`): Goto, Visigoto, Ostrogoto, Gepido, Burgundo hanno lo stesso abito. Cambiano: casacca di pelo (Goto), gioielli (Visigoto), lancia lunghissima (Ostrogoto), spada in pugno (Gepido), statura e capelli (Burgundo). Il Franco del 451 usa la stessa base con tunica sopra il ginocchio, ginocchia nude e testa sua. Il Franco del 732 resta la sua variante a parte.

**Vesti civili con varianti**: marinaio e rematore; Berbero (se serve); fante arabo (abito `arabo` corretto, con fasce alle gambe); Valeriano (tunica, mantello, cintura ad anello).

**Pezzi nuovi**

| pezzo | per chi |
|---|---|
| cotta di maglia (riuso di `maglia` in `scene_artu.py`) | Romani, Franco 732, Persiani, Alani |
| squame (ci sono) | Massenzio, Romani del 260, soldato imbarcato |
| corazza con frange | Costantino, portainsegne, comandanti del 468 |
| calotta senza cresta | Romani del 260 |
| elmo dei Cornuti e scudo con due teste di capra | Costantino |
| elmo a fasce (con nasale e guanciali per il Franco) | Franco 732, Alano |
| elmo a punta a spicchi o turbante | Arabo |
| teste: nuca rasata col ciuffo (Franco 451), capelli lunghi (Burgundo), cuffia di cuoio (Franco 732) | |
| scudi: tondo col cono (Franco, Burgundo, Goto, Gepido), grandissimo ovale (guardie), alto di canne (Persiano), piccolo (Unno, Arabo), ovale grande (imbarcati), colori e misure per data | |
| scure da lancio e ango | Franco 451 |
| lancia lunghissima, clava, giavellotto, pertica | Persiano e Ostrogoto; Goto; marinai |
| fodero con tracolla (`_spada` c'è) e sax | tutti; Franchi |
| archi (unno asimmetrico, persiano, arabo) e faretre | |
| cavalli con sella senza staffe | tutte le cavallerie |
| cinture: larga con fibbia piccola e tubetto; fibbia ad anello | Franco 451 e Burgundo; Valeriano |
| schinieri | soldato imbarcato |

## Correzioni della verifica

Secondo controllo, 31 dicembre 2026. Aperte le fonti e guardate una trentina di figure; il resto vale come nelle tre parti.

| che cosa | prima | ora | perché |
|---|---|---|---|
| Insegne ad Adrianopoli | da rileggere | le militari partono; restano le imperiali; la pagina (riga 2250) sbaglia | Ammiano XXXI 12, 10 in latino (The Latin Library): CONFERMATO |
| Capo Bon | "di notte", "le fonti non si contraddicono" | SMENTITO: Teofane ha le barche lanciate da terra, Procopio al traino | de Boor, testo letto a macchina, riga del 5961; Procopio III 6 |
| Percorso delle figure | `ottim/battaglie35/figure/` | `fonti-utente/ricerca-35-*/figure/` | la prima cartella non esiste |
| Rosso dello scudo ovale | CONFERMATO | IN PARTE | Rapporto VII-VIII, pp. 328-329 |
| Elmo del 260 | "senza cresta", senza altro | detto il ferro che sporge in cima | fig. 07 guardata; pagina romancoins non aperta, solo estratto di ricerca |
| Staffe franche | "non ne hanno" | salvo rare eccezioni | Last p. 86; manuale che cita Contamine (13 tombe su circa 700) |
| Scudo franco | 70-80 cm | 80 nelle miniature, 52-70 nei resti | Coupland (deremilitari), letto in riassunto |
| Corazza franca | cotta o scaglie | detto che la maglia non è in nessuna immagine del IX secolo | Coupland, stesso |
| Compagnia di Blender | niente maglia né fodero | ci sono in `scene_artu.py` | codice |
| Unni e Massenzio nelle schiere | non detto | tavola `viola` con elmo, scudo tondo, lancia | `schiere.js:39`, `infografiche.js:1613`, `2637`, `2663` |
| Righe di `recinto.js` e nota del 312 | `recinto.js:80`; riga 1512 | righe corrette; la nota è a riga 1526 (la 1512 è un commento del codice) | codice |
| Valeriano | veste tutta IPOTESI | la forma viene dal rilievo, i colori no | fig. 01; `infografiche.js:1222` |
| "Caschetto" dei Vandali | poteva leggersi come elmo | capelli | fig. 21 |

**Confermato senza cambiare**: arco unno 147 cm montato, 160,5 sul dorso, 9:7 (tabella 5 del PDF); Unni senza lancia (Nikonorov p. 268); segno di Lattanzio 44, 5 (latino); scutum 105,5 x 41 x 30 (Yale); elmi a cresta dal 280 circa e fino al primo V secolo (Wikipedia); pretoriani sciolti (Aurelio Vittore 40, 25); squame dei cavalieri di Massenzio sul fregio (fig. 17); corona, perle e calzoni di Shapur (figg. 01-03); manica pendente sull'obelisco (fig. 14); cavaliere vandalo (fig. 21); benda, arco e faretra di Qasr al-Hayr (fig. 11); elmo di York (fig. 09); galere a un ordine con le teste in vista (fig. 01 di Capo Bon); elmi di metallo rari e listino della Lex Ribuaria (Last pp. 88-89).

**Non controllato di nuovo**: misure delle armi, Sidonio, Vegezio II, Ammiano XXXI 2, Procopio I 8, Appiano, mosaici uno per uno, `scene_milvio.py` oltre elmo e squame.

**Controllo a campione della sessione principale (31 dicembre 2026)**: riletto Ammiano XXXI 12, 10 in latino (partono le insegne militari, restano il tesoro e le altre insegne imperiali: la pagina sbaglia); riguardate quattro figure (elmo di Rainau-Buch, cavaliere vandalo, cavaliere di Qasr al-Hayr, Goti dell'obelisco): dicono ciò che è scritto qui; righe 2250, 2340, 1613 di `js/infografiche.js` e 37-42 di `src/plastico/schiere.js` lette: come descritte.

## Aggiunta del 31 dicembre, Ricerca 36-1

Unite `src/prove/ottim/battaglie36/parte-1.md` (cinque popoli del 451) e `parte-2.md` (312, 260, 468, 732): tutte e due complete. Nessuna delle due tratta il 378.

**Righe cambiate**

| che cosa | prima | ora | perché |
|---|---|---|---|
| Fanti di Massenzio | nessuna scheda; «vestirli come gli altri» | busto a squame | fregio del ponte; Koortbojian e Lenski p. 377 |
| Tavola viola a ponte Milvio (sezione 4) | stessi pezzi di Costantino | con le squame | stessa ragione |
| Guardie di Costantino | come un cavaliere scelto | scudo grandissimo, busto coperto | 36 figg. 16, 32 |
| Pretoriani | parte CONFERMATO | IN PARTE | il panegirico non li nomina |
| Arciere persiano, corazza | nessuna, CONFERMATO | IPOTESI | Ammiano scrive di un secolo dopo |
| Unni, arma corta | CONFERMATO | IN PARTE, le fonti divergono | Kazanski 2025, p. 233 |
| Visigoto, lancia | NON VERIFICABILE | anche lancieri a cavallo, IN PARTE | Kazanski, L'armée, p. 414 |
| Pertica a Capo Bon | NON VERIFICABILE | CONFERMATO | Procopio I 6, 20-21 |
| Soldato imbarcato | come il fante del 451 | scheda da Vegezio IV 44 | precetto, non cronaca |

**Cose delle schede 36-1 smentite**, da non riprendere: «le tombe franche ricche cominciano con Childerico» (Werner ne ha di armate dei primi decenni del V secolo); la guardia stretta di Altlussheim (è larga, a cellette); le pelli «fermate da spille» di Sidonio IV 20; «bipennes» come francisca; a Verona «la corazza non si vede» detto di Costantino, che invece l'ha; le figg. 29 e 30 come un solo soldato.

**Ricontrollo di chi ha unito** (prese dalle due parti)

| affermazione | che cosa ho fatto | esito |
|---|---|---|
| parte 1: guardia di Altlussheim larga, a cellette e pietre rosse; figure senza scala | aperta la p. 230 del PDF, fig. 2 | CONFERMATO |
| parte 1: Helle tomba 1, spatha 94 cm, lama 5, umbone 15,5 x 11,5 | cercato nel testo OCR di Werner | CONFERMATO |
| parte 1: la lettera IV 20 non nomina Franchi né Burgundi | The Latin Library, letta con lo strumento web (riassunto automatico) | CONFERMATO |
| parte 1: francisca lanciata a circa 12 m | cercato nel testo di Kazanski, L'armée | CONFERMATO |
| parte 2: scudo di Yale 51 x 102 cm, No Copyright US e CC0 | aperta la pagina del museo | CONFERMATO |
| parte 2: Vegezio IV 37, colore «Venetus»; IV 44, soldati corazzati con schinieri | The Latin Library | CONFERMATO |
| parte 2: Costantino a Verona con corazza a frange | guardata e ingrandita 36 fig. 16 | CONFERMATO; anche il fante a destra del grande scudo ha un gonnellino simile: «i vincitori in sola tunica» non vale per Verona |
| parte 2: a Verona squame su almeno due difensori | guardata e ingrandita 36 fig. 18 | IN PARTE: a questa risoluzione vedo macchie di superficie, non distinguo le squame con sicurezza |

Non ricontrollati da chi ha unito: il resto delle due parti. Non provato: nessun modello, niente Blender né Edge, niente in pagina.

## Aggiunta del 31 dicembre, Ricerca 36-1 rivista e 36-2

**Pretoriano del 312** (nuova scheda, dalla tesi di R. Cowan, Glasgow 2002, capitolo 4, https://theses.gla.ac.uk/779/1/2002cowanphd.pdf; la tesi l'ha letta la ricerca, non noi). Ciò che distingue il pretoriano sulle stele del III secolo è il **pilum pesante**: ferro lungo e sottile, una o due palle di peso sotto il ferro, asta fasciata di corda o a righe, puntale aguzzo. L'ultima stele è di circa il 284-305. Nel 312 dargli il pilum è quindi un'**ipotesi**, da dire in pagina. Lo scudo resta ovale: quello rettangolare curvo arriva solo fino a Probo (276-282). Sull'arco di Costantino i pretoriani non si distinguono: si riconoscono dal posto, attorno a Massenzio e alle insegne.

**Ostrogoti del VI secolo**: la scheda completa sta in `campi-goti-537.md` § 11.3. Il cavaliere ha lancia e spada, mai l'arco; l'arciere è a piedi dietro gli scudi; capelli sulle orecchie, baffi senza barba; elmo a spicchi solo ai capi. Vale per il 493 e per il 537, non per il 451. Il piatto di Isola Rizza non si chiama goto. La «corazza di Teodorico» è l'ornamento di una sella.
