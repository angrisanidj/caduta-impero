/* «Le mura di Roma», quarta parte: la benedizione delle mura leonine, 27 giugno 852, davanti alla porta verso San Pellegrino. Misure del muro: Gibson e Ward-Perkins (pieno, circa 2,5 m, torri larghe 6,6 m e sporgenti 2,6, tre finestre davanti e una per fianco); il clero scalzo, l'acqua, il papa sopra la porta: Liber Pontificalis, Leone IV 72-73. Vano della porta, merli, tetto della torre, case: schema. Le persone stanno in tavole.json */
(function(){
var K=PL.muraKit, PI=Math.PI, sin=Math.sin, cos=Math.cos, abs=Math.abs;
var MATT=K.MATT, GHI=K.GHI, TRA=K.TRA, scegli=K.scegli, Fr=K.Fr, cassa=K.cassa, ghiera=K.ghiera, muro=K.muro, torreQ=K.torreQ, O=Fr(0,0,0,0);
var TUFO=['#a08d6c','#94815f','#a99676','#8c7a5c','#b0a07f'], H=5.9;
/* tre file di blocchi di tufo presi da edifici più vecchi, al piede del muro */
function tufi(G,F,u0,u1,salta){ var j, u, l, t=G.tipo, R=PL.dado(Math.round(u0*7+F.ox*3+F.oz)+40); G.tipo=0; for(j=0;j<3;j++) for(u=u0;u<u1-.05;u+=l){ l=Math.min(u1-u,.75+R()*.75); if(u1-u-l<.35) l=u1-u; if(salta&&salta(u,u+l)) continue; cassa(G,F,u+.012,u+l-.012,-.15+j*.50,.335+j*.50,-.2,.045+R()*.03,G.tono(scegli(G,TUFO),.10)); } G.tipo=t; }
function benedizione(){ var G=K.nuovo(121,.3), R, i, W=3.6, HV=4.6;
  K.suolo(G,{X:150,z0:-160,z1:90,st:2.5,col:function(x,z){ if(abs(x)<2.3) return '#b9a27a'; if(z>0&&z<7.5&&abs(x)<26) return '#b5a071'; if(z<-2.5&&z>-7) return '#bda67f'; return null; }});
  R=PL.dado(122);
  /* dentro: le case del Borgo lungo la strada che viene dalla porta (schema) */
  [[-20,-27,8,6.5,4.4],[-10.5,-33,8,6.5,4.8],[10,-30,8.5,6,4.4],[17.5,-17,8,7,4.6],[27.5,-20,9,6.5,5],[-31,-20,8,7,5],[19,-35,8,7,5],[-20,-40,7,7,5.2],[7,-42,8,7,5],[-5,-46,7,7,5.4],[-43,-24,8,7,5],[38,-21,8,7,5]].forEach(function(c){ K.casa(G,c[0],0,c[1],c[2],c[3],c[4],(R()-.5)*.10); });
  for(i=0;i<34;i++) K.casa(G,(R()<.5?-1:1)*(7+R()*60),0,-(52+R()*60),6.5+R()*3,6+R()*2.5,4.6+R()*3,(R()-.5)*.3);
  [[-15.5,-19,6.5],[12,-21,7],[-27,-29,9],[24,-29,8],[1.8,-50,11],[-36,-34,9],[-4.5,-35,7]].forEach(function(a,n){ (n%3?K.pino:K.cipresso)(G,a[0],0,a[1],a[2]); });
  /* fuori: campi e qualche albero, lontani dalla strada */
  K.campi(G,-44,44,15,46,125,function(x,z){ return abs(x)<4||z<16; });
  K.verde(G,500,-50,50,7,40,function(x,z){ return abs(x)<3.4||(z<8.5&&abs(x)<24); });
  /* il muro, pieno e basso, e il vano della porta */
  [-1,1].forEach(function(k){ muro(G,k<0?-90:3.2,k<0?-3.2:90,0,H,{th:2.5,passo:2.4,mh:1.05,seme:60+k}); });
  K.fronte(G,-3.2,3.2,0,-.4,H,[{x:0,w:W,h:HV}],2.5,MATT[1],2); G.tipo=0; cassa(G,O,-3.2,3.2,H,H+.28,-2.64,.14,GHI); G.tipo=2; cassa(G,O,-3.2,3.2,H+.28,H+.95,-.5,-.02,MATT[1]); K.merlatura(G,O,-3.2,3.2,H+.95,{passo:3.2,w:1.2,h:1.05}); cassa(G,O,-3.2,3.2,H+.28,H+.75,-2.48,-2.1,MATT[2]);
  ghiera(G,O,0,HV-W/2,W/2,.58,.0,'#b98f70',23); ghiera(G,Fr(0,0,-2.5,PI),0,HV-W/2,W/2,.58,.0,'#b98f70',23);
  tufi(G,O,-20,-W/2); tufi(G,O,W/2,20); [-1,1].forEach(function(k){ tufi(G,Fr(k*W/2,0,-1.25,-k*PI/2),-1.2,1.2); });
  /* i battenti di legno aperti verso l'interno (schema) */
  G.tipo=6; [-1,1].forEach(function(k){ var F=Fr(k*(W/2+.12),0,-2.55,k*PI/2+PI), j; for(j=0;j<5;j++) cassa(G,F,(k>0?j*.34:-(j+1)*.34)+.01,(k>0?(j+1)*.34:-j*.34)-.01,.06,HV-1.75+.45*sin((j+.5)*.6),-.05,.05,G.tono(scegli(G,K.LEGNO),.12)); });
  /* una torre quadrata, col tetto a padiglione */
  torreQ(G,-11.2,0,11.3,{w:6.6,p:2.6,fin:[8.5],u:[-2,0,2],fw:.95,fh:1.65,tetto:true,th:2.2}); torreQ(G,52,0,11.3,{w:6.6,p:2.6,fin:[8.5],u:[-2,0,2],fw:.95,fh:1.65,tetto:true,th:2.2});
  tufi(G,Fr(-11.2,0,2.6,0),-3.3,3.3); [-1,1].forEach(function(k){ tufi(G,Fr(-11.2+k*3.3,0,1.3,k*PI/2),-1.25,1.25); });
  return G; }
K.coppia('benedizione',benedizione,{cx:-1.6,cz:1.5,w:24.5,y:4.5,el:17},{cx:-.4,cz:1.5,w:14.5,y:4.5,el:17},-.34,[0,0]);
K.Q.benedizione_q=function(){ var v={cx:-1.0,cz:1.5,w:19.5,y:4.6,el:17}; PL.campo={v:v,r:976/1350,yaw:-.34,piv:[0,0]}; var G=benedizione(); PL.campo=null; return K.fine(G,v,1350,976,-.34,[0,0]); };      // telefono in piedi, riquadro largo: più vicina
})();
