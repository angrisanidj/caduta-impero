# Le caserme della città: fonti lette e misure prese (5 dicembre 2026)

Giro 3 bis, passo 2. Cinque caserme nuove in `js/monumenti.js` (in fondo all'elenco `M`), con scheda e certezza in `js/dati.js` e regione in `js/regioni.js`. Qui le misure prese e da dove vengono; le frasi brevi stanno anche in coda a `src/testi/topografia-fonti.md`, «Giro 3 bis».

## Castra Nova degli equites singulares (`castranova`, regione II, al confine)

- Fonte: P. Liverani, I. Haynes, L. Bosman, studio del 2022 sulla caserma sotto il Laterano (PDF a lettura libera su flore.unifi.it), figura 3 (pianta della caserma sotto la basilica), e Platner e Ashby, «Castra Nova Equitum Singularium».
- Dalla figura 3, misurata sull'immagine: scala 100 m = 144,5 pixel; il contorno nel riferimento della basilica (origine al centro della navata, x verso est, y verso nord, in metri): nord-ovest (-45; -103), nord-est (67,5; -104), sud-est (70,6; 103), sud (-21; 109), sud-ovest (-47; 72). Il recinto arriva a sud alla linea delle future mura di Aureliano e a nord al muro sotto il palazzo del Laterano; il limite est non è stato trovato.
- Dentro (testo dello studio): strigae, corpi lunghi con un portico e un piano di sopra (in una, a est, un magazzino sotterraneo); i principia con un cortile e il sacrario; la via principale attraversa tutta la caserma e prosegue a ovest.
- Nel modello: recinto di circa 116 x 202 m girato di 0,1 radianti; la via del Laterano (strada 13) fa da via principale ed entra ed esce per due varchi; principia a nord (57 x 22 m, rivolti alla via), un blocco di cinque strigae a sud (110 x 125 m). Numero e misure dei corpi, altezze (muro 5,5 m, corpi 8 m) e cortile dei principia sono scelte. Date: costruita sotto Settimio Severo (193-197), rasa da Costantino dopo il 312; nel modello sparisce nel 313, quando si apre il cantiere del Laterano.

## Caserma della I coorte dei vigili (`statiovigilum1`, regione VII)

- Fonti: Platner e Ashby, «Cohortium Vigilum Stationes»; Lanciani. Sotto San Marcello e il palazzo Muti-Balestra, sul lato est della via Lata di fronte ai Saepta; un edificio rettangolare con l'asse da nord a sud, a 18 gradi dalla via Lata, in tre parti, ognuna con un cortile, un portico e file di stanze (pianta marmorea, frammento 36: non letto, formaurbis.stanford.edu non rispondeva); statue degli imperatori fino a Graziano.
- Confronto (non una misura di Roma): la caserma dei vigili di Ostia, cortile di 21 x 40 m con portico su pilastri di mattone (ostia-antica.org).
- Nel modello: tre cortili di quella misura in fila, 100 x 56 m in tutto, mattone; in uso fino al 400 (scelta), ruderi dal 418 (San Marcello).

## Castra Peregrina (`castraperegrina`, regione II)

- Fonti: Ammiano XVI 12, 66 (Cnodomario muore nel 357 «nei Castra Peregrina, che sono sul Celio»); Platner e Ashby, «Castra Peregrina»; Lanciani dai disegni di Ligorio e Holstenius: due recinti rettangolari, celle lungo i muri, torri, muri spessi 1,20 m, nel cortile un tempio rotondo con colonne di porfido e di granito; Iuppiter Redux nella caserma (CIL VI 428, citato da Platner).
- Posto: fra l'acquedotto di Nerone, Santo Stefano Rotondo e Santa Maria in Domnica (punti di OpenStreetMap). Il primo punto provato (x 88, z 64) aveva 24 m di dislivello sotto la pianta: nel modello sta a x 86, z 94, a sud degli archi, fra le due chiese e un poco più a sud (detto in scheda).
- Nel modello: due recinti affiancati di 52 x 50 e 48 x 50 m, torri agli angoli del primo, un tempietto rotondo a otto colonne (granito grigio e rosso, per il porfido). Misure e torri sono scelte; fine dell'uso nel 400, scelta.

## Excubitorium della VII coorte (`excubitorium7`, regione XIV)

- Fonti: Platner e Ashby, «Excubitorium Cohortis VII Vigilum»; Lanciani: grande casa privata adattata, cortile con mosaico bianco e nero e fontana al centro, larario di mattoni lavorati; graffiti dal 215 al 245; scoperta nel 1866. Posto: via della VII Coorte, quasi di fronte a San Crisogono (OpenStreetMap).
- Nel modello: 30 x 25 m (scelta), cortile col mosaico, la vasca e il larario; fine dell'uso nel 330 (scelta, lo stesso anno delle ronde).

## Castra Misenatium (`castramisenatium`, regione III)

- Fonti: Platner e Ashby, «Castra Misenatium»; Lanciani: fra le terme di Traiano e il Summum Choragium; nel 1888 scoperta la fila di celle del lato sud lungo la via Labicana; la Notitia la elenca nella regione III.
- Nel modello: un quadrilatero di 70 x 50 m a nord della via Labicana, parallelo alla via (girato di -0,18 radianti), spostato a est quanto basta per non toccare il recinto delle terme di Traiano. Misure, altezze e fine dell'uso nel 400 sono scelte.

## Altro

- Ronde dei vigili (`PUNTI_RONDE` in `js/vita.js`): la seconda ronda (Trastevere) partiva a più di 30 m dall'excubitorium: ora parte dalla sua porta. La prima parte già dentro la stazione della I coorte.
- Le stazioni II, III, IV, V, VI, i Castra Priora e i Castra Ravennatium non sono nel modello: le fonti lette danno solo il posto, e la scheda della I coorte lo dice.
