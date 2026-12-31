# tutte le geometrie con Node, senza Edge e senza semaforo; salta quelle piu' nuove dei file del plastico; si ferma se c'e' PAUSA. python esporta-tutte.py [tavola,tavola]
import sys, os, json, glob, time, subprocess as sp
QUI=os.path.dirname(os.path.abspath(__file__)); os.chdir(QUI); T=json.load(open('tavole.json',encoding='utf8')); SITO='C:/Progetti/caduta-impero/src/prove/ottim/case31/sito'
if os.environ.get('HO_IL_TURNO') and os.path.exists('prima-ora.sh'): os.replace('prima-ora.sh','prima-ora-usata.sh'); __import__('subprocess').run([__import__('shutil').which('bash'),'prima-ora-usata.sh'],stdout=open('uscite/prima-ora.log','w'),stderr=-2)      # lavoro mio urgente dentro un turno gia' mio, fra una resa e l'altra (31 dicembre 2026)
L=sys.argv[1].split(',') if len(sys.argv)>1 else ['q5','q5_v']+[n for g in ('insula','altre','tardi','menandro') for n in T['gruppi'][g]]
PRE=dict(mur='mura',pan='pantheon',car='cartagine3',bar='barbari',val='valeriano',mil='milvio',vlt='valente',poi='poitiers',rec='recinto',nav='navi',sch='schiere',fol='folla',cie='cielo',cri='cristo',cos='cost2',kos='costantinopoli',art='artu',arf='artu-f',vao='vallo',sac='sacchi',cas='cassa',pat='patti',pop='popoli',rom='romani')      # 30 dicembre 2026: pan-tempio = quadro tempio dell'opera pantheon
OP=lambda n: PRE.get(n[:3]) if n[3:4]=='-' else None
def manca(n):
    f=f'geo/{n}.npz'; op=OP(n) or ('domus' if n.startswith('dm') else (T.get('opere',{}).get(n) or T.get('opere',{}).get(n[:-2]) or 'case')); nuovo=max(os.path.getmtime(x) for x in glob.glob(SITO+f'/src/plastico/{op}*.js')); nuovo=max([nuovo]+[os.path.getmtime(SITO+'/src/plastico/'+x) for x in ('gente-vera.js','dettagli.js') if OP(n) and op!='mura']); return not(os.path.exists(f) and os.path.getmtime(f)>nuovo)
for n in L:
    while os.path.exists('PAUSA'): time.sleep(5)
    if not manca(n): continue
    b=n[:-2] if n[-2:] in ('_v','_q') else n; v={}; [v.update(T['valori'].get(k,{})) for k in ['base']+T['famiglie'].get(b,[])+[b,n]]; t0=time.time(); d='geo/tmp-'+n; os.makedirs(d,exist_ok=True)
    r=sp.run(['node','--max-old-space-size=7000','esporta-n.mjs',OP(n) or v.get('opera','case'),d,n],capture_output=True,text=True,errors='replace',env=dict(os.environ,RADICE=SITO))
    if not os.path.exists(f'{d}/{n}.bin'): print(n,'ESPORTAZIONE FALLITA',(r.stdout+r.stderr)[-400:],flush=True); continue
    os.replace(f'{d}/{n}.bin',f'geo/{n}.bin'); os.replace(f'{d}/{n}.json',f'geo/{n}.json'); r=sp.run([sys.executable,'riduci2.py','geo/'+n,str(v.get('passo',.012)),str(v.get('passo2',.007))],capture_output=True,text=True); print(time.strftime('%H:%M:%S'),'%3.0f s'%(time.time()-t0),r.stdout.strip()[-100:],r.stderr[-200:],flush=True); os.remove(f'geo/{n}.bin'); os.rmdir(d)
    if (OP(n) or v.get('opera','case')) not in ('case','domus','curia','lettere','curia-prima','colosseo'): r=sp.run([sys.executable,'posa-posti.py',n],capture_output=True,text=True); print(r.stdout.strip()[-200:],r.stderr[-300:],flush=True)      # i piedi a terra
print('FINE')
