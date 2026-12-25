# Ricerca 17, punto 7: tempio di Venere e Roma (arrivata il 25 dicembre 2026; con questa la Ricerca 17 è completa)

Zip dell'assistente delle verifiche, estratto in `src/prove/fonti-utente/ricerca-17-7-venere-roma/` (fuori dal repository). Letti riassunto, misure e licenze; guardate tutte le figure tranne la 2a. Le tavole in `solo-studio/` (Arachne CC BY-NC-ND; Atlante di Roma antica) non si pubblicano mai. Licenze delle altre: 1a-1d schemi dell'assistente, liberi; 2a-2d, 2f, 2g, 3a, 3d pubblico dominio (2b e 2c dicendo «ipotesi»); 2e CNG CC BY-SA 2.5; 3b, 3c Wilfredo Rodríguez, CC0.

## Controllo a campione (25 dicembre): la tesi di Ferrajoli LETTA da noi nei capitoli che servono

L'assistente l'aveva vista a brani. R. Ferrajoli, *Il Tempio di Venere e Roma. Ipotesi di ricostruzione*, tesi, Napoli Federico II, http://www.fedoa.unina.it/11188/1/Ferrajoli_Ruggiero_28.pdf (68 pagine; letti «Storia degli scavi», «La platea e il portico», «L'edificio», «Le celle», le maschere).

- Tornano parola per parola: decastilo diptero, 22 colonne sui lati; passi 6,00 / 5,52 / 5,035; 105,73 x 48,22 m fra gli assi; diametro 1,776 (sei piedi) da pezzi di fusto di marmo PROCONNESIO; fusto 15,096, base 0,888, capitello 1,776, tutto da proporzioni canoniche «con ampi margini di oscillazione»; trabeazione 4,82 (1,48 + 1,50 + 1,84); frontone a 18,5 gradi, MISURATO su un pezzo di cornice obliqua. Muri delle celle alti circa 26 m, spessi 2,30.
- **Cose in più, non dette nel riassunto**: cornice con grandi mensole rettangolari ogni 1,036 m, cassettoni con rosetta di metallo, sima a palmette con teste di leone a ogni colonna; fregio: nessun pezzo sicuro (liscio per Canina e Liljenstolpe). Muro della platea verso la Via Sacra: nicchie rivestite di marmo su due ordini, fino al propileo; verso il Colosseo Massenzio chiude le arcate e fa una fronte LISCIA con le due rampe alle estremità. Scalinata verso il Foro: di marmo, UNDICI scalini (sette visibili), larga, separata dalla strada da una balaustra di marmo.
- **Niente portici sui lati corti**: non ci sono fosse di fondazione né a est né a ovest. (La pianta 4b gira l'angolo con due colonne accanto alla gradinata: è una ricostruzione vecchia.)
- **Colonne dei portici, 9,50 m: è quasi certamente il solo fusto.** Ferrajoli scrive che i capitelli di circa 1,15 m sono «compatibili per dimensione con le colonne (alt. m 9,50, diam. 1,2)», cioè li conta a parte, e quelle in piedi oggi (figura 3b) non hanno capitello. Colonna intera: circa 11,2 m (CALCOLO: base 0,6 + 9,50 + 1,15).
- **Onorio I**: Ferrajoli: l'identificazione del «templum Romae» col tempio di Venere e Roma è «ormai accettata da tutti, nonostante i dubbi avanzati da L. Duchesne»; data «nel 626 o nel 629» (sono calcoli dei moderni).
- *Liber Pontificalis* I, p. 323, GUARDATA la pagina: «Hic cooperuit ecclesiam omnem ex tegulis aereis quas levavit de templo qui appellatur Romae, ex concessu piissimi Heraclii imperatoris». Nessun anno.
- M. Viscontini 2025 LETTA nelle pagine sulla chiesa di Paolo I (https://romatrepress.uniroma3.it/wp-content/uploads/2026/01/7.-Viscontini-EM-n.-2-2025.pdf): tutti e due gli edifici furono chiamati «templum Romae»; quattro ipotesi per il posto della chiesa.
- D. Kinney 2013: il sito rifiuta gli strumenti automatici (403): resta di seconda mano.

## ERRORI NOSTRI che questa ricerca scopre (modello di oggi: `venere` in `js/monumenti.js`)

1. **Una fila sola di colonne sui lati lunghi** (pseudodiptero, da Platner 1929): superato, sono DUE file tutt'intorno e TRE davanti alle celle.
2. **Blocco delle celle troppo grande**: 92 x 33 m; dalla pianta quotata (4a) muri di circa 77 m per 30.
3. **Portici**: 22 colonne di 12,5 m con un tetto a lastra, uguali sui due lati, senza muro di fondo né propilei. Sono una fila col muro di fondo a nord, due file aperte a sud, colonne di circa 11,2 m, un propileo di circa 27 x 15 m al centro di ogni lato.
4. **Tempio posato su un blocco** di 3 m senza gradini: sono sette gradini su tutti i lati (0,30 l'uno, stima).
5. **Colonne** di 19 m: il conto di oggi dà 17,76. Altezza totale: 32 m circa nel modello, 33,6 dalla platea secondo il conto: va bene nell'insieme, sbagliate le parti.
6. **Scala verso il Foro larga 6 m**: era larga quasi quanto la fronte. Nel modello il terreno accentuato lo impediva (giro A, 5 dicembre): da riprovare con undici gradini in cima e un ripiano, dicendo in scheda che il dislivello è del modello.
7. **Tegole**: il 29 novembre, d'accordo con l'utente, il modello le fece togliere alla basilica di Massenzio nel 630 perché Platner era la sola fonte letta (riserva 316). Oggi le fonti lette dicono il contrario.
8. Fronte verso il Colosseo con dieci aperture: dopo Massenzio era LISCIA (le arcate sono di Adriano, coperte dal restauro del 307-312).

## Decisioni per chi costruisce (GRUPPO V)

| Voce | Dato | Sicurezza |
|---|---|---|
| Stilobate | 111,66 x 54,14 m; sette gradini attorno | buona la pianta; alzata stimata |
| Colonne | 10 x 22, due file; terza fila davanti alle celle; proconnesio bianco, corinzie, scanalate, 17,76 m | numero buono, altezza probabile |
| Trabeazione | 4,82 m, fregio liscio, mensole, teste di leone alla sima | probabile |
| Frontone | 18,5 gradi, circa 8,9 m | buona la pendenza |
| Tetto | tegole di bronzo dorato fino al 630 | buona |
| Celle | mattoni di Massenzio, volte a botte, absidi schiena contro schiena; muri spessi circa 2,3 m, alti circa 26 | buona |
| Portico nord | una fila di granito grigio e muro di fondo | buona |
| Portico sud | due file aperte (4b); Ferrajoli mette un muro: divergenza, si dice | incerta |
| Propilei | uno per lato lungo, circa 27 x 15 m, quattro colonne davanti e quattro dietro | buona la pianta |
| Muro verso la Via Sacra | nicchie con marmo su due ordini fino al propileo | probabile |
| Fronte verso il Colosseo | liscia, due rampe agli angoli | buona dopo il 312 |
| Scalinata verso il Foro | marmo, undici scalini, larga | buona |

- **630: le tegole le perde QUESTO tempio**, con «probabilmente» in scheda; la basilica di Massenzio non le perde due volte: si guarda che tetto ha oggi nel modello e si toglie la data del 630. Dipendenze: `MONUMENTI` riga 757 e 763 di `js/dati.js`, schede `venere`, `massenzio`, San Pietro (1009), tappa e didascalia del 630 (601), frasi in `js/infografiche.js` (Cristianesimo; «San Pietro» NON si tocca: si controlla soltanto che cosa dice). In pagina: «sotto papa Onorio I (625-638)», mai 626. Riserva 316 da riaprire e richiudere. L'UTENTE VA AVVISATO: è una scelta che aveva confermato lui.
- **800**: colonne e trabeazione quasi tutte in piedi, tetto senza tegole con le travi marce o cadute sopra i colonnati, volte delle celle chiuse con erba sopra, portici con qualche vuoto. Ipotesi, detta in scheda: nessuno scavo descrive il tempio in quegli anni. Niente Santa Maria Nova prima dell'848 (nel modello è già così). La chiesetta di Paolo I (757-767) NON si costruisce: quattro posti possibili; se ne dà notizia in scheda.
- **847-852**: cadono le colonne del lato ovest e parte delle volte (deduzione, da dire).
- Tutto ciò che dipende dal podio: arco di Tito, Santa Maria Nova, Colosso, via Sacra, strade 16-19 e 38, `ACCOSTATI`, vedute del 274 e dell'847, spine di terreno (`spiana`).

## Ancora aperto (biblioteca, facoltativo)

S. Lorenzatti, «Rivista dell'Istituto Nazionale d'Archeologia e Storia dell'Arte» 13, 1990, pp. 119-138: il tempio nel Medioevo, il titolo che servirebbe di più. LTUR V alla voce del tempio (la nostra memoria dice che il volume V si legge su archive.org: provare prima di costruire). Cassatella e Panella 1990; Del Monti 2010.
