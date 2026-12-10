# Il collaudo della città (4 dicembre 2026)

Uno strumento che conta i difetti della città in 3D per classe, negli anni 235, 300, 410, 550, 800, 852, li confronta con una base salvata e dice se qualcosa è peggiorato. Non corregge nulla. Base presa sul commit b9a8930 (cartella pulita), il 4 dicembre 2026 alle 02:26.

## Come si usa

1. `node src/collaudo/gira.mjs`: il giro intero (sei anni, poi le 59 tappe avanti e indietro). Circa 50-60 secondi.
2. `node src/collaudo/gira.mjs --svelto`: solo il 300 e l'800, circa 50 secondi (la pagina da sola ne prende 10-20).
3. Stampa la tabella «classe / anno / base / ora / differenza» e il peso (disegni, triangoli, programmi, costruzione: solo registro). Esce con codice 1 se una classe supera la base più la sua tolleranza (zero per tutte, 20 per mille per `gente`), se il collaudo dà un errore o se le tappe danno errori nella console.
4. Scrive `src/collaudo/esito.json` (tutto il giro) e `src/collaudo/casi.md` (TUTTI i casi del giro, classe per classe, dal più visibile, con coordinate in metri, luogo e anni).
5. `--base` salva il giro come base nuova (`src/collaudo/base.json`): da fare solo dopo un lavoro che ha tolto difetti, mai per far passare un peggioramento.
6. `--foto`: 24 inquadrature fisse nel 300 e nell'800 (12 a griglia dentro le mura, 12 punti: ponte Elio, porta Prenestina, Dolabella, isola Tiberina, Foro, Colosseo, Circo Massimo, circo Variano, Emporio, Gianicolo, San Pietro, Castra) in `src/prove/collaudo-foto/<data>/` con i due fogli; stampa le inquadrature cambiate oltre il 2% rispetto al giro prima. Circa 35 secondi.
7. `--anni 300,800`, `--solo strade,piani`, `--senza-tappe` per giri parziali; `--sonda "espressione"` valuta un'espressione nella pagina e chiude; `--resta` lascia la pagina aperta per le prove a mano (stampa la porta di debug; si chiude con Ctrl+C, che fa la pulizia: se il processo viene ucciso in altro modo Edge e il profilo restano).
8. Server proprio sulla porta 8779, Edge senza finestra con un solo profilo in `%TEMP%` e la porta di debug scelta da Edge; alla fine chiude Edge (cercando i processi col profilo: il processo lanciato passa la mano a un altro) e server, controlla che non resti nulla e lo scrive, cancella il profilo e i resti nati in `%TEMP%` durante il giro (`scoped_dir*`, `edgecdp-*`, `edge_*`, `msedge_*`, `.tmp` «Cr24»).
9. Nella pagina: `src/collaudo/collaudo.js` è iniettato da `gira.mjs` (la pagina normale non lo carica e non paga nulla); a mano, dopo averlo caricato, `await RM_collaudo({anno:300, solo:['strade']})`.
10. Dopo ogni lavoro sulla città: `gira.mjs`; se scende, `--base`. Il lavoro «difetti del 4 dicembre» deve far scendere le classi di strade, acquedotti e ingombri qui sotto.

## Classi e anni (base di oggi)

| classe | 235 | 300 | 410 | 550 | 800 | 852 |
|---|---:|---:|---:|---:|---:|---:|
| strade.girati | 1 | 1 | 1 | 1 | 1 | 1 |
| strade.suoloSopra | 194 | 194 | 194 | 194 | 194 | 194 |
| strade.acqua | 82 | 82 | 82 | 82 | 82 | 82 |
| strade.dentroMonumenti | 2 | 2 | 4 | 4 | 4 | 5 |
| strade.inHortiRecinti | 1 | 1 | 1 | 1 | 1 | 1 |
| strade.strettoie | 18 | 3 | 1 | 1 | 1 | 1 |
| strade.attraversoMura | 0 | 0 | 0 | 0 | 0 | 0 |
| strade.capi | 5 | 5 | 5 | 3 | 3 | 3 |
| strade.doppie | 7 | 7 | 7 | 7 | 7 | 7 |
| strade.svincoli | 11 | 11 | 11 | 11 | 11 | 11 |
| strade.angoli | 17 | 17 | 17 | 17 | 17 | 17 |
| strade.stessaQuota | 11 | 11 | 11 | 11 | 11 | 11 |
| strade.inclinate (dal 4 dicembre, sera; non nella base) | 111 | 111 | 111 | 111 | 111 | 111 |
| strade.gradini (idem) | 12 | 12 | 12 | 12 | 12 | 12 |
| strade.sospese (idem) | 0 | 0 | 0 | 0 | 0 | 0 |

Le tre classi della forma del nastro (aggiunte il 4 dicembre 2026, sera, in `stradeForma` di `src/collaudo/collaudo.js`; i valori qui sopra sono del commit e35dd73, misurati dopo con il collaudo nuovo): **strade.inclinate**, sezioni con pendenza di traverso oltre il 15% (orli a più di 2 m); **strade.gradini**, (a) fra due sezioni vicine dello stesso nastro (meno di 40 m) un orlo che sale o scende più del 30% e più di 10 cm oltre il terreno disegnato sotto di lui, (b) il capo di un nastro più di 15 cm sopra o sotto il nastro di un'altra via (o di un altro pezzo) nello stesso punto o 1,5 m oltre; **strade.sospese**, orli più di 50 cm sopra la quota normale (1 m sopra il terreno disegnato). Tutte in gruppi di 30 m. Nel commit 8320a11: 131, 44, 56. Dopo il lavoro «La via sotto l'Aventino e il terreno delle vie» (4 dicembre, sera): 66, 17, 35, uguali nei sei anni. Le vie a meno di 2 m di larghezza (sezioni tagliate a un incrocio) e i vicoli non contano.
| piani.suoloSopra | 16 | 15 | 16 | 15 | 16 | 16 |
| piani.fermiScoperti | 2 | 2 | 3 | 3 | 3 | 3 |
| acquedotti.capi | 6 | 6 | 7 | 7 | 7 | 7 |
| acquedotti.incroci | 3 | 3 | 3 | 3 | 3 | 3 |
| acquedotti.pileSullaVia | 29 | 29 | 29 | 29 | 29 | 29 |
| acquedotti.altezze (registro: linee con pile oltre 30 m) | 4 | 4 | 4 | 4 | 4 | 4 |
| acquedotti.appoggio | 0 | 0 | 0 | 0 | 0 | 0 |
| appoggio.case | 238 | 235 | 228 | 224 | 223 | 223 |
| appoggio.porte | 0 | 0 | 0 | 0 | 0 | 0 |
| appoggio.istanze (alberi, chiese minori) | 35 | 35 | 35 | 63 | 66 | 66 |
| ingombri.monumenti | 25 | 26 | 27 | 27 | 32 | 33 |
| ingombri.case | 0 | 0 | 0 | 0 | 0 | 0 |
| ingombri.portaStrada | 0 | 2 | 2 | 2 | 2 | 2 |
| facce.monumenti (monumenti o coppie) | 67 | 69 | 79 | 81 | 87 | 89 |
| gente (per mille delle figure) | 91 | 95 | 74 | 160 | 426 | 245 |
| dati.monumenti | 1 | 1 | 1 | 1 | 1 | 1 |
| dati.erroriTappe (59 tappe avanti e indietro) | 0 | | | | | |

Che cosa conta «n»: per le classi di punti (suolo sopra le vie, acqua, facce sulle vie) i punti a passo di 3 m, raggruppati quando cadono vicini; per le altre un caso per oggetto (via, coppia, porta, casa, albero, campata). Dati: 59 tappe, 201 voci in `MONUMENTI`, 191 certezze, 45 chiese, 2.400 case, 43 strade; 191 monumenti nella scena (182 con nome). Peso nella vista d'insieme fissa a «media»: 300 234 disegni, 2,01 milioni di triangoli, 67 programmi; 800 261, 2,93 milioni, 69; costruzione della pagina 10-20 s (varia molto da giro a giro).

## Quanto ci si può fidare: i casi guardati a campione

Per ogni classe ho guardato fino a dieci casi (i più grandi) con misure dirette nella pagina (quote, distanze, stato dei monumenti nell'anno) e, per una casa, una fotografia; nessun caso è stato guardato in movimento.

| classe | casi guardati | veri | note |
|---|---:|---:|---|
| strade.girati | 1 | 1 | il triangolo noto del clivo della Vittoria |
| strade.suoloSopra | 10 | 10 | misura diretta (il suolo disegnato sta sopra il nastro); non guardati a occhio |
| strade.acqua | 10 | 10 | via 11: centro a 56 m dall'asse del fiume, quota sotto il pelo |
| strade.dentroMonumenti | 5 | 3 | Saturno, Vespasiano, mura leonine veri; i due del portico dei pellegrini (852) forse voluti: il portico copriva la via |
| strade.inHortiRecinti | 1 | 1 | la via 12 dentro gli horti Sallustiani |
| strade.strettoie | 18 (235) + 3 (300) | 17 + 2 | porte prima delle mura (14 casi, 12 porte), Arcus Novus prima del 303, arco di Graziano prima del 381, arco di Valentiniano; falso: la via Lata che comincia stretta presso Bibulo (voluta, 28 novembre) |
| strade.capi | 5 | 5 | vie 13, 15, 6, 29, 30 (le stesse del controllo del 3 dicembre) |
| strade.doppie | 7 | 5 | nodo Alta Semita, Nomentana, Salaria (6/8, 8/12, 6/12), 13/20, 4/15; dubbi 16/39 (19-25 m, forse due vie vere) e 7/32 |
| strade.svincoli | 10 | 7 | falsi o voluti: 0/18 (via Lata), 0/36 (la Clodia che si stacca a ponte Milvio, fonte), 19/38 all'arco di Tito da guardare |
| strade.angoli | 10 | ? | misura geometrica vera; se sia un difetto dipende da come la via disegna il gomito |
| strade.stessaQuota | 10 | 10 | per misura (due facce entro 3 cm); i via/vicolo sono le soglie note del 3 dicembre |
| piani.suoloSopra | 10 | 10 | per misura; quelli sotto i 30 cm forse non si vedono dietro i muri |
| piani.fermiScoperti | 3 | 0-1 | horti Sallustiani e Testaccio: il piano copre giardino e pendio, forse voluto; Castra (800, 6%) da guardare |
| acquedotti.capi | 7 | 0-2 | quattro sono a 15-16 m da porta Prenestina e porta Tiburtina (gli archi che passano sopra le porte: forse voluti, ma il canale si interrompe), tre sono capi voluti (Vergine che esce da terra, Antoniniano a una campata, ramo dei trofei di Mario) |
| acquedotti.incroci | 3 | 3? | linee 0 e 5 a porta Prenestina e 0 e 6 agli horti Liciniani: le scatole delle campate si compenetrano; da guardare se l'innesto è disegnato |
| acquedotti.pileSullaVia | 10 | 10 | per misura: il capo della campata sta sulla carreggiata (linea 5 lungo la via presso Santo Stefano Rotondo e il Laterano, linea 1 a porta Prenestina, linea 4 all'arco di Druso) |
| appoggio.case | 10 | 10 per misura | il piede della casa sta a b.y e un angolo ha il suolo fino a 14 m più in basso; una fotografia non è bastata a vederlo: da guardare da vicino |
| appoggio.istanze | 10 | 10 per misura | alberi degli horti Sallustiani a 1-4 m e degli horti Acilii fino a 8 m (800) sopra il suolo disegnato; ponte Milvio 1-3,5 m |
| ingombri.monumenti | 10 | 4 | veri: Domus Flavia / Apollo Palatino, stadio di Domiziano / terme di Nerone, Concordia / Vespasiano, circo di Gaio / necropoli; voluti: portico d'Ottavia / propileo, fori che si toccano (muri in comune), Pantheon / piazza, mercati / foro di Traiano |
| ingombri.portaStrada | 2 | 2 | porta Prenestina 54 gradi, Portuense 56 (noti) |
| facce.monumenti | 10 (4 dicembre, lavoro delle facce) | 10 per misura, 3 visibili | quasi tutti i punti erano fondi di solidi fusi uno sull'altro (dentro o sotto terra: non visibili); visibili dall'esterno solo tre: Venere e Roma (travertino del podio contro il marmo in cima), terme di Costantino (mattone contro selce in cima), tempio di Claudio (tufo contro la cornice di travertino sull'orlo) |
| gente | 0 | pochi | conta anche le persone ferme di cortili, peristili, orti dei nuclei (volute); nell'800 sono quasi tutte così. Vale solo come confronto fra due giri |
| dati.monumenti | 1 | 1 | `santamarianova` senza certezza |

## I venti difetti più visibili (grandezza e vicinanza al centro)

Coordinate in metri dal Foro (x verso est, z verso sud).

1. Tempio di Claudio: il suolo esce fino a 28,75 m sopra la piattaforma in tre punti (563, 543), tutti gli anni. Lavoro: rilievo (conca del tempio di Claudio, `pianiFermi` in `posaSuolo`).
2. Casa sospesa di 13,7 m presso il Tabularium (-224, -82), tutti gli anni. Lavoro: case sui pendii.
3. Via 5 (Labicana) sepolta fino a 5,7 m presso il Ludus Magnus (828, 216), 10 punti. Lavoro: difetti del 4 dicembre (strade).
4. Via 14 (clivo Capitolino) sotto il tempio di Saturno (7 m) e di Vespasiano (-100, -13). Lavoro: strade del Foro (riserve note).
5. Casa sospesa di 14 m presso le terme di Costantino (86, -610). Lavoro: case sui pendii.
6. Domus Flavia e tempio di Apollo Palatino che si compenetrano, 775 m² (5, 455). Lavoro: ingombri.
7. Domus Augustana: suolo 4,8 m sopra il piano verso il Circo (176, 651). Lavoro: rilievo / Palatino.
8. Concordia e Vespasiano che si compenetrano, 175 m² (-95, -30). Lavoro: Foro (riserva nota).
9. Via 2 sulla riva presso Santa Sabina: sepolta fino a 3,1 m (52 punti) e 30 punti a meno di 3 m dall'acqua (-600, 875). Lavoro: difetti del 4 dicembre («strada 2 sulla riva»).
10. Archi neroniani con pile fino a 62 m (365, 603). Lavoro: rilievo accentuato (riserva nota).
11. Linee 0 e 5 compenetrate a porta Prenestina (2449, 175) e interruzioni della linea 0 a 15 m dalla porta. Lavoro: difetti del 4 dicembre («nodo di porta Prenestina», «capi degli acquedotti»).
12. Stadio di Domiziano e terme di Nerone che si compenetrano, 625 m² (-955, -675). Lavoro: ingombri.
13. Nel 235 dodici porte stringono la via senza mura (14 casi: Flaminia, Aurelia, Nomentana, San Pietro, Appia, Ostiense, Tiburtina, Prenestina, Settimiana, Latina, Salaria, Asinaria, Portuense), più Arcus Novus e arco di Graziano prima di essere costruiti. Lavoro: strettoie per anno (`RM.strozzature` senza anno).
14. Via 11 nell'acqua sulla riva del Borgo (-1845, -710), 24 punti, e sotto le mura leonine nell'852 (-1891, -844). Lavoro: difetti del 4 dicembre (Aurelia e riva).
15. Nodo Alta Semita, Nomentana, Salaria: vie 6, 8, 12 affiancate per 110-150 m e incroci a 12-16 gradi (800-1000, -1300 / -1550); la via 12 attraversa gli horti Sallustiani (894, -1549). Lavoro: strade (servono fonti).
16. Pile della linea 5 sulla carreggiata per circa 100 m presso Santo Stefano Rotondo (930-1040, 760-795) e presso il Laterano. Lavoro: acquedotti e strade.
17. Auditorium di Mecenate: suolo 6,3 m sopra (1340, -160). Lavoro: rilievo.
18. Alberi sospesi: horti degli Acilii fino a 8,3 m nell'800 (-254, -2022), horti Sallustiani fino a 4,4 m (804, -1650). Lavoro: verde e alberi.
19. Porta Prenestina (54 gradi) e Portuense (56) con la via di sbieco. Lavoro: porte (noto).
20. Capi di via nel nulla: via 15 (959, -766), via 6 (221, -836), via 29 (1166, -529), via 30 (-413, 843); via 13 lontano, al circo Variano (3336, 1648). Lavoro: rete delle vie.

## Tutti i casi, classe per classe

L'elenco completo, con coordinate, luogo, quanto e anni, sta in `src/collaudo/casi.md` (1.500 righe, rifatto a ogni giro dallo stesso `gira.mjs`); lì ogni classe è ordinata dal più visibile. Qui sotto, per classe, che cosa c'è e chi lo deve togliere.

- **strade.suoloSopra** (194 punti): vie 11 (59), 2 (52), 20 (36), 14 (16), 5 (10), 6 (6), 1, 17, 19 (3-4), 30, 41. Più grandi: via 5 al Ludus Magnus 5,7 m; via 2 a Santa Sabina 3,1 m; via 20 presso il tempio di Claudio 2,6 m. La consegna citava le vie 2, 7 e 11: la 7 qui non compare (forse corretta col piazzale di ponte Elio). Lavoro: difetti del 4 dicembre.
- **strade.acqua** (82): via 11 nell'acqua (24) e a meno di 3 m (28), via 2 a meno di 3 m (30). Lavoro: difetti del 4 dicembre.
- **strade.dentroMonumenti**: via 14 sotto Saturno e Vespasiano (sempre); dal 410 via 34 e via 7 sotto il portico dei pellegrini (da guardare: forse voluto); nell'852 via 11 sotto le mura leonine (nessuna porta lì). Lavoro: Foro; Borgo.
- **strade.inHortiRecinti**: via 12 negli horti Sallustiani. Lavoro: nodo dell'Alta Semita.
- **strade.strettoie**: vedi il punto 13; nel 300 restano gli archi di Graziano (381) e di Valentiniano non ancora costruiti; dopo resta solo il falso della via Lata. Lavoro: dare un anno alle strozzature.
- **strade.capi**: vedi il punto 20 (vie 29 e 30 portano a monumenti che sorgono dopo: dal 550 non contano più). Lavoro: rete delle vie.
- **strade.doppie** e **strade.svincoli**: nodo dell'Alta Semita; 13/20 al Laterano; 4/15 presso le terme di Tito; 7/32 all'arco di Graziano; 16/39 e 19/38 sul Palatino e all'arco di Tito; 14/41 al clivo Capitolino; 17/23 al Foro Olitorio (il gomito noto); falsi 0/18 (via Lata) e 0/36 (Clodia a ponte Milvio). Lavoro: rete delle vie.
- **strade.angoli** (17): vie 11 (47 gradi presso l'isola, è la piega corretta il 4 dicembre: il nastro ora regge, la linea di mezzo no), 12 (63), 39 (78), 7 (81), 20, 0 (ponte Milvio), 37, 21, 14, 19, 22, 3, 30 (due), 40. Da guardare uno per uno: non tutti sono difetti.
- **strade.stessaQuota** (11): sette via/vicolo (soglie dei vicoli) e un gruppo via/via all'arco di Valentiniano (-1030, -139). Lavoro: strade.
- **strade.inclinate**, **strade.gradini**, **strade.sospese** (dopo il lavoro dell'Aventino, 4 dicembre sera: 66, 17, 35): i gradini rimasti sono le salite del clivo Capitolino e dell'arco di Tito, la via 30 e sette giunzioni testa a testa (riserva 490); gli orli sospesi stanno dove il nastro è alzato sopra un dosso o una sponda (riserva 492); le inclinate più forti nelle vie 11, 20 e 2 fuori dai ripiani. Lavoro: terreno delle vie.
- **piani.suoloSopra** (15-16): Claudio, Auditorium di Mecenate, Domus Augustana, Ercole Vincitore (51 cm), circo Variano (19 punti a 42 cm: il rettangolo del 4 dicembre non basta a un capo), terme di Traiano (29 punti, 30 cm), Ara Pacis, terme di Tito, piramide Cestia (25 punti su 40, 24 cm), Meta Romuli, Crypta di Balbo, horti Spei Veteris, foro di Traiano, Castra, orologio di Augusto. Lavoro: rilievo e piani. **4 dicembre 2026, sera**: da 15-16 a 3 (Auditorium di Mecenate, 626 cm: la rampa che scende all'aula seminterrata; Ercole Vincitore, 1 punto a 51 cm; horti Spei Veteris, 4 punti a 8 cm: i piani fermi che li toglievano abbassavano una via accanto a Portuno e lasciavano sospesi tre alberi); si veda `src/testi/topografia-fonti.md`, «Il terreno sotto monumenti e case».
- **piani.fermiScoperti**: horti Sallustiani (32%), Testaccio (48%), dal 410 un piano piccolo dei Castra (6%). Non so se sono difetti: da guardare.
- **acquedotti**: capi e incroci a porta Prenestina e Tiburtina; pile sulle vie; altezze massime: linea 5 62 m, linea 0 44, linea 1 41, linea 6 37. La Traiana (linea a terra) non è controllata. Lavoro: difetti del 4 dicembre.
- **appoggio.case** (223-238): case col piede sopra un angolo del suolo disegnato; le più grandi presso il Tabularium, le terme di Costantino, Santa Sabina, Santo Stefano Rotondo, i Dioscuri, la basilica di Massenzio, le terme di Tito e di Caracalla (5-14 m). Da guardare: se una casa ha un'ombra o un muro che arriva a terra la misura esagera. Lavoro: case sui pendii. **4 dicembre 2026, sera**: la prova legge ora `b.piedeY` (js/citta.js), la base disegnata più alta fra le forme della casa (muri, rovina, cumulo) con lo zoccolo che scende fino a 50 cm sotto il punto più basso del terreno del lotto; prima confrontava `b.y`, che sta da 0,6 a 1,5 m sopra la base disegnata (la casa è posata a `b.y` meno 1,5 m). Da 222-237 a 0. Attenzione: `b.piedeY` è un dato, non la geometria; che lo shader scenda davvero lo dicono le fotografie (`src/prove/suolo-4dic/foglio.png`). La seconda metà della descrizione della classe («il terreno sopra la cima del muro») non è ancora contata.
- **appoggio.zoccoli** (nuova, 4 dicembre 2026, lavoro delle facce; NON nella base: la base non è stata salvata): case (isolati) con lo zoccolo, cioè `b.y` meno `b.piedeY`, più alto di 5 m; `quanto` è l'altezza in metri. Primo giro: 32 nel 235 e nel 300, 28 nel 410, 27 dal 550. Oltre 10 m sette case nel 235: 38,7 m a (555,5; 586,3) in metri, davanti al tempio di Claudio (il lotto sta dentro la striscia del ripiano, ultima voce di `RIPIANI` in `js/base.js`), poi 16 m a (86,2; -610,3), 15,6 a (-224,2; -82), 14,3 a (-456,3; 812,1), 10,9 a (-497,1; 1059,2), 10,4 a (1049,6; 683,9), 10,4 a (269,7; -726,1), tutte su pendii forti. Nessuna corretta: un rimedio semplice che non sposti case non c'è (riserve 503-504). Lavoro: case sui pendii. **4 dicembre 2026, sera, «case sui pendii»: CAMBIATA LA MISURA.** La casa poggia ora sul lato a monte e sotto la base, verso valle, i primi 9 m sono piani con finestre e botteghe (`CASA_SOTTO` in `js/citta.js`): la classe conta la sola parte cieca, la sostruzione oltre quei 9 m (`b.y` meno 1,5 m meno `b.piedeY` meno 9 m), quando supera 5 m. 35 nel 235 e nel 300, 34 dal 410. Il numero della base (16) contava lo zoccolo intero e non è confrontabile: il collaudo la segna peggiorata finché non si salva una base nuova (riserva 525).
- **appoggio.sottoSoglia** (nuova, 4 dicembre 2026, sera): case con più di 9 m di muro sotto la soglia (da `b.y` meno 1,5 m a `b.piedeY`): i lotti troppo ripidi per il terrazzo di `RM.ripianiCase`. 101 nel 235 e nel 300, 99 nel 410, 98 nel 550, 97 nell'800 e nell'852; la peggiore 28 m a (127,3; 217,6). Non corrette (riserva 519). **Secondo giro, 4 dicembre sera (case incassate a monte):** 31 nel 235 e nel 300, 30 nel 410, 29 dal 550; la peggiore 22 m a (-570,6; -1961,2), poi 19,6 a (127,3; 217,6) e 18,1 presso l'arco di Tito. Con lo stesso giro `appoggio.zoccoli` scende a 8 nel 235 e nel 300 e a 7 dal 410.
- **appoggio.sepolte** (4 dicembre 2026): case col suolo disegnato più di 1 m sopra la soglia. Da 1.991-2.076 a 4 in ogni anno (al più 1,3 m: riserva 524) col lavoro «case sui pendii». **4 dicembre 2026, sera: CAMBIATA LA MISURA.** Una casa è sepolta quando il suolo disegnato (griglia 7 x 7 del lotto o perimetro dei muri) arriva a meno di 3 m dalla cima del muro, o sopra; la cima è il 72% dell'altezza dell'istanza in quell'anno (per le case lasciate l'altezza della rovina, e lì conta solo il suolo sopra la cresta); `quanto` = metri che mancano ai 3 m. Sulla versione 2bb3cd7 la misura nuova dà 0; col secondo giro 0 fino al 410 e 2 dal 550 (due rovine con la cresta sotto il suolo a monte: riserva 521). La base salvata conta ancora la misura vecchia (4).
- **appoggio.incassate** (nuova, 4 dicembre 2026, sera; solo registro, NON un difetto): case col suolo più di 1 m sopra la soglia ma con almeno 3 m di muro fuori a monte; `quanto` = metri sopra la soglia. Sulla versione 2bb3cd7 4; col secondo giro 100 nel 235 e nel 300, 99 nel 410, 96 nel 550, 95 dall'800.
- **appoggio.istanze**: alberi negli horti Sallustiani, Acilii, presso ponte Milvio e il tempio di Claudio (dal 550 il doppio: alberi nei ruderi). Lavoro: verde e alberi.
- **ingombri.monumenti** (25-33): vedi la tabella dei campioni; nell'800 in testa San Pietro con un pezzo senza nome della necropoli o del circo (4.100 m², da guardare), Santi Cosma e Damiano nel tempio della Pace (riuso vero: forse voluto), basilica di Massenzio e colosso (voluto). Lavoro: ingombri. Dal 10 dicembre 2026 la classe ha una tabella di coppie ACCOSTATE PER FONTE (`ACCOSTATI` in `src/collaudo/collaudo.js`): due voci che per le fonti si toccano o hanno un muro in comune non contano finché l'impronta comune resta entro un tetto in m², che è l'impronta misurata con le maglie a contatto e senza compenetrazione; sopra il tetto contano. Oggi cinque righe, tutte della porticus del Sessorio (voce `sessoriopalazzo`): con Santa Croce 225 m², con l'aula del palazzo 175, con l'anfiteatro Castrense 100 (due voci: `castrense` e `castrensemura`), col tratto di porticus disegnato da `sessoriano` fino al 271, 75. Una riga nuova si aggiunge solo con la fonte e la distanza vera fra le maglie scritte accanto (riserva 873).
- **facce.monumenti** (67-89 monumenti o coppie): in testa le terme di Traiano, il tempio di Claudio, le terme di Caracalla, Venere e Roma, la Tiberiana, i fori; tra monumenti diversi Fori/Rostri, Flavia/Apollo, portico d'Ottavia/propileo, piramide/suolo, terme di Traiano/suolo. Lavoro: facce (da guardare prima se lampeggiano). **4 dicembre 2026, lavoro delle facce**: da 61-83 a 30-36 monumenti o coppie (235: 61→30, 300: 63→31, 410: 72→36, 550: 75→35, 800: 81→34, 852: 83→35) e da 5.792-8.411 a 109-146 punti; `RM.togliFondiDoppi` in `js/costruttore.js`, chiamato per ogni monumento in `js/monumenti.js`, toglie i fondi coperti o sotto terra e alza o abbassa di 4-12 mm quelli che restano sopra un altro piano; più cinque ritocchi di misura (Venere, Claudio, Costantino, Tiberiana, terme di Traiano). Restano: Caracalla 10 (3 punti visibili di coppi e intonaco in falda), San Paolo 25, horti Sallustiani 9 e Lamiani 8, Colosseo, Concordia, Nerva, Flavia/Apollo 6, Diocleziano/suolo 8, Spei Veteris/suolo 6. Base non salvata.
- **gente**: 9-10% delle figure fuori da vie, vicoli e monumenti nel 235-410, 16% nel 550, 43% nell'800 (poche figure, quasi tutte nei nuclei). Lavoro: nessuno finché non si separano le persone ferme.
- **dati.monumenti**: `santamarianova` senza voce in `CERTEZZA`.

## Che cosa il collaudo NON misura

- Le scene in movimento (cortei, corse, piene, terremoti) e la gente nelle scene: guarda la città ferma alla tappa.
- Le chiese minori come ingombro e appoggio fino in fondo (solo la base delle istanze), i tratti di mura, i ponti e i pezzi degli acquedotti come istanze (la loro scatola non parte dal piede: davano solo falsi casi), le figure ferme una per una.
- Muri doppi alle porte, fontane dentro le vie o nei monumenti, case attraverso le chiese.
- Raggi orizzontali (oggetti dentro un muro di lato), facce alla stessa quota non orizzontali.
- La Traiana e la presenza delle arcate per anno (le campate sono le stesse in tutti gli anni nel conto).
- Le strade nell'anno: i tracciati sono gli stessi in tutti gli anni; il collaudo non sa se una via doveva esserci.
- I tempi su un telefono vero; il peso è contato su Edge a «media» in una vista fissa.

## Classi cambiate nel giro dei difetti (4 dicembre 2026, sera)

Cinque classi misurano ora in un modo un po' diverso; nessuna tolleranza è cambiata. Le regole stanno in `src/collaudo/collaudo.js`, ognuna con la data nel commento.

- **`acquedotti.capi`, le testate**: una campata piena dal suolo al canale alta meno di 6 m non conta più come capo nel vuoto: è il canale che entra nel terreno o ne esce (inizi della Vergine e dell'Antoniniano). Una testata più alta resta un caso, come la Marcia dopo porta Tiburtina prima di questo giro.
- **`strade.strettoie`**: anche una campata d'acquedotto sopra la via vale come arco che giustifica una strettoia (l'Appia sotto l'arco di Druso, campata dell'Antoniniano).
- **`strade.svincoli`**: due vie che si toccano coi capi e proseguono l'una nell'altra (testa a testa: le due direzioni lasciano il capo comune da parti opposte) non sono uno svincolo, perché fra loro non c'è un cuneo; il caso resta se una torna indietro sull'altra.
- **`strade.gradini`**: oltre il capo di una via la quota attesa è quella del nastro proseguito con la sua pendenza, non quella del capo (una via che continua in salita al 13% faceva «gradini» di 19-22 cm che non c'erano); un capo a punta, cioè tagliato di sbieco sull'orlo di un'altra via, si misura solo sulla punta, perché 1,5 m oltre si misurava la pendenza di traverso dell'altra via.
- **`strade.capi`**: la regola non è cambiata; i capi sono scesi perché due vie sono state accorciate o fatte cominciare sulla via vicina (campi `inizio` e `fine` di `VIE` in `src/roma/genera.mjs`).
- **`gente`**: prima la classe ballava fino a 40 per mille fra due giri dello stesso anno, secondo che cosa era girato prima. Ora a ogni giro la camera sta ferma e lontana (nessun passante vicino diventa persona e sparisce dai punti), giochi e corse sono spenti, e i posti dei luoghi affollati (`provaLuoghi` di `js/vita.js`, che lavora a tempo) sono finiti prima di contare; poi tutto torna com'era. Nell'800 quattro giri (tre completi, uno della sola gente) danno 430 ogni volta. Con la regola nuova il 235 e il 300 danno 93 e 99 per mille contro 81 e 82 della base, perché si contano come punti anche i passanti vicini alla camera di prima: la base di questa classe va risalvata con `--base` dalla sessione principale. Resta il moto dei passanti, che dipende dal tempo passato dall'apertura.
- **Peso**: fra un giro e l'altro la vista d'insieme può passare da 240 disegni e 68 programmi a 258 e 60, e i triangoli di ±2%, senza cambi nel codice (preparazione dei programmi e tempo passato): si confrontano solo giri dello stesso tipo (completo con completo, `--svelto` con `--svelto`).
