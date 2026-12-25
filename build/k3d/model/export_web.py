"""Turns the master model into one compact file for the live 3D page.
Layout: uint32 header length, JSON header, then per mesh uint16 positions (quantised to its own box), int8 normals, uint16/32 indices."""
import bpy, sys, math, json, struct, gzip, base64; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import numpy as np, model
OUT=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
names='glass frit black screen led ledsoft letter dark metal polish hole seam touch flex steel pcb chip light alu lens gold blade rubber cone cable cableT'.split()
m={n:bpy.data.materials.new(n) for n in names}
# lighter curves for the web: fewer steps on small round parts and bevels
_circ,_rr,_cp,_dots=model.circ,model.rr,model.curve_plate,model.dots
model.circ=lambda r,cx=0,cy=0,n=32:_circ(r,cx,cy,max(6,int(n*(.8 if r>.02 else .5))) if n>6 else n)
model.rr=lambda w,h,r,cx=0,cy=0,n=10:_rr(w,h,r,cx,cy,max(1,int(round(n*(.75 if r>.012 else .4)))))
def cp(name,loops,z0,z1,bevel=0.,res=2): return _cp(name,loops,z0,z1,bevel,(2 if name in('glass','band','foot-plate','panel') else 1) if bevel>.0011 else 0)
model.curve_plate=cp
model.dots=lambda k,part,pts,r,z,mat,n=10,name=None,up=1:_dots(k,part,pts,r,z,mat,6,name,up)
SVG=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../../assets/logo-compact-light.svg'
sc=bpy.context.scene; head={'kinds':{}}; blob=bytearray()
for kind in ('t43','c21','w27','f32','x55'):
    c=bpy.data.collections.new(kind); sc.collection.children.link(c); r=bpy.data.objects.new('r'+kind,None); c.objects.link(r)
    k,info=model.kiosk(kind,c,r,m,SVG,2); groups={}
    for part,obs in k.parts.items():
        for o in obs:
            mat=o.data.materials[0].name
            if part=='backlight' and mat=='lens': pass
            groups.setdefault((part,mat),[]).append(o)
    meshes=[]; tt=0
    for (part,mat),obs in groups.items():
        V,N,I=[],[],[]; base=0
        for o in obs:
            me=o.data; me.calc_loop_triangles(); nl=len(me.loops)
            vi=np.empty(nl,np.int32); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[vi]
            no=np.empty(nl*3,np.float32); me.corner_normals.foreach_get('vector',no); no=no.reshape(-1,3)
            tr=np.empty(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('loops',tr)
            V.append(co); N.append(no); I.append(tr+base); base+=nl
        V=np.concatenate(V); N=np.concatenate(N); I=np.concatenate(I)
        lo=V.min(0); sz=np.maximum(V.max(0)-lo,1e-6); q=np.round((V-lo)/sz*65535).astype(np.uint16); n8=np.round(np.clip(N,-1,1)*127).astype(np.int8)
        key=np.concatenate([q.astype(np.int32),n8.astype(np.int32)],1); u,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1)
        order=np.argsort(first); rank=np.empty_like(order); rank[order]=np.arange(len(order)); idx=rank[inv[I]]; sel=first[order]; q=q[sel]; n8=n8[sel]
        T=idx.reshape(-1,3); T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]; idx=T.reshape(-1); big=len(q)>65535
        while len(blob)%4: blob.append(0)
        off=len(blob); blob+=q.tobytes()
        while len(blob)%4: blob.append(0)
        on=len(blob); blob+=n8.tobytes()
        while len(blob)%4: blob.append(0)
        oi=len(blob); blob+=idx.astype(np.uint32 if big else np.uint16).tobytes()
        meshes.append(dict(p=part,m=mat,v=len(q),i=len(idx),o=[off,on,oi],b=int(big),lo=[round(float(x),6) for x in lo],sz=[round(float(x),6) for x in sz])); tt+=len(idx)//3
    head['kinds'][kind]=dict(info=info,meshes=meshes); print(kind,'meshes',len(meshes),'tris',tt,'verts',sum(x['v'] for x in meshes))
h=json.dumps(head,separators=(',',':')).encode(); h+=b' '*((4-len(h)%4)%4); raw=struct.pack('<I',len(h))+h+bytes(blob); gz=gzip.compress(raw,9)
open(OUT+'.bin','wb').write(raw); open(OUT+'.b64','w').write(base64.b64encode(gz).decode()); print('raw',len(raw),'gz',len(gz))
