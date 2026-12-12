# I vuoti della città, passo 1: la carta dei vuoti (sola misura)

12 dicembre 2026, sera. Consegna `src/prove/consegne/consegna-vuoti-1-carta-misura.md`. Nessun file servito toccato, nessun file di `src/collaudo/` toccato. Strumenti, esiti, carte e vedute in `src/prove/gvuoti/` (fuori dal repository).

## Stato trovato

- Commit `df576ba`, albero pulito all'inizio. Nella pagina: `RM.isolati` 2.382 case (`RM.contaCase` 670 + 294 + 626 + 98 + 289 + 405), 23 lotti tolti dalle esclusioni tarde (`RM.isolatiTolti`), 543 zone in `RM.zone` (261 con `dal`, 44 tarde), 47 vie in `RM.STRADE`.
- Ultima scheda di `da-guardare.md`: 170 (confermata). Ultima riserva (1123) e conteggi di `js/dati.js` NON ricontati: non servivano alla misura.
- La ripresa del ciclo dei lotti (sotto) ridà esattamente le case della pagina: 2.405 lotti riusciti = 2.382 case + 23 tolti, nessun lotto riuscito senza casa.

## Metodo

1. **Griglia**: celle di 10 m (1 unità) da x −200 a 280 e z −228 a 220; si tengono quelle col centro dentro `RM.dentroMura` (anche nel 235: il tracciato aureliano). 126.331 celle, 1.263 ha.
2. **Classi**, in quest'ordine di precedenza, sul centro della cella:
   - fiume: `RM.distFiume` < 5,6 (la mezza larghezza scritta in `js/base.js`, riga 831); riva: < 9,5 (la soglia di `libero()`);
   - monumento: una ripresa dall'alto ortografica della scena (2 pixel per cella, cella piena se almeno metà dei pixel) di tutti gli oggetti che non sono suolo, vie, case, vita, scene: monumenti, mura, acquedotti, ponti, chiese, ciascuno con la visibilità e il `drawRange` dell'anno (`RM_pagina.anno`), materiale bianco senza nebbia;
   - casa: il rettangolo di ogni `RM.isolati` presente nell'anno (stessa regola di `RM.caseIn`: demolita se `via` è passato, il Borgo solo dopo `nasce`); «abitata» o «lasciata o in rovina» col rango e la soglia di `RM.caseIn`;
   - via: `RM.campoStrade(x,z).e < .01`; vicolo: le linee `RM.vicoliLinee` (stessa prova di `RM.accessiCerca`); piazza: `RM.piazze.dentro`;
   - horti: i cerchi di `RM.HORTI`; prato: `RM.PRATI`;
   - **terreno nudo**: tutto il resto. Se la cella sta nella zona (`RM.zone`, `dZona <= r`) di un monumento che nell'anno deve ancora sorgere (in `RM_DATI.MONUMENTI` tutte le voci fino all'anno sono `assente` e ne segue una che non lo è), la classe è «zona di monumento futuro senza case» (K); un monumento raso (Castra Praetoria dopo il 312) NON fa K.
3. **Il perché di ogni lotto**: il ciclo che genera i lotti (`js/citta.js` righe 128-155) è riletto dalla pagina e rifatto identico, con un registro al posto dei `continue`: per ogni punto della griglia di ogni quartiere si sa se è nato (`ok`), o perché no: bordo delle mura (`bordo<3.5`, riga 138), densità (`rnd()>dens`, riga 138), `libero()` (riga 76: fiume < 9,5, via prima < 2,5, `SENZA_CASE`, zona senza `dal`, horti, acquedotto), pendio (riga 140), casa sulla via anche stretta (riga 152), esclusione tarda (`TOLTI`, righe 213-240). Ogni cella nuda prende il motivo del lotto in cui cade (quartiere più vicino, coordinate della sua griglia girata, passo 5,6).
4. **Causa della cella nuda**: (a) zona di un monumento costruito più larga del suo ingombro (lotto scartato da una zona senza `dal`, o case tolte per un monumento poi costruito); (b) cantiere: zona di monumento futuro, o case tolte da `via` prima che il monumento sorga; (c) scartato da mura, fiume, via, acquedotto, pendio, `SENZA_CASE`, casa sulla via, esclusione tarda; (d) densità (lotto scartato a caso) o nessun lotto; (e) margine degli horti; «spazio fra le case» (g): la cella sta in un lotto riuscito, la casa c'è ma non arriva fin lì; (f) non capito.
5. **Macchie**: del terreno nudo (N e K) si tiene ciò che regge un quadrato di 50 x 50 m tutto vuoto, poi lo si riallarga di 20 m (apertura); le parti unite da otto vicini con almeno 50 celle (0,5 ha) sono i «vuoti». Così le strisce fra le case (10-40 m) non uniscono tutta la città in una macchia sola; restano fuori e si contano a parte.
6. Numeri: nel 300 per superficie; nel 235 e nel 410 una macchia prende il numero del 300 con cui si sovrappone almeno per il 30%, altrimenti «235-k», «410-k» (`esiti/numeri.json`).

### Dove il metodo può sbagliare

- La ripresa dall'alto disegna la geometria senza gli shader: ciò che uno shader abbassa o fa crollare (rovina dei monumenti, `RM.matRovina`) conta intero. Per 235, 300 e 410 conta poco; nel 550 e nell'800 i monumenti sono sovrastimati.
- Muri sottili (mura aureliane, recinti, acquedotti larghi meno di 5 m) cadono spesso sotto la metà della cella e restano «nudi» o «via»: lungo le mura qualche ettaro di «nudo» è in realtà muro.
- Le case contano solo nel loro rettangolo: portici, balconi, cortili dentro la casa sono «casa». Gli alberi non contano (un prato alberato resta nudo).
- La regione viene dalla pianta di `js/citta.js` (`PIANTA_REG`, celle di 40 m): 34 ha dentro le mura restano senza regione (bordi).
- Il terrapieno dei monumenti (`RM.ripianiMon`) e i piani fermi sono suolo: contano come nudi se il monumento non li copre.
- La soglia 50 x 50 m sceglie che cosa è «macchia»: con 30 m le macchie sarebbero di più e più grandi; il nudo totale non cambia.

## Le cifre

### Classi per anno (ettari dentro le mura)

| anno | case abitate | case lasciate o in rovina | monumenti | vie, vicoli, piazze | horti e prati | fiume e riva | zona di monumento futuro senza case | terreno nudo | di cui nelle macchie |
|---|---|---|---|---|---|---|---|---|---|
| 235 | 403 | 0 | 117 | 82 | 42 | 43 | 24 | 552 | 211 |
| 300 | 392 | 0 | 122 | 82 | 42 | 43 | 30 | 552 | 222 |
| 410 | 385 | 3 | 131 | 81 | 42 | 43 | 2 | 576 | 225 |
| 550 | 31 | 352 | 132 | 81 | 42 | 43 | 0 | 583 | 237 |
| 800 | 25 | 355 | 130 | 81 | 43 | 43 | 0 | 586 | 241 |

Il dato che conta di più: **dentro le mura il terreno nudo è il 46% della superficie, le case il 31%**. Solo 222 ha del nudo stanno in macchie di mezzo ettaro; gli altri 330 sono strisce larghe 10-30 m fra le case e lungo le vie (nel 300: 271 ha toccano subito una casa, una via o un monumento, 42 ha stanno in strisce di circa 30 m). Di quelle strisce: 134 ha sono spazio attorno alle case dei lotti riusciti, 100 ha margini scartati (soprattutto i 25 m dall'asse delle vie prime, il bordo delle mura, il fiume), 52 ha lotti scartati dalla densità, 27 ha bordi delle zone dei monumenti.

### Lotti dentro le mura (i punti della griglia dei quartieri)

4.021 punti: 2.013 case nate (più 23 tolte dalle esclusioni tarde); scartati: 581 densità, 419 zone di monumenti (molte giuste: sotto l'ingombro), 347 via prima a meno di 25 m, 213 bordo delle mura (35 m), 116 horti, 90 acquedotti, 87 fiume, 76 casa sulla via anche stretta, 47 pendio, 9 `SENZA_CASE`. Le zone che scartano più lotti: zone «libere» senza nome 91, fori 48, castrapretorio 32, traiano 30, pompeo 22, colosseo 22, palatino 18, horreagalbae 13, tempioclaudio 12, testaccio 12, pantheon 10, balbo 10.

### Per regione

| regione | ettari | costruito 235 / 300 / 410 / 800 | nudo 235 / 300 / 410 / 800 | nudo nelle macchie 300 (ha) | case 300 | case per ha 300 | insulae per ha (Cataloghi) | insulae per casa |
|---|---|---|---|---|---|---|---|---|
| (nessuna) | 34 | 4% / 11% / 11% / 11% | 35% / 29% / 29% / 29% | 2,9 | 0 | 0,0 |  |  |
| I | 36 | 53% / 53% / 53% / 51% | 38% / 37% / 37% / 39% | 0,9 | 83 | 2,3 | 84 | 37 |
| II | 62 | 43% / 43% / 41% / 41% | 48% / 48% / 50% / 51% | 8,3 | 113 | 1,8 | 55 | 30 |
| III | 64 | 56% / 56% / 56% / 54% | 37% / 37% / 37% / 39% | 5,4 | 90 | 1,4 | 43 | 30 |
| IV | 56 | 54% / 54% / 53% / 51% | 36% / 36% / 36% / 39% | 2,1 | 117 | 2,1 | 46 | 22 |
| V | 164 | 37% / 37% / 37% / 36% | 47% / 47% / 47% / 48% | 25,8 | 287 | 1,8 | 24 | 14 |
| VI | 215 | 35% / 31% / 35% / 35% | 52% / 55% / 52% / 52% | 63,1 | 294 | 1,4 | 15 | 11 |
| VII | 79 | 51% / 50% / 50% / 49% | 32% / 33% / 33% / 34% | 2,8 | 167 | 2,1 | 52 | 25 |
| VIII | 40 | 42% / 42% / 41% / 41% | 52% / 52% / 52% / 52% | 9,0 | 33 | 0,8 | 89 | 109 |
| IX | 165 | 39% / 39% / 39% / 38% | 49% / 49% / 50% / 50% | 35,3 | 209 | 1,3 | 16 | 13 |
| X | 28 | 59% / 59% / 59% / 58% | 36% / 36% / 36% / 37% | 1,7 | 9 | 0,3 | 99 | 304 |
| XI | 42 | 54% / 54% / 54% / 54% | 33% / 33% / 33% / 34% | 4,7 | 56 | 1,3 | 63 | 47 |
| XII | 80 | 44% / 44% / 44% / 43% | 51% / 51% / 51% / 52% | 19,5 | 116 | 1,4 | 30 | 21 |
| XIII | 112 | 36% / 36% / 36% / 35% | 54% / 54% / 54% / 55% | 31,6 | 164 | 1,5 | 22 | 15 |
| XIV | 85 | 42% / 42% / 41% / 42% | 41% / 40% / 41% / 41% | 8,6 | 162 | 1,9 | 49 | 26 |
| tutte | 1263 | 41% / 41% / 41% / 40% | 46% / 46% / 46% / 46% | 222,0 | 1.900 | 1,5 | 37 | 25 |

«Costruito» = case + monumenti; «nudo» = terreno nudo + zona di monumento futuro senza case. Le insulae per ettaro sono quelle già scritte nel commento di `FITTEZZA` (`js/citta.js` riga 127; tabella e riserve in `src/testi/regioni-fonti.md`, sezione 6): i numeri dei Cataloghi non contano palazzi (forse unità d'affitto) e VIII e X non reggono il confronto. Letto con quella riserva: il modello segue l'ordine dei Cataloghi (più case per ettaro in I, IV, VII, XIV; meno in VI, IX, XIII), ma il nudo più alto sta proprio nelle regioni a bassa densità (VI, XIII, VIII, XII, IX, II, V: 47-55%), dove la densità scarta più lotti. La VI nel 300 sale dal 52 al 55% di nudo per il cantiere di Diocleziano.

### Ettari delle macchie per causa (cella per cella)

| anno | (a) zona più larga | (b) cantiere o case tolte | (c) scartati da libero, pendio, mura | (d) densità o nessun lotto | (e) aperto noto | spazio fra le case | (f) non capito |
|---|---|---|---|---|---|---|---|
| 235 | 36,9 | 1,2 | 74,4 | 81,3 | 1,7 | 15,6 | 0,0 |
| 300 | 36,9 | 14,1 | 71,0 | 83,0 | 1,7 | 15,4 | 0,0 |
| 410 | 52,5 | 0,0 | 72,8 | 82,6 | 1,7 | 15,5 | 0,0 |
| 550 | 54,0 | 0,0 | 79,3 | 85,4 | 1,7 | 16,3 | 0,0 |
| 800 | 56,8 | 0,0 | 80,1 | 86,6 | 1,7 | 16,2 | 0,0 |

Nel 300, le voci più grandi dentro le macchie (ettari): densità 77,2; bordo delle mura 18,9; acquedotto 17,5; via a meno di 25 m 16,8; spazio fra le case 14,9; case tolte per il cantiere di Diocleziano 13,8; pendio 9,2; nessun lotto 5,7; casa sulla via 4,7; zone dei fori 2,9, di Caracalla (case tolte) 2,7, di Pompeo 2,5, dei Castra 2,2, del Colosseo 2,0, di Giove 2,0; esclusione tarda 1,8; `SENZA_CASE` 1,8.

## Cause nel codice

- (d) **densità**, `js/citta.js` riga 137-138: `dens=min(1,(.95-.28*sfuma(150,290,centro))*(.55+.45*F)+.3*sub)` (sul Palatino ×0,55), poi `rnd()>dens` scarta il lotto. Con `F` di `FITTEZZA` a 0,6 (VI, IX) e lontano dal centro `dens` scende verso 0,55-0,6: quasi metà dei lotti non nasce. 581 lotti dentro le mura.
- (c) **via**, riga 77: `distPrime(x,z)<2.5` scarta il lotto il cui CENTRO sta a meno di 25 m dall'asse di una via prima; la griglia dei quartieri non è allineata alle vie, quindi la prima fila di case sta fra 25 e 81 m dall'asse e fra la via e la casa resta una striscia nuda fino a circa 35 m (347 lotti). Più la riga 152: la casa che tocca la via anche ristretta a 0,78 non nasce (76).
- (c) **bordo delle mura**, riga 138: `bordo<3.5` (35 m dalla linea delle mura) scarta 213 lotti; l'allargamento si ferma a 2 unità dalle mura (riga 174).
- (c) **acquedotti**, riga 82: `abs(x-q.x)<6 && hypot(x-q.x,z-q.z)<3.5+q.len*.25` attorno a ogni campata di `RM.campateAcquedotti`: una fascia di circa 35-50 m per parte (90 lotti), più `len*.5+.8` nell'allargamento (riga 177).
- (c) **fiume**, riga 77: `distFiume<9.5` (95 m dall'asse, cioè circa 40 m oltre la riva disegnata); allargamento a 7,5 (riga 174).
- (c) **pendio**, riga 140: più di 2,2 unità (22 m) di dislivello fra cinque punti a 19 m dal centro.
- (c) **`SENZA_CASE`**, riga 75; **esclusioni tarde** (`TOLTI`), righe 213-240.
- (a) **zone**, riga 80: ogni zona senza `dal` scarta i lotti col centro entro `r + t + 2,4`; le zone nascono in `js/monumenti.js` righe 6493-6503 (campi `zone`, `libere`, `lunga` delle voci di `M`); `libere` non ha `mon` (le ho attribuite al monumento più vicino); le chiese le aggiungono in `js/nuclei.js` righe 196-198.
- (b) **cantiere**, `js/monumenti.js` riga 6494: `dal` = anno di `CANTIERI` − 1 o otto anni prima della costruzione; fino a `dal` sul sito ci sono case (`libero()` restituisce l'anno), poi la casa ha `via` e sparisce (`RM.caseIn`, riga 2022).
- (e) **horti**, riga 81: `q[2]+1` attorno ai cerchi di `RM.HORTI`.
- Nessuna cella «non capito» e nessuna «nessun quartiere» vero: le 21 griglie (`QUARTIERI`, riga 43) coprono tutta la città; «nessun lotto» (5,7 ha) sono celle a mezza strada fra due griglie girate.

## L'elenco dei vuoti

### Nel 300, macchie di almeno 1 ha (64 su 142; le altre 78, fra 0,5 e 1 ha, in `src/prove/gvuoti/tabelle.md`)

Centro in coordinate di scena (1 = 10 m). Cause: quota delle celle (sopra il 10%). «Via»: celle del bordo che toccano una via. Vicini: monumenti col centro entro il raggio della macchia più 200 m, distanza dal centro della macchia.

| n | centro x, z | ha | regione | cause | dettagli | via | vicini |
|---|---|---|---|---|---|---|---|
| 1 | 101, -120 | 25,2 | VI | b 55%, d 32%, c 12% | case tolte, cantiere: diocleziano; densità | 114 | diocleziano 21m, portaviminale 299m, servianetermini 384m |
| 2 | 204, 39 | 8,0 | V | c 67%, d 28% | acquedotto; densità | 18 | marcoaureliolat 304m, triclinioleone 310m, hortispeiveteris 332m |
| 3 | 14, -61 | 6,4 | VI | d 50%, c 40% | densità; pendio | 18 | termecostantino 53m, dioscuri 112m, mercatitraiano 320m |
| 4 | -53, 115 | 5,7 | XIII | d 69%, g 16%, c 15% | densità; spazio fra le case | 18 | sabina 271m, ponteprobo 319m, servianeaventino 372m |
| 5 | -26, -4 | 5,7 | VIII | a 47%, c 44% | zona: giove; pendio | 31 | giove 48m, iunomoneta 114m, tabularium 115m |
| 6 | -92, -39 | 4,5 | IX | a 57%, d 35% | zona: pompeo; densità | 15 | pompeo 89m, odeon 135m, argentina 232m |
| 7 | 119, 202 | 4,3 | XII | c 73%, d 21% | acquedotto; densità | 15 | antoniniano 25m, sepolcroscipioni 202m |
| 8 | 80, 182 | 3,9 | XII | c 62%, d 25%, g 10% | acquedotto; densità | 0 | caracalla 378m |
| 9 | -54, -83 | 3,8 | IX | d 45%, c 25%, a 24% | densità; casa sulla via | 31 | tempioadriano 57m, obeliscomacuteo 119m, marcoaurelio 120m |
| 10 | -160, 36 | 3,6 | XIV | c 89% | acquedotto; via (2,5) | 31 |  |
| 11 | -82, -62 | 3,4 | IX | a 71%, d 26% | zona: pantheon; densità | 0 | pantheon 133m, odeon 165m, termenerone 172m |
| 12 | 41, 134 | 3,3 | XII | c 35%, a 34%, d 28% | pendio; zona (case tolte): caracalla | 0 | caracalla 256m |
| 13 | -102, 161 | 3,3 | XIII | a 57%, d 30% | zona: horreaseiana; densità | 9 | horreaseiana 73m, horreagalbae 199m, testaccio 301m |
| 14 | -29, 90 | 3,2 | XIII | d 49%, c 43% | densità; pendio | 7 | sabina 172m, circo 342m, obeliscoflaminio 342m |
| 15 | -57, 160 | 2,9 | XIII | d 64%, c 20%, g 16% | densità; spazio fra le case | 14 | piramide 272m, horreagalbae 314m |
| 16 | -55, -26 | 2,9 | IX | a 71%, d 26% | zona: balbo; densità | 0 | balbo 74m, argentina 163m, ottavia 201m |
| 17 | 237, 1 | 2,8 | V | d 47%, c 40% | densità; acquedotto | 13 | eurisace 161m, hortiliciniani 200m, minervamedica 240m |
| 18 | 145, -163 | 2,7 | VI | d 67%, c 15% | densità; bordo delle mura | 0 |  |
| 19 | 167, -124 | 2,5 | VI | d 65%, a 14%, g 12% | densità; zona: castrapretorio | 0 | castrapretorio 347m |
| 20 | -75, 132 | 2,4 | XIII | d 56%, a 34% | densità; zona: emporio | 6 | emporio 142m, marmorata 142m, horreagalbae 207m |
| 21 | -17, 171 | 2,4 | XIII | d 50%, c 35%, g 15% | densità; bordo delle mura | 0 | piramide 212m |
| 22 | -56, -99 | 2,4 | IX | d 62%, a 14%, c 13%, g 11% | densità; zona: orologio | 33 | orologio 100m, colonnamarco 131m, marcoaurelio 145m |
| 23 | 106, -172 | 2,3 | VI | d 68%, c 18%, e 11% | densità; via (2,5) | 23 | hortisallustiani 263m, sepolcrosulpicio 307m |
| 24 | -189, 42 | 2,3 | XIV | c 99% | acquedotto; bordo delle mura | 16 |  |
| 25 | 7, -155 | 2,3 | VI | d 69%, c 14%, g 14% | densità; bordo delle mura | 0 | hortiluculliani 195m |
| 26 | -106, -94 | 2,3 | IX | d 63%, g 13%, c 13%, a 11% | densità; spazio fra le case | 23 | domiziano 218m, termenerone 273m |
| 27 | 123, -160 | 2,3 | VI | d 73%, g 16%, c 11% | densità; spazio fra le case | 6 |  |
| 28 | 27, 91 | 2,1 | XI | a 72%, d 17% | zona: settizodio; densità | 5 | settizodio 139m, obelisco357 295m, circo 330m |
| 29 | -77, 159 | 1,9 | XIII | d 46%, a 23%, g 21%, c 10% | densità; zona: horreagalbae | 3 | horreagalbae 129m, testaccio 266m, emporio 284m |
| 30 | 63, -198 | 1,9 | VI | d 52%, c 41% | densità; bordo delle mura | 0 | obeliscosallustiano 192m |
| 31 | -91, -17 | 1,8 | IX | d 49%, a 33%, c 14% | densità; zona: pompeo | 17 | pompeo 142m, arcovalentiniano 217m, argentina 247m |
| 32 | -70, -171 | 1,7 | IX | d 65%, c 30% | densità; via (2,5) | 16 | augusto 201m, obeliscomausoleo2 250m |
| 33 | 63, -1 | 1,7 | III | a 95% | zona: tito; zona: traiano | 0 | tito 119m, colosso 248m, traiano 256m |
| 34 | -15, -178 | 1,7 | VI | c 75%, d 18% | bordo delle mura; pendio | 0 | hortiacilii 263m |
| 35 | 55, -182 | 1,6 | VI | d 70%, a 15%, g 12% | densità; nessun lotto | 0 | obeliscosallustiano 37m, hortisallustiani 293m |
| 36 | 50, -136 | 1,6 | VI | d 88%, g 12% | densità; spazio fra le case | 0 |  |
| 37 | -148, -79 | 1,6 | IX | d 80%, c 10% | densità; nessun lotto | 21 | arcograziano 170m, ponteelio 268m |
| 38 | -28, 50 | 1,6 | XI | c 50%, a 49% | via (2,5); zona: foroboario | 21 | ercolevincitore 122m, foroboario 129m, portuno 159m |
| 39 | -77, 202 | 1,6 | XIII | d 41%, c 32%, a 19% | densità; bordo delle mura | 0 | testaccio 184m |
| 40 | 52, 56 | 1,5 | IV | c 39%, d 35%, a 24% | zona: tempioclaudio; densità | 0 | tempioclaudio 143m, arcocostantino 267m |
| 41 | -64, -150 | 1,5 | IX | a 47%, c 39%, d 13% | zona: augusto; via (2,5) | 25 | obeliscomausoleo2 97m, augusto 99m |
| 42 | 195, -142 | 1,4 | VI | c 50%, a 45% | bordo delle mura; zona: castrapretorio | 0 | castrapretorio 212m |
| 43 | 162, 25 | 1,4 | V | d 65%, c 18%, g 17% | densità; nessun lotto | 8 |  |
| 44 | 48, -115 | 1,3 | VI | d 68%, c 25% | densità; via (2,5) | 10 |  |
| 45 | 217, -28 | 1,3 | V | c 68%, d 25% | acquedotto; densità | 0 | minervamedica 125m, hortiliciniani 178m |
| 46 | 50, 38 | 1,3 | IV | a 78%, c 12% | zona: colosseo; via (2,5) | 8 | arcocostantino 92m, metasudans 108m, colosseo 133m |
| 47 | 96, 79 | 1,3 | II | c 72%, d 20% | via (2,5); nessun lotto | 14 | stefano 89m, dolabella 146m, castraperegrina 179m |
| 48 | -18, 153 | 1,3 | XIII | d 84%, g 16% | densità; nessun lotto | 0 | servianeaventino 182m |
| 49 | 53, 189 | 1,3 | XII | c 74%, d 17% | bordo delle mura; densità | 0 |  |
| 50 | -94, -201 | 1,2 | IX | c 67%, d 27% | bordo delle mura; densità | 0 |  |
| 51 | 53, 13 | 1,2 | III | a 95% | zona: colosseo; spazio fra le case | 0 | colosso 74m, colosseo 132m, tito 157m |
| 52 | -53, -114 | 1,1 | IX | c 37%, d 30%, a 24% | via (2,5); densità | 10 | arcoportogallo 59m, orologio 68m, arapacis 69m |
| 53 | 163, -168 | 1,1 | VI | d 55%, a 30%, c 15% | densità; zona: castrapretorio | 0 | castrapretorio 199m |
| 54 | -100, 134 | 1,1 | XIII | a 74%, c 19% | zona: emporio; zona: horreaseiana | 0 | emporio 100m, marmorata 100m |
| 55 | 80, 63 | 1,1 | II | c 66%, a 27% | pendio; zona: tempioclaudio | 2 | dolabella 135m, tempioclaudio 198m |
| 56 | 114, -194 | 1,1 | VI | d 58%, c 40% | densità; bordo delle mura | 9 | sepolcrosulpicio 119m |
| 57 | -105, 190 | 1,1 | XIII | d 78%, g 16% | densità; spazio fra le case | 0 | testaccio 227m |
| 58 | 86, -190 | 1,1 | VI | d 68%, e 20%, g 12% | densità; margine degli horti | 0 | hortisallustiani 235m |
| 59 | 20, -24 | 1,1 | VIII | a 67%, c 31% | zona: fori; via (2,5) | 16 | foroaugusto 102m, foronerva 178m |
| 60 | 79, 17 | 1,1 | III | c 48%, d 35%, a 17% | via (2,5); densità | 8 | ludusmagnus 106m, tito 127m |
| 61 | 201, -63 | 1,1 | V | c 89%, g 11% | bordo delle mura; acquedotto | 3 |  |
| 62 | 54, -153 | 1,1 | VI | d 80%, g 20% | densità; spazio fra le case | 0 |  |
| 63 | 36, 171 | 1,1 | XII | c 92% | bordo delle mura; spazio fra le case | 0 |  |
| 64 | -92, 210 | 1,1 | XIII | c 55%, d 27%, g 18% | bordo delle mura; densità | 0 | testaccio 275m |

### Del 235 e del 410, che nel 300 non ci sono

| n | centro x, z | ha | causa | dettagli |
|---|---|---|---|---|
| 235-1 | 103, 211 | 1,2 | c | bordo delle mura (lato sud, presso porta Appia) |
| 235-2 | 26, -186 | 0,6 | c | bordo delle mura |
| 235-3 | -185, 55 | 0,6 | c | bordo delle mura, via |
| 235-4 | 189, -86 | 0,6 | d, c | densità, bordo delle mura |
| 410-1 | 174, -153 | 20,7 | a, d | zona dei Castra Praetoria rasi (897 celle) più i lotti scartati a caso attorno; vi confluiscono le macchie 18, 19, 42, 53, 85, 87 del 300 |
| 410-2 | 174, 78 | 2,4 | c, a | bordo delle mura; case tolte per il Laterano |
| 410-3 | 104, 37 | 0,9 | c, a | case tolte per i Castra Misenatium; casa sulla via |
| 410-4 | -11, 48 | 0,7 | a | case tolte per l'arco di Giano; zona del circo |
| 410-5 | -114, -51 | 0,6 | a | case tolte per l'odeon |
| 410-6 | 35, 7 | 0,6 | c, a | pendio; case tolte per Massenzio |

Nel 235 le macchie del 300 ci sono tutte (la 1, Diocleziano, è a pezzi: lì nel 235 ci sono case con lotti scartati dalla densità). Nel 410 la 1 si spezza in strisce rosse attorno alle terme: la zona del monumento è più larga del suo ingombro.

**Il progetto ha già una fonte che dice**: per la 1, che sul sito di Diocleziano le case furono comprate e abbattute (iscrizione dedicatoria, commento di `js/citta.js` righe 61-62): il cantiere nel 300 è vero, il terreno nudo e piatto no; per la 410-1, `src/testi/topografia-fonti.md` righe 891-949 (Castra Praetoria, dentro: caserme, edifici scavati 1960-66; LTUR, «In età bizantina (VI sec.) il recinto fu in parte restaurato»): che cosa ci fosse dentro dopo il 312 non è scritto; per la 5, `topografia-fonti.md` riga 2137 (area Capitolina, ingresso a sud-est). Per le altre non ho trovato nulla di scritto nel progetto (cercato: `topografia-fonti.md` per Castra, area Capitolina, Campo Marzio; commenti di `js/citta.js`).

## Le carte

`src/prove/gvuoti/carta-235.png`, `carta-300.png`, `carta-410.png` (in più `carta-550.png` e `carta-800.png`, per confronto). Guardate tutte e tre. Colori pieni per classe; dentro le macchie ogni cella ha il colore della sua causa (rosso a, arancio b, viola c, rosa d, verde e, azzurro spazio fra le case); fuori dalle macchie il nudo è appena tinto della sua causa; linee nere sottili: regioni; numeri delle macchie.

Si legge a colpo d'occhio: il rosa (densità) sparso nella VI, V, IX, XIII, XII; il viola lungo le mura, lungo gli acquedotti (Claudia nella V, Antoniniano nella XII, l'acquedotto di Trastevere nella XIV) e lungo le vie; il rosso attorno a Pompeo, Balbo, Pantheon, Capitolium, horrea dell'Aventino, Settizodio, Colosseo, Tito; l'arancio del cantiere di Diocleziano nel 300; il rosso dei Castra rasi nel 410.

## Le vedute (guardate tutte; fogli 2 x 2 in `src/prove/gvuoti/fogli/`, immagini intere in `vedute/`)

Punteggio di visibilità per scegliere i dieci: ettari × (1 + 2·e^(−distanza dal Foro / 1.200 m)) + celle di bordo su via / 20 (`esiti/visibilita.json`). I dieci: 1, 5, 3, 2, 4, 6, 9, 10, 14, 11. Camera dall'alto: da 260 a 1.200 m sopra, a sud della macchia. Camera da terra: 4 m sopra il suolo; prima prova sulla via più vicina (`v*-terra`), seconda su una cella di via o vicolo senza case o monumenti attorno e con la vista libera fino alla macchia (`t*`).

- **1** (Diocleziano, 25 ha). 300 dall'alto (`v1-alto-300`): un ovale di terra battuta senza nulla, fra case fitte; nessun segno di cantiere. 300 da terra (`t1-300`, `v1-terra-300`): una piana di sabbia larga centinaia di metri fino agli horti Sallustiani all'orizzonte. 800: le terme in piedi; da terra (`t1-800`) prato verde fino al recinto. (`v1-terra-800`: camera dentro il muro del recinto, non vale.)
- **5** (Capitolium, 5,7 ha). Dall'alto: la cima del Campidoglio attorno al tempio di Giove è terra nuda, come il pendio verso il Foro; 800 uguale, più case in rovina. Da terra (`v5-terra-300`): via lastricata e a destra il fianco del colle nudo. (`t5-300`, `t5-800`: camera dentro una forma scura, non valgono.)
- **3** (sotto le terme di Costantino, 6,4 ha). Dall'alto: un catino di terra con una sola casetta, fra case fitte. Da terra (`t3-300`): un dosso di terra nuda alto quanto le case, dietro un portico; 800: lo stesso dosso a prato con le terme in cima. (`v3-terra`: camera dentro il pendio.)
- **2** (Claudia presso il Sessorio, 8 ha). Dall'alto: una fascia di terra larga quanto un isolato lungo i due lati dell'acquedotto, case rade. Da terra (`t2-300`): sotto le arcate terra battuta, case basse lontane a 100-200 m; 800 a prato. (`v2-terra-300`: dentro una casa; `v2-terra-800`: l'acquedotto e cumuli, vale per l'800.)
- **4** (Aventino, 5,7 ha). Dall'alto: case sparse su terra nuda, larghe radure. Da terra (`t4-300`): una piazza di terra di 100 m prima delle case; 800 a prato con ruderi.
- **6** (presso Pompeo, 4,5 ha). Dall'alto: case rade fra Pompeo, l'odeon e Agrippa, molta terra fra l'una e l'altra. Da terra (`t6-300`): la cavea di Pompeo a destra e davanti un grande spiazzo di terra fino alle case.
- **9** (tempio di Adriano, 3,8 ha). Dall'alto: attorno al tempio di Adriano e alla colonna di Marco tre o quattro case su un campo di terra fra vie larghe. Da terra (`t9-300`): il tempio su uno spiazzo nudo, le case a 100 m.
- **10** (Trastevere, 3,6 ha). Dall'alto: una striscia di terra lungo l'acquedotto con poche case. Da terra (`t10-300`): la via sale verso porta Aurelia fra un pendio nudo a sinistra e case a destra, tutte arretrate.
- **14** (Aventino nord, 3,2 ha). Dall'alto: terra con case sparse fra le vie. Da terra (`t14-300`): uno spiazzo di terra in salita, case a 100 m.
- **11** (fra Pantheon, odeon e stadio, 3,4 ha). Dall'alto: case isolate su terra fra i grandi monumenti del Campo Marzio. Da terra: nessuna via libera trovata dalla seconda prova; `v11-terra-300` è dentro il portico dei Saepta (vale solo a dire che lì le vie corrono fra monumenti).

## Le sei vie da terra (300 e 800)

- **Via Lata** (`via-vialata`): 300, a destra un portico continuo e caseggiati, a sinistra case arretrate con uno spiazzo; buona. 800: l'arco, a destra case altomedievali in fila, a sinistra ruderi; la via si legge.
- **Clivo Suburano, Suburra** (`via2-suburra`; la prima prova `via-suburra` è a ridosso di una casa): 300, a destra case quasi continue, a sinistra una striscia di terra di 30-50 m prima delle case; per il quartiere più fitto di Roma è largo. 800: ruderi e prato su tutti e due i lati.
- **Alta Semita** (`via2-altasemita`, `via-altasemita`): 300, caseggiati staccati con terra fra l'uno e l'altro e davanti alla via; 800: ruderi isolati su prato, cumuli.
- **Vico Patrizio** (`via-patricius`): 300, case continue sui due lati ma arretrate di 20-30 m: la via corre fra due fasce di terra; 800: sentiero nel prato fra ruderi.
- **Via Appia dentro porta** (`via-appia`): 300, a sinistra case in fila, a destra un lungo muro di monumento (Caracalla); fra via e case una fascia di terra. 800: prato, chiese, ruderi.
- **Via Aurelia in Trastevere** (`via-aurelia`): 300, case su tutti e due i lati con fasce di terra; la via sale a porta Aurelia. 800: camera dentro un edificio, non vale (la seconda prova non ha trovato una cella libera nel 300 e nell'800 insieme).

In comune: lungo le vie le case non arrivano al ciglio; resta quasi sempre una fascia di terra di 20-40 m. È l'effetto della soglia di 25 m dall'asse delle vie prime (riga 77) sommato alla griglia girata dei quartieri.

## La proposta dei passi

Ordinata per quanto si vede (dalla vista d'insieme, dal centro, da terra). Le stime delle case sono grossolane (superficie / 0,3 ha per lotto, o conto dei lotti scartati) e da rifare nella consegna.

| ord. | vuoto | causa | che cosa servirebbe | case in più (stima) | rischi |
|---|---|---|---|---|---|
| 1 | Le fasce di terra lungo TUTTE le vie (da terra si vede ovunque; 347 + 76 lotti scartati) | c, riga 77 e 152 | case o botteghe a filo della via nella fascia fra la via e il primo lotto: lotti nuovi aggiunti DOPO i ranghi, come le esclusioni tarde ma al contrario, col rango preso da un vicino; oppure soglia più bassa con la casa girata sulla via. Prima: fonte sulle fronti continue (pianta marmorea, Ostia: già in `vita-roma-fonti.md`, «Le case, riviste sulle fonti») | 200-350 | rango d'abbandono (riserva 913) se i lotti entrano nel ciclo; `gente` del collaudo; vicoli e piazze da rifare; portici delle case |
| 2 | Densità: 1 (in parte), 3, 4, 9, 14, 15, 18-27, 29-32, 35-37, 43, 44, 48, 56-58, 62 (77 ha nelle macchie, 581 lotti) | d, righe 137-138 | rivedere la soglia `dens` nelle regioni a bassa `FITTEZZA`, oppure riempire i lotti scartati con case basse, orti murati o giardini di domus (non case a rango); prima: che cosa c'era nelle regioni VI, V, IX, XIII (horti, domus, campi) | 150-300 | come sopra (913); il peso delle regioni dichiarato in `regioni-fonti.md` |
| 3 | 1 Diocleziano nel 300 (25 ha, la macchia più grande e visibile) | b | il cantiere visibile dal 298 al 305 (recinto e corpo che salgono, impalcature, terra smossa) invece della piana nuda; oppure le case fino a un anno più tardo | 0 (scena di cantiere) | scene sul percorso; `CANTIERI`; anni d'abbandono se cambia `dal` |
| 4 | Zone più larghe dell'ingombro: 5 Capitolium, 6 e 31 Pompeo, 11 Pantheon e odeon, 16 Balbo, 13, 20, 29, 54 horrea dell'Aventino, 28 Settizodio, 33 Tito, 46 e 51 Colosseo, 38 foro Boario, 41 Augusto, 59 fori (37 ha) | a, `js/monumenti.js` 6493-6503 | stringere monumento per monumento `zone` e `libere` al loro ingombro (le zone con `h` spianano il terreno: per quelle va usato `fermo`, non stretta la zona); per il Capitolium prima la fonte (area Capitolina, pendii) | 60-100 | `RM.h` e tenuta delle case vicine se una zona con `h` cambia; ranghi (913); `PIANTA_REG` no |
| 5 | Acquedotti: 2, 7, 8, 10, 17, 24, 45 (17,5 ha; 90 lotti) | c, riga 82 | fascia più stretta (oggi 35-50 m per parte); prima: fonte su case addossate agli archi in città | 40-80 | ranghi (913) |
| 6 | Bordo delle mura: 18, 21, 25, 30, 34, 39, 42, 49, 50, 56, 61, 63, 64, 235-1…3, 410-2 (19 ha; 213 lotti) | c, riga 138 | soglia da 35 a circa 20 m; prima: fonte sulla fascia libera interna alle mura (via di ronda) | 60-120 | ranghi (913); casette contro le mura negli anni tardi |
| 7 | 410-1 Castra Praetoria rasi (21 ha dal 312) | a (zona di un monumento raso) | leggere che cosa c'era dentro dopo il 312 (caserme in piedi? spogliate?) e decidere fra ruderi delle caserme e case | da decidere | zona del monumento; `castrapretoriorasa` |
| 8 | Pendio: 3, 12, 14, 34, 55 (9 ha) | c, riga 140 | case a terrazza sui pendii dove le fonti le danno; il resto è rupe vera | 20-40 | case sui pendii (`kMonte`, «Le case sui pendii» in `storia.md`) |
| 9 | Spazio fra le case dentro i lotti (134 ha fuori dalle macchie) | g, righe 157-198 | allargamento più spinto nei quartieri fitti, vicoli e cortili invece della terra | 0 (case più grandi) | triangoli uguali, disegni uguali; ombre |

## Che cosa non ho capito

- Niente rimasto «non capito» nel codice (zero celle f). Non ho capito invece perché in alcune vedute da terra la camera finisca dentro una forma scura (`t5-300`, `t5-800`, `v3-terra-300`): la cella è «via» nella griglia, ma la camera è dentro qualcosa (forse una scala o un terrapieno del Campidoglio e delle terme di Costantino); non indagato.

## Che cosa NON è a posto, che cosa non è stato provato

- Il metodo conta i monumenti interi anche quando lo shader li fa crollare: le cifre del 550 e dell'800 vanno prese come confronto grossolano.
- Otto vedute da terra non valgono (camera dentro un muro o una forma: `v1-terra-800`, `t5-300`, `t5-800`, `v3-terra-300/800`, `v2-terra-300`, `v11-terra-300`, `via-aurelia-800`); per la 11 manca la veduta da terra buona.
- Non provato al gradino «telefono» né ad altre qualità: tutto a `qualita=media`.
- Le stime delle case sono grossolane; nessuna prova di ciò che succede ai ranghi.
- Le fonti non sono state lette in questo passo (era escluso): «che cosa c'era davvero» resta tutto da fare.

# Passo 2: case a filo delle vie (prova su tre vie)

12 dicembre 2026, sera. Consegna `src/prove/consegne/consegna-vuoti-2-case-a-filo-delle-vie.md`. Strumenti ed esiti in `src/prove/gvuoti/p2/` (fuori dal repository).

## Stato trovato

- Commit `45fa199`, albero pulito. Nella pagina: `RM.isolati` 2.382 case (`RM.contaCase` 670 + 294 + 626 + 98 + 289 + 405), 23 lotti tolti, 47 vie, 1.026 tratti di vicolo, 193 vasche, 4 case col pezzo di terreno (`RM.caseConPezzo`). Ultima riserva 1123, ultima scheda 170 (riletti in coda ai file). Conteggi di `js/dati.js` non ricontati: il file non si tocca.
- Termine di confronto: `src/prove/gvuoti/p2/case-prima.json`, le 2.382 case con x, z, w, d, ry, tipo, fm, anno d'abbandono, y (più p1, p2, tipo altomedievale, fato, nucleo, portico, balcone, piede, cumulo, indici nei pacchi).

## La fonte

`src/testi/vita-roma-fonti.md`, «Le case, riviste sulle fonti e sulle fotografie (3 dicembre 2026)»: «nella pianta marmorea le botteghe stanno in file fitte, un vano accanto all'altro, e i blocchi arrivano fino alla via» (Forma Urbis, frammenti della Crypta Balbi e del Macellum Liviae); nella tabella «Pianta: isolato pieno fino alla via, vicoli stretti fra i blocchi», probabile per la pianta, schema per le misure; Ostia, Caseggiato di Diana: «botteghe con retrobottega lungo le vie»; Smith, «Taberna»: dopo l'editto di Domiziano le botteghe stanno dentro il filo delle case; Tacito, Annali XV 43 (già nel commento di `js/citta.js`): portici sul fronte dei caseggiati. La sezione sostiene la casa a filo della via con le botteghe sulla fronte; NON dice la profondità dei corpi né la loro altezza: schema.

## 1. Misura prima (anno 300, ogni 5 m, sui due lati)

Dal ciglio della via (mezza larghezza del nastro, 8 m dall'asse, marciapiede compreso) verso fuori, fino alla prima cosa che si incontra (casa presente, portico di casa, vicolo, altra via, piazza, zona di monumento presente, horti, acquedotto, fiume, mura). «Sinistra» e «destra» per chi va dal primo punto della via (dal centro verso la porta per Alta Semita e Appia, dal Tevere verso porta Aurelia per l'Aurelia). Pendio: metri di via dove dentro la fascia il suolo sale o scende di oltre 10 m. Esito: `p2/esiti/misura-vie.json`, riassunto con `p2/riassunto.mjs`.

| via (strada) | tratto dentro le mura | lato | fascia mediana | 0-5 m | 5-15 | 15-30 | 30-50 | oltre 50 | prima cosa incontrata (metri di via) | pendio |
|---|---|---|---|---|---|---|---|---|---|---|
| Alta Semita (6) | 1.530 m | sinistra (sud-ovest) | 36 m | 255 | 215 | 220 | 245 | 595 | casa 420, nulla entro 80 m 355, horti 245, vicolo 170, zona di Diocleziano 165, portico di casa 125, altra via 25, mura 25 | 120 m |
| Alta Semita (6) | | destra (nord-est) | 32 m | 325 | 175 | 215 | 280 | 535 | casa 590, zona di Diocleziano 405, nulla 190, portico 135, vicolo 105, altra via 100, mura 5 | 35 m |
| Aurelia in Trastevere (3) | 1.475 m | sinistra (sud) | 26 m | 220 | 245 | 365 | 340 | 305 | casa 675, portico 305, vicolo 275, nulla 85, mura 70, fuori le mura 55, altra via 10 | 0 |
| Aurelia in Trastevere (3) | | destra (nord) | 47 m | 100 | 80 | 265 | 320 | 710 | fiume 345, casa 330, nulla 310, acquedotto 240, portico 135, vicolo 80, altra via 35 | 220 m |
| Appia dentro porta (1) | 2.250 m | sinistra (est) | 33 m | 325 | 300 | 320 | 700 | 605 | casa 1.205, portico 275, vicolo 255, nulla 215, zona del Colosseo 125, altra via 100, acquedotto 50, zona del sepolcro degli Scipioni 20, mura 5 | 75 m |
| Appia dentro porta (1) | | destra (ovest) | 39 m | 350 | 300 | 340 | 270 | 990 | casa 660, nulla 445, zona di Caracalla 360, portico 230, vicolo 145, acquedotto 140, zone del Palatino, del Settizodio, della Domus Augustana e libere 260, altra via 5, mura 5 | 225 m |

Che cosa c'è nella fascia: quasi sempre terra nuda; dove la prima cosa è un vicolo, il vicolo attraversa la fascia e arriva alla via (va lasciato passare); dove è un portico, la casa ha già il portico verso la via (la fascia è di 0-5 m e non si tocca). Nessuna delle tre vie ha impedimenti che la escludano; le parti che non si possono riempire sono note prima: Alta Semita lungo gli horti Sallustiani e il cantiere di Diocleziano (che nel 300 è zona di monumento), Aurelia lungo il fiume e sotto l'acquedotto di Trastevere, Appia lungo Caracalla, il Palatino e il Settizodio.

## 2. Il meccanismo (in `js/citta.js`)

- In testa al blocco, subito dopo `RM.caseConPezzo=RM.ripianiCase(...)`: `FRONTI_ACCESE` (la costante che spegne tutto: a `false` nessuna riga nuova gira e la pagina è quella di prima) e `FRONTI_VIE=[6,3,1]` (indici di `RM.STRADE`). `CASE_BASE` tiene le case di prima; `RM.caseFronte` dice quante ne sono nate.
- Per ogni via e lato si cammina lungo l'asse: a ogni passo si prova un corpo con la fronte parallela alla via, la faccia a 3,6 m dal ciglio (lo stesso margine minimo delle case di prima, così il portico, quando c'è, si ferma a 0,6 m dal marciapiede come per le altre), fronte da 45 a 20 m e profondità da 20 a 8 m, il più grande che entra; poi un vicolo di 2,5-3,5 m (la fonte: almeno 2,5 m fra due case) e il corpo dopo. Se non entra niente si va avanti di 5 m.
- Un corpo non nasce se: tocca la carreggiata di una via qualunque (`sullaVia`); sta a meno di 2,5 m da una casa di prima (col suo portico) o da un'altra nuova (`vicine`, `tocca`); copre la corsa di un vicolo che dalle case di prima va alla via (`suVicolo`: le stesse corse di `RM.vicoli`, con i tratti tolti, allungate di un lotto e mezzo ai capi, 4,5 m per parte); un suo punto cade fuori dalle mura o a meno di 20 m dalle mura, a meno di 75 m dal fiume, a meno di 7 m dalla zona di un monumento (anche futuro o tardo: davanti agli ingressi resta la via), negli horti, sotto un acquedotto o su un posto di `SENZA_CASE` (`puntoOk`); il suolo sotto sale di più di 10 m; dopo la posa sul pendio (`posaPendio`, il conto delle case di prima messo in una funzione con nome) la casa sarebbe ristretta o avrebbe più di 8,5 m di muro sotto la soglia (lì non c'è il terrazzo di `ripianiCase`).
- Specie: le forme 0 e 2 (insula a due corpi, a padiglione) se alte 10,5-14 m, le forme basse 4 e 5 sotto; con le botteghe della trama sulla fronte come le altre. Numeri a caso da un filo loro (`semePosto` col posto e la via). Rango (p1, p2, k, k1), tenuta (sfasa, sorte) e rudere dalla casa di prima più vicina (`daCasa`): sono lasciate nello stesso anno e cadono allo stesso modo; poi passano per gli stessi conti delle altre (portici, incendi, orti, cave, rinascita altomedievale e nuclei, balconi, macerie), entrano negli stessi pacchi (nessun disegno in più) e non hanno regione per forni e fontane (`reg:-1`, `regF` vera).
- Ritocchi a valle, solo per loro: `quanteVilla` conta i lotti abitati su `CASE_BASE` (i nuclei lontani non cambiano); `RM.vicoli` le conosce come ostacolo (un vicolo si ferma contro di loro) ma non fa vicoli fra loro; gli alberi delle case si danno anche a loro in coda alle liste (gli alberi di prima restano al loro posto nei pacchi); il piano dell'incolto e dell'orto è grande quanto il loro corpo e non il lotto quadrato di 56 m, che usciva sulla via (visto nelle vedute da terra dell'800 alla prima prova e corretto).

## 3. Acceso: case nate e terreno coperto

- Case nate: 135 (Alta Semita 21 a sinistra e 18 a destra, Aurelia 15 e 22, Appia 29 e 30); le case sono 2.517. Forme: 0 e 2 per tre quarti, 4 e 5 il resto; un centinaio col portico.
- Le 2.382 di prima: confrontate riga per riga con `src/prove/gvuoti/p2/case-prima.json` (x, z, w, d, ry, tipo, forma, anno d'abbandono, y, p1, p2, anno altomedievale, rinascita, fato, nucleo, portico, balcone, piede, cumulo, indici nei pacchi): 0 righe diverse. Uguali anche lotti tolti (23), case col pezzo di terreno (4), tratti di vicolo (1.026), celle delle piazze (3.336), vasche (193, stesse per regione), casette dei nuclei per l'800 (`quanteVilla`), vie (47). I triangoli dei vicoli salgono da 14.996 a 15.050: alcuni vicoli si fermano contro una casa nuova.
- Lungo le vie, dove la fascia arriva a una casa o al nulla (non dove la ferma un monumento, gli horti, il fiume, un acquedotto o un vicolo che arriva alla via), metri di via con una casa entro 6 m dal ciglio: Alta Semita sinistra da 4% a 76%, destra da 4% a 67%; Aurelia sinistra da 9% a 56%, destra da 6% a 64%; Appia sinistra da 8% a 65%, destra da 9% a 69%; in tutto 66%. Il resto: strisce di 6-15 m fra la via e le case di prima (troppo strette per un corpo di 8 m col vicolo dietro), i vicoli lasciati liberi e i pendii.
- Ettari (griglia del passo 1, dentro le mura): nel 300 il terreno nudo scende da 551,9 a 544,5 ha, le case abitate salgono da 392,4 a 399,8 ha; le macchie nude da mezzo ettaro in su da 222,0 a 215,5 ha. Nell'800 il nudo da 585,7 a 578,3 ha, le case lasciate da 355,5 a 362,0 ha. Nessun'altra classe cambia. Nella fascia da 11 a 40 m dall'asse, nel 300: Alta Semita nudo da 6,6 a 4,3 ha, Aurelia da 6,1 a 4,2, Appia da 10,2 a 7,0; nell'800: 7,7 a 5,3, 6,2 a 4,3, 10,3 a 7,1. Per regione non si dà: la tabella del passo 1 si divide per regione col centro della cella e il cambio sta tutto in strisce di 10-20 m lungo tre vie (esiti in `p2/esiti-dopo/misura.json`).

Nota ai punti 2 e 3: le cifre sopra sono della prova con tutte e tre le vie accese. Dopo il punto 6 (collaudo) e il punto 7 (peso) sono stati aggiunti tre ritocchi e restano accese SOLO l'Alta Semita (si veda «Esito» in fondo): `suMonumento` (le case nuove stanno fuori dall'impronta vera dei monumenti, misurata sulle loro maglie come fa il collaudo: tre case dell'Appia stavano sulle sostruzioni del Palatino verso la via di San Gregorio); `fato` e `fuoco` presi dalla casa di prima più vicina (prima una casa nuova lasciata nel 359 restava guscio alto e nel 410 accendeva un tipo di rovina che la veduta d'insieme non disegnava: un disegno in più); il conto è stato reso più svelto (prova del corpo più piccolo prima degli altri, punti provati una volta sola).

## 4. Vedute (prima: copia di `45fa199` sulla porta 8782; dopo: albero di lavoro sulla 8780; stesse camere; fogli affiancati in `src/prove/gvuoti/p2/fogli/`, una riga per immagine, tutte aperte e guardate)

Con le tre vie accese:
- `as-terra-300` (Alta Semita da terra, verso nord-est): prima una fascia di sabbia di 20-30 m a sinistra e a destra fino alle insulae arretrate; dopo le case a filo, col portico a destra e a sinistra, la via si legge come una strada fra due fronti continue; a sinistra un vicolo fra due corpi.
- `as-alto-300` (dall'alto): una fila di corpi lunghi lungo i due lati, girati sulla via e non sulla griglia; la fila è regolare (stessa altezza e stesso passo in vista: «stampino» leggero).
- `as-terra-800`: prima prato e sterrato; dopo ruderi bassi e muri verdi d'edera ai due lati, come le rovine vicine; un albero nuovo a sinistra. Nella stesura finale (fato della casa vicina) i ruderi sono più bassi.
- `as-alto-800`: dopo, la fila dei ruderi lungo la via, bassi, con orti e una vigna fra i monconi, come i lotti vicini.
- `au-terra-300` (Aurelia dal ponte verso porta Settimiana): prima una piazza di sabbia; dopo un'insula col frontone sull'angolo della via e una fronte di portici a destra.
- `au-alto-300`: le case nuove riempiono la riva sud della via; a nord il fiume e l'acquedotto restano liberi.
- `au-terra-800`: alla prima prova il piano dell'incolto (quadrato di 56 m) usciva sulla via come una lastra più chiara: corretto; resta un rudere lungo e basso coperto d'edera che da terra si legge come una siepe verde scura (riserva 1127).
- `au-alto-800`: i ruderi nuovi si confondono con le rovine vicine.
- `ap-terra-300` (Appia sotto l'arco dell'Antoniniano verso nord): prima a sinistra sabbia e un muro; dopo due fronti d'insula a filo, col portico, fino al Settizodio.
- `ap-alto-300` e `ap-alto2-300`: file di corpi lungo i due lati; davanti a Caracalla, al Palatino e al Settizodio niente (zone e impronte).
- `ap-terra-800`: due ruderi lunghi d'edera ai lati della via, verde scuro uniforme (riserva 1127).
- `ap-alto-800`, `ap-alto2-800`: ruderi bassi e una casa altomedievale con recinto presso San Sisto Vecchio.
- `insieme-300`, `insieme-800`: da lontano l'Appia dal Circo Massimo verso sud ora è orlata di case; nell'800 il cambio si vede appena.
Cercati e non trovati: case sulla carreggiata o sul marciapiede, sospese o sepolte sul pendio, dentro monumenti o portici, tetti storti. Visto e corretto: il piano dell'orto e dell'incolto sulla via. Non guardati da vicino: ogni capo di vicolo tagliato (i triangoli dei vicoli crescono di 14 con la sola Alta Semita: qualche vicolo si ferma contro una casa nuova).

Stesura finale (solo Alta Semita): rifatte `as-terra-300`, `as-alto-300`, `as-terra-800`, `as-alto-800`, `insieme-300`, `insieme-800`: come sopra; nell'800 i ruderi nuovi sono bassi, con orti e una vigna, e si leggono come quelli dei lotti vicini.

## 5. Dipendenze

- Vicoli: 1.026 tratti come prima; triangoli da 14.996 a 15.010 (solo Alta Semita; 15.050 con tre vie).
- Piazze: 3.336 celle, uguali. Vasche: 193, uguali per regione. Forni e fontane di `js/vita.js` scelgono per regione (`b.reg`): le case nuove hanno `reg:-1` e non entrano; `js/vita.js` non è stato toccato.
- Portici: 32 case nuove col portico (lungo l'Alta Semita, larga 16 m, come le altre). Balconi: 4. Ombre: le case nuove stanno nei pacchi di sempre.
- Nuclei: `quanteVilla` conta su `CASE_BASE`: le casette dei nuclei per anno restano quelle di prima; nessuna casa nuova dell'Alta Semita ha un nucleo.
- Gente: la classe `gente` del collaudo cambia di +4, +1, −3, +14, −3, +7 negli anni 235, 300, 410, 550, 800, 852.
- Scene delle tappe: tabella `FILI` riletta (`p1a.mjs fili pc` e `fili tel`): identica. Nessuna figura delle undici scene accese (dal 274 all'852) cade dentro una casa nuova (controllato per posizione; le scene fatte di una maglia sola, come quella del 410, solo per il centro).
- Fumo e luci: `pPos` è grande quanto le case; nessuna prova a parte.
- Palatino (`CASE_PAL`, `PIANTA_REG`): l'Alta Semita non vi passa; per l'Appia è servita `suMonumento`.

## 6. Collaudo (`node src/collaudo/gira.mjs`, completo)

- Costante spenta (rifatto alla fine, col codice finale): nessuna classe cambiata; disegni e triangoli identici alla base in tutti e sei gli anni (es. 300: 239 disegni, 2.081.872 triangoli; 800: 270 e 3.054.068); 2.382 case identiche riga per riga.
- Tre vie accese, prima stesura: `ingombri.case` +3 in tutti gli anni (le tre case sulle sostruzioni del Palatino: corrette con `suMonumento`); poi nessuna classe peggiorata salvo `gente`.
- Solo Alta Semita, stesura finale: nessuna classe peggiorata; `gente` come al punto 5; `appoggio.*`, `ingombri.*`, `strade.*`, `ingressi.*` uguali alla base.

## 7. Peso (veduta d'insieme del collaudo)

| vie accese | 235 | 300 | 410 | 550 | 800 | 852 |
|---|---|---|---|---|---|---|
| tre (prima stesura) | +0,7% | +0,5% | +0,3%, +1 disegno | +0,9% | +1,1% | +1,1% |
| tre (con `suMonumento`) | +0,6% | +0,5% | +0,3%, +1 disegno | +0,9% | +1,0%, +2 disegni, +1 programma adoperato | +1,0% |
| Alta Semita e Aurelia (fato e fuoco della vicina) | +0,3% | +0,2% | +0,2% | +0,5% | +0,6%, +2 disegni, +1 programma adoperato | +0,6% |
| sola Aurelia | +0,1% | +0,1% | +0,1% | +0,2% | +0,3%, +2 disegni, +1 programma adoperato | +0,3% |
| **sola Alta Semita (finale)** | +0,1% (+2.402) | +0,1% (+1.842) | +0,1% (+2.154) | +0,3% (+8.511) | +0,3% (+9.447) | +0,3% (+9.447) |

Disegni e programmi: con la sola Alta Semita +0 in tutti gli anni (programmi 88). I due disegni dell'800 vengono da una casetta altomedievale nata su una casa nuova dell'Aurelia, di un tipo che nella veduta d'insieme dell'800 non c'era (tre materiali: due disegni e un programma). Triangoli delle case al gradino «telefono» (tutte le istanze della città, senza camera), sola Alta Semita: 300 da 316.514 a 320.590 (+4.076), 800 da 729.987 a 737.088 (+7.101); a «media» +6.676 e +9.433. All'apertura il meccanismo costa 114 ms al PC con la sola Alta Semita (di cui 70 per le impronte dei monumenti), circa 260 ms con tre vie.
Asticella: triangoli +1% nel 300 e +0,5% nell'800, disegni e programmi +0. Con tre vie l'800 sta a +1,0% e ha due disegni in più; con due vie +0,6% e due disegni; la sola Alta Semita la rispetta. Per la regola della consegna («fermati alla via che lo rispetta») restano accese solo le case dell'Alta Semita; Aurelia e Appia sono provate e spente (`FRONTI_VIE=[6]`).

## 8. Testi

Il piede della pagina dice già che il modello genera gli isolati e che le singole case sono un'ipotesi («delle singole case che il modello mostra nei quartieri abitati o in rovina»; «Il modello genera gli isolati…»). Non serve una frase nuova; se si vuole dire il passo, una frase proposta (non scritta): «Lungo l'Alta Semita le case arrivano fino alla via, come nei frammenti della pianta marmorea; misure, altezze e passo dei vicoli sono uno schema.»

## Esito

- Acceso: `FRONTI_ACCESE=true`, `FRONTI_VIE=[6]`: 39 case nuove lungo l'Alta Semita (21 a sinistra, 18 a destra), case 2.421; le 2.382 di prima identiche riga per riga. Fronte con una casa entro 6 m dal ciglio, dove nulla lo impedisce: sinistra da 4% a 76%, destra da 4% a 67%. Nel 300 il nudo dentro le mura scende da 551,9 a 549,5 ha (fascia da 11 a 40 m dall'asse: da 6,6 a 4,3 ha); nell'800 da 585,7 a 583,3 ha (fascia: 7,7 a 5,3).
- Provate e spente per il peso: Aurelia in Trastevere e Appia dentro porta (37 e 55 case con le stesse regole). Per accenderle bisogna prima togliere i due disegni dell'800 (la casetta altomedievale di tipo nuovo) e stare entro il mezzo punto di triangoli nell'800.

# Passo 2 bis: le case a filo su TUTTE le vie, correttezza (ancora dietro `?fronti=tutte`)

12 dicembre 2026, notte. Consegna `src/prove/consegne/consegna-vuoti-2bis-fronti-tutte-correttezza.md`. Strumenti ed esiti in `src/prove/gvuoti/p3/` (fuori dal repository). Partenza: commit `ffb7012`, albero pulito; pagina ordinaria 2.421 case, con `?fronti=tutte` 3.010 (628 nuove su 41 vie). Il peso non si tocca (non è compito di questo passo).

## 1. I due difetti di collaudo (scritto subito, prima di toccare il codice)

- `appoggio.incassate` +4: letti nella pagina con `?fronti=tutte` (`p3/diag1.js`, stessa formula del collaudo: suolo sul perimetro più di 1 m sopra la soglia). Quattro case NUOVE: via 2 Ostiense (-46,9; 72,7), via 17 vico Iugario (-28,8; 13,6), via 20 clivo di Scauro (43,5; 64,8), via 38 clivo Palatino (22,1; 24,7). Causa: il corpo nuovo si accetta se il suolo sotto sale al più di 10 m (`hMax-hMin>1` su 15 punti) e poi `posaPendio` lo posa; sul perimetro (13 x 13 punti, più fitti dei 15) il suolo a monte resta 1,1-1,4 m sopra la soglia. Due di queste hanno `b.incassata`, due no (sotto la soglia del flag ma sopra quella del collaudo). Rimedio (regola): una casa a filo non nasce se dopo la posa il suolo sul suo perimetro sta più di 1 m sopra il piano della soglia (`nb.yMonte-(nb.y-.06)>.1`, la condizione del collaudo, in unità di 10 m).
- `strade.stessaQuota` +1, via/vicolo a (-131,1; -52,5), sulla via Tecta (40). È la bocca del vicolo 18 di `RM.vicoliLinee` sulla via 40: la casa nuova (-133,3; -53,7) sta a 7 m dalla linea del vicolo (fuori dai 4,5 m che `suVicolo` tiene liberi) ma dentro i 9 m dove il vicolo cerca il centro dello spazio libero (`raggio` in `RM.vicoli`); il vicolo si sposta di 40 cm e la sua soglia sul marciapiede cade a meno di 3 cm dal nastro della via. Non è un errore del meccanismo delle case, è una coincidenza di quote nella soglia del vicolo; cambiare `RM.vicoli` cambierebbe anche i vicoli della pagina ordinaria (lungo l'Alta Semita), quindi non si tocca.

Esito: con `?fronti=tutte` le case incassate nuove sono zero (`p3/esiti-v3/diag1.json`); il vicolo 18 torna identico a quello della pagina ordinaria dopo la voce di `FRONTI_NO` attorno alla casa (-133,3; -53,7) (riserva 1134: è una voce di tabella, non una regola).

## 2. Le 41 vie una per una

Vedute: `src/prove/gvuoti/p3/vedute-senza/` (senza parametro), `vedute-prima-tutte/` (prima di questo passo, con `?fronti=tutte`), `vedute-dopo-tutte/` (dopo); 152 vedute per anno, 300 e 800, una o più dall'alto per via (tratti di 400 m) e due da terra; fogli di confronto in `p3/fogli-cfr/` e `p3/contatto-*.jpg`. Regole nuove in `js/citta.js`, tutte dentro il blocco delle case a filo (la pagina ordinaria non le vede: case identiche): niente case nelle `PIAZZE` (lette ora da `piazzeFonti()`, la tabella spostata in una funzione), `FRONTI_NO_VIE` (vie intere), `FRONTI_NO_TRATTI` (tratti di via per lato, in lunghezza lungo l'asse), `FRONTI_NO` (cerchi attorno a un monumento piccolo), la regola delle incassate.

| via | nome (`VIE`) | case prima → dopo | che cosa si è visto | che cosa si è tolto e perché |
|---|---|---|---|---|
| 0 | via Lata e Flaminia | 36 → 11 | nel 300 una casa fra la via e la colonna di Marco Aurelio, case lungo il parco del mausoleo e davanti all'Ara Pacis | tutto il lato ovest dalla colonna a porta Flaminia (orologio, Ara Pacis, parco del mausoleo: luogo monumentale, nessuna fonte su case), 60 m attorno alla colonna, 30 m attorno all'arco di Claudio e all'Arcus Novus (1132) |
| 1 | Appia | 55 → 33 | nella valle fra Palatino e Celio case contro le sostruzioni e il Settizodio; case davanti alla fronte di Caracalla; una sul sepolcro degli Scipioni | via di San Gregorio fra Colosseo e Settizodio, i due lati; fronte di Caracalla; 45 m attorno agli Scipioni (1132). Resta il tratto da porta Capena a porta Appia: botteghe e portici, buono da terra |
| 2 | Ostiense | 38 → 34 | case sulla banchina dell'Emporio | banchina dell'Emporio, lato fiume (1132); una casa incassata (regola) |
| 3 | Aurelia | 37 → 37 | Trastevere, via fra due file; nulla di monumentale | niente |
| 4 | Argileto, clivo Suburano e Tiburtina | 53 → 53 | Suburra: la via diventa una via di città, come nelle fonti generali | niente |
| 5 | Labicana e Prenestina | 48 → 48 | Esquilino; nell'800 le case cadono come le vicine | niente |
| 6 | Alta Semita e Nomentana | 39 → 39 | la prova già pubblicata: identica | niente (case identiche alla pagina ordinaria) |
| 7 | via Recta, ponte Elio | 25 → 20 | case contro la fronte nord delle terme di Nerone | fronte nord di Nerone (1132); il lato dello stadio resta (1133) |
| 8 | Vicus Longus | 31 → 31 | via fra case, Viminale | niente |
| 9 | Latina | 7 → 7 | ultimo tratto verso porta Latina, portici | niente |
| 10 | Portuense | 16 → 16 | Trastevere basso | niente |
| 11 | via Settimiana | 11 → 11 | niente da segnalare | niente |
| 12 | Salaria | 12 → 12 | verso porta Salaria | niente |
| 13 | verso il Laterano e porta Asinaria | 32 → 32 | Celio, case private | niente |
| 14 | via Sacra e clivo Capitolino | 3 → 0 | case nel Foro | via intera (1131) |
| 15 | vico Patrizio | 18 → 18 | via fra case, Esquilino | niente |
| 16 | vico Tusco | 10 → 0 | case fra Foro e Velabro, contro i monumenti | via intera (1131: le botteghe del vico Tusco sono nelle fonti non lette) |
| 17 | vico Iugario | 8 → 0 | idem, una incassata | via intera (1131) |
| 18 | clivo Argentario | 6 → 0 | case sotto il Campidoglio | via intera (1131) |
| 19 | via Nova | 1 → 0 | una casa contro il Palatino | via intera (1131) |
| 20 | clivo di Scauro e via Celimontana | 23 → 24 | case sul Celio; una incassata tolta, una nata più avanti | niente per regola di tabella; da dire: fonte del luogo non nel progetto (1133) |
| 21 | vico Capo d'Africa | 10 → 10 | Celio, case | niente |
| 22 | foro Boario | 9 → 0 | case nella piazza | via intera (piazza delle fonti) |
| 23 | dal ponte Aurelio al ponte Fabricio e al vico Iugario | 28 → 12 | case contro circo Flaminio, portico d'Ottavia e Marcello | tratto da circo Flaminio a Marcello (1132) |
| 24 | dal ponte Aurelio a porta Settimiana | 4 → 4 | Trastevere | niente |
| 25 | ponte di Probo, riva sinistra | 1 → 0 | banchina | via intera (1131) |
| 26 | ponte di Probo, riva destra | 1 → 1 | testa di ponte | niente (1133) |
| 27 | ponte Sublicio, riva destra | 2 → 2 | testa di ponte | niente (1133) |
| 29 | dal clivo Suburano a Santa Maria Maggiore | 6 → 6 | Esquilino | niente |
| 30 | dalla via Ostiense a Santa Sabina | 3 → 3 | Aventino, pendio | niente |
| 31 | dal clivo di Scauro al tempio di Claudio | 2 → 0 | rampa del tempio | via intera (1131) |
| 32 | ponte Neroniano, riva sinistra | 6 → 6 | testa di ponte | niente (1133) |
| 35 | stradella del monte Testaccio | 4 → 0 | horrea Galbae, Testaccio | via intera (1131) |
| 37 | viale del mausoleo di Augusto | 4 → 0 | parco del mausoleo | via intera (il parco è nella fonte) |
| 38 | clivo Palatino | 1 → 0 | una incassata, sul Palatino | via intera (1131) |
| 39 | clivo della Vittoria | 2 → 0 | Palatino | via intera (1131) |
| 40 | via Tecta | 30 → 29 | Campo Marzio; una casa a 25 m da Pompeo | 12 m alla bocca di un vicolo (1134); il resto acceso (1133) |
| 41 | clivo Capitolino, ultimo tratto | 1 → 0 | Campidoglio | via intera (1131) |
| 42 | davanti al tempio di Adriano | 2 → 0 | accesso al tempio | via intera (1131) |
| 43 | ponte Sublicio, riva sinistra | 0 → 1 | nata dopo che le case vicine sono sparite | niente |
| 45 | via nuova di traverso | 2 → 2 | presso Diocleziano | niente |
| 46 | via di porta Viminale | 1 → 1 | presso la porta | niente |

Le vie 28, 33, 34, 36 e 44 non avevano case nuove nemmeno prima. Totale con `?fronti=tutte`: case nuove da 628 a 503, case in tutto 2.885 (erano 3.010); senza il parametro 2.421 (identiche campo per campo a una copia di HEAD: `p3/confronta.mjs`, 0 righe diverse).

Viste da terra nell'800 (via Lata, Appia, Ostiense, Aurelia, Suburra, Labicana, Alta Semita, via Recta, Vicus Longus, verso il Laterano, clivo di Scauro, via 23, via Tecta): le case nuove cadono come le vicine, nessun guscio sospeso visto. Non guardate da vicino nell'800: le vie piccole (9-12, 15, 21, 24, 26-32, 43-46).

## 3. Collaudo e peso

- Pagina ordinaria (albero di lavoro, senza parametro, giro completo): nessuna classe cambiata, `gente` identica, disegni e programmi uguali alla base; triangoli identici in tutti gli anni salvo il 235 (−2.026, −0,1%), che dà lo stesso numero anche una copia di HEAD nella stessa ora: è il registro che balla (riserva 865), non questo passo. Un secondo giro completo, senza toccare nulla, ha dato triangoli identici anche nel 235 e `gente` 235 a 92 invece di 91 (stesse case: balla da sola). FILI al PC e nel modo telefono: `"diversi":[]`, errori 0.
- Con tutte le vie (copia `p3/copia`, `FRONTI_VIE` su tutte le vie, giro completo, `p3/collaudo-tutte-v3.log`): «Nessuna classe peggiorata»; `appoggio.incassate` e `strade.stessaQuota` tornano quelle della base. `gente` balla come previsto col numero delle case (+2, +3, +7, +3, −56, −12). Peso, contro la base: triangoli +1,8% (235), +1,5% (300), +1,0% (410), +3,1% (550), +3,6% (800), +3,6% (852); disegni +2 nell'800, uguali altrove; programmi uguali, uno adoperato in più nell'800. Il peso non è stato toccato (non era il compito): resta sopra la soglia per accenderlo a tutti.

## 4. Che cosa non è a posto

- I vuoti dei luoghi monumentali sono vuoti per dubbio, non per fonte (1131, 1132); nelle vie rimaste accese vale la fonte generale (1133).
- Lo `stessaQuota` è tolto con una voce di tabella (1134).
- Non provato: telefono vero, anni di mezzo, ogni incrocio da vicino; vie piccole nell'800.
