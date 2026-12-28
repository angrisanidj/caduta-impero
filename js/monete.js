/* LE MONETE DI «PERCHÉ CADDE L'OCCIDENTE» (27 dicembre 2026, l'utente: «la rifarei più carina»). Una moneta per ogni spiegazione, disegnata in SVG: nessun file da scaricare. Il metallo dice il gruppo, il segno dice l'idea.
   Ogni segno sta in un quadrato 64 x 64 ed è fatto di tratti; il rilievo viene dalla stessa forma ripetuta, chiara in alto a sinistra e scura in basso a destra. RM_MONETA(id, famiglia) restituisce l'SVG */
(function(){
var METALLI={dentro:['#fbe9b0','#dcb155','#a97a26','#6f4a12'],fuori:['#fafaf6','#cfcfc8','#94948c','#55554f'],natura:['#d3e2c9','#93ad8c','#5d7a5c','#334935'],caso:['#f8d5b8','#d3935f','#9a5a30','#5f3216'],mai:['#f6efd0','#c9c08e','#8f8656','#575029'],elenco:['#fbe9b0','#dcb155','#a97a26','#6f4a12']};
var SEGNI={
 /* il globo dell'impero, con le fasce e una crepa */
 montesquieu:'<circle cx="32" cy="32" r="22"/><path d="M11 27c11 6 31 6 42 0M22 12.500c-7 11-7 28 0 39"/><path d="M42 12.500l-5 8.500 6.500 5.500-6 9 5.500 5.500-3 11.500"/>',
 /* due colonne in piedi, una spezzata e una caduta */
 gibbon:'<path d="M7 55h50M10 50h44M13 50V22M20 50V22M11 22h11M10 17h15l4 4M25 50V22M32 50V22M23 22h9"/><path d="M8 12l19-6 3 5"/><path d="M40 50V38l3 2 2-5 2 5v10"/><path d="M41 29l13-8M45 35l12-8M41 29c0 3 2 5 4 6M54 21c2 1 3 3 3 6"/>',
 /* il monogramma di Cristo nella corona */
 religione:'<path d="M32 13v38M32 13c12-1 12 14 0 13M20.500 24.500l23 22M43.500 24.500l-23 22"/><path d="M14.500 24c-3 8-1.500 17 4.500 23M49.500 24c3 8 1.500 17-4.500 23"/>',
 /* il gladio davanti alla porta di una città */
 rostovtzeff:'<path d="M12 52V22h4v4h4v-4h4v4h16v-4h4v4h4v-4h4v30zM12 33h13M39 33h13M25 52V40a7 7 0 0 1 14 0v12"/><path d="M32 10v24M32 34l-3-5M32 34l3-5M27.500 14h9M32 10V6.500"/>',
 /* la corazza */
 vegezio:'<path d="M22 10c1 6 5 9 10 9s9-3 10-9l8 4c-2 7-1 12 2 17-4 4-4 9-4 14H16c0-5 0-10-4-14 3-5 4-10 2-17z"/><path d="M32 19v26M20 28c3 5 9 5 12 1 3 4 9 4 12-1M22 37c3 2 7 2 10 0 3 2 7 2 10 0"/><path d="M17 45l-1 10M23 45v11M29 45v12M35 45v12M41 45v11M47 45l1 10"/>',
 /* le monete delle tasse, in pila; una rotola via */
 wickham:'<path d="M8 22c0-3.500 6-6 13-6s13 2.500 13 6-6 6-13 6-13-2.500-13-6zM8 22v8c0 3.500 6 6 13 6s13-2.500 13-6v-8M8 30v8c0 3.500 6 6 13 6s13-2.500 13-6v-8M8 38v8c0 3.500 6 6 13 6s13-2.500 13-6v-8"/><circle cx="48" cy="42" r="10"/><circle cx="48" cy="42" r="5"/><path d="M41 26c1-4 4-7 8-8M47 28c1-2 3-4 6-5"/>',
 /* due spade incrociate */
 halsall:'<path d="M13 10l5 .500 24 26-4 4L13.500 15zM51 10l-5 .500-24 26 4 4L50.500 15z"/><path d="M35 44l11-11M29 44L18 33M42 40l8 9M22 40l-8 9"/><circle cx="52" cy="51" r="2.500"/><circle cx="12" cy="51" r="2.500"/>',
 /* lo scudo della frontiera, colpito dalle frecce */
 jones:'<path d="M20 8h22c6 0 8 6 8 24s-2 24-8 24H20c-6 0-8-6-8-24s2-24 8-24z"/><circle cx="31" cy="34" r="6"/><path d="M31 8v20M31 40v16M12 34h13M37 34h13"/><path d="M39 21L58 8M58 8l-6 0M61 12l-5.500.500M58 8l3 4M40 47l20 2M60 49l-4-4M61 54l-5-4.500M23 20L5 11M5 11l5.500-1.500M3 16l5.500-3"/>',
 /* l'arco composto degli Unni */
 heather:'<path d="M20 5c4 4 4 8 1 12-1 4 16 6 20 15-4 9-21 11-20 15 3 4 3 8-1 12M20 5c-2 1-4 1-5-1M20 59c-2-1-4-1-5 1"/><path d="M19 7L10 32l9 25"/><path d="M10 32h48M58 32l-8-5M58 32l-8 5M10 32l-5-4M10 32l-5 4M16 32l-5-4M16 32l-5 4"/>',
 /* l'anfora spezzata, coi cocci a terra */
 wardperkins:'<path d="M25 5h14M27 5v10M37 5v10M27 15c-9 4-12 10-11 18 1 9 8 14 12 20h6l2-6-4-5 6-5-3-7 7-5 5 1c-1-5-4-9-10-11M27 15h10M25 9c-7-1-10 3-9 13M39 9c7-1 10 3 9 11"/><path d="M17 33c6 2 11 2.500 16 2"/><path d="M50 33l6 5-4 8-8-4zM44 57l4-7 9 3 1 4zM22 57h12"/>',
 /* la nave da carico */
 pirenne:'<path d="M7 38c4 9 9 13 14 13h22c8 0 12-7 14-16-4 2-7 3-11 3zM31 38V6"/><path d="M13 13h34c-4 7-4 13 0 19H13c4-6 4-12 0-19z"/><path d="M9 10h42M6 58c4-3 9-3 13 0s9 3 13 0 9-3 13 0 9 3 13 0"/>',
 /* il sole velato */
 harper:'<path d="M20 34a13 13 0 1 1 24.500-6"/><path d="M31 9V4.500M15.500 15l-3-3M46.500 15l3-3M10 29H5.500"/><path d="M21 52c-6 0-10-3.500-10-8.500s4-8.500 9.500-8c2-5 6-7.500 11-7.500 6 0 10.500 4 11.500 9 6-.500 10 2.500 10 7.500S49 52 43.500 52z"/><path d="M21 58h16M42 58h4"/>',
 /* il calice di piombo */
 piombo:'<path d="M17 11h30c1 14-4 23-15 24-11-1-16-10-15-24zM32 35v13M22 53c0-3 4-5 10-5s10 2 10 5zM18 19c9 3 19 3 28 0"/><path d="M53 31c3 4.500 4 6 4 8a4 4 0 0 1-8 0c0-2 1-3.500 4-8z"/>',
 /* i dadi */
 bury:'<path d="M11 30l16-7 14 9-3 18-16 5-12-9zM11 30l13 8 17-6M24 38l-2 17"/><path d="M38 13l12-3 7 9-3 11-11 3M38 13l-1 9M38 13l6 9 13-3M44 22l-1 11"/><g class="punti"><circle cx="26" cy="31" r="1.300"/><circle cx="16.500" cy="39" r="1.300"/><circle cx="18" cy="47" r="1.300"/><circle cx="29" cy="48" r="1.300"/><circle cx="35" cy="39" r="1.300"/><circle cx="32" cy="43.500" r="1.300"/><circle cx="50" cy="25.500" r="1.300"/></g>',
 /* il patto scritto, col sigillo */
 goffart:'<path d="M20 12h28c-4 2-4 7 0 8H42M20 12c-6 1-6 8 0 8v28c0 5-3 6-7 6h27c4 0 6-3 6-6V20M13 54c-4 0-5-6 0-7h7"/><path d="M27 26h13M27 32h13M27 38h7"/><circle cx="43" cy="44" r="6"/><path d="M40 49l-2 9 5-3 5 3-2-9"/>',
 /* il germoglio che nasce dalla pietra */
 trasformazione:'<path d="M12 54h40M17 54V45h30v9M14 45h36l-3-6H17z"/><path d="M32 39c0-9 0-14 1-20"/><path d="M33 26c-3-8-9-11-17-11 1 8 7 13 17 11zM33 20c1-8 7-12 15-13 1 9-5 14-15 13z"/><path d="M32 34c5 0 9-2 11-6-5-2-10 0-11 6z"/>',
 /* 210 in numeri romani */
 demandt:'<path d="M27 25c-3-4-13-4-14 7s10 12 14 7M43 25c-3-4-13-4-14 7s10 12 14 7M46 23l11 18M57 23L46 41"/><path d="M14 15h36M14 49h36M18 54h28M18 10h28"/>'};
var n=0;
window.RM_MONETA=function(id,fam){ var m=METALLI[fam]||METALLI.dentro, k='mo'+(++n), s=SEGNI[id]||SEGNI.montesquieu, t='<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><radialGradient id="'+k+'a" cx=".34" cy=".26" r=".9"><stop offset="0" stop-color="'+m[0]+'"/><stop offset=".48" stop-color="'+m[1]+'"/><stop offset="1" stop-color="'+m[2]+'"/></radialGradient><linearGradient id="'+k+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+m[0]+'"/><stop offset=".5" stop-color="'+m[2]+'"/><stop offset="1" stop-color="'+m[3]+'"/></linearGradient><g id="'+k+'c">'+s+'</g></defs>';
  /* il bordo non è un cerchio perfetto: le monete antiche erano battute a mano */
  t+='<path d="M50 2.500c14-.500 27 5.500 36 16.500 8 10 12.500 20 11.500 32-1 14-6 25.500-16.500 35C71.500 94.500 61 98 49 97.500c-13-.500-25-5-34-15C6 72.500 2 62 2.500 49.500 3 36 8 24.500 17 15.500 26 6.500 37.500 3 50 2.500z" fill="url(#'+k+'b)"/><circle cx="50" cy="50" r="43.500" fill="url(#'+k+'a)"/><circle cx="50" cy="50" r="39.500" fill="none" stroke="'+m[3]+'" stroke-opacity=".62" stroke-width="2.300" stroke-linecap="round" stroke-dasharray=".1 4.330"/>';
  var u=function(dx,dy,c,o,w){ return '<use href="#'+k+'c" transform="translate('+(14.500+dx)+' '+(14+dy)+') scale(1.11)" fill="none" stroke="'+c+'" stroke-opacity="'+o+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'; };
  return t+u(-1,-1,m[0],.95,2.600)+u(.9,1,m[3],.55,2.600)+u(0,0,m[3],.92,2.100)+'</svg>'; };
window.RM_MONETE=Object.keys(SEGNI);
})();
