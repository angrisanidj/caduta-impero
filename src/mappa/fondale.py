"""Fondale della carta, secondo passo (si veda fondale.mjs): dalle quote dei tasselli scrive due immagini, sul modello del rilievo di «Il Senato da Silla ad Augusto».
  carta-mare.webp   il mare coi fondali (colore per profondita', ombreggiato piano); sulla terra il colore dell'acqua bassa, perche' li' lo copre la terraferma vettoriale
  carta-luce.webp   la luce del rilievo in grigio: 128 = piano. La pagina la fonde sui colori con «hard-light»: i versanti in ombra scuriscono, quelli in luce schiariscono

Uso: python fondale.py ../../img
"""
import glob, os, sys
import numpy as np
from PIL import Image, ImageFilter

DEST, QUI, Z = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grezzi', 'quote'), 6
with open(os.path.join(QUI, 'griglia.bin'), 'rb') as f:
    w, h = np.fromfile(f, dtype=np.int32, count=2); mpp = float(np.fromfile(f, dtype=np.float32, count=1)[0]); g = np.fromfile(f, dtype=np.float32).reshape(h, w, 2)
T = [tuple(map(int, os.path.basename(p)[:-4].split('_')[1:])) for p in glob.glob(QUI + '/6_*.png')]
X0, Y0 = min(t[0] for t in T), min(t[1] for t in T)
M = np.zeros(((max(t[1] for t in T) - Y0 + 1) * 256, (max(t[0] for t in T) - X0 + 1) * 256), np.float32)
for x, y in T:
    a = np.asarray(Image.open(f'{QUI}/6_{x}_{y}.png').convert('RGB')).astype(np.float32)
    M[(y - Y0) * 256:(y - Y0 + 1) * 256, (x - X0) * 256:(x - X0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
S = 2 ** Z * 256
u = np.clip((g[..., 0] + 180) / 360 * S - X0 * 256 - .5, 0, M.shape[1] - 1.01)
v = np.clip((1 - np.arcsinh(np.tan(np.radians(g[..., 1]))) / np.pi) / 2 * S - Y0 * 256 - .5, 0, M.shape[0] - 1.01)
i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j
e = (M[j, i] * (1 - fu) + M[j, i + 1] * fu) * (1 - fv) + (M[j + 1, i] * (1 - fu) + M[j + 1, i + 1] * fu) * fv


def sfoca(a, r):
    k = np.ones(2 * r + 1) / (2 * r + 1)
    for _ in range(2):
        for ax in (0, 1):
            p = np.pad(a, [(r, r) if q == ax else (0, 0) for q in (0, 1)], mode='edge'); c = np.cumsum(np.insert(p, 0, 0, axis=ax), axis=ax, dtype=np.float64)
            a = ((np.take(c, range(2 * r + 1, c.shape[ax]), axis=ax) - np.take(c, range(0, c.shape[ax] - 2 * r - 1), axis=ax)) / (2 * r + 1)).astype(np.float32)
    return a


def luce(a, ex):      # tre luci, la piu' forte da nord-ovest: 1 = terreno piano
    gy, gx = np.gradient(a); gx, gy = gx / mpp * ex, gy / mpp * ex; n = np.sqrt(gx * gx + gy * gy + 1); s = 0; piano = 0
    for lx, ly, lz, p in ((-.62, -.62, .60, .62), (-.95, -.1, .45, .2), (.1, -.95, .45, .18)):
        q = np.sqrt(lx * lx + ly * ly + lz * lz); s = s + p * np.maximum(0, (-gx * lx - gy * ly + lz) / q / n); piano += p * lz / q
    return s / piano


def liscia(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)


terra = np.maximum(e, 0); mare = np.minimum(e, 0)
L = luce(terra, 11) * .62 + luce(sfoca(terra, 4), 20) * .38
d = L - 1
out = 128 + np.where(d < 0, np.tanh(d * 1.25) * 98, np.tanh(d * 1.5) * 84)
out += liscia(1700, 3200, sfoca(terra, 1)) * 34      # le cime piu' alte schiariscono (la neve)
Image.fromarray(np.clip(out, 22, 236).astype(np.uint8)).save(DEST + '/carta-luce.webp', quality=62, method=6)

prof = -sfoca(mare, 3)
SC = [(0, 0xb2d1ca), (40, 0x9bc1c0), (120, 0x86b0b5), (400, 0x719fa9), (1200, 0x5e8d9b), (2500, 0x517f8f), (4500, 0x467283)]
xs = [q[0] for q in SC]
C = np.stack([np.interp(prof, xs, [(q[1] >> s) & 255 for q in SC]) for s in (16, 8, 0)], -1)
C *= (.80 + .20 * np.clip(luce(sfoca(mare, 2), 5), .3, 1.7))[..., None]
Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)).save(DEST + '/carta-mare.webp', quality=66, method=6)
for f in ('carta-luce.webp', 'carta-mare.webp'): print(f, w, 'x', h, os.path.getsize(DEST + '/' + f) // 1024, 'KB')
