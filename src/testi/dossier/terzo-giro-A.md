# Terzo giro, gruppo A: Mausoleo di Adriano e Ponte Elio (24 dicembre 2026)

Nessuna fonte nuova letta in questo giro: tutto viene da `ricerca-13.md` (scheda 4, che cita Borgatti 1902, Richmond 1930, Lanciani 1897, Platner e Ashby, Codex Escurialensis), da `src/testi/topografia-fonti.md` (Pons Aelius e Mausoleum Hadriani, letti il 3 dicembre) e dalle figure in `src/prove/fonti-utente/ricerca-13-20261223/Ricerca-13-esterni/figure/`. Figure GUARDATE oggi: Borgatti fig. 3 (ricostruzione), fig. 4 (fine Quattrocento), Escurialensis f. 25 (angolo della base), f. 26v e f. 30v (castello e ponte), Du Perac tav. 37 (1575).

## Mausoleo di Adriano

| Elemento | Misura / fatto | Fonte | Stato |
|---|---|---|---|
| Base, lato | 84 m (75 m se piedi inglesi) | Borgatti p. 5; Lanciani p. 553 | LETTO, diverge |
| Base, altezza | 15-18 m (Borgatti); 10 m (Platner e Ashby); 9 m (Richmond, di seconda mano) | ricerca-13 sch. 4 | LETTO, DIVERGE. Scelta: 15 m (Borgatti diresse gli scavi); la fig. 3 di Borgatti misurata col suo lato dà circa 14 m |
| Tamburo, diametro | 64 m (Platner e Ashby, ed è il nucleo che c'è ancora); 75-80 m (Borgatti, da un frammento di fregio) | | DIVERGE. Scelta: 64 m (misura del nucleo oggi in piedi); la scheda dice 75-80 |
| Tamburo, altezza | almeno 12 m (Richmond); circa 13 m sulla fig. 3 di Borgatti; 21 m nel modello di oggi | | Scelta: resta 21 m (nell'Escurialensis f. 26v e 30v il corpo cilindrico visibile sta fra 0,43 e 0,5 del diametro, cioè 27-32 m con parte della base) |
| Rivestimento della base | marmo pario; lesene d'angolo scanalate con capitello, fregio a bucrani, patere e festoni, cornice a dentelli; lastre con iscrizioni | Borgatti p. 5-7; Escurialensis f. 25 | LETTO + GUARDATO (f. 25 e fig. 3) |
| Rivestimento del tamburo | lesene scanalate, bugnato leggero, fregio | Borgatti p. 7 | LETTO |
| Colonnato rotondo delle vecchie ricostruzioni | negato | Borgatti p. 6 nota 2 | LETTO |
| Cima | statue sull'orlo del tamburo; gruppi di uomini e cavalli agli angoli della base; tumulo di terra spesso 3-7 m con cipressi; dado centrale con festoni e tondi (fig. 3); quadriga (solo Giovanni di Antiochia, dubbio) | Borgatti; Procopio V 22; Platner e Ashby | LETTO; dado e festoni GUARDATI (fig. 3) |
| Recinto con cancellata di bronzo | 115 m per lato; quattro pilastri di travertino con pavoni | Borgatti p. 4; Platner e Ashby | LETTO (nel modello 107 m: scarto 8 m, non spostato) |
| Statue | spezzate dai difensori nel 537 | Procopio V 22 | LETTO |
| Fortezza | itinerario di Einsiedeln (circa 800): 6 torri, 164 merli, 14 finestre grandi e 18 piccole verso l'esterno | Richmond app. I | LETTO (da seconda mano); posizione delle torri NON data |
| Cappella di San Michele in cima | Bonifacio IV (608-615) | ricerca-13 sch. 4 | ATTESTATO; forma e posto sulla cima: ipotesi |
| Base ancora rivestita nel tardo Quattrocento | angolo con lesena, blocchi e fregio a bucrani ancora in posto; tolti nel luglio 1579 | Escurialensis f. 25, 26v, 30v; Lanciani p. 554 | ATTESTATO e GUARDATO. Nell'800 il marmo della base era quindi ancora in buona parte su |
| Tamburo nell'800 | senza statue (probabile); quanto marmo restasse: NON attestato | | ipotesi |
| Torri tonde, coronamento, torrione dei Crescenzi | Quattrocento e X secolo | | NON ancora costruiti nell'800 |

Dove ho cercato: ricerca-13.md, topografia-fonti.md (Mausoleum Hadriani), i commenti in `monumenti.js`, `dati.js` (schede `adriano`). Il testo integrale di Borgatti e di Richmond non è in cartella: i numeri vengono dalla scheda 4 e dalle figure.

### Errori del modello di oggi
1. Base alta 10 m e liscia: nessuna lesena (solo quattro pilastrini d'angolo bassi), nessun fregio, cornice a una fascia, zoccolo di travertino invece di marmo.
2. Tamburo a cilindro liscio con due fasce e 24 lesene sottili e senza capitello; nessun fregio; senza parapetto.
3. Tumulo basso (3 m) e dado centrale senza festoni né cornice.
4. Nell'800 identico al 300 (solo senza le statue): nessuna fortezza, nessun merlo, torre, cappella; marmo mai strappato.
5. Cipressi sulla quota vecchia del tumulo (`y0+3.275`).

### Tabella per chi costruisce (unità della scena, 1 = 10 m; F fonte, I ipotesi)
| Pezzo | Valore | |
|---|---|---|
| Base | 8,4 x 8,4, alta 1,5 | F (Borgatti 15 m) |
| Zoccolo | 0,08 alto, sporge 0,06 | I |
| Campo di bugnato leggero | da 0,08 a 1,24 | F (fig. 3) |
| Fascia di pannelli bassa (fig. 3) | 0,08-0,22 | I |
| Lesene d'angolo | 0,17 larghe, sporgono 0,05, scanalate, da 0,08 a 1,24, capitello alto 0,11 | F (f. 25, fig. 3) |
| Fregio a bucrani, patere e festoni | 1,24-1,36 | F (f. 25) |
| Cornice a dentelli sotto il cielo | 1,36-1,5, sporge 0,10 | F |
| Porta | 0,7 x 0,85 con cornice (esiste già) | I |
| Tamburo | r 3,2, alto 2,1 (da 1,5 a 3,6), 24 lesene | F + I |
| Fregio e cornice di coronamento del tamburo | 3,4-3,6 | F (Borgatti fregio) |
| Parapetto con piedistalli per le statue | 3,6-3,75 | I |
| Tumulo | r 3,0 → 2,2, alto 0,45 (4,5 m: Borgatti 3-7) | F |
| Dado centrale | 1,5 x 1,7 x 1,5 con festoni e tondi | F (fig. 3) |

## Ponte Elio

| Elemento | Misura | Fonte | Stato |
|---|---|---|---|
| Arcate | tre grandi di 18,39 m; a sinistra tre minori, a destra due (7,59 e 3,75) | Platner e Ashby, Pons Aelius | LETTO |
| Larghezza | 10,95 m | idem | LETTO |
| Rampa | «long ramp» sul lato di sinistra | idem | LETTO |
| Parapetto | rotto dai pellegrini nel dicembre 1450 | idem | LETTO (quindi intero nel 300 e nell'800) |
| Statue | nessuna fonte letta le dà prima di Clemente VII e Bernini (sei-settecento); a una testata Escurialensis f. 26v mostra il ponte con parapetto e un'arcata, senza statue | f. 26v GUARDATA | NON si disegnano statue |
| Pilastri del recinto della tomba con pavoni | quattro, di travertino | Platner e Ashby | LETTO (già nel modello) |
| Casa / torri alla testata | torri e mura del Quattrocento | f. 26v | non nell'800 |

Errori del modello: il ponte è un modello generico a 5 arcate uguali (`ponte()` in `js/mura.js`: arcate centrali 23 m e 20 m, non 18,39 m) e senza cornice né ghiere vere; l'impalcato ha il parapetto di tutti i ponti. Il codice sta in `js/mura.js`, che la consegna non mi lascia toccare: vedi rapporto.

## Ponte Elio: che cosa NON è stato fatto e la patch proposta
Il ponte non è una voce di `M`: lo disegna `ponte()` in `js/mura.js` (GENERICI, riga del ponte `ponteelio`, rot 1,63), file che questa consegna non permette di toccare. Una voce nuova in fondo a `M` non può ricalcarlo (la quota di base del ponte è il pelo dell'acqua, -0,5, non il suolo della voce). Patch proposta per chi tocca `mura.js` (tutto da fonti lette, niente statue):
1. Arcate vere di Platner e Ashby: tre maggiori di 18,39 m e, verso la città, tre minori e una rampa lunga; verso il mausoleo due arcate di 7,59 e 3,75 m. Oggi `ponte()` ha cinque arcate quasi uguali (23 e 20 m al centro).
2. Larghezza 10,95 m (oggi 13 m: `larga` .65 e impalcato 1,3).
3. Una cornice a mensole sotto i parapetti (nelle ghiere di `arcata()` c'è già il bordo chiaro) e i pilastrini di testata.
4. Nessuna statua (le fonti lette non le danno prima del Cinquecento); nessun merlo né torre alla testata nell'800: sono del Quattrocento (Escurialensis f. 26v).

## Ponte Elio: fatto (24 dicembre 2026, pomeriggio)
La sessione principale ha applicato la patch in `js/mura.js`: tre arcate maggiori di 18,39 m, due verso il mausoleo (7,59 e 3,75 m), tre minori verso la città; larghezza 10,95 m; cornice a mensole, ghiere, speroni, pilastrini; nessuna statua. La prima versione aveva la rampa verso la città ripida come un muro (33%): ora scende sopra le tre arcate minori. Di fonte: numero e luce delle arcate grandi e di quelle verso il mausoleo, larghezza, «long ramp» (Platner e Ashby). Schema, detto nelle schede: luce delle tre minori (11,5, 9 e 7 m), pendenza della rampa, pile, speroni, cornice, parapetti, lastricato di basoli, altezza della porta di San Pietro, che si apre sul piano della rampa (`sulPonteElio`).
