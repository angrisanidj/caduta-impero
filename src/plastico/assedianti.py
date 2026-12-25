# i fogli delle figure dei Campi Catalaunici (recinto-b.js): python assedianti.py <cartella dei png> <uscita>
#   ass_<parte>.webp: 8 direzioni x 9 (fermo e otto momenti del passo), casella 102x212, piede a 200; cav_<parte>.webp: otto momenti, casella 240x188; corteo.webp: 3 colonne x 4; carro.webp: 4 x 3. Con _p la misura per il telefono
import sys,os; from PIL import Image
D,U=sys.argv[1:3]
def apri(n): return Image.open(f'{D}/{n}.png').convert('RGBA')
def salva(F,n,k,q=84):
    F.save(f'{U}/{n}.webp',quality=q,method=6); F.resize((round(F.width*k),round(F.height*k)),Image.LANCZOS).save(f'{U}/{n}_p.webp',quality=q,method=6); print(n,F.size)
for p in ('vis','rom','fra','unn'):
    if not os.path.exists(f'{D}/ass_{p}_0.png'): continue
    F=Image.new('RGBA',(102*8,212*9),(0,0,0,0))
    for n in range(9):
        im=apri(f'ass_{p}_{n}')
        for k in range(8): cx=300*k+150; F.paste(im.crop((cx-51,0,cx+51,212)),(102*k,212*n))
    salva(F,'ass_'+p,.66)
    if os.path.exists(f'{D}/cav_{p}.png'):
        im=apri('cav_'+p); F=Image.new('RGBA',(240*4,188*2),(0,0,0,0))
        for k in range(8): cx=300*k+150; F.paste(im.crop((cx-120,0,cx+120,188)),(240*(k%4),188*(k//4)))
        salva(F,'cav_'+p,.66)
if os.path.exists(f'{D}/mar_00.png'):
    F=Image.new('RGBA',(1040*3,264*4),(0,0,0,0))
    for n in range(12): F.paste(apri(f'mar_{n:02d}').resize((1040,264),Image.LANCZOS),(1040*(n%3),264*(n//3)))
    salva(F,'corteo',.7)
if os.path.exists(f'{D}/car_00.png'):
    F=Image.new('RGBA',(480*4,170*3),(0,0,0,0))
    for n in range(12): F.paste(apri(f'car_{n:02d}'),(480*(n%4),170*(n//4)))
    salva(F,'carro',.6)
