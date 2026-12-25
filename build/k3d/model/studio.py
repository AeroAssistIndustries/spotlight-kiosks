"""Still renders of the kiosk in a dark studio.  usage: python studio.py SHOT width samples out.png"""
import bpy, sys, math, time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import model, mats
from mathutils import Vector
SHOT,W,SPP,OUT=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.preferences.addon_enable(module='io_curve_svg')
SVG=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../../assets/logo-compact-light.svg'
sc=bpy.context.scene
def engine(w,h,spp):
    sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.012; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_prefilter='ACCURATE'
    c.max_bounces=8; c.diffuse_bounces=3; c.glossy_bounces=5; c.transmission_bounces=6; c.transparent_max_bounces=16; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=6; c.sample_clamp_direct=0
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.resolution_percentage=100; sc.render.use_persistent_data=True; sc.view_settings.view_transform='Khronos PBR Neutral'; sc.view_settings.exposure=.12
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_depth='16'
def area(loc,to,sx,sy,col,power,name='a',vis=True):
    l=bpy.data.lights.new(name,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=col; l.energy=power; o=bpy.data.objects.new(name,l); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; o.visible_glossy=vis; return o
def soft(loc,to,sx,sy,col,power,only=None,roll=0,glossy=True,fall=1.0):
    '''softbox with a smooth falloff to its edges; only=collection lights just that collection'''
    o=area(loc,to,sx,sy,col,power,'soft',glossy); l=o.data; l.use_nodes=True; nt=l.node_tree; L=nt.links.new; em=[n for n in nt.nodes if n.type=='EMISSION'][0]
    g=nt.nodes.new('ShaderNodeNewGeometry'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); L(g.outputs['Parametric'],sp.inputs[0])
    def bump(k):
        a=nt.nodes.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=2; a.inputs[2].default_value=-1; L(sp.outputs[k],a.inputs[0]); b=nt.nodes.new('ShaderNodeMath'); b.operation='ABSOLUTE'; L(a.outputs[0],b.inputs[0]); c=nt.nodes.new('ShaderNodeMath'); c.operation='POWER'; c.inputs[1].default_value=2; L(b.outputs[0],c.inputs[0]); d=nt.nodes.new('ShaderNodeMath'); d.operation='SUBTRACT'; d.inputs[0].default_value=1; L(c.outputs[0],d.inputs[1]); return d.outputs[0]
    m=nt.nodes.new('ShaderNodeMath'); m.operation='MULTIPLY'; L(bump(0),m.inputs[0]); L(bump(1),m.inputs[1]); p=nt.nodes.new('ShaderNodeMath'); p.operation='MULTIPLY'; p.inputs[1].default_value=2.2*fall; L(m.outputs[0],p.inputs[0]); L(p.outputs[0],em.inputs[1])
    if roll: o.rotation_euler.rotate_axis('Z',math.radians(roll))
    if only: o.light_linking.receiver_collection=only
    return o
def cam(loc,to,lens,fstop=None,focus=None,shift=(0,0)):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.sensor_width=36; o=bpy.data.objects.new('c',c); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.camera=o; c.shift_x,c.shift_y=shift
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=focus or (Vector(to)-Vector(loc)).length
    return o
def world(col,s):
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=s
def kiosk(kind,M,x=0,y=0,rz=0,detail=1,z=0):
    c=bpy.data.collections.new(kind); sc.collection.children.link(c); r=bpy.data.objects.new('root-'+kind,None); c.objects.link(r); r.location=(x,y,z); r.rotation_euler=(math.pi/2,0,rz); return model.kiosk(kind,c,r,M,SVG,detail)
def floor(col=(.006,.0075,.010),rough=.10,rings=True):
    me=bpy.data.meshes.new('floor'); me.from_pydata([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[],[(0,1,2,3)]); o=bpy.data.objects.new('floor',me); sc.collection.objects.link(o)
    m=mats.principled('floor',col,rough,0,coat=.8,spec=.6); nt=m.node_tree; L=nt.links.new; b=[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'][0]
    ns=nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.2; ns.inputs['Detail'].default_value=6; tc=nt.nodes.new('ShaderNodeTexCoord'); L(tc.outputs['Object'],ns.inputs['Vector']); mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=rough*.55; mr.inputs['To Max'].default_value=rough*1.7; L(ns.outputs[0],mr.inputs[0]); L(mr.outputs[0],b.inputs['Roughness']); me.materials.append(m)
    if rings:
        led=mats.emission('ring',(.020,.62,.50),1); a=math.radians(38)
        for i,(r0,r1,s) in enumerate(((.62,.655,3.2),(1.08,1.115,1.25),(1.62,1.655,.45),(2.3,2.335,.16))):
            k=model.curve_plate('ring%d'%i,[model.arc_band(r0,r1,a,math.tau-a,160)],0,.0012,0); sc.collection.objects.link(k); k.location=(0,0,.0004); mm=mats.emission('ring%d'%i,(.020,.62,.50),s); k.data.materials.append(mm)
    return o
t=time.time()
AR={'hero':(4,5),'wide':(16,9),'macro':(3,2),'line':(16,9),'back':(4,5),'parts':(3,2),'silver':(4,5)}[SHOT]; engine(W,int(W*AR[1]/AR[0]),SPP)
fin='silver' if SHOT=='silver' else 'black'; M=mats.kiosk_mats(fin)
if SHOT in('hero','silver','wide','back'):
    world((.010,.016,.024),.45); k,i=kiosk('t43',M,rz=0); floor(); K=bpy.data.collections['t43']
    soft((-2.5,-1.1,1.25),(0,0,1.05),.42,2.7,(1,.98,.95),72,K); soft((2.5,-.55,1.25),(0,0,1.05),.36,2.7,(.80,.90,1),64,K)          # edge strips
    soft((-2.75,-4.9,2.75),(0,0,1.35),1.7,2.3,(.93,.97,1),30,K,roll=24)                                                             # diagonal sheen on the glass
    soft((.9,-3.6,.42),(0,0,.45),1.5,.9,(.86,.94,1),26,K)                                                                            # lifts the lower panel
    soft((1.9,2.3,2.3),(0,0,1.2),1.5,2.2,(.25,.95,.84),90,K); soft((-1.9,2.3,1.9),(0,0,1.1),1.2,2.2,(1,.82,.62),46,K)              # rims
    soft((0,-.4,4.4),(0,0,.4),3.4,2.6,(1,1,1),70); soft((0,-1.2,3.2),(0,0,0),1.6,1.0,(.9,.96,1),30,K)
    if SHOT=='back': cam((-1.9,3.9,1.35),(0,0,.98),62,5.6)
    elif SHOT=='wide': cam((1.70,-4.5,1.12),(-.78,0,.985),36,5.6,4.7)
    else: cam((1.62,-4.05,1.22),(0.02,0,.955),63,5.6,4.3)
elif SHOT=='macro':
    world((.010,.016,.024),.5); k,i=kiosk('t43',M); floor(rings=False); K=bpy.data.collections['t43']; soft((-1.6,-.5,1.3),(0,0,1.05),.3,2.2,(1,.98,.95),40,K); soft((1.7,-.3,1.25),(0,0,1.0),.3,2.4,(.80,.92,1),44,K); soft((-1.5,-2.2,1.9),(0,0,1.0),1.2,1.4,(.93,.97,1),12,K,roll=20); soft((1.6,2.2,2.2),(0,0,1.2),1.2,2.0,(.25,.95,.84),60,K); soft((.4,-1.2,.25),(0,0,.6),1.2,.5,(.85,.95,1),10,K)
    cam((.74,-.98,1.20),(.02,-.036,.955),62,2.0)
elif SHOT=='line':
    world((.012,.018,.026),.6); floor(rings=False); xs={'c21':-1.98,'w27':-1.13,'f32':-.28,'t43':.66,'x55':1.72}
    for q,x in xs.items(): kiosk(q,M,x,0,0,1,.92 if q=='c21' else 0)
    ped=model.curve_plate('ped',[model.rr(.56,.46,.02,0,0,6)],0,.92,.004); sc.collection.objects.link(ped); ped.location=(-1.98,0,0); ped.data.materials.append(mats.principled('ped',(.060,.068,.080),.42))
    wall=model.curve_plate('wall',[model.rr(.78,2.36,.02,0,1.18,6)],0,.05,.004); sc.collection.objects.link(wall); wall.rotation_euler=(math.pi/2,0,0); wall.location=(-1.13,.105,0); wall.data.materials.append(mats.principled('wall',(.050,.058,.068),.55)); PW=bpy.data.collections.new('pw'); PW.objects.link(ped); PW.objects.link(wall); soft((-3.6,-3.4,2.7),(-1.5,0,1.0),1.5,2.6,(.88,.95,1),88,PW); soft((-.35,-1.9,2.6),(-1.35,0,1.35),.5,2.2,(.80,.92,1),26,PW); soft((-1.6,1.6,2.9),(-1.5,0,1.4),2.4,1.2,(.25,.95,.84),60,PW)
    for nm,x in xs.items():
        K=bpy.data.collections[nm]; soft((x-1.5,-.7,1.3),(x,0,1.1),.34,2.7,(1,.98,.95),44,K); soft((x+1.5,-.7,1.3),(x,0,1.1),.34,2.7,(.80,.90,1),44,K); soft((x,1.8,2.4),(x,0,1.2),1.2,1.6,(.25,.95,.84),46,K); soft((x-.8,-3.6,2.6),(x,0,1.3),1.2,1.6,(.95,.98,1),11,K,roll=18); soft((x,-2.6,.4),(x,0,.4),1.0,.6,(.86,.94,1),8,K)
    soft((0,-1.0,4.4),(0,0,.4),6.4,2.0,(1,1,1),150); cam((-.12,-7.6,1.30),(-.12,0,1.06),52,8)
elif SHOT=='parts':
    world((.012,.018,.026),.8); k,i=kiosk('t43',M,rz=0,detail=2); floor(rings=False)
    off={'glass':1.02,'frit':1.02,'touch':.80,'display':.58,'screen':.58,'backlight':.36,'line':1.02,'panel':.62,'chassis':.16,'speakers':.30,'computer':-.24,'network':-.24,'power':-.24,'fans':-.24,'blades0':-.24,'blades1':-.24,'wiring':-.24,'door':-.56}
    for p,d in off.items():
        for o in k.parts.get(p,[]): o.location.z+=d
    soft((-3.4,-3.4,3.4),(0,0,1.1),1.8,3.2,(1,.98,.95),230); soft((3.8,-.4,2.4),(0,-.1,1.0),2.6,2.4,(.86,.93,1),200); soft((1.4,3.4,2.6),(0,0,1.2),2.6,2.0,(.25,.95,.84),120); soft((0,-.2,4.6),(0,0,.4),4.6,3.2,(1,1,1),190)
    cam((4.7,-3.15,1.72),(0,-.20,.96),47,11)
import os
if os.environ.get('BORDER'):
    x0,x1,y0,y1=[float(v) for v in os.environ['BORDER'].split(',')]; r=sc.render; r.use_border=True; r.use_crop_to_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=x0,x1,y0,y1
sc.render.filepath=OUT; print('built',round(time.time()-t,1)); bpy.ops.render.render(write_still=True); print('done',round(time.time()-t,1))
