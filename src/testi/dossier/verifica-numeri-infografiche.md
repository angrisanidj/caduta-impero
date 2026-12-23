# Verifica dei numeri e della partenza delle 25 infografiche (23 dicembre 2026)

Albero provato: `src/prove/notte/basi/h21` (copia di ciò che è pubblicato), nessun file del sito toccato. Prove e dump in `src/prove/notte/numeri/` (`dump.txt` = testi e etichette di ogni quadro; `dump2.txt` = contatori a fine quadro; `out-p.txt`, `out-t.txt` = prove di partenza; `ana.mjs` li riassume).

Metodo: ogni infografica è stata aperta in un Edge senza finestra, portata a ogni quadro con `RM_infografiche.vai()` e letti tutti i testi (`.ig-frase`, `svg text`, strati e colonna a lato, `Fonti e avvertenze`); i contatori animati sono stati letti sia a inizio sia a fine quadro. I numeri sono stati confrontati con `js/dati.js` (TAPPE, CURVE, CHIESE, SCHEDE), con i registri in `src/testi/` e, dove mancavano, con pagine web lette (elencate in fondo). Per i numeri che nel registro hanno già una fonte letta dal progetto (Richmond, Todd, Ziolkowski, Procopio, Ammiano, Giordane...) l'esito «giusto» vuol dire «coerente con la fonte registrata», non riletta da capo.

## A. LISTA CORTA: errori e contraddizioni, dal più grave

1. **Pantheon, quadro 126 (frase)**: «La sala rotonda misura 56 metri di diametro». ERRORE. 56 m è il diametro esterno del tamburo; la sala dentro misura 43,2-43,4 m (muro di circa 6 m: 43,3 + 2×6,2 = 55,7). Lo stesso quadro, nell'etichetta, dice giusto («ROTONDA 56 m, 43,2 dentro»): la frase lo smentisce. Correzione: «Il corpo rotondo misura 56 metri di diametro fuori e 43 dentro; al centro della cupola si trova un'apertura circolare (oculo) di circa 9 metri.»
2. **Dove finirono i Romani, riquadro «Quanti» (etichetta del grafico)**: «410 · stime da 175.000 a 1 milione». CONTRADDIZIONE con «Roma si svuota» (410: «le stime vanno da 530.000 a 830.000», 650.000 al centro) e con `CURVE.popolazione.banda`. L'etichetta (`forca(408,414)` in `js/infografiche.js`, riga 4285) prende il minimo del 414 (175.000) e il massimo del 408 (1.000.000) e li scrive sotto «410». Correzione: «408-414 · stime da 175.000 a 1 milione» (è la forchetta di tutto il periodo dei tre assedi e della fuga).
3. **I sacchi di Roma, linea delle fonti**: Marcellino Comes «90-190 anni dopo». ERRORE di calcolo. La cronaca di Marcellino arriva al 518 e viene aggiornata al 534 (sua dichiarazione; pagine lette sotto): per il 410 sono 108-124 anni dopo. Il «90-190» sembra l'intervallo «VI secolo» (500-600) meno il 410. Correzione: «circa 110-125 anni dopo». Le altre righe (Girolamo entro 4 anni, Orosio 7, Procopio 140 / 95 / 4) tornano.
4. **Il Colosseo, quadro 80**: «Misura 188 per 156 metri, con il lastricato 223 per 191.» I 188×156 tornano (la scheda del Parco e le altre pagine danno 188-189 × 156); il «223 per 191» è SENZA FONTE: non sta in nessun fascicolo del progetto (cercato in `src/testi`, `src/prove/fonti-utente/ricerca-7-colosseo`) né in rete (it.wikipedia «Colosseo», en.wikipedia «Colosseum», colosseo.it: parlano di un'«area di rispetto» lastricata in travertino e di cippi, senza misure). Correzione: togliere «con il lastricato 223 per 191», oppure citare la misura con la sua fonte.
5. **Gli acquedotti, contatore «5 su 5» / «0 su 5» / «4 su 5»**: AMBIGUO. Il testo dice «i grandi acquedotti sono undici» (diciannove nel catalogo, quattordici per Procopio), il contatore parla di cinque. Sono i cinque disegnati (Claudia, Marcia, Vergine, Traiana, Antoniniano) ma non lo dice. Correzione: etichetta «5 acquedotti disegnati su 11» oppure «acquedotti disegnati: 5 su 5», e nella fonte «il contatore conta solo i cinque disegnati». (Il 4 su 5 finale corrisponde ai quattro riparati da Adriano I: coerente.)
6. **Senza soldi non c'è esercito, percentuale di territorio**: 98% (409) → 64% (418) → **79% (439)** → 57% (468) → 39% (476) → 5% (dopo il 480). Il passaggio 418→439 SALE mentre il racconto dice «sempre meno terre», e il quadro del 439 parla della perdita di Cartagine. Il numero è misurato sulla carta (`RM_mappa.territorio`, federati e contesi a metà fino al 480): non è sbagliato, ma non è spiegato. Il 5% finale dopo il 480 è spiegato nel codice, non in pagina. Correzione: una riga nel quadro del 439 («la quota risale perché, sulla carta, Spagna e Gallia tornano in parte sotto Roma dopo il 418: poi cade con Cartagine») SE le regioni della carta lo dicono; altrimenti controllare gli stati delle regioni nelle tappe 418 e 439 in `CAMBI`. Non ho potuto ricalcolare la quota regione per regione (servirebbe `RM_mappa`).
7. **Roma si svuota, quadro «780 – Riparati quattro acquedotti»** contro **Gli acquedotti, «verso il 776»**: stesso fatto, due date (la prima è l'anno della tappa, la seconda la data stimata dal Liber Pontificalis). Correzione: nel quadro di «Roma si svuota» scrivere «verso il 776 · Riparati quattro acquedotti» (o «780» ovunque, ma allora si perde la stima).
8. **Capo Bon, quadro «Mercurio»**: refuso «Basilisco ancora tutta la flotta a Mercurio». Correzione: «Basilisco ancorò tutta la flotta a Mercurio».
9. **Colosseo, quadro 1806-1852**: sperone di Stern «nel 1806». Wikipedia inglese («Colosseum») scrive «1807 e 1827» per i due speroni; la pagina stessa dice che per Valadier le fonti non concordano. Correzione: «Stern, nel 1806-1807» (o dire che anche per Stern le fonti divergono).
10. **Pantheon, «occhio di 9 m»** (frase e pianta): le pagine web lette danno 7,8-8,8 m, Platner e Ashby 9 m. Correzione: «circa 9 metri» e una riga nella fonte che le misure divergono (7,8-9 m).
11. **Poitiers, «375.000 Arabi, 1.500 Franchi» (riquadro «I numeri scritti più tardi»)**: giusto che siano tardi, ma la pagina non dice da dove vengono: nel Liber Pontificalis (vita di Gregorio II) sono le perdite della battaglia di Tolosa del 721, riferite al duca Eudo; solo cronisti più tardi le attaccano a Carlo Martello. Correzione: «Nel Liber Pontificalis questi numeri sono per Tolosa (721), non per Poitiers: cronisti più tardi li hanno spostati a Carlo.»

Nessun errore trovato in: Moneta, Navi (valori della curva), Sacco del 410, Valeriano, Curia, Milvio, Adrianopoli, Campi Catalaunici, Barbari, Cristianesimo, Il cielo il fiume la malattia, Mura, San Pietro, Goti, Come si abitava (salvo i punti sopra e i «senza fonte» in tabella).

## B. TABELLA PER INFOGRAFICA

Legenda esito: G giusto (coerente con la fonte registrata o letta ora), C contraddizione, E errore, SF senza fonte trovata. «Registro» = fonte già letta dal progetto e scritta in `js/dati.js` o nei fascicoli.

### roma — Roma si svuota
| quadro | numero e frase | altrove | fonte | esito |
|---|---|---|---|---|
| tutti | 900.000 nel 235, 30.000 nell'852; 271: 845.000; 410: 650.000; 419: 400.000; 455: 375.000; 476: 200.000; 537: 56.000; 546: 38.000; 590: 45.000; 663: 36.000; 780: 28.000; 846: 30.000 | `CURVE.popolazione.punti` (interpolati) | commento in testa a `CURVE` (Krautheimer, Durliat, Dey, Vitiello...) | G (valori e forchette uguali alla curva; arrotondate a 10.000: 546 «20.000-130.000» da 24.300-126.700) |
| 271 | «diciannove chilometri» | Mura: «circa 19 km»; scheda mura: Richmond 12 miglia inglesi = 19,3 km | Richmond via `js/dati.js` | G |
| 410 | «per tre giorni» | Sacco, Sacchi, Goti: tre (Orosio) / sei (Marcellino) | Orosio VII 39; Marcellino | G (qui solo il dato di Orosio, senza dire che per Marcellino sono sei: coerente con la tappa, ma le altre tre infografiche dicono tutte e due) |
| 419 | «fra 250.000 e 500.000 abitanti» sulle razioni di carne | `banda` 419; Cod. Theod. 14.4.10 | registro | G |
| 455 | «quattordici giorni» | Sacchi: 2-16 giugno | registro | G |
| 780 | «Papa Adriano I fa riparare quattro acquedotti» | Acquedotti: «verso il 776» | LP | C (data, vedi A.7) |
| fonte | «ogni punto pieno = 10.000 abitanti» | 845.000 → 84 punti pieni | — | non ricontato a schermo |

### moneta — La moneta perde l'argento
| quadro | numero | fonte | esito |
|---|---|---|---|
| 235 | denario «quasi metà» (45% nella curva, 43% letto a inizio animazione) ; Massimino 20 mm 3,17 g | schede CNG, Walker in Katsari 2002 | G |
| 260 | Gallieno 18% «meno di un quinto» | Walker | G |
| 268 | Claudio II «meno del 3%» (curva 3) | Walker | G |
| 274 | Aureliano «almeno il 5%» | RIC online | G |
| 294 | nummo «circa il 4%» | curva | G |
| 301 | «oltre 1.200 prezzi massimi», «raddoppia il valore delle monete» | `src/testi/audit-contenuti.md` B4: le voci variano da ~1.000 a ~1.400 secondo le edizioni; web: Kropff non dà un conto | G (prudente, «oltre») |
| 309-312 | solido | sezione «Treviri, 310-313» per l'esemplare | G |
Antoniniano di Claudio II e denario di Massimino pesano tutti e due 3,17 g: sono due schede diverse di CNG (letto in `infografiche-disegni.md`), non un errore di copia.

### navi — Le navi scompaiono
| quadro | numero | fonte | esito |
|---|---|---|---|
| 235 | «meno della metà del I secolo» (42 per 200-249, 39 per 250-299) | commento `CURVE.commerci` (OxREP, Strauss-Wilson-Flohr 2017) | G con la curva; i conteggi per mezzo secolo NON ritrovati in rete (OxREP e Wilson 2011 danno solo il grafico per secolo): fonte dichiarata dal progetto |
| 439 / 534 / 642 / 725 | 18 / 14 / 11 / 4 | interpolazioni della curva | G |
| 642, 698 | Alessandria 642, Cartagine 698 | storia comune | G |

### sacco — Il sacco del 410
| 24 agosto 410; Orosio tre giorni, Marcellino sei; contatore 3 e 6 | Procopio III 2, Orosio VII 39, Marcellino | G |
Sylvestre 1890, «quasi quindici secoli dopo»: 410→1890 = 1.480 anni, G.

### governo — Chi governa l'Occidente
Nessun numero oltre gli anni 395, 476, 568, 800: G. «Milano» nel 395 (residenza di Onorio fino al 402): G.

### valeriano
| 260; «70.000» «secondo Shapur»; Lattanzio «mezzo secolo dopo» (≈315) | Shapur, Ka'ba-ye Zardosht (letto: Wikipedia «Battle of Edessa»/«ŠKZ» citano 70.000) | G |

### curia
| Carino 283-285; Diocleziano 284-305; aula 25,2×17,6 m (Platner e Ashby 25,20×17,61); porta 5,90 m «quasi sei metri»; «fronte: 24,4 m» della Curia di Augusto (Fatucci) ; Borromini verso il 1660; Senato attestato fino al 603; Onorio I 625-638 | registro (Platner e Ashby 1929, Fatucci 2009, Hülsen, Augenti) | G (nel testo «25 per 18», nell'etichetta «25,2 × 17,6»: arrotondamenti, non contraddizione) |

### pantheon
| quadro | numero | fonte | esito |
|---|---|---|---|
| 126 | completato nel 126 | W en | G |
| 126 | «sala rotonda 56 m» | Platner/Ashby, pagine web: interno 43,2-43,4 | **E** (A.1) |
| 126 | oculo 9 m; pronao 34×13,6 m; 16 colonne «alte 14,15 m» (con base e capitello, Ziolkowski; fusto 11,8-11,9 m nelle pagine web) | `js/monumenti.js` | G (14,15 è l'altezza totale: nel pannello dire «con base e capitello») ; oculo vedi A.10 |
| 609 | 13 maggio 609, Foca | LP | G |
| 663 | «dodici giorni a Roma, in luglio» | LP/storia | G |
| 731-741 | Gregorio III | LP | G |

### milvio
| 28 ottobre 312; Saxa Rubra «circa nove miglia»; Lattanzio verso il 315; Eusebio dopo il 337 | registro | G |

### adrianopoli
| 9 agosto 378; «diecimila» Goti secondo gli esploratori; «un terzo» dell'esercito si salva; «trentacinque tribuni» e i generali Traiano e Sebastiano; «ottava ora» | Ammiano XXXI 12-13 (letto, anche in latino) | G |

### catalaunici
| 451; 165.000 morti più 15.000 Franchi e Gepidi (Giordane 217: «clxv milia», 15.000 la notte prima); Giordane verso il 551, «un secolo dopo»; Prospero chiude nel 455 | Giordane (latino letto) | G (e detto «non attendibile») |

### capobon
| 100.000 uomini, 1.300 centenari = 130.000 libbre, «non meno di 280 stadi», cinque giorni di tregua; Procopio «circa ottant'anni dopo» (468→550) | Procopio III 6 (Fordham/Dewing, riletto ora: «about one hundred thousand men», «thirteen hundred centenaria», «no less than two hundred and eighty stades») | G; refuso «ancora» (A.8) |

### barbari
| quadro | numero | fonte | esito |
|---|---|---|---|
| 429 | 80.000 persone (Vittore di Vita); Procopio: 80 «chiliarchi», «non più di 50.000 uomini» da prima; Heather 15-20.000 combattenti | Procopio III 5 (riletto ora: «eighty captains... chiliarchs», «no more than fifty thousand men»); Heather via Wikipedia «Vandal Kingdom» | G (la pagina distingue bene persone / uomini / combattenti; attenzione: Wikipedia attribuisce a Procopio gli 80.000, la pagina fa bene a dire che sono la somma dei chiliarchi) |
| 406 | 31 dicembre 406 | storia comune | G |
| 443, 486, 488-493, 568-572, 711, 774, 534, 552 | date dei regni | registro | G |
| «Daci... tre secoli prima del 406» | Colonna Traiana 113 | G |

### acquedotti
| «undici / diciannove / quattordici»; assedio «un anno e nove giorni» (marzo 537-marzo 538); «sette accampamenti»; Sabbatina «interrotta da vent'anni, cento arcate crollate»; 554; gennaio 602; mulini fino al 1870 | Procopio V 19; LP Adriano I (nel registro `js/dati.js` riga 1030; la pagina web non ripete «vent'anni» e «cento arcate»: NON ritrovati in rete, l'edizione Davis su archive.org non è stata aperta) | G con la fonte registrata; «5 su 5» vedi A.5 |

### sacchi
| 410 tre/sei giorni; 455 14 giorni (2-16 giugno); 546 «quaranta giorni o più» di città deserta (continuatore di Marcellino); linea delle fonti: Girolamo 4, Orosio 7, Procopio 140/95/4, Marcellino «90-190» | registro | G salvo Marcellino (E, A.3). I 40 quadratini e i 14: proporzionati. |

### cristianesimo
| 313 Milano; 311 Galerio; 318 o 324 Laterano; 380 (27 febbraio, Cunctos populos); 391-392; 593; 609; 630; 756; 800; 852; contatori «templi aperti 6 → chiusi 6 → 5 con il Pantheon» e «chiese» 2, 10, 14, 16, 40, 41, 51, 56 (55 prima dell'800 a metà animazione) | CHIESE (45 in `js/dati.js`) + grandi chiese di `MONUMENTI` (11) = 56 | G; i conteggi sono i luoghi del modello, non un numero storico: la fonte lo dice («l'anno... è una scelta del modello»). Sicuro che «le fonti non indicano il numero dei cristiani». |

### cielo
| 251, epidemia «più di dieci anni»; terremoto Colosseo 442 (Paolo Diacono) / 443; 484 o 508 (Basilio); 536; 542-543; 589 «nono mese»; 590; «ottanta persone in un'ora» (Gregorio di Tours X 1); Legenda aurea verso il 1260; 716 o 717 «una volta e mezzo l'altezza di un uomo» (tappa 791: «doppio»: altro evento); 791; 801 (30 aprile); 844 (22 novembre); 847 | registro; coerenti con `js/dati.js` righe 551-620 | G |

### terre
| 409 98%, 418 64%, 439 79%, 468 57%, 476 39%, poi 5%; «un terzo delle terre» (Procopio V 1) | misura della carta | vedi A.6 |

### poitiers
| 732 o 733; «poco più di vent'anni dopo» (754-732 = 22); sette giorni; Narbona fino al 759; 375.000 / 1.500 (una statuina = 1.500: 250 statuine arabe contro una franca) | Cronaca del 754; web: i due numeri vengono dal LP, battaglia di Tolosa 721 | G salvo A.11 |

### partiti
| 408-414; «molte migliaia» (Prospero); 537 Napoli; 545-547; 552; etichetta 410 | | C (A.2) |

### mura
| Serviane «circa 11 km» (Platner e Ashby, Wikipedia); Aureliane «circa 19 km», 6 m / 3,7 m / 15,5 m «secondo Richmond» (dodici piedi inglesi = 3,66 m; Todd dà 4 m e 6,5 m: le due letture sono nel registro `fonti-recuperate.md`); 271-275; 401-403; 442; 536-537; 546 «circa un terzo» (Procopio VII 22); «venticinque giorni» (VII 24); 715, 731, 772 «cento libbre d'oro» (LP); 848, 849, 27 giugno 852 | registro | G (le pagine web danno 6-8 m e 3,5 m per il muro originale: «Turismo Roma» 6/3,5, en.wikipedia 8/3,5; 16 m dopo il rialzo: le altezze «secondo Richmond» sono dichiarate tali) |

### sanpietro
| 320/333/357 (Krautheimer 319-322; Ruysschaert 18 novembre 333; Bowersock-Logan 357); 88 colonne (Frothingham); portici 478-500 («due anni scelti da noi», Simplicio 468-483, Simmaco 498-514); 625-638; «vent'anni» senza acqua; 25 dicembre 800; agosto 846; 848-852; 18 aprile 1506, 1586, 18 novembre 1626, 1667; 218 m | registro + date note | G |

### goti
| 376/378; 410; 418 o 419; 476; 493; 500; 526 (30 agosto 526); 537; 546; 550; 552 «la quinta volta» (Procopio VIII 34) | registro | G |

### colosseo
| 80; 188×156; «lastricato 223×191»; 45.000 + 5.000; 217; 222-223; 523; 80 arcate / 33 in piedi; 1130; 1362-1703; 1452 «2.522 carri in nove mesi» (`rovine-vere.md`; it.wikipedia: «2.500 carrate in un'annata» nel 1451); 1749-1874; Stern 1806; 2013-2016; 1933/1936 | | 188×156 G; **223×191 SF** (A.4); 2.522 carri G con il fascicolo (le fonti divergono di poco su anno e conto: la scheda potrebbe dire «circa 2.500 carri in un anno», 1451-52); Stern (A.9); 45.000+5.000: il totale 50.000 torna con en.wikipedia («around 50,000»), lo scorporo non ritrovato |

### abitare
| 46.602 insulae e 1.790 domus (cataloghi del IV secolo, Curiosum/Notitia); Augusto 70 piedi ≈ 21 m, Traiano 60 piedi ≈ 18 m (70 piedi romani = 20,7 m, 60 = 17,8 m); Giovenale «più di un secolo prima del 235»; Traiano «quasi tre secoli dopo» | fonti: Augenti p. 105, Peresso p. 149 | G |

## C. PARTE 2: PARTENZA (1280x800 provata; 375x812 NON completata)

Prova su `basi/h21` con `VERA=1` (pagina vera `index.html`, `?moto=1`), 25 infografiche aperte una dopo l'altra nella STESSA pagina con `RM_infografiche.apri(chiave)`; risultati grezzi in `src/prove/notte/numeri/out-p.txt` (riassunto con `node ana.mjs out-p.txt`), foto del primo quadro in `numeri/f-p/a-<chiave>.jpg`, fogli di contatto `sheet-p1..3.jpg`.

**Esito a 1280x800, apertura da menu/inviti (`apri`), una dopo l'altra: PASSA per tutte e 25.**
- A 350 ms dall'apertura il cursore sta fra 1 e 14 su 1.000 (cioè al quadro 1; mai a metà); il bottone dice «Pausa» (sta andando); a 2,7 s è avanzato (da 14 a 109). Nessun errore di finestra per nessuna chiave.
- Primo quadro intero, non vuoto: in tutte e 25 le foto a 350 ms mostrano la copertina («Infografica N di 25», titolo, sottotitolo) con il pannello di destra già scritto (frase d'apertura, cursore a zero, Inizio/Indietro/Avanti/Fine). Nessun grafico vuoto: la copertina resta sopra il grafico fino a circa 1,2 s, poi la copertina svanisce («ig-copertina gira via») e il grafico è già disegnato. Fanno eccezione, perché non hanno copertina nei primi 350 ms: «Come si abitava a Roma» (parte già dalla scena 3D con la copertina sopra solo in alto: si vede il quadro «IV secolo») e «Il sacco del 410» (copertina su fondo nero, voluto). Nodi del disegno: da 68 («I Goti», a mosaico) a 2.512 («Le mura»); nel «Governo» i nodi SVG sono 0 perché è disegnato su tela (canvas): le foto lo mostrano a posto.
- Riaperta dopo averla chiusa a metà (`vai(.5)`, `chiudi`, `apri`): riparte da capo in tutte e 25 (cursore 2-14 su 1.000 subito dopo la riapertura, anno del quadro 1), e dopo altri 1,5 s avanza da sola. Stessa cosa se si chiude in corsa durante la riproduzione e si riapre (s3). Quindi OGGI il comportamento è: chiudere e riaprire ricomincia sempre dall'inizio, anche se prima si era a metà.
- Arrivo dal bottone nella tappa (`.ig-inviti .ig-inv-<chiave>`, tappa scelta per ciascuna chiave scorrendo le 53 tappe): per tutte e 25 si apre, parte da capo (cursore 1-8 su 1.000 dopo 400 ms) e dopo 1,8 s è avanzata (da 9 a 68). Solo «Le mura» e «San Pietro» mostrano il bottone «Vai al «271»» / «Vai al «IV secolo»» (`.ig-da`): il filmato parte comunque dall'inizio, come dice il commento del 23 dicembre; il bottone serve a saltare.

**Non completato (dichiarato).**
- 375x812: la prova (`out-t.txt`) è rimasta in coda al semaforo (altri agenti tenevano la scheda grafica) e allo scadere delle due ore l'ho fermata: nessun dato su telefono stretto.
- Pagina nuova per ogni infografica (`?info=<chiave>`, prima apertura assoluta dopo il caricamento) e prova «prima apertura» a freddo a 375x812: non eseguite (stessa coda; script pronti in `numeri/fresca.sh`, `numeri/lancia3.sh`). Nella prova a 1280 la prima infografica, «roma», è comunque la prima aperta in una pagina appena caricata (350 ms, cursore a 3, «Pausa»): PASSA, ma è un solo caso.
- Controllato a occhio solo il primo quadro a 350 ms; non ho confrontato quadro per quadro che ogni passo successivo non sia vuoto (i testi/etichette di ogni quadro sono in `dump.txt`, tutti presenti).
- Non provati: telefono vero, Safari, Firefox, `prefers-reduced-motion` (`POCO`: con `?fermo=1` o movimento ridotto l'animazione NON parte da sola per costruzione).

## D. Pagine web lette
- Pantheon: wikipedia.org «The Pantheon», archdaily.com, worldhistory.org (diametro interno 43,2-43,4 m, muro 6 m, colonne 11,8-11,9 m, oculo 7,8-8,8 m).
- Colosseo: it.wikipedia «Colosseo» (assi 187,5 e 156,5; 2.500 carrate nel 1451), en.wikipedia «Colosseum» (189×156; 50.000; speroni 1807 e 1827), colosseo.it («area di rispetto» e cippi), turismoroma.it.
- Procopio, Guerre III-IV: sourcebooks.web.fordham.edu/ancient/procopius-vandals.asp.
- Marcellino Comes: en.wikipedia «Marcellinus Comes» (518, aggiornata al 534; Additamentum fino al 548).
- Aqua Traiana / Adriano I: en.wikipedia «Aqua Traiana» (restauro verso il 775).
- Battaglia di Edessa / Ka'ba-ye Zardosht: en.wikipedia «Battle of Edessa», «ŠKZ» (70.000).
- Battaglia di Tours: en.wikipedia, fordham.edu (375.000 e 1.500 legati a Tolosa 721 nel Liber Pontificalis).
- Mura aureliane: en.wikipedia «Aurelian Walls», turismoroma.it.
- Editto dei prezzi: en.wikipedia «Edict on Maximum Prices».
- Relitti: oxrep.classics.ox.ac.uk (solo la descrizione della banca dati).

## E. Che cosa non ho potuto verificare
- I conteggi OxREP per mezzo secolo (42, 39, 35, 27, 20, 13...) e i valori Krautheimer/Durliat/Dey della popolazione: restano quelli dichiarati dal progetto.
- «Cento arcate» e «vent'anni» della Sabbatina nel Liber Pontificalis di Adriano I; «cento libbre d'oro» per le mura.
- La quota di territorio della carta per ciascuna tappa (serve `RM_mappa`).
- La proporzione pixel per pixel di barre e curve: ho controllato che il codice le disegni dai valori di `CURVE` (Roma, Moneta, Navi) e che i contatori seguano il tempo, non l'ho misurato sullo schermo.
