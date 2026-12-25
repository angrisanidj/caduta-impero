# Ricerca 16, punto 7: ponte di Probo e muro davanti al Foro di Cesare (arrivata il 24 dicembre 2026, sera)

Zip dell'assistente delle verifiche, estratto in `src/prove/fonti-utente/ricerca-16-7-ponti/` (fuori dal repository). Letto il riassunto, le licenze, le misure e le posizioni. La ricostruzione di Quilici (`solo-studio/7d`) non si pubblica. Figure 7a, 7b, 7c e 7e GUARDATE il 24 dicembre: la pagina 21 di Lanciani (fig. 10) dà le luci e le pile scritte come nella tabella e chiama il ponte «Bridge of Agrippa»; sulla Forma Urbis le quattro pile sono fra la porta Trigemina e l'altra riva, le «antiche ruine» di Nolli più a valle, vicino alla riva del Trastevere e fino al mezzo del fiume. LIVERANI 2020 LETTO il 25 dicembre 2026 (pp. 20-24, PDF libero su https://hdl.handle.net/2158/1220015): vedi in fondo.

## I ponti: quattro nomi da rimettere a posto

| Resti | Ponte | Quando | Sicurezza |
|---|---|---|---|
| due pile e due spalle a monte di Ponte Sisto | ponte di Probo: portava le Mura Aureliane da una riva all'altra | circa 276-282 | ipotesi di Quilici 2014, che Liverani 2020 giudica «probabilmente la soluzione da preferire»; Dey 2011 e Lanciani: ponte di Agrippa |
| Ponte Sisto | ponte di Antonino Pio, rifatto da Valentiniano nel 366-367, con statue di bronzo e iscrizione lungo il parapetto sud | 366-367 | sicura |
| quattro pile davanti alla porta Trigemina | ponte Sublicio, in pietra probabilmente dal I secolo d.C. | | Liverani; per Platner e Ashby era di legno |
| «antiche ruine» di Nolli, circa 230 m più a valle | ponte di Teodosio | cantiere aperto nel 381, non finito nel 387 | solida: lettere di Simmaco |

**Da correggere nel modello**: il ponte sotto l'Aventino è quello di TEODOSIO e prima del 381 non c'è; quello di Probo sta a monte di Ponte Sisto, con il muro merlato e le torri. Le quattro pile delle Ricerche 14 e 15 dette «di Probo» sono del Sublicio.

### Misure del ponte di Probo (Lanciani 1897, fig. 10, dalla Farnesina al Campo Marzio)
Luci 9,30 - 11,50 - 23,50 m; pile spesse 7,50 e 7,00 m, lunghe 15 e 13 m nel senso della corrente; fra le spalle 58,80 m. Dalla ricostruzione di Quilici (misurate): totale con le rampe circa 102 m, passaggio circa 3,7 m, torri di 7-8 m di lato, camminamento circa 13 m sopra l'acqua. L'alzato è tutto ricostruito.

### Posizioni (errore fino a 15 m, Forma Urbis georiferita dal SITAR)
- Probo: pila 1 41.893118 N 12.469844 E; pila 2 41.893212, 12.470038; spalla sinistra 41.893343, 12.470381.
- Teodosio: pila grande 41.884593, 12.476621; macchia piccola 41.884494, 12.476695; terza macchia 41.884324, 12.476873 (larghe circa 13, 7 e 11 m; circa 37 m fra la prima e la terza; archi e altezza non trovati).
- Sublicio: quattro pile da 41.88626, 12.478108 a 41.88594, 12.47886.

### Nell'800
Teodosio in piedi (crolla in parte nell'XI secolo, Platner e Ashby p. 401). Probo: nessuna notizia; l'ultimo accenno a quel punto sono le catene di Belisario nel 537 (Procopio I 19, citato da Liverani). Non si inventa una data di crollo.

## Per chi costruisce (coordinate di scena, 1 unità = 10 m, calcolate il 24 dicembre 2026)

| Ponte | Oggi nel modello | Dove va | Che cosa cambia |
|---|---|---|---|
| Probo (`ponteprobo` in `GENERICI`, `js/mura.js`) | (-84; 97), sotto l'Aventino, dal 280 | pile (-128,1; -6,9) e (-126,5; -7,9), spalla sinistra (-123,6; -9,4): circa 110 m a monte del ponte Aurelio (-120; 1) | ponte nuovo: muro merlato su tre archi disuguali (9,30, 11,50 e 23,50 m), passaggio 3,7 m, torri sulle pile, speroni rotondi a monte; attaccato alle Mura Aureliane delle due rive; dal 280; nell'800 in piedi, dicendo che non c'è notizia |
| Teodosio (voce nuova) | non c'è | pila grande (-71,9; 87,9), macchia piccola (-71,3; 89,0), terza (-69,8; 90,9): circa 150 m a monte del ponte che oggi chiamiamo di Probo | dal 381 in cantiere (i ponteggi 383-388 di oggi passano a lui), finito dopo il 387; in piedi nell'800; archi e altezza: schema |
| Sublicio (`pontesublicio`) | circa 150 m a valle del ponte Emilio, di legno, fino al 500 | quattro pile da (-59,6; 69,3) a (-53,4; 72,9) | pile di pietra (Liverani) e fonti divergenti sull'impalcato (Platner e Ashby: legno): da decidere e dire in scheda |
| Aurelio (`ponteaurelio`, Ponte Sisto) | già al suo posto, con l'arco di Valentiniano | non si muove | iscrizione lungo il parapetto sud e statue di bronzo dal 367 |

Dipendenze da riprovare: vie corte «ponte di Probo» e «ponte Sublicio» (`VIE` in `src/roma/genera.mjs`, riserva 1391: vie cieche), `ponti.testate` e `strade.capi` del collaudo, strozzature e `PIANTA_REG`, mulini del Gianicolo, banchina dell'Emporio, gente e schiuma delle pile (`base.js` 1247-1249, `vita.js` 1793), schede, itinerario, chiusura del fiume con le catene nel 537, riserve 636, 1390, 1391, 1654, 1690.

## Il muro davanti al Foro di Cesare
Nessuna data per la fine del muro. Indizi: capitelli forse del tempio di Venere nel battistero Lateranense (prima metà del V secolo, di seconda mano); piazza in buono stato nel VI-VII secolo (Luciani); smontaggio «precoce» di tempio e portici prima del IX-X secolo (Sovrintendenza Capitolina). Le fonti divergono.
Ragionamento dell'assistente, non un dato: 300-550 intero e rivestito; 550-800 in piedi ma spogliato; 800-852 ridotto o in rovina, piazza senza lastre, primi orti. Se lo si segue, lo si dice in scheda.

## Ancora aperto (li può aprire solo l'utente)
- G. Bianchi, «L'opus latericium nel Foro di Cesare», 2010, su Academia: i muri di mattoni del IV secolo.
- L. Quilici 2014 (pianta e prospetto grandi del ponte di Probo) e C. M. Amici 1991 (misure del muro): in biblioteca.

## Liverani 2020, pp. 20-24: che cosa dice (letto il 25 dicembre 2026)

- **Ponte di Probo**: l'ipotesi di Quilici (il ponte a monte, su cui correvano le Mura Aureliane, costruito assieme alle mura) è «probabilmente la soluzione da preferire»; il ponte a valle sarebbe quello di Agrippa, restaurato da Antonino Pio e poi da Valentiniano. L'accesso da monte avrebbe avuto così un doppio sbarramento, come le doppie porte della cinta. Catene di Belisario: Procopio I 19, 24-26.
- **A valle le mura non chiudono il fiume**: nessun ponte nel punto in cui esce dal circuito; forse catene fra le due torri terminali (ipotesi). Niente opere pesanti, perché di lì passavano i rifornimenti.
- **Ponte Sublicio**: in origine di legno, «ricostruito in marmo, probabilmente nel I sec. d.C.» (rimanda a Tucci 2011-2012, pp. 202-204, e a Servio Danielino, Aen. 8, 646); piloni visibili fino al XIX secolo, poi distrutti per la navigazione. È il primo ponte che si incontra risalendo il fiume prima di Teodosio.
- **Ponte di Teodosio**: è il *pons novus* di Simmaco (Relationes 25 e 26; Epistulae IV 70, 1; V 76, 1-3), cominciato nel 381 e non finito nel 387; pile nuove, non il restauro di un ponte più antico; «antiche ruine» di Nolli 1748 fra Ripagrande e Marmorata. Nel Medioevo «pons marmoreus Theodosii» (Mirabilia) e «pons Theodosii in Riparmea» (Graphia): in piedi o ricordato come ponte di marmo. Motivo probabile: collegare il porto dell'Aventino ai mulini del Gianicolo.
- **Ponte di Antonino** (Ponte Sisto): nominato ancora nella vita di Adriano I, per la piena del dicembre 791 (*Liber Pontificalis* 97, 94).

**Decisione per chi costruisce**: il Sublicio dal 235 è di PIETRA CHIARA, pile e archi (Liverani, Tucci, Servio Danielino); in scheda si dice che per Platner e Ashby restò di legno e che archi e altezza sono uno schema.
