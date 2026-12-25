/* Un disegno a colori diventa un mosaico (23 dicembre 2026): le tessere stanno dentro ogni campitura, seguono i contorni (opus vermiculatum) e, lontano dai bordi, vanno a file
   orizzontali; colore medio del disegno sotto, piccole differenze da tessera a tessera, malta scura fra l'una e l'altra. MO.Arte disegna su due tele (colori e campiture), MO.posa mette le tessere */
var MO={quadri:{}};
MO.dado=function(s){ s=s||1; return function(){ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; };
MO.Arte=function(W,H,fondo){ var T=this; T.W=W; T.H=H; T.n=0; T.sz=9; T.camp=[]; T.c=MO.tela(W,H); T.i=MO.tela(W,H); T.f('M0 0H'+W+'V'+H+'H0Z',fondo||'#d9a93f',{sz:9,oro:1}); };
MO.tela=function(W,H){ var c=document.createElement('canvas'); c.width=W; c.height=H; return c.getContext('2d',{willReadFrequently:true}); };
MO.Arte.prototype={
  segna:function(o){ this.n++; this.camp[this.n]={sz:o.sz||this.sz,oro:o.oro||0,riga:o.riga||0}; var v=this.n; return 'rgb('+((v*37)%251)+','+((v*101)%253)+','+(v%256)+')'; },
  /* f: campitura piena; l: riga di tessere; s: ombra o luce sfumata (solo colore, ritagliata su p) */
  f:function(d,col,o){ o=o||{}; var p=new Path2D(d), k=this.segna(o); this.camp[this.n].k=k; this.c.fillStyle=col; this.c.fill(p); this.i.fillStyle=k; this.i.fill(p); return p; },
  l:function(d,w,col,o){ o=o||{}; o.riga=1; var p=new Path2D(d), k=this.segna(o), T=this; this.camp[this.n].k=k; [[T.c,col],[T.i,k]].forEach(function(q){ q[0].strokeStyle=q[1]; q[0].lineWidth=w; q[0].lineCap=o.cap||'round'; q[0].lineJoin='round'; q[0].stroke(p); }); return p; },
  s:function(p,d,col,sf,al,w){ var c=this.c; c.save(); if(p) c.clip(p); c.filter='blur('+sf+'px)'; c.globalAlpha=al==null?1:al; if(w){ c.strokeStyle=col; c.lineWidth=w; c.lineCap='round'; c.stroke(new Path2D(d)); } else { c.fillStyle=col; c.fill(new Path2D(d)); } c.restore(); },
  t:function(x,y,k,fn,sp,rot){ var T=this; [T.c,T.i].forEach(function(c){ c.save(); c.translate(x,y); if(rot) c.rotate(rot); c.scale(sp?-k:k,k); }); fn(T); [T.c,T.i].forEach(function(c){ c.restore(); }); } };
MO.posa=function(A,o){ o=o||{}; var W=A.W,H=A.H,N=W*H, dC=A.c.getImageData(0,0,W,H).data, dI=A.i.getImageData(0,0,W,H).data, id=new Uint16Array(N), R=MO.dado(o.seme||7), i,j,x,y,k, mappa={};
  for(k=1;k<=A.n;k++){ var m=/(\d+),(\d+),(\d+)/.exec(A.camp[k].k); mappa[(+m[1])*65536+(+m[2])*256+(+m[3])]=k; }
  for(i=0;i<N;i++){ var v=mappa[dI[i*4]*65536+dI[i*4+1]*256+dI[i*4+2]]; id[i]=v||(i%W?id[i-1]:1); }
  for(i=N-2;i>=0;i--){ if(!mappa[dI[i*4]*65536+dI[i*4+1]*256+dI[i*4+2]]&&i%W<W-1&&(i&1)) id[i]=id[i+1]; }
  /* distanza dal bordo della campitura (due passate) e punto di bordo piu' vicino */
  var D=new Float32Array(N).fill(1e6), BX=new Int16Array(N), BY=new Int16Array(N);
  for(y=0;y<H;y++) for(x=0;x<W;x++){ i=y*W+x; if((x&&id[i-1]!==id[i])||(x<W-1&&id[i+1]!==id[i])||(y&&id[i-W]!==id[i])||(y<H-1&&id[i+W]!==id[i])){ D[i]=0; BX[i]=x; BY[i]=y; } }
  function pr(i,x,y,q){ if(D[q]<1e6){ var a=x-BX[q], b=y-BY[q], d=Math.sqrt(a*a+b*b); if(d<D[i]){ D[i]=d; BX[i]=BX[q]; BY[i]=BY[q]; } } }
  for(k=0;k<2;k++){ for(y=0;y<H;y++) for(x=0;x<W;x++){ i=y*W+x; if(x) pr(i,x,y,i-1); if(y){ pr(i,x,y,i-W); if(x) pr(i,x,y,i-W-1); if(x<W-1) pr(i,x,y,i-W+1); } } for(y=H-1;y>=0;y--) for(x=W-1;x>=0;x--){ i=y*W+x; if(x<W-1) pr(i,x,y,i+1); if(y<H-1){ pr(i,x,y,i+W); if(x<W-1) pr(i,x,y,i+W+1); if(x) pr(i,x,y,i+W-1); } } }
  function ang(x,y){ var i=y*W+x, c=A.camp[id[i]], d=D[i]; if(d>c.sz*(c.oro?3.4:7)) return Math.sin(x*.004+y*.002)*.05; var a=0,b=0,q,xx,yy,r=Math.max(2,Math.round(c.sz*.6)); for(yy=-r;yy<=r;yy+=r) for(xx=-r;xx<=r;xx+=r){ var X=x+xx,Y=y+yy; if(X<0||Y<0||X>=W||Y>=H) continue; q=Y*W+X; if(id[q]!==id[i]) continue; var g=Math.atan2(Y-BY[q],X-BX[q]); if(D[q]<.5) continue; a+=Math.cos(4*g); b+=Math.sin(4*g); } return a||b?Math.atan2(b,a)/4:0; }
  /* i semi: una griglia sfalsata per ogni misura, dentro la sua campitura */
  var sx=[],sy=[],sa=[],sk=[],mis={}; for(k=1;k<=A.n;k++) mis[A.camp[k].sz]=1;
  Object.keys(mis).forEach(function(z){ z=+z; var r=0; for(var yy=z*.5;yy<H;yy+=z,r++) for(var xx=(r%2?z:z*.5);xx<W;xx+=z){ var X=Math.min(W-1,Math.round(xx+(R()-.5)*z*.3)), Y=Math.min(H-1,Math.round(yy+(R()-.5)*z*.3)), q=Y*W+X; if(A.camp[id[q]].sz===z){ sx.push(X); sy.push(Y); sk.push(id[q]); sa.push(ang(X,Y)); } } });
  /* campiture minuscole rimaste senza semi */
  var ha=new Uint8Array(A.n+1); sk.forEach(function(q){ ha[q]=1; }); for(i=0;i<N;i++) if(!ha[id[i]]){ ha[id[i]]=1; sx.push(i%W); sy.push(i/W|0); sk.push(id[i]); sa.push(0); }
  var own=new Int32Array(N), G=10, GW=Math.ceil(W/G), GH=Math.ceil(H/G), giri=o.giri||9;
  for(var it=0;it<giri;it++){ var n=sx.length, cel=new Array(GW*GH); for(k=0;k<n;k++){ var c=(sy[k]/G|0)*GW+(sx[k]/G|0); (cel[c]||(cel[c]=[])).push(k); } var ca=sa.map(Math.cos), sn=sa.map(Math.sin), mx=new Float64Array(n), my=new Float64Array(n), mn=new Float64Array(n);
    for(var gy=0;gy<GH;gy++) for(var gx=0;gx<GW;gx++){ var vic=[]; for(j=-1;j<=1;j++) for(k=-1;k<=1;k++){ var a=gx+k,b=gy+j; if(a<0||b<0||a>=GW||b>=GH) continue; var l=cel[b*GW+a]; if(l) for(var q=0;q<l.length;q++) vic.push(l[q]); }
      for(y=gy*G;y<Math.min(H,gy*G+G);y++) for(x=gx*G;x<Math.min(W,gx*G+G);x++){ i=y*W+x; var me=id[i], best=1e9, w=-1; for(q=0;q<vic.length;q++){ var s=vic[q]; if(sk[s]!==me) continue; var dx=x-sx[s], dy=y-sy[s], u=Math.abs(dx*ca[s]+dy*sn[s]), v2=Math.abs(dy*ca[s]-dx*sn[s]), d=u>v2?u+v2*.15:v2+u*.15; if(d<best){ best=d; w=s; } } own[i]=w; if(w>=0){ mx[w]+=x; my[w]+=y; mn[w]++; } } }
    for(k=0;k<n;k++) if(mn[k]){ var nx=mx[k]/mn[k], ny=my[k]/mn[k]; sx[k]=nx; sy[k]=ny; var xi=Math.round(nx), yi=Math.round(ny); if(id[yi*W+xi]===sk[k]) sa[k]=ang(xi,yi); } }
  var n=sx.length, cr=new Float64Array(n), cg=new Float64Array(n), cb=new Float64Array(n), ar=new Float64Array(n), mu=new Float64Array(n), mv=new Float64Array(n); for(i=0;i<N;i++){ k=own[i]; if(k<0) continue; cr[k]+=dC[i*4]; cg[k]+=dC[i*4+1]; cb[k]+=dC[i*4+2]; ar[k]++; }
  var Z=o.z||1, U=MO.tela(W*Z,H*Z); U.scale(Z,Z); U.fillStyle='#3b2a20'; U.fillRect(0,0,W,H); U.globalAlpha=.42; U.drawImage(A.c.canvas,0,0); U.globalAlpha=1;
  if(A.da){ var MA=MO.tela(W,H), md=MA.createImageData(W,H); for(i=0;i<N;i++) if(id[i]>A.da) md.data[i*4+3]=255; MA.putImageData(md,0,0); U.globalCompositeOperation='destination-in'; U.drawImage(MA.canvas,0,0); U.globalCompositeOperation='source-over'; }      // uno strato solo (A.da = numero dell'ultima campitura del fondo): il resto è trasparente
  var ORI=[[232,186,78],[214,163,56],[242,204,104],[201,146,46],[224,175,66],[250,220,132],[188,132,42]];
  for(k=0;k<n;k++){ if(ar[k]<3||A.da&&sk[k]<=A.da) continue; var r=cr[k]/ar[k], g=cg[k]/ar[k], b=cb[k]/ar[k], C=A.camp[sk[k]], f=1+(R()-.5)*(C.oro?.12:.17), z=C.sz;
    if(C.oro){ var h=ORI[Math.floor(R()*7)], L=(r+g+b)/3/150; r=lerpM(r,h[0]*L,.75); g=lerpM(g,h[1]*L,.75); b=lerpM(b,h[2]*L,.75); if(R()<.06){ r+=26; g+=26; b+=30; } }
    r=r*f+(R()-.5)*7; g=g*f+(R()-.5)*7; b=b*f+(R()-.5)*7; var t=Math.min(Math.sqrt(ar[k]),z*1.35)*.5, e=C.riga?Math.min(t,z*.5):t, s1=e*.9, j1=z*.055;
    U.save(); U.translate(sx[k],sy[k]); U.rotate(sa[k]+(R()-.5)*.13); var P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(q){ return [q[0]*s1+(R()-.5)*2*j1,q[1]*s1+(R()-.5)*2*j1]; }); U.beginPath(); P.forEach(function(q,h2){ h2?U.lineTo(q[0],q[1]):U.moveTo(q[0],q[1]); }); U.closePath(); U.fillStyle='rgb('+(r|0)+','+(g|0)+','+(b|0)+')'; U.fill();
    if(z>=5){ U.lineWidth=z*.075; U.strokeStyle='rgba(255,250,225,.26)'; U.beginPath(); U.moveTo(P[3][0],P[3][1]); U.lineTo(P[0][0],P[0][1]); U.lineTo(P[1][0],P[1][1]); U.stroke(); U.strokeStyle='rgba(40,20,10,.22)'; U.beginPath(); U.moveTo(P[1][0],P[1][1]); U.lineTo(P[2][0],P[2][1]); U.lineTo(P[3][0],P[3][1]); U.stroke(); } U.restore(); }
  return {tela:U.canvas,tessere:n}; };
function lerpM(a,b,t){ return a+(b-a)*t; }
