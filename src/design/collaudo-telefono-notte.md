# Prove a telefono e di notte di ciò che è uscito dal 13 al 15 dicembre 2026

15 dicembre 2026, 10:10-10:50. Sola prova, nessun file servito toccato. Versione provata: 20261215-0954 (commit `a116e9b`), albero di lavoro pulito, servita con `python -m http.server` su 8780 e 8782. Edge senza finestra col protocollo di debug (copia di `src/prove/gscene2/giro.mjs` in `src/prove/gprove-tel/giro.mjs`, con un passo nuovo `tocca`/`toccajs` che manda un tocco vero, o un clic a 1280). Modo telefono: `mobile`, tocco emulato, `?qualita=telefono`; 1280x800 a `?qualita=media`; sempre `?moto=1`. Catture in `src/prove/gprove-tel/<cartella>/`, fogli riassuntivi `g-*.jpg` nella stessa cartella.

Esiti: «a posto», «difetto», «non inquadrato» (la camera non è arrivata sul soggetto: né a posto né difetto), «non provato».

## Tabelle per soggetto

### 7. Scene (455, 546, 663, 800, 846), a tutto schermo, bottone «▶ Guarda la scena» toccato col dito

| Schermo | Anno | Esito | Catture |
|---|---|---|---|
| 375x812 | 455 | a posto per bottone, righe e didascalia (y 443-604, sotto il soggetto); la riga 3 «Il bottino scende alle navi» inquadra una domus e una strada, nessuna chiatta in quadro a 12,5 e 18,5 s: non inquadrato | `sc375g/s-455-*.png` |
| 375x812 | 546 | riga 1 di notte (`RM.notte` 0,78), Goti piccoli ma leggibili con le fiaccole: a posto. Riga 2 «Trastevere brucia» a 7,5 s: in quadro circo Massimo e case, nessuna fiamma: difetto (D3) | `sc375g/s-546-1.png`, `s-546-2.png` |
| 375x812 | 663 | uomini sul tetto del Pantheon in quadro, didascalia sotto: a posto | `sc375g/s-663-1..4.png` |
| 375x812 | 800 | Carlo e i cavalieri sul ponte, riga leggibile; metà alta del quadro è il fiume, una superficie argentea a chiazze molto chiara (D8) | `sc375g/s-800-1.png`, `s-800-3.png` |
| 375x812 | 846 | navi in quadro (riga 1); riga 2 «I cavalieri sbarcano e assalgono San Pietro»: un edificio con un chiarore arancione e tetti, cavalieri non distinguibili (già noto: riserva 1352) | `sc375g/s-846-1..4.png` |
| 812x375 | 455-846 | bottone, righe e «Chiudi»/«Rivedi» a posto; la didascalia (x 20-377, y 97-232 su 812x375) copre il terzo sinistro del quadro: nel 455 riga 2 «Il tetto di Giove Capitolino» il tempio non si vede, nell'846 riga 2 l'edificio in fiamme è per metà sotto il riquadro (D2) | `sc812g/s-455-2.png`, `s-846-3.png` |
| 375 e 812 | tutti | uscita dal tutto schermo col bottone a scena aperta: si esce, la scena resta «chiesta» (bottone «Chiudi la scena»), la notte del 546 non resta (0,00). La pagina torna in cima con la scheda «L'Impero» scelta, perché la prova era entrata a tutto schermo dalla cima della pagina: NON provata l'uscita partendo dalla scheda «Roma» | `sc375g/s-*-5uscita.png`, `sc812g/s-*-5uscita.png` |
| 1280 | scene | non provato a 1280 | |

Nessun errore in console nelle due corse. In `statoScena().costruite` c'è sempre `fortino552`, anche senza scena chiesta (osservazione, non verificata la causa).

### 8. Carta dell'Impero a tutto schermo

| Schermo | Prova | Esito | Catture |
|---|---|---|---|
| 375x812 | trascinamento, pizzico, secondo trascinamento | a posto: 3 cambi di `viewBox` per gesto, il resto è trasformazione CSS | `ca375/c-c1..c3*.png` |
| 375x812 | tappa 53 (800) dopo i gesti: «▶ Guarda la scena» visibile (128,302-247,332), al tocco parte la regia, a fine regia la carta torna al centro di prima | a posto (il `viewBox` torna con lo stesso centro e la stessa larghezza; l'altezza cambia perché nell'800 la legenda è lunga e il telaio si accorcia: carta alta circa 370 px su 812) | `ca375/c-c4..c6*.png` |
| 812x375 | gesti, bottone, regia, ritorno | a posto (a carta tutta fuori il primo trascinamento non sposta: la carta non esce dal disegno); legenda a sinistra sopra la carta, copre in parte l'Italia nell'800 (per costruzione, `impero-largo`) | `ca812/c-*.png` |
| 375 e 812 | uscita | a posto; fuori dal tutto schermo il chip «Leggi ↓» sta sopra la linea del tempo a destra | `ca375/c-c7-uscita.png`, `ca812/c-c7-uscita.png` |

Errori in console: 0.

### 5. Vaticano

| Schermo | Anno | Esito | Catture |
|---|---|---|---|
| 375x812 | 235, 312, 326 | piano di terra, obelisco accanto alla rotonda, rotonda, viottolo sottile, necropoli a due file; 326 col cantiere di San Pietro: a posto | `vb375/v-vat*-alto.png`, `-terra.png` |
| 812x375 | 235, 312, 326 | come sopra: a posto | `vc812/v-vat*.png` |
| 1280 notte | 235, 312, 326 | molto buio, si leggono la rotonda e le file dei sepolcri; nessun lume (luogo fuori città) | `nt1280/n-vat*.png`, `ntg1280/n-vat*.png` |
| 375x812 tocco | 235 e 800, tocco sul viottolo (-256; -101,1) | apre «Circo di Gaio e Nerone»: a posto. Il testo di stato dice «sepolto, non se ne vede nulla nel 800» (D5) | `vb375/v-vat235-clic-scheda.png`, `v-vat800-clic-scheda.png` |
| 812x375 tocco | 235 e 800 | apre la scheda: a posto | `vc812/v-vat*-clic-scheda.png` |
| 1280 clic | 235 e 800, notte | apre la scheda: a posto | `ntg1280/n-vat*-clic-scheda.png` |

(Il primo tocco a 375, nella corsa `vc375`, cadeva fuori dallo schermo, x 397: rifatto in `vb375` sul centro.)

### 4. Colosseo nell'800

| Schermo | Vista | Esito | Catture |
|---|---|---|---|
| 375x812 | dall'alto | verde a chiazze nella cavea, alberi dentro l'anfiteatro, la pietra si legge: a posto | `vb375/v-col800-alto.png`, `vc375/v-col800-alto.png` |
| 812x375 | dall'alto | come sopra; la didascalia dell'800 copre la metà sinistra del Colosseo (D2) | `vb812/v-col800-*.png` |
| 1280 notte, tutto schermo | dall'alto | contorno dell'anfiteatro leggibile al buio; la didascalia lunga copre il lato sinistro (D4) | `ntg1280/n-col800-fermoA.png`, `z-colnotte.png` |
| 812x375 e 1280 notte | ombre a camera ferma, giro lento spento: tre catture a 0,7 s | a posto: fra due catture cambiano solo i fumi della calcara (0,0-0,14% dei pixel); nessuna ombra che lampeggia | `vb812/v-col800-fermoA..C.png`, `ntg1280/n-col800-fermoA..C.png` |
| 812x375 | un grado di giro | ombre uguali a occhio nelle due catture (il confronto per pixel non serve: la vista si sposta) | `z-giro812.jpg` |
| 375x812 | camera ferma col giro lento acceso | la vista scorre (giro lento): la prova senza giro a 375 non fatta | `vb375/v-col800-fermo*.png` |
| tutti | da terra | non inquadrato (camera dentro un muro o col limite di distanza di 160 m dei controlli) | `*/v-col800-terra.png`, `mg375/m-col800-terra.png` |
| 1280 non a tutto schermo | 800 | la didascalia dell'800 a testo intero copre quasi tutto il riquadro di Roma (D4) | `nt1280/n-col800-*.png` |

### 1-3. Botteghe, città di tutti i giorni, area Capitolina

| Schermo | Soggetto | Esito | Catture |
|---|---|---|---|
| 375 | libreria (34,5; -7,0), fullonica (139,4; -51,6), forno, macelleria, osteria, chiusure 550 | non inquadrato: la camera a 12 m davanti alla soglia (`RM.vaniScelti()`) finisce dentro o sotto un portico; si vedono solo vani scuri di botteghe | `mg375/m-*.png` |
| 1280 notte | stesse botteghe, chiusure a tavole | non inquadrato (buio, viste dentro gli isolati); di notte le finestre accese si vedono | `mn1280/m-*.png`, `ntg1280/n-cit*.png` |
| 375 | gente sulle soglie, via all'Esquilino nel 300 | via con botteghe e una persona sulla soglia: si legge poco; non giudicabile | `mg375/m-via300-esq-largo.png`, `m-soglia300-*.png` |
| 375 | case tarde nell'800 | casette coi tetti chiari e gente: nessun difetto visto | `mg375/m-via800-casetarde.png` |
| 375, 812, 1280 | via Lata e Suburra (coordinate mie) | non inquadrato: camera dentro le case | `vb375/v-cit*.png`, `ntg1280/n-cit*.png` |
| 375 | area Capitolina, 300 e 800 dall'alto | tempio, muro del recinto che scende a sinistra, nell'800 recinto verde con la porta e il clivo: nessun difetto visto; filari del lato sud non inquadrati | `mg375/m-cap300-alto.png`, `m-cap800-alto.png` |
| 375 | area Capitolina da terra davanti alla fronte | non inquadrato (si vede solo il pendio) | `mg375/m-cap*-fronte.png` |

### 6. Piene

| Schermo | Anno | Esito | Catture |
|---|---|---|---|
| 375 e 812 | 589, 791 tappa (regia) | la regia del 589 guarda le terme di Diocleziano e le mura, l'acqua non è in quadro; nel 791 si vede la piana con le case | `vb812/v-piena589-regia.png`, `v-piena791-regia.png` |
| 375 e 812 | 600 «dopo» | Velabro e via Lata senz'acqua; case abbattute non riconoscibili dall'altezza scelta | `vb375/v-piena600-*.png` |
| 375 e 812 | 792 «dopo» | acqua ancora sopra il Velabro (D1) | `vb375/v-piena792-velabro.png`, `vb812/v-piena792-velabro.png` |
| misura | livello dell'acqua per anno | 589,2 e 791,2: 2,85; 589,7 e 791,7: 2,54; 590 e 792: 1,25 (visibile); 600 e 793: spenta | `fi375.log` |

### 9. Avvisi (`RM.renderer.forceContextLoss()`)

| Schermo | Esito | Catture |
|---|---|---|
| 375x812 | testo «La scheda grafica ha interrotto la scena di Roma. Il resto della pagina funziona.» e bottone «Ricarica la scena», al centro, leggibile a tutto schermo: a posto. Senza tutto schermo il riquadro è nella scheda «Roma», nascosta, quindi l'avviso non si vede finché non la si apre (non provato il passaggio di scheda) | `fi375/f-a2-avviso-grande.png` |
| 1280x800 | stesso testo, al centro del riquadro (747,1-1240,626) e a tutto schermo: a posto; `#errore` nascosto | `fi1280/f-a1-avviso.png`, `f-a2-avviso-grande.png` |

### Peso (un fotogramma, ombre e passaggi finali compresi: NON confrontabile col registro del collaudo)

Modo telefono, 375x812 a tutto schermo, vedute da terra: 76-130 disegni, 0,79-1,32 milioni di triangoli (`mg375.log`). 1280 notte a «media», stesse vedute: 82-231 disegni, 0,94-2,52 milioni (`mn1280.log`). Le cifre di `vb375.log`, `vb812.log`, `nt*.log` contano DUE fotogrammi (errore mio nello strumento) e non vanno usate. Nessun confronto col registro del collaudo è stato possibile: resta da fare con lo strumento del collaudo.

## Difetti in ordine di gravità

1. **D1 La piena resta nell'anno «dopo».** Nel 792 (e nel 590) l'acqua copre ancora il Velabro a livello 1,25 (colmo 2,85); sparisce solo dal 793 e dal 600. Chi guarda il 792 per le case crollate vede ancora l'alluvione. Catture `vb375/v-piena792-velabro.png`, `vb812/v-piena792-velabro.png`; misure in `fi375.log`. Nasce probabilmente dalla coda d'intensità degli eventi (`ev.q` in `js/eventi.js`, letto da `pienaEVelo`): l'evento `piena791` ha `a:791.5` ma `q` scende per un altro anno e mezzo. Nel 792 a 812x375 resta anche la didascalia del 791.
2. **D2 A 812x375 a tutto schermo la didascalia copre il soggetto.** Il riquadro (357x135 px) occupa il terzo sinistro e la fascia alta; il centro della vista cade sul suo bordo destro. Nel 455 riga 2 il tetto di Giove Capitolino non si vede (`sc812g/s-455-2.png`), nell'846 riga 2 l'edificio in fiamme è per metà coperto (`sc812g/s-846-3.png`), nell'800 il Colosseo per metà (`vb812/v-col800-alto.png`). Probabilmente `css/stile.css` (stili del telefono coricato, fondo del file) e lo spostamento della vista (`camera.setViewOffset` in `js/base.js` o `js/pagina.js`), che non tiene conto della didascalia.
3. **D3 Nel 546 la riga «Trastevere brucia» non mostra fuoco.** A 7,5 s dal tocco, a 375 e a 812, in quadro ci sono il circo Massimo e case senza fiamme; le fiamme si vedono solo alla riga 3 (12,5 s). Catture `sc375g/s-546-2.png`, `sc812g/s-546-2.png`. Nasce in `seq546` di `js/scene-tappe.js` (vista della riga 2 o accensione dei `fuochi`). Da rivedere con più catture fra 5 e 12 s: ne ho una sola per riga.
4. **D4 A 1280x800 la didascalia dell'800 è a testo intero e copre la scena.** Senza tutto schermo copre quasi tutto il riquadro di Roma (`nt1280/n-col800-alto.png`); a tutto schermo circa il 40% a sinistra (`ntg1280/n-col800-fermoA.png`). Lo stesso, meno, nel 312. Probabilmente `css/stile.css` (`#evento` sopra i 1000 px, senza il «continua»).
5. **D5 «nel 800» nella scheda.** Riga di stato della scheda: «sepolto, non se ne vede nulla nel 800» (`vb375/v-vat800-clic-scheda.png`, `z-scheda800.png`). Nasce in `js/pagina.js` riga 174 (`' nel '+Math.round(anno)`): per gli anni dall'800 all'899 (e 8, 11, 80-89) va «nell'».
6. **D6 Nel 455 riga 3 il bottino non si vede.** «Il bottino scende alle navi»: a 375 in quadro una domus e una strada (`sc375g/s-455-3.png`), a 812 il ponte e il fiume senza chiatte riconoscibili (`sc812g/s-455-4.png`). Forse la vista arriva prima o dopo il carico; `seq455` in `js/scene-tappe.js`.
7. **D7 846 al telefono in piedi: cavalieri non distinguibili** alla riga 2 (`sc375g/s-846-3.png`, `s-846-4.png`): già scritto nella riserva 1352.
8. **D8 800 riga 1 a 375: il fiume occupa metà quadro** con una superficie argentea a chiazze molto chiara (`sc375g/s-800-1.png`). Solo aspetto.
9. Da guardare, non difetto provato: a 1280 a tutto schermo il menu «Strumenti» compariva aperto dopo i miei clic dati con `click()` (`fi1280/f-a2-avviso-grande.png`); col dito non provato.

## Che cosa è a posto

Bottone «▶ Guarda la scena» al tocco in tutte e cinque le scene, a 375 e a 812; «Chiudi la scena» e «Rivedi»; righe dei tempi leggibili in alto; notte della prima riga del 546 (0,78) e ritorno al giorno; nessuna notte che resta dopo l'uscita dal tutto schermo. Carta a tutto schermo: gesti a pochi cambi di `viewBox`, bottone dopo il trascinamento, ritorno al punto di chi guarda, legende presenti, uscita pulita. Vaticano nel 235, 312, 326: niente resti del circo, obelisco, rotonda, viottolo, necropoli; tocco e clic sul viottolo aprono «Circo di Gaio e Nerone» nel 235 e nell'800 a 375, 812 e 1280. Colosseo dell'800: verde a chiazze, alberi dentro, nessuna ombra che lampeggia a camera ferma (812 e 1280 di notte). Avviso del contesto perso a 375 e a 1280. Nessun errore in console in nessuna corsa (16 corse).

## Che cosa non è stato inquadrato o provato

Botteghe una per una (mensole, forno, macelleria, stoffe, ferro, libreria, clienti seduti, fulloniche) e le chiusure a tavole di notte: non inquadrate (le vedute da terra finivano dentro le case). Finestre delle insulae, banconi, carri, domus, cespugli da terra lungo via Lata e Suburra: non inquadrati. Area Capitolina da terra e i filari del lato sud: non inquadrati. Colosseo da terra: non inquadrato. Case crollate al Velabro e lungo la via Lata nel 600 e nel 792: non riconoscibili dalle vedute fatte. Scene a 1280 e scene senza tutto schermo al telefono: non provate. Uscita dal tutto schermo partendo dalla scheda «Roma»: non provata. Peso confrontabile col registro del collaudo: non misurato. Telefono vero, Safari: non provati.

## Regole

Nessun file servito toccato; scritto solo questo file; nessun commit, push, collaudo o pubblicazione. Server e Edge solo su 8780 e 8782, profili cancellati da `giro.mjs` alla fine di ogni corsa, server fermati per PID, porte libere, da `%TEMP%` tolti i miei quattro `.tmp` «Cr24» e tre `scoped_dir` nati durante il lavoro (lasciati tre `.tmp` vuoti bloccati da un altro processo). Violazione: nessuna nota; le corse a 375 e 812 sono girate in parallelo sulle due porte.
