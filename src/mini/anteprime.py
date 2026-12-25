# -*- coding: utf-8 -*-
# Le anteprime delle 28 infografiche, un modello solo (approvato dall'utente il 25 dicembre 2026): un soggetto solo, disegnato a tinte piatte, dentro un tondo; il colore del tondo dice il tema, il cartiglio l'anno
import io, math, os, sys
BR='#4f332a'; PI='#f1e0bd'; PO='#dcc296'; TE='#bd5c42'; TS='#96432f'; MA='#cf9068'; MS='#b0714c'; BU='#5b3427'; OR='#e2b44c'; OS='#c08d2b'; VI='#792537'
TINTE={'citta':('#c3dad6','#9dbdb6'),'guerra':('#efc3a4','#d99f7b'),'oro':('#f2dd9f','#dcbf70'),'fede':('#d9c6dc','#bda4c2')}
def P(d,f='none',w=5,s=BR,x=''): return '<path d="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round" stroke-linecap="round" %s/>'%(d,f,s if w else 'none',w,x)
def R(x,y,w,h,f,sw=5,s=BR,x2=''): return '<rect x="%s" y="%s" width="%s" height="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round" %s/>'%(x,y,w,h,f,s if sw else 'none',sw,x2)
def C(x,y,r,f,w=5,s=BR): return '<circle cx="%s" cy="%s" r="%s" fill="%s" stroke="%s" stroke-width="%s"/>'%(x,y,r,f,s if w else 'none',w)
def arco(x,y,w,h,f=BU,sw=3.5): r=w/2; return P('M%s %sV%sA%s %s 0 0 1 %s %sV%sZ'%(x,y,y-h+r,r,r,x+w,y-h+r,y),f,sw)
def onde(y,c='#6fa5a6',n=6): return ''.join(P('M%s %sq12 -9 24 0t24 0'%(150+i*62+(k%2)*30,y+k*17),'none',4,'#e8f3f0','opacity=".85"') for k in range(3) for i in range(n))
def merli(x,y,n,p=17,w=10,h=13,f=MA): return ''.join(R(x+i*p,y-h,w,h,f,4) for i in range(n))
E={}
# --- insula
def abitare():
    s=P('M392 110L440 132V330H392Z',MS)+R(212,110,180,220,MA)
    s+=P('M198 112L222 78H382L406 112Z',TE)+P('M406 112L382 78L430 96L452 134Z',TS)
    for i in range(6): s+=P('M%s 84L%s 108'%(238+i*27,228+i*31),'none',3,TS)
    for r_ in range(3):
        for i in range(4): s+=R(230+i*41,128+r_*44,21,27,BU,3.5)
    s+=R(222,206,160,8,PI,3.5)
    for i in range(3):
        s+=arco(224+i*56,330,42,58,BU,4)
    for i,c in enumerate(('#f1e0bd','#c65a45','#f1e0bd')): s+=P('M%s 274H%sL%s 292H%sZ'%(222+i*56,268+i*56,273+i*56,217+i*56),c,3.5)
    s+=''.join(R(404+0*i,150+i*50,18,24,BU,3) for i in range(3))
    # due passanti
    for x,c in ((188,'#8f3b4b'),(456,'#52737a')): s+=P('M%s 332l4 -30q8 -8 16 0l4 30Z'%x,c,4)+C(x+12,292,8,'#e3b88d',4)
    return s
E['abitare']=('citta','235',abitare(),'Come si abitava a Roma')
def mura():
    s=P('M286 372L304 318H336L354 372Z','#e8d3a4',4)
    s+=R(160,190,320,130,MA)+merli(166,190,19)
    for i in range(3):
        for x in (168,398): s+=arco(x+i*0+ (i*26),262,16,30,BU,3) if i<3 else ''
    s+=''.join(P('M%s %sH%s'%(166,y,474),'none',2.6,MS) for y in (212,284,302))
    for x in (228,356):
        s+=R(x,112,56,208,MA)+merli(x-3,112,4,17,12,15)+R(x-5,112,66,12,PI,4)+arco(x+19,176,18,34,BU,3.5)+arco(x+19,236,18,30,BU,3.5)
        s+=P('M%s 196H%sM%s 256H%sM%s 288H%s'%(x+6,x+50,x+6,x+50,x+6,x+50),'none',2.6,MS)
    s+=R(286,196,68,124,PI)+merli(287,196,4,17,12,13,PI)+arco(300,320,40,72,BU,5)+P('M300 262V320M310 256V320M320 254V320M330 256V320M340 262V320M300 282H340M300 302H340','none',2.6,'#c9a06a')
    return s
E['mura']=('citta','271',mura(),'Le mura di Roma')
def moneta():
    s=C(330,212,136,OS)+C(318,202,136,OR)+C(318,202,118,'#edc766',3,OS)
    s+=''.join(C(round(318+127*math.cos(a*math.pi/22),1),round(202+127*math.sin(a*math.pi/22),1),3.4,'#fbe7a8',0) for a in range(44))
    s+='<g transform="translate(-78,-54) scale(1.25)">'
    s+=P('M276 292C286 276 286 262 280 246C262 226 258 190 270 164C286 134 330 126 356 146C368 156 372 170 372 184L384 208C386 213 380 216 374 216L375 226L371 231L373 238C373 248 366 254 350 252L340 252C338 266 344 280 356 292C332 306 300 306 276 292Z','#d8a63c',5,'#7a5617')
    s+=P('M280 246C262 226 258 190 270 164C286 134 330 126 356 146C348 152 344 160 344 168C334 176 326 186 326 200C318 198 310 204 312 214C304 226 292 238 280 246Z','#b98322',4,'#7a5617')
    for x,y,a in ((288,212,-70),(284,190,-55),(292,170,-38),(306,155,-22),(324,147,-6),(342,146,10)): s+='<g transform="translate(%s,%s) rotate(%s)">%s</g>'%(x,y,a,P('M-3 0C4 -12 18 -12 26 -2C16 6 4 7 -3 0Z','#f7dd92',3,'#7a5617'))
    s+=P('M276 218L252 240M278 224L262 254','none',5,'#7a5617')+P('M352 186q8 -5 14 0','none',4,'#7a5617')+P('M362 236h10','none',3.5,'#7a5617')+'</g>'
    return s
E['moneta']=('oro','284',moneta(),'La moneta perde l’argento')
def milvio():
    s=P('M120 300Q320 280 520 300V380H120Z','#6fa5a6',0)+onde(314)
    def camp(x): return P('M%s 214H%sV306H%sV286A25 25 0 0 0 %s 286V306H%sZ'%(x,x+84,x+67,x+17,x),PI)+R(x-4,204,92,14,PO,4.5)
    s+=camp(152)+camp(404)
    s+=P('M236 204L262 210L254 226L266 236L252 252L256 306H236Z',PI)+P('M404 204L380 212L388 226L374 240L386 256L384 306H404Z',PI)
    for x,y,a in ((288,246,28),(318,272,-20),(346,238,50),(306,300,8)): s+='<g transform="translate(%s,%s) rotate(%s)">%s</g>'%(x,y,a,R(-14,-9,28,18,PO,4.5))
    def ins(x,c,d): return P('M%s 206V86'%x,'none',6)+P('M%s 98H%s'%(x-30,x+30),'none',6)+P('M%s 100H%sV160L%s 150L%s 160L%s 150L%s 160Z'%(x-26,x+26,x+13,x,x-13,x-26),c,4.5)+C(x,80,9,OR,4)+d
    s+=ins(196,'#b5312a',P('M196 108V146M196 108h7a7 7 0 0 1 0 14h-7M184 122L208 144M208 122L184 144','none',4,'#f7e3a8'))+ins(444,'#7a3c9e','')
    return s
E['milvio']=('guerra','312',milvio(),'Ponte Milvio')
def costa():
    s=P('M120 318Q320 304 520 318V390H120Z','#7fb0b0',0)+onde(330)
    s+=R(176,226,288,94,MA)+P('M176 226L196 206H444L464 226Z',TE)
    s+=P('M206 206C208 168 236 150 262 150V206Z','#9fb0b4')+P('M434 206C432 168 404 150 378 150V206Z','#9fb0b4')
    s+=R(248,150,144,58,MA)+R(256,132,128,22,PI,4.5)+''.join(arco(262+i*17,152,9,15,BU,2.5) for i in range(7))
    s+=P('M252 132C256 84 288 66 320 64C352 66 384 84 388 132Z','#9fb0b4')+P('M286 130C288 98 302 78 320 66M354 130C352 98 338 78 320 66','none',3,'#6d8186')+P('M320 64V38M310 48H330','none',5.5,OS)
    s+=''.join(arco(266+i*38,198,30,34,BU,3.5) for i in range(3))+''.join(arco(190+i*34,262,18,26,BU,3) for i in range(8))+''.join(arco(196+i*56,320,28,42,BU,3.5) for i in range(5))
    s+=P('M176 272H464','none',3,MS)
    return s
E['costantinopoli']=('citta','330',costa(),'Costantinopoli, la nuova Roma')
def colosseo():
    s=P('M150 322H490','none',5)
    s+=P('M420 246L472 254V322H400Z',PO)+P('M168 322V150C200 128 262 118 320 118C346 118 366 120 384 126L380 152L396 160L390 186L410 196L404 214L426 222L420 248V322Z',PI)
    for y in (166,214,264): s+=P('M168 %sC210 %s 270 %s 320 %sH%s'%(y+8,y-1,y-4,y-4,{166:392,214:404,264:470}[y]),'none',4)
    s+=''.join(R(184+i*30,140-i*3.4,10,14,BU,3) for i in range(7))
    for r_,y in enumerate((208,258,320)):
        for i in range(9 if r_==2 else (7 if r_==1 else 6)):
            x=176+i*33; s+=arco(x,y-(0 if r_==2 else max(0,min(6,i*1.6)))+ (2 if r_<2 else 0),20,33 if r_<2 else 44,BU,3.2)
    s+=P('M384 126C420 131 452 140 472 152V254','none',4,'#8a6a4c','stroke-dasharray="11 10"')
    s+=P('M438 322l8 -14 16 -4 12 8 10 10Z',PO,4)+P('M492 322l5 -10 13 -2 8 12Z',PI,4)
    return s
E['colosseo']=('citta','357',colosseo(),'Il Colosseo, storia di un luogo')
def navi():
    s=P('M120 300Q320 286 520 300V390H120Z','#6fa5a6',0)
    s+=P('M322 262V74','none',9)+P('M236 104H408','none',8)
    s+=P('M242 108H402C414 150 414 190 396 224C350 212 296 212 250 224C232 190 230 150 242 108Z','#f6ead0')+P('M282 110C276 150 276 184 286 214M322 110V212M362 110C368 150 368 184 358 214','none',3,'#cdb68b')
    s+=P('M322 74L344 82L322 92Z','#b5312a',4)
    s+=P('M176 244C196 250 210 256 224 262H414C436 256 456 240 468 218C484 220 482 238 474 246C466 286 440 316 402 318H242C204 316 182 284 176 244Z','#a06a3f')+P('M196 274C260 286 392 286 462 266M210 294C270 304 380 304 446 288','none',3.6,'#6f4526')+P('M176 244C160 238 156 216 172 208C182 212 182 228 176 244Z',OR,4.5)
    s+=R(408,226,40,32,MA,4.5)+P('M402 228L428 210L454 226Z',TE,4.5)+P('M236 262L212 330M424 262L446 330','none',6,'#6f4526')
    s+=P('M120 322q25 -16 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V400H120Z','#6fa5a6',0)+onde(330)
    return s
E['navi']=('oro','395',navi(),'Le navi scompaiono')
def sacco():
    s=''
    def f(x,y,k): return '<g transform="translate(%s,%s) scale(%s)">%s%s</g>'%(x,y,k,P('M0 0C-34 -6 -40 -44 -20 -70C-18 -52 -8 -50 -10 -66C-14 -96 4 -112 10 -132C14 -106 40 -88 36 -56C44 -62 46 -74 44 -82C58 -52 48 -8 0 0Z','#e06a2b',4.5,'#8f2f16'),P('M2 -4C-16 -8 -18 -32 -6 -48C-2 -34 8 -40 6 -62C24 -44 28 -14 2 -4Z','#f8d25e',0))
    s+=f(222,150,.9)+f(420,150,.82)+f(322,112,.6)
    s+=R(236,142,168,180,PI)+R(228,130,184,16,PO,4.5)+merli(234,130,10,17.4,11,14,PI)
    for x in (172,404): s+=R(x,150,66,172,MA)+merli(x-2,150,4,18,13,15)+arco(x+23,214,20,36,'#f2a03c',3.5)+P('M%s 236H%sM%s 268H%sM%s 298H%s'%(x+7,x+59,x+7,x+59,x+7,x+59),'none',3,MS)
    s+=arco(276,322,88,132,'#7a2a1a',5)+f(330,322,.72)
    s+=P('M276 248L246 262V330L276 322Z','#8a5a34',4.5)+P('M364 248L394 262V330L364 322Z','#8a5a34',4.5)+''.join(R(258+i*26,160,14,18,BU,3) for i in range(5))
    return s
E['sacco']=('guerra','410',sacco(),'Il sacco del 410')
def G(x,y,k,s,rot=0): return '<g transform="translate(%s,%s) scale(%s)%s">%s</g>'%(x,y,k,' rotate(%s)'%rot if rot else '',s)
def L(d,w=3,s=MS,x=''): return P(d,'none',w,s,x)
def EL(cx,cy,rx,ry,f,w=5,s=BR): return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s" stroke="%s" stroke-width="%s"/>'%(cx,cy,rx,ry,f,s if w else 'none',w)
def fiamma(x,y,k): return G(x,y,k,P('M0 0C-34 -6 -40 -44 -20 -70C-18 -52 -8 -50 -10 -66C-14 -96 4 -112 10 -132C14 -106 40 -88 36 -56C44 -62 46 -74 44 -82C58 -52 48 -8 0 0Z','#e06a2b',4.5,'#8f2f16')+P('M2 -4C-16 -8 -18 -32 -6 -48C-2 -34 8 -40 6 -62C24 -44 28 -14 2 -4Z','#f8d25e',0))
FE='#aab6bb'; FS='#7f8f97'; LE='#a06a3f'; LS='#6f4526'; PE='#e3b88d'; RO='#b5312a'; BL='#52737a'; PU='#7a3c9e'; VE='#7f9a5b'; VS='#5d7a42'

# --- Valeriano: il re Sapore I a mezzo busto, con la corona merlata e il globo (come nel rilievo di Naqsh-e Rostam)
def valeriano():
    s=P('M196 322C200 268 236 250 286 244H350C402 250 436 270 444 322Z','#7a3c9e')
    s+=P('M286 244C290 268 346 268 352 244L340 224H296Z',PE,4.5)+L('M232 322C236 296 250 282 270 276M408 322C404 298 392 284 372 276',4,'#5a2a78')
    s+=P('M392 152C424 150 440 176 430 200C446 214 440 242 414 246C396 248 384 238 380 224Z','#4a3126')+P('M254 152C222 150 206 176 216 200C200 214 206 242 232 246C250 248 262 238 266 224Z','#4a3126')
    s+=P('M266 158H380V206C380 236 350 262 323 262C296 262 266 236 266 206Z',PE)
    s+=P('M268 206C276 216 296 212 304 206C312 200 334 200 342 206C350 212 370 216 378 206C382 240 354 284 323 284C292 284 264 240 268 206Z','#4a3126',4.5)+P('M308 224Q323 232 338 224','none',4,'#d79a76')
    s+=L('M284 178q12 -8 26 0M336 178q12 -8 26 0',5,'#4a3126')+C(298,188,4,'#3a261e',0)+C(349,188,4,'#3a261e',0)+L('M323 184L317 206H329',3.5,'#b98660')
    s+=P('M256 162V134L268 118V104H288V120H302V98H344V120H358V104H378V118L390 134V162Z',OR)+L('M256 144H390',3.5,OS)+''.join(C(270+i*21,153,4,'#f7ead0',2.4) for i in range(6))
    s+=C(323,66,32,'#c65a45')+L('M300 46Q323 58 346 46M293 66Q323 82 353 66',3.2,'#8f2f22')
    s+=P('M390 140C420 128 440 134 462 120C458 140 440 150 424 152C442 156 452 166 466 164C446 180 414 172 390 156Z','#c65a45',4)
    return s
E['valeriano']=('guerra','260',valeriano(),'Valeriano prigioniero')

# --- Adrianopoli: il cerchio dei carri dei Goti
def adrianopoli():
    s=P('M140 306Q320 288 500 306V400H140Z','#c9b06e',0)
    s+=P('M206 226C200 128 246 96 320 96C394 96 440 128 434 226Z','#f6ead0')+L('M262 224C258 146 276 112 300 98M320 96V224M378 224C382 146 364 112 340 98',3.4,'#cdb68b')
    s+=P('M282 224C282 168 300 148 320 148C340 148 358 168 358 224Z',BU,4.5)
    s+=P('M186 222H454L442 278H198Z',LE)+L('M192 242H448M196 260H444',3.4,LS)
    for x in (244,396):
        s+=C(x,290,40,PO)+C(x,290,28,'#d3e0dc',4)+''.join(L('M%s 290L%s %s'%(x,round(x+34*math.cos(a),1),round(290+34*math.sin(a),1)),4.5,BR) for a in [i*math.pi/4 for i in range(8)])+C(x,290,9,LE,4)
    for x,a in ((176,-9),(464,9)): s+='<g transform="translate(%s,300) rotate(%s)">%s</g>'%(x,a,L('M0 0V-190',6,LS)+P('M0 -222L11 -190H-11Z',FE,4))
    for x,c in ((188,RO),(452,BL)): s+=C(x,258,27,c)+C(x,258,20,'none',2.6)+C(x,258,8,OR,3.5)
    return s
E['adrianopoli']=('guerra','378',adrianopoli(),'Adrianopoli')

# --- Cristianesimo: il chi-rho nella corona d'alloro sopra la croce, come sui sarcofagi del IV secolo
def cristianesimo():
    s=L('M320 226V330M282 268H358',13,BR)+L('M320 228V328M285 268H355',6,OR)
    for sg in (-1,1):
        x=320+sg*66; s+='<g transform="translate(%s,262) scale(%s,1)">'%(x+sg*14,-sg)+P('M-26 6C-22 -14 -6 -18 6 -8C10 -20 24 -22 30 -12L38 -6L28 -4C28 14 12 24 -6 20L-34 28Z','#fbf6e8',4.5)+C(24,-10,2.4,BR,0)+L('M-14 8Q0 14 12 4',3,'#cdb68b')+'</g>'
    s+=C(320,142,82,'#f7ecd2',0)
    for i in range(11):
        for sg in (-1,1):
            a=math.radians(90+sg*(12+i*15.6)); x=320+78*math.cos(a); y=142+78*math.sin(a); r=math.degrees(a)-sg*90+sg*28
            s+='<g transform="translate(%.1f,%.1f) rotate(%.1f)">%s</g>'%(x,y,-0+math.degrees(math.atan2(-math.cos(a)*-sg,-math.sin(a)*sg))+(0),P('M-20 0C-10 -13 10 -13 21 0C10 13 -10 13 -20 0Z',VE if i%2 else '#94ae6c',3.6,VS)+L('M-14 0H14',2,VS))
    s+=L('M306 224L320 214L334 224M306 208L320 218L334 208',6,RO)+C(320,60,9,OR,4)
    s+=L('M320 88V196',15,BR)+L('M280 112L360 176M360 112L280 176',15,BR)+P('M320 90H332A19 19 0 0 1 332 128H320','none',15,BR)
    s+=L('M320 90V194',7,OR)+L('M282 113.500L358 174.500M358 113.500L282 174.500',7,OR)+P('M320 90H332A19 19 0 0 1 332 128H320','none',7,OR)
    return s
E['cristianesimo']=('fede','394',cristianesimo(),'Il trionfo del Cristianesimo a Roma')

# --- Artù: la spada nella roccia (la leggenda)
def artu():
    s=P('M140 262Q230 226 320 258T500 250V400H140Z','#a9bd86',0)+P('M140 262Q230 226 320 258T500 250','none',4,VS)
    s+=P('M206 326L222 276L262 250L300 262L336 246L386 258L424 288L440 326Z','#b9b3a6')+L('M262 250L274 290L250 326M336 246L346 284L388 300M346 284L330 326',3.6,'#8d877a')+P('M222 276L262 250L274 290L236 306Z','#d2ccbf',0)+L('M222 276L262 250L274 290',3.6,'#8d877a')
    # la spada con le proporzioni vere: lama lunga e stretta (piu' di tre quarti fuori dalla roccia), guardia sottile, elsa in alto (25 dicembre 2026: prima sembrava un pugnale)
    s+=P('M312.4 262V92H327.6V262Q320 267 312.4 262Z','#e3e9ec',3.6)+L('M320 96V236',2.6,FS)
    s+=R(316,58,8,27,LE,3)+L('M317 66L323 63M317 73L323 70M317 80L323 77',2,LS)+R(293,84,54,8,OR,3.4)+C(320,51,8.5,OR,3.4)+C(320,51,3,RO,2)
    s+=''.join(L('M%.1f %.1fL%.1f %.1f'%(320+math.cos(a)*q,88+math.sin(a)*q,320+math.cos(a)*(q+20),88+math.sin(a)*(q+20)),5,OR) for a,q in ((-2.62,46),(3.02,46),(2.38,46),(-.52,46),(.12,46),(.76,46)))
    return s
E['artu']=('fede','409',artu(),'Artù: dalla storia alla leggenda')

# --- Cartagine: il porto rotondo coi ricoveri delle navi
def cartagine():
    s=P('M118 300Q320 284 522 300V400H118Z','#6fa5a6',0)+onde(316)
    s+=EL(320,222,158,88,PO)+P('M162 222V250C162 298 232 338 320 338C408 338 478 298 478 250V222C478 270 408 310 320 310C232 310 162 270 162 222Z',PI)
    s+=P('M300 306H340V346H300Z','#6fa5a6',4.5)
    s+=EL(320,220,122,62,'#6fa5a6')
    for i in range(26):
        a=math.pi*2*i/26+.12
        if abs(a-math.pi/2)<.2: continue
        s+=L('M%.1f %.1fL%.1f %.1f'%(320+124*math.cos(a),220+63*math.sin(a),320+152*math.cos(a),221+83*math.sin(a)),4,BR)
    s+=L('M232 214q14 -8 28 0M380 238q14 -8 28 0M252 246q14 -8 28 0M366 200q14 -8 28 0',4,'#e8f3f0')
    s+=EL(320,214,58,28,PO)+P('M262 214V224C262 240 288 252 320 252C352 252 378 240 378 224V214C378 230 352 242 320 242C288 242 262 230 262 214Z',PI,4.5)
    s+=R(296,150,48,64,PI)+P('M286 152H354L342 128H298Z',TE)+arco(311,214,18,34,BU,3.5)+L('M320 128V96',5,BR)+P('M322 96L352 105L322 116Z',PU,4)
    return s
E['cartagine']=('guerra','439',cartagine(),'La vendetta di Cartagine?')

# --- Barbari: un elmo a fasce e due lance incrociate
def barbari():
    s=''
    for sg in (-1,1): s+='<g transform="translate(320,214) rotate(%s)">%s</g>'%(sg*50,L('M0 150V-150',9,BR)+L('M0 148V-148',4,LE)+P('M0 -204L17 -152L0 -136L-17 -152Z',FE,4.5)+L('M0 -192V-142',2.6,FS))
    s+=P('M222 226H262V292Q236 296 226 268Z',FS)+P('M418 226H378V292Q404 296 414 268Z',FS)
    s+=P('M220 230C216 134 262 84 320 78C378 84 424 134 420 230Z',FE)
    for d in ('M306 80C288 124 284 176 286 230H354C356 176 352 124 334 80Z',): s+=P(d,OR,4.5)
    s+=P('M256 112C244 146 240 188 240 230H262C262 188 266 142 280 98ZM384 112C396 146 400 188 400 230H378C378 188 374 142 360 98Z',OR,4)
    s+=C(320,72,12,OR)+R(214,220,212,26,OR)+''.join(C(230+i*20,233,3.6,'#f7e7b8',2) for i in range(10))
    s+=P('M308 246H332L328 292H312Z',OR,4.5)+''.join(C(320,y,3.2,'#f7e7b8',2) for y in (112,140,168,196))
    return s
E['barbari']=('guerra','439',barbari(),'I barbari')

# --- Campi Catalaunici: l'arco composito degli Unni, la freccia, la faretra
def catalaunici():
    s=P('M140 312Q320 296 500 312V400H140Z','#b9c48a',0)
    s+='<g transform="translate(414,216) rotate(14) scale(.94)">'+''.join(L('M%s -76V-128'%x,5,LS)+P('M%s -128l-9 -10v-22l9 8 9 -8v22Z'%x,c,3.5) for x,c in ((-18,'#f1e0bd'),(0,RO),(18,'#f1e0bd')))+P('M-34 -84H34L26 106Q0 118 -26 106Z',LE)+R(-37,-92,74,22,OR,4.5)+R(-30,40,60,16,OR,4)+L('M-22 -52L20 -8M22 -52L-20 -8M-20 -8L18 30M20 -8L-18 30',3.2,LS)+'</g>'
    s+='<g transform="translate(238,206)">'+L('M46 -132L-26 0L46 132',3.6,BR)
    s+=L('M46 -132C10 -140 24 -100 44 -84C70 -58 48 -30 34 -14Q28 0 34 14C48 30 70 58 44 84C24 100 10 140 46 132',17,BR)+L('M46 -132C10 -140 24 -100 44 -84C70 -58 48 -30 34 -14Q28 0 34 14C48 30 70 58 44 84C24 100 10 140 46 132',8,'#c98a4d')
    s+=L('M33 -18V18',19,BR)+L('M33 -16V16',10,'#7a2a1a')
    s+=L('M-26 0H88',7,BR)+L('M-24 0H86',2.6,PO)+P('M120 0L84 -13V13Z',FE,4)+P('M-26 0L-44 -13H-22L-6 0L-22 13H-44Z',RO,3.6)+'</g>'
    return s
E['catalaunici']=('guerra','451',catalaunici(),'Campi Catalaunici')

# --- Sacchi: la cassa del bottino aperta
def sacchi():
    s=P('M140 312Q320 300 500 312V400H140Z','#d99f7b',0)
    s+=P('M184 206C178 138 204 100 236 100H404C436 100 462 138 456 206Z',LE)+P('M200 206C196 148 216 116 240 116H400C424 116 444 148 440 206Z','#7a2a1a',4)+L('M212 104V118M428 104V118',5,OS)
    s+=G(262,196,1,P('M-26 -88C-30 -54 -18 -44 -6 -40V-14H6V-40C18 -44 30 -54 26 -88Z',OR)+EL(0,-88,26,7,'#f7dd92',4)+L('M-26 -80C-46 -78 -42 -52 -18 -52M26 -80C46 -78 42 -52 18 -52',5,OS))
    s+=G(376,196,1,P('M-10 -96V-80C-32 -70 -36 -40 -22 -14H22C36 -40 32 -70 10 -80V-96Z','#dfe6e8')+EL(0,-96,14,5,'#fff',3.6)+L('M10 -90C34 -92 38 -62 27 -50',5,FS)+L('M-29 -48H29',3,FS))
    s+=G(320,198,1,C(0,-46,30,OR)+C(0,-46,20,'#edc766',3,OS)+P('M-7 -58L0 -66L7 -58V-36H-7Z','#d8a63c',3,OS))
    for x,y in ((222,200),(296,190),(344,192),(410,198),(318,204),(248,204),(388,206)): s+=EL(x,y,17,8,'#edc766',3.6,OS)
    s+=R(186,206,268,108,LE)+L('M192 242H448M192 278H448',3.4,LS)+R(178,196,284,22,'#b57b4b')+''.join(R(x,204,22,110,OR,4.5)+C(x+11,232,3.6,OS,0)+C(x+11,292,3.6,OS,0) for x in (212,406))
    s+=P('M298 204H342V244Q320 258 298 244Z',OR,4.5)+C(320,224,6,BU,0)+L('M320 226V238',5,BU)
    for x,y in ((228,330),(406,328),(436,322)): s+=EL(x,y,15,7,'#edc766',3.6,OS)
    return s
E['sacchi']=('guerra','455',sacchi(),'I sacchi di Roma a confronto')

# --- Capo Bon: la nave incendiaria
def capobon():
    s=P('M120 300Q320 286 520 300V390H120Z','#6fa5a6',0)
    s+=fiamma(286,250,1.32)+fiamma(380,252,.98)+fiamma(224,254,.7)
    s+=L('M338 258V76',9,BR)+L('M276 118L398 96',8,BR)+P('M282 122L394 102C392 118 386 124 390 134L376 128L370 146L356 134L350 156L338 138L330 160L318 142L304 152L300 134Z','#f6ead0',4.5)
    s+=P('M176 244C196 250 210 256 224 262H414C436 256 456 240 468 218C484 220 482 238 474 246C466 286 440 316 402 318H242C204 316 182 284 176 244Z','#6f4a30')+L('M196 274C260 286 392 286 462 266M210 294C270 304 380 304 446 288',3.6,'#452b1b')+P('M176 244C160 238 156 216 172 208C182 212 182 228 176 244Z',OS,4.5)
    s+=fiamma(328,272,.62)+fiamma(434,248,.55)+fiamma(256,270,.5)
    s+=P('M120 322q25 -16 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V400H120Z','#6fa5a6',0)+onde(330)+L('M250 344q20 -8 40 0M330 350q20 -8 40 0',5,'#f0a35e')
    return s
E['capobon']=('guerra','468',capobon(),'Capo Bon')

# --- Chi governa: il diadema e il manto di porpora mandati a Costantinopoli
def governo():
    s=P('M176 318L196 286H444L464 318Z',PI)+R(170,316,300,16,PO,4.5)
    s+=P('M190 286C166 268 172 226 206 224C248 214 392 214 434 224C468 226 474 268 450 286Z','#7a3c9e')+L('M206 238C250 230 390 230 434 238M206 272C250 280 390 280 434 272',3.6,'#5a2a78')
    for x,y in ((184,234),(456,234),(182,280),(458,280)): s+=C(x,y,7,OR,4)+L('M%s %sl%s 12'%(x,y+6,-6 if x<320 else 6),5,OS)
    s+=EL(320,206,104,22,'#8a6417')+P('M216 206V152C216 130 424 130 424 152V206C424 234 216 234 216 206Z',OR)+EL(320,150,104,22,'#c08d2b',4.5)+P('M216 152C216 178 424 178 424 152',  'none',4.5,BR)
    s+=''.join(C(x,y,r,f,3.4) for x,y,r,f in ((246,196,9,'#3f7f8c'),(394,196,9,'#3f7f8c'),(282,203,9,RO),(358,203,9,RO)))+R(303,184,34,40,'#3f9a78',4)+C(320,204,8,'#bfe6d2',0)
    s+=''.join(C(224+i*21.4,178+13*math.sin(math.pi*(i/9)),4.2,'#fbf6e8',2.4) for i in range(10))
    s+=P('M320 170V122M302 140H338','none',9,BR)+P('M320 168V124M304 140H336','none',4,OR)
    for sg in (-1,1): s+=L('M%s 210V246'%(320+sg*100),3.4,OS)+C(320+sg*100,250,6,'#fbf6e8',3)+C(320+sg*100,264,5,'#fbf6e8',3)
    return s
E['governo']=('guerra','476',governo(),'Chi governa l’Occidente')

# --- Senza soldi: la borsa quasi vuota e l'elmo
def terre():
    s=P('M140 306Q320 292 500 306V400H140Z','#dcbf70',0)
    s+='<g transform="translate(330,196) scale(1.28)">'+P('M-66 -58C-52 -106 34 -116 70 -62L52 -44C28 -80 -22 -78 -50 -40Z',RO)+L('M-44 -86L-34 -62M-14 -98L-10 -72M18 -96L16 -72M46 -82L36 -58',3.2,'#8f2f22')+P('M-62 40C-66 -26 -36 -62 4 -62C44 -62 68 -26 64 40Z',FE)+P('M-62 34L-86 72C-70 78 -52 74 -42 62L-38 40Z',FE)+P('M22 38H66L58 82C46 92 32 86 28 74Z',FS)+R(-66,18,134,20,OR,4.5)+''.join(C(-54+i*18,28,2.8,'#f7e7b8',1.8) for i in range(7))+L('M4 -58V16',3.4,FS)+'</g>'
    s+='<g transform="translate(262,300)">'+P('M54 -20C20 -46 -44 -40 -66 -14C-82 8 -62 26 -30 24C6 24 36 22 54 12Z','#b57b4b')+P('M50 -24C62 -30 78 -32 88 -26C80 -14 80 6 90 18C78 24 62 20 50 14C44 2 44 -12 50 -24Z',LE,4.5)+EL(76,-4,8,16,BU,3.4)+L('M50 -24C44 -12 44 2 50 14',7,RO)+L('M-48 -8C-30 -18 -8 -18 10 -10M-40 10C-22 4 -2 4 16 8',3.2,LS)+'</g>'
    for x,y in ((378,316),(424,310)): s+=EL(x,y,17,8,'#edc766',4,OS)
    return s
E['terre']=('oro','476',terre(),'Senza soldi non c’è esercito')

# --- Goti: il palazzo di Teodorico, come nel mosaico di Sant'Apollinare Nuovo
def goti():
    s=P('M140 322H500V400H140Z','#9dbdb6',0)
    s+=R(146,214,348,108,'#e9c766')+R(146,202,348,16,TE)
    for i in range(3):
        for x0 in (156,388):
            x=x0+i*33; s+=P('M%s 322V250A13 13 0 0 1 %s 250V322Z'%(x,x+26),BU,3.6)+P('M%s 240V276L%s 264V250Z'%(x+13,x+3),'#fbf6e8',3)+P('M%s 240V276L%s 264V250Z'%(x+13,x+23),'#fbf6e8',3)
    s+=R(254,150,132,172,'#edd08a')+P('M244 152L320 92L396 152Z',PI)+P('M266 144L320 102L374 144Z','#e9c766',3.5,OS)+C(320,128,9,RO,3.5)
    s+=R(254,154,132,24,'#4b6e8c',4.5)+'<text x="320" y="173" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" letter-spacing="1.500" fill="#f7e7b8">PALATIVM</text>'
    for i in range(3):
        x=262+i*40; w=36; s+=P('M%s 322V214A18 18 0 0 1 %s 214V322Z'%(x,x+w),BU,4)
        s+=P('M%s 197V276L%s 262V214Q%s 200 %s 197Z'%(x+18,x+4,x+6,x+18),'#fbf6e8',3.2)+P('M%s 197V276L%s 262V214Q%s 200 %s 197Z'%(x+18,x+32,x+30,x+18),'#fbf6e8',3.2)+L('M%s 246H%sM%s 246H%s'%(x+6,x+15,x+21,x+30),4,PU)+C(x+18,240,4.5,OR,2.6)
    for x in (258,298,338,378): s+=R(x-4,214,9,108,'#fbf6e8',3.4)+R(x-7,206,15,10,OR,3)
    return s
E['goti']=('citta','493',goti(),'I Goti e Roma')

# --- Acquedotti: l'arcata tagliata e l'acqua che cade
def acquedotti():
    s=P('M140 312Q320 298 500 312V400H140Z','#a9bd86',0)
    def pila(x,w,h,y=322): return R(x,y-h,w,h,MA)+''.join(L('M%s %sH%s'%(x+4,y-h+22+j*26,x+w-4),2.8,MS) for j in range(int((h-14)//26)))
    s+=P('M150 322V128H300L292 144L304 156L288 170L296 188H284V322H256V232A24 24 0 0 0 208 232V322H180V232Q180 214 166 210V322Z',MA)
    s+=P('M490 322V128H396L402 142L388 154L400 168L392 190H398V322H426V232A24 24 0 0 1 474 232V322Z',MA)
    s+=P('M150 112H308L300 130H150Z',PI)+P('M490 112H390L396 130H490Z',PI)+P('M150 100H300V112H150Z','#6fa5a6',4)+R(150,88,146,12,PI,4.5)+R(396,88,94,24,PI,4.5)
    s+=P('M296 98C330 100 342 128 342 176V318H306V190C306 150 306 118 296 112Z','#6fa5a6')+L('M316 128C326 150 326 200 324 306M334 170V300',4,'#e8f3f0')
    s+=P('M262 334C262 318 292 312 324 312C356 312 386 318 386 334C386 346 262 346 262 334Z','#6fa5a6',4.5)+L('M288 332q12 -6 24 0M330 336q12 -6 24 0',3.6,'#e8f3f0')
    s+=''.join(L('M%s %sH%s'%(a,y,b),2.8,MS) for a,b,y in ((158,276,154),(158,280,178),(214,254,204),(404,482,154),(404,482,178)))
    for x,y,a in ((366,318,14),(400,328,-12)): s+='<g transform="translate(%s,%s) rotate(%s)">%s</g>'%(x,y,a,R(-14,-9,28,17,MA,4.5))
    return s
E['acquedotti']=('citta','537',acquedotti(),'Gli acquedotti')

# --- Il cielo, il fiume, la malattia: il sole velato e il Tevere sopra i tetti
def cielo():
    s=C(320,146,74,'#f3dfa0',0)+C(320,146,56,'#eec766')+''.join(L('M%.1f %.1fL%.1f %.1f'%(320+70*math.cos(a),146+70*math.sin(a),320+90*math.cos(a),146+90*math.sin(a)),6,'#d9a648') for a in [math.pi*2*i/14+.1 for i in range(14)])
    s+=P('M196 168C176 168 170 142 192 136C190 112 226 104 238 122C256 108 282 118 280 138C300 140 300 168 280 168Z','#dfe3e0')+P('M356 122C338 122 336 98 356 94C358 74 390 70 400 88C416 78 440 88 436 106C452 110 450 122 438 122Z','#dfe3e0')+P('M330 200C312 200 308 180 326 174C328 154 360 150 370 166C386 156 410 166 406 182C424 184 422 200 408 200Z','#eef0ec')
    for x,w,h,t in ((172,84,64,TE),(266,96,88,TE),(372,92,56,TE)):
        s+=R(x,330-h,w,h+30,MA if x!=266 else PI)+P('M%s %sL%s %sL%s %sZ'%(x-10,330-h,x+w/2,330-h-34,x+w+10,330-h),t)
        for j in range(2): s+=R(x+14+j*(w-46),330-h+14,18,22,BU,3.5)
    s+=P('M120 304q25 -16 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V400H120Z','#6fa5a6',5)+onde(322)
    return s
E['cielo']=('citta','542',cielo(),'Il cielo, il fiume, la malattia')

# --- Roma si svuota: una casa abitata, le altre solo un contorno
def roma():
    s=P('M140 314H500V400H140Z','#a9bd86',0)
    def casa(x,w,h,piani):
        t=P('M%s %sL%s %sH%sL%s %sZ'%(x-10,322-h,x+12,322-h-30,x+w-12,x+w+10,322-h),TE)+R(x,322-h,w,h,MA)
        for r_ in range(piani):
            for i in range(2): t+=R(x+14+i*(w-48),322-h+16+r_*44,20,26,BU,3.5)
        return t+arco(x+w/2-13,322,26,38,BU,4)
    def vuota(x,w,h,piani):
        d='stroke-dasharray="11 10"'; c='#7b6a55'
        t=P('M%s %sL%s %sH%sL%s %sZ'%(x-10,322-h,x+12,322-h-30,x+w-12,x+w+10,322-h),'none',4,c,d)+P('M%s 322V%sM%s %sV322'%(x,322-h,x+w,322-h),'none',4,c,d)
        for r_ in range(piani):
            for i in range(2): t+=R(x+14+i*(w-48),322-h+16+r_*44,20,26,'none',3.2,c,'stroke-dasharray="7 7"')
        return t
    s+=vuota(166,84,150,3)+vuota(390,86,132,2)+casa(270,100,176,3)
    s+=G(300,322,1,P('M-9 0l3 -28q6 -7 12 0l3 28Z','#8f3b4b',4)+C(0,-35,7,PE,3.6)) .replace('translate(300,322)','translate(388,326)')
    s+=''.join(L('M%s 324q-2 -16 -9 -22M%s 324q0 -18 4 -26M%s 324q4 -12 12 -16'%(x,x+2,x+4),4,VS) for x in (190,222,412,448))
    return s
E['roma']=('citta','590',roma(),'Roma si svuota')

# --- Dove finirono i Romani: una famiglia in cammino
def partiti():
    s=P('M140 300Q320 276 500 300V400H140Z','#d9c08a',0)+P('M176 340C240 316 320 306 372 296C410 288 436 280 452 268','none',26,'#ecdcb2')
    s+=G(448,266,.62,R(-60,-46,120,46,MA,7)+merli(-60,-46,7,18,12,15)+arco(-16,0,32,34,BU,6))
    # l'uomo col bastone e il fagotto
    s+=L('M206 128L236 330',7,LS)
    s+=P('M280 196C258 232 250 280 248 306H350C348 270 340 230 322 196Z','#f1e0bd')+P('M278 200C300 226 336 244 346 288L350 306H314C312 268 288 246 264 236Z','#c65a45',4.5)+L('M282 250L278 304M300 268L298 304',3,'#cdb68b')
    s+=P('M284 206C262 226 244 228 226 226',  'none',17,BR)+L('M284 206C262 226 244 228 226 226',9,'#f1e0bd')+C(222,226,8,PE,4)
    s+=P('M286 178H314V200Q300 210 286 200Z',PE,4)+P('M272 136C272 116 328 116 328 138V160C328 184 312 194 298 194C284 194 272 180 272 160Z',PE)
    s+=P('M272 158C280 168 290 162 298 164C308 162 320 168 328 158C330 184 314 198 298 198C282 198 270 184 272 158Z','#5a3a2a',4)+P('M268 148C260 112 286 104 304 106C332 106 340 126 332 148C328 136 322 130 312 128C298 132 284 130 276 134Z','#5a3a2a',4)
    s+=C(288,150,3.2,BR,0)+C(310,150,3.2,BR,0)+L('M291 180Q298 183 305 180',3,'#d79a76')
    s+=L('M318 214L376 150',7,LS)+P('M356 158C346 126 372 102 398 110C424 118 428 154 406 170C386 182 362 176 356 158Z',PO)+P('M372 152C362 140 356 146 350 138C362 132 372 138 378 146C378 134 386 126 396 128C396 140 388 148 378 154Z','#c9a06a',4)+L('M392 122Q408 138 402 160',3,MS)
    s+=L('M282 306V328M318 306V328',11,BR)+L('M282 306V326M318 306V326',5,PE)+L('M272 332H286M308 332H322',8,LS)
    s+=P('M380 262C366 284 362 304 362 318H422C420 300 412 280 402 262Z',BL)+P('M374 224C374 210 408 210 408 224V240C408 256 398 262 391 262C384 262 374 256 374 240Z',PE)+P('M370 236C364 208 382 204 394 206C412 206 416 220 412 236C408 226 402 224 396 224C388 228 378 226 370 236Z','#7a4a2a',3.6)+C(385,237,2.8,BR,0)+C(398,237,2.8,BR,0)+L('M387 251Q391 254 396 251',2.6,'#b98660')
    s+=L('M344 250C354 266 364 276 376 280',14,BR)+L('M344 250C354 266 364 276 376 280',7,PE)+L('M380 318V332M404 318V332',10,BR)+L('M380 318V330M404 318V330',4.5,PE)
    return s
E['partiti']=('citta','590',partiti(),'Dove finirono i Romani')

# --- Pantheon: la fronte a otto colonne e la cupola
def pantheon():
    s=P('M140 326H500V400H140Z','#9dbdb6',0)
    s+=R(166,166,308,156,MA)+L('M166 196H474M166 212H474',3.4,MS)+R(160,156,320,14,PI,4.5)
    s+=P('M176 156C182 90 246 58 320 58C394 58 458 90 464 156Z','#c4cccd')+L('M196 134C250 122 390 122 444 134M190 146C250 136 390 136 450 146M212 112C262 100 378 100 428 112',3.4,'#93a0a3')
    s+=R(204,130,232,40,MA)+P('M196 132L320 82L444 132Z',MA)+P('M190 214L320 142L450 214Z',PI)+P('M220 206L320 152L420 206Z',PO,3.5)
    s+=R(194,212,252,26,PI)+'<text x="320" y="231" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="11.500" letter-spacing=".2" fill="#5b3427">M·AGRIPPA·L·F·COS·TERTIVM·FECIT</text>'
    s+=R(200,240,240,82,BU,0)+arco(303,322,34,66,'#8a5a34',3.5)
    for i in range(8): s+=R(201+i*32,248,14,70,'#b9b3b8' if i%7 else '#c9b0a8',3.6)+R(197+i*32,238,22,11,'#fbf6e8',3.4)+R(198+i*32,314,20,8,'#fbf6e8',3)
    s+=R(184,322,272,12,PI,4.5)+R(172,334,296,12,PO,4.5)
    return s
E['pantheon']=('citta','609',pantheon(),'Il Pantheon nel tempo')

# --- La Curia: la facciata alta con le tre finestre e la porta
def curia():
    s=P('M140 326H500V400H140Z','#9dbdb6',0)
    s+=P('M206 322V142L320 78L434 142V322Z',MA)+''.join(L('M%s %sH%s'%(214,y,426),2.6,MS) for y in (226,252,278,304))
    s+=P('M190 146L320 72L450 146L442 160L320 92L198 160Z',PI)+''.join(R(round(212+i*15.2,1),round(148-(i if i<7 else 14-i)*8.7,1),6,8,PO,2.6) for i in range(15))
    s+=R(192,196,256,10,PI,4)
    for x in (246,306,366): s+=P('M%s 194V166A14 14 0 0 1 %s 166V194Z'%(x,x+28),BU,4)+L('M%s 152V194M%s 174H%s'%(x+14,x+1,x+27),2.8,MA)
    s+=R(282,224,76,98,PI)+R(292,234,56,88,'#7d8a4e',4.5)+L('M320 234V322M292 262H348M292 292H348',3.4,'#55612f')+C(312,280,3.6,OR,2)+C(328,280,3.6,OR,2)+R(274,214,92,12,PI,4.5)
    s+=R(256,322,128,10,PI,4.5)+R(240,332,160,12,PO,4.5)
    for x in (186,432): s+=R(x,152,22,170,MS)+L('M%s 176H%sM%s 208H%sM%s 240H%sM%s 280H%s'%(x+4,x+18,x+4,x+18,x+4,x+18,x+4,x+18),2.6,TS)
    return s
E['curia']=('citta','630',curia(),'La Curia nel tempo')

# --- Poitiers: il muro di scudi dei Franchi
def poitiers():
    s=P('M140 306Q320 294 500 306V400H140Z','#b9c48a',0)
    for i,x in enumerate((176,220,264,308,352,396,440)): s+='<g transform="translate(%s,250) rotate(%s)">%s</g>'%(x+6,-7+i*2.3,L('M0 40V-150',7,BR)+L('M0 38V-148',3,LE)+P('M0 -186L12 -150L0 -138L-12 -150Z',FE,4))
    for x in (198,259,320,381,442): s+=P('M%s 196C%s 156 %s 144 %s 144C%s 144 %s 156 %s 196Z'%(x-26,x-26,x-14,x,x+14,x+26,x+26),FE,4.5)+P('M%s 144C%s 158 %s 178 %s 196H%sC%s 178 %s 158 %s 144Z'%(x-3,x-6,x-6,x-6,x+6,x+6,x+6,x+3),OR,3)+P('M%s 196H%sV214H%sZ'%(x-20,x+20,x-20),PE,3.5)+C(x-8,204,2.4,BR,0)+C(x+8,204,2.4,BR,0)
    for i,x in enumerate((184,252,320,388,456)):
        c=(RO,'#e9d6a6',BL,'#e9d6a6',RO)[i]; d=('#e9d6a6',RO,'#e9d6a6',BL,'#e9d6a6')[i]
        s+=C(x,262,50,c)+''.join(P('M%s 262L%.1f %.1fA50 50 0 0 1 %.1f %.1fZ'%(x,x+50*math.cos(a),262+50*math.sin(a),x+50*math.cos(a+math.pi/4),262+50*math.sin(a+math.pi/4)),d,0) for a in [k*math.pi/2+i*.2 for k in range(4)])+C(x,262,50,'none')+C(x,262,41,'none',2.6)+C(x,262,14,FE,4)
    return s
E['poitiers']=('guerra','732',poitiers(),'Poitiers')

# --- San Pietro: la basilica di Costantino di fronte
def sanpietro():
    s=P('M140 326H500V400H140Z','#bda4c2',0)
    s+=P('M156 262L232 214V322H156Z',MA)+P('M484 262L408 214V322H484Z',MA)+P('M148 262L232 206V222L156 272Z',TE,4.5)+P('M492 262L408 206V222L484 272Z',TE,4.5)
    s+=P('M232 322V144L320 88L408 144V322Z',PI)+P('M218 150L320 82L422 150L416 164L320 100L224 164Z',TE)
    s+=C(320,138,15,'#e9c766',4)+L('M320 128V148M312 135H328',3.6,RO)
    for y in (170,218):
        for x in (250,303,356): s+=P('M%s %sV%sA17 17 0 0 1 %s %sV%sZ'%(x,y+36,y+10,x+34,y+10,y+36),BU,4)+L('M%s %sV%sM%s %sH%s'%(x+17,y-5,y+36,x+1,y+17,x+33),2.6,PO)
    s+=P('M196 284L212 262H428L444 284Z',TE)+R(202,284,236,38,PI,4.5)+''.join(arco(210+i*46,322,34,32,BU,3.6) for i in range(5))
    s+=L('M320 84V44M306 58H334',9,BR)+L('M320 82V46M308 58H332',4,OR)
    s+=R(188,322,264,10,PI,4.5)+R(174,332,292,12,PO,4.5)
    return s
E['sanpietro']=('fede','800',sanpietro(),'San Pietro, storia di un luogo')

def tavola(k,w=640,h=420):
    tema,anno,dis,tit=E[k]; a,b=TINTE[tema]; n=len(anno); lw=54+n*21
    return '''<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" class="t"><defs><radialGradient id="c-%s" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fdf8ea"/><stop offset=".6" stop-color="#f6ebd1"/><stop offset="1" stop-color="#e6d3aa"/></radialGradient><clipPath id="p-%s"><path d="M-20 -60H660V205H490A170 170 0 0 1 150 205H-20Z"/></clipPath></defs>
<rect width="640" height="420" fill="url(#c-%s)"/><rect x="14" y="14" width="612" height="392" rx="6" fill="none" stroke="#c9a45c" stroke-width="2.4"/><rect x="21" y="21" width="598" height="378" rx="4" fill="none" stroke="#c9a45c" stroke-width="1"/>
<circle cx="320" cy="205" r="178" fill="none" stroke="#c9a45c" stroke-width="2.4"/><circle cx="320" cy="205" r="170" fill="%s"/><circle cx="320" cy="205" r="170" fill="none" stroke="%s" stroke-width="5"/><g clip-path="url(#p-%s)"><g><path d="M140 318H500V400H140Z" fill="%s"/></g>%s</g><path d="M150 205A170 170 0 0 0 490 205" fill="none" stroke="%s" stroke-width="5"/>
<g transform="translate(320,378)"><path d="M%s -20H%sL%s 0L%s 20H%sL%s 0Z" fill="%s" stroke="#f3dda0" stroke-width="2.4"/><text y="10.5" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="29" letter-spacing="2" fill="#fbeecb">%s</text></g></svg>'''%(k,k,k,a,BR,k,b,dis,BR,-lw/2-14,lw/2+14,lw/2+2,lw/2+14,-lw/2-14,-lw/2-2,VI,anno)

# python -I -X utf8 src/mini/anteprime.py scrivi <griglia.html>          le 28 tavole in griglia, quattro per riga, 512x336 l'una: si fotografa a 2048x2352 con densità 1,25
# python -I -X utf8 src/mini/anteprime.py taglia <foto.png> <cartella>   ritaglia la foto in 28 webp da 640x420 (vanno in img/infografiche/mini/)
if __name__=='__main__':
    K=list(E)
    if sys.argv[1]=='scrivi':
        io.open(sys.argv[2],'w',encoding='utf-8').write("<!DOCTYPE html><meta charset='utf-8'><style>@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700&display=swap');body{margin:0;width:2048px;font-size:0;line-height:0}svg{width:512px;height:336px;display:inline-block}</style>"+''.join(tavola(k) for k in K))
    else:
        from PIL import Image
        im=Image.open(sys.argv[2]).convert('RGB')
        for i,k in enumerate(K): im.crop((i%4*640,i//4*420,i%4*640+640,i//4*420+420)).save(os.path.join(sys.argv[3],k+'.webp'),quality=88,method=6)
