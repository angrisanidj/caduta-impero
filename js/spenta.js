/* La città spenta: nella pagina leggera (index.html) la Roma in 3D non c'è, si apre a parte in roma.html (26 dicembre 2026; l'utente: «Ok» a farla partire solo su richiesta).
   js/pagina.js parla sempre con window.RM: qui ne ha uno senza scena («guasto», lo stesso segno di quando il browser non dà la grafica), con l'elenco dei monumenti e i loro stati (js/elenco-monumenti.js). */
window.RM=(function(){ var E=window.RM_ELENCO||{}; return {spenta:true, guasto:true, moduli:[], frame:[], MONUMENTI:E.MONUMENTI||[], statoMonumento:E.statoMonumento, sfuma:E.sfuma}; })();
