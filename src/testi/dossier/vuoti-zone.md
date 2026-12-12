# I vuoti della città, passo 4a: zone più larghe dell'ingombro, Campidoglio e teatro di Pompeo (sola ricerca e misura)

13 dicembre 2026, notte (inizio 23:44 del 12). Consegna `src/prove/consegne/consegna-vuoti-4a-zone-capitolium-pompeo-ricerca.md`. Commit di partenza `c3b93e2`, albero pulito; case 2.421 (2.382 + 39 a filo dell'Alta Semita). Nessun file servito toccato. Strumenti ed esiti in `src/prove/gvuoti/p5/` (fuori dal repository): `misura5.js` (valutato nella pagina con `src/prove/gvuoti/sonda.mjs`, porta 8780, `?qualita=media`), esiti in `p5/esiti/misura5.json`, carte in `p5/esiti/misura5-0…3.png` (Campidoglio 300 e 800, Pompeo 300 e 800).

**Fatto**: A1-A3 misurati, A4 vedute, B fonti, C proposta e buchi (13 dicembre, verso l'1). Riserve aperte da questo passo: 1139-1141.

## Come è misurato

- **Zone**: lette da `RM.zone` nella pagina (centro nel mondo, raggio, quota `h`, `dal`).
- **Ingombro**: ripresa ortografica dall'alto, celle di 2,5 m, di tutto ciò che non è suolo, vie, case, vita, scene; ogni voce di `M` col suo colore (`userData.mon`), per sapere di chi è ogni cella. Come nel passo 1, la ripresa ignora lo shader della rovina: nell'800 i monumenti contano interi.
- **Lotti**: il ciclo dei lotti di `js/citta.js` (righe 128-155) riletto dalla pagina e rifatto identico con un registro al posto dei `continue` (come `gvuoti/misura.js`): 2.405 lotti riusciti, uguali a quelli della pagina (2.382 case + 23 tolti dalle esclusioni tarde). Per ogni lotto del riquadro: il primo motivo dello scarto, TUTTI i motivi di `libero()` (zone, vie, horti, acquedotti), la prova del pendio (righe 139-140) sul terreno di oggi e sul terreno senza le zone del monumento (le zone tolte per un attimo da `RM.zone` e rimesse), e quanto la casa nominale del lotto (43 x 43 m più 5 m attorno, girata con la griglia del quartiere) cade su un monumento.
- **Terreno nudo**: ogni cella non fiume, monumento, casa (rettangolo di `RM.isolati` presente nell'anno), via, vicolo, piazza, horti o prato. Il «perché» della cella nuda è quello del lotto della griglia in cui cade (come il passo 1).
- Riquadri: Campidoglio x −62…8, z −38…32 (49 ha); Pompeo x −132…−54, z −76…0 (59,3 ha).

## A. Misura

### A1. Le zone come sono e l'ingombro vero

| luogo | zona (nel mondo) | spiana? | area della zona | ingombro della voce dentro la zona | altri monumenti dentro la zona |
|---|---|---|---|---|---|
| Campidoglio, voce `giove` (x −29, z 0, ry 0,5) | un cerchio, centro (−29; 0), raggio 7,5 (75 m), sfumatura 7 (70 m) | SÌ: `h` = 5,89 (58,9 m); il cerchio è il ripiano della cima, la sfumatura il cono dei fianchi | 1,77 ha | tempio 0,35 ha (300 e 800) | nessuno: Giunone Moneta (−19,6; −13,2), Tabularium (−14,5; −5,2), scale Gemonie, Veiove (non c'è) stanno fuori |
| Pompeo, voce `pompeo` (x −94,3, z −30,8, ry −π/2) | due cerchi di raggio 10 (100 m): centri (−94,3; −30,8) e (−80,3; −30,8) | SÌ: `h` = 1,95; il Campo Marzio è piano (terreno grezzo 1,6-2,2 lì attorno), lo spianamento sposta poco | 5,70 ha | teatro, scena, portico, tempio: 3,65 ha nel 300, 3,42 nell'800 (tutto dentro la zona) | area sacra di largo Argentina 0,23 ha (le sue zone, due cerchi di 40 m a (−70,3; −33,5) e (−70,3; −28,5), toccano il lato est) |

Monumenti nei riquadri (ettari di impronta dall'alto, 300): Campidoglio: foro di Traiano 1,95, portico d'Ottavia 1,48, Tiberiana 1,40, foro di Cesare 1,15, Marcello 1,02, Balbo 0,91, fori 0,65, Giulia 0,48, **Giove 0,35**, Emilia 0,31, mercati di Traiano 0,24, horrea Agrippiana 0,20, Castori 0,19, **Tabularium 0,18**, Concordia 0,15, Olitorio 0,14, … **Giunone Moneta 0,067**, scale Gemonie 0,045, `campidoglio` (carcere e Dei Consenti) 0,037. Pompeo: **Pompeo 3,65**, Saepta 2,61, stadio di Domiziano 1,81, terme di Agrippa 1,01, odeon 0,78, Balbo 0,73, terme di Nerone 0,67, portico d'Ottavia 0,56, largo Argentina 0,53, Pantheon 0,36 più la piazza 0,27, Iseo 0,15. L'Hecatostylum non c'è (manca nel modello: `teatri.md`, sezione 1).

### A2. Il terreno nudo che dipende dalla zona, e i lotti che la zona scarta

| luogo, anno | nudo nel riquadro | nudo dentro la zona | nudo nell'orlo (entro 54 m dal bordo) | nudo il cui lotto è scartato DALLA zona | lotti scartati dalla zona |
|---|---|---|---|---|---|
| Campidoglio 300 | 23,0 ha | 1,37 ha | 2,77 ha | **2,00 ha** | 7 |
| Campidoglio 800 | 23,2 ha | 1,37 ha | 2,77 ha | 2,00 ha | 7 |
| Pompeo 300 | 29,8 ha | 1,82 ha | 4,41 ha | **3,17 ha** | 22 |
| Pompeo 800 | 30,3 ha | 1,80 ha | 4,41 ha | 3,16 ha | 22 |

Zona meno ingombro della voce: Campidoglio 1,77 − 0,35 = **1,42 ha**; Pompeo 5,70 − 3,88 = **1,82 ha** (nel 300). Un lotto è scartato se il suo CENTRO sta a meno di raggio + 24 m dal centro della zona (`libero`, riga 80: `r + 2,4`), quindi la zona tiene senza case una corona fino a 99 m (Campidoglio) e 124 m (Pompeo) dal centro.

**I lotti scartati dalla zona, uno per uno** (centro nel mondo; «su monumento»: quota della casa nominale, più 5 m attorno, che cade sull'impronta dei monumenti nel 300; uguale nell'800; «pendio»: la prova delle righe 139-140 sul terreno di oggi, che scarta oltre 2,2):

Campidoglio (tutti col solo motivo della zona, densità già passata; nessuno tocca una via):

| lotto | x, z | dal bordo della zona | su monumento | pendio oggi | esito se la zona non ci fosse (terreno di oggi) |
|---|---|---|---|---|---|
| 12,3,−3 | −36,09; 1,57 | dentro, 2 m | 0 | 1,19 | nascerebbe: orlo ovest della cima |
| 12,3,−2 | −32,83; 6,12 | dentro, 3 m | 0 | 1,44 | nascerebbe: orlo sud-ovest della cima |
| 12,4,−4 | −34,78; −6,25 | fuori, 10 m | 0 | **2,57** | NO: pendio (il cono della sfumatura) |
| 12,4,−3 | −31,53; −1,69 | dentro, 45 m | **0,42 (Giove)** | 0 | NO: sul tempio |
| 12,5,−4 | −30,23; −9,5 | fuori, 21 m | 0 | **3,00** | NO: pendio |
| 12,5,−3 | −26,97; −4,94 | dentro, 22 m | 0,10 (Giove) | 0,04 | sul fianco del tempio: solo stretta |
| 12,5,−2 | −23,72; −0,38 | dentro, 22 m | 0,09 (Giove) | 0,01 | davanti al tempio: solo stretta |

Pompeo (tutti col solo motivo della zona, tranne tre che cadono anche nelle zone di largo Argentina; densità già passata; nessuno tocca una via):

| lotto | x, z | dal bordo | su monumento | dove |
|---|---|---|---|---|
| 0,−3,6 | −104,06; −35,16 | fuori, 7 m | 0,04 | a ovest della cavea, presso il tempio di Venere |
| 0,−2,5 | −98,93; −41,19 | fuori, 14 m | 0 | a nord-ovest della cavea |
| 0,−1,5 | −93,34; −41,64 | fuori, 9 m | 0 | a nord, fra cavea e odeon |
| 0,1,5 | −82,18; −42,54 | fuori, 19 m | 0 | a nord del portico, oltre la striscia dell'Hecatostylum di Lanciani (z −38,8…−37,4) |
| 16,0,−5 | −78,27; −41,75 | fuori, 11 m | 0 | come sopra, più a est |
| 16,−4,−2 | −94,71; −19,08 | fuori, 17 m | 0 | a sud della cavea, capo sud |
| 16,−1,−5 | −83,62; −40,09 | dentro, 1 m | 0,04 | a nord del portico, SULLA striscia dell'Hecatostylum |
| 16,−2,−5 | −88,97; −38,44 | dentro, 7 m | 0,32 | idem, attaccato al muro nord del portico |
| 16,−5,−4 | −103,37; −28,12 | dentro, 5 m | 0,21 | contro la facciata, accanto al tempio di Venere |
| 16,−2,−2 | −84,01; −22,39 | dentro, 8 m | 0,20 | contro il muro sud del portico |
| 16,0,−2 | −73,31; −25,7 | dentro, 14 m | 0,48 | angolo sud-est del portico, zona di Argentina |
| 16,−4,−5; 16,−4,−4; 16,−4,−3; 16,−3,−5; 16,−3,−4; 16,−2,−4; 16,−1,−4; 16,−1,−3; 16,0,−4; 16,0,−3; 16,1,−3 | | dentro | 0,62-1,00 | sul teatro, sul portico o su Argentina |

Quindi a zona stretta all'ingombro (con un margine di strada) nascerebbero col ciclo di oggi **al più 2 lotti al Campidoglio** e **al più 6 a Pompeo** (più 2-4 stretti contro i muri, che non contano: fra muro e casa resta meno di una via).

### A3. Che cosa tiene nudo lo stesso terreno anche a zona stretta

**Campidoglio.** Del nudo del riquadro (23 ha) solo 2,0 ha dipendono dalla zona di Giove; nella macchia 5 del passo 1 (5,7 ha) la zona era il 47% e il pendio il 44%. Le altre cause, per ettari di nudo nel riquadro (300): via 5,3 (soprattutto il clivo Capitolino, vie 14 e 41, e il vico Iugario: lotti col centro a meno di 25 m dall'asse), zone dei fori 3,4, densità 2,4, spazio attorno alle case 2,2, pendio 1,7, zona di Balbo 1,6, fiume 0,9, zona del portico d'Ottavia 0,9, casa sulla via 0,6. Attorno alla cima (lotti a meno di 60 m dal bordo della zona che la zona NON scarta): 5 pendio, 3 via, 2 zone dei fori, 1 riuscito.
- **Il pendio è fatto dalla zona stessa.** La zona spiana la cima a 58,9 m e sfuma su 70 m verso il terreno grezzo, che a 100 m dal centro sta a 3-14 m: la sfumatura fa un cono ripido. Lotti scartati oggi per pendio che sul terreno grezzo sarebbero piani: (−39,34; −2,99) 5,30 contro 0,81; (−40,65; 4,82) 4,10 contro 0,45; (−37,39; 9,38) 4,37 contro 0,41; (−29,58; 10,68) 4,17 contro 0,26. Altri tre sono ripidi anche senza la zona: (−21,11; −16,01) 4,98; (−17,86; −11,45) 4,07; (−13,30; −14,70) 4,50 (fianchi dell'Arx, verso la sella e il Foro).
- La zona NON si può stringere per far nascere case: con il raggio più piccolo la cima si abbasserebbe e il cono cambierebbe (cambia `RM.h`, quindi la tenuta di tutte le case vicine e i ranghi di tutte: riserva 913); e senza zona i lotti dentro la cima avrebbero pendio 3,3-5,5 (colonna «senza zona» di `misura5.json`): sul terreno grezzo la cima è un dosso, non un ripiano.
- Conclusione per il Campidoglio: **stringere la zona non basta e non serve**: dentro la zona c'è l'area Capitolina (sezione B), fuori il nudo è via, pendio (in parte fatto dal cono della zona) e zone dei fori.

**Pompeo.** Del nudo del riquadro (29,8 ha) 3,2 ha dipendono dalla zona di Pompeo; la causa più grande è la densità (8,2 ha: regione IX, `FITTEZZA` 0,6, `dens` 0,78), poi spazio attorno alle case 5,5, via 3,0, zone dell'odeon 1,6 e del Pantheon 1,6, mura 1,3 (fuori riquadro utile), zona «libera» dello stadio 1,1. Nessun pendio (0 ha: il Campo Marzio è piano). Attorno alla zona (lotti a meno di 60 m dal bordo che la zona non scarta): 7 densità, 6 riusciti, 1 via, 1 terme di Agrippa, 1 Argentina. Quindi, a zona stretta, nella corona di Pompeo resterebbero comunque nudi i lotti scartati a caso dalla densità (circa uno su cinque nella IX): le macchie 6 e 31 sono per metà densità (6: zona 57%, densità 35%; 31: densità 49%, zona 33%).
- Conclusione per Pompeo: stringere la zona libera **circa 1,8 ha** di corona (6 lotti con la casa intera fuori dall'ingombro), ma non chiude le macchie: la parte a nord (fra cavea, odeon e terme di Agrippa) resta per un terzo densità.

### A4. Vedute (`src/prove/gvuoti/p5/vedute/`; aperte e guardate: tutte quelle del 300, e dell'800 `cap-alto`, `cap-sud`, `pom-alto`, `pom-terra-nord`; le altre dell'800 non aperte; nell'800 lo stesso quadro, con case a rudere e la piazza a chiazze ma la rampa ancora leggibile; `qualita=media`, 1280 x 800; strumento `gvuoti/vedi.mjs` con `p5/viste5.json` e `p5/viste5b.json`)

- `cap-alto-300` (camera 420 m sopra, a sud): il tempio di Giove solo, in mezzo a una cupola di terra nuda larga circa 200 m; a nord, subito dietro il tempio e sull'Arx attorno a Giunone Moneta, le case arrivano fino all'orlo; a est una scarpata scura e ripida verso Tabularium e Foro; a sud il clivo Capitolino che sale; a ovest, verso il Foro Olitorio, una lingua di lastricato chiaro che sale sul fianco (vedi sotto).
- `cap-alto-800`: uguale, la cupola d'erba secca e qualche macchia; le case del nord sono ruderi a recinto con alberi.
- `cap-sud-300` e `-800` (camera 30 m sopra il vico Iugario, a sud): da sotto il colle è un monte di terra liscia con in cima il tempio; a sinistra **il lastricato della piazza del Foro Olitorio sale sul fianco del colle come una rampa bianca**: la sfumatura della zona di Giove (70 m) alza il terreno anche sotto l'angolo nord-est della piazza (`PIAZZE` in `js/citta.js`, «Foro Olitorio» e «Area davanti ad Apollo e Bellona»). Quote misurate con `p5/quote5.js` (esito `p5/esiti/quote5.json`), con la zona e senza: vertice comune (−39,2; 3) 28,4 m contro 3,8; vertice (−35,5; 9) 30,2 contro 3,9; punto dentro la piazza (−38; 5) 39,8 contro 4,3; il resto della piazza resta a 0-9 m. Il commento di `PIAZZE` riporta da Platner e Ashby una piazza lastricata di circa 125 x 40-50 m fra il teatro di Marcello e il Campidoglio (non riletta in questo passo): una piazza, non una rampa su per il fianco. Riserva 1139.
- `cap-terra-basso-300` (camera fra le colonne di un tempio del Foro Olitorio): la stessa rampa lastricata con le punte gialle della scarpata, il tempio in cima. Non vale come veduta da terra libera (colonne davanti), vale per la rampa.
- `cap-cima-300` e `-800` (camera 3 m sopra la cima, a ovest del tempio, verso sud-ovest): solo terra liscia fino all'orlo. `cap-terra-ovest-300` e `-800`: camera dentro una forma scura sul fianco est del clivo (come `t5-300` del passo 1): NON valgono.
- `pom-alto-300` e `-800` (camera 450 m sopra, a sud): attorno a teatro e portico una fascia di terra nuda larga 40-100 m su tutti i lati; a nord la fascia arriva all'odeon e alle prime case; il portico e Argentina quasi si toccano a est.
- `pom-terra-nord-300` e `-800` (camera fra cavea e odeon, verso est lungo il lato nord del portico): una piana di terra di circa 100 m, a destra il muro cieco del portico, in fondo le case. Qui Lanciani disegna l'Hecatostylum (sezione B).
- `pom-terra-sud2-300` e `-800` (camera a sud della cavea, verso est lungo il lato sud del portico): a sinistra il muro cieco del portico, a destra una fascia di terra di 30-50 m prima delle case. `pom-terra-sud-300` e `-800`: camera contro il muro di una casa, NON valgono.

## B. Fonti

Tutte lette in rete con client generico, il 13 dicembre 2026 notte. Le frasi fra virgolette sono copiate dalla pagina (al più 125 caratteri per volta, limite dello strumento: dove la frase è più lunga c'è «…»).

### B1. Campidoglio

1. **Platner e Ashby, *Capitolinus Mons*** (https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/_Texts/PLATOP*/Capitolinus.html; l'indirizzo `Mons_Capitolinus.html` dà 404, quello giusto si trova nell'indice `home.html`).
   - Misure: «with a length of about 460 metres and an average width of 180…»; due cime (nord 39 m, sud 38 m sul Tevere) e la sella fra loro, «Inter Duos Lucos» o Asylum.
   - Fianchi: «It was surrounded by steep cliffs on all sides except the south-east…»; dove la roccia non bastava, scarpate e muri di tufo; la rupe Tarpea all'angolo sud-ovest.
   - Salite: il clivo Capitolino dal Foro alla sella; due scale, Centum Gradus e forse Gradus Monetae; Tabularium ed edifici medievali hanno cancellato le tracce sulla cresta.
   - **Case**: «By the middle of the first century the whole hill, with the exception of the area Capitolina» «, the actual sites of the temples, and the steepest parts of the slopes, was occupied by private houses»; «Remains of these houses have been found on the Arx near the church of S. Maria in Aracoeli» «, and at the foot of the stairway leading from the Piazza d'Aracoeli to the church». Nella prima Repubblica una legge vietò ai patrizi di abitare sulle due cime (dopo Manlio); nel 93 a.C. terreno dei sacerdoti venduto a privati.
   - NON dice: se le case durano in età imperiale e tarda; quante; sui fianchi ripidi lo esclude (le «steepest parts of the slopes» sono fra le eccezioni).
2. **Platner e Ashby, *Area Capitolina*** (`Area_Capitolina.html`, stesso sito): «The area was surrounded by a wall, and a porticus built in 159 B.C. on the inner side of the wall»; la spianata fu fatta «by building retaining walls and substructures round the edge of the hill and levelling off the surface enclosed»; misure attorno al tempio: a est «about 35 metres from the temple», «On the west it was probably not more than 30 metres wide», «and in front from 40 to 45», «Behind the temple there appears to have been only a narrow space, but wide enough for the passage of a procession»; in tutto «something more than one hectare of surface». Ingresso principale a metà del lato sud-est, dove finiva il clivo; porta Pandana; chiusa la notte. Dentro: statue, trofei, tavole di bronzo, molti tempietti (Fides all'angolo sud-ovest, Iuppiter Feretrius, Custos, Tonans, Ops, Mars Ultor, Fortuna Primigenia, Mens, Venus Erycina, …), Casa Romuli, Curia Calabra, Aedes Tensarum, Atrium Publicum; una casa del custode (aedituus) abbattuta per Iuppiter Conservator. NON dice: lo stato tardo e altomedievale; la forma esatta del recinto.
3. **Platner e Ashby, *Aedes Iovis Capitolini*** (`Aedes_Jovis_Capitolini.html`): «fronted south», asse girato di circa 26,5° a est; lati lunghi del basamento circa 60 m; Stilicone toglie le lamine d'oro delle porte, Genserico metà delle tegole dorate; nel VI secolo ancora fra le meraviglie; dal VII secolo «little known down to the sixteenth century». NON dice: quando cade il tetto, né che cosa ci sia attorno nel medioevo.
4. **Platner e Ashby, *Asylum*** (`Asylum.html`): «an enclosed area in the depression (inter duos lucos) between the two summits of the Capitoline». NON dice misure né edifici.
5. **Platner e Ashby, *Arx*, *Iuno Moneta*, *Scalae Gemoniae*, *Centum Gradus*, *Clivus Capitolinus***: lette in giri precedenti, frasi in `src/testi/topografia-fonti.md` righe 2256, 2304, 2514-2516 (Centum Gradus «of which nothing further is known»; clivo «with an average gradient of 1:8»; l'Aracoeli del IX secolo «changed completely all previous conditions»). Non rilette.
6. **Insula dell'Ara Coeli**, due fonti:
   - Turismo Roma (https://turismoroma.it/it/luoghi/insula-dellara-coeli): «Risalente al II secolo d.C.», «alle pendici del colle del Campidoglio», «almeno cinque piani», un «portico che ospitava botteghe e laboratori»; nel medioevo la chiesa di San Biagio de' Mercato col campanile romanico.
   - Sovrintendenza Capitolina, «L'Insula dell'Aracoeli. Lavori di restauro e allestimento» (PDF, https://www.sovraintendenzaroma.it/sites/default/files/storage/original/application/9ad91a0663547c9869e33e170c780154.pdf; testo estratto con pdftotext, non salvato nel progetto): «Tra il Vittoriano e la scalinata dell'Ara Coeli»; «risparmiato dai lavori di demolizione che interessarono negli anni '30 tutte le pendici del Colle capitolino»; «almeno cinque piani… su una superficie complessiva di circa 800 mq»; «Sopra le tabernae del piano terra si conservano altri due piani».
   - Posto: OpenStreetMap (Nominatim, way 125226020) 41,8941461 N, 12,4822536 E, cioè nella scena (−25,25; −18,29) (`RM.ll`): al piede nord-ovest, fuori dalla zona di Giove (a 34 m dal bordo); nel modello lì ci sono già case. Le due fonti NON dicono che altre case così stessero sui fianchi sud e ovest; la frase della Sovrintendenza dice solo che negli anni '30 si demolì «tutte le pendici», cioè che sulle pendici c'era costruito (di età non detta).
   - Una terza (hmdb.org, «quattro piani, inizio II secolo, su un pendio roccioso già sistemato nel I») l'ho vista solo nel sommario di una ricerca, non aperta: NON usata.

### B2. Teatro e portico di Pompeo

1. **Platner e Ashby, *Porticus Pompei*** (`Porticus_Pompei.html`; `Porticus_Pompeii.html` dà 404): «was a rectangular court, about 180 metres long and 135 wide, in which were four parallel rows of columns»; «adjoining its scaena»; «The central area was laid out as a garden with shady walks»; sulla pianta marmorea «(frgs. 30, 110, and p22)»; bruciato sotto Carino, rifatto da Diocleziano (porticus Iovia e Herculea), forse la «portica Nova» rovinata dal terremoto del 442. NON dice che cosa stesse fuori dal portico (vie, botteghe, case).
2. **Platner e Ashby, *Theatrum Pompei*** (`Theatrum_Pompei.html`): sulla pianta marmorea «(frg. 30; see Jord. FUR 22‑23)»; il portico fuori dalla scena «for the use of the spectators in case of rain»; «The Piazza di Grottapinta still preserves the name and the form of part of the theatre»; restauri di Arcadio e Onorio, ultimo di Simmaco per Teodorico fra il 507 e il 511. NON dice nulla di ciò che stava attorno.
3. **Platner e Ashby, *Hecatostylon*** (nessuna pagina propria: il testo sta nell'indice della lettera H, `H.html`, p. 251): un portico di cento colonne (Marziale II 14, 9 e III 19, 1); «represented on a fragment (31) of the Marble Plan as a row of columns on each side of a long wall» lungo il lato nord del portico di Pompeo, di cui forse faceva parte; bruciato nel 247 (Girolamo); «the plane grove which surrounded it was adorned with bronze statues of wild beasts (ferae)». NON dà misure né larghezza.
4. **Platner e Ashby, *Campus Martius*** (`Campus_Martius.html`): sotto Augusto e dopo, «by the time of the Antonines, all of this district except the north-west section, which was still kept open, was covered with many of the most wonderful structures in Rome, circuses, theatres, porticoes, baths…»; le case private «did not begin to multiply to any extent» prima dell'impero, poi «became fairly numerous, for the Regionary Catalogue lists 2777 insulae and 140 domus in Region IX». NON dice dove stessero le case dentro la regione.
5. **Lanciani, *Forma Urbis Romae*, tav. 21** (immagini già scaricate in giri precedenti, `src/prove/ricteatri/img/t21-pompeo.jpg` e `t21-picc.jpg`; GUARDATE in questo passo): l'HECATOSTYLVM è un lungo portico a due file di colonne attaccato a tutto il lato nord del portico, con la nota «Forma V. 31» e la citazione «centum pendentia tecta columnis»; a nord, oltre, gli isolati moderni di Sant'Andrea della Valle (in rosso, cioè di oggi); presso l'angolo nord-ovest del portico la nota «Gradus»; appena a sud-est del portico muri antichi (in nero) scavati nel 1887-1888 presso Tata Giovanni, senza nome: un edificio antico, di funzione non detta, a pochi metri dal muro sud; a sud e a ovest della cavea solo vie e isolati di oggi (in rosso): per l'antico la tavola lì non dice nulla; misure dalla tavola già riportate sulla scena in `teatri.md`, sezione 1 (striscia dell'Hecatostylum z −38,8…−37,4, x −90,6…−74,3).
6. **Pianta marmorea, frammenti attorno a Pompeo**: Packer, AJA 2006, fig. 2 in rete (`src/prove/ricteatri/dl/aja/img/Packer_online_Fig2_large.gif`, GUARDATA): il disegno dei frammenti 30-39 col THEATRVM, la scena col portico a colonne e «…STYLVM» a nord; mostra solo teatro, scena e portico, nessun isolato di case attorno nei pezzi riprodotti. Stanford Digital FUR (https://formaurbis.stanford.edu/fragment.php?record=31): «certificate rejected» dallo strumento, non aggirato.

### B3. Che cosa le fonti permettono, in breve

- **Dentro la zona di Giove = area Capitolina**: recinto murato con portico, più di un ettaro, 30-45 m attorno al tempio, piena di tempietti e statue. Non case, ma nemmeno terra nuda: è un luogo costruito, non disegnato (manca il recinto, mancano i tempietti).
- **Fianchi del Campidoglio**: fino al I secolo a.C. case su quasi tutto il colle fuori dall'area, dai siti dei templi e dalle parti più ripide; resti di case sull'Arx presso l'Aracoeli; l'insula dell'Ara Coeli (II secolo) al piede nord-ovest. Per le età imperiale e tarda sui fianchi sud e ovest nessuna fonte letta.
- **Attorno a Pompeo**: a nord l'Hecatostylum (portico lungo quanto il lato nord, con un boschetto di platani attorno: Platner); a sud-est muri antichi senza nome a ridosso del portico (Lanciani); a sud e a ovest nessuna fonte letta dice che cosa ci fosse; la regione IX contava 2.777 insulae (Catalogo regionario, per Platner), quindi case fitte nella regione, non dette per luogo.

## C. Proposta per chi costruisce

Regola che vale per tutti e due i luoghi: **le zone NON si toccano.** Una zona con `h` spiana il terreno (`RM.h` in `js/base.js`); cambiarne raggio o forma cambia la quota sotto le case vicine, quindi la loro tenuta e i ranghi d'abbandono di tutte le 2.421 case (riserva 913); e `libero()` è nel ciclo dei lotti, che consuma i numeri a caso della città: un lotto in più lì cambia tutte le case dopo. Il campo `fermo` (`RM.pianiFermi`) non serve al posto della zona: tocca solo i vertici della maglia del suolo, non `RM.h`, quindi togliendo la zona la cima del Campidoglio tornerebbe un dosso (pendio 3,3-5,5 dentro, A3) e il Campo Marzio cambierebbe quota di 2-6 m. Se servono case nuove, nascono DOPO i ranghi come le case a filo (blocco «LE CASE A FILO DELLE VIE» in `js/citta.js`): posti scritti a mano, numeri a caso da un filo loro (`semePosto` con un seme nuovo, per esempio 8001 + indice), rango, tenuta e storia dalla casa di prima più vicina, misure e verso dalla griglia del quartiere del lotto, stesse esclusioni (vie col passo di un vicolo, horti, fiume, mura, acquedotti, `SENZA_CASE`, pendio oltre 2,2) salvo la sola zona del monumento di cui si fa l'eccezione, con la casa intera ad almeno 10 m dall'ingombro misurato (A2).

### C1. Campidoglio

| che cosa | dove (scena) | decisione | fonte | in pagina |
|---|---|---|---|---|
| zona `giove` | cerchio (−29; 0), r 7,5, sfumatura 7, `h` 5,89 | **resta com'è** | — | — |
| dentro la zona (1,42 ha meno il tempio) | la cima spianata | **aperto, ma costruito: l'area Capitolina**, recinto murato con portico all'interno, 30 m a ovest del tempio, 35 a est, 40-45 davanti (a sud), stretto dietro; dentro tempietti, statue, Casa Romuli, Curia Calabra. Nessuna casa. Lavoro di COSTRUZIONE, non di case: muro e portico sull'orlo del ripiano (un rettangolo girato con il tempio, ry 0,5, circa 11-12 x 13-14 unità, cioè più di un ettaro), qualche tempietto a schema | Platner e Ashby, *Area Capitolina* (B1, 2); il numero, la forma e il posto dei tempietti NON sono dati (salvo Fides all'angolo sud-ovest) | scheda di Giove: «Attorno al tempio l'area Capitolina, chiusa da un muro con un portico (159 a.C.); misure da Platner e Ashby; tempietti e statue a schema» |
| i 2 lotti dell'orlo ovest e sud-ovest della cima | (−36,09; 1,57), (−32,83; 6,12) | **niente case**: cadono sull'orlo dell'area e sui muri di sostegno | Platner, *Area Capitolina* («retaining walls and substructures round the edge») | — |
| fianchi sud, ovest, nord-ovest (il cono della zona) | anello fra 75 e 145 m dal centro | **niente case**: rupi | Platner, *Capitolinus Mons*: «steep cliffs on all sides except the south-east»; case escluse dalle «steepest parts of the slopes» | — |
| fianco sud-est (verso Foro e clivo) | fra clivo Capitolino, tempio di Saturno, Tabularium | **già coperto** da via, tempio di Saturno, portico degli Dei Consenti, Tabularium | — | — |
| Arx e piede nord-ovest | (−25; −18) e attorno | **case già presenti** (l'insula dell'Ara Coeli cade fra le case del modello) | Platner, *Capitolinus Mons* (resti di case presso l'Aracoeli); Sovrintendenza e Turismo Roma (insula del II secolo, cinque piani, botteghe) | eventualmente nel piede: «sul pendio nord-ovest un'insula del II secolo, conservata» |
| piazza del Foro Olitorio sul fianco (riserva 1139) | vertici (−39,2; 3), (−35,5; 9) | la piazza non deve salire sulla sfumatura della zona: tagliare le celle della piazza dove `RM.h` supera di più di 1 unità la quota del suo bordo basso (o dove il pendio passa 2,2), senza toccare `RM.h` | commento di `PIAZZE` (Platner, *Forum Holitorium*, non riletto qui) | — |

**Case nuove: 0.** Peso: nessuna casa; il recinto dell'area Capitolina è un lavoro di costruzione a parte (ricerca già fatta qui per misure e contenuto; mancano pianta e alzato: buchi 1 e 2).

### C2. Teatro e portico di Pompeo

| che cosa | dove (scena) | decisione | fonte | in pagina |
|---|---|---|---|---|
| zona `pompeo` | due cerchi r 10 a (−94,3; −30,8) e (−80,3; −30,8), `h` 1,95 | **resta com'è** (vedi la regola sopra) | — | — |
| striscia nord, attaccata al portico | x −90,6…−74,3, z −38,8…−37,4 (Lanciani riportato, `teatri.md` sezione 1) | **aperto/monumento: l'Hecatostylum** (portico lungo, colonne sui due lati di un muro), da costruire come monumento, non case; lotti (−83,62; −40,09) e (−88,97; −38,44) restano senza case | Platner, *Hecatostylon* (frammento 31); Lanciani tav. 21; Packer fig. 2 («…STYLVM») | scheda nuova o di Pompeo: «A nord il portico delle cento colonne, sulla pianta marmorea; misure da Lanciani» |
| oltre la striscia, a nord del portico | lotti (−82,18; −42,54), (−78,27; −41,75) | **aperto, a terra verde con alberi** (il boschetto di platani attorno all'Hecatostylum), non case; larghezza del boschetto NON data: schema | Platner, *Hecatostylon* («the plane grove which surrounded it») | «attorno, un boschetto di platani con statue di bronzo di belve (Platner e Ashby): disegnato a schema» |
| fra cavea e odeon, a nord-ovest | lotti (−98,93; −41,19), (−93,34; −41,64) | **ipotesi: case** (regione IX fitta: 2.777 insulae), da tenere 10 m fuori dalla cavea e dal capo ovest dell'Hecatostylum (x −90,6); se il boschetto arriva fin qui, niente | Platner, *Campus Martius* (fonte generale); nessuna fonte per il posto | piede: «attorno al teatro di Pompeo le case sono un'ipotesi: le fonti lette dicono quante erano nella regione, non dove» |
| a ovest della cavea | lotto (−104,06; −35,16) | **ipotesi: casa**, ma tocca il tempio di Venere per 0,04: va spostata o ristretta di 5 m a ovest | come sopra | come sopra |
| a sud della cavea, capo sud | lotto (−94,71; −19,08) | **ipotesi: casa** | come sopra | come sopra |
| a sud del portico, metà est | muri neri di Lanciani (Tata Giovanni, scavi 1887-1888), pochi metri a sud del muro sud; posto NON riportato sulla scena in questo passo | edificio antico senza nome: prima riportarlo dalla tavola e guardare se lì ci sono già case del modello; poi decidere | Lanciani tav. 21 | — |
| contro i muri (lotti a 1-8 m dentro la zona) | (−103,37; −28,12), (−84,01; −22,39), (−73,31; −25,70) | **niente**: fra casa e muro resterebbe meno di una via | — | — |

**Case nuove: al più 4** (le quattro «ipotesi»), con il meccanismo dopo i ranghi. Peso: circa 4 x 60 = 240 triangoli nel 300, 4 x 230 = 920 nell'800 (stima della consegna, non misurata); disegni +0 se entrano nelle istanze delle case come le case a filo. Il terreno nudo che chiudono: circa 4 x 0,25 ha = 1 ha su 3,2 della zona (A2); il resto della corona resta aperto per fonte (Hecatostylum e boschetto, 0,6 ha circa) o vuoto per densità (A3, 8,2 ha nel riquadro: questo NON è della zona e non si chiude qui).

### C3. Buchi (scritti in `src/testi/fonti-mancanti.md`, «Altro», righe A10-A13)

1. **Pianta dell'area Capitolina**: forma del recinto, posto delle porte e del portico. Cercato: Platner e Ashby (*Area Capitolina*, *Capitolinus Mons*, *Aedes Iovis Capitolini*, *Asylum*), letti; non cercati: Mura Sommella, Albertoni e Damiani 2008, Lugli 1946 (biblioteca o pannello).
2. **Stato tardo dell'area Capitolina e della cima** (IV-IX secolo). Platner: «little known down to the sixteenth century». Non cercato altrove.
3. **Case sui fianchi del Campidoglio in età imperiale** oltre l'insula dell'Ara Coeli. Cercato: Platner *Capitolinus Mons* (solo fino al I secolo a.C.), Sovrintendenza e Turismo Roma (solo l'insula). Da cercare: Packer 1971 sulle insulae, Lugli 1946.
4. **Frammenti 30, 31, 110 e p22 della pianta marmorea** (larghezza dell'Hecatostylum, che cosa c'è a nord e a sud del portico). Cercato: Stanford Digital FUR, `fragment.php?record=31`: «certificate rejected», non aggirato; Packer fig. 2 guardata (solo teatro, scena, portico). Come: l'utente nel suo browser, o Carettoni 1960 / Rodríguez Almeida 1981 in biblioteca.
5. **Che cosa stava a sud e a ovest del teatro di Pompeo** in età imperiale. Cercato: Platner (*Theatrum Pompei*, *Porticus Pompei*, *Campus Martius*), Lanciani tav. 21 (solo l'edificio senza nome a sud-est). Da cercare: il testo dell'AJA 2006 (già nella riga dei Teatri), Monterroso 2010.
