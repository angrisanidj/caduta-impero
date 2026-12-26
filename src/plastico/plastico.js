/* Il plastico delle infografiche: solidi semplici illuminati da molte direzioni (sole e cielo sommati), ripresi con una camera senza prospettiva.
   Serve a preparare le tavole di img/infografiche/plastico/ (vedi scatta.mjs). Non va in pagina: in pagina vanno solo le immagini.
   Misure in metri. x verso destra, y in alto, z verso chi guarda. La proiezione e' la stessa del disegno: destra = s*x, giu' = s*(z*.743 - y*.669). */
(function(){
var SE=.743145, CE=.669131, T=THREE;
/* numeri a caso ripetibili */
function dado(seme){ var s=seme>>>0||1; return function(){ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function tinta(c){ var k=new T.Color(c); k.convertSRGBToLinear(); return [k.r,k.g,k.b]; }
var memo={}; function T3(c){ return Array.isArray(c)?c:(memo[c]||(memo[c]=tinta(c))); }
/* raccoglitore di triangoli: tipo 0 liscio, 1 conci di pietra, 2 mattoni, 3 prato e terra, 4 tegole, 5 acqua, 6 legno, 7 cocciopesto e calcestruzzo, 8 fasciame di nave, 9 mare aperto */
function Solidi(){ this.p=[]; this.n=[]; this.c=[]; this.t=[]; this.tipo=0; this.varia=0; this.R=dado(7); }
Solidi.prototype={
  tri:function(a,b,c,col){ col=T3(col); var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2], nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, l=Math.hypot(nx,ny,nz)||1;
    this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); for(var i=0;i<3;i++){ this.n.push(nx/l,ny/l,nz/l); this.c.push(col[0],col[1],col[2]); this.t.push(this.tipo); } return this; },
  quad:function(a,b,c,d,col){ return this.tri(a,b,c,col).tri(a,c,d,col); },
  tono:function(col,q){ col=T3(col); var f=1+(this.R()-.5)*(q||.12); return [col[0]*f,col[1]*f,col[2]*f]; },
  geo:function(g,m,col){ col=T3(col); g=g.index?g.toNonIndexed():g; var P=g.attributes.position, N=g.attributes.normal, v=new T.Vector3(), nm=new T.Matrix3().getNormalMatrix(m||new T.Matrix4());
    for(var i=0;i<P.count;i++){ v.fromBufferAttribute(P,i); if(m) v.applyMatrix4(m); this.p.push(v.x,v.y,v.z); v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize(); this.n.push(v.x,v.y,v.z); this.c.push(col[0],col[1],col[2]); this.t.push(this.tipo); }
    if(PL.dritto&&m&&m.determinant()<0){ var L=this.p.length; for(i=L-P.count*3;i<L;i+=9) for(var j=0;j<3;j++) [this.p,this.n,this.c].forEach(function(q){ var w=q[i+3+j]; q[i+3+j]=q[i+6+j]; q[i+6+j]=w; }); }      // una matrice che specchia rovescia il verso dei triangoli e la faccia restava in ombra: con PL.dritto torna a posto
    return this; },
  /* scatola: centro della base, misure, giro attorno alla verticale */
  scatola:function(x,y,z,sx,sy,sz,ry,col){ var c=Math.cos(ry||0), s=Math.sin(ry||0), hx=sx/2, hz=sz/2; function q(a,b,h){ return [x+a*c+b*s,y+h,z-a*s+b*c]; }
    var A=q(-hx,-hz,0),B=q(hx,-hz,0),C=q(hx,hz,0),D=q(-hx,hz,0),E=q(-hx,-hz,sy),F=q(hx,-hz,sy),G=q(hx,hz,sy),H=q(-hx,hz,sy);
    return this.quad(E,H,G,F,col).quad(D,C,G,H,col).quad(B,A,E,F,col).quad(A,D,H,E,col).quad(C,B,F,G,col); },
  cilindro:function(x,y,z,r,h,col,n,rt){ n=n||8; rt=rt==null?r:rt; for(var i=0;i<n;i++){ var a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n, A=[x+r*Math.cos(a),y,z+r*Math.sin(a)],B=[x+r*Math.cos(b),y,z+r*Math.sin(b)],C=[x+rt*Math.cos(b),y+h,z+rt*Math.sin(b)],D=[x+rt*Math.cos(a),y+h,z+rt*Math.sin(a)]; this.quad(A,D,C,B,col); if(rt>0) this.tri([x,y+h,z],C,D,col); } return this; },
  /* tetto a due falde: centro della gronda, lungo sx, largo sz */
  tetto:function(x,y,z,sx,sz,h,ry,col,muro,sporto){ var c=Math.cos(ry||0), s=Math.sin(ry||0), o=sporto==null?.5:sporto, hx=sx/2, hz=sz/2; function q(a,b,g){ return [x+a*c+b*s,y+g,z-a*s+b*c]; } var tp=this.tipo, k=h/hz*o;
    this.tipo=4; this.quad(q(-hx-o,hz+o,-k),q(hx+o,hz+o,-k),q(hx+o,0,h),q(-hx-o,0,h),col).quad(q(hx+o,-hz-o,-k),q(-hx-o,-hz-o,-k),q(-hx-o,0,h),q(hx+o,0,h),col); this.tipo=tp;
    if(muro) this.tri(q(-hx,-hz,0),q(-hx,hz,0),q(-hx,0,h),muro).tri(q(hx,hz,0),q(hx,-hz,0),q(hx,0,h),muro); return this; },
  /* pannello di muro con vani. P0,P1 piede dei due capi; vani [{u,w,b,h,arco}]; prof>0 verso «dentro» (vettore [dx,dz]) ; cima: elenco di quote per un orlo rotto */
  pannello:function(P0,P1,y0,y1,vani,prof,dentro,col,cima){ var dx=P1[0]-P0[0],dz=P1[1]-P0[1],L=Math.hypot(dx,dz),f=new T.Shape(); f.moveTo(0,0); f.lineTo(L,0);
    if(cima){ for(var i=cima.length-1;i>=0;i--) f.lineTo(L*i/(cima.length-1),Math.max(.05,cima[i]-y0)); } else { f.lineTo(L,y1-y0); f.lineTo(0,y1-y0); } f.lineTo(0,0);
    (vani||[]).forEach(function(v){ var h=new T.Path(), a=v.u-v.w/2,b=v.u+v.w/2, r=v.arco?v.w/2:0; if(cima){ var t=Math.min.apply(null,cima)-y0; if(v.b+v.h>t-.3) return; }
      h.moveTo(a,v.b); h.lineTo(b,v.b); h.lineTo(b,v.b+v.h-r); if(r) h.absarc(v.u,v.b+v.h-r,r,0,Math.PI,false); else h.lineTo(a,v.b+v.h); h.lineTo(a,v.b); f.holes.push(h); });
    var g=new T.ExtrudeGeometry(f,{depth:prof,bevelEnabled:false,curveSegments:7}), m=new T.Matrix4(), q=Math.hypot(dentro[0],dentro[1])||1;
    m.set(dx/L,0,dentro[0]/q,P0[0], 0,1,0,y0, dz/L,0,dentro[1]/q,P0[1], 0,0,0,1); return this.geo(g,m,col); },
  /* il terreno (tipo 3, facce verso l'alto) è fatto a riquadri: colori e normali si fondono nei vertici che combaciano, se no si vede una scacchiera */
  liscia:function(){ var m={}, t=this.t, p=this.p, n=this.n, c=this.c, i, k, q; for(i=0;i<t.length;i++) if(t[i]===3&&n[i*3+1]>(PL.grana?.35:.9)){ k=Math.round(p[i*3]*200)+'_'+Math.round(p[i*3+1]*200)+'_'+Math.round(p[i*3+2]*200); q=m[k]||(m[k]=[0,0,0,0,0,0,0]); for(var j=0;j<3;j++){ q[j]+=c[i*3+j]; q[3+j]+=n[i*3+j]; } q[6]++; }
    for(i=0;i<t.length;i++) if(t[i]===3&&n[i*3+1]>(PL.grana?.35:.9)){ q=m[Math.round(p[i*3]*200)+'_'+Math.round(p[i*3+1]*200)+'_'+Math.round(p[i*3+2]*200)]; var l=Math.hypot(q[3],q[4],q[5])||1; for(j=0;j<3;j++){ c[i*3+j]=q[j]/q[6]; n[i*3+j]=q[3+j]/l; } } },
  maglia:function(mat){ this.liscia(); var g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(this.p,3)); g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3)); g.setAttribute('color',new T.Float32BufferAttribute(this.c,3)); g.setAttribute('tipo',new T.Float32BufferAttribute(this.t,1)); var m=new T.Mesh(g,mat||materia()); m.castShadow=m.receiveShadow=true; m.frustumCulled=false; return m; }
};
var MAT=null;
function materia(){ if(MAT) return MAT; MAT=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}); MAT.shadowSide=T.DoubleSide;
  MAT.onBeforeCompile=function(s){
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float tipo; varying float vT; varying vec3 vP; varying vec3 vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=tipo; vP=position; vN=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vT; varying vec3 vP; varying vec3 vN;
float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float r3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 posa(vec2 q,float lu,float al,float giunto,float amp,vec3 c){ float r=floor(q.y/al); float u=q.x/lu+.5*mod(r,2.)+.23*h3(vec3(r,3.,1.)); vec2 k=vec2(floor(u),r); float t=h3(vec3(k,5.)); vec2 g=vec2(fract(u)*lu,fract(q.y/al)*al); float d=min(min(g.x,lu-g.x),min(g.y,al-g.y)); return c*(1.+amp*(t-.5))*mix(MALTA,1.,smoothstep(giunto*.3,giunto,d)); }`)
    .replace('#include <color_fragment>',`#include <color_fragment>
{ vec3 c=diffuseColor.rgb; vec3 n=normalize(vN); float su=step(.75,abs(n.y)); vec2 t=su>.5?vP.xz:vec2(dot(vP,normalize(cross(vec3(0,1,0),n+vec3(1e-4)))),vP.y);
  float m=r3(vP*.35), f=r3(vP*2.3), g=r3(vP*.06);
  if(vT<.5){ c*=.94+.12*m; }
  else if(vT<1.5){ c=posa(t,SCALA*PIETRA*2.1,SCALA*PIETRA*.95,SCALA*PIETRA*.16,.2,c); c*=.86+.2*m+.1*f; }
  else if(vT<2.5){ c=posa(t,SCALA*1.5,SCALA*.55,SCALA*.13,.3,c); c*=.84+.22*m+.1*f; }
  else if(vT<3.5){ float f2=r3(vP*8.5), f3=r3(vP*27.); c*=.76+.24*g+.18*m+.12*f+.1*f2+.09*f3; c*=1.-.2*smoothstep(.8,.93,r3(vP*5.3+7.))*su; }
  else if(vT<4.5){ float q=abs(fract(t.x/(SCALA*TEGOLA*.9))-.5)*2.; c*=.72+.42*q; c*=.88+.24*r3(vec3(floor(t.x/(SCALA*TEGOLA*.9)),floor((su>.5?vP.z:vP.y)/(SCALA*TEGOLA*1.1)),2.)); }
  else if(vT<5.5){ float o=r3(vec3(vP.x*.35,vP.z*1.1,1.)); c*=.86+.3*o; c+=vec3(.16,.2,.2)*smoothstep(.72,.9,r3(vec3(vP.x*.8,vP.z*3.2,4.))); }
  else if(vT<6.5){ c*=.8+.3*r3(vec3(vP.x*3.,vP.y*3.,vP.z*3.)); }
  else if(vT<7.5){ c*=.76+.3*m+.22*f; }
  else if(vT<8.5){ float q=fract(vP.y/.3), a=floor(vP.y/.3), u=vP.x*.5+vP.z*.5; c*=.84+.26*r3(vec3(u*1.1,a*3.1,vP.z*.4))+.12*(r3(vec3(u*9.,vP.y*3.,a))-.5); c*=mix(.62,1.,smoothstep(0.,.14,q)*smoothstep(1.,.9,q)); }
  else if(vT>9.5){ /* 10: l'acqua dell'arena (naumachia): bassa, chiara sull'orlo, coi riflessi del podio e del pubblico presso la riva di fondo; misure dell'arena 43 x 27 */
    float e=length(vec2(vP.x/43.,vP.z/27.)); vec2 q=vec2(vP.x,vP.z*1.12); q+=2.4*vec2(r3(vec3(q*.21,3.))-.5,r3(vec3(q*.21,9.))-.5);
    float a=r3(vec3(q*.5,1.)), b=r3(vec3(q*1.15+4.,2.)), h=r3(vec3(q*2.6,6.)), l=r3(vec3(q*.085,5.)), riva=smoothstep(.62,1.,e);
    float cr=pow(1.-abs(2.*a-1.),5.)*.6+pow(1.-abs(2.*b-1.),6.)*.4;
    c=mix(vec3(.030,.165,.190),vec3(.125,.370,.350),clamp(riva*.75+l*.45,0.,1.)); c+=vec3(.085,.165,.150)*cr*(.45+.55*riva); c*=.9+.14*h+.06*b;
    float zr=-27.*sqrt(max(0.,1.-vP.x*vP.x/1849.)), s=vP.z-zr+(a-.5)*2.6+(b-.5)*1.5;
    float pod=1.-smoothstep(3.4,5.2,s), ge=smoothstep(3.4,5.2,s)*(1.-smoothstep(8.,25.,s));
    c=mix(c,vec3(.56,.50,.38),pod*.40); c=mix(c,vec3(.40,.36,.28)*(.7+.6*r3(vec3(vP.x*1.5,s*.45,7.))),ge*.30);
    c*=1.-.30*smoothstep(.972,1.,e); }
  else { float a=r3(vec3(vP.x*1.9+vP.z*.5,2.,vP.z*2.6-vP.x*.6)), b=r3(vec3(vP.x*5.+vP.z,5.,vP.z*7.-vP.x*2.)); c*=.86+.2*a+.12*b; c+=vec3(.13,.2,.2)*smoothstep(.7,.92,b)*smoothstep(.45,.75,a)*.55; }
  if(GRANA>.5&&vT>.5&&vT<7.5&&(vT<2.5||(vT>3.5&&vT<4.5)||vT>5.5)){ float a=r3(vP*vec3(11.,13.,11.)), b=r3(vP*34.); c*=.84+.2*a+.12*b; c=mix(c,c*vec3(1.04,1.,.9),smoothstep(.55,.8,r3(vP*1.7))); }
  diffuseColor.rgb=c; }`).replace('#include <dithering_fragment>',window.PL.soloAcqua?'#include <dithering_fragment>\n gl_FragColor=vec4(vec3(step(4.5,vT)*step(vT,5.5)),1.);':'#include <dithering_fragment>')      // PL.soloAcqua: la maschera dell'acqua di una scena, bianca dove si vede l'acqua (acquedotti, 25 dicembre 2026)
    .replace(/PIETRA/g,(window.PL.pietra||1).toFixed(3)).replace(/TEGOLA/g,(window.PL.tegola||1).toFixed(3)).replace(/MALTA/g,(window.PL.malta||.74).toFixed(3)).replace(/SCALA/g,(window.PL.scala||1).toFixed(3)).replace(/GRANA/g,(window.PL.grana?1:0).toFixed(1)); };
  return MAT; }
/* vista in prospettiva per le vedute ad altezza d'occhi (domus.js): vista.p = {x,y,z del visitatore, che guarda verso -z senza inclinarsi; fov orizzontale in gradi; oriz = altezza dell'orizzonte, frazione dall'alto} */
function prosp(p,L,A){ var vf=2*Math.atan(Math.tan(p.fov*Math.PI/360)*A/L)*180/Math.PI, c=new T.PerspectiveCamera(vf,L/A,.05,400); c.position.set(p.x,p.y,p.z); c.up.set(0,1,0); c.lookAt(p.x,p.y,p.z-10); c.setViewOffset(L,A,0,(.5-p.oriz)*A,L,A); return c; }
/* la ripresa: vista {cx,cz,w}, tela LxA; campioni di luce; torna un canvas con la trasparenza */
function scatta(gruppo,vista,L,A,o){ o=o||{}; var N=o.n||120, r=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true}); r.setSize(L,A); r.shadowMap.enabled=true; r.shadowMap.type=T.PCFShadowMap; r.setClearColor(0,0); r.outputEncoding=T.LinearEncoding;
  var sc=new T.Scene(); sc.add(gruppo); var mez=vista.w/2, alt=mez*A/L, cam=new T.OrthographicCamera(-mez,mez,alt,-alt,1,Math.max(4000,(vista.D||0)*3)), D=vista.D||1500, yy=vista.y||0, EL=(vista.el==null?48:vista.el)*Math.PI/180, SE=Math.sin(EL), CE=Math.cos(EL);
  if(vista.p){ cam=prosp(vista.p,L,A); cam.updateMatrixWorld(); }      // in prospettiva col punto di fuga spostato: vista.p (interno della domus)
  else if(vista.fov){ cam=new T.PerspectiveCamera(vista.fov,L/A,vista.vicino||1,vista.lontano||6000); cam.position.fromArray(vista.da); cam.up.set(0,1,0); cam.lookAt(vista.a[0],vista.a[1],vista.a[2]); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); }      // in prospettiva: vista.da, vista.a, vista.fov (Vallo di Adriano, 25 dicembre 2026)
  else { cam.position.set(vista.cx,yy+D*SE,vista.cz+D*CE); cam.up.set(0,1,0); cam.lookAt(vista.cx,yy,vista.cz); cam.updateMatrixWorld(); }
  if(o.punti) console.log('PUNTI '+JSON.stringify(o.punti.map(function(q){ var u=new T.Vector3(q[0],q[1],q[2]).project(cam); return [+((u.x+1)/2).toFixed(4),+((1-u.y)/2).toFixed(4)].concat(q.slice(3)); })));      // dove cadono sulla tavola certi punti del plastico (x, y in frazioni; il resto passa com'e')
  /* con y=yy il centro cade al punto (cx,cz) alla quota yy */
  var amb=new T.HemisphereLight(0xfff4e2,0xcaa57a,1); sc.add(amb); var luce=new T.DirectionalLight(0xffffff,1), rag=o.raggio||vista.w*.75; luce.castShadow=true; luce.shadow.mapSize.set(o.ombra||3072,o.ombra||3072); var k=luce.shadow.camera; k.left=k.bottom=-rag; k.right=k.top=rag; k.near=1; k.far=rag*6; luce.shadow.bias=-.0006; luce.shadow.normalBias=(o.nb==null?.25:o.nb); luce.target.position.set(vista.cx,0,vista.cz); sc.add(luce); sc.add(luce.target);
  if(o.ombraterra){ var ot=new T.Mesh(new T.PlaneGeometry(4000,4000),new T.ShadowMaterial({opacity:o.ombraterra})); ot.rotation.x=-Math.PI/2; ot.receiveShadow=true; sc.add(ot); }
  (o.fuochi||[]).forEach(function(f){ var pl0=new T.PointLight(new T.Color(f.col||'#ff9a3c'),f.f||2,f.d||30,1.6); pl0.position.set(f.x,f.y,f.z); sc.add(pl0); });      // luci di fiamma, senza ombra
  var op={type:T.FloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,format:T.RGBAFormat}, U=new T.WebGLRenderTarget(L,A,op), S=[new T.WebGLRenderTarget(L,A,op),new T.WebGLRenderTarget(L,A,op)], c2=new T.OrthographicCamera(-1,1,1,-1,0,1), pl=new T.PlaneGeometry(2,2);
  var som=new T.ShaderMaterial({uniforms:{a:{value:null},b:{value:null}},vertexShader:'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',fragmentShader:'varying vec2 u; uniform sampler2D a,b; void main(){ gl_FragColor=texture2D(a,u)+texture2D(b,u); }',depthTest:false,depthWrite:false,blending:T.NoBlending}), qs=new T.Scene(); qs.add(new T.Mesh(pl,som));
  r.setRenderTarget(S[0]); r.clear(); var R=dado(o.seme||11), sole=new T.Vector3().fromArray(o.sole||[-.62,.78,.46]).normalize(), Ns=Math.round(N*.4), d=new T.Vector3(), IS=o.isole==null?1.55:o.isole, IC=o.icielo==null?1.75:o.icielo;
  for(var i=0;i<N;i++){ if(i<Ns){ d.copy(sole).add(new T.Vector3(R()-.5,R()-.5,R()-.5).multiplyScalar(.07)).normalize(); if(o.csole) luce.color.setRGB(o.csole[0],o.csole[1],o.csole[2]); else luce.color.setRGB(1,.93,.8); luce.intensity=IS*N/Ns; }
    else { var y=(i-Ns+.5)/(N-Ns), a=i*2.399963, q=Math.sqrt(1-y*y); d.set(q*Math.cos(a),Math.max(y,.03),q*Math.sin(a)); if(o.ccielo) luce.color.setRGB(o.ccielo[0],o.ccielo[1],o.ccielo[2]); else luce.color.setRGB(.9,.96,1.06); luce.intensity=IC*N/(N-Ns)*.62; }
    amb.intensity=o.amb==null?.2:o.amb; luce.position.set(vista.cx,0,vista.cz).addScaledVector(d,rag*3); cam.setViewOffset(L,A,(R()-.5)*1.15,(R()-.5)*1.15+(vista.p?(.5-vista.p.oriz)*A:0),L,A); r.setRenderTarget(U); r.clear(); r.render(sc,cam); som.uniforms.a.value=S[i%2].texture; som.uniforms.b.value=U.texture; r.setRenderTarget(S[(i+1)%2]); r.render(qs,c2); }
  var fin=new T.ShaderMaterial({uniforms:{a:{value:S[N%2].texture},k:{value:1/N},e:{value:o.espo||1}},vertexShader:som.vertexShader,fragmentShader:'varying vec2 u; uniform sampler2D a; uniform float k,e; void main(){ vec4 c=texture2D(a,u)*k; float al=clamp(c.a,0.,1.); vec3 x=al>0.?c.rgb/al*e:vec3(0.); x=x*(1.+x*.1)/(1.+x*.42); x=pow(clamp(x,0.,1.),vec3(1./2.2)); gl_FragColor=vec4(x,al); }',depthTest:false,depthWrite:false,blending:T.NoBlending}); qs.children[0].material=fin; r.setRenderTarget(null); r.setClearColor(0,0); r.clear(); r.render(qs,c2);
  var G=r.getContext(), px=new Uint8Array(L*A*4); G.readPixels(0,0,L,A,G.RGBA,G.UNSIGNED_BYTE,px); var cv=document.createElement('canvas'); cv.width=L; cv.height=A; var g=cv.getContext('2d'), im=g.createImageData(L,A), vel=o.velo;
  for(var yq=0;yq<A;yq++) for(var xq=0;xq<L;xq++){ var s0=((A-1-yq)*L+xq)*4, d0=(yq*L+xq)*4, al=px[s0+3]; if(vel){ var ex=Math.min(xq,L-1-xq)/(L*vel), ey=Math.min(yq,A-1-yq)/(A*vel), w=Math.min(1,ex)*Math.min(1,ey); w=w*w*(3-2*w); al*=w; } im.data[d0]=px[s0]; im.data[d0+1]=px[s0+1]; im.data[d0+2]=px[s0+2]; im.data[d0+3]=al; }
  g.putImageData(im,0,0); if(o.dopo) cv=o.dopo(cv,r,sc,cam,L,A)||cv; U.dispose(); S[0].dispose(); S[1].dispose(); r.dispose(); r.forceContextLoss(); MAT=null; return cv; }
window.PL={Solidi:Solidi,dado:dado,materia:materia,scatta:scatta,SE:SE,CE:CE,scala:1,opere:{}};
})();
