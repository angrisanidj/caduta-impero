# Ingressi dei Fori (sola verifica, 29 dicembre 2026)

Richiesta dell'utente: «alcuni fori sono inaccessibili per come li hai costruiti». Nessun file del progetto è stato cambiato, salvo questo.
Fonti: SOLO ciò che è già nei fascicoli e nei registri del progetto (nessuna pagina in rete, nessuna immagine riguardata adesso).
Modello: letto il codice, non guardato nel browser. Le coordinate (x; z) sono di scena, calcolate da voce, posto e `ry`. Quote del suolo fuori dai varchi: NON controllate.

## Il quadro

| Foro | Nel modello oggi si entra? |
|---|---|
| Traiano e basilica Ulpia | NO, da nessuna parte |
| Pace | NO, da nessuna parte |
| Via fra esedra di Traiano e Mercati | NO, a quanto pare (capi contro il muro e le aule): da vedere nel browser |
| Cesare | quasi solo dal lato verso l'Argileto, dietro la Curia; due passaggi su quattro danno sul muro di Nerva |
| Augusto | sì, ma solo dal lato della Suburra e dall'angolo est; chiuso verso Cesare, Traiano, Nerva |
| Nerva | sì, tre archi aperti (soglia di 1 m senza gradini: da vedere) |
| Foro Romano, Boario, Olitorio | sì, sono piazze aperte |

## 1. Foro di Traiano e basilica Ulpia

| Ingresso vero | Fonte | Cert. | Nel modello |
|---|---|---|---|
| Nel mezzo del lato verso Augusto (sud-est): arco grande e due minori, in linea con le porte della basilica | Platner e Ashby, «Forum Traiani», commento `js/monumenti.js` 101-104; `topografia-fonti.md` r. 3497 | documentato (testo); diverge dalla riga sotto | archi tolti |
| Porta sola in mezzo al lato sud-est a tre tratti, sugli (3,25; -22,73) | Ungaro e Di Cola 2022, `ricerca-17-1-foro-traiano.md` r. 39-44 | documentato (pianta di ricostruzione) | la porta c'è (`latoSudTraiano`, r. 180, `muroForato` 6,4 x 9,5 m) ma dietro, a meno di 5 cm, c'è il blocco PIENO dell'aula (`augustoTraiano`, `prismaFori`, z locale di Traiano 6,885): porta che dà su un muro |
| Dalla corte porticata dietro quel lato, «unico passaggio» fra Augusto e Traiano (centro corte circa 4,8; -21,0) | commento di `augustoTraiano`, `js/monumenti.js` (rapporto delle fonti dell'utente); `pavimenti-fori.md` r. 68 e §2 (21 dicembre) | probabile | aula piena su tre tratti; il muro nord-ovest di Augusto è cieco |
| Cinque porte nella facciata della Basilica Ulpia, da (-7,30; -29,45) a (-1,67; -34,22) | `ricerca-17-1` r. 30-35 (tre avancorpi e quattro porte semplici) | documentato | tutte disegnate CHIUSE (`atticoUlpia`: `B.vano(...,true)`, battenti; `basilicaUlpia` soglie r. 195-215) |

Portici ed esedre: muri pieni (`piazzaTraiano` r. 108-140, `esedreTraiano` r. 143-170). Il lato sud-ovest finisce contro il muro di Cesare.

## 2. Tempio (foro) della Pace

| Ingresso vero | Fonte | Cert. | Nel modello |
|---|---|---|---|
| Lato verso Nerva: ingresso principale in mezzo e altri minori, circa (11,7; -7,0), (14,7; -9,5), (17,7; -12,1) | `tempio-della-pace.md` r. 46 (Meneghini 2023 fig. 1, guardata) | documentato | `paceMuro` pieno (`pacePiazza`, `js/monumenti.js`); le tre «porte» sono `B.vano` dipinte sulla sola faccia interna. Chiuso |
| Dalla via Sacra, angolo «sud-est», passaggio monumentale poi Santi Cosma e Damiano; sotto Severo un muro ne chiude il capo nord-est | Platner e Ashby, `topografia-fonti.md` r. 440-448 | documentato (testo, orientamento da accordare col modello) | la sala d'angolo ha il muro di fondo pieno (`paceAula`); nessun passaggio |

Nota: oltre il capo nord-est di Nerva (x locale della Pace da 2,8 a 6,72) il muro d'ingresso della Pace è libero verso lo spiazzo: lì cade la porta minore nord-est, (17,6; -12,2). È il varco più facile da aprire.

## 3. Foro di Cesare

| Ingresso vero | Fonte | Cert. | Nel modello |
|---|---|---|---|
| Lato verso l'Argileto: fino a Diocleziano colonnato aperto | `curia-da-vicino.md` r. 740 circa | documentato | fino al 299 fila aperta sullo stilobate, un solo gruppo di gradini (x locale -2,765); per circa metà davanti c'è il muro di Nerva (`porticiCesare`, `latoCuriaCesare`) |
| Dal muro di Diocleziano o Massenzio (o dal V secolo): tre passaggi larghi 3,8, 5,0, 3,9 m; «accesso enfatizzato dall'Argileto»; gradini | `curia-da-vicino.md` r. 699-700, 713, 749 | documentato; altezze e gradini non documentati | dal 300 quattro passaggi a (3,37; -5,74), (4,27; -6,51), (5,53; -7,58), (6,74; -8,61). Gli ultimi due hanno davanti, a circa 70 cm, il muro pieno di Nerva. Solo il primo ha gradini |
| Due porte dal retro della Curia verso il foro | LTUR I, `curia-da-vicino.md` r. 24, 192 | documentato | non controllato se la Curia le ha aperte |
| Botteghe: porte verso la piazza e piano di sopra sul clivo Argentario; latrina con ingresso dal clivo | LTUR II, `curia-da-vicino.md` r. 799 | documentato | porte di bottega e stanze, nessun passaggio (`bottegheCesare`) |
| Basilica Argentaria: prolunga il portico del foro | LTUR I, stesso fascicolo, §10 octies | documentato; dove si entrasse da fuori non è detto | aperta verso il portico, muro pieno verso il clivo (`basilicaArgentaria`) |

Muro di fondo (nord-ovest) e lato nord-est pieni. Il muro di Diocleziano davanti al tempio ha porta e due archi (`muroDiocleziano`): a posto.

## 4. Foro di Augusto

| Ingresso vero | Fonte | Cert. | Nel modello |
|---|---|---|---|
| Verso la Suburra: tre fornici a nord e uno (arco dei Pantani) a sud, con scale | it.wikipedia e Turismo Roma, commento sopra `SUB_ARCHI`; scheda `js/dati.js` r. 958 | documentato | APERTI, (13,29; -25,02), (13,6; -24,66), (13,91; -24,29), (17,56; -19,99). Le scale non ci sono (`muroSuburra`) |
| Verso Cesare: il muro di Augusto «con aperture» contro il portico di Cesare | `pavimenti-fori.md` §2 del 21 dicembre (Meneghini 2023 fig. 1) | documentato; numero e posto non detti | muro pieno sul lato sud-ovest (centro 5,4; -13,7); e di là c'è il muro pieno di Cesare |
| Verso Traiano: per la corte porticata | come al punto 1 | probabile | muro pieno nord-ovest (centro 7,3; -21,5) |

Lato sud-est: colonne aperte; libero solo oltre il capo di Nerva (circa 59 m, attorno a 16,2; -16,6).

## 5. Foro di Nerva

| Ingresso vero | Fonte | Cert. | Nel modello |
|---|---|---|---|
| Due archi monumentali verso il Foro Romano | Platner e Ashby, `topografia-fonti.md` r. 1394 | documentato | aperti, (5,28; -6,09) e (6,77; -4,34) (`foroNerva`) |
| Un arco a est del tempio (arcus Aurae) | idem | documentato | aperto, (16,25; -11,93) |
| Era il passaggio principale fra Suburra, Foro Romano e gli altri fori | idem, r. 1138 | documentato | verso Augusto, Cesare, Pace: muri pieni. Passaggi laterali: non trovati nei fascicoli |

Il piano sta 1 m sopra la base del gruppo e ai fornici non ci sono gradini: da guardare.

## 6. Foro Romano, Boario, Olitorio

| Foro | Ingressi veri nei fascicoli | Nel modello |
|---|---|---|
| Romano | Argileto fra Curia ed Emilia, senza gradino (LTUR II p. 344; `pavimenti-fori.md` r. 103-109); arco di Augusto a tre luci sopra la via Sacra (Hülsen 1905, `topografia-fonti.md` r. 1637); l'arco di Severo aveva gradini e nessuna strada sotto (`curia-da-vicino.md` r. 232) | piazza aperta, gradino di 25 cm tutt'attorno salvo l'Argileto (`piazzaForoRomano`, r. 4680): a posto |
| Boario | grande spazio aperto; porta degli Argentari «entrance to the Forum Boarium» (Platner; `topografia-fonti.md` r. 993) | piazza in `PIAZZE` (`js/citta.js` r. 3053) e tratti d'accesso: a posto |
| Olitorio | collegato col vico Iugario e col Boario (porta Carmentale; `topografia-fonti.md` r. 3067) | piazza in `PIAZZE` (r. 3052), via 47: a posto |

## 7. Mercati di Traiano

| Ingresso vero | Fonte | Cert. | Nel modello |
|---|---|---|---|
| Via lastricata fra esedra ed emiciclo | `pavimenti-fori.md` §2 del 21 dicembre | documentato | striscia a terra (r. 6596 e seguenti) con i capi, (2,2; -33,1) e (5,6; -29,1), contro il muro del portico e le aule di testata: chiusa a quanto pare |
| Scale dal livello del foro alle sale alte; via Biberatica | scheda `js/dati.js` r. 959 | documentato in modo generico | non disegnate; la Biberatica non è una via percorribile |
| Botteghe al piano terra, undici vani | scheda; `monumenti-vicino.md` r. 65 | documentato | vani veri sul PC, dipinti sui telefoni: non sono passaggi |

## Per chi costruisce (in ordine di resa)

| # | Che cosa | Dove | Sostegno | Scelte che restano |
|---|---|---|---|---|
| 1 | Aprire la porta sud di Traiano: fare un vano nell'aula in tre tratti dietro (un corridoio passante) fino alla corte | `augustoTraiano`, `prismaFori` di mezzo | fascicolo 17-1, `ungaro`; «unico passaggio» | larghezza e forma dell'aula sono schema |
| 2 | Aprire il muro nord-ovest di Augusto (e i muri della corte) verso la corte | `portico()`: serve un'opzione per il muro z-d/2 (oggi solo x0, x1); muri `[-1,1]` di `augustoTraiano` | idem | posto del varco |
| 3 | Porte aperte nella facciata Ulpia (almeno le tre degli avancorpi) | `atticoUlpia`, `porta` e `B.vano` | pianta recente | dietro c'è il vuoto della navata solo dal 780: serve un fondo |
| 4 | Tre varchi veri nel muro della Pace verso Nerva; per primo quello nord-est, che dà sullo spiazzo | `pacePiazza` | Meneghini fig. 1 | misure; verso Nerva i due muri si toccano |
| 5 | Aperture fra Augusto e Cesare | `portico()` x0 di Augusto e muro `FC_XB` di `porticiCesare` | Meneghini fig. 1 | numero e posto: non letti, da riguardare sulla figura |
| 6 | Cesare: gradini agli altri passaggi; controllare i due contro Nerva | `latoCuriaCesare` | tavola della Sovrintendenza | altezze |
| 7 | Capi aperti alla via dei Mercati; scale alle botteghe e a Nerva | voce `mercatitraiano`, `foroNerva` | parziale | da vedere prima nel browser |

Chi apre muri rilancia il collaudo (classi ingressi, scale, facce) e guarda da terra: `INGRESSI` dà «scala» a tutti i fori e non si accorge dei muri pieni.

## Buchi (da cercare, non da costruire a memoria)

- Ingresso del Foro di Cesare dal lato del Foro Romano e passaggi accanto alla Curia o al Secretarium: non trovati.
- Numero, posto e larghezza delle aperture del muro di Augusto verso Cesare (riguardare Meneghini 2023 fig. 1); un ingresso di Augusto dal lato corto di sud-ovest e gli archi di Druso e Germanico ai lati del tempio di Marte: cercati «Druso», «Germanico» nei fascicoli letti, nulla su questi archi.
- Porticus Absidata (testata verso la Suburra e l'Argileto, fra Augusto, Nerva e Pace): la voce di Platner non si è aperta (`topografia-fonti.md` r. 1139).
- Passaggi laterali fra Nerva e i fori vicini; come si passava da Nerva alla Pace.
- Quali porte fossero ancora aperte fra il 500 e l'852, e quali murate: non detto in nessuna riga trovata.
- Quote del suolo ai varchi e gradini: da misurare nel browser.

Dove si è cercato: Grep in `src/testi/dossier/`, `src/testi/topografia-fonti.md`, `src/design/storia.md`, `js/dati.js`, per foro e per le parole ingresso, accesso, varco, porta, passaggio, Argileto, Absidata, scalinata, propileo, Biberatica, Argentarius. Letti per intero solo `ricerca-17-1` e `tempio-della-pace`; degli altri i tratti trovati (alcuni risultati lunghi letti solo in parte).

## Aggiunta: il Lexicon Topographicum (letto il 29 dicembre 2026 dalla sessione principale)

Letto lo strato di testo su archive.org: LTUR II, «Forum Augustum», «Forum Iulium» (pp. 303-306 circa), «Forum Nervae» (pp. 307-310 circa), «Forum Traiani» (pp. 350-354 circa); LTUR IV, «Pax, templum» (fino a p. 70), «Porticus Absidata». Le figure non sono nello strato di testo: posti e misure vanno ancora presi da una pianta.

| Foro | Che cosa dice | Certezza | Effetto sulla tabella di sopra |
|---|---|---|---|
| Augusto, dalla Suburra | due ingressi ad arco nel muro di cinta (uno è l'arco dei Pantani); da lì gradini ai due lati del tempio scendono al piano della piazza | documentato | mancano le scale: vanno fatte |
| Augusto, archi di Druso e Germanico | ai due lati del tempio, un fornice, larghi circa 8 m, attaccati al podio; di quello a sinistra resta la fondazione, vicino alle scale. Si passava sotto per arrivare in piazza | documentato (posto), forma ipotesi | buco chiuso: vedere se il modello li ha |
| Augusto, verso Nerva e verso Traiano | accessi laterali forse ricavabili dai disegni di Sangallo (Bartoli, figg. 461 e 463) | probabile | sostiene i varchi 2 e quello verso Nerva |
| Augusto, lato sud-ovest | non scavato: l'ingresso principale e l'attacco a Cesare non si conoscono | ignoto (nel 1995) | per il varco 5 vale solo Meneghini 2023 |
| Cesare, dal clivo Argentario | in età augustea nella taberna 3 una scalinata ampia fino al clivo, percorso alternativo d'accesso; con Traiano la taberna 9 comunica col clivo per un diverticolo | documentato | nuovo varco: `bottegheCesare`, oggi nessun passaggio |
| Cesare, verso Nerva | il muro di Nerva copre il colonnato, con varchi fra le due piazze; chiuso salvo il tratto davanti alle navate sud | documentato | spiega i due passaggi contro il muro: non vanno aperti tutti |
| Cesare, dopo il 283 | la fronte sud-est foderata da un muro continuo di mattoni; resta un ingresso a colonne solo accanto alla Curia | documentato (Amici); la pianta più recente ne dà tre | DIVERGENZA da dichiarare; il varco accanto alla Curia è comune alle due |
| Nerva, lato verso il Foro Romano | lato corto curvo, con archi di passaggio (Sangallo, Peruzzi, Palladio, Du Pérac) | documentato da disegni | conferma i due archi |
| Nerva verso la Pace | una porta nel primo intercolumnio delle Colonnacce, fuori centro perché segue la facciata della Pace, più antica | documentato | varco 4: questo è il posto certo |
| Nerva, capo verso la Suburra | sala trapezoidale coperta accanto al tempio di Minerva, un gradino sopra il foro: arco verso il foro, porta verso la Pace, due passaggi verso il portico Absidato | documentato | conferma l'arco (arcus Aurae); la sala manca nel modello? da vedere |
| Portico Absidato | l'ingresso monumentale a tutti i Fori dalla Suburra: due passaggi verso la sala e Nerva, altri due verso la Pace, un braccio corto fino ad Augusto; muro di fondo di peperino alto 24 m | documentato | buco chiuso nel testo; manca una pianta con le misure (Bauer 1983) |
| Pace | ingresso principale probabilmente in asse, al centro del lato verso Nerva; altri minori sullo stesso lato. Dopo la costruzione di Nerva si entrava da quello | documentato (posto: probabile) | conferma il varco 4 |
| Pace, sala dei Santi Cosma e Damiano | una porta sul diverticolo che si stacca dalla via Sacra, un'altra verso il portico | documentato | secondo ingresso della Pace, dal lato della via Sacra: oggi chiuso |
| Traiano | arco di mezzo del lato sud-est come ingresso principale (Packer; superato dagli scavi); dal portico laterale un passaggio largo, con una colonna in mezzo, porta dentro la Basilica Ulpia | il passaggio: documentato (Packer 1994, fig. 150) | nuovo: basilica raggiungibile dal portico, senza aprire le porte della facciata |

Restano da trovare: una pianta quotata dei passaggi fra Augusto, Cesare e Traiano; la tavola 1 di H. Bauer, «Porticus Absidata», *Römische Mitteilungen* 90 (1983), pp. 111-184; quali porte erano ancora aperte nell'VIII e nel IX secolo.

## La pianta del 2007 e l'accesso ritrovato (Ricerca 28 e articolo portati dall'utente, 29 dicembre 2026)

Materiale in `src/prove/fonti-utente/ingressi-fori-20261229/` (fuori dal repository). La Ricerca 28 misura 35 ingressi sulla pianta generale di Meneghini e Santangeli Valenzani 2007, fig. 15, riprodotta nella tesi di D. Newsome (Birmingham 2010, p. 173). Larghezze a circa 0,4 m, posizioni a circa 2 m. Le misure sono dell'assistente delle verifiche; la pianta non è stata riguardata da noi. Conversione nella scena con `RM.ll`; fra parentesi le coordinate locali del gruppo (rotazione 0,7038). La riga d'ingresso della Pace e la porta T6 di Traiano cadono dove il modello ha già il muro e la porta: l'aggancio è buono.

| Id | Foro | Ingresso | Largo m | Scena (x; z) | Locale (x; z) | Certezza (voto) |
|---|---|---|---|---|---|---|
| P1 | Pace | Porticus Absidata - portico nord-est | 2,7 | 18,88; -12,68 | 5,21; -6,49 | scritto dalle fonti (8) |
| P2 | Pace | vestibolo accanto a Minerva - piazza | 2,7 | 17,47; -11,47 | 3,35; -6,48 | solo in pianta (7) |
| P3 | Pace | Foro di Nerva - piazza | 2,9 | 15,91; -10,14 | 1,30; -6,47 | solo in pianta (7) |
| P4 | Pace | Foro di Nerva - piazza, asse centrale | 3,0 | 14,39; -8,85 | -0,69; -6,47 | solo in pianta (7) |
| P5 | Pace | Foro di Nerva - piazza | 3,0 | 12,86; -7,52 | -2,71; -6,45 | solo in pianta (7) |
| P6 | Pace | Foro di Nerva - piazza | 2,7 | 11,31; -6,20 | -4,75; -6,45 | solo in pianta (7) |
| P7 | Pace | Foro di Nerva - portico sud-ovest | 2,9 | 9,89; -4,99 | -6,61; -6,44 | solo in pianta (7) |
| N1 | Nerva | arco accanto al tempio di Minerva, dalla Porticus Absidata (Arco di Noè) | 4,8 | 15,81; -11,04 | 5,16; 1,90 | scritto dalle fonti (8) |
| N2 | Nerva | lato verso il Foro Romano, accanto alla Curia | 4,6 | 4,04; -5,70 | -7,27; -1,65 | scritto dalle fonti, ma discordanti (6) |
| N3 | Nerva | porta piccola verso il Foro di Augusto | 1,7 | 12,73; -13,75 | 4,56; -2,16 | solo in pianta (6) |
| N4 | Nerva | porta verso il Foro di Cesare | 2,7 | 8,11; -9,79 | -1,52; -2,13 | solo in pianta (7) |
| A1 | Augusto | Suburra - a destra del tempio (Arco dei Pantani), scala | 4,0 | 15,13; -18,73 | 2,83; 2,44 | scritto dalle fonti (8) |
| A2 | Augusto | Suburra - a sinistra del tempio (triplice arco), scala | 4,6 | 12,27; -22,05 | 2,80; -1,94 | scritto dalle fonti (8) |
| A3 | Augusto | corridoio dalla Porticus Absidata | 2,5 | 16,93; -17,09 | 3,14; 4,85 | scritto dalle fonti (7) |
| A4 | Augusto | Foro di Cesare, lato sud-est | 4,6 | 7,75; -10,89 | -7,87; 3,64 | ipotesi degli autori (5) |
| A5 | Augusto | Foro di Cesare, asse centrale | 4,1 | 5,55; -13,46 | -7,89; 0,26 | ipotesi degli autori (6) |
| A6 | Augusto | Foro di Cesare, lato nord-ovest | 3,9 | 3,36; -16,03 | -7,90; -3,12 | ipotesi degli autori (5) |
| T1 | Traiano | cortile verso il Foro di Augusto, porta nord-est | 3,0 | 6,86; -20,35 | 1,22; 10,96 | scritto dalle fonti (8) |
| T2 | Traiano | cortile verso il Foro di Augusto, porta centrale | 5,6 | 6,07; -19,66 | 0,16; 10,97 | scritto dalle fonti (8) |
| T3 | Traiano | cortile verso il Foro di Augusto, porta sud-ovest | 2,9 | 5,24; -18,96 | -0,92; 10,97 | scritto dalle fonti (8) |
| T4 | Traiano | dal cortile alla sala in tre tratti, porta nord-est | 2,9 | 5,17; -22,33 | 1,21; 8,36 | solo in pianta (7) |
| T5 | Traiano | dal cortile alla sala in tre tratti, porta sud-ovest | 2,9 | 3,55; -20,94 | -0,93; 8,37 | solo in pianta (7) |
| T6 | Traiano | dalla sala alla piazza | 6,2 | 3,61; -22,53 | 0,15; 7,20 | solo in pianta (7) |
| T7 | Traiano | testata del portico nord-est, porta esterna | 3,5 | 7,44; -26,53 | 5,66; 6,62 | scritto dalle fonti (7) |
| T8 | Traiano | testata del portico nord-est, porta interna | 3,4 | 6,87; -26,04 | 4,90; 6,63 | scritto dalle fonti (7) |
| T9 | Traiano | testata del portico sud-ovest, dal Foro di Cesare | 3,4 | -0,36; -19,85 | -4,61; 6,67 | solo in pianta (7) |
| T10 | Traiano | testata del portico sud-ovest, dal Foro di Cesare | 3,5 | -0,92; -19,37 | -5,35; 6,67 | solo in pianta (7) |
| T11 | Traiano | fronte nord, porta nord-est | 2,9 | -8,44; -39,14 | 1,71; -13,27 | scritto dalle fonti, ma discusso (6) |
| T12 | Traiano | fronte nord, porta centrale | 3,5 | -9,65; -38,10 | 0,11; -13,26 | scritto dalle fonti, ma discusso (6) |
| T13 | Traiano | fronte nord, porta sud-ovest | 2,9 | -10,86; -37,06 | -1,48; -13,25 | scritto dalle fonti, ma discusso (6) |
| C1 | Cesare | colonnato aperto sull'Argileto, accanto alla Curia | 14,6 | 3,13; -5,69 | -2,98; 7,74 | scritto dalle fonti (7) |
| C2 | Cesare | Curia, porta posteriore sud-est | 3,5 | 2,25; -5,56 | -3,73; 7,27 | scritto dalle fonti (8) |
| C3 | Cesare | Curia, porta posteriore nord-ovest | 3,5 | 1,52; -6,41 | -3,74; 6,15 | scritto dalle fonti (8) |
| C4 | Cesare | scala dal clivo Argentario, verso la Curia | 4,8 | -2,98; -11,44 | -3,92; -0,59 | ipotesi mia dal tratteggio (5) |
| C5 | Cesare | scala dal clivo Argentario, verso il tempio | 4,9 | -5,35; -13,81 | -4,18; -3,94 | ipotesi mia dal tratteggio (5) |

**L'accesso ritrovato** (R. Meneghini, «Un ritrovato accesso antico al Foro di Cesare», pp. 27-33; letto da noi per intero, figg. 2 e 3 guardate). Muro di mattoni alto circa 5,6 m, lungo 12, trovato nel 1932 e risepolto sotto via dei Fori Imperiali: è il muro perimetrale del portico est del Foro di Cesare. Ha un portale ad arco **largo 2,3 m e alto 4,1-4,2**, ghiera di bipedali a doppia fila, imposta che sembra di travertino. Porta nell'area non scavata fra la sala in tre tratti di Traiano e il portico nord di Augusto. L'autore avverte che il rilievo del 1932 è impreciso e che «qualche dubbio» resta sulla data del muro ad angolo. Per la fig. 3 sta subito a sud della sala di Traiano, verso A6. Il nome medievale (archulum Sancti Urbani, 1518) dice che nel Cinquecento si vedeva ancora: nell'800 il varco può restare aperto.

**Che cosa cambia nel tempo** (Ricerca 28, dalla Sovrintendenza e da Ungaro in *Simulacra Romae*, p. 17; non riletti da noi):

- Cesare: dopo il 283 il colonnato sull'Argileto (C1) è inglobato in un muro di mattoni. ATTENZIONE: la Ricerca 28 lo dice chiuso del tutto; il Lexicon dice che accanto alla Curia resta un ingresso a colonne, e la pianta più recente dà tre passaggi. Due fonti su tre lasciano un varco accanto alla Curia: si tiene aperto quello e si dichiara la divergenza.
- Nerva: nei primi secoli del Medioevo è una strada per carri fra Suburra e Foro Romano; nel pieno IX secolo due case ai lati.
- Augusto: fra la fine del V e la metà del VI secolo il tempio si smonta; muraglione e archi verso la Suburra restano in piedi.
- Quando si chiusero le porte fra un foro e l'altro: non trovato da nessuno.

**Nerva verso il Foro Romano**: tre archi per il Museo dei Fori e Meneghini 2015, uno solo nella pianta del 2007, due per Platner e nel modello di oggi. Scelta proposta: tre archi nel muro curvo, dichiarando la divergenza.

**Ordine di lavoro aggiornato.** 1) Traiano: T1-T3, corte di 25 x 27 m, T4-T5, T6, poi T7-T10 in testa ai portici. 2) Pace: P1-P7, più la porta della sala verso la via Sacra. 3) Cesare: il portale di Meneghini verso la corte, le scale C4 e C5 verso il clivo (ipotesi), il varco accanto alla Curia. 4) Augusto: scale A1 e A2, corridoio A3, porte A4-A6 (ricostruzione, da dichiarare). 5) Nerva: N1 a lato del tempio, N2, N3, N4. 6) Basilica Ulpia dal portico laterale.

## La gente nei fori (richiesta dell'utente, 29 dicembre 2026)

L'utente: «Ok per quelli dove non si entrava occhio alla gente dentro non deve esserci».

**Regola.** In un foro c'è gente solo negli anni in cui, nel modello di quell'anno, ci si arriva a piedi da fuori. Se le fonti lo danno chiuso o se il varco non è costruito, dentro non sta nessuno: né gruppi, né passanti, né figure delle scene.

**Stato di oggi (letto nel codice, non ancora contato nella scena).**
- `LUOGHI` in `js/vita.js`: voce `foroTraiano`, `n:150`, `fidato:true`, senza anno di fine. È gente dentro una piazza chiusa: ERRORE. `fidato` salta la prova dei posti, quindi il codice non se ne accorge.
- Cesare, Augusto, Nerva, Pace e basilica Ulpia non hanno un gruppo loro.
- Vie dei passanti (`RM_TOPO.strade`): nessuna attraversa Traiano, Ulpia, Cesare, Augusto o Pace; la 4 e la 33 entrano per una decina di metri nel Foro di Nerva, che è aperto.
- `js/scene-tappe.js`: nessuna scena nomina questi fori.

**Per chi costruisce.** 1) Il gruppo di Traiano resta solo se il varco T1-T6 è aperto e provato camminando in quell'anno; altrimenti la voce si spegne. 2) Se si aggiunge gente in Cesare, Augusto o Pace, vale lo stesso. 3) Prova finale: contare le persone dentro ogni foro nel 300, 420, 550 e 800 e confrontarle con l'esito di `src/prove/ingressi-fori/allaga.mjs` per lo stesso anno; dove il foro è irraggiungibile il conto deve essere zero.

## Prova a piedi, esito (29 dicembre 2026; `src/prove/ingressi-fori/`, fuori dal repository)

Allagamento a passi di 50 cm con la funzione di chi cammina (`RM.piedi`), PC, qualità media.

| Foro | 300 | 800 | Che cosa ferma |
|---|---|---|---|
| Romano | si entra | si entra | niente |
| Cesare | NO | si entra (da ovest: dal 630 il muro di sud-ovest è scoperto) | muro verso l'Argileto; il suolo fuori è a 7,5 m e il pavimento a 8,54 (1,04 m, il passo massimo è 0,9); i gradini ci sono a un passaggio solo; davanti a due passaggi, a 60 cm, il muro di Nerva |
| Augusto | si entra | si entra | niente, dalla Suburra e dal lato sud-est a colonne |
| Nerva | si entra | si entra | niente |
| Pace | NO | NO | recinto intero; le tre porte sono dipinte (`B.vano`) |
| Traiano, piazza | NO | NO | dietro la porta sud c'è il prisma pieno di `augustoTraiano` (z locale 6,885-7,95) |
| Basilica Ulpia | NO | NO | porte dipinte (`atticoUlpia`), anche dalla piazza |
| Mercati di Traiano, corte dell'emiciclo | NO | NO | i due capi della via curva sono murati |
| Colonna e biblioteche | si entra | si entra | da nord-ovest, ma non porta alla basilica |
| Olitorio, Boario | si entra | non provato | |

Non provati: 410, Olitorio e Boario nell'800, telefono, piani alti dei Mercati.

## Costruito (29 dicembre 2026, voce 56)

Coordinate locali del gruppo. Larghezze in metri. Altezze, cornici e soglie sono schema.

| Porta | Posto (locale) | Largo | Fonte | Certezza |
|---|---|---|---|---|
| T1, T2, T3 (Augusto - corte) | Traiano z 10,3; x 1,07; 0; -1,07 | 3,0; 5,6; 2,9 | Ricerca 28, pianta 2007 | scritto dalle fonti (riferita) |
| T4, T5 (corte - sala) | Traiano z 7,95; x +-1,07 | 2,9 | idem | solo in pianta |
| T6 (sala - piazza) | c'era già; ora si passa | 6,4 | idem | solo in pianta |
| T7, T8 (testa del portico nord-est) | muro obliquo, verso l'esedra di Augusto | 3,4 | idem | scritto dalle fonti (riferita) |
| P1-P7 (Pace) | x Pace -6,50 -4,62 -2,71 -0,80 1,12 3,03 4,95 | 2,8 | idem | P1 scritto, altre solo in pianta; P1 e P2 spostate di 2,7-3 m fra le colonne |
| N3 (Nerva - Augusto) | x Nerva 4,37 | 1,7 | idem | solo in pianta |
| N4 (Nerva - Cesare) | x Cesare 2,93 (Nerva -2,06; in pianta -1,52) | 2,5 | idem | solo in pianta, spostata di 5 m fra le colonne |
| Nerva verso il Foro Romano | tre archi, z -1,15; 0; 1,15 | 4,6 | Museo dei Fori, Meneghini 2015 (contro 2 di Platner, 1 nella pianta 2007) | discusso |
| Cesare dall'Argileto | x -2,765 (fino al 629) e -1,575, con gradini | 5,0; 3,8 | tavola della Sovrintendenza, Lexicon, Amici | documentato con divergenza |
| A5, A6 (Cesare - Augusto) | parete nord-est di Cesare, z 3,37 e 0 | 4,1; 3,9 | Ricerca 28 | ipotesi degli autori |
| Portale di Meneghini | stessa parete, z -2,6 | 2,3, alto 4,15 | Meneghini, articolo letto | documentato |

Tolti i passaggi di Cesare a x 0,075 e 1,665 (davano sul muro di Nerva) e le tre porte dipinte della Pace.

## Dopo il secondo e il terzo controllo (29 dicembre 2026)

- Basilica Ulpia dal 780: cinque porte murate con pietre e mattoni di recupero (ipotesi, detta nella scheda; riserva 1935). Prova: `src/prove/ingressi-fori/controllo3/turno6.log`.
- Sala coperta fra Augusto e Traiano: niente edera né cespugli dentro (`inSalaTraiano` in `VERDE_VIA`).
- Porte provate a piedi nel 300, 550 e 800, computer e telefono imitato: 27 passaggi su 27 aperti; gente solo nella piazza di Traiano (133 persone nel 300, 5 nell'800), nessuna dentro gli altri fori.
