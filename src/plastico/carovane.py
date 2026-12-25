# i dodici momenti della carovana in un foglio (4 colonne x 3 righe): python carovane.py <cartella dei png> <uscita> [popoli]
import sys; from PIL import Image
D,U=sys.argv[1:3]; K=sys.argv[3:] or ['goti','unni','vandali','ostrogoti','longobardi']; w,h=440,168
for k in K:
    F=Image.new('RGBA',(w*4,h*3),(0,0,0,0))
    for n in range(12): F.paste(Image.open(f'{D}/cam_{k}_{n:02d}.png').convert('RGBA').resize((w,h),Image.LANCZOS),((n%4)*w,(n//4)*h))
    F.save(f'{U}/cam_{k}.webp',quality=82,method=6); print(k)
