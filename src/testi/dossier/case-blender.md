# «Come si abitava a Roma» in Blender: controllo casa per casa (29 dicembre 2026)

Controllo di geometria e testi prima delle rese. Il modello è in `src/prove/ottim/case31/sito/` (i numeri di riga sono di quella copia): `src/plastico/case.js`, `case-b.js`, `domus.js`; testi in `js/infografiche.js` (oggetto ABITARE, righe 8534-8656). Immagini guardate: le tavole `img/infografiche/case/` q1-q10, dm1-3, tm1-3, e la prova `src/prove/strumenti-3d/lavoro/uscite/q5-i.png`.

Fonti: i fascicoli `packer-1971-insulae.md`, `case-insulae-domus.md`, `case-altomedievali.md`, `ricerca-18-2-case.md`, `termini-meneghini-1999.md`, `domus-menandro.md`, `botteghe-mestieri.md` (cercato), `src/testi/vita-roma-fonti.md` (case, strade, carri, abiti), `src/testi/studi-e-scavi.md` punto 2 (Santangeli Valenzani, Companion 2026). Una sola pagina aperta in rete: Vitruvio VI 3 in inglese (penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/6*.html), letta attraverso il riassunto dello strumento di lettura, non parola per parola.

Nota: le tavole `q8*` (domus col tramezzo, `tavolaTramezzo`, `case.js:327`) non risultano usate dalla pagina: il quadro 8 mostra `tm1-tm3`. Non vanno rese.

## Tabella per chi costruisce

| Tavola | Che cosa correggere | Fonte | Gravità |
|---|---|---|---|
| q9, q10nerva (casa col portico) | Il portico (i tre `muroB` con archi e pilastri, `case.js:379`) ha i blocchi di peperino grigio (`PEP`, riga 343). Deve essere di blocchi di TUFO (bruno-giallo), diverso dal peperino del pianterreno. | Santangeli Valenzani, Companion 2026, pp. 739-740 (studi-e-scavi punto 2); Peresso pp. 136-137 (ricerca-18-2) | errore |
| q9, q10nerva (casa senza portico) | La scala esterna (`case.js:409`, colore `#c4b79f`) è resa come «pietra». Era di pezzi di MARMO di reimpiego: bianco-avorio, pezzi disuguali. | Companion p. 740 (studi-e-scavi punto 2) | errore |
| q9, q10nerva (casa senza portico) | La scala sale a un muro cieco: 13 gradini a x=18,45, z 10,8-15,6 (riga 409), ma il piano alto ha su quel lato solo due finestre (riga 408, lato `[1,2,[3,11]]`), nessuna porta, e fra l'ultimo gradino e il muro restano circa 0,5 m. Mettere una porta (b 0, alta 1,9 circa) in cima e un pianerottolo che tocchi il muro. La casa di fronte la porta l'ha (u 10, alta 1,95). | logica del disegno; la scala esterna è attestata (Companion p. 740) | errore |
| q6, q10domus (e testo) | Le proporzioni non seguono Vitruvio: atrio largo 18 m e profondo 9,2 (muri x ±9, z 0,3-9,5: righe 65-70), rapporto 1,96, mentre Vitruvio dà 5:3, 3:2 o radice di 2; peristilio 23,4 per 7,5 m (colonne a z -13,2 e -5,7), rapporto 3,1, mentre Vitruvio lo vuole un terzo più lungo di traverso. Mancano le ali. Cambiare la pianta oppure (consigliato) la frase. | Vitruvio VI 3, 3-7 (letta in riassunto) | solo testo |
| q2, q4, q5, case vicine | Tende sopra le botteghe (`case.js:173-174`, 298, e `isolato`, riga 31): per Roma nessuna fonte le dà. Toglierle. | vita-roma-fonti, «Che cosa NON si disegna» e botteghe-mestieri §6 | migliorabile |
| resa Blender (strade) | Anfore, ceste, mattoni e merci SULLA strada: toglierle o tenerle dentro la soglia. | Marziale VII 61 (vita-roma-fonti; botteghe-mestieri §6: «niente banchi né merce SULLA via») | errore se stanno su basolato o marciapiede |
| resa Blender, carri | Ruote a raggi non sostenute: l'unica immagine di carro da carico letta (plaustrum, Rich) ha due ruote piene di tavole, cassa bassa, due buoi. Ruote piene. Di giorno al più uno, o nessuno: per il 235 il divieto dei carri è un'ipotesi. | vita-roma-fonti (Immagini; «Carri vietati...») | migliorabile |
| q4 | `palazzo` ha il pianterreno di 4,4 m (`case.js:296`), l'insula di q2 di 5,3 m (riga 140). Packer: 5-6 m col mezzanino. Portare `hg` a 5,3 e ricontrollare `N`, che è calcolato. | Packer pp. 26, 128-129 | migliorabile |
| q2, q5 (botteghe) | I banconi (righe 211-212, lunghi 5 e 4 m) attraversano la bottega sul davanti. Forma letta: bancone corto, anche a L, contro lo stipite sinistro (porta a destra). Circa 1,3-2 m. | ostia-antica.org «Shops and bars», Termopolio (botteghe-mestieri §2.1, 3.2) | migliorabile |
| q2, q4, q5 (finestre) | Vani nudi; la resa mette persiane di legno. Packer: telai di legno con lastre di selenite o mica, a volte vetro. Le imposte non hanno fonte. Meglio un telaio con riquadri chiari; se restano le persiane, dirlo. | Packer pp. 25-27; botteghe-mestieri §2.2 | migliorabile |
| q9, q10nerva | Pianterreno `HT=3.05` (`case.js:339`) contro 2,60 m. Portare `HT` a circa 2,8 (vano 2,60 più solaio di 0,22) e ricontrollare scale, archi (2,15) e portico. | Companion p. 739; ricerca-18-2 | migliorabile |
| q9 (casa col portico) | Mancano latrina al piano di sopra e pozzo nero (c'è il pozzo). Un piccolo vano col sedile di legno basta. | Santangeli Valenzani 1999 p. 164; Companion p. 740 («probabilmente») | migliorabile |
| q6, q7, dm (uomini in toga) | `TOG` (`case.js:8`) e il padrone del Menandro (`domus.js:204`) hanno `clamide:true`: il mantello è fermato sulla spalla destra, cioè è una clamide e non una toga. Togliere `clamide:true`. | Codice Teodosiano XIV 10, 1 (382: niente clamide in città per i senatori); vita-roma-fonti | migliorabile |
| q6, q10domus | Due «comignoli» sul tetto (riga 118): nessuna fonte letta. Toglierli. | vita-roma-fonti (nessun camino) | migliorabile |
| q2 (muri) | Muri di 0,5 m (righe 186-190). A Diana 0,90-1,00 m; Vitruvio II 8, 17: sulle vie pubbliche non oltre un piede e mezzo (44 cm). Fonti discordi: lasciare. | Packer p. 133; vita-roma-fonti | nessuna |

## Insula (q2, q3, q5, q10insula)

**Documentato**
- Pianterreno di 5,3 m, travi del mezzanino a 3,05 m, finestrella del mezzanino circa 0,90 per 1,20 m sopra la porta, porte di bottega 2,4 per 2,6 m (Packer: a Diana alte 2,07-2,27, quindi 2,6 è un poco sopra).
- Prima rampa di 16 gradini di travertino, rampe di mattoni più su; mezzanino raggiunto con scala a pioli (Packer p. 29: tre gradini di muratura, poi scala di legno ripidissima).
- Balcone di 0,9 m (Calza 1917: a Diana 90 cm), un solo esempio di Ostia.
- Archetti e piattabande rossi (Calza 1923), solai di travi fitte (Vitruvio II 8, 17), quattro piani e forse un quinto (Aracoeli).
- Crepa e puntello (Giovenale III 193-196); fuoco dal basso e terzo piano che fuma (III 197-202).
- La fuga (30 dicembre 2026, chiesta dall'utente; testo latino riletto su thelatinlibrary.com, juvenal/3.shtml, vv. 198-202): «iam poscit aquam, iam frivola transfert Ucalegon, tabulata tibi iam tertia fumant: tu nescis; nam si gradibus trepidatur ab imis, ultimus ardebit quem tegula sola tuetur a pluvia». Dunque: chi chiede acqua e porta via le sue povere cose, l'allarme che parte dal fondo delle scale, chi sta sotto le tegole che non sa ancora niente. La paura è di notte (v. 198 «nocte metus»): nella tavola è giorno, per vederci. Quante persone, chi sono, da dove escono e i secchi alla fontana sono IPOTESI, detta nella fonte del quadro.

**Ipotesi**
- Scala fino alle tegole: dichiarata. Mezzanino abitato, forno a sinistra e osteria a destra in questa casa: schema.
- Arredi, stuoie, panni, bracieri, mensole, persiane: detto solo nel quadro 1. A Ostia le cucine negli alloggi sono quasi assenti (Packer pp. 72-73). Latrine: a Diana ce n'è una comune, qui manca.
- Forno senza canna fumaria: nessuna fonte.
- Frase da aggiungere al quadro 2, in coda alla fonte: «Arredi, bracieri e persone sono ipotesi.»

**Sbagliato**: nulla di dimostrabile nella struttura. Vedi tabella per tende e banconi.

## Domus (q6, q10domus)

**Documentato**: fronte quasi senza finestre con botteghe ai lati, ingresso, atrio con vasca, tablino, peristilio con giardino (Smith per Pompei; Vitruvio VI 3 e 5); tetto che scende verso l'apertura sopra la vasca.
**Ipotesi**: tutte le misure, l'ingresso largo 4,2 m, il blocco di cucina presso il tablino (riga 93), letti, persone. Di una domus di Roma nessuna pianta letta. L'impluvio (circa 7,6 per 5,1 m) è grande: al Menandro circa 2,6 per 3,6.
**Sbagliato**: «le stanze seguono la pianta ricavata da Vitruvio» promette più di quanto il disegno mantenga. Testo proposto (quadro 1, `infografiche.js:8539`): «Le scene sono schemi: l'ordine delle stanze viene da Vitruvio e dalle case di Pompei; misure, colori, arredi e persone sono ipotesi.» Stessa correzione alla nota del quadro 6 (riga 8596): «La pianta è uno schema: l'ordine delle stanze viene da Vitruvio e dalle case di Pompei.»

## Casa del Menandro (dm1-3, visita)

**Documentato** (domus-menandro): atrio largo 6,8 e alto 6,6 m, profondo 8,8, tablino 5,2, portici 3,1 e 2,1, muretto 1,1, colonne con base gialla e capitelli di tufo, felino, triclinio, giardino di bosso, impluvio a due gradini, pozzo di terracotta.
**Ipotesi**: soffitti, altezze mancanti, persone, vegetazione: la pagina lo dice. Fauci 1,7 m nel modello contro 1,5 del fascicolo: differenza minima.
**Sbagliato**: solo la clamide del padrone.

## Due palazzi e le leggi (q4)

**Documentato**: 70 piedi (20,7 m) con Augusto (Strabone V 3, 7), 60 piedi (17,8 m) con Traiano (Epitome 13, 13).
**Ipotesi** (non dichiarate): il limite misurato alla gronda (il tetto aggiunge circa 1,7 m), due palazzi affiancati, balconi, tende.
Frase da aggiungere: «I due palazzi sono esempi: la legge fissa solo l'altezza massima.»

## Casa grande del V secolo (q7)

**Documentato**: Olimpiodoro in Fozio, codice 80: le grandi case hanno ippodromo, fori, templi, fontane e terme; ciascuna è una città.
**Ipotesi** (non dichiarate): la forma di tutto: recinto, casa, portico, fontana a zampilli, terme con due cupole.
Frase da aggiungere dopo la nota: «La forma della casa, delle terme e delle fontane è un'ipotesi.»
Da notare: il commento del codice («solo fontane e terme, come dicono Olimpiodoro e Fozio») non è esatto. La pagina scrive «persino fontane e terme», vero ma parziale: si può aggiungere che lo stesso passo parla anche di ippodromi, fori e templi.

## Piazza dei Cinquecento (tm1-3)

**Documentato** (Meneghini 1999, fig. 1, ridisegnata): pianta, terme con vasche, latrina a panca, fine delle terme fra la seconda metà del V e l'inizio del VI secolo, parte ricca interrata, settore orientale abitato, stalla «forse» nella latrina, piccola casa abbandonata nel VI secolo.
**Ipotesi** (dichiarate): altezza dei muri (tagliati a 2,4 m; il frigidario si conserva fino a 15 m), persone, cavallo, arbusti, terra.
**Sbagliato**: nulla trovato.

## Case del Foro di Nerva (q9, q10nerva)

**Documentato** (Companion pp. 739-741; Santangeli Valenzani 1999; Peresso): due case quasi di fronte lungo la strada, metà del IX secolo; la maggiore 10,3 per 19 m, pianterreno di peperino di reimpiego, terra battuta con focolare, portico di quattro archi in tufo aggiunto dopo, piano alto di mattoni grossolani, scala di legno, pozzo, pozzo nero, latrina di sopra, forse stalle e magazzini; la casa piccola lunga 17 m, forse larga 9, scala esterna di marmo in un cortiletto; strada di ciottoli con solchi; muro e colonne del foro in piedi.
**Ipotesi**: tetti (Santangeli Valenzani 1999, fig. 2, ricostruzione), finestre, mobili, tappeti, animali, stalla dentro la casa, capanna (per Peresso del X secolo, detto in pagina), posto della scala. La pagina dichiara solo «Tetto ipotetico».
Frase da aggiungere alla fonte del quadro 9: «Finestre, mobili, animali e interni sono ipotesi.»
**Sbagliato**: peperino al posto del tufo nel portico; scala di marmo resa come pietra; scala che finisce contro il muro.

## Tre modi di abitare (q10)

Eredita le correzioni delle tre case. «Disegni non in scala fra loro» è giusto.

## Le aggiunte nuove nella resa Blender

| Aggiunta | Giudizio | Che fare |
|---|---|---|
| Carro a due ruote con raggi | non sostenuto | ruote piene, al più uno; meglio nessuno di giorno |
| Anfore | merce in strada contro Marziale VII 61 | dentro le botteghe o via |
| Ceste | nessuna fonte per la strada | via dalla strada |
| Mattoni a terra | ipotesi senza fonte | toglierli |
| Paglia | sostenuta solo come lettiera nelle stalle (e anche lì schema); in via di Roma nessuna fonte | solo nelle stalle |
| Solchi e terra fra i basoli | solchi attestati per la strada di ciottoli di Nerva (Santangeli Valenzani 1999 pp. 163-164); sul basolato del III secolo ipotesi | tenui, o via |
| Macchie d'umido, intonaco caduto coi mattoni in vista | ipotesi; Calza 1923: a Ostia molte fronti di mattoni erano senza intonaco | tenui |
| Tegole piane con coppi fila per fila | sostenute (tegole trovate ovunque; Giovenale III 201 nomina la tegola) | tenere |
| Persiane di legno | non sostenute (chiusura delle finestre non trovata) | telaio con riquadri, o dirlo |
| Vesti di lana in tinte di terra | ipotesi; per l'abito comune non c'è fonte sui colori, salvo il rosso-bruno di una pittura; SHA Aureliano 48 parla di tuniche bianche a maniche lunghe | ammesse (il quadro 1 dichiara i colori ipotesi); mescolare bianco e naturale |

Se restano carri, oggetti, macchie o persiane, frase da aggiungere al quadro 1: «Carri, oggetti, macchie sui muri e imposte sono ipotesi.»

## Da verificare (non sono errori accertati)

- Altezza massima misurata alla gronda o al colmo del tetto.
- Posto della scala della casa senza portico (viene dalla pianta del progetto, non riletta qui).
- Colore e taglio dei pezzi di marmo della scala.
- Frequenza dei carri di giorno nel III secolo.
- Cucina e latrina nelle domus di Roma.

## Dove ho cercato senza trovare

- Imposte o grate alle finestre delle insulae: `botteghe-mestieri.md` §2.2 (ostia-antica.org, ricerca in rete; *Fores et Fenestrae* non letto). Per i telai con lastre invece c'è Packer pp. 25-27.
- Tende sulle botteghe di Roma, e ceste, anfore o paglia sulle strade: `vita-roma-fonti.md`, `botteghe-mestieri.md`.
- Colori degli abiti comuni del III secolo: `vita-roma-fonti.md` (Abiti e Immagini).
- Camini o comignoli: `vita-roma-fonti.md`.
- Misure dell'Ara Coeli e facciata intera di un'insula di Roma: `vita-roma-fonti.md`, «non trovate in fonti aperte».

## Fonti che mancano

Controllate prima `fonti-mancanti.md` e `fonti-recuperate.md`. Santangeli Valenzani 1999 e Packer 1971 sono già letti e non si richiedono. Nessuna di queste serve per correggere i tre errori della tabella: si possono correggere subito.

| Ordine | Fonte | Pagine o figure | Casa e dubbio | Dove |
|---|---|---|---|---|
| 1 | R. Santangeli Valenzani, *Edilizia residenziale in Italia nell'altomedioevo*, 2011 (riga G3, mai letto) | pp. 80-89, con piante e ricostruzioni delle case del Foro di Nerva; poi 58-60 e 91-97 | Nerva (q9, q10): altezze, finestre, posto e forma delle due scale, porta della casa piccola, stalla dentro o fuori casa | libro: biblioteca o prestito; lo apre l'utente |
| 2 | R. Meneghini e R. Santangeli Valenzani, *Roma nell'altomedioevo*, 2004 | pp. 36-37 (citate in nota dal Companion) e figure relative | Nerva: pianta delle due case e materiali del portico e della scala | libro: biblioteca |
| 3 | F. Guidobaldi, articolo del 2014 sui MEFRM (https://journals.openedition.org/mefrm/2223), LETTO il 31 dicembre 2026 (§§ 11-13): la casa fu ridotta a 2,60 metri circa solo nell'XI secolo, l'altezza di prima non è detta; già citato in `ricerca-18-2-case.md` | il testo sulla casa porticata e la fotografia 5b | Nerva: fin dove arrivano i muri (2,60 m o più), quindi l'altezza `HT` | rete; la pagina chiede una verifica, va aperta dall'utente nel pannello |
| 4 | *Fores et Fenestrae*, Archaeopress 2021 (riga B1) | capitoli sulle finestre e sulle chiusure | insula e palazzi (q2, q4, q5): imposte, telai, vetro o selenite; decide se le persiane della resa restano | libro a pagamento o prestito |

Per i carri, le tende e gli oggetti in strada non chiedo fonti: la soluzione è toglierli o dichiararli.

## Aggiunta del 29 dicembre 2026, sera: le due case del Foro di Nerva rilette

Materiale dell'utente (assistente delle ricerche): `src/prove/strumenti-3d/fonti-utente/case-1/` (scheda, misure, pianta con scala, tre fotografie). Prima di usarlo ho RILETTO sull'originale, nell'anteprima pubblica di Google Libri:
- R. Santangeli Valenzani, «Edilizia residenziale e aristocrazia urbana a Roma nell'altomedioevo», 1997, pp. 64-65;
- lo stesso, «Domestic Spaces in Early Medieval Rome», *Companion to Rome*, 2026, p. 739 e inizio di p. 740.

| Dato | Letto | Nel modello della copia |
|---|---|---|
| Data | meta' del IX secolo; portico «in the last decades» (2026, p. 739) | casa grande SENZA portico, come nella citta' |
| Casa grande | 10,30 m, circa 19 di lunghezza, pianterreno 2,60 m (2026); addossata al muro del foro | 11,7 m fuori tutto (10,3 dentro), 18,9 di lunghezza, piano a 2,85 m |
| Pietra | blocchi di peperino (1997 e 2026); portico di peperino nel 1997, di tufo nel 2026 | peperino; il portico non c'e' |
| Porta | soglia di 1,05 m a destra e un vano chiuso da assi (tutt'e due) | fatta |
| Scala grande | di legno, restano le buche dei pali (2026); nel 1997 l'autore la vedeva in un corpo di blocchi largo 1,20 m | sei pali sulle buche della pianta; rampa e ballatoio sono ipotesi |
| Focolare | lastre quadrate di terracotta, 1 x 1,75 m, nell'angolo; nessuna traccia di bruciato, forse un cassone pieno di terra (1997, p. 64) | base e cassone nell'angolo davanti a sinistra |
| Palo interno | 30 cm di diametro, a 3,20 m dal muro est e 1,30 dalla facciata (1997, p. 64) | messo; gli altri tre della fila sono ipotesi |
| Rientranza a ovest | 1,5 x 8 m, pozzo nero, sopra uno sporto con la latrina (1997, p. 65) | fatta; il pozzo nero non si vede dalla nostra parte e non e' disegnato |
| Casa piccola | finestra larga 0,60 a circa 2,50 m; quattro gradini di marmo, due verso il muro e due lungo il muro; soglia di 2,50 m a circa 4 m dalla strada; muri del cortile di frammenti a secco (1997, p. 65) | fatti; il resto della rampa e la porta sono ricostruiti |
| Capanna | addossata fuori al muro ovest del cortile, base di schegge, alzato probabilmente di pise' (1997, p. 65) | spostata li': prima stava dalla parte sbagliata |
| Suolo | rialzato di circa 50 cm nella prima meta' del IX secolo (1997, p. 64) | muro e colonne del foro interrati di mezzo metro |

Non riletti da me, presi dalla scheda dell'utente: scandole di legno (2004, p. 45, estratto; Dey 2021), architrave di marmo scolpito (2004 e 2011, estratti), altezze di gronda e colmo (ricostruzione di Meneghini, 1997, fig. 5). Restano ipotesi e la pagina lo dice.

## Finestre e fumo (aggiunta del 29 dicembre 2026, sera)

Dalla ricerca 2 dell'utente (`src/prove/strumenti-3d/fonti-utente/case-2/`, SCHEDA.md, FONTI.md, MISURE.csv; figure 1, 3 e 4 guardate da noi). Questa sezione CORREGGE le righe di sopra su persiane, telai e lastre di pietra trasparente (q2, q4, q5): la selenite non si usa più.

| Che cosa | Fonte | Nel modello |
|---|---|---|
| Nessuna traccia di chiusure alle finestre delle insulae di Roma | Priester 2002, p. 139 (a estratti) | detto nella fonte del quadro 2 |
| Imposte a due ante, a pannelli o di assi con traverse | Michielin 2019, p. 221; imposte carbonizzate di Ercolano (fotografia) | due ante, arretrate nel vano |
| Verso d'apertura | nessuna fonte letta lo dice; da noi Packer 1971 non lo riporta | IPOTESI: in dentro, come le porte di casa (Michielin, p. 73, nota 10) |
| Vetro verde-azzurro in lastre di circa 30 cm, telaio di legno | Michielin, pp. 98-101; impronte a Ostia, insula delle Ierodule, piano terra | solo al primo piano, in una parte delle finestre (IPOTESI) |
| Tende contro il freddo o per fare ombra | Digesto 33.7.12.16 (il testo non dice «alla finestra») | poche, ai piani alti (IPOTESI) |
| Chiusure diverse sulla stessa facciata | deduzione da Digesto 6.1.59 e 19.2.25.2 | miste, con ante rotte e vani vuoti in cima (Marziale VIII 14) |
| Selenite | Packer, p. 27 («probabilmente»); Lugli e altri 2019, p. 591: il pezzo di Ostia esaminato è calcite | tolta; divergenza |
| Comignoli | nessuna prova sulle case (Adam, Hermansen, a estratti) | nessuno |
| Misura | Casa di Diana, 1,18 x 0,90 m (Calza 1917, p. 322) | 1,22-1,35 x 0,90-0,95 m; ai piani alti non più piccole (Michielin, pp. 219-220) |
| Fumo | dalle finestre (Hermansen, pp. 22 e 43, interpretazione) e dalla porta della bottega (Digesto 8.5.8.5) | nell'incendio il fumo esce dal taglio della facciata |

Buchi: verso d'apertura delle imposte; chiusure ai piani alti; S. Riva 1999 sulle cucine di Ostia, non trovato aperto.

## Strade e botteghe nel III secolo (aggiunta del 29 dicembre 2026, sera)

Dalla ricerca 3 dell'utente (`src/prove/strumenti-3d/fonti-utente/case-3/`, SCHEDA.md, FONTI.md, MISURE.csv; figure 1, 2 e 3 guardate da noi) e dai due PDF dell'utente (`fonti-utente/pdf-29dic/`), letti da noi nelle pagine dette.

| Che cosa | Fonte | Nel modello |
|---|---|---|
| Divieto dei carri pesanti dall'alba all'ora decima (circa le 15 all'equinozio), con eccezioni; i carri entrati di notte possono restare di giorno se vuoti o per i rifiuti | Tavola di Eraclea, righe 56-67, in R. Montalbano, «Il sistema stradale di Roma antica», tesi, Ca' Foscari e Tubinga 2017-2018, pp. 47-48 (letto da noi) | un carro solo, vuoto e fermo |
| Fino a quando | Montalbano, p. 48: le disposizioni «furono vigenti sino alla fine del IV sec. d.C.» (rimanda a Eck 2008, pp. 65-66, e Campedelli 2014, p. 36). Daremberg-Saglio, V, p. 669 (letto dalla ricerca): non si sa quando i carri tornassero liberi | DIVERGENZA, detta nella fonte del quadro 2 |
| Adriano vieta i carichi enormi | Storia Augusta, Adriano 22, 6; Montalbano, p. 60 | nessun carico |
| Ruote piene per il carico, a raggi per le vetture | Santa Costanza, volta; Raepsaet 2002, p. 219 (a estratti) | ruota piena di tre tavole con traverse |
| Quanto e' originale a Santa Costanza | V. Borvkova', «The Mausoleum of Santa Costanza», tesi, Brno 2020, p. 31 (letto da noi): originale il 50% del quarto campo e piu' del 70% del nono, le due scene di vendemmia. Non dice quale carro sia rifatto | nota di cautela |
| Balconi | Ostia, sporto 0,90 m (Calza 1917, p. 322); a Roma li ricorda Erodiano VII 12, 5 nel 238; tolti dal prefetto Pretestato nel 367-368 (Ammiano XXVII 9, 10) | sporto 0,90 m, nei quadri del III e IV secolo |
| Telo calato da un balcone | Ulpiano, Digesto 43.8.2.6 | uno, forma e colore ipotesi |
| Tende su pali davanti alle botteghe | nessuna prova per Roma e Ostia | non messe |
| Merci fuori dalla porta | Digesto 43.10.1.3-4: strada libera | poche ceste contro la soglia |

Buchi: diametro di una ruota piena di Roma; immagini di tende davanti a botteghe di Roma o Ostia; Eck 2008 non letto.
