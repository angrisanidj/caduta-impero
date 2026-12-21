# I pavimenti dei Fori (sola ricerca, 20 dicembre 2026)

Domanda dell'utente, con una cattura del 235 dal telefono: «Verifica il pavimento dei Fori se è corretto». Nessun file del modello è stato toccato. Cartella di lavoro: `src/prove/gpavfori/` (fuori dal repository). Unità di scena: 10 m.

Certezza: **A** letto in una fonte specialistica, o misurato su una pianta con la scala; **B** letto in una sola voce, o misurato su una figura piccola, o di seconda mano da una fonte seria; **C** deduzione nostra o riassunto non controllato.

## 1. Verdetto, foro per foro

Nel modello le piazze sono tutte lo stesso piano liscio color sabbia (`P.selce`, 0xb9ad98), senza lastre. Nelle fonti sono due cose diverse: travertino nel Foro Romano e nel Foro di Cesare, marmo bianco in quelli di Augusto, di Nerva e di Traiano.

| Foro | Verdetto | In breve |
|---|---|---|
| Foro Romano, piazza | **SBAGLIATO** | Travertino a lastre grandi e disuguali, posate poco dopo il 203, senza filari lunghi; attorno un gradino rialzato, che manca solo allo sbocco dell'Argileto |
| Comizio | **GIUSTO nei materiali** | Marmo di Luni fino a circa 11 m dalla Curia, poi travertino, pietra nera. Mancano solo i giunti delle lastre |
| Foro di Cesare | **SBAGLIATO** | Piazza a lastroni di travertino a tessitura regolare; portici a lastre di marmo bianco, oggi color sabbia fino al 409 |
| Foro di Augusto | **SBAGLIATO** | Piazza a lastre di marmo bianco; portici ed esedre a marmi colorati |
| Foro di Nerva | **SBAGLIATO** nel materiale; la fase del 235 è discussa | Marmo bianco a lastre. Per una fonte quelle trovate sono della fine del I secolo, per un'altra del V |
| Foro di Traiano | **SBAGLIATO** | Marmo bianco a lastre di 1,20 x 2,35 m; portici di pavonazzetto e giallo antico; cortile della Colonna di marmo bianco |
| Tempio della Pace | **GIUSTO nell'insieme, incompleto** | Giardino con vasche o aiuole lunghe, già nel modello. Manca una fascia di lastre di marmo presso il lato verso il Foro di Nerva |
| Terra nuda fra i fori | **SBAGLIATA** | I fori si toccano: fra l'uno e l'altro ci sono muri, portici, botteghe, vie di basoli, non terra |
| Vie tagliate sull'orlo del Foro Romano | **SBAGLIATE**, e si sa perché | Manca il gradino: il basolato arriva al gradino; all'Argileto, e solo lì, entra in piano |

## 2. Tabella per chi costruisce

Le tinte sono medie di zone chiare delle fotografie indicate, prese da me: dipendono da sole, esposizione e patina di oggi. Valgono come direzione, non come numero da copiare.

| Luogo | Materiale | Lastre e verso | Tinta (fotografia guardata) | Anni | Fonte | Cert. | Che cosa cambia |
|---|---|---|---|---|---|---|---|
| **Foro Romano, piazza** | travertino | da 0,32 x 0,46 a 1,22 x 2,70 m, orlo irregolare; tipiche 1,1-1,5 x 1,25-1,95 m. A pezze: file corte (4-6 lastre) che cambiano verso; nessun filare lungo. Un corso di blocchi lunghi lungo l'orlo | grigio chiaro appena caldo, circa #bcbbb6; giunti scuri (Commons, `RomaForoRomanoLacusCurtius.jpg`) | dal 203 circa a tutto l'852 | LTUR II p. 344 e figg. 160, 168, 169; Hülsen 1910 fig. 11 | A | **Riusare il travertino a lastre dello shader** (`TRAV_GLSL`), con L circa 0,175 e H circa 0,125, rompendo i filari: il verso deve cambiare a chiazze |
| **Gradino attorno alla piazza** | pietra; travertino per analogia | un gradino rialzato su tutto il giro, con fori per l'acqua verso le vie; NON allo sbocco dell'Argileto | come la piazza | dal 203 circa | LTUR II p. 344 | A che c'è; altezza non letta | Geometria nuova, sottile: altezza da dichiarare come scelta |
| **Comizio** | marmo di Luni, poi travertino | imperiali 1,00 x 1,75 m | — | 235-852 | Platner e Ashby, già nei registri | A | Solo i giunti; il resto va bene |
| **Foro di Cesare, piazza** | travertino | spessori e misure variabili, ben connesse, «tessitura regolare». **Misura non trovata** | grigio-bruno consumato, circa #a29275 in un tratto in ombra (Commons, `Forum of Caesar Rome.jpg`) | fino agli inizi del IX secolo | LTUR II p. 302; scheda dei Mercati di Traiano | A materiale; misura C | **Riusare lo stesso travertino**, più regolare: filari paralleli ai portici. Misura come nel Foro Romano, da dire scelta nostra |
| **Foro di Cesare, portici** | lastre di marmo bianco | misura non trovata | marmo bianco ingrigito | prima delle riprese tarde | LTUR II p. 302; Maisto e Pinna Caboni 2010 | A | Marmo chiaro anche prima del 410 (oggi `P.selce` in `latoCuriaCesare` e nei piani dei lati) |
| **Foro di Augusto, piazza** | lastre di marmo bianco | circa **1,13 x 1,86 m**, in griglia (giunti allineati), lato lungo parallelo all'asse del tempio; due file per intercolumnio; una fascia lungo il gradino | nessuna fotografia delle lastre in posto: tinta come Nerva | 235 fino alla spoliazione (§5) | LTUR II pp. 289-295 e fig. 120 | A materiale; B misura (disegno ricostruttivo) | **Serve il marmo chiaro a lastre**, L 0,186, H 0,113, non sfalsato |
| **Foro di Augusto, portici** | bardiglio a fasce, cornici di giallo antico, riquadri di africano e pavonazzetto | fasce e riquadri al passo delle colonne | fasce circa #bdbab5, cornici circa #d7cfc4, riquadri viola-bruni (Commons, `Colorful marble pavement of Forum of Augustus.JPG`) | come sopra | LTUR II fig. 120; Simulacra Romae | B | Riquadri di colore: si vedono poco sotto i tetti, si può fare a schema |
| **Foro di Augusto, esedre** | giallo antico e africano alternati | circa 0,74 x 1,25 m | — | come sopra | misura: fig. 120; marmi: solo Wikipedia in italiano | B misura, C marmi | Come i portici |
| **Foro di Nerva** | lastre di marmo bianco-grigio | grandi, molto rotte. **Misura non trovata** | da #cdbdac (al sole, sporco) a quasi bianco (Commons, `Forum Nerva … 1.jpg`, `RomaForoNervaCasaCarolingia.jpg`) | 235-800, poi sepolte | LTUR II pp. 307-311; Santangeli Valenzani 1999 | A materiale; B fase | Marmo chiaro; misura presa da Augusto o da Traiano, da dire scelta |
| **Foro di Traiano, piazza** | lastre rettangolari di marmo bianco | **1,20 x 2,35 m** (4 x 8 piedi); in griglia, lato lungo circa parallelo al lato lungo della piazza | nessuna lastra in posto: restano le impronte. Tinta come Nerva | 235 fin dopo la metà del IX secolo | LTUR II p. 351; impronte in Meneghini 2017 fig. 7 | A misura; B verso | Marmo chiaro, L 0,235, H 0,12; lato lungo lungo la x locale di `piazzaTraiano` |
| **Foro di Traiano, portici** | quadrati grandi di pavonazzetto con fasce di giallo antico; tre gradini di giallo antico | misura non annotata | — | come sopra | LTUR II p. 351 | A | Riquadri a schema e i tre gradini gialli |
| **Foro di Traiano, esedra orientale** | pavonazzetto e giallo antico | riquadri, rettangoli e un tondo fra fasce gialle | bianco a vene grigio-viola, circa #e1ddd7; giallo-arancio, circa #c7b298 (Commons, `MarmiForoTraianoRoma.jpg`, molte riprese moderne) | come sopra | fotografia | A marmi | NON usare questa fotografia per la piazza |
| **Cortile della Colonna** | lastre di marmo bianco; portico un gradino più alto | misura non trovata | — | 235 in poi | LTUR II pp. 351-353 | A | Marmo chiaro |
| **Pace, giardino** | terra e piante, con vasche o aiuole lunghe di mattoni | tre file per lato sulla pianta marmorea | terra | fino al IV secolo almeno | LTUR IV pp. 67-70; Fogagnolo 2010 | A | Va bene com'è: le sei vasche ci sono. L'acqua in cima è un'ipotesi contestata (§6) |
| **Pace, fascia verso Nerva** | lastre di marmo bianco | una fascia lungo il lato d'ingresso; larghezza non letta | circa #d6c8b7 (Commons, `2016 Temple of Peace (Rome) 02.jpg`) | da non datare | fotografie guardate | B | Una striscia di marmo chiaro al piede dei gradini, larghezza scelta nostra |
| **Pace, portici** | pavimento «con tutta probabilità in marmo»; cocciopesto dal IV secolo | — | — | — | Fogagnolo 2010 | B | Marmo chiaro, poi cocciopesto dal IV secolo |

**In pratica servono due disegni.** Il travertino dello shader basta per il Foro Romano e per Cesare. Per Augusto, Nerva, Traiano, cortile della Colonna, portici di Cesare e fascia della Pace ne serve uno nuovo: marmo chiaro a lastre, in griglia e non a corsi sfalsati, con giunti sottili, vene grigie rade, poche lastre più scure. I piani dei fori oggi sono solidi dei monumenti, non piazze di `PIAZZE`: se conviene portarli lì (come il Foro Olitorio) o dipingere le lastre sul solido lo decide chi costruisce. Non l'ho provato.

**Da controllare prima di costruire: la grandezza della piazza.** Il piano del modello è 125 x 50 m, cioè 6.250 metri quadri; la piazza dentro il gradino ne misura **3.755** (LTUR II p. 344). Il piano del modello copre dunque anche le vie lungo i lati lunghi, che erano basoli, fuori dal gradino. Che la differenza sia tutta nelle vie è una deduzione mia (C).

## 3. Le misure e come sono state prese

- **Hülsen 1910, p. 16, fig. 11** (PDF portato dall'utente). Scala 0-10 m: 34,8 punti per metro, circa 18 lastre misurate, errore 0,10-0,15 m. Mediana circa 1,25 x 1,75 m; le più lunghe 1,2 x 2,55 e 0,85 x 2,0; pezzi di ripresa di 0,6-0,85 m. È un settore vicino all'iscrizione di Surdinus, con riprese tarde: non vale da solo per tutta la piazza. Va d'accordo con i limiti del LTUR.
- **LTUR II fig. 160** (pianta generale, da Giuliani e Verduchi 1987, fig. 69). Solo guardata, non misurata. In alcune zone file corte attraverso la piazza, in altre lastre strette lungo l'asse: è la prova che non c'è un filare unico.
- **LTUR II fig. 120** (Foro di Augusto, Kockel su rilievi di Gismondi e Bauer). Circa 31,7 punti per metro. È un disegno ricostruttivo, non il rilievo di lastre in posto.
- **Meneghini 2017, p. 296, fig. 7** (impronte nel Foro di Traiano). Figura piccola, precisione circa 0,2 m: 1,3-1,5 x 2,4-2,7 m. Compatibile con Packer, che resta la misura da usare.
- **Pendenza del Foro Romano**: 14,20 m sul mare all'angolo nord, circa 12,165 a quello sud; quasi 2 m, «1,36/1,81» (per cento, la riga stampata è rovinata nello strato di testo). L'acqua scorreva in superficie e usciva dai fori del gradino. Nel modello il piano è orizzontale.
- **Cunette**: nel Foro di Cesare canalette e tombini stavano **sotto il primo gradino** dei portici (LTUR II p. 302). Nel Foro Romano nessuna cunetta letta in mezzo alla piazza: lì la cunetta dello shader va spenta.

## 4. Che cosa stava fra i fori

La pianta di Gismondi (LTUR II fig. 116, guardata) mostra i fori imperiali a contatto.

| Dove c'è terra nella cattura | Che cosa c'era | Fonte | Cert. |
|---|---|---|---|
| Fra Cesare e Augusto | i muri e i portici dei due fori, quasi a contatto: una striscia strettissima, non uno spazio | fig. 116 | B. Kockel (p. 289) avverte che il raccordo non è stato scavato |
| Fra Nerva e i vicini | nulla: il muro di Nerva si appoggia al colonnato di Cesare e, a est, a una fondazione della Pace | LTUR II pp. 310-311 | A |
| Dietro il Foro di Cesare | basilica Argentaria, botteghe e clivo Argentario, che è una via | fig. 116 | A per la pianta |
| Fra Traiano e Augusto | un cortile o sala e muri. L'idea di una grande piazza fra i due è superata dagli scavi del 1998-2000 | fig. 116; il secondo punto da un riassunto di ricerca | B / C |
| Fra Curia ed Emilia | l'Argileto: basolato con **marciapiedi di travertino**, trovato nel 1986, di età augustea | LTUR I p. 125 | A |
| Fra Curia e arco di Severo | il Comizio lastricato; l'arco sta su una piattaforma di travertino, raggiungibile in origine dal Comizio solo con gradini | LTUR I, voce dell'arco | A |
| Attorno alla Curia, a ovest e dietro | il Secretarium e il suo cortile, poi il muro del Foro di Cesare | fig. 116; `curia-da-vicino.md` | B |
| Fra Emilia e piazza | dal portico **sette gradini** scendono verso la piazza; nel II-III secolo sui gradini ci sono almeno cinque tempietti; poi la via | LTUR I, voce della basilica | A |
| Triangolo presso il Divo Giulio | **non so**: solo regola generale, «streets paved with polygonal blocks of selce» attorno alla piazza | Platner e Ashby | B |

Quindi la terra nuda in mezzo ai fori non ha sostegno nelle fonti. Dove c'è uno spazio di pochi metri fra due monumenti del modello, quello spazio nasce dai monumenti un po' piccoli o girati: si copre con muro o pavimento, non con un cortile inventato.

## 5. Lo stato tardo, fino all'852

Parte dai fascicoli `case-altomedievali.md` e `vie-medioevo.md`, completati con Meneghini 2017 pp. 291-298.

| Foro | Che cosa succede al pavimento | Anni | Cert. |
|---|---|---|---|
| Foro Romano | si cammina sul lastricato senza interruzione almeno fino al X secolo; l'interro di circa 3 m è dell'XI-XII. Riparazioni con pietre di riuso | fino all'852 resta in vista | A |
| Foro Romano, VI-VII secolo | casupole di legno coi montanti infilati nelle lastre | — | ipotesi di Giuliani e Verduchi |
| Cesare | il lastricato è tolto in gran parte; capanne, orti, poi vigna | inizio del IX secolo | A |
| Cesare, lato verso la Curia | navata unica con pavimento di granito grigio e marmo bianco | IV-V secolo | A (già nel modello dal 410) |
| Augusto | il tempio è demolito; il lastricato è tolto; gli strati sulla preparazione sono del IX-X secolo | demolizione fine V - inizio VI; l'anno in cui si tolgono le lastre **non è datato** | A / C |
| Nerva | si cammina sulle lastre; una strada obliqua di ciottoli le sostituisce in parte. Poi fino a 50 cm di terra, strada nuova, case | fino all'VIII secolo; rialzo nella prima metà del IX | A |
| Traiano | toppe di ciottoli, schegge di marmo e laterizi ancora a metà del IX secolo; subito dopo le lastre sono tolte tutte, poi fango | nell'852 la piazza è ancora lastricata e rappezzata, oppure appena spogliata: l'anno preciso non c'è | A per la sequenza |
| Pace | cocciopesto nei portici nel IV secolo; sepolture dal VI, poi cava | — | A |

Attenzione, nel Foro di Nerva i solchi delle ruote della figura 2 di Meneghini sono sui blocchi di tufo della Cloaca Massima, non sulle lastre.

## 6. Dove le fonti divergono

1. **Data del lastricato del Foro Romano.** Giuliani e Verduchi: in gran parte severiano, poco dopo il 203. Coarelli, Purcell, Sogliano, Platner e Ashby: in gran parte augusteo. Jordan, Lanciani, Boni, Hülsen: tardo. Scelta proposta: Giuliani e Verduchi, che hanno fatto il rilievo. Per il 235 il materiale non cambia.
2. **Foro di Augusto.** Platner e Ashby danno travertino; Kockel e la scheda dei Mercati di Traiano danno marmo bianco. Scelta: marmo.
3. **Foro di Traiano.** Smith dà travertino; Packer marmo bianco, e le impronte hanno la sua misura. Scelta: marmo.
4. **Foro di Nerva.** Morselli e Bauer: le lastre trovate sono del V secolo (monete del 313-317 e del 354). Santangeli Valenzani 1999: «lastre della fine del I secolo». Meneghini: tardoantico, risarcito. Per il 235 il marmo bianco è il più verosimile, ma va detto in scheda.
5. **Vasche della Pace.** Gli scavatori vi vedono canali d'acqua in cima a muretti di mattoni; altri aiuole. Su che cosa ne pensasse Claridge due riassunti si contraddicono («convincente» e «pura fantasia»): non citarla finché non la leggiamo.
6. **Alberi nella piazza di Traiano.** Quattro filari sono un'ipotesi di Packer. Non disegnarli come un fatto.

## 7. Le vie tagliate sull'orlo della piazza

La risposta viene dal gradino (LTUR II p. 344). La piazza severiana era chiusa tutt'attorno da un gradino rialzato: i basoli delle vie attorno arrivavano **contro** il gradino e lì si fermavano. Fa eccezione «solo un breve tratto» all'inizio dell'Argileto, senza gradino, con l'accesso in piano. Quindi:

- sui lati lunghi e corti: via di basoli, gradino, lastre. La fine netta è giusta, se c'è il gradino;
- all'Argileto: basoli e lastre alla stessa quota, senza gradino, a contatto. Non è scritto come fosse il giunto: una linea semplice è la scelta più prudente;
- la larghezza del tratto senza gradino non è scritta: scelta nostra, la carreggiata dell'Argileto;
- nessuna via attraversa il lastricato coi basoli. Per Coarelli (LTUR IV) la via Sacra continua attraverso il Foro fino al Campidoglio; per Platner e Ashby il nome vale solo fino alla Regia.

## 8. Buchi e fonti da far aprire all'utente

**Non trovati:** misura delle lastre della piazza di Cesare; di quella di Nerva; del cortile della Colonna; altezza del gradino del Foro Romano; pavimento preciso davanti ai Castori, alla basilica Giulia e al Divo Giulio; larghezza della fascia di marmo della Pace; fotografia di lastre bianche in posto nelle piazze di Augusto e di Traiano; anno della spoliazione del lastricato di Augusto.

| Fonte | A che serve |
|---|---|
| Giuliani e Verduchi, *L'area centrale del Foro Romano*, 1987 (e *Foro Romano. L'area centrale*, 1980) | altezza del gradino, tratto aperto dell'Argileto, vie ai lati, pianta lastra per lastra: la più utile |
| Lavan 2021, *Public Space in the Late Antique City*, vol. 2, pp. 685-686 | riparazioni tarde del Foro Romano. Brill ha rifiutato (403) |
| Amici 1991, *Il Foro di Cesare* | misura delle lastre della piazza |
| Meneghini e Santangeli Valenzani 2007, *I Fori Imperiali*; Meneghini 2009 | Nerva, Cesare, Augusto, Pace |
| Packer 1997, *The Forum of Trajan in Rome* | portici e cortile della Colonna |
| Tucci 2017, *The Temple of Peace in Rome* | vasche, fascia lastricata, portici |

**Di seconda mano (indice dell'altro assistente, non riletto da noi), certezza B al massimo.** Lavan: lastre grandi, rettangolari o trapezoidali, accostate con precisione e legate da grappe, non in lunghi filari regolari; riparazioni tarde senza grappe; attorno ai rilievi «Anaglypha» lastre da 0,4 x 0,4 a 0,6 x 2,3 m in una zona di circa 8,5 x 8,5 m, fra la metà del III secolo e il 398.

**Dove si è cercato.** LTUR I, II e IV su archive.org (testo, e figure 116, 120, 160, 168, 169); Platner e Ashby e i fascicoli del progetto; Smith, *Viae*; i PDF dell'utente (`src/prove/fonti-utente/fori-lastre-20261220/`: Hülsen figure 10 e 11, Meneghini 2017); schede dei Mercati di Traiano per Cesare e Augusto, Turismo Roma, Simulacra Romae; recensione BMCR 2025.09.06; Commons; tesi di Montalbano 2018 sulle strade di Roma (ricerca per parole: sul Foro solo fasi arcaiche e repubblicane). **Non raggiunti:** Brill; Heidelberg (verifica anti-robot, non aggirata); Stanford Forma Urbis e LacusCurtius dal nostro programma (certificato rifiutato, controllo non spento); Egidi 2013 (file non valido).

**Fotografie guardate e scartate.** `Foro di Traiano, Rome - 20261021 - 01.jpg` mostra la Pace, non Traiano. `Trajan Forum.jpg` e le vedute generali di Cesare (2016, 2018, panoramio): piazza a terra ed erba, quasi nessuna lastra. Hülsen fig. 10 (Lacus Curtius): senza scala.

## Giro dei Fori, misure del 21 dicembre 2026 (scritte prima di costruire)

Strumenti in `src/prove/gfori21/` (`osmloc.js`, `perno.js`, `perno2.js`, `perno3.js`): contorni di OpenStreetMap (`04…geojson` delle fonti dell'utente) riportati nel riferimento di ogni voce. Pianta di Meneghini 2023 fig. 1 guardata ingrandita (`men-centro.png`, `men-traiano.png`, `men-traiano2.png`); la sua scala (100 m = 183 px) l'ho usata solo per rapporti fra misure, mai per posti assoluti: a quella scala un pixel è 0,55 m e lo spessore delle linee vale 1-2 m.

### 1. Verso e posto

Girare di 1,82° (ry da 0,672 a 0,7038, come `forocesare`) attorno a perni diversi sposta ogni voce in modo diverso. Scelta:

- **Augusto, Nerva, Pace**: un perno solo, a metà fra le origini di Augusto e di Nerva (10,974; −14,009), così i muri che si toccano restano a contatto. Nuove origini: Augusto (11,300; −18,872), più 1,5 m lungo il suo asse corto verso Nerva perché il centro di Marte cada sul contorno (finale **(11,397; −18,758)**); Nerva **(10,649; −9,145)**; Pace **(17,260; −2,794)** (posto provvisorio, come prima).
- **Traiano e Mercati**: perno a metà fra l'origine del foro e la colonna (−4,911; −32,339): la colonna resta sul suo resto (è una voce a sé) e il foro si sposta di 1,8 m. Nuove origini: Traiano **(−1,158; −27,917)**, Mercati **(3,226; −31,638)** (è il centro dell'esedra nord-est, come prima).
- **Colonna e statua**: posto invariato (sul resto entro 1 m), ry 0,7038.

| controllo (contorno OSM nel riferimento della voce) | prima (ry 0,672) | dopo (ry 0,7038) | modello |
|---|---|---|---|
| Marte Ultore, centro di traverso | z +0,01 | z +0,18 → +0,03 col passo di 1,5 m | 0 |
| Marte, fronte del podio | x −0,27 | x −0,11 | −0,25 |
| lati di Marte e delle esedre | storti di 1,8-2° | paralleli agli assi | — |
| esedre di Augusto, centro lungo l'asse | x 0,2-0,4 | x 0,3 | **1,6 (13 m troppo verso il tempio)** |
| Minerva, centro di traverso | z −0,16 | z −0,07 | 0 |
| Minerva, nucleo del podio | x 5,58-7,26 | x 5,47-7,14 | podio 4,65-7,15 |
| Ulpia, centro | x −0,09 | x −0,10 | 0 |
| colonnato nord-est di Traiano, fila interna | x 4,75 | x 4,71 | 4,85 |
| colonna, dal suo asse | x −0,06 | x +0,18 (1,8 m) | 0 |

Scarto medio sui resti: prima circa 1,5 m e lati storti di 2°; dopo 1,0 m coi lati paralleli. I resti più lontani dal perno (capi dei fori) erano quelli che sbagliavano di più: a 60 m dal centro 2° fanno 2 m.

### 2. Contatti e terra nuda fra i fori (vista dall'alto nel 300, `prima/a300-*.jpg`)

| striscia | larga | che cosa c'è nella fonte | che cosa si fa |
|---|---|---|---|
| fra il portico nord-est di Cesare e il lato sud-ovest di Augusto | 27 m | Meneghini fig. 1: il muro di Augusto, con aperture, sta contro il portico di Cesare; la piazza di Augusto, dal ciglio della scala di Marte al muro, è lunga 77 m in pianta (141 px), nel modello 50 | **il recinto di Augusto si allunga di 26 m verso sud-ovest fino al muro di Cesare** (muro di Augusto a x −7,86, faccia contro la faccia di Cesare a 4 cm): due misure indipendenti (contatto e lunghezza della piazza) concordano entro 1 m |
| fra il lato nord-ovest di Augusto e il lato sud-est di Traiano | 41-67 m | Meneghini: la «corte porticata» C (colonne su tre lati) con due aule ai lati e muri, e il lato di Traiano spezzato | lato sud-est di Traiano spezzato (sotto) e, nel resto, la corte C col portico su tre lati e due aule coperte: forma e misure delle aule sono schema |
| piazza di Traiano, lato sud-est | — | OSM: il colonnato nord-est arriva a z 6,8 (modello 3,5); la base dell'Equus Traiani sta a (0,25; 3,13); Platner e Ashby: piazza «95 long»; Meneghini: il lato verso Augusto spezzato, 102-113 m dall'Ulpia | **lato sud-est in due tratti**: dall'angolo nord-est (5,75; 6,75) a un vertice (0,5; 6,9), poi obliquo fino all'angolo del muro nord-est di Cesare (−4,2; 3,5); la parte fra lì e l'angolo sud-ovest resta il muro di Cesare. Così il lato non entra nel foro di Cesare (era la ragione per cui il 5 dicembre la piazza era stata accorciata a 80 m). Statua equestre sulla base trovata |
| fra Traiano e i Mercati | 6,5 m | via fra l'esedra e l'emiciclo (Meneghini, Platner e Ashby) | la via, a lastre di travertino |
| attorno alla colonna fra le biblioteche | 24 x 16 m | cortile lastricato di marmo (tabella al §2) | lastre di marmo; davanti al tempio del Divo Traiano lo stesso pavimento fino al tempio: ipotesi, detta in scheda |
| fra Nerva e Augusto | 6,5 cm | muro di Nerva contro il recinto di Augusto | resta |
| fra Nerva e Cesare | 8 cm | muro di Nerva contro il lato di Cesare verso l'Argileto | **il lato di Nerva verso Cesare torna diritto** (il 20 dicembre era stato fatto obliquo perché Nerva era girato di 1,8° in più) |
| fra Nerva e la Pace | invariato | — | resta |
| a nord-est di Nerva, fra Augusto e la Pace | via | l'Argileto (clivo Suburano) dopo l'arco; la porticus Absidata non è disegnata | resta (riserva) |

Dipendenze: gli archi di Nerva si spostano (sud-ovest 3,1 m, ora (5,331; −6,139); nord-est 1,8 m, ora (16,194; −11,884)): con loro gli ultimi punti della via 33 e l'inizio della via 4 in `src/roma/genera.mjs` e le due voci di `RM.strozzature`; il tempio del Divo Traiano si sposta di 3,4 m (il piede della sua scala e la voce `forotraiano` di `FERMI_MONDO`); `su` dei Mercati; il luogo della gente del foro di Traiano.

### 3. La piazza del Foro Romano

Il contorno «Piazza del Foro» di OpenStreetMap, riportato nel riferimento del gruppo `fori`, è un trapezio irregolare di **3.913 mq**: Giuliani e Verduchi (LTUR II p. 334) danno 3.755 mq dentro le *crepidines*; lo scarto è del 4%. La forma concorda con la fig. 160 del LTUR II (da Giuliani e Verduchi 1987, fig. 69; guardata, `src/prove/gpavfori/img/l493.jpg`): lato nord obliquo, rientranza a ovest verso i Rostri, basi delle colonne onorarie lungo il lato sud, rostri orientali al capo est; controllo su un punto solo, la colonna di Foca: nella figura al 18% della lunghezza da ovest e al 60% della larghezza da nord, nel contorno al 25% e al 54% (circa 8 m lungo l'asse). Altri punti per uno scarto vero non ci sono (le basi non hanno contorni in OSM). Il piano del modello (125 x 50 m, 6.250 mq) va ridotto a quel contorno. Fuori dal gradino restano coi basoli la via Sacra a sud e a est e le vie fra i Rostri e la Curia. Il tratto senza gradino all'Argileto: dove la via 33 entra nel lato nord, fra la Curia e la basilica Emilia, circa 8 m (a x −0,2…0,9 del gruppo `fori`). Altezza del gradino: 25 cm, scelta nostra.

### 4. Il muro di Diocleziano

Nel riferimento di `forocesare`: fila delle otto colonne della fronte del pronao a z −4,73, colonne di 1,43 m di diametro, fra x ±1,23; podio largo 31 m (x ±1,55), alto 5 m; cima della trabeazione a 24,2 m. Portici: file verso la piazza a x −2,40 e +2,48. Il muro (scelte nostre, dette in scheda): asse sulla fila delle colonne, **spesso 1,8 m** (le ingloba), **alto 23 m** (la cima sotto la cornice, il frontone sporge sopra, come nella fig. 144), dal portico di sud-ovest a quello di nord-est (x −2,40…+2,48); sul podio una porta in mezzo, larga 4,5 m e alta 9 m, in cima alla scala; fra podio e portici un arco per parte, largo 6 m e alto 14 m (quello verso nord-est «probabile» per Amici: disegnato e detto); niente finestre (le tre della fig. 144 sono tratteggiate, cioè ipotesi). Di mattone (opera laterizia: Morselli nel LTUR II); rivestimento incerto, non disegnato. Dal 300 (scelta nostra; data discussa fra Diocleziano e Massenzio).
