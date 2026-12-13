# Chiese minori: elenco e fonti, una per una (passo 1, sola ricerca)

13 dicembre 2026, dalle 06:37. Consegna: `src/prove/consegne/consegna-chiese-1-ricerca.md`. Stato di partenza: HEAD `ef08524`, `CHIESE` 45, ultima riserva 1199. Nessun file della pagina toccato.

Fonti lette ORA (13 dicembre), salvo dove detto:
- R. Krautheimer (con W. Frankl, S. Corbett), *Corpus basilicarum christianarum Romae* I-V, testo OCR di archive.org `corpus-basilicarum` (`CBCR-I_djvu.txt` … `CBCR-V_djvu.txt`, copie di lavoro in `src/prove/gchiese/p1/fonti/`). Caricato da utenti, non di pubblico dominio: qui solo frasi brevi; le figure si guardano, non si riproducono. Sigla: «CBCR I, p. N».
- M. Armellini, *Le chiese di Roma* (1891): le frasi già trascritte il 28 novembre in `src/testi/topografia-fonti.md`, «Le chiese minori, una per una» (non rilette oggi salvo dove detto).
- Per ciò che resta oggi e per le immagini: vedi chiesa per chiesa.

Certezze: A scritto in una fonte letta ora o in piedi e guardato; P probabile (la fonte lo dà come probabile, o due fonti indirette); S schema.

Convenzione per il lato dell'abside: bussola dal centro della chiesa verso l'abside (N = nord). Nel modello l'abside sta a −x locale; il verso nel mondo viene da `ry` (script `src/prove/gchiese/p1/script/elenco.mjs`).

## 1. Elenco di tutte le chiese minori del modello

Da `FORME` (`js/nuclei.js`) e `CHIESE` (`js/dati.js`); 45 voci in tutte e due. «b» basilica a tre navate, «a» aula a una navata, «d» diaconia (aula e corpo basso accanto, schema), «m» monastero (aula e chiostro), «r» rotonda. Opzioni: L e W misure (m), p portico, p2 secondo portico, at atrio, ch chiostro sul fianco, chd monastero dietro l'abside, or due oratori, or1 cappella, amb corpo dietro l'abside, tr nave traversa, col colonne antiche nei muri, sup oratorio al piano alto, s2 seconda chiesa, cant anni di cantiere. «[schema]» = forma generica dichiarata (`schema:1`). «Contorno» = rettangolo dal contorno di OpenStreetMap già scaricato (`src/roma/grezzi/q21.txt`, `q21b.txt`, `q21c.txt`); «no» = nessun contorno: posto dal punto di `CHIESE`, asse scelto dal pendio. Voto: la rassegna (`src/design/voti-monumenti.md`, riga «chiese minori») dà un voto solo al gruppo: 6 (fonti 6 / vicino 6 / lontano 6 / rovina 6), «tutte uguali: muri lisci, finestre nere, tetti arancioni pieni»; nessuna chiesa ha voto suo.

Colonna «T/I»: T = la nomina il testo di una tappa o di un evento in `js/dati.js`; I = sta nell'Itinerario di Einsiedeln (`ITINERARIO`).

| # | chiesa | tipo | dal (fine) | posto x; z | contorno OSM | fasi nel modello | abside verso (modello) | T/I | riserve aperte |
|---|---|---|---|---|---|---|---|---|---|
| 1 | San Marco | titolo | 336 | −31,2; −39,5 | 60,5 x 27,6 | 336 b, portico dal 780 | NNO | I | 271 |
| 2 | Santa Maria in Trastevere | titolo | 340 | −131,0; 34,2 | 74,3 x 39,4 | 340 a (W 20) / 780 b, chiostro 828 | O | T | 271 |
| 3 | San Lorenzo in Lucina | titolo | 370 | −54,7; −119,7 | 61,1 x 23,4 | 370 a col portico **[schema]** | SSE (curvo) | T | 272 |
| 4 | Santi Nereo e Achilleo | titolo | 377 | 78,5; 137,0 | 33,7 x 19,9 | 377 a col portico **[schema]** | NE | — | 272, 271 |
| 5 | Sant'Anastasia | titolo | 380 | −9,9; 47,9 | no | 380 b 45 x 22 | a scelta | — | 271 (sospesa sul pendio, voce del 28 nov.) |
| 6 | San Lorenzo in Damaso | titolo | 380 | −112,7; −49,0 | no (la chiesa di oggi è altrove) | 380 b 38 x 22, doppio portico, corpo dietro l'abside | a scelta | I | 274 |
| 7 | Santa Susanna | titolo | 380 | 68,8; −131,4 | 45,9 x 42,5 | 380 a 22 x 11 / 800 b 36 x 20 | NE | T | 271 |
| 8 | San Crisogono | titolo | 380 | −97,7; 37,6 | 63,1 x 37,7 | 380 a 38 x 18, chiostro 731 | E | T | 271 |
| 9 | San Clemente | titolo | 390 | 101,9; 35,6 | no | 390 b 38 x 22 col portico | a scelta | I, T | 271 |
| 10 | Santa Pudenziana | titolo | 390 | 84,0; −66,0 | 49,9 x 40,2 | 390 a 40 x 20, cappella | SE | — | 271 |
| 11 | Santi Giovanni e Paolo | titolo | 398 | 56,3; 66,0 | 57,5 x 50,4 | 398 b (W 28) | O (curvo) | T | 271 (dentro un muro, rassegna) |
| 12 | Santa Balbina | titolo | 400 | 36,2; 133,1 | 41,4 x 16 | 400 a | OSO | — | 271 (interrata sul pendio) |
| 13 | San Vitale | titolo | 402 | 44,8; −80,7 | 59,4 x 22 | 402 a col portico | ONO (curvo) | — | 271 |
| 14 | San Pietro in Vincoli | titolo | 439 | 65,5; −15,6 | 66,1 x 37 | 439 b | ENE (curvo) | I | — |
| 15 | Santa Cecilia | titolo | 499 | −78,5; 54,8 | 53,3 x 24,3 | 499 a 30 x 14 / 820 b, portico, atrio, chiostro | ONO | — | 273 |
| 16 | Santi Quattro Coronati | titolo | 450 | 106,1; 47,3 | 35,9 x 17,9 | 450 a 28 x 14 / 630 b / 850 b + corpo dietro l'abside | O (curvo) | I | 273 |
| 17 | Sant'Agata dei Goti | chiesa | 465 | 32,3; −44,3 | no | 465 b 30 x 20 con atrio (Krautheimer, 4 dic.) | a scelta | T | 271 |
| 18 | Santa Bibiana | basilica | 468 | 198,4; −33,8 | 22,8 x 18,6 | 468 a (W 12) col portico **[schema]** | ESE | — | 272 |
| 19 | Santa Prassede | titolo | 499 | 111,1; −41,3 | 47,5 x 44,7 | 499 a 26 x 13 / 820 b (W 26), oratori, monastero dietro l'abside | OSO | — | 273, 274 |
| 20 | San Martino ai Monti | titolo | 500 | 106,9; −23,6 | 51 x 27,1 | 500 a 36 x 16 / 847 b (cant 3) | NO (curvo) | T | 273 |
| 21 | Santa Maria in Cosmedin | diaconia | 550 | −29,6; 48,9 | 52,7 x 26 | 550 d 28 x 15 con colonne / 780 b con colonne | ESE | T | 273 |
| 22 | Santa Maria Antiqua | chiesa | 560 (848) | 2,1; 17,5 | no | 560 d 24 x 14 **[schema]** | a scelta | I, T | 272 |
| 23 | Santi Apostoli | basilica | 570 | −15,2; −62,1 | no | 570 b 48 x 26 | a scelta | — | 271 |
| 24 | San Gregorio al Celio | monastero | 575 | 43,9; 77,9 | no | 575 m 24 x 12, seconda chiesa 720 | a scelta | T | 271 |
| 25 | San Teodoro | diaconia | 580 | −4,1; 23,4 | no | 580 r 18 | a scelta | I | 271 |
| 26 | Santa Lucia in Selci | diaconia | 630 | 95,5; −22,4 | 41,1 x 23,5 | 630 d 30 x 15 **[schema]** | SSE | — | 272 |
| 27 | San Saba | monastero | 650 | 1,9; 154,3 | 38,7 x 34,5 | 650 m 30 x 16 | SE | — | 271 |
| 28 | Santa Maria in via Lata | diaconia | 700 | −33,1; −62,3 | 33,9 x 26,3 | 700 d (W 15) | OSO | — | 271 |
| 29 | Santa Maria in Domnica | diaconia | 700 | 84,5; 86,8 | 40,4 x 30,4 | 700 d 24 x 13 / 818 b (W 26) | OSO | T | 273 |
| 30 | Sant'Eustachio | diaconia | 720 | −79,3; −68,4 | 45,3 x 22,5 | 720 b 34 x 18 col portico | N (curvo) | I | — |
| 31 | Santa Maria in Aquiro | diaconia | 730 | −58,6; −82,9 | 45,2 x 28,9 | 730 a 15 x 9 / 738 d 30 x 16 | E (curvo) | — | 273 |
| 32 | San Giorgio al Velabro | diaconia | 745 | −17,7; 32,0 | 37,9 x 20,6 | 745 b, portico 835 | N (curvo) | I, T | 273 |
| 33 | Santa Maria in Campo Marzio | monastero | 750 | −72,7; −98,6 | 40,8 x 29,7 | 750 m 26 x 13 **[schema]** | S | — | 272 |
| 34 | Sant'Angelo in Pescheria | diaconia | 755 | −54,7; −1,6 | 23,1 x 19 | 755 d (W 13) | SO | T | 1182, 1187 |
| 35 | San Silvestro in Capite | monastero | 761 | −38,9; −118,0 | no | 761 m 28 x 14, oratorio in alto | a scelta | T | 271 |
| 36 | Sant'Apollinare | monastero | 780 | −96,3; −94,0 | 53,4 x 24,1 | 780 b 24 x 15 con nave traversa | E | — | 271 |
| 37 | San Vito | diaconia | 780 | 134,7; −37,3 | 31 x 14,4 | 780 a col portico **[schema]** | E | — | 272 |
| 38 | San Bonifacio | diaconia | 780 | −55,3; 96,1 | 61,4 x 25,3 | 780 d 30 x 15 **[schema]** | NO (curvo) | — | 272 |
| 39 | Santa Maria Domine Rose | chiesa | 850 | −53,2; −20,0 | no | 850 a 18 x 9 **[schema]** | a scelta | T | 272 |
| 40 | Santa Prisca | titolo | 499 | −10,9; 104,7 | 34,6 x 19,9 | 499 b **[schema]** | ENE | — | 272 |
| 41 | San Sisto Vecchio | titolo | 499 | 87,8; 133,6 | no | 499 a 30 x 15, chiostro 850 **[schema]** | a scelta | — | 272 |
| 42 | San Marcello | titolo | 418 | −27,3; −68,7 | 55,2 x 29,6 | 418 b (W 20) col portico **[schema]** | ENE (curvo) | T | 272 |
| 43 | Sant'Eusebio | titolo | 499 | 153,4; −42,8 | 52 x 19,8 | 499 a col portico **[schema]** | NNE | T | 272 |
| 44 | San Giovanni a Porta Latina | chiesa | 496 | 138,1; 169,8 | 25,3 x 22,1 | 496 a 22 x 12 / 772 b | SE | — | 271 |
| 45 | Santa Martina | chiesa | 630 | −7,5; −6,7 | no | 630 a 20 x 12 **[schema]** | a scelta | — | 272, 616 (nascosta nei Fori) |

Note all'elenco:
- Le forme generiche dichiarate (`schema:1`) oggi sono QUATTORDICI, non quindici: Sant'Agata dei Goti è uscita dall'elenco della riserva 272 il 4 dicembre (Krautheimer). Sono: Lucina, Nereo e Achilleo, Bibiana, Santa Maria Antiqua, Lucia in Selci, Santa Maria in Campo Marzio, Vito, Bonifacio, Domine Rose, Prisca, Sisto Vecchio, Marcello, Eusebio, Martina. Nessuna chiesa di `CHIESE` è senza voce in `FORME` (la forma «di riserva» del codice, aula 28 x 14 col portico, oggi non scatta mai).
- «curvo» = il contorno di OSM ha l'abside curva (lato sicuro, elenco del 28 novembre in `topografia-fonti.md`); per le altre il lato dell'abside è il lato più stretto del contorno: una scelta.
- Dodici chiese senza contorno: asse scelto dal pendio (e a caso).
- La colonna T è un conteggio grezzo del nome nel testo di `js/dati.js` fuori da `CHIESE` (per Bonifacio, Campo Marzio e via Lata il nome compare anche per altro).

## 2. Ordine di lavoro

1. Itinerario e tappe: San Marco, San Lorenzo in Damaso, Sant'Eustachio, San Giorgio al Velabro, Santa Maria Antiqua, San Teodoro, San Pietro in Vincoli, San Clemente, Santi Quattro Coronati, San Crisogono (tappa del 472).
2. In piedi oggi nella forma altomedievale: Santa Maria in Cosmedin, Santa Prassede, Santa Cecilia, Santa Maria in Domnica.
3. Le altre (non raggiunte in questo giro salvo dove detto in fondo).

## 3. Le chiese, una per una

### 3.1 San Marco (CBCR II, pp. 216-247, voce di Corbett e Krautheimer sugli scavi di Ferrua del 1947-1950)

Fonte letta: CBCR II, «F. Reconstruction» e «G. Chronology» (pp. 241-247); immagine GUARDATA: CBCR II, fig. 177, p. 223 (foglio 233 di archive.org, `fonti/marco-k-f233.jpg`): pianta di B. Lagi del 1660, navata e navatelle con nove sostegni per parte, abside a un capo.

Che cosa dice la fonte:
- Oggi l'asse corre «roughly north-south, with the sanctuary at the north and the portico at the south» (p. 222 circa, «General description»). Abside a NORD (A).
- TRE CHIESE sullo stesso posto, sulle stesse fondazioni:
  - **Prima chiesa** (IV secolo; Marco 336 nel Liber Pontificalis, ma «obviously too short» il suo pontificato: forse finita sotto Giulio I): basilica a tre navate, navata larga 10,00 m, navatella est 4,70 m, ovest irregolare (2,90-5,40 m); colonne a 3,30 m d'interasse, fusti di circa 4,50 m; ingresso a SUD sull'asse; ingressi laterali probabili a 29 m dalla facciata; cleristorio «better to leave the question open»; abside: «there is no reason to assume that it was» absidata; altare a metà navata (21 m dall'ingresso).
  - **Seconda chiesa** (data incerta: il V secolo proposto «seems to have little solid foundation»; Krautheimer la mette verso il VI secolo, forse la seconda metà): stesse fondazioni, piano più alto, e l'ORIENTAMENTO ROVESCIATO: altare e forse abside a SUD, dove prima era l'ingresso; colonne a 3,45 m (dodici intercolumni), probabilmente archi; recinto del coro lungo 17 m, poi prolungato di 11 (una «solea»).
  - **Terza chiesa** (Gregorio IV, 827-844; la vita nel Liber Pontificalis): piano 1,30 m più alto, orientamento di nuovo rovesciato: ingresso a SUD, abside a NORD, quella che sta ancora in piedi col mosaico di Gregorio IV; navate lunghe 40,50 m e larghe in tutto 30,50 m (luce interna); dodici colonne per parte con archi (tredici finestre del cleristorio, conservate in parte; le 26 tende «sotto gli archi» del Liber Pontificalis); interasse 3,10 m; **cripta anulare** del IX secolo sotto l'abside; porte laterali, nessuna porta in fondo alle navatelle.
- Adriano I rifà tetto e portico (Liber Pontificalis, già in `RESTAURI`: «tectum atque portica»); due piene del Tevere allagano un portico (o un nartece?) davanti alla chiesa (p. 216 circa, «Dates»).
- Prima della chiesa: muri del II-III secolo e un mosaico col cantaro, forse cristiano; la funzione dell'edificio non si sa.
- Che cosa resta oggi di altomedievale: l'abside col mosaico di Gregorio IV, la cripta anulare, le finestre del cleristorio nei muri (fonte: la stessa, p. 225 circa: «a ninth-century annular crypt survives»). Il portico di oggi è di Paolo II (1469-1470): non va disegnato.

Fonti che divergono: Armellini dice che Gregorio IV la ricostruì «quasi a nuovo» (non che cambiò l'orientamento); il carattere della seconda chiesa e il suo orientamento vengono solo dagli scavi letti da Krautheimer.

Confronto col modello: torna l'abside a NNO dal contorno di oggi (per la terza chiesa: A) e la basilica a tre navate (A); NON tornano: (1) dal 336 al VI secolo il modello ha già l'abside a nord e il portico: la prima chiesa aveva l'ingresso a sud ma forse nessuna abside; (2) la seconda chiesa con l'altare a SUD (VI secolo circa - 830 circa) manca del tutto; (3) le misure: il modello usa 60,5 x 27,6 (contorno di oggi, portico compreso) contro 40,5 x 30,5 di luce interna delle navate più l'abside (la larghezza del modello è più stretta di circa 3 m, più i muri); (4) la terza chiesa di Gregorio IV non è una fase: nel modello nulla cambia nell'830 circa.

### Per chi costruisce: San Marco

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| prima chiesa: basilica senza abside (o abside non detta), ingresso a sud, nessun portico | navate 30,5 m di luce (navata 10, navatelle 4,7 e circa 4); lunghezza nota almeno 25 m, forse 41,5 | CBCR II, pp. 241-242 | A per navate e ingresso; S per la lunghezza e per «senza abside» | 336 (o 340: Giulio I) - circa 550 |
| seconda chiesa: stessa pianta, abside a SUD (girata di mezzo giro), entrata a nord | come sopra | CBCR II, pp. 242-243, 246 | P (l'abside «possibly»); anno S (VI secolo, forse seconda metà) | circa 575 - 830 |
| il portico di Adriano I sta davanti all'ENTRATA di quel momento (a nord, se la seconda chiesa era girata) | — | Liber Pontificalis (Adriano I) + CBCR | S: le due fonti insieme | 780 |
| terza chiesa (Gregorio IV): abside a NORD, 12 colonne per parte con archi, 13 finestre nel cleristorio, porte laterali a circa 29 m dalla facciata | navate 40,5 x 30,5 m di luce, più l'abside; interasse 3,10 m | CBCR II, p. 243 | A | dall'833 circa (anno scelto nel pontificato 827-844; cantiere 3-4 anni) |
| cripta anulare sotto l'abside | — | CBCR II | A | 833 circa — il modello non la sa disegnare |

### 3.2 San Giorgio al Velabro (CBCR I, pp. 244-263)

Fonte letta: CBCR I, «D. Descrizione generale» (inizio), misure dell'«E. Analisi», «F. Ricostruzione», «G. Cronologia» (pp. 247-262). Immagine GUARDATA: CBCR I, fig. 143, p. 249 (foglio 266, `fonti/giorgio-k-f266.jpg`): «schizzo di pianta dopo correzioni», con i muri anteriori al IX secolo, del IX secolo e medievali distinti; pianta a trapezio, abside a un capo fuori asse, colonnati obliqui, portico e campanile aggiunti dopo.

Che cosa dice la fonte:
- «Il suo asse corre esattamente da S. a N.»; l'angolo sud-ovest della facciata poggia sull'arco degli Argentari. Abside a NORD (A).
- Pianta irregolare, un trapezio: navate larghe 19,60 m alla facciata e 14,70 m davanti all'abside; navata da 9,15 a 7,30 m; navatella destra da 7,50 a 2,95 m. Abside a semicerchio allungato, quasi a ferro di cavallo; nove arcate per parte («diciotto cortine» donate da Gregorio IV); nove finestre rettangolari per parte nel cleristorio; nelle navatelle finestre rettangolari con archi di scarico, forse quattro per parte; tetto di legno aperto; recinto della schola cantorum con cancelli a intreccio.
- PRIMA della basilica: un complesso di edifici di carattere «semi-profano», con una «facciata di casa» (porta al centro, finestre piccole e irregolari) larga non oltre l'arco degli Argentari, e dentro una piccola cappella absidata «misurante al massimo m. 12.25 x 7.80 e senza navatelle», abside di soli 2,70 m di diametro (fig. 147, ricostruzione «del tutto ipotetica»). La diaconia c'è già prima della metà dell'VIII secolo (le reliquie di san Giorgio trovate in Laterano nel 741-752); della fondazione «nulla è conosciuto».
- La BASILICA (la chiesa di oggi nelle sue linee) è di Gregorio IV (827-844): muratura e finestre come San Martino ai Monti e Santa Francesca Romana, cancelli come Santa Sabina e Santa Maria in Trastevere; il Liber Pontificalis dice abside e «porticus», e «porticus» nel Liber Pontificalis «generalmente significa navatelle».
- Il PORTICO in facciata è della metà del XIII secolo (Stefano di Stella); il campanile prima del 1259, forse del XII.

Fonti che divergono: Muñoz (citato da Krautheimer, p. 262, nota 4) data la chiesa al VII secolo e legge i «porticus» di Gregorio IV come portici veri attorno alla chiesa; Armellini dice che Zaccaria la «riedificò quasi dai fondamenti» e che Gregorio IV «aggiunse due portici» (letto il 28 novembre come portici veri: da qui il portico del modello dall'835). Cecchelli propone quattro fasi, la prima una «piccola basilica» del IV-V secolo (nota 10 di p. 262, non letta oltre).

Che cosa resta oggi di altomedievale: la basilica di Gregorio IV nella pianta e nei muri, restaurata nel 1924-25 (finestre del cleristorio rifatte allora «correttamente»).

Confronto col modello: torna l'abside a N e il posto all'arco degli Argentari (A); NON tornano: (1) dal 745 il modello ha già la basilica a tre navate, che secondo Krautheimer è di Gregorio IV (circa 830); (2) il portico dall'835 è del XIII secolo (per Krautheimer i «porticus» sono le navatelle); (3) la pianta del modello è un rettangolo di 37,9 x 20,6 dal contorno di oggi (portico compreso), la vera è un trapezio da 19,6 a 14,7 m; (4) prima dell'830 c'era una cappella a una navata, al più 12 x 8 m, dentro edifici a facciata di casa.

### Per chi costruisce: San Giorgio al Velabro

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| diaconia prima di Gregorio IV: aula piccola senza navatelle, abside di 2,70 m, dentro un corpo «di casa» più largo (facciata larga quanto l'arco degli Argentari) | aula ≤ 12,25 x 7,80 m | CBCR I, p. 259 e fig. 147 | P per l'aula; S per l'aspetto del corpo (ricostruzione dichiarata ipotetica) | dal 741 al più tardi (data della fondazione ignota) - circa 830 |
| basilica di Gregorio IV, abside a N, 9 arcate per parte, cleristorio con 9 finestre rettangolari, niente portico | larga 19,6 m alla facciata e 14,7 all'abside; lunghezza dal contorno di oggi senza il portico | CBCR I, pp. 249, 259-262 | A per pianta e numeri; anno S (dentro 827-844) | dall'833 circa |
| togliere il portico dall'835 | — | CBCR I, p. 262 (XIII secolo) | A (con la divergenza di Muñoz detta in scheda) | — |
| pianta a trapezio | — | fig. 143 | A — il modello oggi fa solo rettangoli |

### 3.3 Santa Maria in Cosmedin (CBCR II, pp. 277-307, voce di Corbett)

Fonte letta: CBCR II, «F. Reconstruction», «G. Chronology», inizio di «H. Historical position» (pp. 299-305). Immagini GUARDATE: CBCR II, p. 296 (foglio 310, `fonti/cosmedin-k-f310.jpg`), fig. 231, l'architrave dell'VIII secolo visto da Giovenale; p. 300 (foglio 314, `fonti/cosmedin-k-f314.jpg`), fig. 236, «Interior of the diaconia, conjectural reconstruction»: sala alta con aperture ad arco in alto sui fianchi, pilastri di pietra e travi in basso.

Che cosa dice la fonte:
- PRIMA: una LOGGIA della fine del IV o dell'inizio del V secolo, «a roofed space, measuring 31 m by 17 m», con un muro su un lato lungo, contro il podio di un santuario pagano, e colonnati aperti sugli altri tre lati; la fronte verso il Foro Boario (a OVEST). Restano tre colonne di marmo del lato nord nel muro della navatella nord e le colonne della fronte (nella facciata, nascoste dal nartece del XII secolo).
- DIACONIA (data incerta: Giovenale e Krautheimer «about 550 A. D.», dalla tecnica: archi a conci alterni di tufo e mattone, «unique» a Roma, maestranze forse dell'Italia meridionale): la loggia murata e divisa; dentro, di traverso, una sala «roughly 17 m long, 7.40 m wide and 8.70 m high», dalla fronte ovest al muro di fondo della loggia; sei aperture ad arco per fianco a più di 4,40 m dal pavimento (non finestre: davano su vani alti o gallerie ai lati); ai lati vani bassi, forse navatelle (allora «a small basilica» con pilastri e travi e gallerie); la luce dalla fronte ovest, con finestre semicircolari negli archi murati della loggia; NESSUNA ABSIDE possibile a est (lì il muro di fondo e il podio); il tetto della loggia forse restò sopra tutto.
- ADRIANO I (772-795; «Perhaps the year 780», non dopo il 785): demolito il resto del podio e il muro di fondo, la sala prolungata a EST «to a total length of nearly 35 m»; basilica a tre navate con TRE ABSIDI a est, ciascuna con una bifora; cleristorio di dodici finestre per parte; in basso colonnati ad ARCHITRAVE (frammento di travertino visto da Giovenale), interasse circa 2,30 m nella parte nuova; navatelle con cinque finestre per parte nella parte nuova; CRIPTA sotto il coro, scavata nel podio (esiste ancora). Le gallerie della parte ovest restano.
- XII secolo: arcate al posto degli architravi, gallerie murate, campanile, nartece a due piani davanti: tutto dopo l'852.
- Itinerario di Einsiedeln: «aecclesia Graecorum» (citato da Krautheimer).

Fonti che divergono: Armellini dice «tempio di Cerere» e colonne del tempio nei muri; per Krautheimer le colonne nei muri sono della LOGGIA tardoantica, il tempio (non nominato) è il podio a est. Giovenale ricostruisce la sala della diaconia a navata unica con un'abside a est e il pavimento 1,75 m più basso: Krautheimer lo esclude («impossible to reconstruct an apse at the east end»).

Che cosa resta oggi di altomedievale: i muri alti della sala della diaconia con le sei aperture per parte, le tre absidi e la cripta di Adriano I, le colonne della loggia nei muri.

Confronto col modello: torna il lato dell'abside (il modello ESE, la fonte E: le absidi a est; A) e la basilica dal 780 (A, anno «perhaps 780» detto dalla fonte); NON tornano: (1) prima del 550 non c'è la loggia di 31 x 17 m (fine IV secolo), coperta e aperta su tre lati; (2) la diaconia del modello è un'aula di 28 x 15 col corpo basso e le colonne lungo tutti e due i fianchi, la fonte dà una sala di 17 x 7,4 m alta 8,7, senza abside, dentro la loggia; (3) la basilica del modello ha un'abside sola, la fonte tre; la lunghezza «nearly 35 m» contro 52,7 del contorno di oggi (che comprende il nartece e forse il campanile del XII secolo).

### Per chi costruisce: Santa Maria in Cosmedin

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| loggia tardoantica: tetto su colonnati aperti su tre lati, muro pieno sul lato est contro il podio | 31 (lungo la fronte, nord-sud) x 17 m (fronte-fondo, ovest-est): lettura nostra, perché la sala di 17 m va «dalla fronte al muro di fondo» | CBCR II, p. 300 | A per le misure; P per il verso | dal 400 circa (fine IV - inizio V) al 550 |
| la parte sud della loggia, fuori dalla sala | — | CBCR II, p. 301: «could have been walled up… or… an open Loggia, serving as a porch» | S | 550 - 780 |
| diaconia: la loggia murata (gli archi della fronte restano leggibili), dentro una sala di traverso, senza abside, coi vani bassi ai lati; tetto della loggia sopra tutto | sala 17 x 7,4 m, alta 8,7 | CBCR II, pp. 300-301 | A per la sala; P per i vani e le gallerie; anno P (550 circa) | 550 - 780 |
| basilica di Adriano I: tre navate, tre absidi a est, cleristorio con 12 finestre per parte, colonnati ad architrave, cripta | lunga circa 35 m (la fonte dice «total length»); larghezza non letta nelle pagine lette: dal muro del fianco nord della loggia al muro della navatella sud di oggi (la sala e i suoi vani occupano la parte nord della loggia, la parte sud forse restò portico) | CBCR II, pp. 301-302 | A; anno P (780: «perhaps») | dal 780 |
| colonne nei muri: della loggia (fronte ovest e fianco nord), non di un tempio lungo tutti e due i fianchi | 3 colonne sul fianco nord | CBCR II, p. 296 | A | dal 550 |
| tre absidi | — | — | il modello oggi fa un'abside sola: da elencare |

### 3.4 San Lorenzo in Damaso (CBCR II, pp. 145-153, voce di Frankl e Krautheimer)

Fonte letta: CBCR II, pp. 145-150 circa (storia, «Descriptions… unknown», interpretazione delle iscrizioni di Damaso, resti trovati da Frankl nel cortile della Cancelleria). Immagine: la pianta di Frankl delle tavv. IX-X NON guardata (solo la didascalia nel testo OCR); fig. 124 (pianta anonima del tardo Cinquecento) non guardata. Questa chiesa resta senza immagine guardata.

Che cosa dice la fonte:
- La chiesa antica stava nell'area del palazzo della Cancelleria, ma il posto preciso non si sa: «Descriptions of the old church are as yet unknown»; le vedute prima del 1509 mostrano una basilica «its axis running due west to a semicircular apse», con un campanile presso il capo est della navatella destra: abside a OVEST (A per la chiesa medievale vista prima del 1509; per quella di Damaso è una deduzione).
- Fondazione o grande rifacimento di papa Damaso (366-384): le iscrizioni dicono «nova tecta»; il passo letto da altri come portici esterni Krautheimer lo legge come l'aggiunta di navatelle «dextra laevaque» a un'aula più antica a navata unica: «we see no need to imagine external porticoes».
- Resti nel cortile (Frankl): una piccola abside di 4,70 m di diametro, aperta a NORD, muratura del IV secolo, pavimento a −3,37 m; un muro lungo più di 18 m che corre verso ovest. Che siano della chiesa di Damaso non è detto («may possibly be connected»).
- La chiesa di oggi è della fine del Quattrocento (Riario), dentro il palazzo.

Fonti che divergono: Armellini descrive un «duplice porticato» davanti alla facciata, tre navi e la nave traversa dietro l'abside «a modo di portico postico» (da dove lo prenda non è detto nelle frasi lette); Krautheimer non crede ai portici esterni. Gli scavi sotto la Cancelleria posteriori al Corpus (1988-1993) non sono letti: sono una PISTA (da far aprire all'utente, sezione 5).

Confronto col modello: il modello mette una basilica di 38 x 22 con due portici e un corpo dietro l'abside al punto di `CHIESE`, con asse a scelta. Torna la basilica a tre navate (P, secondo la lettura di Krautheimer dei versi di Damaso). Non tornano o non sono sostenuti: i due portici (Armellini sì, Krautheimer no), il corpo dietro l'abside (solo Armellini), le misure (nessuna fonte letta), il verso (la fonte dà l'abside a OVEST: va controllato il verso scelto oggi dal pendio).

### Per chi costruisce: San Lorenzo in Damaso

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| abside a OVEST | ry tale che l'abside guardi a ovest | CBCR II (vedute prima del 1509) | A per la chiesa medievale; P per quella di Damaso | dal 380 |
| togliere il secondo portico (`p2`) o dirlo in scheda come lettura di Armellini contro Krautheimer | — | CBCR II contro Armellini | divergenza: da scrivere | — |
| misure e corpo dietro l'abside | — | nessuna fonte letta | S | — |

### 3.5 Santa Maria Antiqua (CBCR II, pp. 249-268, voce di Krautheimer, Frankl, Corbett)

Fonte letta: CBCR II, pp. 249-255 (storia, documenti, descrizione dell'edificio romano, trasformazione in chiesa) e passi della p. 259. Immagine GUARDATA: CBCR II, fig. 201, p. 255 (foglio 265, `fonti/antiqua-k-f265.jpg`), «General plan» con la scala di 20 m e il nord: atrio a nord, nartece, navata con due colonne per parte, schola cantorum, bema, presbiterio con l'abside a sud, vani ai lati, «Clergy House (?)» a est; anche fig. 206 (foglio 269) e figg. 202-203 (foglio 266), particolari dei pavimenti.

Che cosa dice la fonte:
- L'edificio romano (età antonina, dai bolli e dalla muratura) fra il Palatino e il cosiddetto tempio o biblioteca di Augusto: «measures 19.0 m. by 50.3 m. internally», sull'asse; a NORD un portale di 5,0 m dà in un cortile quadrato (poi ATRIO); poi un cortile interno di 19,0 x 21,0 m con impluvio e quadriportico a volta (poi la NAVATA e le navatelle); a SUD il tablino di 8,0 x 6,8 m con due vani ai lati (poi il PRESBITERIO). Dal lato est una rampa sale al Palatino.
- La chiesa: i pilastri del quadriportico sostituiti da quattro colonne di granito (tre monete di Giustino II, 565-578, sotto la colonna sud del lato est); l'impluvio «presumably» coperto per fare la navata; nel muro sud del tablino scavata un'abside «4.75 m wide, 2.00 m deep and 6.20 m high», nello spessore del muro romano, senza muro esterno nuovo. ABSIDE a SUD (A), entrata da nord attraverso l'atrio (A).
- Documenti: la chiesa c'è già nel 635-643 (De locis sanctis martyrum) col nome di «antiqua»; pitture di Martino I (649-653), Giovanni VII (705-707, che vi fa ambone e una residenza dei papi sul colle), Teodoto sotto Zaccaria (741-752; «dispensator», legato a una diaconia), Paolo I (757-768) nell'abside, Adriano I (772-795) nell'atrio; Leone III dona alla «diaconia… quae appellatur Antiqua»; sotto Leone IV (847-855) abbandonata, «apparently having been rendered useless by an earthquake in 847», e i suoi beni passano a Santa Maria Nova.
- Dopo: interrata (la navata sotto 10 m di terra nell'Ottocento); nel Trecento la cappella di Santa Maria «de Inferno» sopra l'atrio.

Che cosa resta oggi: i muri romani alti, l'abside, le pitture, i pavimenti (scavo del 1900).

Confronto col modello: il modello ha una «diaconia» schema di 24 x 14 m (aula col corpo basso) dal 560 al 848, asse a scelta e nessun edificio romano attorno. Tornano gli anni di fine (847-848: A) e, all'incirca, quello d'inizio (la fonte: dopo il 565, prima del 635-643; 560 è un poco presto). NON torna niente della forma: la chiesa sta dentro un edificio romano di 19 x 50 m (atrio, navata coperta nel cortile, presbiterio nel tablino), con l'abside a SUD.

### Per chi costruisce: Santa Maria Antiqua

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| edificio romano a monte del Foro: un corpo di 19 x 50,3 m (luce) sull'asse nord-sud, portale di 5 m a nord, ai piedi del Palatino accanto al «tempio di Augusto» | 19,0 x 50,3 m; cortile 19 x 21; tablino 8,0 x 6,8 | CBCR II, p. 252 e fig. 201 | A | in piedi già nel 235 (età antonina): oggi nel modello manca del tutto (da controllare se un'altra voce di `M` lo copre) |
| chiesa dentro: atrio scoperto a nord, navata coperta con quattro colonne di granito (due per parte), presbiterio nel tablino con l'abside a SUD scavata nel muro | abside 4,75 x 2,00 m, alta 6,20 | CBCR II, pp. 254-255 | A per la pianta; P per il tetto sulla navata («presumably») | dal 570 circa (dopo le monete del 565-578; prima del 635) al 847-848 |
| fine | — | CBCR II, p. 250 | A (terremoto «apparently») | 848, come ora |
| atrio, nartece, vani ai lati: il modello non sa disegnare una chiesa dentro un edificio antico | — | — | da elencare |

### 3.6 San Pietro in Vincoli (CBCR III, pp. 178-231)

Fonte letta: CBCR III, «F. Reconstruction» e «G. Chronology» (pp. 222-231), per estratti. Immagine GUARDATA: CBCR III, fig. 200, p. 224 (foglio 236, `fonti/vincoli-k-f236.jpg`), «Church A, conjectural reconstruction» (disegno di Corbett): basilica col cleristorio a finestre alte, abside a un capo, sporgenze delle navatelle presso l'abside.

Che cosa dice la fonte:
- **Chiesa A** (fra il 380 e il 430: muratura e facciata aperta ad arcate, come San Clemente e San Vitale, «between 380 and 410-420»): «a simple basilica with a nave 51 m. long and 16 m. wide», ABSIDE a EST (A), a ferro di cavallo, un poco storta sull'asse, schermata da due colonne (forse un triplo arco); a ovest una FACCIATA APERTA a cinque arcate (la mediana più larga) con una fila di finestre tonde sopra; 15 colonne per parte a circa 3 m d'interasse; cleristorio con archi delle finestre a circa 15 m dal pavimento; navatelle larghe circa 6 m; nessun transetto, ma le navatelle sporgono un poco presso l'abside («aisle transepts»).
- **Chiesa B** (verso la metà del V secolo: finestre del cleristorio larghe 1,80 m a 1,40 m l'una dall'altra; è la basilica di Eudossia e di Sisto III dei testi): la facciata chiusa da un muro con tre porte; colonne doriche greche nuove, un poco più basse, archi a 3,25 m; a est un TRANSETTO tripartito di traverso, separato dalla navata da un muro con tre archi; l'abside aperta sul transetto con un arco solo.
- Dopo l'852: abside rifatta nel XII-XIII secolo; il portico e le volte di Sisto IV (Quattrocento).
- Prima: domus del II secolo e una sala absidata «not built for any ecclesiastical purpose».

Fonti che divergono: Armellini dice la basilica di Eudossia «circa gli anni 442 … nel sito dove tuttora sorge», a tre navi su 22 colonne baccellate (descrizione di oggi); Krautheimer mette PRIMA una chiesa A più antica (380-430). Matthiae 1960 ricostruisce la chiesa A con l'abside all'altezza dell'arco trionfale di oggi: Krautheimer non vi trova fondamento.

Che cosa resta oggi: la chiesa B nelle sue linee (colonne doriche, transetto, muri del cleristorio), con le volte e il portico del Quattrocento.

Confronto col modello: torna l'abside a ENE (fonte: E; A), la basilica dal 439 (chiesa B: A per la forma, l'anno è una scelta dentro «metà del V secolo»); NON tornano: (1) fra il 380 e il 439 il modello non ha nulla, la fonte dà la chiesa A; (2) il transetto della chiesa B manca (il modello sa fare una «nave traversa», `tr`, finora solo per Sant'Apollinare); (3) le misure del modello sono quelle del contorno di oggi, 66,1 x 37 (portico del Quattrocento compreso).

### Per chi costruisce: San Pietro in Vincoli

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| chiesa A: basilica senza transetto, abside a est, facciata aperta a cinque arcate | navata 51 x 16 m, navatelle 6 m (larghezza circa 28 m più i muri); 15 colonne per parte | CBCR III, p. 224 | A per misure e forma; anno P (380-430: per esempio 400) | circa 400 - 440 |
| chiesa B: facciata chiusa con tre porte, transetto tripartito, abside aperta sul transetto | lunghezza del contorno di oggi senza il portico; navata e navatelle come la chiesa A | CBCR III, pp. 226-227 | A; anno P (metà del V secolo; il 439 del modello va bene come scelta) | dal 440 circa |
| niente portico prima del Quattrocento | — | CBCR III | A | — |

### 3.7 San Clemente (CBCR I, pp. 117-136)

Fonte letta: CBCR I, «F. Ricostruzione» e «G. Cronologia» (pp. 132-135). Immagine GUARDATA: CBCR I, figg. 75-76, p. 121 (foglio 138, `fonti/clemente-k-f138.jpg`), sezione dei monumenti sovrapposti (basilica del XII secolo sopra la basilica inferiore, sotto la casa romana e il grande pianterreno) e prospettiva della basilica inferiore e degli edifici sotto (da Junyent).

Che cosa dice la fonte (la basilica INFERIORE, quella dei secoli del racconto):
- Prima: un grande ambiente di mattoni del III secolo (seconda metà), lungo e largo come la basilica, con due file di larghe aperture sui fianchi, forse il pianterreno di un edificio; accanto, la casa romana su cui poggia l'abside.
- La basilica: navata e due navatelle divise da NOVE ARCATE per parte su colonne; abside semicircolare in fondo; NARTECE dall'altra parte, aperto sulla navata con cinque arcate; un ATRIO a portici ad arcate a EST (quindi ABSIDE a OVEST: A); a destra dell'abside una porta a una sorta di sacrestia.
- Misure: tre navate «larghe m. 29.50 (100 piedi rom.)» coi muri; navatelle 5,31 e 5,81 m, navata 15,34 m; navata dall'ingresso all'abside 35,95 m; nartece largo quasi 14 piedi (circa 4,1 m); dall'abside al muro di fronte dell'atrio «precisamente di m. 58 (200 piedi rom.)», con sei arcate per lato nell'atrio (supposte, come le sei del nartece). Muri delle navatelle alti circa 24 piedi (7,1 m), navata 45 piedi (13,3 m); una finestra sopra ogni arco, finestre larghe.
- Data: Krautheimer preferisce «390 circa»; Junyent proponeva l'inizio del VI secolo. Restauro del VI secolo (Giovanni II, 533-535: cancelli, ciborio, pavimento alzato) senza toccare la struttura.

Fonti che divergono: la data (390 circa per Krautheimer e De Rossi, inizio del VI secolo per Junyent); Armellini parla della basilica di Girolamo «presso il suo portico».

Che cosa resta oggi: la basilica inferiore sotto quella del XII secolo (scavata dal 1857), coi muri e le colonne.

Confronto col modello: il modello ha dal 390 una basilica di 38 x 22 m col portico, asse a scelta (nessun contorno). Tornano la basilica e l'anno (A); NON tornano: il verso (la fonte dà l'abside a OVEST e l'atrio a EST: da controllare il verso scelto), le misure (29,5 m di larghezza e circa 40 m con l'abside, più nartece e atrio fino a 58 m), il nartece (il modello ha un portico), l'atrio che manca.

### Per chi costruisce: San Clemente

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica, abside a OVEST, nove arcate per parte | larga 29,5 m coi muri (navata 15,3); navata 36 m più l'abside | CBCR I, p. 132 | A; anno P (390 circa, divergenza con Junyent in scheda) | dal 390 |
| nartece aperto sulla navata con cinque arcate | largo circa 4,1 m | CBCR I, p. 132 | A | dal 390 |
| atrio a portici ad arcate a est | lunghezza tale che dall'abside alla fronte dell'atrio siano 58 m | CBCR I, p. 133 | P (la lunghezza dell'atrio è supposta dalla fonte) | dal 390 |
| altezze: navatelle 7,1 m, navata 13,3 m | — | CBCR I, p. 133 | A | — |

### 3.8 San Crisogono (CBCR I, pp. 144-164)

Fonte letta: CBCR I, «F. Ricostruzione» e «G. Cronologia» (pp. 153-159), per estratti. Immagine GUARDATA: CBCR I, fig. 100, p. 162 (foglio 179, `fonti/crisogono-k-f179.jpg`), disegno di Frankl: l'aula grande col tetto a due falde, la fronte con tre grandi aperture ad arco (la mediana più alta), lungo un fianco una fila di pilastri di un portico o di vani.

Che cosa dice la fonte (la chiesa ANTICA, sotto quella del XII secolo):
- **Primo edificio** (muratura come la parte di Massenzio della basilica di Costantino: «nel primo terzo del IV secolo, possibilmente … nel 310 circa»): un'aula a una navata «estendentesi da Est ad Ovest ed avente una facciata monumentale verso Est», lunga 100 piedi e larga 58½ piedi di luce (circa 29,6 x 17,3 m), muri di 2½ piedi; aperture larghe sui fianchi che davano su portici o vani (le vie distano parecchi metri); un'abside, se c'era, «piuttosto piccola» sul muro ovest. Poco dopo: pavimento alzato, un cancello divide l'aula (circa 78 piedi per la comunità, 21 dietro), tre porte nel muro destro.
- **Prolungamento** («intorno alla metà o alla seconda metà del V secolo»; Mancini V secolo, Kirsch verso il 400, Mesnard fine V - inizio VI): il muro ovest demolito, l'aula allungata di 12,22 m (in tutto 115 piedi, circa 34 m), con un'abside a ferro di cavallo rialzata e due vani ai lati (a destra una sacrestia, a sinistra il battistero, sporgente a sud), come Santo Stefano sulla via Latina; il portico separato dalla navata. ABSIDE a OVEST, fronte a EST (A).
- VI-VIII secolo: il bema rettangolare (verso il 600) e altri tramezzi.
- **Cripta anulare** con affreschi dell'VIII secolo (fig. 94: «Entrata alla cripta anulare (731-741)»: Gregorio III).

Fonti che divergono: Armellini sa solo che la chiesa antica sta «sotto il livello dell'attuale» e del tetto rifatto da Gregorio III con un monastero accanto. Sulla data del prolungamento le tre opinioni sopra.

Che cosa resta oggi: i resti della chiesa antica sotto quella del XII secolo (scavi del 1907 e seguenti), visitabili.

Confronto col modello: il modello ha dal 380 un'aula di 38 x 18 m col chiostro dal 731, sul contorno di oggi con l'abside a EST. NON tornano: (1) il verso, la chiesa antica ha l'abside a OVEST e la facciata monumentale a est; e la fonte dice che la chiesa del XII secolo le sta sopra «parallelamente all'asse principale», un poco spostata (la antica sta più a sinistra, cioè a sud, con la navata a quasi 5 m sotto la strada), e che dietro l'abside, «ad Ovest», non ci sono né edifici né strade: anche la chiesa di oggi ha dunque l'abside a ovest, e il verso del modello (E, 96°) è rovesciato di mezzo giro rispetto al contorno; (2) l'anno, la fonte dà il 310 circa (il modello 380); (3) le fasi: aula di 29,6 x 17,3 senza abside (o con una piccola) fino alla metà del V secolo, poi lunga circa 34 m con l'abside e i due vani ai lati. Torna l'aula a una navata (A) e l'anno 731 per i lavori di Gregorio III (cripta: A; il monastero è di Armellini).

### Per chi costruisce: San Crisogono

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| aula grande a una navata, fronte monumentale a EST con tre aperture ad arco, portici o vani lungo i fianchi, abside piccola o nessuna | 29,6 x 17,3 m di luce, muri di 0,74 m | CBCR I, pp. 153-155 e fig. 100 | A per l'aula; S per i portici dei fianchi | dal 310 circa |
| aula allungata a ovest con abside a ferro di cavallo e due vani ai lati (sacrestia a destra, battistero a sinistra, sporgente a sud) | lunga circa 34 m di luce più l'abside; il battistero circa 7,7 x 10,4 m (26 x 35 piedi) | CBCR I, pp. 155-156 | A per la forma; anno P (450-500: per esempio 470) | dal 470 circa |
| cripta anulare | — | CBCR I, fig. 94 | A | 731-741 — il modello non la sa disegnare |
| verso: abside a OVEST | girare la chiesa di mezzo giro sullo stesso contorno; spostarla di qualche metro a sud (misura non letta) | CBCR I, pp. 145-146 | A per il verso; S per lo spostamento | — |

### 3.9 Santa Cecilia (CBCR I, pp. 94-112)

Fonte letta: CBCR I, «D. Descrizione generale» (inizio), la ricostruzione della chiesa del IX secolo e «G. Cronologia» (pp. 110-112). Immagine GUARDATA: CBCR I, fig. 65, p. 100 (foglio 117, `fonti/cecilia-k-f117.jpg`): l'interno di oggi, con le arcate su pilastri (le colonne murate dentro), l'abside in fondo, il ciborio del Duecento.

Che cosa dice la fonte:
- «ha il suo asse principale da Est a Ovest»; dietro l'abside la via Anicia, verso ovest; davanti all'atrio la via dei Vascellari: ABSIDE a OVEST, atrio a EST (A).
- PRIMA: case romane dal I secolo a. C. al IV (forse VI) d. C. sotto la chiesa; «alcune stanze del titulus originario» d'uso ecclesiastico «almeno fin dal V secolo»; nessuna chiesa propria prima di Pasquale I.
- La basilica di Pasquale I (817-824, «costruzione uniforme», dal Liber Pontificalis): navata con TREDICI ARCATE per parte; navata larga 14,36-14,65 m, lunga 39,12 m di luce; navatelle larghe 4,15-4,80 m coi muri e le colonne; abside semicircolare di 8,90 m di diametro con quattro finestre e il mosaico; CRIPTA ANULARE; colonne a 2,65 m, alte 4,34 m, archi a quasi 20 piedi; una finestra sopra ogni arcata; navata alta 12,90 m, navatelle 7,35 m; nessuna finestra nelle navatelle; facciata con tre finestre; nessuna galleria in origine (le gallerie e le quattro colonne della galleria delle monache sono dopo il 1300); forse una cappella sul fianco destro (il «bagno di Santa Cecilia»: come la cappella di San Zenone a Santa Prassede).
- ATRIO davanti, con quattro portici su colonne ad arco, larghi 3,65 m (fondazioni viste da Giovenale nel 1892), forse un poco fuori asse rispetto alla chiesa; un'ala misura 25,30 m. Il portico di oggi in fondo all'atrio, davanti alla facciata (due pilastri e quattro colonne con l'architrave): la parte bassa dell'architrave ha mosaici del XIII secolo, i capitelli ionici sono medievali, «simili ai capitelli medioevali ionici del portico di S. Lorenzo fuori le mura» (p. 98); la parte alta e l'iscrizione sono del cardinale Acquaviva (Settecento). Che esistesse un portico al tempo di Pasquale I la fonte non lo dice.

Fonti che divergono: Armellini dice un «portico esteriore … sostenuto da quattro antiche colonne» (il modello lo mette dall'820); per Krautheimer il portico che si vede è medievale (architrave e capitelli del XIII secolo circa): per l'820 nessuna prova. Il monastero di Pasquale I (Armellini, Liber Pontificalis) non è descritto nella parte letta del Corpus.

Che cosa resta oggi: la pianta e la struttura della basilica di Pasquale I, l'abside col mosaico, la cripta (rifatta); l'atrio rifatto dal XII al XVIII secolo.

Confronto col modello: tornano abside a ONO (fonte: O; A), la basilica dall'820 (A, anno nel pontificato), l'atrio (A); NON tornano: (1) prima dell'820 il modello ha un'aula di 30 x 14 m dal 499: la fonte non dà nessuna chiesa, solo stanze del titulus in una casa (aula S o nulla); (2) il portico in facciata dall'820 non ha prova (quello che si vede è del XIII secolo circa; Armellini lo dice di quattro colonne antiche, senza data); (3) le misure: la fonte dà circa 39 + 8,9 m di navata e abside e 24 m di larghezza coi muri, il contorno di oggi 53,3 x 24,3 (con il portico) torna bene nella larghezza.

### Per chi costruisce: Santa Cecilia

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| prima dell'820: nessuna aula separata; il titulus sta in stanze di una casa romana | togliere l'aula di 30 x 14 o dirla schema in scheda | CBCR I, p. 112 | A («nessuna indicazione circa una chiesa primitiva propria») | 499-820 |
| basilica di Pasquale I, abside a ovest, 13 arcate per parte, navatelle senza finestre, cleristorio con una finestra per arcata | navata 14,5 x 39,1 m, abside 8,9 m; larghezza in tutto circa 24 m; navata alta 12,9 m, navatelle 7,35 | CBCR I, pp. 110-111 | A; anno S (820 nel pontificato 817-824) | dall'820 |
| atrio a quattro portici ad archi, un poco fuori asse | portici larghi 3,65 m; un lato di 25,30 m | CBCR I, pp. 111-112 | P | dall'820 |
| portico in facciata | — | Armellini contro CBCR I | divergenza: togliere o dire in scheda | — |
| cripta anulare | — | CBCR I | A | 820 — il modello non la sa disegnare |

### 3.10 Santa Prassede (CBCR III, pp. 232-259)

Fonte letta: CBCR III, «D. General description» (inizio), misure dell'«E. Analysis», «F. Reconstruction», «G. Chronology» (pp. 240-258). Immagine GUARDATA: CBCR III, fig. 226, p. 256 (foglio 268, `fonti/prassede-k-f268.jpg`), «Reconstruction of church» (disegno di Corbett): scala da via di San Martino, portichetto, atrio a quadriportico con arcate, navata con colonne ad architrave, transetto stretto, abside rialzata con la cripta, cappella a croce sul fianco destro (il campanile nel disegno è romanico: non va disegnato).

Che cosa dice la fonte:
- «The axis of the church is north-south with a slight inclination towards the west; the altar is at the north end»; l'entrata a SUD, per una lunga scala dal lato nord di via di San Martino (il clivo Suburano), davanti un atrio a colonne. ABSIDE a NORD (A).
- Costruita «in its entirety by Paschal I, between 817 and 824».
- Navata interna «36 m. long, 14 m. wide and 15 m. high»; navatelle di 5,5 m; colonnati ad ARCHITRAVE alti 5 m, dodici intercolumni con undici colonne (o tredici sostegni) per parte; dodici finestre nel cleristorio (1,40 m, una per intercolumnio); TRANSETTO stretto, interno 6 x 30,50 m, alto come la navata, sporgente oltre i muri delle navatelle, sei finestre per ala; arco trionfale largo 10,50 m e alto 13 m; abside aperta sul muro nord del transetto, rialzata, con CRIPTA ANULARE; una porta sola dall'atrio; atrio a quadriportico ad archi, coi portici alti (forse con un piano sopra); tetti di legno a vista; abside e cappella di San Zenone a volta. La cappella di SAN ZENONE (a croce, mosaici) sta contro il muro della navatella EST (destra).
- La chiesa più antica: il titulus c'è dalla fine del V secolo; il Liber Pontificalis dice che Pasquale la rifece in un posto un poco distante; un frammento di semicatino di circa 12 m presso l'angolo sud-ovest dell'atrio potrebbe indicare una chiesa orientata a sud, ma potrebbe venire da edifici romani: «at present no archaeological evidence supports the existence of a regular church building»; il posto più probabile del titulus è l'insula romana sotto l'atrio e la facciata lungo via di San Martino.
- Più tardi: campanile romanico, archi di traverso nella navata (XI-XIII secolo), portichetto su via di San Martino nella parte bassa romanico, cappelle del Cinquecento.

Fonti che divergono: Armellini dice «due oratorj, uno a destra e l'altro a sinistra» e «dietro l'abside edificò un monastero»; Krautheimer, nelle pagine lette, nomina solo la cappella di San Zenone sul fianco destro (del monastero non si parla nelle pagine lette). Il frammento di catino: chiesa più antica orientata a sud o resto romano, le due letture sono date dalla fonte.

Che cosa resta oggi: quasi tutta la chiesa di Pasquale I, coi mosaici dell'abside, dell'arco e della cappella di San Zenone.

Confronto col modello: NON torna il verso: il modello ha l'abside a OSO (237°), la fonte a NORD (con lieve inclinazione a ovest). Non tornano: il transetto (manca), l'atrio (manca), le due «cappelle» simmetriche (la fonte: una, a croce, sul fianco est), le misure (la larghezza del modello 26 m contro 14 + 2 x 5,5 = 25 m più i muri: torna; ma il contorno di oggi è 47,5 x 44,7, quasi quadrato, per le cappelle del Cinquecento). Torna la basilica dall'820 (A; anno nel pontificato). Il titulus del 499 come aula di 26 x 13 m dove sorgerà la basilica: la fonte dice che un'aula separata non è provata, e il posto probabile è l'insula SOTTO l'atrio, a sud.

### Per chi costruisce: Santa Prassede

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a NORD (leggermente verso ovest), entrata da sud con scala e atrio | girare la chiesa | CBCR III, p. 240 | A | dall'820 |
| basilica con transetto stretto e sporgente, colonnati ad architrave, 12 finestre per parte, abside rialzata sul transetto | navata 36 x 14 x 15 m; navatelle 5,5 m; transetto 30,5 x 6 m | CBCR III, pp. 242-246 | A; anno S (820 nel pontificato 817-824) | dall'820 |
| atrio a quadriportico ad archi a sud, con la scala da via di San Martino | dimensioni non lette (dalla figura: lungo circa quanto metà navata) | CBCR III, fig. 226 | A per la forma; S per le misure | dall'820 |
| una cappella a croce (San Zenone) sul fianco est, non due oratori simmetrici | — | CBCR III, p. 240 | A (con la divergenza di Armellini in scheda) | dall'820 |
| prima dell'820: il titulus in un'insula romana sotto l'atrio, non un'aula al posto della basilica | — | CBCR III, p. 258 | P | 499-820 |
| transetto e cripta | — | — | il modello sa una «nave traversa» (`tr`) di schema; cripta anulare: non la sa |

### 3.11 Santa Maria in Domnica (CBCR II, pp. 308-321)

Fonte letta: CBCR II, «D. General description», parte dell'«E. Analysis», «F. Reconstruction» e «G. Chronology» (pp. 312-321). Immagine GUARDATA: CBCR II, fig. 240, p. 316 (foglio 332, `fonti/domnica-k-f332.jpg`), pianta e alzato di Labrouste: tre navate su dieci colonne per parte, tre absidi (la mediana grande, le laterali piccole e semicircolari), portico a pilastri davanti (quello del Cinquecento: non va disegnato prima di quella data).

Che cosa dice la fonte:
- Asse «east-north-east to west-south-west»; il portico guarda via della Navicella a est: ABSIDI a OSO (A). Tre navate, «terminating in three semicircular apses».
- Prima: una diaconia c'era al tempo di Leone III, col suo oratorio (doni nel Liber Pontificalis), ma «no trace of this early sanctuary has yet been found»; forse in stanze della Statio (caserma) dei Vigili; Pasquale la trovò «jam ruine proximam».
- La chiesa di Pasquale I, «firmly dated» nel suo pontificato (forse 818-822), tutta d'un getto salvo il portico: lunga 36,50 m coi muri della facciata e dell'abside, larga 21,35 m coi muri delle navatelle, navata di 11,60 m; dieci arcate per parte su colonne di granito (i doni di Pasquale: «twenty curtains … in arcos maiores»); navatelle alte 7,80 m; navata alta circa 12 m (incerto); finestre del cleristorio a tutto sesto, larghe 1,20 e alte 1,80 m, col davanzale a 9,20 m. Non si sa nulla della facciata antica né se ci fosse un nartece; il portico di oggi è del 1513-1514 (Andrea Sansovino) e ne sostituì uno più vecchio, forse medievale; cripta anulare non provata.
- Nessun restauro nel medioevo.

Fonti che divergono: Armellini «la prima tra le Diaconie» (onorifico, non una data); per Krautheimer l'oratorio della diaconia è senza tracce, il posto ignoto.

Che cosa resta oggi: tutta la chiesa di Pasquale I con l'abside a mosaico, sotto i rifacimenti del Cinquecento.

Confronto col modello: torna il verso (OSO, 249°: A); torna la basilica dall'818 (A); NON tornano: (1) le misure, il modello la fa larga 26 m (fonte 21,35 m coi muri) e lunga quanto il contorno di oggi (40,4 m, col portico del Cinquecento; la chiesa è 36,5 m); (2) le tre absidi (il modello ne ha una sola); (3) la diaconia del 700 come edificio di 24 x 13 m al posto della chiesa: la fonte non ne sa la forma né il posto (S, da dire in scheda).

### Per chi costruisce: Santa Maria in Domnica

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica a tre navate con TRE absidi a OSO, dieci arcate per parte | 36,5 x 21,35 m coi muri; navata 11,6 m; navatelle alte 7,8 m, navata circa 12 m | CBCR II, pp. 319-320 e fig. 240 | A; anno A (818, nel pontificato) | dall'818 |
| nessun portico prima del 1513 (forse uno medievale, data ignota) | — | CBCR II, p. 319 | A | — |
| diaconia prima dell'818: forma e posto ignoti, forse in stanze della caserma dei Vigili a sud | lasciare il nucleo di schema, dirlo in scheda | CBCR II, p. 320 | S | 700-818 (data d'inizio non letta: Leone III è 795-816) |
| tre absidi | — | — | il modello ne disegna una sola |

### 3.12 Santi Quattro Coronati (CBCR IV, pp. 1-35 circa)

Fonte letta: CBCR IV, parti della descrizione, «1. The Fourth Century Hall», «2. A Sixth or Seventh Century Construction», «3. The Carolingian Church» e «G. Chronology» (pp. 27-33). Il testo del volume IV su archive.org ha un riconoscimento dei caratteri pessimo: letto lo stesso, controllando i numeri sulla pagina fotografata. Immagine GUARDATA: CBCR IV, pp. 28-29 (foglio 19, `fonti/coronati-k-f19.jpg`, fotografia del libro aperto): fig. 28 pianta dell'aula absidata del IV secolo; fig. 29 pianta della basilica carolingia (abside a ovest, atrio quadrato a est con la torre sull'ingresso); fig. 30 veduta della torre-porta e del portico da nord-est (disegni di Corbett).

Che cosa dice la fonte:
- **Aula del IV secolo** (muratura come la basilica Lateranense di Costantino): aula SENZA navatelle con l'abside a ovest («the apse is appropriately laid out pointing west»); le fondazioni del muro nord sono lunghe più di 120 piedi (circa 35,5 m), quasi larga come la basilica di Giunio Basso, ma più lunga; pavimento 1,25 m sotto quello di oggi; un contrafforte sul ciglio della scarpata a nord. Forse sala di ricevimento di una domus, diventata chiesa prima del 499 («titulus Aemilianae», se è lo stesso); oppure aula della comunità dalla metà del IV secolo: la fonte lascia aperte le due letture.
- **VI-VII secolo**: solo un pavimento (VI secolo o poco dopo) a nord dell'aula, forse un vano laterale o una navatella; Onorio I (625-638) «fece, dedicò e dotò» la chiesa secondo il Liber Pontificalis, senza «a solo»: per la fonte forse dedicò ai quattro santi l'aula che c'era. Nessun muro del VII secolo è riconosciuto.
- **Basilica carolingia** di Leone IV (847-855, Liber Pontificalis): tenne l'abside antica, rasò i muri dell'aula fino a farne gli stilobati dei colonnati; tre navate, «160 R. ft. long and 100 R. ft. wide» (circa 47,4 x 29,6 m); colonne con architrave, sedici per parte (i 34 veli donati da Leone IV); a nord una grande sostruzione a terrazza per la navatella; una porta sola a est sull'asse; cripta anulare con la camera delle reliquie; ATRIO quadrato a EST con quadriportico di cinque arcate per lato; sull'ingresso dell'atrio una TORRE-PORTA alta e quadrata con una loggia ad arcate in cima; forse un portico ad arcate fuori. Tre cappelle (Santa Barbara, San Nicola, San Sisto, nominate sotto Leone IV) e una sagrestia sulla terrazza nord.
- Bruciata dai Normanni nel 1084, rifatta da Pasquale II: fuori dalla nostra età.

Fonti che divergono: la data e la natura dell'aula (sala di domus o aula della comunità; IV secolo per la muratura); che il «titulus Aemilianae» sia la stessa chiesa (la fonte dice «not entirely certain»).

Che cosa resta oggi: l'abside, gli archi e le colonne della metà ovest della chiesa antica dentro i muri della chiesa di oggi, che ne occupa la metà ovest (la metà est è il cortile interno); la cripta rifatta nel Seicento; il muro nord dell'atrio prosegue oltre l'angolo. La fonte dice carolingia «the aisled basilica with its trabeated colonnade, atrium, and gate tower»; quanto della torre sia oggi carolingio non l'ho letto.

Confronto col modello: torna il verso (abside a ovest, 275°: A); torna la basilica dall'850 (A, nel pontificato 847-855). NON tornano: (1) l'aula prima: per la fonte è del IV secolo (il modello 450) ed è lunga più di 35 m (il modello 28 x 14); (2) la basilica del 630 (il modello cambia forma con Onorio I): la fonte non trova muri del VII secolo, l'aula resta aula fino a Leone IV; (3) la basilica carolingia è lunga circa 47 m più l'atrio (il contorno di oggi, 35,9 m, è la chiesa romanica ridotta alla metà ovest della navata); manca l'atrio quadrato con la torre-porta; il «corpo basso dietro l'abside» (`amb`) non ha riscontro nelle pagine lette: a nord c'è la terrazza con le cappelle.

### Per chi costruisce: Santi Quattro Coronati

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| aula senza navatelle con abside a ovest | lunga più di 35,5 m (larghezza come la navata carolingia: non letta in metri) | CBCR IV, p. 28, fig. 28 | A per la forma; anno P (IV secolo: 350 circa) | dal 350 circa |
| niente basilica nel 630: l'aula resta, dedicata da Onorio I | — | CBCR IV, pp. 32-33 | P | 630-847 |
| basilica di Leone IV a tre navate, abside a ovest, colonne con architrave, cripta anulare | 47,4 x 29,6 m | CBCR IV, p. 29 | A; anno A (850, nel pontificato) | dall'850 |
| atrio quadrato a est, cinque arcate per lato, torre-porta sull'asse con loggia in cima | lato dell'atrio non letto (dalla fig. 29 circa due terzi della larghezza della chiesa) | CBCR IV, pp. 29-30, figg. 29-30 | A per la forma; S per le misure | dall'850 |
| terrazza a nord con cappelle e sagrestia, invece del corpo dietro l'abside | terrazza lunga 120 piedi (circa 35,5 m) da est a ovest | CBCR IV, p. 30 | P | dall'850 |
| torre-porta | — | — | il modello non sa disegnare una torre sulla porta dell'atrio |

### 3.13 Sant'Eustachio (CBCR I, pp. 216-217) — CHIUSA A METÀ: nessuna immagine guardata

Fonte letta: CBCR I, pp. 216-217 (voce breve, tutta). Immagine: NESSUNA. Krautheimer non pubblica piante né figure di questa chiesa; la ricerca su Wikimedia Commons («Sant Eustachio Roma facciata») ha dato solo libri a stampa senza pertinenza. Restano da guardare le vedute che la fonte cita (elenco in «Da far aprire»).

Che cosa dice la fonte:
- Primo edificio ecclesiastico nominato nel 715-731: lo «xenodochium in platana» fondato da Gregorio II «nelle rovine delle Terme Neroniane-Alessandrine»; sotto Leone III «diaconia Sancti Eustatii», sotto Gregorio IV «basilica beati Eustacii». «Non si sa, se già in quell'epoca esistesse una chiesa propria nella diaconia»; «finora nessuna traccia è apparsa di elementi strutturali dell'epoca paleocristiana».
- Colonne donate nel 991 da Stefania (iscrizione letta da Kirchner, oggi perduta); riconsacrata nel 1196 da Celestino III; campanile del XII-XIII secolo; rifatta nel 1701.
- La chiesa prima del 1701 (descrizione del 1662, pubblicata da Armellini): lunga 152 palmi (33,90 m) e larga 81¼ palmi (17,75 m), tre navate con otto colonne per parte; davanti un nartece aperto su quattro colonne (Fra Santi 1588, Cruyl 1664); tre absidi dietro (pianta tolemaica del 1472); una «cripta circolare» sotto l'altare, che per Krautheimer ricorda una cripta dell'XI secolo. Di quando sia questa chiesa la fonte non lo sa: forse di Celestino III, forse di Stefania, forse più antica.

Confronto col modello: il modello mette dal 720 una basilica di 34 x 18 m col portico: sono le misure della chiesa descritta nel 1662, portate all'VIII secolo senza prova. Per la fonte nel 720-852 c'è uno xenodochio e una diaconia nelle rovine delle terme di Nerone e di Alessandro, forma ignota; una «basilica» è nominata solo sotto Gregorio IV (827-844), senza misure. Il verso (N, 351°) viene dal contorno della chiesa del 1701.

### Per chi costruisce: Sant'Eustachio

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| 720-830: diaconia con xenodochio dentro le rovine delle terme, non una basilica; se resta un edificio, è un'aula di schema detta in scheda | — | CBCR I, p. 216 | S | dal 720 |
| dall'830 circa: «basilica» nominata (Gregorio IV), forma ignota; le misure del 1662 (33,9 x 17,75 m, tre navate, otto colonne, tre absidi) valgono per una chiesa di data ignota | — | CBCR I, p. 216 | S (dirlo in scheda) | dall'830 |
| portico a quattro colonne: visto nel 1588 e nel 1664, data ignota | togliere prima dell'852, o dirlo in scheda | CBCR I, p. 217 | S | — |

### 3.14 San Teodoro (CBCR IV, pp. 279-290 circa)

Fonte letta: CBCR IV, inizio della voce, storia, analisi della rotonda, dell'abside e dell'arco antico (pp. 279-286; testo dal riconoscimento dei caratteri pessimo, numeri ricontrollati sulla pagina fotografata). Immagine GUARDATA: CBCR IV, pp. 284-285 (foglio 147, `fonti/teodoro-k-f147.jpg`, fotografia del libro aperto): fig. 233, pianta di Bartoli della chiesa e degli Horrea Agrippiana (la rotonda con l'abside verso il Palatino e il clivo della Vittoria, il cortile davanti verso via di San Teodoro; la chiesa sta nella parte sud del cortile degli horrea); fig. 234, muro di opera listata delle botteghe o case tarde dentro gli horrea.

Che cosa dice la fonte:
- Non documentata prima della fine dell'VIII secolo: «diaconia sancti Theodori», doni di Leone III (802-803 e 806) e di Gregorio IV; ma «like other diaconiae», doveva avere un oratorio o una chiesa fin dall'inizio, e il mosaico dell'abside mostra che la chiesa era più antica.
- La ROTONDA è tutta del Quattrocento: «the rotunda proper dates in its entirety from the time of Nicholas V; only the apse with its mosaic and perhaps part of the chancel bay are of Early Christian date». La chiesa antica «must have been in bad shape» a metà del Quattrocento; Niccolò V tentò di restaurarla, crollò, e la rifece «somewhat further back and slightly smaller».
- Abside: mosaico del tardo VI secolo o, meglio, «the years around 600»; la chiesa di cui l'abside è l'ultimo resto è di quella data. Dietro l'abside, un arco più antico (forse V secolo) a 2 m a sud dell'asse, di una struttura precedente.
- La chiesa sta dentro gli Horrea Agrippiana, nella parte sud del cortile, fra botteghe e abitazioni tarde di data incerta (IV-VII secolo).
- Della pianta della chiesa antica, fuori dall'abside, la fonte non sa nulla nelle pagine lette.

Fonti che divergono: Armellini la dice «antichissima chiesa di forma circolare»; per Krautheimer la forma rotonda è del Quattrocento e la rotonda non ha nessun muro antico (contro i Fasolo e De Rossi, che vi vedevano murature romane o paleocristiane).

Che cosa resta oggi: l'abside col mosaico (rifatto in gran parte nel 1643-1644) dentro la rotonda di Niccolò V e i lavori di Carlo Fontana del 1705.

Confronto col modello: il modello ha dal 580 una ROTONDA di 18 x 18 m con asse a scelta. NON tornano: (1) la forma: la rotonda è del Quattrocento; prima c'era una chiesa di forma ignota con un'abside, un poco più grande e più avanti (verso via di San Teodoro) di quella di oggi; (2) il verso: l'abside guarda il Palatino (dalla fig. 233, a est-nord-est circa), non a scelta. Torna l'anno indicativo (580; fonte: tardo VI secolo o verso il 600: A per l'ordine di grandezza).

### Per chi costruisce: San Teodoro

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| niente rotonda: un'aula con abside (forma dell'aula ignota: schema, detto in scheda), un poco più avanti della rotonda di oggi | aula di schema, più grande della rotonda di oggi | CBCR IV, p. 286 | A che non è rotonda; S per la forma | dal 600 circa |
| abside verso il Palatino, cortile davanti verso via di San Teodoro | verso misurato dalla fig. 233 (a occhio: a est-nord-est) | CBCR IV, fig. 233 | P | dal 600 circa |
| dentro gli Horrea Agrippiana, fra botteghe e case tarde | — | CBCR IV, pp. 284-285 | A | — |

### 3.15 San Lorenzo in Lucina (CBCR II, pp. 159-184) — una delle forme generiche

Fonte letta: CBCR II, inizio della «D. General description», «F. Reconstruction» (a-d) e «G. Chronology» (pp. 162, 179-184). Immagine GUARDATA: CBCR II, fig. 143, p. 173 (foglio 183, `fonti/lucina-k-f183.jpg`): la fine sud del cleristorio ovest, con l'arco di mattoni di una finestra paleocristiana larga circa 3,10 m murata dentro la muratura medievale.

Che cosa dice la fonte:
- Asse parallelo alla via Lata, 60 m a est; la fronte guarda «roughly north» la piazza; «the apse projects southwards»: ABSIDE a SUD (A).
- Prima: resti del II secolo (una sala a due o più navate con pilastri a croce e volte, forse un portico o un edificio commerciale) e muri del IV secolo; il titulus «in Lucinis» c'è nel 366 (elezione di Damaso), quasi certamente qui; non si sa quando e come i resti divennero titulus.
- La BASILICA paleocristiana di SISTO III (432-440, Liber Pontificalis: la chiesa di San Lorenzo «quod Valentinianus Augustus concessit»; l'abside e la navatella destra occupavano suolo pubblico, il quadrante dell'orologio di Augusto): navata lunga 43,84 m coi muri della facciata e dell'arco (circa 150 piedi), larga 13,25 m di luce; navata e navatelle insieme 24,75 m di luce, 25,50 m da asse ad asse dei muri esterni; muri della navata alti più di 14,50 m; dieci finestre per parte larghe circa 3,10 m; nove sostegni per parte, quasi certamente colonne con archi (non provato); arco trionfale su due colonne, alto 13,55 m; abside su un semicerchio di raggio interno 6,80 m, molto allungata (profonda 11 m), con muro sottile (0,70 m) e quindi forse coperta di legno; lunghezza interna 53,80 m dalla facciata al fondo dell'abside; le navatelle finivano all'arco; tre porte in facciata, nessuna finestra vista in facciata; tetti di legno.
- Primo rifacimento di ADRIANO I (772-795): abside rinforzata fino a più di 2 m e voltata; una stanza con absidiola a destra del presbiterio (sagrestia o battistero).
- La chiesa con nove pilastri per parte e archi è del pieno medioevo (rifatta quasi per intero dopo l'852); il nartece di oggi è medievale.

Fonti che divergono: Ferrua contro l'attribuzione a Sisto III (la fonte la tiene). Nelle schede del modello la chiesa è una forma generica.

Che cosa resta oggi: le due pareti alte della navata con i resti delle finestre del V secolo, le fondazioni e la parte bassa della facciata, il muro sinistro del presbiterio e l'abside (sotto la chiesa del Seicento).

Confronto col modello: il modello ha dal 370 un'aula col portico, forma generica, abside a SSE dal contorno (curvo): il verso torna (A). NON tornano: (1) la forma, una BASILICA a tre navate dal 432-440, non un'aula; (2) le misure: 25,5 x circa 56 m coi muri (il contorno di oggi 61,1 x 23,4 torna bene); (3) l'anno: prima del 432 c'è un titulus in edifici più antichi, forma ignota (370 per il titulus va bene, ma come «aula» è schema); (4) il portico: nessuno letto prima dell'852 (il nartece di oggi è medievale).

### Per chi costruisce: San Lorenzo in Lucina

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica a tre navate, abside a sud molto allungata, nove sostegni per parte (colonne con archi: probabile), dieci finestre larghe per parte | navata 13,25 m di luce, in tutto 25,5 m; lunga 53,8 m dentro; navata alta circa 14,5 m | CBCR II, pp. 179-180 | A per misure e verso; P per le colonne | dal 435 (pontificato 432-440) |
| prima del 435: titulus in edifici più antichi; se resta un nucleo, aula di schema detta in scheda | — | CBCR II, p. 182 | S | 366-435 |
| nessun portico in facciata prima dell'852 | togliere `p` | CBCR II, p. 181 (nartece medievale) | P | — |
| abside rinforzata e stanza con absidiola a destra del presbiterio | — | CBCR II, pp. 181, 183 | A; anno A (Adriano I, 772-795: 780) | dal 780 |

### 3.16 San Martino ai Monti (CBCR III, pp. 87-124)

Fonte letta: CBCR III, «F. Reconstruction» (1-4) e «G. Chronology» (pp. 115-124), per estratti. Immagine GUARDATA: CBCR III, figg. 97-98, p. 111 (foglio 123, `fonti/martino-k-f123.jpg`): pianta di Sallustio Peruzzi del 1550 (navata con l'abside semicircolare in fondo, presbiterio con la pergula di sei colonne e il ciborio a quattro colonne) e la facciata nel 1588 (Fra Santi: facciata a capanna con occhio e finestra, recinto davanti).

Che cosa dice la fonte:
- La SALA ROMANA a ovest della basilica (il cosiddetto titulus Equitii): sala di 50 x 60 piedi a sei crociere su due pilastri, probabilmente commerciale (III secolo), unita poi all'edificio «P» a est; nessuna prova d'uso cristiano prima del VI secolo (una nicchia col ritratto a mosaico di un santo, forse Silvestro).
- La chiesa di San Martino di papa SIMMACO (498-514, Fragmentum Laurentianum): «probabile» che la basilica del IX secolo abbia preso il suo posto; la forma non è conosciuta (la sala fece da vestibolo).
- La BASILICA di Sergio II (844-847) e Leone IV (847-855), sopra un alto terrapieno artificiale: navata con abside e due navatelle; larga in tutto 26,40 m, navata 13,50 m, alta in origine 15,40 m, navatelle 6,65 m; colonne di spoglio con ARCHITRAVE, tredici intercolumni di 2,90 m per parte (i 24 veli di Sergio); abside con tre finestre ad arco; presbiterio rialzato di sette gradini con la pergula di sei colonne; camera delle reliquie forse con cripta anulare; TRE PORTE da SUD (quindi ABSIDE a NORD); davanti un ATRIO quadrato con quattro portici, scomparso; a sinistra (a ovest) le stanze del monastero di Sergio II e Leone IV su due piani; una torre con scala a chiocciola a nord.

Fonti che divergono: Apollonj Ghetti metteva la chiesa di Simmaco presso Santa Lucia in Selci; Krautheimer no (quelle strutture sono la prima Santa Lucia di Onorio I). Vielliard vedeva nella sala la riunione di una comunità del III secolo; Krautheimer non lo crede.

Che cosa resta oggi: la basilica del IX secolo nei muri e nelle colonne (rifatta nel Seicento), la sala romana sotto, a ovest.

Confronto col modello: tornano il verso (NO dal contorno curvo; fonte: abside a nord: A) e la basilica dall'847 con tre anni di cantiere (A; i lavori stanno fra 844 e 855). NON tornano: (1) l'atrio quadrato a sud e il monastero a ovest mancano; (2) prima dell'847 il modello ha un'aula di 36 x 16 m dal 500: per la fonte la chiesa di Simmaco c'era (A), ma la forma è ignota (S); (3) la sala romana a sei crociere a ovest, in uso religioso dal VI secolo, manca (resto vero, sotto la basilica di oggi: entra solo se il modello la sa disegnare).

### Per chi costruisce: San Martino ai Monti

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica su terrapieno, abside a NORD con tre finestre, colonne con architrave (13 intercolumni per parte) | larga 26,40 m (navata 13,50, navatelle 6,65), navata alta 15,40 m; lunghezza non letta in metri (13 x 2,90 = circa 38 m di colonnato più l'abside) | CBCR III, pp. 109-111 | A; anno A | dall'845 (cantiere 844-847) |
| atrio quadrato a sud con quattro portici | lato non letto (S: largo come la chiesa) | CBCR III, p. 121 | A per la forma; S per le misure | dall'847 |
| monastero a ovest, su due piani, e torre con la scala a nord | — | CBCR III, p. 121 | P | dall'847 |
| chiesa di Simmaco al posto della basilica, forma ignota: aula di schema detta in scheda | — | CBCR III, p. 123 | S | dal 500 |

### 3.17 San Marcello al Corso (CBCR II, pp. 205-215) — una delle forme generiche

Fonte letta: CBCR II, «D. General description» (verso), «F. Reconstruction», «G. Chronology», «H. Historical position» (pp. 208-215), per estratti. Immagine GUARDATA: CBCR II, fig. 168, p. 209 (foglio 219, `fonti/marcello-k-f219.jpg`): pianta generale con la chiesa barocca (abside a est), i tratti di muro paleocristiano sul fianco nord, il battistero ottagonale con la vasca a sei lobi a nord-est e muri romani più a nord, fino a via di San Marcello.

Che cosa dice la fonte:
- La chiesa di oggi (dopo il crollo del 1519) ha l'asse «nearly due west and east», facciata a ovest sul Corso, abside a est. Prima del 1519 l'asse era ROVESCIATO: l'abside stava verso il Corso (la sua arcata fu riusata come finestrone sopra la porta nuova), la chiesa si entrava da via di San Marcello, a EST; il campanile a sud-est; il battistero a circa 10 m dal muro est. Quindi la chiesa antica e quella romanica avevano l'ABSIDE a OVEST (A per la chiesa romanica; per quella paleocristiana la fonte non lo dice).
- Della domus (titulus dal primo IV secolo) nulla. Un tratto di muro di opera listata e mattoni, del 380-450, di un edificio che sostituì o rifece il titulus: «presumably» una basilica, ma «the archaeological evidence … is obviously insufficient to suggest even the vaguest outline»; una «basilica sancti Marcelli» nominata sotto Gregorio IV. La chiesa romanica (con transetto) è del secondo quarto del XII secolo.
- Battistero: vasca a sei lobi, profonda 1,20 m e larga 3,10 m, dentro un muro poligonale; la prima fase fra il V e il IX secolo (forse VIII).

Fonti che divergono: la data del battistero (V secolo per molti, VIII possibile per la fonte).

Che cosa resta oggi: tratti di muro paleocristiano nei muri nord, il battistero sotto la chiesa, parti della chiesa romanica nei muri di quella del Cinquecento.

Confronto col modello: il modello ha dal 418 una basilica larga 20 m col portico, forma generica, abside a ENE dal contorno curvo di oggi. NON torna il verso: prima del 1519 l'abside era a ovest, verso il Corso (A): il contorno di oggi non vale per il verso. La forma basilica è probabile (P); l'anno (418) sta dentro il 380-450 (P); il portico non è letto (S).

### Per chi costruisce: San Marcello al Corso

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a OVEST, verso il Corso; ingresso da est (via di San Marcello) | girare di mezzo giro | CBCR II, pp. 208-209 | A per la chiesa medievale; P per quella antica | — |
| basilica di schema, detta in scheda | misure non lette | CBCR II, p. 214 | P per il tipo, S per tutto il resto | dal 418 (fra 380 e 450) |
| battistero con vasca a sei lobi a est della chiesa, verso il cortile | vasca 3,10 m | CBCR II, p. 214 e fig. 168 | A per la cosa; S per l'anno (V-IX secolo) | dall'VIII secolo (scelta) |
| portico in facciata | togliere | — | S | — |

### 3.18 Santa Maria in via Lata (CBCR III, pp. 72-82)

Fonte letta: CBCR III, «D. General description», inizio dell'«E. Analysis», «F. Reconstruction», «G. Chronology», «H. Historical position» (pp. 75-82). Immagine GUARDATA: CBCR III, fig. 71, p. 77 (foglio 89, `fonti/vialata-k-f89.jpg`), pianta delle celle usate dalla diaconia (disegno di Corbett, con scala e nord): sei celle degli horrea in due file, con l'abside sporgente sul muro EST delle due celle di mezzo (I e II); in tutto circa 15 x 18 m a occhio sulla scala.

Che cosa dice la fonte:
- Sotto la chiesa di oggi: un PORTICO romano lungo la via Lata (quattro file di pilastri di travertino con crociere, I-III secolo), poi diviso in celle di magazzino (horrea). Sei celle all'estremità nord del portico, voltate a botte con l'asse est-ovest, larghe circa 5 x 12 m le due di mezzo.
- La DIACONIA: sei celle unite con archi in due vani rettangolari di circa 5 x 12 m e due vani minori a nord; il vano di mezzo con un'ABSIDE (sul lato est, dalla fig. 71) era l'oratorio; il vano sud aveva il dipinto dei Sette Dormienti (primo quarto del VII secolo). La prima trasformazione forse nel V o VI secolo; uso ecclesiastico sicuro dal primo VII secolo. Uffici, magazzini e abitazioni non conosciuti: forse negli horrea a sud e negli edifici a ovest.
- Leone III fa doni alla diaconia; il Tevere allaga l'oratorio nell'845 (Sergio II) e poi sotto Benedetto III e Niccolò I, così alto da coprire le porte: la chiesa stava molto più in basso di oggi.
- La chiesa superiore è del 1049 (abside a ovest, contro un arco romano sul Corso); quella di oggi del 1491-1506, con la facciata di Pietro da Cortona.

Che cosa resta oggi: le celle con l'oratorio, sotto la chiesa, con le pitture.

Confronto col modello: il modello ha dal 700 una diaconia di schema (aula larga 15 m e corpo basso), abside a OSO dal contorno di oggi. NON tornano: (1) la diaconia non è un edificio a sé: è un gruppo di celle voltate DENTRO gli horrea del portico lungo la via Lata, al livello antico, con l'abside a EST; fuori, chi passava vedeva il portico-magazzino, non una chiesa; (2) l'anno: dal primo VII secolo (il modello 700); (3) il verso del modello (OSO) vale solo per la chiesa del 1049.

### Per chi costruisce: Santa Maria in via Lata

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| nessuna chiesa a sé: l'oratorio è nelle celle degli horrea lungo la via Lata (se il portico c'è nel modello, la diaconia è una sua parte) | gruppo di circa 15 x 18 m, celle di 5 x 12 m, abside a est | CBCR III, pp. 77-79, fig. 71 | A | dal 610 circa |
| se il modello tiene un corpo visibile, è un edificio di schema basso, detto in scheda | — | — | S | — |
| allagata nell'845 | per le scene, non per la forma | CBCR III, p. 75 | A | 845 |

### 3.19 Santa Martina (CBCR III, pp. 82-86)

Fonte letta: CBCR III, pp. 82-86 (voce intera). Immagine GUARDATA: CBCR III, fig. 73, p. 84 (foglio 96, `fonti/martina-k-f96.jpg`), pianta di Antonio da Sangallo il giovane di Santa Martina e di Sant'Adriano: aula lunga con l'abside in fondo, vani e scale accanto.

Che cosa dice la fonte:
- La chiesa vecchia, distrutta per quella di Pietro da Cortona (1635-1644), era «a long single-naved building», «in all probability» il SECRETARIUM SENATUS (un'iscrizione nell'abside ricordava il rifacimento del prefetto Flaviano Annio Eucario nel 407); fianchi di grandi blocchi di travertino (I-II secolo d. C.).
- Divenne chiesa fra il 539 (il senato funziona fino alla guerra gotica) e il 772 (prima menzione, sotto Adriano I, «basilica Sancte Martine»); forse sotto Onorio I (625-638), quando la Curia divenne Sant'Adriano, ma nessuna biografia lo dice. Leone III rifece il tetto.
- Misure: aula lunga 23,40 m e larga 10,03 m (anonimo del 1635, il più fedele); Sangallo 23,19 x 8,92 m; Baldassarre Peruzzi 21,38 x 8,34 m; abside larga 3,79 m (anonimo), 8,02 m (Sangallo) o 5,47 m (Peruzzi); «a long hall with an apse opposite the entrance on the long axis»; davanti all'ingresso vani piccoli; facciata di mattoni con tre finestre nel Cinquecento; sul fianco est verso Sant'Adriano un grande arco poi murato.
- Nulla si sa di come fu cambiata per farne una chiesa: pianta e muri «apparently remained unchanged».

Fonti che divergono: le tre piante sulle misure e sull'abside (sopra). Il Secretarium come origine è «in all probability».

Che cosa resta oggi: nulla della chiesa vecchia (rifatta dal 1635).

Confronto col modello: il modello ha dal 630 un'aula di 20 x 12 m, forma generica, asse a scelta, nascosta nei Fori (riserva 616). Tornano il tipo (aula con abside: A) e l'anno indicativo (630, dentro il 539-772: P). NON tornano: le misure (23,4 x 10 m), il materiale (fianchi di travertino a grandi blocchi), il verso (asse lungo con l'abside di fronte all'ingresso; dalla pianta di Sangallo l'aula sta accanto a Sant'Adriano, parallela: verso da riportare sulla scena con la pianta, non fatto).

### Per chi costruisce: Santa Martina

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| aula a una navata con abside, fianchi di blocchi di travertino, il vecchio Secretarium Senatus (l'edificio c'è già prima: è lo stesso, cambia uso) | 23,40 x 10,03 m; abside larga 3,8-8 m (le piante divergono) | CBCR III, pp. 85-86 | A per la forma; P per l'origine | edificio dal I-II secolo; chiesa dal 630 circa (fra 539 e 772) |
| verso e posto accanto a Sant'Adriano dalla pianta di Sangallo | — | CBCR III, fig. 73 | da misurare | — |

### 3.20 Santa Maria in Trastevere (CBCR III, pp. 65-71)

Fonte letta: CBCR III, «C. Documents» (772-858), «D. General description» e la parte sui resti sotto il pavimento (pp. 66-70). Immagine GUARDATA: CBCR III, figg. 59-60, p. 68 (foglio 80, `fonti/trastevere-k-f80.jpg`): facciata e nartece prima del 1702 (Carlo Fontana): è la chiesa del XII secolo, col campanile: NON va disegnata prima di quella data.

Che cosa dice la fonte:
- La chiesa di oggi è di Innocenzo II (dal 1139): asse ovest-est, undici colonne con architrave per parte, transetto rialzato, abside semicircolare; «nothing antedating the twelfth century survives above ground».
- Una «basilica» c'era già nel secondo quarto del IV secolo, accanto a una domus ecclesiae più antica (titulus Callisti): «Neither the size nor the plan of this fourth century basilica are known».
- Adriano I (772-795) la restaurò «noviter in integro ex omni … parte» (non si sa che cosa cambiò). Sotto Leone III e Gregorio IV la navata finiva in un'ABSIDE, e l'abside «faces west» (Liber Pontificalis: la cripta di Gregorio IV «in occidentali plaga … in ambitu abside»). Gregorio IV (827-844) rialzò l'abside con l'altare sopra una confessione aperta a est, un presbiterio ampio davanti, un matroneo a nord, una copia della cappella del presepe. Leone IV restaurò l'abside cadente; Benedetto III (855-858) la rifece dalle fondamenta e restaurò portico, battistero (nominato qui per la prima volta) e sagrestia.
- Sotto il pavimento, viste negli anni 1860: gradini dell'abside del IX secolo, resti forse della basilica del IV secolo (parte di un'abside più antica, un pavimento in opera settile). Plutei del IV e del IX secolo nel nartece.

Che cosa resta oggi: sopra terra nulla prima del XII secolo; sotto il pavimento resti del IX e forse del IV secolo, non rilevati.

Confronto col modello: tornano il verso (abside a O: A) e la basilica (dal 780 nel modello: la fonte dice basilica già nel IV secolo, poi restaurata «in integro» da Adriano I). NON tornano: (1) prima del 780 il modello ha un'aula larga 20 m dal 340: la fonte dice «basilica» dal IV secolo, misure e pianta ignote (tipo: P; forma: S); (2) il chiostro dall'828 non è nelle pagine lette (Gregorio IV fa il matroneo e il presepe; il monastero non è letto qui: da cercare); (3) un portico è nominato solo nell'855-858 (Benedetto III lo restaura): dunque c'era prima dell'852, data ignota.

### Per chi costruisce: Santa Maria in Trastevere

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica dal IV secolo (forma ignota: schema), abside a OVEST | misure non note (il contorno di oggi è la chiesa del XII secolo) | CBCR III, p. 68 | A per il tipo «basilica» e per il verso; S per la forma | dal 340 |
| restauro di Adriano I senza cambio di forma noto | — | CBCR III, p. 66 | A per il fatto, S per la forma | 780 |
| portico e battistero c'erano prima dell'855 (data ignota) | — | CBCR III, p. 67 | P | prima dell'852 |
| il chiostro dell'828: non trovato nelle pagine lette | togliere o cercare la fonte | — | S | — |

### 3.21 Santi Giovanni e Paolo (CBCR I, pp. 267-300)

Fonte letta: CBCR I, «F. Ricostruzione» (I-III, la basilica di Pammachio e i progetti 1 e 2) e «G. Date», «H. Posizione storica» (pp. 293-300), per estratti; p. 284 sulla pagina fotografata. Immagine GUARDATA: CBCR I, fig. 155, p. 284 (foglio 301, `fonti/giopaolo-k-f301.jpg`): pianta della basilica prima del 1715 (Rondinini): navata con tredici archi, l'abside grande, larga quasi quanto la navata, il nartece davanti; e il testo della p. 284.

Che cosa dice la fonte:
- Prima: case romane lungo il clivo di Scauro (una facciata a portico del III secolo con almeno due piani sopra), una delle quali fu forse titulus dalla metà del III secolo; affreschi cristiani del primo IV secolo; confessione della seconda metà del IV secolo; l'altare della sala d'assemblea al primo piano «vicino al muro E.».
- La BASILICA di PAMMACHIO (morto nel 410), costruita in più progetti nella prima metà del V secolo, finita prima di Leone I (440-461: la sua iscrizione sul vestibolo e sulla facciata): costruita SOPRA le case, che ne restano sotto; navata larga 14,68 m (50 piedi), navatelle 7,40 m (25 piedi), navata lunga 44,30 m (150 piedi); dodici colonne per parte di granito nero, corte, su dadi, con TREDICI archi; tredici finestre ad arco e altrettanti occhi per parte; navatelle buie; abside semicircolare con quattro grandi finestre (il diametro letto è «m. 5.90»: non torna con la pianta di Rondinini, dove l'abside è larga quasi quanto la navata: da ricontrollare sulla pagina); facciata a cinque grandi arcate in alto, poi protetta da un NARTECE alzato su più piani; un'ala di atrio lungo il clivo di Scauro (pilastro all'angolo sud-est), con piani sopra; altre ali non provate.
- Verso il 500 Simmaco fece una rampa di scale dietro l'abside. Nel XII-XIII secolo loggette, speroni, archi di traverso; il portico di oggi davanti alla facciata è della metà del XII secolo.
- Dalla posizione del pilastro (all'angolo sud-est, «oltre la linea frontale del nartece» verso est) la facciata col nartece sta a EST e l'abside a OVEST (lettura mia del testo: P).

Che cosa resta oggi: la basilica di Pammachio nelle linee generali (muri, archi, colonne dentro i pilastri del Settecento), le case romane sotto, la facciata a portico sul clivo di Scauro.

Confronto col modello: torna il verso (abside a O, dal contorno curvo: A); torna la basilica dal 398 (il modello; la fonte: dopo il 410, prima del 440-461: P, meglio 420). NON tornano: (1) le misure (navata e navatelle circa 30 m di larghezza coi muri, navata 44,3 m più abside; il modello W 28 sul contorno di oggi 57,5 x 50,4); (2) il nartece a più piani e l'ala d'atrio lungo il clivo di Scauro mancano; (3) le case romane con la facciata a portico sul clivo di Scauro, sotto e accanto, prima della basilica (riserva 271: «dentro un muro»).

### Per chi costruisce: Santi Giovanni e Paolo

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica sopra le case, abside a ovest con quattro finestre, dodici colonne e tredici archi per parte, tredici finestre e tredici occhi per parte | navata 14,68 x 44,30 m, navatelle 7,40 m | CBCR I, p. 295 | A; anno P (420: fra 410 e 440) | dal 420 |
| nartece alto più piani in facciata, a est; ala d'atrio con piani sopra lungo il clivo di Scauro | sporge circa 2 m oltre il nartece all'angolo sud-est | CBCR I, p. 296 | P | dal 440 |
| prima del 420: casa romana con facciata a portico e due piani sul clivo di Scauro, titulus | — | CBCR I, pp. 293-294 | P | 250-420 |
| rampa di scale dietro l'abside | — | CBCR I, p. 296 | A; anno A (Simmaco, verso il 500) | dal 500 |

### 3.22 Santa Pudenziana (CBCR III, pp. 277-302)

Fonte letta: CBCR III, «D. General description» (p. 282, pagina fotografata), «F. Reconstruction» e «G. Chronology» (pp. 296-301), per estratti. Immagine GUARDATA: CBCR III, fig. 240, p. 282 (foglio 294, `fonti/pudenziana-k-f294.jpg`): veduta di Vasi del 1756 da via Urbana: la facciata più in basso della strada, il campanile romanico (dopo l'852: non va disegnato).

Che cosa dice la fonte:
- «The axis of the basilica runs southeast to northwest», ad angolo retto col vicus Patricius (via Urbana); facciata a SUD-EST verso la via, altare e ABSIDE a NORD-OVEST, il retro scavato nel fianco del Viminale (A). La fossa in cui sta oggi è in gran parte artificiale e tarda.
- Prima: una casa del 128-129 d. C., sostruzioni di terme dopo il 139, e una SALA delle terme a forma di basilica (metà del II secolo): «approximately 9 m. wide and about 27 m. long with curved ends», con un deambulatorio a volta largo circa 4 m tutto intorno, sei colonne per lato e due a ogni testata, archi e cleristorio con una finestra per arcata; tetti di calcestruzzo. Una comunità la usa nel 384 (epitaffio del lettore Leopardo).
- PRIMA FASE della chiesa, «towards 400» (iscrizione di papa Siricio, 384-399): la testata ovest della sala diventa ABSIDE col grande mosaico; la testata est e il deambulatorio vengono tolti e la navata è allungata verso est con colonne riusate; facciata nuova sul vicus Patricius, forse con TRE ARCATE su pilastri e una scala dalla strada; l'asse diventa longitudinale.
- SECONDA FASE, primo VI secolo (forse sotto Silverio, 536-537): le pareti alte delle campate est rifatte, pilastri di rinforzo; una pergula dedicata dal prete Ilaro sotto Silverio.
- Dopo: un nartece davanti alla facciata (Panvinio: «habuit sed non habet porticum ante fores»: data non letta), il campanile e il coro dopo l'852.

Fonti che divergono: Petrignani dava le pareti alte ad Adriano I; Krautheimer al VI secolo (e corregge un suo giudizio del 1935 che le dava al IV).

Che cosa resta oggi: la sala delle terme dentro la chiesa, l'abside col mosaico (fine IV secolo), le colonne, sotto il rifacimento del Cinquecento.

Confronto col modello: NON torna il verso: il modello ha l'abside a SE (dal lato più stretto del contorno: una scelta), la fonte a NORD-OVEST, con la facciata sulla via Urbana a sud-est (girare di mezzo giro). NON torna la forma: non un'aula di 40 x 20 m con una cappella, ma una sala delle terme a tre navate (colonne e deambulatorio) larga circa 17 m dentro i muri, prima a testate curve (dal II secolo, edificio in piedi già prima della chiesa), poi chiesa con abside e allungata a est verso il 400; davanti la scala dalla via. Torna l'anno (390; fonte: verso il 400, sotto Siricio: A).

### Per chi costruisce: Santa Pudenziana

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a NORD-OVEST, facciata sulla via Urbana a sud-est | girare di mezzo giro | CBCR III, p. 282 | A | — |
| prima del 390: sala delle terme a testate curve con deambulatorio a volta (già in piedi) | sala 9 x 27 m, deambulatorio 4 m (in tutto circa 17 x 35 m dentro i muri) | CBCR III, p. 296 | A | dal 150 circa |
| chiesa: testata ovest ad abside, navata allungata a est, facciata a tre arcate con scala dalla via | allungamento: misura non letta | CBCR III, pp. 297-300 | A per la forma; anno A (390-399) | dal 395 |
| pareti alte rifatte nel primo VI secolo | — | CBCR III, pp. 300-301 | P | 536 circa |
| la cappella del modello | non letta | — | S | — |

### 3.23 Santi Nereo e Achilleo (CBCR III, pp. 135-152) — una delle forme generiche

Fonte letta: CBCR III, «F. Reconstruction», «G. Chronology», inizio di «H. Historical position» (pp. 148-151). Immagine GUARDATA: CBCR III, fig. 131, p. 150 (foglio 162, `fonti/nereo-k-f162.jpg`), ricostruzione della chiesa carolingia (Corbett, con scala): sezione lungo il nartece a due piani e sezione di traverso guardando a est (navata alta col tetto a due falde, navatelle con le GALLERIE sopra, le aperture alte nelle ali della facciata).

Che cosa dice la fonte:
- Il TITULUS FASCIOLAE c'era prima, ma non qui: il Liber Pontificalis dice che Leone III costruì su un sito diverso e più alto; posto e pianta del titulus «remain unknown».
- La BASILICA di LEONE III, «presumably from 814»: navata con abside e due navatelle; navata lunga dentro 25,73 m (circa 86 piedi), «precisely three times its breadth» (circa 8,6 m); navatelle larghe poco meno della metà della navata (la nord più stretta); colonnati rifatti nel Quattrocento (tipo e passo ignoti); GALLERIE sopra le navatelle, collegate dal piano alto del nartece; NARTECE a EST profondo circa 15 piedi (4,4 m), a due piani, con tre colonne in fronte, aperto a sud con due archi su una colonna; a OVEST l'ABSIDE (intatta, con tre finestre ad arco e cornici di spoglio) fra due TORRI rettangolari di tre piani in fondo alle navatelle (forse pastofori, forse scale); tetto delle navatelle 1,50 m più alto di oggi.
- Rifatta da Sisto IV (1475) e da Baronio (1596-1602).

Fonti che divergono: Apollonj Ghetti (una basilica più grande, ridotta da Leone III ad aula); Krautheimer lo esclude. Krautheimer abbandona la sua ricostruzione del 1937 sulle gallerie.

Che cosa resta oggi: la pianta e l'abside di Leone III, il mosaico della fronte dell'abside, parti dei muri.

Confronto col modello: il modello ha dal 377 un'aula col portico, forma generica, abside a NE (lato più stretto del contorno: una scelta). NON tornano: (1) il verso: la fonte dà l'abside a OVEST e il nartece a EST; (2) la forma: basilica a tre navate con gallerie, nartece a due piani, due torri ai lati dell'abside; (3) l'anno: la chiesa qui è dell'814; dal 377 c'è un titulus in un posto vicino e più basso, ignoto (il modello mette prima un'aula proprio qui: da togliere o da dire in scheda).

### Per chi costruisce: Santi Nereo e Achilleo

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| prima dell'814: niente qui (il titulus stava altrove, posto ignoto) | togliere l'aula del 377, o dirla in scheda come segno del titulus vicino | CBCR III, p. 148 | A che non stava qui | 377-814 |
| basilica di Leone III, abside a OVEST fra due torri di tre piani, gallerie sopra le navatelle, nartece a due piani a est | navata 25,73 x 8,6 m; navatelle circa 4 m; nartece profondo 4,4 m | CBCR III, pp. 148-150, fig. 131 | A; anno A (814) | dall'814 |
| torri e gallerie | — | — | il modello non sa disegnare torri ai lati dell'abside né gallerie |

### 3.24 Santa Prisca (CBCR III, pp. 260-275) — una delle forme generiche

Fonte letta: CBCR III, «F. Reconstruction» e «G. Chronology» (pp. 273-275); p. 266 sulla pagina fotografata. Immagine GUARDATA: CBCR III, figg. 229-230, p. 266 (foglio 278, `fonti/prisca-k-f278.jpg`): fianco destro e abside di oggi (fotografie di Corbett), coi contrafforti del 1734.

Che cosa dice la fonte:
- La BASILICA (41 m di lunghezza, navata larga 9 m, tredici colonne e quattordici archi per parte, abside a EST di 6,5 m, navatelle di 5 e 5,5 m, una scala di 34 gradini al centro della navata fino a una cripta che era un vano romano) è del 1100 circa: «S. Prisca is not an Early Christian basilica». La muratura (mattoni con fasce di blocchi di travertino e tufo) è dalla fine dell'XI al primo XIII secolo; Eadmero racconta che nel 1104-1105 il vescovo Walo vide demolire «l'oratorio di Santa Prisca, consumato dalla vecchiaia», e portare le reliquie nella chiesa nuova.
- Prima: un TITULUS (nominato nel V secolo e nel 499; «titulus Aquilae et Priscae» verso l'800) che conteneva «a small oratory»; posto e forma non dati; sotto la chiesa e alla sua estremità est resti di edifici romani (sostruzioni a terrazza, due muri).

Che cosa resta oggi: la basilica del 1100 circa, accorciata di circa 12 m nel 1600 (facciata spostata a est); le sostruzioni romane sotto.

Confronto col modello: il modello ha dal 499 una BASILICA (forma generica) con l'abside a ENE (dal lato più stretto: torna con la fonte, abside a est). NON torna la cosa principale: per tutta l'età del modello (fino all'852) qui non c'è una basilica, ma un titulus con un piccolo oratorio, forma e posto esatto ignoti; la basilica nasce verso il 1100, fuori dalla nostra età.

### Per chi costruisce: Santa Prisca

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| niente basilica prima dell'852: un titulus con un piccolo oratorio (forma ignota: edificio basso di schema, detto in scheda) | piccolo | CBCR III, pp. 274-275 | A che non è una basilica; S per la forma | dal 499 |
| (dopo l'852, solo per la versione 1.2) basilica di 41 m con abside a est | — | CBCR III, p. 273 | A | dal 1100 |

### 3.25 Sant'Anastasia (CBCR I, pp. 42-64)

Fonte letta: CBCR I, «D. Descrizione generale» (pp. 50-52, estratti), «F. Ricostruzione», «G. Cronologia» e inizio di «H. Posizione storica» (pp. 57-62). Immagine GUARDATA: CBCR I, fig. 35, p. 53 (foglio 70, `fonti/anastasia-k-f70.jpg`): fotografia dei tetti di abside e transetto, col transetto più alto delle navatelle e staccato dalla nave; e il testo della pagina.

Che cosa dice la fonte:
- Posto e verso: ai piedi dell'angolo sud-ovest del Palatino, fra due strade romane strette e una fila di botteghe sulla via lungo il Circo Massimo; asse «da NO a SE», dato dalle strade antiche; FACCIATA a SUD-EST sulla piazza, ABSIDE a NORD-OVEST (A). Krautheimer chiama «orientali» abside e transetto per convenzione.
- PRIMO STADIO, fra il 366 e il 384 (iscrizione di Ilaro che ricorda la prima decorazione dell'abside sotto Damaso): CHIESA A CROCE A UNA NAVATA, rara a Roma: abside semicircolare di 10,60 m (36 piedi) legata a un TRANSETTO largo 10,60 m e lungo 23,70 m coi muri (dentro 8,80 x 22,10), una finestra larga 2,26-2,60 m in ogni muro; navata unica, forse larga circa 12,50 m (sui muri delle botteghe romane sotto) e CORTA, circa 11,70 m coi muri, perché la casa a botteghe accanto restava in uso. Costruita sopra una casa romana a botteghe, le cui volte reggono il pavimento.
- SECONDO STADIO, verso il 500 (dalla muratura; «rimane ipotetica»): navatelle aggiunte, disuguali, e chiesa allungata fino alla lunghezza di oggi; sotto la navatella destra archi che tengono aperta la strada romana; sei finestre alte per navatella; nessun passaggio fra navatelle e transetto.
- TERZO STADIO, fine VIII o IX secolo, coi restauri di LEONE III nel Liber Pontificalis: muri della nave a mattoni con piccole finestre a doppio arco.
- Oggi: chiesa del 1721 lunga quasi 57 m e larga quasi 24, con facciata del 1634-1644 e due campanili (dopo l'852: non vanno disegnati).

Che cosa resta oggi: abside e transetto del IV secolo (si vedono da fuori, fig. 35), i muri delle navatelle del 500 circa, i muri della nave di Leone III, la casa romana sotto.

Confronto col modello: il modello ha dal 380 una basilica 45 x 22 senza contorno di OpenStreetMap e col verso a scelta. NON tornano: (1) la forma dal 380 al 500 circa: una chiesa a croce a una navata, col transetto largo quasi quanto la chiesa e la navata corta, non una basilica; (2) il verso, che la fonte dà certo: abside a NORD-OVEST, facciata a SUD-EST verso la piazza e il Circo Massimo; (3) dal 500 circa la basilica a tre navate col transetto, lunga circa 57 m (quella di oggi ha la stessa pianta: la lunghezza del modello è corta).

### Per chi costruisce: Sant'Anastasia

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a NORD-OVEST, facciata a SUD-EST sulla piazza | asse dato dalle strade romane | CBCR I, p. 50 | A | — |
| chiesa a croce a una navata: abside, transetto, navata corta | abside 10,60 m; transetto 23,70 x 10,60 m coi muri; navata circa 12,50 x 11,70 m | CBCR I, pp. 57-58 | A per abside e transetto; P per la navata | 366-384 → dal 380 |
| navatelle aggiunte, chiesa allungata, transetto chiuso verso le navatelle | lunga circa 57 m, larga circa 24 | CBCR I, pp. 58-60, 62 | P (data dalla muratura) | dal 500 |
| muri della nave rifatti (Leone III) | — | CBCR I, p. 61 | A | dall'800 circa |
| casa romana a botteghe sotto e accanto | — | CBCR I, p. 58 | A | prima del 380 |

### 3.26 Sant'Agata dei Goti (CBCR I, pp. 2-12)

Fonte letta: CBCR I, «D. Descrizione generale» (p. 5), «E. Analisi» (estratti), «F. Ricostruzione» e «G. Cronologia» (pp. 9-11). Krautheimer segue Giovannoni (1924). Immagine GUARDATA: CBCR I, figg. 2-4, p. 7 (foglio 22, `fonti/agata-k-f22.jpg`): l'abside da fuori, coi mattoni e una delle due grandi finestre murate; la veduta di Wyngaerde prima del 1557, col fianco della basilica, tetto a due falde, finestre alte e campanile (romanico: dopo l'852); i tubi fittili del frontone est.

Che cosa dice la fonte:
- Verso: «La basilica è orientata da OSO a ENE»; facciata a OVEST su via Mazzarino, ABSIDE a EST-NORD-EST (A). Una via antica dalla Suburra passava davanti all'atrio, un po' obliqua.
- La BASILICA del 462-470 (mosaico dell'abside donato da Ricimero; la muratura dice seconda metà del V secolo): tre navate, sette archi per parte su sei colonne e due pilastri; nave larga 9,85 m, navatelle 5,13 m coi muri e le colonne; larga in tutto 20,11 m, lunga 30,08 m con l'abside e i muri; muri della nave alti 13,67 m, nave alta in tutto circa 15,65; tetto a capriate a vista; sette finestre per parte larghe 1,69 e alte 2,80 m; abside semicircolare un po' allungata con due grandi finestre (1,60 x 2,85 m); la fila delle finestre girava anche sulla facciata (Wyngaerde).
- ATRIO: oggi trapezoidale, 16,75 x 18,30 m, a portici su pilastri; in origine «un po' più lungo» e con la facciata non obliqua. Nel Cinquecento e nel Seicento solo due portici, a ovest e a est (davanti alla chiesa), su due colonne ciascuno: forse l'originale, forse un restauro medievale (Krautheimer lascia aperte le due cose).
- Il passo sul titolo di Gregorio Magno (riconsacrazione al culto cattolico del 592-593) non l'ho letto in queste pagine (nota 2 a p. 3: un passo è «piuttosto dubbio» fra le due Sant'Agata).

Che cosa resta oggi: la pianta, le colonne e i muri del V secolo dentro il rivestimento barocco, l'abside da fuori.

Confronto col modello: il modello ha dal 465 una basilica 30 x 20 con l'atrio, senza contorno e col verso a scelta. Le misure e l'anno TORNANO (30,08 x 20,11; 462-470). Da fissare: il verso (abside a ENE, facciata a OVEST sulla via) e l'atrio (due portici a est e a ovest, l'atrio più stretto della chiesa, 16,75 m).

### Per chi costruisce: Sant'Agata dei Goti

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a ENE, facciata a ovest | asse OSO-ENE | CBCR I, p. 5 | A | — |
| basilica a tre navate, sette archi per parte, tetto a capriate, sette finestre alte per parte, abside con due finestre | 30,08 x 20,11 m; nave 9,85 m, alta 15,65 | CBCR I, pp. 9-10 | A (forma); misure A | dal 465 (462-470) |
| atrio più stretto della chiesa, con due portici su due colonne a est e a ovest | 16,75 m di larghezza, lungo un po' più di 18,30 | CBCR I, pp. 5, 10 | P | dal 465 |

### 3.27 Santa Balbina (CBCR I, pp. 84-94)

Fonte letta: CBCR I, «D. Descrizione generale» (pp. 85-89, estratti), «F. Ricostruzione», «G. Cronologia», inizio di «H. Posizione storica» (pp. 90-94). Immagine GUARDATA: CBCR I, fig. 61, p. 91 (foglio 108, `fonti/balbina-k-f108.jpg`): l'abside da fuori, di mattoni, con le finestre ad arco e la cornice, attaccata all'aula più alta.

Che cosa dice la fonte:
- Sul «piccolo Aventino», sopra le terme di Caracalla, asse da ENE a OSO; libera su tre lati; davanti alla facciata (verso ESE, a 2,63 m dal portico) un muro romano; fra la chiesa e i muri di sostegno davanti, a sinistra, una via romana che sale il colle; sotto il convento la Domus Cilonis (II secolo) e le mura serviane. ABSIDE verso OSO (A, dal testo: il muro «di fronte alla chiesa» sta verso ESE).
- L'AULA, costruita «tutto ad un tratto» e mai molto cambiata: lunga 24,18 m (82 piedi) e larga 14,67 m (50 piedi), muri spessi 1,05 m, SEI NICCHIE per lato, alternate rettangolari e semicircolari (larghe 2,95, profonde 2,20, alte 5,45 m), una grande finestra sopra ogni nicchia (2,25 x 4,85 m), lesene fuori; tetto a capriate; ABSIDE larga 9,30 e profonda 5,85 m sul lato corto, con una nicchia per il trono in fondo; PORTICO davanti su quattro colonne «nello stato antico» (quello di oggi è del 1577-1588).
- Data: muratura come San Clemente e Santa Pudenziana, forse un po' prima, «circa il 370»; ma la prima notizia certa di una chiesa è del 595 (quelle del 499 e del VI secolo «troppo incerte»). Krautheimer lascia aperto se l'aula sia nata come chiesa o come sala di un palazzo (l'aula con nicchie e trono in fondo è un tipo delle sale civili).
- Prima, sotto il portico e nella facciata: un piccolo edificio di circa 20,65 x 11,50 m con due piccole absidi concentriche (ipotesi di Krautheimer).

Che cosa resta oggi: l'aula intera con le nicchie, le finestre riaperte nel 1928, l'abside.

Confronto col modello: il modello ha dal 400 un'aula (forma «a») con l'abside a OSO: verso TORNA, anno quasi (fonte: aula del 370 circa, chiesa sicura solo dal 595). NON tornano: le sei nicchie per lato con le finestre sopra (il modello ha un'aula liscia), le misure (24,18 x 14,67 m più l'abside di 5,85: il contorno di oggi 41,4 x 16 comprende il portico e forse altro), il portico su quattro colonne. Da dire in scheda: che fino al 595 potrebbe essere stata una sala di un palazzo.

### Per chi costruisce: Santa Balbina

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| aula a sei nicchie per lato (alternate rettangolari e curve) con sei finestre grandi sopra, abside con la nicchia del trono, verso OSO | 24,18 x 14,67 m; abside 9,30 x 5,85; nicchie 2,95 x 2,20 x 5,45; finestre 2,25 x 4,85 | CBCR I, pp. 87-88 | A | dal 370 (data P) |
| chiesa | — | CBCR I, p. 92 | A dal 595; P prima | dal 595 sicuro |
| portico su quattro colonne davanti alla facciata | — | CBCR I, p. 92 | P (data del portico non letta) | — |
| nicchie nei muri | — | — | il modello non disegna nicchie nei fianchi |

### 3.28 San Giovanni a Porta Latina (CBCR I, pp. 304-316)

Fonte letta: CBCR I, «D. Descrizione generale» (p. 305, estratti), parte di «E. Analisi» (p. 310), «F. Ricostruzione» e «G. Cronologia» (pp. 311-314). Immagine GUARDATA: CBCR I, fig. 165, p. 310 (foglio 327, `fonti/portalatina-k-f327.jpg`): pianta degli scavi del 1915 (Palombi): abside a tre lati fuori e curva dentro, coro con due vani quadrati ai lati e due absidiole, navata con cinque pilastri per parte; senza la freccia del nord.

Che cosa dice la fonte:
- Dentro le mura, circa 40 m a nord della via Latina presso la porta; «asse centrale va da N. O. a S. E., parallelo alla via»; un viottolo porta davanti alla chiesa. Il lato dell'abside non l'ho letto scritto: il muro più antico sta «nell'angolo settentrionale della chiesa medievale, vicino al campanile», e il campanile sta accanto alla facciata (didascalia «Facciata, campanile e torre d'ingresso»), dunque facciata a NORD-OVEST e abside a SUD-EST (lettura mia: P).
- Della CHIESA PIÙ ANTICA resta il PRESBITERIO TRIPARTITO: abside poligonale fuori (tre lati di 4,05 m) e semicircolare dentro, rialzata, con tre larghe finestre (davanzali a 2,65 m, alta in origine circa 6,25 m); un avancoro con due oculi sopra il tetto dell'abside; ai lati due vani quadrati (PASTOFORI, alti 5,06 m) chiusi verso il coro e aperti alle navatelle da porte strette; nave alta in origine 10,40 m; tetto piano o a capriate. Navata e navatelle andavano almeno per tutta la lunghezza della chiesa medievale col nartece; nient'altro si può accertare. Oggi la nave è larga 7,51 m.
- Data: la muratura dice fra il 450 e il 550, la pianta (presbiterio tripartito, abside a tre lati, come a Ravenna e a Bisanzio) «attorno al 500 o prima»; la fondazione è attribuita a Gelasio I (492-496) «senza documentazione»; un santuario c'è nel 683 (Sacramentario gregoriano); Adriano I (772-795) «rinnovò completamente la basilica ... che era rovinata» (Liber Pontificalis). Le absidiole sporgenti dai pastofori furono date ad Adriano I.

Che cosa resta oggi: l'abside, l'avancoro e i pastofori dentro la chiesa del XII secolo; un muro nell'angolo nord.

Confronto col modello: il modello ha dal 496 un'aula 22 x 12 e dal 772 una basilica, abside a SE: verso e anni TORNANO (abside SE: P). NON torna la forma del 496: già allora una chiesa a tre navate (le navatelle ci sono, perché i pastofori si aprono su di esse) con un presbiterio a tre vani e un'abside a tre lati; l'aula del modello è sbagliata. Dal 772 la chiesa di Adriano rinnovata (forma non letta), con le absidiole.

### Per chi costruisce: San Giovanni a Porta Latina

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| chiesa a tre navate col presbiterio tripartito: abside a tre lati con tre finestre, avancoro, due pastofori quadrati ai lati; abside a SE | nave alta 10,40 m, pastofori 5,06; abside a lati di 4,05 m; nave larga circa 7,5 m | CBCR I, pp. 310-312, fig. 165 | A per il presbiterio; P per verso e navate | dal 496 (data P: 450-550) |
| rinnovata da Adriano I, absidiole sporgenti dai pastofori | — | CBCR I, pp. 312, 314 | A (rinnovo); P (absidiole) | dal 772 |
| abside a tre lati | — | — | il modello disegna solo absidi curve |

### 3.29 Sant'Angelo in Pescheria (CBCR I, pp. 66-76)

Fonte letta: CBCR I, «D. Descrizione generale» (p. 68), «E. Analisi» (p. 72, pagina fotografata), «F. Ricostruzione», «G. Cronologia», inizio di «H. Posizione storica» (pp. 73-76). Immagine GUARDATA: CBCR I, fig. 51, p. 72 (foglio 89, `fonti/pescheria-k-f89.jpg`): l'abside sinistra della prima chiesa sotto il pavimento, su blocchi di tufo, coi resti delle pitture a cortine; e il testo della pagina.

Che cosa dice la fonte:
- Verso: la chiesa di oggi (larga 22,35-23 m, lunga 21,50) ha «l'asse principale diretto da S. O. a N. E.»; nel 1869-1870 l'abside fu rifatta e «spostata di 3 metri verso N. E.»: ABSIDE a NORD-EST, FACCIATA a SUD-OVEST, presso il propileo del portico d'Ottavia (A). Resti della prima chiesa stanno «davanti alla facciata odierna, dietro le colonne del portico d'Ottavia», e le tre absidi «all'estremità opposta».
- PRIMA CHIESA, fondata da Teodoto (ex duca, primicerio) nel 755 o nel 770 (iscrizione; Krautheimer preferisce il 755): basilica a tre navate con TRE ABSIDI (centrale larga 7,80 m, laterali 3,69 m, separate da muri di 1,49 m); nave 10,60 m, navatella sinistra 4,70, destra 6,00 (larga in tutto circa 22,5 m coi muri: mia somma); lunga circa 23,50 m (80 piedi); la facciata forse fra le colonne del portico, usando il muro di fondo del propileo; pavimento 0,57 m sopra il lastricato del portico d'Ottavia; sostegni non noti (forse sette archi per parte, come nella chiesa medievale). «La prima chiesa che rappresenti in Roma una basilica con tre absidi».
- Dopo: cripta e pavimento alzato nell'XI o primo XII secolo; campanile (demolito nel 1869) e chiesa medievale con la facciata un po' più avanti di oggi (dopo l'852).

Fonti che divergono: 755 o 770 (Duchesne preferisce il 770; Krautheimer il 755); Grossi Gondi dava la cripta all'VIII secolo, Krautheimer no.

Confronto col modello: il modello ha dal 755 una diaconia larga 13 con l'abside a SUD-OVEST (dal lato più stretto del contorno). NON tornano: (1) il VERSO, rovesciato di mezzo giro: l'abside va a NORD-EST, la facciata a SUD-OVEST contro il propileo; questo spiega la riserva del portico d'Ottavia sull'abside di Sant'Angelo che entra nel vano del propileo: con la fonte lì c'è la facciata, non l'abside; (2) la forma: basilica a tre navate con tre absidi, larga circa 22,5 m, non una diaconia di 13 m; torna l'anno (755).

### Per chi costruisce: Sant'Angelo in Pescheria

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a NORD-EST, facciata a SUD-OVEST contro il muro di fondo del propileo del portico d'Ottavia | girare di mezzo giro | CBCR I, pp. 68, 72, 75 | A | — |
| basilica a tre navate con tre absidi | lunga circa 23,5 m; nave 10,60, navatelle 4,70 e 6,00; absidi 7,80 e 3,69 | CBCR I, pp. 74-75 | A per absidi e navate; P per la lunghezza | dal 755 (o 770) |
| pavimento 0,57 m sopra il lastricato del portico | — | CBCR I, p. 74 | A | dal 755 |
| tre absidi | — | — | il modello non sa disegnare tre absidi |

### 3.30 Santi Apostoli (CBCR I, pp. 77-83) — CHIUSA A METÀ

Fonte letta: CBCR I, scheda dei Santi Apostoli (pp. 79-82, estratti; Krautheimer le dà poche pagine perché la chiesa fu demolita e rifatta da capo nel 1702-1742). Immagine GUARDATA: CBCR I, figg. 53-55, p. 78 (foglio 95, `fonti/apostoli-k-f95.jpg`): la demolizione dopo il 1701 (Windsor), la pianta di Bufalini del 1551 (la chiesa con le navate e il coro a tre absidi, la facciata verso la «Platea divi Apostoli»), la veduta della pianta di Mantova del 1493 circa.

Che cosa dice la fonte:
- Fondata da Pelagio I fra il 555 e il 560 e finita da Giovanni III (560-567) (iscrizioni dell'abside e della porta, copiate dal Volaterrano nel 1454); restauri di Paolo I e Adriano I (venti veli: forse dieci archi per parte), di Stefano V, di Sisto IV. L'identificazione con la basilica di Giulio I «juxta forum Traianum» (Duchesne) è «molto dubbia».
- La chiesa prima del 1702 (Ugonio, Malvasia, affresco della Biblioteca Vaticana): pavimento 1,35 m sotto quello di oggi; basilica a tre navate, colonne (nove per parte, calcolate; nel Cinquecento sei ancora intere, le altre chiuse in pilastri); portico davanti; resti dell'ATRIO nel Cinquecento; TRANSETTO con un'abside a ogni capo e una grande abside sulla nave: CORO A TRE ABSIDI; pastofori negli angoli fra transetto e coro, uno sicuramente paleocristiano.
- Krautheimer: la chiesa del VI secolo era lunga come quella del Quattrocento e aveva il transetto allo stesso posto; il coro a tre absidi del VI secolo è «logico» ma è un'IPOTESI (un pezzo dell'abside destra è di muratura del Quattrocento).
- Misure in metri: non le ho lette in queste pagine; il punto cardinale dell'abside: non letto (Bufalini mette la facciata sulla piazza).

Confronto col modello: il modello ha dal 570 una basilica 48 x 26 senza contorno e col verso a scelta. Torna l'anno (fonte: 555-567) e la basilica a tre navate. Mancano: atrio e portico, il transetto con le tre absidi (P). Il verso va preso dalla piazza: facciata sulla piazza dei Santi Apostoli, abside dalla parte opposta (P).

### Per chi costruisce: Santi Apostoli

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica a tre navate con portico e atrio, facciata sulla piazza | misure non lette | CBCR I, pp. 80-81 | A per le tre navate e l'atrio; misure S | dal 560 (555-567) |
| transetto con un'abside a ogni capo e grande abside sulla nave (coro a tre absidi) | — | CBCR I, pp. 80-82, fig. 54 | P (ipotesi di Krautheimer) | dal 560 |

### 3.31 Sant'Eusebio (CBCR I, pp. 209-214) — CHIUSA A METÀ

Fonte letta: CBCR I, scheda di Sant'Eusebio (pp. 209-213, estratti; rilievi di Frankl); non ho letto la conclusione sulla chiesa paleocristiana (p. 213 e seguenti). Immagine GUARDATA: CBCR I, figg. 125-126, p. 211 (foglio 228, `fonti/eusebio-k-f228.jpg`): la facciata nel 1588 (Fra Santi: portico di cinque arcate, cinque finestre sopra, frontone) e l'abside medievale col muro romano sotto il transetto di oggi.

Che cosa dice la fonte:
- Titolo ricordato con certezza nel 474 e al sinodo del 499; restauri di Zaccaria (741-752: «quod ceciderat reparavit») e di Adriano I; riconsacrata nel 1238. Chiesa di oggi del 1711-1750.
- Asse «da SO a NE», come oggi; ABSIDE a NORD-EST (l'abside antica stava all'ingresso del coro di oggi, legata alla parete est del transetto, 3 m sotto il pavimento del coro) (A).
- La basilica descritta prima del 1711 (tre navate, sette colonne e un pilastro per parte, nove archi, transetto, campanile a destra del transetto, portico di cinque arcate su quattro pilastri, affreschi) è MEDIEVALE: «nessuno di essi tuttavia è paleocristiano».
- Più antico: una CASA D'AFFITTO romana della fine del II secolo (muro lungo circa 20 m parallelo a via di Sant'Eusebio, due stanze di 6,50 x 5,15 e 4,85 m); fra la fine del IV e il primo V secolo vi si apre un ingresso largo 2,55 m e si rinforza il muro nord-est: segni di un uso cristiano (il titulus); restauri forse dell'VIII secolo (Zaccaria).

Confronto col modello: il modello ha dal 499 un'aula di schema col portico e l'abside a NNE: il verso torna. Ciò che la fonte dà per il V-IX secolo non è una chiesa costruita a parte, ma una casa romana riusata (titulus); forma e misure della sala di culto non le ho lette. L'aula del modello è un'ipotesi: va detta in scheda.

### Per chi costruisce: Sant'Eusebio

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a NORD-EST | asse SO-NE | CBCR I, pp. 209, 211 | A | — |
| titulus in una casa d'affitto romana riusata (ingresso largo rifatto), non una basilica | casa: muro di 20 m, stanze di 6,5 x 5,15 m | CBCR I, pp. 212-213 | P | dal 400 circa (fonte: fine IV-primo V secolo) |
| la basilica con transetto e portico è medievale | — | CBCR I, p. 211 | A | dopo l'852 |

### 3.32 Santa Lucia in Selci (CBCR II, pp. 186-189)

Fonte letta: CBCR II, scheda di Santa Lucia in Selcis (pp. 186-189, tutta). Immagine GUARDATA: CBCR II, fig. 159, p. 188 (foglio 198, `fonti/lucia-k-f198.jpg`): schizzo di Ugonio della facciata sulla via in Selci (pilastri di travertino al piano terreno, botteghe chiuse con blocchi di tufo, archi di scarico, cinque grandi finestre ad arco murate in alto, la rampa «Scala S. Luciae» per salire alla chiesa).

Che cosa dice la fonte:
- Una chiesa di Santa Lucia «presso San Silvestro» fu istituita da Onorio I (625-638); una diaconia c'è al tempo di Leone III (795-816), data di fondazione ignota; «in Orphea» dalla fine dell'VIII secolo; il drago di Leone IV nell'847 «presso la basilica di Santa Lucia».
- L'edificio vecchio lungo il lato SUD della via in Selci (il tratto III, lungo circa 20 m): muratura del III-IV secolo; al piano terreno cinque botteghe con pilastri di travertino e archi di scarico; sopra un muro alto senza aperture; in cima cinque (o sette) grandi finestre ad arco (2,50 x 3,50 m, a 1,30 m l'una dall'altra). Krautheimer respinge l'idea di una basilica a cavallo della via; propone una SALA tardoantica civile (come la «biblioteca di Agapito» sul clivo di Scauro) posata sulle volte delle botteghe lungo il pendio, entrata dall'alto, verso il titulus di Equizio; la fine verso valle forse un'abside (semicircolare o quadrata), incerta.
- Nel IX secolo, dalle piccole donazioni, Santa Lucia era «but a tiny oratory», forse al PIANO DI SOPRA del vecchio edificio, e restò un santuario al piano alto fino al tardo Cinquecento («A questa chiesa si sale per molti scalini», Ugonio).

Confronto col modello: il modello ha dal 630 una diaconia di schema 30 x 15 con l'abside a SSE. NON torna: non una chiesa a sé, ma un piccolo oratorio al piano alto di una sala tardoantica a più piani lungo la via in Selci (facciata di circa 20 m sulla via, alta quattro piani, botteghe sotto, finestroni sopra), con una scala esterna; abside e verso non noti (l'abside a valle è un'ipotesi). Torna l'anno (Onorio I: 625-638).

### Per chi costruisce: Santa Lucia in Selci

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| sala tardoantica sulla via in Selci, lato sud: botteghe a volta sotto, muro cieco, grandi finestre ad arco in alto | fronte di circa 20 m; finestre 2,50 x 3,50 m | CBCR II, pp. 186-188, fig. 159 | A per la facciata; P per la sala | dal 300 circa |
| la chiesa di Onorio I dentro l'edificio, poi diaconia; oratorio piccolo al piano alto con scala dalla via | — | CBCR II, p. 189 | A (data); P (posto al piano alto) | dal 630 |
| oratorio al piano alto di un edificio civile | — | — | il modello non sa mettere una chiesa dentro un altro edificio |

### 3.33 Santa Bibiana (CBCR I, pp. 94-95) — CHIUSA A METÀ, senza immagine

Fonte letta: CBCR I, nota su Santa Bibiana (pp. 94-95, tutta: Krautheimer non le dà una scheda intera perché non resta nulla di antico). Immagine: nessuna guardata (la nota non ne ha di utili per l'età del modello).

Che cosa dice la fonte: dedicata da Simplicio (468-483) «evidentemente come basilica ad corpus» su un cimitero antico; ma «non è nulla conservato della sua costruzione originale» ed è incerto se Simplicio non abbia consacrato un ipogeo o un vano di un edificio romano (l'asse della chiesa di oggi si lega a resti romani dietro l'abside); nel 683 Leone II fece una chiesa o cappella di San Paolo accanto a Santa Bibiana per le reliquie dei santi Simplicio, Faustino e Beatrice. La chiesa di oggi (piccola basilica a tre navate con quattro colonne per parte e architrave, rifatta da Bernini dal 1624) è forse del 1224 (consacrazione di Onorio III).

Confronto col modello: il modello ha dal 468 un'aula di schema col portico. Né forma né misure si possono dire per il V-IX secolo: l'aula resta un'ipotesi da dire in scheda; si può aggiungere la cappella di San Paolo del 683 accanto (forma ignota).

### Per chi costruisce: Santa Bibiana

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| edificio di culto di forma ignota (forse un vano romano riusato) | — | CBCR I, p. 94 | S | dal 468 |
| cappella di San Paolo accanto | — | CBCR I, p. 94 | A (esiste); S (forma) | dal 683 |

### 3.34 Sant'Apollinare (CBCR I, p. 76) — CHIUSA A METÀ, senza immagine

Fonte letta: CBCR I, nota su Sant'Apollinare (p. 76, tutta). Immagine: nessuna guardata (la facciata di Fra Santi del 1588 è del XII-XIII secolo).

Che cosa dice la fonte: ricordata la prima volta sotto Adriano I (772-795), poi nell'Itinerario di Einsiedeln e sotto Leone III; nel 1588 (Ugonio) una chiesa «piuttosto piccola» a tre navate, con colonne e pilastri, portico a tre archi e una sola porta (decorazione del XII-XIII secolo); rifatta da capo nel 1748, «nulla è stato conservato». Nell'VIII secolo forse una chiesa piccola con CINQUE ARCATE per lato (dal numero dei veli donati da Adriano I). Che fosse un monastero non lo dice.

Confronto col modello: il modello ha dal 780 un «monastero» basilica 24 x 15 col transetto (`tr:1`) e l'abside a E. L'anno torna (Adriano I). La basilica piccola a tre navate torna (P), con cinque arcate per lato; il TRANSETTO non ha fonte nelle pagine lette e il portico a tre archi è forse medievale; il verso non è dato.

### Per chi costruisce: Sant'Apollinare

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| chiesa piccola a tre navate, cinque arcate per lato, senza transetto | misure non date | CBCR I, p. 76 | P | dal 780 |
| il transetto del modello | — | — | S: togliere o dire in scheda | — |

### 3.35 San Bonifacio (oggi Santi Bonifacio e Alessio) (CBCR I, pp. 41-42) — CHIUSA A METÀ, senza immagine

Fonte letta: CBCR I, nota sui Santi Alessio e Bonifacio (pp. 41-42, tutta). Immagine: nessuna guardata per l'età del modello (le figg. 25-26, Nerini 1753 e una pianta anonima, mostrano la basilica del XII secolo).

Che cosa dice la fonte: un «monasterium Sancti Bonifaci» è citato come punto di confine già nella prima edizione del Liber Pontificalis (principio del VI secolo, secondo Krautheimer; la parte su Alessio va controllata sul testo); nel VII secolo l'Itinerario Salisburgense dà la «basilica Sancti Bonifati ubi ipse dormit»; verso l'806 la «diaconia sancti Bonifatii» (lista di Leone III); nel 977 ai monaci greci. «Le tracce di questa antica chiesa non si possono più stabilire»: la basilica di oggi (tre navate, transetto, abside, cripta, atrio) è del 1100 circa; Nerini vide muri antichi (opus mixtum, muratura antonina, fondazioni di peperino) di forma ignota.

Confronto col modello: il modello ha dal 780 una diaconia di schema con l'abside a NO. La fonte dà PRIMA una basilica col corpo del santo (VII secolo) e un monastero (VI secolo?), poi la diaconia verso l'806; forma, misure e verso non noti. La diaconia del 780 è un'ipotesi; si può anticipare un edificio di culto almeno al VII secolo, di forma ignota, e dirlo in scheda.

### Per chi costruisce: San Bonifacio

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica col corpo del santo, forma ignota | — | CBCR I, p. 41 | A (esiste nel VII secolo); S (forma) | dal 650 circa |
| diaconia | — | CBCR I, p. 41 | A | dall'806 (prima non provata) |

### 3.36 San Gregorio al Celio (monastero di Sant'Andrea) (CBCR I, pp. 317-325) — CHIUSA A METÀ, senza immagine

Fonte letta: CBCR I, scheda di San Gregorio Magno (pp. 317-322, estratti: storia, situazione, cappelle, «biblioteca di Agapito»). Immagine: nessuna guardata in questo giro (la fig. 166, veduta dell'Anonimo Fabriczy, è indicata come da guardare).

Che cosa dice la fonte:
- Gregorio fondò fra il 575 e il 581 un MONASTERO nella casa di famiglia («domum suam constituit monasterium»), dedicato a Sant'Andrea, «ad clivum Scauri», accanto alla basilica dei Santi Giovanni e Paolo. Giovanni Diacono (872-882) lo descrive con due oratori (della Vergine e di Santa Barbara), un triclinio, un atrio presso un ninfeo coi ritratti dei genitori di Gregorio, la cantina dei monaci con una piccola abside. Un «pulchrum oratorium» affrescato nel tardo VIII secolo.
- La chiesa di San Gregorio è nominata solo nel 1150 (oggi con atrio e scalinata del Seicento, sul fianco sud-ovest del «Celiolo», verso la valle fra Palatino e Celio): nell'età del modello c'è il monastero, non la chiesa di oggi.
- Le cappelle di oggi (Sant'Andrea, Santa Silvia, Santa Barbara-triclinio, rifatte da Baronio nel 1602-1607) stanno «parzialmente» sul posto del monastero, su un'insula del III secolo; la loro muratura visibile è del XII-XIII secolo; i disegni del Cinquecento richiamano forme del IV-V secolo.
- Accanto: la cosiddetta «biblioteca di Agapito», una grande sala a una navata con ABSIDE di 14,90 m di diametro e 8 m di profondità e cinque finestre larghe 3 m, su una fila di botteghe lungo il clivo di Scauro, asse da est a ovest come Santi Giovanni e Paolo (Marrou: due periodi).

Confronto col modello: il modello ha dal 575 un monastero 24 x 12 con cappella e un secondo corpo dal 720: anno e tipo TORNANO. Mancano: il posto preciso (fra il clivo di Scauro e il fianco sud-ovest), la sala absidata della «biblioteca» lì accanto, gli oratori. Forma e misure del monastero non sono date: lo schema resta un'ipotesi da dire in scheda.

### Per chi costruisce: San Gregorio al Celio

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| monastero di Sant'Andrea nella casa di Gregorio, sul clivo di Scauro, con due oratori e un triclinio | misure non date | CBCR I, pp. 317-318 | A (esiste); S (forma) | dal 575 (575-581) |
| sala absidata della «biblioteca di Agapito» su botteghe lungo il clivo di Scauro, asse est-ovest | abside 14,90 x 8 m; cinque finestre di 3 m | CBCR I, p. 321 | A | prima del 575 (data non letta per intero) |
| la chiesa di San Gregorio | — | CBCR I, p. 317 | A che è dopo l'852 (1150) | — |

### 3.37 San Saba (CBCR IV, pp. 51-71)

Fonte letta: CBCR IV, «D. General description» (inizio), «F. Reconstruction» (la sala, l'oratorio, la basilica), «G. Chronology» e parte di «H. Historical position» (pp. 63-66), dal testo OCR molto rovinato, coi numeri ricontrollati dove la pagina fotografata li mostra. Immagine GUARDATA: CBCR IV, pp. 60-61 (foglio 35, `fonti/saba-k-f35.jpg`, fotografia del libro aperto): figg. 55-58, l'abside dell'oratorio durante gli scavi, i loculi a più piani nell'angolo nord-est, l'angolo sud-est con la spalla destra dell'abside; e il testo della p. 60 («the apse was a feature of the original hall and probably secular in origin»).

Che cosa dice la fonte:
- Su uno sperone dell'Aventino fra le terme di Caracalla e porta Ostiense, su una piattaforma con un recinto forte (blocchi di tufo forse delle mura serviane); la chiesa di oggi va «obliquely from northwest to southeast», con l'altare a SUD-EST (Krautheimer lo chiama «est» per brevità) (A). Il modello ha l'abside a SE: TORNA.
- 1. LA SALA, del tardo IV o del V secolo (muratura): alta e spaziosa, entrata a «ovest» (cioè a nord-ovest, con la convenzione di sopra) per TRE ARCHI, tre finestre sopra gli archi e finestre nei fianchi, archi delle finestre a 30 piedi (circa 8,9 m) sopra il pavimento, muri di 2 piedi; abside di raggio poco più di 11 piedi (circa 3,3 m), larga sette decimi della sala, forse della sala stessa; le misure interne in piedi non si leggono nell'OCR. Sala civile di una casa ricca o oratorio privato: non si può dire.
- 2. L'ORATORIO dei monaci di San Saba venuti dalla Palestina, verso la metà del VII secolo: archi della fronte murati con una porta al centro, finestre chiuse, pavimento alzato di 0,60-0,70 m con sotto un cimitero di LOCULI a più piani lungo un corridoio (più di 120 tombe), schermo davanti all'abside; una CAPPELLA STRETTA sul fianco nord (2,60 x circa 7,5 m, con abside a est) e una CAPPELLA CON ABSIDE larga 5,30 m, rivolta a sud, a sinistra dell'entrata (come nelle chiese delle coste greche); tombe anche a sud. Notizie: Gregorio IV dona un tessuto al «monasterium sancti Saba»; Giovanni Diacono (875 circa) lega all'oratorio la madre di Gregorio Magno.
- 3. LA BASILICA di oggi (tre navate, tre absidi, otto archi per parte, nartece) è del XII secolo (dopo il 1145): fuori dall'età del modello.

Confronto col modello: il modello ha dal 650 un monastero 30 x 16 col chiostro sul fianco. Anno e verso TORNANO. NON tornano: (1) prima del 650 la SALA c'è già, dal tardo IV-V secolo (alta, finestre a 9 m, tre archi d'ingresso a ovest): il modello non la mette; (2) l'oratorio è quella sala, coi tre archi murati e due cappelle accanto (a nord e a sinistra dell'entrata); il chiostro del modello non ha fonte nelle pagine lette; (3) il recinto forte sulla piattaforma.

### Per chi costruisce: San Saba

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| sala alta con abside a SE, ingresso a NO per tre archi, tre finestre sopra, finestre nei fianchi | finestre a circa 8,9 m; abside di raggio circa 3,3 m; misure in pianta non lette (OCR) | CBCR IV, pp. 59-60 | A per la forma; misure P | dal 400 circa (tardo IV-V secolo) |
| oratorio dei monaci: archi murati con una porta, cappella stretta a nord, cappella absidata a sinistra dell'entrata | cappella nord 2,60 x 7,5 m; abside della cappella sud larga 5,30 m | CBCR IV, pp. 60-63 | A; anno P (metà VII secolo) | dal 650 |
| recinto forte sulla piattaforma | — | CBCR IV, p. 51 | A per il recinto di oggi; S per l'anno | — |
| il chiostro del modello | — | — | S: senza fonte nelle pagine lette | — |

### 3.38 San Sisto Vecchio (CBCR IV, pp. 163-176) — una delle forme generiche

Fonte letta: CBCR IV, «D. General description» (inizio), «F. Reconstruction» (la chiesa paleocristiana e il rifacimento medievale) e «G. Chronology» (pp. 166-174), dal testo OCR rovinato; alcuni numeri in piedi non si leggono. Immagine GUARDATA: CBCR IV, pp. 172-173 (foglio 91, `fonti/sisto-k-f91.jpg`, fotografia del libro aperto): fig. 139, Fra Santi 1588, l'ala d'ingresso di un atrio o cortile con finestre del Quattrocento e il campanile romanico dietro; e il testo.

Che cosa dice la fonte:
- Lungo l'Appia, di fronte a Santi Nereo e Achilleo; asse parallelo alla via antica, ABSIDE a NORD-OVEST (Krautheimer la chiama «ovest» per brevità) (A).
- BASILICA PALEOCRISTIANA (fra il 400 e il 440: muratura e pianta come San Vitale, Santa Sabina, San Lorenzo in Lucina; forse Sisto III, 432-440, o verso il 400 come la chiesa A di San Pietro in Vincoli): tre navate, colonne di granito uguali con capitelli compositi e pulvini, DODICI COLONNE E TREDICI ARCHI per parte, cleristorio con finestre; navata lunga almeno 140 piedi (circa 41 m), forse di più; alta circa 55-60 piedi (16-18 m); ABSIDE quasi larga come la navata, alta quasi 50 piedi, muro sottile, due o tre finestre, senza volta: tetto di legno conico; l'ultima campata di ogni navatella chiusa da un muro di traverso (forse sacrestie); pavimento antico 3,45 m sotto quello di oggi. Larghezza della navata in piedi non leggibile nell'OCR. Forse è la «basilica Crescentiana» di Anastasio I (proposta citata da Krautheimer).
- ATRIO: noto solo dalla xilografia di Fra Santi, con forme del Quattrocento; se la chiesa antica l'avesse, «impossible to tell».
- Nel XII-XIII secolo navatelle abbandonate, chiostro sul lato della navatella destra, campanile dentro la vecchia navata (dopo l'852).

Confronto col modello: il modello ha dal 499 un'aula di schema 30 x 15 con chiostro dall'850 e verso a scelta. NON tornano: la forma (basilica a tre navate lunga almeno 41 m, alta 16-18, con dodici colonne per parte e grande abside), l'anno (400-440, non 499), il verso (abside a NO, parallela all'Appia); il chiostro dell'850 non ha fonte nelle pagine lette (quello noto è medievale, dopo l'852).

### Per chi costruisce: San Sisto Vecchio

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica a tre navate, abside a NO parallela all'Appia, dodici colonne e tredici archi per parte, grande abside con tetto conico di legno | navata lunga almeno 41 m, alta 16-18 m; larghezza in metri non letta | CBCR IV, pp. 170-172 | A per la forma; misure P | dal 420 (fonte: 400-440) |
| piccole sacrestie in fondo alle navatelle | — | CBCR IV, p. 172 | P | dal 420 |
| togliere il chiostro dell'850 | — | CBCR IV, p. 172 (chiostro medievale) | P | — |

### 3.39 Santa Susanna (CBCR IV, pp. 254-279)

Fonte letta: CBCR IV, «D. General description» (inizio), «F. Reconstruction» (case, basilica, rifacimento carolingio) e «G. Chronology» (la chiesa), dal testo OCR rovinato, coi numeri ricontrollati dove si leggono. Immagine GUARDATA: CBCR IV, pp. 264-265 (foglio 137, `fonti/susanna-k-f137.jpg`, fotografia del libro aperto): fig. 214, il muro nord della navata scoperto nel 1938 con le tre file di aperture (arcate, gallerie, cleristorio); figg. 215-217, il muro della navatella nord e la cappella nord.

Che cosa dice la fonte:
- Sulla via XX Settembre (Alta Semita) lungo il crinale del Quirinale; «the true orientation of the church is from southeast to northwest»: PORTA a SUD-EST, ABSIDE a NORD-OVEST (Krautheimer dice «est» e «ovest» per brevità) (A). Oggi un'aula di 13,5 x 35,5 m (Maderno, 1603).
- Prima: due domus (I e primo II secolo) a cavallo delle mura repubblicane; la Passio Susannae (V-VI secolo) vede sul posto due domus, una col «cubiculum» della santa.
- LA BASILICA (scoperta nel 1938-1939 nei muri di oggi): lunga 35,5 m (120 piedi), navata larga 13,3 m (45 piedi); DODICI COLONNE E TREDICI ARCHI per parte; sopra le navatelle le GALLERIE, aperte sulla navata con tredici archi fra pilastri; poi il cleristorio con tredici finestre per parte; muro alto circa 16,5 m (55 piedi) sopra lo stilobate; abside alta fino in cima; larghezza delle navatelle ignota (forse strette).
- DATA, LE FONTI DIVERGONO: il Liber Pontificalis dà tutta la chiesa a Leone III (795-814), e il mosaico dell'abside con Leone e Carlo Magno sembrava confermarlo; Krautheimer: la muratura delle pareti della navata e dell'abside è troppo regolare per l'VIII-IX secolo, e propone il IV secolo, forse una BASILICA CIVILE di una domus, con un RIFACIMENTO CAROLINGIO dopo un danno (facciata, un tratto del muro sud, tutta la navatella nord, fondazioni con blocchi delle mura serviane).

Confronto col modello: il modello ha un'aula 22 x 11 dal 380 e una basilica 36 x 20 dall'800, con l'abside a NE (il contorno è quasi quadrato: scelta). NON tornano: il verso (abside a NORD-OVEST, porta sulla via a sud-est), le gallerie sopra le navatelle; la larghezza 20 è una scelta (la navata sola fa 13,3). L'aula del 380: con Krautheimer al suo posto sta già la basilica a gallerie (forse civile), con Liber Pontificalis la basilica è dell'800 e prima c'erano le domus: da dire in scheda tutte e due.

### Per chi costruisce: Santa Susanna

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| verso: abside a NORD-OVEST, porta a sud-est sulla via | — | CBCR IV, p. 257 | A | — |
| basilica con gallerie sopra le navatelle: dodici colonne e tredici archi, tredici archi di galleria, tredici finestre per parte | lunga 35,5 m, navata 13,3 m, alta circa 16,5 m | CBCR IV, pp. 262-266, fig. 214 | A per la forma | dal 380 (Krautheimer, IV secolo: P) oppure dall'800 (Liber Pontificalis): divergenza da scrivere |
| rifacimento carolingio di facciata e navatella nord | — | CBCR IV, p. 266 | A | 800 circa |
| gallerie | — | — | il modello non disegna gallerie |

### 3.40 San Silvestro in Capite (CBCR IV, pp. 148-162) — CHIUSA A METÀ: pianta non guardata

Fonte letta: CBCR IV, «D. General description» (inizio), «F. Reconstruction» e «G. Chronology» (inizio), dal testo OCR rovinato. Immagine GUARDATA: CBCR IV, pp. 150-151 (foglio 80, `fonti/silvestro-k-f80.jpg`): è la tabella delle date (761, 4 luglio e 17 agosto; 856 e 860, piene del Tevere; scavi 1906-1907 e 1962), NON una pianta; la pianta di Palladio (fig. 133) e la tavola IX non sono state aperte.

Che cosa dice la fonte:
- Il Liber Pontificalis: Paolo I fa nella sua casa un monastero di Santo Stefano e San Silvestro (bolla del 4 luglio 761: «nella casa ereditata dai miei genitori»), costruisce una chiesa dentro il convento, con marmi, mosaici, ciborio e reliquie portate dalle catacombe, e un ORATORIO «sui muri (o piani) alti» del monastero per le reliquie dei due patroni. Fino a Leone III e Gregorio IV doni all'oratorio e alla «basilica maior»; dopo la metà del IX secolo la chiesa è detta di san Dionigi.
- Nell'856 e nell'860 il Tevere entra nel monastero e copre i GRADINI che salgono alla chiesa, tranne l'ultimo (Liber Pontificalis): la chiesa stava più alta della strada; Krautheimer: i gradini portavano a un livello intermedio, forse un portico davanti al cortile (lastricato di marmo largo 3,20 m trovato a 2,40 m di profondità).
- LA CHIESA (dai resti degli scavi 1906-1907 e 1962): basilica semplice, navatelle larghe circa 5 m, lunga circa 33 m (la navata 31,60 m), colonne di granito alte 4,40 m con base e capitello, forse con architrave; il passo e il numero delle colonne della prima chiesa «completely unknown». La larghezza della navata nell'OCR non si legge.
- VERSO: la chiesa guardava a SUD, verso piazza San Silvestro, come oggi, e «probabilmente» fin dall'inizio (P): ABSIDE a NORD. Davanti un cortile; dopo l'852 il campanile (verso il 1200).

Confronto col modello: il modello ha dal 761 un monastero 28 x 14 col chiostro e l'oratorio sopra. Anno e oratorio al piano alto TORNANO. Da cambiare: la chiesa è una BASILICA a tre navate di circa 33 m (non l'aula del monastero di 28 x 14), con la porta a sud su un cortile e gradini davanti; il chiostro del 761 non ha fonte nelle pagine lette (il monastero sì, il chiostro no). Nel modello non c'è contorno e il verso è a scelta (asse dal pendio, `src/prove/gchiese/p1/elenco.md`): va fissato con l'abside a nord.

### Per chi costruisce: San Silvestro in Capite

| che cosa | numeri | fonte | certezza | anni |
|---|---|---|---|---|
| basilica a tre navate dentro il monastero, porta a sud su un cortile, abside a nord | lunga circa 33 m; navatelle circa 5 m; colonne 4,40 m | CBCR IV, pp. 156-158 | A per la forma; verso P | dal 761 |
| gradini davanti alla chiesa (chiesa più alta della strada) | — | Liber Pontificalis, piene dell'856 e dell'860, in CBCR IV | A | dal 761 |
| oratorio al piano alto del monastero | forma e posto ignoti | CBCR IV, p. 159 | A per l'esistenza | dal 761 |
| chiostro | — | — | S | — |

## 4. Tabella unica per chi costruisce

Vale sopra le tabelle chiesa per chiesa solo come sunto: i numeri stanno nelle sezioni 3.x. «Verso» = punto cardinale dell'abside. Fra parentesi la sezione.

| chiesa | che cosa cambiare in `FORME` | fonte | certezza | anni |
|---|---|---|---|---|
| San Marco (3.1) | tre fasi: basilica senza abside detta con ingresso a sud; dal 575 circa abside a SUD; dall'830 basilica di Gregorio IV 40,5 x 30,5 con abside a NORD e cripta anulare; portico di Adriano I davanti all'entrata di quel momento | CBCR II, pp. 241-246 | A / P | 336, 575, 780, 830 |
| San Giorgio al Velabro (3.2) | prima dell'830 aula piccola (≤ 12,25 x 7,80) con abside di 2,70 in un corpo più largo; dall'830 basilica a trapezio, abside a N, 9 arcate; via il portico (XIII secolo) | CBCR I, pp. 249-262 | P / A | 745, 830 |
| Santa Maria in Cosmedin (3.3) | dal 550 loggia tardoantica murata con dentro la sala della diaconia 17 x 7,4 senza abside; dal 780 basilica con TRE absidi a est, lunga circa 35 m | CBCR II, pp. 300-303 | A / P | 550, 780 |
| San Lorenzo in Damaso (3.4) | verso: abside a OVEST; il secondo portico è di Armellini contro Krautheimer: dirlo o toglierlo | CBCR II | A / P | 380 |
| Santa Maria Antiqua (3.5) | non diaconia di schema ma l'edificio romano di 19 x 50,3 m sull'asse nord-sud, portale a nord, abside a S, ai piedi del Palatino | CBCR II, pp. 250-258 | A | 565-578 → 848 |
| San Pietro in Vincoli (3.6) | chiesa A (380-430) con facciata aperta a cinque arcate e abside a E; chiesa B (metà V secolo) col transetto; niente portico prima del Quattrocento | CBCR III | A / P | 400, 439 |
| San Clemente (3.7) | abside a OVEST, atrio a EST; basilica larga 29,5 m, navata 36 m più l'abside, nove arcate, nartece a cinque arcate, atrio ad arcate (58 m dall'abside alla fronte) | CBCR I, pp. 132-133 | A / P | 390 |
| San Crisogono (3.8) | abside a OVEST (il modello la ha a E: mezzo giro); dal 310 aula 29,6 x 17,3 con fronte a tre archi a est e abside piccola o nessuna; dal 450-500 allungata a ovest (34 m) con abside a ferro di cavallo, sacrestia, battistero; cripta anulare dal 731-741 | CBCR I, pp. 145-160 | A | 310, 475, 735 |
| Santa Cecilia (3.9) | prima dell'820 nessuna aula: stanze di una casa; dall'820 basilica 13 arcate, navata 14,5 x 39,1, atrio a quattro portici; portico in facciata non provato | CBCR I, pp. 108-112 | A / P | 820 |
| Santa Prassede (3.10) | verso: abside a NORD (il modello OSO); basilica col transetto 30,5 x 6, navata 36 x 14, atrio con scala a sud, UNA cappella (San Zenone) a est; prima dell'820 nessuna aula qui | CBCR III, pp. 240-258 | A / P | 820 |
| Santa Maria in Domnica (3.11) | dall'818 basilica 36,5 x 21,35 (non W 26) con TRE absidi a OSO, dieci arcate; niente portico | CBCR II, pp. 319-320 | A | 818 |
| Santi Quattro Coronati (3.12) | aula del IV secolo con abside a O (più di 35,5 m); niente basilica nel 630; dall'850 basilica 47,4 x 29,6 con colonne ad architrave e cripta, atrio quadrato a est con torre-porta, terrazza a nord | CBCR IV, pp. 28-33 | A / P | 350, 850 |
| Sant'Eustachio (3.13) | dal 720 diaconia con xenodochio nelle rovine delle terme, non basilica; dall'830 «basilica» di forma ignota; via il portico | CBCR I, pp. 216-217 | S | 720, 830 |
| San Teodoro (3.14) | non rotonda: aula con abside verso il Palatino (circa 600), forma ignota, un po' più avanti di oggi, dentro gli Horrea Agrippiana | CBCR IV, pp. 284-286 | A / P / S | 600 |
| San Lorenzo in Lucina (3.15) | dal 435 basilica larga 25,5, lunga 53,8 dentro, abside a S molto allungata, nove sostegni, dieci finestre; via il portico; prima titulus | CBCR II, pp. 177-183 | A / P | 435, 780 |
| San Martino ai Monti (3.16) | dall'847 basilica larga 26,40 su terrapieno, abside a N, colonne ad architrave (13 intercolumni), atrio quadrato a sud, monastero a ovest, torre a nord; la chiesa di Simmaco (500) forma ignota; la sala romana a sei campate a ovest | CBCR III, pp. 116-121 | A / P | 500, 847 |
| San Marcello (3.17) | verso: abside a OVEST verso il Corso (il modello ENE: mezzo giro); basilica di schema; battistero a sei lobi a est | CBCR II, pp. 208-214 | A / P / S | 418 |
| Santa Maria in via Lata (3.18) | nessuna chiesa a sé: oratorio nelle celle degli horrea lungo la via Lata, abside a EST, gruppo di circa 15 x 18 | CBCR III, pp. 75-79 | A | 600 circa → 852 |
| Santa Martina (3.19) | è il Secretarium Senatus: aula con abside 23,40 x 10,03, fianchi di travertino, accanto a Sant'Adriano | CBCR III, pp. 82-86 | A | edificio prima; chiesa 539-772 |
| Santa Maria in Trastevere (3.20) | basilica dal IV secolo di forma ignota, abside a OVEST; portico e battistero prima dell'855; il chiostro dell'828 senza fonte | CBCR III, pp. 65-68 | A / S | 340 |
| Santi Giovanni e Paolo (3.21) | basilica sopra le case, navata 14,68 x 44,30, navatelle 7,40, dodici colonne e tredici archi, abside a O; nartece a più piani a est e ala d'atrio sul clivo di Scauro; dal 420 (non 398) | CBCR I, pp. 284-296 | A / P | 420, 440, 500 |
| Santa Pudenziana (3.22) | verso: abside a NORD-OVEST (il modello SE: mezzo giro); sala delle terme a tre navate col deambulatorio (17 x 35 m dentro), dal 395 con abside e navata allungata a est, facciata a tre arcate con scala | CBCR III, pp. 282-301 | A | 150, 395, 536 |
| Santi Nereo e Achilleo (3.23) | niente qui prima dell'814; dall'814 basilica 25,73 x 8,6 (navata) con gallerie, nartece a due piani a est, abside a OVEST fra due torri | CBCR III, pp. 148-150 | A | 814 |
| Santa Prisca (3.24) | niente basilica prima dell'852: titulus con un piccolo oratorio di forma ignota | CBCR III, pp. 273-275 | A / S | 499 |
| Sant'Anastasia (3.25) | verso: abside a NORD-OVEST; dal 380 chiesa a croce a una navata (abside 10,60, transetto 23,70 x 10,60, navata corta); dal 500 tre navate lunghe 57 m | CBCR I, pp. 50-62 | A / P | 380, 500, 800 |
| Sant'Agata dei Goti (3.26) | verso: abside a ENE; misure tornano (30,08 x 20,11); atrio più stretto (16,75) con due portici a est e a ovest | CBCR I, pp. 5-11 | A / P | 465 |
| Santa Balbina (3.27) | aula 24,18 x 14,67 con sei nicchie per lato e finestre grandi sopra, abside con trono a OSO, portico a quattro colonne; chiesa sicura solo dal 595 | CBCR I, pp. 87-93 | A / P | 370, 595 |
| San Giovanni a Porta Latina (3.28) | già dal 496 tre navate con presbiterio tripartito (abside a tre lati, avancoro, due pastofori), abside a SE; rinnovata da Adriano I | CBCR I, pp. 310-314 | A / P | 496, 772 |
| Sant'Angelo in Pescheria (3.29) | verso: abside a NORD-EST, facciata contro il propileo del portico d'Ottavia (il modello SO: mezzo giro); basilica a tre absidi larga circa 22,5, lunga 23,5 | CBCR I, pp. 68-75 | A / P | 755 |
| Santi Apostoli (3.30) | basilica a tre navate con portico e atrio, facciata sulla piazza; transetto con tre absidi (ipotesi) | CBCR I, pp. 79-82 | A / P | 560 |
| Sant'Eusebio (3.31) | titulus in una casa d'affitto romana riusata, non basilica; abside a NE | CBCR I, pp. 209-213 | P | 400 |
| Santa Lucia in Selci (3.32) | non chiesa a sé: oratorio al piano alto di una sala tardoantica sulla via in Selci (botteghe sotto, finestroni sopra), scala dalla via | CBCR II, pp. 186-189 | A / P | 630 |
| Santa Bibiana (3.33) | forma ignota (forse vano romano riusato); cappella di San Paolo accanto dal 683 | CBCR I, p. 94 | S | 468, 683 |
| Sant'Apollinare (3.34) | chiesa piccola a tre navate con cinque arcate per lato; il transetto non ha fonte | CBCR I, p. 76 | P / S | 780 |
| San Bonifacio (3.35) | basilica col corpo del santo già nel VII secolo (forma ignota), diaconia dall'806 | CBCR I, p. 41 | A / S | 650, 806 |
| San Gregorio al Celio (3.36) | monastero di Sant'Andrea nella casa di Gregorio, sul clivo di Scauro, con due oratori; accanto la sala absidata della «biblioteca di Agapito» (abside 14,90 m) | CBCR I, pp. 317-321 | A / S | 575 |
| San Saba (3.37) | dal 400 circa la sala alta con abside a SE e tre archi d'ingresso a NO; dal 650 oratorio coi tre archi murati, cappella stretta a nord e cappella absidata a sinistra dell'entrata; chiostro senza fonte | CBCR IV, pp. 59-63 | A / P | 400, 650 |
| San Sisto Vecchio (3.38) | basilica a tre navate dal 420 (non aula del 499), abside a NO lungo l'Appia, dodici colonne per parte, lunga almeno 41 m, grande abside a tetto conico; via il chiostro dell'850 | CBCR IV, pp. 170-174 | A / P | 420 |
| Santa Susanna (3.39) | verso: abside a NO (il modello NE); basilica 35,5 x (navata 13,3) con gallerie, dodici colonne per parte; IV secolo (Krautheimer, forse civile) o 795-814 (Liber Pontificalis): divergenza; rifacimento carolingio | CBCR IV, pp. 257-276 | A / P | 380 o 800 |
| San Silvestro in Capite (3.40) | dal 761 la chiesa è una basilica a tre navate di circa 33 m (non l'aula del monastero 28 x 14), porta a sud su un cortile con gradini, abside a nord; oratorio al piano alto confermato; chiostro senza fonte | CBCR IV, pp. 148-159 | A / P | 761 |
| CIÒ CHE IL MODELLO NON SA DISEGNARE | cripta anulare (Marco, Crisogono, Prassede, Coronati); tre absidi (Cosmedin, Domnica, Pescheria, Apostoli); pianta a trapezio (Giorgio); chiesa dentro un edificio antico o al piano alto (Antiqua, via Lata, Martina, Lucia in Selci, Teodoro, Eusebio, Pudenziana); transetto vero (Vincoli, Prassede, Anastasia: oggi solo `tr` di schema); gallerie (Nereo e Achilleo, Susanna); sala con tre archi d'ingresso (Saba); facciata aperta ad arcate (Vincoli, Crisogono); torre-porta dell'atrio (Coronati); torri ai lati dell'abside (Nereo e Achilleo); terrazza su sostruzioni (Martino, Coronati); nicchie nei fianchi (Balbina); abside poligonale (Porta Latina); vasca battesimale (Marcello) | — | — | — |

Regola generale nata qui: il lato dell'abside preso dal lato più stretto del contorno di OpenStreetMap è sbagliato in sei chiese (di mezzo giro a Crisogono, Prassede, Pudenziana, Nereo e Achilleo, Sant'Angelo in Pescheria; di un quarto di giro a Santa Susanna), e in due il contorno di oggi non vale per tutta l'età del modello: a San Marco l'abside a nord vale solo dall'830 (prima era a sud), a San Marcello il contorno «curvo» è quello della chiesa girata dopo il 1519. Prima di costruire, ogni verso va preso dalla fonte, non dal contorno.

## 5. Buchi e ciò che deve aprire l'utente

### Buchi

- NON RAGGIUNTE in questo giro (cinque): San Vitale, Santa Maria in Aquiro, Santa Maria in Campo Marzio, San Vito, Santa Maria Domine Rose. Per loro il modello resta com'è.
- CHIUSE A METÀ (nove): San Silvestro in Capite (guardata solo la tabella delle date, non la pianta di Palladio, fig. 133, né la tavola IX; larghezza della navata illeggibile nell'OCR), San Lorenzo in Damaso e Sant'Eustachio (nessuna immagine), Santi Apostoli (misure e verso non letti), Sant'Eusebio (non letta la conclusione sulla chiesa paleocristiana), Santa Bibiana, Sant'Apollinare, San Bonifacio, San Gregorio al Celio (nessuna immagine; forme ignote nelle fonti).
- Le fonti lette sono quasi tutte di Krautheimer: Armellini l'ho usato solo dove già trascritto il 28 novembre; Hülsen (*Le chiese di Roma nel medio evo*, 1927) e il Liber Pontificalis NON li ho riletti oggi: le frasi del Liber Pontificalis qui sono quelle citate da Krautheimer.
- Le TAVOLE fuori testo di Krautheimer (piante misurate) non le ho aperte: le misure vengono dal testo e dalle figure nel testo.
- Versi presi dal testo e non da una pianta orientata: Santi Giovanni e Paolo, San Giovanni a Porta Latina, Santi Apostoli (P).
- Misure non lette: lunghezza di San Martino in metri, larghezza di Cosmedin, atrio di Coronati e di Martino, Santi Apostoli tutto, Santa Maria in Trastevere tutto, San Marcello tutto.
- Le date dei «titoli» prima della basilica (case, stanze) restano schemi: dove la fonte dice «nessuna chiesa propria», il modello dovrebbe mostrare una casa, non un'aula.
- San Lorenzo in Damaso: gli scavi sotto la Cancelleria (dopo il 1988) sono una PISTA a memoria, non letti.
- Il chiostro di Santa Maria in Trastevere dell'828 (`ch:828`) non ha fonte nelle pagine lette.

### DA FAR APRIRE ALL'UTENTE

1. Krautheimer, *Corpus basilicarum christianarum Romae*, le TAVOLE delle piante misurate (archive.org, `corpus-basilicarum`, volumi I-V, pagine delle tavole in fondo a ogni volume): cercare le piante di San Lorenzo in Damaso (tavv. IX-X del vol. II), San Martino (vol. III, tav. X), San Lorenzo in Lucina (vol. II, tavv. XII-XIII), Santi Quattro Coronati (vol. IV, tavv. I-II), Sant'Anastasia (vol. I, tavv. IX-X), Santi Giovanni e Paolo (vol. I, tavv. XXXV-XXXIX): servono la scala e la freccia del nord per misurare atri e lunghezze. Le pagine si leggono anche senza prestito; se il lettore le chiede in prestito, le apre l'utente.
2. Ch. Hülsen, *Le chiese di Roma nel medio evo* (Firenze 1927): le voci delle nove chiese non raggiunte e di Sant'Apollinare, San Bonifacio, Sant'Eustachio, Santa Maria in Trastevere (cercare il chiostro dell'828).
3. *Liber Pontificalis*, ed. Duchesne (1886-1892): le vite di Adriano I, Leone III, Gregorio IV, Leone IV per le chiese nominate (frasi esatte su portici, atri, chiostri).
4. Sant'Eustachio: le vedute di Fra Santi (1588), Cruyl (1664, Albertina n. 20974), De Rossi, *Piante icnografiche*, tav. II, 1.
5. Santa Maria in Trastevere: le notizie di De Rossi sugli scavi (Bullettino di archeologia cristiana) per la basilica del IV secolo.
6. San Teodoro: una pianta completa con la scala (Krautheimer vol. IV dà solo la fig. 233).
7. San Lorenzo in Damaso: le pubblicazioni sugli scavi sotto il palazzo della Cancelleria (dopo il 1988): pista, da verificare.
8. San Gregorio al Celio: Krautheimer vol. I, fig. 166 (Anonimo Fabriczy) e la tav. XXXIV, 2; Marrou 1931 sulla «biblioteca di Agapito» (Mélanges de l'École française de Rome, XLVIII, pp. 124 e seguenti: è su Persée, la apre l'utente).

### Dove mi sono fermato

Alle 07:30 circa del 13 dicembre, dopo quaranta chiese (31 chiuse, 9 a metà, sezioni 3.1-3.40; San Silvestro in Capite conta a metà: pianta non guardata). Ordine seguito: itinerario e tappe, le quattro in piedi, poi quelle col volume di Krautheimer più leggibile (I e III), poi San Saba, San Sisto Vecchio, Santa Susanna e San Silvestro in Capite dal IV. Le cinque non raggiunte stanno sopra.

