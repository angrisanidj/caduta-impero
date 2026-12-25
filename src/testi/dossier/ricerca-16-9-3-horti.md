# Ricerca 16-9.3: gli horti (Liciniani, Lucullo, Lamiani, Acilii)

Arrivata il 25 dicembre 2026 (ore 03:44). Materiale in `src/prove/fonti-utente/ricerca-16-9-3-horti/` (fuori dal repository). Completa le Ricerche 10, 14 e 18-6.

## Controllo nostro
- GUARDATE: 1a (pianta di Lequeu quotata), 2a (Lamiani), 3a (Lucullo).
- Lanciani 1897 RILETTO nel testo di https://archive.org/details/ruinsexcavations00lanc : «a portico, 200 feet long, with a single line of fluted columns of giallo antico … resting on pedestals of gilded marble. The pavement … inlaid with Oriental alabaster … slabs of a certain kind of slate, inlaid with festoons and groups of birds … in gold leaf … a water-pipe, with tiny jets, two feet distant one from the other». CONFERMATO.
- Pianta 3a RIPORTATA sulla scena sulla chiesa della Trinità dei Monti (OpenStreetMap 54044477): chiesa larga 61,3 m in figura, 62,9 in OpenStreetMap: scarto 3%, la scala regge.
- Broise e Jolivet su Persée: la pagina si apre ma il testo non si carica nel nostro pannello. NON riletti; restano sulla parola della ricerca.

## Che cosa dice
### Liciniani, sala detta «Minerva Medica» (voto 8)
Lequeu, foglio della Bibliothèque nationale de France: diametro interno 24,91 m; nove nicchie larghe 6,11 e profonde 4,60, muro in fondo 0,65; porta 5,90 poi 3,63; due contrafforti dietro 2,92 x 5,09; corpo largo circa 35 fra i fianchi; due sale curve ai lati di circa 20 m di diametro (Lequeu le dà a tratti). Lanciani dà 25,5. Cupola: archi di mattoni sui pilastri, pietra pomice in mezzo; metà già a terra prima del 1828. Altezza: 33 m (Platner e Ashby), nessuna misura nuova. Cupola intera nell'800: possibile, NON provata.
### Lucullo, emiciclo del Pincio (voto 7)
È di Lucullo, non degli Acilii (Broise e Jolivet 1990). Diametro esterno 121 m, interno 109; portico curvo di circa 190-200 m, con nicchie nel muro di fondo e una fila di colonne scanalate di giallo antico, capitelli alti 0,75 con aquile e fulmini; nicchia più grande al centro; terrazza davanti larga oltre 25 m; doppia scala fino a una terrazza a metà pendio (Ligorio: vera nell'insieme, non nei particolari). Ottagono detto Parnaso: circa 27 m, sala tonda interna di 11. Dal V secolo la domus Pinciana di Onorio, sotto villa Medici: sala con abside di circa 14 m; spogliata da Teodorico; cisterna forse di Belisario.
### Lamiani (pianta 7, altezze 5 dopo la tesi di Alagia: vedi in fondo)
Portico SOTTERRANEO, circa 90 x 10 m (scavati 61-65), una fila di colonne al centro ogni 3,5 m, un capo curvo; emiciclo a tre muri di 94, 78 e 64 m; portico ad archi di circa 250 m; fila di pilastri di 100 m. Il nome resta probabile, non certo (Hülsen). Basi delle colonne: stucco (Visconti 1875) o marmo dorato (Lanciani 1897): si segue Visconti.
### Acilii (voto 5)
Restano i muri di sostegno a nord e la cisterna di circa 61 x 55 m sotto la Casina Valadier.

## Confronto col modello
- `RM.HORTI` in `js/base.js` riga 20: Pincio (-36, -194), Luculliani (20, -170). **Errore nostro**: il grande emiciclo sta fra gli Acilii, e il giardino di Lucullo è circa 380 m troppo a est.
- Posti veri, in unità di scena (scarto 2-3 m): centro del diametro dell'emiciclo (-17,9; -164,7); capi (-19,4; -170,0) e (-16,5; -159,5); fondo del portico (-12,0; -165,6), aperto verso ovest-sudovest; ottagono (-4,0; -168,5).
- `minervamedica`: 24 m di diametro nel modello, giusto entro il metro; mancano i due contrafforti dietro, le sale curve ai lati e la porta vera.
- `hortilamiani`: padiglione e statue in superficie. Le statue stavano in due stanze accanto a un portico sotterraneo: quelle all'aperto sono una scelta nostra, già detta in scheda. Da aggiungere l'emiciclo e il portico ad archi, in pianta e bassi, con l'altezza dichiarata come ipotesi.
- Le case: spostare Lucullo e l'emiciclo cambia zone e vie; si conta quante case cadono sotto (2.570 di partenza) e si dice.

## Per chi costruisce: gruppo H (`js/monumenti.js` funzione `horti`, `js/base.js` tabella `RM.HORTI`, schede)
1. Emiciclo con portico e nicchie agli Horti di Lucullo, al posto vero, sul ciglio; tolto dagli Acilii. Ottagono al posto vero.
2. Minerva Medica: contrafforti, porta, sale curve laterali (basse, a tratti nella fonte: dirlo).
3. Lamiani: emiciclo e portico ad archi.
4. Domus Pinciana di Onorio dal 400 circa, spogliata con Teodorico: solo se c'è posto sotto villa Medici, come sala absidata; forma del resto ignota.
5. Schede corrette: di chi è l'emiciclo, che cosa è misura e che cosa schema.
Mecenate, Cesare e Spes Vetus: nulla di nuovo.

## AGGIUNTA: la tesi di Alagia, LETTA (25 dicembre, ore 04:10)
D. Alagia, *Horti Lamiani. Topografia e ricontestualizzazione della decorazione marmorea dalla tarda Repubblica all'età tardoantica*, Freie Universität Berlin, 2014. Il sito dell'università non risponde da qui; copia pubblica della Biblioteca nazionale tedesca, segnata «lizenzfrei»: https://d-nb.info/1156603234/34 (uno zip con testo, 403 pagine, e tavole, 114). Letti i capitoli III.4 e IV (pp. 48-73), guardate le tavole XXXVII e XXXVIII (piante con scala e nord). Le figure si citano, non si ripubblicano.

**Che cosa aggiunge**
- **Altezza, finalmente:** il portico sotterraneo ha 24 colonne di giallo antico alte 3 m, diametro 0,40 (p. 61, da Cima 1986); muri dell'ambiente severiano conservati fino a 2,50 m (pp. 90, 132).
- Il portico sotterraneo sta contro il pendio orientale: la metà nord era tagliata nella roccia, quella sud **costruita fuori terra**, con finestre verso la valletta a est (pp. 61-62): dal lato di via Emanuele Filiberto si vedeva. È di età neroniana per la decorazione (p. 63).
- Lungo portico ad arcate su pilastri: fronte della parte abitata, con stanze dietro in opera reticolata e pitture di giardino (p. 58), età augustea. L'emiciclo è un ninfeo a esedra, a un livello più basso (p. 58).
- Il giardino era a terrazze, con scala di marmo a due rampe, aiuole, un canale d'acqua rivestito di marmo, vasi piantati nel terreno (pp. 63-70). Con Severo Alessandro un ambiente scoperto di 400 mq rivestito di marmo con fontana semicircolare (p. 69).
- **Il giardino imperiale finisce PRIMA del 537.** Verso la fine del III secolo un danno grave distrugge parte degli arredi: all'inizio del IV molte statue sono già ridotte in pezzi dentro le fondazioni di un piccolo impianto termale (p. 49). Nel IV secolo l'area è divisa fra case ricche: una con facciata porticata (via Ariosto), una presso l'emiciclo con pavimenti di marmi colorati (p. 72). Nel V l'ambiente di marmo è spogliato e ci si costruiscono due stanzette con materiale di recupero (p. 71).

**Errori nostri che ne vengono**
- `hortilamianistatue` in piedi fino al 537: da portare a circa il 300 (una parte può restare: i nuovi proprietari ne usarono per arredare, p. 72).
- `hortilamiani` in uso fino al 537: dal 300-330 circa case signorili fra i ruderi del giardino. La data del 537 resta un'ipotesi nostra, ora meno sostenibile: dirlo in scheda.

**Ancora ignoto:** l'altezza del portico ad arcate e dell'emiciclo: nessuna fondazione conserva l'alzato (p. 76). Schema, detto in scheda.

## Da aprire, se l'utente può
Barrano, Colli e Martines 2007: https://fastionline.org/files/original/8a6cc08f2a522d039574e90e9a3ed3075f6e50a0.pdf (facoltativo: la tesi lo riprende).

## Licenze
Lequeu e Ligorio: pubblico dominio. Lanciani dal SITAR: CC BY-SA 4.0 citando ArcheoSITARproject. Foto di Lalupa: pubblico dominio. La pianta moderna degli scavi Lamiani su Commons NON si copia (sembra presa da una pubblicazione).
