/* «Come si abitava a Roma», quadro 8 (25 dicembre 2026): la casa di piazza dei Cinquecento, davanti alla stazione Termini.
   Pianta RIDISEGNATA a mano da noi sulla fig. 1 di R. Meneghini, «Edilizia pubblica e privata nella Roma altomedievale», MEFRM 111-1, 1999, pp. 171-182 (scala e nord nella figura; fascicolo src/testi/dossier/termini-meneghini-1999.md).
   Coordinate prese sulla figura in pixel: 18,42 pixel per metro. DALLO SCAVO: i muri, la strada di basoli, le terme (B-S) e la casa (A, I, IV, X-XIX); fra la fine del V e l'inizio del VI secolo le terme chiudono, la parte ricca attorno al
   cortile A e' riempita di terra di proposito, il muro 100 chiude la casa piccola attorno al cortiletto XIV; nel VI la latrina diventa forse un ricovero per animali.
   IPOTESI: altezza dei muri (tagliati a 2,4 m per vedere dentro; quello a sud della latrina a mezzo metro), colori, pavimenti, arredi, persone, animali */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); }, K=18.42, X0=535, Y0=625;
function P(p){ return [(p[0]-X0)/K,(p[1]-Y0)/K]; }
/* [punti, spessore in pixel, gruppo]: c casa ricca, p casa piccola, t terme */
var MURI=[
 ['c',14,[[391,62],[352,175],[318,265],[283,362]]],['c',12,[[358,180],[355,160],[361,138],[377,117],[402,105],[430,104],[456,113],[474,132],[485,160],[493,205],[501,250]]],['c',12,[[358,180],[375,264]]],['c',9,[[366,276],[402,270]]],['c',10,[[470,260],[512,251]]],
 ['c',13,[[508,166],[563,236]]],['c',10,[[532,248],[592,240]]],['c',13,[[588,240],[640,318],[692,402]]],
 ['c',15,[[387,318],[410,315]]],['c',15,[[391,318],[397,347]]],['c',12,[[480,306],[508,302]]],['c',13,[[501,302],[503,325]]],['c',14,[[398,419],[432,410]]],['c',15,[[505,400],[522,396]]],
 ['c',10,[[556,335],[555,318],[580,316],[599,328],[609,350],[614,380]]],['c',10,[[614,383],[596,392],[545,399]]],
 ['c',11,[[327,322],[336,358]]],['c',13,[[265,415],[258,445]]],['c',11,[[290,440],[330,433],[378,424]]],['c',18,[[338,408],[340,432]]],['c',11,[[240,493],[330,474]]],['c',11,[[322,438],[338,514]]],['c',8,[[418,454],[427,498]]],['c',8,[[512,438],[520,486]]],['c',12,[[595,428],[600,474]]],
 ['p',13,[[692,402],[722,394]]],['p',14,[[722,394],[760,452],[798,511]]],['p',15,[[668,419],[692,406]]],['p',11,[[668,424],[688,438]]],['p',9,[[688,440],[655,464],[640,470]]],['p',14,[[704,470],[716,492]]],['p',10,[[716,480],[760,452]]],['p',17,[[736,520],[762,528],[798,510]]],['p',13,[[784,533],[826,596],[870,656]]],['p',11,[[870,656],[880,680]]],
 ['p',9,[[768,593],[808,585]]],['p',10,[[776,672],[797,668]]],['p',9,[[776,674],[785,715],[800,765]]],['p',9,[[825,664],[868,656]]],['p',16,[[800,766],[828,764]]],['p',13,[[800,770],[804,800]]],
 ['p',11,[[735,600],[742,640],[757,716]]],['p',11,[[693,674],[712,745],[723,808]]],['p',10,[[710,727],[757,717]]],['p',8,[[682,626],[735,617]]],
 ['t',14,[[230,540],[262,532],[340,516],[430,500],[520,486],[640,470]]],['t',14,[[638,474],[652,512],[664,560],[672,600],[680,640]]],['t',14,[[634,480],[650,530],[658,575],[656,610],[650,640]]],['t',12,[[231,545],[230,592]]],['t',13,[[231,648],[242,676],[264,694]]],
 ['t',12,[[256,693],[350,683],[425,672]]],['t',11,[[465,672],[540,658]]],['t',11,[[573,652],[690,636],[735,629]]],['t',9,[[190,758],[350,733]]],['t',11,[[353,690],[367,756]]],['t',10,[[232,696],[234,735]]],
 ['t',7,[[190,760],[204,864]]],['t',11,[[234,800],[238,845]]],['t',14,[[232,836],[275,824]]],['t',10,[[308,755],[312,768]]],['t',14,[[299,821],[335,813]]],['t',9,[[316,790],[320,815]]],['t',17,[[362,804],[380,799]]],['t',12,[[378,800],[392,858]]],['t',9,[[384,810],[392,836],[408,852],[436,858]]],
 ['t',12,[[545,690],[600,682]]],['t',12,[[603,690],[618,722],[622,752],[617,790]]],['t',11,[[556,806],[618,793]]],['t',14,[[545,692],[545,716]]],['t',13,[[550,772],[557,802]]],
 ['t',12,[[395,863],[440,857],[500,850],[606,833]]],['t',13,[[606,833],[624,935],[641,1034]]],['t',11,[[618,1022],[640,1018]]],['t',17,[[398,866],[408,914]]],['t',24,[[502,900],[516,1000]]],['t',12,[[508,1036],[590,1025]]],['t',11,[[412,985],[425,1050]]],['t',12,[[380,950],[411,944]]],
 ['t',7,[[196,868],[214,985],[230,1096]]],['t',10,[[262,969],[295,964]]],['t',11,[[266,968],[276,1000]]],['t',12,[[228,1097],[290,1077],[340,1070]]],['t',12,[[372,1062],[432,1050]]],['t',9,[[238,1100],[242,1120],[290,1108],[287,1080]]],
 ['t',8,[[334,1078],[337,1101]]],['t',8,[[381,1066],[385,1090]]],['t',8,[[430,1058],[434,1081]]],['t',8,[[476,1050],[480,1073]]],['t',9,[[532,1040],[535,1066]]],
 ['t',9,[[655,822],[720,810],[800,798]]],['t',12,[[657,822],[661,846]]],['t',7,[[680,782],[686,812]]],['t',11,[[796,802],[808,862]]],['t',11,[[817,904],[832,975],[847,1045]]],['t',11,[[855,1070],[866,1112]]],['t',10,[[725,932],[819,915]]],['t',12,[[680,920],[689,962]]],['t',9,[[688,942],[705,936]]],['t',11,[[699,1032],[706,1086]]],['t',12,[[705,1053],[848,1028]]],
 ['t',13,[[553,1143],[700,1119],[862,1095]]],['t',13,[[567,1106],[574,1138]]],['t',11,[[648,1098],[655,1128]]]];
var BASSI=[['c',8,[[396,350],[404,408]]],['c',8,[[434,410],[492,401]]],['t',8,[[248,866],[262,960]]],['t',8,[[268,1004],[280,1068]]],['t',8,[[340,1070],[372,1062]]],['t',7,[[684,965],[697,1030]]],['t',8,[[432,1050],[505,1037]]]];
/* i pavimenti: stanze a gruppi, solo per dire di chi sono */
var PAV={c:[[391,62],[440,100],[490,150],[508,166],[563,236],[592,240],[692,402],[668,419],[655,464],[640,470],[430,500],[338,514],[240,493],[262,425],[283,362],[352,175]],
 p:[[692,402],[722,394],[798,511],[784,533],[870,656],[882,682],[886,735],[828,764],[804,800],[723,808],[693,674],[690,636],[680,640],[655,464]],
 t:[[230,540],[640,470],[680,636],[693,674],[723,808],[800,798],[866,1112],[553,1143],[545,1040],[290,1080],[242,1120],[228,1097],[190,758],[232,700]]};
var CORT=[[405,325],[498,312],[508,400],[408,410]], CORT2=[[668,520],[700,530],[735,597],[682,618]], LATR=[[706,1086],[706,1062],[846,1038],[862,1094],[714,1112]];
function poli(G,q,y,col,tipo){ var s=new THREE.Shape(), f, g, i, a; q.map(P).forEach(function(p,k){ if(k) s.lineTo(p[0],-p[1]); else s.moveTo(p[0],-p[1]); }); f=s.extractPoints(0).shape; g=THREE.ShapeUtils.triangulateShape(f,[]); G.tipo=tipo||0; for(i=0;i<g.length;i++){ a=g[i].map(function(k){ return [f[k].x,y,-f[k].y]; }); G.tri(a[0],a[1],a[2],col); } G.tipo=0; }
function dentro(q,x,z){ var c=false,i,j=q.length-1; for(i=0;i<q.length;j=i++){ var a=q[i],b=q[j]; if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; }
/* un muro spezzato: i tratti si allungano di mezzo spessore per chiudere gli spigoli; cima chiara, cosi' la pianta si legge */
function muro(G,m,h,col,cima,rotto,R){ var p=m[2].map(P), t=m[1]/K, i; for(i=0;i<p.length-1;i++){ var a=p[i], b=p[i+1], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz), ry=-Math.atan2(dz,dx), n=rotto?Math.max(1,Math.round(l/1.1)):1, k; for(k=0;k<n;k++){ var f=(k+.5)/n, hh=rotto?h*(1-rotto*R()):h, ll=l/n+(n===1?t*.8:(k===0||k===n-1?t*.4:0)+.02), sp=n===1?0:k===0?-t*.2/l:k===n-1?t*.2/l:0; var x=a[0]+dx*(f+sp), z=a[1]+dz*(f+sp); G.tipo=2; G.scatola(x,0,z,ll,hh-.09,t,ry,col); G.tipo=0; G.scatola(x,hh-.09,z,ll,.09,t,ry,cima); } } }
function base(G,oggi){ var R=dado(5), i, x, z, q; G.tipo=3; for(x=-60;x<60;x+=2) for(z=-46;z<46;z+=2) G.quad([x,-.12,z],[x,-.12,z+2],[x+2,-.12,z+2],[x+2,-.12,z],G.tono(oggi?'#b9b3a6':'#c3b08a',.07)); G.tipo=0;
  /* la strada di basoli a ovest, come nella figura */
  var str=[[[95,560],[230,590],[230,700],[180,760],[186,900],[150,965],[125,940],[85,800],[80,700]],[[225,350],[275,345],[262,415],[240,420]],[[130,985],[160,985],[165,1050],[140,1055]]]; G.tipo=0; str.forEach(function(s){ var b=s.map(P), a0=1e9,a1=-1e9,b0=1e9,b1=-1e9; b.forEach(function(p){ a0=Math.min(a0,p[0]); a1=Math.max(a1,p[0]); b0=Math.min(b0,p[1]); b1=Math.max(b1,p[1]); }); poli(G,s,-.08,'#8f8778'); for(x=a0;x<a1;x+=.72) for(z=b0;z<b1;z+=.72){ var u=x+(Math.round((z-b0)/.72)%2)*.36+R()*.1, w=z+R()*.1; if(dentro(b,u,w)) G.cilindro(u,-.08,w,.36,.1,G.tono('#a79f90',.16),6,.32); } }); }
function stanze(G,o){ poli(G,PAV.c,0,o.c,7); poli(G,PAV.p,.012,o.p,7); poli(G,PAV.t,.006,o.t,7); }
function uo(G,b,p,ry,posa,y,al){ var q=P(p); return PL.uomo(G,Object.assign({x:q[0],y:y||0,z:q[1],ry:ry,posa:posa,fine:13,alto:al||1.95},b)); }
var SERVO={veste:'#c8b58c',capelli:'#3a2a1f',maniche:false}, SERVA={veste:'#b8553d',lunga:true,nudegambe:false,maniche:true,capelli:'#3b2a1c'}, SIGN={veste:'#f1ead8',lunga:true,nudegambe:false,manto:'#b0543f',clamide:true,capelli:'#6b5a48'}, UO2={veste:'#6f8a86',capelli:'#2f2218'}, POV={veste:'#8a6f55',capelli:'#3a2a1f'};
function mobile(G,f,p,ry,y,c){ var q=P(p); if(f==='letto') PL.casa.letto(G,q[0],q[1],ry,c||'#b8553d',y); else if(f==='tavolo') PL.casa.tavolo(G,q[0],q[1],ry,y); else if(f==='anfora') PL.casa.anfora(G,q[0],q[1],y); else if(f==='cesp') PL.casa.cespuglio(G,q[0],q[1],c||.8); }
function cespY(G,x,y,z,r,col,R){ var Q=new PL.Penna(G,M0(),7), i; G.tipo=3; for(i=0;i<22;i++){ var a=R()*6.28,q=Math.sqrt(R())*r*.75; Q.ell(V(x+Math.cos(a)*q,y+r*(.1+R()*.8*(1.1-q/r)),z+Math.sin(a)*q),[r*.18,r*.14,r*.18],G.tono(col,.35),[R(),R(),R()]); } G.tipo=0; }
/* la latrina: il banco coi fori lungo la parete */
function latrina(G){ G.tipo=0; var a=P([722,1074]), b=P([842,1052]), l=Math.hypot(b[0]-a[0],b[1]-a[1]), ry=-Math.atan2(b[1]-a[1],b[0]-a[0]); G.scatola((a[0]+b[0])/2,0,(a[1]+b[1])/2,l,.46,.55,ry,'#e9e2d2'); for(var i=0;i<9;i++){ var f=(i+.5)/9; G.cilindro(a[0]+(b[0]-a[0])*f,.462,a[1]+(b[1]-a[1])*f,.13,.012,'#3c332b',12); } }
function acqua(G,q,y){ poli(G,q,y,'#5fa3b4',5); }
var H=2.4;
function esci(G,o){ var v=Object.assign({cx:-8,cz:0,w:76,el:54,y:0},o.v||{}); var g=new THREE.Group(); g.add(G.maglia()); (G.extra||[]).forEach(function(e){ g.add(e); });
  return {gruppo:g,vista:v,opzioni:{nb:.05,raggio:46,sole:[-.55,.8,.5],csole:[1.16,1.03,.84],ccielo:[.62,.72,.88],isole:1.2,icielo:1.05,amb:.26,espo:1.06},L:(o.dim||[1600,1066])[0],A:(o.dim||[1600,1066])[1]}; }
function tavola(fase,o){ o=o||{}; var G=new S(), R=dado(11), i, q; base(G);
  var CO={c:'#d9a27c',p:'#dcb98a',t:'#a9c2c6'}, CI={c:'#8d3524',p:'#8d3524',t:'#3f5f6c'}, MU={c:'#c58d6c',p:'#c58d6c',t:'#b9907a'};
  if(fase>=2){ CO.c='#a58a63'; CO.t=fase===2?'#b4b0a6':'#a99f8c'; CI.c='#7a6a58'; CI.t='#7f7a72'; MU.c='#ab8a70'; MU.t='#a68c7b'; } if(fase>=3){ CO.p='#a9956f'; CI.p='#7a6a58'; MU.p='#ab8a70'; }
  stanze(G,CO);
  MURI.forEach(function(m){ var g=m[0], ro=g==='c'?(fase===2?.28:fase===3?.55:0):g==='t'?(fase===3?.4:0):(fase===3?.42:0), h=m[2][0][0]===553?.55:H*(g==='c'&&fase===3?.86:1); muro(G,m,h,MU[g],CI[g],h<1?0:ro,R); });
  BASSI.forEach(function(m){ muro(G,m,m[0]==='c'&&fase>1?.3:.5,MU[m[0]],CI[m[0]],0,R); });
  latrina(G);
  if(fase===1){ poli(G,CORT,.03,'#efe6d3',7); poli(G,[[442,352],[464,348],[468,372],[446,376]],.05,'#8d3524'); [[[447,355],[453,354],[454,361],[448,362]],[[457,353],[463,352],[464,359],[458,360]],[[449,366],[455,365],[456,372],[450,373]],[[459,364],[465,363],[466,370],[460,371]]].forEach(function(q){ poli(G,q,.07,'#efe6d3'); }); poli(G,CORT2,.03,'#cbb48a',3);
    /* le vasche delle terme: G, Q, R e il grande ambiente F */
    acqua(G,[[557,708],[598,701],[610,735],[606,780],[565,787]],.34); acqua(G,[[412,880],[495,866],[498,905],[418,918]],.34); acqua(G,[[442,1008],[500,998],[506,1030],[446,1040]],.34); poli(G,[[404,716],[440,690],[510,680],[540,720],[545,780],[505,832],[440,842],[392,800],[386,750]],.02,'#d9e4e2',7);
    uo(G,SIGN,[455,435],-PI/2+.4,'parla'); uo(G,SERVO,[545,425],PI*.9,'porta'); uo(G,SERVA,[600,300],PI,'passo1'); uo(G,SERVO,[705,560],-PI/2,'porta'); uo(G,SERVA,[770,500],PI*.8,'fermo',0,1.8); uo(G,UO2,[430,590],0,'passo1'); uo(G,SERVO,[330,600],.2,'fermo'); uo(G,UO2,[465,740],-PI/2,'parla'); uo(G,SIGN,[330,890],-.6,'passo2'); uo(G,UO2,[745,985],-PI/2,'parla'); uo(G,SERVO,[160,820],-PI*.5,'passo1');
    mobile(G,'letto',[360,480],.16,0); mobile(G,'tavolo',[470,462],.16,0); mobile(G,'letto',[735,428],-1,0,'#a98a5e'); mobile(G,'tavolo',[752,488],-1,0); mobile(G,'anfora',[700,430],0,0); mobile(G,'anfora',[786,560],0,0); }
  if(fase>=2){ /* la terra gettata nella parte ricca, a mucchi, fin quasi in cima ai muri */
    var pc=PAV.c.map(P), y=1.5, x, z, st=.55, ht=function(x,z){ return y+.2*Math.sin(x*1.1+z*.6)+.16*Math.sin(z*1.7-x*.5)+.1*Math.sin(x*3.1+z*2.3); }, pi=PAV.c.map(function(q){ return [q[0]+(458-q[0])*.022,q[1]+(330-q[1])*.03]; }).map(P); G.tipo=3; for(x=-14;x<11;x+=st) for(z=-31;z<-6;z+=st){ if(!dentro(pi,x+st/2,z+st/2)) continue; G.quad([x,ht(x,z),z],[x,ht(x,z+st),z+st],[x+st,ht(x+st,z+st),z+st],[x+st,ht(x+st,z),z],G.tono(fase===3?'#94865a':'#9a7850',.05)); } G.tipo=3; var PN=new PL.Penna(G,M0(),7); for(i=0;i<130;i++){ x=-14+R()*25; z=-31+R()*25; if(!dentro(pi,x,z)) continue; PN.ell(V(x,ht(x,z),z),[.3+R()*.35,.16+R()*.16,.28+R()*.3],G.tono(fase===3?'#8f8656':'#8d6c47',.2)); } G.tipo=0; if(fase===3) for(i=0;i<34;i++){ x=-14+R()*25; z=-31+R()*25; if(dentro(pi,x,z)) cespY(G,x,ht(x,z)-.05,z,.45+R()*.7,'#7d9450',R); }
    /* il muro 100: nuovo, piu' chiaro */
    muro(G,['p',9,[[657,466],[678,500],[700,532],[735,598]]],H+.25,'#d8b48c',fase===3?'#8f7a60':'#e8b45c',fase===3?.35:0,R); }
  if(fase===2){ uo(G,SERVO,[585,425],-.5,'porta',1.55); uo(G,UO2,[520,350],PI*.85,'porta',1.6); uo(G,POV,[640,408],PI,'passo1',1.55); poli(G,CORT2,.03,'#cbb48a',3); uo(G,SERVA,[712,575],-PI/2,'fermo'); uo(G,UO2,[765,615],PI*.9,'parla'); uo(G,SERVA,[820,705],-PI/2,'porta'); uo(G,SERVO,[722,690],-.4,'fermo',0,1.35); mobile(G,'letto',[735,428],-1,0,'#a98a5e'); mobile(G,'tavolo',[752,488],-1,0); mobile(G,'letto',[728,700],1.4,0,'#8a9a70'); mobile(G,'tavolo',[765,760],.2,0); mobile(G,'anfora',[700,430],0,0); mobile(G,'anfora',[786,560],0,0); mobile(G,'anfora',[845,700],0,0); }
  if(fase===3){ /* la latrina: paglia e due animali; FORSE un ricovero, dice lo scavo */
    poli(G,LATR,.05,'#cdb36c',3); G.tipo=3; var PQ=new PL.Penna(G,M0(),6); for(i=0;i<26;i++){ q=P([722+R()*130,1070+R()*30]); PQ.ell(V(q[0],.12,q[1]),[.3,.1,.24],G.tono('#d3b970',.14)); } G.tipo=0; q=P([775,1088]); PL.cavallo(G,{x:q[0],z:q[1],y:.08,ry:.16,passo:0,col:'#8a7a6a',crine:'#4a3a2a',fine:12,k:.8,sella:false}); uo(G,POV,[822,1082],PI*.95,'porta'); uo(G,POV,[760,985],-PI/2,'passo1'); for(i=0;i<46;i++){ q=P([200+R()*620,480+R()*560]); if(dentro(PAV.t.map(P),q[0],q[1])||dentro(PAV.p.map(P),q[0],q[1])) PL.casa.cespuglio(G,q[0],q[1],.35+R()*.5,'#869a58'); } }
  return esci(G,o); }
var Q=PL.opere.case.quadri; [1,2,3].forEach(function(f){ Q['tm'+f]=function(){ return tavola(f); }; Q['tm'+f+'_v']=function(){ return tavola(f,{v:{cx:0,cz:0,w:43,el:54,y:0},dim:[900,1125]}); }; });
PL.termini={P:P,K:K,X0:X0,Y0:Y0};
})();
