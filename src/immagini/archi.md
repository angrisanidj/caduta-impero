# Le fotografie degli archi (5 dicembre 2026)

Sulle facciate degli archi che esistono ancora il modello mette il **chiaroscuro** di una fotografia libera di Wikimedia Commons (rilievi, giunti, scritte, macchie, lacune).
La tinta resta quella del modello: la foto, raddrizzata sul disegno, è divisa per la sua media locale, ridotta a toni di grigio attorno al mezzo e messa in una trama sola,
`img/archi/atlante.jpg` (2048 x 2048, toni di grigio, 774 kB), che la pagina scarica dopo il primo disegno della città; al gradino «bassa» non si usa, oltre 150 m non si vede.
Il codice: `ATLANTE_ARCHI` e `fotoArco` in `js/monumenti.js`, blocco «Archi da vicino» in `js/costruttore.js` (`?archifoto=0` spegne le fotografie).
Le fotografie sono state guardate una per una; si usano **solo le parti antiche**: dove la foto mostra restauri moderni, cancellate o altro, lì la trama è neutra (la facciata resta come prima).
Gli archi perduti (Arcus Novus, Claudio, Portogallo, Graziano, Valentiniano, Arcadio, Tiberio, Augusto) **non hanno immagini**: né inventate né prese da altri archi.
Il lavoro che ha costruito l'atlante (punti di controllo, maschere) sta nello scratchpad del lavoro; i numeri dei punti di controllo sono riportati in `src/testi/topografia-fonti.md`, «Archi da vicino».

| Arco | Facciata | Fotografia | Autore | Licenza | Indirizzo | Che cosa è neutro |
|---|---|---|---|---|---|---|
| Costantino | sud (verso il Celio, via di San Gregorio) | Arch of Constantine (Rome) - South side, from Via triumphalis.jpg | NikonZ7II (Paris Orlando) | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Arch_of_Constantine_(Rome)_-_South_side,_from_Via_triumphalis.jpg | sotto i 3,8 m (cancellata e zoccoli in ombra) |
| Costantino | nord (verso il Colosseo) | Arco di Costantino lato nord.jpg | Hugo DK | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Arco_di_Costantino_lato_nord.jpg | sotto i 3,6 m |
| Settimio Severo | est (verso il Foro) | Arch of Septimius Severus (Rome).jpg | Wknight94 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Arch_of_Septimius_Severus_(Rome).jpg | sotto i 3,2 m |
| Settimio Severo | ovest (verso il Campidoglio) | Rome Forum Romanum Arch Septimius Severus.JPG | Rita1234 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Rome_Forum_Romanum_Arch_Septimius_Severus.JPG | un pilone sotto i 7,2 m e tutta la base sotto 1,2 m (persone e transenne davanti) |
| Tito | est (SENATVS…) | Arch of Titus (Roma).jpg | ThePhotografer | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Arch_of_Titus_(Roma).jpg | i fianchi oltre il pilone (rifatti da Valadier nel 1821, di travertino); la facciata ovest resta senza foto |
| Giano | ovest-sud-ovest (lettura nostra: nel fornice si vede il portico di San Giorgio al Velabro) | RomaArcoGianoCostantino1.JPG | MM (attribuzione presunta da Commons) | pubblico dominio | https://commons.wikimedia.org/wiki/File:RomaArcoGianoCostantino1.JPG | sopra 11,8 m (attico tolto nel 1827: nella foto non c'è) |
| Gallieno | ovest (lettura nostra: opposta a «182 arc Gallien Est.JPG») | ArchofGallienus.jpg | Tomk2ski | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:ArchofGallienus.jpg | sotto i 4,2 m (cancellata) |
| Argentari | verso la piazza (sud nel modello) | RomaArcoArgentari.jpg | MM (Massimo Baldi) | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:RomaArcoArgentari.jpg | sotto i 4-4,5 m (cancellata) |

Guardate e non usate: per Giano «RomaArcoGianoCostantino2.JPG», «Ripa - arco di Giano e san Giorgio al Velabro 1010863.JPG» e «Arco di Giano.jpg» (incisione)
(troppo di scorcio o non fotografiche); per Dolabella «L06 656 Porta Caelimontana.jpg» (Falk2, CC BY-SA 4.0) e «Celio - Arco di Dolabella 1800.JPG» (Lalupa, pubblico
dominio), tutte e due di scorcio e con l'arco piccolo nell'inquadratura. Druso e porta Maggiore non sono fatti: si disegnano in `js/mura.js` col materiale delle mura e degli
acquedotti, che non ha il ramo della fotografia.

Le opere derivate (l'atlante) restano con la licenza della fotografia da cui vengono (CC BY-SA dove la foto è CC BY-SA). L'attribuzione sta nel piede della pagina, in «Licenze».
22 dicembre 2026: dall'atlante sono state tolte (grigio neutro) le figure dei Daci dell'arco di Costantino, che ora sono statue in tondo. Sopra i riquadri scolpiti le fotografie non si vedono più: stanno i rilievi di `js/rilievi.js`, disegnati da noi.
