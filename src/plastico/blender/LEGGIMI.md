# Le tavole di «Come si abitava a Roma» in Blender

Copie di lavoro degli strumenti che dal 30 dicembre 2026 (voce 61) producono `img/infografiche/case/*.webp`. Si usano da `src/prove/strumenti-3d/` (fuori dal repository), dove stanno anche Blender 4.5 portatile, le superfici di Poly Haven e MPFB/MakeHuman coi loro materiali (tutto CC0; il programma MPFB è GPL): questa cartella serve a non perdere il codice.

Le forme nascono ancora dal plastico (`../case.js`, `../case-b.js`, `../domus.js`): se cambia una forma si rifà la tavola.

1. `notte.py <gruppo|tavola,tavola>`: rende le tavole in fila, coi valori di `tavole.json` (luce, camera, persone); salta quelle già fatte; si ferma col file `FERMA`. Chiama da sé `esporta-tutte.py` + `esporta-n.mjs` (la forma dal plastico, con Node), `riduci2.py` e `resa2.py` (materiali, luce, Cycles).
2. `incendio3d.py`, `foglio-i.py`, `luce.py`: la simulazione dell'incendio (quadro 5), i fogli dei fotogrammi `fuoco5*.webp` e il bagliore `luce5.webp`.
3. `dipingi.py`: i dipinti a pennello della Casa del Menandro.
4. `persona.py` con `posa.py`, `vesti.py`, `cose.py`, `umano.py`, `togato.py`, `gente.py`, `scene_*.py`: le persone di MakeHuman (`scene_domus.py`: la schiava con l'anfora, il padrone in toga, il servo).
5. `ritocchi.py`, poi `monta.py tutte`: dalle png finite alle webp della pagina (le tre del quadro 10 sono ritagliate coi numeri di `TG` in `js/infografiche.js`).
6. `foto-case.mjs`: fotografa gli undici quadri a cinque misure, dal semaforo.
7. Dal 31 dicembre 2026 (voce 64) nelle tavole delle case non ci sono persone, salvo chi dorme: chi si vede sta nella tabella `GENTE` di `js/infografiche.js`. `gente2-foglio.py` compone il secondo foglio di figure (`gente2.webp`). Chi rifà una tavola dell'insula, o cambia un percorso sulle scale, rifà i ritagli che stanno davanti: `scale-punti.mjs`, `fondo-scala.py <tavola> <quadro>`, `scale-strati.py scrivi` (gli istanti sbagliati devono essere 0). `libero.py <tavola> <y> <x0,x1,z0,z1>` dice dove una persona in piedi si vede tutta.
8. Usati da `resa2.py`: `erba3d.py` (erba a ciuffi), `oggetti3d.py` (cocci, vimini, legno), `rovina3d.py` (muri rotti). `toppa.py <tavola> <x,y,w,h>` rende di nuovo un solo riquadro di una tavola.
9. `foglio-ritaglio.py`: affianca gli stessi istanti di un quadro, per guardarli secondo per secondo.

Che cosa è ipotesi sta nel fascicolo `src/testi/dossier/case-blender.md` e nelle note dell'infografica.
