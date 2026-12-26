# Da una serie di fotogrammi del plastico a un filmato per le infografiche (25 dicembre 2026).
# python -I src/plastico/filmato.py <cartella dei fotogrammi png> <fondo.png> <prefisso, es. L> <uscita senza estensione> <riduzione 0-1> [tempi.json]
# Di ogni fotogramma si tengono al piu' DUE ritagli: i rettangoli di cio' che cambia rispetto al fondo (di solito il corpo e l'ombra), coi bordi sfumati, cosi' non si vede dove finiscono. I ritagli stanno in fogli webp (<uscita>0.webp, <uscita>1.webp ...).
# Stampa la tabella per js/infografiche.js (funzione filmato): per ogni fotogramma 0 oppure un elenco di [foglio, x, y, w, h, X, Y, W, H], con X,Y,W,H in millesimi della tavola.
import sys, os, json
from PIL import Image, ImageChops, ImageFilter, ImageDraw
CART, FONDO, PRE, USC, RID = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], float(sys.argv[5])
LATO = 2048; SOGLIA = 9; MARG = 12; RETT = int(os.environ.get('RETT', '2')); Q = int(os.environ.get('Q', os.environ.get('QUAL', '80')))
visti = {}      # ritagli identici (stesso posto, stessi punti): si tengono una volta sola
base = Image.open(FONDO).convert('RGB'); L, A = base.size
nomi = sorted(f for f in os.listdir(CART) if f.startswith(PRE) and f[len(PRE):-4].isdigit() and f.endswith('.png'))
pezzi = []; chi = []
def area(q): return (q[2]-q[0]+2*MARG)*(q[3]-q[1]+2*MARG) if q else 0
def dividi(m, q):      # il taglio, verticale o orizzontale, che lascia meno superficie vuota; se non serve resta un rettangolo solo
    meglio = (area(q)*.92, [q])
    for ax in (0, 1):
        for c in range(q[ax]+16, q[ax+2]-16, 16):
            due = [(q[0], q[1], c, q[3]), (c, q[1], q[2], q[3])] if ax == 0 else [(q[0], q[1], q[2], c), (q[0], c, q[2], q[3])]; r = []
            for d in due:
                b = m.crop(d).getbbox()
                if b: r.append((b[0]+d[0], b[1]+d[1], b[2]+d[0], b[3]+d[1]))
            v = sum(map(area, r))
            if v < meglio[0]: meglio = (v, r)
    return meglio[1]
for n in nomi:
    im = Image.open(os.path.join(CART, n)).convert('RGB'); d = ImageChops.difference(im, base); r, g, b = d.split(); m = ImageChops.lighter(ImageChops.lighter(r, g), b).point(lambda v: 255 if v > SOGLIA else 0).filter(ImageFilter.MedianFilter(5))      # i punti isolati non contano
    chi.append([]); mb = m.filter(ImageFilter.MedianFilter(9)); bb = mb.getbbox()      # il ritaglio si misura senza le briciole lontane; la maschera tiene il dettaglio
    if not bb: continue
    # maschera: cio' che cambia, allargato e sfumato; fuori resta il fondo della tavola, che e' identico
    rett = dividi(mb, bb)
    while len(rett) < RETT:      # con la variabile RETT=3 il rettangolo piu' grande si taglia ancora
        k = max(range(len(rett)), key=lambda i: area(rett[i])); altri = dividi(mb, rett[k])
        if len(altri) < 2: break
        rett[k:k+1] = altri
    for bb in rett:
        x0, y0, x1, y1 = max(0, bb[0]-MARG), max(0, bb[1]-MARG), min(L, bb[2]+MARG), min(A, bb[3]+MARG)
        mk = m.crop((x0, y0, x1, y1)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3)).point(lambda v: min(255, int(v*1.6)))
        q = im.crop((x0, y0, x1, y1)); w, h = max(1, round((x1-x0)*RID)), max(1, round((y1-y0)*RID))
        if RID < 1: q = q.resize((w, h), Image.LANCZOS); mk = mk.resize((w, h), Image.LANCZOS)
        if os.environ.get('SFUMA'):      # dove due ritagli si toccano l'orlo sfuma in pochi pixel: senza, si vede una riga scura (i colori del vuoto entrano nella compressione)
            R = Image.new('L', (w, h), 0); D = ImageDraw.Draw(R)
            for i in range(5): D.rectangle([i, i, w-1-i, h-1-i], outline=min(255, i*64))
            if w > 10 and h > 10: D.rectangle([5, 5, w-6, h-6], fill=255); mk = ImageChops.multiply(mk, R)
        q = q.convert('RGBA'); q.putalpha(mk); k_ = (x0, y0, x1, y1, q.tobytes())
        if k_ not in visti: visti[k_] = len(pezzi); pezzi.append([q, x0/L, y0/A, (x1-x0)/L, (y1-y0)/A])
        chi[-1].append(visti[k_])
# scaffali: i ritagli in ordine di altezza
ord_ = sorted(range(len(pezzi)), key=lambda i: -pezzi[i][0].size[1]); fogli = []; dove = {}
for i in ord_:
    w, h = pezzi[i][0].size
    for k, f in enumerate(fogli):
        ok = False
        for s in f['scaf']:
            if h <= s[1] and s[2]+w+2 <= LATO: dove[i] = (k, s[2], s[0]); s[2] += w+2; ok = True; break
        if not ok and f['y']+h+2 <= LATO: f['scaf'].append([f['y'], h, w+2]); dove[i] = (k, 0, f['y']); f['y'] += h+2; ok = True
        if ok: break
    else:
        fogli.append({'scaf': [[0, h, w+2]], 'y': h+2}); dove[i] = (len(fogli)-1, 0, 0)
mis = []
for k, f in enumerate(fogli):
    LX = max(s[2] for s in f['scaf']); t = Image.new('RGBA', (LX, f['y']), (0, 0, 0, 0))
    for i, d in dove.items():
        if d[0] == k:
            if os.environ.get('SFUMA'):      # il colore dell'orlo si ripete nel margine, trasparente
                q = pezzi[i][0]
                for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                    o = q.copy(); o.putalpha(0); t.paste(o, (d[1]+dx, d[2]+dy))
            t.paste(pezzi[i][0], (d[1], d[2]))
    t.save(USC+str(k)+'.webp', 'WEBP', quality=Q, alpha_quality=Q, method=6); mis.append([LX, f['y']])
riga = lambda i: [dove[i][0], dove[i][1], dove[i][2], pezzi[i][0].size[0], pezzi[i][0].size[1]]+[round(v*1000, 1) for v in pezzi[i][1:]]
tab = [[riga(i) for i in c] or 0 for c in chi]
print(json.dumps({'fogli': mis, 'tab': tab}, separators=(',', ':')))
print('MB decodificati', round(sum(a*b for a, b in mis)*4/1e6, 1), 'KB', [os.path.getsize(USC+str(k)+'.webp')//1024 for k in range(len(mis))], file=sys.stderr)
