# Fascicolo del Palatino (ricerca delle fonti per il giro «Palatino quater»)

Scritto il 7 dicembre 2026 da un subagente di sola ricerca (consegna `src/prove/consegne/consegna-ricerca-palatino.md`). Chi costruisce lavora su questo file e non cerca altro.

**Che cosa copre.** Il colle Palatino fra il 235 e l'852, edificio per edificio: fonti scritte lette, immagini guardate (e, per le piante con scala, riportate sulla scena del modello), misure per chi costruisce, la rovina, i buchi. In coda: indirizzi da aprire nel pannello del browser, che cosa può dare solo l'utente, le tredici immagini dell'utente, le dieci cose più utili.

**Come si legge.**
- Coordinate: quelle del modello (1 unità = 10 m; origine 41.8925 N, 12.4853 E; x verso est, z verso sud). «(x; z)» è sempre in unità del modello. `ry` in radianti come in `js/monumenti.js`; nelle tabelle dico anche l'angolo in gradi dell'asse lungo, misurato da est verso nord.
- Certezza di ogni riga: **L** = letto in una fonte (frase citata); **P** = misurato su una pianta con scala riportata sulla scena (si dice quale e con che incertezza); **F** = stimato da una fotografia; **S** = schema nostro (nessuna fonte).
- «OSM» = contorni di OpenStreetMap (interfaccia 0.6, scaricati il 7 dicembre 2026, riquadro 12.4835-12.4905 E, 41.8860-41.8918 N; file grezzo nello scratchpad `ricpal\dati\osm\pal.json`, elenco dei contorni in `ricpal\dati\osm\elenco.txt`).
- Le immagini citate stanno nello scratchpad della ricerca, `C:\Users\angri\AppData\Local\Temp\claude\s\505489822650\scratchpad\ricpal\img\` (le piante riportate e i ritagli) e `...\scratchpad\libri\` (Krause 1987, Hülsen 1928). Nessuna immagine è entrata nel repository.
- Gli script con cui le piante sono state riportate sulla scena stanno in `...\scratchpad\ricpal\script\` (`georef.py`: similitudine ai minimi quadrati sui punti di controllo; `p2m.py`: pixel → scena). I punti di controllo stanno in `...\ricpal\dati\p29.json`, `p35.json`, `pk3.json`; le trasformazioni in `...\ricpal\img\*.tr.json`.

## Le piante con scala riportate sulla scena

Queste tre trasformazioni servono a tutte le sezioni che seguono.

| Pianta | Stato che mostra | Punti di controllo (pixel → scena) | Resto / incertezza |
|---|---|---|---|
| **Lanciani, Forma Urbis Romae, tavola 29** (1893-1901, 1:1000, nord in alto; Commons, pubblico dominio; file `scratchpad\gpal3\dl\lan29\t29.jpg`, 11366 x 7648 px) | resti visibili nel 1893-1901, in nero; scavi passati in rosso; nomi antichi | centro del tempio di Vesta (4295, 1755) → (7,49; 8,83); arco di Tito, centro fra i piloni (6633, 3100) → (27,13; 20,39); Magna Mater, centro del podio (3080, 4700) → (-3,09; 34,33) | scala 11,682 px/m, rotazione 0,08°, resto medio 2,0 m, massimo 2,3 m (`img\g29b.png.tr.json`). Controllo: la vasca ottagona dell'atrio delle Vestali cade a (10,73; 12,54) e il peristilio ottagono della Flavia coincide col contorno OSM |
| **Lanciani, tavola 35** (stessa opera; file `...\lan35\t35.jpg`) | come sopra | scala e rotazione della tavola 29 (stessa opera, stessa scala), traslazione sul centro del recinto ellittico dello stadio palatino (OSM way 131704007, centro (14,71; 57,29)) al pixel (5300, 800) | 3-5 m sul colonnato dello stadio, 2-3 m sull'esedra (`img\g35c.png.tr.json`). Il riporto a un solo punto sull'esedra, usato nel giro «Palatino con le piante», scartava circa 13 m |
| **Krause 1987, fig. 3** (C. Krause, «La Domus Tiberiana e il suo contesto urbano», in *L'Urbs. Espace urbain et histoire*, Collection de l'École française de Rome 98, Roma 1987, pp. 781-798; Persée, `https://www.persee.fr/doc/efr_0000-0000_1987_act_98_1_3077`; file `scratchpad\libri\k789.png`) | pianta dei resti della Tiberiana coi settori 1-17 numerati, stato degli scavi 1980-1985 | vasca ottagona dell'atrio delle Vestali (890, 1212) → (10,73; 12,54); tempio di Vesta (1080, 1228) → (7,49; 8,83); scala fissata dal modulo di 400 piedi: 4,2 px/m (la barra grafica dà 4,05) | rotazione 135,94° (nord della figura quasi in basso: in alto è sud-ovest, a destra ovest); resto 1,1 m sui due punti; controllo sul settore 15 (sala del «tempio del Divo Augusto» e Santa Maria Antiqua), che cade sul contorno OSM; incertezza stimata 2-4 m vicino al Foro, 4-6 m all'angolo sud |

Le tre piante sovrapposte (`img\k3-su-29.png`) concordano entro 3-4 m sul lato della Tiberiana verso il Foro.

Trovate dopo, e riportate allo stesso modo: la **pianta di Cassius Ahenobarbus dell'area di Apollo** (sezione 2: barra di scala, nord, un punto più un controllo, 5 m) e la **tavola 23 di Deglane 1888, «État actuel des fouilles 1885»** (sezione 23: scala dallo stadio, rotazione dal contorno OSM dello stadio, controlli su Apollo e Paedagogium, circa 7 m), che copre Flavia, villa Mills sopra l'Augustana, stadio, terme, Paedagogium; e la **fig. 1 di Serlorenzi e altri 2016**, la pianta per livelli della Tiberiana (sezione 1: barra, nord, uno spigolo più un controllo, circa 7 m). Quindi le piante con scala riportate sulla scena sono sei.

---

## 1. Domus Tiberiana

### Fonti scritte lette
- **Platner e Ashby 1929**, «Domus Tiberiana», pp. 191-194 (LacusCurtius, `https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/_Texts/PLATOP*/Domus_Tiberiana.html`, letta per intera, copia in `scratchpad\gpal\fonti\Domus_Tiberiana.txt`). Frasi che servono:
  - «the whole rectangle (about 100 by 150 metres) seems to have had a large courtyard with pillars in the centre and to have been divided into three approximately similar parts, to judge from Rosa's plan» (è la fonte del modello di oggi);
  - «A great deal of it (more than is generally supposed) rests upon arched substructions»;
  - «the double-tiered balcony above the clivus Victoriae — the so-called Bridge of Caligula … the rooms behind it are supposed to be guard rooms»;
  - «A single-tiered balcony of the same form continues all round the exterior of the substructions as far as the east angle»;
  - Adriano: «even more lofty vaults and arches, which united the palace above to the new Atrium Vestae below … Hadrian also built the majestic ramp by which one still ascends to the Palatine»;
  - «On the south-west side of the palace … vaulted chambers … and in the open fish pond above them»;
  - «The cryptoporticus on the south-east side of the domus Tiberiana is sometimes attributed to Nero … the break in the wall, where the branch to the Domus Augustiana goes off»;
  - nella Notitia, regione X: «Domum Augustianam et Tiberianam».
  - NON dice: misure della rampa, numero degli ordini delle sostruzioni, altezza del palazzo sopra il piano, che cosa c'era nelle «tre parti».
- **Krause 1987** (Persée, PDF libero scaricato, `scratchpad\libri\krause1987.pdf`; testo in `krause.txt`; pagine guardate come immagini `k781`…`k798`). È la fonte che manca al modello: gli scavi 1980-1985 sotto gli Orti Farnesiani. Frasi:
  - p. 782: il basamento è un podio «alto ca. 6 metri (a sud-est) e 18 metri (a nord-ovest)»; all'angolo nord-ovest una fondazione di due filari di travertino e calcestruzzo larga 10 m e profonda 6,50; «Il basamento misura 117,60 × 132,30 metri oppure 400 × 450 piedi»; la pianta è costruita su una trama di 100 e 150 piedi; al centro un criptoportico di 100 x 150 piedi; i vani sono su una rete di 21 x 21 piedi.
  - p. 783: all'angolo nord-ovest un giardino pensile (impermeabilizzazione sotto più di 2 m di terra); un edificio centrale di 300 x 300 piedi; i suoi muri sono spessi più di 3 m contro i 2,38 dei muri di perimetro; l'impianto è neroniano, datato coi bolli, dopo il 64.
  - p. 785: sotto i Flavi una rampa coperta a quattro piani; la facciata nord sostituita da sostruzioni che seguono il clivo; la facciata di rappresentanza a nord-ovest; all'angolo nord-est un impianto sul modulo di 7 e 14 piedi rivolto all'ingresso della Domus Flavia; la Domus «fu quindi orientata verso sud-est».
  - p. 786: Adriano; il tratto occidentale che cavalca il clivo con un «peristilio a giardino quadrato»; il settore 13 forse non finito.
  - NON dice: l'alzato del palazzo sopra il podio; quando fu abbandonato.
- **Augenti 1999** (MEFRM 111, già letto dal progetto: `src/testi/topografia-fonti.md`, «Palatino»): cesura «intorno alla metà dell'VIII secolo» per il colle; nel modello la Tiberiana è «chiuso» dal 750.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale per il 235-852 |
|---|---|---|---|
| Lanciani, tavola 29, ritaglio della Tiberiana (`img\c29-tib.jpg`, con griglia a 100 px) | il clivo della Vittoria lungo il lato nord-ovest con le arcate delle sostruzioni (in rosso le parti scavate), l'edificio scavato da Bianchini nel 1728 sulla cima («fundamenta parietum, fragm. pretios. columnae cum coronis et tympano elegantiss. sculptis (Bianchini) scavi 1728»), il «Criptoporticus» lungo il lato sud-est, «Porticus Palatii?», «Vicus Victoriae Germanici», la Magna Mater e la «Casa Romuli», la scritta di Svetonio «Caligula partem Palati ad Forum usque promovit» | resti del 1893-1901 | lato nord-ovest e criptoportico sono antichi (valgono); la pianta interna della cima è quasi vuota (Orti Farnesiani) |
| Krause 1987, fig. 3 (`libri\k789.png`), riportata (`img\gk3b.png`, `img\k3-fine.png`, `img\k3-podio.jpg`) | pianta dei resti per settori 1-17: il basamento quadrangolare, il criptoportico centrale, le sostruzioni verso il clivo e il Foro, la rampa | 1985 | tutto ciò che è murario è antico; vale |
| Krause, fig. 1 (fotografia aerea), 2 (pianta con gli Orti Farnesiani), 4 (sostruzioni neroniane dei settori 7-9), 5 (scavo del settore 9, quote 49,97, 49,08, 51,03), 6 (sezione nord-sud a moduli di 21 piedi), 7 (giardino pensile e stanze 44.1-50.1 lungo il criptoportico), 8-9 (sezioni del criptoportico: giardino a 50,00, base a 40,00), 10-13 (schema 150-100-150 x 150-150-150 piedi), 14 (geometria verificabile), 15 (ipotesi completa a quattro corti), 16 (la Tiberiana nel contesto della Domus Aurea) | `libri\k781`…`k798` | 1985 e ipotesi | quote e moduli valgono; le fig. 14-15 sono ipotesi dello studioso (dirlo in scheda se usate) |
| Immagini dell'utente 6, 7, 8, 12, 13 (vedi coda (c)) | livelli della Tiberiana (33,30 / 40,90 / 49,50), schema dei piani, settori 7-17 coi livelli, contesto in tedesco con la «Kryptoportik», prospetto | studi moderni | servono a mettere a posto, non si citano in pagina |
| **Serlorenzi, Coletti, Traini, Camporeale 2016, fig. 1, «Planimetria generale della Domus Tiberiana»** (M. Serlorenzi, F. Coletti, L. Traini, S. Camporeale, «Il Progetto Domus Tiberiana (Roma). Gli approvvigionamenti di laterizi per i cantieri adrianei lungo la Nova Via», *Arqueología de la Arquitectura* 13, 2016, e045; `https://arqarqt.revistas.csic.es/index.php/arqarqt/article/view/200`, licenza **CC BY 4.0**; figura a 2126 x 1687 px, `ricpal\dl\varie\aa\F2042.img`, ridotta `img\aa-F2042.jpg`, ritagli `img\aa-mm.jpg`, `aa-sud.jpg`, `aa-ovest.jpg`, `aa-nord.jpg`, `aa-scala.jpg`) | **è la stessa pianta dell'immagine 6 dell'utente, ora con una fonte citabile**: i resti per livelli: Nova Via piano terra e piano superiore, primo livello della Domus a 33,30 m, secondo a 40,90 m, terrazza degli Orti Farnesiani a 49,50 m; clivo della Vittoria, Velabro, santuario della Magna Mater, clivo Palatino; barra 0-100 m; nord in alto (dalla cartina d'insieme) | rilievo del progetto della Soprintendenza, 2013-2016 | **riportata sulla scena** (sotto). Vale per tutto ciò che è murario; i livelli dicono a che quota sta ogni parte |
| stessa fonte, fig. 2, «Fronte della Domus Tiberiana lungo la Nova Via» (`aa\F2044.img`, ridotta `img\aa-F2044.jpg`), barra 0-100 m | il prospetto di oggi (nuvola di punti) del lato verso il Foro, dal clivo Palatino al Velabro, con le tre «Rampa» che salgono al colle e, a destra, l'«Ampliamento adrianeo della Domus Tiberiana» sopra l'«Isolato adrianeo sulla Nova Via»: in basso una fila di arcate, sopra due ordini di grandi archi alti e stretti, in cima la terrazza; sotto, la pianta degli edifici lungo la via a colori per fasi | oggi | è il fronte che il modello deve dare verso il Foro: proporzioni misurabili con la barra |
| stessa fonte, fig. 3, «Prospetti dell'edificio adrianeo» (`aa\F2046.img`, ridotta `img\aa-F2046.jpg`), barra 0-10 m | facciata sulla Nova Via di un edificio a due piani: al piano terra porte arcuate con le piattabande, al primo piano grandi aperture sotto archi di scarico, pilastri fra le campate; sotto, la sezione con le volte a botte dei vani | oggi | campate di circa 5,8 m, archi del piano terra larghi circa 4,5 m (misurati a occhio sulla barra): per chi disegna il fronte basso |
| Parco archeologico del Colosseo, pagina «Domus Tiberiana» (`https://parcocolosseo.it/area/domus-tiberiana/`, letta), fotografia «1_ph-ufficio-fotografico-PArCo» (`img\pc1.jpg`; diritti del Parco, non per la pagina) | il fianco della Tiberiana verso il Velabro e il Foro: in basso muri e volte rotti, sopra una fila di cinque-sei archi di mattone alti e stretti su pilastri, con una cornice, e in cima la terrazza degli Orti Farnesiani con la balaustra | oggi | gli archi alti sono antichi (in piedi oggi, quindi in piedi nell'852): proporzione circa 1 : 3, mattone a vista; testo della pagina: il palazzo «estensione di ca. 4 ettari», «L'utilizzo del palazzo imperiale continuò fino al VII secolo, quando fu scelto come sede pontificia da Giovanni VII» |
| stessa pagina, fotografia «3_©Ph-Stefano-Castellani» (`img\pc3.jpg`; diritti del fotografo) | una via lastricata di basoli fra muri alti di mattone, con una scala di mattone che sale a destra e archi rotti in fondo: il percorso nuovo «nelle viscere del palazzo» (probabilmente il clivo della Vittoria sotto le sostruzioni) | oggi | aspetto vero della via coperta: basoli irregolari, muri di mattone alti 8-10 m ai due lati |
| Rosa 1869, pianta della casa di Livia (sezione 4) | nel lembo sinistro la «Domus Tiberiana» con una **peschiera ovale** («Piscina») accanto al «Cryptoporticus Tiberianus» | 1869 | conferma la «fish pond?» della fig. 54 di Lanciani: una vasca ovale nel cortile della Tiberiana verso il criptoportico (posto da riportare sulla fig. 54 o su Krause) |

**Serlorenzi e altri 2016, testo** (HTML della rivista, letto): il complesso «si estende su un'area di ca. 4 ha, 195 metri in senso Nord-Sud per 212 metri in senso Est-Ovest» (con le sostruzioni e gli edifici sulla Nova Via); le sostruzioni dell'angolo nord-ovest «sovrastano l'area del Foro Romano per più di 30 metri di altezza»; l'ampliamento di Adriano «raggiunse il fronte della Nova Via, scavalcando il Clivus Victoriae con archi alti fino a 17 metri: in questo progetto, i due edifici sulla Nova Via funzionavano da basamento e contrafforte alla nuova facciata, alta complessivamente 28 metri» (citano Monaco 2011); lungo la Nova Via tre rampe di scale salivano agli assi paralleli più in alto; un edificio di sette vani a due piani fu rialzato di un piano in età severiana, con contrafforti a scarpa che reggevano «ballatoi aperti sul secondo piano», e una scala vi si raggiungeva passando sotto «un arco che scavalca la Nova Via»; davanti al muro di fondo della casa delle Vestali «cinque archi di contrasto» attraversano la via; le frequentazioni arrivano al VII secolo, quando la Domus fu scelta come sede di Giovanni VII (citano Carboni 2016, «Un complesso altomedievale nel cuore della Domus Tiberiana», nel volume su Santa Maria Antiqua: non letto).

**Riporto della fig. 1 di Serlorenzi e altri.** Scala dalla barra: 0 a x 30, 100 m a x 704 → **6,74 px/m**; nord in alto (la figura è disposta come la cartina d'insieme; controllo sotto). Traslazione: lo spigolo sud del recinto del secondo livello (825, 1528) sullo spigolo A di Krause (3,72; 35,29). Controllo: lo spigolo ovest della figura (210, 995) cade a (-5,40; 27,38) contro B di Krause (-4,83; 27,01): **6,8 m**; il lato sud-ovest è girato di circa 3° rispetto a quello di Krause. Incertezza: circa 7 m. Con questo riporto i corpi del primo livello (in azzurro) stanno tutti verso il clivo della Vittoria, a nord-ovest, e gli edifici sulla Nova Via (in verde e rosso) corrono dalla figura (980, 150) alla (2100, 650), cioè sulla scena da circa (6,0; 14,8) a (22,6; 22,3): appena a sud del tratto OSM «Via Nova» ((5,88; 13,39) - (25,20; 21,82)), come devono (secondo controllo, a 10-15 m: torna).

**Riporto della fig. 3 di Krause.** Spigoli del basamento sulla figura: pixel x 429-929, y 320-882 (500 x 562 px). Con la scala del modulo (4,2 px/m) sono 119 x 134 m, coerenti coi 117,60 x 132,30 m del testo (con la barra grafica, 4,05 px/m, sarebbero 123 x 139). Sulla scena (scala 4,2):

| Spigolo (pixel) | Scena (x; z) | Nome geografico |
|---|---|---|
| A (429, 320) | (3,72; 35,29) | angolo sud, verso la casa di Livia |
| B (929, 320) | (-4,83; 27,01) | angolo ovest, verso il Velabro |
| C (929, 882) | (4,47; 17,40) | angolo nord, verso Santa Maria Antiqua (Krause lo chiama «nord-ovest», settore 9) |
| D (429, 882) | (13,03; 25,67) | angolo est, verso l'area Palatina |

Centro del basamento (4,10; 26,34). Lato lungo (B-C e A-D, 450 piedi) verso nord-est, verso il Foro.

### Per chi costruisce
| Voce | Modello oggi (`tiberiana`, riga 2686) | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro | (5,19; 26,744) | (4,10; 26,34) | 11,6 m verso est | P (Krause fig. 3, ±3 m) |
| asse (`ry`) | -0,707 (lato lungo a 49,5° da est verso nord, verso il Foro) | -0,77 (lato lungo a 45,9°) | 3,6° | P |
| lati del podio | 100 x 150 m (Platner, «from Rosa's plan») | 117,60 x 132,30 m = 400 x 450 piedi | il modello è troppo stretto (17,6 m) e troppo lungo (17,7 m) | L (Krause p. 782) |
| spigoli | (4,12; 35,69) (13,87; 24,29) (6,27; 17,79) (-3,49; 29,19) | A, D, C, B qui sopra | 5,6 / 16 / 18 / 25 m | P |
| altezza del podio | piano del colle a 7,22 sopra il piede verso il Foro (circa 66 m sul piano zero del modello) | 6 m a sud-est, 18 m a nord-ovest (sopra il suolo antico, che scende verso il Velabro); quote sul mare: base del criptoportico 40,00, giardino 50,00, settore 9 49,08-51,03 | il modello non ha un podio: ha il piano del colle | L (Krause pp. 782, 790-794) |
| criptoportico centrale | non c'è | 100 x 150 piedi (29,6 x 44,4 m) al centro del basamento; OSM relazione 1856081, centro (5,35; 26,63) | da aggiungere, sotterraneo: si vede solo con le bocche di luce | L, OSM |
| criptoportico neroniano (lato sud-est) | `B.scatola(.5,.55,11.4,6.07,…)`, 10 m fuori dal lato sud-est | OSM: linea (6,7; 34,4) … (15,5; 27,6); Lanciani tav. 29: (3,69; 35,70) … (14,21; 27,47); il ramo verso la Domus Augustiana parte dal lato sud-est (Platner) | 3 m fra Lanciani e OSM: corretto | P, OSM |
| giardino pensile | non c'è | all'angolo nord-ovest (C), sopra il criptoportico, 2 m di terra; nella fig. 15 di Krause un peristilio | da fare come giardino col portico, quota 50 | L (Krause p. 783), P |
| edificio centrale | portico di 7,2 x 3,8 (72 x 38 m) e ali | 300 x 300 piedi (88,8 m), muri di oltre 3 m | il modello ha un cortile lungo; la fonte dà un quadrato | L (Krause p. 783); alzato S |
| rete dei vani | non c'è | 21 x 21 piedi (6,2 m) | da usare per le arcate delle sostruzioni | L |
| rampa flavia e adrianea | corpo di 43,5 x 4,6 m davanti al lato nord-est, quattro ordini | «rampa coperta a 4 piani» (Krause p. 785), «majestic ramp» di Adriano (Platner) dall'atrio di Vesta; nella tavola 29 la rampa sale da Santa Maria Antiqua lungo il lato nord-est | gli ordini (4) sono giusti | L |
| balcone a due ordini sopra il clivo | sul lato nord-est (`B.scatola(10,.8,.5,0,T-.95,-7.75)`) | Platner, «Clivus Victoriae» (pagina `cliva.html`): il clivo «probably began at the porta Romana, a little south of the present church of S. Teodoro», «skirting the cliff, ascends to the north corner of the hill, where it turns abruptly to the right and passes under the substructures of the domus Tiberiana»; «Ancient pavement exists all along this path». Quindi il clivo corre lungo il lato NORD-OVEST (dal Velabro verso l'angolo nord) e solo dopo la svolta passa sotto il lato nord-est. Lanciani (tav. 29) disegna le arcate del «ponte di Caligola» lungo il lato nord-ovest, negli ultimi 60 m prima dell'angolo nord, fra (-1,0; 25,0) e (1,7; 20,9) | il balcone del modello sta sul lato nord-est, dopo la svolta; la fonte e la pianta lo mettono sul lato nord-ovest prima della svolta (riserva 620) | L (Platner), P (tav. 29, ±2 m) |
| facciata di rappresentanza | nessuna | a nord-ovest (Krause p. 785) | — | L |
| orientamento della Domus dopo i Flavi | — | «verso sud-est» (verso la Flavia), con l'impianto a moduli di 7 e 14 piedi all'angolo nord-est | — | L |
| peschiera | vasca nella parte sud-ovest | «open fish pond» sopra le stanze a volta del lato sud-ovest (Platner) | giusta | L |

**CORREZIONE DELLA SESSIONE PRINCIPALE (7 dicembre 2026, controllo a campione).** La riga «balcone a due ordini sopra il clivo» qui sopra legge male le piante, e così il punto 2 della coda (d): chi costruisce segue QUESTA nota.
- Platner: il clivo «ascends to the north corner of the hill, where it turns abruptly to the right and passes under the substructures»: il tratto COPERTO sta DOPO la svolta, sul fronte verso il Foro, non lungo il lato nord-ovest.
- Serlorenzi e altri 2016, fig. 1 (riportata, circa 7 m): i corpi del primo livello (33,30 m, l'ampliamento di Adriano) stanno attorno all'angolo nord: da circa (3,6; 20,0) sul lato nord-ovest, per l'angolo C (4,47; 17,40), fino a circa (9,5; 17,8) dopo la svolta, e verso nord fino a (5,2; 14,4), dove cominciano gli edifici sulla Nova Via. È lì che il clivo passa sotto gli archi «alti fino a 17 metri», e lì sta la facciata di 28 m poggiata sugli edifici della Nova Via. La freccia «Clivus Victoriae» della figura cade a circa (4,8; 15,8).
- Sovrapposizione di Lanciani e Krause (`img\k3-su-29.png`, guardata): dopo la svolta la via corre da (5,5; 17,0) a (14,5; 22,2), come la via 39 del modello, e si allontana dal lato nord-est del podio (C-D) fino a circa 34 m all'angolo est: il cuneo fra podio e via è pieno di sostruzioni (Krause, p. 785: la facciata nord «sostituita da sostruzioni che seguono il clivo»). Lanciani disegna file di muri di traverso lungo la via fra (6; 18) e (9,5; 21).
- I pilastri in rosso che Lanciani disegna lungo il lato nord-ovest fra (-1,0; 25,0) e (1,7; 20,9) sono arcate di sostruzione ACCANTO alla via, che lì è scoperta: non sono il «ponte di Caligola». Vanno come arcate del fianco (il modello lì ha il balcone a un ordine).
- Il modello oggi ha i quattro muri sopra la via da 17 a 41 m dopo l'angolo nord del suo rettangolo, sul lato nord-est: il LATO è giusto. Da fare: portarli attorno alla svolta (via 39 fra i punti (2,8; 19,2) e (9; 18)), più alti (archi fino a 17 m), e far arrivare il corpo fino alla Nova Via con la facciata di 28 m (riserva 620).
- Controllate dalla sessione principale e trovate giuste: la frase di Krause sul basamento (pagina 782 guardata come immagine), le tre frasi di Serlorenzi (HTML scaricato), la frase di Platner sul clivo, la pianta di Cassius Ahenobarbus (portico delle Danaidi davanti alla scalinata, arco di Ottavio sul muro verso il Circo, due aule absidate; le barre di scala concordano).

### Rovina
- Platner: la Tiberiana è residenza degli imperatori nel II secolo (Historia Augusta); nominata dalla Notitia (IV secolo); un bollo del 145-155 attesta riparazioni.
- Nessuna fonte letta dà la fine del palazzo; per il colle Augenti dà la cesura verso il 750 (modello: «chiuso» dal 750).
- Oggi: le sostruzioni verso il Foro e il Velabro sono in piedi fino al piano degli Orti Farnesiani (fotografie Krause fig. 1 e 4); la cima è giardino dal Cinquecento, quindi l'alzato sopra il podio non è noto: nell'852 il podio con le sostruzioni c'era tutto (è in piedi oggi), l'alzato è scelta.

### Buchi
- L'alzato sopra il podio (Krause stesso lo ricostruisce solo in pianta, fig. 15). Cercato su archive.org con «Domus Tiberiana», «Tiberianam», «Krause Tiberiana», su Persée con «Domus Tiberiana» (solo Krause 1987 e Royo), su Commons nella categoria «Domus Tiberiana» (vedi sotto, sezione «Commons»). Libri non liberi: Krause, *Domus Tiberiana I. Gli scavi* (Bollettino d'Arte 1985), Tomei e Filetici (a cura di), *Domus Tiberiana. Scavi e restauri 1990-2011* (Electa 2011): vedi coda (b).

---

## 2. Tempio di Apollo, portico delle Danaidi, biblioteche, arco di Ottavio

### Fonti scritte lette
- **Platner e Ashby**, «Apollo Palatinus, aedes», pp. 16-19 (LacusCurtius, `.../PLATOP*/Aedes_Apollinis_Palatini.html`, copia `scratchpad\gpal\fonti\Aedes_Apollinis_Palatini.txt`, letta per intera):
  - «constructed of solid blocks of white Luna marble», «probably either prostyle hexastyle or peripteral and octastyle»; «The intercolumnar space was equal to thrice the diameter of the columns (Vitr. III.3.4)»; sul tetto «a chariot of the sun»; porte con rilievi d'avorio;
  - «connected with, and perhaps surrounded by, a porticus … with columns of giallo antico», fra le colonne le Danaidi «and before them equestrian statues» dei figli di Egitto; «It is possible that the Arcus Octavii formed the entrance to this porticus»;
  - la biblioteca «consisting of two sections, one for Greek and one for Latin books», «large enough for meetings of the senate»;
  - «mentioned in the Notitia (Reg. X), but was burned down on 18th March, 363 (Amm. XXIII.3.3)»;
  - «What remains of the temple is a podium of concrete of the Augustan period, with a long flight of steps, facing south-west»; nota 3: «originally enclosed by walls of hewn stone which carried the columns and the walls of the cella»;
  - «Remains of a part of the portico may be identified under the Flavian domus Augustiana : while the libraries, if correctly identified with the two apsidal halls to the south-west of the triclinium of that house, must have been entirely reconstructed by Domitian»;
  - «There is little room for the area Palatina in front of the temple».
  - NON dice: misure del podio, numero delle colonne, altezza; come cadde il portico.
- **Vitruvio III 3, 4** (citato da Platner): il tempio di Apollo e Diana come esempio di «diastilo», interasse di tre diametri.
- **Ammiano XXIII 3, 3** (citato da Platner e già nel progetto): l'incendio del 18 marzo 363; i libri sibillini salvati.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| **«Area-apollinis-palatine-plan.png»**, Cassius Ahenobarbus, 28 maggio 2013, CC BY-SA 3.0, «d'après document affiché sur site» (Commons; `ricpal\dl\commons\Area-apollinis-palatine-plan.png.img`, ridotta `img\cm-area-apollinis.jpg`). È **la stessa pianta dell'immagine 1 dell'utente**, intera | case di Livia e di Augusto, tempio (cella con mezze colonne sui fianchi, pronao con quattro colonne libere, fronte di otto basi su quattro plinti), scalinata, «Portique des Danaïdes», «Second portique», «Arc d'Octave», «Bibliothèques» (due aule absidate), «Scalae Caci» | resti di oggi (rifatto dal pannello del Parco) | tutto ciò che è murario vale come pianta; la ricostruzione delle colonne è del pannello |
| Lanciani, tav. 29, ritaglio (`img\c29-apollo.jpg`) | il podio in rosso chiamato «Aedes Iovis Propugnator. in Palatio» (identificazione dell'Ottocento; oggi è Apollo), la «Schola», il «Supercilium scalarum», «Iovis coenatio?» (triclinio della Flavia), «Balneae in triclinio inferiori (Bianchini)» | 1893-1901 | posizione del podio: (1,73; 42,30) al centro del disegno rosso |
| «Area apollonis map.png» (stesso autore, 2013, CC BY-SA 3.0; `img\cm-area-apollonis-map.jpg`) | schema del complesso di Apollo accanto alla casa di Augusto | ricostruzione schematica | solo per i nomi |
| EB1911, «Plan of the Palatine», da Richter, *Topographie der Stadt Rom* (pubblico dominio; `img\cm-eb1911.jpg`) | «Temple of Jupiter Victor» sul podio di Apollo, e il «Site of Temple of Apollo» nella Vigna Barberini (tesi di Hülsen, superata) | 1901-1911 | NON usarla per le posizioni: riportata con quattro punti (arco di Tito, Magna Mater, ovale dello stadio, podio di Apollo) dà resti di 21-33 m e scale diverse fra i punti: è uno schema |

**Riporto della pianta di Cassius Ahenobarbus.** Le quattro barre di scala della pianta (50 m e tre da 10 m) danno tutte la stessa scala, 11,26 px/m sul file originale (1792 px); la freccia del nord è inclinata di 45° verso sinistra (il nord della pianta è in alto a sinistra). Riportata con scala e rotazione fisse e un punto: il centro del rettangolo cella-più-pronao sul centro del contorno OSM del tempio (way 132881964, (3,20; 41,17)) (`img\gap.png`, trasformazione `gap.png.tr.json`). Controllo: il centro della casa di Livia della pianta cade a (3,18; 36,33) contro (3,62; 36,57) del contorno OSM (relazione 1860919): **5 m**. Incertezza: 5 m.

### Per chi costruisce
| Voce | Modello oggi (`apollopalatino`, riga 2613; `apolloPalatino()`, riga 1623) | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro | (3,08; 40,53) | podio OSM (3,20; 41,17); Lanciani (1,73; 42,30) al centro del disegno, scalinata compresa | 6,5 m | OSM, P |
| asse | ry -0,838 (asse lungo a 42° da est verso nord) | OSM 42°; pianta di Cassius 45° | 0-3° | OSM |
| fronte | verso sud-ovest | «facing south-west» | giusta | L |
| cella col pronao | 24 x 36 m | 25 x 39 m (pianta di Cassius, rettangolo del podio senza scalinata); spigoli (3,68; 38,91) (5,46; 40,70) (2,71; 43,45) (0,93; 41,66) | 1 x 3 m | P (±5 m) |
| scalinata | verso sud-ovest | profonda 6,5 m, larga quanto la fronte (pianta); «a long flight of steps» | — | L, P |
| colonne | prostilo esastilo (`fronte:6`) | Platner: «prostyle hexastyle or peripteral and octastyle»; la pianta dà otto basi in fronte su quattro plinti e mezze colonne sui fianchi (cioè pseudoperiptero ottastilo); interasse di tre diametri (Vitruvio) | da decidere: la pianta del pannello è per l'ottastilo | L, P |
| materiale | marmo | «solid blocks of white Luna marble» | giusto | L |
| portico | una fila di otto colonne gialle su un lato solo, a -1,95 (19,5 m) dall'asse | portico delle Danaidi davanti al tempio, a sud-ovest della scalinata, con colonne di giallo antico (Platner); un secondo portico a sud-est; muro verso il Circo lungo circa 66 m da (-1,86; 43,67) a (2,79; 48,32), dove sta l'«Arc d'Octave» (pianta di Cassius) | il portico del modello sta sul fianco; le fonti e la pianta lo mettono davanti, verso il Circo | L, P |
| biblioteche | non ci sono | due aule absidate a sud-ovest del triclinio della Flavia (Platner, ricostruite da Domiziano); sulla pianta di Cassius a (3,1-3,8; 48,0-50,7), cioè dentro la parte sud-ovest del corpo della Flavia del modello | da aggiungere come due aule con abside verso sud-est | L, P |
| arco di Ottavio | non c'è | «possible» ingresso del portico (Platner); la pianta lo segna sul muro verso il Circo, a (0,5; 46,5) circa | ipotesi detta | L («possible»), P |

### Rovina
- 363: «burned down on 18th March, 363» (Ammiano). Il modello lo fa dal 363 (`apolloPalatino(B,true)`: podio, monconi, due colonne): giusto.
- Il portico e le biblioteche: nessuna fonte letta ne dà la fine; le biblioteche erano rifatte da Domiziano dentro la Flavia e seguono la Flavia (modello: chiusa dal 750).
- Oggi: resta il podio di calcestruzzo con la scalinata (Platner), che quindi nell'852 c'era.

### Buchi
- Misure scritte del podio e dell'alzato: cercato su archive.org («Apollo Palatinus», «Apollinis Palatini», «Carettoni Apollo», «Pensabene Apollo»), su Persée («Apollon Palatin»: vedi sezione delle ricerche) e su Commons (categoria «Temple of Apollo Palatinus (Rome)»: solo le due piante di Cassius Ahenobarbus e una pianta del tempio Capitolino). La pubblicazione degli scavi (Carettoni; Iacopi e Tedone, RM 112, 2005-2006; Pensabene e Gallocchio) non è libera: coda (b).

---

## 3. Casa di Augusto

### Fonti scritte lette
- Platner e Ashby, voce «Apollo Palatinus» (sopra): il tempio fu costruito su un'area comprata per allargare la casa di Ortensio («contractas emptionibus complures domus … publicis se usibus destinare professus est», Velleio II 81); «It is, too, certainly a strong argument for the contiguity of the temple of Apollo and the house of Hortensius». La voce «Domus Augusti» non è stata scaricata (nome del file non trovato; vedi buchi).
- NON dicono: forma, piani, quando la casa fu interrata.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| Pianta di Cassius Ahenobarbus (sopra) | la casa a ovest e nord-ovest del tempio: una fila di stanze col portico (colonne) verso sud-ovest, il peristilio «P2», la rampa verso le Scalae Caci a ovest | resti di oggi | posizione: il corpo delle stanze va da (-2,6; 39,3) a (0,9; 41,7), lungo il fianco nord-ovest del tempio |
| «Domus-augustus-palatine-plan.png» (Cassius Ahenobarbus, 2013, CC BY-SA 3.0; `img\cm-augusto.jpg`) | la stessa casa più in grande | resti | come sopra |
| Immagine 4 dell'utente: Carandini e Bruno, *La casa di Augusto* / Atlante di Roma antica, fig. 71 (tre piante: casa di Ortensio padre 90-60 a.C., di Ortensio figlio 60-42, di Ottaviano 42-36) | stati del I secolo a.C. | NON valgono per il 235-852: tutto fu interrato sotto il tempio e la Flavia; servono solo a capire che sotto c'è altro |
| OSM: way 132581385 «Casa di Augusto» (0,40; 43,71; 38,5 x 31,2 m) e i contorni senza nome 132881763, 132881902, 132881871 | stanze a sud-ovest del tempio | oggi | il contorno chiamato «Casa di Augusto» su OSM sta a sud-ovest del tempio, mentre la pianta del pannello mette le stanze a nord-ovest: OSM probabilmente segna la parte bassa, scavata, verso il Circo |

### Per chi costruisce
- Nel 235-852 la casa di Augusto era **in gran parte interrata o inglobata**: la Flavia di Domiziano e il portico di Apollo stavano sopra o accanto. Per il modello: nessun edificio a sé, ma il terreno verso le Scalae Caci a ovest del tempio è il fianco di questa casa (muri di sostruzione verso il Velabro, con aperture: pianta di Cassius, «Scalae Caci» lungo il lato ovest).
- Certezza: P per la posizione (±5 m); S per tutto l'alzato.

### Rovina e buchi
- Nessuna fonte letta. Cercato: Platner «Domus Augusti» (file non trovato con i nomi provati: `Domus_Augusti.html`), Commons categoria «Domus Augusti (Rome)» (solo la pianta di Cassius e fotografie degli stucchi).

---

## 4. Casa di Livia

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augusti» (pagina `Domus_Augusti.html`, letta): la casa detta di Livia fu «preserved unaltered down to the end of the classical period»; vi si entrava dal criptoportico della Tiberiana; tre stanze voltate verso nord-ovest.
- **Lanciani 1897**, p. 145-147 (casa «di Germanico» = di Livia): «one entrance … from the cryptoporticus», strade su tre lati.
- **Deglane 1888**, p. 124 (sezione 23): dietro il tempio di «Giove Vincitore» (= Apollo) «une habitation datant de la République, déblayée également par M. Rosa et appelée par lui maison de Livie».
- **Rosa 1869**, album *Fouilles sur le Palatin dans les jardins Farnèses appartenant à S. M. l'Empereur Napoléon III. Plan et peintures de la maison paternelle de Tibère César découverte dans le mois de mai 1869* (fotografie probabilmente di John Henry Parker; Emory University, pubblico dominio; archive.org `32862204.5243.emory.edu`, fogli n6, n8, n10 guardati a 1500 px: `ricpal\dl\varie\em\E6.jpg`, `E8.jpg`, `E10.jpg`; ridotte `img\em-6.jpg`, `em-10.jpg`). Vedi le immagini.
- NON trovato: chi la abitava nel 235-852.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| Pianta di Cassius Ahenobarbus (sopra) e «Domus-livia-palatine-plan.png» (stesso autore, CC BY-SA 3.0; `img\cm-livia.jpg`) | atrio «A», tablino «T» con le due ali «L1» e «L2», triclinio «Tr», ingressi «E1» ed «E2», vestibolo «V» | resti | pianta della casa: rettangolo di circa 46 x 25 m (pianta di Cassius, 405 x 225 px a 8,8 px/m nella copia ridotta) |
| OSM relazione 1860919 «Casa di Livia»: (3,62; 36,57), 39,9 x 23,2 m, lato lungo a 49° (139° il corto) | resti | posizione |
| Lanciani tav. 29: il gruppo di stanze attorno a (3935, 5030) px, cioè (4,25; 36,99) | resti | posizione |
| **Rosa 1869, «Plan de la maison paternelle de Tibère»** (foglio n6 dell'album; senza barra leggibile nella fotografia) | la casa intera come la vide Rosa: «Vestibulum» in basso, «Atrium» con la vasca, «Tablinum» fra «Ala sinistra» e «Ala dextra», sopra un «Peristylium» con «Cubicula» attorno, a destra «Faux», «Tabernae», «Balnea», «Hospitium», «Triclinium» e una «Via» lungo tutto il lato; a sinistra il «Cryptoporticus Tiberianus» e la «Domus Tiberiana» con una peschiera ovale («Piscina»); in alto un corridoio sale all'«Area Palatina» e alle «Aedes publicae» | scavo del 1869 (peristilio e parte destra in parte ricostruiti da Rosa) | la disposizione: ingresso dal criptoportico a ovest e dal vestibolo a sud-ovest, la via a est, l'Area Palatina a nord-est. Non riportata (manca la scala) |
| Rosa 1869, fotografia «Ala sinistra, Tablinum, Ala dextra, Atrium» (foglio n10) | le tre aperture ad arco di mattone fra atrio e tablino e ali, alte quasi il doppio della larghezza, e la vasca dell'atrio; pitture alle pareti | 1869, appena scavata | alzato vero delle tre arcate: vale per chi la disegna |

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| centro | non c'è | (3,62; 36,57) OSM; (4,25; 36,99) Lanciani | OSM, P |
| misure | — | 40 x 23 m (OSM), 46 x 25 m (pianta del pannello) | P |
| quota | — | la casa sta più in basso del piano dei palazzi flavi e fu sterrata da Rosa nel 1869 (Deglane: «déblayée»); Platner la dice conservata fino alla fine dell'età classica, con l'ingresso dal criptoportico: quindi nel 235 era una casa in uso o almeno accessibile, incassata fra i palazzi; la quota del suo pavimento: nessuna frase letta | L (conservata), S (quota) |

### Rovina e buchi
- Platner: conservata senza cambiamenti fino alla fine dell'età classica; quindi nel 235 c'era, con l'ingresso dal criptoportico. Stava più in basso del piano flavio (Rosa la trovò sotto terra nel 1869): nel modello va messa come casa bassa, incassata fra Tiberiana, Apollo e Flavia, e non come ciglio vuoto. Quando fu abbandonata o interrata: nessuna fonte letta (buco). Cercato su Persée e archive.org con «Maison de Livie», «House of Livia», «maison paternelle de Tibère», «Palatin» (trovato l'album di Rosa del 1869; per il resto guide turistiche).

---

## 5. Tempio della Magna Mater

### Fonti scritte lette
- **Platner e Ashby**, «Magna Mater, aedes» (pagina `Aedes_Matris_Deum.html`, p. 324-325, letta per intera):
  - «dedicated on 11th April, 191 B.C.», i ludi Megalenses «celebrated in front of the temple» (Cicerone, de har. resp. 24);
  - «burned again and restored by Augustus in 3 A.D.», «was standing unharmed in the fourth century (Not. Reg. X)»;
  - «At the top of the Scalae Caci, on the west corner of the Palatine, are the ruins of an ancient temple»;
  - «a massive podium made of irregular pieces of tufa and peperino laid in thick mortar»; «The walls of the podium are 3.84 metres thick … on the sides and 5.50 in the rear», il muro di fondo doppio con un'intercapedine di 1,80 m, «faced on the outside with stucco, not with opus quadratum»;
  - «The total length of the temple was 33.18 metres and its width 17.10. It was prostyle hexastyle, of the Corinthian order, and was approached by a flight of steps extending entirely across the front»;
  - la moneta di Faustina maggiore: «a temple of the Corinthian order, with curved roof, and a flight of steps on which is a statue of Cybele»;
  - il colonnato e la trabeazione sono di peperino («the remaining architectural fragments are of peperino»).
  - NON dice: verso della fronte, altezza delle colonne, quando cadde.
- **Platner e Ashby**, «Casa Romuli» (p. 101-102): la capanna «on the south-west corner of the Palatine hill, near the top of the Scalae Caci», «preserved at least to the fourth century (Not. Reg. X)».

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| Lanciani tav. 29 (`img\c29-apollo.jpg`, `c29-mm.jpg`) | «Aedes M. D. Matris» nel recinto dello scavo del 1895, la scalinata in basso a sinistra (sud-ovest), «Germalense quint. sacr. Arg.», «Casa Romuli?», «Supercilium scalarum», «Scalae Caci» | 1893-1901 | la scalinata della fronte cade a (-4,79; 36,74), il fondo a (-1,62; 32,97): fronte verso sud-ovest |
| OSM relazione 1860921 (-2,67; 33,43), 31,3 x 17,7 m, lato lungo a 67° | resti | posizione e misure: tornano coi 33,18 x 17,10 m di Platner |
| OSM: «Auguratorium» (relazione 1860918, (-0,74; 33,36), 19 x 10,5 m), «Capanne Romulee» (1805341, (-3,58; 35,93), 48,7 x 22 m), «Cisterne» (1805345, (-0,05; 35,13)) | resti | il piazzale davanti al tempio è occupato da capanne e cisterne arcaiche (sotto il piano) |
| EB1911 (Richter) | «Temple of Magna Mater», «Ancient quarry», «Foundations of Ancient Sanctuary», «Site of (?) Lupercal», «Altar of Republican date», «Cermalus» | schema | solo nomi |

### Per chi costruisce
| Voce | Modello (`magnamater`, riga 2636) | Fonte | Scarto | Certezza |
|---|---|---|---|---|
| centro | (-2,67; 33,43) | OSM (-2,67; 33,43) | 0 | OSM |
| asse | ry -0,4 (lato lungo a 67°) | OSM 67° | 0 | OSM |
| fronte | verso sud-sud-ovest (scelta) | Lanciani: scalinata a sud-ovest | giusta | P |
| misure | 17,1 x 33,2 m | 33,18 x 17,10 | 0 | L |
| ordine | corinzio esastilo prostilo | «prostyle hexastyle, of the Corinthian order» | giusto | L |
| materiale | tufo (sostruzione), tempio generico | podio di tufo e peperino a stucco, colonne e trabeazione di peperino (non marmo) | il colonnato va di peperino stuccato | L |
| tetto | falde | la moneta: «curved roof» | (immagine della moneta non guardata) | L |
| piazzale | lastricato sopra un riempimento di tufo (giro A) | i ludi «in front of the temple» | va bene | L |

### Rovina
- «standing unharmed in the fourth century» (Platner, dalla Notitia). Chiusura nel 392 (scelta del modello per i templi). Nessuna fonte letta dà il crollo.
- Oggi: resta il podio (Platner: «the ruins … consist of a massive podium»): nell'852 c'era il podio, il resto è scelta.

### Buchi
- La moneta di Faustina maggiore (Cohen, Faust. sen. 55) non guardata: cercata su Commons («Faustina Mater Deum coin», «Magna Mater temple coin»): vedi la sezione delle ricerche.

---

## 6. Scalae Caci, casa di Romolo, porta Romanula

### Fonti scritte lette
- **Platner e Ashby**, «Scalae Caci», p. 465-466 (letta per intera):
  - «an ancient stairway on the south side of the Palatine, leading down to the valley of the circus Maximus. The top of it (supercilium) is named as the end of Roma Quadrata and as the site of the Casa Romuli»;
  - «Probably the steps originally served as a short cut to the bottom of the clivus Victoriae, and the porta Romanula stood at their junction with it»;
  - «Of the steps themselves nothing certain is left. At the top the travertine foundations of a gate of the imperial period are in situ, together with a small piece of road pavement; a little lower down they turned at right angles and ran to the south-west corner of the hill; but here they have been built over by a house of the imperial period, and survive only in the form of an internal staircase».
- **Platner e Ashby**, «Casa Romuli» (sopra).

### Immagini guardate
- Lanciani tav. 29: «Scalae Caci» scritto lungo il pendio da (2650, 5650) a (2750, 5500) px, cioè (-6,75; 42,31) → (-5,89; 41,02); «Supercilium scalarum» a (3150, 5170) px = (-2,47; 38,19).
- Pianta di Cassius: «Scalae Caci» lungo il lato ovest della casa di Augusto, freccia verso nord, da (-2,6; 39,3) verso (-2,4; 37,3).
- «Mons Palatinus – Scalae Caci.jpg» (Commons, Internet Archive Book Images, 1885, nessuna restrizione nota; `img\cm-scalaecaci1885.jpg`): pianta schematica del Palatino con la «Roma Quadrata» e la freccia rossa sulle Scalae Caci; solo nomi.

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| cima (porta di travertino) | porta di tufo accanto al tempio | «supercilium» a (-2,47; 38,19) (Lanciani) | P (±2 m) |
| tracciato | prima rampa verso ovest, svolta, seconda rampa fino al clivo della Vittoria | la scala scende verso sud-ovest dal supercilium e poi «turned at right angles and ran to the south-west corner of the hill», sotto una casa d'età imperiale che la ingloba come scala interna; Lanciani scrive il nome sul pendio sud-ovest, sopra Sant'Anastasia, verso (-6,8; 42,3) | il modello la fa arrivare al clivo della Vittoria (via 39) a nord-ovest: Platner la fa scendere verso la valle del Circo; la «scorciatoia» verso il clivo è un «probably» | L, P |
| porta Romanula | non c'è | «probably» alla giunzione col clivo della Vittoria | — | L («probably») |
| casa di Romolo | non c'è | capanna di paglia «near the top of the Scalae Caci», conservata «at least to the fourth century» | da fare piccola, col tetto di paglia, accanto al supercilium; forma: S | L |

### Buchi
- Il tracciato preciso della scala nel II-IV secolo: le fonti dicono che nell'età imperiale era chiusa dentro una casa. Cercato su archive.org «Scalae Caci» dentro Hülsen-Jordan (vedi ricerche).

---

## 7. Tempio della Vittoria e clivo della Vittoria

### Fonti scritte lette
- **Platner e Ashby**, «Victoria, aedes» (p. 570, pagina `Templum_Victoriae.html`, letta per intera): dedicato nel 294 a.C.; «There is no record of any restoration of this temple»; «its exact site is still uncertain»; «doubtless on the Clivus Victoriae»; iscrizioni dedicatorie «found about 50 metres west of the present church of S. Teodoro, may indicate its position».
- **Platner e Ashby**, «Clivus Victoriae» (pagina `cliva.html`): vedi sezione 1 (comincia «a little south of the present church of S. Teodoro», sale lungo il dirupo fino all'angolo nord, gira a destra e passa sotto le sostruzioni della Tiberiana; «Ancient pavement exists all along this path»).

### Immagini guardate
- Lanciani tav. 29 (`img\c29-tib.jpg`): «Clivus Victoriae» scritto lungo il lato nord-ovest della Tiberiana, da (-8,7; 25,6) a (-4,2; 28,6); «Fragm. inscription. Victoriae dicatae scavi 1728» presso (-1; 29), sul ciglio sopra il clivo.
- EB1911 (Richter): lettera «c», «Foundations of Temple of Victory (?)», presso San Teodoro, sotto l'angolo ovest della Tiberiana.
- Krause 1987, fig. 3: il clivo corre lungo il lato nord-ovest del basamento.

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| clivo della Vittoria | via 39 lungo il lato nord-est della Tiberiana, davanti alla rampa | dal Velabro (sud di San Teodoro, (-5; 23,5)) lungo il dirupo nord-ovest fino all'angolo nord ((4,5; 17,4), Krause), poi a destra sotto le sostruzioni | il tratto del modello è quello dopo la svolta; manca il tratto lungo il lato nord-ovest, che è il più lungo | L, P |
| tempio della Vittoria | non c'è | posto incerto: o presso l'arco di Tito (Boni) o 50 m a ovest di San Teodoro (iscrizioni); Richter lo segna presso San Teodoro | non costruirlo (o farlo con certezza C dicendo i due posti) | L |

### Buchi
- Forma del tempio: nessuna fonte. Cercato «Victoria Palatina», «aedes Victoriae» su archive.org e Persée (Pensabene ha pubblicato lo scavo dell'area sud-ovest negli anni '80: non libero, coda (b)).

---

## 8. Area Palatina

### Fonti scritte lette
- **Platner e Ashby**, «Area Palatina» (p. 50, letta per intera): «an open space on the Palatine», Gellio XX 1, 1 «in area Palatina cum salutationem Caesaris opperiemur»; «The evidence points to a site between the domus Flavia and the domus Tiberiana, at the top of the street leading up to the Palatine from the porta Mugonia, now called the clivus Palatinus»; «what were the variations in its extent, it is not possible to determine»; nella Notitia, regione X.

### Immagini guardate
- EB1911 (Richter): «Area Palatina» scritta fra il criptoportico della Tiberiana e il clivo, davanti alla Flavia.
- Lanciani tav. 29: lo spazio fra il criptoportico (a nord-ovest) e la facciata della Flavia («Porticus Palatii?»), con la scritta «Caligula partem Palati ad Forum usque promovit».

### Per chi costruisce
- Una piazza aperta fra (9; 30) e (16; 36) circa: fra il lato sud-est della Tiberiana (A-D, sezione 1, da (3,72; 35,29) a (13,03; 25,67)), la facciata nord-est della Flavia (il suo mezzo cade circa a (15,9; 35,6): centro OSM della Flavia più 75 m verso nord-est) e la cima del clivo Palatino (via 38 del modello, ultimo punto (13,5; 31,3)). Lastricata: S (nessuna fonte dice il pavimento). Nel modello oggi è piano del colle senza segno.
- Hülsen 1928, p. 66-68 (archive.org, `forum-and-the-palatine-the-huelsen-christian`, testo `_djvu.txt` letto): chi arrivava dalla via Sacra aveva «the palace of Tiberius on his right, and directly in front of him … the façade of the palace of Augustus, magnificently restored by the Flavian dynasty»; la facciata flavia sovrastava l'area «by means of a high projecting terrace»; «Access from the Area is not by a magnificent flight of stairs but merely by modest steps at the side, while in the central portion a high gallery ran along the entire front». Hülsen mette il tempio di Apollo nella Vigna Barberini (tesi superata: vedi sezione 2), quindi ciò che dice del lato est dell'area non vale.

---

## 9. Domus Flavia (Aula Regia, basilica, larario, peristilio, triclinio, biblioteche)

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augustiana» (pagina `Domus_Augustiana.html`, letta; copia `gpal\fonti\Domus_Augustiana.txt`): la sala di mezzo «almost square in plan, had a span of about 100 feet, and niches for statues in the walls»; il fregio coi trofei dei Catti e dei Daci; il «so-called lararium … a good deal smaller. Adjacent to it is the only staircase ascending to the upper floor»; il ramo del criptoportico della Tiberiana arriva al peristilio fuori della basilica.
- **Hülsen 1928**, pp. 68-72: Aula Regia «the imposing width of fifty-two metres» (così nel testo: è in contrasto con Platner, 100 piedi, e con Lanciani, sotto; probabilmente è la lunghezza o un errore), volta a botte; tre nicchie per lato con statue colossali (due di basalto, Ercole e Bacco, trovate nel 1726, oggi a Parma); la basilica senza navate laterali, «the columns — there were two rows, one above the other — were too near the walls», «originally … a flat wooden ceiling later replaced by a large cross vault», abside con balaustra; il peristilio col «labyrinthine brick pavement» al centro, portici «probably two stories high»; il triclinio col pavimento di marmo nell'abside e due fontane ovali con un'isola nel mezzo, viste da due porte e tre finestre; a sud del triclinio «two rooms with flat apses facing west having a narrow balcony with a portico at the front … shafts of green cipollino» (le «biblioteche»).
- **Lanciani**, *The Ruins and Excavations of Ancient Rome* (1897; archive.org `cu31924028273997`, testo letto alle pp. 138-190): la sala del trono «160 feet long and 120 wide» con «sixteen columns of pavonazzetto», «three niches on either side», due colonne di giallo antico alla porta; un ninfeo «30 metres long and 11.50 metres deep … A colonnade of porphyry shafts … five lions' heads of gilt bronze threw jets of water into a marble basin».
- **Jordan e Hülsen**, *Topographie der Stadt Rom im Alterthum* I 3 (1907; archive.org `bub_gb_-d0_AAAAYAAJ`, testo letto alle pp. 63-111): vedi rovina.
- NON dicono: altezze sopra il piano (Hülsen 1928 fig. 27 e 30 sono sezioni, viste nell'OCR ma non come immagini).

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| «Domus-augustana-map.png» (Cassius Ahenobarbus, 30 maggio 2013, CC BY-SA 3.0, ridisegno di un pannello del Parco; `img\cm-augustana.jpg`) | Flavia (Po portico, B basilica, A Aula Regia, L larario, P1 peristilio con la fontana ottagona, C triclinio coi due ninfei ovali), Augustana (E, P2, P3 con la vasca e l'isola, Co cortile basso con la vasca, Ex esedra verso il Circo), stadio (S) con l'esedra (Tr) | resti | **la pianta non torna con la sua barra**: con tre punti (fontana ottagona OSM way 131924150, centro dello stadio, esedra) la scala libera esce 4,1-4,35 px/m contro 3,63 della barra, la rotazione -43°/-52° contro -35° della freccia, resti 3-22 m secondo i punti (`img\gaug.png`). Si usa solo per sapere quali sale e cortili ci sono e in che ordine, non per misure |
| Lanciani tav. 29 e 35 | «Iovis coenatio?» col ninfeo ovale, «Balneae in triclinio inferiori», «Porticus Palatii? Capit. Pont.», «Aula Regia» | 1893-1901 | posizioni (già usate dal giro 2 bis per la Flavia) |
| «Domus Flavia.png» (Cristiano64, 2015, CC BY-SA 3.0; `dl\commons\flavia-cristiano.img`, ridotta `img\cm-flavia-cristiano.jpg`) | pianta ricostruita a colori, senza scala né nord: davanti «Porticus / vestibulum» con tre scalinate sulla fronte e un portico anche sul fianco sinistro; «Basilica» con l'abside, «Aula Regia» con otto colonne nelle nicchie e un'abside piatta di fondo, «Lario», «Cantine vinarie» con due scale; «Peristilium» col giardino e la «fons cum octangula insula» a labirinto; a sinistra «Aula ottogonale» fra quattro «Triclinia», a destra «Oecus» fra quattro «Triclinia»; in fondo la «Cenatio Iovis» col pavimento a riquadri e due «Corte porticata» con le fontane ovali | ricostruzione moderna su base di scavo | la disposizione delle sale e il numero dei corpi: utile a chi costruisce come elenco; misure no (senza scala) |
| Onofrio Panvinio, «Circi Maximi et antiqui imperatorum Romanorum Palatii ichnographia» (stampa del 1735 da un'edizione del Cinquecento; Commons, `img\cm-panv1735.jpg`) | pianta fantastica: Apollo tondo con un'«Area» ovale porticata, «Domus Augustana», un «Atrium Palatinum» lungo che è lo stadio, «Theatrum Tauri», la «Forma aquae Claudiae», il Settizodio, il Circo coi «Moeniana» | invenzione del Rinascimento | NON usarla |
| Bianchini 1738, «Ichnographia Palatii Caesarum» e «Piante edifici del Palatino» (Commons, Archivio dell'Accademia delle Scienze di Torino, fondo Millon, pubblico dominio; `img\cm-b308.jpg`, `cm-b307.jpg`) | pianta ricostruita, simmetrica, del palazzo; piante di Aula Regia, basilica e larario come le vide Bianchini | 1720-1738 | la pianta generale è un'invenzione simmetrica: NON usarla; le piante delle tre sale sono quelle degli scavi Farnese |

### Per chi costruisce
| Voce | Modello (`domusflavia`, riga 2484) | Fonte | Certezza |
|---|---|---|---|
| centro e asse | (11,176; 40,778), ry -0,777 | OSM relazione 1857984: centro del rettangolo minimo (10,74; 41,16), 100,8 x 151,5 m, lato lungo a 47° | OSM (già fatto nel giro 2 bis) |
| Aula Regia | 30 m netti | «span of about 100 feet» (Platner); «160 feet long and 120 wide» (Lanciani); «fifty-two metres» (Hülsen 1928): le fonti non concordano; il resto di OSM (nodo «Aula Regia» (16,46; 37,47)) non ha contorno | L (dire in scheda che non concordano) |
| colonne dell'Aula Regia | — | sedici di pavonazzetto, tre nicchie per lato (Lanciani) | L |
| basilica | — | due ordini di colonne vicine ai muri, niente navate, soffitto piano poi volta a crociera, abside con balaustra (Hülsen 1928) | L |
| peristilio | 59 x 66 m con la vasca e l'isola ottagona | il «labirinto» di mattoni al centro (OSM way 131924150: 23,3 x 13,6 m, centro (11,27; 42,05)), portici forse a due piani | L, OSM |
| triclinio e ninfei ovali | ninfei ovali | due fontane ellittiche con un'isola a nicchie (Hülsen 1928) | L |
| biblioteche | non ci sono | due aule con abside piatta verso ovest, balcone stretto con portico di colonne di cipollino, a sud del triclinio (Hülsen 1928; Platner: «two apsidal halls to the south-west of the triclinium»); pianta di Cassius: (3,1-3,8; 48,0-50,7) | L, P (±5 m) |
| facciata sull'area Palatina | portico basso | «a high gallery ran along the entire front», scalette ai lati (Hülsen 1928) | L |

### Rovina
- Imperatori sul Palatino fino al 476; Teodorico restaura («ad restaurationem Palatii», Anonimo Valesiano 67, citato da Jordan e Hülsen, nota 154); 570-571 Narsete vi muore e ne toglie le statue (Excerpta Sangallensia: «deposuit palatii eius statuam»; Agnello 95); l'incoronazione di Eraclio nel 629 è data da Jordan e Hülsen 1907 e respinta da Hülsen 1928 («neither assumption will bear close examination»); il modello la tiene fuori: giusto.
- **Jordan e Hülsen 1907, p. 111**: «Die Riesenbauten des Flavierpalastes scheinen schon in verhältnissmässig früher Zeit, vielleicht durch Elementarereignisse (Erdbeben) gestürzt zu sein, so dass die Mitte des Hügelplateaus zu einem schwer zugänglichen Trümmerlabyrinth wurde»; l'Anonimo di Einsiedeln ha il Palatino solo come nome del colle. Modello: Flavia «chiuso» dal 750, «crollato» dall'847 (Platner: terremoto di Leone IV, «perhaps»). Coerente; il «crollo presto» di Hülsen è un «scheinen»: dirlo in scheda.
- Hülsen 1928, p. 77: inizio del IX secolo, monaci greci «nestled in the deserted rooms of the Domus Augustiana» con la chiesa di San Cesario «in the centre of the Hippodrome»; Jordan e Hülsen 1907, p. 110: «S. Caesareus in Palatio», cappella dei governatori bizantini, l'unica chiesa al centro del colle (vedi sezione 11).

### Buchi
- Le altezze. Cercato: archive.org dentro Hülsen 1928 («height», «metres»), Lanciani 1897; Persée («Domus Flavia», «Aula Regia»): nessun articolo libero; Wulf-Rheidt e Sojc (non liberi: coda (b)).

---

## 10. Domus Augustana e cortile basso

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augustiana» (b): «From a curved terrace on the south-west a large arched opening (now closed, but visible in drawings of the sixteenth century …)».
- **Hülsen 1928**, p. 72-73: le stanze «grouped around a square court. Towards the side overlooking the valley of the Circus lay a facade in the shape of a flat arched exedra. On the opposite (north) side we enter three vaulted rooms, the middle one square, those at the sides octagonal»; «The rear wall of the three vaulted rooms abuts on the hill, and it formed the end of the lower story, while the upper story extended northward for a considerable distance»; nella Villa Mills affreschi altomedievali «belonging to the monastery of S. Cesareo».
- **Lanciani 1897**, pp. 140-142 (Lanciani chiama questa parte «Domus Augustana» e la crede la casa di Augusto): la fronte «followed the curve of the Pulvinar or state balcony from which the games of the Circus were seen, and that there were five windows on either side of the entrance door»; dentro «the atrium (A) with a colonnade on each side», poi «the court of honor, with a peristyle of 26 [OCR incerto] fluted marble columns of the Ionic order»; «three underground rooms of graceful design». Distrutta dall'abate Rancoureuil nel 1775.

### Immagini guardate
- Pianta di Cassius (sopra): P2 (peristilio superiore), P3 (cortile con la vasca e il tempietto nell'isola), Co (cortile basso con la vasca rettangolare), Ex (esedra verso il Circo), le due sale ottagonali ai lati di una quadrata a nord del Co.
- Lanciani tav. 35 (già riportata dal giro «Palatino con le piante»: quote 42,10 e 49,00).
- **Deglane 1888, tav. 21** (sezione 23): piante del piano basso e del piano alto dai rilievi dei Piranesi, la fonte più completa trovata per il cortile basso: facciata curva verso il Circo con le stanze dietro, cortile quadrato col portico e la vasca, sale a croce e ottagone sul lato verso il colle, file di stanze ai fianchi; al piano alto il peristilio con la vasca e i tempietti. Da riportare (girata di 90°; scala non letta) prima di prenderne le misure.
- **Deglane 1888, tav. 23** (riportata, circa 7 m): nel 1885 sopra l'Augustana c'erano gli edifici della villa Mills; si vedono il bordo verso lo stadio e le sale verso la Flavia.
- EB1911 (Richter): «Foundations of Domus Augustana», «Additions made by Hadrian to Domus Augustana», «Cryptoporticus made by Hadrian to Domus Augustana».

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| cortile basso | 6,9 m sotto il palazzo | quote 42,10 / 49,00 (tav. 35) | P (fatto) |
| fronte verso il Circo | esedra con l'arco | «flat arched exedra» (Hülsen 1928); la fronte segue la curva del «pulvinar», cinque finestre per lato della porta (Lanciani 1897, dal rilievo di Benedetto Mori del 1775) | L |
| sale a nord del cortile basso | due ottagonali e una quadrata a cupola | idem (Hülsen 1928) | L |
| piano superiore | — | si estende verso nord «for a considerable distance» (Hülsen 1928) | L |
| colonne del cortile d'onore | — | ioniche, scanalate, di marmo (Lanciani 1897; il numero nell'OCR è illeggibile: «-'iG») | L |

### Rovina
- Hülsen 1928: all'inizio del IX secolo monaci greci si stabiliscono «in the deserted rooms of the Domus Augustiana»: quindi verso l'800-852 l'Augustana era deserta e in parte riusata da un monastero (San Cesario; vedi sezione 11). Il modello la dà «chiuso» dal 750: coerente; manca il monastero.

---

## 11. Stadio (hippodromus Palatii), San Cesario, il recinto ovale

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augustiana» (c): «hippodromus Palatii, as it is called in Acta S. Sebastiani»; «It is a long, narrow area, 160 metres long and 50 wide, the north-east end of which is straight (above it is a fountain, not a library as was previously thought) and the south-west curved»; «traces of the edgings of the paths, in white marble … and of a gutter in the same material outside the arcades»; «The arcades collapsed, and were restored by Septimius Severus, who built counterpilasters all along the outer wall to strengthen the vaults. After his restoration … there was no approach to the garden from the north-west, but only to the top of the arcades»; «On the south-east side is a huge semicircular exedra with a semi-dome»; «Repairs by Theodoric and Athalaric are vouched for by brick-stamps … Another porticus was built across the hippodromus from the north end of the exedra, and a wall parallel to this porticus, from the south end of the exedra, thus dividing the whole area into three parts. Within the southern division an elliptical enclosure was erected … The only entrance to the enclosure was at the south end, where two pedestals from the house of the Vestals were built into the doorway. Openings, somewhat over a metre in width, were made in the wall itself at regular intervals … It is probable that this enclosure was a vivarium»; i fusti di granito a terra «may belong to the church» di San Cesario.
- **Hülsen 1928**, p. 73-74: giardino a forma di stadio; «the arcade resting on stout pillars with engaged columns which surrounds the entire lower area dates from the time of Septimius Severus. The upper platform of it was likewise at the level of the first story of the palace»; due fontane grandi a nord e a sud; l'ovale coi bolli di Teodorico e Atalarico; il piedistallo della Vestale Celia Claudiana (dopo il 382) all'ingresso sud; «Since the beginning of the ninth century A.D. a church has stood in the centre of the Hippodrome dedicated to Saint Caesarius, with a monastery for Greek monks».
- **Lanciani 1897**, pp. 172-176: «the measure of 160 metres»; «The lower arcades of the portico rest on half columns coated with slabs of portasanta»; quando fu costruito l'ovale «the floor of the Xystus was already covered with a bed of rubbish from two to three feet thick»; le fondazioni dell'ovale sono fatte «of pieces of cipollino columns, belonging to the second floor of the portico»; «the remains of the Imperial hexedra tower at the height of 120 feet».

### Immagini guardate
- Lanciani tav. 35 (`img\g35c.png`): lo stadio coi due colonnati, l'esedra a est, l'ovale «(42.10)»; riportato sul recinto ellittico OSM (way 131704007, centro (14,37; 56,93) del rettangolo minimo, 57,8 x 13,4 m).
- OSM: relazione 1805355 «Stadio Palatino», rettangolo minimo 167,8 x 69,8 m, lato lungo a 49°, centro (18,64; 55,50) (contorno che comprende l'esedra); nodo «esedra» (20,33; 57,14).
- Pianta di Cassius: S e Tr.
- **Deglane 1888, tav. 23** (riportata: sezione 23; ritaglio `img\deg-stadio.jpg`): pilastri del portico su tutti e due i lati lunghi e sulla curva, esedra con le scale ai lati, l'ovale tardo disegnato intero (56,6 x 29,6 m, centro (15,99; 57,92)) con un piccolo corpo a «D» dentro, verso la curva (la fontana sud?), una fila di pilastri di traverso a nord dell'ovale, a circa 33 m dalla sua punta (il portico teodoriciano di Platner?). Disegnati in nero diverso «postérieurs à l'époque flavienne»: la legenda separa i rifacimenti.

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| misure | 160 x 50 m | 160 x 50 (Platner), 160 (Lanciani) | L |
| arcate del lato basso | due ordini di arcate | pilastri con semicolonne rivestiti di portasanta (Lanciani), di Settimio Severo (Hülsen, Platner); sopra una terrazza al livello del primo piano del palazzo | L |
| secondo ordine | — | colonne di cipollino (Lanciani: pezzi nelle fondazioni dell'ovale) | L |
| esedra | sì | a est, con semicupola, alta 120 piedi (36,6 m) (Lanciani) | L |
| fontane | due | a nord e a sud (Hülsen 1928) | L |
| giardino | sabbia (giro 4c: «stadio verde acceso» nelle catture dell'utente) | giardino con vialetti bordati di marmo bianco e una gronda di marmo (Platner) | L |
| età di Teodorico | — | un portico di traverso dal capo nord dell'esedra e un muro dal capo sud: l'area in tre parti; nella parte sud l'ovale (vivarium?), muri alti 1 m su macerie, aperture di poco più di un metro, ingresso a sud con due piedistalli delle Vestali; il pavimento già coperto da 60-90 cm di macerie | L |
| San Cesario | non c'è | chiesa al centro dell'ippodromo dall'inizio del IX secolo, monastero di monaci greci nelle stanze dell'Augustana (Hülsen 1928); fusti di granito a terra forse della chiesa (Platner). Forma: nessuna fonte. Anno: «beginning of the ninth century» → nel modello dall'800 circa (scelta) | L (data), S (forma) |

### Rovina
- Severo restaura dopo un crollo (Platner); Teodorico e Atalarico riparano (bolli); dal VI secolo il pavimento è sotto le macerie (Lanciani); dal IX secolo la chiesa di San Cesario. Oggi le arcate e l'esedra sono in piedi (quindi nell'852 c'erano).

---

## 12. Parte di Severo, terme, terme di Massenzio

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augustiana» (d): «To the south-east of the stadium is a fourth division of the palace; the substructions … belong to the period of Domitian …, while the superstructure (thermae) was in the main the work of Septimius Severus, who also erected at a slightly later period the huge arched substructions which still tower over the valley of the circus Maximus, and which must have once extended a considerable distance further, right to the edge of the circus itself»; «Of the superstructure, which must have had a somewhat fantastic plan … but little is left. The so-called tower of Theodoric is a circular latrine»; il palco imperiale per il Circo: «quite uncertain».
- **Hülsen 1928**, p. 74-75: «A street probably ran in early times from the south corner of the hill down into the valley between the Palatine and the Caelian, and Severus bridged it over with great arcades as in the case of the Clivus Victoriae»; «The ground floor of this building of Severus corresponded to the level of the upper story of the Domus Augustiana»; «the ruins of the lofty stairway»; «the foundation walls of a great hall (triclinium?) which opens far out to the east»; il «Belvedere».
- **Lanciani 1897**, p. 180-183: le «Aedes Severianae» «must have covered an area of 24,500 square metres, and must have reached the height of fifty metres above the pavement of the streets which inclosed them on two sides»; dal belvedere «he is only level with the ground floor of the palace, which rose from twenty-five to thirty metres above his head».
- **Cronografo del 354** (citato da Jordan e Hülsen 1907, nota 151): «Maxentius thermas in Palatio fecit»; Jordan e Hülsen: «Die Localität ist nicht zu ermitteln».

### Immagini guardate
- OSM: «Terme Severiane» (relazione 1805359: (20,75; 62,58), 77,3 x 96,4 m, lato a 46°), «Arcate severiane» (1861910: (20,48; 68,07), 79,5 x 40,2 m), «Terme di Massenzio» (1861912: (15,56; 65,68), 48,0 x 39,2 m), nodo «Domus Severiana» (16,57; 64,54).
- EB1911 (Richter): «Buildings of Septimius Severus» verso il Settizodio, e l'«Aqua Claudia» che arriva da est.
- Lanciani 1897, p. 185: l'acquedotto Claudio fino al Palatino, «four lines of arcades, measured at least 425 metres in length and 42 metres in height».

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| piattaforma ad arcate | 74 x 166 m (schema) | OSM: arcate 79,5 x 40,2 m a (20,48; 68,07); terme 77,3 x 96,4 m a (20,75; 62,58) | OSM |
| altezza | — | 50 m sopra le strade su due lati; il palazzo 25-30 m sopra il belvedere (Lanciani) | L |
| terme di Massenzio | non ci sono | OSM le segna a (15,56; 65,68), 48 x 39 m, fra l'esedra dello stadio e il pendio; la fonte antica non dà il posto | OSM (nome moderno), L (esistenza) |
| strada sotto le arcate | — | «probably» una via dall'angolo sud verso la valle fra Palatino e Celio, scavalcata dalle arcate (Hülsen 1928) | L («probably») |

### Rovina
- Oggi le arcate sono in piedi («still tower over the valley», Platner): nell'852 c'erano.

---

## 13. Settizodio

Già rifatto il 6 dicembre (giro «Palatino con le piante»). Fonti nuove trovate oggi:
- **Hülsen 1928**, p. 75-76: «a showy three-story façade with colonnades of white and colored marble without any rooms … behind it»; «a large basin into which streams of water poured from three niches»; «Even at the close of the eighth century and the beginning of the ninth, the structure still stood in almost perfect condition»; più tardi fortezza dei Frangipane, «de Septisolio»; demolito sotto Sisto V nel 1586 (altre fonti 1588-89).
- **Jordan e Hülsen 1907**, p. 110: nelle rovine del Settizodio la chiesa di «S. Lucia in Septemsolio»; Hülsen 1928, p. 77: Santa Lucia «beside the Septizonium, from the eighth century».
- **Lanciani 1897**, p. 181-183: «The Septizonium was already in a ruinous condition at the end» (dell'VIII secolo; frase già nel progetto: «two fifths of it had already collapsed in the eighth century»).
- Quindi le fonti divergono per l'800 (Lanciani: due quinti caduti; Hülsen 1928: quasi intatto); il modello segue Lanciani dal 780: dirlo (già in scheda). Manca **Santa Lucia in Septisolio** (VIII secolo, Hülsen 1928), forma ignota.
- Centro: sulla tav. 35 circa 26 m più a est-sud-est del modello (riserva già scritta).

---

## 14. Paedagogium

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augustiana» (a): «Halfway down the hill, and built against it, is a group of chambers of the same period with a semicircular exedra in the centre, in front of which is a row of columns. Below the line of columns the excavations have not been completed»; graffiti «exit de paedagogio»; forse per i custodi delle vesti imperiali.
- **Hülsen 1928**, p. 72: «an elongated court with a colonnade along the north side; several rooms and chambers adjoin the colonnade, of which the rear room abuts directly on the hill»; il graffito di Alessameno.
- **Lanciani 1897**, p. 185-187: Paedagogium e Domus Gelotiana come «two parts of the same edifice».

### Immagini guardate
- Lanciani 1897, fig. 70 (archive.org `cu31924028273997`, pagina n226, `dl\ia\lan-n226.jpg`): il Paedagogium in alto, con una fila di dieci colonne davanti, sotto la Domus Gelotiana con atrio e tablino fino alla via dei Cerchi n. 45. Senza scala.
- EB1911 (Richter): «Paedagogium» sotto la Flavia, a metà pendio; «Domus Gelotiana» più in basso, sulla via dei Cerchi.
- OSM: «Pedagogio» (relazione 1805350: (1,69; 53,88), 45,5 x 59,1 m, lato a 39°); «Schola Praeconum» (1805353: (-0,92; 56,03), 41,5 x 15,0 m).
- Immagine 3 dell'utente (pendio di Sant'Anastasia e Paedagogium).

### Per chi costruisce
| Voce | Modello (blocco dei fianchi, riga 5001) | Fonte | Certezza |
|---|---|---|---|
| posto | punto scelto (-0,2; 53,7), cella libera più vicina | OSM (1,69; 53,88) | OSM: spostare di 19 m verso est |
| forma | corpo lungo con un portico di sei colonne verso il Circo | cortile lungo con colonnato sul lato nord (cioè verso il colle), stanze attorno, esedra semicircolare al centro con una fila di colonne davanti; il fondo appoggiato al colle (Platner, Hülsen 1928); Lanciani disegna dieci colonne | L |

---

## 15. Domus Gelotiana e la casa sotto il Paedagogium (Schola Praeconum)

### Fonti scritte lette
- **Lanciani 1897**, p. 185-187: la Gelotiana comprata da Caligula per vedere le corse; «adjoined the Circus and the Carceres»; due parti: verso il Circo (entrata dalla via dei Cerchi 45) «vestibule, the atrium, the tablinum, and the triclinium», e quella interna (il Paedagogium); nel triclinio figure di servitori alte 1,60-1,80 m.
- **Jordan e Hülsen 1907**, nota 111: identificare la Gelotiana con un resto esistente (come Lanciani) «ist unmöglich»; Svetonio, Caligula 18: «cum e Gelotiana apparatum circi prospicientem …».
- **Platner e Ashby**: «Still lower down the hill is a private house at a different orientation, belonging to the Severan period or a little later, containing some interesting paintings … It cannot be identified with the Domus Gelotiana».

### Per chi costruisce
- Una casa d'età severiana con orientamento diverso, sotto il Paedagogium, verso la via dei Cerchi: OSM «Schola Praeconum» (-0,92; 56,03), 41,5 x 15 m, lato lungo a 29°. Forma: S. Nome in pagina: non «Gelotiana» (le fonti non concordano), ma «casa sotto il Paedagogium».

---

## 16. Vigna Barberini col tempio (Elagabalium, poi Giove Ultore?)

### Fonti scritte lette
- **Platner e Ashby**, «Domus Augustiana» (e): «the huge rectangular platform supported by terrace walls, which occupies the east angle of the Palatine … seems to be that of a garden; and its construction is probably due to Domitian, though brick-stamps of Hadrian have been found»; «Others place here the temple of Jupiter Ultor … or the temple of Apollo».
- **Platner e Ashby**, «Elagabalus, templum» (pagina `Templum_Elagabali.html`, letta): «erected on the Palatine close to the imperial palace … dedicated in 221 … survived the death of Elagabalus for some time …, but was afterwards destroyed by fire …, presumably before the date of the Notitia, in which the temple is not mentioned».
- **Jordan e Hülsen 1907**, nota 147: «Elagabalum in Palatino monte iuxta aedes imperatorias consecravit eique templum fecit» (Historia Augusta, Elag. 3, 4); distrutto da un incendio «ungewiss, wann».
- **Platner e Ashby**, «Domus Augustiana»: la chiesa di Santa Maria (oggi San Sebastiano) in Pallara «with paintings of 970».
- Persée (titoli e riassunti, testo NON letto: altcha): Villedieu, CRAI 1995, «Constructions impériales mises au jour à l'angle nord-est du Palatin»; Chausson, MEFRA 1995, «Vel Iovi vel Soli: quatre études autour de la Vigna Barberini (191-354)»; Royo, MEFRA 1986, «Topographie ancienne et fouilles sur la Vigna Barberini»; rapporti annuali in MEFRA 1986-2007.

### Immagini guardate
| Immagine | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| «Elagabalium - pianta.svg» (Commons, pubblico dominio, 2009; `img\cm-elagabalium.jpg`) | schema senza scala né nord: recinto colonnato (8 x 12 colonne), tempio con la cella a pilastri e colonne interne, la chiesa di San Sebastiano tratteggiata | schema | NON per misure |
| Immagine 5 dell'utente | pianta di scavo della Vigna Barberini con barra 0-100 m e nord: il recinto con i portici, il tempio con la cella a lesene, «Settore A», «Settore B» | scavi dell'École française (forse Villedieu) | utile; non citabile senza la fonte |
| OSM | «Vigna Barberini» (relazione 1854241: (27,56; 34,83), 141 x 181 m, lato a 69°); «Elagabalium» (relazione 1836975: (29,81; 32,98), 43,3 x 46,4 m); «San Sebastiano al Palatino» (1836976) | oggi | posizione |
| EB1911 (Richter) | «Vigna Barberini», «Site of Temple of Apollo» (tesi di Hülsen) | 1911 | solo per i nomi |

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| piattaforma | nulla (piano del colle) | 141 x 181 m su muri di sostegno, a giardino (Platner; OSM) | L, OSM |
| tempio | non c'è | centro (29,81; 32,98), circa 43 x 46 m col recinto interno (OSM); dedicato nel 221, bruciato prima del IV secolo (Platner) | L, OSM |
| stato | — | nel 235 in piedi (forse ridedicato a Giove Ultore da Alessandro Severo: Chausson, non letto); bruciato «presumably before» la Notitia: nel modello rovina dal 300 circa (scelta) | L |

---

## 17. Arco «di Domiziano» e clivo Palatino

### Fonti scritte lette
- **Platner e Ashby**, «Clivus Palatinus» (pagina `cliva.html`): «the road ascending to the Palatine from the Sacra Via near the Arch of Titus»; pavimento di Silla «at about 29 metres above sea-level», di Augusto un poco più alto, «That of Nero was slightly higher again and was about 17 m. wide»; «the arcade of Nero ran up as far as the arch attributed to Domitian by Boni, and by her [Van Deman] to Augustus».
- La voce «Arcus Domitiani (1)» non è stata raggiunta (nomi provati: `Arcus_Domitiani.html`: «not found»).

### Immagini guardate
- OSM: tratti «Clivus Palatino» (file `ricpal\dati\vie-osm-palatino.json`): dal capo presso l'arco di Tito (26,68; 20,10) a (25,20; 21,82), poi (24,51; 22,92), (23,15; 26,36); scale moderne fino a (13,06; 25,78).
- Modello: via 38 `[[25.2,21.8],[24.5,22.9],[23.1,26.4],[21.2,29.4],[18.5,31],[13.5,31.3]]`: segue OSM nel primo tratto.

### Per chi costruisce
| Voce | Modello | Fonte | Certezza |
|---|---|---|---|
| larghezza del clivo | via 38 | 17 m al tempo di Nerone, con un portico («arcade of Nero») lungo il clivo | L |
| arco in cima | non c'è | un arco «attributed to Domitian by Boni» in cima al portico; posto esatto non letto | L (esistenza), posto: buco |

---

## 18. Nova Via

### Fonti scritte lette
- **Platner e Ashby**, «Nova Via» (pagina `Nova_Via.html`, letta): comincia all'angolo nord-est del Palatino presso Giove Statore, corre lungo il fianco nord fino all'angolo nord-ovest; «Its pavement lies at 23.40 metres above sea-level behind the atrium Vestae and at 32.30 metres at its junction with the clivus Palatinus»; all'angolo nord-ovest «the straight line of the Nova via is blocked completely by the large hall belonging to the complex of buildings between the bibliotheca Augusti and the lacus Iuturnae …, but it is connected with the clivus Victoriae above and the forum below by a flight of steps and an inclined way»; le sostruzioni del palazzo «now span the street».
- Persée: Morganti e Tomei, «Ancora sulla via Nova», MEFRA 103-2, 1991, pp. 551-574 (testo NON letto: altcha).

### Immagini guardate
- OSM: tratti «Via Nova» da (5,88; 13,39) a (25,20; 21,82) (file `vie-osm-palatino.json`). Modello: via 19 `[[26.4,20.2],[25,22],[17,18],[12,16],[6,13]]`: segue OSM.

### Per chi costruisce
- Serlorenzi e altri 2016 (sezione 1, CC BY 4.0): sul lato sud della via, dal clivo Palatino verso ovest, un edificio di quattro vani aperti sul clivo (età severiana su fondazioni domizianee), una rampa, un secondo edificio con tre grandi vani aperti sulla via molto più in alto del basolato, una seconda rampa, sette vani su due piani rialzati di un piano in età severiana con contrafforti a scarpa e ballatoi, una terza scala raggiunta sotto un arco che scavalca la via, poi l'isolato adrianeo di due edifici (otto vani a terra nel secondo) fino alle «Scalae Graecae»; cinque archi di contrasto attraversano la via presso la casa delle Vestali. Fig. 2 e fig. 3 (sezione 1) danno il prospetto con la barra.
- Quote: 23,40 m sul mare dietro l'atrio di Vesta, 32,30 m all'incrocio col clivo Palatino (L). Le sostruzioni della Tiberiana e della rampa scavalcano la via (L): coperta a tratti, come il clivo della Vittoria. Al capo ovest scale e rampa verso il clivo della Vittoria e verso il Foro (L).

---

## 19. Fianchi del colle

### Fonti scritte lette
- Platner e Ashby, «Domus Augustiana»: Paedagogium «Halfway down the hill»; la casa severiana «Still lower down the hill»; «Below the summit of the hill on the south-east slope are remains» (già nel progetto).
- Hülsen 1928, p. 72: «The declivity of the hill to the south of the three rooms is still covered with rubbish».
- Jordan e Hülsen 1907, p. 108 e nota 152: nella Notitia la regione X ha «20 vici, 89 domus, 2642 (oder 2742) insulae»: all'inizio del IV secolo, oltre ai palazzi e ai santuari, case private occupavano ancora «einen beträchtlichen Raum» sul colle.
- Lanciani 1897, p. 145-146: la Tiberiana «towered above the valley of the Velabrum at the height of 50 metres»; la Domus Gaiana «The front of the palace opened on the Nova Via, towering above its pavement to the height of 150 feet».
- Lanciani 1897, fig. 54 (pianta della Tiberiana e della Domus Gaiana «From Rosa's map of 1870», `dl\ia\lan-n186.jpg`, senza scala, nord in basso a destra): fra la Tiberiana e la Magna Mater una «Street» con una «Row of cells» lungo il lato sud-ovest della Tiberiana; la Domus Gaiana a nord, verso il Foro, con le celle «K» e una scala; il clivo della Vittoria attorno ai lati nord-ovest e nord-est; «Cryptoporticus» e «Forum Palatinum» a sud-est.

### Per chi costruisce
- I fianchi verso il Circo e il Velabro restano «schema» anche dopo questa ricerca: le fonti dicono che c'erano case private (Notitia) e sostruzioni, e che sotto il palazzo il pendio era coperto di macerie già nel 1928, non come erano fatte. Le piante dell'utente 3 e 8 (pendio di Sant'Anastasia; settori 7-17) danno la disposizione dei resti: non citabili.
- Sul fianco ovest: Sant'Anastasia (dal IV secolo, Hülsen 1928, p. 77), San Teodoro (VI secolo), il Lupercale (posto discusso), la casa sotto il Paedagogium (sezione 15).

---

## 20. Santa Maria Antiqua, episcopio di Giovanni VII, casa del «cura palatii»

### Fonti scritte lette
- **Jordan e Hülsen 1907**, p. 109-110 e nota 157: Santa Maria Antiqua dentro la «biblioteca» del tempio del Divo Augusto «schon im siebenten Jahrhundert»; «über ihr auf der Höhe der Domus Tiberiana erhob sich das feste Haus des byzantinischen 'Cura Palatii'»; l'epitaffio di Platone «cura palatii urbis Romae» (morto nel 687) in Sant'Anastasia: «post ergo multiplices quos prisca Palatia Romae praestiterant curas longo refecta gradu», che De Rossi riferisce alla «grosse Treppe von der Nordspitze des Hügels zum Forum», dove si sono trovati mattoni col bollo «+IOHANN»; Giovanni VII, figlio di Platone, «sich ein episcopium super ecclesiam S. Mariae Antiquae erbaute» (Liber Pontificalis, Duchesne I, p. 385).
- **Hülsen 1928**, p. 77: Giovanni VII «built himself a bishop's palace (Episcopium) near the north corner, above the church of S. Maria Antiqua, that is, within the territory of the Domus Tiberiana».

### Per chi costruisce
- Dal 705-707 (pontificato di Giovanni VII) un episcopio sul ciglio nord della Tiberiana, sopra Santa Maria Antiqua (2,21; 17,59 OSM), e la grande scala restaurata da Platone (prima del 687) dall'angolo nord al Foro. Forma: S. Fine: nessuna fonte letta (Santa Maria Antiqua finisce nell'848 nel modello).

---

## 21. Le altre chiese del colle nel 235-852 (da Hülsen 1928 e Jordan e Hülsen 1907)

| Chiesa | Data | Posto | Nel modello |
|---|---|---|---|
| Sant'Anastasia | «standing as early as the fourth century» | piede dell'angolo ovest (OSM (-7,96; 49,44)) | c'è (`CHIESE`) |
| San Teodoro | VI secolo (rotonda, forse battistero) | piede nord-ovest | c'è |
| Santa Maria Antiqua | VI-VII secolo | sotto l'angolo nord | c'è |
| Santa Lucia in Septisolio | VIII secolo | nel Settizodio | manca |
| San Cesario in Palatio | inizio del IX secolo | al centro dello stadio, monastero nell'Augustana | manca |
| Santa Maria in Pallara (San Sebastiano) | «not long before the year 1000» (Hülsen 1928) | Vigna Barberini | fuori periodo: non metterla |

---

## 22. Ricerche fatte, posto per posto (con quali parole)

1. **Ciò che il progetto ha già.** Riletti: `consegna-palatino-quater.md`, le voci di `CLAUDE.md` sul Palatino, la sezione «Piante del Palatino» di `src/testi/fonti-recuperate.md`, le sezioni sul Palatino di `src/testi/topografia-fonti.md`, le riserve 294-299, 620, 732-747. Riguardate le immagini già scaricate: Krause 1987 (`libri\k781`…`k798`), la pianta di Hülsen (`libri\h116.jpg`), le tavole 29 e 35 di Lanciani (`gpal3\dl\lan29`, `lan35`), le tredici immagini dell'utente e le quattro catture del 7 dicembre.
2. **archive.org.**
   - Ricerca per autore e titolo (`advancedsearch.php`): «Lanciani ruins excavations», «Lanciani forma urbis», «Huelsen forum palatine», «Hülsen Septizonium», «Jordan Topographie Stadt Rom», «Richter Topographie», «Haugwitz Palatin», «Marucchi Forum Palatin», «Bianchini palazzo de' Cesari», «Canina edifizj», «Lugli centro monumentale», «Deglane», «palais des Césars», «gazette archéologique».
   - Trovati e LETTI nel testo: Lanciani 1897 (`cu31924028273997`, pp. 106-190, e le figure 54 e 70 guardate come pagine, fogli n186 e n226), Hülsen 1928 (`forum-and-the-palatine-the-huelsen-christian`, pp. 60-78), Jordan e Hülsen 1907 (`bub_gb_-d0_AAAAYAAJ`, pp. 29-111), Deglane 1888 in *Gazette archéologique* XIII (`in.ernet.dli.2015.105142`, pp. 124-160: vedi sezione 23).
   - Trovati e NON letti per il tempo: Haugwitz 1901 (`derpalatinseine00hauggoog`), Marucchi 1902 (`leforumromainet00marugoog`), Hülsen, *Das Septizonium* 1886 (`dasseptizoniumde00huls`, già usato dal giro precedente), Bianchini 1738 (`gri_33125008455251`: le sue tavole sono su Commons, guardate), Canina 1847 (carte della raccolta David Rumsey), Lugli 1958 (`romanforumpalati0000gius`: solo in prestito).
   - Ricerca dentro il testo: fatta con `grep` sui `_djvu.txt` scaricati («Tiberius», «Gaiana», «Clivus Victoriae», «Hippodrom», «Caesarius», «Septizonium», «Elagabal», «Gelotiana», «Paedagogium», «Severus», «Erdbeben», «Palatin»), non col servizio `fulltext/inside.php`.
3. **LacusCurtius** (Platner e Ashby): letti «Domus Augustiana», «Domus Tiberiana», «Domus Augusti», «Domus Gelotiana» (in «Domus Augustiana»), «Clivus Victoriae», «Clivus Palatinus» (`cliva.html`), «Nova Via», «Area Palatina», «Scalae Caci», «Casa Romuli», «Magna Mater», «Apollo Palatinus», «Victoria», «Elagabalus, templum» (`Templum_Elagabali.html`), «Viae» (`viae.html`). Non trovati coi nomi provati: «Arcus Domitiani» (1), «Pons Caligulae». *Pagan and Christian Rome* non riletto.
4. **Biblioteche digitali.**
   - Persée (ricerca nel sito; pagine dei risultati lette, PDF e testi protetti dalla verifica «altcha»: NON aggirata). Parole: «Palatin», «Palatino», «Domus Tiberiana», «Vigna Barberini», «via Nova», «Domus Augustana», «Paedagogium», «Septizodium», «criptoportico», «Deglane». Trovati (titoli e riassunti): Morganti e Tomei 1991; Tomei 1992; Royo 1986, 1994, 1999 (BEFAR 303); Romanelli 1973; Villedieu 1994, 1995, 2006, 2007; Chausson 1995; Severini 2000; Bukowiecki 2014; Pannuzi 1991; Augenti 1996 (recensione). Krause 1987 era già scaricato.
   - Persée, seconda passata: «Vigna Barberini», «giardini antichi del Palatino», «Royo Domus imperatoriae», «criptoportico del Palatino», «Domus Augustana»: trovati in più Tomei 2000 (arco di Ottavio e portico delle Danaidi), i rapporti annuali della Vigna Barberini 1986-2007, Severini 2000, Royo 1994, la recensione di Augenti 1996 (indirizzi nella coda (a)).
   - Heidelberg: provati tre indirizzi di ricerca (`/de/suche?q=Palatin`, `/cgi-bin/digi-suche.cgi?q=Palatin`, `/diglit/search?q=Palatin`): 404 e 500. Coda (a).
   - archive.org, seconda passata: «title:(Palatin)» e «title:(Palatino)» fra il 1800 e il 1960, «creator:(Canina) AND title:(edifizj)», «creator:(Haugwitz)»: trovati e guardati l'album di Rosa del 1869 (`32862204.5243.emory.edu`) e la *Gazette archéologique* 1888 con Deglane (sezione 23); trovati e non aperti *I monumenti del Foro e del Palatino* (1920, `misc-pc-0244-0263`), *Le Mont Palatin* (1874, `4626113`), *Römische Ausgrabungen im letzten Decennium … Der Palatin* (1870, `11731962bsb`), Marucchi, *Guide du Forum romain et du Palatin* (1911, `guideduforumroma00mara`), e le quindici tavole di Canina 1847 della raccolta Rumsey (`dr_tav-…-pianta-topografica-della-parte-media-di-roma-antica…`).
   - Parco archeologico del Colosseo: letta la pagina «Domus Tiberiana» e guardate due fotografie (sezione 1).
   - Gallica, e-rara, Monaco, Internet Culturale, Getty, HathiTrust, Google Libri, Arachne, iDAI, JSTOR, FOLD&R, Academia: NON battuti (coda (a)).
5. **Wikimedia Commons** (API, `categorymembers` e `imageinfo`): categorie «Palatine Hill», «Maps of the Palatine Hill», «Domus Tiberiana», «Domus Augustana», «Domus Flavia», «Temple of Apollo Palatinus», «Elagabalium», «Septizodium», «Scalae Caci», «Plans of ancient Rome»; ricerca per nome «Rosa Palatino pianta», «Pietro Rosa Palatin plan», «Plan des fouilles Palatin» (nulla). Categorie NON elencate: «Stadium of Domitian (Palatine)», «Domus Severiana», «Casa Romuli», «Clivus Victoriae», «Paedagogium».
6. **Siti di studiosi e del Parco**: Parco archeologico del Colosseo, pagina «Domus Tiberiana» (letta) e ricerca «tiberiana» nel sito; Stanford Forma Urbis (403 ai programmi), Digital Augustan Rome e Cottbus/DAI NON battuti: coda (a).
7. **OpenStreetMap** (interfaccia 0.6; file `ricpal\dati\`): contorni di Tiberiana, casa di Livia, casa di Augusto, Apollo, Magna Mater, Flavia, Augustana, stadio, ovale, fontana del labirinto, Paedagogium, Schola Praeconum, terme severiane, arcate severiane, terme di Massenzio, Vigna Barberini, Elagabalium, criptoportico neroniano, Santa Maria Antiqua, Sant'Anastasia, San Sebastiano; tratti «Clivus Victoriae», «Clivus Palatino», «Via Nova» (`vie-osm-palatino.json`).

---

## 23. Deglane 1888: «Le palais des Césars au mont Palatin»

- **Fonte**: H. Deglane, «Le palais des Césars au mont Palatin», *Gazette archéologique* XIII (1888), pp. 124-130 e 145-160 circa, tavole 21-23 (archive.org `in.ernet.dli.2015.105142`, testo `_djvu.txt` e pagine guardate come immagini, fogli n130-n160). È l'«envoi» di Deglane da Villa Medici: rilievo e restauro della parte centrale del colle (casa di Augusto, Apollo, Flavia, stadio, Paedagogium).
- Frasi utili (p. 124-126): il clivo Palatino «encore très visible actuellement avec ses grands polygones de lave striée, dont quelques-uns atteignent 2 mètres»; a nord dello stadio, nel convento di San Bonaventura, «les restes d'une grande abside décorée de niches», che Deglane fa la biblioteca di Apollo (identificazione superata); «Sur le côté du stade, près des bains, aboutit l'aqueduc de Claude, dont deux piles subsistent encore»; per la casa di Augusto nella villa Mills Deglane usa i rilievi di Piranesi, che controlla sulle tre sale sotterranee: «nous a conduit à conclure à l'exactitude probable de l'ensemble du plan de cet auteur».
- Le identificazioni (Giove Vincitore sul podio di Apollo, «maison de Germanicus», biblioteca di Apollo a San Bonaventura, «Pulvinar» sotto il Paedagogium) sono dell'Ottocento e in parte superate: valgono i muri, non i nomi.

### Le tavole, trovate in fondo al volume (fogli n435-n455) e guardate
| Tavola (foglio) | Che cosa mostra | Stato | Che cosa vale |
|---|---|---|---|
| **Tav. 23, «Rome, Mont Palatin, Palais des Césars. État actuel des fouilles MDCCCLXXXV», «relevés de M. Deglane»** (foglio n440, scaricato a 3033 x 3764 px: `ricpal\dl\varie\deg440.jpg`; ridotta `img\deg440-tutta.jpg`; ritagli `img\deg-oval.jpg`, `deg-peri.jpg`, `deg-apollo.jpg`, `deg-stadio.jpg`, `deg-scala.jpg`) | pianta dei resti del 1885 dalla Tiberiana allo stadio, con legenda a tre neri: «Constructions antiques existant à la fin du règne des Flaviens», «Constructions antiques postérieures à l'époque flavienne», «Constructions modernes»; Flavia («Palais de Domitien», Aula Regia, basilica, larario, peristilio, triclinio col ninfeo ovale ovest), «Temple de Jupiter Vainqueur» (= Apollo, tratteggiato), «Bibliothèque», «Académie» (le due aule absidate), villa Mills sopra l'Augustana, stadio coi pilastri del portico e l'esedra, l'ovale tardo, «Thermes», «Aqueduc de Claude» con due pile, «Constructions de Septime Sévère», «Pedagogium» con la fila di stanze, «Pulvinar» più in basso, «Temple de Jupiter Stator» e la via verso l'arco di Tito | resti del 1885 (prima degli scavi dell'Augustana del Novecento) | **pianta con scala: riportata sulla scena** (sotto). È l'unica pianta trovata che separa col colore ciò che è flavio da ciò che è più tardo: utile per la rovina e per i rifacimenti severiani e tardi dello stadio |
| **Tav. 21, «Plans de la maison d'Auguste d'après Piranèse 1787»** (foglio n435, `dl\varie\deg435.jpg`, ridotta `img\deg435-tutta.jpg`) | due piante, «Plan de l'étage inférieur» e «Plan de l'étage supérieur», di ciò che oggi si chiama Domus Augustana (Deglane la crede la casa di Augusto): al piano basso la facciata curva verso il Circo, il cortile quadrato con la vasca e il peristilio, le sale a croce e ottagone sul lato verso il colle, le due file di stanze ai fianchi; al piano alto il peristilio con la vasca e i tempietti, le sale. NOTA della tavola: dove le due piante non dicono come Piranesi le aveva viste, lo ha disegnato Deglane | rilievo dei Piranesi (la tavola dice 1787; Lanciani lega i rilievi agli scavi dell'abate Rancoureuil del 1775, che distrussero ciò che trovavano) controllato da Deglane sulle tre sale sotterranee | la pianta più completa trovata del **cortile basso e delle sale attorno** (punto 3 della consegna di costruzione): disposizione buona; misure da prendere solo dopo averla riportata (non fatto: è girata di 90° e la scala non è stata letta) |
| **Tav. 22 (stampata «Pl. 30»?), «Plan restauré du palais des Flaviens», «dessin de M. Deglane»** (foglio n455, `dl\varie\deg455.jpg`, ridotta `img\deg455-tutta.jpg`) con barra 0-100 m | restauro dell'intero centro: Flavia con «Basilica», «Tablinum», «Lararium», «Peristylium», «Triclinium» coi due ninfei ovali; «Domus Augustana» con il cortile e le esedre; stadio con l'esedra e le «Thermae»; «Pedagogium» col portico; Apollo, «Sacrum Vestae», «Atrium Vestae», «Bibliotheca Apollinis»; «Domus Tiberiana», «Domus Gelotiana», «Domus Germanici», «Aedes Iovis Victoris» | restauro di Deglane, 1886 | NON per le misure né per i nomi; utile come idea di come si chiudevano i cortili e i portici fra Flavia, Augustana e stadio |

**Riporto della tav. 23.** La tavola ha una barra («Échelle»), ma nella scansione è sotto la legenda e illeggibile (`img\deg-scala.jpg`): la scala si è presa dallo stadio. Larghezza dello stadio fra i muri esterni 2070-2490 px = 420 px per 50 m (Platner) → 8,40 px/m; lunghezza dal lato diritto (y 1370) al fondo curvo (y 2730) = 1360 px per 160 m → 8,50 px/m; usata **8,45 px/m**. Rotazione: l'asse dello stadio è verticale nella tavola, col lato diritto in alto; sulla scena il lato lungo del contorno OSM (relazione 1805355) sta a 49° da est verso nord, quindi l'alto della tavola guarda a 41° a est del nord. Traslazione: il centro del rettangolo stadio-più-esedra della tavola (2355, 2050) sul centro del rettangolo minimo OSM (18,64; 55,50). Formule nello script `ricpal\script\deg.py`. Controlli, senza averli usati per il riporto:

| Punto | Tavola (px) | Sulla scena | Contorno OSM o altra pianta | Scarto |
|---|---|---|---|---|
| tempio di Apollo («Jupiter Vainqueur»), centro del rettangolo tratteggiato | (620, 1960) | (3,84; 41,23) | OSM way 132881964 (3,20; 41,17) | 6,4 m |
| Paedagogium, centro della fila di stanze | (1200, 2830) | (2,27; 53,50) | OSM relazione 1805350 (1,69; 53,88) | 6,9 m |
| «Bibliothèque» e «Académie» (aule absidate) | (1050, 2420) | (4,11; 48,67) | pianta di Cassius (3,1-3,8; 48,0-50,7) | dentro |

Incertezza: **circa 7 m**. Punti utili letti sulla tavola riportata: centro dell'ovale tardo (2320, 2351) → (15,99; 57,92), lungo 478 px = 56,6 m e largo 250 px = 29,6 m (il contorno OSM way 131704007, 57,8 x 13,4 m, è metà dell'ellisse: il suo centro non è il centro dell'ovale); esedra dello stadio, centro della curva (2505, 1970) → (20,60; 55,95), raggio circa 16 m; «Pulvinar» di Deglane (1130, 3092) → (-0,39; 55,30): è il corpo che OSM chiama «Schola Praeconum» (sezione 15); la «Bibliothèque d'Apollon» a San Bonaventura (2250, 1150) → (24,69; 46,65): l'abside a nicchie a nord-est dello stadio, d'età augustea per Deglane (che cosa fosse secondo gli studi di oggi: non letto; nel modello non c'è).

---

## 24. Aggiunte della sessione principale: sei articoli di Persée letti nel pannello del browser (7 dicembre 2026)

Come si leggono: la verifica «altcha» protegge solo lo scaricamento del PDF (non toccata). Il testo e le pagine si vedono nel lettore della pagina dell'articolo; le pagine come immagini si prendono anche con una richiesta semplice: `https://www.persee.fr/renderPage/<documento>/<pagina>_1400.jpg` (la pagina è l'`id` dei `div.page`, per esempio `crai_0065-0536_1995_num_139_3_T1_0732_0000`). Le pagine con le piante sono salvate in `C:\Users\angri\AppData\Local\Temp\claude\s\505489822650\scratchpad\persee\` (nomi qui sotto). Dove queste fonti contraddicono le sezioni 1-23, vale QUESTA sezione.

### 24.1 Vigna Barberini e tempio (sostituisce la riga «stato» della sezione 16)
**F. Villedieu, «Constructions impériales mises au jour à l'angle nord-est du Palatin», CRAI 139-3, 1995, pp. 719-736** (`https://www.persee.fr/doc/crai_0065-0536_1995_num_139_3_15511`), letto per intero. È il rapporto di chi ha scavato.
- La terrazza: «une grande terrasse rectangulaire mesurant 150 m sur 110».
- Sotto Adriano, sul lato nord, sostruzioni: «un corps massif mesurant 40 m sur 100, et se dressant sur environ 20 m de hauteur du côté du Colisée»; la facciata è «parallèle au temple de Vénus et Rome» e allineata alle botteghe al piede della Domus Tiberiana: tutto il fronte nord del Palatino sopra il Foro è una facciata sola.
- Il complesso tardo (prima campagna 190-210/220, seconda 210/220-240): a ovest una piattaforma su sostruzioni voltate; «Au centre, la façade dessine un décrochement occupé par une entrée monumentale précédée par des escaliers»; «Au nord et au sud de la terrasse se dressaient de puissants portiques» (restano le fondazioni); a sud un muro separa la terrazza dalla Domus Augustana; a est una fondazione di stilobate «qui ne reçut jamais d'élévation»; davanti al portico sud «une aire certainement revêtue d'un dallage de marbre»; nella seconda campagna un portico anche a ovest, aree lastricate davanti a quel portico e al tempio, un viale sull'asse del passaggio verso l'Augustana; il giardino: «trois plates-bandes séparées par deux allées de terre battue», piante in mezze anfore.
- Chi: il tempio «pourrait être identifié à l'Heliogabalium transformé en temple de Jupiter Ultor par Sévère Alexandre»; non è certo che lo abbia costruito Elagabalo da nuovo.
- **Che fine fa**: «A la fin du IVe siècle l'ensemble monumental de la Vigna Barberini commence à être dépouillé de sa décoration … transformé en carrière … Peu après, sans doute, cet espace est utilisé comme nécropole. Les tombes, couvertes de tuiles en bâtière ou installées dans de simples fosses, sont nombreuses»; oggetti ostrogoti della prima metà del VI secolo; i blocchi e i marmi sono portati via nel Rinascimento. Quindi NON «bruciato prima della Notitia» (Platner 1929, senza scavo): nel modello in uso dal 235 (come tempio di Giove Ultore dal 222), spogliato dal 390 circa, tombe a cappuccina dal V-VI secolo; lo stilobate e i muri restano fino al Rinascimento (quindi nell'852 ci sono).
- Figure salvate e guardate: `v732.png` (fig. 8, pianta ricostruita delle due campagne, barra 0-20 m, nord: recinto rettangolare, tempio periptero su un grande basamento al centro, portici nord e sud, portico e ingresso a ovest lungo il clivo Palatino, aiuole a est del tempio); `v730.png` (fig. 7, il Palatino in età severiana, barra 0-200 m: in nero ciò che è severiano: il recinto della Vigna Barberini, tutta la fascia lungo il Circo dalla curva dell'Augustana alle terme, un corpo all'angolo nord della Tiberiana, la linea dell'acquedotto); `v728.png` (fig. 5, resti flavi e adrianei sulla pianta d'insieme). Da riportare sulla scena coi contorni di OpenStreetMap (sezione 16: «Vigna Barberini» (27,56; 34,83), «Elagabalium» (29,81; 32,98)).
**F. Chausson, «Vel Iovi vel Soli», MEFRA 107-2, 1995** (`…/mefr_0223-5102_1995_num_107_2_1906`), letto a passi: dopo il 222 «le temple du Palatin est redédié au dieu Jupiter Ultor»; la moneta di Severo Alessandro mostra il tempio con i portici attorno e «une porte monumentale, percée de trois baies», con cinque piccole sporgenze sopra gli archi (statue?); la statua di culto è un Giove seduto con la Vittoria.

### 24.2 Area di Apollo: il portico e l'arco (corregge le righe «portico» e «arco di Ottavio» della sezione 2)
**M. A. Tomei, «I resti dell'arco di Ottavio sul Palatino e il portico delle Danaidi», MEFRA 112-2, 2000, pp. 557-610** (`…/mefr_0223-5102_2000_num_112_2_9537`), letto nei passi che servono.
- I frammenti dell'arco (marmo lunense, semicolonne scanalate, conci, fregio con lettere di bronzo alte 19 cm) furono trovati da Rosa nell'Area Palatina, DIETRO il tempio, «a circa 20 metri di distanza dal basamento», e lì sono ancora.
- Tesi di Tomei (ipotesi dichiarata: «con molta cautela finché la questione non sarà confermata da un nuovo scavo»): il portico delle Danaidi girava attorno al tempio sui due lati lunghi e DIETRO, verso l'Area Palatina; l'arco, «forse a tre fornici», era il suo ingresso da dietro; sopra aveva l'edicola a quattro colonne con la quadriga di Apollo e Diana (Plinio), che è il «tetrastylum Augusti» davanti al quale si sacrifica nei ludi del 204: quindi arco ed edicola c'erano ancora sotto Settimio Severo. «la scalinata di ingresso al santuario era dalla valle del Circo Massimo – e su questo non ci possono essere dubbi».
- LE FONTI DIVERGONO: la pianta del pannello del Parco ridisegnata da Cassius Ahenobarbus (sezione 2) mette il «Portique des Danaïdes» DAVANTI alla scalinata e l'«Arc d'Octave» sul muro verso il Circo; Lugli (in Tomei, nota 101-102) pensava a portici sui soli lati lunghi; Royo 1999 mette l'arco presso la Magna Mater. Scelta per il modello, da dire in scheda: il portico davanti, sulla terrazza bassa, come nella pianta del Parco (è la lettura più recente degli scavi); dietro il tempio l'Area Palatina lastricata; l'ARCO NON SI COSTRUISCE (tre posti diversi nelle fonti): una riga in scheda dice i tre posti e che nel 204 c'era ancora.
- L'arco «di Domiziano» sul clivo Palatino (riempie in parte il buco della sezione 17): sono «le fondazioni dei due piloni scavati da Boni a cavallo del clivo Palatino»; uno riscavato da Cassatella (BullCom 91, 1986): la platea è «certamente successiva all'incendio del 64 d.C.»: «Confermata l'attribuzione a Domiziano»; l'arco, «con funzione di ingresso al palazzo flavio», aveva sostituito la porta Mugonia. Il punto lungo il clivo resta non letto (LTUR I, p. 92): non costruirlo senza il posto.
- Figure salvate: `t583.png` (fig. 12, la pianta dell'ipotesi: 1 tempio, 2 colonnato, 3 muro esterno, 4 fornice centrale dell'arco; scala originale 1:200), `t577.png` (fig. 8, pianta del tempio e della zona da Lugli 1953), `t564.png` (fig. 2, pianta degli scavi di Rosa del 1870 con l'Area Palatina).

### 24.3 Giardini: stadio, peristili, terrazza della Tiberiana (completa le sezioni 1, 9, 11)
**M. A. Tomei, «Nota sui giardini antichi del Palatino», MEFRA 104-2, 1992, pp. 917-951** (`…/mefr_0223-5102_1992_num_104_2_1778`).
- Lo «stadio» è un giardino a forma di ippodromo: «uno spazio rettangolare allungato con un emiciclo ad una delle estremità, solcato da un largo viale ad anello, da cui si diramavano vialetti minori ed aiuole»; «la presenza di canalizzazioni che portavano l'acqua fino al centro dell'ippodromo e la mancanza di un qualsiasi tipo di pavimento»; basi di statue al centro e nel portico; «non sappiamo quali piante lo adornassero». Per il modello: viale ad anello di terra battuta, aiuole basse, statue; le specie sono schema.
- Terrazza della Tiberiana: volte impermeabilizzate con bipedali e cocciopesto sotto un terrapieno «che possiamo supporre sistemato a giardino»; «un impianto architettonico simmetrico a nucleo centrale ed ali assiali» d'età neroniana (fig. 21, da Krause fig. 13: una croce costruita, con cortili dentro e quattro giardini agli angoli, barra 0-50 m); «anche in età domizianea e adrianea i giardini continuarono a caratterizzare l'architettura del sito, pur se in forme e disposizioni differenti»; «la grande piscina ellittica, con canale centrale di deflusso, visibile nell'angolo sud est della terrazza» (è la peschiera ovale: sulla fig. 1 di Serlorenzi cade a circa (3,3; 33,5), su Lanciani tav. 29 a circa (2,65; 36,5): le due piante scartano di 30 m; va DENTRO l'angolo sud della terrazza, a quota del piano alto).
- Figure salvate: `g947.png` (fig. 21, lo schema a croce con la griglia di 21 piedi), `g928.png` (fig. 7, pianta delle aree verdi del colle, «ancora largamente ipotetica»: Tiberiana, Vigna Barberini, peristili di Flavia e Augustana, stadio, cortile basso), `g937.png` (fig. 16, la ricostruzione dello stadio di Hülsen 1926, tav. 58).

### 24.4 Criptoportico (misure per la sezione 1)
**P. Romanelli, «Il criptoportico del Palatino», 1973, pp. 207-218** (`…/efr_0000-0000_1973_act_14_1_1594`): braccio principale lungo «m 109,10» fino a un arco e «m 130» fino all'angolo dove piega verso la casa di Livia; largo «m 4,10»; volta a botte, alta 3,05 m all'imposta e 4,40 al sommo (poi 2,75 e 4,10); muri di mattone con intonaco spesso; il muro destro pieno, il sinistro con «finestre a bocca di lupo: esse sono diciotto, quattro chiuse, quattordici aperte: hanno una luce di m 1,40 e distano l'una dall'altra di circa m 3,00»; il ramo verso la Flavia largo 2,95 m e lungo 31,50 fino alla scala che sale alla Domus Flavia; un tratto verso l'Area Palatina lungo 38,80 m. Figure salvate: `r214.png` (fig. 2, pianta delle costruzioni tiberiane col criptoportico), `r213.png` (fig. 1, pianta del Palatino).

### 24.5 Clivo della Vittoria, via Nova, tempio della Vittoria (completa le sezioni 7 e 18)
**G. Morganti e M. A. Tomei, «Ancora sulla via Nova», MEFRA 103-2, 1991, pp. 551-574** (`…/mefr_0223-5102_1991_num_103_2_1728`).
- Tempio della Vittoria: «nella struttura templare a E della Magna Mater le indagini hanno permesso di riconoscere il tempio dedicato alla Vittoria» (scavi di Pensabene 1985 e 1988, non letti), «sull'angolo O del colle». Il posto non è più «incerto» come in Platner; pianta e misure restano non lette: non costruirlo, ma la scheda della Magna Mater lo dice.
- Il nome: per Morganti e Tomei «clivus Victoriae» vale solo per il tratto dietro San Teodoro, che sale all'angolo ovest; la strada che dall'angolo nord «sale attraverso la Domus Tiberiana, passando sotto le Uccelliere Farnese» ebbe quel nome da Rosa senza prove; è una via più antica chiusa dentro il palazzo «fino a farne una via tecta», e le strutture di Adriano si allineano ad angolo retto con lei. Per il modello: i nomi sulla scena restano quelli di Platner; la scheda della Tiberiana dice che gli studiosi non concordano sul nome del tratto coperto. CONFERMA la correzione della sezione 1: il tratto coperto è quello dopo l'angolo nord.
- Figura salvata: `n563.png` (fig. 4, il pendio verso la via Sacra coi livelli delle strade).

---

## Coda (a). Da aprire nel pannello del browser

AGGIORNAMENTO del 7 dicembre: i primi sei indirizzi di Persée della tabella sono stati letti dalla sessione principale (sezione 24). Restano da leggere: i rapporti annuali della Vigna Barberini, Severini 2000, Bukowiecki 2014, Royo 1994 e 1999.

Indirizzi che a me non rispondono o rispondono con una verifica (non aggirata). Per i PDF di Persée la pagina chiede la verifica «altcha»: aprendoli nel pannello, il PDF si scarica.

| Indirizzo | Che cosa | Perché serve |
|---|---|---|
| `https://www.persee.fr/doc/mefr_0223-5102_2000_num_112_2_9537` | M. A. Tomei, «I resti dell'arco di Ottavio sul Palatino e il portico delle Danaidi», MEFRA 112-2, 2000 | pianta del portico di Apollo e dell'arco; forse è la fonte dell'immagine 2 dell'utente |
| `https://www.persee.fr/doc/mefr_0223-5102_1991_num_103_2_1728` | G. Morganti e M. A. Tomei, «Ancora sulla via Nova», MEFRA 103-2, 1991, pp. 551-574 | tracciato, quote, coperture della Nova Via sotto la Tiberiana |
| `https://www.persee.fr/doc/mefr_0223-5102_1992_num_104_2_1778` | M. A. Tomei, «Nota sui giardini antichi del Palatino», MEFRA 104-2, 1992, pp. 917-951 | giardini (Tiberiana, Adonaea, stadio): che cosa c'era al posto della sabbia |
| `https://www.persee.fr/doc/crai_0065-0536_1995_num_139_3_15511` | F. Villedieu, «Constructions impériales mises au jour à l'angle nord-est du Palatin», CRAI 1995 | pianta della Vigna Barberini e del tempio (immagine 5 dell'utente) |
| `https://www.persee.fr/doc/mefr_0223-5102_1995_num_107_2_1906` | F. Chausson, «Vel Iovi vel Soli: quatre études autour de la Vigna Barberini (191-354)», MEFRA 107-2, 1995 | storia del tempio dopo Elagabalo, cioè nel 235-354 |
| `https://www.persee.fr/doc/mefr_0223-5102_1994_num_106_1_7990`, `..._2006_num_118_1_10990`, `..._2007_num_119_1_10342`, `..._1990_num_102_1_7960`, `..._1988_num_100_1_8269`, `..._1986_num_98_1_8196` | rapporti annuali della Vigna Barberini (Villedieu, Carre, Pergola, Voisin, Gros, Lenoir), MEFRA 1986-2007 | fasi tarde e medievali dell'angolo nord-est |
| `https://www.persee.fr/doc/efr_0000-0000_1973_act_14_1_1594` | P. Romanelli, «Il criptoportico del Palatino», 1973, pp. 207-218 | criptoportico neroniano: misure, aperture |
| `https://www.persee.fr/doc/mefr_0223-5102_2000_num_112_1_7654` | F. Severini, «Sondaggio C7. Scavo nell'area della Domus Augustana», MEFRA 112-1, 2000 | l'Augustana nel tardo antico |
| `https://www.persee.fr/doc/efr_0223-5099_2014_act_493_1_11012` | É. Bukowiecki, «L'usage de la brique dans le chantier du stade de Domitien», 2014 | murature dello stadio |
| `https://www.persee.fr/doc/befar_0257-4101_1999_mon_303_1` | M. Royo, *Domus imperatoriae*, BEFAR 303, 1999 | piante d'insieme dei palazzi |
| `https://www.persee.fr/doc/mefr_0223-5102_1994_num_106_1_1846` | M. Royo, «Le palais dans la ville», MEFRA 106-1, 1994 | idem, età giulio-claudia |
| `https://www.persee.fr/doc/bec_0373-6237_1997_num_155_1_450877_t1_0409_0000_001` | recensione di Augenti 1996 | solo per sapere che cosa dice il libro |
| `https://digi.ub.uni-heidelberg.de/` (la ricerca risponde 404 o 500 agli indirizzi provati) | tavole di Canina (*Gli edifizj di Roma antica*), Bianchini, Lanciani | non battuta: cercare «Palatin», «Canina», «Bianchini» |
| `https://formaurbis.stanford.edu/` (risponde 403 ai programmi, come già scritto in `CLAUDE.md`) | frammenti della pianta marmorea del Palatino | non battuta |
| `https://www.archcalc.cnr.it/indice/Suppl_7/` (risponde 403) | Filetici, Serlorenzi, Palombella, Traini 2015, «Il restauro della Domus Tiberiana e la nuova piattaforma … SITAR», *Archeologia e Calcolatori*, supplemento 7, pp. 253-270 | piante e fasi del progetto Domus Tiberiana |
| catalogo del DAI / Brepols | U. Wulf-Rheidt 2017, sul palazzo nella tarda antichità, *Antiquité tardive* 25 | la rovina fra il IV e il VII secolo: non cercato in questo giro |
| Gallica, e-rara, Monaco, Internet Culturale, Getty, HathiTrust, Arachne e iDAI, JSTOR libero, FOLD&R, Academia | — | non battuti in questo giro: cercare «Palatin», «Palatino», «Domus Tiberiana», «Domus Augustana», «Deglane», «Haugwitz» |

## Coda (b). Che cosa può dare solo l'utente

Libri in prestito, a pagamento o in biblioteca (archive.org non li ha liberi, o non li ho trovati):

| Autore, titolo, anno | Che cosa serve | Dove |
|---|---|---|
| A. Augenti, *Il Palatino nel Medioevo. Archeologia e topografia (secoli VI-XIII)*, Roma 1996 | la pianta pieghevole fuori testo e i capitoli sul VI-IX secolo: San Cesario, episcopio, case | biblioteca (Bullettino comunale, supplementi 4) |
| M. A. Tomei e M. G. Filetici (a cura di), *Domus Tiberiana. Scavi e restauri 1985-2011*, Milano 2011 | le sezioni e le fasi tarde (la pianta a livelli dell'immagine 6 è invece libera: Serlorenzi e altri 2016) | biblioteca |
| C. Krause e altri, *Domus Tiberiana. Nuove ricerche, studi di restauro*, Zurigo 1985 | pianta generale e sezioni a scala | biblioteca |
| J. Pflug e U. Wulf-Rheidt, studi sulla Domus Augustana (2012); N. Sojc, A. Winterling, U. Wulf-Rheidt (a cura di), *Palast und Stadt im severischen Rom*, Stoccarda 2013 | piano basso dell'Augustana, sezione dello stadio, parte severiana | biblioteca (una recensione è su Persée: `antiq_0770-2817_2015_num_84_1_3877_t15_0516_0000_3`) |
| I. Iacopi e G. Tedone, «Bibliotheca e Porticus ad Apollinis», *Römische Mitteilungen* 112, 2005-2006 | pianta delle biblioteche e del portico | biblioteca (DAI) |
| F. Villedieu (a cura di), *Il giardino dei Cesari*, 2001, e *La Vigna Barberini* I-II, 2007 | pianta del tempio e del giardino | biblioteca |
| A. Carandini e D. Bruno, *La casa di Augusto*, 2008; A. Carandini (a cura di), *Atlante di Roma antica*, 2012 (fonte dell'immagine 4) | tavole del Palatino | biblioteca |
| G. Lugli, *Roma antica. Il centro monumentale*, 1946, e *Roman Forum and Palatine* (archive.org `romanforumpalati0000gius`, solo prestito) | piante d'insieme | prestito digitale su archive.org |
| H. Hülsen, pianta pieghevole del Palatino in *The Forum and the Palatine* (1928) | se il foglio non è nella copia libera | — |
| T. Dombart, *Das palatinische Septizonium*, 1922; E. Stevenson 1888 | Settizodio | biblioteca |
| La fonte delle tredici immagini dell'utente | per citarle, o almeno per sapere di che anno è lo stato che mostrano | l'utente |

Il PDF di Zink non va aperto nel browser dell'utente (consegna): non è in questo elenco.

## Coda (c). Le tredici immagini dell'utente, una per una

| N. | Che cosa è | Fonte citabile che mostra la stessa cosa |
|---|---|---|
| 1 | pianta francese dell'area di Apollo (case di Livia e di Augusto, tempio, portici delle Danaidi, «Arc d'Octave», biblioteche, Scalae Caci) con barra e nord | **sì, la stessa pianta**: «Area-apollinis-palatine-plan.png», Cassius Ahenobarbus, 2013, CC BY-SA 3.0 (Commons); riportata sulla scena (sezione 2) |
| 2 | tre disegni: a sinistra una pianta ricostruita di un grande cortile porticato con un corpo quadrato in mezzo e un'aula absidata a destra (probabilmente l'area di Apollo col portico); al centro lo schema delle due aule absidate con file di colonne (le biblioteche); a destra il rilievo di uno scavo con muri in nero, una corte e due absidi in basso a destra | in parte: le biblioteche sono nella pianta di Cassius e in Deglane, tav. 23 («Bibliothèque», «Académie»), il testo in Hülsen 1928 (due aule con abside piatta e colonne di cipollino). La fonte dei disegni è probabilmente Tomei 2000 o Iacopi e Tedone (coda (a) e (b)): non verificato |
| 3 | rilievo del pendio sud-ovest: in basso la basilica di Sant'Anastasia e le «Strutture adiacenti alla basilica di Sant'Anastasia», poi «Strutture voltate in laterizio», «Fontana Maffei», una domus, in alto a destra la facciata curva dell'Augustana e l'«Appendice … del Paedagogium» | in parte: Lanciani tav. 29 e 35 (resti del pendio), Deglane tav. 23 (Paedagogium, «Pulvinar»), OSM (Paedagogium, Schola Praeconum, Sant'Anastasia). Fonte dell'immagine: non trovata |
| 4 | Carandini e Bruno, fig. 71: tre piante della casa di Ortensio e di Ottaviano (90-36 a.C.) | non serve: stato del I secolo a.C., interrato nel 235-852 |
| 5 | pianta di scavo della Vigna Barberini con barra 0-100 m e nord: recinto a portici, tempio con la cella a lesene, «Settore A», «Settore B» | probabilmente Villedieu, CRAI 1995 (coda (a)); schema senza scala su Commons («Elagabalium - pianta.svg», pubblico dominio); contorni OSM (sezione 16) |
| 6 | pianta della Tiberiana a livelli colorati: Nova Via piano terra e piano superiore, primo livello 33,30 m, secondo livello 40,90 m, terrazza degli Orti Farnesiani 49,50 m; clivo della Vittoria, Velabro, Magna Mater | **sì, la stessa pianta**: Serlorenzi, Coletti, Traini, Camporeale 2016, fig. 1, *Arqueología de la Arquitectura* 13, e045, CC BY 4.0 (sezione 1); riportata sulla scena |
| 7 | schema di tre piani (piano terra, primo piano, «Terreno naturale?», «Area con vegetazione», «Resti dell'Antiquario Palatino») con i percorsi in rosso | nessuna; le sezioni di Krause 1987 (fig. 6, 8, 9) danno i livelli |
| 8 | pianta dei settori 7-17 della Tiberiana in inglese, con le stanze numerate («Level 3 – Main nucleus of the Domus Tiberiana», «Level 2 – Clivus Victoriae», «Level 1 – Nova via», barra 0-20 m e nord) | **sì per i settori**: Krause 1987, fig. 3 (Persée, già scaricata e riportata sulla scena); la numerazione delle stanze no. Fonte probabile: Serlorenzi e altri 2016, *Arqueología de la Arquitectura* (articolo libero indicato dalla sessione principale, NON letto in questo giro) |
| 9 | pianta della Tiberiana col cortile centrale a peristilio e il criptoportico, barra 0-75 m e nord | **sì**: Krause 1987, fig. 3 e fig. 15 (ipotesi a corti), Persée |
| 10 | Rosa, «Plan des fouilles» del Palatino (Domus Tiberiana, Domus Gaiana, Area Palatina, Palatium, Germalus) | **sì**: Lanciani 1897, fig. 54, «From Rosa's map of 1870» (archive.org, pubblico dominio) e la pianta della casa di Livia nell'album di Rosa del 1869 (archive.org, Emory, pubblico dominio) |
| 11 | ricostruzione moderna della Tiberiana: prospetto, fotografia dei portici voltati, pianta coi giardini, legenda inglese (tabernae, rampa, scala, portico, stanze voltate della guardia, ingresso al criptoportico, portico ex «casa di Livia», arco di Gaio Ottavio) | non per le forme (consegna); il testo della pagina del Parco (sezione 1) dice le stesse cose generali |
| 12 | pianta in tedesco del Palatino nord-ovest (Domus Tiberiana, «Kryptoportik», «Domus Transitoria», «Templum Apollinis», «Scalae Caci», Forum Boarium, Forum Romanum) | in parte: Lanciani tav. 29 e Krause 1987, fig. 16 (la Tiberiana nel contesto della Domus Aurea). Fonte probabile: Hoffmann e Wulf o Wulf-Rheidt (non trovata) |
| 13 | prospetto ricostruito della Tiberiana: un palazzo a più piani sopra una fila di arcate, con un portico basso davanti | nessuna fonte citabile; la fotografia del Parco (sezione 1, `img\pc1.jpg`) mostra le arcate alte del fianco verso il Velabro |

## Coda (d). Le dieci cose più utili che il modello oggi sbaglia o non ha

1. **Tiberiana, il basamento.** Krause 1987: 117,60 x 132,30 m (400 x 450 piedi), podio alto 6 m a sud-est e 18 m a nord-ovest, piani a 40,00 e 50,00 m sul mare; sulla scena gli spigoli (3,72; 35,29), (-4,83; 27,01), (4,47; 17,40), (13,03; 25,67), centro (4,10; 26,34), asse circa -0,77. Il modello ha 100 x 150 m centrati 11,6 m più in là, asse -0,707 (sezione 1).
2. **Tiberiana, gli archi sopra il clivo della Vittoria e il fronte verso il Foro** stanno sul lato nord-ovest (Lanciani tav. 29 fra (-1,0; 25,0) e (1,7; 20,9); Platner, «Clivus Victoriae»), non dove li ha messi il modello; la via 39 segue già il tracciato giusto. Serlorenzi e altri 2016 (CC BY 4.0): l'ampliamento di Adriano arriva fino alla Nova Via «scavalcando il Clivus Victoriae con archi alti fino a 17 metri», con una facciata «alta complessivamente 28 metri» poggiata su due edifici lungo la via; le sostruzioni dell'angolo nord-ovest stanno «più di 30 metri» sopra il Foro; il prospetto (fig. 2) e la facciata del piano basso (fig. 3) hanno la barra di scala. Nel cortile della Tiberiana una peschiera ovale (Rosa 1869, Lanciani fig. 54).
3. **Casa di Livia**: manca. Platner: conservata senza cambiamenti fino alla fine dell'età classica; ingresso dal criptoportico; pianta di Rosa 1869 (atrio, tablino fra due ali, peristilio, bagno, via a est) e la fotografia delle tre arcate di mattone; centro OSM (3,62; 36,57), 40 x 23 m (sezione 4).
4. **Apollo, portico e biblioteche**: centro sul podio OSM (3,20; 41,17), cella 25 x 39 m; portico delle Danaidi di cinquantadue colonne di giallo antico (Lanciani); due aule absidate con colonne di cipollino a sud-ovest del triclinio della Flavia (Hülsen 1928; Cassius e Deglane le mettono a (3,1-4,1; 48,0-50,7)); arco di Ottavio (sezione 2). Il modello non ha le biblioteche.
5. **Augustana, il cortile basso e la fronte**: Deglane 1888, tav. 21 (dai rilievi dei Piranesi) dà le piante dei due piani; Lanciani: la fronte segue la curva, cinque finestre per lato della porta; Hülsen 1928: tre sale voltate a nord del cortile, la quadrata in mezzo e le ottagone ai lati (sezione 10).
6. **Stadio**: giardino con vialetti bordati di marmo e una gronda di marmo, non sabbia (Platner); portico a due ordini, il basso su pilastri con semicolonne di portasanta, l'alto di cipollino (Lanciani); esedra alta 120 piedi; nel VI secolo l'ovale (56,6 x 29,6 m, centro (15,99; 57,92), Deglane tav. 23) su 60-90 cm di macerie e un portico di traverso; dall'inizio del IX secolo la chiesa di San Cesario al centro e il monastero greco nelle stanze dell'Augustana (Hülsen 1928) (sezione 11).
7. **Vigna Barberini**: la piattaforma di 141 x 181 m su muri di sostegno, a giardino (Platner; OSM), e il tempio di Elagabalo (dedicato nel 221, bruciato prima della Notitia; centro OSM (29,81; 32,98)) mancano del tutto (sezione 16).
8. **Area Palatina e clivo Palatino**: la piazza fra la Tiberiana e la fronte della Flavia, circa (9; 30)-(16; 36); la fronte della Flavia con una galleria alta su tutta la lunghezza e scalette ai lati (Hülsen 1928); il clivo largo 17 m con il portico neroniano fino a un arco in cima (Platner) (sezioni 8 e 17).
9. **Il Medioevo del colle**: episcopio di Giovanni VII (705-707) sopra Santa Maria Antiqua, sul ciglio della Tiberiana; la grande scala dall'angolo nord al Foro restaurata da Platone, morto nel 687 (Jordan e Hülsen 1907; Parco: uso del palazzo fino al VII secolo); Santa Lucia in Septisolio nell'VIII secolo; il crollo «presto», forse per terremoti, dei grandi corpi della Flavia (Jordan e Hülsen 1907) (sezioni 9, 13, 20, 21).
10. **Paedagogium, casa sotto il Paedagogium e Nova Via**: il Paedagogium sta 19 m più a est del punto del modello (OSM (1,69; 53,88)) ed è un cortile lungo con colonnato verso il colle ed esedra al centro (Platner, Hülsen); la casa severiana più in basso (OSM «Schola Praeconum», (-0,92; 56,03)) manca; la Nova Via va da 23,40 a 32,30 m sul mare ed è scavalcata dalle sostruzioni (Platner) (sezioni 14, 15, 18).

## Immagini guardate in questa ricerca (stanno nello scratchpad, non nel progetto)

`C:\Users\angri\AppData\Local\Temp\claude\s\505489822650\scratchpad\ricpal\img\`: `c29-apollo.jpg`, `c29-mm.jpg`, `c29-tib.jpg`, `c29-tito.jpg`, `c29-vesta.jpg`, `c35-stadio.jpg`, `cm-area-apollinis.jpg`, `cm-area-apollonis-map.jpg`, `cm-augustana.jpg`, `cm-augusto.jpg`, `cm-b307.jpg`, `cm-b308.jpg`, `cm-b314.jpg`, `cm-eb1911.jpg`, `cm-elagabalium.jpg`, `cm-livia.jpg`, `cm-mont-palatin.jpg` (pannello turistico della Soprintendenza fotografato: nessuna misura), `cm-palatin-legende.jpg`, `cm-panv1735.jpg`, `cm-scalaecaci1885.jpg`, `deg440-tutta.jpg`, `deg435-tutta.jpg`, `deg455-tutta.jpg`, `deg-oval.jpg`, `deg-peri.jpg`, `deg-apollo.jpg`, `deg-stadio.jpg`, `deg-scala.jpg`, `ga-sheet1.jpg` … `ga-sheet4.jpg`, `em-sheet.jpg`, `em-6.jpg`, `em-8.jpg` (fotografia «Triclinium, Vestibulum, Atrium»: muri dipinti a riquadri, creste rotte), `em-10.jpg`, `pc1.jpg`, `pc3.jpg`, `aa-F2042.jpg`, `aa-F2044.jpg`, `aa-F2046.jpg`, `aa-mm.jpg`, `aa-sud.jpg`, `aa-ovest.jpg`, `aa-nord.jpg`, `aa-scala.jpg`, `cm-flavia-cristiano.jpg`, le piante riportate `g29*.png`, `g35*.png`, `gk3*.png`, `k3-*.png`, `gap.png`, `gaug.png`, `geb.png`, `w-29.png`, `w-k3.png`, `osm-palatino.png`, `t29-tutta.jpg`, `t35-tutta.jpg`, e le copie ridotte delle immagini dell'utente `u-1.jpg` … `u-13.jpg`. In `...\ricpal\dl\`: i testi e le pagine scaricate (Lanciani fig. 54 `ia\lan-n186.jpg` e fig. 70 `ia\lan-n226.jpg`; Deglane `varie\deg435.jpg`, `deg440.jpg`, `deg455.jpg`; Rosa `varie\em\E6.jpg`, `E8.jpg`, `E10.jpg`). In `...\scratchpad\libri\`: Krause 1987 (`k781`…`k798`, `k789.png`), Hülsen (`h116.jpg`). Guardata alla fine anche `cm-flavia-cristiano.jpg` (sezione 9). Scaricate e NON guardate: `dl\commons\domusaurea.img`, `dl\commons\derossi1699.img` (pianta di Roma del De Rossi, 1699).

## 25. Le ventotto immagini mandate dall'utente il 7 dicembre 2026 (pomeriggio)

Stanno in `src/prove/foto-utente/` (fuori dal repository), con l'elenco delle fonti in `src/prove/foto-utente/fonti-palatino.md`. Guardate tutte dalla sessione principale. Le misure qui sotto sono lette a occhio sulla barra di scala dell'immagine ridotta: valgono come ordine di grandezza, e chi costruisce le rilegge sull'originale e riporta la pianta sulla scena con almeno tre punti di OpenStreetMap. Nessuna di queste immagini va in pagina: servono a mettere le cose al posto giusto; in scheda si cita l'opera.

| File | Che cosa è | Scala e nord | Che cosa dà | Per quale punto |
|---|---|---|---|---|
| `01-tiberiana-monaco-2015-fig05-sezione-quotata.jpg` | Filetici e altri 2015, fig. 5 (E. Monaco): sezione trasversale dalla casa delle Vestali agli Orti Farnesiani | quote sul mare scritte, asta 0-50 m | **le quote vere**: casa delle Vestali circa 17 m; via Nova +22,3 / +23,45; fondazione a blocchi fino a +33,8 / +34,2; clivo della Vittoria +35,0 / +35,1; piano degli Orti Farnesiani +51,20. L'arco adrianeo sopra il clivo ha la chiave a circa +45/46 (a occhio). Dalla via Nova alla cima: 28 m; dal Foro alla cima: 34 m | Tiberiana; giro del rilievo (il modello ha 65 m al posto di 34) |
| `01-tiberiana-filetici-2015-fig03-planimetria-generale.jpg` | stessa opera, fig. 3 (P. Falla): planimetria del livello III (+40,50 m) e, sotto, fig. 4, mappa dei condotti | barra 0-20 m, nord | via Nova con la fila di tabernae (n. 1, 2), clivo della Vittoria che gira all'angolo nord-ovest (n. 6, 7), ambienti adrianei lungo il clivo (11, 12), ambienti domizianei (9), «scale greche» (5), criptoportico centrale | fronte verso il Foro, clivo, via Nova |
| `01-tiberiana-elaborazione-krause-riprodotta-da-cecamore.jpg` | disegno di Krause riprodotto in Cecamore 2002, fig. 62 | barra 0-75 m, nord | il basamento (circa 115 m di lato corto sull'immagine: torna coi 117,6 di Krause) con, in mezzo, una corte a colonne di circa 28 x 42 m (colonnato interno circa 19 x 31 m) con un'esedra su un lato corto; a sud-ovest il tempio della Magna Mater, a sud-est il labirinto ottagono del peristilio della Flavia | cima della Tiberiana (oggi: corpo a croce e quattro giardini) |
| `02-apollo-iacopi-tedone-tav03-resti-podio-portico.jpg` | Iacopi e Tedone 2005-2006, tav. 3, in Mamoli 2014, fig. 3.15: stato dei resti | barra (circa 40 m), nord, griglia di coordinate | podio del tempio, casa di Augusto a nord-ovest, la terrazza «Area Apollinis» davanti al tempio col muro del portico delle Danaidi (M) su tre lati, la biblioteca al capo sud-est | posto del tempio (oggi 5,9 m fuori), portico |
| `02-apollo-iacopi-tedone-tav08-ricostruzione.jpg` | stessa opera, tav. 8, in Mamoli, fig. 3.16: ricostruzione della fase augustea | stessa barra | tempio con sei colonne in fronte e colonne sui fianchi, gradinata verso sud-ovest; davanti una corte di circa 98 x 30 m chiusa dal portico delle Danaidi su tre lati; un corpo quadrato «A» di circa 14 m sull'asse; biblioteca augustea al capo sud-est: aula di 15 x 18 m con esedra a semicerchio larga quanto l'aula (testo di Mamoli) | portico (oggi sedici colonne su un lato solo) |
| `02-apollo-iacopi-tedone-tav02-resti-biblioteca.jpg` | tav. 2, in Mamoli, fig. 3.17: resti della biblioteca | barra 0-10 m, nord | la fase augustea in colore sotto l'aula nord domizianea; quote 47,7-48,1 | biblioteche (nel 235 valgono le due aule di Domiziano) |
| `02-apollo-carafa-2023-fig09-ipotesi-a-confronto.jpg` | Carafa 2023, fig. 8 (disegno Ippoliti): nove ipotesi a confronto su casa, tempio, portico, area | barra 0-100 m, nord | **le ricostruzioni non concordano**: va detto in scheda | scheda di Apollo |
| `03-palazzo-wulf-rheidt-fig06-pianta-dai-stadio-severiana.jpg` | Wulf-Rheidt 2015, fig. 6: pianta ricostruita del piano principale, fase flavia (Architekturreferat DAI, stato 2012) | barra 0-50 m, nord in alto | **la pianta migliore che abbiamo**: basilica, Aula Regia, peristilio della Flavia con la vasca, Cenatio Iovis coi due ninfei ovali; «Vestibulum» (corte a nord-est); peristilio dell'Augustana con la vasca; «versenktes Peristyl» con le tre vasche lunghe a monte e la «Therme?» all'angolo est; stadio-giardino con le due fontane a semicerchio e l'esedra; Domus Severiana con due grandi vasche e un portico sui due lati verso il Circo. Resti in nero, ricostruzione in grigio | Flavia, Augustana, cortile basso, stadio, Severiana |
| `03-augustana-cossard-martini-tav40-piano-inferiore.jpg` | Cossard-Martini, piano 39 (tre fasi del palazzo, da Wulf e Riedel 2006) e piano 40 (piano basso dell'Augustana, da Wataghin Cantino in Sojc 2005-2006) | barre 0-200 m e 0-20 m, nord | piano 40: cortile di circa 27 m di lato fra pilastri, con la fontana a quattro pelte (circa 10,6 m); a monte tre sale (301 ottagona in mezzo, 302 e 303 a nicchie), a lato due sale a nicchie (336, 337), le stanze numerate. Piano 39: nella fase severiana il tempio di Elagabalo sulla Vigna Barberini con la scala a ovest presso l'arco «di Domiziano», le terme e le «Aussichtsräume» a sud-est dello stadio; nella fase di Massenzio le terme all'angolo sud | cortile basso (riserva 295); Vigna Barberini; parte di Severo |
| `03-augustana-cossard-martini-tav41-pianta-terme-wulf-rheidt.jpg` | piano 41 (terme del cortile basso, da Wulf-Rheidt 2012) e piano 42 (pianta d'insieme di Flavia e Augustana, da Ilser 1978) | barra 0-50 m, nord | piano 42: tutte le sale con le lettere (a terrazza nord, b basilica, c Aula Regia, d larario, e peristilio ovest, f Cenatio, g corte d'ingresso, h peristilio est, i tempietto, m cortile interno, n stadio) | Flavia e Augustana |
| `03-severiana-cossard-martini-tav44-piano-superiore-fasi.jpg`, `…tav45-piano-inferiore-fasi.jpg` | piani 44 e 45 (da Hoffmann e Wulf 2004): rilievo della Severiana, piano alto e piano basso, con le fasi a colori | barra 0-30 m, nord in alto | piano basso: la griglia delle sostruzioni flavie (arancio) e il braccio lungo verso il Circo su due file di pilastri, severiani (azzurro) rinforzati da Massenzio (blu scuro); piano alto: terme di Massenzio all'angolo sud-ovest (blu scuro), esedra dello stadio (arancio); una fase medievale (rosa) al piano basso | parte di Severo (oggi schema) |
| `03-…-dai-…-anteprima.jpg` (cinque) | piante DAI per livelli (Augustana 1 e 2, Severiana 1 e 2, stadio 3), stato 2015 | barre, nord | anteprime di 600 punti: si leggono i numeri delle stanze e, nello stadio, l'ovale tardo; per le misure servono le schede grandi su Arachne | controllo |
| `03-stadio-deglane-env76-09-trasversale-resti.jpg`, `…-07-longitudinale-resti.jpg` | Deglane 1885-86, stato dei resti | barra 0-50 m | nel 1886 il muro del capo dello stadio stava in piedi per circa 20 m sopra il fondo, l'esedra per circa 27 m; il piano di Villa Mills (Augustana alta) circa 12 m sopra il fondo dello stadio | altezze dello stadio; regola «in piedi almeno quanto oggi» |
| `03-stadio-deglane-env76-10-trasversale-ricostruzione.jpg`, `…-08-longitudinale-ricostruzione.jpg` | Deglane, ricostruzione | barra | portico basso a pilastri e semicolonne, sopra una parete con edicole fino a circa 27 m, esedra con la semicupola a cassettoni: è una ricostruzione di accademia, da usare solo per l'ordine del portico basso | stadio |
| `05-vigna-barberini-andre-pianta-e-giardino-flavio-fig02.jpg` | Villedieu, *Gardens of the Roman Empire*, fig. 2 (J.-M. André) | barra 0-50 m, nord | **attenzione: è la fase FLAVIA** (giardino con un capo curvo fra portici): nel 235 non c'è più. Serve per la terrazza (circa 120 x 160 m sull'immagine), i muri di sostegno a nord coi contrafforti, il clivo Palatino e i due piloni dell'arco «di Domiziano» a ovest | terrazza, arco, clivo |
| `05-vigna-barberini-veltri-complesso-monumentale-fig01.jpg` | stessa opera, fig. 1 (S. Veltri): assonometria della fase del tempio | senza scala | tempio periptero su podio alto al centro di una corte chiusa da portici su quattro lati; sostruzioni ad arcate su due lati; scala monumentale e ingresso a tre edicole su un lato lungo; file di piante ai fianchi del tempio | **lo stato del 235**: tempio di Elagabalo |
| `05-vigna-barberini-gassend-veltri-giardino-del-tempio-fig04.jpg` | fig. 4 (Gassend e Veltri): veduta ricostruita del giardino | — | aiuole lunghe con file di arbusti e alberelli potati ai fianchi del tempio, una fontana, portico ad archi con nicchie | giardino del tempio |
| `06-settizodio-dombart-1922-frontespizio-alzato-pianta.jpg` | Dombart 1922, frontespizio, in Knight 2013, fig. 125 | misure scritte | vasca davanti lunga 300 piedi romani = 88,50 m; tre esedre; interassi scritti 8,70 e 11,66 m; ali ai capi; tre ordini di colonne, una statua nella nicchia di mezzo. È una ricostruzione; il modello ha 96 m (Hülsen) | Settizodio |
| `04-medioevo-landels-2013-p17…`, `…p23…` | Landels 2013, pp. 17 e 23 | — | il colle è centro militare e amministrativo dalla metà del VI alla metà dell'VIII secolo; San Cesario «most likely» dentro il palazzo, cappella dei duchi; per le caserme «no archaeological evidence». Titolo Sant'Anastasia, monastero San Cesario, diaconie Santa Maria in Cosmedin, Santa Maria Antiqua, San Teodoro, San Giorgio | conferma il 750; non fissa la forma delle rovine |
| `04-palatino-augenti-fig49-veduta-storica-riprodotta.jpg` | Dupérac, Palatino e Circo dall'Aventino, da Augenti 1996, fig. 49, in Gallotta 2015 | — | riproduzione piccola: arcate di Severo e Settizodio in piedi nel Cinquecento | solo conferma |

### Che cosa cambia per chi costruisce

1. **Flavia, Augustana, stadio, Severiana**: riportare sulla scena la pianta DAI (Wulf-Rheidt 2015, fig. 6) e usarla al posto di Deglane tav. 21 dove le due divergono; per il cortile basso il piano 40.
2. **Vigna Barberini nel 235**: tempio al centro di una corte a portici con giardino ai fianchi (fig. 1 e 4), non il giardino a capo curvo della fig. 2.
3. **Tiberiana**: in cima una corte a colonne di circa 28 x 42 m (Krause), e le quote vere della sezione di Monaco per il giro del rilievo.
4. **Apollo**: la corte del portico delle Danaidi davanti al tempio, verso il Circo; le ricostruzioni divergono (Carafa) e va detto.
5. **Settizodio**: le misure di Dombart accanto a quelle di Hülsen; la divergenza (88,5 m la vasca, 96 m la facciata) va capita prima di cambiare.

### Che cosa resta un buco dopo queste immagini

Le tavole di Krause 1985; le schede grandi DAI su Arachne; la pieghevole e i capitoli di Augenti 1996 (la forma delle rovine nel 750 e nel 790 resta una scelta nostra); i volumi I e II della Vigna Barberini (misure del tempio e del portico); Lugli (prestito su archive.org: va attivato dall'utente, che deve accedere lui).

### Aggiunta delle 13:30: tre immagini in più (in `src/prove/foto-utente/palatino-zip/`, con l'elenco delle fonti aggiornato)

| File | Che cosa è | Scala e nord | Che cosa dà |
|---|---|---|---|
| `01-tiberiana-krause-1985-fig158-pianta-generale.jpg` | Krause 1985, fig. 158, in Richardson 1992, fig. 33: pianta generale coi settori scavati dall'Istituto Svizzero | barra 0-75 m, nord | la legenda dei settori: I rampa domizianea, II clivo della Vittoria (sale lungo il lato nord-est e gira all'angolo nord), III clivo di Vesta, IV via Nova, V scalinata farnesiana, VI facciata domizianea, VII belvedere, VIII bastione farnesiano, IX podio del palazzo, X nucleo del palazzo. Podio e nucleo sono due rettangoli uno dentro l'altro; più leggibile della riproduzione di Cecamore |
| `01-tiberiana-krause-1985-fig141-ricostruzione-piano-terra.jpg` | Krause 1985, fig. 141, in Richardson 1992, fig. 34: ricostruzione congetturale del piano terra | barre in metri (0-75) e in piedi (0-200), nord | è lo stesso disegno di Cecamore, pulito: nucleo diviso in tre fasce, in quella di mezzo la corte a colonne con l'esedra sul lato corto verso sud-est; fronte domizianea sul lato sud-est; il tempio della Magna Mater a sud. È una ricostruzione congetturale: va detto in scheda |
| `05-vigna-barberini-cnr-fig22-da-villedieu-2007-tav-i-v.jpg` | *Guida geologica del Palatino* (CNR), fig. 22, da Villedieu 2007, tav. I e V | barra 0-70 m; riquadro 1:2000 | crolli delle domus del primo impero e curve della superficie sepolta del tufo: stato precedente al 235, non serve alla forma. Nel riquadro 1:2000 si vede dove sta lo scavo nella terrazza e la pianta schematica del tempio: utile solo come controllo del posto |

Dell'estratto di Augenti 1996 (indice e inizio del capitolo sul VI secolo, su Academia) l'utente ha dato l'indirizzo, non un'immagine: non letto. Academia chiede l'accesso: resta all'utente.

## 26. Lugli, *The Roman Forum and the Palatine* (Bardi, 1958), letto nel prestito dell'utente il 7 dicembre 2026

archive.org `romanforumpalati0000gius` (prestito digitale preso dall'utente; letto dalla sessione principale dallo strato di testo del lettore, fogli 89-148; nulla salvato su disco). È una guida breve, del 1958: autorevole per ciò che si vedeva allora, superata nelle identificazioni (chiama «casa di Augusto» la casa di Livia). Parole nostre; fra virgolette solo frasi brevi.

**La pianta pieghevole del Palatino** (foglio 100, con scala 0-100 m e nord; guardata intera e in tre ingrandimenti; non riportata sulla scena): è una pianta d'insieme con quaranta numeri. Che cosa mostra di utile: la Tiberiana (15) con una corte in mezzo (A, «pillared atrium», allora coperta di terra), due scale di servizio (B, C) verso il fronte sud-est, la peschiera ovale a gradini nell'angolo sud (D, «fish-pond with stepped sides»), le stanze di guardia sul lato sud-ovest (E) e la scala sul clivo della Vittoria (F); il criptoportico (19, coi rami 19a e 19b verso la Flavia); il tempio che Lugli dà ad Apollo (12) con la scalinata, i resti del portico (14) e le biblioteche (22) dietro il portico di fondo della Flavia; lo stadio (24) con la tribuna (25); terme (26) e arcate (28, 29) di Severo; il posto del Settizodio (30); l'acquedotto di Domiziano (31) che arriva dal Celio; il tempio «dei Cesari» (38) nella Vigna Barberini con San Sebastiano; il Paedagogium (39) e la casa con pitture e mosaici (40).

| Edificio | Che cosa dice Lugli | Certezza | Rispetto al modello |
|---|---|---|---|
| Domus Tiberiana | «150 metres long and 120 wide», conservata per circa 20 m; una corte a pilastri al centro; peschiera a gradini in un angolo; dopo l'incendio dell'80 Domiziano rifà la fronte sul clivo della Vittoria con una loggia a due piani su mensole di travertino; Traiano aggiunge grandi sale a nord; Adriano porta la fronte fino alla via Nova con gli archi sopra il clivo, poi rinforzati da Severo | misure tonde di una guida | il modello ha la peschiera e gli archi; la corte al centro torna con Krause (sezione 25) |
| Magna Mater | cella a megaron con due ante, scalinata ampia, podio alto di calcestruzzo rivestito di peperino, il resto di peperino stuccato; nessun restauro dopo Augusto; accanto un tempietto più tardo a due stanze (forse l'Auguratorium); dietro, stanze di guardia degli Antonini | letto | il tempietto accanto manca nel modello |
| Apollo | 44 x 25 m su podio alto con scalinata; bruciato nel 363, «probable» che allora sia stato distrutto del tutto; portico delle Danaidi di giallo antico e biblioteche distrutti già nel 64 e le biblioteche rifatte da Domiziano nello stesso posto | Lugli stesso dice che i passi di Ovidio e Festo non tornano | il modello tiene il portico in piedi dopo il 363: resta una scelta, da dire |
| Domus Flavia | in origine tutta circondata da portici; dal lato dell'arco di Tito una scala monumentale in tre rampe; basilica a tre navate con colonne di giallo antico e abside chiusa da una transenna; Aula Regia con sedici colonne di pavonazzetto e dodici statue di basalto nelle nicchie; peristilio con colonne di portasanta e la fontana ottagona a labirinto; ai lati del triclinio due fontane ovali viste da grandi finestre, poi chiuse; altri colonnati a sud e a ovest | letto | la scala in tre rampe verso l'arco di Tito manca (riserva 806: è la fronte verso l'Area Palatina) |
| Domus Augustana | due piani con 11 m di dislivello; in alto due peristili sullo stesso asse, nel secondo una vasca con un tempietto su podio unito al portico da un ponte di sette archi; due scaloni scendono al cortile basso quadrato con la grande fontana; una porta nel muro di fondo dà sull'esedra verso il Circo, in origine con un colonnato di marmo | letto | il modello ha 6,9 m di dislivello (quote di Lanciani): Lugli dice 11, Deglane circa 12 sopra il fondo dello stadio. Da ricontrollare |
| Stadio | portico di almeno due piani con ambulacri larghi e semicolonne rivestite di marmo verso l'arena; le due mete a semicerchio sono fontane: «a great garden»; Severo aggiunge i pilastri del muro esterno; l'ovale forse sotto Teodorico; nel mezzo un portico tardo che fa da ingresso a un atrio; tribuna ad abside su due piani, sotto tre stanze, dietro un corridoio con volta a cassettoni | letto | conferma ciò che c'è |
| Parte di Severo | arcate «from 20 to 30 metres high» fino ai gradini del Circo; terme sopra, su una piattaforma già preparata da Domiziano; un secondo palco sul Circo, «thirty metres below»; ai piedi delle terme una costruzione di tre piani con finestre | misure tonde | altezze utili per il giro del rilievo |
| Settizodio | nel 1589 aveva tre piani con colonne; colonne di giallo antico, africano e granito, nicchie con fontane e statue; dalla demolizione 33 blocchi di travertino e 104 di marmo | letto | — |
| Medioevo | iscrizione di Valente, Valentiniano e Graziano copiata dall'Anonimo di Einsiedeln «in foro Palatini», che ricorda restauri; Odoacre e Teodorico nel palazzo; Eraclio ricevuto nel 629 nella sala del trono (ATTENZIONE: Platner dà la notizia per respinta: non usarla); San Cesario nel larario del palazzo, con un monastero greco accanto dal IX secolo; San Sebastiano dentro il tempio di Elagabalo; il Settizodio e poi le terme di Severo all'abbazia di San Gregorio; Santa Maria in Pallara fra i resti del tempio dei Cesari | Lugli: la storia medievale del colle è «plunged in almost total obscurity» | il restauro di fine IV secolo (Valente, Valentiniano, Graziano) manca nelle schede: da aggiungere con la fonte, dopo aver riletto l'iscrizione in Platner |

Che cosa NON dà: sezioni, altezze misurate, la forma delle rovine nell'VIII secolo. La pianta pieghevole del Foro (foglio 18) non è stata guardata.
