"""Le vedute di Roma da png a webp (26 dicembre 2026; si veda src/roma/vedute.mjs).
python -I -X utf8 src/roma/vedute.py <cartella dei png>
Scrive img/vedute/<anno>.webp (1600 x 1000), <anno>_t.webp (900 x 648, il riquadro del telefono), <anno>_v.webp (720 x 1280, il velo in piedi)."""
import os, re, sys
from PIL import Image
da = sys.argv[1]; su = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img', 'vedute'); os.makedirs(su, exist_ok=True); peso = {}
def salva(im, nome, q):
    f = os.path.join(su, nome); im.save(f, 'WEBP', quality=q, method=6); k = re.sub(r'^\d+', '', nome); peso.setdefault(k, []).append(os.path.getsize(f))
for f in sorted(os.listdir(da)):
    m = re.match(r'^(\d+)(_v)?\.png$', f)
    if not m: continue
    im = Image.open(os.path.join(da, f)).convert('RGB'); L, A = im.size
    if m[2]: salva(im.resize((720, 1280), Image.LANCZOS), m[1] + '_v.webp', 74)
    else:
        salva(im, m[1] + '.webp', 78); l = round(A * 1000 / 720); x = max(0, (L - l) // 2); salva(im.crop((x, 0, x + min(l, L), A)).resize((900, 648), Image.LANCZOS), m[1] + '_t.webp', 76)
for k, v in peso.items(): print(k, len(v), 'file, in media', sum(v) // len(v) // 1024, 'KB, in tutto', round(sum(v) / 1048576, 1), 'MB')
