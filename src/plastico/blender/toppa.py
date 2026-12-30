# toppa.py <tavola> <x,y,w,h in punti>: rifa' solo un riquadro di una tavola gia' finita (la forma si riesporta dal plastico corretto) e lo incolla col bordo sfumato; l'originale resta in uscite/finali-vecchie
import sys,os,json,time,shutil,subprocess as sp,numpy as np; from PIL import Image
QUI=os.path.dirname(os.path.abspath(__file__)).replace('\\','/'); os.chdir(QUI); T=json.load(open('tavole.json',encoding='utf8')); B='../blender/blender-4.5.18-windows-x64/blender.exe'; n=sys.argv[1]; x,y,w,h=map(int,sys.argv[2].split(','))
u=n[-2:] if n[-2:] in ('_v','_q') else ''; b=n[:-2] if u else n; f=T['famiglie'].get(b,[]); v={}; [v.update(T['valori'].get(k,{})) for k in ['base']+f+([k+u for k in f]+[b] if u else [])+[n]]
while os.path.exists('PAUSA') or os.path.exists('MIA'): time.sleep(5)
[os.path.exists(f'geo/{n}.{e}') and os.remove(f'geo/{n}.{e}') for e in ('npz','json','bin') if not os.environ.get('ESPORTATA')]; sp.run([sys.executable,'esporta-tutte.py',n],capture_output=True); F=f'uscite/finali/{n}.png'; im=Image.open(F).convert('RGBA'); W,H=im.size; os.makedirs('uscite/toppe',exist_ok=True); o=f'{QUI}/uscite/toppe/{n}.png'
[v.pop(k,0) for k in ('passo','passo2','opera')]; v.update(scala='1',campioni=str(v.get('campioni',64)),filo='9',taglio=f'{x/W:.6f},{y/H:.6f},{(x+w)/W:.6f},{(y+h)/H:.6f}'); t=time.time()
r=sp.run([B,'--background','--factory-startup','--python','resa2.py','--',f'geo/{n}.json',f'geo/{n}.npz',o]+[f'{k}={q}' for k,q in v.items() if q not in ('',None)],capture_output=True,text=True,errors='replace')
if not os.path.exists(o): sys.exit('TOPPA FALLITA '+(r.stdout+r.stderr)[-500:])
p=Image.open(o).convert('RGBA'); print(n,p.size,'attesa',(w,h),round(time.time()-t),'s'); assert abs(p.width-w)<2 and abs(p.height-h)<2
a=np.asarray(im).astype(float); q=np.asarray(p.resize((w,h))).astype(float); s=8; g=np.minimum(np.minimum(np.arange(w)+1 if x>0 else np.full(w,s),np.arange(w)[::-1]+1 if x+w<W else np.full(w,s))[None,:],np.minimum(np.arange(h)+1 if y>0 else np.full(h,s),np.arange(h)[::-1]+1 if y+h<H else np.full(h,s))[:,None]); m=np.clip(g/s,0,1)[...,None]
z=a[y:y+h,x:x+w]; print('scarto al bordo',round(float(np.abs(z-q)[(m[...,0]<.6)].mean()),2)); shutil.copy2(F,f'uscite/finali-vecchie/{n}-prima-toppa.png'); a[y:y+h,x:x+w]=z*(1-m)+q*m; Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA').save(F); print('TOPPA MESSA',n)
