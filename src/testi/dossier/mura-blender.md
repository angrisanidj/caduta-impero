# Modello 3D per «Le mura di Roma» (30 dicembre 2026)

File: `src/prove/ottim/case31/sito/src/plastico/mura.js` (kit + porta Appia), `mura-b.js` (alzato, Pinciana, breccia, papi), `mura-c.js` (Castrense, Cestio, leonine). `PL.opere.mura.quadri`; nomi di esportazione `mur-<quadro>`. Geometrie in `strumenti-3d/lavoro/geo/mur-*.npz` (24, esportate senza errori). Anteprime in questa cartella (`<quadro>.jpg`, `<quadro>_v.jpg`): sono bozze senza ombre, non le rese di Blender. Nessuna persona.

## Quadri e viste (ortografica: cx, cz, w, y, el; PC 1350x900, `_v` 900x1100)
| quadro | PC | telefono | giro del modello (radianti) |
|---|---|---|---|
| appia0, appia1, appia2 | 0,0,56,12.3,21 | 0,0,40,14,21 | +0.2 |
| alzato0, alzato1 | -4,0,54,8.5,27 | 4,0,38,9,27 | pi-0.62 (si guarda il lato città, taglio a destra) |
| pinciana | 0,0,42,9.6,32 | 0,0,28,9,32 | -0.34 |
| breccia0, breccia1 | 0,0,46,8,27 | 0,0,30,8,27 | +0.22 |
| papi | -1,3,46,7.5,29 | -3,3,30,8,29 | -0.25 |
| castrense | 0,2,124,6,40 | 0,2,100,6,44 | 0 (l'ellisse è girata di 13 gradi) |
| cestio | 16,0,108,12,26 | 22,0,86,12,30 | +0.3 |
| leonine | 0,0,1720,0,42 | 0,0,1150,0,52 | -0.2; telefono -1.12 (girata perché stia in piedi: le coordinate sulla tavola cambiano) |

## Misure e forme, con la fonte
- Muro: spesso 3,66 m, alto 6,1 m; rialzato 15,5 m al cammino alto, merli sopra; torri lunghe 7,6 m, sporgenza 3,35 m, passo 30 m (`src/testi/topografia-fonti.md` 2560-2590, Richmond e Todd).
- Galleria: arcate verso la città, una feritoia per arcata, sette per 30 m (ivi 2566-2590; larghezza 2,9 e altezza 5,6 m dal modello della città, `js/mura.js` `geoGalleria`: schema).
- Torri col cammino a 10,6 m (4,5 sopra il muro, Todd: ivi 1865) e, rialzate, camera superiore fino a 20 m (schema).
- Porta Appia (ivi 1197; `js/dati.js` SCHEDE.portaappia; `js/mura.js` `aurelioDoppia`, `appiaOnorio`): due fornici di travertino e torri semicircolari di mattone; poi un fornice, bastioni quadrati di marmo coi tondi, due file di sette finestre ad arco, torri quasi tonde con file di cinque finestre in due piani, 24 m; dopo il 442 un piano in più (28 m) e fasce di travertino. Due contrafforti a est in appia2 (Richmond, periodo IV: posto e forma schema).
- Pinciana: arco di travertino, due torri tonde uguali (SCHEDE.portapinciana); ala del merlo sul lato sinistro di chi difende (Procopio I 14 e nota di Dewing, ivi 830); fossato (stesso passo); muro scuro dietro il fornice, nessuna strada (SCHEDE).
- Breccia: senza calce, faccia esterna diritta, pali fuori (Procopio III 24, ivi 850); altezza della toppa otto decimi (ivi 1864).
- Castrense: ellisse 88x78 m, asse lungo a 13 gradi dal nord, tre piani, semicolonne, secondo piano con parapetti, attico con finestre, metà sud murata, mura attaccate a est e ovest (SCHEDE.castrense; `js/monumenti.js` 1030-1090). Altezze (8, 15, 20,6 m), 40 arcate e cavea: schema.
- Piramide: 29,5 m di lato, 36,4 di altezza, il muro arriva su una faccia e riparte dall'opposta (`js/monumenti.js` 8385; SCHEDE.piramide). Porta Ostiense accanto, con due fornici e torri semicircolari (SCHEDE.portaostiense: «probabilmente»); la distanza dalla piramide è schema.
- Leonine: tracciato dai punti LEO (`js/monumenti.js` 4355), Tevere da `js/roma-topo.js`, torri rettangolari ogni 140 m con tre finestre e tetto, due torri tonde (Gibson e Ward-Perkins in SCHEDE.leonine); tre aperture (Liber Pontificalis); San Pietro dalle misure di `sanPietro` in `js/monumenti.js`; portico, mausoleo di Adriano (base 86 m) e ponte semplificati.

## Schema (non sostenuto da fonti lette)
Cornici, ghiere, davanzali, zoccoli; finestre sopra i fornici delle porte di Aureliano; merli (misure e passo); misure dei fornici di porta Appia e Pinciana; slargo basolato davanti a porta Appia; case, alberi, cespugli, tombe lungo la via; impalcatura, capra con carrucola, carro, fossa della calce, materiali; forma della breccia e macerie; arena e gradoni del Castrense.

## Che cosa NON è a posto o da decidere
1. alzato0: la consegna chiedeva il muro basso «col cammino coperto a feritoie». Le fonti lette e il disegno di oggi danno la galleria coperta al rialzo: il muro di Aureliano è pieno, col cammino scoperto e i merli. Fatto così; se serve l'altra versione va trovata la fonte.
2. appia1 e appia2 hanno il muro ai lati già rialzato (il quadro 5 segue Massenzio), appia0 basso: in dissolvenza cambia anche il muro. `MURO_ALTO_APPIA=false` in `mura.js` lo tiene basso in tutte.
3. leonine: muro e torri ingrossati (7,5 m di spessore invece di circa 2,5; 18 m invece di 7-8; torri e merli in proporzione) perché si vedano: va detto in pagina, o ridotto dopo la prima resa. Case del Borgo e città di là dal fiume a schema; il colle è una gobba liscia; il circo di Nerone sotto la basilica manca.
4. leonine pesa 64 MB di geometria (gli altri 10-17 MB): se Blender soffre, ridurre `st:25` del suolo e gli alberi.
5. Castrense: la metà nord interna ha le arcate aperte ma da questa vista non si vede; l'interno (cavea, arena) è molto in evidenza ed è schema.
6. Alzato su telefono: molto prato sopra e sotto, il tratto continua fuori dal quadro a sinistra.
7. Non provato: nessuna resa in Blender; facce a meno di 4 cm controllate solo a occhio sulle bozze; `commenti.mjs` non riguarda questi file (guarda il progetto vero).

## Correzione del 2 gennaio 2027: le torri tonde e la benedizione dell'852

**Torri di porta Appia, Pinciana e Ostiense.** L'utente, guardando porta Appia: «Qui è corretto?». No. Il tamburo sporgeva oltre il bastione quadrato, mancava il corpo della torre verso la città e la terrazza era uno spicchio. Guardate su Wikimedia Commons le fotografie di porta San Sebastiano (fronte, torre est, retro, camminamento) e i disegni delle fasi 1 e 2 tratti da F. Coarelli, *Guide archéologique de Rome*, 1994, p. 24 (ridisegno di un utente di Commons, CC BY-SA 4.0). Dietro la faccia tonda la torre continua diritta verso la città, alta uguale, merlata tutt'attorno; il tamburo sta arretrato sul bastione. Nei modelli: `torreD` in `mura.js`, usata anche in `mura-b.js` e `mura-c.js`. Che la stessa forma valga per la Pinciana e l'Ostiense è un'estensione nostra.

**La benedizione.** *Liber Pontificalis*, vita di Leone IV, 72-73 (Duchesne II, p. 124, letto nel testo di archive.org `duchesne02`). Vescovi, sacerdoti e chierici girano attorno alle mura «nudis pedibus, cinerem portantes in capite», con inni e litanie; i vescovi cardinali gettano acqua benedetta sul muro («aquam ipsam transeuntes per murum … iactare»); il papa recita tre orazioni «super portam que respicit ad sanctum Peregrinum», poi sulla posterula di Castel Sant'Angelo e su quella verso la scuola dei Sassoni. Il giorno 27 giugno non si legge nel testo riconosciuto di questa edizione.
- Abito del papa: pittura di Leone IV a San Clemente, del suo tempo, guardata su Commons (pianeta gialla ocra, pallio bianco, chierica).
- Ipotesi: forma della porta (modello `mura-d.js`, dalle misure del muro leonino già qui sopra), numero e posto delle persone, secchielli, colori delle altre pianete, case dietro il muro.
