# Ricerca 18, punto 5 · Persone: vesti e colori fra il III e il IX secolo

Arrivata il 25 dicembre 2026 (zip in `src/prove/fonti-utente/ricerca-18-5-persone/`, fuori dal repository; `colori.csv` e `vesti-e-colori.csv`). Riassunto letto per intero dalla sessione principale; figura 0b guardata. Controllo a campione: Paolo Diacono, *Storia dei Longobardi* IV, 22, edizione Waitz 1878 (https://archive.org/details/paulihistorialan00paul): CONFERMATO (nuca rasata, capelli divisi sulla fronte fino alla bocca, vesti larghe di lino con strisce di più colori). Le tavole di Wilpert (Heidelberg) non le ho riaperte. Con questa la Ricerca 18 è completa.

## In breve

| Secolo | Uomini del popolo | Donne | Chierici e funzionari | Voto |
|---|---|---|---|---|
| III | tunica al ginocchio, cinta, ocra o bruna; per la pioggia mantello corto col cappuccio | dalmatica lunga ocra o bruna, due strisce scure, velo chiaro sottile | un vescovo in penula | 8 |
| IV | tunica corta con strisce e tondi scuri; mantello a campana | le ricche: dalmatica ricamata, velo trasparente, collana | solo testi | 8 |
| V | tunica bianca con strisce scure; muratori in tunica corta | veste lunga a colori, mantello; cuffia bianca per le sposate | Milano: dalmatica e penula | 7 |
| VI | quasi nulla | la vedova Turtura in nero | dalmatica bianca, pianeta, pallio bianco | 6 |
| VII | nulla | mantello bruno rosso su veste chiara | prete in pianeta scura, diacono in dalmatica bianca, funzionari in clamide bianca | 7 |
| VIII | tunica corta, calze, stivali scuri; fazzoletto al collo | veste rosso scuro, scarpe ornate | pianeta ocra o bruna su tunica bianca, anche per i laici di rango | 9 |
| IX | tunica corta con collo e striscia scuri, tondi sulle spalle, calze rosse | veste ocra o bruna, mantello sul capo | papa in pianeta ocra; Teodora con velo bianco | 8 |

- Il colore più comune delle tuniche maschili è il GIALLO SCURO della lana di Canosa non tinta; penula e clamide sono SEMPRE più scure della tunica (Wilpert 1903, p. 97).
- Fino al IV secolo le gambe degli uomini sono nude; nell'VIII e nel IX portano calze e stivali. Facchini scalzi nel III.
- Leggi: calzoni e stivali vietati a Roma nel 397 e nel 399, capelli lunghi e pelli nel 416: pochi li portano, non la folla.
- Pellegrini: nessuna immagine; niente conchiglia, bisaccia, cappello largo. Monaci: bruno e grigio, non tutti neri.

## Confronto con il modello (`VESTI` in `js/vita.js`)

| Voce | Oggi | Fonte | Da fare |
|---|---|---|---|
| tinte degli uomini (`T_UOMO`, `uomo3`, `tunica3`) | bianco, crema, grigio, bruno: manca l'ocra | giallo scuro il più comune (#D0A863, #AE8151) | aggiungere l'ocra e farne la tinta più frequente; il bianco a pochi |
| mantelli | `uomo3` e `donna3` con mantello crema | mantello degli uomini più scuro della tunica; velo delle donne chiaro | mantello bruno a `uomo3`; velo chiaro giusto |
| `donna3` | «IPOTESI intera: nessuna fonte del III secolo letta» | dalmatica ocra o bruna con due strisce scure, velo chiaro sottile (Wilpert 1903, tavv. 62, 79, 84) | non è più un'ipotesi: `fasce:true`, tinte ocra e brune, togliere la riserva |
| `donna4` | tutte scure (Girolamo) | dalmatica ricamata per le ricche, vesti colorate, cuffia bianca | tenerne solo una parte in scuro |
| `tunica7` | «IPOTESI intera (i poveri)» | tunica corta, calze, stivali scuri (Santa Maria Antiqua, Santa Prassede) | gambe coperte; collo e striscia scuri |
| `soldato7` | senza elmo, ipotesi | tunica coi tondi, elmo a cono (Santa Prassede, 817-824) | elmo a cono nel IX secolo |
| `clero7`, `uomo7` | pianeta castagna | giusto: castagna, ocra, bruna | aggiungere l'ocra (Teodoto, Leone IV) |

Serve al giro «terra per bene» e alle figure delle infografiche. Un cambio di tinte non deve cambiare il numero di sorteggi (`src/design/storia.md`, regola dei numeri a caso): si allunga l'elenco delle tinte solo se la scelta avviene per resto.

## Buchi

Bambini nel III, IV, VI e IX secolo; artigiani nel VI, VIII e IX; popolani nel VII; soldati di Roma nel VI: non trovati. L'utente può cercare, se vuole: una foto moderna del transetto di Santa Prassede e fibbie e spille della Cripta Balbi.

## Licenze

Tavole di Wilpert 1903 e 1916 in pubblico dominio; le altre in `LICENZE.csv` dentro la cartella della ricerca.
