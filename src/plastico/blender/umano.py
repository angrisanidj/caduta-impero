# Persone realistiche per le tavole: corpo di MakeHuman (MPFB, licenza CC0 per il risultato), posa sullo scheletro, capelli e barba a peli veri.
import bpy, math, os, sys
from mathutils import Vector, Matrix
from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
from bl_ext.user_default.mpfb.services.locationservice import LocationService
def corpo(o):      # o: sesso, eta (0..1; .5 = 25 anni, 1 = 90), muscoli, peso, statura, tratti {file: valore}, pelle, occhi, sopracciglia
    d=TargetService.get_default_macro_info_dict(); d.update(gender=o.get('sesso',1.),age=o.get('eta',.6),muscle=o.get('muscoli',.5),weight=o.get('peso',.5),height=o.get('statura',.5),proportions=o.get('proporzioni',.6)); d['race']=dict(asian=0.,caucasian=1.,african=0.); d['race'].update(o.get('razza',{}))
    s=HumanService.get_default_deserialization_settings(); s.update(override_skin_model='ENHANCED_SSS',subdiv_levels=1)
    h=HumanService._create_default_human_info_dict(); h.update(name=o['nome'],phenotype=d,rig='game_engine',eyes='high-poly.mhclo',eyebrows=o.get('sopracciglia','eyebrow006.mhclo'),eyelashes='eyelashes01.mhclo',teeth='teeth_base.mhclo',tongue='tongue01.mhclo',skin_mhmat=o.get('pelle','middleage_caucasian_male.mhmat'),skin_material_type='ENHANCED_SSS',eyes_material_type='PROCEDURAL_EYES',alternative_materials={},color_adjustments={},clothes_material_type='MAKESKIN')
    h['targets']=[{'target':k,'value':v} for k,v in o.get('tratti',{}).items()]
    b=HumanService.deserialize_from_dict(h,s); r=b.parent if b.parent and b.parent.type=='ARMATURE' else next(x for x in bpy.data.objects if x.type=='ARMATURE'); return b,r
def _gruppo(b,nome,pesi):
    g=b.vertex_groups.get(nome) or b.vertex_groups.new(name=nome)
    for i,w in pesi:
        if w>.01: g.add([i],w,'REPLACE')
    return g
def _in(b,nome,min=.5):
    k=b.vertex_groups[nome].index; return {v.index for v in b.data.vertices for q in v.groups if q.group==k and q.weight>=min}
def _co(b):      # posizioni a riposo, coi tratti applicati
    d=bpy.context.evaluated_depsgraph_get(); acc=[(m,m.show_viewport) for m in b.modifiers]
    for m,_ in acc: m.show_viewport=False
    d.update(); e=b.evaluated_get(d); c=[v.co.copy() for v in e.data.vertices]
    for m,s in acc: m.show_viewport=s
    return c
def _sm(a,b,x): t=max(0.,min(1.,(x-a)/(b-a))); return t*t*(3-2*t)
def zone(b,stempia=0.,chierica=0.,copricapo=0.):      # gruppi 'capelli', 'barba', 'baffi' dai punti del viso
    c=_co(b); co=_in(b,'body'); la=_in(b,'lips'); L=sum((c[i] for i in la),Vector())/len(la); ore=_in(b,'ears'); O=Vector((max(c[i].x for i in ore),sum(c[i].y for i in ore)/len(ore),sum(c[i].z for i in ore)/len(ore))); ca=[];ba=[];bf=[]; cima=max(c[i].z for i in co)
    sc=_in(b,'scalp',.2); te=_in(b,'head',.4)|_in(b,'neck_01',.4)
    for i in co&te:
        p=c[i]; x=abs(p.x); z=p.z-L.z; f=-(p.y-L.y)
        if i in la or i in ore: continue
        if i in sc:
            fr=-(p.y-O.y); w=1.-stempia*_sm(.02,.09,fr)*_sm(cima-.10,cima-.02,p.z); w*=_sm(chierica-.007,chierica+.007,math.hypot(p.x,p.y-O.y-.012)) if chierica and p.z>cima-.075 else 1.; w*=1.-_sm(cima-copricapo-.006,cima-copricapo+.006,p.z) if copricapo else 1.; ca.append((i,max(0.,w)))
        alto=.004+_sm(.028,O.x*.92,x)*.034; w=_sm(alto+.010,alto-.012,z)**1.4*_sm(-.080,-.045,z)*_sm(O.y-.004,O.y-.016,p.y)
        if x<.03 and z>-.004: w*=0
        if x<.017 and -.017<z<-.004: w*=.5
        ba.append((i,w)); bf.append((i,_sm(.024,.018,z)*_sm(.002,.006,z)*_sm(.036,.028,x)*_sm(-.03,-.018,f)))
    _gruppo(b,'capelli',ca); _gruppo(b,'barba',ba); _gruppo(b,'baffi',bf); return dict(L=L,O=O,cima=cima)
def _matpelo(nome,chiaro,rosso=.5,bianchi=0.):      # chiaro: 1 = nero, .1 = biondo; bianchi: quota di peli bianchi
    m=bpy.data.materials.new(nome); m.use_nodes=True; n=m.node_tree; n.nodes.clear(); o=n.nodes.new('ShaderNodeOutputMaterial'); h=n.nodes.new('ShaderNodeBsdfHairPrincipled'); h.parametrization='MELANIN'; h.inputs['Melanin Redness'].default_value=rosso; h.inputs['Roughness'].default_value=.38; h.inputs['Radial Roughness'].default_value=.55; h.inputs['Random Color'].default_value=.25; h.inputs['Random Roughness'].default_value=.2
    i=n.nodes.new('ShaderNodeHairInfo'); q=n.nodes.new('ShaderNodeMath'); q.operation='LESS_THAN'; q.inputs[1].default_value=bianchi; x=n.nodes.new('ShaderNodeMix'); x.inputs[2].default_value=chiaro; x.inputs[3].default_value=.04; n.links.new(i.outputs['Random'],q.inputs[0]); n.links.new(q.outputs[0],x.inputs[0]); n.links.new(x.outputs[0],h.inputs['Melanin']); n.links.new(h.outputs[0],o.inputs[0]); return m
def peli(b,gruppo,mat,n=1500,figli=30,lungo=.02,giu=.5,avanti=0.,alza=.3,crespo=.004,ciocca=.2,raggio=.00009,seme=1,caso=.3):
    if mat.name not in b.data.materials: b.data.materials.append(mat)
    m=b.modifiers.new('peli '+gruppo,'PARTICLE_SYSTEM'); p=b.particle_systems[-1]; s=p.settings; p.seed=seme; p.vertex_group_density=gruppo; p.vertex_group_length=gruppo; s.type='HAIR'; s.count=n; s.hair_step=5; s.display_step=4; s.render_step=5; s.use_advanced_hair=True; s.emit_from='FACE'; s.use_modifier_stack=True; s.distribution='RAND'; s.use_even_distribution=True
    v=lungo/4/max(.05,math.sqrt(alza*alza+avanti*avanti+giu*giu)); s.normal_factor=alza*v; s.object_align_factor=(0,-avanti*v,-giu*v); s.factor_random=caso*v;      # in Blender la lunghezza del pelo e' quattro volte la velocita'
    s.brownian_factor=crespo; s.length_random=.35
    s.child_type='INTERPOLATED'; s.child_percent=1; s.rendered_child_count=figli; s.child_length=1.; s.child_length_threshold=.3; s.clump_factor=ciocca; s.roughness_1=crespo*.5; s.roughness_1_size=.02; s.roughness_2=crespo; s.roughness_2_size=.01; s.roughness_endpoint=crespo*.7; s.material=b.data.materials.find(mat.name)+1; s.root_radius=1.; s.tip_radius=.25; s.radius_scale=raggio*2; s.use_close_tip=True; return p

def ciglia(b,mat,n=260,lungo=.010,seme=5):      # sopracciglia a peli: fascia sopra gli occhi
    c=_co(b); co=_in(b,'body'); oc=next(o for o in b.parent.children if 'high-poly' in o.name or 'eye' in o.name.lower() and 'brow' not in o.name and 'lash' not in o.name); E=[v.co for v in oc.data.vertices if v.co.x>0]; e=sum(E,Vector())/len(E); r=[]
    for i in co:
        p=c[i]; x=abs(p.x)-e.x; z=p.z-e.z; ce=.0165+.0035*_sm(-.02,.008,x)-.006*_sm(.010,.030,x); w=_sm(.0040,.0016,abs(z-ce))*_sm(-.021,-.015,x)*_sm(.031,.022,x)*(1. if p.y<e.y+.012 else 0.); r.append((i,w))
    _gruppo(b,'ciglia',r); return peli(b,'ciglia',mat,n,10,lungo,giu=-.12,avanti=0.,alza=.30,crespo=.0010,ciocca=.1,raggio=.00007,seme=seme,caso=.15)
def iride(b,col=(.10,.045,.018)):
    for o in b.parent.children:
        for m in o.data.materials if o.type=='MESH' else []:
            if m and m.use_nodes and 'high-poly' in o.name:
                for n in m.node_tree.nodes:
                    for q in n.inputs:
                        if 'iris' in q.name.lower() and q.type=='RGBA' and not q.is_linked: k=1. if 'min' not in q.name.lower() else .55; q.default_value=(col[0]*k,col[1]*k,col[2]*k,1)
def senza(b,*parti):
    for o in list(b.parent.children):
        if any(p in o.name for p in parti): bpy.data.objects.remove(o)
def pelle(b,tinta=(.62,.40,.27),quanta=.16,ruvida=.50,rughe=.35,lucido=.05):      # carnagione mediterranea e pieghe della pelle dal chiaroscuro della fotografia
    for m in b.data.materials:
        if not m or not m.use_nodes: continue
        for n in list(m.node_tree.nodes):
            if n.type!='GROUP' or 'DiffuseTexture' not in n.node_tree.nodes: continue
            i=n.inputs; i['colorMixIn'].default_value=(*tinta,1); i['colorMixInStrength'].default_value=quanta; i['Roughness'].default_value=ruvida; i['Clearcoat'].default_value=lucido; i['Pore strength'].default_value=.25; i['SSS strength'].default_value=.16
            g=n.node_tree; mx=g.nodes['Mix']; mx.blend_type='MULTIPLY' if quanta>.3 else 'MIX'; bw=g.nodes.new('ShaderNodeRGBToBW'); bu=g.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=rughe; bu.inputs['Distance'].default_value=.004; pr=g.nodes['Principled BSDF']; g.links.new(g.nodes['DiffuseTexture'].outputs[0],bw.inputs[0]); g.links.new(bw.outputs[0],bu.inputs['Height']); g.links.new(g.nodes['Bump'].outputs[0],bu.inputs['Normal']); g.links.new(bu.outputs[0],pr.inputs['Normal'])
CAPO={      # chioma, barba, baffi: lunghezze in metri
 'corti':dict(capelli=(2300,34,.024,dict(giu=.42,avanti=.30,alza=.30))), 'frangia':dict(capelli=(2200,34,.040,dict(giu=.62,avanti=.55,alza=.22))), 'lunghi':dict(capelli=(2300,34,.17,dict(giu=.95,avanti=-.10,alza=.14,crespo=.006,ciocca=.35)),sopra=(1900,32,.080,dict(giu=.16,avanti=.62,alza=.30,crespo=.005,ciocca=.32))) }
def testa(b,o):
    zone(b,o.get('stempia',0.),o.get('chierica',0.),o.get('copricapo',0.)); p=_matpelo(o['nome']+' peli',o.get('scuro',.85),o.get('rosso',.45),o.get('bianchi',.05)); q=_matpelo(o['nome']+' barba',o.get('scuro',.85)*.86,o.get('rosso',.45),o.get('bianchibarba',o.get('bianchi',.05)))
    n,f,l,k=CAPO[o.get('chioma','corti')]['capelli']; peli(b,'capelli',p,n,f,o.get('lchioma',l),seme=o.get('seme',1),**k)
    if 'sopra' in CAPO[o.get('chioma','corti')]: n,f,l,k=CAPO[o['chioma']]['sopra']; k=dict(k,**o.get('ksopra',{})); peli(b,'capelli',p,n,f,o.get('lsopra',l),seme=o.get('seme',1)+1,**k)      # la calotta: i capelli lunghi pettinati in giu' lasciavano nuda la cima; qui una frangia pettinata in avanti
    if o.get('barba'): fo=o.get('folta',1.); peli(b,'barba',q,int(620*fo),24,o['barba'],giu=.70,avanti=.18,alza=.36,crespo=.0042,ciocca=.42,raggio=.00007,seme=12,caso=.45); peli(b,'baffi',q,int(150*fo),22,min(.012,o.get('baffi',o['barba'])),giu=.85,avanti=.05,alza=.28,crespo=.0016,raggio=.00007,seme=13)
    elif o.get('baffi'): peli(b,'baffi',q,int(230*o.get('folta',1.)),24,o['baffi'],giu=.80,avanti=.06,alza=.30,crespo=.0016,raggio=.00008,seme=13)      # soli baffi, senza barba (Carlo Magno sul denaro dell'813 circa)
    senza(b,'eyebrow'); ciglia(b,p); iride(b,o.get('iride',(.10,.045,.018)))
