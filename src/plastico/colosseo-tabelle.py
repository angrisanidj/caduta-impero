# Impacchetta i fotogrammi di gladiatori e monaco (filmato.py) e scrive la tabella COL_FILM in js/infografiche.js.
# Uso: python -I src/plastico/colosseo-tabelle.py <cartella dei png>     (i png: gg00..gg59, ggq00..ggq59, sq000..sq107, sqq000..sqq107 e i fondi arena_gl.png, arena_gl_q.png)
import sys, os, json, subprocess, re
QUI = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(QUI)); F = sys.argv[1]
USC = os.path.join(R, 'img', 'infografiche', 'plastico', 'colosseo'); T = {}
SERIE = (('ggo', 'gg', 'arena_gl.png', '.56', '3', '76'), ('ggq', 'ggq', 'arena_gl_q.png', '.46', '3', '72'), ('sqo', 'sq', 'arena_gl.png', '.48', '3', '58'), ('sqq', 'sqq', 'arena_gl_q.png', '.36', '3', '28'))      # nome, prefisso, fondo, riduzione, rettangoli per fotogramma, qualita
for nome, pre, fondo, rid, rett, q in SERIE:
    r = subprocess.run([sys.executable, '-I', os.path.join(QUI, 'filmato.py'), F, os.path.join(F, fondo), pre, os.path.join(USC, nome), rid], capture_output=True, text=True, env=dict(os.environ, RETT=rett, QUAL=q, SFUMA='1'))
    if r.returncode: print(r.stderr); sys.exit(1)
    D = json.loads(r.stdout); D['t'] = [round(i / 24, 3) for i in range(len(D['tab']))]; T[nome] = D; print(nome, len(D['tab']), r.stderr.strip(), D['fogli'])
js = os.path.join(R, 'js', 'infografiche.js'); s = open(js, 'rb').read().decode('utf-8')
s, n = re.subn(r'var COL_FILM=\{.*?\}/\*COL_FILM\*/;', lambda m: 'var COL_FILM=' + json.dumps(T, separators=(',', ':')) + '/*COL_FILM*/;', s); assert n == 1
open(js, 'wb').write(s.encode('utf-8'))
