# La geometria di esporta.mjs in un file leggero: la maglia di base com'e', i corpi (migliaia di triangoli minuscoli l'uno) raggruppati su una griglia di pochi millimetri. python riduci.py geo/q5
import numpy as np, json, sys, os
B=sys.argv[1]; J=json.load(open(B+'.json')); D=np.memmap(B+'.bin',dtype=np.float32,mode='r').reshape(-1,10); nb=J['tratti'][0][1]; base=np.array(D[:nb]); V=[]; F=[]; K=[]; o=0
# facce doppie (30 dicembre 2026): il vecchio disegno vedeva una faccia sola e i modelli ne scrivono due uguali e opposte; in Blender due facce coincidenti fanno macchie nere. Resta quella rivolta a chi guarda. Le case (q, dm, tm) restano com'erano
import re,math
if not re.search(r'geo/(q\d|dm|tm)',B.replace('\\','/')) and nb>=6:
    T=base[:,:3].reshape(-1,3,3); C=T.mean(1); N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); el=math.radians(J['vista'].get('el',48)); W=np.array([0,math.sin(el),math.cos(el)]); A=np.linalg.norm(N,axis=1); f=N@W/np.maximum(A,1e-12)
    P=np.sort(np.round(T*500).astype(np.int32),1); h=np.zeros(len(P),np.uint64)
    for j in range(9): h=h*np.uint64(1099511628211)+P[:,j//3,j%3].astype(np.int64).astype(np.uint64)
    o_=np.lexsort((-np.round(f,3),h)); hh=h[o_]; dop=np.zeros(len(P),bool); dop[1:]=hh[1:]==hh[:-1]; via=np.zeros(len(P),bool); via[o_]=dop; print('facce doppie tolte',int(via.sum()),'su',len(P)); base=base[np.repeat(~via,3)]
    # anche i quadrati doppi tagliati sull'altra diagonale (31 dicembre 2026: l'anello di strada attorno al Colosseo usciva a spicchi neri): stessi quattro vertici, due triangoli diversi
    T=base[:,:3].reshape(-1,3,3); q=np.where((np.abs(T[:-1,0]-T[1:,0]).max(1)<1e-5)&(np.abs(T[:-1,2]-T[1:,1]).max(1)<1e-5))[0]
    if len(q)>1:
        q=q[np.r_[True,np.diff(q)>1]]; X=np.round(np.concatenate([T[q],T[q+1][:,2:3]],1)*500).astype(np.int64); k=np.ascontiguousarray(np.take_along_axis(X,np.lexsort((X[...,2],X[...,1],X[...,0]),axis=1)[...,None],1).reshape(len(q),12)); h=np.zeros(len(q),np.uint64)
        for j in range(12): h=h*np.uint64(1099511628211)+k[:,j].astype(np.uint64)
        N=np.cross(T[q][:,1]-T[q][:,0],T[q][:,2]-T[q][:,0]); f=N@W/np.maximum(np.linalg.norm(N,axis=1),1e-12); o_=np.lexsort((-np.round(f,3),h)); hh=h[o_]; dop=np.zeros(len(q),bool); dop[1:]=hh[1:]==hh[:-1]; w_=q[o_[dop]]; via=np.zeros(len(T),bool); via[w_]=True; via[w_+1]=True; print('quadrati doppi tolti',len(w_)); base=base[np.repeat(~via,3)]
passo=float(sys.argv[2]) if len(sys.argv)>2 else .011
passo2=float(sys.argv[3]) if len(sys.argv)>3 else None      # passo dei pezzi piccoli: teste, capelli, mani, scarpe (il viso si perde per primo)
STA=[]      # pezzi secondari fatti di poche facce grandi: pareti e soffitto della stanza, non corpi (prima uscivano di stoffa)
for a,n,_ in J['tratti'][1:]:
    d=np.array(D[a:a+n]);
    if n<2000:
        tr=d[:,:3].reshape(-1,3,3)
        if np.linalg.norm(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]),axis=1).max()>6: STA.append(d); continue
    pz=passo2 if passo2 and (d[:,:3].max(0)-d[:,:3].min(0)).max()<.45 else passo; q=np.floor(d[:,:3]/pz).astype(np.int64); q-=q.min(0); k=q[:,0]*1000003+q[:,1]*1009+q[:,2]*7919*1000003; u,i,inv,c=np.unique(k,return_index=True,return_inverse=True,return_counts=True); m=len(u)
    v=np.stack([np.bincount(inv,d[:,j],m)/c for j in range(3)],1).astype(np.float32); col=d[i,6:9]; f=inv.reshape(-1,3); f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])]; s=np.sort(f,1); _,t=np.unique(s[:,0].astype(np.int64)*m*m+s[:,1].astype(np.int64)*m+s[:,2],return_index=True); f=f[np.sort(t)]
    V.append(v); F.append((f+o).astype(np.int32)); K.append(col); o+=m
np.savez(B+'.npz',base=base,stanza=np.concatenate(STA) if STA else np.zeros((0,10),np.float32),v=np.concatenate(V) if V else np.zeros((0,3),np.float32),f=np.concatenate(F) if F else np.zeros((0,3),np.int32),c=np.concatenate(K) if K else np.zeros((0,3),np.float32)); print(B,'corpi',len(J['tratti'])-1,'triangoli',sum(len(x) for x in F),'da',(len(D)-nb)//3,'peso MB',round(os.path.getsize(B+'.npz')/1e6,1))
