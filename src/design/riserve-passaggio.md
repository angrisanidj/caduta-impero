# Passaggio sulle riserve: il piano (29 novembre 2026)

L'utente: «Fai un passaggio per risolvere queste riserve?». Questo è il primo passo: smistare le riserve aperte di `src/design/riserve.md` e preparare il lavoro per i subagenti, uno per volta. Nessun codice toccato.

Come è stato fatto (29 novembre, dalle 12:23 alle 12:55 circa): letto tutto il registro; per ogni riserva aperta (comprese quelle «in parte», «resta aperta», «chiusa in parte», «da guardare», «avvertenza») una classe. Controllate nel codice o nei dati con ricerche rapide (Grep, poche righe lette) circa 45 riserve: tutte quelle chiuse qui (A), quelle del gruppo B e alcune C (25, 194, 238, 307, 332, 55, 1, 6, 121, 153, 182, 212, 225, 241, 253, 256…). Le altre circa 245 sono classificate dal solo testo del registro e da `CLAUDE.md`: prima di lavorarle, il subagente controlla che il difetto ci sia ancora.

## I conti

| Classe | Quante | Che cosa vuol dire |
|---|---|---|
| A, già risolta | 36 (31 chiuse più 5 avvertenze) | chiuse nel registro, con la nota di chi le ha chiuse e come è stato verificato |
| B, piccola e nostra | 9 (più 3 ritocchi fuori registro) | pochi minuti l'una, nessuna fonte nuova |
| C, nostra ma grossa | 118 | lavoro vero: modello, fonte da leggere, misura, sguardo nella pagina |
| D, serve l'utente | 66 | una prova sul telefono vero o una sua decisione |
| E, ferma per le fonti | 62 | manca un testo o una pianta che non si è riusciti a leggere |
| Totale | 291 | le 242 «aperta» del registro più le 49 «in parte», «resta aperta», «chiusa in parte», «da guardare», «avvertenza» |

Le A (chiuse il 29 novembre nel registro): 1 (nomi chiari: è voluto, `piazzaNomi` in `js/mappa.js`), 6 (prove della carta già tolte), 26 (resto nelle 161-165), 67 (`js/nuclei.js` riscritto; resto nelle 267, 268, 276), 121 (la riga del 546 c'è), 141 (la 148 è chiusa), 153 (arco di Augusto, 7a87dcb), 155, 159, 160 (resti nella 280 e nella 340), 176 (superata dalla 218; resto nella 183), 182 e 212 (`RM.preparaTutto`), 207, 213, 215, 217, 220, 222, 225, 229, 232, 235, 241, 250, 251, 253, 255, 256, 257 (superate dalla misura dell'iPhone del 28 sera: il tempo segue i pixel; monumenti fusi tolti; scala adattiva a 0,4 sul tocco; preparazione spenta su Safari), 300 (la 310 l'ha fatta).

Avvertenze (chiuse come riserve perché non chiedono lavoro, ma restano vere): 214 (se si cambia versione di three, riprovare per primi i quattro punti interni toccati dal secondo giro), 236 (zone libere delle scene rifatte a pezzi ogni tre secondi), 237 (rettangoli dei nomi letti dal fotogramma prima), 244 (chi trascina di continuo resta al minimo della scala), 245 (ogni dispositivo rifà la misura d'avvio dell'«Automatica» una volta, firma `-s5`).

Da sapere per chi lavora dopo: dal 28 novembre, sera, sull'iPhone il metro è la tela (pixel disegnati). Le C di fluidità che parlano di processore, disegni o triangoli valgono ormai solo per il PC e hanno priorità bassa.

## B: gruppi di lavoro (un subagente per gruppo, file separati)

Ordine: prima ciò che chi guarda la pagina nota di più. Nessun gruppo tocca i file di un altro.

### Gruppo B1: testi e schede di `js/dati.js` (circa 20 minuti)

| N | Che cosa fare | Dove | Come si prova |
|---|---|---|---|
| 332 (fatta il 29 novembre) | L'anno dell'incendio della Curia non è certo: la voce dice «the fire of Carinus» (283-285). Scrivere «bruciata al tempo di Carino (283-285)» nel testo della tappa del 293 (`EVENTI`, voce `tetrarchia293`, riga 861) e nella data 283 della scheda `fori` (riga 946, «Un incendio devasta il Foro…»), come dice già l'infografica. Lo stato `curiaantica` [283,'bruciato'] resta: aggiungere in fondo alla riga il commento «anno scelto dentro il regno di Carino». | `js/dati.js` | `node --check js/dati.js`; contare le voci di `MONUMENTI` prima e dopo (192 o quante sono oggi); `RM_DATI.MONUMENTI.curiaantica` esiste |
| 55 (fatta il 29 novembre) | La scheda `marcello` (riga 1054) non dice che le fonti danno tre raggi diversi. Aggiungere una frase alla fine di `cosa`: le misure lette non concordano (le tre cifre stanno in `src/testi/topografia-fonti.md`, «I teatri, uno per uno»: ricopiarle da lì) e il modello tiene i 59-60 m della facciata conservata. | `js/dati.js`, `SCHEDE.marcello` | rileggere la scheda con `node -e`; nessuna cifra senza la fonte accanto |

### Gruppo B2: pagina e prove (circa 20 minuti)

| N | Che cosa fare | Dove | Come si prova |
|---|---|---|---|
| 238 (fatta il 29 novembre; il `pointerup` va su `window`, dove `js/base.js` lo ascolta) | Con `?guarda=…` si manda un `pointerdown` finto per fermare il volo d'apertura, ma nessun `pointerup`: il segnale «dito giù» resta acceso e il giro lento non riparte. Mandare subito dopo anche `new Event('pointerup')` sulla stessa tela, come fa `js/prova-qualita.js`. | `js/pagina.js`, riga 464 | `?guarda=colosseo&anno=300`: dopo cinque secondi fermi il dondolio riparte |
| 221 (fatta il 29 novembre) | Togliere i parametri d'indirizzo di prova `?vuoti=1`, `?istanze=1`, `?matrici=1`, `?comune=1`, `?scarta=1`, `?strade1=1` (righe 838, 901, 1549-1551, 1574-1575, 1616 di `js/base.js`). Lasciare l'oggetto `RM.fluido` con i suoi interruttori a pagina aperta (li usa `js/prova-cause.js`). Correggere i commenti che li nominano. | `js/base.js` | `node --check`; la pagina si apre a 1280 e a 393; `?prova=cause` parte |
| extra (fatta il 29 novembre) | Togliere il controllo rimasto dei monumenti fusi in `js/prova-cause.js`, riga 149 (`if(P.k==='fusi' && …) continue;`: nessun passo ha più `k:'fusi'`). | `js/prova-cause.js` | `node --check`; `?prova=cause` fa tutte le righe |

### Gruppo B3: strade (`js/base.js`, blocco delle vie; circa 15 minuti, dopo il B2 perché tocca lo stesso file)

| N | Che cosa fare | Dove | Come si prova |
|---|---|---|---|
| 194 (fatta il 29 novembre; la riserva resta «in parte chiusa» per le voci da leggere) | La strada 33 (dal Foro al fornice ovest del foro di Nerva, fra Curia ed Emilia) non è in `TENUTE` e nell'alto medioevo si degrada, mentre l'Argileto (strada 4, che la continua) è tenuto. Aggiungere 33 a `TENUTE` (riga 897) con un commento: è il primo tratto della stessa via. Il resto della riserva (Porticus Absidata, Minerva) è E. | `js/base.js`, `RM.posa`, `TENUTE` | 800, vista sull'Argileto: il lastricato continua dal Foro al foro di Nerva senza stacco |

### Gruppo B4: monumenti, parte «resto» (`js/monumenti.js`, `js/mura.js`, il commento di `js/citta.js` e, per la 197, una riga di `MONUMENTI` in `js/dati.js`: va fatto dopo il B1, non insieme; circa 45 minuti)

| N | Che cosa fare | Dove | Come si prova |
|---|---|---|---|
| 50 (fatta il 29 novembre: toccavano Traiano e Costantino, non le esedre di Caracalla e Diocleziano; campo `libere`) | Case che toccano le esedre nuove delle terme (dal 27 novembre ogni terma ha il suo disegno). Trovare le case che entrano nei recinti (raggi dall'alto o `RM.dZona`) e allargare le `zone` di quella terma quanto basta. Dal 25 novembre una zona nuova toglie solo le case che tocca (`semePosto`). | `js/monumenti.js`, voci `caracalla`, `diocleziano`, `traiano`, `costantino`, `termenerone` | `RM_provaCase(300)` (`src/prove/case-ferme.js`): cambiano solo le case attorno alle terme; foto dall'alto di Caracalla e Diocleziano nel 300 |
| 281 (fatta il 29 novembre: era l'emiciclo a metà sul pendio, spostato sul pianoro) | Horti Acilii: un punto (-30,5, -180,1) dove il suolo sta 8 m sopra la terrazza. Stringere il bordo della terrazza in quel punto (o abbassarla), non scavare il pendio (farebbe una buca di 60 m nel Pincio, commento alla riga 3057). | `js/monumenti.js`, `hortiacilii` e la tabella dei piani fermi (riga 3047 e seguenti) | `src/prove/difetti-28nov/piani.js` nel 235, 412, 800: zero punti agli horti Acilii |
| 197 (fatta il 29 novembre; voce `vaschecirco`, anche in `js/regioni.js`) | Le due vasche sulla spina del Circo hanno l'acqua anche dopo il 537. Toglierle dalla maglia del circo e farne un pezzo con la sua storia (acqua fino al 537, poi vasche asciutte), come `metasudansvasca`; una riga in `MONUMENTI` di `js/dati.js` e una frase nella scheda del circo (numero, forma e misura sono schema). | `js/monumenti.js`, `circo()`; `js/dati.js` | contare le voci di `MONUMENTI` prima e dopo (una in più); Circo nel 300 e nel 600 |
| 307 (fatta il 29 novembre, la parte di `js/mura.js` e della scheda; il sepolcro come voce resta C) | Porta Nomentana: la torre sulla tomba di Q. Haterius sta nella fase di Aureliano (`portanomentana:[[0,…]]`, riga 106, dal 271), ma la fonte la dice di Onorio (402). Spostare il blocco della tomba nella fase del 402 (se la porta non ha una fase del 402, aggiungerla copiando quella di prima). Aggiungere il sepolcro come monumento fino al 402 è un lavoro C (fonte già letta: Platner). | `js/mura.js`, `FORME` delle porte | porta Nomentana nel 300 (senza torre sulla tomba) e nel 410 (con la torre) |

### Ritocchi fuori dal registro (vanno con i gruppi indicati)

- (Fatta il 29 novembre.) Con il gruppo B4, ma è `js/citta.js`: il commento della pianta delle regioni (riga 102) dice ancora «49 celle cambiate» del 27 mattina; la pianta è stata rifatta dopo (riserve 127 e 310). Correggere il commento con l'ultima data.
- Solo la sessione principale (`CLAUDE.md`): l'ultima riga della voce sulle infografiche dice ancora «Da correggere ancora nella scena 3D del 312 … all'ottavo secondo si tolgono i ferri»: i due commenti sono corretti dal 26 novembre (riserva 23).

## C: lavori grossi

Le C sono raccolte in lavori. Quando ricadono in un lavoro già in lista, è scritto il numero; gli altri sono «a sé», con un nome per raggrupparli. Il tempo è quello della sola riserva.

### Lavori a sé proposti (in ordine di quanto si vedono)

| Lavoro | Riserve | Tempo | Note |
|---|---|---|---|
| S1 Giro di sguardi nella pagina (nessuna fonte: guardare, dire se il difetto c'è, correggere solo se piccolo) | 5, 7, 12, 13, 14, 40 (prua dell'isola), 151, 195, 269, 278, 283, 320, 346 | 90 min | molte riserve dicono «non guardato da vicino»: si chiudono o diventano B |
| S2 Foro: rimisure e strade | 156, 157, 280, 304, 322, 324, 340 | 90 min | Regia, basilica Emilia, clivo Capitolino: va fatto insieme, perché il generatore delle strade rifà il clivo |
| S3 Ruderi e veduta dell'800 | 54, 59, 65, 77, 78, 79, 80, 81, 82 | 2 x 90 min | cumuli, gusci, verde, tetti piatti: quello che l'utente vede dall'alto |
| S4 Figure (con `pelle`, guardando prima le fotografie) | 21, 49, 87, 88, 113, 173, 311 | 2 x 90 min | Marforio, Marco Aurelio, cavalli delle corse, cavalieri del 312, Colosso |
| S5 Ponte Milvio 312, scena | 20, 21, 22 | 60 min | vista sul telefono, cavalieri, linea nera da capire |
| S6 Strade, rive, ponti | 17, 279, 282, 285, 305, 328, 329 | 90 min | `src/roma/genera.mjs` e `js/base.js` |
| S7 Chiese minori, resto | 33, 268, 270, 276 | 60 min | serve OpenStreetMap (le due Santo Stefano, i contorni mancanti) |
| S8 Mura, porte, patina | 119, 124, 137, 138, 152, 259, 264, 265 | 2 x 60 min | `js/mura.js`, `js/costruttore.js`, `js/nuclei.js` |
| S9 Fonti da leggere su Platner e simili (poi correggere) | 36, 43, 45, 48, 52, 71, 123, 142, 143, 171, 284, 308, 309, 321, 326, 337 | 3 x 90 min | ogni voce va letta prima: a gruppi per zona |
| S10 Prove a tappeto da rifare con gli script che ci sono | 31, 189, 224, 228, 319, 345 | 60 min | `piani.js`, raggi, `PIANTA_REG`, cursore di «Prima e dopo» |
| S11 Infografiche, impaginazione | 100, 101, 334 | 45 min | a 812 x 375 e a 1280 |
| S12 Fluidità rimasta (PC; bassa priorità dopo la misura dell'iPhone) | 15, 98, 177, 178, 183, 186, 204, 210, 233, 234, 246, 248, 252 | 3 x 90 min | misurare prima e dopo sul banco; nulla a scapito dell'immagine |
| S13 Altri | 58, 61, 66, 112, 167 | vedi tabella | |

### Tabella delle C

| N | Lavoro | Tempo | Perché non è piccola |
|---|---|---|---|
| 5 | S1 | 15 | prima va capito il difetto: rifare la prova a 812 x 375 |
| 7 | S1 | 15 | guardare radente se la schiuma alle pile di Fabricio e Cestio cade sull'acqua |
| 12 | S1 | 15 | guardare la corrente in movimento |
| 13 | S1 | 15 | zampe dei buoi e remi in movimento |
| 14 | S1 | 15 | carro coi buoi da vicino in movimento |
| 15 | S12 | 60 | ombre degli oggetti che si muovono: rifarle più spesso o toglierle, va misurato |
| 17 | S6 | 45 | merce dell'Emporio dentro le mura dopo il 271: leggere dove passavano |
| 20 | S5 | 30 | vista del 312 sul telefono in verticale |
| 21 | S5 / S4 | 60 | rifare i cavalieri con le figure di `js/vita.js` |
| 22 | S5 | 30 | da capire: linea nera in diagonale, forse una strada |
| 25 | 6 | 60 | 552 che aspetta la carta: `js/mappa.js` deve mandare il numero del passo (`segnalaPasso`, riga 511, manda solo l'anno) e `ASPETTA` in `js/scene-tappe.js` (riga 2641) ha solo il 410 |
| 28 | 7 | 45 | da capire: strisce d'ombra in diagonale attorno a San Pietro |
| 29 | 5 e 7 | 90 | figure «lego»: soldati del 274 a pedine, corpi della folla |
| 31 | S10 | 20 | confini delle regioni VIII e X: strumento prima e dopo |
| 33 | S7 | 30 | Santo Stefano del Cacco (dall'820) e Santo Stefano degli Abissini (dall'800): fonte letta, mancano le coordinate da OpenStreetMap |
| 35 | 12 | 90 | Domus Tiberiana |
| 36 | S9 | 60 | leggere Ianus, Spes, Iuno Sospita, Pietas e orientare i templi del Foro Olitorio |
| 40 | S1 | 15 | cinque coordinate su sette già prese (Vespasiano, Bibulo, Tiberio, Augusto, Pigna); resta da controllare la prua dell'isola; la rampa di Domiziano è nella 43 |
| 43 | S9 | 90 | rampa di Domiziano (riprovare la pagina), Giunone Moneta e Arx, Excubitorium |
| 45 | S9 | 45 | Itinerario di Einsiedeln (Urlichs 1871, già letto per le strade) per gli obelischi |
| 48 | S9 | 90 | voci di Giove Capitolino, Iseo, largo Argentina, Marte Ultore |
| 49 | S4 | 60 | testa del Marforio accanto alla fotografia |
| 51 | 12 | 60 | terme di Tito: scalinata verso il Colosseo e misura |
| 52 | S9 | 60 | Sette Sale e cisterna: leggere e aggiungere |
| 54 | S3 | 45 | colonne del portico di Pompeo che da lontano sembrano muri |
| 58 | S13 | 90 | scavare la valle dei Sallustiani nel terreno (`js/base.js`): tocca case e quote |
| 59 | S3 | 30 | volta dell'Auditorium di Mecenate «a capsula» |
| 61 | S13 | 15 | da capire: «solo una seconda fonte» per gli horti (nota della memoria non chiara) |
| 65 | S3 | 45 | tetto di Venere e Roma: forma nuova per mostrarlo senza tegole |
| 66 | S13 | 90 | «stampino»: fogli affiancati per portici, torri, acquedotti, alberi (chiese, porte e archi già rifatti) |
| 71 | S9 | 90 | case dentro i monumenti (atto del 958 per lo stadio, Fori, Emilia) |
| 77 | S3 | 90 | moli piccole dalla veduta larga: luce e contrasto |
| 78 | S3 | 45 | fichi sulle creste, alberi del Colosseo che non si vedono |
| 79 | S3 | 60 | spessore dei vani nei gusci delle insulae |
| 80 | S3 | 60 | contorno e ombra dei cumuli |
| 81 | S3 | 45 | `TENUTE` contro l'Itinerario di Einsiedeln |
| 82 | S3 | 45 | lastre chiare nei Fori, da una fonte letta |
| 86 | S13 (corse) | 30 | distanza minima della camera sopra il circo |
| 87 | S4 | 60 | cavalli delle quadrighe con `pelle()` |
| 88 | S4 | 45 | corridore dello stadio |
| 98 | S12 | 90 | messe in scena al bisogno, `muoviGente` |
| 99 | 12 | 90 | scritte delle altre quindici infografiche |
| 100 | S11 | 30 | carta del 235 e acquedotti piccoli a 812 x 375 |
| 101 | S11 | 30 | spazio vuoto a 1280 in «I barbari» |
| 106 | 12 | 60 | «Riproduci»: tempi e pause |
| 112 | S13 | 30 | rileggere la voce del piede «Come abbiamo ricostruito…» dopo tutte le aggiunte |
| 113 | S4 | 60 | Marco Aurelio e Pigna accanto alla fotografia |
| 119 | S8 | 60 | fossato di Belisario e battenti delle porte; il Vivarium è E |
| 123 | S9 | 60 | Cassiodoro, Variae, e Novella 4 di Maioriano per il ritmo della patina |
| 124 | S8 | 45 | `aPatina` per le arcate degli acquedotti |
| 137 | S8 | 60 | colature legate alle cornici dei monumenti |
| 138 | S8 | 45 | tipo di materiale nella geometria per il ramo del mattone |
| 142 | S9 | 45 | ponte Neroniano: quando cadde (con la 284) |
| 143 | S9 | 45 | archi di Druso e Germanico ai lati di Marte Ultore |
| 151 | S1 | 30 | facce in ombra portata con la patina «al sole» |
| 152 | S8 | 30 | secondo attributo per istanza nelle chiese minori (tetto a parte) |
| 156 | S2 | 30 | corteo del 274 all'incrocio fra Saturno e Vespasiano |
| 157 | S2 | 45 | Castori (34 m contro 30-37) e Regia; il Divo Giulio è a posto dal 29 |
| 158 | S9 | 30 | confrontare la quota della Livellazione (63,13 m in piazza San Giovanni) col terreno del modello |
| 161 | 7 | 90 | volti dell'800 di fronte, mani |
| 162 | 7 | 90 | corpi della folla |
| 167 | S13 | 45 | caduta del piano di legno legata a `cTaglio` e all'ombra |
| 171 | S9 | 60 | caserme dei vigili dalle piante |
| 173 | S4 | 15 | uncini e asce (bassa priorità: la camera non scende) |
| 177 | S12 | 60 | vertici uniti nel costruttore: misurare l'apertura sul telefono |
| 178 | S12 | 90 | messe in scena costruite nei momenti morti |
| 183 | S12 | 60 | scrittura dei nuclei e di `statoVie` all'arrivo |
| 186 | S12 | 30 | 363 pesante a scena ferma |
| 189 | S10 | 30 | raggi su ponte Milvio, porta Salaria, Palatino, Flaminia |
| 195 | S1 | 20 | fianco del Palatino sopra il Circo |
| 204 | S12 | 20 | fotogrammi dopo le arcate nuove (sul PC) |
| 210 | S12 | 30 | primo aggiornamento lungo aprendo «Roma» |
| 224 | S10 | 45 | da capire: puntini lungo il Tevere arrivando da lontano |
| 228 | S10 | 20 | cursore di «Prima e dopo» con la firma esatta |
| 233 | S12 | 60 | nomi in una tela sola (solo se serve) |
| 234 | S12 | 45 | chiave del programma che conti i piani di taglio |
| 246 | S12 | 30 | 300, Foro trascinando: costo fisso della scheda grafica |
| 248 | S12 | 30 | regola più stretta per le discese dell'automatica |
| 252 | S12 | 45 | prime volte delle maglie di una zona |
| 259 | S8 | 60 | fotografie delle porte ancora in piedi |
| 264 | S8 | 60 | porte mancanti; vita di Leone IV per le porte leonine |
| 265 | S8 | 45 | strade a due corsie davanti alle porte doppie |
| 267 | 12 | 45 | terme di Nerone troppo a sud (Sant'Eustachio) |
| 268 | S7 | 45 | Santa Martina e il Secretarium Senatus |
| 269 | S1 | 15 | tre chiese addossate ai monumenti: muri che si compenetrano? (si può guardare noi, non serve l'utente) |
| 270 | S7 | 60 | contorni a mano su OpenStreetMap |
| 276 | S7 | 45 | zoccolo per le chiese sui pendii |
| 278 | S1 | 10 | Santi Giovanni e Paolo e le arcate a 4 m (si può guardare noi) |
| 279 | S6 | 60 | porta Viminale e piazza del Quirinale, o vie accorciate negli anni senza chiesa |
| 280 | S2 | 60 | clivo Capitolino su Vespasiano e Saturno; vico Tusco staccato |
| 282 | S6 | 60 | maglia del suolo più fitta lungo il fiume a nord |
| 283 | S1 | 20 | fossato asciutto lungo le rive |
| 284 | S9 | — | con la 142 |
| 285 | S6 | 45 | passanti sull'impalcato dei ponti |
| 294 | 12 | 60 | parte di Settimio Severo sul Palatino |
| 295 | 12 | 90 | cortile basso dell'Augustana (il gruppo `palatino` a due quote) |
| 298 | 12 | — | con la 35 |
| 299 | 12 | — | con la 295 |
| 304 | S2 | 20 | Bibulo a 3 cm dalla strada 18: ricontrollare dopo il raccordo del 28 sera |
| 305 | S6 | 45 | bivio della Latina a 110 m invece di 400 |
| 306 | S9 | 20 | Sulpicio Massimo: fotografia della copia |
| 308 | S9 | 60 | sepolcri non aggiunti (Galba, Platorino, colombari) |
| 309 | S9 | 45 | Cloaca: misure della bocca, riva più alta |
| 311 | S4 / 12 | 60 | volto e drappo del Colosso |
| 313 | S3 | 45 | cassettoni della basilica di Massenzio (resa) |
| 319 | S10 | 15 | prova a tappeto dei piani dopo la pianta nuova di Massenzio |
| 320 | S1 | 20 | nomi del Foro nell'800 e nella vista d'insieme |
| 321 | S9 | 45 | lati corti del foro di Nerva curvi; Colonnacce in fotografia (le tre voci sono E) |
| 322 | S2 | 60 | basilica Emilia larga 49 m invece di 30: leggere la voce e rimisurare |
| 324 | S2 | 45 | Comizio non lastricato; prato fra i fori di Cesare e di Augusto |
| 326 | S9 | 30 | Curia: fotografie per altezze e contrafforti |
| 328 | S6 | 30 | strade lontane che finiscono di netto |
| 329 | S6 | 45 | rampe dei ponti larghe quanto la via |
| 334 | S11 | 30 | abside di Onorio nell'infografica della Curia |
| 337 | S9 | 30 | leggere «Victoria, ara» |
| 340 | S2 | 45 | Regia sulla pianta di Platner e su OpenStreetMap |
| 345 | S10 | 15 | `PIANTA_REG` dopo l'arco di Augusto (script da riscrivere) |
| 346 | S1 | 10 | nome «Arco di Augusto» coi nomi accesi |

Le cinque C che chi guarda la pagina nota di più: 25 (il 552 che non aspetta la carta), S3 con 77, 79, 80 (la Roma dell'800 dall'alto, cumuli e gusci), S2 con 280, 322, 340 (il Foro: clivo sui templi, Emilia troppo larga, Regia dentro il Divo Giulio), 29 con 161-162 (figure «lego» nelle scene), 21 (cavalieri del 312 a sagome).

## D: domande per l'utente

### Prove sul telefono vero (iPhone, salvo dove è detto)

1. (11, 94) Tevere, corrente, barche, buoi e bovaro, Emporio, case altomedievali, corse: si vedono bene sull'iPhone?
2. (24) Nel 410 la scena di Roma parte subito sul telefono?
3. (27, 165, 208) Nell'800, l'ultimo tempo della scena e l'inizio (fermo di un secondo?) vanno lisci adesso?
4. (181) Nell'800 dentro San Pietro l'ombra di Carlo e Leone «flasha» ancora?
5. (249) Nell'800 a «massima» si vede il corteo e Carlo cavalca?
6. (2, 105) All'apertura la carta compare subito, prima della città?
7. (3) Il caricamento sul telefono ti sembra più lento di prima?
8. (4) Le barre di scorrimento color oro si vedono sull'iPhone? E su un Android?
9. (95) Puoi aprire `?prova=qualita` su un Android?
10. (96) Sull'iPhone è acceso «Riduci movimento»?
11. (102) «La Curia nel tempo» e «Il trionfo del Cristianesimo a Roma» si leggono bene sull'iPhone?
12. (103) Sul telefono linea del tempo, la × e «Senza soldi non c'è esercito» vanno bene?
13. (104) All'apertura sul telefono la linea del tempo resta nascosta finché non scorri?
14. (180) La carta a tutto schermo in verticale (tappe 843, 846, 852, 293, 468-476): la carta è troppo bassa o la legenda finisce sotto la linea del tempo?
15. (209, 219) Sull'iPhone, la prima volta che apri «Roma», c'è un fermo di circa un secondo?
16. (211, 230) Mentre la camera si muove, ti accorgi che le ombre restano indietro o si fanno nitide di colpo?
17. (216) Da vicino (Foro, 300) i passanti camminano a scatti?
18. (223) Arrivando a una tappa, vedi per un attimo una casa insieme alla sua rovina, o un buco?
19. (227) Nell'800 a «massima», Colosseo e Foro da vicino: si vede una ripetizione nelle macchie dei muri?
20. (239, 240) Nell'800 e nell'852, trascinando sul Foro e fermandoti: il passaggio da sfocato a nitido si vede o disturba?
21. (243) Dopo la correzione della scala ci sono ancora fotogrammi lunghi?
22. (258, 175, 179) Puoi aprire `?misura=1` sul Foro e all'isola dell'800, una volta normale e una con `&riquadri=pc`, e incollarmi le due righe?
23. (318) Lo spaccato della basilica di Massenzio sul telefono in verticale: il Colosso si vede?
24. (164) Le figure dentro San Pietro sono troppo scure?
25. (74, 84, 91, 93, 187, 247, 9) Sul tuo PC (grafica Intel): dove va a scatti la città (apertura, voli, mouse), e puoi aprire `?misura=1` in automatica?

### Decisioni

26. (10) La linea orizzontale vicino all'isola Tiberina: da dove la vedevi? Non la ritroviamo.
27. (107) «Riproduci»: va bene che, arrivato in fondo al testo, la pagina risalga piano alla carta (mai mentre leggi)?
28. (109, 110, 111) Ti piacciono i nomi delle strade, lo strumento delle regioni e i nuovi horti?
29. (116) Marco Aurelio a piazza Colonna e la Pigna nell'Iseo, come ipotesi dichiarate: vanno bene?
30. (122, 134, 147) La patina e i restauri (quote e anni scelti da noi dentro i pontificati) vanno bene così?
31. (147) Santa Prassede e Santa Cecilia rifatte da Pasquale I: le chiese minori ora lo mostrano dall'820; la riga di `CHIESE` (490 e 450) va lasciata com'è?
32. (150) Le mura di Aureliano più rosse anche nel 235 e nel 300: sì o no? (`?mura=prima` mostra il colore vecchio.) — Decisa sulle fonti il 29 novembre: no. Le fotografie dei tratti antichi danno un fulvo aranciato (tinta 24-33 gradi); le cinque tinte ora stanno attorno al mattone di prima, con la sola varietà del mattone di recupero.
33. (125) Il tempio di Fauno sul capo a monte dell'isola, come ipotesi: sì o no?
34. (133) Le mura dei Castra sui lati nord ed est, più chiare: vanno bene?
35. (163) Diciamo nella didascalia dell'800 che anche l'età nei volti è una scelta?
36. (168) Balconi più profondi o più frequenti, perché si vedano?
37. (169) Puntelli di Giovenale e scale esterne: li vuoi (come ipotesi) o no?
38. (170) L'incendio del 238: una riga nella scheda del 235?
39. (172) Un cartellino «Vigiles» o un lume più grande per le ronde?
40. (184) Vale la pena di spostare lo stato delle case nello shader (due o tre giorni, rischio sui telefoni a scena ferma)?
41. (185) Ormai l'arrivo è uguale all'apertura diretta (firma esatta delle case): la chiudiamo?
42. (206, 242) Per alleggerire «massima», quale di queste differenze accetti di vedere: occlusione a fotogrammi alterni da fermi, grana del suolo da una trama, ultima passata a mezza definizione?
43. (226) La preparazione dei programmi a pagina ferma sul PC: va bene che lavori anche se non apri «Roma»?
44. (296) Stadio del Palatino: disegniamo dal 525 il recinto ellittico «forse» di Teodorico?
45. (297) Statue tolte dal Palatino nel 571 e bottino del 455: va bene che restino solo nelle schede?
46. (333) Curia come chiesa: intonaco o mattoni? Oggi infografica e città dicono due cose diverse. — Decisa sulle fonti il 29 novembre: intonaco. Platner e Ashby dicono intonacato tutto il paramento esterno; Hülsen dice che nel Cinquecento restavano ancora molti pezzi dello stucco. La città ora è come l'infografica; l'abside resta di mattoni.
47. (341) Un ramo della via Sacra sotto l'arco di Augusto (Hülsen) o no (Platner)?
48. (1, nuova) I nomi di regione che non trovano posto sulla carta diventano chiari (Tracia nel 378, Italia nel 410): va bene così?

Le dieci più importanti: 4, 5, 15, 20, 22, 25, 32, 42, 46, 47.

## E: ferme per mancanza di fonti

Esito della ricerca del 30 novembre 2026 (un subagente, dalle 17:14 alle 17:40; testi, indirizzi e frasi in `src/testi/fonti-recuperate.md`): su 62 righe, 31 hanno ora una fonte letta o trovata: 22 rispondono del tutto, 6 solo in parte (62, con una fonte debole, poi 128, 129, 149, 261, 323) e 3 sono testi trovati da spogliare (260, 271, 272). Per 7 la fonte letta non lo dice (19, 202, 205, 274, 292, 293, 315). Restano ferme 24: testo non trovato, non libero o non cercato per il tempo; fra queste la 34, che ha una sola fonte debole. Le riserve non sono chiuse: si chiudono quando il lavoro sul modello è fatto.

| N | Che cosa manca | Dove cercarla | Esito del 30 novembre (src/testi/fonti-recuperate.md) |
|---|---|---|---|
| 19 | Richmond 1930 e Gatti 1936 sull'Emporio | JSTOR (Papers of the British School at Rome), Bullettino comunale su archive.org | Richmond letto: non lo dice; Gatti non trovato |
| 32 | San Marcello nel 418 (resta di it.wikipedia) | Liber Pontificalis, vita di Bonifacio I, nell'edizione Duchesne | LETTO (Duchesne I, nota a Bonifacio I): ordinato nel titulus Marcelli il 29 dicembre 418; si può lavorare |
| 34 | storia dell'area sacra di Sant'Omobono | pubblicazioni del progetto Sant'Omobono (Università del Michigan), Sovrintendenza | solo fonte debole (Turismo Roma): riuso cristiano «già nella tarda antichità» |
| 39 | Templum Romuli (Santi Cosma e Damiano) | LacusCurtius, Platner e Ashby, voce «Romulus, Divus, Templum» | LETTO (pagina `R.html`; Janus_Quadrifrons.html); si può lavorare |
| 44 | posto antico dell'obelisco Capitolino | Platner e Ashby, «Obeliscus Capitolinus»; Iversen, Obelisks in Exile | LETTO (`obelisci.html`): forse presso Isis Capitolina; si può lavorare. Iversen solo in prestito |
| 62 | quando caddero colonnato e sedili di legno del Colosseo | Rea, Il Colosseo; pagina del Parco archeologico sul Colosseo nel Medioevo | LETTO, fonte debole (the-colosseum.net): colonnato smontato con Venanzio, 484/508; Parco: fronte sud caduto dopo l'847 |
| 72 | scavi delle case del IX secolo (Meneghini, Santangeli Valenzani) | Reti Medievali, Academia.edu; Crypta Balbi: Manacorda | LETTO (Santangeli Valenzani, MEFRM 1999, Persée); si può lavorare |
| 114 | vita di Stefano II e Mirabilia | Duchesne I su archive.org; Mirabilia, edizione Nichols 1889 (già usata per il Marforio) | LETTO: Stefano II non lo dice; Nichols: cavallo nel Foro ancora nel IX secolo; si può lavorare |
| 115 | quando l'Ara Pacis sparì sotto il suolo | relazioni degli scavi del 1903 e del 1937-38 (Moretti) | non cercato |
| 117 | vita di Leone IV leggibile | un'altra scansione di Duchesne II, o la traduzione di Davis (Liverpool, 1995) | LETTO (Vignoli III, 1755, archive.org); si può lavorare |
| 118 | murature delle mura di Aureliano | Richmond, The City Wall of Imperial Rome (1930), su archive.org | LETTO (Richmond 1930, archive.org); si può lavorare |
| 120 | commento di Duchesne alle vite di Adriano I e Leone IV | Duchesne I e II, note 48 e 125 | LETTO (Duchesne I, introduzione § 30 e note 48 e 125; Vignoli III); si può lavorare |
| 126 | l'isola Tiberina fra VI e IX secolo | Brucia, Tiber Island in Ancient and Medieval Rome | NON TROVATO (Brucia); il libro su San Bartolomeo solo in prestito |
| 128 | cimitero dei Castra del VI secolo | De Rossi, Roma sotterranea I 218 | LETTO (De Rossi I): conferma l'anno, non il posto |
| 129 | interno dei Castra | Richmond, PBS X; Corpus Antiquitatum Romanarum III | LETTO (Richmond PBSR X): solo le caserme a due piani |
| 130 | che cosa restava dei Castra dopo il 312 | Lanciani, Storia degli scavi I 243 | LETTO (Richmond PBSR X); si può lavorare. Lanciani SdS I non lo dice |
| 132 | restauro bizantino del recinto dei Castra | LTUR I (anno e parte non dati) | non cercato |
| 135 | Sant'Adriano 630, Santi Quattro di Leone IV, Santa Maria in Domnica | OCR migliore di Duchesne (archive.org, altra scansione) | LETTO (Vignoli II e III): Santi Quattro e Domnica; si può lavorare |
| 136 | posto dei bolli di Teodorico nelle mura | Richmond 1930; CIL XV | LETTO (Richmond 1930, pp. 37-38); si può lavorare |
| 144 | fine delle statue sull'arco di Settimio Severo | Platner e Ashby non lo dice; Brilliant, The Arch of Septimius Severus | NON TROVATO (Brilliant) |
| 145 | misure della scalinata dell'arco di Severo | Brilliant 1967; piante degli scavi | NON TROVATO (Brilliant) |
| 146 | Fornix Fabiorum | LacusCurtius, voce «Fornix Fabiorum» (pagina non raggiunta) | LETTO (`Fornix_Fabianus.html`); si può lavorare |
| 149 | tratto finale della Vergine nell'VIII-IX secolo | Liber Pontificalis, vita di Adriano I | LETTO (Duchesne I; Ashby): il restauro sì, dove arrivava no |
| 154 | alzato dell'arco di Tiberio | rilievi degli scavi del 1900 (Boni), Nash | non cercato |
| 166 | insulae con piani di legno | Packer 1968-69, Priester 2002 (Ara Coeli) | non cercato |
| 190 | quote antiche delle valli dell'altopiano | scavi di via Cavour e della Suburra; Lanciani, Forma Urbis | non cercato (Forma Urbis su archive.org come immagine unica) |
| 198 | misure delle arcate delle singole linee | Ashby, The Aqueducts of Ancient Rome (1935); Lanciani, I commentarii di Frontino | LETTO (Ashby 1935, archive.org); si può lavorare |
| 199 | dove piegava la Vergine | Lanciani, Forma Urbis, tavole 15-16 | LETTO (Ashby 1935); si può lavorare |
| 200 | piscina della Claudia (Vigna Belardi) | Lanciani, Forma Urbis; Ashby 1935 | LETTO (Ashby 1935); si può lavorare |
| 201 | partenza del ramo della Giulia | Ashby 1935 | LETTO (Ashby 1935): il ramo è dell'Aniene Nuovo; si può lavorare |
| 202 | dove finiva la Traiana in Trastevere | Ashby 1935 | LETTO (Ashby 1935): non lo dice |
| 205 | arcate dell'Appia a porta Capena, rivus Herculaneus | Ashby 1935 | Ashby letto in parte: non lo dice nelle pagine lette |
| 260 | misure delle porte | Richmond 1930 | TROVATO (Richmond 1930): da spogliare porta per porta |
| 261 | date dei cambi di forma delle porte | Richmond 1930; Todd, The Walls of Rome | LETTO in parte (Richmond 1930 e PBSR X; Vignoli III per il 849). Todd solo in prestito |
| 262 | forma di porta Aurelia, di San Pietro, Settimiana | Richmond 1930; disegni del Cinquecento | Richmond c'è, capitolo delle porte demolite non spogliato |
| 263 | chi fece la torre sulla tomba di Eurisace; quando fu murata la seconda apertura | Richmond 1930; Coates-Stephens | LETTO (Richmond 1930, pp. 205-216); si può lavorare |
| 266 | strade dietro le porte Pinciana e Metronia | Richmond 1930; piante storiche | non cercato |
| 271 | piante antiche delle chiese | Krautheimer, Corpus basilicarum christianarum Romae | TROVATO (Krautheimer, archive.org `corpus-basilicarum`): da spogliare |
| 272 | forma di quindici chiese | Krautheimer; vite del Liber Pontificalis | TROVATO (Krautheimer): da spogliare |
| 273 | anni dentro i pontificati delle chiese | vite del Liber Pontificalis lette per intero | LETTO (Vignoli III, Duchesne I): San Martino è di Sergio II; si può lavorare |
| 274 | posti delle prime Santa Prassede e San Lorenzo in Damaso | Krautheimer | LETTO per Santa Prassede (Krautheimer III): non lo dice |
| 275 | forma delle diaconie | Bertolini; Dey, The Diaconiae of Rome | non cercato |
| 277 | Santa Maria Domine Rose e gli scavi della Crypta Balbi | Manacorda, Crypta Balbi (Electa) | non cercato |
| 289 | tracciati dei raccordi a mano | Lanciani, Forma Urbis | non cercato |
| 291 | quando il palazzo del Palatino fu lasciato | Augenti, Il Palatino nel Medioevo (1996) | LETTO (Augenti, MEFRM 1999, Persée); si può lavorare. Il libro del 1996 non è libero |
| 292 | che cosa fece il terremoto dell'847 sul Palatino | Augenti 1996 | Augenti 1999 letto: non lo dice |
| 293 | l'acqua del Palatino dopo il 537 | Augenti 1996 | Augenti 1999 letto: non lo dice |
| 302 | posa, trono e fine del Colosso | Musei Capitolini, studi del 2024 sulla ricostruzione | non cercato |
| 303 | età e posto della Lupa | studio al radiocarbonio del 2025; Carruba 2006 | LETTO (studio del 2025, accesso aperto): XI-XII secolo; si può lavorare |
| 312 | finestre della basilica di Massenzio | Minoprio (PBSR 1932); fotografie della navata nord | LETTO (Minoprio, PBSR XII, archive.org); si può lavorare |
| 314 | alzato del vestibolo est | Minoprio 1932 | LETTO (Minoprio 1932); si può lavorare |
| 315 | quote della via Sacra e del piano della basilica | piante di scavo; Minoprio 1932 | LETTO (Minoprio 1932): le quote in metri non le dice |
| 323 | pianta degli scavi del foro di Nerva | Meneghini, I Fori imperiali (2009) | LETTO in parte (Santangeli Valenzani 1999): strada obliqua; pianta non guardata. Meneghini 2009 non cercato |
| 327 | quota delle rive antiche a ponte Milvio | nessuna fonte nota: resta schema | nessuna fonte nota |
| 330 | pianta antica della testata sud di ponte Milvio | Ashby, The Roman Campagna in Classical Times | non cercato |
| 335 | statue sulla Curia di Diocleziano | Bartoli, Curia Senatus (1963) | NON TROVATO (Bartoli) |
| 336 | data dello spostamento delle porte e della sconsacrazione | Bartoli 1963 | NON TROVATO (Bartoli) |
| 338 | forma dell'arco di Augusto | Richter 1889; monete del British Museum | NON TROVATO (Richter) |
| 339 | altezze e ordine dell'arco di Augusto | Richter; Töbelmann per i frammenti dorici | NON TROVATO (Richter) |
| 342 | misure del Divo Giulio dagli scavi | Richter; Gros | non cercato |
| 343 | il tempio sopra la piattaforma del Divo Giulio | Hülsen, voce sul tempio | non cercato |
| 344 | fine dei monumenti del Foro | Liber Pontificalis; Itinerario di Einsiedeln | non lavorato; Meneghini, MEFRA 2003, libera solo la prima pagina |

Per le riserve 194 e 321, la parte ferma è la lettura di Porticus Absidata, tempio di Minerva e Ianus Quadrifrons (pagine che danno 404): da cercare nella pagina collettiva di LacusCurtius che le contiene, come si è fatto per i vici. 30 novembre: fatto. Porticus Absidata sta in `porticus.html`, Ianus Quadrifrons in `Janus_Quadrifrons.html`; il tempio di Minerva del foro di Nerva è nella voce Forum Nervae. Anche la 349 (Curia abbandonata dal 553?) ha ora una fonte letta: Augenti 1999 dice la Curia «sostanzialmente intatta nel VI secolo».
