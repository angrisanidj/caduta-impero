# Tutte le tavole in fila, riprendibile: python notte.py <gruppo o tavola,tavola..> [prova]    (prova = mezza misura, pochi campioni, in uscite/prove; senza = intera, in uscite/finali)
# Salta cio' che e' gia' fatto; prima di ogni resa aspetta che sparisca PAUSA; si ferma se trova il file FERMA. Le scelte per tavola stanno in tavole.json.
import sys, os, json, re, time, subprocess as sp
QUI=os.path.dirname(os.path.abspath(__file__)).replace('\\','/'); os.chdir(QUI); T=json.load(open('tavole.json',encoding='utf8')); CHI=sys.argv[1]; PROVA='prova' in sys.argv[2:]; B='../blender/blender-4.5.18-windows-x64/blender.exe'; SITO='C:/Progetti/caduta-impero/src/prove/ottim/case31/sito'
nomi=(None if os.environ.get('SOLA') else T['gruppi'].get(CHI)) or CHI.split(','); FUORI='uscite/prove' if PROVA else 'uscite/finali'; os.makedirs(FUORI,exist_ok=True); os.makedirs('geo',exist_ok=True)
def dice(*a): print(time.strftime('%H:%M:%S'),*a,flush=True)
def aspetta():
    d=False
    while os.path.exists('PAUSA') or (os.path.exists('MIA') and not PROVA and not os.environ.get('OLTRE_MIA')) or (os.path.exists('MIE-RESE') and not PROVA and not os.environ.get('SONO_MIA')):      # MIA: la fila intera cede il posto a una prova mia
       
        if not d: dice('PAUSA: aspetto'); d=True
        time.sleep(5)
def valori(n):      # base, poi famiglia, poi tavola
    u=n[-2:] if n[-2:] in ('_v','_q') else ''; b=n[:-2] if u else n; f=T['famiglie'].get(b,[]); v={}; [v.update(T['valori'].get(k,{})) for k in ['base']+f+([x+u for x in f]+[b] if u else [])+[n]]; return v      # _v telefono in piedi, _q telefono del Colosseo
for n in nomi:
    if os.path.exists('FERMA'): dice('FERMA: mi fermo'); break
    u=f'{FUORI}/{n}.png'
    if os.path.exists(u) and os.path.getsize(u)>1000: dice(n,'gia fatta'); continue
    v=valori(n); op=v.pop('opera','case')
    aspetta(); r=sp.run([sys.executable,'esporta-tutte.py',n],capture_output=True,text=True)      # con Node, solo se manca o e' piu' vecchia del plastico
    if not os.path.exists(f'geo/{n}.npz'): dice(n,'ESPORTAZIONE FALLITA',(r.stdout+r.stderr)[-300:]); continue
    aspetta(); v.pop('passo',0); v.pop('passo2',0); v.update(scala='.5' if PROVA else '1',campioni='20' if PROVA else str(v.get('campioni',64)),filo='9'); t=time.time()
    # dal 30 dicembre 2026 ogni resa prende il turno del semaforo: Blender (6 GB) e il browser di un'altra sessione insieme finivano sul disco
    for giro in range(4):
        r=sp.run(([] if os.environ.get('HO_IL_TURNO') else ['node','../../notte/semaforo.mjs','resa-'+n]+(['PRIMA=99'] if os.environ.get('PRECEDENZA') or os.path.exists('PRECEDENZA') else [])+['--'])+[os.path.abspath(B),'--background','--factory-startup','--python','resa2.py','--',f'geo/{n}.json',f'geo/{n}.npz',f'{QUI}/{u}']+[f'{k}={x}' for k,x in v.items() if x not in ('',None)],capture_output=True,text=True,errors='replace')
        if r.returncode!=3: break      # 3 = fila troppo lunga: si rimette in fila
    at=re.search(r'atteso (\d+) s',r.stdout); t+=int(at[1]) if at else 0
    if os.path.exists(u) and not PROVA and op not in ('curia','lettere') and os.path.exists(f'geo/{n}.npz'): os.remove(f'geo/{n}.npz')      # dal 31 dicembre 2026 per tutte le opere: i modelli insieme avevano riempito il disco, e si rifanno da soli
    ok=os.path.exists(u); dice(n,'resa' if ok else 'RESA FALLITA',round(time.time()-t),'s','' if ok else (r.stdout+r.stderr)[-1800:])
dice('FINE',CHI)
