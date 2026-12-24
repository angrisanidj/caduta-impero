# Costantinopoli, la nuova Roma (sola ricerca)

Fascicolo aperto il 23 dicembre 2026 da un subagente di sola ricerca. Nessun file del progetto toccato. Dati grezzi scaricati in cartella temporanea fuori dal progetto.

Certezza: **A** resti visibili / fonte antica letta; **B** probabile (studi moderni riportati); **C** discusso o ricostruzione.
Metodo: OpenStreetMap (Overpass, licenza ODbL, 23 dicembre 2026) per i resti ancora in piedi; coordinate di Wikipedia inglese (API `prop=coordinates`, che copia i dati degli infobox: **per monumenti scomparsi sono posizioni indicative**, vanno sempre controllate su una pianta con scala); testi di Wikipedia inglese LETTI via pagina (le note a piè pagina dànno gli autori citati: sono fonti di seconda mano, nelle sezioni sotto è detto quando). Fonti primarie antiche: vedi §5 (rinvii, dove non ancora lette è detto).

## 1. Coordinate (tabella per chi costruisce, parte A: ciò che si regge su OpenStreetMap)

### 1.1 Mura di Teodosio (terrestri), OpenStreetMap, vie `historic=citywalls`
Catena di linee `İstanbul Surları` (id way 23261420, 1478722712, 1478722706, 963913184, 23276324, 23276385, 23276399; 1478722718, 23273309, 23273457, 1154441188) ricampionata ogni circa 300 m, da sud (Torre di Marmo) a nord (Blachernae). Lunghezza totale misurata sui vertici: circa 5,6-5,7 km (in accordo con i 5,7 km di Wikipedia, che cita Turnbull). **A** per il tracciato (resti in piedi), la fonte di OSM è il rilievo da aerofoto Maxar.

| Punto | lat | lon |
|---|---|---|
| Torre di Marmo (Mermer Kule Burcu, edificio, way 23261483) | 40.98858 | 28.92086 |
| estremo sud della linea muro (way 1154441188) | 40.98887 | 28.92115 |
| muro, vertice (estremo sud del way 23273457) | 40.98902 | 28.92015 |
| Porta d'Oro / Altın Kapı (nodo OSM 3400118167, «Golden Gate») | 40.99296 | 28.92264 |
| Yedikule Hisarı (Wikipedia, centro) | 40.99335 | 28.92309 |
| muro, vertice (way 23273309 / 1478722718) | 40.99245 | 28.92335 |
| muro, vertice | 40.99420 | 28.92207 |
| muro, vertice | 40.99708 | 28.92129 |
| muro, vertice | 40.99915 | 28.92072 |
| Porta di Belgrado (nodo OSM 1035582478, `historic=city_gate`, C5) | 40.99983 | 28.92054 |
| muro, vertice | 41.00225 | 28.92101 |
| muro, vertice | 41.00483 | 28.92162 |
| Silivrikapı / Porta di Pege, nodo OSM 1055512571 (C5) | 41.00608 | 28.92183 |
| muro, vertice | 41.00819 | 28.92253 |
| muro, vertice | 41.01100 | 28.92258 |
| muro, vertice | 41.01409 | 28.92207 |
| muro, vertice | 41.01676 | 28.92290 |
| muro, vertice | 41.01920 | 28.92442 |
| muro, vertice (Topkapı a est del muro) | 41.02251 | 28.92730 |
| muro, vertice | 41.02418 | 28.92912 |
| muro, vertice | 41.02707 | 28.93207 |
| muro, vertice | 41.02868 | 28.93404 |
| muro, vertice (verso Blachernae) | 41.03057 | 28.93560 |
| Blachernae / Palazzo del Porfirogenito (Tekfur Sarayı, Wikipedia) | 41.03389 | 28.94028 |
| Eğrikapı / Porta Kaligaria (nodo OSM 5787843345, c12) | 41.03647 | 28.93940 |

Note: le porte militari principali (Porta di San Romano, Rhegion, Charisius/Edirnekapı, Porta Aurea ecc.) sono nominate dal testo di Wikipedia ma **OSM ha un nodo solo per Belgrad, Silivri, Altın Kapı, Eğri, Narlı (40.99478, 28.92948, nodo 14065280608: porta di epoca ottomana a sud del Yedikule?)**; per le altre, non trovate in OSM come `city_gate`: da prendere da una pianta con scala (buco n. 1).

### 1.2 Altri luoghi con coordinata (OSM o Wikipedia; certezza della POSIZIONE)
| Luogo | lat | lon | Origine | Certezza |
|---|---|---|---|---|
| Santa Sofia (edificio, way 109862851) | 41.00851 | 28.98000 | OSM | A |
| Santa Irene / Hagia Irene | 41.00972 | 28.98111 | Wikipedia | A |
| Milion (nodo OSM 1908677124, `historic=monument`) | 41.00807 | 28.97802 | OSM | A (la pietra è il segno; il vero Milion, un arco, era qui: B) |
| Ippodromo, centro (Wikipedia) | 41.00639 | 28.97583 | Wikipedia | B |
| Colonna Serpentina (OSM 415157636) | 41.00566 | 28.97511 | OSM | A (in situ, sulla spina) |
| Obelisco di Teodosio (Wikipedia) | 41.00590 | 28.97540 | Wikipedia | A (in situ) |
| Gran Palazzo (Wikipedia) | 41.00583 | 28.97722 | Wikipedia | C (indicativo; il palazzo era una vasta area a sud-est di Santa Sofia) |
| Museo dei Mosaici del Gran Palazzo | 41.00429 | 28.97743 | OSM | A (pavimento del peristilio, in situ) |
| Bucoleon (Wikipedia; resti del muro sul mare) | 41.00250 | 28.97556 | Wikipedia | A (muro in piedi) |
| Magnaura Sarayı, resto («ruins», nodo OSM 1652694014) | 41.00545 | 28.97966 | OSM | C (il nome è del rilievo OSM; l'identificazione con la Magnaura è discussa) |
| Santi Sergio e Bacco / Küçük Ayasofya (way 303179753) | 41.00274 | 28.97220 | OSM | A |
| Colonna di Costantino / Çemberlitaş (Wikipedia) | 41.00861 | 28.97111 | Wikipedia | A (in situ) |
| Foro di Costantino (Wikipedia) | 41.00900 | 28.97100 | Wikipedia | B (il foro era ovale attorno alla colonna) |
| Cisterna Basilica (Yerebatan, Wikipedia) | 41.00806 | 28.97778 | Wikipedia | A |
| Cisterna di Filosseno / Binbirdirek (OSM) | 41.00761 | 28.97442 | OSM | A |
| Foro di Teodosio / Beyazıt (Wikipedia) | 41.00972 | 28.96361 | Wikipedia | B |
| Foro di Arcadio / Colonna di Arcadio, resti (Wikipedia) | 41.00780 | 28.94310 | Wikipedia | B (Avrat Taşı: solo base) |
| Foro del Bue (Wikipedia) | 41.01000 | 28.95306 | Wikipedia | C |
| Colonna di Marciano / Kıztaşı (OSM 3236233297 e Wikipedia) | 41.01543 | 28.95028 | OSM | A (in situ) |
| Santi Apostoli (sito della Fatih Camii) | 41.01972 | 28.94972 | Wikipedia | B (il sito, la forma no) |
| Cisterna di Aspar (Çukurbostan, Wikipedia) | 41.02583 | 28.94972 | Wikipedia | B |
| Cisterna di Aezio (Karagümrük, Wikipedia) | 41.02778 | 28.93917 | Wikipedia | B |
| Cisterna di Mocio (Wikipedia, coordinata dubbia: da controllare) | 41.01028 | 28.93472 | Wikipedia | C |
| Acquedotto di Valens / Bozdoğan Kemeri (OSM way 23276526, centro) | 41.01616 | 28.95517 | OSM | A |
| Acquedotto di Valens (Wikipedia) | 41.01594 | 28.95556 | Wikipedia | A |
| Porto di Eleuterio (Yenikapı, Wikipedia) | 41.00467 | 28.95222 | Wikipedia | A (scavi Marmaray 2004-2013) |
| Chiesa di San Polieucto (rovine, OSM 4977947521) | 41.01423 | 28.95296 | OSM | A (scavo di Saraçhane) |
| Mirelaion / Bodrum Camii (OSM way 198768798) | 41.00850 | 28.95571 | OSM | A |
| Studion / Imrahor (Wikipedia) | 40.99611 | 28.92861 | Wikipedia | A |
| Kalenderhane (Cristo Akataleptos? attribuzione discussa) | 41.01315 | 28.96037 | OSM | A (edificio), C (titolo) |

Non trovati con coordinate: Porto di Teodosio (Wikipedia: pagina inesistente), Prosphorion, Neorion (pagina senza coordinate), Kontoskalion, Mese (Wikipedia, senza coordinata propria: la via si ricostruisce sui punti: Milion 41.00807,28.97802 → Costantino 41.00861,28.97111 → Teodosio 41.00972,28.96361 → Bue 41.01000,28.95306 → Arcadio 41.00780,28.94310 → Porta d'Oro 40.99296,28.92264, **ipotesi nostra su dati di Wikipedia**), Torre di San Romano ecc. Il Porto di Giuliano/Sofia (Kontoskalion) e quello di Teodosio sono da cercare (buco 2).

## 2. Mura e porte: dati letti (Wikipedia inglese «Walls of Constantinople», letta il 23 dicembre 2026 a due riprese; le note rinviano a Turnbull 2004, van Millingen 1899, Janin 1964, Mango 2001, Bardill 2004)

Fonte di seconda mano; per le misure serve poi un controllo su un testo di primo piano (van Millingen 1899, Meyer-Plath e Schneider 1943: **non letti**).

| Voce | Dato | Fonte citata dalla pagina | Certezza |
|---|---|---|---|
| Mura severiane | a circa 2,8 km (15 stadi) a est del muro di Costantino | nota 10 della pagina | B |
| Muro di Costantino | cominciato nel 324, finito sotto Costanzo II (337-361); dalla chiesa di Sant'Antonio sul Corno d'Oro alla chiesa della Theotokos del Rabdos sul Propontide. Nessuna lunghezza data | note 11-13 | B (tracciato noto per brani e per le fonti; non in OSM) |
| Mura di Teodosio, prima fase | prefetto del pretorio Antemio; finita nel 413 secondo il *Codex Theodosianus*; un'iscrizione scoperta nel 1993 dice nove anni di lavoro dal 404-405 sotto Arcadio | sez. 1.3 | A per il 413 (testo), B per l'iscrizione |
| Terremoti | 25 settembre 437 e 6 novembre 447; quello del 447 abbatté 57 torri; altro grande sisma gennaio 448 | sez. 1.3 | B |
| Ricostruzione dopo il 447 | sotto il prefetto del pretorio Costantino «in un record di 60 giorni» (cronisti e tre iscrizioni); Blu e Verdi fornirono 16.000 uomini (Turnbull 2004) | nota 34, nota 15 | **non «due mesi»: la pagina dice sessanta giorni; le tre iscrizioni dicono lo stesso** (da controllare sul testo delle iscrizioni, CIG 8756-8757: non letto) |
| Lunghezza terrestre | circa 5,7 km, dalla Torre di Marmo al Palazzo del Porfirogenito | nota 37 | A (confermata dal rilievo OSM: 5,6-5,7 km) |
| Muro interno (grande) | spesso 4,5-6 m, alto 12 m, 7-11 corsi di mattoni di circa 40 cm | nota 41 | A |
| Torri del muro interno | 96, alte 15-20 m e larghe 10-12 m; passo 21-77 m (le cortine in genere 40-60 m) | nota 42 | A |
| Muro esterno (antemurale) | spesso 2 m alla base, alto 8,5-9 m; 62 torri superstiti alte 12-14 m e larghe 4 m, a distanza di 48-78 m (Turnbull) | note 45, 47 | A |
| Fossato | circa 20 m dal muro esterno, largo oltre 20 m e profondo fino a 10 m, con un muretto merlato di 1,5 m sul lato interno (Turnbull) | nota 45 | B (dove era asciutto o allagato: discusso) |
| Porte | nove porte maggiori attraverso i due muri, più posterle | nota 54 | A |
| Porta d'Oro | marmo senza malta, tre archi, fiancheggiata dalle torri 9 e 10; data discussa fra Teodosio I e Teodosio II | note 59, 70 | **C per la data** |
| Porta di San Romano | edificio d'ingresso lungo 26,5 m, il secondo dopo la Porta d'Oro (Runciman) | nota 48 | A |
| Porta di Rhegion | la meglio conservata, quasi come nel V secolo | nota 101 | A |
| Mura marittime, Corno d'Oro | lunghe 5.600 m da San Demetrio a Blacherne; alte circa 10 m; Buondelmonti nel 1422 conta 14 porte e 110 torri; 16 porte d'origine bizantina note (van Millingen 1899, p. 194; Runciman 1990, p. 87); in gran parte demolite negli anni 1870 per la ferrovia | sez. «Golden Horn Wall» | A/B |
| Mura marittime, Propontide | quasi 8.460 m più 1.080 m per il muro interno del porto Vlanga; alte 12-15 m; 13 porte e 188 torri (van Millingen 1899, pp. 248-249; Janin 1964, p. 294) | sez. «Propontis Wall» | A/B |
| Mura marittime, data | tradizione: Costantino I; primo riferimento sicuro 439 (Ciro di Panopoli deve riparare le mura e «completare il lato marino»; Bardill 2004, p. 123 n. 21). Cyril Mango dubita che esistessero mura marittime nella tarda antichità: le fonti ne parlano solo verso il 700 (Mango 2001, pp. 24-25). Rinnovate sotto Tiberio III o Anastasio II; sotto Teofilo (829-842) rifatte e alzate | sez. «Sea walls» | **C (divergenza)** |
| Catena del Corno d'Oro | Leone III (717-741) la tese; un capo alla Torre di Eugenio (Sirkeci), l'altro al Kastellion di Galata; barili galleggianti | nota 156 | B; nel 717 la fonte (Wikipedia «Second Arab siege») dice che Leone chiuse il Corno con una catena fra città e Galata: coerente |
| Iscrizione latina | riparazione della porta di Yenikapı dopo il 447 | van Millingen 1899, pp. 180, 263 | A (iscrizione) |

Non letti: la parte restante della pagina (oltre 200.000 caratteri) con Blacherne, Eraclio e Leone V, terremoto del 740.

## 3. Santa Sofia: dati letti (Wikipedia inglese «Hagia Sophia», letta fino a 100.000 caratteri)

- Incendio della seconda chiesa durante la Nika il 13-14 gennaio 532; Giustiniano pone la prima pietra il 23 febbraio 532; architetti Antemio di Tralle e Isidoro di Mileto; inaugurazione il 27 dicembre 537 «cinque anni e dieci mesi» dopo l'inizio (Wikipedia «Constantinople» dà 26 dicembre: **divergenza di un giorno fra due pagine**).
- Misure (infobox): lunghezza 82 m; larghezza 73 m; altezza massima 55 m (interno 55,6 m dopo la ricostruzione); diametro della cupola fra 32,7 e 33,5 m. Nessuna misura di navata nel brano letto. **B** (da rilievo moderno, non letto il rilievo).
- Terremoti del 553 e 557 incrinano la cupola e la semicupola est; nel 558 crolla la semicupola orientale distruggendo ambone, altare e ciborio. Isidoro il Giovane ricostruisce con materiali più leggeri e **alza la volta di 20 piedi bizantini (6,25 m)**, nervata; finita nel 562, nuova dedica il 24 dicembre 562 sotto il patriarca Eutichio. **B**.
- Terremoto dell'869: crolla una semicupola (Basilio I); 989: crolla l'arco ovest della cupola (restauro di Trdat, riapertura 13 maggio 994). 1317: quattro nuovi contrafforti (Andronico II) sui lati est e nord. **Quindi nel 537-852 i contrafforti esterni erano quelli giustinianei; quelli del 1317 non vanno nel plastico.**
- Iconoclastia: editti di Leone III nel 726, rimozione di immagini e statue; Irene (797-802) le ripristina; poi tornano gli iconoclasti; Teofilo mette porte di bronzo con i suoi monogrammi all'ingresso sud. (Perdite di mosaici specifiche: non nel brano.)
- Procopio *Edifici* I.1.21-22 sulla chiesa dopo l'incendio: «una massa carbonizzata di rovine» (Wikipedia; testo non letto direttamente). Il passo della cupola «sospesa dal cielo con la catena d'oro» è letto nella traduzione Lethaby-Swainson (1894) su Fordham (`sourcebooks.web.fordham.edu/source/procop-deaed1.asp`): «come se fosse sospesa dal cielo da una favolosa catena d'oro» (12 parole, citazione ammissibile in forma breve). Il testo di Procopio sul crollo (I.1.70-78) **non è stato letto**: LacusCurtius (`penelope.uchicago.edu/Thayer/E/Roman/Texts/Procopius/Buildings/1A*.html`) ha il certificato scaduto; Gutenberg idem (annotato e passato oltre).

## 4. Ippodromo, acquedotto: dati letti

**Ippodromo** (Wikipedia «Hippodrome of Constantinople»): ampliato da Settimio Severo nel 203; rifatto da Costantino dopo il 324 (nessuna data di fine); obelisco eretto da Teodosio I nel 390 (granito rosa del Karnak, Tutmosi III, circa 1490 a.C., tagliato in tre pezzi; resta la parte alta su piedistallo); colonna Serpentina (tripode di Platea del V sec. a.C., portata da Delfi da Costantino; la testa distrutta nel 1700); lunghezza stimata 450 m, larghezza 130 m, circa 100.000 spettatori; carceres a nord con i quattro cavalli di rame dorato; sphendone a sud; kathisma sul lato est con passaggio privato al Gran Palazzo; l'obelisco murato è di Costantino VII (X sec.). Ultima corsa registrata 1200 (Akyürek). La pagina dà **30.000 morti** per la Nika (Procopio). **B** per misure e capienza (stime: la pagina non cita autore per i 100.000; in letteratura si leggono anche 30-60.000: da controllare, buco).

**Acquedotto di Valente** (Wikipedia «Aqueduct of Valens»): lavori iniziati sotto Costanzo II; date discordanti nella pagina stessa (368 nel testo, 373 nell'infobox); nessun 378. Ponte originale 971 m, tratto superstite 921 m; altezza circa 29 m; pilastri di 3,70 m, arcate inferiori larghe 4 m; arcate 18-73 a doppio ordine, le altre a ordine unico; il tratto superstite scavalca la valle fra le colline dell'Università e della Fatih Camii (oggi sul viale Atatürk). Il sistema: la prima fase 268 km, più una seconda del V secolo di 451 km (la pagina dice anche «oltre 250 km»: **cifre incoerenti nella stessa pagina**). Alimentava il Ninfeo Maggiore nel Foro di Teodosio, le terme di Zeusippo, il Gran Palazzo, tre cisterne all'aperto fuori dal muro di Costantino e la cisterna di Filosseno. Gli Avari lo tagliarono nel 626; Costantino V lo restaurò dopo la siccità del 758. Coordinate 41°00′57,4″N 28°57′20″E (= 41.01594, 28.95556). Fonti citate: Crow 2012, Mango 1995, Mamboury 1953, Müller-Wiener 1977, Janin 1964, Evans 1996, Eyice 1955. **B**.

## 5. Popolazione, peste, assedi: dati letti

**Popolazione** (Wikipedia «Constantinople», letta fino a 100.000 caratteri; le cifre non portano un autore nel brano): sotto Giustiniano circa 500.000 (forse di più); peste 541-542: 20-40% degli abitanti (revisionisti: meno); dopo il 618 la popolazione «scese sostanzialmente» alla fine del grano gratuito; IX-X secolo 500.000-800.000 (**cifra molto alta e da non usare senza autore: la letteratura (Mango) mette la capitale a poche decine di migliaia di abitanti fra VII e VIII secolo; non letta**). XII secolo: da circa 100.000 a 500.000. Quindi: **forchette senza autori non vanno in pagina; buco n. 3: cercare Mango 1985, Magdalino 2002, Dagron 1974, Jacoby, Treadgold, Harris**. Per l'Impero intero Treadgold (1997, 2001): 540 → 26-30 milioni; 565 → 20; 600 → 17; 641 → 10,5; 775 → 7; 842 → 8 (pagina «Population of the Byzantine Empire»). Un modello epidemiologico (PMC) assume 500.000 abitanti nel 542.

**Peste** (Wikipedia «Plague of Justinian»): arrivata in Egitto 541; Procopio (*Guerre* II.22-23) dice fino a **10.000 morti al giorno** a Costantinopoli, cifra «messa in dubbio»; stime moderne del picco: fino a 5.000 al giorno (Mordechai e Eisenberg 2019, *Past & Present*); Mango (1980): forse il 40% degli abitanti; Mordechai e Eisenberg: nessun calo demografico di vasta portata; critica di Sarris (2002, 2022). Giustiniano si ammalò e guarì nel 542. **C: la mortalità è la stima più incerta del fascicolo.**

**Assedio del 626** (Wikipedia «Siege of Constantinople (626)»): assalto dal 29 giugno 626; assalto avaro respinto il 6-7 agosto; flotta persiana-slava distrutta il 7 agosto; forze: «circa 80.000» avari e sclaveni (George di Pisidia, infobox), i difensori circa 12.000 cavalieri (stime moderne: 15.000 in tutto); Persiani di Shahin (50.000) a Calcedonia, Shahrbaraz in un campo minore; patriarca Sergio e il patrizio Bono; processioni con un'icona (forse la Blachernitissa); gli Avari probabilmente distrussero l'acquedotto di Valente. Fonti citate: Kaegi 2003, Howard-Johnston 1995, Norwich, Treadgold, Hurbanič 2019, *Chronicon Paschale* (nota su Giovanni Seismos). **B**; l'ordine di battaglia è tutto incerto (cifre di parte).

**Primo assedio arabo** (Wikipedia «First Arab siege»): Teofane 674-678; altri (Brooks 1898, Stratos 1983, Howard-Johnston 2010) lo mettono altrove o lo negano («un mito», Howard-Johnston); Jankowiak 2013: grande assedio 667-669, attacco principale inizio 668. Base araba a Cizico dal 674 (Haldon 1990; Treadgold 1997); sbarco presso l'Hebdomon in aprile 674; fuoco greco sulle navi di Costantino IV (primo uso nel 677 o 678 secondo il Madrid Skylitzes, Haldon); fine 678; tregua trentennale con tributo di 3.000 monete d'oro, 50 cavalli e 50 schiavi (Kaegi 2008; Lilie 1976). **C per la data e per l'esistenza dell'assedio, scrivere la divergenza in pagina.** La pagina NON nomina Callinico.

**Secondo assedio arabo** (Wikipedia «Second Arab siege»): da luglio-agosto 717 al 15 agosto 718; Maslama contro Leone III; accordo con il bulgaro Tervel (716); i difensori circa 15.000 (Decker 2013), i bulgari circa 12.000 (Stoyanov 2019); esercito arabo 120.000 (al-Mas'udi), 1.800 navi (Teofane), cifre di Michele il Siro 200.000 e 5.000 navi (esagerazioni); a settembre 717 venti navi pesanti con 2.000 marines spinte dal vento sotto le mura e bruciate col fuoco greco (Teofane); catena fra città e Galata chiude il Corno; doppio muro di pietra attorno al campo arabo; neve per oltre tre mesi, fame (M. E. Stewart 2018); primavera 718 le flotte d'Egitto (400 navi) e d'Africa (360) disertano e sono distrutte; 15 agosto 718 ritirata (festa della Dormizione); il resto della flotta perde navi in tempesta; Teofane dice che solo cinque arrivarono in Siria (Mango e Scott 1997). **B**.

**Costantinopoli «Constantinople»**: fondata il 324 sul sito di Bisanzio, consacrata l'11 maggio 330; 14 regioni «come Roma» e alture associate ai sette colli; Settimio Severo rase al suolo Bisanzio nel 196 e la rifondò come Augusta Antonina (tornata Bisanzio entro il 235); il Senato aveva il titolo *clarus*, non *clarissimus* come a Roma; fine del grano gratuito nel 618 (Eraclio giudicò che l'Egitto non potesse più fornirlo). Iconoclastia: editto di Leone III 726; concilio di Costantino V nel 754; Irene e il II concilio di Nicea 787; Teodora 843. Mappa più antica: Buondelmonti 1422.

## 6. Misure di Santa Sofia: le fonti letta divergono (pagina «Hagia Sophia», parti 0-200.000 caratteri)

| Misura | Valore | Dove |
|---|---|---|
| Lunghezza x larghezza fuori tutto | 82 x 73 m | infobox |
| Luce interna oblunga | 76,2 m | sezione architettura |
| Altezza massima della cupola dal pavimento | 55,6 m (182 piedi e 5 pollici); l'infobox dà 55 m e 55,6 m | architettura, infobox |
| Diametro della cupola | «fra 31,24 e 30,86 m» perché le riparazioni l'hanno resa leggermente ellittica; altrove 32,6 m (spessore 0,61 m); l'infobox dice 32,7-33,5 m «dopo la ricostruzione» | **tre valori nella stessa pagina: DIVERGENZA**; le fotografie di Jorge Láscar su Commons hanno nel titolo «⌀ 30,6 m» |
| Base quadrata | lato circa 31 m; Svenshon propone 99 piedi bizantini | architettura (Svenshon) |
| Finestre alla base | 40 | architettura |
| Alzata del 562 | circa 6,1 m (nell'altra sezione 20 piedi = 6,25 m) | architettura / ricostruzione |
| Materiali | mattone e malta con frammenti ceramici; pavimento di marmo proconnesio con fasce di verde antico tessalico | architettura |
| Contrafforti | 24 aggiunti in età ottomana da Sinan; i «contrafforti volanti» del lato ovest sono bizantini; i quattro contrafforti di Andronico II sono del 1317 | architettura, cronologia |
| Minareti | 60 m (ottomani: NON nel plastico) | architettura |

**Per il plastico**: scegliere 31 m di cupola con cupola più bassa di 6,1 m nel 537-558 (il crollo del 558 dipende «dalla cupola troppo piatta»: dato di Wikipedia, non verificato su Mainstone, che è citato dalla pagina ma **non letto**). Divergenza da dire in pagina.

## 7. Citazioni brevi di contemporanei (testo o traduzione LETTA; meno di 15 parole)

| Autore, passo | Citazione | Come è stata letta | Uso |
|---|---|---|---|
| Giordane, *Getica* XXVIII, 143 (numerazione Mommsen) | «Deus sine dubio terrenus est imperator» (Atanarico a Costantinopoli, 381) | Latin Library (`thelatinlibrary.com/iordanes1.html`), letto il 23 dicembre 2026; il testo ha «Deus, inquit, sine dubio terrenus est imperator» e, poco prima, «En, inquid, cerno, quod saepe incredulus audiebam» (non «Eia» come ricordato) | quadro 381-395: un re goto davanti alla città |
| Ammiano Marcellino XXXI, 11, 1 | «seditioneque popularium levi pulsatus» (Valente, a Costantinopoli nel 378, è «scosso da un lieve tumulto del popolo») | Latin Library, `ammianus/31.shtml` (il testo in rete numera capitoli in romano e paragrafi in arabo) | quadro 378: la città prima di Adrianopoli. **Nota: la frase del popolo che chiede le armi nell'ippodromo NON è in Ammiano** (cercata nel testo: non trovata); da cercare in Socrate/Teodoreto/Zosimo (buco) |
| Procopio, *Edifici* I.1 (Santa Sofia) | «come se fosse sospesa dal cielo da una favolosa catena d'oro» | traduzione Lethaby-Swainson 1894 letta su Fordham (`sourcebooks.web.fordham.edu/source/procop-deaed1.asp`); il testo greco e la numerazione I.1.46 non letti | quadro 537 |
| Procopio, *Guerre* II.22-23 | circa 10.000 morti al giorno (cifra, non citazione) | solo come riportato da Wikipedia «Plague of Justinian»: **testo non letto** | quadro 542 |
| Paolo Silenziario, *Ekphrasis* | prato di marmi variopinti (parafrasi riportata da Wikipedia); 1.029 versi; testo non letto | da Wikipedia «Paul the Silentiary»; edizioni: De Gruyter 2011 (greco), Bell 2009 (inglese) | **nessuna citazione letta**: scrivere «secondo Paolo Silenziario» solo con parafrasi |
| Teofane Confessore | nominato da Wikipedia per 626, 674-678, 717-718 e 740 | **non letto direttamente** | buco |
| Iscrizione dell'obelisco (base, faccia greca) | 32 giorni per l'erezione, nel 390 (faccia latina: 30 giorni) | da Wikipedia «Obelisk of Theodosius» (Kiilerich 2001; Safran 1993), non l'iscrizione | quadro 390 |

## 8. Immagini di sola consultazione (nulla scaricato nel progetto)

Licenze lette sull'API di Wikimedia Commons il 23 dicembre 2026 (`commons.wikimedia.org/w/api.php`, `extmetadata`). Da riverificare sul file prima di mettere in pagina; l'indirizzo di ogni file è `https://commons.wikimedia.org/wiki/<titolo>`.

| File | Autore | Licenza | Uso possibile |
|---|---|---|---|
| `File:Hagia Sophia Mars 2013.jpg` (5514x3681) | Arild Vågen | CC BY-SA 3.0 | esterno di Santa Sofia (con i minareti, quindi da ritagliare o accompagnare dalla didascalia) |
| `File:Hagia Sophia - coupole.jpg` | Eusebius | CC BY 3.0 | la cupola da dentro |
| `File:Hagia-Sophia-Laengsschnitt.jpg` (3996x1912) | non indicato | pubblico dominio | sezione longitudinale: molto utile per costruire la forma |
| `File:Theodosian Walls of Constantinople, Istanbul (1991).jpg` | Peter Christian Riemann | CC BY-SA 4.0 | le mura da fuori |
| `File:Istanbul Marble Tower 0494.jpg` e simili | Dosseman | CC BY-SA 4.0 | Torre di Marmo, estremo sud delle mura |
| `File:Aqueduct of Valens in Istanbul.jpg` (800x585) | non indicato | pubblico dominio | acquedotto di Valente |
| `File:Bozdoğan Kemeri.jpg` | Abdullah Can Aldanmaz | CC BY-SA 4.0 | acquedotto di Valente |
| `File:Byzantine Constantinople - the walls of the city and adjoining historical sites (IA byzantineconstan00vanm).pdf` | Alexander van Millingen, 1899 | pubblico dominio | **il testo base sulle mura** (rilievo di torri e porte): da leggere per le misure (buco) |
| `File:Central nave measuring 55.6m height to the top of the dome - Hagia Sophia (8396664676).jpg` | Jorge Láscar | CC BY 2.0 | la navata, con la misura nel titolo |

Non cercate (limite di richieste dell'API di Commons raggiunto): fotografie di Porta d'Oro, ippodromo/obelisco, colonna di Costantino, cisterna Basilica. Da fare al prossimo giro.

## 9. Tabella «per chi costruisce» (forme)

| Elemento | Dati utili | Certezza | Fonte letta |
|---|---|---|---|
| Mura teodosiane, sezione trasversale (da fuori) | fossato (largo oltre 20 m, fino a 10 m profondo) → muretto merlato 1,5 m → terrazza → muro esterno spessore 2 m, alto 8,5-9 m con torri 12-14 m → terrazza → muro interno spessore 4,5-6 m, alto 12 m con torri 15-20 m (larghe 10-12 m); fasce di mattoni da 40 cm ogni pochi corsi (7-11 fasce) | A/B | Wikipedia «Walls of Constantinople» (Turnbull 2004) |
| Mura teodosiane, pianta | 96 torri grandi, 62 piccole superstiti, 9 porte maggiori; lunghezza 5,7 km; tracciato dei vertici in §1.1 | A | idem + OSM |
| Mura marittime | Corno d'Oro 5.600 m alte circa 10 m; Propontide quasi 8.460 m più 1.080 m per il porto Vlanga, alte 12-15 m, 188 torri; **la loro esistenza prima del 439 è discussa (Mango)**; tracciato non in OSM | B/C | idem |
| Muro di Costantino | a 2,8 km dal muro severiano, a circa 2 km a est di quello teodosiano; fra Sant'Antonio (Corno d'Oro) e la Theotokos del Rabdos (Propontide); nessun vertice in rete | B | idem |
| Santa Sofia | 82 x 73 m, cupola diametro circa 31 m, altezza interna 55,6 m, 40 finestre; 537: cupola più bassa di circa 6 m; 562: nuova cupola nervata più alta | B | Wikipedia + sezione su Commons (non letta nei dettagli) |
| Ippodromo | circa 450 x 130 m (stima; **in altre pubblicazioni si leggono 117 m**: da verificare), spina con obelisco di Teodosio (30 m originale, 18,54 m superstite, 25,6 m con base), colonna Serpentina, kathisma a est collegato al Gran Palazzo, sphendone a sud, carceres a nord | B | Wikipedia «Hippodrome», «Obelisk of Theodosius» |
| Acquedotto di Valente | ponte 971 m, tratto superstite 921 m, altezza circa 29 m, doppio ordine fra le arcate 18-73, pilastri 3,70 m, luce 4 m; coordinate in §1.2 | A | Wikipedia «Aqueduct of Valens» |
| Colonna di Costantino | tamburi di porfido (da 7 a 11 secondo gli studiosi) su base di marmo bianco; cima a 34,8 m dal suolo oggi; originale senza statua 37-40 m; statua di bronzo (Costantino-Helios, corona a sette raggi, lancia e globo) caduta nel 1106; foro ovale a metà della Mese | B | Wikipedia «Column of Constantine» (Mango 1981; Bassett 2004) |
| Cisterna Basilica | circa 138 x 65 m, 9.800 mq, 336 colonne di 9 m, 80.000 mc (**Wikipedia: «VI secolo, sotto Giustiniano»**, non altro) | A | Wikipedia «Basilica Cistern» |
| Gran Palazzo | sei terrazze, dislivello di circa 33 m dall'ippodromo al mare, 16 ettari; Calce (Chalke) all'Augusteion; Dafne con passaggio al kathisma; Bucoleon staccato a sud | B/C | Wikipedia «Great Palace» (Bardill 1999; Westbrook 2020) |
| Sant'Irene | cupola circa 15 m di larghezza e 35 m di altezza (venti finestre); ricostruita sotto Giustiniano (548 nel testo, 532 nella didascalia); riparata dopo il 740; croce iconoclasta nell'abside | A | Wikipedia «Hagia Irene» |
| Terremoti | 25 settembre 437; 6 novembre 447 (57 torri) e gennaio 448; 26 ottobre 740 (oltre 1.000 morti, mare ritirato: Teofane e Cedreno, un'unica fonte) | B | Wikipedia (Antonopoulos 1980) |

## 10. Confronto con Roma (che cosa si può dire)

- **Grano**: fine della distribuzione gratuita nel 618 (Wikipedia «Constantinople», senza autore): Eraclio giudicò che l'Egitto non potesse più fornirlo. Annona di Roma: non letta qui. **Non scrivere «l'annona dall'Egitto fino al 618»: la pagina dice solo che la distribuzione cessò nel 618.**
- **Senato**: *clarus* a Costantinopoli, *clarissimus* a Roma (stessa pagina).
- **Regioni e colli**: 14 regioni «come Roma» e sette alture (stessa pagina); la tabella delle 14 regioni è in «14 regions of Constantinople» (Wikipedia; fonti: Notitia in Matthews 2012; Mango 2000 *Dumbarton Oaks Papers* 54). XIII = Sycae/Galata, fuori delle mura; XIV = fuori città (Mango e Matthews: Regium a circa 12 miglia romane). Totale: 4.388 *domus*, che Livius dice non può essere il numero delle case; lunghezza 14.075 piedi e larghezza 6.150 della città nel riepilogo (*Collectio*). **Data della Notitia: Wikipedia dice «fra il 425 e gli anni 440, probabilmente 447-450»; la pagina «14 regions» la dà «inizio V secolo»: DIVERGENZA** (non «circa 425» come nel quesito).
- **Popolazione** (Mango 1985): al massimo 300-400.000 (poi Durliat 1990: oltre 500.000, forse 600-650.000), dopo il 542 e le ondate successive 40-50.000 (Mango 1990, secondo un articolo di Berger **letto solo nel riassunto della ricerca, non aperto**); alla fine dell'iconoclastia «poche decine di migliaia» (stessa fonte); ripresa dall'acquedotto del 766 e dal IX secolo (stessa fonte). **Forchetta da verificare su Mango e Magdalino prima di metterla in pagina (buco 3).** Il numero di Wikipedia (500-800.000 nel IX-X secolo) non ha autore e contrasta con questi: non usarlo.

## 11. Dove ho cercato e non ho trovato (elenco per «non trovato»)

- Coordinate di Porta di San Romano, Rhegion, Charisius (Edirnekapı), Porta d'Oro (trovata), Porta Aurea con torri 9-10, Pente Pyrgion, Xylokerkos: cercato in OSM (`historic=city_gate`, `barrier=sally_port`, nome) e con le pagine inglesi di Wikipedia; trovati solo Belgrado, Silivri, Eğri, Narlı e Altın Kapı. Pagina inglese «Gates of the Theodosian Walls» inesistente (404).
- Tracciato delle mura marittime: nessun elemento `historic=citywalls` sul mare in OSM nella casella 40,98-41,06 N, 28,90-29,00 E (query del 23 dicembre 2026).
- Porti di Teodosio, Giuliano/Sofia, Neorion, Prosphorion: pagine inglesi inesistenti o senza coordinate (Harbour of Theodosius, Prosphorion mancanti; Neorion senza coordinate). Yenikapı (Eleuterio) trovato: 41.00467, 28.95222.
- Catena del Corno d'Oro: fonte letta (Wikipedia, nota 156: Leone III), data della prima menzione non trovata; lunghezza non trovata.
- Mese: nessuna coordinata; ricostruita dai fori.
- Fotografie di Porta d'Oro, ippodromo, colonna di Costantino, cisterna Basilica: non cercate (limite dell'API).
- Verifiche anti-robot o certificati: LacusCurtius (Procopio, certificato scaduto), Gutenberg (certificato scaduto): annotati e lasciati.

## 12. Quadri proposti (circa 14)

1. **324 · Una città sul Bosforo.** Bisanzio è una colonia greca: Settimio Severo la distrusse nel 196 e la ricostruì (Cassio Dione, riportato da Wikipedia «Byzantium»). Dopo la vittoria su Licinio, Costantino ne rifonda il sito (324). *Incertezza:* le mura severiane non hanno resti noti qui; data esatta della cerimonia non letta.
2. **330 · La nuova Roma.** L'11 maggio 330 Costantino consacra la città, divisa in 14 regioni e con sette alture come Roma; al centro della Mese la colonna di porfido e un foro ovale. Il muro costantiniano corre a 2,8 km dalle mura severiane. *Incertezza:* il tracciato del muro non è in OSM; numero dei tamburi della colonna 7-11.
3. **378 · Valente e il popolo.** Valente passa pochi giorni a Costantinopoli, «scosso da un lieve tumulto» (Ammiano) prima di partire per Adrianopoli; il suo acquedotto, finito nel 368 o 373, porta l'acqua al ninfeo del foro di Teodosio. *Incertezza:* 368/373.
4. **381-390 · Un re davanti alla città.** Il goto Atanarico, ospite di Teodosio, dice: «Deus sine dubio terrenus est imperator» (Giordane); nel 390 l'obelisco egizio sale sulla spina dell'ippodromo in 32 giorni (iscrizione). *Incertezza:* l'episodio di Giordane è letterario.
5. **413 · Le mura di Teodosio.** Finite nel 413 dal prefetto Antemio, 5,7 km dalla Torre di Marmo a Blacherne: fossato, muro basso, muro grande con 96 torri. *Incertezza:* un'iscrizione del 1993 dà nove anni di lavori dal 404-405.
6. **447 · Sessanta giorni.** Il terremoto del 6 novembre 447 abbatte 57 torri; Blu e Verdi (16.000 uomini) rifanno le mura in sessanta giorni, prima dell'arrivo di Attila. *Incertezza:* i 16.000 sono di Turnbull; «prima di Attila» è nostra lettura da verificare, non scritta dalla pagina.
7. **Circa 447-450 · Una città contata.** La *Notitia* elenca 14 regioni e 4.388 *domus*; è lunga 14.075 piedi e larga 6.150. A Roma, nelle stesse decine d'anni, il Senato è *clarissimus*; a Costantinopoli solo *clarus*. *Incertezza:* data fra 425 e 450; che cosa sia una domus.
8. **532 · Nika.** Una rivolta di Blu e Verdi brucia Santa Sofia, la Calce e parte del palazzo; nell'ippodromo Belisario e Mundo uccidono circa 30.000 persone (Procopio). *Incertezza:* la cifra è di Procopio, molti morirono schiacciati.
9. **537 · Santa Sofia.** Cantiere di cinque anni e dieci mesi, 27 dicembre 537; cupola di circa 31 m su 40 finestre, «come sospesa dal cielo» (Procopio). *Incertezza:* un giorno di differenza fra due pagine (26/27); diametro 30,6-33,5 m secondo la fonte.
10. **542-562 · La peste e la cupola.** La peste arriva nel 542 (Procopio: 10.000 morti al giorno, forse esagerati); nel 558 crolla la semicupola e nel 562 Isidoro il Giovane rialza la volta di circa 6 m. *Incertezza:* mortalità da 20% a 40% o meno (Mordechai e Eisenberg).
11. **626 · L'assedio degli Avari.** Avari e Slavi dal lato di terra, Persiani a Calcedonia; gli Avari tagliano l'acquedotto; il 7 agosto la flotta slava è distrutta; il patriarca Sergio porta un'icona sulle mura. *Incertezza:* le cifre (80.000 contro 12.000-15.000) sono di parte.
12. **618-678 · Senza grano, sotto assedio.** Nel 618 finisce la distribuzione di grano; nel 674-678 (data discussa) le flotte arabe svernano a Cizico e il fuoco greco le respinge. *Incertezza:* Howard-Johnston la chiama «un mito»; Jankowiak anticipa al 667-669.
13. **717-718 · Neve e fuoco greco.** Maslama assedia la città con un doppio muro di campo; la catena chiude il Corno d'Oro; neve per tre mesi; il 15 agosto 718 la ritirata. 
14. **726-843 · Le immagini.** Leone III toglie il Cristo della Calce (726 o 730); il 740 un terremoto (26 ottobre) danneggia mura e chiese; Costantino V rifà Sant'Irene con la croce nell'abside; Teodora restaura le icone nell'843 e Teofilo (829-842) alza le mura marittime. *Incertezza:* data della rimozione (726 o 730).
15. **Oggi** (sguardo breve). Le mura teodosiane stanno in piedi per 5,6 km; l'acquedotto di Valente (921 m) scavalca ancora un viale; Santa Sofia è la terza chiesa del sito. Fotografie in §8.

## 13. Buchi (da passare all'utente o al prossimo giro)

1. Porte di San Romano, Rhegion, Charisius e le altre: vertici da una pianta (van Millingen 1899, su Commons e Internet Archive; Meyer-Plath e Schneider 1943) non letti.
2. Porti (Teodosio, Giuliano, Neorion, Prosphorion) e mura marittime: nessuna coordinata. Da cercare in Müller-Wiener 1977 o nella carta del Dumbarton Oaks; non letta.
3. Popolazione: forchette con autore da Mango 1985, 1990, Magdalino 2002, Durliat 1990, Dagron 1974: **non lette**, solo riassunti trovati in ricerca (§10).
4. Teofane Confessore, Cronaca Pasquale, Procopio (Edifici I.1.70-78, Guerre II.22-23) e Paolo Silenziario: testi non letti per certificati scaduti o per tempo.
5. Misure dell'ippodromo: 450 x 130 m è la stima di Wikipedia senza autore; in altre fonti 117 m (non verificato qui).
6. Aqueduct: cifre incoerenti nella stessa pagina (268 km + 451 km contro «oltre 250 km»), data 368/373.
7. Santa Sofia: contrafforti del 537-852 e rilievo dello stato giustinianeo (Mainstone, citato, non letto); sezione su Commons (`Hagia-Sophia-Laengsschnitt.jpg`) da guardare.
8. Iscrizioni del 447 (CIG 8756-8757) e Marcellino Comes: non lette; la durata di sessanta giorni è di Wikipedia e di una ricerca web.
9. Mura marittime prima del 439: Mango dubita che esistessero; chi costruisce il plastico deve scegliere se disegnarle al 413 (ipotesi nostra, da dire).
10. Porta d'Oro: Teodosio I o II (data discussa).
11. «Il popolo che chiede le armi» nel 378 non è in Ammiano; non scriverlo come citazione di Ammiano.
12. Fotografie da cercare: Porta d'Oro, ippodromo, colonna, cisterne, mura da vicino.

*Il fascicolo non contiene alcuna citazione di più di 15 parole. Le coordinate di Wikipedia per monumenti scomparsi (Foro di Teodosio, del Bue, Mocio, Gran Palazzo) sono approssimate dal sito moderno: vanno riportate su una pianta con scala prima di costruire.*

---

# Buchi cercati il 23 dicembre 2026 (secondo giro, solo ricerca)

Strumenti e limiti di questo giro: gli strumenti di lettura di pagine web restituiscono una SINTESI della pagina fatta da un modello, non il testo; dove sotto è scritto «letto nel testo» ho scaricato il file e ho letto le righe (cartella `src/prove/notte/ricerche-23/cc/`, fuori dal repository); dove è scritto «sintesi» il testo intero non è stato scorso da me e la cifra va ricontrollata. Certezza: A passo letto nel testo antico o nel testo moderno scaricato; B letto solo in sintesi di una pagina o in un testo che cita; C non letto.

## 14. Fondazione e dedica (buco «fondazione e dedica: date e testi»): CHIUSO per la data, APERTO per Malala e Chronicon Paschale

- **Data 11 maggio 330, testo antico letto (A).** MGH, Auctores antiquissimi IX, Chronica minora I, a cura di Th. Mommsen, 1892, p. 234, colonne parallele «Consularia Constantinopolitana» (latino) e «Chronicon Paschale» (greco), anno 330, consoli Gallicano e Simmaco. Scaricato il testo OCR da `https://archive.org/details/chronicaminorasa09momm` (file `cm1.txt`, riga 31198 e seguenti). L'OCR è rovinato ma si legge: «His conss. dedicatus est Constantinopolis die V idus Mai[as]» = 11 maggio. Nella stessa pagina, il testo greco del Chronicon Paschale parla del «ἔτους» e della dedica fatta dal «piissimo» Costantino (OCR greco illeggibile nei dettagli: non ne ricavo altro).
- Mommsen, nei prolegomeni (stessa edizione, nota sul testo, riga 68800 del file): fra le fonti, «solo» i Consularia Constantinopolitana e, con loro, il Chronicon Paschale danno il giorno della dedica (il senso: «praeter hunc auctorem ea sola enuntiant»); nell'edizione antica questi fasti erano chiamati «di Idazio» (Hydatius): perciò la richiesta «Hydatius/Consularia» indica UN testo solo. Il testo greco in colonna è, secondo la stessa nota di Mommsen («quam compilavit auctor chronici paschalis», OCR rovinato: lettura incerta), la forma greca che l'autore del Chronicon Paschale compilò da quei fasti: **da non contare come testimone indipendente**. (A per il testo latino della data; B per la filiazione, che è la lettura di Mommsen letta a fatica nell'OCR.)
- Divergenza sulla parola: alcune schede moderne distinguono una «consacrazione» dell'11 maggio e una «dedicatio» del 30 maggio; l'unica sintesi letta è un catalogo numismatico (`heurist.huma-num.fr/heurist/judaism_and_rome/view/700`, via un riassunto; la pagina poi non risponde: timeout), quindi **B**. La data tradizionale dell'11 maggio è scritta anche da Alföldi, «On the Foundation of Constantinople: A Few Notes», *Journal of Roman Studies* 37 (1947), pp. 10-16 (estratto e note lette in sintesi sulla pagina di Cambridge; l'articolo intero non letto): l'11 maggio 330 è la «fondazione» per le monete di Roma. **Per la pagina: «11 maggio 330, secondo i fasti di Costantinopoli».**
- **Malala (libro XIII) e Chronicon Paschale ad a. 328/330: NON LETTI.** Cercati: `archive.org` (la traduzione dei Whitby, *Chronicon Paschale 284-628*, Liverpool 1989, è a stampa, non in rete aperta), pagine Fordham, Wikisource. Nota: Alföldi (nota 14) cita il Chronicon Paschale «ad a. 328» per l'inizio dei lavori; il Chronicon Paschale ha dunque due date (328 e 330) e non vanno confuse.
- Cartina: a Roma la dedica del 330 fu celebrata con monete «Roma» e «Constantinopolis» che ripetono lo stesso schema (Alföldi, in sintesi).

## 15. Mura: Teodosio, iscrizioni del 447, misure

- **Van Millingen 1899, capitolo «The Theodosian Walls»**, edizione a testo pieno su `https://biblioteca.scriptorium.ro/van_millingen/byzantine_constantinople/the_theodosian_walls` (già `textbase.scriptorium.ro`; letto in SINTESI, il testo intero non scorso; **B**): 1) nel 447 «una serie di violenti terremoti» abbatte la maggior parte delle mura nuove, 57 torri, «trentaquattro anni dopo la costruzione» (413 + 34 = 447); 2) la ricostruzione è sotto il prefetto del pretorio Costantino, in meno di tre mesi; Blu e Verdi danno 16.000 operai; 3) iscrizioni: una greca alla Porta di Xylokerkos «in sessanta giorni» (conservata anche nell'Antologia Greca), una greca alla Porta di Rhousios «in sessanta giorni», una latina alla stessa porta «in meno di due mesi»; van Millingen dubita della durata e suggerisce che riguardi solo il secondo muro; 4) il muro di Anthemios è «dell'anno 413»; Ciro (Cyrus) fece le mura marittime nel 439 secondo Teofane, e Teofane e gli storici seguenti gli attribuiscono anche il lavoro del 447 (van Millingen discute se Ciro e Costantino siano la stessa persona); 5) le tre linee di difesa misurano, secondo il capitolo, 190-207 piedi di spessore e oltre 100 piedi di altezza dal fondo del fossato alla cima delle torri (cifre in piedi inglesi: **da ricontrollare sul testo**). Il capitolo dà 192 torri in tutto (include quelle del muro esterno).
- **Latino delle iscrizioni (A come testo, B come mia lettura):** la ricerca restituisce il verso latino «Theodosii iussis gemino nec mense peracto» (Heidelberg EDH HD065177, `edh.ub.uni-heidelberg.de/edh/inschrift/HD065177`, in sintesi; il testo greco di Costantino «ὕπαρχος» nella stessa scheda): **«due mesi non compiuti»** (latino) e **«sessanta giorni»** (greco). Quindi la forma da scrivere: «in meno di due mesi (iscrizione latina), sessanta giorni (iscrizioni greche)».
- Columbia, MCID (`mcid.mcah.columbia.edu/node/1400`, risposta 404 in lettura diretta; la sintesi dalla ricerca dice: tre iscrizioni dedicatorie, due ancora integre a Mevlevihane Kapısı, nominano Teodosio e l'eparco Costantino con «sessanta giorni»): **B**.
- **Costantino prefetto: Wikipedia «Constantinus (consul 457)»** (sintesi): nominato prefetto del pretorio d'Oriente intorno al 447, restaurò le mura dopo il terremoto di gennaio; Marcellino comes «sub anno 447». Un articolo di *Greek, Roman and Byzantine Studies* (Duke, `grbs.library.duke.edu/article/download/9871/4475`, titolo e autore non letti) sostiene che Ciro e Costantino sono due prefetti distinti. **C** per l'articolo.
- Il testo di Marcellino comes e di Teofane sul 447: NON LETTI (Marcellino sta nel volume II dei Chronica minora, MGH AA XI; non scaricato per tempo; Teofane: la traduzione Mango-Scott non è libera).

## 16. Popolazione (buco 3): forchette con autori

Fonte LETTA nel testo (scaricato il PDF): **Yunus Koç, «Bizans Döneminde İstanbul Nüfusu», in *Büyük İstanbul Tarihi, Demografi*, pp. 458-466** (Hacettepe Üniversitesi; `istanbultarihi.ist/assets/uploads/pdf/bizans-doneminde-istanbul-nufusu-93.pdf`). Testo turco, OCR/estrazione con caratteri mancanti: i numeri si leggono, i nomi no sempre. È un testo di sintesi: **le cifre sono di Cyril Mango, *Byzantium: The Empire of New Rome* (1980), nell'edizione turca (Bizans, Yeni Roma İmparatorluğu, 2008) pp. 70, 84-89, e di John Haldon, *Bizans Tarih Atlası* (2007) pp. 71-73**; le note rinviano a quelle pagine. Cifre, con la forma in cui le dà Koç (certezza **B**: seconda mano di Mango):

| Quando | Cifra | Rinvio nel testo |
|---|---|---|
| 413 (con le nuove mura) | area urbana circa 1.400 ettari; 300.000-400.000 abitanti (anche per le «ricostruzioni» successive) | Mango p. 70 (nota 7); ripetuto nel testo |
| V secolo, Costantino | distribuzione di grano dall'Egitto per circa 80.000 razioni al giorno | Koç, p. 458-459 |
| Giustiniano | Egitto 8 milioni di artabe, quantità che basta a «mezzo milione» di abitanti | Mango p. 86 (note 12-13) |
| Metà VI secolo | 400.000-500.000; «negli anni 530 500.000 e anche più» | Koç, senza rinvio immediato |
| Dopo la peste 542 e le ondate fino al 750 | «fino a 30.000-40.000» a metà dell'VIII secolo | Koç, p. 459; **Mango: «ben sotto i 50.000, forse la metà»** (nota 24, p. 89) |
| 747 | minimo del Medioevo (Koç, nota 20) | Koç, p. 460 |
| 766 | restauro dell'acquedotto di Valente con lavoratori portati da fuori (1.000 muratori dal Ponto, 200 intonacatori, 500 vasai dalla Grecia e dalle isole, 5.000 operai e 200 fornaciai dalla Tracia) | Mango p. 89 (nota 23) |
| 717-718 | «una seconda peste» e la città quasi «disabitata» | Koç |
| IX secolo | ripresa; fino al livello del primo VI secolo solo all'XI-XII secolo | Haldon p. 73 |

- **Contro la forchetta alta**: Koç scrive anche che i 40.000 di Mango per l'VIII secolo «hanno obiezioni serie» di chi ricorda che le terme consumavano la maggior parte dell'acqua e che la città poteva restare popolata anche con il calo. E ricorda un confronto con la Costantinopoli dei Paleologi, «più vuota che piena». Cause e tempi del calo «discussi».
- **Durliat (1990), 500.000 e oltre, forse 600-650.000:** letto solo nel riassunto di Bryan Ward-Perkins, «Constantinople: Imperial Capital of the Fifth and Sixth Centuries» (nota: Mango 1985 p. 51 dà 300-400.000 al massimo; Durliat 1990 pp. 259-261, 269 sopra i 500.000). Il PDF di Ward-Perkins (`core.ac.uk/download/38999717.pdf`) risponde 403 al lettore: ho la frase solo dal motore di ricerca. **B/C.**
- **Dagron 1974, Magdalino 2002, Jacoby, Teall, Treadgold: NON LETTI.** Cercati: ricerca con parole chiave su Jacoby 1961 («Foreign immigration»), nessun risultato; Fordham (`sourcebooks.web.fordham.edu/med/mango.asp`) riproduce solo il cap. I «Peoples and Languages» (letto in sintesi: «settantamila soldati accantonati» sotto Giustiniano; stima di Mango per l'Impero orientale circa 30 milioni, 8 in Egitto, 9 in Siria-Palestina-Mesopotamia, 10 in Asia Minore, 3-4 nei Balcani; «molto approssimative»).
- **Forma da scrivere in pagina:** «Nel V secolo 300.000-400.000 abitanti (Mango); sotto Giustiniano circa mezzo milione (stime fra 400.000 e oltre 600.000: Mango, Durliat); a metà dell'VIII secolo, dopo i secoli di peste e di assedi, forse 30-40.000 (Mango: sotto i 50.000)». Le cifre di Wikipedia («500-800.000 nel IX-X secolo», senza autore) non vanno usate.

## 17. Peste del 542: testo di Procopio LETTO (chiude la lacuna «Guerre II 22-23 non letto»)

**Fonte letta nel testo**: Procopio, *Guerre* II 22-23, traduzione di H. B. Dewing, Loeb, *Procopius, with an English Translation*, vol. I (Londra-New York 1914), scaricato da `https://archive.org/details/procopiuswitheng01procuoft` (file `procopiuswitheng01procuoft.txt`, righe 24490 e 25040-25250). Passi in traduzione, in forma di parafrasi:

- II 22, 9-10 (A): il male partì dalla costa (Pelusio) e «nel secondo anno» arrivò a Bisanzio «a metà primavera», dove Procopio era presente: 542.
- II 23, 1-3 (A): «la malattia a Bisanzio durò quattro mesi, il più forte tre»; dapprima i morti furono poco più del normale, poi crebbero, infine «il numero dei morti arrivò a cinquemila al giorno, e ancora a diecimila e anche più». **Quindi i diecimila sono nel testo, ma come picco in un crescendo, non come cifra fissa; i cinquemila vengono prima.** (La frase di Koç, che Procopio «dice 5.000, poi 10.000», è fedele.)
- II 23, 4-10 (A): dapprima ciascuno seppellì i suoi, anche nelle tombe altrui; poi confusione completa, case vuote, notabili rimasti insepolti per molti giorni; l'imperatore incarica Teodoro, il referendarius, di pagare la sepoltura coi soldi del tesoro e con i suoi: tombe piene, si scavano fosse in tutti i luoghi attorno alla città; poi, non bastando, «salirono sulle torri delle fortificazioni di Sycae, scoperchiarono i tetti e vi gettarono i corpi alla rinfusa». **Le «torri di Sycae» (Galata) sono il luogo del testo; la «torre di Galata» di certe sintesi (anche in Koç) è anacronistica e non va scritta.**
- II 23, 20 e seguenti (Giustiniano malato): non riletto in questo giro; la riga è citata dal Fascicolo (guarì).
- **Mortalità**: i diecimila non provano una percentuale; la stima più prudente resta quella del §5 (Mordechai e Eisenberg 2019 contro Mango 1980 al 40%). Cifra di Procopio: **B per la quantità, A per il testo**.

## 18. Nika e Santa Sofia: letto Procopio, Guerre I 24 (chiude «30.000 morti» come testo)

- **Procopio, *Guerre* I 24, 50-56 (A, Dewing, vol. I, stessa edizione, riga 13150 del file)**: Belisario spinge nell'Ippodromo, Mundo entra «dalla porta chiamata della Morte», i partigiani di Ipazio sono assaliti da due lati; Ipazio è trascinato giù dal trono da Boraide e Giusto, nipoti dell'imperatore, e consegnato; «**in quel giorno morirono fra il popolo più di trentamila persone**». **Quindi i 30.000 sono «più di» 30.000 in Procopio; la cifra dei libri moderni (30.000) è la sua.**
- Il testo dell'incendio di Santa Sofia e delle Terme di Zeusippo nella Nika sta alla riga 12457 («Sophia and the baths of Zeuxippus…»): A, contesto non letto per intero.
- **Procopio, *Edifici* I 1: ancora NON LETTO.** Cercato: archive.org (il volume VII Loeb, 1940, non è in rete: «procopiusvolumev0007proc» dà 401, in prestito; Dewing vol. VII non risulta pubblico), LacusCurtius (`penelope.uchicago.edu/Thayer/E/Roman/Texts/Procopius/Buildings/1A*.html`: certificato scaduto, non aggirato), Fordham (`procop-deaed1.asp`: letto in sintesi; riproduce solo un estratto di traduzione antica, **senza la Nika e senza le misure**: il testo dice «cupola come sospesa dal cielo» e «quarantamila libbre d'argento» per il santuario). Per le misure di Santa Sofia restano il §6 e il rilievo su Commons.

## 19. Peste, assedio del 626 e primi assedi arabi: stato delle fonti

- **Chronicon Paschale 626**: la traduzione dei Whitby (Liverpool 1989) non è in rete aperta; il codice Vat. gr. 1941 si ferma al 627 (da una pagina in sintesi su Wikipedia). La monografia di Hurbanič, *The Avar Siege of Constantinople in 626* (Springer 2019), è citata in rete ma non letta: **non disponibile**.
- **Teofane Confessore**: traduzione Mango-Scott 1997 non libera; il testo greco di de Boor su archive.org non cercato per tempo. **Buco aperto.**
- Per l'assedio del 626, 674-678 e 717-718 vale quanto già nel §5 (Wikipedia con le note che citano Kaegi, Howard-Johnston, Jankowiak, Haldon, Stratos, Brooks, Treadgold): **tutto B**. La data del primo assedio arabo (674-678 per Teofane, 667-669 per Jankowiak, «un mito» per Howard-Johnston) resta una divergenza da dire in pagina.
- Il testo di Teodoro Sincello sul 626 (omelia) è citato dalla ricerca in un PDF di Michael Whitby su `ejournals.eu`: non letto.

## 20. Acquedotto, cisterne, porti: stato

- **Acquedotto di Valente**: 150 km di canali e condotte fino in Tracia (Koç, p. 458, che cita Haldon p. 72: «150 km» fino all'interno della Tracia; la cifra di 268/451 km del §4 è di Wikipedia e **non va usata**); la nuova Santa Sofia di Costanzo è del 360 (Koç); riparato nel 766 (Mango p. 89; letto in Koç). Cisterna di Aezio a Karagümrük: 160.000 m³ (Koç, p. 459, nota 5: Haldon p. 72). **B.**
- **Porti** (Teodosio, Giuliano, Neorion, Prosphorion): ancora senza coordinate. Cercati: sito Foundation of the Hellenic World (`fhw.gr/chronos/projects/justinian/en/journey/j1a.html`: dice solo «due porti sul Corno d'Oro, e il nuovo porto»), Fordham, istanbultarihi.ist (pagina in errore PHP). **Buco aperto.**
- **Incoronazione dell'800 vista da Costantinopoli**: non cercata in questo giro; il fascicolo non contiene fonti; da fare (Teofane e il rifiuto dell'imperatrice Irene).

## 21. Piante con licenza libera

Non ho aperto Wikimedia Commons con il browser (vietato: i browser locali sono occupati) e l'API non è stata richiamata in questo giro. Resta valido l'elenco del §8 (Commons, licenze lette dall'API il 23 dicembre); per le piante: van Millingen 1899 (`File:Byzantine Constantinople - the walls of the city and adjoining historical sites (IA byzantineconstan00vanm).pdf`, pubblico dominio) e il rilievo di Meyer-Plath e Schneider 1943 (non cercato). **Buco aperto: nessuna pianta di Costantinopoli con scala e nord ancora guardata.**

## 22. Piante trovate su Wikimedia Commons (licenze lette dall'API il 23 dicembre 2026; NESSUNA immagine guardata né scaricata)

Elenco da `Category:Maps of Constantinople` (60 voci lette su una pagina; ce ne sono altre) con `prop=imageinfo`. Scala e nord: **nessuna descrizione li dà**: guardare i disegni prima di usarli.

| File | Autore | Licenza | Dimensione | Nota |
|---|---|---|---|---|
| `Byzantine Constantinople-en.svg` | Cplakidas | CC BY-SA 3.0 | 2085 x 1889 | «mappa topografica della Costantinopoli di età bizantina» (mura, fori, porti, regioni): **la più utile** |
| `Byzantine Constantinople regiones.svg` | Andrew Dalby, variante di Cplakidas | CC BY-SA 3.0 | 2085 x 1889 | le 14 regioni e i distretti con nomi latini |
| `Byzantine Constantinople.pdf` | Awmcstaff (AWMC) | CC BY-SA 4.0 | 1264 x 1027 | «mappa della Costantinopoli bizantina»; AWMC è il laboratorio di mappe antiche della Università del North Carolina |
| `Constantinople area map.svg` | Cplakidas | CC BY-SA 3.0 | 1300 x 727 | Costantinopoli e dintorni; località da Mango e Dagron (a cura di), *Constantinople and its Hinterland* (Variorum 1995) |
| `Constantinople center.svg` | non indicato | CC BY 2.5 | 717 x 825 | centro; senza descrizione |
| `Byzantine Constantinople - ... PDF di van Millingen 1899` | van Millingen | pubblico dominio | | già nel §8 |

Aggiungo che esistono molte lingue dello stesso disegno di Cplakidas (`-de`, `-el`, `-pt`, `-tr`, `-eu`, `ce`, `ru`, `uk`): **stessa carta, stessa licenza**. Da riportare come disegno nostro con la dicitura «da una carta di Cplakidas (CC BY-SA 3.0)»; i punti (mura, Porta d'Oro, fori) vanno verificati con le coordinate OSM del §1.

## 23. Tabella «per chi costruisce» (secondo giro), quadro per quadro

| Quadro | Fatto | Fonte (che cosa ho letto) | Certezza | Si può disegnare | Va detto ipotesi |
|---|---|---|---|---|---|
| 330 · L'11 maggio | dedica della città | Consularia Constantinopolitana a. 330 (Mommsen, MGH AA IX, p. 234, OCR del testo) | A | città con la Mese, la colonna, il foro ovale | chi dice «11 maggio» e chi «30 maggio» (B); numero dei tamburi della colonna (7-11) |
| 330-413 · Il muro di Costantino | muro a ~2 km dalle mura di Teodosio | §2 del fascicolo (Wikipedia, Turnbull 2004) | B | linea tratteggiata dal Corno d'Oro a Propontide | tracciato: nessun vertice in rete |
| 413 · Le mura | mura finite dal prefetto Antemio nel 413; 5,7 km | Wikipedia + OSM (§1-2), van Millingen (sintesi) | A (tracciato), B (misure) | tre linee: fossato, muro esterno, muro interno con torri (96 grandi) | misure in piedi di van Millingen (190-207 piedi di spessore, >100 di altezza) da ricontrollare; mura marittime prima del 439 (Mango dubita) |
| 447 · Sessanta giorni | terremoto abbatte 57 torri; Costantino prefetto le rifà in «meno di due mesi» (iscrizione latina) / «60 giorni» (iscrizioni greche); Blu e Verdi 16.000 uomini | van Millingen (sintesi); Heidelberg EDH HD065177 (sintesi); Marcellino sub anno 447 (non letto) | B | operai sul muro, fazioni con colori | che i 16.000 siano di fonte primaria (è van Millingen e Turnbull); l'espressione «sessanta giorni» (van Millingen dubita) |
| 5° sec. · Una città contata | 300.000-400.000 abitanti circa | Mango 1985 p. 51 e Mango 1980 (via Koç e Ward-Perkins) | B | densità qualitativa | forchetta: Durliat dice 500-650.000 |
| 532 · Nika | Ippodromo; Belisario e Mundo; «oltre 30.000» morti | Procopio, Guerre I 24 (Dewing, letto nel testo) | A (testo), B (cifra) | uscita dell'Ippodromo detta «porta della Morte» | cifra di Procopio |
| 537 · Santa Sofia | cupola «come sospesa dal cielo» | Procopio, Edifici I 1 (solo estratto Fordham) | A (estratto) | forma da rilievo moderno | diametro 30,6-33,5 m; Edifici I 1 intero non letto |
| 542 · Peste | 5.000 morti al giorno, poi 10.000 e oltre; quattro mesi; torri di Sycae scoperchiate per gettarvi i corpi | Procopio, Guerre II 22-23 (Dewing, letto nel testo) | A | la città con le torri scoperchiate di Sycae | percentuale di morti (C) |
| 562 · La cupola rialzata | semicupola crollata nel 558, volta rialzata di 20 piedi | Wikipedia, non Mainstone | B | | |
| 618-626 · Senza grano, sotto assedio | grano cessa nel 618; assedio avaro del 626 | Wikipedia (note: Kaegi, Howard-Johnston) | B | | cifre degli eserciti; Chronicon Paschale e Teofane non letti |
| 674-678, 717-718 | assedi arabi | Wikipedia (note: Haldon, Jankowiak, Stratos) | B/C | catena del Corno d'Oro (Leone III), fuoco greco | data e realtà del primo assedio |
| 750 circa · Una città in calo | 30-40.000 abitanti (Mango: <50.000, forse metà) | Koç su Mango 1980 pp. 86-89 | B | acquedotto rotto dal 626 al 766 | cifra molto discussa (Koç stesso) |

## 24. Buchi chiusi e buchi aperti (secondo giro, Costantinopoli)

CHIUSI: data della dedica (11 maggio 330, §14, A); testo di Procopio sulla peste (§17, A); testo di Procopio sulla Nika (§18, A); iscrizioni del 447 nella forma «sessanta giorni (greco) / meno di due mesi (latino)» (§15, B); forchetta di popolazione con autore (§16, B, via Koç/Mango); elenco di piante con licenza (§22).
APERTI: Malala; Chronicon Paschale; Teofane; Edifici I 1 intero; Hydatius e Marcellino comes nel testo; misure dell'ippodromo; porte e porti con coordinate; Durliat e Dagron e Magdalino nel testo; Mainstone su Santa Sofia; incoronazione dell'800 da Costantinopoli; scene di Commons non guardate.


23-24 dicembre 2026, rifacimento dell infografica (agente rcost): nessuna fonte nuova letta. Usati solo fatti già nel fascicolo. Senza fonte e dichiarati schema nelle note: posizione delle 57 torri cadute (il fascicolo dà solo il numero), forma e profilo della cupola del 537 (dedotti dalle misure del §3 e dai 20 piedi del 562), muro di Costantino (ipotesi), ripartizione dei tamburi della colonna. Tolti dal quadro 4: nessuno; tolto dal 542 il disegno di fosse e torri di Sycae (fuori dal riquadro della veduta). La data di inizio della guerra gotica nel grafico è il 537 del progetto (dati.js), non verificata sul fascicolo.

24 dicembre 2026, ridisegno intero in vettoriale (sessione principale). Letta oggi la voce «Walls of Constantinople» di Wikipedia inglese (https://en.wikipedia.org/wiki/Walls_of_Constantinople): il muro di Costantino andava dal Corno d'Oro, presso l'odierno ponte Atatürk, verso sud-ovest e poi verso sud, passava A EST delle cisterne di Aspar e di Mocio e finiva al Marmara fra le porte di Sant'Emiliano e di Psamathos, circa 2,8 km a ovest del muro severiano. Il tracciato di prima stava troppo a est e lasciava fuori i Santi Apostoli: corretto (resta un'ipotesi, tratteggiato). Muro severiano: dal ponte di Galata, per la moschea Nuruosmaniye, attorno al capo sud dell'ippodromo. Per molti studiosi il muro basso e il fossato sono del 447. NON LETTO: van Millingen su gutenberg.org (certificato del sito non valido).
