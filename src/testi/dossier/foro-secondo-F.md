# Foro, secondo giro, gruppo F (24 dicembre 2026): Basilica Giulia, Basilica Emilia, Vesta e casa delle Vestali, Divo Giulio, Regia

Solo ricerca, FASE 1. Nessun file di progetto toccato (solo vedute in `src/prove/notte/vetrina/gfs0`, `gfs1`). 1 unità = 10 m. Albero `gfs` = copia di ciò che è in rete.

COME SI LEGGE. «L» = letto oggi, «P» = già nel progetto e letto in giri precedenti (rimando al file), «R» = pagina di Wikipedia letta oggi tramite il lettore automatico di WebFetch, che RIASSUME (non è il testo intero: lo dico accanto a ogni riga che ne dipende; vale quindi meno di Platner e Hülsen). F = fonte, I = ipotesi/schema nostro.

LIMITI DICHIARATI. penelope.uchicago.edu (Platner e Ashby) ha il certificato scaduto: non riletto; valgono le frasi già raccolte in `src/testi/topografia-fonti.md` (righe 303-375 e 3446-3560) e in `voti22-foro-palatino.md`. Gorski e Packer 2015, Hülsen 1905 in originale, Bauer, Freyberger, Scott (Regia), Brown 1935, Lanciani 1897 cap. XVII, XVIII, XX, XXI: NON riletti oggi (solo i riassunti del progetto: `rovine-vere.md`). Nessuna misura di altezza per Giulia, Emilia, Regia in una fonte letta: le altezze restano I. Cercato in: en/it Wikipedia (Temple of Vesta, Casa delle Vestali, Basilica Aemilia, Basilica Julia, Temple of Caesar, Tempio del Divo Giulio, Regia), WebSearch su Basilica Julia (restituisce Cambridge «Roman Forum», Anderson 1927 su Heidelberg, rivista Chicago 2023: solo frammenti di testo) e su Vesta (World History Encyclopedia).

---

## 1. Basilica Giulia (`giulia`)

### Fonti
| fatto | fonte | stato |
|---|---|---|
| 101 x 49 m; area centrale coperta da tetto di legno | Platner e Ashby, Basilica Iulia | P (topografia-fonti 375) |
| cortile 82 x 16 (Platner) / navata 82 x 18 (Hülsen, R: 82 x 18) circondato da due navate; 18 pilastri sui lati lunghi, 8 sui corti; mezze colonne doriche sulle facce dei pilastri | Platner; Hülsen II 1 | P |
| Hülsen: sala con gallerie 100 x 36 m, 36 pilastri di mattoni incrostati di marmo; tetti di portico e navate laterali «piani, a modo di terrazze»; navate laterali con volte a botte e stucchi; luce da finestre alte sotto «l'enorme tettoia» | Hülsen II 1 | P |
| facciata a due piani ad arcate, mezze colonne di marmo di Carrara su entrambi i piani | en.wikipedia | R |
| ordine: dorico al piano terra; sopra «Ionic pilasters» (Anderson 1927 su Hülsen) | WebSearch, frammento di Anderson 1927 (Heidelberg, pag. 0143) | NON letto il testo, solo il riassunto del motore: voce DUBBIA |
| gradini: «una fila di gradini di marmo per tutta la lunghezza» verso la via Sacra, scalinata più alta sul lato dei Castori; Platner: 7 gradini a est, 1 a ovest; 3 gradini dal cortile al portico | en.wikipedia (R); Platner | P/R concordano |
| pavimenti: sala centrale marmi policromi, navate laterali marmo bianco; il giallo antico fu spogliato e venduto | en.wikipedia | R (solo «era coperto di giallo antico»: dove, non detto) |
| incendi e restauri: 9 d.C. (rifatta 12), Settimio Severo dopo l'incendio del 199, Carino (283) e Diocleziano, ultimo restauro 377 o 416 (Probiano: Platner dà 416, en.wikipedia dice 377 o 416) | Platner P; en.wikipedia R | divergono sul 377 |
| Visiti 410: en.wikipedia dice «parzialmente distrutta» dai Visigoti, calce dal marmo; Hülsen dice «sotto Onorio, quando Roma fu saccheggiata dai Goti» | R; P | concordano |
| VII-VIII sec. (Hülsen: IX): chiesa nell'ambulacro ovest del pianterreno, Santa Maria in Cannapara; i funari lavorano nella sala e danno il nome | Platner (VII-VIII), Hülsen (IX); en.wikipedia | DIVERGONO sul secolo (VII-VIII contro IX): si scrive |
| XI secolo: marmorari (circa venti) e muri di fango fra i pilastri | Lanciani cap. XXI e XXXVI, nel progetto | P: troppo tardi per l'852 |
| oggi: un rettangolo livellato circa 1 m sopra il suolo; fondazioni, gradini, pavimento, i pilastri di mattone sono dell'Ottocento (Lanciani: «anche i pilastri della navata» sono moderni) | en.wikipedia R; Lanciani P | R, P |
| 2023, rivista di Chicago: i blocchi sopravvissuti suggeriscono che pilastri e semicolonne del piano terra e le ghiere del piano alto guardavano all'esterno e non all'interno come pensava Weinberg | WebSearch (snippet) | NON letto: si cita solo per dire che esiste una discussione |

### Stato nel modello (letto nel codice, `basilicaGiulia`)
Locale x -4,8..5,05 (98,5 m), z -2,33..2,45 (47,8 m); ry -0,35; piano terra 8 m (Y0 .06 → Y1 .86), trabeazione 1 m, primo piano 7 m (Y2 .96 → Y3 1.64), cornice, parapetto a Y 1,82; navata alta fino a 23,6 m (YC 2,36) con finestre 14+14; tetto a falde di tegole. Diciassette campate per ordine sul lato lungo (18 pilastri), 7 sui corti. Mezze colonne con base e capitello solo sul PC e da vicino. Balaustre: dieci cm di quadri a filo del piano. Tabernae di tufo a sud.

### Errori / cose che stonano (dalle vedute `gfs0`: tq, fr, det; vedi `gfs-prima.json`)
1. Vista da terra, fronte (`gfs_giulia_fr300`, guardata): due ordini di arcate leggibili, mezze colonne esili a fusto liscio, intradosso beige piatto, travertino/marmo grigio a conci tutto uguale; le trabeazioni sono lastre lisce senza fregio né triglifi; nessuna statua sopra la cornice (Hülsen fig. 16 le mostra); le balaustre non si distinguono. Le arcate hanno il fornice basso rispetto all'altezza del piano.
2. Da dentro (`gfs_giulia_det300` con la camera caduta nel portico: guardata): volta a botte sotto i pilastri larghi, mattone a lastre piatto; i pilastri sono parallelepipedi senza cornice d'imposta, ghiera dell'arco senza archivolto. Serve una cornice d'imposta (I) e le lesene interne.
3. 800: mura intere, ancora col tetto; la scheda dice «abbandonato ma in piedi» dal 537 (scelta nostra, dichiarata). Mancano: tetti coi coppi mancanti, la chiesetta nell'ambulacro ovest (le fonti dicono VII-IX sec.: nell'800 c'è, ma forma non letta), calce e cumuli, verde sulle terrazze piane (i tetti a terrazza sono il posto naturale di cespugli).
4. Non sostenuto da fonte: altezze, forma delle finestre alte, 14 finestre per lato.

### Per chi costruisce (unità della scena)
| pezzo | misura | materiale | F/I |
|---|---|---|---|
| pianta | 10,1 x 4,9 (Platner) — il modello 9,85 x 4,78 (centro dei resti OSM 2,5 m più a est; scarto già dichiarato) | — | F |
| pilastri | 18 lungo, 8 corto (contando i capi) | marmo (rivestiti su mattoni) | F |
| ordine terra | dorico: mezze colonne sui pilastri, basi attiche (I), capitello con echino e abaco | marmo bianco | F (dorico) / I (profili) |
| ordine alto | «ionico» per Hülsen secondo Anderson: DUBBIO; il modello può tenere dorico su tutti e due, ma il dubbio va detto in scheda | marmo | I |
| fregio sotto la cornice | triglifi e metope al piano terra (ordine dorico: ragionevole, ma nessuna fonte letta per la Giulia) | marmo | I |
| balaustre al piano alto, fra pilastro e pilastro | altezza ~1 m (.10 u) | marmo | F (fig. 16 Hülsen, platner: «marble balustrades») |
| statue sopra la cornice | una per pilastro (probabile), alte ~2 m | marmo | I (Hülsen fig. 16 le disegna; Probiano 416 «adorned it with statues», F Platner) |
| gradini | 7 a est, 1 a ovest; 3 dal cortile al portico | marmo | F |
| pavimento | policromo al centro, bianco nelle navate | marmi | R |
| terrazze piane | tetti del portico e delle navate laterali | piano, con gronda | F (Hülsen) |
| navata centrale alta | finestre alte sotto tettoia a due falde, coppi | tegole | F (Hülsen) |
| chiesa ovest | nell'ambulacro ovest del pianterreno, dal VII-IX sec.: nessuna forma letta | — | non disegnare l'interno; si può chiudere un fornice con un muro e una porta (I, detto) |

### Rovina (800)
In piedi per intero per le fonti lette (nessuna data di crollo prima del IX sec. nelle fonti lette): rovina = abbandono: coppi caduti a tratti, terrazze con cespugli e un fico, balaustre rotte, intonaco caduto con mattone sotto, statue sparite o decapitate (I), muro di mattoni di tamponatura in un solo fornice (la chiesa). Nessun crollo grosso (il giudice 7→6 dice «troppo intera e pulita»: si dà patina e rotture MINORI, non si abbattono arcate senza fonte).

---

## 2. Basilica Emilia (`emilia` e `emiliarovina`)

### Fonti
| fatto | fonte | stato |
|---|---|---|
| aula 90 x 27 (Platner), 29 di larghezza (Hülsen); en.wikipedia dà «quasi 100 x 30» | Platner, Hülsen, en.wikipedia | P, P, R: divergono; OSM 99,4 x 27 (il modello) |
| navate separate da due ordini di colonne di africano; clerestorio con finestre doppie | Platner | P |
| facciata: arcata principale di 15 arcate (Hülsen 14); due piani, pilastri con mezze colonne di marmo bianco | Platner; Hülsen II 21 | P |
| en.wikipedia: facciata con mezze colonne DORICHE scanalate, basi attiche, capitelli «egg-and-dart», ogni campata di trabeazione cinque triglifi e quattro metope; interno: colonne di africano ioniche e corinzie; fusti esterni di cipollino; podio di tufo con scalinate di marmo su tre lati; statue di prigionieri Parti in pavonazzetto e giallo antico con teste di pentelico | en.wikipedia | R (riassunto: la pagina descrive il portico come «engaged columns», non nomina le arcate: conflitto con Platner/Hülsen sugli archi, probabilmente perché il riassunto ha saltato; NON usare i triglifi senza ricontrollare) |
| tabernae fra aula e portico, di tufo, tre con porta sulla navata; botteghe attive fino al VI sec. | Platner; en.wikipedia | P; R (VI secolo) |
| 410: incendio dei tetti, monete sul pavimento; «nave abandoned after the fire»; 847: terremoto di Leone IV fa cadere il muro di mattoni dietro le tabernae («best attributed to») | Platner | P |
| en.wikipedia: sito in rovina nell'alto Medioevo, «nel 847 un terremoto distrusse quel poco che restava» | en.wikipedia | R |
| casa privata a sud-est con 16 colonne di granito rosso su alti piedistalli, pavimenti marmorei dei VII-IX nelle tabernae; Hülsen: «una specie di fortezza» nella parte est nell'VIII sec. | Platner; Hülsen | P |
| angolo nord-ovest della facciata con la trabeazione in piedi nel Rinascimento (disegni del Sangallo) | Platner | P |
| oggi: frammenti di pianta e colonnato; monete di bronzo fuse nel pavimento (410); parte del fregio nel chiostro di Santa Francesca Romana | en.wikipedia | R |

### Nel modello
`emilia` fino al 410 (bruciata 410, assente 410,5), poi `emiliarovina` chiusa fino all'847, poi crollata. Aula 99,4 x 27 m, navata alta 24,5 m (YC 2,45) a finestre doppie, tabernae, portico a 15 arcate su due piani (Y0..Y4), gradini 3+ripiano+4. Rovina: monconi di colonne di africano, tramezzi di tufo, muro di mattoni, angolo nord-ovest in piedi, casa a sud-est con colonne di granito rosso.

### Errori
1. `gfs_emilia_tq300` (guardata, camera col ponteggio dei Rostri davanti): facciata a due ordini di arcate con ghiere e finestrelle quadrate chiuse da grata nel fornice: leggibile, ma ogni campata uguale, trabeazione liscia, nessun triglifo, nessuna statua (le statue dei Parti nominate da en.wikipedia: R, sono nel portico interno, non fuori). Intonaco/marmo molto candido uniforme: già nei voti («troppo candida e lucida»).
2. Le prime due foto da vicino (`det300` e `fr300`, camera dentro un muro): inutili; la camera va rimessa (rifatte in `gfs1`).
3. 800: nell'800 la scena (`tq800`) è bloccata da un tronco: è un problema di camera/vegetazione, e già nei voti 22 dicembre: «un pilone bianco isolato con archi ciechi... non si legge come basilica». La fonte dice: il muro di mattoni ancora in piedi fino all'847 e l'angolo NO; il resto sono monconi. Una rovina leggibile va costruita come SUCCESSIONE: aula con pavimento di marmi + monconi, tabernae come stanze con muretti, il muro di mattoni a fondo, l'angolo NO, e a est la casa-fortezza.
4. Triglifi/metope: R e single source: da usare solo come I dichiarata (o non usare).

### Per chi costruisce
| pezzo | misura | materiale | F/I |
|---|---|---|---|
| aula | 99,4 x 27 (OSM, trapezio), asse 32,6° | — | F |
| navata alta con finestre doppie | cortile centrale ~13 m, altezza I (24 m nel modello) | mattone rivestito di marmo | F (esistenza) / I (altezza) |
| due ordini di colonne dentro | africano; 2 file per lato | marmo africano (rosso screziato) | F (colore), I (ordine) |
| facciata | 15 arcate (Platner), 2 piani, pilastri + mezze colonne, marmo bianco; ordine dorico (R) | marmo bianco, cipollino per i fusti (R) | F/R |
| tabernae | una fila di stanze di tufo, ~8 m di profondità, 3 con porta sulla navata | tufo di Monteverde | F/I (numero) |
| gradini | 3 stretti, ripiano largo, 4 verso il Foro | marmo | F |
| avancorpo | a un'estremità (angolo sud), un solo intercolumnio | marmo | F (Platner; non nel modello) |
| rovina post-410 | v. sopra | — | F |
| casa privata SE | colonne di granito rosso su piedistalli bianchi, 16 | granito, tufo, coppi | F (colonne), I (casa) |
| muro di mattoni dietro le tabernae | alto, a cima rotta; cade nell'847 | mattone | F |

---

## 3. Tempio di Vesta e casa delle Vestali (`vesta`)

### Fonti
| fatto | fonte | stato |
|---|---|---|
| podio circolare di 15,05 m (Platner), «circa 15» (it.wikipedia); 20 colonne corinzie scanalate | Platner; it/en.wikipedia | P; R |
| colonne: diametro 0,52 m (circonferenza della base 1,6 m) | en.wikipedia | R |
| colonne: 0,51 m di diametro e circa 4,45 m di altezza | Platner (già nel progetto) | P |
| ALTEZZA DEL FUSTO: World History Encyclopedia dice 10,65 m (36 piedi) con capitelli compositi | WebSearch (riassunto) | NON letta: INCOMPATIBILE con 0,52 m di diametro (rapporto 20:1, impossibile per un ordine corinzio); si scarta. Platner 4,45 m regge (8,6 diametri; con capitello e base ~5 m) |
| raggio del peristilio 6,19 m dall'asse alla linea dell'architrave esterno | en.wikipedia | R |
| cella: diametro interno 8,6 m, muro spesso 0,60 m | en.wikipedia | R |
| tetto con apertura al vertice per il fumo; it.wikipedia: a tronco di cono con apertura centrale | en/it.wikipedia | R; il modello ha tetto di bronzo a cono: Platner non dà materiale del tetto: I |
| penus Vestae: cavità trapezoidale 2,30 x 2,50 m accessibile solo dalla cella | it.wikipedia | R (non si vede da fuori) |
| incendi: 241 a.C., 210, 64 d.C. (Traiano ricostruisce), 191/192 d.C.; Giulia Domna rifà «nella forma attuale, conservando la parte bassa» | en/it.wikipedia | R |
| rilievo traianeo: ordine ionico (fase precedente); fonti DIVERGONO sull'ordine (ionico fino a Traiano, corinzio dopo) | it.wikipedia | R |
| 394: Teodosio chiude, il fuoco si spegne | en.wikipedia; Platner | R; P |
| 1489 ritrovato «praticamente intatto»; demolito nel 1549 per la calce; it.wikipedia dubita che Panvinio parli di Vesta e non di Ercole Vincitore | Lanciani cap. XVIII; it.wikipedia | P; R: fonti divergono; per l'800 il tempio è plausibilmente in piedi almeno in gran parte, il tetto no (I) |
| 1930-31: Bartoli ricostruì due campate e mezzo | en.wikipedia | R |
| Casa: peristilio con tre vasche (due quadrate piccole, una rettangolare grande), ottagono di laterizio di età costantiniana, due piani almeno, ricostruzione di Traiano dopo il 64 (bolli), ricostruzione severiana, edicola con due colonne ioniche (una rimasta) | it.wikipedia | R |
| casa 69 x 24 m (Platner); OSM 56,8 x 15,9 | Platner P; OSM P | divergono |
| dopo il 391-394 la casa è rioccupata dalla corte imperiale poi papale; 830 monete anglosassoni dei secoli IX-X nel 1883 | it.wikipedia; Platner | R; P |
| en.wikipedia: «three-story, 50-room palace» (voti22-foro-palatino) | en.wikipedia | P: divergono: 2 contro 3 piani |

### Nel modello
Podio r 7,525 (✓ 15,05 m), 20 colonne R 6,5 m (la fonte 6,19: scarto 0,3 m), fusto 4,45 m (✓), diametro 0,51 (✓); cella r esterno 4,7 e interno 4,05 (fonte: 4,9 e 4,3 → cella piccola di 0,2 m); trabeazione 8,5 + 2,5 cm; tetto cono di bronzo; grate di metallo fra le colonne (Platner? scheda: sì). Casa: cortile 56 x 18, ali di 68 m con due ordini di colonne di cipollino e breccia corallina (Ricerca 9), mattone arancio.

### Errori
1. `gfs_vesta_tq300` (guardata, dentro il cortile della casa): ala laterale con portico a due ordini ben leggibile, colonne cipollino verde sotto e rosa sopra, ma pareti di mattone arancio UNIFORME, nessun riquadro, ottagono come un grosso piedistallo di mattoni piatto, il cortile color sabbia: nei voti 22 dicembre: «lato sud muro arancio uniforme, nell'800 troppo liscio e intero».
2. Le tre foto sul tempio da fuori (`fr300`, `det300`, `tq800`) sono cadute in muri: da rifare (`gfs1`).
3. La grata fra le colonne: la fonte letta non la nomina: se è nel modello è I.
4. La cella con il muro cavo di 6,5 m e una sola porta nera: manca la cornice d'imposta, le finestre non ci sono (la fonte non le nomina), il fregio non c'è.

### Per chi costruisce
| pezzo | misura | materiale | F/I |
|---|---|---|---|
| podio | Ø 15,05 m (r .7525), altezza I (1,4 m nel modello) | calcestruzzo rivestito di marmo | F/I |
| colonne | 20, Ø 0,51-0,52 m, fusto 4,45 m, corinzie scanalate, su piedistalli sporgenti dal podio (it.wikipedia R) | marmo | F |
| raggio del peristilio | 6,19 m (R) | — | R |
| cella | Ø interno 8,6, muro 0,60, quindi esterno 9,8 m | marmo | R |
| porta | a est, tra la prima e l'ultima colonna (it.wikipedia, scheda del progetto) | bronzo/legno | I (dimensione) |
| tetto | cono troncato con oculo e comignolo | bronzo, o tegole (non detto) | I |
| casa | peristilio 56-69 x 16-24 m, tre vasche, ottagono di laterizio, due piani, portici a due ordini, edicola con due colonne ioniche | mattone con bolli, marmi di spoglio | F/R |
| 800: tempio | colonne e trabeazione in piedi, tetto in gran parte caduto (I); la casa abitata: tetti rattoppati, panni, orti nel cortile (I) | | I |

---

## 4. Tempio del Divo Giulio (`divogiulio`)

### Fonti
| fatto | fonte | stato |
|---|---|---|
| piattaforma alta 3,5 m, larga 26, lunga «about 30» | Platner | P; en.wikipedia dà 26,97 x 30 m, podio alto 3,5 m sul fronte e «almeno 5,5 m» sul retro | R: dato nuovo, l'altezza al retro (il terreno scende verso la Regia); il modello ha podio uniforme |
| nicchia semicircolare Ø 8,3 m nella fronte, altare rotondo; i rostri «rostra aedis divi Iuli» ornati coi rostri di Azio | Platner | P |
| la nicchia fu CHIUSA da un muro, probabilmente dopo gli incendi del 14 e del 9 a.C. (it.wikipedia); en.wikipedia: «at some point the niche was filled in and sealed, date disputed» | it/en.wikipedia | R: il modello la mostra aperta con altare in tutti gli anni: ERRORE da correggere o da dichiarare ipotesi. Dopo l'età augustea è chiusa |
| ordine: Platner «Ionic, hexastyle»; it.wikipedia: «dimostrato che tutto il tempio era corinzio, in marmo lunense»; en.wikipedia: incerto, frammenti con capitelli corinzi di lesena, monete ionico/composito | Platner P; it/en.wikipedia R | DIVERGONO: scegliere corinzio (frammenti scavati) e dirlo; il modello ha ionico |
| prostilo esastilo, picnostilo (Vitruvio: intercolumni di 1,5 diametri), due colonne sui lati del pronao | it.wikipedia | R |
| altezza colonne 11,8-12,4 m se corinzie | en.wikipedia | R (modello 12 m ✓) |
| nucleo di calcestruzzo, podio rivestito di tufo poi di marmo (it.wikipedia); en.wikipedia: travertino sul podio e sul muro della cella, marmo (Luni) per rivestimento del podio, colonne, trabeazione, frontone | it/en.wikipedia | R: DIVERGONO (it: tufo poi marmo; en: travertino + marmo); il modello usa travertino sul podio e marmo sopra |
| statue sul frontone di età adrianea; restauro di Adriano sulle monete | en.wikipedia | R |
| fuoco di Settimio Severo e restauro | en.wikipedia | R (non nelle fonti del progetto) |
| in piedi fino al XV-XVI sec. (travertino asportato nel XVI) | en/it.wikipedia | R |
| scale: posto incerto (Platner: due scale agli angoli della fronte sulla pianta) | en.wikipedia (incerto); Platner pianta P | divergono |

### Nel modello
Piattaforma 29 x 26 m alta 3,5 m, nicchia aperta con altare rotondo, due scale d'angolo di 18 gradini (non 3,5 m? sì 19 cm x 18), tempio 19,6 x 20,3 sul podio da 1 m, sei colonne ioniche di 12 m (r .065) + due dietro, cella 16,5 x 12, trabeazione, tetto coppi. Zoccolo e cornice, rostri come forcelle di bronzo/legno marrone lungo il muro di piattaforma.

### Errori
1. `gfs_divo_tq800` (guardata): tempio ben leggibile, intero, con timpano e porta nera, colonne bianche lisce. Resta: capitello ionico (la fonte più recente dice corinzio), l'intercolumnio più largo del picnostilo, nessun fregio sulla trabeazione, nessun gruppo scultoreo sul frontone, porta unica nera piatta senza stipiti.
2. `gfs_divo_det300` (guardata): i rostri sono forcelle marroni conficcate nel muro, simili a mensole di legno e non a prue di nave (rostra di bronzo con tre denti, fonte: i rostri di Azio; forma schema). Il muro di piattaforma a conci uniformi.
3. Nicchia: aperta nel modello, chiusa per la fonte letta (v. sopra).
4. Vista dall'alto (`gfs_largo_alto300`): il podio sulla piazza è chiaro; la rovina dell'800 non è leggibile da lontano (il modello nel 800 il tempio è intero con patine: coerente con la fonte, che lo dà in piedi fino al XV-XVI sec.).
5. Il retro del podio è più alto (5,5 m contro 3,5) per en.wikipedia: terreno scende verso est/sud.

### Per chi costruisce
| pezzo | misura | materiale | F/I |
|---|---|---|---|
| piattaforma | 26 x 29 m (Platner 26x30; pianta 29x27), alta 3,5 m davanti, fino a 5,5 m dietro | tufo + travertino, poi marmo | F |
| nicchia | Ø 8,3 m, chiusa da un muro dopo 14/9 a.C.; altare rotondo davanti (non più visibile se chiusa) | tufo dell'Aniene, peperino | R |
| rostri | sporgono dalla piattaforma sul davanti: rostri di nave (prua con 3 denti) incastrati nel muro | bronzo | F (esistenza), I (forma) |
| tempio | prostilo esastilo picnostilo, 6 + 2 colonne, 20 x 20 m, cella 16,5 x 12 | marmo di Luni | F/R |
| ordine | CORINZIO (frammenti) — non ionico | marmo | R (fonti divergono) |
| colonne | 11,8-12,4 m | marmo | R |
| frontone | statue adrianee | marmo | R |
| scale | due agli angoli della fronte (pianta di Platner) | travertino | P |

---

## 5. Regia (`regia`, `regiacasa`)

### Fonti
| fatto | fonte | stato |
|---|---|---|
| parte principale trapezia, lunghezza media 22 m, larghezza 8, blocchi pieni di marmo bianco, pavimento di lastre di marmo; tre stanze | Platner e Ashby, Regia | P (voti22-foro-palatino §1) |
| tre stanze: ovest sacrario di Marte (ancilia), est Ops Consiva, ingresso nella stanza di mezzo; cortile irregolare davanti; due pozzi, cisterna; anticamera coperta a est | en.wikipedia; it.wikipedia | R |
| en.wikipedia: restauro del 36 a.C. «in marmo»; cortile pavimentato di tufo con portico di legno | en.wikipedia | R: «tufo» per il cortile DIVERGE da Platner (marmo): si segue Platner (pavimento di marmo) e si scrive |
| Fasti Capitolini sulle lastre esterne del restauro di Domizio Calvino | it.wikipedia | P (R) |
| Lanciani: nel 1546-47 «una parte considerevole della Regia era in piedi», con i Fasti incisi in sito su muri e pilastri di marmo; 30 giorni per demolirla; calcara | Lanciani 1897 cap. XVII | P |
| VII-VIII sec.: casa privata nella parte nord, con due gradini rozzi di marmo e travertino e una fila di colonne di cipollino da un edificio antico | Platner | P |
| Hülsen: Emilia e Regia occupate da uffici bizantini o papali «probabilmente già prima dell'VIII sec.» | Hülsen I 2 | P |
| oggi: solo fondazioni; frammenti di Fasti | en.wikipedia | R |
| ALTEZZA, tetto, porte, cornici: NESSUNA FONTE LETTA | — | I: il modello ha scatola 22 x 8 x 7 m con tetto a coppi e quattro vani. NON SOSTENUTO |

### Nel modello
Scatola di marmo 22 x 8 m alta 7 m + falde 1,4 m; tre vani; 8 lastre per lato (Fasti); cortile lastricato 22 x 12 con recinto basso; anticamera coperta a est; due pozzi; dal 600 `REGIA_ROV`: muri mozzi (alti .5); `regiacasa` dal 700.

### Errori
1. Da terra (`gfs_regia_det300`, `fr300`, `tq300` guardate): le tre foto sono finite dentro i muri di travertino dei vicini e della base: la camera va ripensata; da lontano (`largo_*`) il monumento non si distingue: una piccola scatola vicino alla casa. I voti 22 dicembre: «casa di conci bianchi senza porte né finestre; nell'800 muro alto e intero col tetto marrone».
2. Il modello 800: la scatola è bassa (`REGIA_ROV`) ma il «tetto marrone liscio»: le fonti non danno un tetto per l'800.
3. L'edificio è un trapezio; il modello un rettangolo (la scheda lo dice).

### Per chi costruisce
| pezzo | misura | materiale | F/I |
|---|---|---|---|
| parte principale | trapezio, lunghezza media 22 m, larghezza 8 m, tre stanze | blocchi di marmo bianco (solidi) | F |
| altezza | non data: 5-6 m a un piano, I (un piano solo: la fonte non parla di altri) | marmo | I |
| porta di mezzo e due porte laterali | larghezze I | bronzo/legno | I |
| cortile | marmo (Platner) | lastre | F |
| Fasti | lastre incise sulle pareti esterne (restauro di Calvino) | marmo | F |
| anticamera est coperta | 7 x 6 | — | F/I |
| rovina 800 | muri di marmo fino a circa un paio di metri, fasti ancora visibili (Lanciani 1546) + casa del VII-VIII: due gradini e fila di colonne di cipollino (Platner) | | F/I |

---

## Tre scelte più dubbie (da riportare al chiamante)
1. Ordine del Divo Giulio: corinzio (frammenti, it.wikipedia) contro ionico (Platner e il modello). Scelgo il corinzio e lo dico in scheda; la fonte più antica (Platner 1929) dice ionico.
2. Nicchia dell'altare murata dopo il 14/9 a.C. (it.wikipedia R, en.wikipedia dubbio): nel 300 e nell'800 va chiusa; ma la fonte è un riassunto.
3. Triglifi e metope sulla facciata dell'Emilia (R, una sola pagina, in conflitto apparente con gli archi): da non costruire come F; si possono dare fregi lisci con cornice, e dire che le decorazioni sono schema.

## Dove non ho trovato
Altezze dei piani, forma delle finestre e delle porte per Giulia, Emilia, Regia; il materiale del tetto del Vesta; la forma della chiesa di Santa Maria in Cannapara; la data di crollo dei tetti: cercato in en/it Wikipedia, Platner (solo il riassunto del progetto), WebSearch. Da leggere se l'utente può aprirli: Hülsen 1905 (Heidelberg), Gorski e Packer 2015 (capitoli Basilica Iulia, Basilica Aemilia, Regia, Temple of Vesta), Bauer 1993 (Emilia), Freyberger 2007 (Emilia).

---

## Vedute del «prima» (sigla `gfs0`, `gfs1`, `gfs2`)
- `gfs0` (`src/prove/notte/gfs-prima.json`, anno 300 e 800): GUARDATE. Buone: `gfs_giulia_fr300`, `gfs_emilia_tq300`, `gfs_divo_det300`, `gfs_divo_fr300`, `gfs_divo_tq800`, `gfs_vesta_tq300` (cortile della casa), `gfs_largo_*`. Da scartare (camera dentro un muro o dietro un albero): `giulia_det300`, `giulia_tq300`, `giulia_tq800`, `emilia_det300`, `emilia_fr300`, `emilia_tq800`, `divo_tq300` (ponteggio dei Rostri di Diocleziano, cantiere fino al 299: usare 320), `vesta_fr300`/`det300`/`tq800`, tutte e quattro della Regia. Nota: nel 300 i Rostri hanno il ponteggio (CANTIERI `diocleziano` 298,8): per le vedute dei giudici si usa 320.
- `gfs1` (`gfs-az.json`, anno 320, 5 edifici x 4 azimut a 14 gradi): GUARDATE; fogli `ig/x-gfs1-<edificio>.jpg`. Azimut buoni: Giulia 90, Emilia 0, Divo 180, Vesta 0, Regia 90.
- `gfs2` (`gfs-vedute.json`, 24 vedute: tre quarti 320 e 800, fronte, dettaglio, per edificio, più 4 larghe): lanciata, in coda al semaforo al momento di scrivere; NON ancora guardata. Fogli in `ig/x-gfs2.jpg`.

---

## Aggiunta: Horacek, «Der Partherbogen» (digitales forum romanum, Humboldt-Universität, 2014; PDF dato dal coordinatore, pagina 5, fig. 1: GUARDATA)
Ricostruzione al computer («ricostruzione, non rilievo»; solo studio, non va in pagina) dell'area attorno all'arco dei Parti in età augustea (circa 14 d.C.), con a sinistra il Divo Giulio e a destra i Castori. Si vede: tempio esastilo a colonne alte con capitelli di tipo corinzio, colonne anche sui fianchi, frontone con acroteri, podio con due avancorpi ai lati della nicchia semicircolare, balaustre sull'orlo della terrazza, rostri di bronzo in gruppi di quattro o cinque per parte sul lato davanti, altare rotondo nella nicchia APERTA. Conferma: esastilo con colonne sui fianchi, corinzio, balaustre, rostri a gruppi. DIVERGE su un punto: la ricostruzione tiene la nicchia aperta nel 14 d.C., mentre it.wikipedia la dice murata dopo gli incendi del 14 e del 9 a.C. e en.wikipedia dice «data discussa»: la chiusura resta una scelta dichiarata (decisione del coordinatore: murata in tutti gli anni nostri), da dire in scheda con questa divergenza.

## 12. Correzione dopo il voto (24 dicembre 2026, mattina): la nicchia del Divo Giulio

La versione votata teneva la nicchia murata in tutti gli anni; i due giudici l'hanno messa mezzo punto sotto il prima. Le fonti lette non danno una data sola: en.wikipedia (Temple of Caesar) ne riporta tre, 14 a.C., prima del IV secolo, dopo Costantino o Teodosio; it.wikipedia (Tempio del Divo Giulio) la mette sotto Augusto. Nel modello la nicchia col suo altare resta aperta fino al 392 e poi è murata con blocchi di tufo: scelta nostra, detta in scheda. Pavimento, orlo di travertino e peperino a corsi: schema.
