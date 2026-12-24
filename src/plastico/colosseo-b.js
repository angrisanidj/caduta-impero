/* Tavole nuove per «Il Colosseo, storia di un luogo» (24 dicembre 2026): pubblico, spaccato, gladiatori, cacce, crolli, fortezza, reggia, lago, speroni, via dell'Impero.
   Usa le funzioni del file colosseo.js (esposte in PL.colH). Metri; stesso sistema locale (origine al centro dell'anfiteatro, sud in basso). Schemi: dove una scena non ha fonte lo dice la nota in pagina. */
(function(){
var H=PL.colH, S=H.S, dado=H.dado, E=H.E, d=H.d, pi=H.pi, K=H.K, suolo=H.suolo, misto=H.misto, Q=H.Q, TR=K.TR, TRS=K.TRS, MA=K.MA, MT=K.MT, TE=K.TE, PR=K.PR, LE=K.LE, TERRA=K.TERRA, chiusa=H.chiusa;
/* una tavola con due inquadrature: orizzontale (1350x900) e verticale (810x1080, chiave _v) */
function duo(nome,f,vo,vv,op){ Q[nome]=chiusa(f,vo,op); Q[nome+'_v']=function(){ var r=chiusa(f,vv||vo,op)(); r.L=810; r.A=1080; return r; }; }
function pers(G,x,y,z,ry,posa,col,alto,extra){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,alto:alto,posa:posa,veste:col,fine:9},extra||{})); }

/* ---------- il pubblico: la veduta intera, con il tetto del portico come terrazza e il palco dell'imperatore ---------- */
var VC={cx:0,cz:-21.6,w:236};
function palco(G){ var z0=-26.4, y=3.3; G.tipo=1; G.scatola(0,y-.6,z0-2.2,15,.6,8.4,0,MA); for(var i=0;i<4;i++){ var x=-6+i*4; G.cilindro(x,y,z0+1.1,.55,4.6,MA,8,.5); G.cilindro(x,y,z0-5.5,.55,4.6,MA,8,.5); } G.scatola(0,y+4.6,z0-2.2,16,.9,8.8,0,MA); G.tipo=4; G.tetto(0,y+5.5,z0-2.2,16,8.8,1.7,0,'#a8322a',MA); G.tipo=0;
  G.scatola(0,y,z0-4.8,12,3,.6,0,'#e8dcc0'); pers(G,0,y,z0-1.6,0,'siede','#6a2a73',3.1,{orlo:'#d9b566',corona:'#6b8a3a'}); [-3.2,3.2].forEach(function(x){ pers(G,x,y,z0-1.6,0,'fermo','#f1ead9',2.8,{orlo:'#8d2f9a'}); }); }
function folla2(G){ var R=dado(33), V=['#3f342b','#4a3d33','#5a4a3a','#6b5a48','#3a332e']; G.tipo=0;
  for(var j=0;j<3;j++) for(var i=0;i<440;i++){ if(R()>.93) continue; var a=i*2*pi/440+R()*.004, q=E(77.6+j*1.15,a); G.scatola(q[0],47.8,q[1],.55,1.25+R()*.2,.5,-a,V[(R()*5)|0]); G.scatola(q[0],49.1+R()*.1,q[1],.3,.3,.3,-a,'#c99a76'); }
  for(i=0;i<260;i++){ var a2=R()*2*pi, q2=E(82+R()*7,a2); if(R()<.5) continue; G.scatola(q2[0],47.8,q2[1],.5,1.2,.45,-a2,V[(R()*5)|0]); G.scatola(q2[0],49,q2[1],.28,.28,.28,-a2,'#c99a76'); } }
function terrazza(G){ H.corona(G,91.2,91.95,47.8,49,MA); H.corona(G,75.7,76.4,47.8,48.8,MA); }
duo('pubblico2',function(G){ H.terreno(G,{colore:function(){ return '#d5c49d'; }}); H.piazza(G); H.arena(G,'#e8c88e'); H.vivo(G); H.folla(G,{piena:.93,piedi:1}); terrazza(G); folla2(G); palco(G); H.metaSudans(G,0); H.colosso(G,true); },VC,VC);

/* ---------- lo spaccato: uno spicchio di gradinata, di profilo; x = distanza dall'arena (r - 43), cavea tagliata a z = +8 ---------- */
var VS={cx:22,cz:0,w:88,y:24,el:20}, VSV={cx:22,cz:0,w:72,y:24,el:20}, ZW=16;
function riga(G,r0,r1,y,col){ G.scatola((r0+r1)/2-43,0,0,r1-r0+.05,y,ZW,0,col); }
function spaccato(G){ var i,j, SAB='#e8c88e';
  G.tipo=3; G.scatola(-9,-3,0,18,3,ZW,0,SAB); G.tipo=1; G.scatola(0,-3,0,3,6.2,ZW,0,MA);    // arena e podio
  H.FILE.forEach(function(f){ G.tipo=f.g?1:0; riga(G,f.r0,f.r1,f.y,f.g?TR:MA); });
  G.tipo=1; G.scatola((74.9+75.4)/2-43,0,0,.6,37.6,ZW,0,TR); G.scatola((75.4+91.8)/2-43,0,0,16.4,36.6,ZW,0,'#cdb28a'); G.scatola((91.8+95.2)/2-43,0,0,3.4,48.5,ZW,0,TR); G.scatola((75.4+91.8)/2-43,36.6,0,16.4,.9,ZW,0,TRS);
  G.tipo=0; [[10,3.2,3.6,'#5a4636'],[22,9,4.4,'#5a4636'],[38,16,4.6,'#5a4636'],[46,21,5,'#5a4636']].forEach(function(v){ G.scatola(v[0]-1.4,v[1],ZW/2+.02,2.8,v[2],.1,0,v[3]); });    // aperture dei corridoi sul taglio
  for(j=0;j<9;j++){ G.tipo=6; G.scatola(78+j*.95-43+.5,37.5+j*.5,0,.95,.5,ZW-1,0,LE); }
  for(i=0;i<6;i++){ var x=76.6-43+i*2.9; G.tipo=1; G.cilindro(x,37.5,ZW/2-1,.5,8.4,MA,8,.44); G.cilindro(x,37.5,-ZW/2+1,.5,8.4,MA,8,.44); }
  G.tipo=1; G.scatola((75.7+91.9)/2-43,47.2,0,16.2,.9,ZW,0,'#d8c199'); G.scatola((91.5)-43,47.8,0,.8,1.3,ZW,0,MA); G.scatola(76.1-43,47.8,0,.7,1,ZW,0,MA); G.tipo=0;
  /* il palco imperiale sul podio, sporgente sull'arena */
  G.tipo=1; G.scatola(1.2,3.2,-0.5,9,.5,ZW-3,0,MA); [-5.5,5.5].forEach(function(z){ [-2.6,5.2].forEach(function(x){ G.cilindro(x,3.7,z,.5,4.6,MA,8,.44); }); }); G.scatola(1.3,8.3,-.5,10.4,.8,ZW-2,0,MA); G.tipo=4; G.tetto(1.3,9.1,-.5,10.4,ZW-2,1.8,pi/2,'#a8322a',MA); G.tipo=0;
  var AL=6.2;
  pers(G,0,3.7,0,pi,'siede','#6a2a73',AL,{orlo:'#d9b566',corona:'#6b8a3a'}); pers(G,3.6,3.7,-5,pi,'fermo','#f1ead9',AL*.9,{orlo:'#8d2f9a'}); pers(G,3.6,3.7,5,pi,'fermo','#e8dcc0',AL*.9,{});
  var sen=[[-5.5,'#f3ecdc'],[-1.7,'#f1ead9'],[2.2,'#f6efe0'],[5.8,'#efe6d0']], r5=H.FILE[2];      // senatori: vesti bianche con la fascia purpurea
  sen.forEach(function(s,i){ pers(G,r5.r0-43+.9,r5.y+1.55,s[0],pi,'siede',s[1],AL*.95,{orlo:'#8d2f9a'}); });
  var cav=[[-6,'#e9dfca'],[-2,'#efe6d0'],[2,'#e2d3b2'],[6,'#e9dfca']]; cav.forEach(function(s,i){ var f=H.FILE[5+8+(i%2)*4]; pers(G,f.r0-43+1.3,f.y+.2,s[0],pi,'siede',s[1],AL,{orlo:'#a8322a',cintura:'#c9a24a'}); });
  var pop=[[-6.5,'#8a6a4a'],[-2.5,'#6e4a3a'],[1.5,'#a3764a'],[5.5,'#5f7d84']]; pop.forEach(function(s,i){ var f=H.FILE[25+3+i*3]; pers(G,f.r0-43+1.5,f.y+.1,s[0],pi,'siede',s[1],AL,{cintura:'#5a3b24'}); });
  var don=[[-6.2,'#a8322a'],[-2.2,'#4f7d5a'],[1.8,'#c9a24a'],[5.6,'#5f6d9a']]; don.forEach(function(s,i){ var xx=78+ (i%3)*2.6+2-43, jj=Math.min(8,Math.round((xx+43-78)/.95)); pers(G,xx,37.5+jj*.5+.25,s[0],pi,'siede',s[1],AL*.95,{lunga:true,manto:i%2?'#e9dfca':null}); });
  var pul=[[-7,'#3f342b'],[-3.6,'#4a3d33'],[-.2,'#5a4a3a'],[3.2,'#3a332e'],[6.4,'#4a3d33']]; pul.forEach(function(s,i){ pers(G,76.5-43+1.1,47.8+.1,s[0],pi,'fermo',s[1],AL*.92,{manto:s[1]}); });
}
Q.spaccato=chiusa(spaccato,VS,{raggio:70});
Q.spaccato_v=function(){ var r=chiusa(spaccato,VSV,{raggio:60})(); r.L=810; r.A=1080; return r; };
})();
