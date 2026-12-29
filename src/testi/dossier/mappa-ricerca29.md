# Ricerca 29 confrontata con la carta corretta (29 dicembre 2026)

Sola ricerca: nessun altro file toccato, niente browser. Fonti a confronto: `src/prove/ricerche/ricerca-29/Ricerca-29-Popoli-e-confini/` (R29), `src/testi/dossier/mappa-popoli-marce.md` (fascicolo), la copia `src/prove/ottim/mappa30/sito` (letta alle 18:34; `js/dati.js` è delle 17:36, il costruttore può averla cambiata dopo: i numeri di riga valgono per quella versione). Percorsi dei file qui sotto: relativi a `src/prove/ottim/mappa30/sito`.

## 0. Controllo delle pagine della Ricerca 29

| Pagina o carta | Esito |
|---|---|
| Liber Pontificalis, Duchesne I, p. 454 | CONFERMA: 22 nomi (Sussubio compreso) più Narni, cioè 23; Narni «a ducato Spolitino... invasa» |
| Hodgkin VII, pp. 222-223 | CONFERMA: stesso elenco di 23 (15 Pentapoli, 5 Emilia) |
| Hodgkin VII, p. 243 | CONFERMA: nel 757 Imola, Bologna, Ancona, Osimo, Umana restano al re longobardo |
| Diehl, p. 67 | CONFERMA IN PARTE: Sora, Arpino, Arce longobarde dal 702, confine al Liri; Fondi, Terracina, Gaeta, Formia «que les Grecs conservèrent». La pagina non dice «di Napoli» (R29 cita anche pp. 39 e 41, che non sono nello zip) |
| Idazio, pp. 18-19 | CONFERMA: c. 49 (anno 411) la spartizione; cc. 67-68 (418) Silingi distrutti, Alani rimasti sotto Gunderico in Gallecia; c. 69 Goti «a Tolosa usque ad Oceanum» |
| Teofane, pp. 357-358 | CONFERMA: antica Bulgaria dal lago Meotide al fiume Kouphis (Kuban); Asparuh passa Dnepr e Dnestr, Onglos a nord del Danubio fra paludi; Costantino IV per terra e mare, torna a Mesembria per la podagra. P. 359 (Varna, sette tribù) non aperta |
| Droysen 1886 (due carte) | CONFERMA la descrizione: 756 senza Bologna, Faenza, Ferrara, Ancona-Osimo-Numana; 757 Faenza, Ferrara, Gavello; 759-774 Bologna, Ancona e Città di Castello; Fondi e Gaeta solo dopo l'817. Terracina è invece dentro il Ducato romano |

## 1. Papa, 756

**Già giusta:** Faenza, Ferrara, Imola, Bologna fuori (`bolognese` longobarda); Ancona, Osimo, Numana fuori (regione `ancona`); Viterbo, Tuscania, Orvieto longobarde (`italia_nord`, fuori da `tuscia`); Perugia, Todi, Amelia, Narni, Gubbio della Chiesa (`corridoio`); ducato di Roma della Chiesa, detto nella nota «governata di fatto dal papa».

**1a. Città di Castello è colorata della Chiesa** (media). `src/mappa/genera.mjs` riga 70, `corridoio`: il bordo nord (12.15-12.35, 43.5) comprende Città di Castello (12.24, 43.46). R29: longobarda (Diehl pp. 68-72, carta 1); Droysen la dà al papa solo nel 759-774.
Nuovo valore (dal poligono `ducato di Perugia` di popoli.geojson, con l'aggancio a Gubbio):
`corridoio: [[12.3,42.42],[12.3,42.75],[12.28,42.95],[12.02,43.02],[11.99,43.2],[12.15,43.27],[12.42,43.3],[12.45,43.4],[12.65,43.35],[12.5,43.2],[12.5,42.75],[12.58,42.5],[12.5,42.38]]`
Controllare dopo la rigenerazione che resti unito alla `pentapoli` e che il Trasimeno non resti mezzo fuori. Solidità: buona per la città, bordi schematici.

**1b. Terracina, Fondi, Formia, Gaeta colorate della Chiesa** (lieve: tratto di costa di circa 60 km). Oggi stanno in `roma` (la `campania` comincia a 13.76). Diehl p. 67: restano agli imperiali.
Se si vuole correggere:
- `genera.mjs`: `TAGLI.gaeta: [[13.15,41.1],[13.15,41.3],[13.25,41.38],[13.45,41.43],[13.78,41.3],[13.78,41.1]]`; regione `gaeta: { nome:'Terracina e Gaeta', prov:['I'], dentro:'gaeta' }`; in `roma` `fuori:['campania','gaeta']`; aggiungere `gaeta` al gruppo `massimiano` (riga 194). Non a `lotario`.
- `js/dati.js`: `gaeta` in `OVEST` (riga 364), `gaeta:'roma'` in `FIGLIE` (riga 371), `gaeta:'oriente'` nel `CAMBI` 756 (riga 416).
Terracina è discussa (Droysen la mette nel ducato; Noble, letto solo da R29, «forse già da Terracina»). Scrivere «imperiali», non «Napoli».

**1c. Testo** (lieve). `js/dati.js` riga 1604, luogo `pavia` del 756: «...non Bologna, Imola, Faenza e Ancona» diventa «...non Bologna, Imola, Ancona. Faenza e Ferrara arrivano nel 757». Fonte: Liber Pontificalis p. 455 (testo digitale, per R29), Hodgkin VII pp. 242-243. Solidità alta.

**Facoltative, sotto la soglia dei 60 km:** Sarsina (12.14, 43.92) è fuori da `pentapoli` e risulta longobarda; Sora, Arpino, Arce (13.6-13.7, 41.6-41.7) risultano della Chiesa. Si possono lasciare.

## 2. Goti, 382-395

**Già giusta:** `mesia_inf:'federati'` dal 384, `oriente` dal 395 (la figlia segue `balcani`); Dacia ripense e Macedonia non colorate; punto `goti` 382 (25, 43.3); nessuna rotta.

**2a. Il testo è più sicuro delle fonti** (lieve). `js/dati.js` righe 1567 e 1568, luogo `mesia`: «le terre date ai Goti nel 382 erano in questa zona» diventa «erano probabilmente in questa zona». Heather 1991 p. 159 (solo estratto, per R29): «probabilmente»; Maenchen-Helfen p. 37: Mesia inferiore ed est della Dacia ripense.

**Resta, senza correzione:** la nostra `mesia_inf` è la provincia antica e comprende la Dobrugia (Scizia minore), che il poligono «Moesia II» di R29 esclude. Il fascicolo (voce enciclopedica) nomina anche la Scizia: fonti discordi, si lascia.

## 3. Unni e Greutungi, 370-400

**Già giusta:** punto Unni 376 (34.5, 47.5); 400 (26, 44.6), cioè Uldino in Muntenia (M.-H. p. 59); Greutungi 378 (31.3, 47.3), dentro la zona schematica di R29; Dacia unna solo dal 429.

**3a. La steppa è un «dominio degli Unni» a tinta piena dal 378** (alta). `js/dati.js` riga 382. R29 (M.-H. pp. 26, 40; Heather p. 136): prima del 400 niente confine; gli studiosi non concordano. Il fascicolo non lo aveva esaminato.
Correzione, con il meccanismo delle righe che c'è già:
- `js/mappa.js` riga 14, in `REGNI`: `ombraunni:['#9C9B86','Unni: presenza senza un confine']`; riga 20, in `TRAME`: `'#9C9B86':['#E9E0CC','#9C9B86']`.
- `js/dati.js` riga 382: `378:{steppa:'regno:ombraunni'}`; riga 390 (429): aggiungere `steppa:'regno:unni'`.
- Controllare che `ombraunni` non entri nei conti del cruscotto (la `steppa` è terra `OLTRE`, non conta) e il testo del 406 (riga 475, «il grigio scuro indica i territori dominati dagli Unni»): nel 406 il grigio scuro resta solo in Valacchia, la frase regge; aggiungere «le righe, dove la loro presenza non ha confini».
Va detto in pagina come ipotesi: sì, lo fa la voce di legenda. Solidità: discussa.

**Facoltativa:** `valacchia` (402) arriva a 48.5 di latitudine, molto oltre la Muntenia di Uldino. Si può lasciare.

## 4. Britannia, fine del V secolo

**Già giusta:** a sud e al centro la linea della zona `ambrosio` sta entro 20-40 km dal limite dei cimiteri di R29 (Halsall fig. 10.2, p. 232). Più solida di quella del fascicolo, che era senza carta: R29 l'ha misurata.

**4a. A nord di York la costa risulta sassone** (lieve-media). `genera.mjs` riga 372. R29 non ha cimiteri del V secolo a nord di circa 54.1. Nel poligono sostituire la coda `[-1.1, 53.6], [-1.0, 54.1], [-0.8, 55.0], [-1.0, 56.0]` con `[-1.1, 53.6], [-1.12, 53.93], [-0.78, 54.07], [0.3, 54.1], [0.3, 56.0]`. Solidità: buona per i cimiteri, debole come frontiera.

**4b. «A est i Sassoni»** (media, è la frase). `js/dati.js` riga 1795: sostituire «A ovest i Britanni, a est i Sassoni: la linea è indicativa, nessuna fonte dà un confine.» con «A est stanno le tombe di tipo anglosassone del V secolo, ma lì vivevano anche Britanni: la linea è indicativa, non è un confine.» Fonte: Halsall p. 264 (letto da R29): nega una divisione netta. Il cartellino «Sassoni» può restare. Se si vuole citare la carta: Halsall 2013, p. 232.

## 5. Hispania, 409-418

**Già giusta:** vandali 411 (-6.2, 42.6) e svevi (-8, 42.4) in Gallecia; nel 409-411 nessuna provincia assegnata; nessun testo data la spartizione al 409.

**5a. Dal 418 al 476 tutta la Hispania resta «contesa»** (alta). `js/dati.js` riga 389: il `CAMBI` 418 non nomina `hispania`, e nessun cambio fino al 476. Idazio cc. 67-68 (letto sulla pagina): Silingi distrutti e Alani abbattuti; R29: Betica, Lusitania e Cartaginense tornano romane; la Tarraconense non era mai stata spartita.
Correzione: in 418 aggiungere `hispania:'roma'` (asturie, marca, spania la seguono per `FIGLIE`).
Poi resta da decidere quando tornare «contesa»: gli Svevi prendono Mérida e Siviglia nel 439 e 441 (A MEMORIA, non verificato su Idazio: va controllato prima di scriverlo). Proposta prudente: `439:{... hispania:'conteso'}` solo dopo il controllo; fino ad allora non inventare. Cambia la quota di territorio dal 418: dichiararla. Solidità: alta per il 418.

**5b. Nel 418 la Gallecia è solo «regno degli Svevi»** (media). Stessa riga: `gallaecia:'regno:svevi'`. Fino al 420 ci sono anche i Vandali Asdingi, con gli Alani superstiti (Idazio c. 68; fascicolo § 4: i Vandali lasciano la Gallecia verso il 420). Valore nuovo: 418 `gallaecia:'conteso'`; 429 aggiungere `gallaecia:'regno:svevi'`. In alternativa, tenere il colore e scrivere nella nota «in Gallecia ci sono anche i Vandali».

**5c. La spartizione del 411 non si legge da nessuna parte** (lieve, facoltativa). Aggiungere ai luoghi del 418 (riga 1575), un luogo in Spagna con: «Nel 411 Vandali e Svevi si erano divisi la Gallecia, gli Alani la Lusitania e la Cartaginense, i Vandali Silingi la Betica (Idazio). Nel 416-418 i Goti, per Roma, distruggono Silingi e Alani.» Solidità alta.

## 6. Africa, 698-711

**Già giusta:** Cartagine 698; Tangeri «705-708» (R29: «fino al 708 circa», entrambi buoni); stretto unico tratto per mare; Guadalete incerto; nessuna Kahina in pagina.

**6a. La Numidia è del califfato già al passo del 698** (media). `js/dati.js` passo `{a:'698', b:'1 · Cartagine'}` (riga 1769): `numidia:'califfato'`. Kennedy (letto da R29): ancora nel 704 il potere arabo si ferma al confine fra Tunisia e Algeria di oggi. Valore nuovo: `numidia:'conteso'`; al passo di Tangeri resta `califfato`. Solidità: buona.

**Facoltativa:** passo 3 (lo stretto): «Nel 711, probabilmente in aprile o maggio, Tariq...» (Kennedy, solo estratti). Algeciras e Gibilterra distano 10 km: il segno su Calpe va bene.

## 7. Asparuh

**Già giusta:** il cammino per terra da nord del mar d'Azov oltre Dnepr e Dnestr coincide con `percorso di Asparuh` di R29; Onglos (29.0, 45.35) dentro il poligono schematico; Pliska; nessuna rotta nel 711.

**7a. La partenza è a nord del mar d'Azov, vicino al Don** (media: circa 180 km). `genera.mjs` riga 345, punto 663 (38.4, 47.7). Teofane p. 357 (pagina vista): la Bulgaria antica sta fra il Meotide e il Kouphis, cioè il Kuban.
Valore nuovo: `[663, 39.6, 46.3, 'fuori']`; punti di passaggio del 680 da `[[36.5,47.6],...` a `[[39.4,47.6],[37.0,47.9],[33.8,47.4],[31.5,47.6],[29.6,46.85],[28.9,46.0],[28.7,45.6]]`. Rifare la prova di terra (attraversa il Don vicino alla foce). Solidità: buona per la regione, il punto è schematico. Si vede nella tappa del 663.

## Contraddizioni fra Ricerca 29 e fascicolo

| Tema | Chi è più forte |
|---|---|
| Unni prima del 400 | R29: pagine di Maenchen-Helfen lette contro una voce enciclopedica |
| Linea della Britannia | R29: carta misurata; il fascicolo la dava per ipotesi senza carta |
| Perugia | Concordano; R29 ha il passo di Diehl |
| Ancona e Osimo | Concordano |
| Mesia / Scizia / Macedonia | Nessuno dei due è decisivo (Heather solo a estratti): resta la scelta prudente |
| Tangeri | 705-708 (fascicolo) e circa 708 (R29): compatibili |

## Conto

- Alte: 2 (3a Unni, 5a Hispania).
- Medie: 5 (1a Città di Castello, 4b frase sui Sassoni, 5b Gallecia, 6a Numidia, 7a partenza dei Bulgari).
- Lievi: 4 (1b Gaeta e Terracina, 1c testo del 756, 2a «probabilmente», 4a nord della Britannia).
- Facoltative: Sarsina e Sora, spartizione del 411 nei testi, Valacchia, «aprile o maggio».

## Non verificato

Noble, Heather, Maenchen-Helfen, Halsall, Kulikowski e Kennedy: nello zip non ci sono le pagine, vale il resoconto di R29. Heather è letto da R29 solo a estratti. Non aperte qui: Liber Pontificalis pp. 455 e 460, Hodgkin pp. 220 e 242, Diehl pp. 63-66 e 70-71, Teofane p. 359, Jireček, le carte antiche non citate sopra. I poligoni proposti non sono stati rigenerati né provati contro la costa. La carta non è stata guardata nel browser.

## Aggiunta, 29 dicembre 2026, sera: versione nuova della Ricerca 29 (`src/prove/ricerche/ricerca-29-bis/`)

- **1c cambia:** Faenza, Ferrara, Bagnacavallo e Gavello nel 757 furono promesse; se siano state consegnate è discusso. Sì per Hodgkin VII p. 242 e Duchesne 1908 p. 48; no per Dawczyk 2019 pp. 72-74 e 81, dalle lettere di Paolo I. Testo in pagina: «Faenza e Ferrara furono promesse nel 757: se siano state consegnate è discusso».
- **Perugia al papa nel 756** è probabile, non provata (Dawczyk 2019 p. 81); Duchesne 1908 p. 46 la dà ancora dei Romani.
- **Confine del ducato di Roma:** Duchesne 1908 p. 15 lo descrive tutto (Civitavecchia, Blera, Sutri, Bomarzo, Orte, Amelia, il Tevere, Tivoli, Palestrina, Anagni, Alatri, Veroli, il Liri, Terracina). Mentana discussa: romana per Duchesne, persa con la Sabina per Diehl p. 65.
- Noble e Heather 1991 non sono in prestito su archive.org: solo in biblioteca o con un accesso universitario.
- Idazio letto (thelatinlibrary.com, senza numeri di capitolo; anni convertiti da noi): Rechila entra a Mérida circa 439, prende Siviglia, la Betica e la Cartaginense circa 441; i Vandali lasciano la Gallecia per la Betica circa 420.
