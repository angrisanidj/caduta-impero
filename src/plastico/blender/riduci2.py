# La geometria di esporta.mjs in un file leggero: la maglia di base com'e', i corpi (migliaia di triangoli minuscoli l'uno) raggruppati su una griglia di pochi millimetri. python riduci.py geo/q5
import numpy as np, json, sys, os
B=sys.argv[1]; J=json.load(open(B+'.json')); D=np.memmap(B+'.bin',dtype=np.float32,mode='r').reshape(-1,10); nb=J['tratti'][0][1]; base=np.array(D[:nb]); V=[]; F=[]; K=[]; o=0
passo=float(sys.argv[2]) if len(sys.argv)>2 else .011
passo2=float(sys.argv[3]) if len(sys.argv)>3 else None      # passo dei pezzi piccoli: teste, capelli, mani, scarpe (il viso si perde per primo)
for a,n,_ in J['tratti'][1:]:
    d=np.array(D[a:a+n]); pz=passo2 if passo2 and (d[:,:3].max(0)-d[:,:3].min(0)).max()<.45 else passo; q=np.floor(d[:,:3]/pz).astype(np.int64); q-=q.min(0); k=q[:,0]*1000003+q[:,1]*1009+q[:,2]*7919*1000003; u,i,inv,c=np.unique(k,return_index=True,return_inverse=True,return_counts=True); m=len(u)
    v=np.stack([np.bincount(inv,d[:,j],m)/c for j in range(3)],1).astype(np.float32); col=d[i,6:9]; f=inv.reshape(-1,3); f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])]; s=np.sort(f,1); _,t=np.unique(s[:,0].astype(np.int64)*m*m+s[:,1].astype(np.int64)*m+s[:,2],return_index=True); f=f[np.sort(t)]
    V.append(v); F.append((f+o).astype(np.int32)); K.append(col); o+=m
np.savez(B+'.npz',base=base,v=np.concatenate(V) if V else np.zeros((0,3),np.float32),f=np.concatenate(F) if F else np.zeros((0,3),np.int32),c=np.concatenate(K) if K else np.zeros((0,3),np.float32)); print(B,'corpi',len(J['tratti'])-1,'triangoli',sum(len(x) for x in F),'da',(len(D)-nb)//3,'peso MB',round(os.path.getsize(B+'.npz')/1e6,1))
