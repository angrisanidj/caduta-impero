# Il cammino del pellegrino: soste 1-4 (sola ricerca, 31 dicembre 2026)

## Riassunto in dieci righe

1. Punti (scena x, z; direzione): 1 ponte (-155,4; -96,5; 170°), 2 Campo Marzio ovest (-97; -45; 100°), 3 Cypressus (-72; -24,2; 92°), 4 San Marco (-32; -31,5; 91°).
2. Sono scelte nostre: il manoscritto dà i lati, non le distanze.
3. La ricerca 37-2 parla di "sbocco libero" alla testa del ponte nel 357. Da completare: lì passano le mura di Aureliano, quindi un passaggio nel muro (dedotto; Lanciani data le porte del ponte al 403). L'arco di Graziano (379-383) non c'è.
4. ERRORE nella ricerca 37-2: San Marco nel 357 NON è girata al contrario di oggi. Ha l'ingresso a sud, come oggi. È girata (abside a sud) nella scena dell'800 (Krautheimer, letto in un fascicolo del progetto).
5. Il pellegrino non passa dalla piazza del Pantheon: passa circa 400 metri a sud. Pantheon, Sant'Eustachio e Minerva si nominano a sinistra, ma da lì quasi non si vedono.
6. Sosta 3 (CORRETTA la sera del 31 dicembre): nel 357 il punto NON è dentro la Porticus Minucia. Il suo lato ovest sta circa 60 m più a est (Facchin 2011, pp. 50-51).
7. Sosta 2: per tenere San Lorenzo in Damaso a destra serve passare a nord della chiesa (via Papale), non da via del Pellegrino.
8. A circa 20 metri dalla sosta 2 c'è l'Odeon di Domiziano (nel modello), che la guida non nomina.
9. Mancano quasi tutte le quote dell'800 e la quota della sosta 1.
10. Niente è stato provato nel modello. Angoli e distanze sono calcoli in pianta, senza rilievo.

Segni: LETTO (pagina letta, da noi o dal progetto), GUARDATO (immagine), MISURATO (su pianta in scala), CALCOLO, IPOTESI, NON RILETTO.
Coordinate: 1 unità = 10 m, x est, z sud. Gradi da nord in senso orario.

## Le piante di Lanciani riportate sulla scena

Le figure sono quelle della ricerca 37-2 (guardate). La scala è quella disegnata dalla ricerca. Nord in alto. Nessuna rotazione calcolata. I punti di controllo senza un valore nel progetto hanno coordinate stimate da noi: lo scarto è indicativo.

| Figura | Aggancio | Controlli e scarto |
|---|---|---|
| 1_01 ponte | mausoleo del modello (-157; -118) | centro del ponte 3 m; arco di Graziano 8 m |
| 2_02 Pompeo e via Papale | media su San Lorenzo in Damaso (`CHIESE`), cavea di Pompeo (modello), San Pantaleo (stima) | residui fino a 18 m; Sant'Andrea della Valle (stima) circa 35 m. Il più debole |
| 3_01 Pantheon | rotonda del modello (-70,0; -67,6) | diametro 55 m, torna; facciata di Santa Maria sopra Minerva (stima) circa 8 m |
| 4_02 foro di Traiano e clivo | Colonna (-8,1; -36,9) | arco di Severo 11 m; Carcere (stima) 25 m |

---

# SOSTA 1: ponte Elio e arco di Graziano

## A. Punto

Scena **x -155,4, z -96,5** (41,90119 N, 12,46655 E). Direzione del cammino **170°**. Primo sguardo **170°** (verso l'arco); il secondo è alle spalle, 356° (porta, ponte, mausoleo).
Perché lì: è fra la porta del ponte e il posto dell'arco, 15 m prima dell'arco. La guida parte da porta San Pietro e la prima voce è "per arcum". In questa sosta non ha nomi a destra o a sinistra.
Nascosto: il fiume, dietro il muro di riva; del ponte si vede solo ciò che passa dal fornice della porta (CALCOLO, da provare).

## B. Suolo

| | Quota | Stato |
|---|---|---|
| 357 | circa 15 m sul mare | IPOTESI: la sola quota vicina è via Recta, 14,87 (Lanciani tav. 15, riportata dalla ricerca, non per questo punto) |
| 800 | come nel 357, più qualche decimetro | IPOTESI. Borsari 1892 (letto dal progetto): presso il mausoleo il selciato fu rialzato di 30-36 cm "dai tempi medioevali" |

Rampa verso la città: 40 m. Pendenza **divergente**: 15% per Borsari (letto e controllato dal progetto), 11% per Lanciani 1897 p. 22 (letto dalla ricerca). Si tiene 15%.

## C. Che cosa si vede

Entro 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Fonte | Modello |
|---|---|---|---|---|---|---|
| 350 | 9 | Porta San Pietro (porta Aurelia di Procopio) | probabile: un passaggio nelle mura del 271 (dedotto; forma ignota) | c'è; Lanciani la data al 403 (Onorio) | Platner e Ashby, Porta Aurelia 2 (LETTO nel testo locale); scheda `portasanpietro` | `portasanpietro` (schema) |
| 80 e 260 | 5-10 | muro di riva ai due lati | c'è, senza torri | c'è | Procopio tramite `js/mura.js` e Richmond | mura |
| 170 | 15 | **arco di Graziano, Valentiniano e Teodosio** | **NON c'è** | c'è | Platner e Ashby: fra 379 e 383 (CIL VI 1184), crollato nel XIV secolo (LETTO) | `arcograziano` |
| 0-355 | sotto i piedi | rampa di basoli 4,75 m fra marciapiedi di travertino | c'è | c'è | Borsari; foto 1_02 (GUARDATA) | `ponteelio` |

Oltre 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Modello |
|---|---|---|---|---|---|
| 356 | 79 il ponte | ponte di Adriano, visto di infilata | intero | intero, con due porte dal 403 | `ponteelio` |
| 356 | 216 | mausoleo di Adriano, fino a circa 11° sopra l'orizzonte | tomba con marmi e statue | fortezza con torri e merli (codice di Einsiedeln, in `ricerca-17-2`) | `adriano` |
| 161 | 36 | San Celso | nessuna notizia | chiesa nella pianta di Lanciani; data non trovata: **non metterla come certa** | manca |
| 170 in là | oltre 20 | strada dritta e Portici Massimi | strada; portici **non ancora** (circa 380) | portici lungo la via, stato ignoto | strada sì, portici mancano |
| 276 | circa 1.040 | San Pietro, di là dal fiume, dietro muri | c'è (discussa la data di fine lavori) | c'è | basilica; probabilmente coperta |

Arco (in `ricerca-16-9-2-archi.md`): tre fornici, 21,9 x 6,5 m, 10,1 con le colonne; centrale 4,4, laterali 2,8 (dalla pianta di Lanciani, è una ricostruzione). Altezza: nessuna fonte.

## D. Che cosa non c'è

357: arco di Graziano (379-383); Portici Massimi (circa 380); arco di Arcadio (dopo il 402); porte sul ponte verso il Vaticano (403, Lanciani tramite la ricerca); San Celso (non provata).
800: statue del mausoleo (la maggior parte spezzata nel 537); città leonina e muri di Borgo (848-852); angelo e passetto.

## E. Divergenze

- Ricerca 37-2: "nel 357 sbocco libero della rampa". Incompleto: fra rampa e città passano le mura del 271, quindi un passaggio ci deve essere. Ma nessuna fonte letta nomina una porta prima del 403: Lanciani 1897, p. 22 (riletto in rete) data al 403 la chiusura del ponte con due porte.
- Platner: il nome "Porta S. Petri in Hadriano" va diviso in due (con Jordan); Lanciani segna Porta S. Petri sui due capi.
- Se prima del 379 ci fosse un altro arco in quel punto: **non trovato** (cercato in Platner e Ashby, voci Arcus e Porta Aurelia; `ricerca-16-9-2-archi.md`; `topografia-fonti.md`; pianta 1_01).
- Modello: rampe di 51 m invece di 40 (già detto nella scheda); arco spostato di circa 9 m rispetto all'asse del ponte del modello.

## F. La gente

357: chi entra e chi esce dalla porta, carri e pedoni (IPOTESI). 800: pellegrini diretti a San Pietro e di ritorno (la guida stessa); guardie alla porta (IPOTESI).

## G. Per chi costruisce

| Cosa | Misure e materiali | Certezza |
|---|---|---|
| rampa | carreggiata 4,75 m di basoli di selce; marciapiedi di travertino a un gradino; larghezza totale 10,95 m | alta |
| parapetti | pilastrini alti **1,32 m** (non 1,82, errore nostro corretto il 31 dicembre), lastre di travertino spesse 0,24 m | alta sulla testata del mausoleo (Borsari 1892, p. 418, pagina guardata); sul lato città per analogia |
| porta (357 e 800) | un fornice fra due torri semicircolari, mattone e travertino | schema |
| arco (solo 800) | 21,9 m di fronte, tre fornici, marmo | pianta: media; alzato e materiale: IPOTESI |
| muro di riva | mattone, senza torri | media |

## H. Buchi

1. Quota della riva nel 357 e nell'800 (cercato: ricerca 37-2, QUOTE.csv, `ricerca-17-2`, pianta 1_01, Borsari 1892). La quota 10,75 di Borsari è la fondazione della rampa: dice solo che il suolo stava più in alto. Circa 15 m resta IPOTESI. La sosta è al piede della rampa (calcolo sul modello). La strada medievale era più alta di 0,30 o 0,80 m (Borsari dà le due misure), di data ignota.
2. Aspetto e altezza dell'arco (cercato: Platner, Jordan-Hülsen tramite la ricerca, `ricerca-16-9-2`).
3. Forma della porta.
4. Data di San Celso (cercato: ricerca 37-2, `dossier/`, `topografia-fonti.md`; Armellini non aperto).

## I. Due righe per la pagina

"Si entra in città dal ponte di Adriano. Nell'800 si passa sotto un arco del tardo IV secolo. Nel 357 quell'arco non c'era ancora."

---

# SOSTA 2: fra lo stadio di Domiziano, le terme e il teatro di Pompeo

## A. Punto

Scena **x -97, z -45** (41,8966 N, 12,4736 E), sulla via Papale davanti alla curva oggi di palazzo Massimo. Direzione **100°**. Primo sguardo 100°, poi a destra il teatro (170°).
Perché lì: ci sono basoli antichi misurati; a sinistra stanno stadio, terme e Rotonda; a destra il teatro di Pompeo. San Lorenzo in Damaso da qui è alle spalle: **posto vero dagli scavi del 1988-1993** (Frommel 2009, letto dalla sessione principale), facciata a -112,40 / -45,22, a 271° e 154 m, rivolta a 107°. Chi si volta indietro la vede quasi di fronte, se le case lo permettono (da provare). Il "destra" del codice vale venendo da ovest sulla via Papale, che le passa a nord.
**La scelta della strada.** Hülsen 1907 fa passare l'itinerario da Banchi Vecchi e via del Pellegrino (letto dalla ricerca; confermato da un riassunto automatico del testo in rete, non parola per parola). Una tesi di Ca' Foscari preferisce Banchi Nuovi e San Pantaleo (**NON RILETTA**: è un PDF). Argomento nostro, di geometria: via del Pellegrino passa a sud-ovest della Cancelleria; se la basilica di Damaso stava lì sotto, da quella via resta a sinistra, e il codice la mette a destra. Dalla via Papale resta a destra. **Il "se" è caduto**: la basilica stava davvero sotto il cortile della Cancelleria (Frommel 2009, pp. 9-10), quindi l'indizio per la via Papale è più forte; prova non è.
Nascosto: lo stadio, quasi del tutto, dietro l'Odeon.
**Attenzione, Odeon.** Il modello ha la cavea a ovest (raggio 50 m, Fellague e Gauthiez 2014, `ricerca-11.md`). L'idea più vecchia, che la facciata curva di palazzo Massimo ricalchi la cavea (verso sud), porterebbe il muro a pochi metri dal punto. Va detto in pagina.

## B. Suolo

| | Quota | Stato |
|---|---|---|
| 357 | 10,1-10,5 m | Lanciani tav. 21, basoli presso palazzo Massimo (GUARDATO sul particolare 2_03: si legge 10,11; la seconda cifra è sfocata, 10,55 o 10,33) |
| 800 | circa 10,5-11 | IPOTESI dalla regola di Guidobaldi 2014 (pochi decimetri sui piani antichi) |

## C. Che cosa si vede

Entro 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Fonte | Modello |
|---|---|---|---|---|---|---|
| 340-40 | circa 22 il muro (capo sud, raggio 50 m) | **Odeon di Domiziano**, capo sud della cavea e della scena (10.600 posti) | intero, ammirato da Costanzo II (Ammiano XVI 10, 14) | rovina; che cosa ci fosse dentro non è scritto | Platner e Ashby, Odeum (in `topografia-fonti.md`) | `odeon` |
| 100 | 0 | basoli della via | c'è | c'è, con terra | Lanciani tav. 21 | strada da controllare |
| 180-250 | 10-40 | case o portici sul lato sud | ignoto | Portici Massimi: colonne trovate fra corso Vittorio e via del Pellegrino (Platner e Ashby, LETTO) | idem | mancano |

Oltre 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Modello |
|---|---|---|---|---|---|
| 133 | 96 | Ecatostilo e portici di Pompeo, lato nord | in uso | rovina | `pompeo` |
| 170 | 150 | **teatro di Pompeo** (curva a ovest, tempio di Venere in cima) | intero; restaurato più volte | in piedi, fuori uso (nel modello `abbandonato` dal 546, `spogliato` dal 663) | `pompeo` |
| 271 | 154 | San Lorenzo in Damaso | **non c'è** (366-384): al suo posto la sede dei **Verdi del circo**, con scuderie, magazzini e uffici (Frommel 2009, pp. 11-12) | c'è, ancora quella di Damaso: ingresso a tre arcate su due colonne, atrio davanti; tetto rifatto da Adriano I e Leone III | `CHIESE`: misure giuste, posto da spostare di circa 35 m (riserva 1993) |
| 351 | circa 140 il capo sud | stadio di Domiziano | intero | rovina; oratorio e monastero di Sant'Agnese "Duo furna" nell'ingresso ovest, attestati al più tardi 715-731 | `domiziano`; chiesa manca |
| 22 | 360 | terme Neroniane-Alessandrine | in uso | rovine alte | `termenerone` |
| 37 | 300 | Sant'Eustachio | non c'è | diaconia | `CHIESE` |
| 51 | 350 | Pantheon, solo la cupola sopra i tetti (circa 5°) | tempio, tegole di bronzo | chiesa, piombo | `pantheon` |

## D. Che cosa non c'è

357: San Lorenzo in Damaso; Sant'Agnese; Sant'Eustachio; Portici Massimi.
800: gare allo stadio; la chiesa di oggi di San Lorenzo, la Cancelleria, piazza Navona con le fontane.

## E. Divergenze

- Strada: Hülsen (Pellegrino) contro la tesi (San Pantaleo), vedi A.
- Sant'Agnese: Platner la dice del IX secolo; il progetto ha letto il Liber Pontificalis (oratorio già sotto Gregorio II, 715-731). Vale il secondo.
- "Rovina abitata" per lo stadio (ricerca 37-2): che le arcate fossero abitate nell'800 **non è provato** (`teatri.md`).
- Stadio: modello 275 x 106 m (Colini), Platner "arena di circa 250".
- "Circus Flamineus" nel codice è lo stadio: errore del codice.
- La ricerca non nomina l'Odeon. Il modello lo mette a circa 20 m dal punto, con la cavea a ovest; per la tradizione di palazzo Massimo la cavea guarda a sud (en.wikipedia, riassunto automatico; Platner non lo dice).

## F. La gente

357: passanti, spettatori dell'Odeon e dello stadio (IPOTESI: nessun giorno di giochi è noto per il maggio 357). 800: pellegrini; monache o monaci di Sant'Agnese (il monastero è attestato); case fra i ruderi: IPOTESI.

## G. Per chi costruisce

| Cosa | Misure e materiali | Certezza |
|---|---|---|
| via | basoli di selce; larghezza non letta (pianta: circa 8-10 m, MISURATO a occhio) | bassa |
| Odeon | raggio 50 m (55 il valore alto), cavea a ovest, scena a est con colonne di cipollino (`ricerca-11.md`); alzato della cavea a schema | bassa per l'alzato |
| teatro di Pompeo | come il modello | |
| portico sud | colonne di granito (Portici Massimi), solo 800 | media per l'esistenza, bassa per la forma |
| San Lorenzo in Damaso, 800 | larga 21,80 m, lunga circa 38 (ipotesi), tre navate; nella nave centrale tre grandi arcate aperte su due colonne; niente campanile né secondo portico (forse XIII secolo) | alta per posto, larghezza e ingresso; bassa per altezze e atrio |
| Sede dei Verdi, 357 | corpi bassi di mattoni attorno a un cortile: solo l'uso è noto, la forma è ipotesi | bassa per la forma |

## H. Buchi

1. Quale strada (cercato: Hülsen 1907, Lanciani, la tesi solo per estratto).
2. Quota dell'800 (cercato: QUOTE.csv, Guidobaldi).
3. Che cosa c'era lungo la via fra i monumenti (cercato: pianta 2_02: quasi solo case moderne).
4. S. Lorenzo in Damaso: posto e larghezza risolti (Frommel 2009, in fondo a `cammino-pellegrino.md`); restano ignote altezze e forma dell'atrio.

## I. Due righe per la pagina

"Siamo nel Campo Marzio, fra stadio, terme e teatro di Pompeo. La guida nomina San Lorenzo in Damaso: nel 357 al suo posto c'erano le scuderie dei Verdi, una squadra del circo."

---

# SOSTA 3: Pantheon, terme di Agrippa, Minerva, Cypresus

## A. Punto

Scena **x -72, z -24,2** (41,89468 N, 12,47661 E), sulla via sotto l'odierna via delle Botteghe Oscure, subito a sud dei templi di largo Argentina. Direzione **92°**.
Perché lì: è sulla strada del pellegrino; a sinistra (nord) stanno Rotonda, Sant'Eustachio, terme, Minervium; a destra (sud) Cypressus; più avanti a destra San Lorenzo "in Pallacinis" e il Campidoglio. Tutti i lati tornano.
Primo sguardo 45° (templi a sinistra e strada).
**Il Pantheon.** Il pellegrino non gli passa davanti. Il manoscritto dà il lato, non la distanza. Da qui il Pantheon è a 430 m (3°) e i templi (circa 12° sopra l'orizzonte) lo coprono. Chi volesse una vista davanti al Pantheon dovrebbe scegliere un punto fuori strada: nella piazza a nord il Pantheon resterebbe a destra di chi va verso est, contro il codice. Sconsigliato.
Il punto di oggi della pagina (-60,5; -25,5) va bene come lati, ma lascia i templi alle spalle.
**Attenzione (CORRETTO la sera del 31 dicembre).** La via nasce nel 420-430 sul portico sud della Porticus Minucia spianato (Meneghini, pp. 301-302, LETTO dal progetto). Ma questo vale per il tratto a est di via di San Nicola de' Cesarini: il portico comincia a x circa -66, il nostro punto è a x -72 (Facchin 2011, pp. 50-51, LETTO; OpenStreetMap). Nel 357 quindi **non si sta sotto il portico**. Che cosa ci fosse proprio qui non si sa: lato sud dell'area dei templi, o portici di Pompeo. Il nome «Minucia» è discusso: per alcuni è l'area dei templi (Facchin, pp. 18 e 57). La Crypta di Balbo NON è qui: nel modello comincia a x circa -57, cioè 150 m più a est. La strada 49 del modello passa circa 30 m a sud di via Florida, che per Facchin (p. 113) ricalca la strada altomedievale: il punto va **ripensato** prima di fare la vista.

## B. Suolo

| | Quota | Stato |
|---|---|---|
| 357 | circa 12,2 m | Guidobaldi 2014, LETTO: davanti ai templi le quote tardoantiche sono circa 12,20 m. Il calcolo (13,3 meno 1,3-1,5 m di strati, Meneghini fig. 13) dà 11,9: torna entro 30 cm |
| 800 | circa 13,3 m | Guidobaldi 2014, LETTO: piano del IX secolo davanti ai templi, da Santangeli Valenzani e Zanini |
| piazza del Pantheon, 357 | 12,2-12,5 m | Lanciani tav. 15, tramite la ricerca |

## C. Che cosa si vede

Entro 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Fonte | Modello |
|---|---|---|---|---|---|---|
| 335-65, sinistra | 20-110 | templi di largo Argentina | interi; culto chiuso dal 392 (quindi nel 357 ancora aperto) | in rovina; forse già dentro il recinto di una curtis con casa padronale (Facchin, p. 113: fine VIII - IX secolo, per l'800 IPOTESI) | Meneghini fig. 12; Facchin | `argentina` (dal 700 in rovina) |
| 60-100 | 60-70 | muro ovest della Porticus Minucia; le colonne stanno dietro il muro e da qui non si vedono | intero, altezza ignota | in rovina; terra e macerie fra strada e ruderi (Facchin, p. 108) | Facchin, pp. 50-52 | **manca** |
| 118, destra | circa 80 | cavea del teatro di Balbo (il punto più vicino); la Crypta è oltre 150 m | interi | in rovina | posizione nel modello (calcolo) | `balbo` |
| 180 | circa 14 | **Cypressus** | ignoto (nessuna fonte per il 357; se era un albero sacro poteva già esserci) | un grande cipresso isolato, o niente: IPOTESI | codice; Grisar tramite la ricerca | manca |
| 92 | 0 | via di terra battuta con schegge | non provata | c'è | Meneghini; Facchin | strada 49 di `genera.mjs` |

Oltre 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Modello |
|---|---|---|---|---|---|
| 14 | 70 | centro dei quattro templi | interi | ruderi | `argentina` |
| 92 | circa 210 | San Lorenzo in Pallacinis (angolo nord-est della Crypta, abside a sud, circa 10 x 19 m) | non c'è | monastero e chiesa | manca |
| 100 | 580 | Campidoglio | coperto di templi | ancora coperto di edifici antichi | `campidoglio`, `giove` |
| 286 | 230 | teatro di Pompeo (dietro i portici) | intero | in piedi | `pompeo` |
| 3 | 430 | Pantheon | coperto o appena la cupola | idem | `pantheon` |
| 2-18 | 250-410 | terme di Agrippa, Saepta, Minerva: coperte dai templi | | | `termeagrippa`, `saepta` |

### Se si guardasse dal Pantheon (per la scheda, non per la vista)

| Lato per chi va a est | 357 | 800 |
|---|---|---|
| il Pantheon stesso (a sinistra dalla strada) | tempio; 5 gradini sulla fronte (controllo del progetto) | chiesa di Santa Maria ad Martyres (609); bronzo del tetto tolto nel 663, piombo dal 731-741 |
| Sant'Eustachio | non c'è | diaconia (arredi di Leone III) |
| "Thermae Commodianae" (terme di Agrippa, per Hülsen), subito a sud | in uso, restaurate da Costanzo e Costante | fuori uso, sale ancora alte; sala grande 45 x 19 m in piedi fino al XIII secolo circa (Lanciani, tramite la ricerca) |
| Minervium, ibi Sancta Maria | tempio di Minerva, e a est l'Iseo con gli obelischi | piccola chiesa fra i resti (tradizione: Zaccaria, circa 750, Armellini) |
| a destra: Cypressus, San Lorenzo, Campidoglio | | |

## D. Che cosa non c'è

357: la strada di questo punto (non provata, né esclusa); San Lorenzo in Pallacinis; Sant'Eustachio; Santa Maria in Minerva.
800: la Porticus Minucia intera (ma il muro di fondo sud c'è ancora: fu demolito nell'XI secolo, Facchin, p. 125); la Torre Argentina; il quartiere delle calcare col suo nome (dal X secolo). Attenzione: una calcara c'era già, nell'esedra della Crypta di Balbo, fra VIII e IX secolo (scheda `balbo`; Rovelli in `teatri.md`), oltre 200 m a est.

## E. Divergenze

- Ricerca 37-2: non dice che nel 357 la via sul portico non esiste. Guidobaldi dà 13,30 per il IX secolo, coerente con gli strati di Meneghini.
- Cypresus: Hülsen non spiega; Grisar ammette edificio, contrada o albero; Luciani albero sacro (**NON RILETTO**, PDF). Meneghini lo mette nell'area del teatro di Pompeo.
- Terme di Agrippa: nel modello `cava` dal 650; la ricerca le vuole ancora alte nell'800. Smontaggio e sale in piedi possono stare insieme, ma il modello va guardato.
- Santa Maria in Minerva: Lanciani attacca il tempio al lato nord della chiesa di oggi; Luciani pensa al tempio di Minerva Calcidica forse ancora in piedi (NON RILETTO). Non metterlo intero nell'800.
- Nel modello mancano Santa Maria in Minerva, la Porticus Minucia, San Lorenzo in Pallacinis, il Cypressus.

## F. La gente

357: passanti fra i templi e il portico (IPOTESI; la Minucia serviva alle distribuzioni di grano, a memoria: **non usare senza fonte**). 800: pellegrini; chi abita nelle due domus e nei tuguri della pianta di Meneghini (piano del V-VI secolo: per l'800 è IPOTESI).

## G. Per chi costruisce

| Cosa | Misure e materiali | Certezza |
|---|---|---|
| via (800) | terra battuta con ciottoli e schegge, solchi di carri, larga 8-10 m | media (misura su figura piccola) |
| Porticus Minucia, lato ovest (357) | a 60-70 m: verso la sosta il muro di fondo; dietro, colonne di mattone stuccato di 0,90 m con basi tuscaniche, pavimento a 12,20 (Facchin, pp. 51-52 e 72) | pianta media; altezza IPOTESI |
| muro Crypta | circa 12 m, due ordini di vani; NON da vicino: è oltre 150 m dal punto | bassa |
| templi | come il modello | |
| cipresso (800) | uno solo, alto, a sud della via | IPOTESI, da dire in pagina |

## H. Buchi

1. Che cosa fosse il Cypresus.
2. Alzato del portico della Minucia (cercato: Meneghini, `teatri.md`, Facchin 2011; Manacorda 2001 e la tesi di Guaglianone non aperte).
3. Aspetto delle due chiese nell'800.
4. Se dal punto si veda la cupola del Pantheon: solo una veduta del modello lo dice.
5. Che cosa ci fosse nel 357 sotto il punto; dove passasse la strada dell'800 (modello o via Florida); il posto del cipresso (Meneghini, figura 12, forse circa 60 m più a est: da riguardare).

## I. Due righe per la pagina

"La guida indica a sinistra il Pantheon, a destra un misterioso Cypresus. Il Pantheon è lontano: la strada non ci passa davanti."

---

# SOSTA 4: San Marco, foro di Traiano, salita verso il Campidoglio

## A. Punto

Scena **x -32, z -31,5** (41,89534 N, 12,48144 E), sulla via a sud di San Marco (vicus Pallacinae). Direzione **91°**. Primo sguardo 45° (San Marco a sinistra, Colonna davanti).
Perché lì: San Marco è a sinistra, il foro di Traiano davanti a sinistra, il Campidoglio a destra: come il codice. Poco più avanti la strada gira a destra nel clivo Argentario.
Non scelto: metà del clivo (-10; -19): San Marco e Colonna finirebbero alle spalle.
Nascosto: la piazza di Traiano, dietro la basilica Ulpia e i suoi muri.

## B. Suolo

| | Quota | Stato |
|---|---|---|
| 357 | 13,9 m | Lanciani tav. 21 (scavi 1876), strada a nord di San Marco, tramite la ricerca; Guidobaldi (LETTO): via Lata 13,80-13,98 |
| 800 | circa 14, pochi decimetri in più | Guidobaldi (LETTO) |
| clivo Argentario | antico non trovato; 25,3 a metà nell'Ottocento (non usare per le scene) | ricerca |

## C. Che cosa si vede

Entro 35 m: la via basolata e il portico lungo la via Pallacinae (357: **non provato**, la prima menzione dei portici è dell'VIII secolo per Platner e Ashby, voce Pallacinae; 800: i portici Pallacini sono in piedi sotto Adriano I, Liber Pontificalis XCVII 94, confermato da Platner). Fonte della forma: pianta 4_01 (GUARDATA). Nel modello: strada sì, portici no.

Oltre 35 m.

| Gradi | Metri | Che cosa | 357 | 800 | Fonte | Modello |
|---|---|---|---|---|---|---|
| 7 | 55-65 | **San Marco**: testata sud della basilica | **facciata con l'ingresso a SUD**, verso di noi; forse senza abside; nessun portico | **abside a SUD** (possibile, non certa) verso di noi, ingresso a nord col portico di Adriano I dall'altra parte; pavimento rialzato | Krautheimer, CBCR II, pp. 241-246 (in `chiese-minori.md`, 3.1) | `San Marco` (sbagliato il verso prima dell'830) |
| 77 | 245 | **Colonna di Traiano**, sopra i tetti | con la statua | senza statua di Traiano (modello: tolta dal 663, probabile) | `dati.js` | `colonnatraiana` |
| 97 | circa 300 | basilica Ulpia e foro | intero, ammirato da Costanzo II | in gran parte in piedi; lastricato tolto solo dopo la metà del IX secolo (Meneghini, pp. 292-293, LETTO dal progetto) | | `forotraiano` |
| 119 | 370 | foro di Cesare, lato del clivo | intero | spoglio, poi orti e vigne (il travertino tolto fra la fine dell'VIII e l'inizio del IX secolo: nell'800 ci si sta arrivando) | Liverani, Companion, II p. 877 (citato nel commento di `js/dati.js`, non riaperto) | `forocesare` |
| 123 | 220 | Arce e Campidoglio, in alto | edifici interi | ruderi; niente Aracoeli a scala | | `arce`, `campidoglio` |
| 270 | | la via verso il Campo Marzio | | | | |

## D. Che cosa non c'è

357: portico di Adriano I; il mosaico; la torre campanaria.
800: la chiesa di Gregorio IV (833 circa) e il mosaico; Palazzo Venezia; la facciata e il portico del Quattrocento; l'Aracoeli con la scala; la chiesa di San Nicola ai piedi della Colonna (dal IX secolo, anno non noto).

## E. Divergenze

- **San Marco.** Ricerca 37-2 (da una scheda della Soprintendenza, solo estratta): nel 357 girata al contrario di oggi, nell'800 "rialzata e girata". Krautheimer: prima chiesa (336) ingresso a sud, **come oggi**; seconda (circa 575-830) girata, abside a sud; terza (Gregorio IV) di nuovo ingresso a sud. L'orientamento della seconda è detto "possibile". en.wikipedia (riassunto automatico) conferma il rialzo di 1 m, non parla di rotazione. La scheda della Soprintendenza non si apre (errore 404); il resto che la cita è un PDF: **NON RILETTO**.
- Krautheimer dice incerte la data della seconda chiesa e l'abside della prima.
- Modello: abside a nord e portico fin dal 336; larghezza 27,6 m contro 30,5 di luce.
- Foro di Traiano: la scheda di fori-imperiali.info non è stata ritrovata; bastano Meneghini e `ricerca-17-1`.
- Il tempio di Giove "in piedi nell'XI secolo" (Luciani, NON RILETTO): non usarlo.

## F. La gente

357: i fedeli di San Marco (la chiesa ha vent'anni); la visita di Costanzo II nel foro di Traiano (Ammiano XVI 10). 800: clero del titolo; pellegrini. Venditori e bottega: nel 599 c'è una bottega "iuxta Pallacenis" (Gregorio, Registrum IX 138, in `vita-roma-fonti.md`): non vale per l'800.

## G. Per chi costruisce

| Cosa | Misure e materiali | Certezza |
|---|---|---|
| San Marco 357 | tre navate: 10 + 4,7 + circa 4 m; colonne di circa 4,5 m a 3,3 m di interasse; muri di laterizio; porta a sud; niente portico | media; lunghezza 25-41 m incerta |
| San Marco 800 | stessa pianta, abside a sud, piano rialzato, tetto nuovo | abside: possibile; dirlo |
| via e portico | basoli; portico a pilastri lungo il lato nord della via (attestato solo per l'800) | portico: forma IPOTESI; nel 357 anche l'esistenza |
| clivo | largo 7-8,5 m (MISURATO dalla ricerca, errore 1 m); rupe a destra, muri di botteghe a sinistra | media; foto 4_04 (GUARDATA) |

## H. Buchi

1. Lunghezza e abside di San Marco, date della seconda chiesa (cercato: CBCR II nel fascicolo, Vatican News, it e en.wikipedia, ricerca web; Mainstone sull'Antiquaries Journal riguarda Venezia).
2. Quota antica del clivo.
3. Quanto del foro di Traiano si veda dalla via: serve una veduta.
4. Che cosa sta fra la via e la Colonna (case, portici).

## I. Due righe per la pagina

"A sinistra San Marco, chiesa dal 336; davanti il foro di Traiano con la sua colonna; a destra il Campidoglio. Di qui si sale verso il Foro."

---

## Fonti

| Fonte | Stato | Dove |
|---|---|---|
| Ricerca 37-2, schede 0-4, QUOTE.csv | LETTE (è una sintesi: le sue fonti no) | `src/prove/ottim/altro/ritorni/ricerca37-2/` |
| Figure 1_01-1_03, 2_01-2_05, 3_01, 3_03, 4_01-4_04 | GUARDATE (3_02 e 4_05 no) | stessa cartella, `figure/` |
| Platner e Ashby 1929: Arcus Gratiani, Porta Aurelia 2, Porticus Maximae | LETTO | `src/prove/fonti-utente/platner-ashby-1929/testo.txt` |
| Platner e Ashby: Portae; Stadium Domitiani | LETTO per riassunto automatico | https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/_Texts/PLATOP*/Portae.html |
| Guidobaldi 2014 | LETTO (passi su via Lata e Argentina) | `src/prove/fonti-utente/guidobaldi-2014/` |
| Meneghini, Le strade di Roma nel Medioevo | LETTO dal progetto, non riaperto | `vie-medioevo.md`, `teatri.md`, `case-altomedievali.md` |
| Krautheimer, CBCR II, San Marco | LETTO dal progetto, non riaperto | `chiese-minori.md` 3.1 |
| Borsari 1892 | LETTO dal progetto | `ricerca-17-2-mausoleo-ponte-elio.md` |
| Hülsen 1907, testo in rete | riassunto automatico di una parte | https://archive.org/stream/la-pianta-di-roma-hulsen/La%20pianta%20di%20Roma_Hulsen_djvu.txt |
| Lanciani 1897, p. 22 (porte del 403, rampa di 40 m all'11%) | LETTO nel controllo (riassunto automatico con citazione) | https://archive.org/stream/ruinsexcavations00lanc/ruinsexcavations00lanc_djvu.txt |
| Grisar, Armellini, Liber Pontificalis (Vignoli) | letti dalla ricerca, non riletti | |
| en.wikipedia, San Marco | riassunto automatico | https://en.wikipedia.org/wiki/San_Marco,_Rome |
| it.wikipedia, San Marco; Vatican News 2021 | riassunto automatico; niente sul verso | |
| Soprintendenza, scheda San Marco | NON LETTA (404; il rapporto è un PDF) | |
| N. Luciani 2022; tesi di Ca' Foscari | NON LETTE (PDF) | |
| fori-imperiali.info 006-2 | NON LETTA (non trovata) | |
| Mainstone 1991 | NON PERTINENTE (San Marco di Venezia) | |

---

## Aggiunta della sera del 31 dicembre 2026

Soste 1 e 3 corrette con la Ricerca 38 e il suo secondo controllo: tutto in `ricerca-38-celio-ponte-minucia.md` (Borsari 1892, Facchin 2011). Dove il controllo qui sotto dice altro sulla Porticus Minucia, vale l'aggiunta.

## Controllo separato (31 dicembre 2026)

Gradi e distanze ricalcolati dalle coordinate di `js/monumenti.js` e `CHIESE`. Fonti riaperte: Platner e Ashby (testo in casa), Guidobaldi 2014 (testo in casa), figure 1_01, 2_02, 2_03, 3_01, 4_01, Lanciani 1897 e Ammiano XVI in rete, fascicoli del progetto. Non riaperti: Krautheimer, Meneghini, Borsari (valgono le letture del progetto).

| Sosta | Affermazione | Esito | Perché |
|---|---|---|---|
| tutte | Punti x, z dalle latitudini e longitudini | regge | il calcolo torna entro 1 decimo di unità |
| 1 | Arco a 170°, 15 m; 379-383; crollato nel XIV secolo | regge | calcolo 169°; Platner |
| 1 | Porta San Pietro nel 357 "c'è" | corretta | Lanciani data le porte del ponte al 403; per il 357 è solo una deduzione dalle mura |
| 1 | Rampa di 40 m, 11% per Lanciani | regge | riletto |
| 1 | San Pietro a 284°, oltre 400 m | corretta | 276°, circa 1.040 m |
| 1 | Mausoleo 356°, 216 m; porta a 9 m | regge (porta: 13 m nel modello) | calcolo |
| 2 | Muro dell'Odeon a 10-15 m; raggio 63 m | corretta | il modello ha raggio 50 m: il muro è a circa 22 m; 63 m è il dato superato da `ricerca-11.md` |
| 2 | Cavea dell'Odeon a ovest | non provata | studio del 2014 contro la tradizione di palazzo Massimo: divergenza aggiunta |
| 2 | San Lorenzo in Damaso "a destra" (283°) | corretta | col punto di `CHIESE` è alle spalle, un poco a sinistra |
| 2 | Quote 10,11 e 10,55 | regge la prima; seconda sfocata | figura 2_03 |
| 2 | Odeon e stadio ammirati da Costanzo II (Ammiano XVI 10, 14) | regge | riletto |
| 2 | Sant'Agnese: oratorio entro il 715-731; Portici Massimi fra corso Vittorio e via del Pellegrino | regge | `fonti-mancanti.md`; Platner (la frase continua a p. 424) |
| 3 | Muro nord della Crypta di Balbo a 3-10 m a destra; punto fra portico e Crypta | corretta (errore grave) | la Crypta del modello sta fra x -57 e -51: oltre 150 m a est |
| 3 | Quota del 357 circa 11,9 m | corretta | Guidobaldi dà circa 12,20 m per il tardoantico davanti ai templi |
| 3 | 800: 13,3 m | regge | Guidobaldi |
| 3 | San Lorenzo in Pallacinis 87°, 170 m | corretta | angolo nord-est della Crypta: circa 92°, 210 m |
| 3 | 800: nessuna calcara (dal X secolo) | corretta | calcara dell'VIII-IX secolo nell'esedra di Balbo |
| 3 | Cypressus nel 357 "niente" | corretta | ignoto, non assente |
| 3 | Terme di Agrippa restaurate da Costanzo e Costante | regge | Platner, CIL VI 1165 (344/5) |
| 3 | Pantheon 3°, 430 m; templi 14°, 70 m | regge | calcolo |
| 3 | La camera nel 357 è dentro il portico della Minucia | non provata | la figura di Meneghini non è riportata sulla scena |
| 4 | Portico di via Pallacinae nel 357 | non provata | Platner: la prima menzione è dell'VIII secolo |
| 4 | Portici Pallacini sotto Adriano I | regge | Platner, voce Pallacinae |
| 4 | San Marco: nel 357 ingresso a sud; nell'800 abside a sud | regge (l'800 solo "possibile") | `chiese-minori.md` 3.1; Krautheimer non riaperto |
| 4 | Colonna 77°, 245 m; foro 97°, 300 m; Arce 123°, 220 m | regge | calcolo |
| 4 | Lastricato del foro di Traiano tolto dopo la metà del IX secolo | regge | `vie-medioevo.md` |
| 4 | Foro di Cesare: "capanne", fonte Meneghini | corretta | la fonte nel progetto è Liverani e parla di orti e vigne |
| 4 | Quota 13,9 m (357) e circa 14 (800) | regge | figura 4_02 e Guidobaldi |

Righe per la pagina (le quattro): nessuna affermazione smentita.
