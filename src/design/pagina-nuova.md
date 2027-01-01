# La pagina con la grafica nuova (in rete dal 28 dicembre 2026)

Come è fatta, che cosa genera che cosa, che cosa rifare quando cambia qualcosa. Le note di lavorazione, coi numeri delle prove, stanno fuori dal repository in `src/prove/ottim/altro/SITO-MONTATO.md`; le parole dell'utente in `src/prove/ottim/altro/mix-2/RICHIESTE-27-dic.md`.

## I file

- `index.html`: apertura, testata, carta, veduta di Roma, testo della tappa, «Per approfondire», pagine interne, piede (quattro bottoni), barra del tempo, foglio.
- `js/racconto.js`: la pagina. Una tappa per volta, indirizzi (`#anno`, `#tappa-N`, `#perche-cadde`, `#monumenti-476`, `#atto-1`…`#atto-6`, `#fonti`, `#metodo`, `#licenze`; i vecchi `#cause`, `#tesi`, `#come` portano alle pagine di oggi), Indietro del browser, condivisione. `js/reti.js` i social, `js/monete.js` le monete di «Perché cadde», `js/atto-breve.js` le pagine degli atti.
- `css/racconto.css`, `css/carta-racconto.css`, `css/infografiche.css`, `css/caratteri.css` (Playfair Display e DM Sans in `css/caratteri/`, niente caratteri presi da altri siti).
- `js/testi.js`: le 17 spiegazioni degli storici e le voci del piede (fonti, metodo, licenze). È QUI che si corregge il testo del piede: `index.html` non lo contiene più. Fu generato da `js/cause.js` (che resta come fonte, coi commenti) e dal piede della pagina di prima: chi corregge una spiegazione la corregge in tutti e due.
- `js/immagini-monumenti.js` e `img/monumenti/` (`<id>-uso.webp`, `<id>-rovina.webp`, `medi/`, `foto/`): le figure dei monumenti fotografate dal modello e 130 fotografie vere da Wikimedia Commons, ognuna con autore, licenza e pagina del file.
- `roma.html` è la Roma in 3D di prima, coi colori nuovi (`css/solo-roma.css`).
- La riga degli abitanti nell'apertura è disegnata in `index.html`: se cambia `CURVE.popolazione` in `js/dati.js` va rifatta (formula in `css/racconto.css`).
- Tolti il 28 dicembre 2026 (non più caricati da nessuna pagina; si ritrovano nella storia di git fino al commit `1d4faad`): `js/atti.js`, `condividi.js`, `protagonisti.js`, `spenta.js`, `veduta.js`; `css/carta.css`, `cause.css`, `atti.css`, `ritratti.css`, `inviti.css`, `veduta.css`.

## Regole

- Se cambia un monumento 3D si rifà la sua figura: `immagini-fresche.py controlla`, `foto-monumenti.mjs`, `immagini.py`, `immagini-fresche.py firma` (in `src/prove/ottim/altro/mix-2/`).
- Dopo `js/dati.js` o i monumenti: `node src/collaudo/leggera.mjs`; dopo la città anche le vedute (`src/roma/vedute.mjs`, `vedute.py`). Le vedute si guardano: se il regolatore della qualità scende durante gli scatti escono sfocate (è successo il 27 dicembre dal 472 in poi).
- Quindici tappe hanno una veduta loro (voce 68): il luogo sta in due tabelle, `ALTROVE` in `src/roma/vedute.mjs` (dove guarda la camera) e `LUOGO` in `js/racconto.js` (il nome sotto l'immagine, al più diciassette lettere). Chi aggiunge un anno in una lo aggiunge nell'altra. Il primo scatto di una serie può uscire a vuoto: si mette un anno in più davanti e lo si butta.
- Le regole di stile della pagina si fermano alla finestra delle infografiche (`:not(:where(.ig-finestra *))`): una regola nuova su `p`, `h2`, `button`, `svg` deve fare lo stesso.
- «Oggi» si scrive solo sotto una fotografia di oggi.
- La barra del tempo ha due vesti: quella del telefono e delle finestre piccole, e quella da computer (`largo`, almeno 1000x560; blocco in fondo a `css/racconto.css`). Chi la tocca riprova 390x800, 812x375, 1000, 1280 e 1920, e la barra di `roma.html`, che deve restare uguale nei colori e nei rombi.
- Le barre di scorrimento della storia stanno in fondo a `css/racconto.css`, quelle della Roma in 3D in fondo a `css/stile.css`.
- La colonna di destra del computer (dal 30 dicembre 2026): Roma in cima, sempre alla stessa altezza e grande uguale; sotto titolo e testo. Il blocco sta in fondo a `css/racconto.css`; quanto testo entra lo decide `misuraTesto` in `js/racconto.js`, misurando lo spazio fra la testata e la barra: se non entra si ferma a fine frase con «Leggi tutto». La legenda aperta scorre nella colonna, non allunga la pagina. Chi la tocca riprova 1280x599, 1280x800, 1366x768, 1920x1080 e 1000x700 in tutte le tappe, scene comprese. Il telefono ha le sue regole e non dipende da questo blocco.

- La striscia sotto il titolo che annuncia l'infografica (31 dicembre 2026): `annuncia` in `js/racconto.js`, `#annuncioInfo` in fondo a `css/racconto.css`. Sta dentro `#tit`, prima di `misuraTesto`; sul computer sostituisce la scheda di `#oltre`, sul telefono si aggiunge. Chi la tocca riprova tutte le tappe a 393x739, 360x640, 812x375, 1000x700, 1280x599, 1280x800, 1366x768 e 1920x1080.
- Striscia e scheda hanno la stessa grandezza in tutte le tappe (1 gennaio 2027, l'utente: «Andrebbe fatta grande allo stesso modo»): `min-height` in rem per un titolo di due righe, figura con larghezza sua (regole in fondo a `css/racconto.css`). Chi aggiunge un'infografica o ne cambia il titolo controlla che stia in due righe a 360x780, 320x568 e 667x375: con tre righe la striscia ricresce. Strumento: `src/prove/ottim/anteprima76/misura.mjs`.
