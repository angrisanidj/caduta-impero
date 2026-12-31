# vesti e pose delle persone nelle tre scene delle lettere (384). Fonti: ../fonti-persone.md; colori delle vesti: ipotesi, salvo Ambrogio (mosaico di San Vittore in Ciel d'Oro)
import vesti,posa,umano,bpy,bmesh,cose
from mathutils import Vector,Matrix
LINO=(.62,.55,.43); BIANCO=(.70,.655,.56); PORPORA=(.075,.022,.065); BRUNO=(.17,.088,.040); LANA=(.33,.235,.13)
def _tav(x0,y0,lx,ly,z):
    bpy.ops.mesh.primitive_cube_add(location=(x0,y0,z-.02)); q=bpy.context.object; q.scale=(lx/2,ly/2,.02); q.name='urto tavolo'; q.hide_render=True; vesti.urto(q)
def _sedia(): vesti.mobile('sedile',(.56,.58,.09),(0,1.1,.462),(0,.02,.462)); vesti.mobile('schiena',(.50,.05,.62),(0,1.45,.84),(0,.275,.84))
def _vista(b,polso=.02,piedi=.50,collo=.055,scalzo=.075):
    J=vesti.ossa(b); W=J['hand_l'][0]; E=J['lowerarm_l'][0]; t=(W-E).normalized(); nz=J['neck_01'][0].z
    ny=J['neck_01'][0].y; return lambda p: p.z>nz-collo and abs(p.x)<.14 or p.z>nz-collo-.055 and (p.x*p.x+(p.y-ny)**2)**.5<.125 or (Vector((abs(p.x),p.y,p.z))-W).dot(t)>-polso-.03 and abs(p.x)>.3 or scalzo<p.z<piedi
def _sotto(b,mat):      # veste di sotto aderente a busto, braccia e cosce: da ogni apertura si vede stoffa, mai il vuoto
    J=vesti.ossa(b); nz=J['neck_01'][0].z; o=vesti.aderente(b,'maniche',('lowerarm_l','lowerarm_r','upperarm_l','upperarm_r','clavicle_l','clavicle_r','spine_01','spine_02','spine_03','pelvis','thigh_l','thigh_r'),.007,lambda q:q.z<nz-.050 and (q.z>J['calf_l'][0].z+.08 or abs(q.x)>.3),.25); o.data.materials.append(mat); return o
def simmaco(b,r,sv):      # in casa: tunica stretta sotto, colobio largo a mezze maniche con due strisce sopra
    J=vesti.ossa(b); cz=J['pelvis'][0].z+.10; p=.020 if sv else .0145; _sotto(b,vesti.panno('maniche',BIANCO))
    tu=vesti.tunica(b,'colobio',orlo=.24,manica=.62,spalla=.115,polso=.135,passo=p,cinta=cz,gonfia=.018); tu.data.materials.append(vesti.panno('colobio',BIANCO,strisce=PORPORA)); vesti.cintura(b,cz,(.10,.045,.02)); vesti.calzari(b)
    posa.seduto_scrive(r,tavola=.871); posa.chiavi(r,1,36); vesti.corpo_urto(b); vesti.mobile('tavolo',(.90,1.90,.09),(0,-3.1,.808),(0,-1.225,.808),12,36); _sedia(); vesti.stoffa(tu,fermi=vesti.fermi_tunica(b,cz,manica=.6),peso=.22,piega=.35); return dict(fine=60 if sv else 72,stoffe=[tu],vista=_vista(b),cose=lambda:(cose.tavolette(r),cose.pacchetto(r,(-.46,-.40,.853),24)))
def ambrogio(b,r,sv):      # tunica fino ai piedi, dalmatica chiara con due strisce, penula bruna
    J=vesti.ossa(b); p=.020 if sv else .0145; _sotto(b,vesti.panno('maniche',LINO))
    da=vesti.tunica(b,'dalmatica',orlo=.16,manica=1.,spalla=.10,polso=.105,passo=p,gonfia=.014); da.data.materials.append(vesti.panno('dalmatica',BIANCO,strisce=PORPORA,bande=(PORPORA,[(.405,.418),(.428,.441)]))); pe=vesti.penula(b,'penula',1.0,passo=.028 if sv else .020,corto=.42); pe.data.materials.append(vesti.panno('penula',BRUNO,vario=.16,ruvido=.92)); vesti.calzari(b,col=(.40,.31,.20),suola=(.10,.06,.035))
    posa.seduto_scrive(r,tavola=.871); posa.chiavi(r,1,36); vesti.corpo_urto(b); vesti.mobile('tavolo',(.90,1.90,.09),(0,-3.1,.808),(0,-1.225,.808),12,36); _sedia(); vesti.stoffa(da,fermi=vesti.fermi_tunica(b,None,polso=.35),peso=.22,piega=.35)
    nz=J['neck_01'][0].z; vesti.stoffa(pe,fermi=lambda q:.95 if (q.x**2+(q.y+.02)**2)**.5<.102 else 0.,peso=.34,piega=1.2,spazio=.009); return dict(fine=64 if sv else 80,stoffe=[da,pe],vista=_vista(b),cose=lambda:cose.tavolette(r,scritto=.75))

OCRA=(.43,.27,.095); SCURO=(.050,.038,.045); CINTO=(.30,.030,.024); CELESTE=(.105,.185,.27); ROSSOBRUNO=(.215,.062,.034); VERDEGRIGIO=(.185,.205,.145)      # colori: mosaici di Piazza Armerina (soldati e ufficiali) e tomba di Silistra (padrone e servi), ricerca 31
ROSSO=(.24,.035,.022); AZZURRO=(.055,.115,.17); BIGIO=(.36,.30,.22); ORLO=(.52,.33,.085); VIOLA=(.105,.018,.050)
def _corta(b,nome,col,sv,orlo=.42,cinta=None,**k):      # tunica a maniche lunghe con cintura
    J=vesti.ossa(b); cz=J['pelvis'][0].z+.085 if cinta is None else cinta; p=.020 if sv else .0145; _sotto(b,vesti.panno('maniche '+nome,col,bande=k.get('polsi')))
    t=vesti.tunica(b,nome,orlo=orlo,manica=k.get('manica',.78),spalla=.092,polso=k.get('polso',.080),passo=p,cinta=cz,gonfia=.014); t.data.materials.append(vesti.panno(nome,col,strisce=k.get('strisce'),tondi=k.get('tondi'),orlo=k.get('bordo'))); vesti.cintura(b,cz,k.get('cuoio',(.10,.045,.02))); return t,cz
def _gambe(b,col): o=vesti.aderente(b,'gambali',('calf_l','calf_r','thigh_l','thigh_r'),.006,lambda q:.075<q.z<.70); o.data.materials.append(vesti.panno('gambali',col)); return o
def _cade(t,b,cz,**k): vesti.stoffa(t,fermi=vesti.fermi_tunica(b,cz,dietro=k.pop('dietro',False),manica=.7),peso=.22,piega=.35,**k)
def servo(b,r,sv):      # porta i rotoli sull'avambraccio sinistro
    t,cz=_corta(b,'tunica',CELESTE,sv,orlo=.30); vesti.calzari(b); posa.in_piedi(r); posa.capo(r,10,6)
    posa.braccio(r,'l',(.055,-.275,1.115),(.9,.3,-.6),(-1,-.25,.12),(0,.25,1),(16,20,24,28),12); posa.braccio(r,'r',(-.13,-.255,1.205),(-.9,.3,-.55),(.95,-.25,-.1),(.05,.45,-1),(14,16,20,24),14)
    posa.chiavi(r,1,30); vesti.corpo_urto(b); _cade(t,b,cz)
    def in_mano(): 
        for y,z in ((-.215,1.172),(-.262,1.172),(-.238,1.213)): cose.rotolo(r,(.27,y+.055,z),(-.065,y-.045,z+.012),.0235)
    return dict(fine=52 if sv else 66,stoffe=[t],vista=_vista(b),cose=in_mano)
def diacono(b,r,sv):      # tunica chiara lunga, nessun paramento; due codici contro il petto
    t,cz=_corta(b,'tunica',BIANCO,sv,orlo=.14); vesti.calzari(b); posa.in_piedi(r); posa.capo(r,6,-8)
    posa.braccio(r,'l',(.17,-.255,1.10),(.9,.35,-.5),(-.85,-.10,.42),(.1,1,0),(10,10,12,14),20); posa.braccio(r,'r',(-.17,-.262,1.045),(-.9,.35,-.5),(.90,-.10,.22),(-.1,1,0),(10,10,12,14),20)
    posa.chiavi(r,1,30); vesti.corpo_urto(b); _cade(t,b,cz)
    def in_mano(): cose.codice(r,(.0,-.205,1.185),(.225,.052,.295),(-9,0,-3)); cose.codice(r,(.012,-.258,1.150),(.205,.046,.265),(-9,0,4),(.055,.075,.050))
    return dict(fine=52 if sv else 66,stoffe=[t],vista=_vista(b),cose=in_mano)
def valentiniano(b,r,sv):      # tredici anni circa. Dal missorio di Teodosio del 388 (guardato ingrandito il 31 dicembre 2026, il giovane imperatore di destra): seduto senza schienale, clamide lunga alle caviglie con fibula, destra alzata davanti al petto, globo nella sinistra, diadema di perle
    J=vesti.ossa(b); k=J['neck_01'][0].z/1.492; t,cz=_corta(b,'tunica',BIANCO,sv,orlo=.20*k,tondi=(VIOLA,[(.105,.40*k,.050)]),bordo=(ORLO,.20*k,.235*k),polsi=(ORLO,[(.425*k,.448*k)]),cuoio=(.40,.24,.07)); _gambe(b,(.20,.075,.085)); vesti.calzari(b,col=(.26,.022,.028),suola=(.10,.03,.02))
    c=vesti.clamide(b,'clamide',1.30*k,passo=.028 if sv else .020); c.data.materials.append(vesti.panno('clamide',VIOLA,vario=.14,lucido=.06,ruvido=.82)); posa.seduto(r,.41); posa.capo(r,2,10); S=J['upperarm_l'][0]
    posa.braccio(r,'r',(-.075*k,-.33*k,.41+.43*k),(-1,.15,-.6),(.35,-.25,1),(.05,-1,.10),(8,6,22,30),12); posa.braccio(r,'l',(.235*k,-.36*k,.41+.27*k),(1,.35,-.5),(.10,-1,.05),(0,.05,1),(16,18,22,26),20)
    posa.chiavi(r,1,34); vesti.corpo_urto(b); vesti.mobile('trono',(1.16,.58,.40),(0,1.3,.21),(0,.07,.21)); _cade(t,b,cz,dietro=True); n0=J['neck_01'][0]; vesti.stoffa(c,fermi=lambda q:.95 if (q.x**2+(q.y-n0.y+.02)**2)**.5<.108 else 0.,peso=.30,piega=.9,spazio=.009)
    def in_mano(): p=vesti.appoggio(b,c,Vector((-.115*k,-.4,0)),'neck_01',-.075*k); cose.fibula(r,p+Vector((0,-.010,0)),(-.25,-1,.25)); cose.diadema(r,b,vesti.giro_testa(b,.60)); m=vesti.palmo(r,'l'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=.068,matrix=Matrix.Translation(m+Vector((0,-.015,.076)))); cose._me('globo',bm,vesti.panno('globo',(.23,.36,.52),vario=.12,lucido=.2,ruvido=.4),r)
    return dict(fine=60 if sv else 84,stoffe=[t,c],vista=_vista(b),cose=in_mano)
def _guardia(campo,mantello,gira):
    def f(b,r,sv):
        t,cz=_corta(b,'tunica',BIANCO,sv,orlo=.46,tondi=(SCURO,[(.125,.60,.052)]),polsi=(SCURO,[(.425,.447)]),cuoio=CINTO); _gambe(b,(.235,.225,.205)); vesti.calzari(b,alte=.135,col=(.155,.115,.080))
        c=vesti.clamide(b,'mantello',.98,passo=.028 if sv else .020); c.data.materials.append(vesti.panno('mantello',mantello,vario=.16,ruvido=.9)); posa.in_piedi(r); posa.capo(r,0,gira)
        posa.braccio(r,'r',(-.40,-.235,1.235),(-.8,.5,-.8),(.10,-.9,.42),(1,.05,.1),(52,56,60,62),42); posa.braccio(r,'l',(.36,-.20,1.13),(.8,.7,-.5),(-.05,-1,-.10),(0,0,-1),(26,28,30,32),26)
        posa.chiavi(r,1,32); vesti.corpo_urto(b); _cade(t,b,cz); n0=vesti.ossa(b)['neck_01'][0]; vesti.stoffa(c,fermi=lambda q:.95 if (q.x**2+(q.y-n0.y+.02)**2)**.5<.108 else 0.,peso=.32,piega=1.,spazio=.009)
        def in_mano():
            import mathutils; p=vesti.appoggio(b,c,Vector((-.115,-.4,0)),'neck_01',-.075); cose.fibula(r,p+Vector((0,-.010,0)),(-.25,-1,.25),.85,False); q=vesti.palmo(r,'r'); cose.lancia(r,q.x,q.y,2.02); cose.scudo(r,(.33,-.355,.553),8,campo=campo)
            cose.anello(r,mathutils.Matrix.Translation((0,n0.y-.030,n0.z-.012))@mathutils.Matrix.Rotation(.42,4,'X'),.083,.088,.0062,cose.ORO(),nome='torques')
        return dict(fine=58 if sv else 74,stoffe=[t,c],vista=_vista(b),cose=in_mano)
    return f
def messo_simmaco(b,r,sv):      # funzionario: tunica, gambali e clamide, un poco chino; offre la relazione sulle due palme (il velo sulle mani si impigliava nel mantello: tolto)
    t,cz=_corta(b,'tunica',BIANCO,sv,orlo=.40,tondi=(PORPORA,[(.125,.56,.052)]),polsi=(PORPORA,[(.425,.447)]),cuoio=CINTO); _gambe(b,(.225,.200,.170)); vesti.calzari(b,alte=.135); c=vesti.clamide(b,'clamide',1.0,passo=.028 if sv else .020); c.data.materials.append(vesti.panno('clamide',ROSSOBRUNO,vario=.12)); posa.in_piedi(r); posa.busto(r,8); posa.capo(r,9)
    for l,s in (('l',1),('r',-1)): posa.braccio(r,l,(s*.125,-.40,1.10),(s*.8,.4,-.7),(-s*.18,-1,.06),(0,.05,1),(12,13,15,17),10)
    posa.chiavi(r,1,34); vesti.corpo_urto(b); _cade(t,b,cz); n0=vesti.ossa(b)['neck_01'][0]; vesti.stoffa(c,fermi=lambda q:.95 if (q.x**2+(q.y-n0.y+.02)**2)**.5<.108 else 0.,peso=.32,piega=1.,spazio=.009)
    def in_mano(): p=vesti.appoggio(b,c,Vector((-.115,-.6,0)),'neck_01',-.075); cose.fibula(r,p+Vector((0,-.010,0)),(-.25,-1,.25),.85,False); p,q=vesti.palmo(r,'r'),vesti.palmo(r,'l'); d=(q-p).normalized(); u=Vector((0,0,.006)); cose.rotolo(r,p-d*.070+u,q+d*.070+u,.025)
    return dict(fine=60 if sv else 78,stoffe=[t,c],vista=_vista(b),cose=in_mano)
def messo_ambrogio(b,r,sv):      # tunica chiara e penula
    t,cz=_corta(b,'tunica',BIANCO,sv,orlo=.20); vesti.calzari(b); pe=vesti.penula(b,'penula',.92,passo=.028 if sv else .020,corto=.30); pe.data.materials.append(vesti.panno('penula',LANA,vario=.16,ruvido=.92)); posa.in_piedi(r); posa.busto(r,4); posa.capo(r,4)
    posa.braccio(r,'r',(-.10,-.40,1.13),(-.8,.4,-.7),(.35,-1,.12),(.3,.1,1),(34,38,42,46),26); posa.braccio(r,'l',(.12,-.385,1.10),(.8,.4,-.7),(-.45,-1,.10),(-.2,.1,1),(30,34,38,42),24)
    posa.chiavi(r,1,32); vesti.corpo_urto(b); _cade(t,b,cz); vesti.stoffa(pe,fermi=lambda q:.95 if (q.x**2+(q.y+.02)**2)**.5<.102 else 0.,peso=.34,piega=1.2,spazio=.009)
    def in_mano(): p,q=vesti.palmo(r,'r'),vesti.palmo(r,'l'); d=(q-p).normalized(); cose.rotolo(r,p-d*.075,q+d*.075,.023)
    return dict(fine=64 if sv else 82,stoffe=[t,pe],vista=_vista(b),cose=in_mano)
PERSONE=dict(simmaco=simmaco,ambrogio=ambrogio,servo=servo,diacono=diacono,valentiniano=valentiniano,guardia1=_guardia(VERDEGRIGIO,OCRA,-8),guardia2=_guardia((.165,.190,.150),(.40,.245,.080),8),messo1=messo_simmaco,messo2=messo_ambrogio)
