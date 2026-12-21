# Circo Massimo: la spina, le mete, la pista

21 dicembre 2026, sessione principale. Serve al giro del circo (riserva 1569). Materiali: `src/prove/fonti-utente/circo-spina-20261221/` (ricerca dell'assistente delle verifiche: due schede e 16 fotografie libere, fuori dal repository). Le sue schede valgono come INDIZIO dove non diciamo altro. Guardate da noi tre fotografie: Lione (L3), Barcellona (B3), Foligno (F2). Buonfiglio 2018 è letto da noi (`scene-21.md`, §1.3 ter).

## 1. Che cosa dicono le fonti

| Dato | Valore | Fonte e stato |
|---|---|---|
| Lunghezza della spina | 370-375 m | Buonfiglio 2018, LETTO DA NOI (geofisica ISPRA) |
| | circa 370 m, barriera di età traianea | Oxford Research Encyclopedia of Classics, estratto letto dall'assistente |
| | 344 m | Platner e Ashby 1929, p. 118: prima degli scavi moderni |
| | mete a circa 335 m fra loro, posizione ipotetica | Humphrey 1986, di seconda mano |
| Altezza | il poggetto dell'obelisco di Costanzo, con la spina, arriva a circa 2,4 m sulla pista | Mercati 1589 in Buonfiglio 2018, LETTO DA NOI |
| | un corpo resistivo, letto come la spina, fino a circa 10 m s.l.m. in una sezione (circa 7 in un'altra), con la pista a circa 8 | Carpentieri e altri 2021, pp. 22, 30, 37, letto dall'assistente. È un'anomalia geofisica, non un alzato: circa 2 m sulla pista, che va d'accordo con Mercati |
| Larghezza | NON TROVATA. Confronti: Leptis Magna 6,2 m, Bovillae 2,5 m | Romano 2005, p. 607, letto dall'assistente |
| Forma | base continua con vasche d'acqua, non un muro pieno | tutte le fonti raccolte; Lione e Barcellona, GUARDATI DA NOI |
| | due vasche con un altare in mezzo | rilievo di Foligno, Saronni 2008, pp. 292-293 (letto dall'assistente) |
| | dieci vasche | circo di Massenzio, 306-312 (estratto) |
| Mete | tre coni di bronzo dorato per capo | Platner e Ashby, p. 119 |
| | misure del Circo Massimo NON TROVATE. Leptis Magna: base di circa 6,9 x 5,8 m, coni di 4,06 m, 4,75 con l'uovo | Humphrey in Romano 2005, seconda mano |
| Pista | circa 8 m s.l.m. | Carpentieri e altri 2021 |

## 2. Che cosa si vede nelle tre immagini guardate

- **Lione (II o III secolo, non il Circo Massimo).** La spina è una lunga vasca rettangolare piena d'acqua con un orlo basso di pietra chiara. La meta coi tre coni sta su un basamento suo, staccato dalla vasca. Dentro la vasca un contagiri a sfere su un telaio.
- **Barcellona (IV secolo).** Un ripiano basso e, davanti, l'acqua a onde. Sul ripiano: contagiri con le uova su due colonne e una scala, un felino, una colonna su base che poggia nell'acqua, un'edicola poligonale a due ordini di colonne.
- **Foligno (III o IV secolo).** Colonne con teste in cima fra pannelli a zig-zag, un contagiri su due colonne, un'edicola, due fusti accostati col capo arrotondato. Che cosa siano i due fusti non si decide dalla foto: non si usa come prova di due obelischi.

Da nessuna si prende una misura.

## 3. Il modello di oggi (`circo()` in `js/monumenti.js`)

- Spina: una scatola piena di 347 x 8 m, cima a circa 4 m sulla pista.
- Vasche: due, rotonde, di circa 10 m.
- Mete: tre coni alti 8 m, senza basamento: circa il doppio di Leptis Magna.
- Il mezzo della spina sta circa 10 m a ovest del mezzo dell'arena.

## 4. Per chi costruisce

| Pezzo | Che cosa fare | Certezza |
|---|---|---|
| Lunghezza | 370 m, spostando la spina quanto basta perché l'obelisco di Augusto stia al suo centro e quello di Costanzo, 30 m a ovest, al mezzo della pista | B |
| Altezza | al più 2,4 m sulla pista, poggetto dell'obelisco compreso; il corpo della spina più basso (circa 1,5 m, scelta) | B il tetto, C il corpo |
| Forma | orlo basso di marmo con lunghe vasche rettangolari; due serie divise da un tratto pieno coi due obelischi. Numero e misura delle vasche a schema | B la forma, C il numero |
| Larghezza | restano gli 8 m del modello: nessuna misura trovata, Leptis ne dà 6,2 | C |
| Mete | tre coni dorati di circa 5 m su un basamento semicircolare di circa 6-7 m, staccato dalle vasche | C, sul confronto di Leptis |
| Contagiri | uova e delfini su telaio a due colonne: ci sono già | B |
| Edicola e colonne con statue | un'edicola e poche colonne, a schema | C |
| Acqua | nelle vasche fino al 537, come oggi | scelta già detta |

Da riprovare: base dei due obelischi e della fiaccola, scena `alzata357` (traino, travi e argani poggiano sulla pista accanto alla spina), corse, `vaschecirco`, `fangocirco`, crolli e verde negli anni tardi. In scheda: le lunghezze divergono (344, circa 335 fra le mete, 370-375) e la larghezza non si conosce.

## 5. Buchi

- Ciancio Rossetto 2002 e Ruggiero 2002, *Bullettino Comunale* 103, pp. 186-194, figg. 184 e 186: misure dai carotaggi del 1998. Solo localizzati: sono l'unica via alla larghezza vera.
- Eulilli e Puzzilli, *Bullettino Comunale* 119: geofisica della spina.
- Humphrey 1986, pp. 124-125 e 292-294; Marcattili 2009; Golvin 2001, pp. 41-54.
- 21 dicembre, sera: ricerca chiusa senza le misure (nessuna copia aperta del *Bullettino* 103; dettagli alla riga SC3 di `src/testi/fonti-mancanti.md`). Si costruisce con gli 8 m del modello, detti in scheda come larghezza non nota.
