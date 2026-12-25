# Ricerca 18-1: il sacco del 410 (25 dicembre 2026)

Consegna dell'assistente delle verifiche, letta per intero, con le figure guardate e le fonti qui sotto ricontrollate dalla sessione principale. I file stanno in `src/prove/fonti-utente/ricerca-18-1-sacco-410/` (fuori dal repository).

## In una riga

Saccheggio di tre giorni, oro e argento portati via, alcuni edifici bruciati. NON una città in fiamme: gli scavi non hanno uno strato d'incendio comune del 410.

## Controllate da noi

| Fonte | Che cosa dice | Come |
|---|---|---|
| Orosio VII 39, 15 | i barbari escono il terzo giorno «facto quidem aliquantarum aedium incendio»: bruciano alcune case, meno di quante ne bruciò un caso nell'anno settecentesimo della città | latino letto, thelatinlibrary.com/orosius/orosius7.shtml |
| Orosio VII 39, 18 | nello stesso tempo i fulmini abbattono «clarissima urbis loca», che i nemici non erano riusciti a incendiare | letto |
| Orosio VII 40, 1 | chi vede la folla di Roma penserebbe che non sia successo niente, se non fosse per qualche rovina rimasta dall'incendio | letto |
| Orosio VII 39, 3-9 | i vasi di Pietro portati «per singulos singula et super capita elata», uno per persona e alti sopra la testa, fra le spade sguainate; Romani e barbari cantano insieme; la casa era «longe ut ferunt et medio interiectu urbis» | letto |
| Procopio, Guerre III 2 | bruciano le case vicino alla porta, fra cui quella di Sallustio, per la maggior parte ancora mezza bruciata ai suoi tempi | letto nella traduzione di Dewing |
| Liber Pontificalis, Celestino e Sisto III | arredi d'argento offerti alla basilica di Giulio «post ignem Geticum»; il fastigio d'argento del Laterano rifatto «quod a barbaris sublatum fuerat» | trovati nel testo di Duchesne I, archive.org/details/duchesne01 |
| Recensioni a «The Sack of Rome in 410 AD» (Lipps, Machado, von Rummel, 2013): BMCR 2014.09.27 e sehepunkte 14 (2014) 11 | basilica Emilia: il tetto brucia all'inizio del V secolo, la causa non si può stabilire; Aventino: un sito su quattro con una distruzione chiara; Celio: edifici lasciati lungo il V secolo; Foro di Cesare, Campo Marzio, Trastevere: nessuna traccia | lette |
| Lanciani 1899, pp. 56-59 | la casa dei Valerii sul Celio saccheggiata e bruciata dai Goti, sulla base di un manoscritto di Chartres | letto; lo scavo del 1902 (Gatti) attribuì l'incendio ai Normanni del 1084: INCERTO, non si usa |

NON ricontrollati da noi: Sozomeno, Filostorgio, Marcellino Comes, Giordane, Spera 2013 (il PDF non si è aperto), Gatti 1902 (Heidelberg lo apre l'utente), Colini 1944.

## Confronto col progetto

| Punto | Nel progetto | Esito |
|---|---|---|
| Dove brucia nella scena della città (`EVENTI`, `sacco410`) | case presso la porta, casa di Sallustio, basilica Emilia; Aventino e Celio senza fuochi | GIUSTO |
| Città vista dall'alto nell'infografica, ultimo quadro | tre soli incendi, gli stessi | GIUSTO |
| Processione dei vasi | un vaso a testa, sopra la testa, Goti ai due lati; cammino detto «schema» | GIUSTO |
| Casa dei Valerii, casa di Marcella, tesori nascosti | non citati | GIUSTO |
| Fastigio del Laterano | nella scheda, dal Liber Pontificalis | GIUSTO |
| Basilica Emilia: «probabilmente nel sacco» | scena, schede `emilia` e del Foro, infografica del sacco (testo e cartello) | DA CORREGGERE in «forse»: la causa non è stabilita. «I sacchi di Roma a confronto» dice già «forse» |
| Fulmini di Orosio | assenti | facoltativo, non si aggiunge: è un segno del cielo nel racconto di Orosio, non un dato di scavo |

## Correzioni da fare quando si riuniscono i monumenti

In `js/dati.js` (la scheda `emilia` la sta riscrivendo il giro delle basiliche) e in `js/infografiche.js`:

1. `EVENTI`, `sacco410`: «Probabilmente risale a quei giorni anche l'incendio della basilica Emilia, nel Foro» diventa «Forse risale a quei giorni anche l'incendio della basilica Emilia, nel Foro: la causa non è provata».
2. Scheda del Foro, 410: «Brucia, probabilmente nel sacco, la basilica Emilia» diventa «Brucia, forse nel sacco, la basilica Emilia».
3. Scheda `emilia`: «probabilmente nel sacco del 410» diventa «forse nel sacco del 410, ma la causa non è provata».
4. Infografica «Il sacco del 410» (testo corretto dall'utente: glielo si dice): «risale probabilmente a quei giorni» diventa «risale forse a quei giorni»; cartello «probabilmente in quei giorni» diventa «forse in quei giorni».

## Per il 455

Il vicus Caprarius ha un incendio della metà del V secolo, dato in ipotesi al sacco dei Vandali (di seconda mano, da ricontrollare prima di usarlo).

## Licenze

`solo-studio/4a, 4b` (Gatti 1902) mai in pagina. 1a schema dell'assistente su Shepherd, 1b Shepherd: pubblico dominio. 2a e 2b: Lanciani e SITAR, da citare. 3a: miniatura del Quattrocento, pubblico dominio, non è un documento sul 410.
