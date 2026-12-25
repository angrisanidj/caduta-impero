# i fogli di «Dove finirono i Romani» (romani.js): python viandanti.py <cartella dei png> <img/infografiche>
#   popoli-romani.webp: 8 figure x 13 righe (la prima ferma, poi i dodici momenti del passo), casella 80x112
#   viandanti.webp: 30 colonne (6 persone x 5 direzioni) x 12 momenti, casella 84x132 (60 punti per metro); viandanti_p.webp per il telefono
import sys; from PIL import Image
D,U=sys.argv[1:3]
def apri(n): return Image.open(f'{D}/{n}.png').convert('RGBA')
F=Image.new('RGBA',(640,112*13),(0,0,0,0)); F.paste(apri('r0').resize((640,112),Image.LANCZOS),(0,0))
for n in range(12): F.paste(apri(f'via_{n:02d}').resize((640,112),Image.LANCZOS),(0,112*(n+1)))
F.save(U+'/popoli-romani.webp',quality=86,method=6); print(F.size)
F=Image.new('RGBA',(30*84,12*132),(0,0,0,0))
for n in range(12):
    im=apri(f'gen_{n:02d}')
    for k in range(30): F.paste(im.crop((120*k+18,0,120*k+102,132)),(84*k,132*n))
F.save(U+'/viandanti.webp',quality=84,method=6); print(F.size)
F.resize((round(F.width*.75),round(F.height*.75)),Image.LANCZOS).save(U+'/viandanti_p.webp',quality=84,method=6)
