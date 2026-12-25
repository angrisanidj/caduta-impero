# Ricerca 16-9.5: monasteri di San Pietro, ospizio della Naumachia, Schola dei Sassoni, torri di Leone IV, Castori in Circo, Scale Gemonie

Arrivata il 25 dicembre 2026 (ore 04:05). Materiale in `src/prove/fonti-utente/ricerca-16-9-5-altri/` (fuori dal repository). Con questa la Ricerca 16 è chiusa per i monumenti; restano solo i punti 3, 4 e 5 (Longobardi, Franchi, sbarchi), fermi finché l'utente non dà il via.

## Controllo nostro
- GUARDATE: 1a (monasteri), 4a (torri), 5a (marmo di via Anicia: sei colonne sulla fronte, contate).
- *Liber Pontificalis* II, testo di https://archive.org/details/duchesne02 : «in oratorio sancti Peregrini qui ponitur in hospitale dominico ad Naumachiam fecit canistrum ex argento» CONFERMATO; nota 11 «Saxonum Langobardorumque domos» (incendio dell'847) CONFERMATA. Il passo sulle quindici torri (p. 115) NON trovato nel testo riconosciuto dal computer: resta sulla parola della ricerca, ma è già nei commenti di `torrileone`.
- Posizioni provate sulla chiesa di Santo Stefano degli Abissini (OpenStreetMap 130743575, centro -276,3; -103,3): Santo Stefano Maggiore del modello (-276,5; -104,0), scarto sotto 1 m; San Martino (-269,0; -105,4) contro (-267,2; -104,9) della pianta, scarto 2 m. **I posti sono giusti, le forme sono schemi.**

## Che cosa dice
| Luogo | Misure | Voto |
|---|---|---|
| Santo Stefano Maggiore | chiesa a tre navate 35 x 16,5 m dentro, transetto 22,5 x 7,6, abside circa 7, sei colonne per lato ogni 3,8, celle profonde 5,6 sui due fianchi, fronte del monastero circa 50; abside a ovest-sudovest. Pianta del Cinquecento: può avere rifacimenti | 7 |
| San Martino | 14,3 x 13,8 m, piccola abside a ovest, circa 6 m dal transetto (il Liber Pontificalis dice che «sta attaccato alla basilica») | 7 |
| Santi Giovanni e Paolo | cappella di circa 12 m a nord dell'abside, posto col punto interrogativo già in Lanciani | 4 |
| Ospizio della Naumachia | presso San Pellegrino (41,9050 N 12,4571 E), chiesa 17 x 7,5 m; pianta ignota; confronto coi dormitori dello xenodochium a Valerii (Peresso 2016, p. 171): stanze a un piano, 5 x 9 o 13-14 x 2,2-4,5 m, tufelli e mattoni, tetto a una falda | 5 |
| Schola dei Sassoni | zona fra Borgo Santo Spirito e il fiume; brucia sotto Pasquale I (817-824) e di nuovo nell'847; pianta ignota; case in buona parte di legno: IPOTESI | 5 |
| Torri di Leone IV | due presso porta Portuense, una per riva, circa 10 m di lato in Lanciani; 95-100 m fra le rive; ferro, e catene in un manoscritto; altezza ignota | 6 |
| Castori in Circo | SEI colonne sulla fronte e tre per lato; 13,3 m fra gli assi d'angolo, passo 2,66; cella dentro 21,5 x 8; podio largo 24,4; scala e pronao 11,4; otto gradini; altezza circa 10 m (Vitruvio, IPOTESI) | 7 pianta, 4 alzato |
| Scale Gemonie | niente di nuovo | 3 |

## Confronto col modello
- `monasteripietro2`: Santo Stefano è una casa col cortile di 40 x 40 m con una cappellina: va rifatto come chiesa a tre navate col monastero attorno. San Martino: casa col portico, da fare cappella di 14 m con abside.
- `torrileone`: fusto di 8 m contro circa 10; distanza fra le torri 128 m contro 95-100 fra le rive: si guarda che cosa fa il fiume del modello lì prima di toccare. Catena già presente.
- `castoriflaminio`: otto gradini giusti; passo 2,9 da portare a 2,66 (fronte 13,3 invece di 14,4); colonne di 8,5 m contro circa 10 proposti (ipotesi contro ipotesi: si alza solo se la fronte ci guadagna, detto in scheda); contare che le colonne siano sei e tre per lato.
- `scholae`: dopo l'847 il quartiere è bruciato e in cantiere: si controlla che nell'847-852 si veda.
- `ospizionaumachia`: posto da confrontare con San Pellegrino: x -233,7, z -138,9 (calcolo sulle coordinate); modello (-234,3; -138,5). GIUSTO.

## Dati in più: `dati/riusi_VIII-IX.csv`
69 monumenti riusati fra VIII e IX secolo secondo Peresso (orti, calcare, capanne, stalle, chiese, diaconie), con pagina. Da usare nel giro delle rovine dell'800. Esempi: fornice dell'arco di Tito chiuso e usato come stalla, forse fino a metà IX secolo (scheda 52); calcara nell'atrio del mausoleo di Elena, IX secolo (scheda 184). NON controllati a campione: prima di costruire si rilegge la pagina di ogni voce che si usa.

## Per chi costruisce: gruppo M (`js/monumenti.js`), dopo L e S
1. Santo Stefano Maggiore e San Martino con le forme qui sopra. 2. Castori col passo giusto. 3. Santi Giovanni e Paolo come cappella col posto dichiarato ipotetico. 4. Schola dei Sassoni bruciata nell'847.
Prima di toccare i monasteri: Grep in `js/infografiche.js` di ciò che «San Pietro, storia di un luogo» mostra dietro l'abside; l'infografica non si tocca, si scrive se qualcosa non torna più.

## Da aprire, se l'utente può
Santangeli Valenzani 1996-97 sugli xenodochia (in biblioteca).

## Licenze
Piante dal SITAR: CC BY-SA 4.0 citando ArcheoSITARproject. Alfarano: pubblico dominio. Marmo di via Anicia: foto di Carole Raddato, CC BY-SA 2.0.
