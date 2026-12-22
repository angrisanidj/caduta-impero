# Monumenti deboli da vicino (sola ricerca, 22 dicembre 2026)

Consegna: `src/prove/consegne/giorno-22-ricerca.md` (regole in `giorno-22-comune.md`). Nessun file del progetto è stato toccato fuori da questo fascicolo. Chi costruisce lavora su questo file; i buchi dicono che cosa manca davvero.

## 0. In testa: ordine consigliato di costruzione

Guadagno = quanto cambia il monumento visto da vicino (voto «vicino» in `src/design/voti-monumenti.md`). Certezza = quanto le fonti sostengono la forma (F fonte letta, I immagine guardata, D dedotto da F/I, S scelta nostra o schema).

| # | Che cosa | Guadagno da vicino | Certezza | Perché in questo posto |
|---|---|---|---|---|
| 1 | **Mercati di Traiano**: porte di bottega con stipiti di travertino e finestrino quadrato sopra; secondo piano con finestre ad arco fra lesene di mattone con blocchi di travertino all'imposta e al piede, archivolto di mattoni più chiari, frontoncini alternati triangolari e curvi, cornici di travertino a fascia; terzo piano a finestre rettangolari con piattabanda e arco di scarico | alto (da 4 a 6-7) | forma alta (I, 4 fotografie guardate + descrizione ufficiale F); misure in metri basse (nessuna altezza trovata) | è il monumento con più prove visive e l'unico dei cinque con il voto «vicino» a 4 e la forma già nota in dettaglio |
| 2 | **Basilica di Massenzio**: la faccia di fuori era di mattone coperto di stucco lavorato a finti blocchi (Minoprio), non mattone rosso a vista; quindici finestre ad arco a gruppi di tre sul fianco sud; tetto di tegole di bronzo fino a papa Onorio (625-638) | alto sul colore e sulla pelle, medio sulle forme | alta (F letta due volte) per lo stucco; il COLORE dello stucco è scelta nostra | basta cambiare materiale e dire in pagina che è ipotesi di colore; poca geometria nuova |
| 3 | **Archi e capitelli** (voce comune a tutti i monumenti grandi): archivolto a conci radiali più chiari, blocchi d'imposta di travertino, capitello con tre fasce (echino/collarino/abaco per il tuscanico, volute per lo ionico, due file di foglie per il corinzio) nelle proporzioni di Vitruvio | medio su molti monumenti (un solo lavoro cambia decine di vedute) | proporzioni F (Vitruvio, lette); profili fini S | il modello ha già base e capitello a sagoma per le file corte (`C.prototype.colonne`); manca il disegno dell'arco |
| 4 | **Santi Cosma e Damiano, rotonda**: facciata concava con nicchie, due colonne di porfido con capitelli bianchi e trabeazione di marmo, porta di bronzo antica; l'aula con le cinque grandi finestre già c'è | medio (da 4 a 5-6) | media: la porta e le colonne sono in piedi oggi (F, siti turistici letti); l'altezza e la cupola esterna no | piccolo, un solo pezzo |
| 5 | **Tabularium**: zoccolo di peperino a conci con una galleria di finestre (un arco e sei finestre rettangolari) e sopra la galleria ad arcate con semicolonne doriche di peperino, capitelli e architrave di travertino | medio (da 5 a 6) | media: il NUMERO delle arcate diverge (11 o 3 in piedi) | oggi è una scatola di tufo con un arcato solo |
| 6 | **Trofei di Mario**: ninfeo alto circa 20 m e largo 25 alla base, a tre ordini, nicchia centrale fra due archi aperti, attico con statue e quadriga, i due trofei ai lati | medio-alto | media (le statue vengono da monete del 226; la forma da Piranesi non è stata guardata) | oggi sono scatole; la forma c'è ma con rivestimento di marmo da dichiarare |
| 7 | **Palatino, facciate dal Foro e dal Circo**: Tiberiana verso il Foro con archi alti fino a 17 m e facciata di 28 m; arcate severiane a due ordini verso il Circo; esedra dell'Augustana con cinque finestre per lato | alto ma lavoro grande | bassa: sopra i resti l'alzato è scelta | per ultimo; tre giri di piante hanno già mosso poco |

Due avvertenze, sul metodo:
- Le pagine web sono state lette con un lettore automatico che riassume la pagina (WebFetch): le frasi tra virgolette sotto sono quelle che il lettore ha restituito come testo della pagina, non una trascrizione che io abbia verificato riga per riga. Dove ho potuto, ho letto il testo intero di un PDF (`pdftotext`) o del Corpus di Krautheimer su archive.org: lo dico. Dalle fonti sotto diritti riporto solo frasi brevi.
- Nessuna fotografia nuova è stata scaricata (scaricare file chiede un permesso che questo giro non ha). Le immagini guardate sono quelle già nel progetto (`src/prove/fonti-utente/laterizi-colore-20261220/`). Per Tabularium, Cosma e Damiano, Trofei di Mario, Massenzio e Palatino NESSUNA fotografia è stata guardata in questo giro.

---

## 1. Trofei di Mario (ninfeo di Alessandro, `trofeimario`)

**Il modello oggi** (`js/monumenti.js`, riga 6367): una scatola bassa di mattoni (circa 24 x 5 x 34 m) con sopra un blocco di 12 x 15 m con un vano, due «trofei» a scatola ai lati, una vasca a semicerchio di 5 m di raggio fatta di blocchetti di travertino (schema dichiarato). Nell'800 è quasi nero con un cespuglio nella nicchia (rassegna voti, riga 216). Il monumento ha un `ry` 0 e sta a (152,14; -30,42).

**Che cosa stona**: la forma è una pila di due scatole (5 m + 15 m, cioè circa 20 m in tutto, come la fonte) senza i tre ordini, la nicchia grande fra due archi aperti, l'attico a statue e la quadriga; le misure complessive tornano (25 m alla base contro circa 24), la forma no. Le proporzioni dei tre ordini vanno prese dalla scheda di Tedeschi Grisanti, che non ho potuto aprire.

**Fonti lette**
- it.wikipedia, «Ninfeo di Alessandro» (https://it.wikipedia.org/wiki/Ninfeo_di_Alessandro, via lettore): resti nell'angolo nord di piazza Vittorio; pianta trapezoidale; «in origine 20 m circa» di altezza, 25 m alla base, circa 4.000 m³; costruito «in opera laterizia», rivestito di marmo (i fori delle grappe); tre livelli; l'acqua entrava al terzo livello a 9,85 m dal suolo e passava in cinque canali rivestiti di cocciopesto verso una vasca sul fronte; sotto, reticolato augusteo di una fontana precedente. Decorazione ricostruita dalle monete del 226: in alto una nicchia centrale con due statue (forse Alessandro Severo e Giulia Mamea), due archi laterali con due trofei militari, attico con quadriga al centro e due statue ai lati; in basso una grande nicchia con la statua dell'Oceano; secondo bacino con nicchie alternate rettangolari e ad arco. Quota: +62,27 m sul mare, che escluderebbe l'Acqua Giulia (canale più basso) a favore di Claudia o Aniene Nuovo.
- Turismo Roma, «Trofei di Mario» (https://www.turismoroma.it/it/luoghi/trofei-di-mario): «una struttura in laterizio costruita dall'imperatore nel 226 d.C.»; tre livelli con vasche, nicchie e gruppi; al terzo livello «una grande nicchia centrale, fiancheggiata da due archi aperti»; coronamento con attico, statue e quadriga; i due trofei marmorei portati da Sisto V nel 1590 sulla balaustra della Cordonata; secondo alcuni sono di età di Domiziano (89 d.C.).
- Platner e Ashby, voce «Nymphaeum Alexandri», già letta e citata nel codice: mostra d'acqua «probabilmente» di Alessandro Severo, vasca curva davanti.
- Scheda Piranesi (https://scalar.usc.edu/works/piranesidigitalproject/ruins-of-the-first-fountainhead-of-the-acqua-giulia): il rudere nella veduta di Piranesi «Avanzo del primo Castello… dell'Acqua Giulia»: muratura liscia in parte e rotta in parte, fori per le grappe del rivestimento marmoreo in alto, canali visibili; il testo non dà misure.
- La monografia di G. Tedeschi Grisanti, *I «Trofei di Mario». Il ninfeo dell'Acqua Giulia sull'Esquilino* (Monumenti Romani VII, 1977, 32 tavole): conosciuta solo dalla recensione indicata nella ricerca; NON letta.

**Immagini guardate**: nessuna in questo giro.

**Stato nel tempo**: acqua fino al 537 (nel codice la vasca è asciutta dopo, per il taglio dell'acquedotto, `js/mura.js`); i due trofei restano al loro posto fino al 1590 (Turismo Roma e Wikipedia: per tutto l'800 ci sono); rivestimento di marmo: la spoglia sistematica non è datata nelle pagine lette (buco).

**Divergenze**: trofei di Mario (nome medievale, Mirabilia: Templum Marii) contro trofei di Domiziano (89 d.C.); acquedotto: Giulia (monografia del 1977) contro Claudia o Aniene Nuovo (quota di 62,27 m, nota in it.wikipedia).

| Voce | Modello oggi | Dalla fonte | Certezza |
|---|---|---|---|
| larghezza alla base | circa 24 m | 25 m | F |
| altezza | circa 20 m (somma dei corpi) | circa 20 m in origine | F |
| ordini | un corpo con una nicchia | tre livelli | F |
| terzo livello | una nicchia bassa | nicchia grande centrale fra due archi aperti; nei due archi i trofei | F (Turismo Roma, it.wikipedia da monete) |
| attico | non c'è | attico con quadriga al centro e due statue | D (monete del 226: va detto «ricostruito dalle monete») |
| nicchia in basso | non c'è | grande nicchia con l'Oceano | D (monete) |
| rivestimento | mattone nudo | marmo (fori delle grappe); a nudo oggi | F |
| vasca | semicerchio di 5 m di raggio | «curved basin» davanti (Platner e Ashby) | F la presenza, S il raggio |

**Buchi**: profondità del corpo; larghezza di nicchie e archi; altezza dei tre ordini; quale parte del marmo ci fosse nell'800. Cercato: it.wikipedia, Turismo Roma (cinque lingue), scheda Piranesi, risultati di ricerca sulla monografia del 1977 (solo recensione). Non trovato in rete aperta: un rilievo quotato. Da cercare con permesso: la tavola di Tedeschi Grisanti e le tavole di Piranesi (1761) viste da noi.

---

## 2. Mercati di Traiano (`mercatitraiano`)

**Il modello oggi** (`js/monumenti.js`, riga 4320; girato di 1,82 gradi il 21 dicembre): emiciclo di raggio 29,5 m (il contorno su OpenStreetMap, relazione 13353038, dà 22 m: nel modello è più largo perché l'esedra del foro è più larga), tre fasce di mattone: botteghe (mattone fino a 13 m), cornice di travertino e fascia superiore con tetto di coppi; due aule di testata a semicupola; isolati dietro per la via Biberatica; la Grande Aula (`B.scatola(3.4,…,2.6)`: 34 x 26 m se la firma è larghezza, altezza, profondità; scatola con falde); corpo centrale. Vani con `vaniVerso`. Le immagini della rassegna (`src/prove/voti/fori-imperiali.jpg`, riprese vecchie, prima del giro del 21 dicembre, guardate) mostrano una parete curva liscia con tre fasce; il modello di oggi non è stato ripreso di nuovo in questo giro (nessuna sessione nel browser).

**Fonti lette**
- Sito ufficiale del museo, pagine «Greater Semi-Circle» (https://mercatiditraiano.it/en/node/6891), «Great Hall» (/node/6888), «Small Hemicycle» (/node/6892), via lettore:
  - Grande Emiciclo: «undici ambienti» poco profondi al piano del Foro, coperti da piccole volte a botte e nascosti dietro la facciata a taberna; pavimento di mosaico bianco e nero a disegno geometrico, di età severiana; piano secondo con un corridoio semianulare a volta a botte e pavimento a spina di pesce, illuminato dalle finestre in facciata; terzo piano con una terrazza esterna e stanze verso la via Biberatica, «per la maggior parte non conservate in elevato», con soppalchi; due scale alle estremità.
  - Grande Aula: «(32 x 8m)» e sale su tre livelli ai fianchi; coperta da «sei volte a crociera» su mensole di travertino; a ovest le sale del piano terra sono comunicanti e con molte finestre; a est mancano aperture; la via davanti all'arco nord è lastricata di basalto.
  - Piccolo Emiciclo: tre livelli, rivolto a nord, con una semicupola; corridoio semicircolare senza luce diretta al piano basso; stanze con volte a botte che portano i segni delle casseforme di legno; al piano della Biberatica un corridoio con molte finestre; il livello alto assorbito dal palazzo Tiberi-Ceva.
- Cervantes Virtual, «Caratteristiche e funzioni» e «Grande Emiciclo» (https://www.cervantesvirtual.com/bib/portal/simulacraromae/roma/mtraiano/mt_def/): «sei livelli»; il mattone è rosso, con «una velatura rossastra sui giunti di malta», contro il travertino bianco delle cornici marcapiano; senza intonaco, quindi il mattone era a vista; le finestre del secondo piano sono incorniciate da lesene, ciascuna sormontata da un frontone alternato triangolare e curvo e affiancata da due mezzi frontoni triangolari; mattoni sagomati per i frontoni e per le cornici; pavimenti per lo più a spina di pesce, spesso con un secondo strato di mosaico monocromo di selce che serviva da impermeabilizzazione.
- Platner e Ashby, voce «Forum Traiani» (parte sull'emiciclo; già in `src/testi/topografia-fonti.md`, riga 400): mattone ornamentale con rifiniture di travertino; due piani di stanze addossati al Quirinale; le stanze del piano terra, «probabilmente botteghe», si aprono sul pavimento di marmo del foro; sopra, una galleria con lesene toscane; sopra ancora un altro piano arretrato sul pendio; in alto le sale a cui si sale per scale; nel 938 un privilegio nomina «Adrianus quondam de banneo Neapolim» (da cui «mons Balnei Neapolis»).
- it.wikipedia, «Mercati di Traiano» (via lettore): sei livelli dal piano del Foro; il grande emiciclo su tre piani con due aule di testata; il piccolo emiciclo di tre piani; sei volte a crociera sulla Grande Aula su pilastri ampliati con mensole di travertino; stipiti di bottega in travertino; sopra ogni porta una «piccola finestra quadrata»; cornici di finestra con frontoni alternati triangolari e curvi al secondo piano del grande emiciclo; pavimenti a spina di pesce con mosaico di selce; la Torre delle Milizie del XIII secolo; museo aperto nel 2007.
- Perucchio e Brune, «Concrete vaulting in Imperial Rome: a structural analysis of the Great Hall of Trajan's Markets» (6th International Conference on Computation of Shell and Spatial Structures, IASS-IACM 2008, Ithaca; PDF letto per intero con `pdftotext`): sala «36 meters long and 8.8 meters wide», sei volte a crociera su blocchi di travertino collegate agli edifici vicini da archi laterali; costruito fra il 98 e il 117 d.C.; scavato e restaurato nel 1926-1934; cita Giovannoni, Lancaster, MacDonald. Non dà altezze.
- romeartlover.it, «Mercati di Traiano» (fonte di divulgazione, da trattare con cautela): «gran parte dei travertini che incorniciano le botteghe sono il risultato di una ricostruzione degli anni trenta»; le due sale di testata «coperte da una cupola bassa». È la sola fonte aperta sul rifacimento degli stipiti di travertino: va tenuto come probabile, non come certo.
- Rapporto del colore del progetto, `src/prove/fonti-utente/laterizi-colore-20261220/RAPPORTO.md` (letto): le pareti dei Mercati sono rosato-brune e poco sature (C* circa 15 in luce diffusa, #B18F85 e #A68E7A; al sole #D8A88A e #C19C7D); le lesene di MER4 sono molto più sature (C* 39,5, #D99369) e il rapporto le segna come possibile integrazione moderna: quindi il colore delle lesene guardate NON va preso per l'antico.

**Immagini guardate** (file locali del progetto, da Wikimedia Commons, aperte e guardate il 22 dicembre):
- `MER1_Mercati-Traiano_Marek.jpg` («2019-06 Roma (121).jpg», Marek Mróz, CC BY 4.0): parete di mattone a corsi fitti con una finestra rettangolare a piattabanda di mattoni radiali più chiari; la spalletta interna è obliqua (strombata), con l'imbotte a mattoni; fori quadri di ponteggio (buche pontaie) a sinistra; sotto, una fila di mattoni diversi (rifacimento).
- `MER2_Mercati-Traiano_Marek.jpg` («2019-06 Roma (124).jpg»): due finestre ad arco a tutto sesto con l'archivolto a due giri di mattoni radiali, la parete a corsi regolari con chiazze di malta; in basso due arcate più basse (stanze del piano sotto) con archivolto; in primo piano un angolo di muratura in mattoni più scuri e grossi; lastricato di basalto.
- `MER3_Mercati-Traiano_John.jpg` («Forum Romanum (Rome) 01.jpg», John Samuel, CC BY-SA 4.0): due file di finestre rettangolari con piattabande di mattoni chiari, tre per campata; la fila alta ha anche un arco di scarico grande che taglia la parete; il rapporto larghezza/altezza dell'apertura è circa 1:1,8; il pilastro fra le finestre è largo circa 0,4 volte l'apertura (misure dalle proporzioni della foto, senza scala).
- `MER4_Mercati-Traiano_Piergiorgio.jpg` («Mercati Traianei - il piano rialzato», 2005, pubblico dominio): quattro finestre ad arco a tutto sesto fra lesene di mattone; ogni lesena ha un blocco di travertino bianco in cima (imposta) e uno in basso (base); l'archivolto è una fascia di mattoni radiali più chiari e gialli, spessa circa un quarto della larghezza della finestra; sopra, un cornicione di mattone sagomato con denti e, al bordo, una fascia di travertino; in basso un'altra fascia di travertino; più su tracce di frontoncini di mattone (uno curvo a destra). Il colore delle lesene è più acceso del resto: possibile restauro.
- `MER5` (la piattabanda dissestata) NON è stata aperta in questo giro.

**Stato nel 300, 550, 800, oggi**: 300 in uso (uffici del foro: Cervantes ipotizza il procurator del Foro di Traiano e gli Arcarii Caesariani); 550 e 800: nessuna fonte letta sull'uso dopo il 537 (la scelta del modello); la Torre delle Milizie è del XIII secolo, quindi NON c'è nell'852; l'uso come fortezza, monastero e caserma comincia nel medioevo (fonti tedesca e inglese) e il convento di Santa Caterina e la caserma Mameli sono dell'età moderna: nessuno è per l'852. Oggi: restauri del 1926-1934 (Ricci) e del 2005-2007.

**Dove le fonti divergono**: la sala è «32 x 8 m» (museo) o «36 m x 8,8 m» (rilievo di Perucchio e Brune); le fonti di divulgazione scrivono «8 m di altezza», che con 8,8 di larghezza non può essere l'altezza di una sala a crociera: l'8 è la larghezza. Platner parla di «galleria con lesene toscane», il museo di finestre fra lesene con frontoni: sono due descrizioni dello stesso piano; vale la seconda (Cervantes, museo e foto MER4).

| Voce | Modello oggi | Dalla fonte | Certezza |
|---|---|---|---|
| bottega, piano foro | arco `f` con vani (numero non contato) | undici ambienti poco profondi, volta a botte, porta con stipiti di travertino e finestrino quadrato sopra | F (museo, it.wikipedia); stipiti probabilmente rifatti nel 1930 (romeartlover) |
| secondo piano, emiciclo | fascia di mattone con vani | corridoio a botte; finestre ad arco fra lesene di mattone; travertino all'imposta e al piede; frontone alternato (triangolare, curvo) con due mezzi frontoni; cornici marcapiano di travertino | I (MER4) + F (Cervantes) |
| archivolto | non c'è | mattoni radiali più chiari, spessore circa 1/4 della luce | I (MER4), proporzione |
| terzo piano | fascia con coppi | terrazza esterna, stanze verso la Biberatica a finestre rettangolari con piattabande e arco di scarico, soppalchi | F (museo) + I (MER3) |
| colore mattone | `P.mattone` | rosa-bruno poco saturo (C* 15 in diffusa, 23-26 al sole), giunti con velatura rossastra | F (rapporto del progetto, 5 fotografie) |
| Grande Aula | 34 x 26 m, falde | sala di 32-36 x 8-8,8 m con sei crociere su mensole di travertino, sale su tre livelli ai lati | F; altezza non trovata |
| aule di testata | semicupola, altezza 17,2 m | semicupola, forma «come il Pantheon» (romeartlover, sola fonte divulgativa) | S |
| Biberatica | via a quota | basalto davanti all'arco nord; pendenza | F |
| Torre delle Milizie | non c'è | XIII secolo | F: giusto non averla |

**Buchi**: altezza dei tre piani del grande emiciclo, larghezza delle finestre e delle botteghe, numero delle botteghe del corpo centrale (la fonte dice solo «una vasta serie»), spessore dei mattoni (7 cm?) e della malta: NON trovati nelle fonti aperte. Cercato: it/en/de.wikipedia, mercatiditraiano.it (quattro pagine), Cervantes Virtual (due pagine), romeartlover.it, structurae.net (403), risultati su Giovannoni, Ungaro e Meneghini (nessun testo aperto). Da avere con permesso: Lancaster, *Concrete Vaulted Construction in Imperial Rome* (1998); Ungaro (a cura di), *Il Museo dei Fori Imperiali nei Mercati di Traiano* (2007); la scheda dei Musei Capitolini «Foro e Mercati di Traiano» (già citata nel rapporto dei laterizi).

---

## 3. Tabularium (`tabularium`)

**Il modello oggi** (riga 4313): un basamento di tufo di 74 x 11 x 24 m e sopra, nella stessa scatola, un `arcato` di undici arcate di 19 m; nessun dettaglio di ordine. Voti: due file di arcate su un muro di conci lisci; nell'800 bruno scuro.

**Fonti lette**
- Platner e Ashby, voce «Tabularium» (già in `topografia-fonti.md`, riga 393, via LacusCurtius): «eleven arches, 7.50 metres in height», tutti tranne uno murati; il secondo piano aggiunto o rifatto verso la fine del I secolo; la torre a nord è di Bonifacio VIII (circa 1300). Una ricerca web dà per le arcate di Platner anche una larghezza fra 3,54 e 3,60 m: la cifra viene dal riassunto della ricerca e NON è stata verificata sulla pagina (LacusCurtius oggi dà un errore di certificato): da riscontrare.
- Musei Capitolini, scheda «Il Tabularium» (PDF di due pagine, `https://www.museicapitolini.org/sites/default/files/storage/original/application/6286dd05266849ef85e0d20f542c6e26.pdf`, letto per intero con `pdftotext`): «opera quadrata e cementizia»; sostruzioni su due ordini: l'inferiore è «un possente basamento, internamente percorribile» con «un arco all'estrema sinistra e sei finestre rettangolari, disposte orizzontalmente»; sull'ordine superiore «un'enorme galleria voltata»: in facciata «tre arcate inquadrate da semi colonne di ordine dorico in peperino, con capitelli e architrave in travertino»; le aperture «dovevano essere in numero maggiore»; pianta irregolare con una rientranza quadrangolare, perché era ancora in uso il tempio di Veiove (196 a.C.); scala ripida interna fra il piano del Foro e il tempio; due torri agli angoli della facciata, resto delle trasformazioni medievali (1143-1144, primo palazzo del Comune); Michelangelo dal 1537.
- Digitales Forum Romanum (Holter, «Das Tabularium», stampa del 29 settembre 2014, PDF letto per intero con `pdftotext`): costruito fra il 78 e il 65 a.C. da Q. Lutazio Catulo (due iscrizioni); sottostruttura di tufo di peperino; la scala dal Foro fu bloccata dal tempio di Vespasiano in età flavia; sopra il «Fenstergang» (galleria di finestre) la galleria ad arcate con «architettura ad archi dorica»; piani superiori perduti; «resti di un ordine corinzio monumentale di travertino» trovati ai piedi; il modello tedesco ricostruisce un secondo piano uguale con ordine ionico, e dichiara che è una scelta; nessun intervento antico documentato; bibliografia (Coarelli 2010, Delbrueck 1907, Mazzei 2009, Mura Sommella 1999, Tucci 2005).
- it.wikipedia, «Tabularium» (via lettore): basamento lungo «m 73,60»; tufo dell'Aniene e blocchi di peperino; semicolonne doriche di peperino con capitelli e architrave di travertino; fregio dorico di metope e triglifi «solo in tracce»; volte a botte di calcestruzzo nelle campate; scala di 67 gradini dal Foro, ostruita sotto Domiziano; iscrizioni CIL VI 1313 e 1314 (dopo l'incendio dell'83 a.C.).
- en.wikipedia, «Tabularium»: galleria lunga 67 m su sostruzione alta 15 m sul Foro; terzo piano con colonnato corinzio «non più esistente»; «peperino and travertine blocks» in facciata.

**Immagini guardate**: nessuna in questo giro (Wikimedia Commons, Anderson 1927 e Digital Roman Forum non aperti).

**Divergenze**: arcate undici (Platner, 1929) contro tre in piedi (Musei, oggi) con «in numero maggiore» in antico: undici è plausibile, ma l'undici di Platner è «arcate in pianta murate», non necessariamente tutte a semicolonne; altezza del basamento: 11 m nel modello, 15 m per en.wikipedia («raised 15 m above the forum»); il secondo piano: «aggiunto o rifatto verso la fine del I secolo» (Platner) contro «nessun intervento antico documentabile» (Holter): l'aspetto da ricostruire resta quello del I secolo.

| Voce | Modello oggi | Dalla fonte | Certezza |
|---|---|---|---|
| lunghezza | 74 m | 73,60 m | F |
| zoccolo | scatola di tufo 11 m | blocchi a opera quadrata con galleria di finestre: un arco a sinistra e sei finestre rettangolari in fila | F (Musei) |
| altezza zoccolo | 11 m | circa 15 m dal Foro (en.wikipedia, non verificata) | divergente |
| galleria | arcato di 11 arcate lisce | arcate alte 7,5 m (Platner) con semicolonne doriche di peperino, capitelli e architrave di travertino, fregio dorico a tracce | F |
| piano superiore | non c'è | perduto; fra le ipotesi: secondo ordine uguale (ionico) o ordine corinzio di travertino | S (dire «ipotesi» in scheda) |
| torri | non ci sono | medievali: giusto non averle nell'852 | F |
| scala dal Foro | non c'è | 67 gradini, bloccata dal tempio di Vespasiano | F |

**Buchi**: altezza dello zoccolo e della galleria, larghezza delle finestre dello zoccolo, passo delle semicolonne, colore e finitura (peperino grigio-bruno? travertino chiaro?) non letti. Cercato: it/en.wikipedia, Musei Capitolini (scheda PDF), Digitales Forum Romanum, risultati su Heidelberg (Platner 1929 pagina 579: bloccata da protezione contro i bot), LacusCurtius (certificato scaduto): nessun aggiramento tentato. Da avere con permesso: Delbrueck 1907, pp. 23-46; Coarelli 2010 (PBSR 78); Mura Sommella (LTUR V).

---

## 4. Basilica di Massenzio (`massenzio`)

**Il modello oggi** (`basilicaMassenzio`, riga 2396): piattaforma di travertino, muri di mattone (`P.mattone`), tre finestre grandi ad arco per campata e tre basse, otto colonne di marmo, volte a cassettoni, tetti di bronzo. Rassegna: «scatola di mattone col tetto giallo liscio e un portico rosso»; nell'800 intera col tetto.

**Fonti lette**
- Minoprio, *PBSR* XII (1932), archive.org (già in `fonti-recuperate.md`, riserve 312, 314, 315): la facciata sud aveva «quindici finestre ad arco in gruppi di tre» (salvo la campata di mezzo), come sul lato nord; navata con lunette alte; campate laterali illuminate da lunette e da alte finestre ad arco nel muro esterno; sull'abside ovest «nessuna finestra»; il mattone era «ovunque rivestito di stucco modellato a finti blocchi» (come la Curia di Diocleziano); nartece est a un piano con tre finestre ad arco sopra e una lunetta; terrazza e poi portico a quattro colonne corinzie (anche di porfido) sul lato sud, con la scalinata di Costantino.
- Platner e Ashby, «Basilica Constantini» (già letta il 29 novembre, `topografia-fonti.md` riga 1507): piattaforma 100 x 65 m; navata 80 x 25 x 35 m, navate laterali 16 m e alte 24,50 m; tre campate con volte a crociera e cassettoni esagonali e ottagonali; otto colonne monolitiche; abside ovest di 20 m; portico di porfido e abside nord di Costantino; nel VII secolo Onorio ne prese «le tegole di bronzo» per San Pietro; il terremoto del 847 distrugge navata sud e tetto.
- it.wikipedia, «Basilica di Massenzio» (via lettore, 22 dicembre): 100 x 65 m; navata 80 x 25 m alta circa 35 m; tre grandi vani per lato coperti da volta a botte a lacunari ottagonali; colonne di marmo proconnesio alte 14,5 m; colosso di 12 m; seconda abside nord con semicupola e due ordini di nicchie; resta la scala a chiocciola di nord-ovest. NON parla di finestre, intonaco o tetto.
- en.wikipedia, «Basilica of Maxentius» (via lettore): navata 80 x 25 x 35 m con tre crociere impostate a 39 m dal pavimento (cifra che diverge dalle altre: «35 m» è l'altezza della volta nelle altre fonti); navate di 23 x 17 m (diverge da Platner, 16 m); colonne alte 14,5 m, poi 20 m «a un altro punto»: due cifre incompatibili nella stessa pagina, da non usare; «era bianca prima della distruzione»; solo la navata nord con tre volte a botte resta in piedi; il 1349 un terremoto fa crollare la volta della navata; Paolo V sposta la colonna nel 1613 o 1614.
- colosseo.it («Mirabilia») e Turismo Roma: tre navate, tre grandi crociere su otto colonne corinzie monolitiche di proconnesio; navate laterali a tre vani con volte a botte a cassettoni e arcate; nella navata nord la sala centrale ha l'abside con nicchie incorniciate da colonnine su mensole; ingresso sud con portico di quattro grandi colonne (di porfido), scalinata; il complesso sovrasta gli *Horrea Piperataria*.

**Immagini guardate**: nessuna fotografia nuova. Le catture del modello (`src/prove/gpietra2/prima/pc-massenzio-852.jpg`) non riguardano la fonte.

**Che cosa stona e che cosa cambia da vicino**
1. IL COLORE E LA PELLE: Minoprio dice stucco a finti blocchi su tutto il mattone; il modello usa mattone rosso a vista. Visto da vicino, in piedi sul Sacra via, la facciata sud non era un muro di mattoni rossi. Il rivestimento dello stucco (colore e conci) è ipotesi: la fonte non dà il colore (en.wikipedia dice «bianca», fonte debole). Proposta: intonaco chiaro con giunti incisi a corsi, e il mattone nudo solo dove lo stucco è caduto nel 550 e 800 (vedi `RUDERE_TINTA`, `TINTA`); dirlo in scheda.
2. FINESTRE: quindici sulla fronte sud a tre a tre; il modello ha «tre finestre grandi per campata» sul fianco sud: il numero è giusto sulla fonte; le proporzioni delle finestre non sono nelle pagine lette.
3. TETTO: tegole di bronzo, tolte da Onorio (625-638): dal 640 il tetto non è più bronzo. Il modello ha `spoglia` che dopo il 630 mostra «il dorso delle volte»: è già giusto; resta da dire se il bronzo era dorato (la fonte letta non lo dice).
4. NAVATE LATERALI: la fonte legge tre botti a cassettoni per lato.

| Voce | Modello oggi | Dalla fonte | Certezza |
|---|---|---|---|
| rivestimento esterno | mattone a vista (`P.mattone`) | mattone rivestito di stucco a finti blocchi | F (Minoprio), colore S |
| finestre sul lato sud | tre grandi per campata, tre campate, più tre basse | quindici ad arco in gruppi di tre, salvo la campata di mezzo (Minoprio: non è chiaro se le quindici comprendano le basse) | F, conteggio da ricontrollare sulla figura |
| abside ovest | senza finestre | senza finestre | F |
| nartece est | un piano con porte | un piano, due ingressi, tre finestre ad arco e lunetta sopra | F |
| portico sud | quattro colonne | quattro corinzie (porfido, accettate da Minoprio) con scalinata | F |
| tetto | bronzo fino al 630 | tegole di bronzo, tolte da Onorio | F |
| dopo l'847 | rovine al nord | navata sud e tetto crollati (Platner) | F |

**Dove le fonti divergono**: costruita da Massenzio (306-312; Platner, it/en.wikipedia) o da Diocleziano (Di Siena e altri 2023, citato in `ricerca-8.md`); altezza delle colonne 14,5 m (Platner, it.wikipedia) contro 20 m (una frase di en.wikipedia); navate laterali 16 m (Platner) contro 23 x 17 (en.wikipedia); volta della navata a 35 m (Platner, it.wikipedia) o a 39 m (en.wikipedia).

**Buchi**: colore dello stucco; larghezza e altezza delle finestre; che cosa c'era sulla sommità dei muri (merlo o cornicione). Cercato: Minoprio (già letto), Platner, it/en.wikipedia, colosseo.it, Turismo Roma, risultati su aedificare 2017 (non apribile). Da avere: LTUR I («Basilica Nova»), Ghini e Coarelli; le tavole di Minoprio (figure 6-10) in archive.org.

---

## 5. Santi Cosma e Damiano, con la rotonda (`cosma`)

**Il modello oggi** (riga 5676): aula di mattone 19 m di larghezza con cinque finestre di facciata e dieci sui fianchi, rotonda (cilindro di raggio 9 m, alto 14 m) con cupola `P.bronzo` a «torta» e senza porta né colonne; muri curvi di raccordo; abside dentro l'aula. Voto 4: «cilindro liscio con cupola gialla».

**Fonti lette**
- Krautheimer, *Corpus Basilicarum Christianarum Romae* I, voce «S. Cosma e Damiano» (archive.org, `CBCR-I_djvu.txt`, testo letto in parte e tradotto qui): i due muri laterali dell'aula sono enormi, di tufo e travertino, senza finestre (recinto del tempio dei Penati per Whitehead); sull'arco severiano, sorretto da due pilastri di mattone, una facciata di mattone con cinque grandi finestre «ognuna m. 2.43 … ed alte m. 3.70», distanti circa 1,14 m; i muri laterali rialzati di 2,65 m in mattone con cinque finestre per lato; l'abside di mattone con muri «spessi m. 0.89» e due aperture strette e alte (2,65 x 10,25 m) per lato, più due finestre di 1,18 m fra queste; incrostazioni di marmo e pavimento di marmo all'interno; un muro trasversale su arcata a quattro colonne (da Ligorio); la Rotonda è «della prima metà del IV secolo», costruita davanti all'aula e «ora serve da vestibolo»; i suoi «mattoni spessi cm. 3.5 a 3.6, gli strati di malta da 2.5 a 3.2» (otto mattoni e mezzo per 50 cm). Date: Severo e Caracalla restaurano (198-211), bolli di Caracalla sul tetto (212-217) e di Teodorico (495-526); Felice IV dedica (526-530) e il mosaico dell'abside è ancora al posto; Ambone di Sergio I (687-701); Adriano I restaura e fa diaconia (795-816); Leone III ripara il tetto; Urbano VIII (1626-32) rialza e rifà. Di questo testo il progetto aveva già citato le finestre (commento del codice).
- en.wikipedia, «Santi Cosma e Damiano, Rome» e it.wikipedia, «Basilica dei Santi Cosma e Damiano» (via lettore): la rotonda «early 4th century», collegata alla sala della biblioteca del Foro della Pace; nel 527 Teodorico e Amalasunta donano a Felice IV (in it.wikipedia «527-530», mosaico «intorno al 530»); nel 1632 Urbano VIII, Orazio Torriani e Luigi Arrigucci: pavimento «alzato di sette metri» alla quota del Campo Vaccino; dal 1947 l'ingresso dalla rotonda è chiuso e si entra da via dei Fori Imperiali.
- Turismo Roma, «Tempio di Romolo» (https://www.turismoroma.it/en/places/temple-romulus): edificio circolare, tutto di mattone con tetto a cupola; facciata concava con quattro nicchie un tempo con statue; ai lati dell'ingresso due colonne di porfido con capitelli di marmo bianco e sopra una cornice di marmo bianco decorata; la porta di bronzo, «una delle poche porte romane di bronzo superstiti», ha ancora «una serratura perfettamente funzionante»; l'altra è quella della Curia al Laterano.
- Madain Project, «Temple of Romulus» (fonte debole, divulgativa): circa 15 m di diametro; muri di mattone spessi, un tempo rivestiti di marmo; due colonne corinzie «scanalate» (diverge da Turismo Roma sul porfido) e una porta di bronzo; ricondotto a Massenzio e al figlio Valerio Romolo (morto nel 309), «identificazione tentativa»; nicchie dentro. Una ricerca web riporta anche il diametro di circa 15 m (50 piedi romani = 14,8 m in un'altra pagina) e la porta di bronzo del IV secolo (altra pagina datata 320): NON verificato sulle pagine.
- Platner e Ashby, voce su Romolo nella lettera R (già in `fonti-recuperate.md`, riserva 39): l'edificio circolare è identificato fino a pochi anni fa con la rotonda sulla via Sacra; le altre ipotesi sotto Pax, Penates, Urbis Fanum.
- Disegno dell'utente `src/prove/cosma-utente/1-pianta-due-fasi-schola-pergula.jpg` (già visto nel 7 dicembre): per l'interno; per il fuori conferma abside nel mezzo e stanza dietro.

**Immagini guardate**: nessuna in questo giro.

**Divergenze**: costruzione della rotonda: Massenzio e suo figlio Valerio Romolo (309; Platner, Madain) contro «prima metà del IV secolo», dopo Costantino (Whitehead 1927 in Krautheimer): le due sono vicine, ma il nome «tempio di Romolo» è ipotesi; il numero delle nicchie sulla facciata concava (quattro per Turismo Roma) non è confermato da una seconda fonte; le colonne: porfido (Turismo Roma) o «scanalate corinzie» (Madain): da riguardare su una fotografia prima di costruire; Ligorio disegnò l'aula con le finestre lungo il fianco.

| Voce | Modello oggi | Dalla fonte | Certezza |
|---|---|---|---|
| diametro rotonda | 18 m (raggio 9 m del codice) | circa 15 m (due fonti deboli: Madain e un riassunto di ricerca), 14,8 m se sono 50 piedi (conto mio) | divergente: probabile che il modello sia troppo largo; da misurare sulla pianta di Whitehead (Krautheimer fig. 86, con scala) |
| facciata della rotonda | cilindro liscio | concava con quattro nicchie | F (una fonte) |
| ingresso | senza porta né colonne | due colonne di porfido, capitelli e cornice di marmo bianco, porta di bronzo antica | F (una fonte) |
| cupola | giallo bronzo a torta | cupola di mattone; copertura non nota | S: togliere il giallo |
| muratura | mattone liscio | mattone di 3,5-3,6 cm, malta 2,5-3,2 cm (circa otto corsi per 50 cm) | F (Krautheimer, misura vera) |
| aula: facciata | cinque finestre 2,43 x 3,70 m | già giusta (Krautheimer) | F |
| aula: fianchi | cinque per lato | già giusti | F |
| abside e fondo | già dentro l'aula | già giusti | F |
| livello del suolo | piano del Foro | la chiesa di oggi sta 7 m più in alto del suo pavimento antico (rialzata nel 1632): la quota dell'aula e della rotonda rispetto al Foro nell'852 NON è stata trovata | F per il 1632, buco per l'852 |

**Buchi**: altezza della rotonda, copertura della cupola, quota di soglia, colore del marmo e del porfido. Cercato: Krautheimer (parte letta), it/en.wikipedia, Turismo Roma, Madain, LacusCurtius (certificato scaduto), Chicago Encyclopaedia Romana (certificato scaduto). Da avere: le tavole del Corpus (fig. 85-90), Whitehead 1927 (PBSR), Tucci (2001, citato da Madain).

---

## 6. Palatino, solo le facciate dal Circo e dal Foro

Il fascicolo `src/testi/dossier/palatino.md` ha già le piante riportate. Qui solo ciò che cambia da vicino. Il modello (`palatino`, riga 4679) tiene un solido di 270 x 180 m alto 15 m con due file di archi stretti e alti e di finestre ad arco; Domus Flavia, Augustana, Tiberiana e Apollo sono pezzi a sé.

**Dal Circo** (lato sud-ovest)
- Esedra dell'Augustana: «flat arched exedra» (Hülsen 1928); cinque finestre per lato della porta, da un rilievo di Benedetto Mori (1775) per Lanciani 1897 (palatino.md, sezione 8).
- Arcate severiane: «pilastri con semicolonne rivestiti di portasanta» (Lanciani) di Settimio Severo (Hülsen, Platner); due ordini; sopra una terrazza al livello del primo piano del palazzo; le «Aedes Severianae» «must have reached the height of fifty metres above the pavement of the streets» (Lanciani 1897, p. 180-183); OSM: arcate 79,5 x 40,2 m, terme 77,3 x 96,4 m (sezione 12).
- Teodorico e Atalarico riparano lo stadio (bolli): nell'852 l'esedra e le arcate sono in piedi.

**Dal Foro** (lato nord)
- Tiberiana: «sostruzioni dell'angolo nord-ovest sovrastano l'area del Foro per più di 30 metri»; l'ampliamento di Adriano «scavalcando il Clivus Victoriae con archi alti fino a 17 metri»; i due edifici sulla Nova Via fungono da basamento e contrafforte alla facciata, «alta complessivamente 28 metri» (Serlorenzi e altri 2016, CC BY 4.0). Edificio adrianeo di due piani sulla Nova Via con «campate di circa 5,8 m, archi del piano terra larghi circa 4,5 m» (misurati a occhio sulla barra della fig. 3; piano terra con porte arcuate e piattabande, primo piano con aperture sotto archi di scarico), lato sud della via: rampe e vani rialzati di un piano in età severiana con contrafforti a scarpa e ballatoi (palatino.md, righe 59-66).
- Facciata flavia sull'area: «a high gallery ran along the entire front» con scalette ai lati (Hülsen 1928); sulla Nova Via la Domus Gaiana «towering to the height of 150 feet» (Lanciani 1897, p. 145-146).

**Immagini guardate**: nessuna in questo giro; le piante e le fotografie sono quelle del fascicolo `palatino.md` (sezione «Immagini guardate»).

**Che cosa cambia da vicino rispetto ai tre giri già fatti** (le piante hanno mosso poco perché le facciate restano schema):
1. Dal Foro la facciata va a due ordini di grandi archi alti e stretti (proporzione circa 1:3, mattone a vista) sopra una fila di arcate e botteghe: oggi sul solido di 270 x 180 m stanno due file regolari di archi stretti (18) e finestre ad arco (26) tutti uguali (rassegna: «archi lisci», misure schema).
2. Le arcate severiane devono essere pilastri con semicolonne rivestiti di marmo colorato (Lanciani) su due ordini: oggi sono archi lisci di mattone.
3. Le facciate sono quasi nere nell'800 per l'esposizione a nord e il sole basso (rassegna): è una questione di luce, non di fonti.
Certezza: l'alzato sopra i podi è scelta (la cima delle sostruzioni è giardino dal Cinquecento).

**Buchi**: nessuna sezione quotata dell'alzato; il numero degli archi della facciata flavia; il rivestimento del lato sud. Cercato: palatino.md (già), Serlorenzi 2016, Hülsen 1928, Lanciani 1897, Platner (già letti). Da avere: Monaco 2011 sulla facciata di 28 m.

---

## 7. Archi e capitelli (ionico, corinzio, composito, tuscanico)

**Il modello oggi**: `C.prototype.colonne` in `js/costruttore.js` disegna, per le file corte di colonne da 1,3 m di diametro in su, base a due tori e capitello che si allarga sotto un abaco; per le file piccole un profilo solo a sei o dieci lati; per tutte, un solo tipo di capitello (un tronco che si allarga), con le proporzioni di Vitruvio per base (mezzo diametro) e capitello corinzio (un diametro). Non ci sono volute, foglie, echino, né archivolto: l'arco è un foro (`vano`, `aperture`).

**Fonti lette**
- Vitruvio, *De architectura* (testo latino, Perseus, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0072, via lettore, in parte):
  - III.5 (base attica e ionica): plinto e base insieme alti metà del diametro; la spira è larga 1 e 1/2 diametri (attica) o 1 e 3/8 (ionica); l'aggetto è 1/8 della spira più 1/16 del diametro; nella base ionica il toro superiore prende tre parti su sette.
  - IV.1 (capitello corinzio): «il capitello corinzio è alto quanto lo spessore intero del fusto»; il capitello ionico è un terzo dello spessore; le simmetrie del fusto corinzio sono quelle ionico.
  - IV.7 (tempio tuscanico): colonna alta sette volte il diametro inferiore, assottigliata in cima di un quarto del diametro; base alta mezzo diametro; capitello alto mezzo diametro con abaco largo come il diametro, diviso in tre (abaco, echino, collarino); l'altezza della colonna è un terzo della larghezza del tempio.
  - Non letti: III.5 sul capitello ionico (volute) e IV.1 sul numero delle foglie.
- en.wikipedia, «Composite order» (via lettore): colonna di dieci diametri; capitello con volute ioniche e foglie di acanto, quattro volute sottili a 45°; il primo esempio di rilievo che resta è l'arco di Tito (82 d.C.); anche arco di Settimio Severo, terme di Diocleziano; il testo non dà l'altezza del capitello né il numero delle foglie. Fonte secondaria, non Vitruvio.
- en.wikipedia, «Corinthian order» (via lettore, letta solo parte): capitelli romani «di solito con due file di acanto»; abaco con lati concavi e rosetta al centro; rapporto 6:5 fra altezza totale della colonna e fusto.
- en.wikipedia, «Tuscan order» (via lettore): 1:7 in Vitruvio; fusto liscio; trabeazione senza triglifi; la pratica romana l'ha «per lo più ignorata»: Vignola non trovò ornato toscano nelle rovine di Roma; per gli archi a più ordini, Palladio cita le arene di Verona e Pola, che non hanno colonne.
- P. Ciancio Rossetto, «Stadio di Domiziano», *Atlante tematico di topografia antica* 25 (2015), già in `teatri.md` (riga 955): facciata a «doppio piano di arcate su pilastri con semicolonne di ordine ionico e corinzio, sormontate da un piccolo attico»; arcate larghe 3,30 m; ambulacro esterno largo 3,80 m e alto 7,72 m; travertino in facciata; ingresso dell'emiciclo con colonne di portasanta e capitelli corinzi di marmo lunense. Questa è la misura di un arco romano di cui abbiamo la cifra.
- Per le arcate: Tabularium (Platner e Ashby): arcate di 7,50 m di altezza e (da ricontrollare) 3,54-3,60 di larghezza; Serlorenzi 2016: arco di una facciata fino a 17 m; fotografie dei Mercati: archi a tutto sesto con archivolto di mattoni radiali più chiari e blocco d'imposta di travertino.

**Immagini guardate**: MER2 e MER4 (vedi sopra) per l'arco di mattone; nessuna per i capitelli di marmo.

| Voce | Modello oggi | Dalla fonte | Certezza |
|---|---|---|---|
| capitello tuscanico | non distinto | alto 1/2 D; abaco largo D; tre fasce (abaco, echino, collarino); colonna 7 D | F (Vitruvio IV.7) |
| capitello ionico | non distinto | alto 1/3 D; volute | F (Vitruvio IV.1); forma delle volute S |
| capitello corinzio | tronco che si allarga, alto 1 D | alto 1 D; due file di acanto; abaco con lati concavi | F (alto), D (due file) |
| capitello composito | non distinto | come il corinzio con volute angolari a 45°; colonna 10 D | F (en.wikipedia, secondaria) |
| base | due tori sul plinto, alta 1/2 D | alta 1/2 D con plinto | F |
| arco | foro rettangolare con architrave | arco a tutto sesto con archivolto più chiaro e imposta di travertino (Mercati); semicolonne agli stipiti (Tabularium, stadio) | I + F |
| arcata monumentale | passo e luce a schema | luce 3,30 m, ambulacro 7,72 m (stadio di Domiziano); 7,5 m (Tabularium) | F, un monumento per cifra |

**Buchi**: la proporzione di un arco romano «medio» fra luce e altezza non è una regola, è per edificio; il numero delle foglie e la sporgenza delle volute; proporzioni degli ordini di Vitruvio per l'architrave e il fregio (non letti). Cercato: Perseus (Vitruvio III.5, IV.1, IV.7), en.wikipedia (quattro ordini), dossier del progetto. Non trovato: un testo aperto con le misure di capitelli romani del III e IV secolo. Da avere con permesso: Vitruvio nella traduzione Morgan (Gutenberg) per III.5 §5-8 e IV.1 §1-12; Ward-Perkins, *Roman Imperial Architecture*; Lancaster 2005, *Innovative Vaulting*.

---

## 8. Che cosa NON è stato fatto in questa ricerca

- Nessuna fotografia nuova guardata per Tabularium, Cosma e Damiano, Trofei, Massenzio e Palatino; due delle cinque fotografie dei Mercati (MER1-4 viste, MER5 no).
- Nessuna vista del modello di oggi: le descrizioni del modello vengono dal codice e dai fogli vecchi della rassegna, che per i Mercati sono precedenti al 21 dicembre.
- Le pagine web sono state lette con un lettore che riassume: i numeri vanno ricontrollati sulla pagina prima di diventare misure.
- Diritti: nessuna fonte sotto diritti è stata riprodotta se non in frasi brevi; le fotografie sono quelle già nel progetto.
- Dossier non toccati: tutti gli altri file del progetto.
