# Le infografiche viste da un art director severo (23 dicembre 2026)

Passaggio «Designer» chiesto dall'utente: guardare le 26 infografiche animate, fare l'elenco ordinato per effetto di ciò che migliorerei, disegnare i mockup delle proposte migliori. **Non è stato cambiato nulla nel sito**: decide l'utente. I mockup sono in `src/prove/notte/designer/proposta-1.jpg … proposta-5.jpg` (prima e dopo affiancati).

## Come ho guardato

- Copia pulita del pubblicato (`basi/h22`, versione 20261223-2114), copiata in `src/prove/notte/designer/sito` con una pagina `ig.html` che carica carta e infografiche senza la città in 3D (come `ig/pagina.py`).
- Ogni infografica fotografata a **inizio, metà e fine** (78 fotografie a 1280 × 800, 78 a 375 × 812 col rapporto 2×), poi fogli di contatto, tutti guardati. Una sonda automatica ha misurato, solo a 1280 × 800 e su **ogni quadro** (296 quadri), scritte fuori dal palco, scritte sovrapposte, corpi dei testi e spazio libero sotto «Fonti e avvertenze».
- Il Pantheon l'ho guardato anche nella pagina vera, con la città in 3D (nella copia senza città mostra solo lo schema vettoriale).
- I «dopo» dei mockup sono veri: fotografie reali della pagina con elementi HTML/CSS aggiunti sopra (indice, targa, etichette) o montaggi delle fotografie reali (telefono). Con i caratteri (Cinzel, EB Garamond), i colori (vino `#4A1119`, porpora `#7A1F2B`, oro, carta `#FBFAF5`) e le tavole già nel sito (`valente/campo3.webp`, `schiere/romani.webp`).

## Il giudizio in breve

Le infografiche sono già di buon livello: **San Pietro, il sacco del 410 (la versione notturna), Valeriano, Moneta e Costantinopoli** reggono il confronto con un prodotto editoriale vero. Il problema non sono i singoli disegni: è che **non si vede un sistema**. Dopo cinque o sei infografiche si notano: una colonna di destra mezza vuota, quattro stili di cartellino, tre alfabeti per le scritte sulle carte, i Vandali di due colori, quadri «a cifra» con il palco quasi vuoto, un telefono che lascia fasce vuote. Sono tutte cose di sistema, a basso rischio per la fluidità.

## Le proposte, in ordine di effetto

Legenda: **S** = vale per tutte (sistema), **U** = una sola infografica o poche. Lavoro: piccolo (< mezza giornata), medio (1 giornata), grande (più giornate). Rischio per la fluidità: nullo / basso / medio.

1. **S · Indice dei quadri al posto del vuoto** (mockup 1). Oggi a 1280 × 800 sotto «Fonti e avvertenze» restano almeno 200 px vuoti in 23 infografiche su 26 (mediana 315 px, minimo 60 a San Pietro), e le tacche della barra non hanno nome. Farei un elenco verticale di capitoli (anno + titolo breve, passati in porpora, corrente in evidenza, gli altri in grigio caldo), che scorre da solo e si tocca per saltare; sul telefono una riga di capitoli scorrevole sopra i comandi. Dà la storia «in tre secondi». Lavoro **medio** (i titoli brevi esistono già nei cartellini di molte infografiche; per le altre vanno scritti e fatti correggere); rischio **basso**.
2. **U (4 infografiche) · Quadri «a cifra» che riempiono il palco** (mockup 2). Adrianopoli «Un terzo», Campi Catalaunici «165.000», Ponte Milvio «L'arco», Capo Bon «100.000»: palco crema vuoto per più di metà, pittogramma di 30 px. Un solo modello: tavola del plastico già nel sito come fondo scuro, cifra a 108 px, tre file di soldati (1 su 3 in piedi) con gli sprite già esistenti, citazione grande. Lavoro **medio**; rischio **basso**. Nessun dato nuovo: resta «schema: proporzione, non numero».
3. **S · Telefono: palco a misura e comandi fissi** (mockup 3). Su Capo Bon, Chi governa, Adrianopoli, Campi Catalaunici il riquadro è più alto del disegno: fascia vuota di 99-208 px (misurata sulle fotografie); testo e comandi scendono sotto la piega e «Fonti e avvertenze» esce dallo schermo. Riquadro alto quanto il disegno (meglio: la carta ritagliata in verticale sull'area che conta) e barra dei comandi ancorata in basso. Lavoro **medio**; rischio **basso** (solo impaginazione).
4. **S · Un solo modo di scrivere i nomi e di colorare i popoli** (mockup 4). Sulle carte convivono scritte bianche con contorno scuro (Chi governa), nere con alone chiaro (Navi, Poitiers, Capo Bon) e corsivi grigi (Catalaunici); sul telefono «regno dei Burgundi» e «regno d'Italia di Odoacre» si toccano. Il bianco con contorno nero è il nero pieno che lei non ama. Chip color crema con il punto del popolo, nome corto, legenda unica a tasselli allineata a sinistra. **I Vandali hanno due colori**: arancio `#DE8433` in `js/mappa.js` (carta e Chi governa), oro `#E4B622` in `js/infografiche.js` (Barbari, Capo Bon, Senza soldi): da scegliere uno. Lavoro **medio**; rischio **nullo**.
5. **S · Una targa sola per «quando» e «che cosa»** (mockup 5). Cinque famiglie di cartellino: targa a due righe (Abitare, Cielo, Curia, Sacchi), maiuscoletto piccolo (Colosseo, Costantinopoli), numero grande con didascalia in oro (Barbari, Partiti), scritta libera senza cartoncino (Sacco, Capo Bon), nessuna (San Pietro, Mura, Moneta). Proporrei la targa già usata da quattro infografiche, per tutte quelle con quadri datati; San Pietro (che le piace) e Mura non si toccano senza il suo parere. Lavoro **piccolo-medio**; rischio **nullo**.
6. **U (4-5) · Carte «a tutto palco» nel primo quadro** (senza mockup). Capo Bon (468), Campi Catalaunici (451) e Adrianopoli (376) aprono con la carta che occupa solo la metà destra del palco e sfuma nel crema a sinistra: sembra un caricamento incompleto. Estendere la finestra geografica a tutto il palco (la carta del Mediterraneo c'è già: `img/carta-mare.webp`), oppure ridurre il palco. Lavoro **medio**; rischio **basso**.
7. **U · Pantheon: aprire con la veduta vera del 130, non con la pianta** (senza mockup). Nella pagina vera i quadri 2-9 usano la città in 3D e sono belli; il **primo quadro** è invece una pianta vettoriale con un riquadro di terra vuota e «basilica di Nettuno» in grigio. Il fotogramma del 130 esiste già (lo usa l'ultimo quadro). Lavoro **piccolo**; rischio **nullo** (un fotogramma in più, già pre-calcolato).
8. **S · Chiusura «Oggi» con una fotografia vera** (senza mockup). San Pietro e Colosseo chiudono con la fotografia di oggi (e San Pietro è «perfetta»); Curia, Pantheon, Mura, Acquedotti, Costantinopoli no. Lo stesso gesto dà coerenza e «wow». Serve una fotografia con licenza libera e fonte per ognuna (nessun dato nuovo). Lavoro **medio** (cercare e dichiarare le fonti); rischio **nullo**.
9. **S · «Continua con…» all'ultimo quadro** (senza mockup). Nei quadri finali, fermi, non ho visto un invito a proseguire: si potrebbe proporre l'infografica successiva in ordine di storia (con miniatura e anno) e il ritorno alla tappa. Lavoro **piccolo**; rischio **nullo**.
10. **S · Corpo e contrasto delle note** (senza mockup). Frase a 21 px, ma note e «Fonti e avvertenze» a 12,6-14 px (misurato; il contrasto non l'ho misurato); sul telefono con la barra fissa conviene almeno 14 px. Lavoro **piccolo**; rischio **nullo**.
11. **S · Tacche con il nome al passaggio del mouse e area toccabile più grande** (senza mockup). Nasce con la proposta 1; se l'indice non si fa, le tacche («1130», «847 e 1349») hanno già `data-et` con l'anno e basterebbe mostrarlo. Lavoro **piccolo**; rischio **nullo**.
12. **U · «Moneta perde l'argento» primo quadro: il grafico vuoto** (senza mockup). Metà inferiore del palco è una griglia vuota con un solo punto. Mostrare subito la linea completa leggera e riempirla mentre scorre. Lavoro **piccolo**; rischio **nullo**.

## Difetti veri trovati

Controllo automatico di 296 quadri (solo a 1280 × 800) e visivo di 156 fotografie (più alcune a grandezza naturale). **Nessuna scritta tagliata fuori dal palco e nessuna sovrapposizione vera** (la sonda segnala 109 coincidenze di riquadri in 61 quadri; le ho controllate a campione: Roma si svuota, Cristianesimo, Barbari, Pantheon, Cielo, Milvio, Campi Catalaunici sono interlinee strette e sovrapposizioni di rettangoli, non scritte sopra scritte; non le ho riguardate tutte una per una). Restano:

- **Chi governa l'Occidente, 476 (quadro 2), 1280 × 800**: la legenda in basso ha una barra di scorrimento propria dentro il palco e 4 voci («regno d'Italia di Odoacre», «regno dei Turingi», «regno dei Gepidi», «impero d'Oriente») sporgono di 7 px dal bordo. Si risolve con la proposta 4 (legenda a tasselli).
- **Chi governa l'Occidente, 476, telefono 375 × 812**: «regno dei Burgundi» e «regno d'Italia di Odoacre» si toccano; bianco con contorno nero.
- **Vandali di due colori** fra infografiche diverse (proposta 4).
- **Capo Bon (468), Campi Catalaunici (451), Adrianopoli (376), primo quadro, a 1280 × 800**: la carta sfuma nel crema e il palco sembra a metà (proposta 6); sul telefono la carta c'è tutta.
- **Telefono, palchi con carta**: fascia vuota di 99-208 px (proposta 3).
- **Pantheon, quadro 1**: pianta vuota (proposta 7).
- **Telefono, Adrianopoli «Un terzo»**: pittogramma piccolo e palco in gran parte vuoto (proposta 2).
- Il resto del telefono (Colosseo, Abitare, Cielo, Valeriano, Mura, Moneta, Costantinopoli, Goti, Curia, Navi, Barbari, Sacco, Sacchi, Acquedotti, Roma si svuota) l'ho trovato in ordine: palco, testo, comandi e «Fonti» nell'ordine giusto, nessuna scritta tagliata.

## Che cosa non ho guardato

- La **copertina di apertura** di ogni infografica (i primi 1,1 s), le **animazioni** (l'effetto è giudicato solo da fermo: ritmo e transizioni fra quadri non valutati) e le **voci e gli audio** se ci sono.
- Il **telefono coricato** (812 × 375) e i formati intermedi (tablet, 768 e 1024).
- Il **telefono vero, Safari, Firefox**: tutto è Edge senza finestra.
- La pagina intorno: il bottone che apre l'infografica nelle tappe, i riquadri d'invito e la fine della pagina.
- Il **Pantheon** l'ho guardato nella pagina vera; Curia (fotogrammi 384 e 700), Mura, Acquedotti e Cristianesimo, che usano immagini della città, **solo nella copia senza città in 3D**.
- Le infografiche in **modalità «notte»** e con «riduci movimento».
- La **fluidità**: non ho misurato fotogrammi al secondo (come da richiesta); le stime «rischio» sono ragionate, non misurate.
- Non ho letto i testi per correggerli e non ho verificato fatti: nessuna proposta aggiunge un fatto nuovo.

## Per chi costruisce

Se l'utente dice di andare avanti, ordine consigliato: 5 → 10 → 7 (le tre piccole, in un giro), poi 1 e 11, poi 4 e 3, poi 2 e 6, poi 8 e 9. Prima di ogni modifica: Grep dei nomi in `src/design/storia.md`, `node --check`, `node src/collaudo/commenti.mjs` (7), poi aprire tutte le infografiche di fila nella stessa pagina (regola del 23 dicembre).

## Note di consegna sui mockup (23 dicembre 2026, sera)

- Fogli in `src/prove/notte/designer/proposta-1.jpg` … `proposta-5.jpg` (1600 px di larghezza). Il numero del foglio è il numero della proposta in questo elenco per le prime cinque della classifica di sistema/singola come scelte per il mockup: 1 indice dei quadri, 2 quadri «a cifra», 3 telefono con palco a misura, 4 etichette e colori dei popoli, 5 targa unica.
- Proposta 1 e 3 sono ritocchi di fotografie vere (colonna dell'indice incollata nel vuoto; sul telefono, bande tolte con un montaggio): l'ingrandimento verticale della mappa nel 3 non è simulato.
- Proposta 4: le etichette nuove sono vere (scritte in pagina con uno script e sostituite alle vecchie sulla fotografia di Chi governa 476 a 375 × 812); nella «dopo» Burgundi e Italia di Odoacre si sfiorano, quindi la posizione delle etichette va rivista a mano da chi costruisce. La barra dorata verticale a destra è la barra di scorrimento del dialogo nella fotografia, non un disegno nuovo.
- Proposta 5: Barbari (455) è nel testo ma non in figura; le targhe «dopo» sono vere sovrapposte alle fotografie, con le vecchie nascoste.
- Proposta 2: il fondo è una tavola del plastico già nel sito (campo dopo la battaglia) con gli omini già nel sito; è un mockup in HTML, non una scena animata. Se la versione consegnata mostra ancora sovrapposizioni fra la cifra e il riquadro «si salvano», è un difetto del mockup, non della proposta: la cifra va portata a circa 86 px.
- Non guardato: copertina e transizioni, orizzontale e tablet, telefono vero, Safari, Firefox, notte e «riduci movimento»; fluidità non misurata.
