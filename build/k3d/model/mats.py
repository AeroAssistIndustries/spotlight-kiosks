import bpy, math
UI=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../capture/hi-home.png'
def _new(n):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); return m,nt,o
def principled(n,col,rough=.4,metal=0.,coat=0.,spec=.5,brushed=0.,aniso=0.,bump=0.,scale=(1,1,1),emis=None,estr=0,trans=0.):
    m,nt,o=_new(n); b=nt.nodes.new('ShaderNodeBsdfPrincipled'); L=nt.links.new; L(b.outputs[0],o.inputs[0])
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.03; b.inputs['Specular IOR Level'].default_value=spec; b.inputs['Anisotropic'].default_value=aniso; b.inputs['Transmission Weight'].default_value=trans
    if emis: b.inputs['Emission Color'].default_value=(*emis,1); b.inputs['Emission Strength'].default_value=estr
    if brushed or bump:
        tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=scale; ns=nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1; ns.inputs['Detail'].default_value=3
        L(tc.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],ns.inputs['Vector'])
        if brushed:
            mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=max(rough-brushed,.02); mr.inputs['To Max'].default_value=rough+brushed; L(ns.outputs[0],mr.inputs[0]); L(mr.outputs[0],b.inputs['Roughness'])
        if bump:
            bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.0004; L(ns.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    return m
def emission(n,col,s):
    m,nt,o=_new(n); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*col,1); e.inputs[1].default_value=s; nt.links.new(e.outputs[0],o.inputs[0]); return m
def screen(n,path,s=1.35):
    m,nt,o=_new(n); e=nt.nodes.new('ShaderNodeEmission'); t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path,check_existing=True); t.interpolation='Cubic'; e.inputs[1].default_value=s; nt.links.new(t.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); return m
def front(nt,sock):
    '''mirror only on the way in: without this the far face of the sheet turns into a perfect mirror past 41 degrees'''
    g=nt.nodes.new('ShaderNodeNewGeometry'); i=nt.nodes.new('ShaderNodeMath'); i.operation='SUBTRACT'; i.inputs[0].default_value=1; nt.links.new(g.outputs['Backfacing'],i.inputs[1]); m=nt.nodes.new('ShaderNodeMath'); m.operation='MULTIPLY'; nt.links.new(sock,m.inputs[0]); nt.links.new(i.outputs[0],m.inputs[1]); return m.outputs[0]
def sheet_glass(n,rough=0.,tint=(1,1,1),ior=1.5):
    m,nt,o=_new(n); f=nt.nodes.new('ShaderNodeFresnel'); f.inputs[0].default_value=ior; t=nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value=(*tint,1); g=nt.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value=rough; x=nt.nodes.new('ShaderNodeMixShader'); L=nt.links.new
    L(front(nt,f.outputs[0]),x.inputs[0]); L(t.outputs[0],x.inputs[1]); L(g.outputs[0],x.inputs[2]); L(x.outputs[0],o.inputs[0]); return m
def touchgrid(n):
    m,nt,o=_new(n); L=nt.links.new; tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'],sep.inputs[0])
    def line(sock,k):
        a=nt.nodes.new('ShaderNodeMath'); a.operation='MULTIPLY'; a.inputs[1].default_value=k; L(sock,a.inputs[0]); f=nt.nodes.new('ShaderNodeMath'); f.operation='FRACT'; L(a.outputs[0],f.inputs[0]); c=nt.nodes.new('ShaderNodeMath'); c.operation='LESS_THAN'; c.inputs[1].default_value=.07; L(f.outputs[0],c.inputs[0]); return c.outputs[0]
    ad=nt.nodes.new('ShaderNodeMath'); ad.operation='ADD'; sb=nt.nodes.new('ShaderNodeMath'); sb.operation='SUBTRACT'
    for q in (ad,sb): L(sep.outputs[0],q.inputs[0]); L(sep.outputs[1],q.inputs[1])
    mx=nt.nodes.new('ShaderNodeMath'); mx.operation='MAXIMUM'; L(line(ad.outputs[0],62),mx.inputs[0]); L(line(sb.outputs[0],62),mx.inputs[1])
    t=nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value=(.93,.99,.985,1); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(.10,.85,.76,1); e.inputs[1].default_value=.55; x=nt.nodes.new('ShaderNodeMixShader'); mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=.75
    L(mx.outputs[0],mu.inputs[0]); L(mu.outputs[0],x.inputs[0]); L(t.outputs[0],x.inputs[1]); L(e.outputs[0],x.inputs[2])
    g=nt.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value=.02; fr=nt.nodes.new('ShaderNodeFresnel'); y=nt.nodes.new('ShaderNodeMixShader'); L(front(nt,fr.outputs[0]),y.inputs[0]); L(x.outputs[0],y.inputs[1]); L(g.outputs[0],y.inputs[2]); L(y.outputs[0],o.inputs[0]); return m
def kiosk_mats(finish='black',ui=UI,uis=1.0,led=3.4):
    br=dict(brushed=.07,bump=.10,scale=(6,900,6))
    if finish=='black': metal=principled('metal',(.085,.092,.103),.36,1.,aniso=.30,**br)
    else: metal=principled('metal',(.62,.635,.655),.27,1.,aniso=.55,**br)
    teal=(.020,.62,.50)
    return dict(metal=metal, letter=emission('letter',(.95,.98,1.),.95) if finish=='black' else principled('letter',(.012,.014,.018),.25,.6), polish=principled('polish',(.80,.82,.85),.09,1.) if finish=='black' else principled('polish',(.05,.055,.065),.16,1.),
        glass=sheet_glass('glass'), frit=None, black=principled('black',(.0022,.0024,.0028),.35), screen=screen('screen',ui,uis), led=emission('led',teal,led),
        ledsoft=emission('ledsoft',teal,2.4), dark=principled('dark',(.010,.011,.013),.45,.2), hole=principled('hole',(.0015,.0015,.0018),.8,spec=.1), seam=principled('seam',(.012,.013,.015),.25,1.),
        touch=touchgrid('touch'), flex=principled('flex',(.42,.20,.035),.38,.55), steel=principled('steel',(.46,.475,.50),.30,1.,brushed=.05,scale=(300,20,20)), pcb=principled('pcb',(.004,.060,.050),.30,0,coat=.6), chip=principled('chip',(.012,.012,.014),.35),
        light=emission('light',(.90,.96,1.),1.7), alu=principled('alu',(.60,.615,.64),.32,1.,brushed=.05,scale=(20,400,20)), lens=principled('lens',(.92,.94,.96),.12,0,coat=.5,emis=(1,.97,.9),estr=.9), gold=principled('gold',(.83,.55,.16),.20,1.),
        blade=principled('blade',(.020,.022,.026),.30,0,coat=.4), rubber=principled('rubber',(.012,.012,.013),.55), cone=principled('cone',(.030,.032,.036),.42,.1), cable=principled('cable',(.62,.64,.68),.36,.0,coat=.3), cableT=principled('cableT',(.015,.45,.38),.36,0,coat=.3))
