# Ricerca 17, punto 1: Foro di Traiano (arrivata il 24 dicembre 2026, 23:20)

Zip in `src/prove/fonti-utente/ricerca-17-1/` (fuori dal repository). Riassunto dell'assistente letto intero, figure guardate (1a, 2a, 2b, 3c). Le figure `solo-studio/` (Ungaro e Di Cola 2022, Ungaro 2018) non vanno né in pagina né nel repository; libere citando la fonte: 1a (schema dell'assistente), 1b (moneta, CNG, CC BY-SA 2.5), 1c e 1d (Lesueur, pubblico dominio), 3a (aureo, HJunghans, CC BY-SA 4.0), 5a (MM, pubblico dominio), 5b (MM, CC BY-SA 3.0).

## Controllo a campione (fatto da noi)
- Ungaro e Di Cola 2022, didascalia della fig. 1, p. 256: LETTA nel PDF. Daci dell'attico della Basilica circa 2,60 m; statue dell'imperatore agli ingressi 2,70/3,00 m presunti; Daci dei portici circa 3,15 m e clipei «in corso di revisione»; statue sul tetto dei portici «in corso di revisione»; esedre dei portici con statue di 2,70/2,80 m nelle nicchie. CONFERMATO.
- Ungaro 2018, pp. 162, 170, 172: LETTE nel PDF. Clipei di 2,50 m di diametro; Daci della Basilica di 2,60 m alternati a pannelli con armi; Daci dei portici circa 3 m; l'alternanza Daci-clipei è un disegno di Gismondi, sul modello del Foro di Augusto. CONFERMATO.
- Ordini della navata, circa 23 m: The Art Newspaper, 14 febbraio 2024, «23m-tall re-creation» (https://www.theartnewspaper.com/2024/02/14/basilica-ulpia-part-rebuilt-on-original-colossal-scale-in-rome). CONFERMATO.
- Pianta di Meneghini (fig. 1 di Ungaro e Di Cola 2022): scala rimisurata da noi, 6,161 punti per metro (0 e 170 m; il segno dei 100 torna a 10 cm). Piazza fra le colonne 88,4 m: CONFERMATO.
- Packer 2023 (recensione di Bianchi e Meneghini 2022) e Meneghini 2023: NON riletti da noi (il sito di Chicago rifiuta l'accesso automatico, Heidelberg mette una verifica). Poggiano solo sulla lettura dell'assistente: facciata chiusa con tre avancorpi, secondo ordine ionico di cipollino più indietro, niente cleristorio, colonne sud di 11,79 m, cortile con colonne di 7,60 m, due ordini di nicchie nelle esedre. La pianta guardata conferma da sola il muro chiuso coi tre avancorpi, il lato sud a tre tratti e il cortile porticato; NON può confermare le altezze né l'assenza del cleristorio.

## Che cosa è sbagliato nel modello (`piazzaTraiano`, `basilicaUlpia`, voce `forotraiano` in `js/monumenti.js`)
| Parte | Modello di oggi (`gmo3`) | Fonte |
|---|---|---|
| colonne della piazza | a x ±4,85 (97 m), doppie (una fila di mezzo a ±5,30) | a ±4,42 (88,4 m), UNA fila sola, 26 per lato, interasse 3,54 m |
| profondità dei portici | circa 8 m | 15,4 m fino al muro di fondo (muro a x circa ±5,96) |
| esedre | raggio 23 m, centro a z 0 | raggio interno 20,3 m, centro a z circa +0,8, dieci pilastri verso il portico, due file di nicchie |
| lato sud | due tratti con archi e un portico semplice | tre tratti dritti; davanti al muro 8 colonne al centro e 4 per lato, staccate dal muro, alte 11,79 m |
| dietro il lato sud | niente | aula in tre tratti (larga circa 11 m) e cortile porticato di circa 31 x 28 m |
| facciata della Basilica | tutte e tre le porte con due colonne davanti e dieci colonne libere lungo il muro | muro CHIUSO; avancorpo di mezzo con QUATTRO colonne davanti e due sulla linea della porta, i due laterali con DUE; altre quattro porte semplici nel muro; nessuna colonna libera lungo il muro |
| Basilica | profonda 48 m, lunga 130 | circa 56 x 122 m sulla pianta (en.wikipedia: 55 x 117) |
| ordine della piazza | colonna 10,7 m, trabeazione 2,3, attico circa 3 | 9,2, 2,1, 4,9 sopra tre gradini di 0,7 in tutto; cima circa 17 m |
| avancorpi | colonna 9,4 su un basamento di 2,4, trabeazione circa 2, attico 2,5 | cinque gradini di 1,2 in tutto; colonna 10,4, trabeazione 2,4, attico 4,1; cima circa 18 m |

## Per chi costruisce: posizioni sulla pianta (misurate da noi)
Coordinate locali di `forotraiano` in unità di scena (1 = 10 m): x lungo la facciata, verso nord-est; z verso il Foro di Augusto. Asse della piazza x 0. Le z sono ancorate alla base della statua equestre (z 3,13, contorno di OpenStreetMap); ancorate alla Colonna sarebbero circa 0,5 più a sud. PRIMA di costruire si sceglie l'àncora controllando i resti di OpenStreetMap (colonne della Basilica, «Colonnata», esedra dei Mercati): lo scarto si scrive.

| Elemento | x | z |
|---|---|---|
| muro della facciata della Basilica | da -5,96 a 5,96 (portici compresi) | -5,14 |
| colonne davanti: avancorpo di mezzo | -0,79, -0,25, 0,28, 0,81 | -4,81 |
| colonne sulla linea della porta di mezzo | -0,25, 0,28 | -5,14 |
| colonne davanti: avancorpi laterali | -2,89 e -2,36; 2,38 e 2,90 | -4,81 |
| porte semplici | circa -3,69, -1,57, 1,60, 3,69 | -5,14 |
| piede dei gradini, lungo il muro / agli avancorpi | tutta la piazza | circa -4,9 / -4,54 |
| fila delle colonne dei portici | ±4,42 | da -4,21 a 4,62 (26 colonne) |
| muro di fondo dei portici (faccia interna, esterna) | ±5,88, ±6,04 | da -5,1 a 6,2 |
| centro delle esedre | ±5,93 | circa 0,83; raggio interno 2,03 |
| lato sud, muro: vertici | (-4,41; 5,79), (-1,96; 6,81), (2,01; 6,81), (4,42; 5,79) | |
| lato sud, colonne al centro | -1,42, -1,01, -0,60, -0,20, 0,20, 0,61, 1,02, 1,42 | 6,39 |
| lato sud, colonne dei tratti obliqui | ±2,05, ±2,72, ±3,39, ±4,06 | 6,31, 6,02, 5,72, 5,43 |
| porta del lato sud | da -0,32 a 0,32 | 6,81 |
| aula in tre tratti, muro di fondo | da -2,24 a 2,29 al centro, poi obliquo fino a ±4,42 | 7,95; ai capi 7,07 |
| cortile porticato, muri | ±1,54 | da 7,95 a 10,65 |
| cortile, colonne | ±0,79 (sei per lato corto, otto per lato lungo) | da 8,47 a 10,47 |
| base della statua equestre | 0,18-0,25 | 3,13 |
| Basilica, muro di fondo | da -6,1 a 6,1 | circa -10,7 |

## Alzati
| Parte, in metri | Portico | Avancorpo |
|---|---|---|
| gradini | 0,7 (tre) | 1,2 (cinque) |
| colonna intera (fusto) | 9,2 (7,4) | 10,4 (8,4) |
| trabeazione | 2,1 | 2,4 |
| attico | 4,9 | 4,1 |
| dal suolo alla cima | circa 17 | circa 18 |

Sono quote di una RICOSTRUZIONE del Museo dei Fori Imperiali, misurate su un disegno: margine di 2-3 decimetri. Si dice in scheda.
Secondo ordine della Basilica: colonne ioniche lisce di cipollino, arretrate rispetto agli avancorpi. Navata, due ordini: circa 23 m. Colonna bassa della navata 11,4 m, trabeazione 2,4 (Lesueur, tav. V). Il colmo di Lesueur a 36,5 m NON si usa (proporzioni di Vitruvio, lo dice lui).

Materiali: portici, colonne corinzie scanalate di pavonazzetto; avancorpi, colonne corinzie scanalate, gialle (giallo antico) quelle di mezzo e di pavonazzetto quelle ai lati; lato sud giallo antico, cipollino e forse pavonazzetto; cortile cipollino; esedre, colonne della nicchia di granito grigio; muro di recinto di peperino.

## Che cosa è sicuro e che cosa no (da dire in scheda)
- Daci sull'attico della Basilica: probabile. Daci sull'attico dei portici: ipotesi. Clipei: ipotesi più debole, «in corso di revisione». Statue sul tetto dei portici: ipotesi debole (un frammento).
- La moneta FORVM TRAIAN non mostra i portici.
- Bronzi: il Liber Pontificalis dice che nel 663 Costante II tolse i bronzi della città; NON nomina il Foro. Carri e statua equestre fino al 662, poi solo le basi: probabile (scelta già nostra).
- 443: un terremoto fa cadere statue e la «portica nova» (seconda mano).

## Nell'800
In gran parte ancora in piedi, danneggiato (La Regina e Scaroina 2014, Egidi 2013, letti dall'assistente): portici con colonne e trabeazione quasi completi, attico con lacune, Basilica in piedi con un primo squarcio nella copertura (legno bruciato datato 670-780 sotto un crollo di volta), nessun bronzo, lastricato ancora in opera con buche; una calcara di 2,5 x 2,3 m nell'angolo sud-est della piazza (fine VII o inizio VIII secolo). Le lastre si tolgono nella seconda metà del IX secolo: la `cava` dall'850 resta. Quali tratti di trabeazione fossero su: nessuna fonte, è IPOTESI. Gli studiosi divergono sull'801 e sull'847: i crolli dell'847 hanno il loro giro e qui non si toccano.

## Non trovato
Altezza del secondo ordine della facciata, prospetto quotato delle esedre, numero dei tratti di trabeazione in piedi nell'800, tetto della Basilica dopo il 663. Facoltativi per l'utente: Bianchi e Meneghini 2022 (BAR 3097), pp. 308-309 e figg. 6.1-3, il libro decisivo per la facciata; Meneghini 2021 (BAR 3059) per il medioevo; Packer 1997 per le esedre.

## Fonti
Ungaro e Di Cola 2022 https://www.archcalc.cnr.it/indice/PDF33.2/14_Ungaro_DiCola.pdf ; Ungaro 2018 https://ojs.ehu.eus/index.php/Veleia/article/view/19668 ; Packer 2023 https://www.journals.uchicago.edu/doi/10.1086/728762 ; Meneghini 2023 https://prop.ub.uni-heidelberg.de/journals/gfa/article/view/105097 ; Egidi 2013 https://bollettinodiarcheologiaonline.beniculturali.it/wp-content/uploads/2018/12/2013_2-3-4_Egidi.pdf ; La Regina e Scaroina 2014 https://archive.org/details/LaReginaScaroina ; Lesueur 1877 https://archive.org/details/gri_33125016383701 ; Liber Pontificalis https://archive.org/details/duchesne01 .
