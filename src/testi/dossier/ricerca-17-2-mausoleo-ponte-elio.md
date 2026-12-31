# Ricerca 17, punto 2: Mausoleo di Adriano e ponte Elio (arrivata il 24 dicembre 2026, 23:32)

Zip in `src/prove/fonti-utente/ricerca-17-2/` (fuori dal repository). Riassunto letto intero, figure guardate (1a, 1b, 5a, 5b, 5c, 5e). Le due figure `solo-studio/` (Bertinetti 2015) non vanno né in pagina né nel repository; le altre sono di pubblico dominio o schemi dell'assistente.

## Controllo a campione (fatto da noi)
- Borsari, *Notizie degli Scavi* 1892, pp. 231-232 e 412-423: LETTO il testo su archive.org. CONFERMATI: larghezza 10,95 m (6,20 per i due marciapiedi, 4,75 di carreggiata); otto archi, uno in più verso il Campo Marzio; tratto sopra le tre arcate grandi «perfettamente orizzontale»; rampe con pendenza del 15%; la medaglia con sette archi e colonne con statue è FALSA; tutto travertino, intradossi di pietra gabina; fascione di 0,74 m che sporge 0,30; pilastrini alti 1,32 m (qui si leggeva 1,82: errore nostro, corretto il 31 dicembre 2026 sulla pagina 418); strada di 8 m dalla testata al recinto, cancello a tre passaggi (2,40 al centro, 2,10 ai lati) fra quattro pilastri di travertino, soglia, poi 15,60 m fino alla base; le costruzioni «durarono quasi inalterate» fino a Niccolò V (metà del Quattrocento): quindi nell'800 il cancello coi pilastri c'era ancora. Il selciato fu rialzato di circa 30-36 cm già «dai tempi medioevali», data esatta non detta.
- Bertinetti e altri 2015 (altezze del Mausoleo): NON riletto da noi: il collegamento dell'assistente oggi porta alla pagina iniziale della rivista. Le altezze poggiano sulla sua lettura e sulle divergenze che riporta.

## Che cosa è sbagliato nel modello (`adrianoMole` in `js/monumenti.js`, `ponteElio` in `js/mura.js`, albero `gmo3`)
| Parte | Modello | Fonte |
|---|---|---|
| base | 84 m, alta 15 | circa 87 m, alta circa 12 (altre: 84-85 m; 10, 15-18, 9) |
| cima del tamburo dal suolo | 36 m | 29-31 m |
| dado o torretta in cima | 55,6 m, più la quadriga | muro romano conservato fino a 44 m; tutto il monumento «oltre 47,5 m» |
| diametro del tamburo | 64 m il nucleo, 65 col marmo | 64 m il nucleo; col rivestimento circa 73,5 secondo Pierce 1925 (solo estratto) |
| fregio a bucrani | sulla base e patere sul tamburo | solo sulla base; sul tamburo non è provato |
| archi minori del ponte | 11,5, 9 e 7 m verso la città | 3,00, 3,50 e 7,59 verso la città; 7,59 e 3,75 verso il Mausoleo (questi due c'erano già) |
| rampa verso la città | circa 55 m all'11% | 40 m al 15% (Borsari; sulla tavola di Lanciani 14,5) |
| rampa verso il Mausoleo | schema | 19,4 m, scende di 3,0 |
| piano stradale | basoli su tutta la larghezza | carreggiata di basoli 4,75 m, due marciapiedi di travertino con uno o due gradini bassi |
| recinto | a 8 m dalla base, varchi di misura inventata | a 15,60 m dalla base e a 8 m dalla testata del ponte; passaggi 2,10, 2,40, 2,10 |

Il monumento del modello è quindi troppo alto di circa 14 m: è l'errore che si vede di più.

## Per chi costruisce
Mausoleo (1 unità = 10 m): base 8,7 di lato e 1,2 di altezza; tamburo, nucleo raggio 3,2, cima a 3,0 (in mezzo fra 29 e 31 m); tumulo di 5-6 m di terra con cipressi e lecci (pendenza: schema); torretta tonda o quadrata fino a 4,4; quadriga di bronzo dorato sopra, cima circa 4,85. Tamburo SENZA colonne libere, con lesene scanalate a mezzo rilievo (Borgatti; la versione con colonne di Grisar si nomina in scheda). Statue: uomini e cavalli agli angoli della base, corona di statue sul cornicione, fino al 537.
Ponte (locale: x lungo il ponte, 0 al mezzo dell'arcata grande centrale, negativo verso la città). Le tre arcate grandi restano dove sono (passo 2,39). Centri degli archi minori, misurati da noi sulla tavola di Lanciani con la luce di 18,39 come scala: -6,56 (luce 0,300), -5,29 (0,350), -4,24 (0,759), +4,16 (0,759), +5,22 (0,375). Imposta degli archi minori più alta di quella dei grandi (figura 5a): i due piccoli stanno sopra la banchina. Piano orizzontale da -3,8 a +3,7 circa; rampa di sinistra 4,0 di lunghezza, scende di 0,58-0,60; rampa di destra 1,94, scende di 0,30. Fascione di travertino alto 0,074 che sporge 0,03. Contrafforti fra i fornici della rampa di sinistra (figura 5c). Parapetti: pilastrini di 0,182 con lastre spesse 0,024.
Fra ponte e base: testata, 0,8 di strada selciata larga 1,1 con la stessa pendenza della rampa, soglia e quattro pilastri con tre passaggi (0,21, 0,24, 0,21) e cancelli di bronzo con pavoni (Mallio, letto in Borsari), poi 1,56 fino alla base. I resti del recinto sono blocchi di peperino.

## Dal 403 all'800
Procopio I 22: due muri dalla cinta al Mausoleo, base più alta delle mura; codice di Einsiedeln: 6 torri e 164 merli. 537: la maggior parte delle statue spezzata. VIII secolo: le iscrizioni della base sono ancora al loro posto, quindi base in gran parte rivestita di marmo. Quadriga: nessuna fonte dopo l'antichità; se era di bronzo il termine più prudente è il 663 (IPOTESI). Da non mettere: torri rotonde, torrione dei Crescenzi, passetto.

## Non trovato
Una sezione antica quotata, l'inclinazione del tumulo, quanto marmo restasse sul tamburo nell'800. Facoltativi per l'utente: Pierce 1925 (Journal of Roman Studies 15, col restauro quotato), Lexicon Topographicum Suburbium I pp. 15-22 (da cui vengono i 29 m).

## Fonti
Bertinetti e altri 2015 (Bollettino di Archeologia online VI, 1) ; Borsari 1892 https://archive.org/details/notiziedegliscav1892accauoft ; Lanciani 1893 https://archive.org/details/bullettinodella17unkngoog ; Borgatti 1929 https://archive.org/details/ilmausoleodadria00borg_0 ; Procopio, Dewing https://archive.org/details/b24750281_0003 ; Pierce 1925 https://www.cambridge.org/core/journals/journal-of-roman-studies/article/abs/mausoleum-of-hadrian-and-the-pons-aelius/7F6967632037D77AE1AD7CF46F3B2D9E ; Piranesi, Antichità Romane IV.
