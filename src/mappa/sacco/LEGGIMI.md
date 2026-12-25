# Vedute del Sacco del 410

Le quattro vedute dell'infografica «Il sacco del 410» sono riprese dalla Roma in 3D della pagina (anno 410), portate nella notte.

1. `viste.json`: le inquadrature (camera, campo, foschia; `nog` toglie gente e fumi). Le riprende `src/prove/notte/pvk.mjs` (strumento locale, fuori dal repository), che accanto a ogni immagine scrive la matrice della camera e, in `quote.json`, le quote del suolo.
2. `python piatti.py <riprese> <uscita> nome[:n|g[:orizzonte]]`: dal giorno alla notte (`n`) o al giorno velato (`g`); le finestre di San Pietro si accendono (`FIN`).
3. `python punti.py <riprese> <uscita>/sacv.js`: porta nelle frazioni della veduta porte, vie, fuochi e luci: è la tabella `SACV` di `js/infografiche.js`.
4. `fiamma.py`, `fumo.py`: i fogli della fiamma (16 fotogrammi) e del fumo.

Le immagini finite stanno in `img/infografiche/sacco/`. Se nel modello cambiano le mura presso porta Salaria, il Foro o San Pietro, le vedute vanno riprese.
