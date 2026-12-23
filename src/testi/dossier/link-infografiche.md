# Come richiamare le infografiche in ogni tappa (23 dicembre 2026)

Richiesta: «verificare un modo più carino per linkare le infografiche in ogni pagina (soprattutto quando ce ne sono di più)». Prova fatta su una copia del sito pubblicato (`src/prove/notte/link/sito`); il sito vero non è stato toccato. Foglio di confronto: `src/prove/notte/link/confronto.jpg`.

## Com'è oggi

Dove nasce: `js/infografiche.js`, funzione `inviti(i,t)` (righe 6345-6352 della copia). Il contenitore `div.ig-inviti` è inserito (righe 6342-6343) subito prima di `#tDaLeggere` (index.html riga 154), cioè fra il testo della tappa e le «Letture di questa tappa». Per ogni voce di `INFO` il cui `tappe(t)` è vero c'è un bottone `.ig-invito` fatto da: icona-glifo su quadrato vino (`GLIFI[k]`, 46 px), occhiello «Infografica animata», titolo, sottotitolo (`d.invito` o «Guarda in un minuto») e un cerchio con il play. Stili: `css/infografiche.css` righe 5-20.

Quante infografiche per tappa (59 tappe, intermezzi compresi, misurate sul sito, 26 infografiche; con le tre nuove saranno 28):

| infografiche nella tappa | tappe | quali |
|---|---|---|
| 0 | 14 | 274, 293, 363, 395, 402, 409, 439, 458, 472, 507, 534, 597, 727, 843 |
| 1 | 28 | la maggior parte (251, 260, 271, 284 interm., 301, 312, 357, 384, 394, 395 interm., 406, 429, 439 interm., 451, 468, 476, 476 interm., 526, 552, 568, 589, 593, 609, 663, 756, 780, 791, 801) |
| 2 | 11 | 378, 410, 418, 455, 493, 542, 590 (interm.), 711, 800, 846, 852 (interm.) |
| 3 | 5 | 235, 330, 537, 630, 852 |
| 4 | 1 | 546 (Roma si svuota, I sacchi di Roma, Dove finirono i Romani, Le mura di Roma) |

Con le nuove (Artù, Cartagine e una terza) il massimo salirà probabilmente a 5; il progetto deve reggere da 1 a 6.

Che cosa non va (visto nelle fotografie «Oggi» del foglio):
1. I bottoni sono righe di testo con una piccola icona: non mostrano che cosa c'è dentro, e due infografiche con lo stesso aspetto («icona vino su vino») si distinguono solo leggendo.
2. Con più infografiche i bottoni si dispongono a capo con larghezze diverse (a 546 sul PC tre righe disuguali, una «isola» a destra), con il quarto che sporge: non sono allineati.
3. A 4 voci sul telefono il blocco occupa circa 330 px: più di mezzo schermo prima delle «Letture», che sono più importanti per chi legge.
4. Non dice quanti quadri ha l'infografica se non quando il sottotitolo lo ripete a mano (`invito:`).
5. Il glifo vino su vino è bello ma «dice poco»: la tavola vera dell'infografica sarebbe l'invito migliore.

## Le tre alternative (provate nella stessa copia, `window.__lk = a | b | c`)

Tutte e tre: scheda bianco-crema con bordo `--line` e ombra `--ombra`, nessuna striscia laterale, nessun nero (titolo `--porpora` in `--cap`, occhiello `--oro-t` a 11 px, sottotitolo `--muted` a 12,5 px), miniatura vera della tavola con il cerchio play porpora in basso a destra, bordo bianco sottile attorno al play. Dove non c'è una tavola (Le mura di Roma, Chi governa l'Occidente, Il trionfo del Cristianesimo, Il Pantheon) il glifo su fondo vino con una trama diagonale leggera. Miniature: 288x216 webp, 3-12 KB ciascuna (22 file, 216 KB in tutto, caricate con `loading="lazy"` e `decoding="async"`); `src/prove/notte/link/mini.py` le genera ritagliando 4:3 dalla tavola scelta per ogni infografica e scende di qualità finché il file sta sotto i 12 KB. Bersagli: schede e frecce almeno 44 px di altezza. Con `prefers-reduced-motion` niente transizioni e scorrimento senza animazione.

### A. Schede in griglia (miniatura a sinistra, testo a destra)
- Una sola: scheda orizzontale compatta (miniatura 112x84). Più: griglia a due colonne sul PC (`minmax(285px,1fr)`), una colonna sul telefono.
- Pregi: tutto visibile, niente da scoprire, nessun JavaScript oltre ai bottoni; allineata e ordinata.
- Difetti: cresce in altezza: a 4 voci sono 2 righe sul PC (circa 165 px) ma 4 righe sul telefono (circa 400 px, peggio di oggi: la miniatura aggiunge decoro, non spazio). Con 6 voci diventa un blocco.
- Peso: 0 JS in più, 22 miniature da 3-12 KB solo se in tappa.

### B. Fila a scorrimento con aggancio (RACCOMANDATA)
- Una sola infografica: scheda larga (miniatura a sinistra, titolo più grande). Due o più: una fila di schede verticali (miniatura sopra, testo sotto), larghezza `min(78%, 300px)`, `scroll-snap-type:x mandatory`; la scheda successiva spunta sul bordo per far capire che si scorre. Sopra la fila: «Infografiche animate · N» e due frecce rotonde da 44 px (solo se la fila non sta tutta nel riquadro); sotto, i puntini (pillola lunga per la posizione attuale). Sul PC a due voci stanno tutte e due affiancate e le frecce spariscono.
- Pregi: altezza fissa (circa 190 px sul PC, 250 sul telefono) qualunque sia il numero: non allunga mai la tappa; è l'unica in cui la miniatura è abbastanza grande da essere una vera anteprima (nelle fotografie si riconoscono la carta di Roma, la porta dei sacchi, il carro dei Goti); gesto naturale sul telefono (swipe) e sul PC (frecce, tastiera con Tab: ogni scheda è un `button`, il browser porta in vista quella che prende il fuoco).
- Difetti: con 4-5 voci non si vedono tutte insieme (mitigato da peek, puntini e «· N»); richiede un po' di JavaScript (circa 25 righe) per frecce e puntini.
- Peso: JS circa 2 KB non compressi; CSS circa 4 KB; nessuna animazione continua.

### C. Mazzo di carte
- Una sola: come in B. Più: la scheda davanti, le altre dietro come un mazzo (bordi che spuntano di 9 px, in scala e meno sature); frecce e contatore «1 di N»; un tocco sulla carta davanti apre, un tocco su una di dietro la porta avanti.
- Pregi: l'ingombro più piccolo (circa 150 px) e l'effetto «wow» del mazzo.
- Difetti: nasconde il contenuto delle altre (si vedono solo i bordi, non i titoli: per sapere che cosa c'è bisogna sfogliare), tocchi ambigui (la carta di dietro non apre ma sfoglia), sfogliare è più faticoso che scorrere; il testo delle carte dietro è nascosto agli schermi (`aria-hidden`); meno leggibile con 5-6 carte.
- Peso: JS circa 1,5 KB; CSS con trasformazioni, una transizione di 0,28 s sul `transform`.

## Raccomandazione: B

B tiene insieme tutti i criteri: poca roba sullo schermo (altezza fissa), cose allineate (tutte le schede uguali), «un po' di wow» (miniature vere, play, peek), e risolve proprio il caso dei molti richiami («soprattutto quando ce ne sono di più») senza allungare la pagina. A è la scelta di riserva se si vuole tutto visibile subito e non si teme l'altezza; C è carina ma nasconde i titoli.

Limiti da dire: la fila va provata sul telefono vero (lo scorrimento con aggancio è standard ma Safari per iPhone e Firefox non sono stati provati qui); i puntini sono solo un segno e non si toccano (le frecce sì).

## Dove si cambia il codice

Patch pronta in `src/prove/notte/link/`: `patch-raccomandata.js`, `patch-raccomandata.css`, e lo script `applica.py` che la applica a una cartella del sito (`python -I applica.py <cartella-sito>`); le miniature sono in `link/sito/img/infografiche/mini/` (da copiare in `img/infografiche/mini/`). Provata su `link/sito2` (copia pulita più patch).

1. `js/infografiche.js` (righe 6345-6352 del pubblicato, 23 dicembre 2026, versione 20261223-2114): sostituire la funzione `inviti(i,t)` con quella di `patch-raccomandata.js` (aggiunge la tabella `MINI`, `schedaInfo()` e le due icone freccia; usa `h`, `bottone`, `GLIFI`, `ICO`, `apri`, `INFO`, già nel file). La riga 6342-6343 (creazione del `box`) e quella 6354 (`RM_pagina.quando(inviti)`) non cambiano.
2. `css/infografiche.css`: righe 5-20 (le regole `.ig-inviti`, `.ig-invito`, `.ig-inv-icona`, `.ig-testi`, `.ig-inv-occh`, `.ig-inv-sotto`, `.ig-play`) sostituite dal contenuto di `patch-raccomandata.css`; nella riga 372 (reduced-motion) togliere `.ig-invito,.ig-play`. Le classi `ig-inv-<chiave>` restano sul bottone (le usano eventuali prove).
3. `img/infografiche/mini/`: 22 file `<chiave>.webp`. Per ogni infografica nuova: una voce in `MINI` e il file (si genera con `mini.py`, aggiungendo la coppia chiave → tavola); se manca basta il glifo (`GLIFI[chiave]` deve esistere: in caso contrario la patch scrive un'icona vuota).
4. Dopo: `node src/pubblica.mjs` aggiorna i parametri di versione; nessuna modifica a `index.html`, `pagina.js`, né al contenitore.

## Che cosa NON è a posto / non provato

- Le miniature sono scelte a occhio sulle tavole esistenti: alcune sono meno chiare di altre (Capo Bon è una nave in mare, Il cielo, il fiume una piazza; La moneta è un denario su fondo nero, 12 KB dopo aver scelto una qualità bassa); chi conosce le tavole può scegliere meglio (basta cambiare una riga di `mini.py`).
- L'ordine delle schede è quello di `INFO` (roma, moneta, navi…), non quello della storia: da riordinare (ad esempio con `ORDINE`) se si vuole.
- Il numero dei quadri non compare in un'etichetta propria: resta quello che dice `d.invito` («Guarda i 13 quadri»), perché solo le nuove infografiche hanno l'elenco `quadri`. L'avevo provato nell'occhiello («· 11 quadri»), ma andava a capo sul telefono, quindi tolto.
- Non provato: telefono vero, Safari, Firefox; scorrimento con la tastiera (solo Tab); lettori di schermo (la fila ha `role="list"` e le frecce hanno `aria-label`, ma non l'ho ascoltato); più di 4 infografiche in una tappa (nessuna oggi: la prova a 5 e 6 va rifatta quando ci saranno le nuove).
- Nella fila le frecce sono nascoste quando tutte le schede stanno nel riquadro: a 1280 le schede da 300 px sono due-tre per volta, quindi con 3 voci possono comparire senza servire; da guardare.
