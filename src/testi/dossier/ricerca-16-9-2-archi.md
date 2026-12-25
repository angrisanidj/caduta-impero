# Ricerca 16, punto 9.2 · Tre archi: Valentiniano, Graziano, Arcadio

Arrivata il 25 dicembre 2026 (zip in `src/prove/fonti-utente/ricerca-16-9-2-archi/`, fuori dal repository). Riassunto letto per intero dalla sessione principale; guardate le figure 1a e 3a. Controllo a campione: *Notizie degli Scavi* 1878 (https://archive.org/details/notiziedegliscav33real): CONFERMATI l'iscrizione a Valente e le misure di piedistallo (1,45 x 1,30 x 1,62), cunei a cassettoni (1,34 x 1,18 x 0,72), base (0,37 x 0,73), tronchi di granito violaceo (3,79 insieme), capitello «a foglie d'acqua» (0,61), i piedi di bronzo «impiombati» e la statua «grande forse il doppio del vero»; Duchesne, *Liber Pontificalis* I, nota 129: il «ponte di Antonino» è l'attuale ponte Sisto, CONFERMATO. Le tavole del *Bullettino Comunale* 1878 e la *Forma Urbis* non le ho riaperte.

## Misure

| Arco | Che cosa si sa | Voto |
|---|---|---|
| Valentiniano e Valente, 366-367, testa del ponte Aurelio (ponte Sisto) sul lato del Campo Marzio | prospetto con scala di Lanciani (*BullCom* 1878, tavv. XX-XXI): UN fornice; corpo largo 8,1 m, cornicione 9,2; passaggio 4,4 x 7,0; imposta 4,8; cima del cornicione 9,0; altezza 11,8; due colonne per facciata, staccate, di granito violetto (diametro 0,73-0,65, fusto 4,8), su piedistalli 1,45 x 1,30 x 1,62, base 0,38, pilastro dietro; capitelli a foglie d'acqua; volta a cassettoni; statue di bronzo dorato in cima, forse il doppio del vero. PROFONDITÀ: nessuna fonte. Parapetto del ponte: pilastrini 0,80 x 1,30, lastre 3,15 x 1,30 x 0,35 con iscrizione | 8 |
| Graziano, Valentiniano II e Teodosio, 379-383, in fondo alla rampa del ponte Elio | posto sicuro (davanti a San Celso): 41,90105 N 12,46658 E. TRE fornici nella *Forma Urbis* (ricostruzione): 21,9 x 6,5 m, 10,1 con le colonne; centrale 4,4, laterali 2,8, piloni 2,9; l'Atlante dà 19,5 x 8,5. ALTEZZA: nessuna fonte. In piedi fino al 1362-1370 | 5 |
| Arcadio, Onorio e Teodosio II, 402-408 | nucleo di mattoni con rivestimento di marmo (nel Quattrocento solo i mattoni); statue degli imperatori e trofei (iscrizione). Misure e fornici: nessuna fonte. Posto discusso: Sant'Orso (Lanciani, Hülsen); via dei Banchi, circa 100 m a sud di Graziano, 41,9001 N 12,4666 E (Liverani 2007, accolto nel 2024); testa ovest del ponte Neroniano (Platner e Ashby) | 4 |

Caduta di Valentiniano: 729 (comunicato del museo, 2025), 791-792 (tradizione), prima del 791 (Lanciani). Il *Liber Pontificalis* per il dicembre 791 dice solo che il Tevere arrivò al ponte di Antonino e rovesciò il muro.

## Confronto col modello

| Voce | Oggi | Da fare |
|---|---|---|
| `arcovalentiniano` (−110,9; −9,2) | un fornice generico, tre statue, corpo circa 13 m di larghezza (`arcoUno(B,1.3,.45,1.15,…)`), in piedi fino all'852 | rifarlo sulle misure; nell'800 CADUTO (pezzi nel fiume); la scheda dice che cosa è di Lanciani e che la profondità è nostra |
| `arcograziano` (−155,5; −94,1) | un fornice | posto a posto (scarto circa 9 m, dentro l'errore: circa (−155,1; −95,0)); TRE fornici, 20-22 m; altezza ipotesi dichiarata; in piedi nell'800. Dipendenze: `SU_VIA`, `suVia`, via 7, «giro A» del 5 dicembre |
| `arcoarcadio` (−183,1; −100,7) | testa ovest del ponte Neroniano, un fornice | spostarlo sulla via dei Banchi, circa (−155,0; −84,5), secondo Liverani, dicendo nella scheda gli altri due posti; in piedi nell'800; modello semplice, senza rilievi inventati |
| schede in `js/dati.js` 1089, 1090, 1137, 1191, 1328, 1329 | «misure nostre» | riscriverle |

I tre archi vanno col gruppo dei ponti (P): stesso tema, stessi file.

## Buchi

Profondità di Valentiniano, altezza di Graziano, forma di Arcadio: non esistono. L'utente può aprire Liverani 2007, *Fragmenta* 1, pp. 86-89 (https://www.researchgate.net/publication/285140087_Victors_and_Pilgrims_in_Late_Antiquity_and_the_Early_Middle_Ages): la pianta coi due archi; e, se è uscito, il catalogo della mostra «Memorie sommerse» (misure dei bronzi).

## Licenze

1a schema libero; 1b, 1c pubblico dominio; 2a, 3a libere citando Lanciani e ArcheoSITARproject (CC BY-SA 4.0).
