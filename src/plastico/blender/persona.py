# una persona intera, in posa e vestita: blender --background --python persona.py -- nome [svelta]   -> pronte/<nome>.blend e prove/<nome>-intera.png
import sys,os,traceback,time,math; Q=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,Q); os.chdir(Q)
import bpy,umano,posa,vesti,importlib; from mathutils import Vector; from gente import GENTE; import glob; MO=[importlib.import_module(os.path.basename(x)[:-3]) for x in sorted(glob.glob(os.path.join(Q,'scene_*.py')))]; PE={}; [PE.update(x.PERSONE) for x in MO]; [GENTE.update(getattr(x,'GENTE',{})) for x in MO]
a=sys.argv[sys.argv.index('--')+1:]; nome=a[0]; SV='svelta' in a; os.makedirs('pronte',exist_ok=True)
def tavolo(x0,y0,lx,ly,z):
    bpy.ops.mesh.primitive_cube_add(location=(x0,y0,z-.02)); q=bpy.context.object; q.scale=(lx/2,ly/2,.02); q.name='urto tavolo'; q.hide_render=True; vesti.urto(q); return q
try:
    t=time.time(); [bpy.data.objects.remove(x) for x in list(bpy.data.objects)]; o=dict(GENTE[nome],nome=nome); b,r=umano.corpo(o); umano.pelle(b,**o.get('cute',{})); umano.testa(b,o) if not o.get('statua') else umano.senza(b,'eyebrow'); print('CORPO %.1f'%(time.time()-t),flush=True)
    ps=[(m,m.show_viewport) for m in b.modifiers if m.type in('PARTICLE_SYSTEM','SUBSURF')]; [setattr(m,'show_viewport',False) for m,_ in ps]
    F=PE[nome](b,r,SV); print('VESTE %.1f'%(time.time()-t),flush=True)
    if len(F['stoffe'])>1:      # la veste di sotto urta solo il corpo (e il mobilio): il mantello, scendendo con le braccia, le arrotolava la gonna in vita
        k=bpy.data.collections.new('urti della veste'); bpy.context.scene.collection.children.link(k); [k.objects.link(x) for x in bpy.data.objects if x not in F['stoffe'] and not x.get('solo_manto') and any(m.type=='COLLISION' for m in x.modifiers)]
        for x in F['stoffe'][:-1]: next(m for m in x.modifiers if m.type=='CLOTH').collision_settings.collection=k
    vesti.cuoci(F['fine'],t); print('CADUTA %.1f'%(time.time()-t),flush=True)
    for x in F['stoffe']: vesti.ferma(x,F.get('spesso',.0025),1)
    if len(F['stoffe'])>1 and F.get('sotto',True):
        cu=next((x for x in bpy.data.objects if x.name.startswith(b.name+'.urto')),None)
        if cu: [vesti.sotto_manto(F['stoffe'][i],F['stoffe'][-1],cu) for i in range(len(F['stoffe'])-1)]
        ci=bpy.data.objects.get('cintura')
        if cu and ci: vesti.ferma(ci,0,0); vesti.sotto_manto(ci,F['stoffe'][-1],cu,sotto=.004)      # anche la cintura non buca il manto
    bpy.context.scene.frame_set(F['fine']); [setattr(m,'show_viewport',s) for m,s in ps]
    if F.get('cose'): F['cose']()
    cu=next((x for x in bpy.data.objects if x.name.startswith(b.name+'.urto')),None)
    if F.get('sotto',True) and cu:      # corazza e strisce di cuoio restano sotto il mantello
        for x in [x for x in bpy.data.objects if x.type=='MESH' and x.name.split('.')[0] in ('corazza','squame','striscia','borchia')]:
            Mx=x.matrix_world.copy(); vesti.ferma(x,0,0); x.data.transform(Mx); x.matrix_world.identity()
            if len(F['stoffe'])>1: vesti.sotto_manto(x,F['stoffe'][-1],cu,vicino=.055,sotto=.007)
            if x.name.split('.')[0] in ('corazza','squame'): vesti.sotto_manto(F['stoffe'][0],x,cu,vicino=.03,sotto=.006)      # e la tunica non buca la corazza (30 dicembre 2026, fuga3)
    for x in list(bpy.data.objects):
        if 'urto' in x.name or (x.field and x.field.type!='NONE'): bpy.data.objects.remove(x)      # via anche il vento: spianava capelli, barba e sopracciglia
    vesti.scopri(b,F['vista']); bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f'pronte/{nome}.blend')); print('PRONTA %.1f'%(time.time()-t),flush=True)
except Exception: traceback.print_exc()
