# Terzo giro, gruppo T: Foro di Traiano e basilica Ulpia (24 dicembre 2026)

Albero `src/prove/notte/gtra`. Fascicolo scritto in fretta (limite di 25 minuti): sono LETTE le fonti sotto; non ho cercato altro. I Mercati di Traiano e la Colonna Traiana non sono stati toccati se non è detto sotto.

## Fonti lette (e dove)
- Platner e Ashby, «Forum Traiani» (già in `topografia-fonti.md`, «Basiliche civili»): piazza 116 x 95 m; muro di peperino rivestito di marmo, esedre; portici su tre lati (semplice a sud-est, doppi sugli altri); basilica con absidi, pavimento un metro sopra la piazza, gradini di giallo antico; facciata: dieci colonne sulla linea del muro e sei davanti su tre avancorpi, sopra attici con quadrighe e statue di trionfatori (monete); navata di 25 m, navate laterali di 5 m, 96 colonne; lunghezza circa 130 m senza le absidi; muri rivestiti di marmo, tetto di legno coperto di bronzo (Pausania); sul tetto dei portici statue dorate di cavalli e insegne.
- Lanciani 1897 pp. 313-317 (scheda 09 della Ricerca 13): tre ingressi con quattro colonne ciascuno, sopra quadrighe e trofei, CINQUE gradini di marmo (Platner: gradini di giallo antico; le fonti divergono sul numero e sul materiale: qui cinque gradini di giallo antico, detto in scheda); tetto di bronzo; recinto di marmo ancora descritto nel 1263.
- it.wikipedia «Foro di Traiano» (letta oggi, solo i primi 100.000 caratteri): portici laterali rialzati di due gradini, colonne corinzie con fusti rudentati di pavonazzetto; sopra le colonne un attico con prigionieri daci su due livelli (alti circa 2,5-3 m, probabilmente pavonazzetto) alternati a clipei con teste-ritratto; negli intercolumni statue; facciata della basilica «rialzata da tre gradini» (diverge da Lanciani), tre avancorpi con due colonne ciascuno; attico con prigionieri daci in marmo lunense alti circa 2,5 m alternati a pannelli con cataste d'armi, nomi delle legioni sul coronamento; sull'epistilio centrale una quadriga, ai lati due bighe e all'esterno due aquile legionarie (dalle monete); cinque navate, colonne di granito grigio, secondo ordine di cipollino; esedre coperte con pavimento di giallo antico e pavonazzetto, muro di fondo a lesene su due ordini e nicchia centrale; lato sud a tre segmenti (scavi 1998-2000).
- Lesueur 1823 tavv. I-V (`ricerca-13-20261223/.../figure/ulpia_*`): GUARDATE le tavv. II (pianta e sezione) e V (sezione trasversale). Restauro dell'Ottocento, valido per la forma generale: due ordini sulle navate laterali, navata alta con finestre sotto frontoni a timpano, cornice a mensole, grandi blocchi di marmo nei muri esterni, tetto a due falde.
- Dossier `pavimenti-fori.md` (lastre 1,20 x 2,35 m, marmo; portici in pavonazzetto con fasce di giallo antico; esedra: pavonazzetto e giallo), `rovine-vere.md` (nell'800: recinto di marmo in piedi, colonne dell'Ulpia di giallo e granito in piedi in buona parte, bronzi via nel 663), `crolli-847.md` (NON si tocca: Ulpia, molte colonne a terra «801 oppure 847»).

## Errori del modello di oggi (guardati sul foglio `ig/x-gtra0.jpg`)
1. Facciata dell'Ulpia: muro liscio con un nastro di finestre ad arco e sopra niente; trabeazione fatta di una scatola sola, senza architrave, fregio e cornice distinti; attico senza pannelli né statue; tre gradini invece di cinque; porte senza stipiti né architrave.
2. Colonne dei portici della piazza bianche e tutte uguali; sopra, un tetto rosso e nessun attico (le fonti: pavonazzetto, attico con Daci e clipei, statue dorate sul tetto).
3. Esedre con muro liscio (le fonti: lesene su due ordini e nicchia).
4. Nell'800 il foro «spogliato» regge, ma la facciata è identica al 300.
5. Vedute: la camera della veduta «terra» troppo vicina alle colonne; le vedute dall'alto di `gtra-viste.json` sono finite in collina (rifatte in `gtra-viste2.json`).

## Per chi costruisce (unità della scena, 1 = 10 m; locale: +z verso la piazza, x lungo la facciata)
| Elemento | Valore | F/I |
|---|---|---|
| Facciata, linea del muro | z -5,6; dieci colonne (x ±.67, ±1.85, ±3.03, ±3.97, ±5.1) già in codice | F (Platner) |
| Avancorpi | tre (x -3.5, 0, 3.5), due colonne ciascuno, sporgono .62 | F |
| Gradini | cinque, di giallo antico, dalla piazza (+.1) al pavimento (+.2) | F (Lanciani; Platner dice «flights of steps») |
| Trabeazione | architrave a tre fasce, fregio, cornice con dentelli e mensole (solo PC), sopra le colonne e attorno ai tre avancorpi | I (forma corrente; misure schema) |
| Attico | alto .18 con pannelli alternati: prigionieri daci (alti 2,5 m) e pannelli con armi; nomi delle legioni non disegnati | F (it.wikipedia) / misure I |
| Gruppi sull'attico | quadriga sull'avancorpo centrale, due bighe sugli altri, due aquile all'esterno; bronzo dorato; spariscono nel 663 (scelta già dichiarata per i Fori) | F monete / I anno |
| Portici della piazza | colonne di pavonazzetto con attico a Daci e clipei alternati; statue di cavalli e insegne dorate sul tetto | F (it.wikipedia; Platner) / numero e posto I |
| Muro di sud-est | peperino rivestito di marmo, tre archi già in codice | F |
| Esedre | lesene su due ordini e nicchia centrale | F (it.wikipedia) / altezze I |

## Non trovato (dove cercato)
Altezze dei due ordini della facciata, misura delle colonne esterne, forma delle finestre, anno in cui sparirono quadrighe e statue: cercato in Platner e Ashby (LacusCurtius), it.wikipedia, en.wikipedia (pagina sul foro, quasi nulla), Lanciani 1897 (scheda 09), Lesueur tavv. II e V. Packer 1997 e Meneghini NON letti da me in questo giro.

## Le tre scelte più dubbie
1. Gli attici dei portici con i Daci: it.wikipedia dice «probabilmente»; li disegno come gruppo schematico e lo scrivo in scheda.
2. Statue e quadrighe via nel 663 (come i bronzi dei Fori): scelta, nessuna fonte per la data.
3. Cinque gradini (Lanciani) contro tre (it.wikipedia): scelgo cinque, bassi, e lo dico.
