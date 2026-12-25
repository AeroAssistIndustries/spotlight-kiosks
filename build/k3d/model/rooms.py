"""The kiosk in real rooms.  usage: python rooms.py SHOT width samples out.png   SHOT: lobby | lobby_wide | showroom | clinic | cafe"""
import bpy, sys, math, time, random, os; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import model, mats
from mathutils import Vector, Matrix
SHOT,W,SPP,OUT=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
src=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/studio.py').read(); pre=src[:src.index("t=time.time()\nAR=")]
_a=sys.argv; exec(compile(pre,'studio_pre','exec')); t=time.time(); rnd=random.Random(5)
P=mats.principled; E=mats.emission
AR={'lobby':(4,3),'lobby_tall':(4,5),'showroom':(4,3),'clinic':(4,3),'cafe':(4,3)}[SHOT]; engine(W,int(W*AR[1]/AR[0]),SPP); sc.cycles.max_bounces=10; sc.cycles.diffuse_bounces=5; sc.cycles.adaptive_threshold=.02; sc.view_settings.exposure=.35
S=sc.collection
def mk(name,me,mat,loc=(0,0,0),rot=(0,0,0),smooth=40):
    o=bpy.data.objects.new(name,me); S.objects.link(o); o.location=loc; o.rotation_euler=rot; me.materials.clear(); me.materials.append(mat)
    if smooth:
        for p in me.polygons: p.use_smooth=True
        me.set_sharp_from_angle(angle=math.radians(smooth))
    return o
def slab(w,d,h,mat,loc,r=.01,bev=.004,rot=0,name='slab'):  # box standing on z=loc.z, footprint w x d
    c=model.curve_plate(name,[model.rr(w,d,r,0,0,5)],0,h,min(bev,h/2.1),2); return mk(name,c.data,mat,loc,(0,0,rot))
def cyl(r,h,mat,loc,bev=.003,n=48,rot=(0,0,0)): c=model.curve_plate('cyl',[model.circ(r,0,0,n)],0,h,min(bev,h/2.1),2); return mk('cyl',c.data,mat,loc,rot)
def lathe(prof,mat,loc,n=48,rot=(0,0,0)):
    v=[];f=[]
    for i in range(n):
        a=math.tau*i/n
        for (r,z) in prof: v.append((r*math.cos(a),r*math.sin(a),z))
    m=len(prof)
    for i in range(n):
        for j in range(m-1): a=i*m+j; b=((i+1)%n)*m+j; f.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new('lathe'); me.from_pydata(v,[],f); return mk('lathe',me,mat,loc,rot,50)
def plane(w,d,mat,loc,rot=(0,0,0)):
    me=bpy.data.meshes.new('p'); me.from_pydata([(-w/2,-d/2,0),(w/2,-d/2,0),(w/2,d/2,0),(-w/2,d/2,0)],[],[(0,1,2,3)]); return mk('p',me,mat,loc,rot,0)
def cushion(w,d,h,mat,loc,rot=(0,0,0),puff=.03):
    import bmesh
    me=bpy.data.meshes.new('cush'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=5,use_grid_fill=True)
    for v in bm.verts:
        x,y,z=v.co; k=1-(2*x)**4*.5-(2*y)**4*.5; v.co=((x*w)*(1-.05*(2*z)**2),(y*d)*(1-.05*(2*z)**2),z*h+math.copysign(1,z)*puff*max(k,0)*(abs(z)>.49))
    bm.to_mesh(me); bm.free(); o=mk('cush',me,mat,loc,rot,0); b=o.modifiers.new('b','BEVEL'); b.width=min(h,w,d)*.22; b.segments=3; b.limit_method='ANGLE'; b.angle_limit=.6; s=o.modifiers.new('s','SUBSURF'); s.levels=1; s.render_levels=2
    for p in me.polygons: p.use_smooth=True
    return o
def tex_nodes(m): nt=m.node_tree; return nt,nt.links.new,[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'][0]
def wood(n,a,b,scale=(1,1,1),rough=.38,coat=.15):
    m=P(n,a,rough,0,coat=coat); nt,L,bs=tex_nodes(m); tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=scale; ns=nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2; ns.inputs['Detail'].default_value=8; ns.inputs['Distortion'].default_value=.6; cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.32; cr.color_ramp.elements[0].color=(*a,1); cr.color_ramp.elements[1].position=.70; cr.color_ramp.elements[1].color=(*b,1)
    oi=nt.nodes.new('ShaderNodeObjectInfo'); ad=nt.nodes.new('ShaderNodeVectorMath'); ad.operation='ADD'; L(tc.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],ad.inputs[0]); L(oi.outputs['Random'],ad.inputs[1]); L(ad.outputs[0],ns.inputs['Vector']); L(ns.outputs[0],cr.inputs[0]); L(cr.outputs[0],bs.inputs['Base Color']); return m
def stone(n,a,b,rough=.12,sc_=1.4,tile=0,grout=(.05,.05,.05)):
    m=P(n,a,rough,0,coat=.35); nt,L,bs=tex_nodes(m); tc=nt.nodes.new('ShaderNodeTexCoord'); ns=nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=sc_; ns.inputs['Detail'].default_value=10; ns.inputs['Roughness'].default_value=.62; ns.inputs['Distortion'].default_value=1.4; L(tc.outputs['Object'],ns.inputs['Vector']); cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.36; cr.color_ramp.elements[0].color=(*a,1); cr.color_ramp.elements[1].position=.66; cr.color_ramp.elements[1].color=(*b,1); L(ns.outputs[0],cr.inputs[0]); out=cr.outputs[0]
    if tile:
        br=nt.nodes.new('ShaderNodeTexBrick'); br.offset=.5; br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=tile*1.6; br.inputs['Row Height'].default_value=tile; br.inputs['Mortar Size'].default_value=.0022; br.inputs['Color1'].default_value=(1,1,1,1); br.inputs['Color2'].default_value=(.86,.86,.86,1); br.inputs['Mortar'].default_value=(*grout,1); L(tc.outputs['Object'],br.inputs['Vector']); mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L(out,mx.inputs[6]); L(br.outputs['Color'],mx.inputs[7]); out=mx.outputs[2]
    L(out,bs.inputs['Base Color']); mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=rough*.6; mr.inputs['To Max'].default_value=rough*1.5; L(ns.outputs[0],mr.inputs[0]); L(mr.outputs[0],bs.inputs['Roughness']); return m
def fabric(n,c,scale=260):
    m=P(n,c,.85,0,spec=.25); nt,L,bs=tex_nodes(m); bs.inputs['Sheen Weight'].default_value=.35; tc=nt.nodes.new('ShaderNodeTexCoord'); ns=nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=scale; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.002; L(tc.outputs['Object'],ns.inputs['Vector']); L(ns.outputs[0],bp.inputs['Height']); L(bp.outputs[0],bs.inputs['Normal']); return m
def plant(loc,h=1.5,n=34,pot=None,seed=1,spread=.42):
    r=random.Random(seed); leaf=P('leaf%d'%seed,(.030,.105,.034),.36,0,coat=.25,spec=.5); stem=P('stem',(.10,.065,.035),.7); pot=pot or P('pot',(.62,.60,.56),.55)
    lathe([(0,.0),(.15,.0),(.19,.30),(.20,.34),(.175,.34),(.17,.28),(0,.28)],pot,loc)
    for i in range(5):
        a=r.uniform(0,6.28); q=r.uniform(.06,.16); model.curve_plate; cu=bpy.data.curves.new('st','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.008; s=cu.splines.new('BEZIER'); s.bezier_points.add(1); s.bezier_points[0].co=(0,0,.28); s.bezier_points[1].co=(q*math.cos(a)*1.6,q*math.sin(a)*1.6,h*r.uniform(.72,.95))
        for b in s.bezier_points: b.handle_left_type=b.handle_right_type='AUTO'
        o=bpy.data.objects.new('st',cu); S.objects.link(o); o.location=loc; cu.materials.append(stem)
    import bmesh
    def leafmesh():
        me=bpy.data.meshes.new('leaf'); v=[];f=[]; L_=r.uniform(.22,.36); Wd=L_*r.uniform(.26,.36); m_=9
        for i in range(m_+1):
            t_=i/m_; w=Wd*math.sin(math.pi*min(1,t_**.75))**.8; z=-.55*L_*t_**2; v+=[(-w,L_*t_,z+w*.35),(0,L_*t_,z),(w,L_*t_,z+w*.35)]
        for i in range(m_): a=i*3; f+=[(a,a+1,a+4,a+3),(a+1,a+2,a+5,a+4)]
        me.from_pydata(v,[],f); return me
    for i in range(n):
        a=r.uniform(0,6.28); z=.42+(h-.42)*(i/n)**.8; q=spread*(.25+.75*math.sin(math.pi*min(1,(z-.3)/(h-.2))))*r.uniform(.15,.55); mk('leaf',leafmesh(),leaf,(loc[0]+q*math.cos(a),loc[1]+q*math.sin(a),loc[2]+z),(r.uniform(.1,.9),r.uniform(-.3,.3),a-math.pi/2),0)
def pendant(x,y,z,r,top,warm=(1,.72,.44),k=9):
    lathe([(0,-r)]+[(r*math.sin(math.pi*i/20),-r*math.cos(math.pi*i/20)) for i in range(1,20)]+[(0,r)],E('glow%.2f%.2f'%(x,y),warm,k),(x,y,z),32); cyl(.0035,top-z-r,P('cord',(.02,.02,.02),.5),(x,y,z+r),0,8); cyl(.03,.05,P('cap',(.55,.38,.16),.25,1.),(x,y,z+r-.01))
def armchair(x,y,rz,fab,leg,s=1.):
    g=bpy.data.objects.new('g',None); S.objects.link(g); g.location=(x,y,0); g.rotation_euler=(0,0,rz); g.scale=(s,s,s); parts=[cushion(.62,.60,.17,fab,(0,-.02,.40)),cushion(.70,.70,.15,fab,(0,0,.27),puff=.0),cushion(.68,.17,.52,fab,(0,.30,.60),(-.18,0,0)),cushion(.12,.62,.32,fab,(-.38,-.01,.44)),cushion(.12,.62,.32,fab,(.38,-.01,.44))]
    for sx in(-1,1):
        for sy in(-1,1): parts.append(cyl(.014,.20,leg,(sx*.29,sy*.27,0),.002,16))
    for p in parts: p.parent=g
    return g
def sofa(x,y,rz,fab,leg,w=2.0):
    g=bpy.data.objects.new('g',None); S.objects.link(g); g.location=(x,y,0); g.rotation_euler=(0,0,rz); parts=[cushion(w,.84,.17,fab,(0,0,.24),puff=0)]; n=3
    for i in range(n): cx=(i-(n-1)/2)*(w-.24)/n; parts+= [cushion((w-.26)/n,.62,.17,fab,(cx,-.06,.40)),cushion((w-.28)/n,.18,.44,fab,(cx,.27,.62),(-.16,0,0))]
    for sx in(-1,1): parts.append(cushion(.15,.80,.38,fab,(sx*(w/2-.04),0,.42)))
    for sx in(-1,1):
        for sy in(-1,1): parts.append(cyl(.016,.16,leg,(sx*(w/2-.12),sy*.32,0),.002,16))
    for p in parts: p.parent=g
def slats(x0,x1,y,h,mat,back,step=.085,w=.045,d=.045):
    plane(x1-x0,h,back,((x0+x1)/2,y+.03,h/2),(math.pi/2,0,0)); n=int((x1-x0)/step); c=model.curve_plate('slat',[model.rr(w,d,.004,0,0,2)],0,h,0); me=c.data
    for i in range(n+1): mk('slat',me if i==0 else me.copy(),mat,(x0+i*step,y,0),(0,0,0),0)
def metal_only(k):
    c=bpy.data.collections.new('metal')
    for p in('panel','base','frame'):
        for o in k.parts.get(p,[]): c.objects.link(o)
    return c
M=mats.kiosk_mats('black',uis=1.55,led=5.)
brass=P('brass',(.72,.50,.22),.22,1.); black=P('blk',(.018,.018,.020),.42,.2); white=P('wh',(.80,.79,.77),.7); warm=(1,.74,.48)
if SHOT.startswith('lobby'):
    world((.05,.07,.10),.5); plane(16,16,stone('floor',(.115,.105,.095),(.22,.205,.185),.10,.9,.9,(.45,.45,.45)),(0,0,0))
    wal=wood('walnut',(.060,.030,.014),(.145,.078,.038),(22,22,1.1)); slats(-6.4,6.4,4.2,3.3,wal,P('dk',(.012,.009,.007),.8))
    plane(16,16,P('ceil',(.70,.69,.67),.85),(0,0,3.3),(math.pi,0,0)); slab(12.6,.05,.05,E('cove',warm,14),(0,4.06,3.20))   # wash along the slats
    for yy in(1.4,-1.2): slab(9.4,.035,.012,E('lin',(1,.86,.70),10),(0,yy,3.284))
    plane(3.2,2.0,E('art',(.05,.12,.13),1.0),(4.75,4.10,1.75),(math.pi/2,0,0)) if 0 else None; plant((4.35,3.3,0),1.9,46,None,9,.6); armchair(3.75,.9,-1.2,fabric('teal2',(.018,.105,.105)),brass,1.05)
    # reception desk, lit stone front
    slab(3.3,.72,1.08,stone('desk',(.55,.52,.47),(.80,.77,.71),.16,1.6),(1.35,2.75,0),.03,.008); slab(3.5,.86,.05,wal,(1.35,2.75,1.08),.03,.008); slab(3.1,.02,.03,E('deskl',warm,14),(1.35,2.37,.05)); slab(3.32,.03,.02,brass,(1.35,2.385,.72))
    for i,(x,y,z,r) in enumerate(((.35,2.7,2.10,.13),(1.1,2.75,2.32,.10),(1.75,2.65,2.02,.15),(2.4,2.8,2.28,.11))): pendant(x,y,z,r,3.3,k=7)
    cyl(.05,.22,P('vase',(.14,.20,.20),.18,0,coat=.6),(.25,2.62,1.13)); slab(.34,.22,.018,P('lap',(.35,.36,.38),.3,1.),(1.9,2.7,1.13),.01)
    # lounge
    slab(3.7,2.7,.014,fabric('rug',(.32,.29,.25),120),(-2.55,.75,0),.02,.004); fb=fabric('teal',(.018,.105,.105)); fc=fabric('cream',(.52,.46,.38)); sofa(-2.7,1.85,0,fc,brass,2.15); armchair(-3.85,.35,1.45,fb,brass,1.05); armchair(-1.45,.40,-1.25,fb,brass,1.05)
    lathe([(0,.36),(.44,.36),(.455,.375),(.455,.395),(.44,.405),(0,.405)],stone('tbl',(.62,.60,.56),(.86,.84,.80),.10,2.2),(-2.65,.55,0)); cyl(.045,.36,brass,(-2.65,.55,0)); cyl(.20,.015,brass,(-2.65,.55,0)); slab(.26,.19,.028,P('book',(.55,.16,.08),.5),(-2.75,.55,.405),.004); slab(.23,.17,.022,P('book2',(.75,.72,.66),.6),(-2.74,.56,.433),.004)
    cyl(.012,1.62,brass,(-4.35,1.75,0)); cyl(.15,.02,brass,(-4.35,1.75,0)); lathe([(.15,1.50),(.22,1.82)],E('shade',(1,.72,.45),5.5),(-4.35,1.75,0)); plant((-.95,2.35,0),1.75,44,None,3,.55); plant((-5.1,.5,0),1.9,46,None,7,.6)
    # tall windows at dusk on the left
    for i in range(5): slab(.05,.09,3.3,black,(-6.35,-3.4+i*1.75,0))
    m=bpy.data.materials.new('dusk'); m.use_nodes=True; nt=m.node_tree; em=nt.nodes.new('ShaderNodeEmission'); tc=nt.nodes.new('ShaderNodeTexCoord'); vo=nt.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=3.1; L=nt.links.new; mp=nt.nodes.new('ShaderNodeMapping'); L(tc.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],vo.inputs['Vector']); cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.0; cr.color_ramp.elements[0].color=(3.2,1.9,.95,1); cr.color_ramp.elements[1].position=.09; cr.color_ramp.elements[1].color=(.030,.060,.115,1); L(vo.outputs['Distance'],cr.inputs[0]); L(cr.outputs[0],em.inputs[0]); em.inputs[1].default_value=1.0; L(em.outputs[0],nt.nodes['Material Output'].inputs[0]); plane(9,3.6,m,(-7.6,0,1.7),(math.pi/2,0,math.pi/2))
    kx,ky=(.70,-2.05) if SHOT=='lobby' else (.35,-1.4); kk,_=kiosk('t43',M,kx,ky,math.radians(-15 if SHOT=='lobby' else -10))
    K=bpy.data.collections['t43']; soft((kx-1.9,ky-1.6,2.6),(kx,ky,1.1),1.0,1.6,(1,.90,.78),36,K); soft((kx+1.8,ky-.5,1.6),(kx,ky,1.0),.4,2.4,(.80,.92,1),46,K); soft((kx+.8,ky+1.8,2.4),(kx,ky,1.2),1.2,1.6,(1,.78,.52),60,K); MC=metal_only(kk); soft((kx-.9,ky-2.4,.55),(kx,ky,.45),1.6,1.0,(1,.90,.78),21,MC)
    soft((-1.5,-3.2,3.1),(-1.2,.6,.4),4.5,1.6,(1,.88,.74),230,glossy=False); soft((-5.9,0,2.0),(-2,0,.6),4.0,2.4,(.55,.72,1),80,glossy=False); soft((2.8,-1.6,3.1),(2.6,1.6,.4),3.0,1.6,(1,.88,.74),90,glossy=False)
    if SHOT=='lobby': cam((-.42,-6.10,1.40),(-.42,0,1.02),36,2.0,4.15)
    else: cam((-.55,-5.6,1.36),(-.10,0,1.02),44,1.8,4.25)
elif SHOT=='showroom':
    world((.30,.34,.40),.6); plane(26,26,stone('floor',(.50,.50,.50),(.66,.66,.66),.07,.5,1.2,(.55,.55,.55)),(0,0,0)); plane(26,8,P('w',(.72,.73,.74),.7),(0,8.5,4),(math.pi/2,0,0)); plane(26,26,P('c',(.80,.80,.80),.9),(0,0,4.4),(math.pi,0,0))
    for x in range(-3,4): slab(.09,9,.03,E('tube',(1,.98,.95),14),(x*1.7,3.2,4.33))
    slab(26,.05,.9,P('band',(.010,.090,.085),.3,0,coat=.5),(0,8.44,3.1))
    # two cars under covers: simple, correct shapes, softly out of focus
    def car(x,y,rz,mat):
        import bmesh
        prof=[(-2.25,.36),(-2.30,.62),(-2.12,.80),(-1.25,.94),(-.55,1.36),(.10,1.46),(.95,1.38),(1.72,1.02),(2.18,.96),(2.28,.70),(2.22,.36)]; v=[];f=[]; W_=[-.90,-.84,-.62,0,.62,.84,.90]; n=len(prof)
        for k,yy in enumerate(W_):
            sh=1-.0*abs(yy)
            for (px,pz) in prof: zz=pz if abs(yy)<.7 else (.36+(pz-.36)*(.93 if abs(yy)<.86 else .62)); v.append((px*(1 if abs(yy)<.8 else .985),yy*(1-.16*max(0,(zz-.92)/.55)),zz))
        for k in range(len(W_)-1):
            for i in range(n-1): a=k*n+i; f.append((a,a+1,a+n+1,a+n))
        me=bpy.data.meshes.new('car'); me.from_pydata(v,[],f); o=mk('car',me,mat,(x,y,0),(0,0,rz),0); s=o.modifiers.new('s','SUBSURF'); s.levels=2; s.render_levels=3
        for p in me.polygons: p.use_smooth=True
        for sx in(-1.42,1.40):
            for sy in(-1,1):
                w=lathe([(0,-.11),(.22,-.11),(.33,-.10),(.345,0),(.33,.10),(.22,.11),(0,.11)],P('tyre',(.012,.012,.013),.6),(0,0,0),40,(math.pi/2,0,0)); w.parent=o; w.location=(sx,sy*.80,.345); r=lathe([(0,.0),(.21,.0),(.225,.02),(.21,.03),(0,.012)],P('rim',(.62,.63,.65),.2,1.),(0,0,0),40,(math.pi/2 if sy<0 else -math.pi/2,0,0)); r.parent=o; r.location=(sx,sy*.915,.345)
    car(-2.6,3.1,.42,P('red',(.030,.10,.14),.16,.5,coat=1.)); car(2.7,5.3,-.35,P('silv',(.55,.56,.58),.18,.8,coat=1.)); plant((-4.8,5.6,0),2.0,46,None,4,.6)
    kk,_=kiosk('t43',M,.95,-1.55,math.radians(-14)); K=bpy.data.collections['t43']; soft((-1.0,-3.4,3.0),(.95,-1.55,1.1),1.2,1.8,(1,1,1),30,K); soft((2.8,-1.9,1.7),(.95,-1.55,1.0),.5,2.4,(.85,.94,1),50,K); soft((1.6,.6,2.4),(.95,-1.55,1.2),1.4,1.6,(.6,.98,.92),50,K)
    cam((-.62,-6.15,1.42),(-.62,0,1.06),37,2.0,4.75); sc.view_settings.exposure=-.15
sc.render.filepath=OUT; print('built',round(time.time()-t,1)); bpy.ops.render.render(write_still=True); print('done',round(time.time()-t,1))
